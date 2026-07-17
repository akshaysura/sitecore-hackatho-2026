#!/bin/bash

CLAUDE_DIR="$HOME/.claude"
SCRIPTS_DIR="$CLAUDE_DIR/scripts"
SETTINGS="$CLAUDE_DIR/settings.json"

mkdir -p "$SCRIPTS_DIR"

# The escalating reminder script
cat > "$SCRIPTS_DIR/claude-attention-reminder.sh" << 'REMINDER_EOF'
#!/bin/bash
LOCK_FILE="$HOME/.claude/attention-needed.lock"
touch "$LOCK_FILE"

# Escalation stages: "sound_path|wait_seconds_after"
# Starts gentle and far apart, ends urgent and rapid
STAGES=(
  "/System/Library/Sounds/Tink.aiff|30"        # gentle, 30s gap
  "/System/Library/Sounds/Tink.aiff|30"
  "/System/Library/Sounds/Pop.aiff|20"         # noticeable, 20s gap
  "/System/Library/Sounds/Pop.aiff|20"
  "/System/Library/Sounds/Purr.aiff|10"        # urgent, 10s gap
  "/System/Library/Sounds/Purr.aiff|10"
  "/System/Library/Sounds/Sosumi.aiff|5"       # final, 5s gap, repeats forever
)

STAGE_INDEX=0
LAST_STAGE=$((${#STAGES[@]} - 1))

while [ -f "$LOCK_FILE" ]; do
  if [ $STAGE_INDEX -gt $LAST_STAGE ]; then
    CURRENT_INDEX=$LAST_STAGE
  else
    CURRENT_INDEX=$STAGE_INDEX
  fi

  IFS='|' read -r SOUND WAIT <<< "${STAGES[$CURRENT_INDEX]}"

  if [ -f "$SOUND" ]; then
    afplay "$SOUND"
  fi

  for ((i=0; i<WAIT; i++)); do
    if [ ! -f "$LOCK_FILE" ]; then
      exit 0
    fi
    sleep 1
  done

  STAGE_INDEX=$((STAGE_INDEX + 1))
done
REMINDER_EOF

chmod +x "$SCRIPTS_DIR/claude-attention-reminder.sh"

# Stop reminder script
cat > "$SCRIPTS_DIR/stop-attention-reminder.sh" << 'STOP_EOF'
#!/bin/bash
LOCK_FILE="$HOME/.claude/attention-needed.lock"
if [ -f "$LOCK_FILE" ]; then
  rm -f "$LOCK_FILE"
fi
STOP_EOF

chmod +x "$SCRIPTS_DIR/stop-attention-reminder.sh"

# Backup existing settings if present
if [ -f "$SETTINGS" ]; then
  cp "$SETTINGS" "$SETTINGS.bak"
  echo "Backed up existing settings.json to settings.json.bak"
fi

# Build hooks JSON
HOOKS_JSON=$(cat << EOF
{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "nohup bash $SCRIPTS_DIR/claude-attention-reminder.sh > /dev/null 2>&1 &"
          }
        ]
      }
    ],
    "UserPromptSubmit": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "bash $SCRIPTS_DIR/stop-attention-reminder.sh"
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
            "command": "bash $SCRIPTS_DIR/stop-attention-reminder.sh"
          },
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Glass.aiff"
          }
        ]
      }
    ]
  }
}
EOF
)

# Merge with existing settings using jq if available, otherwise overwrite
if [ -f "$SETTINGS" ] && command -v jq >/dev/null 2>&1; then
  TMP=$(mktemp)
  jq --argjson new "$HOOKS_JSON" '. + $new' "$SETTINGS" > "$TMP" && mv "$TMP" "$SETTINGS"
else
  echo "$HOOKS_JSON" > "$SETTINGS"
fi

echo ""
echo "Done. Restart Claude Code to load the hooks."
echo ""
echo "Escalation timeline:"
echo "  0s:    gentle Tink"
echo "  30s:   Tink again"
echo "  60s:   Pop (more noticeable)"
echo "  80s:   Pop again"
echo "  100s:  Purr (urgent)"
echo "  110s:  Purr again"
echo "  120s+: Sosumi every 5s until answered"
echo ""
echo "Files installed:"
echo "  $SCRIPTS_DIR/claude-attention-reminder.sh"
echo "  $SCRIPTS_DIR/stop-attention-reminder.sh"