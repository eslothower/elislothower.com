#!/bin/bash
set -euo pipefail

export PATH="/usr/local/cpanel/3rdparty/bin:/usr/local/cpanel/bin:$PATH"
cd -- "$(git rev-parse --show-toplevel)"

exec 9>"$(git rev-parse --git-path cpanel-auto-deploy.lock)"
flock -n 9 || exit 0

if [[ $(git symbolic-ref --quiet --short HEAD) != main || -n $(git status --porcelain) ]]; then
  printf 'The cPanel checkout must be clean and on main.\n' >&2
  exit 1
fi

git fetch --quiet --no-tags origin refs/heads/main
revision=$(git rev-parse --verify FETCH_HEAD)
if ! git merge-base --is-ancestor HEAD "$revision"; then
  printf 'GitHub main cannot be fast-forwarded from the cPanel checkout.\n' >&2
  exit 1
fi
git merge --quiet --ff-only "$revision"

marker=$(git rev-parse --git-path cpanel-deployed-commit)
if [[ -r "$marker" && $(<"$marker") == "$revision" ]]; then
  printf 'Already deployed %s\n' "$revision"
  exit 0
fi

uapi VersionControlDeployment create "repository_root=$PWD"
for _ in {1..24}; do
  if [[ -r "$marker" && $(<"$marker") == "$revision" ]]; then
    printf 'Deployed %s\n' "$revision"
    exit 0
  fi
  sleep 5
done

printf 'cPanel did not confirm deployment of %s.\n' "$revision" >&2
exit 1
