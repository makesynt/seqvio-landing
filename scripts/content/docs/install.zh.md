# 安装与校验

在 Windows x64、Apple Silicon 或 Intel Mac 上下载安装 Seqvio Studio，并核对文件完整性。

## 选择安装包

从[官网下载区](@#download)或 [v0.1.4 发行页](https://github.com/makesynt/seqvio-studio/releases/tag/v0.1.4)选择对应安装包。Windows x64 使用以 Setup.exe 结尾的文件。Mac 可从系统的「关于本机」确认是 Apple 芯片还是 Intel 处理器，再选相应的 arm64 或 x64 DMG。

从同一发行页的 Assets 一同下载 SHA256SUMS.txt。发行页中的自动打包 Source code 附件用于获取公开仓库内容，桌面安装请使用上面所列的 EXE 或 DMG。

## 核对 SHA-256

Windows 在下载目录打开 PowerShell。

```powershell
Get-FileHash -Algorithm SHA256 .\Seqvio-Studio-0.1.4-win-x64-Setup.exe
```

macOS 在下载目录打开终端，按处理器选一条命令。

```sh
shasum -a 256 ./Seqvio-Studio-0.1.4-mac-arm64.dmg
shasum -a 256 ./Seqvio-Studio-0.1.4-mac-x64.dmg
```

把结果与 SHA256SUMS.txt 中同名文件的值比较，忽略英文字母大小写。若不一致，从官方发行页重新下载并核对。

## 首次打开

Windows 运行 EXE 后按向导安装。macOS 打开 DMG 并将应用移入「应用程序」。v0.1.4 安装包没有使用商业代码签名，首次运行可能需要系统确认。核对来源和校验值后，按系统提示及设备管理策略处理。

安装包包含运行应用所需的组件。首次制作前，还需[配置一个本机 Agent](@docs/agents/)。
