# Portfolio Website Template

A modern, fast, and customizable portfolio website template built with Next.js 15, React 18, Tailwind CSS, and Framer Motion.

## Features

- ⚡ **Tech Stack**: Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS.
- 🎨 **Design**: Minimalist dark mode design with sleek animations.
- 📝 **Blog**: Markdown-based blog support.
- 📱 **Responsive**: Fully responsive and mobile-friendly.
- 🔧 **Customizable**: Easy configuration via `src/config/site.ts`.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Configure your site**:
    Open `src/config/site.ts` and update the values with your information.

4.  **Add your content**:
    - **Articles**: Add markdown files to `src/content/articles/`.
    - **Jokes**: Update `src/content/jokes.json`.
    - **Projects/Experience**: Update `src/lib/data.ts` (or extend `site.ts` to include these).

5.  **Run locally**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deployment

This project handles deployments via standard Next.js deployment flows (Vercel, Netlify, or self-hosted).

## License

[MIT](LICENSE)
