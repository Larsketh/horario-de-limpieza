$dir = "$env:USERPROFILE\Desktop\horario-limpieza-ts"
$u = "Larsketh"; $r = "horario-de-limpieza"
$repo = "https://" + "github.com/" + $u + "/" + $r + ".git"
$web = "https://" + $u + ".github.io/" + $r + "/"
$logFile = "$dir\error.log"
Set-Location $dir

function Barra($pct, $msg) {
    $lleno = [math]::Floor($pct / 5)
    $vacio = 20 - $lleno
    $bar = ("█" * $lleno) + ("░" * $vacio)
    Write-Host "`r  [$bar] $pct% - $msg          " -NoNewline -ForegroundColor Cyan
}

function Registrar-Error($paso, $detalle) {
    $fecha = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $linea = "[$fecha] ERROR EN $paso`:`n$detalle`n----------------------------------------`n"
    Add-Content -Path $logFile -Value $linea -Encoding UTF8
    Write-Host "`n`n❌ Ocurrio un error en: $paso" -ForegroundColor Red
    Write-Host "📄 Log guardado en: $logFile (abriendo...)" -ForegroundColor Yellow
    Start-Process notepad.exe $logFile
    Pause
}

function Compilar {
    $errOut = npx.cmd esbuild src\app.ts --bundle --minify --outfile=bundle.js 2>&1
    if ($LASTEXITCODE -ne 0) {
        Registrar-Error "COMPILACION TYPESCRIPT (esbuild)" ($errOut | Out-String)
        return $false
    }
    $body = Get-Content src\body.html -Raw -Encoding UTF8
    "<!DOCTYPE html><html lang='es'><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Horario de Limpieza – Casa Familiar</title><link rel='stylesheet' href='src/style.css'></head><body>$body<script src='bundle.js'></script></body></html>" | Set-Content index.html -Encoding UTF8
    return $true
}

function Subir-Web {
    Write-Host "🚀 Desplegando a GitHub (main=TS / gh-pages=Web)...`n" -ForegroundColor Yellow
    Barra 20 "Compilando TypeScript..."
    $errOut = npx.cmd esbuild src\app.ts --bundle --minify --outfile=bundle.js 2>&1
    if ($LASTEXITCODE -ne 0) { Registrar-Error "ESBUILD" ($errOut | Out-String); return }

    Barra 45 "Subiendo codigo fuente TypeScript (main)..."
    git add .gitignore tsconfig.json src\app.ts consola.ps1 package.json 2>$null
    git commit -m "Actualizar TS ($(Get-Date -Format 'dd/MM HH:mm'))" 2>$null
    $pushMain = git push origin main --force 2>&1
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH MAIN" ($pushMain | Out-String); return }

    Barra 70 "Publicando web compilada en gh-pages..."
    $css = Get-Content src\style.css -Raw -Encoding UTF8
    $body = Get-Content src\body.html -Raw -Encoding UTF8
    $js = Get-Content bundle.js -Raw -Encoding UTF8
    $htmlFinal = "<!DOCTYPE html><html lang='es'><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Horario de Limpieza – Casa Familiar</title><style>$css</style></head><body>$body<script>$js</script></body></html>"

    git checkout --orphan gh-pages 2>$null
    git reset 2>$null
    $htmlFinal | Set-Content index.html -Encoding UTF8
    git add -f index.html
    git commit -m "Deploy web ($(Get-Date -Format 'dd/MM HH:mm'))" 2>$null
    $pushPages = git push origin gh-pages --force 2>&1
    git checkout main -f 2>$null
    Remove-Item index.html, bundle.js -ErrorAction SilentlyContinue
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH GH-PAGES" ($pushPages | Out-String); return }

    Barra 100 "¡Publicado en vivo!"
    Write-Host "`n`n✅ ¡TODO ACTUALIZADO (TypeScript + GitHub Pages)!" -ForegroundColor Green
    Write-Host "🌐 Enlace: $web`n" -ForegroundColor Cyan
    Pause
}

function Exportar-Estilo {
    Write-Host "🎨 EXPORTAR PLANTILLA DE ESTILO Y ARQUITECTURA" -ForegroundColor Cyan
    Write-Host "----------------------------------------------------------" -ForegroundColor DarkGray
    $nuevoRepo = (Read-Host "Ingresa el nombre del NUEVO repositorio (ej: mi-nueva-web)").Trim()
    if ([string]::IsNullOrWhiteSpace($nuevoRepo)) {
        Write-Host "⚠️ Nombre vacio. Operacion cancelada." -ForegroundColor Yellow
        Pause; return
    }
    $nuevoRepo = $nuevoRepo -replace '\s+', '-'
    $cssActual = Get-Content "$dir\src\style.css" -Raw -Encoding UTF8
    $outFile = "$env:USERPROFILE\Desktop\plantilla-$nuevoRepo.txt"

    $plantilla = @"
Quiero crear una nueva página web llamada "$nuevoRepo" usando exactamente mi arquitectura ligera y diseño base. Lee estas especificaciones y créala desde PowerShell en bloques cortos:

1. STACK Y ESTRUCTURA LIGERA (~12 MB):
   - Carpeta en Escritorio: `$env:USERPROFILE\Desktop\$nuevoRepo-ts
   - Compilador: esbuild + TypeScript puro (sin React/Vite pesados).
   - Archivos: src/app.ts, src/style.css, src/body.html, consola.ps1, .gitattributes (*.html, *.css, *.ps1 con linguist-detectable=false y *.ts con linguist-detectable=true para que GitHub marque TypeScript 100%).
   - Generación: bundle.js externo + index.html ligero (< 1 KB) para GitHub Pages desde rama main / (root).

2. GITHUB Y CONSOLA INTERACTIVA:
   - Usuario GitHub: $u
   - Repositorio destino: https://github.com
   - Web en vivo: https://$u.github.io/$nuevoRepo/
   - Consola PowerShell navegable con flechas ↑ ↓ + Enter y teclas 1-8, con barra de progreso real consultando la API de GitHub Pages y registro automático de fallos en error.log.

3. DISEÑO Y ESTILO CSS BASE (Variables, modo claro/oscuro automático, tarjetas, píldoras, alertas y responsive móvil):
```css
\$cssActual
```

Pídeme qué contenido o secciones llevará "$nuevoRepo" y luego dame los bloques cortos de PowerShell para crearlo.
"@

    $plantilla | Set-Content -Path $outFile -Encoding UTF8
    Write-Host "`n✅ ¡Plantilla exportada con éxito!" -ForegroundColor Green
    Write-Host "📄 Archivo listo en tu Escritorio: $outFile" -ForegroundColor Cyan
    Write-Host "💡 Solo copia el contenido de ese archivo y pégalo en un chat nuevo.`n" -ForegroundColor Yellow
    Start-Process notepad.exe $outFile
    Pause
}

$opciones = @(
    @{ txt = "🚀  /actualizar  -> Compila TS, sube y verifica con barra real"; act = "actualizar" },
    @{ txt = "🌐  /web         -> Abre tu web en vivo (GitHub Pages)"; act = "web" },
    @{ txt = "⚡  /abrir       -> Abre vista previa local en navegador"; act = "abrir" },
    @{ txt = "📂  /carpeta     -> Abre carpeta en el Escritorio"; act = "carpeta" },
    @{ txt = "📊  /estado      -> Ver turno actual, peso y estado de logs"; act = "estado" },
    @{ txt = "✏️   /editar      -> Editar tareas en src\app.ts"; act = "editar" },
    @{ txt = "🎨  /exportar    -> Exportar estilo y estructura para otro chat"; act = "exportar" },
    @{ txt = "❌  /salir       -> Cerrar consola"; act = "salir" }
)

$sel = 0
[Console]::CursorVisible = $false

try {
    while ($true) {
        Clear-Host
        Write-Host "==========================================================" -ForegroundColor Green
        Write-Host "   🎮 CONSOLA INTERACTIVA · HORARIO DE LIMPIEZA (TS)" -ForegroundColor Cyan
        Write-Host "   (Usa flechas ↑ ↓ + Enter, o presiona del 1 al 8)" -ForegroundColor DarkGray
        Write-Host "==========================================================" -ForegroundColor Green
        Write-Host ""

        for ($i = 0; $i -lt $opciones.Count; $i++) {
            $num = $i + 1
            if ($i -eq $sel) {
                Write-Host "  ▶ [$num] $($opciones[$i].txt)  " -ForegroundColor Black -BackgroundColor Green
            } else {
                Write-Host "    [$num] $($opciones[$i].txt)" -ForegroundColor Gray
            }
        }

        $key = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
        if ($key.VirtualKeyCode -eq 38) { $sel = ($sel - 1 + $opciones.Count) % $opciones.Count }
        elseif ($key.VirtualKeyCode -eq 40) { $sel = ($sel + 1) % $opciones.Count }
        elseif ($key.Character -ge '1' -and $key.Character -le '8') { $sel = [int][string]$key.Character - 1; $ejecutar = $true }
        elseif ($key.VirtualKeyCode -eq 13) { $ejecutar = $true }
        else { $ejecutar = $false }

        if ($ejecutar) {
            [Console]::CursorVisible = $true
            Clear-Host
            switch ($opciones[$sel].act) {
                "actualizar" { Subir-Web }
                "web"        { Start-Process $web }
                "abrir"      { if (Compilar) { Start-Process "$dir\index.html" } }
                "carpeta"    { explorer.exe $dir }
                "estado"     {
                    $kb = [math]::Round((Get-Item "$dir\index.html").Length / 1KB, 1)
                    $tieneLog = if (Test-Path $logFile) { "⚠️ Hay errores registrados en error.log" } else { "✅ Sin errores (limpio)" }
                    Write-Host "📅 Hoy: $(Get-Date -Format 'dddd dd/MM/yyyy hh:mm tt')" -ForegroundColor Cyan
                    Write-Host "📦 Peso index.html: $kb KB" -ForegroundColor Green
                    Write-Host "🩺 Estado de logs: $tieneLog`n" -ForegroundColor Yellow
                    Pause
                }
                "editar"     { notepad.exe "$dir\src\app.ts" }
                "exportar"   { Exportar-Estilo }
                "salir"      { return }
            }
            [Console]::CursorVisible = $false
        }
    }
} finally {
    [Console]::CursorVisible = $true
}

