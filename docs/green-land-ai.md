# Green Land AI

Green Land AI is a floating guest assistant available across the website. It answers questions using the property information in `lib/assistant/knowledge.ts` and opens the existing booking form on request.

## Configuration

The assistant calls the Google Gemini Developer API directly. Create an API key in Google AI Studio and add it to Vercel as the server-only environment variable `GEMINI_API_KEY`. Keep its visibility set to **Sensitive**; never put it in client-side code, commit it, or share it in chat. Add it to Preview first, then redeploy the Preview deployment.

The selected model is `gemini-3.5-flash-lite`, chosen for lightweight guest conversations and availability on Google's Gemini API Free Tier for eligible projects. Free-tier access is subject to Google's project eligibility, model quotas and rate limits. A project that Google marks as restricted or "Free tier unavailable" will not be able to use the free quota; do not enable billing unless the owner explicitly approves paid usage.

The previous Vercel AI Gateway key is not used by this integration. No Vercel AI Gateway credits are required for Gemini requests.

For local development, put `GEMINI_API_KEY` in `.env.local` (do not commit that file). Without the key, the chat falls back to the website FAQ where possible.

## Guest experience

- The interface follows the website language. The assistant also responds in the language used by the guest.
- The assistant can discuss accommodation, restaurant hours, transfers and retreats.
- Current prices and availability are confirmed by the administrator.
- The booking button opens the existing form. Sending that form submits a request, which still requires confirmation.
- The API route validates and limits message size, conversation length and request frequency. The Google key remains on the server.

## Verification

Run `pnpm typecheck` and `pnpm build`. In a Preview deployment with `GEMINI_API_KEY` configured, test a short conversation in each website language, the booking button and the mobile layout. Check Google AI Studio's Rate limits page if requests return quota or access errors.
