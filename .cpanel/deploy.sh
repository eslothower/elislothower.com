#!/bin/bash
set -euo pipefail

export PATH="/usr/local/cpanel/3rdparty/bin:$PATH"
cd -- "$(git rev-parse --show-toplevel)"

archive_site() {
  shopt -s nullglob
  git archive --format=tar "$1" -- assets projects index.html ./*.css ./*.js ./*.ico
}

if [[ ${1:-} == --archive ]]; then
  archive_site "$(git rev-parse HEAD)"
  exit 0
fi

# Parse the deployment code before a pull can replace this script.
{
  exec 9>"$(git rev-parse --git-path cpanel-deploy.lock)"
  flock -w 60 9

  if [[ ${1:-} == --pull ]]; then
    if [[ $(git symbolic-ref --quiet --short HEAD) != main || -n $(git status --porcelain) ]]; then
      printf 'The cPanel checkout must be clean and on main.\n' >&2
      exit 1
    fi

    git fetch --quiet --no-tags origin refs/heads/main
    upstream=$(git rev-parse --verify FETCH_HEAD)
    if ! git merge-base --is-ancestor HEAD "$upstream"; then
      printf 'GitHub main cannot be fast-forwarded from the cPanel checkout.\n' >&2
      exit 1
    fi
    git merge --quiet --ff-only "$upstream"
  fi

  revision=$(git rev-parse HEAD)
  marker=$(git rev-parse --git-path cpanel-deployed-commit)
  if [[ ${1:-} == --pull && -r "$marker" && $(<"$marker") == "$revision" ]]; then
    printf 'Already deployed %s\n' "$revision"
    exit 0
  fi

  archive_site "$revision" |
    /bin/tar --extract --file=- --directory="$HOME/public_html" \
      --exclude=.DS_Store --no-overwrite-dir

  pending=$(mktemp "$marker.XXXXXX")
  printf '%s\n' "$revision" > "$pending"
  mv -f -- "$pending" "$marker"
  printf 'Deployed %s\n' "$revision"
}
