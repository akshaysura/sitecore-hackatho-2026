$claudeDir = "$env:USERPROFILE\.claude"
$settingsPath = "$claudeDir\settings.json"
$scriptsDir = "$claudeDir\scripts"
$lockFile = "$claudeDir\attention-needed.lock"

if (Test-Path $lockFile) {
  Remove-Item $lockFile -Force
  Write-Host "Cleared lock file (any running reminder will stop within 1 second)." -ForegroundColor Yellow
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
  Copy-Item $settingsPath "$settingsPath.bak" -Force
  Write-Host "Backed up settings.json to settings.json.bak" -ForegroundColor Gray
  try {
    $raw = Get-Content $settingsPath -Raw
    if (-not [string]::IsNullOrWhiteSpace($raw)) {
      $existing = ConvertTo-Hashtable (ConvertFrom-Json $raw)
      if ($existing.Contains("hooks")) {
        $existing.Remove("hooks")
        Write-Host "Removed hooks block from settings.json" -ForegroundColor Green
      }
      if ($existing.Count -eq 0) {
        Remove-Item $settingsPath -Force
      } else {
        $existing | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8
      }
    }
  } catch {
    Write-Host "Could not parse settings.json. Backup is at settings.json.bak." -ForegroundColor Red
  }
}

if (Test-Path $scriptsDir) {
  Remove-Item $scriptsDir -Recurse -Force
  Write-Host "Deleted $scriptsDir" -ForegroundColor Green
}

Write-Host ""
Write-Host "Done. Restart Claude Code." -ForegroundColor Cyan