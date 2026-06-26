# MJ Channel

Physician-centered digital media platform for Dr. Min-Chieh Shih, focused on skin, immunity, and evidence-based integrative medicine.

## What is included

- Next.js + TypeScript + Tailwind application scaffold
- Generated project hero image at `public/images/mj-hero.png`
- Public homepage sections for conditions, articles, content pillars, AI content engine, review queue, and analytics
- Static `preview.html` that can be opened immediately without installing dependencies
- Data-driven content definitions in `lib/content.ts`

## Local development

Install dependencies with a Node package manager, then run:

```bash
npm run dev
```

In this Codex macOS sandbox, Next's native SWC binary is blocked by local code-signing rules. The `predev` and `prebuild` scripts apply a local wasm fallback patch automatically before starting Next.

## Medical publishing rule

Medical content must remain in draft or review states until Dr. Min-Chieh Shih approves it. The review queue and content workflow are intentionally modeled around that gate.
