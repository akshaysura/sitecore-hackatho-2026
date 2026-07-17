# Create the .claude directory if missing
$claudeDir = "$env:USERPROFILE\.claude"
if (-not (Test-Path $claudeDir)) { New-Item -ItemType Directory -Path $claudeDir | Out-Null }

$settingsPath = "$claudeDir\settings.json"

# Build hooks as an ordered hashtable
$hooksBlock = [ordered]@{
  Notification = @(
    [ordered]@{
      matcher = ""
      hooks = @(
        [ordered]@{
          type = "command"
          command = "powershell -c `"(New-Object Media.SoundPlayer 'C:\Windows\Media\Windows Exclamation.wav').PlaySync()`""
        }
      )
    }
  )
  Stop = @(
    [ordered]@{
      matcher = ""
      hooks = @(
        [ordered]@{
          type = "command"
          command = "powershell -c `"(New-Object Media.SoundPlayer 'C:\Windows\Media\tada.wav').PlaySync()`""
        }
      )
    }
  )
}

# Convert existing JSON (PSCustomObject) to a hashtable manually if needed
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
    if ([string]::IsNullOrWhiteSpace($raw)) {
      $existing = [ordered]@{}
    } else {
      $existing = ConvertTo-Hashtable (ConvertFrom-Json $raw)
    }
  } catch {
    Write-Host "Could not parse existing settings.json, backing up and starting fresh." -ForegroundColor Yellow
    Copy-Item $settingsPath "$settingsPath.bak" -Force
    $existing = [ordered]@{}
  }
  $existing["hooks"] = $hooksBlock
  $existing | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8
} else {
  ([ordered]@{ hooks = $hooksBlock }) | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8
}

Write-Host "Done. Restart Claude Code to load the hooks." -ForegroundColor Green
Write-Host "Testing sounds..."
(New-Object Media.SoundPlayer 'C:\Windows\Media\Windows Exclamation.wav').PlaySync()
(New-Object Media.SoundPlayer 'C:\Windows\Media\tada.wav').PlaySync()