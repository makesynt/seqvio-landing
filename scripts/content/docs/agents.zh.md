# 配置 Codex、OpenCode 或 Antigravity

应用内可直接引导安装与授权本机 AI Agent，无需手工折腾命令行。

## 应用内一键安装与授权

打开「设置 → 引擎与连接」，选择你要使用的引擎即可直接完成安装与登录：

- **Codex**（`codex`）：支持应用内一键执行官方安装，并唤起系统浏览器完成 OAuth 授权，或填写 OpenAI API Key 登录。参考 [Codex CLI 文档](https://developers.openai.com/codex/cli/)。
- **OpenCode**（`opencode`）：支持应用内安装并在界面中填入 API Key 或浏览器授权，连接 OpenAI、Anthropic、Google Gemini、DeepSeek、OpenRouter 等主流模型服务商。参考 [OpenCode 文档](https://opencode.ai/docs/)。
- **Antigravity**（`agy`）：支持应用内一键执行官方安装，并直接唤起系统浏览器完成 Google 账号授权。参考 [Antigravity CLI 文档](https://antigravity.google/docs/getting-started?tab=cli)。

安装或登录后应用会自动刷新本机 `PATH` 并检测状态；如 CLI 安装在非标准路径，可在启动环境中设置 `CODEX_CMD`、`OPENCODE_CMD` 或 `ANTIGRAVITY_CMD` 指向对应可执行文件。

## 选择模型并检测连接

在「设置 → 引擎与连接」中可切换默认模型（留空则使用本机 CLI 默认模型），点击「检测连接」即可验证可用性。若生成环节报错，可点击「查看连接详情」按返回信息排查模型权限、额度或网络。

## 了解本地与在线处理边界

项目文件、素材、版本历史与导出成片全部保存在你的本机硬盘中，Seqvio 不设云端账号或中转服务器。调用在线 Agent 或云端配音服务时，对应提示词、所需参考资料或待合成旁白会直接发送至你选择的服务商，凭据均由本机 CLI 或系统钥匙串加密保存。
