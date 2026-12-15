<#
.SYNOPSIS
    Publish 06_Entregas/pitch_deck/ to origin/gh-pages on Windows PowerShell 5.1.
    Always publishes to:
      https://matheusmendes720.github.io/PetroShield-GranPrix_Nacional_2026/
#>
param(
    [string]$Message = "chore(pitch): sync TCC 18-slide deck, assets & live hub link"
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$Src = Join-Path $RepoRoot "06_Entregas\pitch_deck"
$Branch = "gh-pages"
$Remote = "origin"
$Url = "https://matheusmendes720.github.io/PetroShield-GranPrix_Nacional_2026/"

Set-Location $RepoRoot
python scripts/build_pitch_decks.py
if ($LASTEXITCODE -ne 0) { throw "build_pitch_decks.py failed" }
git fetch $Remote $Branch
if ($LASTEXITCODE -ne 0) { throw "git fetch failed" }

$Wt = Join-Path ([System.IO.Path]::GetTempPath()) ("gh-pages-" + [System.Guid]::NewGuid().ToString("N").Substring(0, 8))
try {
    git worktree add --force $Wt $Branch | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "git worktree add failed" }

    Get-ChildItem -Force $Wt | Where-Object { $_.Name -ne ".git" } | Remove-Item -Recurse -Force
    Copy-Item (Join-Path $Src "index.html") (Join-Path $Wt "index.html") -Force
    if (Test-Path (Join-Path $Src "canvas.html")) {
        Copy-Item (Join-Path $Src "canvas.html") (Join-Path $Wt "canvas.html") -Force
    }
    if (Test-Path (Join-Path $Src "assets")) {
        Copy-Item (Join-Path $Src "assets") (Join-Path $Wt "assets") -Recurse -Force
    }
    foreach ($v in @("v3m", "v5m", "v10m")) {
        if (Test-Path (Join-Path $Src $v)) {
            Copy-Item (Join-Path $Src $v) (Join-Path $Wt $v) -Recurse -Force
        }
    }
    New-Item -ItemType Directory -Path (Join-Path $Wt "diagrams") -Force | Out-Null
    Get-ChildItem (Join-Path $Src "diagrams\*.svg") -ErrorAction SilentlyContinue | ForEach-Object {
        Copy-Item $_.FullName (Join-Path $Wt "diagrams\$($_.Name)") -Force
    }

    git -C $Wt add -A
    $diff = git -C $Wt status --porcelain
    if (-not $diff) {
        Write-Host "GH Pages: nada novo para publicar." -ForegroundColor Yellow
    } else {
        git -C $Wt -c user.name="Matheus Mendes." -c user.email="datamaster720@gmail.com" commit -qm $Message
        if ($LASTEXITCODE -ne 0) { throw "commit failed" }
        git -C $Wt push $Remote $Branch
        if ($LASTEXITCODE -ne 0) { throw "push failed" }
        Write-Host "GH Pages: push feito -> $Branch ($Message)" -ForegroundColor Green
    }
} finally {
    git worktree remove --force $Wt 2>$null | Out-Null
    if (Test-Path $Wt) { Remove-Item -Recurse -Force $Wt -ErrorAction SilentlyContinue }
}

foreach ($p in @("", "v3m/", "v5m/", "v10m/", "canvas.html")) {
    $u = "$Url$p"
    try {
        $resp = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 10
        Write-Host "URL: $u (HTTP $($resp.StatusCode))" -ForegroundColor Cyan
    } catch {
        Write-Host "URL: $u (probe failed: $($_.Exception.Message))" -ForegroundColor Yellow
    }
}
