# 🇱🇰 Kesaru's Digital Garden

> "I didn't lose sleep over this. I just vibecoded until it worked."

Welcome to my corner of the internet! I'm Kesaru, a 21-year-old undergrad from Sri Lanka. This repository is the source code for [kesaru.me](https://kesaru.me).

People ask me how I built this. The truth? It wasn't *hard* in the traditional sense. I didn't spend weeks memorizing CSS grid syntax. I spent my time figuring out the **architecture** and then vibing with AI to build it.

This README is not just documentation. It is a **Masterclass on Vibe Coding**. It contains the exact "Master Prompts" and logic I used to build this site.

**Want to build a site like this? Stop coding from scratch. Start prompting.**

---

## 🛠️ The Stack (What we are building)

-   **Frontend:** Next.js 15 (App Router) + Tailwind CSS
-   **Aesthetic:** "Liquid Glass" Dark Mode
-   **CMS:** Notion (Headless)
-   **Automations:** Telegram & Google Analytics

---

## 📖 The Vibe Coding Manual

Here are the **Master Prompts**. These are designed to be general and reusable. You don't need to know my file names. You just need to know what you want.

Copy these into ChatGPT (model o1 or 4o), Claude 3.5 Sonnet, or Gemini 1.5 Pro.

### Phase 1: The "Liquid Glass" Aesthetic by Design

**The Goal:** A dark, premium, glass-morphism style website.

**The Master Prompt:**
> **Role:** You are a Senior Creative Frontend Architect with an eye for "Apple-esque" dark mode aesthetics.
>
> **Task:** Architect and implement the core layout for a personal portfolio website using Next.js and Tailwind CSS.
>
> **Design Philosophy & Rules:**
> 1.  **"Liquid Glass" Theme:** The UI must feel like looking through smoked glass. Use deep, rich blacks for backgrounds (not pure #000, but slightly lighter, e.g., #0a0a0a).
> 2.  **Lighting:** Implement a static, subtle "spotlight" effect at the top of the viewport using a radial gradient. It should look like a faint light source casting a glow on the content.
> 3.  **Glassmorphism:** All cards and containers must use a semi-transparent white background (e.g., `bg-white/5`) with a subtle border (`border-white/10`) to create a frosted glass effect.
> 4.  **Typography:** Use a clean Sans-Serif font (like Inter) for the body to ensure readability, but use a Monospace font (like Source Code Pro) for headings and small accents to enforce a "developer/hacker" identity.
> 5.  **Interactivity:** The site must feel alive. Add subtle hover effects to cards (scale up, border glow) and buttons.
>
> **Output:**
> Generate the code for the main layout wrapper and a sample "Hero" section that demonstrates these rules. Do not explain the CSS; just give me the code that I can copy-paste to see this result immediately.

---

### Phase 2: The "Infinite Content" Engine (Notion Integration)

**The Goal:** A script that syncs your Notion database to your website so you never have to write HTML content manually.

**The Master Prompt:**
> **Role:** You are a Backend Integration Specialist and Clean Code Advocate.
>
> **Task:** Create a robust, production-ready script to function as a "Content Sync Engine" between a Notion Database and a local Markdown-based website.
>
> **Requirements & Constraints:**
> 1.  **Headless CMS:** The script must query a Notion Database (I will provide the ID) and treating it as a headless CMS.
> 2.  **Transformation:** It must convert rich text content from Notion pages into standard Markdown format, preserving code blocks, bullet points, and headers.
> 3.  **Metadata Extraction:** For each page, extract properties (Title, Date, Slug, Tags, Category, Publish Status) and format them as YAML Frontmatter at the top of the markdown file.
> 4.  **Asset Handling:** THIS IS CRITICAL. If a page has a cover image, the script must download that image and save it locally to a `public/images` folder, then reference the local path in the frontmatter. Do not link to Notion's AWS URLs as they expire.
> 5.  **Idempotency:** The script should be safe to run multiple times. It should overwrite existing files with updates but skip unchanged ones if possible.
>
> **Output:**
> Write a single, self-contained TypeScript script (using `@notionhq/client` and `notion-to-md`) that I can run via a command line.

---

### Phase 3: The Pulse (Instant Notifications)

**The Goal:** A system that pings your phone whenever someone uses your site (contact form, etc.).

**The Master Prompt:**
> **Role:** You are a DevOps Engineer focusing on observability and alerts.
>
> **Task:** Implement a lightweight, zero-dependency notification system for a Node.js environment.
>
> **Requirements:**
> 1.  **Platform:** Use the Telegram Bot API because it is free and instant.
> 2.  **Simplicity:** Do not install heavy SDKs. Use the native `fetch` API to make the HTTP requests.
> 3.  **Robustness:** The function should never crash the main application. If the notification fails (network error, bad token), it should log the error silently and let the app continue.
> 4.  **Formatting:** The message sent to Telegram should support Markdown parsing (e.g., bolding the User's Name or Email).
>
> **Output:**
> Provide a copy-pasteable TypeScript module `telegram.ts` that exports a single function `sendNotification(message: string)`. Explain briefly how I get my `CHAT_ID` and `BOT_TOKEN`.

---

## 🔮 How to Vibe Code (The Philosophy)

1.  **Define the "What", not the "How":** Notice in the prompts above, I never said "use a `div` with `flex-col`". I said "Create a glassmorphism card". The AI knows the CSS better than you. Let it do the work.
2.  **Give it a Role:** Telling the AI "You are a Senior Architect" changes the quality of the output. It stops giving you "tutorial code" and starts giving you "production code".
3.  **Iterate on Constraints:** If the design looks flat, don't write CSS. Add a constraint: *"Rule #6: Add a subtle drop-shadow to all cards to separate them from the background."*

## 📚 Resources

-   **Next.js:** [nextjs.org](https://nextjs.org)
-   **Notion API:** [developers.notion.com](https://developers.notion.com)
-   **Telegram Bots:** [core.telegram.org/bots](https://core.telegram.org/bots)

---

## 💬 Join the Discussion

I hope this helps you build your own digital garden. If you have questions or just want to show off your own liquid glass site:

1.  Visit [kesaru.me](https://kesaru.me) to see the live version.
2.  Open a **Discussion** in this repository.

Happy vibing. 🍵
