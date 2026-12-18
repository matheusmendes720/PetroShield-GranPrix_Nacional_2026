<#
.SYNOPSIS
    Normalizes resolution/FPS and stitches multiple MP4 clips with optional loudness-normalized audio.

.DESCRIPTION
    Windows PowerShell 5.1 compatible script for combining Hyperframes renders and Veo 3.1 clips
    with ElevenLabs narration using FFmpeg concat + EBU R128 loudness normalization (I=-14, TP=-1.5, LRA=11).

.EXAMPLE
    .\scripts\concat_timeline.ps1 -Clips @("output\HF-01_9x16.mp4", "veo\shot_02.mp4") -Audio "audio\narration.mp3" -Out "output\final_tcc.mp4"
#>

param(
    [Parameter(Mandatory = $true)]
    [string[]]$Clips,

    [Parameter(Mandatory = $false)]
    [string]$Audio = "",

    [Parameter(Mandatory = $true)]
    [string]$Out,

    [Parameter(Mandatory = $false)]
    [ValidateSet("9x16", "16x9")]
    [string]$Aspect = "9x16",

    [Parameter(Mandatory = $false)]
    [int]$Fps = 30
)

$ErrorActionPreference = "Stop"

# 1. Verify ffmpeg is available
$ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpegCmd) {
    Write-Error "ffmpeg was not found on PATH. Install it with: winget install Gyan.FFmpeg"
    exit 1
}

if ($Clips.Count -eq 0) {
    Write-Error "At least one input clip must be provided in -Clips."
    exit 1
}

# 2. Validate input files
$resolvedClips = @()
foreach ($clip in $Clips) {
    if (-not (Test-Path -LiteralPath $clip)) {
        Write-Error "Input clip not found: $clip"
        exit 1
    }
    $resolvedClips += (Resolve-Path -LiteralPath $clip).Path
}

$hasAudio = -not [string]::IsNullOrWhiteSpace($Audio)
$resolvedAudio = ""
if ($hasAudio) {
    if (-not (Test-Path -LiteralPath $Audio)) {
        Write-Error "Audio file not found: $Audio"
        exit 1
    }
    $resolvedAudio = (Resolve-Path -LiteralPath $Audio).Path
}

# 3. Ensure output directory exists
$outDir = Split-Path -Parent $Out
if (-not [string]::IsNullOrWhiteSpace($outDir)) {
    if (-not (Test-Path -LiteralPath $outDir)) {
        New-Item -ItemType Directory -Path $outDir -Force | Out-Null
    }
}

# 4. Target dimensions
if ($Aspect -eq "16x9") {
    $width = 1920
    $height = 1080
} else {
    $width = 1080
    $height = 1920
}

# 5. Build FFmpeg arguments and filter_complex
$ffmpegArgs = @("-y")
foreach ($clipPath in $resolvedClips) {
    $ffmpegArgs += "-i"
    $ffmpegArgs += $clipPath
}

if ($hasAudio) {
    $ffmpegArgs += "-i"
    $ffmpegArgs += $resolvedAudio
}

$filterParts = @()
$concatInputs = ""

for ($i = 0; $i -lt $resolvedClips.Count; $i++) {
    $scaleFilter = "[${i}:v]scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=${Fps},format=yuv420p[v${i}]"
    $filterParts += $scaleFilter
    $concatInputs += "[v${i}]"
}

$filterParts += "${concatInputs}concat=n=$($resolvedClips.Count):v=1:a=0[vout]"

if ($hasAudio) {
    $audioIndex = $resolvedClips.Count
    $filterParts += "[${audioIndex}:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
}

$filterComplex = ($filterParts -join ";")

$ffmpegArgs += "-filter_complex"
$ffmpegArgs += $filterComplex
$ffmpegArgs += "-map"
$ffmpegArgs += "[vout]"

if ($hasAudio) {
    $ffmpegArgs += "-map"
    $ffmpegArgs += "[aout]"
}

$ffmpegArgs += "-c:v"
$ffmpegArgs += "libx264"
$ffmpegArgs += "-pix_fmt"
$ffmpegArgs += "yuv420p"
$ffmpegArgs += "-movflags"
$ffmpegArgs += "+faststart"

if ($hasAudio) {
    $ffmpegArgs += "-c:a"
    $ffmpegArgs += "aac"
    $ffmpegArgs += "-b:a"
    $ffmpegArgs += "192k"
    $ffmpegArgs += "-shortest"
}

$ffmpegArgs += $Out

Write-Host "[Hyperframes Concat] Clips: $($resolvedClips.Count) | Target: ${width}x${height} @ ${Fps}fps"
if ($hasAudio) {
    Write-Host "[Hyperframes Concat] Audio: $resolvedAudio (loudnorm I=-14 TP=-1.5 LRA=11)"
}
Write-Host "[Hyperframes Concat] Output: $Out"

& ffmpeg @ffmpegArgs
if ($LASTEXITCODE -ne 0) {
    Write-Error "ffmpeg failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}

Write-Host "[Hyperframes Concat] Done -> $Out"
