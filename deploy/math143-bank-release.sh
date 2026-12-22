#!/usr/bin/env bash
# Bash on the existing ECS only. No host Nginx changes, no DB replacement.
set -Eeuo pipefail
umask 077
fail() { echo "STOP: $*" >&2; exit 1; }
stage=${1:-status}
sha=${2:?Expected full Git SHA}
[[ $sha =~ ^[a-f0-9]{40}$ && $EUID == 0 && $(uname -m) == x86_64 ]] || fail 'SHA, root or x86_64'
src=$(cd -- "$(dirname -- "$0")/.." && pwd -P)
cd "$src"
dirty=$(git status --porcelain --ignored --untracked-files=all)
[[ $(git rev-parse HEAD) == "$sha" && -z $dirty ]] || fail 'Source differs from Git'
app=/www/wwwroot/moodlelike-next
old=/root/moodlelike-math143-git-20261112
mode=${3:-math143}
baseline=0101_verified_question_generation_tasks
if [[ $mode == p010 ]]; then
  old=/root/moodlelike-bank-bc72860b357e
  baseline=0105_math_inventory_identity_lookup
  signoff=${4:-}
  source deploy/p010-steps.sh
elif [[ $mode != math143 ]]; then
  fail 'Unknown release type'
fi
base=$app/deploy/docker-compose.prod.yml
rel=/root/moodlelike-bank-${sha:0:12}
backup=/root/moodlelike-backups/bank-${sha:0:12}
project=moodlelike-next
db=$project-db-1
web=$project-backend-1
ui=$project-frontend-1
ng=/www/server/panel/vhost/nginx
[[ -f $app/.env && -f $base && -f $old/release.env && -f $old/release.yml ]] || fail 'Previous release path missing'
[[ -z ${DOCKER_HOST:-} && -z ${DOCKER_CONTEXT:-} && $(docker context show) == default ]] || fail 'Use the local default Docker context'
[[ $(docker context inspect default --format '{{.Endpoints.docker.Host}}') == unix:///var/run/docker.sock ]] || fail 'Expected local Docker socket'
unset COMPOSE_FILE COMPOSE_PROFILES COMPOSE_PROJECT_NAME COMPOSE_ENV_FILES
for key in "${!MATH143_@}" "${!PRACTICE_DAILY_LIMIT@}" PRISMA_CONNECTION_LIMIT; do
  [[ -z $key ]] || unset "$key"
done
mkdir -p "$rel"
if [[ $stage != status ]]; then
  exec 9>/root/.moodlelike-bank.lock
  flock -n 9 || fail 'Another stage is running'
fi
trap 'echo "FAILED stage=$stage line=$LINENO. Inspect status before continuing." >&2' ERR
dc() { local d=$1; shift; docker compose --env-file "$app/.env" --env-file "$d/release.env" -p "$project" -f "$base" -f "$d/release.yml" "$@"; }
new() { dc "$rel" "$@"; }
previous() { dc "$old" "$@"; }
sql() { docker exec -i "$db" psql -XAtq -v ON_ERROR_STOP=1 -U postgres -d moodlelike "$@"; }
image() { docker inspect --format '{{.Image}}' "$1"; }
running() { docker inspect --format '{{.State.Running}}' "$1"; }
fingerprint() { docker exec -i "$1" psql -XAtq -v ON_ERROR_STOP=1 -U postgres -d moodlelike < deploy/math143-backup-check.sql; }
identity() {
  [[ $(docker inspect "$db" --format '{{range .Mounts}}{{if eq .Destination "/var/lib/postgresql/data"}}{{.Name}}{{end}}{{end}}') == moodlelike-next_moodlelike-postgres-data ]] || fail 'Unexpected database volume'
  [[ $(previous ps -q db) == "$(docker inspect "$db" --format '{{.Id}}')" && $(running "$db") == true ]] || fail 'Unexpected database'
  [[ $(sql -c "select current_database()||'/'||current_user") == moodlelike/postgres ]] || fail 'Database identity'
  [[ $(docker inspect "$project-redis-1" --format '{{.State.Health.Status}}') == healthy ]] || fail 'Redis unavailable'
  if [[ -e $rel/identity ]]; then
    docker inspect "$db" "$project-redis-1" --format '{{.Id}}' | cmp - "$rel/identity"
  fi
}
room() {
  local free
  for path in /root "$(docker info --format '{{.DockerRootDir}}')"; do
    free=$(df -PB1 "$path" | awk 'NR==2 {print $4}')
    (( free > 21474836480 + 3 * $(sql -c "select pg_database_size(current_database())") )) || fail 'Insufficient disk headroom'
  done
}
config_hash() {
  sha256sum "$app/.env" "$base" "$old/release.env" "$old/release.yml" "$rel/release.env" "$rel/release.yml" "$rel/source-commit.txt"
}
pinned() {
  [[ -f $rel/prepared && $(cat "$rel/source-commit.txt") == "$sha" ]] || fail 'Prepare first'
  config_hash | cmp - "$rel/config.sha256"
  identity
}
preflight() {
  new run --rm --no-deps -T --pull never migrate node - < deploy/math143-migration-preflight.cjs
}
check_bank() {
  new run --rm --no-deps -T --pull never -e MATH143_INVENTORY_ENABLED=false backend node - "$1" < deploy/math143-bank-check.cjs
}
check_config() {
  # JSON contains secrets. Never send it to stdout or to a log.
  { printf '['; previous config --format json; printf ','; new config --format json; printf ','
    docker inspect "$web" "$ui" "$db"; printf ']'; } |
    docker run --rm -i --network none --read-only -v "$src/deploy/math143-compare-config.cjs:/check.cjs:ro" \
      "$(image "$web")" node /check.cjs
}
stopped() {
  [[ $(running "$ui") == false && $(running "$web") == false ]] || fail 'Web services must remain stopped'
  for _ in {1..15}; do
    if [[ $(sql -c "select count(*) from pg_stat_activity where datname=current_database() and pid<>pg_backend_pid() and backend_type='client backend'") == 0 ]]; then return 0; fi
    sleep 1
  done
  fail 'Other database sessions are open'
}
check_backup() {
  [[ -e $rel/verified && ! -e $rel/rolled-back ]] || fail 'No valid verified backup for this release'
  (cd "$backup" && sha256sum -c backup.sha256)
}
old_images() {
  for name in BACKEND FRONTEND; do
    local id
    id=$(sed -n "s/^MATH143_RELEASE_${name}_IMAGE=//p" "$old/release.env")
    [[ $id =~ ^sha256:[a-f0-9]{64}$ ]] || fail 'Expected previous image ID'
    if ! docker image inspect "$id" >/dev/null 2>&1; then
      (cd "$backup" && sha256sum -c backup.sha256)
      docker image load -i "$backup/previous-images.tar"
      docker image inspect "$id" >/dev/null
    fi
  done
}
ready() {
  local mode=$1
  for _ in {1..90}; do
    if docker exec -i "$web" node - "$mode" < deploy/math143-runtime-check.cjs 2>/dev/null; then return 0; fi
    sleep 2
  done
  fail "Backend did not become ready ($mode)"
}
pages() {
  for path in / /csca-prep /diagnostic /agent; do
    curl --noproxy '*' -fsS --retry 20 --retry-all-errors --retry-delay 2 --max-time 8 \
      -H 'Host: www.cscapilot.com' "http://127.0.0.1:18081$path" -o "$rel/page.html"
    grep -Eq 'src="/assets/[^"]+\.js"' "$rel/page.html" || fail "Missing assets on $path"
  done
}
prepare() {
  identity
  room
  [[ ! -e $rel/maintenance && ! -e $backup ]] || fail 'Existing maintenance or backup'
  [[ $(running "$ui") == true && $(running "$web") == true ]] || fail 'Expected running site'
  [[ $(docker port "$ui" 80/tcp) == *:18081* ]] || fail 'Unexpected published port'
  grep -Eq '^[[:space:]]*proxy_pass[[:space:]]+http://127\.0\.0\.1:18081[;/]' "$ng"/proxy/www.cscapilot.com/*.conf || fail 'Check Baota vhost'
  ready previous
  if [[ $mode == p010 ]]; then p010_inputs; fi
  if [[ ! -e $rel/source-commit.txt ]]; then
    bash deploy/math143-prepare-git.sh "$sha" "$rel"
  fi
  [[ $(cat "$rel/source-commit.txt") == "$sha" ]] || fail 'Wrong revision'
  cmp deploy/docker-compose.math143-release.yml "$rel/release.yml"
  if [[ ! -e $rel/settings ]]; then
    sed -i 's/^MATH143_GENERATION_ENABLED=false$/MATH143_GENERATION_ENABLED=true/' "$rel/release.env"
    cat >> "$rel/release.env" <<'ENV'
MATH143_REALTIME_ENABLED=false
MATH143_INVENTORY_ENABLED=true
MATH143_REFILL_WINDOW=02:00-06:00
MATH143_INVENTORY_BATCHES=20
MATH143_DIAGNOSTIC_SETS=10
MATH143_LOW_WATER=30
PRACTICE_DAILY_LIMIT_ENABLED=false
PRISMA_CONNECTION_LIMIT=16
ENV
    touch "$rel/settings"
  fi
  check_config
  preflight
  [[ $(sql -c "select max(migration_name) from _prisma_migrations where finished_at is not null and rolled_back_at is null") == "$baseline" ]] || fail 'Unexpected baseline'
  check_bank topics
  if [[ $mode == p010 ]]; then p010_before; fi
  docker inspect "$db" "$project-redis-1" --format '{{.Id}}' > "$rel/identity"
  config_hash > "$rel/config.sha256"
  touch "$rel/prepared"
  echo PREPARE_OK
}
backup_site() {
  pinned
  room
  [[ ! -e $rel/maintenance && ! -e $backup ]] || fail 'Previous backup exists'
  check_config
  preflight
  [[ $(sql -c "select max(migration_name) from _prisma_migrations where finished_at is not null and rolled_back_at is null") == "$baseline" ]] || fail 'Unexpected baseline'
  if [[ $mode == p010 ]]; then
    p010_approval
    p010_before
    printf '%s\n' "$signoff" > "$rel/approval"
  fi
  mkdir -p "$(dirname "$backup")"
  mkdir -m 700 "$backup"
  cp "$app/.env" "$backup/env.private"
  cp "$base" "$old/release.yml" "$old/release.env" "$backup/"
  cp -a "$ng/www.cscapilot.com.conf" "$ng/proxy/www.cscapilot.com" "$backup/"
  previous config --format json > "$backup/previous.private.json"
  docker inspect "$web" "$ui" --format '{{.Image}}' > "$backup/previous.ids"
  docker image save -o "$backup/previous-images.tar" "$(image "$web")" "$(image "$ui")"
  tar -tf "$backup/previous-images.tar" >/dev/null
  touch "$rel/maintenance"
  previous stop -t 60 frontend
  previous stop -t 90 backend
  stopped
  docker exec "$db" pg_dump -Fc -U postgres -d moodlelike > "$backup/database.dump"
  docker cp "$web:/app/uploads/." - > "$backup/uploads.tar"
  tar -tf "$backup/uploads.tar" >/dev/null
  fingerprint "$db" > "$backup/before.txt"
  grep -q '^_prisma_migrations|' "$backup/before.txt"
  grep -q '^sequence:' "$backup/before.txt"
  local clone="moodlelike-bank-check-${sha:0:12}"
  docker run -d --rm --name "$clone" --network none --memory 768m --cpus 1 \
    -e POSTGRES_HOST_AUTH_METHOD=trust -e POSTGRES_DB=moodlelike "$(image "$db")" >/dev/null
  trap 'docker stop -t 60 "moodlelike-bank-check-${sha:0:12}" >/dev/null || true' EXIT
  for _ in {1..90}; do
    if docker exec "$clone" pg_isready -h 127.0.0.1 -U postgres -d moodlelike >/dev/null; then break; fi
    sleep 2
  done
  docker exec "$clone" pg_isready -h 127.0.0.1 -U postgres -d moodlelike
  docker exec -i "$clone" pg_restore --single-transaction --exit-on-error -U postgres -d moodlelike < "$backup/database.dump"
  fingerprint "$clone" > "$backup/restored.txt"
  cmp "$backup/before.txt" "$backup/restored.txt"
  docker stop -t 60 "$clone" >/dev/null
  trap - EXIT
  (cd "$backup" && sha256sum database.dump previous-images.tar uploads.tar before.txt restored.txt previous.ids \
    env.private docker-compose.prod.yml release.env release.yml previous.private.json > backup.sha256)
  if [[ $mode == p010 ]]; then
    cp "$rel/approval" "$backup/approval"
    (cd "$backup" && sha256sum approval www.cscapilot.com.conf www.cscapilot.com/*.conf >> backup.sha256)
  fi
  (cd "$backup" && sha256sum -c backup.sha256)
  touch "$rel/verified"
  echo "BACKUP_RESTORE_OK $backup (site stopped)"
}
deploy_site() {
  pinned
  check_backup
  [[ ! -e $rel/opening ]] || fail 'Already activated or opening, run verify or rollback'
  stopped
  preflight
  if [[ $mode == p010 ]]; then
    p010_deploy
    return
  fi
  if [[ ! -e $rel/migrating ]]; then
    fingerprint "$db" | cmp - "$backup/before.txt"
    touch "$rel/migrating"
  fi
  new run --rm --no-deps -T --pull never migrate
  preflight
  [[ $(sql -c "select max(migration_name) from _prisma_migrations where finished_at is not null and rolled_back_at is null") == 0105_math_inventory_identity_lookup ]] || fail 'Migration incomplete'
  [[ $(sql -c "SELECT to_regclass('public.idx_math_diagnostic_stock') IS NOT NULL AND to_regclass('public.idx_math_inventory_identity_lookup') IS NOT NULL AND to_regclass('public.practice_question_usage') IS NOT NULL AND to_regclass('public.student_feedback') IS NOT NULL") == t ]] || fail 'Release tables or indexes missing'
  if [[ ! -e $rel/filling ]]; then
    fingerprint "$db" | grep -Ev '^(_prisma_migrations|practice_question_usage|student_feedback|sequence:practice_question_usage_id_seq)\|' > "$rel/after-migration.txt"
    grep -v '^_prisma_migrations|' "$backup/before.txt" | cmp - "$rel/after-migration.txt"
    touch "$rel/filling"
  fi
  echo 'FILLING: existing eligible items count toward each stock target'
  new run --rm --no-deps -T --pull never -e MATH143_INVENTORY_ENABLED=false -e MATH143_PREBUILD_ENABLED=true \
    backend node backend/dist/backend/src/math143-prebuild.js --database=moodlelike
  check_bank stock
  touch "$rel/opening"
  new up -d --no-build --no-deps --pull never backend
  ready candidate
  new up -d --no-build --no-deps --pull never frontend
  verify
  touch "$rel/live"
  echo "DEPLOY_OK $sha"
}
verify() {
  pinned
  [[ -e $rel/opening && ! -e $rel/rolled-back ]] || fail 'No candidate activation'
  for name in backend frontend; do
    [[ $(image "$project-$name-1") == "$(sed -n "s/^MATH143_RELEASE_${name^^}_IMAGE=//p" "$rel/release.env")" ]] || fail "Unexpected $name image"
  done
  ready candidate
  pages
  if [[ $mode == p010 ]]; then p010_run check; fi
  # A successful HTML response does not prove that Nginx can read public files.
  for asset in logo-candidate-v2-csca.png favicon.svg og-cscapilot.png robots.txt sitemap.xml site.webmanifest; do
    curl --noproxy '*' -fsS --max-time 8 -H 'Host: www.cscapilot.com' "http://127.0.0.1:18081/$asset" |
      cmp - "frontend/public/$asset" || fail "Public file unavailable or changed: $asset"
  done
  echo VERIFY_OK
}
rollback() {
  pinned
  [[ -e $rel/maintenance && ! -e $rel/rolled-back ]] || fail 'No current maintenance for this revision'
  [[ -s $backup/previous.ids ]] || fail 'Previous release missing'
  for name in backend frontend; do
    if ! actual=$(image "$project-$name-1" 2>/dev/null); then
      [[ -e $rel/opening && ! -e $rel/live ]] || fail "Missing $name"
      continue
    fi
    grep -Fqx "$actual" "$backup/previous.ids" || grep -Fqx "MATH143_RELEASE_${name^^}_IMAGE=$actual" "$rel/release.env" || fail 'Unrelated deployment'
  done
  old_images
  if [[ $mode == p010 && -e $rel/applying ]]; then
    check_backup
    p010_archive
    if [[ -e $rel/compatible ]]; then
      p010_resume
      touch "$rel/rolled-back"
      echo 'CONTENT_ROLLBACK_OK candidate retained for submitted reports'
      return
    fi
  fi
  if [[ $mode != p010 && -e $rel/opening ]]; then
    # No automatic downgrade or data destruction. Snapshot new writes too.
    for name in frontend backend; do
      if [[ $(running "$project-$name-1" 2>/dev/null) == true ]]; then new stop -t 90 "$name"; fi
    done
    local safety
    safety=$(mktemp -d "$backup/post-change.XXXXXX")
    docker exec "$db" pg_dump -U postgres -Fc -d moodlelike > "$safety/current.dump"
    docker exec -i "$db" pg_restore -l < "$safety/current.dump" >/dev/null
    if docker inspect "$web" >/dev/null 2>&1; then
      docker cp "$web:/app/uploads/." - > "$safety/uploads.tar"
    else
      # A failed recreation may have removed the container. Its named volume remains.
      docker volume inspect moodlelike-next_moodlelike-uploads >/dev/null
      docker run --rm --network none -v moodlelike-next_moodlelike-uploads:/data:ro "$(image "$db")" tar -C /data -cf - . > "$safety/uploads.tar"
    fi
    tar -tf "$safety/uploads.tar" >/dev/null
    echo "Current data saved in $safety"
  fi
  previous up -d --no-deps --no-build --pull never backend
  ready previous
  previous up -d --no-deps --no-build --pull never frontend
  docker inspect "$web" "$ui" --format '{{.Image}}' | cmp - "$backup/previous.ids"
  pages
  touch "$rel/rolled-back"
  echo 'ROLLBACK_OK previous application, database retained'
}
case "$stage" in
  prepare) prepare ;;
  backup) backup_site ;;
  deploy) deploy_site ;;
  verify) verify ;;
  rollback) rollback ;;
  status)
    echo "Revision: $sha"
    if flock -n /root/.moodlelike-bank.lock true; then echo 'Stage idle'; else echo 'Stage running'; fi
    for mark in prepared maintenance verified migrating filling applying opening live compatible rolled-back; do
      if [[ -e $rel/$mark ]]; then echo "Reached: $mark"; fi
    done
    docker ps -a --filter "label=com.docker.compose.project=$project" --format '{{.Names}} {{.Status}}'
    sql -c "SELECT 'migration=' || max(migration_name) FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL;
      SELECT 'approved_math143=' || count(*) FROM csca_questions WHERE source_type='verified_math_engine' AND status='approved';"
    ;;
  *) fail 'Use prepare, backup, deploy, status, verify or rollback' ;;
esac
