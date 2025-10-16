# PowerShell script to start the AI Dev Club application
# Run this script to start all services

Write-Host "🚀 Starting AI Dev Club Community Platform..." -ForegroundColor Cyan
Write-Host ""

# Check if Docker is running
$dockerRunning = docker info 2>&1 | Select-String "Server Version"
if (-not $dockerRunning) {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    Write-Host "   Then run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Docker is running" -ForegroundColor Green
Write-Host ""

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  .env file not found. Copying from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env file created" -ForegroundColor Green
    Write-Host ""
}

# Build and start services
Write-Host "🔨 Building and starting services..." -ForegroundColor Cyan
Write-Host "   This may take a few minutes on first run..." -ForegroundColor Yellow
Write-Host ""

docker compose up --build

Write-Host ""
Write-Host "👋 Application stopped." -ForegroundColor Yellow
