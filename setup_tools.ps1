$ErrorActionPreference = "Stop"

$toolsDir = ".\tools"
if (!(Test-Path $toolsDir)) {
    New-Item -ItemType Directory -Path $toolsDir | Out-Null
    Write-Host "Created tools directory."
}

# download MinGit
$gitZip = "$toolsDir\git.zip"
$gitUrl = "https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/MinGit-2.43.0-64-bit.zip"
if (!(Test-Path "$toolsDir\git")) {
    Write-Host "Downloading MinGit..."
    Invoke-WebRequest -Uri $gitUrl -OutFile $gitZip
    Write-Host "Extracting MinGit..."
    Expand-Archive -Path $gitZip -DestinationPath "$toolsDir\git" -Force
    Remove-Item $gitZip
} else {
    Write-Host "MinGit already exists."
}

# download Node
$nodeZip = "$toolsDir\node.zip"
$nodeUrl = "https://nodejs.org/dist/v20.10.0/node-v20.10.0-win-x64.zip"
if (!(Test-Path "$toolsDir\node")) {
    Write-Host "Downloading Node.js..."
    Invoke-WebRequest -Uri $nodeUrl -OutFile $nodeZip
    Write-Host "Extracting Node.js..."
    Expand-Archive -Path $nodeZip -DestinationPath "$toolsDir\node_temp" -Force
    
    # Move inner folder to top level
    $innerDir = Get-ChildItem "$toolsDir\node_temp" | Select-Object -First 1
    Move-Item "$toolsDir\node_temp\$($innerDir.Name)" "$toolsDir\node"
    Remove-Item "$toolsDir\node_temp" -Recurse
    Remove-Item $nodeZip
} else {
    Write-Host "Node.js already exists."
}

Write-Host "Tools setup complete."
