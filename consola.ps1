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
    if (-not (Test-Path ".git")) { git init; git branch -M main; git remote add origin $repo }
    else { git remote set-url origin $repo }
    git add .gitignore .gitattributes index.html src\app.ts src\style.css src\body.html consola.ps1
    git commit -m "Migrar a TypeScript ($(Get-Date -Format 'dd/MM/yyyy HH:mm'))"
    git push -u origin main --force
    Write-Host "✅ ¡Subido! Recarga GitHub en ~30s y ya dira TypeScript." -ForegroundColor Green
    Write-Host "🌐 Enlace: $web" -ForegroundColor Cyan
}

Clear-Host
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "   🎮 CONSOLA INTERACTIVA · HORARIO DE LIMPIEZA (TS)" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  /actualizar  -> Compila TS y sube a GitHub Pages" -ForegroundColor Yellow
Write-Host "  /web         -> Abre tu web en vivo"
Write-Host "  /abrir       -> Abre vista previa local"
Write-Host "  /carpeta     -> Abre carpeta en el Escritorio"
Write-Host "  /estado      -> Ver turno actual y peso"
Write-Host "  /editar      -> Editar src\app.ts"
Write-Host "  /salir       -> Cerrar consola"
Write-Host "----------------------------------------------------------"

while (($c = (Read-Host "`nHorario Limpieza >").Trim().ToLower()) -ne "/salir") {
    switch ($c) {
        "/actualizar" { Subir-Web }
        "/web"        { Start-Process $web }
        "/abrir"      { Compilar; Start-Process "$dir\index.html" }
        "/carpeta"    { explorer.exe $dir }
        "/estado"     { $kb = [math]::Round((Get-Item "$dir\index.html").Length / 1KB, 1); Write-Host "📅 Hoy: $(Get-Date -Format 'dddd dd/MM hh:mm tt') | 📦 Peso: $kb KB" -ForegroundColor Cyan }
        "/editar"     { notepad.exe "$dir\src\app.ts" }
        default       { Write-Host "⚠️ Usa: /actualizar, /web, /abrir, /carpeta, /estado, /editar o /salir" -ForegroundColor Red }
    }
}




