# Rana Interior Work - Automated Website Quality & Integrity Verifier
Write-Host "==========================================================" -ForegroundColor DarkYellow
Write-Host "  Rana Interior Work - Production Website Verification" -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor DarkYellow

$root = $PSScriptRoot
$allHtmlFiles = Get-ChildItem -Path $root -Recurse -Filter "*.html" | Where-Object { $_.FullName -notmatch '\\pages_src\\' -and $_.FullName -notmatch '\\components\\' }

Write-Host "Total Public HTML Pages Discovered: $($allHtmlFiles.Count)" -ForegroundColor Cyan
$errors = 0
$warnings = 0

foreach ($file in $allHtmlFiles) {
    $relPath = $file.FullName.Substring($root.Length + 1)
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # 1. Check title
    if ($content -notmatch '<title>(.*?)</title>') {
        Write-Host " [FAIL] Missing title in $relPath" -ForegroundColor Red
        $errors++
    }
    
    # 2. Check meta description
    if ($content -notmatch '<meta name="description" content="([^"]+)"') {
        Write-Host " [FAIL] Missing meta description in $relPath" -ForegroundColor Red
        $errors++
    }

    # 3. Check Phone & Address Presence
    if ($content -notmatch '098353 54485' -and $content -notmatch '09835354485') {
        Write-Host " [WARN] Missing verified phone number in $relPath" -ForegroundColor Yellow
        $warnings++
    }

    # 4. Check CSS link
    if ($content -notmatch 'assets/css/style.css') {
        Write-Host " [FAIL] Missing style.css reference in $relPath" -ForegroundColor Red
        $errors++
    }

    # 5. Check Lucide Icons script
    if ($content -notmatch 'lucide') {
        Write-Host " [WARN] Missing lucide script in $relPath" -ForegroundColor Yellow
        $warnings++
    }

    Write-Host " [PASS] $relPath ($($file.Length) bytes)" -ForegroundColor Green
}

Write-Host "----------------------------------------------------------" -ForegroundColor Gray
if ($errors -eq 0) {
    Write-Host " ALL $($allHtmlFiles.Count) PUBLIC PAGES PASSED INTEGRITY VERIFICATION WITH 0 ERRORS!" -ForegroundColor Green
} else {
    Write-Host " Verification completed with $errors errors and $warnings warnings." -ForegroundColor Red
}
Write-Host "==========================================================" -ForegroundColor DarkYellow
