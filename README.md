# Haven Care

A premium healthcare support website built with Next.js and OpenRouter for people recently diagnosed with breast cancer. The experience is centered around a large embedded assistant, calm editorial design, strong safety boundaries, and clear support content across multiple pages.

## Run Locally

```bash
cd /Users/jatin/Documents/New\ project/sigma-chi-bryant-chatbot
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment File

Your local environment file is:

`/Users/jatin/Documents/New project/sigma-chi-bryant-chatbot/.env.local`

Required variables:

- `OPENROUTER_API_KEY`
- `OPENROUTER_MODEL`
- `OPENROUTER_SITE_URL`
- `OPENROUTER_SITE_NAME`

## Pages

- `/`
- `/meet-the-assistant`
- `/first-steps-after-diagnosis`
- `/questions-for-your-care-team`
- `/support-resources`
- `/about-the-mission`
- `/get-help-now`

## Key Components

- `components/assistant-chat-panel.tsx`
- `components/site-header.tsx`
- `components/site-footer.tsx`
- `components/page-hero.tsx`
- `components/section-heading.tsx`
- `app/api/chat/route.ts`
- `lib/chatbot-config.ts`
- `lib/site-content.ts`

## Notes

- The API key is only used on the server in `app/api/chat/route.ts`.
- The model is configurable through `OPENROUTER_MODEL`.
- The assistant is designed to support users emotionally and practically while redirecting medical decisions to clinicians.
- The chat surface is embedded into the page experience rather than treated like a small floating support widget.
