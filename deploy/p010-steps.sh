# Sourced by math143-bank-release.sh. Never run migrations, seeds or prebuilds in this mode.
p010_file() {
  [[ -s $1 && -f $1 && ! -L $1 ]] || fail 'Missing or linked private input'
  printf '%s  %s\n' "$2" "$1" | sha256sum -c -
}
p010_approval() {
  [[ $signoff =~ ^approve-922:[a-zA-Z0-9._-]{2,64}$ ]] || fail 'Explicit release approval required'
}
p010_inputs() {
  p010_file /root/p010-bank.json.gz 9e1db63e241f5bf0a2c00392dcbbaca025546641133d994c814ce1cdc9bbbc2b
  install -m 600 /root/p010-bank.json.gz "$rel/bank.gz"
}
p010_run() {
  new run --rm --no-deps -T --pull never -e MATH143_INVENTORY_ENABLED=false \
    -v "$src/deploy:/p010:ro" -v "$rel/bank.gz:/bank.gz:ro" \
    -v "$src/docs/csca-chemistry-syllabus-2025.json:/chemistry.json:ro" \
    backend node /p010/p010-bank.cjs "$@"
}
p010_before() {
  # Recheck the exact official read-only receipt while the previous backend is available.
  p010_file /root/p08-readonly.sh 7189d44c9d6c8c5e148b9cc421726d3f8a15a39edf07e3ee2052e47869597300
  bash /root/p08-readonly.sh > "$rel/receipt.txt"
  [[ $(tail -n 1 "$rel/receipt.txt") == 'P08_INVENTORY_OK 35 83885c7350746cbe4348a55d409b6bdcf349cecfb2f311eaec229585a6e5b918' ]] || fail 'P08 inventory changed'
  p010_run preflight
  check_bank stock
}
p010_resume() {
  new up -d --no-build --no-deps --pull never backend
  ready candidate
  new up -d --no-build --no-deps --pull never frontend
  pages
}
p010_deploy() {
  p010_approval
  [[ $(cat "$backup/approval") == "$signoff" ]] || fail 'Approval differs from backup'
  if [[ ! -e $rel/applying ]]; then
    fingerprint "$db" | cmp - "$backup/before.txt"
    p010_file "$rel/bank.gz" 9e1db63e241f5bf0a2c00392dcbbaca025546641133d994c814ce1cdc9bbbc2b
    touch "$rel/applying"
  fi
  p010_run apply "$signoff" "$sha"
  p010_run check
  touch "$rel/opening"
  p010_resume
  verify
  touch "$rel/live"
  echo "DEPLOY_OK $sha"
}

p010_restart_on_failure() {
  local rc=$?
  trap - EXIT
  if (( rc != 0 )); then
    echo 'Withdrawal incomplete, resuming candidate for student history.' >&2
    p010_resume
  fi
  exit "$rc"
}
p010_archive() {
  local safety answer name
  safety=$(mktemp -d "$backup/post-change.XXXXXX")
  if [[ -e $rel/opening && $(running "$web" 2>/dev/null) == true && $(running "$ui" 2>/dev/null) == true ]]; then
    trap p010_restart_on_failure EXIT
  fi
  for name in frontend backend; do
    if [[ $(running "$project-$name-1" 2>/dev/null) == true ]]; then new stop -t 90 "$name"; fi
  done
  # A failed Compose recreation can leave a missing container. The uploads volume must still exist.
  for name in frontend backend; do
    local active
    active=$(new ps --status running -q "$name")
    [[ -z $active ]] || fail 'Candidate still running'
  done
  [[ $(sql -c "select count(*) from pg_stat_activity where datname=current_database() and pid<>pg_backend_pid() and backend_type='client backend'") == 0 ]] || fail 'Other database sessions are open'
  docker exec "$db" pg_dump -U postgres -Fc -d moodlelike > "$safety/current.dump"
  docker exec -i "$db" pg_restore -l < "$safety/current.dump" >/dev/null
  docker volume inspect "${project}_moodlelike-uploads" >/dev/null
  docker run --rm --network none -v "${project}_moodlelike-uploads:/data:ro" "$(image "$db")" \
    tar -C /data -cf - . > "$safety/uploads.tar"
  tar -tf "$safety/uploads.tar" >/dev/null
  (cd "$safety" && sha256sum current.dump uploads.tar > current.sha256 && sha256sum -c current.sha256)
  echo "Current data saved in $safety"
  answer=$(p010_run withdraw)
  case "$answer" in
    WITHDRAWN_KEEP_COMPATIBLE) touch "$rel/compatible" ;;
    WITHDRAWN_UNUSED|NOT_APPLIED) ;;
    *) fail 'Unexpected withdrawal result' ;;
  esac
  trap - EXIT
  echo "$answer"
}
