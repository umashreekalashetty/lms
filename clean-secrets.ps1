# PowerShell script to remove database credentials from documentation files

$files = @(
    "RUN_NOW.md",
    "SETUP.md", 
    "START_HERE.md",
    "backend/src/config/seeds/import-courses.js"
)

foreach ($file in $files) {
    $path = Join-Path "C:\Users\User\LMS" $file
    if (Test-Path $path) {
        Write-Host "Processing $file..."
        $content = Get-Content $path -Raw
        
        # Replace actual credentials with placeholders
        $content = $content -replace 'mysql-1c1807e4-kalashettyumashree-fc5d\.i\.aivencloud\.com', '<your-db-host>'
        $content = $content -replace '<your-password>', '<your-db-password>'
        $content = $content -replace 'avnadmin', '<your-db-user>'
        
        Set-Content -Path $path -Value $content -NoNewline
        Write-Host "  ✓ Cleaned"
    }
}

Write-Host "`nAll files cleaned!"
