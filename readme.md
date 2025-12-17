# AI Shop Bot (Telegram Web App + RAG)

AI Shop Bot is a white-label solution for automated customer support and sales within Telegram. It leverages the Telegram Web App platform for the user interface and Google Gemini 2.5 (Generative AI) for natural language processing.

## Retrieval-Augmented Generation (RAG) Architecture

The system implements a Retrieval-Augmented Generation (RAG) architecture, enabling the AI to provide accurate and context-aware responses. This is achieved by combining generative AI capabilities with a local knowledge base. The knowledge base, stored in `data/about.txt`, contains specific business data that the AI references to answer user inquiries effectively.

## Key Features

- **Telegram Web App Integration:** Provides a seamless web-based interface directly inside the messenger using HTML5/JS.
- **Generative AI Backend:** Powered by Google Gemini 2.5 Flash for high-speed, context-aware responses.
- **Dynamic Context Injection:** The AI logic is decoupled from the core code; business logic is loaded dynamically from a text file (`data/about.txt`).
- **Asynchronous Architecture:** Built on FastAPI and Aiogram 3 for high concurrency and performance.
- **Secure Configuration:** Environment variables and API keys are strictly separated from the codebase using Pydantic Settings.
- **Markdown Rendering:** Supports rich text formatting (bold, lists) in chat responses via the `marked.js` library.

## Technology Stack

- **Language:** Python 3.12+
- **Backend Framework:** FastAPI
- **ASGI Server:** Uvicorn
- **Telegram Bot API:** Aiogram 3.x
- **LLM Provider:** Google GenAI SDK (Gemini 2.5 Flash)
- **Frontend:** Vanilla JavaScript, HTML5, CSS3, Jinja2 Templates
- **Tunneling:** Ngrok (for local development/testing)

## Project Structure

```text
ai_shop_bot/
├── src/
│   ├── api/                # API Endpoints and Pydantic Schemas
│   ├── services/           # Business logic and AI integration
│   ├── bot.py              # Telegram Bot entry point
│   ├── config.py           # Configuration management
│   └── main.py             # FastAPI application entry point
├── data/
│   └── about.txt           # Knowledge base for the AI
├── templates/
│   └── index.html          # Web App frontend (HTML)
├── static/
│   └── script.js           # Frontend logic (JS)
├── .env                    # Environment variables (excluded from VCS)
├── .gitignore              # Git ignore rules
└── requirements.txt        # Project dependencies
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/deebo1onthebeat/ai_shop_bot.git
cd ai_shop_bot
```

### 2. Set up the environment

Create a virtual environment to manage dependencies:

#### Windows

```bash
python -m venv .venv
.venv\Scripts\activate
```

#### macOS/Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configuration

Create a `.env` file in the root directory. This file is excluded from git to protect sensitive credentials.

Example `.env` file:

```
GOOGLE_API_KEY=your_google_ai_studio_key
BOT_TOKEN=your_telegram_bot_token
WEB_APP_URL=https://your-ngrok-url.ngrok-free.app
```

### 5. Knowledge Base Setup

Edit the `data/about.txt` file. This file contains the context the AI will use to answer user questions.

Example content:

```
Company: TechStore
Products:
- Laptop X1: $1000
- Phone Y2: $500
Delivery: Free for orders over $100.
```

## Running the Application

For local development, three separate processes are required:

### 1. Start the Backend API

```bash
python -m uvicorn src.main:app --reload
```

### 2. Start the Tunnel

Expose the local port 8000 to the internet (required for Telegram Web App):

```bash
ngrok http 8000
```

> **Note:** Update the `WEB_APP_URL` in your `.env` file with the HTTPS URL provided by ngrok.

### 3. Start the Telegram Bot

```bash
python -m src.bot
```

## License

This project is open-source and available under the MIT License.
