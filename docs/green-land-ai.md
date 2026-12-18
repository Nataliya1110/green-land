# Green Land AI

Green Land AI is a floating guest assistant available across the website. It answers questions using the property information in `lib/assistant/knowledge.ts` and opens the existing booking form on request.

## Configuration

Create a Vercel AI Gateway API key and set `AI_GATEWAY_API_KEY` in the server environment. For local development, put it in `.env.local`. On Vercel, add it to the desired deployment environments and redeploy.

The default model is `openai/gpt-5-mini`. Set `AI_GATEWAY_MODEL` to override it with another compatible Gateway model.

Without a key, the chat displays an unavailable message when a guest sends a question. Gateway usage may incur charges.

## Guest experience

- The interface follows the website language. The assistant also responds in the language used by the guest.
- The assistant can discuss accommodation, restaurant hours, transfers and retreats.
- Current prices and availability are confirmed by the administrator.
- The booking button opens the existing form. Sending that form submits a request, which still requires confirmation.

## Verification

Run `pnpm typecheck` and `pnpm build`. With a configured Gateway key, test a conversation in each website language, the booking button and the mobile layout in a Preview deployment.
