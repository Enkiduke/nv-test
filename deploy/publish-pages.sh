#!/bin/sh
# Publish site/ to the gh-pages branch (index.html at the root) for GitHub Pages.
# Usage (Git Bash, from anywhere):  sh deploy/publish-pages.sh
# Commit your changes on main first. The gh-pages branch is rebuilt as one
# "Deploy <commit>" commit each time; developer pages in site/dev are left out.
set -e
cd "$(dirname "$0")/.."
ROOT=$(pwd)
SHA=$(git rev-parse --short HEAD)
TMP=$(mktemp -d)
trap 'cd "$ROOT"; git worktree remove --force "$TMP" >/dev/null 2>&1 || true; git branch -D pages-tmp >/dev/null 2>&1 || true' EXIT
git worktree add --detach "$TMP" >/dev/null
cd "$TMP"
git checkout --orphan pages-tmp >/dev/null 2>&1
git rm -rfq . >/dev/null
cp -R "$ROOT/site/." .
rm -rf dev
touch .nojekyll
git add -A
git commit -qm "Deploy $SHA"
git push -f origin pages-tmp:gh-pages
echo "Published $SHA to gh-pages."
