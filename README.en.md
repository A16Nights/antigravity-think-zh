<div align="center">

<p>🌐 &nbsp; <a href="README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-en-dark.svg">
  <img src="assets/readme/hero-en-light.svg" alt="ThinkLang (思语) — Multi-Language Reasoning Switcher" width="100%">
</picture>

<p>
  <a href="https://github.com/A16Nights/antigravity-think-zh/releases"><img src="https://img.shields.io/github/v/release/A16Nights/antigravity-think-zh?style=flat-square&label=Release&color=06b6d4&labelColor=1e293b" alt="Release"></a>
  <a href="https://github.com/A16Nights/antigravity-think-zh/stargazers"><img src="https://img.shields.io/github/stars/A16Nights/antigravity-think-zh?style=flat-square&label=Stars&color=f59e0b&labelColor=1e293b" alt="Stars"></a>
  <img src="https://img.shields.io/badge/Google_Antigravity-Native_Plugin-06b6d4?style=flat-square&labelColor=1e293b" alt="Antigravity">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22.0.0-10b981?style=flat-square&labelColor=1e293b" alt="Node.js">
  <img src="https://img.shields.io/badge/Dependencies-Zero-06b6d4?style=flat-square&labelColor=1e293b" alt="Zero Deps">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-6366f1?style=flat-square&labelColor=1e293b" alt="License"></a>
</p>

<p>
  <strong>ThinkLang (思语) — Multi-Language Reasoning Switcher · Hot-switch reasoning between Simplified Chinese, Japanese (plain form), and Default English; external-model-only by default with an independent toggle for native models</strong>
</p>

<p>
  <a href="#preview">🖼️ Preview</a> &nbsp;·&nbsp; <a href="#features">✨ Features</a> &nbsp;·&nbsp; <a href="#architecture">🧩 Architecture</a> &nbsp;·&nbsp; <a href="#installation">🚀 Quick Start</a> &nbsp;·&nbsp; <a href="#mcp-tools">🧰 MCP Tools</a> &nbsp;·&nbsp; <a href="#storage">📂 Storage</a> &nbsp;·&nbsp; <a href="#azure-suite">🌌 Azure Suite</a>
</p>

</div>

> [!IMPORTANT]
> **Scope & Independent Native-Model Toggle**
> - **External-Model-Only by Default**: ThinkLang targets external reasoning models mounted into Antigravity (e.g., via **[Azure Orbit](https://github.com/A16Nights/antigravity-azure-orbit)** such as DeepSeek, Qwen, GLM, or MiniMax) and silently skips native Antigravity models by default.
> - **Independent `allowNativeModels` Toggle (Off by Default)**: Enable this switch when you want basic thinking-language injection (`PreInvocation` / `SessionStart`) to also apply to native models; other external-model-only bridges remain unchanged.
> - **About Native Gemini**: Google's server-side **Thought Summarizer** rewrites native Gemini thoughts into English third-person summaries, which client-side prompts cannot alter.

A zero-dependency multi-language thinking controller for **Google Antigravity**. Uses **`external-model-guard` + independent native-model toggle + lifecycle hooks (`PreInvocation` + optional `SessionStart`) + optional static fallback + MCP Server + Sidecar UI** to keep model `thinking / reasoning` in Simplified Chinese or natural plain Japanese, or revert to default English anytime.

<table>
<tr>
<td width="50%" valign="top">
<h4>💭 Chinese / Japanese / Default English</h4>
Hot-switch between <code>zh</code> (Simplified Chinese), <code>ja</code> (natural plain Japanese), and <code>en</code> (model default) while keeping code and raw errors verbatim.
</td>
<td width="50%" valign="top">
<h4>🛡️ External Guard + Native Toggle</h4>
Skips native models by default via <code>external-model-guard</code>; toggle <code>allowNativeModels</code> independently when needed without affecting external-only features.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<h4>👁️ Custom Directives & Live Preview</h4>
Override built-in directives with auto-saved <code>customText</code> (clear to restore defaults) and preview exact Hook and optional static fallback payloads live in the panel.
</td>
<td width="50%" valign="top">
<h4>⚡ Hot-Switch Aware & Deduplicated</h4>
Choose <code>per_user_turn</code> or <code>every_invocation</code> granularity; mid-session <code>zh ↔ ja ↔ en</code> switches notify the model automatically on the next turn.
</td>
</tr>
</table>

<h2 id="preview">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-preview-en-dark.svg">
  <img src="assets/readme/sec-preview-en-light.svg" alt="Interface Preview" width="100%">
</picture>
</h2>

<p align="center">
  <a href="assets/readme/preview-panel.png"><img src="assets/readme/preview-panel.png" alt="ThinkLang Control Panel Preview" width="520"></a>
  <br><strong>ThinkLang (思语) · Multi-Language Thinking Switcher, Native-Model Toggle &amp; Live Preview</strong>
  <br><sub>Instant Chinese/Japanese/English thinking toggle, independent native-model switch, granular hook controls &amp; live injection preview</sub>
</p>

<h2 id="features">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-features-en-dark.svg">
  <img src="assets/readme/sec-features-en-light.svg" alt="Feature Overview" width="100%">
</picture>
</h2>

### 1. Multi-Language Thinking Presets (Instant Hot-Switch)
- **Simplified Chinese Thinking (Default, `zh`)**:
  - Directs internal reasoning (task analysis, planning, pre/post tool reasoning, log triage, and final checks) to stay in Simplified Chinese from the very first token;
  - Keeps Chinese reasoning even when prompts, code, stack traces, or tool outputs are in another language;
  - Preserves code, identifiers, file paths, commands, and raw errors verbatim; final responses match the user's latest prompt language.
- **Japanese Thinking (`ja`)**:
  - Directs internal reasoning to use natural, concise plain Japanese (だ・である form) from the first token while preserving code, paths, and raw errors verbatim.
- **Default English Thinking (`en`)**:
  - Restores the model's native reasoning habit while keeping final responses aligned with the user's language.

### 2. External-Model Guard + Independent Native-Model Toggle
- **Independent `allowNativeModels` Toggle (Off by Default)**:
  - When off, `external-model-guard` activates **only when an external custom model is active**, silently skipping native Antigravity models with zero extra tokens;
  - When on, basic thinking-language injection (`PreInvocation` / `SessionStart`) is allowed for native models, while all other external-model-only features and bridges remain unchanged.
- **Per-Turn Pre-Injection (`PreInvocation`, enabled by default)**:
  - **Smart Deduplication & Hot-Switch Awareness**: Defaults to `per_user_turn` (once per user turn, skipping repeated tool callbacks), optionally `every_invocation`, and detects mid-conversation `zh ↔ ja ↔ en` switches automatically.
- **Session Start Hook (`SessionStart`, optional)**: Injects a single high-priority reminder at session start (also governed by `allowNativeModels`).
- **Static Global Fallback (`rules/AGENTS.md`, disabled by default)**: Kept off by default as an opt-in fallback.

### 3. Custom Directives & Live Injection Preview
- Write custom thinking-language instructions (`customText`) right inside the panel (leave blank to restore defaults) and inspect the exact live output for both `AGENTS.md` and Hooks.

### 4. Unified Azure Suite UI
- **Sidecar + Standalone Web UI**: Clean right-hand control panel plus one-click fullscreen `Web UI` in your browser.
- **Neko Glass UI & Shared Theme Center**: Dark/light themes, custom glass dropdowns (`AzureSelect`), 6 official presets + custom dual pickers + 4 shared slots, sidebar toggle, and GitHub Release update checks.


### First-Run Interactive Onboarding (`? Guide`)
- **3-Step Walkthrough & Live UI Spotlighting**: Opens automatically on first launch to walk through key features, with one-click spotlight buttons that pulse-highlight the real controls on screen plus a floating return bar.
- **Persisted Across Restarts**: Completion state is stored in `~/.gemini/azure-onboarding.json` (survives sidecar port changes), and can be reopened anytime from the topbar **`? Guide`** button.

<h2 id="architecture">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-arch-en-dark.svg">
  <img src="assets/readme/sec-arch-en-light.svg" alt="How It Works" width="100%">
</picture>
</h2>

```mermaid
flowchart LR
  UI["ThinkLang Sidecar / MCP"] -->|"zh ↔ ja ↔ en Hot Switch"| CFG["~/.gemini/think-zh/config.json"]
  CFG --> HOOK["Default Primary Channel<br/>PreInvocation / SessionStart"]
  HOOK -->|"external-model-guard / allowNativeModels"| DEC{"External Model or Native Allowed?"}
  DEC -->|"Yes"| INJ["Inject Deduplicated Reminder"]
  DEC -->|"No (Native Skipped by Default)"| SKIP["Silent Skip · Zero Overhead"]
  CFG -.->|"Off by Default · Opt-in"| RULE["Static Global Fallback<br/>rules/AGENTS.md"]
```

<h2 id="installation">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-install-en-dark.svg">
  <img src="assets/readme/sec-install-en-light.svg" alt="Installation & Setup" width="100%">
</picture>
</h2>

> **Prerequisite**: **Node.js >= 22.0.0** (zero third-party npm dependencies, pure native ESM).

### Option 1 · Let Antigravity Install It for You (Recommended)

Copy and send the following prompt directly to Antigravity:

> Please clone `https://github.com/A16Nights/antigravity-think-zh.git` into my Antigravity global plugins directory as `think-zh`, verify the directory structure, and tell me once it is ready so I can press `Ctrl+R` to reload.

### Option 2 · Manual Git Clone

```powershell
# Windows (PowerShell)
git clone https://github.com/A16Nights/antigravity-think-zh.git "$env:USERPROFILE\.gemini\config\plugins\think-zh"

# macOS / Linux
git clone https://github.com/A16Nights/antigravity-think-zh.git ~/.gemini/config/plugins/think-zh
```

Restart or reload Antigravity (`Ctrl+R`) and verify **ThinkLang (思语)** is enabled in **Plugins**.

<h2 id="mcp-tools">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-tools-en-dark.svg">
  <img src="assets/readme/sec-tools-en-light.svg" alt="MCP Tools Reference" width="100%">
</picture>
</h2>

| Tool | Description |
| --- | --- |
| `think_zh_status` | Inspect active preset (`zh`/`ja`/`en`), `allowNativeModels`, channel toggles, dedupe granularity, rule sync status, and live preview |
| `think_zh_set` | Update preset, `allowNativeModels`, static rule toggle, `SessionStart`/`PreInvocation` toggles, granularity, or `customText` |
| `think_zh_preview` | Dry-run preview of generated static rules and Hook text without writing to disk |
| `think_zh_reset` | Reset all settings to defaults and atomically re-sync `rules/AGENTS.md` |

### 🧪 Local Self-Test

```bash
node --test tests/think-zh.test.mjs
```

<h2 id="storage">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-storage-en-dark.svg">
  <img src="assets/readme/sec-storage-en-light.svg" alt="Data & Configuration" width="100%">
</picture>
</h2>

<details open>
<summary><strong>Click to inspect local data paths & shared Azure Suite configs</strong></summary>

<br>

- **Thinking Language Config & Session Dedupe State**: `~/.gemini/think-zh/config.json`, `state.json`
- **Shared Azure Suite Theme & Sidebar Config**: `~/.gemini/azure-theme.json`, `~/.gemini/azure-sidebar-nav.json`

</details>

<h2 id="azure-suite">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-suite-en-dark.svg">
  <img src="assets/readme/sec-suite-en-light.svg" alt="Azure Suite Ecosystem" width="100%">
</picture>
</h2>

All **10 Azure Suite plugins** share a unified **Neko Glass UI**, synchronized **Azure Theme Center** (`~/.gemini/azure-theme.json`), and customizable **Sidebar Navigation Hub** (`~/.gemini/azure-sidebar-nav.json`):

| Plugin | Repository | Core Capability |
| --- | --- | --- |
| ✦ **External Orchestrator — Multi-Model Worker Router** | [antigravity-external-orchestrator](https://github.com/A16Nights/antigravity-external-orchestrator) | Multi-provider external worker routing, custom profiles, circuit breaker, live monitor & onboarding guide |
| 🪐 **Azure Orbit — Native Custom Model Mount** | [antigravity-azure-orbit](https://github.com/A16Nights/antigravity-azure-orbit) | Mount external LLM APIs directly into Antigravity's native bottom-left model selector |
| 🧭 **Azure Compass — Agent Presets & Context Monitor** | [antigravity-azure-compass](https://github.com/A16Nights/antigravity-azure-compass) | Agent mode presets, live context telemetry with auto /compact & Azure Suite sidebar hub |
| 🏛️ **Azure Corridor — Conversation & Workspace Manager** | [antigravity-azure-corridor](https://github.com/A16Nights/antigravity-azure-corridor) | Pure-native conversation & workspace sync, FTS5 search, custom quick tags, cross-workspace transfer & onboarding |
| 🌌 **Lanxi Memory — Cognitive Graph Memory** | [antigravity-lanxi-memory](https://github.com/A16Nights/antigravity-lanxi-memory) | 5-layer Markdown cognitive graph, CJK FTS5, tidal forgetting curves & starfield UI |
| 💎 **Soul.md Studio — Persona Cards & Memory** | [antigravity-soul-md](https://github.com/A16Nights/antigravity-soul-md) | Hot-swappable persona cards, workspace binding, external-model anchor & layered memory |
| 💭 **ThinkLang (思语) — Multi-Language Reasoning Switcher** &nbsp;`✦ This Repo` | [antigravity-think-zh](https://github.com/A16Nights/antigravity-think-zh) | Simplified Chinese / Japanese / English reasoning switcher with optional native-model toggle & anti-drift hooks |
| 🪄 **Azure Wand — Windows Desktop & Web Automation** | [antigravity-azure-wand](https://github.com/A16Nights/antigravity-azure-wand) | Low-intrusion Windows desktop & web automation with 15-state independent AI cursor, pack gallery & importer |
| 🍃 **Azure Drop — Drag-Drop Files & Screenshot Helper** | [antigravity-azure-drop](https://github.com/A16Nights/antigravity-azure-drop) | Zero-`app.asar` drag/paste native mention pills, lossless PNG capture, image thumbnails/lightbox & breadcrumb context menu |
| 🔭 **Azure Lens — Multi-Account Gemini Sidekick** &nbsp;`Beta` | [antigravity-azure-lens](https://github.com/A16Nights/antigravity-azure-lens) | 1:1 native dual-state Gemini sidebar, dual-tab isolation, multi-account auto-detect, in-app modals & MCP research/review |

---

### 💡 Acknowledgements

Core rules and dual-channel reinforcement concepts were inspired by [`Len7183/DSH-Think-zh`](https://github.com/Len7183/DSH-Think-zh) (MIT) and re-architected natively for Google Antigravity.

---

<div align="center">

📄 Released under the <a href="./LICENSE"><strong>MIT License</strong></a> · Crafted for <strong>Google Antigravity</strong>

</div>
