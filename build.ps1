#requires -Version 7
$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
try {
 $files=@('circuits','catalog','foundations','teach','parts','sources','extras','art','common','board','advanced','readings','plots','panels','patchboard','meter','design','app','start')
 $chunks=@((Get-Content -Raw src/model.js))
 foreach($file in $files){
  $chunks += Get-Content -Raw "src/course/$file.js"
 }
 $js=$chunks -join "`n;`n"
 $css=Get-Content -Raw src/course/base.css
 $html=(Get-Content -Raw src/course/atlas.html).Replace('/*JS*/',$js).Replace('/*CSS*/',$css)
 if ($html -match '/\*JS\*/|/\*CSS\*/') {throw 'Incomplete bundle'}
 $js | node --check --input-type=commonjs -
 if ($LASTEXITCODE) {throw 'JavaScript syntax error'}
 $html | Set-Content -Encoding utf8 审阅/index.html
 if (!(Test-Path 'pwa/icon-512.png')) { ./src/pwa/icons.ps1 }
 Copy-Item src/pwa/manifest.webmanifest pwa/manifest.webmanifest
 $links='<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icon-192.png">'
 $register=Get-Content -Raw src/pwa/register.js
 $html.Replace('</head>',"$links</head>").Replace('</body>',"<script>$register</script></body>") | Set-Content -Encoding utf8 pwa/index.html
 $hashes=Get-FileHash -Algorithm SHA256 pwa/index.html,pwa/manifest.webmanifest,pwa/icon-192.png,pwa/icon-512.png
 $hash=[Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::ASCII.GetBytes(($hashes.Hash -join ''))))
 (Get-Content -Raw src/pwa/sw.js).Replace('__ASSET_HASH__',$hash.Substring(0,16)) | Set-Content -Encoding utf8 pwa/sw.js
 node src/handout.cjs
 if ($LASTEXITCODE) {throw 'Handout build failed'}
 node src/sources.cjs
 if ($LASTEXITCODE) {throw 'Reference index failed'}
} finally {Pop-Location}
