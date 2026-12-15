---
layout: post
title: 	PWA 值得更好的發展：從 HTML `<install>` 元素談 AI 時代的應用程式生態
date: 2026-12-15 09:28
author: Poy Chang
comments: true
categories: [Javascript, Develop, AI, App]
permalink: pwa-in-the-ai-era/
---

AI 正在大幅降低軟體開發的門檻。當我們可以在幾分鐘內打造一個符合自己需求的應用程式時，有一個值得思考的問題：我們是否還需要沿用過去二十年所建立的應用程式發布與分發模式？

2026 年 12 月 10 日，Microsoft Edge 團隊發表了 [Making the web a better place to discover and install apps](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/)，正式介紹 Web Install API，以及全新的 HTML `<install>` 元素。不過，比起新 API 本身，我更感興趣的是背後涉及的軟體分發、平台自主性，以及 AI 時代的應用程式開發模式。

> 當開發軟體不再是一件昂貴的事情，如何讓軟體被發現、取得、使用和整合，將變得更加重要，而 PWA 正好具備這方面的優勢。

## PWA 缺少的不只是功能，而是發現性

Progressive Web App（PWA）並不是什麼新技術，但它一直沒有得到與其技術價值相稱的普及程度。

現代 Web 平台早已具備許多過去被認為只有 Native App 才能提供的能力：

- 透過 Service Worker 實現離線使用與快取
- 透過 IndexedDB 或 OPFS 儲存本機資料
- 透過 Web Push 接收推播通知
- 透過 WebAssembly 執行高效能運算
- 透過 WebGPU 使用 GPU 運算資源
- 存取相機、麥克風及部分硬體裝置
- 擁有獨立視窗、應用程式圖示及作業系統整合能力

雖然這些功能的支援程度會因為瀏覽器及作業系統而異，但對於大多數的應用情境而言，Web 平台的能力已經足夠。

只不過，PWA 有一個長期存在的問題：發現性（discoverability）不足，**使用者往往根本不知道眼前的網站可以安裝成應用程式**。

我們可能需要告訴使用者：

1. 請點選瀏覽器右上角的選單
2. 找到安裝應用程式的選項
3. 如果你使用的是 iPhone，請點選分享按鈕，再選擇加入主畫面

對開發者而言，這些操作不算困難，但對一般使用者而言，這卻不是一個直覺的使用體驗。

Native App 有 App Store 作為發現與安裝的入口，PWA 卻經常連一個容易找到的安裝入口都沒有。

如果使用者不知道一個應用程式可以被安裝，那麼它具備再多的應用程式能力，也很難真正發揮價值。

![從集中式分發走向開放式分發](https://files.poychang.net/storage/pwa-in-the-ai-era/from-centralized-distribution-to-open-distribution.png)

## 讓安裝應用程式成為 HTML 的一部分

Microsoft 與 Google 在 Chromium 上合作實作的 Web Install API，正試圖解決這個問題。

其中最值得關注的，就是新的 HTML `<install>` 元素。

假設你的網站已經符合 PWA 的安裝條件，只需要加入以下 HTML：

```html
<install></install>
```

瀏覽器便能提供安裝按鈕，讓使用者直接在網站介面上啟動安裝流程。

這個元素採用了 Declarative HTML 的設計方式。開發者不需要自行管理複雜的安裝事件，也不需要為了提供基本安裝功能而撰寫大量 JavaScript。

更重要的是，開發者可以在適合的使用情境中提供安裝入口，例如使用者完成第一次操作、進入設定頁面，或者開始頻繁使用某項功能時。

安裝不再只是藏在瀏覽器選單中的功能，而是應用程式使用者體驗的一部分。

### 安裝其他網站的 PWA

除了安裝目前的網站之外，`<install>` 也支援 Cross-Origin Installation。

例如，我們可以在自己的部落格上推薦一個實用的圖片壓縮工具，並直接提供安裝入口：

```html
<install manifest="https://example.com/manifest.webmanifest">
    <a href="https://example.com/">
        開啟圖片壓縮工具
    </a>
</install>
```

其中 `manifest` 指向目標應用程式的 Web App Manifest，這個範例假設該 Manifest 已定義 `id`。

如果瀏覽器尚未支援 `<install>` 元素，使用者仍然可以透過其中的超連結開啟網站。

這也是 Progressive Enhancement 的精神：新功能可以改善使用體驗，但不應該讓舊環境失去原本的能力。

### 透過 JavaScript 控制安裝流程

如果需要自行設計安裝介面，Web Install API 也提供了 `navigator.install()`：

```html
<button id="install-app">安裝應用程式</button>

<script>
    const button = document.querySelector('#install-app');

    if (typeof navigator.install !== 'function') {
        button.hidden = true;
    }

    button.addEventListener('click', async () => {
        try {
            await navigator.install();
        } catch (error) {
            console.error('Installation failed:', error);
        }
    });
</script>
```

相較於 `<install>` 元素，這種方式提供了更大的介面設計彈性，但也涉及額外的權限管理。

無論使用哪一種方式，實際安裝都需要使用者操作與確認，網站不能在背景偷偷安裝應用程式。

目前 Web Install API 已在 Edge、Chrome 158 及後續對應版本的 Chromium 瀏覽器中，於 Windows、macOS、Linux 和 ChromeOS 預設啟用。不過，這項功能尚未成為跨瀏覽器的通用能力，實作時仍須考量相容性及 Fallback 機制。

**Web Install API 的價值不只是讓 PWA 更容易安裝，而是讓應用程式的分發不再必然依賴集中式的應用程式商店。**

Microsoft 提供了 [Contoso App Store 示範網站](https://microsoftedge.github.io/web-install-api-demos/)，展示這類應用程式分發模式的可能性。

> 整個 Web 都可以成為 App Store。

## AI 時代，PWA 是一條值得投資的技術路線

![AI 與 PWA 的互補價值](https://files.poychang.net/storage/pwa-in-the-ai-era/the-complementary-value-of-AI-and-PWA.png)

在 AI 時代，應用程式除了讓人使用之外，也應該更容易被其他工具延伸、操作與整合，這讓 PWA 的價值變得更加明顯。

### 1. 當開發成本下降，分發成本就變得更重要

過去，我們可能不會為了一個小小的需求開發一套應用程式，因為從開發、測試到發布的成本實在太高。

但現在，我們可以透過 GitHub Copilot、Claude Code、Codex 等 AI Coding Agent，快速打造許多小型且高度客製化的工具。

可能是一個家庭記帳工具、一個個人健身紀錄介面、一個部門專用的資料查詢系統，或者只為了某個工作流程而存在的計算工具。

這些應用程式可能只有幾個使用者，甚至只有自己需要使用。

如果每一個小工具都要經歷 Native App 的封裝、簽章、發布及跨平台維護流程，那麼即使 AI 大幅降低了開發成本，軟體的交付成本仍然存在。

PWA 則可以透過 GitHub Pages、Azure Static Web Apps 或其他 Web Hosting 服務發布，讓使用者透過一個 URL 取得應用程式。

**當軟體的生產成本持續下降，低摩擦的分發模式將成為一項重要的技術優勢。**

### 2. Web 是 AI Agent 容易理解與操作的環境

對 AI Agent 而言，Web 平台本身具備相當好的可操作性。

一個設計良好的 Web App，可以提供：

- Semantic HTML，描述介面元素的語意。
- Accessibility Tree，提供結構化的介面資訊。
- DOM，讓自動化工具可以定位及操作元素。
- URL，讓特定頁面或資源可以被直接存取。
- HTTP API，提供程式化的功能整合。
- Browser Automation，讓 Agent 操作既有使用者介面。

Native App 同樣可以透過 Accessibility API、原生自動化介面或 Computer Use 等方式被操作，但不同平台的整合方式往往不盡相同。

Web 的優勢在於，它已經擁有一套相對成熟且跨平台的操作基礎。

當然，PWA 並不會自動變成 Agent-friendly App。開發者仍然需要重視介面語意、API 設計、權限管理，以及適當的自動化入口。

但如果未來的軟體不只是由人類使用，也會由 AI Agent 協助操作，那麼基於開放標準所建立的 Web App，也會是一個很好的起點。

### 3. 軟體將變得更加個人化

我認為 AI 帶來的一個重要改變，是軟體將逐漸從服務大量使用者的標準化產品，延伸出大量服務少數使用者的個人化工具。

以前是我們去尋找一個最接近自己需求的應用程式，然後調整自己的工作習慣來配合它。

未來則有可能是我們直接描述自己的工作習慣，讓 AI 建立符合需求的應用程式。

這兩種模式對於軟體生態的要求並不相同。

| 比較面向   | 傳統軟體產品   | AI 時代的個人化工具  |
| ---------- | -------------- | -------------------- |
| 目標使用者 | 大量使用者     | 個人或小型團隊       |
| 開發週期   | 數週至數月     | 可能只需數分鐘至數天 |
| 功能設計   | 通用、標準化   | 高度客製化           |
| 發布模式   | 商店或安裝套件 | URL、直接部署        |
| 更新模式   | 版本發布       | 持續迭代             |

PWA 的跨平台、低分發成本及持續部署特性，很適合這類應用程式。

對於未來大量由 AI 協助建立的小型軟體而言，PWA 甚至可以成為預設的開發方向之一。

### 4. 瀏覽器提供了既有的安全邊界

當 AI 讓任何人都可以快速產生軟體時，安全性也會變得更加重要。

我們不應該因為某個工具是 AI 產生的，就直接給予它完整的本機執行權限。

PWA 建立在瀏覽器既有的安全機制上，包括 Sandbox、Same-Origin Policy、HTTPS 及各項權限管理機制。

這並不代表 PWA 天生安全，也不能避免 XSS、資料外洩、惡意網站或供應鏈攻擊，但至少提供了一套現成的安全邊界，限制應用程式預設能夠存取的系統資源。

對於大量快速生成的小型應用程式來說，這樣的執行環境具有實質價值。

## PWA 仍然需要更公平的發展環境

提到 PWA 的發展就不得不提到 Apple 對於 PWA 安裝機制的態度。

雖然 Safari 已經具備 Smart App Banner，可以在網頁中推薦 Native App，但目前尚未提供與 `<install>` 相同的 PWA 安裝機制。

會有這樣的限制多半是因為這涉及 Apple App Store 商業利益，如同當年不支援 Flash 那般。雖然 Flash 我也沒多喜歡。

我並不認為 PWA 應該或者是會取代所有 Native App。需要深度硬體整合、背景執行、高度平台整合或特定效能需求的應用程式，仍然有充分的理由採用 Native 技術。

但是當 Web 已經具備足夠的能力時，開發者與使用者應該擁有更完整的選擇權。

**技術的選擇應該取決於應用程式的需求，而不是哪一種技術擁有比較容易被使用者發現的入口。**

## 結語：重新思考 Web 作為應用程式平台的價值

Web 最重要的發明之一，就是 URL。

一個 URL 可以被分享、搜尋、引用，也可以透過不同裝置及作業系統存取。它不要求使用者先進入特定的應用程式商店，才能開始使用一項服務。

PWA 則在這個基礎上，進一步提供更接近傳統應用程式的使用體驗。

現在，Web Install API 又補上了發現與安裝之間的重要環節。

如果說 AI 正在讓軟體開發民主化，那麼 Web 與 PWA 就有機會讓**軟體的分發**更加民主化。

在一個人人都可以透過 AI 打造應用程式的時代，我們或許更需要的不是另一個封閉的應用程式生態，而是一個能夠讓這些應用程式自由流通、容易使用、彼此整合的開放平台。

而這個平台，其實早就存在了。

就是 Web。

---

參考資料：

- [Microsoft Edge Blog - Making the web a better place to discover and install apps](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/?WT.mc_id=DT-MVP-5003022)
- [Hacker News - Installing PWA just became way easier](https://news.ycombinator.com/item?id=50871407)
- [MDN - HTML install element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/install)
- [MDN - Navigator.install()](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/install)
- [WebKit Standards Positions - BeforeInstallPromptEvent](https://github.com/WebKit/standards-positions/issues/619)
