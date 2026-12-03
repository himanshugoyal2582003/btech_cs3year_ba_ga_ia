# 08. Angaar AI Concierge & Telegram Bot

The Angaar Labs platform provides two conversational interfaces—a floating web chat widget and a Telegram bot—both powered by the shared `runAiConcierge` service (`backend/src/services/aiConcierge.js`).

## 1. AI Concierge Service (`backend/src/services/aiConcierge.js`)

- **Model**: Calls Google Gemini `gemini-2.5-flash` via the Generative Language REST API (`v1beta/models/gemini-2.5-flash:generateContent`) using `process.env.GEMINI_API_KEY` (`temperature: 0.7`, `maxOutputTokens: 600`).
- **System Persona**: Configured as **Angaar AI**, knowledgeable about studio services, fixed-scope starting pricing (`₹9,990 / $999`), the 4-step workflow (`Discover -> Design -> Build -> Launch`), industries served, and contact email (`hello@theangaarlabs.com`).

### Gemini Function Calling Tools

`runAiConcierge` supports up to 2 tool-call turns per request using three declared tools:

1. **`book_project_enquiry`**:
   - Required args: `name`, `email`, `service`, `budget`, `message` (optional `company`, `timing`).
   - Saves an `Enquiry` document when MongoDB is connected (`readyState === 1`) and triggers `sendEnquiryNotification` via Brevo.
2. **`subscribe_newsletter`**:
   - Required arg: `email`.
   - Inserts a `Newsletter` subscriber if not already present.
3. **`list_case_studies`**:
   - Optional arg: `industry` (`REAL_ESTATE`, `CAFE`, `CLOTHING`, `HEALTHCARE`, `CRM`, `ECOMMERCE`, `OTHER`).
   - Queries up to 5 published projects from MongoDB (or returns built-in sample summaries if DB is disconnected).

### Deterministic Fallback Concierge (`runFallbackConcierge`)

If `GEMINI_API_KEY` is not set or the Gemini API call throws an error, `runAiConcierge` catches the error and routes the latest user message through `runFallbackConcierge`:
- Pricing/budget keywords -> returns starting price summary and sets `suggestBookingForm: true`.
- Case study/work/portfolio keywords -> invokes `list_case_studies` and formats `/work/<slug>` links.
- Newsletter/subscribe keywords -> extracts an email address if provided and invokes `subscribe_newsletter`.
- Booking/contact/service/website/app/crm keywords -> directs the visitor to the embedded **Book / Contact** tab (`suggestBookingForm: true`).

## 2. Frontend Floating Widget (`frontend/src/components/ui/AiConcierge.tsx`)

Rendered globally in `layout.tsx`, the drawer includes two tabs:
- **Chat tab**: Displays quick-prompt chips (`"Book a project call"`, `"What are your prices?"`, `"Show sample case studies"`, `"Subscribe to newsletter"`), calls `POST /api/v1/ai/chat`, and surfaces confirmation badges when `book_project_enquiry` or `subscribe_newsletter` tools execute.
- **Book / Contact tab**: An embedded project booking form (`name`, `email`, `service`, `timing`, `budget`, `message`) that posts directly to `POST /api/v1/contact`.

## 3. Telegram Bot (`backend/src/bot/telegramBot.js`)

Started automatically inside `backend/src/server.js` (`startTelegramBot()`) after MongoDB connects:
- Reads `TELEGRAM_BOT_TOKEN` (or fallback `Telegram_bot`). If unset, logs that bot polling is disabled and leaves the API server running normally.
- Validates the token with Telegram's `getMe` endpoint and runs a long-polling loop (`getUpdates?timeout=25`).
- Maintains per-chat conversation history in memory (`chatHistories` `Map`, capped at the last 12 messages).

### Supported Bot Commands

| Command | Behavior |
| --- | --- |
| `/start`, `/help` | Sends welcome message and command overview |
| `/services` | Lists The Angaar Labs service tiers and starting prices |
| `/work` | Queries up to 5 published projects from MongoDB and prints title, industry, and result |
| `/book` | Triggers `runAiConcierge` with a discovery-call booking prompt |
| `/reset` | Clears the in-memory conversation history for that `chatId` |
| Free-form text | Sends typing action and routes conversation history through `runAiConcierge` |
