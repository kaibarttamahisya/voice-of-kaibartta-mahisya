$baseDir = "e:\Downloads\EXAM\5th Sem\voice-of-kaibartta-mahisya"
$env:Path = "$baseDir\tools\git\cmd;$baseDir\tools\node;$baseDir\tools\gh;$env:Path"

Write-Host "Checking Git..."
git --version
Write-Host "Checking Node..."
node --version
Write-Host "Checking GH..."
gh --version
Write-Host "Checking Auth..."
gh auth status
exit 0
