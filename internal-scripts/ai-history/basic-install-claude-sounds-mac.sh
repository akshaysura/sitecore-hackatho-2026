#!/bin/bash

CLAUDE_DIR="$HOME/.claude"
SETTINGS="$CLAUDE_DIR/settings.json"

mkdir -p "$CLAUDE_DIR"

# Backup existing settings if present
if [ -f "$SETTINGS" ]; then
  cp "$SETTINGS" "$SETTINGS.bak"
  echo "Backed up existing settings to $SETTINGS.bak"
fi

# Build hooks block
HOOKS_JSON='{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Purr.aiff"
          }
        ]
      }
    ],
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Funk.aiff"
          }
        ]
      }
    ]
  }
}'

# Merge with existing settings using jq if available, otherwise overwrite
if [ -f "$SETTINGS" ] && command -v jq >/dev/null 2>&1; then
  TMP=$(mktemp)
  jq --argjson new "$HOOKS_JSON" '. + $new' "$SETTINGS" > "$TMP" && mv "$TMP" "$SETTINGS"
else
  echo "$HOOKS_JSON" > "$SETTINGS"
fi

echo "Done. Restart Claude Code to load the hooks."
echo "Testing sounds..."
afplay /System/Library/Sounds/Purr.aiff
afplay /System/Library/Sounds/Funk.aiff