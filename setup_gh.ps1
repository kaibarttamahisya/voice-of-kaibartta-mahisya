$ErrorActionPreference = "Stop"
$toolsDir = ".\tools"

# download gh cli
$ghZip = "$toolsDir\gh.zip"
$ghUrl = "https://github.com/cli/cli/releases/download/v2.42.0/gh_2.42.0_windows_amd64.zip"

if (!(Test-Path "$toolsDir\gh")) {
    Write-Host "Downloading GitHub CLI..."
    Invoke-WebRequest -Uri $ghUrl -OutFile $ghZip
    Write-Host "Extracting GitHub CLI..."
    Expand-Archive -Path $ghZip -DestinationPath "$toolsDir\gh_temp" -Force
    
    # Move inner folder
    $innerDir = Get-ChildItem "$toolsDir\gh_temp" | Select-Object -First 1
    Move-Item "$toolsDir\gh_temp\$($innerDir.Name)" "$toolsDir\gh"
    Remove-Item "$toolsDir\gh_temp" -Recurse
    Remove-Item $ghZip
}
else {
    Write-Host "GitHub CLI already exists."
}
