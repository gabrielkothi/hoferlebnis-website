# Legt die Issues aus docs/issues.json im Repo an und setzt sie aufs Project-Board.
# Einmalig ausfuehren (sonst entstehen doppelte Issues):
#   gh auth refresh -s project
#   powershell -ExecutionPolicy Bypass -File .\tools\issues-anlegen.ps1

$repo    = "gabrielkothi/hoferlebnis-website"
$owner   = "gabrielkothi"
$projekt = 1

$issues = Get-Content (Join-Path $PSScriptRoot "..\docs\issues.json") -Raw -Encoding UTF8 | ConvertFrom-Json

# Labels fuer die Phasen anlegen (Fehler, falls schon vorhanden, ignorieren)
$issues | ForEach-Object { $_.phase } | Sort-Object -Unique | ForEach-Object {
  gh label create $_ --repo $repo --color "4d7a2e" 2>$null | Out-Null
}

foreach ($i in $issues) {
  $text = if ($i.text) { $i.text } else { "Siehe PLAN.md." }
  $url = gh issue create --repo $repo --title $i.titel --body $text --label $i.phase
  if ($LASTEXITCODE -eq 0) {
    gh project item-add $projekt --owner $owner --url $url | Out-Null
    Write-Host "OK   $($i.titel)" -ForegroundColor Green
  } else {
    Write-Host "FEHL $($i.titel)" -ForegroundColor Red
  }
}
Write-Host "Fertig."
