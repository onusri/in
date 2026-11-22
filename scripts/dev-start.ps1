param(
  [int]$Port = 3000
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$log = Join-Path $root ".dev-server-$Port.log"
$runner = Join-Path $PSScriptRoot "dev-run.ps1"
$lock = Join-Path $root ".next\dev\lock"

# Next.js allows one dev server per project. If one is running, report it instead of waiting.
if (Test-Path $lock) {
  $info = $null
  try {
    $info = Get-Content -LiteralPath $lock -Raw | ConvertFrom-Json
  } catch {
    # malformed lock; remove below
  }

  if ($info) {
    $pidAlive = $false
    $portAlive = $false

    if ($info.pid) {
      $pidAlive = [bool](Get-Process -Id $info.pid -ErrorAction SilentlyContinue)
    }
    if ($info.port) {
      $portAlive = [bool](Get-NetTCPConnection -LocalPort $info.port -State Listen -ErrorAction SilentlyContinue)
    }

    if ($pidAlive -or $portAlive) {
      Write-Host "A dev server is already running at $($info.appUrl) (PID $($info.pid))."
      Write-Host "Open that URL, or stop it: pwsh -File scripts/dev-stop.ps1 -Port $($info.port)"
      exit 0
    }
  }

  Remove-Item -LiteralPath $lock -Force -ErrorAction SilentlyContinue
  Write-Host "Removed a stale dev lock."
}

if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) {
  Write-Host "Port $Port is already in use. Stop it or choose another port:"
  Write-Host "  pwsh -File scripts/dev-start.ps1 -Port 3100"
  exit 1
}

$shell = Join-Path $PSHOME "pwsh.exe"
if (-not (Test-Path $shell)) {
  $shell = "powershell.exe"
}

Start-Process -FilePath $shell `
  -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", $runner, "-Port", $Port `
  -WorkingDirectory $root `
  -WindowStyle Hidden | Out-Null

$deadline = (Get-Date).AddSeconds(30)
do {
  Start-Sleep -Milliseconds 500
  try {
    $response = Invoke-WebRequest -Uri "http://localhost:$Port" -UseBasicParsing -TimeoutSec 2
    if ($response.StatusCode -eq 200) {
      Write-Host "Dev server ready: http://localhost:$Port"
      Write-Host "Log: $log"
      exit 0
    }
  } catch {
    # not ready yet
  }
} while ((Get-Date) -lt $deadline)

Write-Host "Dev server did not become ready within 30s. Last log lines:"
if (Test-Path $log) {
  Get-Content $log -Tail 20
}
exit 1
