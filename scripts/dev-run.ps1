param(
  [int]$Port = 3000
)

$root = Split-Path -Parent $PSScriptRoot
$log = Join-Path $root ".dev-server-$Port.log"

Set-Location -LiteralPath $root

# Use npm.cmd to avoid the PowerShell npm.ps1 execution-policy shim.
& npm.cmd run dev -- -p $Port *> $log
