# ==========================================
# Copy Project to GitHub Repository
# ==========================================
# This script copies all project files to your GitHub repository folder

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Copy to GitHub Repository Script  " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Source and destination paths
$sourcePath = "D:\latihan html+css\Mini Project_Code Camp"
$destPath = "C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky"

Write-Host "Source: $sourcePath" -ForegroundColor Yellow
Write-Host "Destination: $destPath" -ForegroundColor Yellow
Write-Host ""

# Check if source exists
if (-not (Test-Path $sourcePath)) {
    Write-Host "ERROR: Source path not found!" -ForegroundColor Red
    Write-Host "Please check the source path and try again." -ForegroundColor Red
    exit 1
}

# Create destination if it doesn't exist
if (-not (Test-Path $destPath)) {
    Write-Host "Creating destination folder..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $destPath -Force | Out-Null
    Write-Host "Destination folder created!" -ForegroundColor Green
}

# Ask for confirmation
Write-Host "This will copy all files from source to destination." -ForegroundColor Yellow
Write-Host "Any existing files in destination will be overwritten." -ForegroundColor Yellow
Write-Host ""
$confirmation = Read-Host "Continue? (Y/N)"

if ($confirmation -ne 'Y' -and $confirmation -ne 'y') {
    Write-Host "Operation cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Copying files..." -ForegroundColor Green

try {
    # Copy all files and folders
    Copy-Item -Path "$sourcePath\*" -Destination $destPath -Recurse -Force
    
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host "  ✓ Files copied successfully!      " -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host ""
    
    # Show what was copied
    Write-Host "Files copied:" -ForegroundColor Cyan
    Get-ChildItem -Path $destPath -Recurse -File | ForEach-Object {
        $relativePath = $_.FullName.Replace($destPath, "")
        Write-Host "  $relativePath" -ForegroundColor Gray
    }
    
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Cyan
    Write-Host "1. Open GitHub Desktop" -ForegroundColor White
    Write-Host "2. Add repository: $destPath" -ForegroundColor White
    Write-Host "3. Commit changes with message: 'Initial commit: To-Do List Life Dashboard'" -ForegroundColor White
    Write-Host "4. Publish to GitHub" -ForegroundColor White
    Write-Host "5. Enable GitHub Pages in repository settings" -ForegroundColor White
    Write-Host ""
    Write-Host "For detailed instructions, see DEPLOYMENT.md" -ForegroundColor Yellow
    
} catch {
    Write-Host ""
    Write-Host "ERROR: Failed to copy files!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
