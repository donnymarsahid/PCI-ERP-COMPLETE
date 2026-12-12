$ErrorActionPreference = 'Stop'
$rootDir = Split-Path -Parent $PSScriptRoot
$wasmFile = Join-Path ([IO.Path]::GetTempPath()) ("pci-engine-" + [guid]::NewGuid() + ".wasm")
try {
    & rustc --edition=2021 --target wasm32-unknown-unknown --crate-type=cdylib -C opt-level=s -C panic=abort -C strip=symbols (Join-Path $rootDir 'src/lib.rs') -o $wasmFile
    if ($LASTEXITCODE -ne 0) { throw 'Kompilasi gagal.' }
    $encoded = [Convert]::ToBase64String([IO.File]::ReadAllBytes($wasmFile))
    $scriptText = "// Generated from src/lib.rs for offline use. See tools/build-engine.ps1." + [Environment]::NewLine + "const domain = new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob('" + $encoded + "'), c => c.charCodeAt(0)))).exports;"
    [IO.File]::WriteAllText((Join-Path $rootDir 'web/engine.js'), $scriptText)
} finally {
    if (Test-Path -LiteralPath $wasmFile) { Remove-Item -LiteralPath $wasmFile }
}
