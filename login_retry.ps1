$baseDir = "e:\Downloads\EXAM\5th Sem\voice-of-kaibartta-mahisya"
$env:Path = "$baseDir\tools\git\cmd;$baseDir\tools\node;$baseDir\tools\gh;$env:Path"

Write-Host "Starting GitHub Login..."
Write-Host "Please look for the One-time code in the output below."
gh auth login --web --hostname github.com -p https
