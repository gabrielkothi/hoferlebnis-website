# Hoferlebnis - Entwicklungsumgebung einrichten
# Ausfuehren in PowerShell (keine Administratorrechte noetig; winget fragt bei Bedarf selbst nach):
#   powershell -ExecutionPolicy Bypass -File .\setup.ps1
# Bereits installierte Programme und Erweiterungen werden uebersprungen bzw. aktualisiert.

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# winget meldet "bereits installiert" bzw. "kein Update verfuegbar" mit eigenen Exit-Codes
$wingetOkCodes = @(0, -1978335189, -1978335135)
$failures = [System.Collections.Generic.List[string]]::new()

function Test-Command([string]$Name) {
  return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

if (-not (Test-Command 'winget')) {
  Write-Host 'winget fehlt. Bitte "App Installer" aus dem Microsoft Store installieren und erneut starten.' -ForegroundColor Red
  exit 1
}

Write-Host '== Software installieren (winget) ==' -ForegroundColor Green
$packages = @(
  'Microsoft.VisualStudioCode',
  'Git.Git',
  'OpenJS.NodeJS.LTS',
  'GitHub.cli'
)
foreach ($package in $packages) {
  winget install --id $package -e --accept-source-agreements --accept-package-agreements
  if ($wingetOkCodes -notcontains $LASTEXITCODE) { $failures.Add("winget $package") }
}

# PATH fuer diese Sitzung aktualisieren, damit node, npm, git und code sofort gefunden werden
$env:Path = [System.Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
            [System.Environment]::GetEnvironmentVariable('Path', 'User')

Write-Host '== pnpm installieren ==' -ForegroundColor Green
# pnpm ueber npm installieren (braucht keine Admin-Rechte, anders als corepack enable)
npm install -g pnpm@10.28.0
if ($LASTEXITCODE -ne 0) { $failures.Add('pnpm') }
# Damit PowerShell die pnpm-Skripte ausfuehren darf (nur fuer den aktuellen Benutzer)
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force

Write-Host '== VS Code Erweiterungen installieren ==' -ForegroundColor Green
$extensions = @(
  'astro-build.astro-vscode',
  'bradlc.vscode-tailwindcss',
  'esbenp.prettier-vscode',
  'dbaeumer.vscode-eslint',
  'eamodio.gitlens',
  'github.vscode-pull-request-github',
  'usernamehw.errorlens',
  'editorconfig.editorconfig',
  'streetsidesoftware.code-spell-checker',
  'streetsidesoftware.code-spell-checker-german',
  'unifiedjs.vscode-mdx',
  'yzhang.markdown-all-in-one'
)
if (Test-Command 'code') {
  foreach ($extension in $extensions) {
    code --install-extension $extension --force
    if ($LASTEXITCODE -ne 0) { $failures.Add("Erweiterung $extension") }
  }
} else {
  $failures.Add('VS Code (Befehl "code" nicht gefunden, Terminal neu starten)')
}

Write-Host '== Versionen ==' -ForegroundColor Green
foreach ($tool in @('git', 'node', 'pnpm', 'gh')) {
  if (Test-Command $tool) { & $tool --version } else { $failures.Add("$tool nicht gefunden") }
}

if ($failures.Count -gt 0) {
  Write-Host 'Nicht alles hat geklappt:' -ForegroundColor Red
  $failures | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
  exit 1
}
Write-Host 'Fertig.' -ForegroundColor Green
exit 0
