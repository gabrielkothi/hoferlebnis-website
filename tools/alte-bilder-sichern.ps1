# Laedt alle Bilder der alten Website nach .\alt\bilder herunter.
# Ausfuehren im Projektordner:
#   powershell -ExecutionPolicy Bypass -File .\tools\alte-bilder-sichern.ps1

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$baseUrl = 'https://www.hoferlebnis.at/images'
$targetDirectory = Join-Path $PSScriptRoot '..\alt\bilder'
New-Item -ItemType Directory -Force -Path $targetDirectory | Out-Null
$failed = 0

$files = @(
  "logo.png", "nadpis_sptrava_top.png",
  "com_droppics/8/sl1.jpg", "com_droppics/8/sl2.jpg", "com_droppics/8/sl3.jpg",
  "com_droppics/9/ueberunsslider1.jpg", "com_droppics/9/ueberunsslider2.jpg",
  "com_droppics/10/angebot1.jpg", "com_droppics/10/angebot2.jpg",
  "com_droppics/11/aktuelles1.jpg",
  "com_droppics/12/slider1.jpg",
  "com_droppics/13/P3270164.JPG", "com_droppics/13/PICT1722.jpg",
  "com_droppics/13/P3270149.JPG", "com_droppics/13/P3250128.JPG",
  "com_droppics/13/P3250111.JPG", "com_droppics/13/P3240095.JPG",
  "com_droppics/13/P3240088.JPG", "com_droppics/13/P3230063.JPG",
  "com_droppics/13/P3230051.JPG", "com_droppics/13/P3210035.JPG",
  "com_droppics/14/sl1.jpg", "com_droppics/14/sl2.jpg", "com_droppics/14/sl3.jpg",
  "com_droppics/14/sl4.jpg", "com_droppics/14/sl5.jpg", "com_droppics/14/sl6.jpg",
  "com_droppics/14/sl7.jpg", "com_droppics/14/sl8.jpg",
  "kindergeburtstag.png", "erlebnisnachmittage.png", "schule_am_bauernhof.png",
  "vermietung.png", "ausfluege.png"
)

foreach ($file in $files) {
  $name = ($file -replace 'com_droppics/', '') -replace '/', '_'
  $outFile = Join-Path $targetDirectory $name
  # Vorhandene Dateien nicht ueberschreiben
  if (Test-Path -LiteralPath $outFile) {
    Write-Host "DA   $name" -ForegroundColor DarkGray
    continue
  }
  try {
    Invoke-WebRequest -Uri "$baseUrl/$file" -OutFile $outFile -UseBasicParsing
    Write-Host "OK   $name" -ForegroundColor Green
  } catch {
    Write-Host "FEHL $file ($($_.Exception.Message))" -ForegroundColor Red
    $failed++
  }
}
Write-Host "Fertig: $targetDirectory"
if ($failed -gt 0) { exit 1 }
exit 0
