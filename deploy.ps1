<#
  Pushes the app to one of the Apps Script projects with clasp.

    .\deploy.ps1 shared        # shared app      (config.local.gs)
    .\deploy.ps1 individual    # individual app  (config.individual.local.gs)
    .\deploy.ps1 individual -BuildOnly   # only assemble build\individual, no push

  Each target needs, in deploy\<target>\ (not committed):
    .clasp.json      scriptId of that Apps Script project, rootDir "."
    appsscript.json  that project's manifest (clasp clone gives it)
#>
param(
  [Parameter(Mandatory = $true)][ValidateSet('shared', 'individual')][string]$Target,
  [switch]$BuildOnly
)
$ErrorActionPreference = 'Stop'

$root = $PSScriptRoot
$src = Join-Path $root 'AppsScript'
$targetDir = Join-Path $root "deploy\$Target"
$build = Join-Path $root "build\$Target"

$configFile = @{ shared = 'config.local.gs'; individual = 'config.individual.local.gs' }[$Target]
$commonFiles = @('script.gs', 'main.html', 'styles.html', 'scripts.html')

$required = @(
  (Join-Path $src $configFile),
  (Join-Path $targetDir '.clasp.json'),
  (Join-Path $targetDir 'appsscript.json')
) + ($commonFiles | ForEach-Object { Join-Path $src $_ })
foreach ($file in $required) {
  if (-not (Test-Path $file)) { throw "Arquivo necessário não encontrado: $file" }
}

# Build folder with exactly the files this project gets. Its contents are
# cleared (not the folder itself, which a terminal may have open).
New-Item -ItemType Directory -Force $build | Out-Null
Get-ChildItem $build -Force | Remove-Item -Recurse -Force
foreach ($file in $commonFiles) { Copy-Item (Join-Path $src $file) $build }
Copy-Item (Join-Path $src $configFile) (Join-Path $build 'config.gs')
Copy-Item (Join-Path $targetDir '.clasp.json') $build
Copy-Item (Join-Path $targetDir 'appsscript.json') $build

Write-Host "Build pronto em build\$Target :"
Get-ChildItem $build -Force | ForEach-Object { Write-Host "  $($_.Name)" }
if ($BuildOnly) { return }

# clasp from PATH, or the default npm global folder
$clasp = (Get-Command clasp -ErrorAction SilentlyContinue).Source
if (-not $clasp) { $clasp = Join-Path $env:APPDATA 'npm\clasp.cmd' }
if (-not (Test-Path $clasp)) { throw 'clasp não encontrado. Instale com: npm install -g @google/clasp' }

Push-Location $build
try {
  # --force: push the manifest without asking (the prompt hangs scripted runs)
  & $clasp push --force
  if ($LASTEXITCODE -ne 0) { throw "clasp push falhou (código $LASTEXITCODE)." }
} finally {
  Pop-Location
}
