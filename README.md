<div align="center">
  <a href="https://youtu.be/X8XglU0Kcoo">
  <img width="1856" height="930" alt="AyhanX-Agent demo" src="https://img.youtube.com/vi/X8XglU0Kcoo/maxresdefault.jpg">
</a>
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1200&color=40E0D0&center=true&vCenter=true&width=680&lines=AyhanX-Agent;Premium+terminal+chat+for+all+LLMs;24+providers+%7C+Apple-style+UI;Streaming+%7C+Agent+Mode+%7C+Web+UI;One+file.+Zero+config." alt="Typing animation"/>
</a>
<br/>
<br/>

[![License](https://img.shields.io/badge/License-MIT-yellow)](https://github.com/AyhanMansur/AyhanX-Agent/blob/main/LICENSE)
[![Version](https://img.shields.io/badge/version-5.0.0-40E0D0?logo=Version&logoColor=black)](https://github.com/AyhanMansur/AyhanX-Agent)
[![Linux](https://img.shields.io/badge/Linux-Any-FCC624?logo=linux&logoColor=black)](https://linux.org)
[![Shell](https://img.shields.io/badge/Bash%2BPython-3776AB?logo=python&logoColor=white)](https://www.python.org)
[![PowerShell](https://img.shields.io/badge/PowerShell-5.1%2B-5391FE?logo=powershell&logoColor=white)](https://microsoft.com/powershell)
[![Star](https://img.shields.io/github/stars/AyhanMansur/AyhanX-Agent?style=social)](https://github.com/AyhanMansur/AyhanX-Agent/)
[![Fork](https://img.shields.io/github/forks/AyhanMansur/AyhanX-Agent?style=social)](https://github.com/AyhanMansur/AyhanX-Agent/)

</div>

---

## 🌟 About the Project

**AyhanX-Agent** is a premium, single-file terminal and web client for interactive chat with **24 LLM providers** — from DeepSeek, OpenRouter, Groq, Google AI Studio, Mistral, NVIDIA NIM and xAI all the way to fully local models (Ollama, LM Studio, vLLM, llama.cpp, LocalAI).

Its design is inspired by **Claude Code** and **Apple's Fluid Interfaces**, combining a modern gradient UI, live streaming responses, Agent Mode with **10 powerful tools** (file writing, shell execution, Python execution, …), and fully automatic installation in a single script.

Goal: **Run one command, jump straight into chat.**

> 🔒 **No menu, no manual configuration.** Run one command, enter chat — terminal or browser.

| | AyhanX-Agent Features |
|---|---|
| 🎨 | **Premium terminal UI** — gradient logo, model & mode chips, live bottom toolbar |
| 🌐 | **Full Web UI** — Apple-style browser interface at `http://localhost:8080` |
| 🌊 | **Streaming responses** — live Markdown rendering in both interfaces |
| 🛠️ | **Powerful Agent Mode** — 10 built-in tools with full filesystem and terminal access |
| 💾 | **Conversation management** — auto save/load + `last.json` for resume |
| 🔄 | **Custom models** — add any model with `/model add NAME` |
| 🔌 | **24 providers** — cloud + local + gateway |
| 🪟 | **Cross-platform** — Bash (Linux) + PowerShell (Windows) |
| ✨ | **Apple Design** — springs, velocity handoff, reduced-motion, translucent materials |
| 🎯 | **Auto-port** — if 8080 is busy, automatically tries 8081, 8082… |
| 📐 | **Automatic DESIGN.md** — principles fetched from the repo and injected into the agent |
| 🔐 | **Secure keys** — hidden input, `chmod 600`, support for multiple providers simultaneously |
| 🖥️ | **Clean after install** — just the logo + chat, clean and premium |

---

## ⚡ Quick Start

### 🐧 Linux

```bash
bash <(curl -Ls https://raw.githubusercontent.com/AyhanMansur/AyhanX-Agent/main/ai.sh)
```

### 🪟 Windows (PowerShell 5.1+)

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
irm https://raw.githubusercontent.com/AyhanMansur/AyhanX-Agent/main/ai.ps1 | iex
```

```mermaid
flowchart LR
    A[🚀 Run script] --> B[🐍 Install Python]
    B --> C[📦 Install packages]
    C --> D[📐 Fetch DESIGN.md]
    D --> E[🔑 Get API Key]
    E --> F[🧹 Clear screen]
    F --> G[✨ Start chat]
    G --> H[💬 Streaming response]
    H --> I[🛠️ Agent Mode]
    I --> J[💾 Save conversation]
    G -.->|/web| K[🌐 Web UI]
```

<details>
<summary><b>📋 What the script asks</b></summary>

<br/>

1. **API key**: from the selected provider. Entered hidden and saved to `~/.ai_platform/.env` with `chmod 600`.
2. **Nothing else is asked.** The default model is chosen based on the provider.
3. **Local providers** (Ollama, LM Studio, …) **don't need an API key**.
4. **DESIGN.md** is auto-fetched from the repo and injected into the agent (if available).

</details>

---

## 🎮 Commands

```bash
./ai.sh                    # terminal chat
./ai.sh web                # Web UI → http://localhost:8080
./ai.sh web 9000           # Web UI on custom port
./ai.sh ask "prompt"       # one question, one answer
./ai.sh health             # test API connection
./ai.sh switch <provider>  # quick switch and exit
./ai.sh config             # show config files
./ai.sh version            # show version
./ai.sh --provider NAME    # force provider
```

### 🪟 Windows

```powershell
.\ai.ps1                    # chat
.\ai.ps1 -Provider ollama   # force provider
.\ai.ps1 ask "prompt"       # one question
.\ai.ps1 health             # test connection
```

### Inside chat

All features via slash commands with full autocomplete:

| Command | Action |
|:-:|---|
| `/help` | List all commands |
| `/new` | Start a new conversation |
| `/clear` | Clear the screen |
| `/model` | Show model list |
| `/model NAME` | Switch to a model |
| `/model refresh` | Live fetch from server (local) |
| `/model add NAME` | Add a custom model |
| `/provider` | List providers |
| `/provider NAME` | Switch provider |
| `/provider add NAME` | Add provider (prompt for URL/key/model) |
| `/provider remove NAME` | Remove provider |
| `/system` | Show system prompt |
| `/system TEXT` | Set system prompt |
| `/agent` | Toggle Agent Mode |
| `/save [NAME]` | Save conversation |
| `/load NAME` | Load conversation |
| `/chats` | List conversations |
| `/history` | Show current conversation |
| `/info` | Configuration summary |
| `/exit` | Exit |

<details>
<summary><b>⌨️ Keyboard shortcuts</b></summary>

<br/>

| Key | Function |
|---|---|
| `Enter` | Send message |
| `Esc + Enter` | New line |
| `Ctrl + J` | New line |
| `↑` / `↓` | Input history |
| `Tab` | Command autocomplete |
| `Ctrl + C` | Cancel current response |
| `Ctrl + D` | Exit |

</details>

---

## 🌐 Web UI

`./ai.sh web` opens a full browser interface:

- 🎨 **Apple-style design** — spring animations, translucent materials, reduced-motion fallbacks
- 📱 **Collapsible sidebar** — `◀` button with localStorage persistence
- 🌊 **Streaming** with live markdown
- 🛠️ **Agent mode** with tool card display
- 🔄 **Switch provider** without restart via modal
- 📋 **Model picker** with the current provider's model list
- 🎯 **Auto-port** — if 8080 is busy, automatically 8081+
- 🌙 **Prefers-* support** — reduced-motion, reduced-transparency, contrast

```bash
./ai.sh web         # → http://localhost:8080
./ai.sh web 9000    # → http://localhost:9000
```

---

## 🛠️ Agent Mode Tools (10 tools)

**Agent Mode** lets the model go beyond text responses and perform **real operations**:

| Tool | Action | Limit |
|---|---|---|
| `get_current_time` | UTC time | — |
| `calculate` | Safe calculation | eval with empty `__builtins__` |
| `list_directory` | List files | under `$HOME` |
| `read_file` | Read file | 200 KB |
| `write_file` | Create/overwrite file | under `$HOME` |
| `edit_file` | Partially edit file | unique string |
| `make_dir` | Create directory | recursive |
| `delete_file` | Delete file | files only, not directories |
| `run_shell` | Execute shell command | 30s timeout, destructive commands blocked |
| `run_python` | Execute inline Python | 60s timeout |

<details>
<summary><b>💡 Example: write and run a script</b></summary>

<br/>

```
❯ Write a Python script that calculates Fibonacci numbers and run it

⏺ ⚙ write_file({"path":"fib.py","content":"..."})
   └ {"ok":true,"message":"wrote 234 bytes to /home/user/fib.py"}
  ⚙ run_shell({"command":"python3 fib.py"})
   └ 0 1 1 2 3 5 8 13 21 34...

I wrote and ran the script. Output: 0 1 1 2 3 5 8 13 21 34
```

</details>

---

## 🔌 Supported Providers (24)

AyhanX-Agent is built on the **OpenAI-compatible API**, so it works with any service that supports this format.

### ☁️ Cloud

| Provider | Endpoint | Key |
|---|---|---|
| **DeepSeek** | `https://api.deepseek.com` | `sk-…` |
| **OpenRouter** | `https://openrouter.ai/api/v1` | `sk-or-…` |
| **Groq** | `https://api.groq.com/openai/v1` | `gsk_…` |
| **Google AI Studio** | `https://generativelanguage.googleapis.com/v1beta/openai` | `AIza…` / `AQ.…` |
| **Mistral** | `https://api.mistral.ai/v1` | (any) |
| **Together AI** | `https://api.together.ai/v1` | (any) |
| **Fireworks AI** | `https://api.fireworks.ai/inference/v1` | `fw_…` |
| **DeepInfra** | `https://api.deepinfra.com/v1/openai` | (any) |
| **Perplexity** | `https://api.perplexity.ai/v1` | `pplx-…` |
| **xAI (Grok)** | `https://api.x.ai/v1` | `xai-…` |
| **Cerebras** | `https://api.cerebras.ai/v1` | `csk-…` |
| **Abacus AI** | `https://routellm.abacus.ai/v1` | (any) |
| **Novita AI** | `https://api.novita.ai/openai/v1` | (any) |
| **SiliconCloud** | `https://api.siliconflow.cn/v1` | (any) |
| **ByteDance Ark** | `https://ark.cn-beijing.volces.com/api/v3` | (any) |
| **Aliyun DashScope** | `https://dashscope.aliyuncs.com/compatible-mode/v1` | (any) |
| **MiniMax** | `https://api.minimax.io/v1` | (any) |
| **EdenAI** | `https://api.edenai.run/v3` | (any) |
| **NVIDIA NIM** | `https://integrate.api.nvidia.com/v1` | `nvapi-…` |

### 🏠 Local (no key)

| Provider | Endpoint |
|---|---|
| **Ollama** | `http://localhost:11434/v1` |
| **LM Studio** | `http://localhost:1234/v1` |
| **vLLM** | `http://localhost:8000/v1` |
| **llama.cpp** | `http://localhost:8080/v1` |
| **LocalAI** | `http://localhost:8080/v1` |
| **Ollama Cloud** | `https://ollama.com/v1` |

### 🎯 Auto-detection

```bash
./ai.sh --provider auto    # probe local ports
```

Or from the key prefix (`sk-or-` → OpenRouter, `nvapi-` → NVIDIA, `xai-` → Grok, …).

<details>
<summary><b>🔧 How to quickly switch between providers</b></summary>

<br/>

**From inside chat:**

```
❯ /provider
  providers   deepseek ◆  openrouter  groq  google  mistral  nvidia  …

❯ /provider nvidia
  → switched to NVIDIA NIM
  · model    meta/llama-3.1-8b-instruct
  · endpoint https://integrate.api.nvidia.com/v1

❯ hello
```

**From CLI:**

```bash
./ai.sh switch mistral
./ai.sh switch nvidia
./ai.sh switch xai
./ai.sh switch together
```

**From the post-chat menu:** press `p` and choose.

**Adding a new provider:**

```
❯ /provider add my-custom
  url: https://api.example.com/v1
  key: xxxxx
  model: model-name
  ✔ my-custom added
```

</details>

---

## 🍎 Apple Design Principles

This project is inspired by **Apple's Fluid Interfaces** (WWDC 2018) and implements its principles on the web. Full details are available in [DESIGN.md](./DESIGN.md) at the repo root.

**Key principles applied:**

| Principle | Implementation |
|---|---|
| **Response** | Feedback on `:active`, not `click` |
| **Interruptibility** | Spring-based animations start from the current value |
| **Velocity Handoff** | Drag-to-close with a spring that preserves finger velocity |
| **Momentum Projection** | `project(v, 0.998)` for sidebar flick |
| **Rubber-banding** | Progressive resistance at edges, not a hard stop |
| **Translucent Materials** | `backdrop-filter: blur(24px) saturate(180%)` on header/composer |
| **Spatial Consistency** | Modals scale from center, not from trigger |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` → cross-fade only |
| **Reduced Transparency** | `@media (prefers-reduced-transparency: reduce)` → solid backgrounds |
| **Typography** | `font-optical-sizing: auto`, negative tracking on display |

**Automatic DESIGN.md:** The script fetches `DESIGN.md` from the repo and caches it in `~/.ai_platform/DESIGN.md`. The AI Agent also carries the principles in its system prompt — when you ask it to build UI, it applies the principles itself.

---

## 🔧 Prerequisites

### 🐧 Linux
- Ubuntu, Debian, or any distro with `apt`, `dnf`, `yum`, `apk`, or `pacman`
- `bash` (4.0+), `curl`
- **Python 3.10–3.13** (auto-installed via `uv`)

### 🪟 Windows
- Windows 10+ with PowerShell 5.1+
- **Python 3.10–3.13** (the script auto-installs it)

### 🔑 API Key
- From any chosen provider — **or no key at all for local models**

---

## 🔐 Security

These notes describe `ai.sh`. **`ai.ps1` (Windows) does not have these protections yet.**

- **Approval:** Agent Mode asks before any file or code tool runs (terminal and web).
- **Sandbox:** shell and Python run offline in bubblewrap with CPU, memory and file-size limits. Without bubblewrap and `prlimit` they do not run. Process count is not limited.
- **Workspace:** file tools only reach `~/ayhanx-workspace` (override with `AYHANX_WORKSPACE`).
- **Web access:** the panel listens on `127.0.0.1`. Any other `HOST` requires `AYHANX_TOKEN` (16+ characters; enter it as the password).
- **LAN:** `./ai.sh web lan` opens the panel to your network with a generated password (`~/.ai_platform/web_token`), over plain HTTP.
- **Keys:** stored in `~/.ai_platform/providers.json` (mode 600). Never commit it.
- **Log:** `~/.ai_platform/security.log` records tool names and decisions, not arguments.

### Dashboard (`/security`)

Block or unblock tools, add, test and switch providers, and choose routing: active provider only (default), fallback, or round-robin. The last two send conversations to your other providers. Routing applies to the web panel only.

### OmniRoute

Run OmniRoute yourself (`npm install -g omniroute`, then `omniroute`), use **Fill in OmniRoute** on the Settings page, add its API key, then **Save** and **Use**.

### Custom domain and TLS

Needs Caddy, OpenSSL, DNS pointing at the server, and free ports 80, 443 and 8080.

```bash
./ai.sh domain example.com                    # automatic certificate
./ai.sh domain example.com cert.pem key.pem   # your own certificate
```

The web password is in `~/.ai_platform/web_token`. One domain at a time; wildcard and DNS-01 are not supported.

---

## ⚠️ Limitations

- ✅ **Linux** tested — ✅ **Windows 10/11** (PowerShell 5.1+)
- ⚠️ **macOS** is not officially supported (but the Bash script should work)
- **DeepSeek API** isn't free — you must top up for `HTTP 402`
- **OpenRouter**, **Groq**, **NVIDIA NIM** have free models — they work without topping up
- **Tool calling** doesn't work on all local models — the model must support it (`qwen2.5`, `llama3.3`, `deepseek-r1`)
- Some providers (Perplexity) don't have full tool calling
- Large models (70B) have a long cold-start on NVIDIA NIM

---

## 📁 File Structure

Everything inside `~/.ai_platform/` (on Windows: `%USERPROFILE%\.ai_platform\`):

```
~/.ai_platform/
├── .env              # default API key (chmod 600)
├── config.json       # model, system prompt, agent mode
├── providers.json    # all providers with keys (chmod 600)
├── provider          # active provider
├── DESIGN.md         # Apple design principles (auto-fetched)
├── history.txt       # ↑↓ history
├── install.log       # install log
├── runner/
│   ├── __init__.py
│   ├── tools.py      # implementation of 10 tools
│   ├── tui.py        # terminal UI (prompt_toolkit + Rich)
│   └── server.py     # web UI (FastAPI + HTML)
├── chats/
│   ├── last.json     # last conversation (resume)
│   └── *.json        # saved conversations
└── .venv/            # Python virtual environment
```

---

## 🩺 Connection Check

```bash
./ai.sh health
```

Successful output (cloud):

```
  ▍Connection check
  provider  nvidia
  endpoint  https://integrate.api.nvidia.com/v1
  model     meta/llama-3.1-8b-instruct
  status    200
  reply     'OK'
  ✔ connected
```

Successful output (local):

```
  ▍Connection check
  provider  ollama
  endpoint  http://localhost:11434/v1
  model     qwen2.5:3b
  models    qwen2.5:3b, llama3.2:3b, deepseek-r1:7b
  status    200
  reply     'OK'
  ✔ connected
```

| Code | Meaning | Solution |
|:-:|---|---|
| `200` | ✅ Everything's fine | Ready to chat |
| `401` | Invalid key | Get a new key from the provider's site |
| `402` | Account has no credit | top up |
| `404` | Model not found | `/model` or `/model refresh` |
| `429` | Rate limit | Wait a moment |
| `ConnectionError` | Local server isn't running | Start Ollama/LM Studio |
| DNS error | Internet/DNS broken | `echo "nameserver 1.1.1.1" > /etc/resolv.conf` |

---

## 🔗 Useful Links

| Resource | Address |
|---|---|
| **This project's repo** | [AyhanMansur/AyhanX-Agent](https://github.com/AyhanMansur/AyhanX-Agent) |
| **DESIGN.md** | [DESIGN.md](./DESIGN.md) |
| **DeepSeek** | [platform.deepseek.com](https://platform.deepseek.com) |
| **OpenRouter** | [openrouter.ai](https://openrouter.ai) |
| **Groq** | [console.groq.com](https://console.groq.com) |
| **Google AI Studio** | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| **Mistral** | [console.mistral.ai](https://console.mistral.ai) |
| **Together AI** | [api.together.ai](https://api.together.ai) |
| **Fireworks AI** | [fireworks.ai](https://fireworks.ai) |
| **DeepInfra** | [deepinfra.com](https://deepinfra.com) |
| **Perplexity** | [perplexity.ai/settings/api](https://www.perplexity.ai/settings/api) |
| **xAI (Grok)** | [console.x.ai](https://console.x.ai) |
| **Cerebras** | [cloud.cerebras.ai](https://cloud.cerebras.ai) |
| **Abacus AI** | [abacus.ai](https://abacus.ai) |
| **Novita AI** | [novita.ai](https://novita.ai) |
| **SiliconCloud** | [siliconflow.cn](https://siliconflow.cn) |
| **ByteDance Ark** | [console.volcengine.com/ark](https://console.volcengine.com/ark) |
| **Aliyun DashScope** | [dashscope.aliyuncs.com](https://dashscope.aliyuncs.com) |
| **MiniMax** | [platform.minimax.io](https://platform.minimax.io) |
| **EdenAI** | [edenai.co](https://www.edenai.co) |
| **NVIDIA NIM** | [build.nvidia.com](https://build.nvidia.com) |
| **Ollama** | [ollama.com](https://ollama.com) |
| **LM Studio** | [lmstudio.ai](https://lmstudio.ai) |
| **vLLM** | [docs.vllm.ai](https://docs.vllm.ai) |
| **llama.cpp** | [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) |
| **LocalAI** | [localai.io](https://localai.io) |

---

## 🤝 Contributing!

This project is open source and every kind of help — from bug reports to adding a new provider — is valuable.

- 🐛 Open an **Issue**
- 🔀 Send a **Pull Request**
- ⭐ Give a **Star** so others can find it too

<details>
<summary><b>🛣️ Roadmap</b></summary>

<br/>

**Done ✅**

- [x] Terminal chat with streaming
- [x] Agent Mode with 10 tools (file + shell + Python)
- [x] Save/load conversations
- [x] Custom models
- [x] Resume previous conversation
- [x] Live bottom toolbar
- [x] OpenRouter support
- [x] Groq support
- [x] Google AI Studio support
- [x] Mistral, Together, Fireworks, DeepInfra support
- [x] Perplexity, xAI, Cerebras, Abacus support
- [x] Novita, SiliconCloud, ByteDance, Aliyun support
- [x] MiniMax, EdenAI, **NVIDIA NIM** support
- [x] Ollama, LM Studio, vLLM, llama.cpp, LocalAI support
- [x] Ollama Cloud support
- [x] Auto-detect local server (`--provider auto`)
- [x] Windows PowerShell client (`ai.ps1`)
- [x] **Web UI** with Apple-style design
- [x] **Auto-port** in Web UI
- [x] **Collapsible sidebar** with localStorage
- [x] **Apple Design principles** (springs, velocity, reduced-motion)
- [x] **Automatic DESIGN.md** from the repo
- [x] **Switch provider** from CLI, TUI, and Web UI
- [x] **Multi-provider** in `providers.json`

**In progress 🚧**

- [ ] Multiple color themes (light/dark/auto)
- [ ] Export to Markdown
- [ ] macOS native support
- [ ] `--json` mode for scripting
- [ ] Plugin support for custom user tools
- [ ] RAG (file attachment)

</details>

---

## 📜 License

This project is released under the **MIT** license: free to use, modify, and distribute.

---

<div align="center">

<p>
  <b>Made with ❤️ by Ayhan Mansur</b>
</p>
