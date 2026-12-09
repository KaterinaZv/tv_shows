#!/usr/bin/env bash
# Waits for the GitHub Pages workflow of the latest commit on main and prints its result.
# Uses the public GitHub API: the gh CLI is not installed on this machine.
set -euo pipefail

REPO="KaterinaZv/tv_shows"
SHA="$(git rev-parse --short origin/main)"

for _ in $(seq 1 40); do
  RUN="$(curl -s "https://api.github.com/repos/${REPO}/actions/runs?branch=main&per_page=1" |
    python3 -c "import json,sys; r=json.load(sys.stdin)['workflow_runs'][0]; print(r['head_sha'][:7], r['status'], r['conclusion'], r['html_url'])")"
  read -r RUN_SHA STATUS CONCLUSION URL <<<"$RUN"

  if [[ "$RUN_SHA" == "$SHA" && "$STATUS" == "completed" ]]; then
    echo "pages: ${CONCLUSION} (${RUN_SHA}) ${URL}"
    [[ "$CONCLUSION" == "success" ]] && exit 0 || exit 1
  fi

  echo "pages: waiting (${RUN_SHA} ${STATUS})"
  sleep 15
done

echo "pages: timed out waiting for ${SHA}"
exit 1
