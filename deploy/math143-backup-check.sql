-- Canonical row hashes keep aggregate size independent of full question artifacts.
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL TIME ZONE 'UTC';
SELECT format('SELECT %L,count(*),md5(coalesce(string_agg(h, E''\n'' ORDER BY h COLLATE "C"),'''')) FROM (SELECT md5(row_to_json(t)::text) AS h FROM %I.%I t) hashes;',tablename,schemaname,tablename)
FROM pg_tables WHERE schemaname='public' ORDER BY tablename COLLATE "C"
\gexec
SELECT format('SELECT %L,last_value,is_called FROM %I.%I;', 'sequence:'||sequencename,schemaname,sequencename)
FROM pg_sequences WHERE schemaname='public' ORDER BY sequencename COLLATE "C"
\gexec
COMMIT;
