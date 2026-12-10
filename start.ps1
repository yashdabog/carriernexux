# Start CAREERNEXUS AI backend (port 8000) and frontend (port 5173)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting CAREERNEXUS AI Backend on http://127.0.0.1:8000 ..." -ForegroundColor Cyan
Start-Process -FilePath "$root\backend\.venv\Scripts\uvicorn.exe" `
  -ArgumentList "main:app", "--reload", "--port", "8000" `
  -WorkingDirectory "$root\backend"

Write-Host "Starting CAREERNEXUS AI Frontend on http://localhost:5173 ..." -ForegroundColor Cyan
Set-Location "$root\frontend"
npm run dev
