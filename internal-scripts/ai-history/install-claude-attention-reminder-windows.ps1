$claudeDir = "$env:USERPROFILE\.claude"
$scriptsDir = "$claudeDir\scripts"
if (-not (Test-Path $scriptsDir)) { New-Item -ItemType Directory -Path $scriptsDir -Force | Out-Null }

# The escalating reminder script
$reminderScript = @'
$lockFile = "$env:USERPROFILE\.claude\attention-needed.lock"
New-Item -ItemType File -Path $lockFile -Force | Out-Null

# Escalation stages: (sound, wait_seconds_after)
# Starts gentle and far apart, ends urgent and rapid
$stages = @(
  @{ Sound = 'C:\Windows\Media\notify.wav';              Wait = 30 },  # gentle, 30s gap
  @{ Sound = 'C:\Windows\Media\notify.wav';              Wait = 30 },
  @{ Sound = 'C:\Windows\Media\chimes.wav';              Wait = 20 },  # noticeable, 20s gap
  @{ Sound = 'C:\Windows\Media\chimes.wav';              Wait = 20 },
  @{ Sound = 'C:\Windows\Media\Windows Exclamation.wav'; Wait = 10 },  # urgent, 10s gap
  @{ Sound = 'C:\Windows\Media\Windows Exclamation.wav'; Wait = 10 },
  @{ Sound = 'C:\Windows\Media\Ring05.wav';              Wait = 5 }    # phone ring, 5s gap, repeats forever
)

$stageIndex = 0
while (Test-Path $lockFile) {
  $current = $stages[[Math]::Min($stageIndex, $stages.Count - 1)]
  if (Test-Path $current.Sound) {
    (New-Object Media.SoundPlayer $current.Sound).PlaySync()
  }
  $waitSeconds = $current.Wait
  for ($i = 0; $i -lt $waitSeconds; $i++) {
    if (-not (Test-Path $lockFile)) { exit }
    Start-Sleep -Seconds 1
  }
  $stageIndex++
}
'@
Set-Content "$scriptsDir\claude-attention-reminder.ps1" -Value $reminderScript -Encoding UTF8

# Stop reminder script
$stopReminderScript = @'
$lockFile = "$env:USERPROFILE\.claude\attention-needed.lock"
if (Test-Path $lockFile) { Remove-Item $lockFile -Force }
'@
Set-Content "$scriptsDir\stop-attention-reminder.ps1" -Value $stopReminderScript -Encoding UTF8

# Settings
$settingsPath = "$claudeDir\settings.json"

$startReminderCmd = "powershell -WindowStyle Hidden -Command `"Start-Process powershell -WindowStyle Hidden -ArgumentList '-ExecutionPolicy','Bypass','-File','$scriptsDir\claude-attention-reminder.ps1'`""
$stopReminderCmd  = "powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$scriptsDir\stop-attention-reminder.ps1`""
$taskCompleteCmd  = "powershell -c `"(New-Object Media.SoundPlayer 'C:\Windows\Media\tada.wav').PlaySync()`""

$hooksBlock = [ordered]@{
  Notification = @(
    [ordered]@{
      matcher = ""
      hooks = @([ordered]@{ type = "command"; command = $startReminderCmd })
    }
  )
  UserPromptSubmit = @(
    [ordered]@{
      matcher = ""
      hooks = @([ordered]@{ type = "command"; command = $stopReminderCmd })
    }
  )
  Stop = @(
    [ordered]@{
      matcher = ""
      hooks = @(
        [ordered]@{ type = "command"; command = $stopReminderCmd },
        [ordered]@{ type = "command"; command = $taskCompleteCmd }
      )
    }
  )
}

function ConvertTo-Hashtable {
  param($obj)
  if ($null -eq $obj) { return $null }
  if ($obj -is [System.Collections.IEnumerable] -and $obj -isnot [string]) {
    return @($obj | ForEach-Object { ConvertTo-Hashtable $_ })
  }
  if ($obj -is [psobject]) {
    $ht = [ordered]@{}
    $obj.PSObject.Properties | ForEach-Object { $ht[$_.Name] = ConvertTo-Hashtable $_.Value }
    return $ht
  }
  return $obj
}

if (Test-Path $settingsPath) {
  try {
    $raw = Get-Content $settingsPath -Raw
    $existing = if ([string]::IsNullOrWhiteSpace($raw)) { [ordered]@{} } else { ConvertTo-Hashtable (ConvertFrom-Json $raw) }
  } catch {
    Copy-Item $settingsPath "$settingsPath.bak" -Force
    $existing = [ordered]@{}
  }
  $existing["hooks"] = $hooksBlock
  $existing | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8
} else {
  ([ordered]@{ hooks = $hooksBlock }) | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8
}

Write-Host "Done. Restart Claude Code to load the hooks." -ForegroundColor Green
Write-Host ""
Write-Host "Escalation timeline:" -ForegroundColor Cyan
Write-Host "  0s:    gentle notify chime"
Write-Host "  30s:   notify chime again"
Write-Host "  60s:   chimes.wav (more noticeable)"
Write-Host "  80s:   chimes.wav again"
Write-Host "  100s:  Windows Exclamation (urgent)"
Write-Host "  110s:  Exclamation again"
Write-Host "  120s+: Ring05 phone ring every 5s until answered"
Write-Host ""
Write-Host "Files installed:" -ForegroundColor Gray
Write-Host "  $scriptsDir\claude-attention-reminder.ps1"
Write-Host "  $scriptsDir\stop-attention-reminder.ps1"