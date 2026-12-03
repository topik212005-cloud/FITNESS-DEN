FITNESS DEN — OFFICIAL WEBSITE PACKAGE

CONTENTS
- index.html: responsive website
- assets/: supplied Fitness Den logo, facade background, 11 gym photos, 8 transformation posters and 5 original MP4 videos
- server.js: optional Node.js server and secure OpenAI chat endpoint
- .env.example: environment variable template

PREVIEW AS A STATIC WEBSITE
Open index.html in a browser. Gallery and videos work locally. The chat widget falls back to built-in FAQ answers if the AI backend is not running.

RUN WITH THE OPENAI CHATBOT
1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Set your API key as an environment variable (never put it in index.html):
   Windows PowerShell: $env:OPENAI_API_KEY="YOUR_API_KEY"
   macOS/Linux: export OPENAI_API_KEY="YOUR_API_KEY"
4. Run: node server.js
5. Open: http://localhost:3000
The website sends chat messages to /api/chat; server.js calls the OpenAI Responses API. Keep the API key private and set usage limits in your OpenAI account.

MEMBERSHIP PRICES
No membership prices were supplied yet. The membership section directs visitors to WhatsApp instead of displaying invented prices.

DETAILS USED
- WhatsApp 1: +91 9632659292
- WhatsApp 2: +91 7676561645
- Google Maps: https://maps.app.goo.gl/2Xq5DkEX8YgqR7Av6
- Instagram: https://www.instagram.com/fitnessden_d/
- Tagline: DARE TO BE GREAT

BEFORE PUBLIC LAUNCH
Confirm member permission for transformation photos and verify current gym hours, exact written address, membership rates and any claims before publishing.
