# Connect Codex, OpenCode, or Antigravity

Install and authorize your local AI agent directly inside Seqvio Studio — no manual terminal wrangling required.

## In-app install and sign-in

Open **Settings → Engines & connections** and choose the agent you already use:

- **Codex** (`codex`): Run official 1-click installation inside the app, then sign in via browser OAuth or an OpenAI API key. See the [Codex CLI docs](https://developers.openai.com/codex/cli/).
- **OpenCode** (`opencode`): Install in-app and connect OpenAI, Anthropic, Google Gemini, DeepSeek, or OpenRouter via an in-app API key or browser login. See the [OpenCode docs](https://opencode.ai/docs/).
- **Antigravity** (`agy`): Run official 1-click installation inside the app and sign in directly with your Google account in the browser. See the [Antigravity CLI docs](https://antigravity.google/docs/getting-started?tab=cli).

Seqvio Studio refreshes your local `PATH` automatically after setup. If your CLI lives in a custom path, set `CODEX_CMD`, `OPENCODE_CMD`, or `ANTIGRAVITY_CMD` before launching.

## Pick a model and test the connection

Leave the model blank to use your CLI's local default, or pick a specific model and click **Check connection**. If a generation step fails later, open **Connection details** to inspect provider quota, permissions, or network errors.

## Local and online processing boundaries

All project folders, assets, version history, and final renders live on your local drive — Seqvio runs no cloud account or relay servers. When using an online AI model or cloud TTS provider, prompts, relevant context, or narration lines are sent directly to your chosen provider, with API keys encrypted in your OS keychain.
