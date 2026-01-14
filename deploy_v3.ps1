$ErrorActionPreference = "Stop"

# 1. Setup Environment
$baseDir = "e:\Downloads\EXAM\5th Sem\voice-of-kaibartta-mahisya"
$env:Path = "$baseDir\tools\git\cmd;$baseDir\tools\node;$baseDir\tools\gh;$baseDir\tools\gh\bin;$env:Path"

Write-Host "--- Environment Setup ---"
git --version
node --version
gh --version

# 2. Initialize Git
Write-Host "`n--- Git Initialization ---"
if (!(Test-Path ".git")) {
    Write-Host "Initializing new git repository..."
    git init
}
else {
    Write-Host "Git repository already initialized."
}

# 3. Configure User
if (!(git config user.name)) {
    git config user.name "VoiceOfKaibartta"
    git config user.email "deploy@voiceofkaibartta.com"
}

# 4. GitHub Setup
Write-Host "`n--- GitHub Repository Setup ---"
if (!(gh auth status)) {
    Write-Error "GitHub Auth failed. Please re-run login."
}

# Check if remote origin exists
$hasRemote = $(git remote | Select-String "origin")
if (!$hasRemote) {
    Write-Host "No remote 'origin' found. Attempting to create or fetch repo..."
    try {
        # Try creating; if it exists, it fails, then we just add remote
        gh repo create voice-of-kaibartta-mahisya --public --source=. --remote=origin 2>&1 | Out-Null
        Write-Host "Repository created and linked."
    }
    catch {
        Write-Host "Could not create repo (might exist). Linking to existing..."
        $username = gh api user -q .login
        git remote add origin "https://github.com/$username/voice-of-kaibartta-mahisya.git"
    }
}
else {
    Write-Host "Remote 'origin' already exists."
}

# 5. Dependencies
Write-Host "`n--- Installing Dependencies ---"
# We'll run this to be safe, as previous run was cancelled
cmd /c "npm install"

# 6. Commit and Push
Write-Host "`n--- Saving Changes ---"
git add .
$status = git status --porcelain
if ($status) {
    git commit -m "Deployment Update $(Get-Date)"
}
else {
    Write-Host "No changes to commit."
}

Write-Host "Pushing to GitHub..."
git branch -M main
git push -u origin main

# 7. Deploy
Write-Host "`n--- Deploying to GitHub Pages ---"
cmd /c "npm run deploy"

Write-Host "`n--- SUCCESS! ---"
Write-Host "Your site should be live at: https://$(gh api user -q .login).github.io/voice-of-kaibartta-mahisya/"
