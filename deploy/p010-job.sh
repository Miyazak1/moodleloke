#!/usr/bin/env bash
# Separate operator entry point. No interactive defaults for maintenance or import.
set -euo pipefail
cd "$(dirname "$0")/.."
exec bash deploy/math143-bank-job.sh "${1:?Expected full Git SHA}" "${2:-status}" p010 "${3:-}"
