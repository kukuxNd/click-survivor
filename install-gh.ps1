$ErrorActionPreference = 'SilentlyContinue'
$uri = 'https://github.com/cli/cli/releases/download/v2.65.0/gh_2.65.0_windows_amd64.zip'
$zipPath = "$env:TEMP\gh.zip"
$extractPath = "$env:USERPROFILE\.gh"

Write-Host "Downloading GitHub CLI..."
try {
    Invoke-WebRequest -Uri $uri -OutFile $zipPath -UserAgent 'Mozilla/5.0' -TimeoutSec 60
    Write-Host "Downloaded. Extracting..."
    if (Test-Path $zipPath) {
        Expand-Archive -Path $zipPath -DestinationPath $extractPath -Force
        $exePath = "$extractPath\gh_2.65.0_windows_amd64\bin\gh.exe"
        if (Test-Path $exePath) {
            Write-Host "Success!"
            & $exePath --version
        } else {
            Get-ChildItem $extractPath -Recurse -Filter 'gh.exe' | Select-Object -First 1 -ExpandProperty FullName
        }
    }
} catch {
    Write-Host "Failed: $_"
}
