# PowerShell script to stop the AI Dev Club application

Write-Host "🛑 Stopping AI Dev Club Community Platform..." -ForegroundColor Yellow
Write-Host ""

docker compose down

Write-Host ""
Write-Host "✅ All services stopped successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "💡 To remove all data and start fresh, run:" -ForegroundColor Cyan
Write-Host "   docker compose down -v" -ForegroundColor White
