#!/bin/bash
# Publishes the Core Curriculum teaching sessions from the Obsidian vault to the Quartz site.
# Copies only Radiology Study/Core Curriculum (+ the figures those notes embed), then pushes
# to GitHub, where GitHub Actions rebuilds the site. Safe to run as often as you like.
set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"

DEFAULT_VAULT="$HOME/Documents/Mitul's Vault"
VAULT="${VAULT:-$DEFAULT_VAULT}"
SRC="$VAULT/Radiology Study/Core Curriculum"
FIGS="$VAULT/Radiology Study"          # where embedded images are looked up
SITE="${SITE:-$HOME/quartz-site}"
NO_PUSH="${NO_PUSH:-0}"

[ -d "$SRC" ] || { echo "Can't find $SRC"; exit 1; }
[ -d "$SITE/.git" ] || [ "$NO_PUSH" = 1 ] || { echo "Can't find the site repo at $SITE"; exit 1; }

LOCK="$SITE/.sync.lock"
if ! mkdir "$LOCK" 2>/dev/null; then echo "Another sync is running"; exit 0; fi
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE" "$LOCK"' EXIT

# 1. Copy the Core Curriculum folder
rsync -a --exclude '.DS_Store' "$SRC/" "$STAGE/"

# 2. Drop sample/draft notes (frontmatter "type: sample" or "publish: false")
grep -rlE '^(type: sample|publish: false)[[:space:]]*$' --include='*.md' "$STAGE" 2>/dev/null \
  | while IFS= read -r f; do rm -f "$f"; done || true

# 3. Homepage = Core Curriculum Home
if [ -f "$STAGE/Core Curriculum Home.md" ]; then
  awk 'NR==1 && $0=="---" {print; print "title: Radiology Core Curriculum"; next} {print}' \
    "$STAGE/Core Curriculum Home.md" > "$STAGE/index.md"
fi

# 4. Point the Session Log base at the published folder layout
for b in "$STAGE"/*.base; do
  [ -f "$b" ] || continue
  sed -i '' -e 's|file.inFolder("Radiology Study/Core Curriculum/|file.inFolder("|g' "$b" 2>/dev/null \
    || sed -i -e 's|file.inFolder("Radiology Study/Core Curriculum/|file.inFolder("|g' "$b"
done

# 5. Copy every image the notes embed (they live in Knowledge/_figures)
mkdir -p "$STAGE/_img"
grep -rhoE '!\[\[[^]|#]+\.(jpe?g|png|gif|webp|svg)' --include='*.md' "$STAGE" 2>/dev/null \
  | sed -E 's/^!\[\[//' | sort -u | while IFS= read -r img; do
    name="$(basename "$img")"
    [ -e "$STAGE/_img/$name" ] && continue
    hit="$(find "$FIGS" -type f -name "$name" -print -quit 2>/dev/null || true)"
    if [ -n "$hit" ]; then cp "$hit" "$STAGE/_img/$name"; else echo "missing image: $name"; fi
  done || true

# 6. Mirror into the site's content folder
mkdir -p "$SITE/content"
rsync -a --delete --checksum "$STAGE/" "$SITE/content/"

[ "$NO_PUSH" = 1 ] && { echo "Content updated (no push)."; exit 0; }

# 7. Commit and push only if something changed
cd "$SITE"
git add -A content
if git diff --cached --quiet; then
  echo "$(date '+%F %T') no changes"
  exit 0
fi
git commit -q -m "Update sessions $(date '+%F %H:%M')"
git pull -q --rebase origin "$(git branch --show-current)" || true
git push -q origin HEAD
URL="$(grep -m1 'baseUrl:' quartz.config.yaml | awk '{print $2}')"
echo "$(date '+%F %T') pushed. The site rebuilds in about 2 minutes: https://$URL"
