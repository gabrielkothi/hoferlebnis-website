# Hoferlebnis - Entwicklungsumgebung einrichten
# Ausfuehren in PowerShell:  powershell -ExecutionPolicy Bypass -File .\setup.ps1

Write-Host "== Software installieren (winget) ==" -ForegroundColor Green
$packages = @(
  "Microsoft.VisualStudioCode",
  "Git.Git",
  "OpenJS.NodeJS.LTS",
  "GitHub.cli"
)
foreach ($p in $packages) {
  winget install --id $p -e --accept-source-agreements --accept-package-agreements
}

# PATH fuer diese Sitzung aktualisieren
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" +
            [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "== pnpm aktivieren ==" -ForegroundColor Green
# pnpm ueber npm installieren (braucht keine Admin-Rechte, anders als corepack enable)
npm install -g pnpm@10.28.0
# Damit PowerShell die pnpm-Skripte ausfuehren darf
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force

Write-Host "== VS Code Erweiterungen installieren ==" -ForegroundColor Green
$extensions = @(
  "astro-build.astro-vscode",
  "bradlc.vscode-tailwindcss",
  "esbenp.prettier-vscode",
  "dbaeumer.vscode-eslint",
  "eamodio.gitlens",
  "github.vscode-pull-request-github",
  "usernamehw.errorlens",
  "editorconfig.editorconfig",
  "streetsidesoftware.code-spell-checker",
  "streetsidesoftware.code-spell-checker-german",
  "unifiedjs.vscode-mdx",
  "yzhang.markdown-all-in-one"
)
foreach ($e in $extensions) {
  code --install-extension $e --force
}

Write-Host "Fertig. Versionen:" -ForegroundColor Green
git --version
node --version
pnpm --version
gh --version
