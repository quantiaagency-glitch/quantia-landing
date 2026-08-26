Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("C:\Users\rona_\.gemini\antigravity-ide\scratch\quantia-landing\logo.jpg")
$bmp = New-Object System.Drawing.Bitmap(140, 40)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = 'HighQualityBicubic'
$g.CompositingQuality = 'HighQuality'
$g.SmoothingMode = 'HighQuality'
$g.DrawImage($img, 0, 0, 140, 40)
$bmp.Save("C:\Users\rona_\.gemini\antigravity-ide\scratch\quantia-landing\logo-nav.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
$img.Dispose()
Write-Host "Logo resized OK"
