# Morocco visitor guide

## Run locally

1. Install Node.js 20.6 or newer.
2. Copy `.env.example` to `.env` and replace `GEMINI_API_KEY` with a key from Google AI Studio. Keep `.env` private; it is ignored by Git.
3. Run `npm start` and open <http://localhost:3000>.

The Node.js server serves the website and sends chat requests to Google's Gemini Interactions API. The API key remains on the server and is never included in browser code. The default model is `gemini-4-hydrogen`; set `GEMINI_MODEL` in `.env` to use another supported model.

The chat sends the current conversation to Gemini with `store: false`. Google still receives the messages to generate a reply; avoid entering personal or sensitive information. The server limits messages to 400 characters and applies a basic in-memory limit of 20 requests per minute per IP. For a public, multi-instance deployment, use HTTPS and configure rate limiting at the hosting platform or reverse proxy.

Run the built-in tests with `npm test`. No extra packages are required.
