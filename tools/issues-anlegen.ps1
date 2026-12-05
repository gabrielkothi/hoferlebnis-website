# Legt die Issues aus docs/issues.json im Repo an und setzt sie aufs Project-Board.
# Einmalig ausfuehren (sonst entstehen doppelte Issues):
#   gh auth refresh -s project
#   powershell -ExecutionPolicy Bypass -File .\tools\issues-anlegen.ps1

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repo          = 'gabrielkothi/hoferlebnis-website'
$owner         = 'gabrielkothi'
$projectNumber = 1

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Host 'GitHub CLI (gh) fehlt. Zuerst setup.ps1 ausfuehren.' -ForegroundColor Red
  exit 1
}

$issues = Get-Content -LiteralPath (Join-Path $PSScriptRoot '..\docs\issues.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$failed = 0

# Labels fuer die Phasen anlegen (Fehler, falls schon vorhanden, ignorieren)
# (Stderr-Umleitung von gh wuerde mit ErrorActionPreference 'Stop' in Windows PowerShell abbrechen)
$ErrorActionPreference = 'Continue'
$issues | ForEach-Object { $_.phase } | Sort-Object -Unique | ForEach-Object {
  gh label create $_ --repo $repo --color '4d7a2e' 2>$null | Out-Null
}
$ErrorActionPreference = 'Stop'

foreach ($issue in $issues) {
  $body = if ($issue.text) { $issue.text } else { 'Siehe PLAN.md.' }
  $url = gh issue create --repo $repo --title $issue.titel --body $body --label $issue.phase
  if ($LASTEXITCODE -eq 0) {
    gh project item-add $projectNumber --owner $owner --url $url | Out-Null
    Write-Host "OK   $($issue.titel)" -ForegroundColor Green
  } else {
    Write-Host "FEHL $($issue.titel)" -ForegroundColor Red
    $failed++
  }
}
Write-Host 'Fertig.'
if ($failed -gt 0) { exit 1 }
exit 0
