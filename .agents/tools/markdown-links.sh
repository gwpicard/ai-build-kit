# Sourced by the validator with ROOT and fail set. Keep mdfiles for the skill-path scan.
# Every local Markdown link resolves.
mdfiles=$(git -C "$ROOT" ls-files --cached --others --exclude-standard -- '*.md' |
  while IFS= read -r path; do
    [ ! -f "$ROOT/$path" ] || printf '%s\n' "$ROOT/$path"
  done)
while IFS= read -r mdfile; do
  [ -n "$mdfile" ] || continue
  # The public README lives one level down in the maintainer source, then moves
  # to the release root. Resolve its links where readers will open them.
  case "$mdfile" in
    "$ROOT/README.md") dir=$ROOT ;;
    *) dir=$(dirname "$mdfile") ;;
  esac
  matches=$(grep -noE '\[[^]]*\]\([^)]*\)' "$mdfile" || true)
  [ -n "$matches" ] || continue
  while IFS=: read -r lineno full; do
    [ -n "$lineno" ] || continue
    inside="${full#*(}"
    path="${inside%)}"
    case "$path" in
      http://*|https://*|mailto:*|"#"*|"") continue ;;
      # Site addresses in source pages and their inputs resolve to a site page.
      /ai-build-kit/*)
        case "$mdfile" in
          "$ROOT"/site/src/content/docs/*) continue ;;
          "$ROOT"/site/data/*|"$ROOT"/docs/COMPATIBILITY.md)
            route=${path%%#*}
            route=${route#/ai-build-kit/}
            route=${route%/}
            if [ -f "$ROOT/site/src/content/docs/$route.md" ] ||
               [ -f "$ROOT/site/src/content/docs/$route.mdx" ]; then
              continue
            fi
            ;;
        esac
        ;;
    esac
    path_noanchor="${path%%#*}"
    [ -n "$path_noanchor" ] || continue
    case "$mdfile:$path_noanchor" in
      *:/*)
        target="$ROOT$path_noanchor"
        ;;
      *)
        target="$dir/$path_noanchor"
        ;;
    esac
    # The public README's links resolve from the release root, where the files
    # it points at sit beside it. They sit beside it here too now, so no detour
    # is needed; the branch is kept because a link may still be written relative
    # to the release rather than to this tree.
    if [ "$mdfile" = "$ROOT/README.md" ] && [ ! -e "$target" ] \
      && [ -e "$ROOT/$path_noanchor" ]; then
      target="$ROOT/$path_noanchor"
    fi
    if [ ! -e "$target" ]; then
      fail "$mdfile:$lineno: broken link -> $path"
    fi
  done <<MATCHES
$matches
MATCHES
done <<MDFILES
$mdfiles
MDFILES

# Every skill/reference/template path named anywhere (including backtick code
# spans, not just markdown links) resolves.
pathrefs=$(printf '%s\n' "$mdfiles" | while IFS= read -r mdfile; do
  [ -z "$mdfile" ] || grep -HnoE '\.agents/(skills|tests|guard|hooks|tools)/[A-Za-z0-9_./-]+\.(md|sh)' "$mdfile" || true
done | sort -u)
while IFS=: read -r reffile lineno relpath; do
  [ -n "$relpath" ] || continue
  # .agents/hooks/session-start.sh is a project path that start creates from
  # templates/foundation/session-start.sh. It deliberately does not exist in
  # this repository, because the kit's own source must never wire a project
  # session hook into itself. Its real source is asserted separately below.
  case "$relpath" in
    .agents/hooks/session-start.sh) continue ;;
  esac
  target="$ROOT/$relpath"
  if [ ! -e "$target" ]; then
    fail "$reffile:$lineno: referenced path does not exist -> $relpath"
  fi
done <<PATHREFS
$pathrefs
PATHREFS
