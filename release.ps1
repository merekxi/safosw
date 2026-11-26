param(
    [Parameter(Mandatory=$true)][string]$Version,
    [string]$NotesAr = "تحسينات وإصلاحات جديدة",
    [string]$NotesEn = "New improvements and bug fixes"
)

$ErrorActionPreference = "Stop"
Set-Location "d:\cah"

# 1. Update APP_VERSION in cleaner.py
(Get-Content "d:\cah\cleaner.py" -Raw) -replace 'APP_VERSION = "[^"]+"', "APP_VERSION = `"$Version`"" | Set-Content "d:\cah\cleaner.py" -Encoding UTF8

# 2. Update version.json
@{
    version = $Version
    download_url = "https://github.com/merekxi/safosw/releases/download/v$Version/SafoSweep.exe"
    notes_ar = $NotesAr
    notes_en = $NotesEn
} | ConvertTo-Json -Depth 3 | Set-Content "d:\cah\version.json" -Encoding UTF8

# 3. Rebuild SafoSweep.exe
Stop-Process -Name SafoSweep -Force -ErrorAction SilentlyContinue
pyinstaller --noconfirm --clean --noconsole --onefile --name SafoSweep --icon "d:\cah\assets\safo_icon.ico" --version-file "d:\cah\version_info.txt" --add-data "d:\cah\ui;ui" --add-data "d:\cah\assets;assets" "d:\cah\app.py"

# 4. Sign SafoSweep.exe
$cert = Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.Subject -like '*Safo AI*' -and $_.EnhancedKeyUsageList.ObjectId -contains '1.3.6.1.5.5.7.3.3' } | Select-Object -First 1
if ($cert) {
    Set-AuthenticodeSignature -FilePath "d:\cah\dist\SafoSweep.exe" -Certificate $cert -HashAlgorithm SHA256 | Out-Null
}

# 5. Commit and push to GitHub
git add -A
git commit -m "Release v$Version"
git tag "v$Version"
git push origin main --tags

Write-Host "`nDone! Now upload d:\cah\dist\SafoSweep.exe to GitHub Release v$Version." -ForegroundColor Green
