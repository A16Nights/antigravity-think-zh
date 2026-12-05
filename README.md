<div align="center">

<p>🌐 &nbsp; <strong>简体中文</strong> &nbsp;·&nbsp; <a href="README.en.md">English</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
  <img src="assets/readme/hero-light.svg" alt="思语 · ThinkLang — 多语思考语言切换" width="100%">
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
  <strong>思语 · ThinkLang — 多语思考语言切换 · 支持简体中文 / 日语（常体）/ 默认英文三档热切换，默认仅对外部模型生效，并可独立开启「允许对内部模型生效」</strong>
</p>

<p>
  <a href="#preview">🖼️ 界面预览</a> &nbsp;·&nbsp; <a href="#features">✨ 功能全景</a> &nbsp;·&nbsp; <a href="#architecture">🧩 工作原理</a> &nbsp;·&nbsp; <a href="#installation">🚀 快速安装</a> &nbsp;·&nbsp; <a href="#mcp-tools">🧰 MCP 工具</a> &nbsp;·&nbsp; <a href="#storage">📂 数据存储</a> &nbsp;·&nbsp; <a href="#azure-suite">🌌 苍蓝全家桶</a>
</p>

</div>

> [!IMPORTANT]
> **适用范围与内部模型开关说明**
> - **默认仅对外部模型生效**：默认面向通过 **[苍蓝星轨 (Azure Orbit)](https://github.com/A16Nights/antigravity-azure-orbit)** 等方式挂载到 Antigravity 的**外部推理模型**（如 DeepSeek、Qwen、GLM、MiniMax 等直接透传原生 `reasoning_content` 的模型），使用 Antigravity 内部模型时自动静默跳过，零额外 Token 消耗。
> - **独立「允许对内部模型生效」开关（默认关闭）**：开启后允许基础思考语言注入（`PreInvocation` / `SessionStart`）对内部模型生效；其他仅外部模型的专属桥接功能仍保持原样。
> - **关于原生 Gemini**：Google Cloud Code 服务端默认由云端 **Thought Summarizer** 输出英文第三人称摘要，客户端提示词无法更改云端摘要器的输出语言。

面向 **Google Antigravity** 推理模型的零依赖多语思考语言控制插件。通过 **外接模型智能守卫（`external-model-guard`）+ 独立内部模型开关 + 生命周期 Hook（默认开启 `PreInvocation` 回合去重强化 + 可选 `SessionStart`）+ 可选静态兜底规则 + MCP Server + Sidecar UI**，让推理模型的内部思维链（`thinking / reasoning`）稳定保持简体中文或自然简明的日语，不强行翻译代码、路径与命令，并支持随时热切换。

<table>
<tr>
<td width="50%" valign="top">
<h4>💭 简体中文 / 日语 / 默认英文三档热切</h4>
支持 <code>zh</code>（简体中文）、<code>ja</code>（自然简明日语常体）与 <code>en</code>（默认回退）三档一键切换，严格保留代码与路径原文。
</td>
<td width="50%" valign="top">
<h4>🛡️ 默认仅外部模型 · 可独立开启内部模型</h4>
内置 <code>external-model-guard</code> 守卫默认仅外部模型生效；提供独立的「允许对内部模型生效」开关（默认关闭），其余外部专属功能保持原样。
</td>
</tr>
<tr>
<td width="50%" valign="top">
<h4>👁️ 自定义文案 & 注入实时预览</h4>
支持编写 <code>customText</code> 覆盖内置规则并自动保存，留空一键还原；面板实时预览每轮 Hook、开场注入与静态兜底的完整文本。
</td>
<td width="50%" valign="top">
<h4>⚡ 热切换感知与回合级去重</h4>
支持 <code>per_user_turn</code> / <code>every_invocation</code> 两种粒度，同轮多步工具调用自动去重，中途切换 <code>zh ↔ ja ↔ en</code> 自动通知模型即时更新。
</td>
</tr>
</table>

<h2 id="preview">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-preview-dark.svg">
  <img src="assets/readme/sec-preview-light.svg" alt="界面预览" width="100%">
</picture>
</h2>

<p align="center">
  <a href="assets/readme/preview-panel.png"><img src="assets/readme/preview-panel.png" alt="思语 · ThinkLang 控制面板预览" width="520"></a>
  <br><strong>思语 · ThinkLang · 三语思考语言控制、内部模型独立开关与实时预览</strong>
  <br><sub>简体中文 / 日语思考 / 默认英文一键热切、独立内部模型开关、生命周期 Hook 分项控制及实际注入内容实时预览</sub>
</p>

<h2 id="features">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-features-dark.svg">
  <img src="assets/readme/sec-features-light.svg" alt="功能全景" width="100%">
</picture>
</h2>

### 1. 三语思考语言预设（即时热切换）
- **简体中文思考（默认推荐，`zh`）**：
  - 要求模型内部思考与推理（涵盖任务分析、方案规划、工具调用前后推理、日志排查、报错诊断与最终自查）从第一个字起全程使用简体中文，禁止先用英文起草再翻译；
  - 即使提问、代码、报错、路径或工具输出为其他语言，内部思考仍保持简体中文；
  - 代码、标识符、文件路径、命令行与报错原文保持原样；最终回复跟随用户最近一条实质提问语言。
- **日语思考（`ja`）**：
  - 要求模型内部思考与推理从第一个字起使用自然简明的日语常体（だ・である），不强行翻译代码、路径与报错原文，最终回复仍跟随用户提问语言。
- **默认英文思考（`en`）**：
  - 将内部思考语言交还模型默认习惯，仅保留「最终回复跟随用户提问语言」的基础约束。

### 2. 默认外接模型守卫 + 独立「允许对内部模型生效」开关
- **独立内部模型开关（`allowNativeModels`，默认关闭）**：
  - 关闭时通过 `external-model-guard` 仅对外部自定义模型触发注入，Antigravity 内部模型静默跳过、零额外开销；
  - 开启后独立放行基础思考语言注入（`PreInvocation` / `SessionStart`）对内部模型生效，其他仅外部模型的守卫判定与星轨桥接功能保持原样不受影响。
- **每轮前置强化（`PreInvocation`，默认开启）**：
  - **智能去重与热切换感知**：默认 `per_user_turn`（每轮用户提问注入一次，同轮工具回调自动去重），可选 `every_invocation`，并在对话中途切换 `zh ↔ ja ↔ en` 时自动通知模型更新思考语言。
- **新会话开场提醒（`SessionStart`，可选）**：于会话首步注入一次高权重思考语言锚点（同样受 `allowNativeModels` 独立控制）。
- **静态全局规则兜底（`rules/AGENTS.md`，默认关闭）**：由于宿主会无差别将静态规则加载给所有模型，默认保持关闭；仅在确需全模型静态兼容兜底时手动开启。

### 3. 自定义指令文案与实时预览
- 支持在侧栏面板直接编写自定义思考语言指令（`customText`）覆盖内置文案，留空即可一键恢复官方推荐预设；
- 面板底部提供 **「实时注入内容预览」**，清晰展示当前配置下实际写入 `AGENTS.md` 的静态规则与 Hook 前置注入文本。

### 4. 苍蓝统一视觉与交互体系
- **Sidecar + 独立 Web UI 双形态**：提供直观的右侧栏控制面板，点击顶栏 `Web UI` 可在系统默认浏览器中全屏打开。
- **Neko Glass 毛玻璃界面 & 苍蓝主题色调中心**：支持深色/浅色切换、自定义毛玻璃下拉框（`AzureSelect`）、6 套官方主题预设 + 自定义双色 + 4 个自定义栏位跨插件同步、左侧栏快捷入口开关与 GitHub Release 在线更新检查。


### 首次使用交互式新手引导（`? 指南`）
- **3 步上手教程 + 真实控件定位高亮**：首次打开面板自动弹出分步功能指南，点击「🎯 定位」按钮可在当前界面脉冲高亮对应控件并附带浮动返回条。
- **本机持久化不复弹**：已读状态保存至 `~/.gemini/azure-onboarding.json`（Sidecar 重启换端口不复弹），日后随时可点击顶栏 **`? 指南`** 重看。

<h2 id="architecture">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-arch-dark.svg">
  <img src="assets/readme/sec-arch-light.svg" alt="工作原理与架构" width="100%">
</picture>
</h2>

```mermaid
flowchart LR
  UI["思语 · ThinkLang Sidecar / MCP"] -->|"zh ↔ ja ↔ en 热切换"| CFG["~/.gemini/think-zh/config.json"]
  CFG --> HOOK["默认主通道<br/>PreInvocation / SessionStart"]
  HOOK -->|"external-model-guard / allowNativeModels"| DEC{"外部模型 或 已允许内部模型?"}
  DEC -->|"是"| INJ["按回合去重注入当前语言思考提醒"]
  DEC -->|"否（默认跳过内部模型）"| SKIP["自动静默跳过 · 零额外开销"]
  CFG -.->|"默认关闭 · 可选兜底"| RULE["静态全局规则<br/>rules/AGENTS.md"]
```

<h2 id="installation">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-install-dark.svg">
  <img src="assets/readme/sec-install-light.svg" alt="快速安装与上手" width="100%">
</picture>
</h2>

> **前置要求**：**Node.js >= 22.0.0**（零第三方 npm 运行时依赖，纯 Node.js 原生 ESM 实现）。

### 方式一 · 一句话让 Antigravity 帮你自动安装（推荐）

直接把下面这句话发给 Antigravity 即可自动完成克隆与核验：

> 帮我把 `https://github.com/A16Nights/antigravity-think-zh.git` 克隆到本机 Antigravity 全局插件目录，目录名设为 `think-zh`，检查目录无误后告诉我，我再按 `Ctrl+R` 重载生效。

### 方式二 · 命令行手动克隆

```powershell
# Windows (PowerShell)
git clone https://github.com/A16Nights/antigravity-think-zh.git "$env:USERPROFILE\.gemini\config\plugins\think-zh"

# macOS / Linux
git clone https://github.com/A16Nights/antigravity-think-zh.git ~/.gemini/config/plugins/think-zh
```

重启或重载 Antigravity（`Ctrl+R`），在 **Plugins** 管理页确认 **思语 · ThinkLang** 已启用即可生效。

<h2 id="mcp-tools">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-tools-dark.svg">
  <img src="assets/readme/sec-tools-light.svg" alt="MCP 工具一览" width="100%">
</picture>
</h2>

| 工具名 | 用途 |
| --- | --- |
| `think_zh_status` | 查看当前思考语言档位（`zh`/`ja`/`en`）、`allowNativeModels` 状态、各通道开关、去重策略、规则文件同步状态及注入预览 |
| `think_zh_set` | 修改思考语言档位、允许内部模型开关、静态规则开关、`SessionStart`/`PreInvocation` 开关、触发粒度或自定义指令文案 |
| `think_zh_preview` | 不写入磁盘地预览指定参数组合下生成的静态规则与 Hook 注入文本 |
| `think_zh_reset` | 一键恢复默认配置并自动同步 `rules/AGENTS.md` |

### 🧪 本地自检

```bash
node --test tests/think-zh.test.mjs
```

<h2 id="storage">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-storage-dark.svg">
  <img src="assets/readme/sec-storage-light.svg" alt="数据与配置存储" width="100%">
</picture>
</h2>

<details open>
<summary><strong>点击展开查看本机数据目录与苍蓝套件共享配置路径</strong></summary>

<br>

- **思考语言配置与会话去重状态**：`~/.gemini/think-zh/config.json`、`state.json`
- **苍蓝套件共享主题 / 左侧栏配置**：`~/.gemini/azure-theme.json`、`~/.gemini/azure-sidebar-nav.json`

</details>

<h2 id="azure-suite">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/sec-suite-dark.svg">
  <img src="assets/readme/sec-suite-light.svg" alt="苍蓝套件全家桶" width="100%">
</picture>
</h2>

**苍蓝套件（Azure Suite）** 10 款插件共享统一的 **Neko Glass 毛玻璃界面**、跨插件同步的 **苍蓝主题色调中心**（`~/.gemini/azure-theme.json`）以及可自由开关的 **左侧栏快捷入口**（`~/.gemini/azure-sidebar-nav.json`）：

| 插件 | 仓库 | 核心能力 |
| --- | --- | --- |
| ✦ **苍蓝协奏台——外部模型调度与省流** | [antigravity-external-orchestrator](https://github.com/A16Nights/antigravity-external-orchestrator) | 多渠道外部模型协同调度、自定义调度角色、容灾断路器、全链路监控与首次新手引导 |
| 🪐 **苍蓝星轨——原生菜单外接模型挂载** | [antigravity-azure-orbit](https://github.com/A16Nights/antigravity-azure-orbit) | 将外部大模型直接挂载进 Antigravity 左下角原生模型下拉菜单担任主脑 |
| 🧭 **苍蓝罗盘——Agent 预设与上下文监控** | [antigravity-azure-compass](https://github.com/A16Nights/antigravity-azure-compass) | Agent 工作模式预设中心、上下文水位监测与自动 /compact、苍蓝套件左侧栏总控 |
| 🏛️ **苍蓝回廊——会话与工作区管理** | [antigravity-azure-corridor](https://github.com/A16Nights/antigravity-azure-corridor) | 纯官方原生会话与工作区同步、FTS5 全文检索、自选快捷标签栏、跨工作区转移续聊与新手引导 |
| 🌌 **蓝汐——认知图谱长期记忆** | [antigravity-lanxi-memory](https://github.com/A16Nights/antigravity-lanxi-memory) | 五层纯 Markdown 真源记忆、CJK FTS5、潮汐遗忘曲线与交互式潮汐星海图谱 |
| 💎 **苍蓝魂匣——人设卡与分层记忆** | [antigravity-soul-md](https://github.com/A16Nights/antigravity-soul-md) | 多人设卡热切换、工作区专属绑定、外接模型智能防掉线锚点与分层文件记忆 |
| 💭 **思语 · ThinkLang——多语思考语言切换** &nbsp;`✦ 当前仓库` | [antigravity-think-zh](https://github.com/A16Nights/antigravity-think-zh) | 简体中文 / 日语 / 默认英文三档思考热切换、独立内部模型开关、双通道防漂移与实时注入预览 |
| 🪄 **苍蓝魔杖——Windows 桌面与网页操控** | [antigravity-azure-wand](https://github.com/A16Nights/antigravity-azure-wand) | Windows 桌面与网页低打扰操控台、独立输入 15 状态 AI 光标、套装画廊混搭与外部光标导入 |
| 🍃 **苍蓝流笺——拖拽发图与原生文件标签** | [antigravity-azure-drop](https://github.com/A16Nights/antigravity-azure-drop) | 零 `app.asar` 侵入、拖拽与粘贴插入原生文件标签、无损 PNG 截图落盘、图片缩略图灯箱与面包屑右键菜单 |
| 🔭 **苍蓝星瞳——多账号 Gemini 网页副脑** &nbsp;`Beta` | [antigravity-azure-lens](https://github.com/A16Nights/antigravity-azure-lens) | 1:1 原生双态 Gemini 侧栏、双标签物理隔离、多账号独立 Profile 自动检测、免跳转内部弹窗与 MCP 静默调研审阅 |

---

### 💡 灵感致谢

本插件的核心规则与双通道强化思路受开源项目 [`Len7183/DSH-Think-zh`](https://github.com/Len7183/DSH-Think-zh)（MIT）启发，并结合 Antigravity 原生插件架构重新设计与实现。

---

<div align="center">

📄 Released under the <a href="./LICENSE"><strong>MIT License</strong></a> · Crafted for <strong>Google Antigravity</strong>

</div>
