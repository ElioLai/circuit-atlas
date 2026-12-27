#requires -Version 7
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
foreach ($n in 192,512) {
 $im=[Drawing.Bitmap]::new($n,$n)
 $g=[Drawing.Graphics]::FromImage($im)
 $g.SmoothingMode='AntiAlias'
 $g.Clear([Drawing.Color]::FromArgb(9,99,222))
 $g.ScaleTransform($n/512.0,$n/512.0)
 $pen=[Drawing.Pen]::new([Drawing.Color]::White,26)
 $pen.StartCap='Round'
 $pen.EndCap='Round'
 $g.DrawBezier($pen,76,256,145,70,195,155,256,256)
 $g.DrawBezier($pen,256,256,317,357,367,442,436,256)
 $g.FillEllipse([Drawing.Brushes]::White,225,225,62,62)
 $im.Save((Join-Path $PSScriptRoot "../../pwa/icon-$n.png"),[Drawing.Imaging.ImageFormat]::Png)
 $pen.Dispose()
 $g.Dispose()
 $im.Dispose()
}
