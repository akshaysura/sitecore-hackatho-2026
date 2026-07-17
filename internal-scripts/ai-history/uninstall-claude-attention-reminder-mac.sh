#!/bin/bash

CLAUDE_DIR="$HOME/.claude"
SETTINGS="$CLAUDE_DIR/settings.json"
SCRIPTS_DIR="$CLAUDE_DIR/scripts"
LOCK_FILE="$CLAUDE_DIR/attention-needed.lock"

if [ -f "$LOCK_FILE" ]; then
  rm -f "$LOCK_FILE"
  echo "Cleared lock file (any running reminder will stop within 1 second)."
fi

if [ -f "$SETTINGS" ]; then
  cp "$SETTINGS" "$SETTINGS.bak"
  echo "Backed up settings.json to settings.json.bak"

  if command -v jq >/dev/null 2>&1; then
    TMP=$(mktemp)
    jq 'del(.hooks)' "$SETTINGS" > "$TMP" && mv "$TMP" "$SETTINGS"

    # If file is now empty object, remove it entirely
    if [ "$(jq 'length' "$SETTINGS")" = "0" ]; then
      rm -f "$SETTINGS"
      echo "settings.json was empty after removal, deleted the file."
    else
      echo "Removed hooks block from settings.json"
    fi
  else
    # No jq, just delete settings (the backup is there if needed)
    rm -f "$SETTINGS"
    echo "jq not installed, removed settings.json entirely. Backup is at settings.json.bak."
  fi
fi

if [ -d "$SCRIPTS_DIR" ]; then
  rm -rf "$SCRIPTS_DIR"
  echo "Deleted $SCRIPTS_DIR"
fi

echo ""
echo "Done. Restart Claude Code."