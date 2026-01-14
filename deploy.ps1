$ErrorActionPreference = "Stop"

# Setup Paths
$baseDir = Get-Location
$env:Path = "$baseDir\tools\git\cmd;$baseDir\tools\node;$baseDir\tools\gh\bin;$env:Path"

Write-Host "Verifying tools..."
git --version
node --version
gh --version

# GitHub Login
Write-Host "Checking GitHub authentication..."
if (!(gh auth status)) {
    Write-Host "Please login to GitHub in the browser window that opens..."
    gh auth login --web --hostname github.com -p https
    # Wait for user action in browser
    Read-Host "Press Enter after you have logged in via the browser..."
}
# Setup Git Info
if (!(git config user.name)) {
    git config user.name "VoiceOfKaibartta"
    git config user.email "deploy@example.com"
}

# Create/Link Repo
Write-Host "Creating/Linking Repository..."
try {
    gh repo create voice-of-kaibartta-mahisya --public --source=. --remote=origin
}
catch {
    Write-Host "Repo might already exist, converting to remote..."
    git remote add origin "https://github.com/$(gh api user -q .login)/voice-of-kaibartta-mahisya.git"
}

# Install Deps
Write-Host "Installing Dependencies..."
npm install

# Git Operations
Write-Host "Committing code..."
git add .
try {
    git commit -m "Initial deploy commit"
}
catch {
    Write-Host "Nothing to commit or already committed."
}

# Push
Write-Host "Pushing code..."
git branch -M main
git push -u origin main

# Deploy
Write-Host "Deploying to gh-pages..."
npm run deploy

Write-Host "Done! Check your repository settings for Pages URL."
