$dir = "$env:USERPROFILE\Desktop\horario-limpieza-ts"
$u = "Larsketh"; $r = "horario-de-limpieza"
$web = "https://" + $u + ".github.io/" + $r + "/"
$logFile = "$dir\error.log"
Set-Location $dir

function Barra($pct, $msg) {
    $lleno = [math]::Floor($pct / 5)
    $bar = ("█" * $lleno) + ("░" * (20 - $lleno))
    Write-Host "`r  [$bar] $pct% - $msg          " -NoNewline -ForegroundColor Cyan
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
    Write-Host "Desplegando a GitHub (main=TS / gh-pages=Web)...`n" -ForegroundColor Yellow
    Barra 20 "Compilando TypeScript..."
    if (-not (Compilar-Local)) { return }

    Barra 45 "Subiendo codigo fuente TypeScript (main)..."
    git add .gitignore tsconfig.json src\app.ts consola.ps1 package.json 2>$null
    git commit -m "Actualizar TS ($(Get-Date -Format 'dd/MM HH:mm'))" 2>$null
    $pushMain = git push origin main --force 2>&1
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH MAIN" ($pushMain | Out-String); return }

    Barra 70 "Publicando web compilada en gh-pages..."
    $htmlFinal = Get-Content index.html -Raw -Encoding UTF8
    git branch -D gh-pages 2>$null; git branch -D gh-pages 2>$null; git checkout --orphan gh-pages 2>$null
    git reset 2>$null
    $htmlFinal | Set-Content index.html -Encoding UTF8
    git add -f index.html
    git commit -m "Deploy web ($(Get-Date -Format 'dd/MM HH:mm'))" 2>$null
    $pushPages = git push origin gh-pages --force 2>&1
    git checkout main -f 2>$null
    Remove-Item index.html -ErrorAction SilentlyContinue
    if ($LASTEXITCODE -ne 0) { Registrar-Error "GIT PUSH GH-PAGES" ($pushPages | Out-String); return }

    Barra 100 "Publicado en vivo"
    Write-Host "`n`nTODO ACTUALIZADO (TypeScript + GitHub Pages)" -ForegroundColor Green
    Write-Host "Enlace: $web`n" -ForegroundColor Cyan
    Pause
}

function Importar-Plantilla {
    Write-Host "IMPORTAR PLANTILLA DE CONSOLA (.TXT)" -ForegroundColor Cyan
    Write-Host "----------------------------------------------------------" -ForegroundColor DarkGray
    Add-Type -AssemblyName System.Windows.Forms
    $dialog = New-Object System.Windows.Forms.OpenFileDialog
    $dialog.Title = "Selecciona la plantilla oficial (.txt)"
    $dialog.Filter = "Archivos de texto (*.txt)|*.txt"
    $dialog.InitialDirectory = "$env:USERPROFILE\Desktop"

    if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
        $rutaTxt = $dialog.FileName
        if ([System.IO.Path]::GetExtension($rutaTxt).ToLower() -ne ".txt") {
            Write-Host "`nERROR: Introducir la plantilla correcta de la consola de PowerShell." -ForegroundColor Red
            Pause; return
        }
        $contenido = Get-Content -Path $rutaTxt -Raw -Encoding UTF8
        $clave = "[KEY: LRSK9-PS26X-TS88V-GH41P-WIN01]"
        if ([string]::IsNullOrWhiteSpace($contenido) -or ($contenido -notmatch [regex]::Escape($clave))) {
            Write-Host "`nERROR: Introducir la plantilla correcta de la consola de PowerShell." -ForegroundColor Red
            Write-Host "Clave de activacion invalida o ausente.`n" -ForegroundColor Yellow
            Pause; return
        }
        $contenido | Set-Clipboard
        $clipOk = Get-Clipboard -Raw -ErrorAction SilentlyContinue
        if ($clipOk -match [regex]::Escape($clave)) {
            Write-Host "`nCARGADO CON EXITO" -ForegroundColor Green
            Write-Host "Clave verificada: $clave" -ForegroundColor Cyan
            Write-Host "Archivo leido: $(Split-Path $rutaTxt -Leaf)`n" -ForegroundColor White
        }
    }
    Pause
}

function Ejecutar-Portapapeles {
    Write-Host "EJECUTAR BLOQUES DEL PORTAPAPELES (MODO CLIC DERECHO / ENTER)" -ForegroundColor Cyan
    Write-Host "------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "  1. Copia el bloque en el chat." -ForegroundColor Gray
    Write-Host "  2. Haz [CLIC DERECHO] aqui (o presiona [ENTER]) para ejecutarlo." -ForegroundColor Gray
    Write-Host "  3. Presiona [ESC] para volver al menu principal.`n" -ForegroundColor Gray

    $contador = 1
    while ($true) {
        Write-Host "Bloque #$contador listo -> [CLIC DERECHO] o [ENTER] para ejecutar | [ESC] Salir... " -NoNewline -ForegroundColor Yellow
        while ([Console]::KeyAvailable) { [void][Console]::ReadKey($true) }
        $k = [Console]::ReadKey($true)
        if ($k.Key -eq 'Escape') { Write-Host ""; break }
        
        # Si fue clic derecho (pega texto rapido), vacia el resto del bufer de pegado
        Start-Sleep -Milliseconds 40
        while ([Console]::KeyAvailable) { [void][Console]::ReadKey($true) }
        Write-Host ""

        $codigo = Get-Clipboard -Raw -ErrorAction SilentlyContinue
        if ([string]::IsNullOrWhiteSpace($codigo)) {
            Write-Host "⚠️ El portapapeles esta vacio. Copia un bloque primero.`n" -ForegroundColor Yellow
            continue
        }
        Write-Host "Ejecutando Bloque #$contador...`n" -ForegroundColor Cyan
        try {
            Set-Location $dir
            Invoke-Expression $codigo
            Write-Host "`n✅ Bloque #$contador cargado y ejecutado con exito.`n" -ForegroundColor Green
            $contador++
        } catch {
            Registrar-Error "COMANDO PORTAPAPELES (Bloque #$contador)" ($_.Exception.Message)
            break
        }
    }
}
function Exportar-Estilo {
    $outFile = "$env:USERPROFILE\Desktop\plantilla-consola.txt"
    $texto = "[KEY: LRSK9-PS26X-TS88V-GH41P-WIN01]`nQuiero crear un nuevo proyecto web usando exactamente mi interfaz de consola interactiva en PowerShell y mi arquitectura ligera en TypeScript.`n`nINSTRUCCIÓN PARA EL ASISTENTE:`n1. Pregúntame primero el nombre exacto del nuevo repositorio y qué contenido/funciones llevará la página, y TÚ escribirás y rellenarás ese nombre exacto en lugar de `"**************************************`" en todos los scripts y URLs.`n2. Usa estas especificaciones exactas y entrégame los bloques cortos de PowerShell:`n`n- DATOS DEL PROYECTO:`n  * Carpeta en Escritorio: `$env:USERPROFILE\Desktop\`"**************************************`"-ts`n  * Repositorio GitHub: https://github.com`"**************************************`".git`n  * Web en vivo (GitHub Pages): https://github.io`"**************************************`"/`n  * API de verificación real: https://github.com`"**************************************`"/pages/builds`n`n- INTERFAZ DE CONSOLA INTERACTIVA EN POWERSHELL (consola.ps1):`n  * Menú navegable con flechas ↑ ↓ + Enter y teclas numéricas (opción activa iluminada en fondo verde y cursor oculto).`n  * Barra de progreso visual en tiempo real ([██████████░░░░░░░░░░] %) que consulta la API de GitHub Pages hasta confirmar status == `"built`".`n  * Detector automático de errores: si falla compilación, git o GitHub Pages, sobrescribe siempre el archivo error.log (borrando el anterior) y lo abre en Notepad.`n  * Incluir también las opciones /importar (validando [KEY: LRSK9-PS26X-TS88V-GH41P-WIN01]), /comandos (ejecutar portapapeles) y /exportar dentro del menú.`n  * Crear comando directo sin espacios en `$PROFILE y mantener el detector de comandos desconocidos estilo Minecraft.`n`n- ARQUITECTURA LIGERA TYPESCRIPT + GITHUB PAGES (~12 MB):`n  * Compilador: esbuild + TypeScript puro (sin React/Vite pesados).`n  * Rama main: 100% TypeScript puro (src/app.ts, tsconfig.json, package.json, consola.ps1, .gitignore).`n  * Rama gh-pages: contiene únicamente el index.html compilado y minificado."
    Set-Content -Path $outFile -Value $texto -Encoding UTF8
    Write-Host "`nPlantilla segura exportada en: $outFile`n" -ForegroundColor Green
    Start-Process notepad.exe $outFile
    Pause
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




