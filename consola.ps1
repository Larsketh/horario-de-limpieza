$dir = "$env:USERPROFILE\Desktop\horario-limpieza-ts"
$u = "Larsketh"; $r = "horario-de-limpieza"
$web = "https://" + $u + ".github.io/" + $r + "/"
$logFile = "$dir\error.log"
Set-Location $dir

function Barra($pct, $msg) {
    $lleno = [math]::Floor($pct / 5)
    $bar = ("█" * $lleno) + ("░" * (20 - $lleno))
    $anchoMax = [math]::Max(40, [Console]::WindowWidth - 2)
    $texto = "  [$bar] $pct% - $msg"
    if ($texto.Length -gt $anchoMax) { $texto = $texto.Substring(0, $anchoMax) }
    Write-Host ("`r" + $texto.PadRight($anchoMax)) -NoNewline -ForegroundColor Cyan
}

function Registrar-Error($paso, $detalle) {
    $fecha = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Set-Content -Path $logFile -Value "[$fecha] ERROR EN $paso`:`n$detalle`n----------------------------------------`n" -Encoding UTF8
    Write-Host "`n`nERROR EN: $paso" -ForegroundColor Red
    Start-Process notepad.exe $logFile
    Pause
}

function Compilar-Local {
    $errOut = npx.cmd esbuild src\app.ts --bundle --minify --outfile=bundle.js 2>&1
    if ($LASTEXITCODE -ne 0) { Registrar-Error "ESBUILD" ($errOut | Out-String); return $false }
    $css = Get-Content src\style.css -Raw -Encoding UTF8
    $body = Get-Content src\body.html -Raw -Encoding UTF8
    $js = Get-Content bundle.js -Raw -Encoding UTF8
    "<!DOCTYPE html><html lang='es'><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Horario de Limpieza – Casa Familiar</title><style>$css</style></head><body>$body<script>$js</script></body></html>" | Set-Content index.html -Encoding UTF8
    Remove-Item bundle.js -ErrorAction SilentlyContinue
    return $true
}

function Subir-Web {
    Write-Host "Sincronizando y verificando contenido real en vivo...`n" -ForegroundColor Yellow
    Barra 15 "Compilando TypeScript..."
    if (-not (Compilar-Local)) { return }

    Barra 35 "Subiendo codigo fuente (main)..."
    git add .gitignore tsconfig.json src\app.ts consola.ps1 package.json 2>$null
    git commit -m "Actualizar TS ($(Get-Date -Format 'dd/MM HH:mm:ss'))" 2>$null
    $pushMain = git push origin main --force 2>&1
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH MAIN" ($pushMain | Out-String); return }

    Barra 55 "Publicando en gh-pages..."
    $tagVer = "VER_" + (Get-Date -Format "yyyyMMddHHmmss")
    $htmlFinal = (Get-Content index.html -Raw -Encoding UTF8) + "<!-- $tagVer -->"
    git branch -D gh-pages >$null 2>&1; git checkout --orphan gh-pages >$null 2>&1; git reset >$null 2>&1
    $htmlFinal | Set-Content index.html -Encoding UTF8
    git add -f index.html >$null 2>&1; git commit -m "Deploy $tagVer" >$null 2>&1
    $pushPages = git push origin gh-pages --force 2>&1
    git checkout main -f >$null 2>&1; Remove-Item index.html -ErrorAction SilentlyContinue
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH GH-PAGES" ($pushPages | Out-String); return }

    Barra 65 "Esperando que el servidor sirva $tagVer..."
    $enVivo = $false; $pct = 66; $ms = 0
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    for ($i = 1; $i -le 90; $i++) {
        $pSw = [System.Diagnostics.Stopwatch]::StartNew()
        try {
            $resp = Invoke-WebRequest -Uri ($web + "?t=" + [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()) -UseBasicParsing -Headers @{ "Cache-Control" = "no-cache" } -TimeoutSec 3 -ErrorAction Stop
            $pSw.Stop(); $ms = $pSw.ElapsedMilliseconds
            if ($resp.Content -match [regex]::Escape($tagVer)) { $enVivo = $true; break }
        } catch { $pSw.Stop(); $ms = $pSw.ElapsedMilliseconds }
        if ($pct -lt 98) { $pct++ }
        Barra $pct "Verificando servidor... (Ping: ${ms}ms | $($sw.Elapsed.TotalSeconds.ToString('0.0'))s)"
        Start-Sleep -Milliseconds 600
    }
    $sw.Stop()
    if ($enVivo) {
        Barra 100 "CONFIRMADO EN VIVO (${ms}ms | $($sw.Elapsed.TotalSeconds.ToString('0.0'))s)"
        Write-Host "`n`nLISTO: Tu web ya esta actualizada en vivo." -ForegroundColor Green
    } else {
        Barra 99 "Tiempo agotado esperando servidor"
        Write-Host "`n`nSubido, pero el servidor tardo mas de 55s." -ForegroundColor Yellow
    }
    Write-Host "Enlace: $web`n" -ForegroundColor Cyan; Pause
}
$opciones = @(
    @{ txt = "/actualizar  -> Compila TS, sube y verifica con barra real"; act = "actualizar" },
    @{ txt = "/importar    -> Leer e importar plantilla .txt verificada"; act = "importar" },
    @{ txt = "/web         -> Abre tu web en vivo (GitHub Pages)"; act = "web" },
    @{ txt = "/abrir       -> Abre vista previa local en navegador"; act = "abrir" },
    @{ txt = "/carpeta     -> Abre carpeta en el Escritorio"; act = "carpeta" },
    @{ txt = "/estado      -> Ver turno actual y estado de logs"; act = "estado" },
    @{ txt = "/comandos    -> Pega y ejecuta bloques del portapapeles (Enter/ESC)"; act = "comandos" },
    @{ txt = "/exportar    -> Exportar esta interfaz de consola para otro chat"; act = "exportar" },
    @{ txt = "/salir       -> Cerrar consola"; act = "salir" }
)
$sel = 0; [Console]::CursorVisible = $false
try {
    while ($true) {
        Clear-Host
        Write-Host "==========================================================" -ForegroundColor Green
        Write-Host "   CONSOLA INTERACTIVA · HORARIO DE LIMPIEZA (TS)" -ForegroundColor Cyan
        Write-Host "   (Flechas ↑ ↓ + Enter | Teclas 1-9 | ESC para salir)" -ForegroundColor DarkGray
        Write-Host "==========================================================" -ForegroundColor Green
        Write-Host ""
        for ($i = 0; $i -lt $opciones.Count; $i++) {
            $num = $i + 1
            if ($i -eq $sel) { Write-Host "  > [$num] $($opciones[$i].txt)  " -ForegroundColor Black -BackgroundColor Green }
            else { Write-Host "    [$num] $($opciones[$i].txt)" -ForegroundColor Gray }
        }
        while ([Console]::KeyAvailable) { [void][Console]::ReadKey($true) }
        $key = [Console]::ReadKey($true); $ejecutar = $false
        if ($key.Key -eq 'UpArrow') { $sel = ($sel - 1 + $opciones.Count) % $opciones.Count }
        elseif ($key.Key -eq 'DownArrow') { $sel = ($sel + 1) % $opciones.Count }
        elseif ($key.KeyChar -ge '1' -and $key.KeyChar -le '9') { $sel = [int][string]$key.KeyChar - 1; $ejecutar = $true }
        elseif ($key.Key -eq 'Enter') { $ejecutar = $true }
        elseif ($key.Key -eq 'Escape') { $sel = $opciones.Count - 1; $ejecutar = $true }
        if ($ejecutar) {
            [Console]::CursorVisible = $true; Clear-Host
            switch ($opciones[$sel].act) {
                "actualizar" { Subir-Web }
                "importar"   { Importar-Plantilla }
                "web"        { cmd.exe /c start "" "$web" }
                "abrir"      { if (Compilar-Local) { Start-Process "$dir\index.html" } }
                "carpeta"    { explorer.exe $dir }
                "estado"     { $t = if (Test-Path $logFile) { "Hay errores en error.log" } else { "Sin errores" }; Write-Host "Hoy: $(Get-Date -Format 'dddd dd/MM hh:mm tt') | Logs: $t`n" -ForegroundColor Cyan; Pause }
                "comandos"   { Ejecutar-Portapapeles }
                "exportar"   { Exportar-Estilo }
                "salir"      { Set-Location "$env:USERPROFILE"; Clear-Host; return }
            }
            [Console]::CursorVisible = $false
        }
    }
} finally { [Console]::CursorVisible = $true }








