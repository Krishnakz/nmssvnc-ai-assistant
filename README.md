# NMSSVNC AI Assistant

A student-focused multilingual campus-information prototype for Nadar Mahajana Sangam S. Vellaichamy Nadar College, Madurai.

[Open the web demo](https://krishnakz.github.io/nmssvnc-ai-assistant/)

## What it does
- Chat in English, Tamil script, or Tanglish (Romanized Tamil); prompt rules request responses in the same language.
- Presents a structured UG/PG course menu for common course-related queries without a model request.
- Offers voice input via the browser Web Speech API (Tamil locale on compatible browsers).
- Answers campus-related queries with Gemini 2.5 Flash using a prompt containing curated college information.

## Architecture
`HTML/CSS/JS browser widget → POST /chat → Express API → Gemini → JSON reply`

The frontend uses a deployed Render API endpoint in `script.js`; the Express source in `server.js` maintains the campus context and language rules. The Gemini key is supplied by the backend environment. This is prompt grounding, not model fine-tuning or a retrieval database.

## Reproduce locally
1. Install Node.js and clone this repository.
2. Run `npm ci`.
3. Create a local `.env` containing `GEMINI_API_KEY=your_own_key` (never commit it).
4. Run `node server.js` (port 3000).
5. For local testing, temporarily replace the deployed chat URL in `script.js` with `http://localhost:3000/chat`, then serve the HTML/CSS/JS through your local static web server.
6. Try course-menu navigation, a normal English question, Tamil/Tanglish questions, and microphone input in a compatible browser.

## Scope and limitations
This is a student portfolio prototype, not an official college information service. Course and contact information is embedded in the prompt, so verify current details with the institution. Generated replies may make mistakes. No formal accuracy or latency benchmark has been recorded. A future improvement would separate campus content into versioned institutional references, add stronger API safeguards and evaluate language matching and answer accuracy on a labeled test set.

## Verification and input safety
Run `node --test chat-utils.test.js` from the repository root. All 4 tests passed locally on 2026-12-26: safe rendering of dynamic text; English/Tanglish course intent; Tamil course intent; and preventing false matches for unrelated UG/PG substrings. Browser/server JavaScript passed Node syntax checks. Dynamic messages are escaped before insertion into HTML; the API now checks string type, message length, and JSON request size. These are deterministic component tests, not a measured Gemini factual-accuracy or response-latency benchmark. Use the live demo for interactive UI verification; live model replies depend on service availability.
