$dir = "$env:USERPROFILE\Desktop\horario-limpieza-ts"
$repo = "https://github.com/Larsketh/horario-de-limpieza.git"
$web = "https://Larsketh.github.io/horario-de-limpieza/"
Set-Location $dir

function Compilar {
    npx.cmd esbuild src\app.ts --bundle --minify --outfile=src\bundle.js
    $css = Get-Content src\style.css -Raw -Encoding UTF8
    $body = Get-Content src\body.html -Raw -Encoding UTF8
    $js = Get-Content src\bundle.js -Raw -Encoding UTF8
    "<!DOCTYPE html><html lang='es'><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Horario de Limpieza – Casa Familiar</title><style>$css</style></head><body>$body<script>$js</script></body></html>" | Set-Content index.html -Encoding UTF8
    Remove-Item src\bundle.js -ErrorAction SilentlyContinue
}

function Subir-Web {
    Compilar
    git add .
    git commit -m "Actualizar horario ($(Get-Date -Format 'dd/MM/yyyy HH:mm'))" 2>$null
    git push -u origin main --force
    Write-Host "`n✅ ¡Subido a GitHub Pages! Espera ~20 segundos." -ForegroundColor Green
    Write-Host "🌐 Enlace: $web`n" -ForegroundColor Cyan
    Pause
}

$opciones = @(
    @{ txt = "🚀  /actualizar  -> Compila TS y sube a GitHub Pages"; act = "actualizar" },
    @{ txt = "🌐  /web         -> Abre tu web en vivo (GitHub Pages)"; act = "web" },
    @{ txt = "⚡  /abrir       -> Abre vista previa local en navegador"; act = "abrir" },
    @{ txt = "📂  /carpeta     -> Abre carpeta en el Escritorio"; act = "carpeta" },
    @{ txt = "📊  /estado      -> Ver turno actual y peso del archivo"; act = "estado" },
    @{ txt = "✏️   /editar      -> Editar tareas en src\app.ts"; act = "editar" },
    @{ txt = "❌  /salir       -> Cerrar consola"; act = "salir" }
)

$sel = 0
[Console]::CursorVisible = $false

try {
    while ($true) {
        Clear-Host
        Write-Host "==========================================================" -ForegroundColor Green
        Write-Host "   🎮 CONSOLA INTERACTIVA · HORARIO DE LIMPIEZA (TS)" -ForegroundColor Cyan
        Write-Host "   (Usa flechas ↑ ↓ + Enter, o presiona del 1 al 7)" -ForegroundColor DarkGray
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
        if ($key.VirtualKeyCode -eq 38) { $sel = ($sel - 1 + $opciones.Count) % $opciones.Count } # Arriba
        elseif ($key.VirtualKeyCode -eq 40) { $sel = ($sel + 1) % $opciones.Count } # Abajo
        elseif ($key.Character -ge '1' -and $key.Character -le '7') { $sel = [int][string]$key.Character - 1; $ejecutar = $true }
        elseif ($key.VirtualKeyCode -eq 13) { $ejecutar = $true } # Enter
        else { $ejecutar = $false }

        if ($ejecutar) {
            [Console]::CursorVisible = $true
            Clear-Host
            switch ($opciones[$sel].act) {
                "actualizar" { Subir-Web }
                "web"        { Start-Process $web }
                "abrir"      { Compilar; Start-Process "$dir\index.html" }
                "carpeta"    { explorer.exe $dir }
                "estado"     {
                    $kb = [math]::Round((Get-Item "$dir\index.html").Length / 1KB, 1)
                    Write-Host "📅 Hoy: $(Get-Date -Format 'dddd dd/MM/yyyy hh:mm tt')" -ForegroundColor Cyan
                    Write-Host "📦 Peso final index.html: $kb KB`n" -ForegroundColor Green
                    Pause
                }
                "editar"     { notepad.exe "$dir\src\app.ts" }
                "salir"      { return }
            }
            [Console]::CursorVisible = $false
        }
    }
} finally {
    [Console]::CursorVisible = $true
}

