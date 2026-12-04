# Laedt alle Bilder der alten Website nach .\alt\bilder herunter.
# Ausfuehren im Projektordner:
#   powershell -ExecutionPolicy Bypass -File .\tools\alte-bilder-sichern.ps1

$base = "https://www.hoferlebnis.at/images"
$ziel = Join-Path $PSScriptRoot "..\alt\bilder"
New-Item -ItemType Directory -Force -Path $ziel | Out-Null

$dateien = @(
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

foreach ($d in $dateien) {
  $name = ($d -replace "com_droppics/", "") -replace "/", "_"
  $out = Join-Path $ziel $name
  try {
    Invoke-WebRequest -Uri "$base/$d" -OutFile $out -UseBasicParsing
    Write-Host "OK   $name" -ForegroundColor Green
  } catch {
    Write-Host "FEHL $d" -ForegroundColor Red
  }
}
Write-Host "Fertig: $ziel"
