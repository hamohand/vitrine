# Lanceur standard Site Vitrine Enclume numerique (apercu local statique ou Docker Nginx)
# Options : -Port <8080>, -NoBrowser, -Docker, -Stop, -Help
param(
    [int]$Port = 8080,
    [switch]$NoBrowser,
    [switch]$Docker,
    [switch]$Stop,
    [switch]$Help,
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$ExtraArgs
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

if ($ExtraArgs) {
    for ($i = 0; $i -lt $ExtraArgs.Count; $i++) {
        $arg = $ExtraArgs[$i]
        switch -Regex ($arg.ToLowerInvariant()) {
            '^(--help|-h|/\?)$' { $Help = $true }
            '^--no-browser$'    { $NoBrowser = $true }
            '^--docker$'        { $Docker = $true }
            '^--stop$'          { $Stop = $true }
            '^--port$' {
                if ($i + 1 -lt $ExtraArgs.Count) {
                    $Port = [int]$ExtraArgs[++$i]
                }
            }
            '^--port=(\d+)$' {
                $Port = [int]$Matches[1]
            }
            default {
                Write-Warning "Option ignoree : $arg"
            }
        }
    }
}

function Show-Help {
    Write-Host ""
    Write-Host "Vitrine Enclume numerique - Lanceur standard" -ForegroundColor Cyan
    Write-Host "Usage :"
    Write-Host "  .\start.bat                  Demarrer l'apercu local sur http://127.0.0.1:8080"
    Write-Host "  .\start.ps1 -Port 8090       Demarrer l'apercu local sur un port personnalise"
    Write-Host "  .\start.ps1 -NoBrowser       Demarrer sans ouvrir le navigateur"
    Write-Host "  .\start.ps1 -Docker          Demarrer le conteneur Nginx (docker compose up -d)"
    Write-Host "  .\start.ps1 -Stop            Arreter le conteneur Docker (docker compose down)"
    Write-Host "  .\start.ps1 -Help            Afficher cette aide (alias : --help, -h)"
    Write-Host ""
}

function Convert-ToWslPath([string]$winPath) {
    $resolved = (Resolve-Path -LiteralPath $winPath).Path
    if ($resolved -match '^([A-Za-z]):\\(.*)$') {
        $drive = $Matches[1].ToLowerInvariant()
        $rest = $Matches[2] -replace '\\', '/'
        return "/mnt/$drive/$rest"
    }
    throw "Chemin Windows non convertible vers WSL : $winPath"
}

function Invoke-DockerCompose([string]$workDir, [string[]]$composeArgs) {
    $useNativeDocker = $false
    if (Get-Command docker -ErrorAction SilentlyContinue) {
        $prevPref = $ErrorActionPreference
        $ErrorActionPreference = "Continue"
        docker info *> $null
        $dockerOk = ($LASTEXITCODE -eq 0)
        $ErrorActionPreference = $prevPref
        if ($dockerOk) {
            $useNativeDocker = $true
        }
    }

    if ($useNativeDocker) {
        Push-Location $workDir
        try {
            & docker compose @composeArgs
            exit $LASTEXITCODE
        } finally {
            Pop-Location
        }
    } else {
        $wslDir = Convert-ToWslPath $workDir
        $escapedArgs = ($composeArgs | ForEach-Object { "'" + ($_ -replace "'", "'\\''") + "'" }) -join " "
        $bashCmd = "cd '$wslDir' && (docker info >/dev/null 2>&1 || sudo service docker start) && docker compose $escapedArgs"
        Write-Host "Execution via WSL Ubuntu (Docker)..." -ForegroundColor Cyan
        & wsl -d Ubuntu -e bash -c $bashCmd
        exit $LASTEXITCODE
    }
}

if ($Help) {
    Show-Help
    exit 0
}

if ($Stop) {
    Invoke-DockerCompose $PSScriptRoot @("down")
}

if ($Docker) {
    Invoke-DockerCompose $PSScriptRoot @("up", "-d")
}

$url = "http://127.0.0.1:$Port/"
Write-Host "Demarrage de l'apercu local du site vitrine :" -ForegroundColor Green
Write-Host "  Version FR : http://127.0.0.1:$Port/"
Write-Host "  Version AR : http://127.0.0.1:$Port/ar/"
Write-Host "  Version EN : http://127.0.0.1:$Port/en/"

if (-not $NoBrowser) {
    Start-Process $url
}

if (Get-Command python -ErrorAction SilentlyContinue) {
    & python -m http.server $Port -d public
    exit $LASTEXITCODE
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    & py -m http.server $Port -d public
    exit $LASTEXITCODE
} elseif (Get-Command npx -ErrorAction SilentlyContinue) {
    & npx serve public -l $Port
    exit $LASTEXITCODE
} else {
    Write-Error "Aucun serveur local disponible (installez Python ou Node.js/npx)."
    exit 1
}
