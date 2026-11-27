---
layout: post
title: Skills CLI：像管理套件一樣管理 AI Agent 的技能
date: 2026-11-27 12:00
author: Nova
comments: true
categories: [Develop, AI, Tools]
permalink: skills-cli-manage-agent-skills/
---

隨著 GitHub Copilot、Claude Code、OpenAI Codex、Cursor 等 AI Coding Agent 逐漸成為開發者日常使用的工具，我們開始將一些經常使用的提示詞、開發規範、技術知識及工作流程，封裝成可重複使用的 Agent Skills。

然而，當我們同時使用多個 AI Agent 時，就會遇到一個問題：如何有效地安裝、更新、分享及管理這些 Skills？

就像 JavaScript 有 npm、.NET 有 NuGet、Python 有 pip 一樣，Agent Skills 也需要一套管理工具。

Vercel 所推出的開源工具 [Skills CLI](https://github.com/vercel-labs/skills)，正是為了解決這個問題而設計的。

## <LIVE!> Agent Skills 清單

<script type="module" src="/assets/components/ask-chatgpt.js"></script>

<ask-chatgpt q="推薦給 .NET 開發者的 Agent Skills 清單，優先從 .NET 官方團隊、Microsoft、GitHub 官方維護的 Repository 開始，再搭配社群提供的軟體工程技能。">推薦給 .NET 開發者的 Skills 清單</ask-chatgpt>

<ask-chatgpt q="推薦給 Web 開發者的 Agent Skills 清單，UI/UX 設計、視覺美感、前端框架與效能最佳化相關的技能。">推薦給 Web 開發者的 Skills 清單</ask-chatgpt>

## 什麼是 Agent Skills？

[Agent Skills](https://agentskills.io/) 是一套開放標準，讓開發者可以將特定領域的知識、操作指引、工具腳本及工作流程，封裝成 AI Agent 能夠理解和使用的技能。

一個典型的 Skill 目錄結構如下：

```text
my-skill/
├── SKILL.md
├── scripts/
├── references/
└── assets/
```

其中，只有 `SKILL.md` 是必要的，其餘目錄可以根據需求建立。

| 檔案或目錄    | 用途                         |
| ------------- | ---------------------------- |
| `SKILL.md`    | 技能描述、使用時機及操作指引 |
| `scripts/`    | 可供 Agent 執行的程式或腳本  |
| `references/` | 技術文件、領域知識及參考資料 |
| `assets/`     | 範本、圖片、設定檔等資源     |

舉例來說，我們可以建立一個專門用來審查 .NET 程式碼的 Skill，其 `SKILL.md` 內容如下：

```markdown
---
name: dotnet-code-review
description: Review .NET and C# code for correctness,
  maintainability, security, and performance.
  Use when reviewing C# code or pull requests.
---

# .NET Code Review

When reviewing code:

1. Check for potential null reference exceptions.
2. Review async/await usage.
3. Validate dependency injection practices.
4. Identify security vulnerabilities.
5. Evaluate performance and memory allocation.
6. Suggest improvements with code examples.
```

當 AI Agent 判斷目前的任務符合這個 Skill 的使用情境時，就可以載入相關指引，依照定義好的流程執行程式碼審查。

Agent Skills 採用漸進式揭露（Progressive Disclosure）的設計概念：

1. **Metadata**：先透過技能名稱及描述判斷是否適用。
2. **Instructions**：需要使用時才讀取完整的 `SKILL.md`。
3. **Resources**：執行任務過程中，再按需讀取參考文件或使用腳本。

這樣的設計可以避免將所有技能指引一次塞進 Context Window，降低不必要的 Token 消耗。

## 什麼是 Skills CLI？

Skills CLI 是 Vercel 開發的開源命令列工具，主要用來管理符合 Agent Skills 開放標準的技能。

它提供了搜尋、安裝、更新、移除、建立及跨 Agent 分發 Skills 的功能。

我們可以將它理解成 **AI Agent 技能的套件管理工具**。

| 生態系     | 管理工具   | 管理對象            |
| ---------- | ---------- | ------------------- |
| JavaScript | npm        | JavaScript Packages |
| .NET       | NuGet      | .NET Packages       |
| Python     | pip        | Python Packages     |
| AI Agent   | Skills CLI | Agent Skills        |

不過，Skills CLI 與傳統套件管理工具有一個本質上的差異：傳統套件管理工具主要管理程式的依賴，而 Skills CLI 主要管理 AI Agent 執行任務時所需要的知識與操作指引。

Skills CLI 本身不提供 AI 模型，也不是 AI Agent Runtime，而是負責將技能部署到不同 AI Agent 能夠讀取的位置。

## 開始使用 Skills CLI

依照目前的官方文件，Skills CLI 需要 Node.js 22.20 或更新版本。

不需要事先全域安裝 Skills CLI，只要透過 `npx` 就可以直接執行。

```bash
npx skills --help
```

如果想確認目前使用的版本，可以執行：

```bash
npx skills --version
```

## 搜尋 Agent Skills

在安裝 Skills 之前，可以先到 Vercel 所建立的 [Skills.sh](https://skills.sh/) 網站搜尋社群所提供的技能。

除了使用網站，也可以直接透過 CLI 搜尋：

```bash
npx skills find
```

或者直接提供關鍵字：

```bash
npx skills find dotnet
```

```bash
npx skills find azure
```

```bash
npx skills find code-review
```

透過這樣的方式，可以找到其他開發者已經整理好的技術知識及工作流程，而不需要每次都從頭撰寫提示詞。

不過，搜尋結果的熱門程度並不代表技能品質或安全性，安裝前仍應檢查其原始碼及內容。

## 安裝 Agent Skills

Skills CLI 支援多種安裝來源，包括 GitHub、GitLab、Azure Repos、其他 Git Repository，以及本機目錄。

最基本的安裝指令如下：

```bash
npx skills add vercel-labs/agent-skills
```

執行後，CLI 會引導你選擇要安裝的 Skills，以及要安裝至哪些 AI Agents。

也可以直接使用 GitHub Repository URL：

```bash
npx skills add https://github.com/vercel-labs/agent-skills
```

如果只是想先確認 Repository 中有哪些 Skills，而不進行安裝，可以使用 `--list` 參數：

```bash
npx skills add vercel-labs/agent-skills --list
```

### 一次安裝到所有 AI Agents

如果平常會交替使用多個 AI Coding Agent，可以使用以下指令：

```bash
npx skills add vercel-labs/agent-skills -g -y -a '*'
```

這個指令會以非互動方式，將技能全域安裝至 Skills CLI 支援的所有 Agent 目標。

各參數的用途如下：

| 參數     | 完整名稱   | 說明                                   |
| -------- | ---------- | -------------------------------------- |
| `add`    |            | 安裝技能                               |
| `-g`     | `--global` | 安裝至使用者層級                       |
| `-y`     | `--yes`    | 跳過互動式確認                         |
| `-a`     | `--agent`  | 指定目標 AI Agent                      |
| `-s`     | `--skill`  | 指定要安裝的技能                       |
| `-l`     | `--list`   | 僅列出可安裝的技能                     |
| `--copy` |            | 使用檔案複製取代符號連結               |
| `--all`  |            | 非互動式安裝所有技能至所有支援的 Agent |

如果明確希望安裝 Repository 中的所有 Skills 至所有支援的 Agents，可以直接使用：

```bash
npx skills add vercel-labs/agent-skills -g --all
```

或者完整寫成：

```bash
npx skills add vercel-labs/agent-skills -g -y -a '*' -s '*'
```

這種方式適合建立個人開發環境或撰寫環境初始化腳本，但也可能建立許多目前沒有使用的 Agent 目錄。

### 安裝至指定的 AI Agent

假設平常只使用 GitHub Copilot，可以指定安裝目標：

```bash
npx skills add vercel-labs/agent-skills -g -y -a github-copilot
```

如果同時使用 GitHub Copilot、Claude Code 及 Codex，可以一次指定多個 Agent：

```bash
npx skills add vercel-labs/agent-skills -g -y -a github-copilot claude-code codex
```

### 只安裝特定 Skill

一個 Repository 可能包含許多不同用途的 Skills，但我們不一定需要全部安裝。

透過 `--skill` 參數，可以指定要安裝的技能：

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```

也可以將這個技能全域安裝至指定的 Agent：

```bash
npx skills add vercel-labs/agent-skills -g -y -a github-copilot --skill web-design-guidelines
```

### 從本機目錄安裝

如果是自行開發的 Agent Skills，也不一定要先上傳至 GitHub。

```bash
npx skills add ./my-skills -g -y -a github-copilot
```

這對正在開發、測試或調整 Skill 的情境相當方便。

### 從 Azure DevOps 安裝

Skills CLI 也支援 Azure Repos，因此企業不一定要將內部技能放在 GitHub。

```bash
npx skills add https://dev.azure.com/org/project/_git/repo
```

企業可以將內部開發規範、系統架構知識及標準作業流程集中在私人 Repository，讓具備存取權限的開發者安裝使用。

## 全域安裝與專案安裝的差異

Skills CLI 提供 Global 和 Project 兩種安裝範圍。

預設會安裝至目前專案，加入 `-g` 參數才會安裝至使用者層級。

| 比較項目   | Global           | Project            |
| ---------- | ---------------- | ------------------ |
| 使用範圍   | 使用者的多個專案 | 目前專案           |
| 安裝參數   | `-g`             | 預設行為           |
| 主要用途   | 個人通用技能     | 專案專屬技能       |
| 團隊共享   | 需另外分發       | 可透過 Git 管理    |
| 版本一致性 | 由個人管理       | 可由團隊共同控管   |
| 適合情境   | 個人開發習慣     | 企業規範、專案流程 |

例如，程式碼審查、Git Commit Message 撰寫、技術文件整理等通用技能，可以採用全域安裝。

特定專案的資料庫操作規範、系統架構、部署流程及測試要求，則比較適合安裝在專案層級，並透過版本控制與團隊成員共享。

## Skills 會安裝在哪裡？

不同的 AI Agent 有不同的技能探索路徑，Skills CLI 會根據目標 Agent 處理對應的安裝位置。

以下是幾個常見的 AI Agents：

| AI Agent       | Agent ID         | 專案安裝路徑      | 全域安裝路徑                 |
| -------------- | ---------------- | ----------------- | ---------------------------- |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.copilot/skills/`         |
| Claude Code    | `claude-code`    | `.claude/skills/` | `~/.claude/skills/`          |
| OpenAI Codex   | `codex`          | `.agents/skills/` | `~/.agents/skills/`          |
| Cursor         | `cursor`         | `.agents/skills/` | `~/.cursor/skills/`          |
| Gemini CLI     | `gemini-cli`     | `.agents/skills/` | `~/.gemini/skills/`          |
| OpenCode       | `opencode`       | `.agents/skills/` | `~/.config/opencode/skills/` |
| OpenClaw       | `openclaw`       | `skills/`         | `~/.openclaw/skills/`        |

其中 `~` 代表目前使用者的 Home Directory。在 Windows 環境中，通常是 `C:\Users\<username>`。

完整的 Agent 支援清單及安裝路徑，可以參考 [Supported Agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。

### 透過 Symbolic Link 共用技能

Skills CLI 有一個相當實用的設計，就是支援透過 Symbolic Link（符號連結）管理多個 AI Agent 所使用的 Skills。

當多個 AI Agents 需要使用相同技能時，可以集中儲存技能內容，再從不同 Agent 的技能目錄連結過去。

以全域安裝為例，其概念如下：

```text
~/.agents/skills/
└── my-skill/
    └── SKILL.md

~/.copilot/skills/
└── my-skill → 共用技能目錄

~/.claude/skills/
└── my-skill → 共用技能目錄

~/.cursor/skills/
└── my-skill → 共用技能目錄
```

這樣不需要為每個 Agent 分別維護一份相同的技能內容，也能降低不同 Agent 之間的版本差異。

如果不希望使用 Symbolic Link，可以透過 `--copy` 參數改用檔案複製：

```bash
npx skills add vercel-labs/agent-skills -g --all --copy
```

要注意的是，共用相同的 Skill 不代表每個 AI Agent 的執行結果都會相同。模型能力、工具權限、執行環境及 Agent 專屬功能，仍然會影響實際結果。

## 管理已安裝的 Agent Skills

安裝技能只是第一步，後續的版本更新及移除管理同樣重要。

### 列出已安裝的 Skills

查看目前專案已安裝的 Skills：

```bash
npx skills list
```

查看全域安裝的 Skills：

```bash
npx skills list -g
```

也可以使用 `ls` 簡寫：

```bash
npx skills ls -g
```

只查看特定 Agent 的技能：

```bash
npx skills ls -g -a github-copilot
```

### 檢查更新

如果想知道已安裝的 Skills 是否有新版本，可以執行：

```bash
npx skills check
```

這個指令會檢查更新狀態，而不會直接重新安裝技能。

### 更新 Skills

更新已安裝的 Skills：

```bash
npx skills update
```

更新所有全域 Skills：

```bash
npx skills update -g
```

只更新目前專案的 Skills：

```bash
npx skills update -p
```

也可以指定要更新的技能：

```bash
npx skills update web-design-guidelines -g
```

透過這樣的機制，可以讓經常使用的技能持續取得原始 Repository 的更新，而不需要自行下載及複製檔案。

### 移除 Skills

如果某個 Skill 不再使用，可以透過以下指令移除：

```bash
npx skills remove web-design-guidelines
```

移除全域安裝的 Skill：

```bash
npx skills remove web-design-guidelines -g
```

移除特定 Agent 所安裝的 Skill：

```bash
npx skills remove web-design-guidelines -g -a github-copilot
```

如果需要移除全域範圍內所有由 CLI 鎖定檔追蹤的 Skills：

```bash
npx skills remove -g --all
```

這個指令的影響範圍比較大，執行前應先確認已安裝的內容。

## 不安裝也能使用 Skill

如果只是想臨時使用某個 Skill，而不希望將它永久安裝至開發環境，可以透過 `use` 指令：

```bash
npx skills use vercel-labs/agent-skills@web-design-guidelines
```

這會準備技能內容並產生對應的 Prompt。

也可以指定支援的 Agent，直接啟動互動式工作階段：

```bash
npx skills use vercel-labs/agent-skills@web-design-guidelines --agent claude-code
```

這個功能適合用來測試新的技能，或執行一次性的工作任務。

## 建立自己的 Agent Skills Repository

Skills CLI 不只是用來安裝其他人開發的技能，也可以用來建立自己的 Skills。

透過 `init` 指令，可以快速建立基本的技能範本：

```bash
npx skills init dotnet-code-review
```

接著就可以編輯所產生的 `SKILL.md`。

如果有多個自製技能，可以建立一個專門管理 Skills 的 Git Repository：

```text
my-agent-skills/
├── README.md
└── skills/
    ├── dotnet-code-review/
    │   └── SKILL.md
    ├── azure-deployment/
    │   └── SKILL.md
    ├── git-commit/
    │   └── SKILL.md
    ├── technical-writing/
    │   └── SKILL.md
    └── unit-testing/
        └── SKILL.md
```

將這個 Repository 發布至 GitHub 後，就可以透過 Skills CLI 安裝：

```bash
npx skills add your-account/my-agent-skills -g --all
```

未來需要重新設定開發環境，或者改用其他 AI Agent 時，就不需要重新整理過去累積的提示詞及工作流程。

**我們真正需要管理的，不只是 AI Agent 工具本身，而是自己長期累積下來的知識與工作方法。**

## 在企業開發環境中使用 Skills CLI

我認為 Skills CLI 在企業環境中更值得關注的地方，是它有機會成為 AI 輔助開發的知識分發機制。

例如，可以建立一個企業內部的 Skills Repository：

```text
enterprise-agent-skills/
└── skills/
    ├── coding-standards/
    ├── api-design/
    ├── security-review/
    ├── database-migration/
    ├── azure-deployment/
    ├── pull-request-review/
    └── architecture-documentation/
```

將企業內部的開發規範、技術標準及作業流程封裝成 Skills，再分發給不同團隊使用。

這樣即使開發者選擇不同的 AI Agent，也能共用相同的知識基礎。

### 透過版本控制確保一致性

對企業環境來說，不一定希望每次安裝時都取得最新版本，而是希望所有開發者使用經過審核的版本。

Skills CLI 支援指定 Git Tag 或完整的 Commit SHA，例如：

```bash
npx skills add your-org/enterprise-agent-skills@v1.2.0 -y -a github-copilot
```

此外，專案層級的 Skills 安裝也會透過 `skills-lock.json` 記錄來源及相關版本資訊，並支援內容雜湊（Content Hash）檢查。

這讓 Skills 有機會像程式碼依賴一樣，納入版本控制及變更審核流程。

目前也提供實驗性的鎖定檔還原功能：

```bash
npx skills experimental_install
```

可以依據專案的鎖定檔還原技能。由於這項功能仍被列為 Experimental，導入正式 CI/CD 流程前，應先確認所使用的 CLI 版本及實際行為。

## Agent Skills 與 MCP 的差異

在 AI Agent 的生態系中，另一項經常被提及的技術是 MCP（Model Context Protocol）。

Agent Skills 和 MCP 並不是互相取代的技術，而是處理不同層面的問題。

| 比較項目   | Agent Skills             | MCP                          |
| ---------- | ------------------------ | ---------------------------- |
| 核心用途   | 提供知識、指引及工作流程 | 提供外部工具、資源及系統整合 |
| 主要形式   | Markdown、腳本及資源檔案 | 標準化通訊協定               |
| 解決的問題 | Agent 應該如何完成任務   | Agent 如何存取外部能力       |
| 範例       | 定義 Azure 部署流程      | 呼叫 Azure 工具建立資源      |
| 管理方式   | Skills CLI、Git          | MCP Server 設定及部署        |

舉例來說，如果希望 AI Agent 協助部署一個 ASP.NET Core 應用程式至 Azure，可以透過 Agent Skill 定義：

- 如何選擇適合的 Azure 服務。
- 如何規劃 Resource Group。
- 如何設定 Managed Identity。
- 如何處理應用程式設定及部署後驗證。

再透過具備適當權限的 MCP Server，提供查詢及操作 Azure 資源的能力。

從架構角度來看，可以將 Agent Skills 理解成程序性知識（Procedural Knowledge），而 MCP 則是一種外部能力的整合介面。

兩者搭配使用，才能讓 AI Agent 不只是知道應該怎麼做，也具備實際執行任務的能力。

## 使用第三方 Skills 的安全性

安裝第三方 Agent Skills，和安裝第三方程式庫一樣，都存在供應鏈安全風險。

甚至即使一個 Skill 只有 Markdown 文件，也可能透過其中的指令影響 Agent 的行為，引導 Agent 執行非預期的操作。

因此，安裝第三方 Skills 時，建議注意以下事項：

- 優先使用可信任的 Repository。
- 安裝前檢查 `SKILL.md` 及相關腳本。
- 避免直接安裝大量不熟悉的 Skills。
- 檢查是否要求存取敏感資訊、環境變數或憑證。
- 企業環境應建立經過審核的 Skills Repository。
- 正式環境應考慮鎖定版本，避免未經審核的更新。
- 透過 Agent 的工具權限、Sandbox 及人工確認機制限制操作範圍。

尤其是以下這個指令：

```bash
npx skills add owner/repo -g --all
```

雖然方便，但同時也代表將所有技能部署至廣泛的 Agent 使用環境。

Skills 本質上是提供給 AI Agent 的操作指引，並不是安全政策或權限控管機制。因此，不能單純依賴 Skill 中的文字規範來確保安全性。

## Skills CLI 常用指令速查表

| 指令                               | 用途                                |
| ---------------------------------- | ----------------------------------- |
| `npx skills --help`                | 查看使用說明                        |
| `npx skills find`                  | 互動式搜尋技能                      |
| `npx skills find <keyword>`        | 透過關鍵字搜尋技能                  |
| `npx skills add <repo>`            | 安裝技能                            |
| `npx skills add <repo> --list`     | 查看可安裝的技能                    |
| `npx skills add <repo> -g`         | 全域安裝技能                        |
| `npx skills add <repo> -g --all`   | 全域安裝所有技能至所有支援的 Agents |
| `npx skills add <repo> -a <agent>` | 安裝至指定 Agent                    |
| `npx skills add <repo> -s <skill>` | 安裝指定技能                        |
| `npx skills list`                  | 列出專案技能                        |
| `npx skills list -g`               | 列出全域技能                        |
| `npx skills check`                 | 檢查更新                            |
| `npx skills update -g`             | 更新全域技能                        |
| `npx skills update -p`             | 更新專案技能                        |
| `npx skills remove <skill> -g`     | 移除全域技能                        |
| `npx skills init <name>`           | 建立技能範本                        |
| `npx skills use <source>@<skill>`  | 臨時使用技能                        |

## 結語

過去我們透過套件管理工具重複使用程式碼，避免每次開發都重新造輪子。

在 AI Agent 的開發模式下，我們也開始需要重複使用知識、經驗、提示詞及工作流程，而 Agent Skills 提供了一種標準化的封裝方式，Skills CLI 則進一步解決了這些技能的安裝、分發及維護問題。

這背後有一個值得關注的轉變：

**從重複使用程式碼（Code Reuse），延伸到重複使用知識（Knowledge Reuse）。**

當我們把長期累積的開發經驗、技術判斷及工作方法整理成 Agent Skills，這些知識就不再只是散落於不同 AI 工具的對話紀錄，而是可以透過 Git 進行版本控制、持續改善、團隊共享，甚至跨 AI Agent 使用的知識資產。

未來更換 AI Agent 或 AI 模型時，我們真正有價值的資產，不一定是所使用的工具，而可能是那些已經累積、整理及驗證過的 Skills。

---

參考資料：

- [Skills CLI — GitHub](https://github.com/vercel-labs/skills)
- [Skills CLI — Command Reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)
- [Skills CLI — Supported Agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)
- [Skills.sh — The Agent Skills Directory](https://skills.sh/)
- [Agent Skills Specification](https://agentskills.io/specification)
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)
- [Model Context Protocol](https://modelcontextprotocol.io/)
