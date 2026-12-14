# Install and verify

Download the correct Seqvio Studio installer for Windows x64, Apple Silicon, or Intel, and verify its checksum before opening it.

## Choose an installer

Use the [download section](@#download) or the [v0.1.4 release](https://github.com/makesynt/seqvio-studio/releases/tag/v0.1.4). On Windows x64, select the file ending in Setup.exe. On a Mac, check About This Mac for an Apple chip or an Intel processor, then select the arm64 or x64 DMG respectively.

Download SHA256SUMS.txt from the Assets list on the same release. The automatically generated Source code archives contain the public repository contents. Use the EXE or DMG to install the desktop app.

## Verify the SHA-256 checksum

On Windows, open PowerShell in the download folder.

```powershell
Get-FileHash -Algorithm SHA256 .\Seqvio-Studio-0.1.4-win-x64-Setup.exe
```

On macOS, open Terminal in the download folder and run the command for your processor.

```sh
shasum -a 256 ./Seqvio-Studio-0.1.4-mac-arm64.dmg
shasum -a 256 ./Seqvio-Studio-0.1.4-mac-x64.dmg
```

Compare the resulting hash with the entry for the same filename in SHA256SUMS.txt. Letter case does not matter. If the values differ, download the file again from the official release and verify it before installing.

## Open the application

On Windows, run the EXE and follow the installer. On macOS, open the DMG and move the app to Applications. The v0.1.4 packages do not use commercial code signing, so the operating system may ask for confirmation on first launch. Check the file's origin and checksum, then follow the operating system prompts and your device policy.

The installer provides the app runtime. [Configure a local agent](@docs/agents/) before starting your first production.
