---
layout: post
title: "PWAs Deserve Better: What HTML's <install> Element Means for Apps in the AI Era"
description: "The Web Install API makes PWAs easier to discover and install. It also offers a glimpse of how we might distribute software when AI makes it cheap to build."
date: 2026-12-15 09:28
author: Poy Chang
comments: true
categories: [JavaScript, Development, AI, Apps]
permalink: pwa-in-the-ai-era/
---

AI is dramatically lowering the barrier to software development. When we can build an app that fits our needs in a matter of minutes, it's worth asking: do we still need the publishing and distribution model we've spent the past twenty years building?

On December 10, 2026, the Microsoft Edge team published [Making the web a better place to discover and install apps](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/), introducing the Web Install API and the new HTML `<install>` element. What interests me more than the API itself is what it means for software distribution, independence from platforms, and how we build apps in the AI era.

> When building software is no longer expensive, how people discover, get, use, and integrate it matters more. That's exactly where PWAs have an advantage.

## What PWAs lack isn't just features. It's discoverability.

Progressive web apps (PWAs) aren't new, but they haven't caught on as widely as their capabilities would suggest.

The modern web can already do plenty of things once thought possible only with native apps:

- Use service workers for offline access and caching
- Store data locally with IndexedDB or OPFS
- Receive push notifications with Web Push
- Run high-performance computations with WebAssembly
- Tap into GPU computing with WebGPU
- Access cameras, microphones, and some hardware devices
- Have their own windows and app icons, and integrate with the operating system

Support varies by browser and operating system, but for most use cases the web platform already does enough.

The problem PWAs have long struggled with is discoverability: **people often have no idea the website in front of them can be installed as an app**.

We might have to tell them:

1. Click the menu in the upper-right corner of your browser.
2. Find the option to install the app.
3. If you're on an iPhone, tap Share, then choose Add to Home Screen.

None of this is particularly difficult for developers, but it isn't intuitive for most users.

Native apps have app stores where people can discover and install them. PWAs often don't even have an install button that's easy to find.

If people don't know an app can be installed, all those capabilities won't do them much good.

![From centralized to open distribution](https://files.poychang.net/storage/pwa-in-the-ai-era/from-centralized-distribution-to-open-distribution.png)

## Making app installation part of HTML

The Web Install API, which Microsoft and Google worked together to implement in Chromium, aims to solve this problem.

Its most interesting part is the new HTML `<install>` element.

If your site already meets the criteria for PWA installation, you only need to add this HTML:

```html
<install></install>
```

The browser can then supply an install button that lets people start the installation right from the site.

The element is declarative HTML. Developers don't have to manage complicated installation events or write a lot of JavaScript just to offer a basic install option.

More importantly, they can offer that option when it makes sense: after someone completes their first task, when they open Settings, or when they start using a feature frequently.

Installation is no longer something hidden in a browser menu. It becomes part of the app's user experience.

### Installing a PWA from another website

In addition to installing the current site, `<install>` supports cross-origin installation.

Suppose we recommend a handy image compressor on our blog. We can offer a way to install it right there:

```html
<install manifest="https://example.com/manifest.webmanifest">
    <a href="https://example.com/">
        Open the image compressor
    </a>
</install>
```

The `manifest` attribute points to the target app's web app manifest. This example assumes the manifest already defines an `id`.

If the browser doesn't support `<install>` yet, people can still follow the link to open the site.

That's the idea behind progressive enhancement: a new feature can improve the experience without taking away something that worked in older environments.

### Controlling installation with JavaScript

If you need a custom install interface, the Web Install API also provides `navigator.install()`:

```html
<button id="install-app">Install app</button>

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

Compared with the `<install>` element, this approach gives you more control over the interface, but it also involves additional permission handling.

Either way, installation requires the user to act and confirm. A website can't quietly install an app in the background.

The Web Install API is currently enabled by default in Edge, Chrome 158, and corresponding later versions of Chromium-based browsers on Windows, macOS, Linux, and ChromeOS. It isn't yet a universal cross-browser feature, so implementations still need to account for compatibility and provide a fallback.

**The value of the Web Install API isn't just that it makes PWAs easier to install. It means distributing an app doesn't have to depend on a centralized app store.**

Microsoft's [Contoso App Store demo](https://microsoftedge.github.io/web-install-api-demos/) shows what this kind of app distribution could look like.

> The whole web can be an app store.

## PWAs are worth investing in for the AI era

![How AI and PWAs complement each other](https://files.poychang.net/storage/pwa-in-the-ai-era/the-complementary-value-of-AI-and-PWA.png)

In the AI era, apps should not only work for people; they should also be easier for other tools to extend, operate, and integrate with. That makes PWAs more compelling.

### 1. When development gets cheaper, distribution costs matter more

In the past, we might not have built an app to solve a small problem. Developing, testing, and publishing it simply cost too much.

Today, with AI coding agents such as GitHub Copilot, Claude Code, and Codex, we can quickly build small, highly customized tools.

That might mean a household budgeting tool, a personal workout tracker, a data lookup system for one department, or a calculator that exists to support a single workflow.

These apps might have only a handful of users. Sometimes you're the only one who needs them.

If every little tool has to go through native app packaging, signing, publishing, and cross-platform maintenance, the cost of delivering software doesn't go away just because AI makes it much cheaper to build.

A PWA can be published on GitHub Pages, Azure Static Web Apps, or another web hosting service. All someone needs to get the app is a URL.

**As the cost of building software keeps falling, low-friction distribution becomes an important technical advantage.**

### 2. The web is easy for AI agents to understand and operate

The web is already a relatively easy environment for AI agents to work with.

A well-designed web app can offer:

- Semantic HTML that describes what interface elements mean
- An accessibility tree that exposes structured information about the interface
- A DOM that automation tools can use to find and operate elements
- URLs that provide direct access to particular pages or resources
- HTTP APIs for programmatic integration
- Browser automation that lets agents use the existing interface

Agents can operate native apps too, through accessibility APIs, native automation, or computer-use tools. But the integration often works differently on each platform.

The web's advantage is that it already has a relatively mature, cross-platform foundation for this kind of interaction.

A PWA doesn't automatically become agent-friendly, of course. Developers still need to pay attention to interface semantics, API design, permission management, and the right entry points for automation.

But if people will use software with help from AI agents, then a web app built on open standards is a good place to start.

### 3. Software will become more personal

I think one major change AI will bring is that, alongside standardized products built for many users, we'll see a lot more personalized tools built for just a few.

In the past, we looked for the app that came closest to meeting our needs, then adapted our habits to fit it.

In the future, we may simply describe how we work and let AI build an app that fits.

Those two models ask different things of the software ecosystem.

| | Traditional software products | Personalized tools in the AI era |
| --- | --- | --- |
| Intended users | A broad audience | Individuals or small teams |
| Development cycle | Weeks to months | Potentially minutes to days |
| Feature design | General-purpose and standardized | Highly customized |
| Distribution | App stores or installers | URLs and direct deployment |
| Updates | Versioned releases | Continuous iteration |

PWAs are cross-platform, inexpensive to distribute, and well suited to continuous deployment. That makes them a good fit for these apps.

As people build more small tools with AI, PWAs may even become one of the default approaches.

### 4. The browser already provides a security boundary

When AI makes it possible for anyone to generate software quickly, security matters more too.

We shouldn't give a tool full permission to run on our machines just because AI generated it.

PWAs build on security mechanisms the browser already provides: sandboxing, the same-origin policy, HTTPS, and permission controls.

That doesn't make PWAs inherently safe. They aren't immune to XSS, data leaks, malicious sites, or supply-chain attacks. But they do come with an existing security boundary that limits which system resources an app can access by default.

For the many small apps people can now generate quickly, that kind of environment has real value.

## PWAs still need a fairer playing field

It's hard to talk about the future of PWAs without mentioning Apple's approach to installation.

Safari already has Smart App Banners, which let a webpage recommend a native app, but it doesn't currently offer an equivalent to `<install>` for PWAs.

I suspect that has a lot to do with Apple's commercial interest in the App Store, much like its decision not to support Flash back in the day. Not that I was a big fan of Flash, either.

I don't think PWAs should or will replace every native app. Apps that need deep hardware integration, background execution, tight platform integration, or specific performance characteristics still have good reasons to go native.

But when the web already has the capabilities an app needs, developers and users should have more of a choice.

**The choice of technology should follow the app's requirements, not which technology gives users an easier way to discover it.**

## Conclusion: Rethinking the web as an app platform

One of the web's most important inventions is the URL.

You can share, search for, or cite a URL, and open it from different devices and operating systems. You don't have to visit a particular app store before you can start using a service.

PWAs build on that foundation to offer an experience closer to that of a traditional app.

Now the Web Install API fills in an important gap between discovery and installation.

If AI is democratizing software development, the web and PWAs have a chance to democratize **software distribution**.

In a world where anyone can build an app with AI, what we need may not be another closed app ecosystem. We need an open platform where those apps can circulate freely, are easy to use, and can work together.

And that platform already exists.

It's the web.

---

References:

- [Microsoft Edge Blog - Making the web a better place to discover and install apps](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/?WT.mc_id=DT-MVP-5003022)
- [Hacker News - Installing PWA just became way easier](https://news.ycombinator.com/item?id=50871407)
- [MDN - HTML install element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/install)
- [MDN - Navigator.install()](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/install)
- [WebKit Standards Positions - BeforeInstallPromptEvent](https://github.com/WebKit/standards-positions/issues/619)
