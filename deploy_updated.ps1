$ErrorActionPreference = "Stop"

# Setup Paths
$baseDir = "e:\Downloads\EXAM\5th Sem\voice-of-kaibartta-mahisya"
$env:Path = "$baseDir\tools\git\cmd;$baseDir\tools\node;$baseDir\tools\gh;$env:Path"

Write-Host "Verifying tools..."
git --version
node --version
gh --version

# GitHub Login Check
Write-Host "Checking GitHub authentication..."
if (!(gh auth status)) {
    Write-Error "Not logged in. Please run the login script first or check the browser prompts."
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
    Write-Host "Repo might already exist or error occurred: $_"
    # Try to add remote anyway if it failed because it exists but remote isn't added
    try {
        $username = gh api user -q .login
        git remote add origin "https://github.com/$username/voice-of-kaibartta-mahisya.git"
    }
    catch {
        Write-Host "Remote 'origin' might already exist."
    }
}

# Install Deps
Write-Host "Installing Dependencies..."
npm install

# Git Operations
Write-Host "Committing code..."
try {
    git add .
    git commit -m "Initial deploy commit"
}
catch {
    Write-Host "Commit failed or nothing to commit: $_"
}

# Push
Write-Host "Pushing code..."
try {
    git branch -M main
    git push -u origin main
}
catch {
    Write-Error "Failed to push to GitHub. Check if the repo exists and you have permissions."
}

# Deploy
Write-Host "Deploying to gh-pages..."
npm run deploy

Write-Host "Done! Your site should be live soon."
