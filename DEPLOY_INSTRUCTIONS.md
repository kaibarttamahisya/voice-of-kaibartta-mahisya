# Deployment Instructions for voice-of-kaibartta-mahisya

Since I cannot run `npm` or `git` in your current environment, I have prepared the configuration files for you. Please follow these steps to deploy your site to GitHub Pages.

## Prerequisites

1.  **Node.js**: Ensure Node.js is installed. (Download from [nodejs.org](https://nodejs.org/))
2.  **Git**: Ensure Git is installed. (Download from [git-scm.com](https://git-scm.com/))
3.  **GitHub Account**: You need a GitHub account.

## Step 1: Update Configuration

1.  Open `package.json`.
2.  Find the line `"homepage": "https://<YOUR_GITHUB_USERNAME>.github.io/voice-of-kaibartta-mahisya"`.
3.  Replace `<YOUR_GITHUB_USERNAME>` with your actual GitHub username.

## Step 2: Install Dependencies

Open a terminal or command prompt in this project folder (`e:\Downloads\EXAM\5th Sem\voice-of-kaibartta-mahisya`) and run:

```bash
npm install
```

This will install React, Vite, and the `gh-pages` tool needed for deployment.

## Step 3: Initialize Git (if not already done)

Run the following commands:

```bash
git init
git add .
git commit -m "Prepare for deployment"
```

## Step 4: Create GitHub Repository

1.  Go to [GitHub.com](https://github.com) and create a new repository named `voice-of-kaibartta-mahisya`.
2.  Do **not** check "Initialize with README" or gitignore (you already have them).

## Step 5: Link and Deploy

Run the following commands (replace `<YOUR_GITHUB_USERNAME>` with your username):

```bash
# Link your local repo to GitHub
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/voice-of-kaibartta-mahisya.git

# Rename branch to main if needed
git branch -M main

# Push your code
git push -u origin main

# Deploy to GitHub Pages
npm run deploy
```

## Step 6: verify

After `npm run deploy` completes successfully, your site should be live at the URL specified in `homepage` (it might take a minute or two).
