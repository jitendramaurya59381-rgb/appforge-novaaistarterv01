# NOVA AI — Starter Project

A responsive web/PWA chat client plus a small FastAPI backend that connects to an
OpenAI-compatible LLM endpoint. This is a starter scaffold, not a trained LLM.

## Architecture

Browser / Android PWA
        |
        | HTTPS /api/chat
        v
FastAPI backend
        |
        | OpenAI-compatible Chat Completions API
        v
Configured model server (for example, a self-hosted Qwen model)

The model runs on a separate machine/server. Do not put provider keys in frontend
JavaScript. The backend reads secrets from environment variables.

## Included

- Responsive chat interface
- Installable PWA shell (browser install support varies)
- Backend proxy endpoint
- Server-side model endpoint and key configuration
- Basic in-browser conversation history

## Important zero-budget limits

- The frontend can be hosted as static files on a free static host, subject to that
  host's current limits.
- The backend and model inference need compute. A free plan may sleep, throttle, or
  stop providing service. There is no promise of unlimited free inference.
- A PWA can be installed from a supported mobile browser. A signed native Android APK
  is a later build step and normally needs an Android build environment.

## Run locally

1. Install Python 3.11+ on a computer.
2. In `backend/`, create a virtual environment and install dependencies:
   `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and configure the model endpoint.
4. Start the API:
   `uvicorn app:app --reload --host 0.0.0.0 --port 8000`
5. Serve `frontend/` with any static web server. For local testing, use:
   `python -m http.server 5500` from the `frontend/` directory.
6. Set the frontend API base in `frontend/config.js` to the backend URL.

## Model configuration

The backend expects an OpenAI-compatible endpoint:
- `LLM_BASE_URL`: base URL, for example `http://127.0.0.1:11434/v1`
- `LLM_API_KEY`: optional, depending on the server
- `LLM_MODEL`: model identifier exposed by the server

A local Ollama setup can expose an OpenAI-compatible chat endpoint. Follow the
official model/runtime documentation and check the exact model licence before
redistributing or offering commercial use.

## Next development milestones

1. Add user accounts and secure server-side conversation storage.
2. Add streaming responses.
3. Add memory with explicit user controls (view, edit, delete).
4. Add file upload and retrieval (RAG).
5. Add tools with permission prompts and audit logs.
6. Package as native Android app if needed.

## Security checklist

- Never commit `.env`.
- Use HTTPS in deployment.
- Add authentication and rate limits before public deployment.
- Validate input size and output size.
- Do not expose private model endpoints to the public internet.
- Treat model output and uploaded files as untrusted data.
