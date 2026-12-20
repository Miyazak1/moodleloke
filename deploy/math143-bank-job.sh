#!/usr/bin/env bash
# A detached maintenance job survives a Baota terminal disconnect.
set -euo pipefail
umask 077
sha=${1:?Pass the full release SHA}
[[ $sha =~ ^[a-f0-9]{40}$ && $EUID == 0 ]] || exit 1
cd "$(dirname "$0")/.."
[[ $(git rev-parse HEAD) == "$sha" ]] || exit 1
job=/root/moodlelike-bank-${sha:0:12}
mkdir -p "$job"
case "${2:-status}" in
  prepare|backup|deploy|rollback)
    stage=$2
    log=$(mktemp "$job/$stage.XXXXXXXX")
    nohup bash deploy/math143-bank-release.sh "$stage" "$sha" </dev/null >"$log" 2>&1 &
    echo "Submitted $stage pid=$! log=$log"
    printf '%s\n' "$log" > "$job/$stage.latest"
    ;;
  status)
    bash deploy/math143-bank-release.sh status "$sha"
    for name in prepare backup deploy rollback; do
      if [[ -f $job/$name.latest ]]; then
        echo "== $name =="
        tail -n 8 "$(cat "$job/$name.latest")"
      fi
    done
    ;;
  verify) bash deploy/math143-bank-release.sh verify "$sha" ;;
  *) echo 'Use prepare, backup, deploy, status, verify or rollback' >&2; exit 1 ;;
esac
