#!/bin/sh
# Optional operator snapshot for the Linux host. No environment dump, external
# requests, service changes or access to other applications' data.
set -eu
export LC_ALL=C
printf '\n== Host ==\n'
date -u
uname -m
getconf _NPROCESSORS_ONLN
uptime
free -m
if command -v vmstat >/dev/null; then vmstat 2 6; fi
if command -v iostat >/dev/null; then iostat -dx 2 3; fi
printf '\n== Filesystems ==\n'
root=$(docker info --format '{{.DockerRootDir}}')
for target in / /root /www/wwwroot/moodlelike-next "$root"; do
  if [ -d "$target" ]; then df -hP "$target"; df -iP "$target"; fi
done
printf '\n== Shared host totals and per-container use ==\n'
docker version --format 'engine {{.Server.Version}}'
docker compose version
docker stats --no-stream --format '{{.Name}} CPU={{.CPUPerc}} RAM={{.MemUsage}} cumulativeIO={{.BlockIO}}'
printf '\n== Existing CSCAPilot only ==\n'
for s in backend frontend db redis; do
  docker inspect --format '{{.Name}} memoryBytes={{.HostConfig.Memory}} nanoCPUs={{.HostConfig.NanoCpus}} cpuQuota={{.HostConfig.CpuQuota}} cpuPeriod={{.HostConfig.CpuPeriod}} restarts={{.RestartCount}}' "moodlelike-next-$s-1"
done
docker exec moodlelike-next-backend-1 node -e '
  const u=new URL(process.env.DATABASE_URL);
  const out={};
  for(const k of ["connection_limit","pool_timeout"]){
    const v=u.searchParams.get(k);
    out[k]=v && /^[0-9]+$/.test(v) ? Number(v) : "unset";
  }
  for(const k of ["QUESTION_ENGINE_PLUGIN_ENABLED","MATH143_INVENTORY_ENABLED","MATH143_INVENTORY_BATCHES","PRACTICE_DAILY_LIMIT_ENABLED"]){
    const v=process.env[k];
    out[k]=v && /^(true|false|[0-9]+)$/.test(v) ? v : "unset";
  }
  console.log(out);'
docker exec -i moodlelike-next-db-1 psql -X -U postgres -d moodlelike -v ON_ERROR_STOP=1 -P pager=off <<'SQL'
BEGIN READ ONLY;
SET LOCAL statement_timeout='5s';
SELECT count(*) FILTER (WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL) AS applied,
       max(migration_name) FILTER (WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL) AS latest,
       count(*) FILTER (WHERE finished_at IS NULL AND rolled_back_at IS NULL) AS unresolved
FROM _prisma_migrations;
SELECT pg_database_size(current_database()) AS db_bytes,
       current_setting('max_connections') AS max_connections,
       current_setting('shared_buffers') AS shared_buffers,
       current_setting('work_mem') AS work_mem,
       count(*) AS clients, count(*) FILTER (WHERE state='active') AS active,
       count(*) FILTER (WHERE wait_event_type='Lock') AS waiting
FROM pg_stat_activity WHERE backend_type='client backend' AND pid<>pg_backend_pid();
SELECT stats_reset,deadlocks,temp_bytes,blk_read_time,blk_write_time
FROM pg_stat_database WHERE datname=current_database();
SELECT stats_reset,wal_bytes,wal_sync,wal_sync_time,current_setting('track_wal_io_timing')
FROM pg_stat_wal;
COMMIT;
SQL
