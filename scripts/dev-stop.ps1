param(
  [int]$Port = 3000
)

$connection = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
  Select-Object -First 1

if (-not $connection) {
  Write-Host "No server is listening on port $Port."
  exit 0
}

$processId = $connection.OwningProcess
Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
Write-Host "Stopped process $processId on port $Port."
