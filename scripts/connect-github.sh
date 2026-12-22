#!/bin/sh
# Configure a single existing GitHub repository after the owner selects it.
set -eu
cd "$(git rev-parse --show-toplevel)"
if [ "$#" != 1 ] || ! node -e 'process.exit(/^[a-zA-Z0-9][a-zA-Z0-9-]*\/[a-zA-Z0-9_][a-zA-Z0-9_.-]*$/.test(process.argv[1]) ? 0 : 1)' -- "$1"; then
  echo 'Usage: sh scripts/connect-github.sh OWNER/REPOSITORY' >&2
  exit 2
fi
url="https://github.com/${1%.git}.git"
if [ "$(git symbolic-ref -q HEAD)" != refs/heads/main ] || [ -n "$(git status --porcelain)" ]; then
  echo 'Start from a clean checkout of main.' >&2
  exit 1
fi
sh scripts/check.sh
if git config --get core.hooksPath >/dev/null; then
  echo 'Custom Git hooks are configured. Review them before enabling automatic pushes.' >&2
  exit 1
fi
hook=$(git rev-parse --git-path hooks/post-commit)
if [ -L "$hook" ] || { [ -e "$hook" ] && ! cmp -s scripts/post-commit "$hook"; }; then
  echo 'An existing post-commit hook needs review.' >&2
  exit 1
fi
if ! git remote | grep -qx github; then
  git remote add github "$url"
fi
if [ "$(git remote get-url --push --all github)" != "$url" ] || [ "$(git remote get-url --all github)" != "$url" ]; then
  echo 'The existing github remote differs. No changes were pushed.' >&2
  exit 1
fi
git push --no-follow-tags --set-upstream github refs/heads/main:refs/heads/main
actual=$(git ls-remote --exit-code github refs/heads/main | cut -f1)
[ "$actual" = "$(git rev-parse HEAD)" ] || { echo 'Could not confirm the GitHub commit.' >&2; exit 1; }
mkdir -p "$(dirname "$hook")"
install -m 755 scripts/post-commit "$hook"
git config --local ricci.githubURL "$url"
echo "Verified $actual. Future commits to main in this clone will attempt a push to $url."
