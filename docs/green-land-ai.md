# Green Land AI — implementation notes

## Product decision
- Name: Green Land AI
- Persona: Luxury Concierge
- Primary languages: Ukrainian, Romanian, Russian. English is also supported as a fallback.
- Host project: existing Next.js application in `Nataliya1110/green-land`, deployed on Vercel.
- Work branch: `feat/green-land-ai-concierge`; do not merge into `main` until Preview testing and owner approval.

## Existing project findings
- Next.js App Router, Next.js 16.4.6, React 19, TypeScript.
- The home page is composed in `app/page.tsx`.
- The existing booking form is `components/booking-modal.tsx`; it posts to `/api/booking`.
- The booking endpoint already sends Telegram notifications and includes the website 5% discount note.
- Booking modal can be opened via `openBookingModal()` from `lib/booking.ts`.
- Existing Telegram environment variables are `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
- No AI Gateway key was present in the project's Vercel environment variable listing at the time of audit.

## First implementation slice
- Floating, responsive concierge chat UI in `components/ai-concierge.tsx`.
- Server endpoint in `app/api/assistant/chat/route.ts`.
- Verified hotel knowledge in `lib/assistant/knowledge.ts`.
- Existing booking modal is reused; chat does not create a booking or claim a booking is confirmed.
- AI model default: `openai/gpt-5-mini` through Vercel AI Gateway.

## Required Vercel configuration
Add `AI_GATEWAY_API_KEY` as a server-only Sensitive environment variable for Preview and Production. Optional `AI_GATEWAY_MODEL` can override the default model. Never prefix these with `NEXT_PUBLIC_`.

## Safety and truthfulness
- Do not invent room availability or current prices.
- Chat only assists; the existing booking form submits the real request to Telegram.
- Administrator confirms availability and final price.
- Never ask guests for payment card data, passwords, or identity documents.
- Validate message count, length and request size on the server.
- Do not log guest conversation contents or personal data.

## Release checklist
1. Add the AI Gateway key to Preview environment.
2. Test Ukrainian, Romanian and Russian conversations.
3. Verify no invented availability/prices and correct 5% discount explanation.
4. Verify the booking CTA opens the existing booking modal.
5. Test mobile layout and keyboard accessibility.
6. Add AI Gateway key to Production after Preview approval.
7. Merge the feature branch to main only after owner approval.
