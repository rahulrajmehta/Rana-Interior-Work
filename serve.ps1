# Rana Interior Work - Local Web Server
$portsToTry = @(5500, 8888, 9090, 8008, 3000)
$port = 5500
$listener = $null

foreach ($p in $portsToTry) {
    try {
        $testListener = New-Object System.Net.HttpListener
        $testListener.Prefixes.Add("http://localhost:$p/")
        $testListener.Start()
        $listener = $testListener
        $port = $p
        break
    } catch {
        if ($testListener) { $testListener.Close() }
    }
}

if ($listener -eq $null) {
    Write-Host "Could not bind to local ports. Opening index.html directly in browser..." -ForegroundColor Yellow
    Start-Process "$PSScriptRoot\index.html"
    exit
}

$url = "http://localhost:$port/"
$root = $PSScriptRoot

Write-Host "==========================================================" -ForegroundColor DarkYellow
Write-Host "  Rana Interior Work - Studio Website Server" -ForegroundColor Yellow
Write-Host "  Live URL: $url" -ForegroundColor Green
Write-Host "  Studio: Kathal More – Argora Rd, near DAV School, Ranchi" -ForegroundColor Cyan
Write-Host "  Press Ctrl+C to stop the server." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor DarkYellow

Start-Process $url

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $rawPath = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrEmpty($rawPath)) {
            $rawPath = "index.html"
        }

        $filePath = [System.IO.Path]::Combine($root, $rawPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar))
        
        if (Test-Path $filePath -PathType Container) {
            $filePath = [System.IO.Path]::Combine($filePath, "index.html")
        }

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".webp" { "image/webp" }
                ".svg"  { "image/svg+xml" }
                ".xml"  { "application/xml; charset=utf-8" }
                ".txt"  { "text/plain; charset=utf-8" }
                default { "application/octet-stream" }
            }

            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $contentType
            $response.ContentLength64 = $bytes.Length
            $response.StatusCode = 200
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("<html><body style='font-family:sans-serif;padding:40px;text-align:center;'><h2>404 - Page Not Found</h2><p><a href='/'>Return to Rana Interior Work Homepage</a></p></body></html>")
            $response.ContentType = "text/html; charset=utf-8"
            $response.ContentLength64 = $notFoundBytes.Length
            $response.OutputStream.Write($notFoundBytes, 0, $notFoundBytes.Length)
        }
        $response.Close()
    }
}
catch {
    Write-Host "Server stopped: $_" -ForegroundColor Red
}
finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    $listener.Close()
}
