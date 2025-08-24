# Chat App

A modular chat interface that integrates with any LLM. This application allows you to easily swap between different LLM providers and models without changing the core application logic. Perfect for developers who want to experiment with various AI models or deploy their own custom solutions. 

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Python](https://img.shields.io/badge/python-3.12-blue)


## Technologies

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - CSS framework
- **Jotai** - State management
- **Bun** - JavaScript runtime and package manager

### Backend
- **Python** - Programming language
- **FastAPI** - Web framework for APIs
- **Uvicorn** - ASGI server
- **Hugging Face** - AI models and inference

## Installation

### First Time Setup

The initial build will take longer than usual because Docker needs to download and cache some large dependencies.

```bash
docker-compose build
```

Then run

```bash
docker-compose up
```

## What You Get

- **Frontend**: http://localhost:3000 (with hot reload)
- **Backend**: http://localhost:8000 (with auto-restart)
- **Instant changes** - no rebuilding needed
- **Volume mounting** - your local files are instantly available

## Model Selection

### Why Qwen2.5-1.5B-Instruct?

I chose **Qwen2.5-1.5B-Instruct** as the default model because:

- **Lightweight**: Only 1.5B parameters - fast inference on CPU/GPU
- **Open Source**: Completely free to use and modify
- **Multilingual**: Supports multiple languages

### Using Different Models

Want to try other models? It's easy! Just update the `MODEL_ID` in `backend/app/presentation/api.py`:

```python
# Change this line to use any Hugging Face model
MODEL_ID = "google/gemma-2-2b-it" # Example
```

**Note**: Some models may require authentication tokens. Add your Hugging Face token in `backend/app/infrastructure/hf_client.py` if needed.

## State Management

### Why Jotai for State Management?

**Jotai** was chosen as the state management solution for this chat application, and here's why it's absolutely perfect for this use case:

### 🚀 **Perfect for Chat Applications**
- **Atomic State**: Each chat message, session, or setting can be managed as an independent atom
- **Real-time Updates**: Seamless streaming updates without complex state synchronization
- **Minimal Re-renders**: Only components that depend on specific atoms re-render

### 💬 **Chat-Specific Benefits**
- **Session Management**: Each chat session can be a separate atom with its own state
- **Typing Indicators**: Show/hide typing states without affecting other parts of the app

This architecture makes it easier to add features like:
- Multiple chat tabs
- Message search across sessions
- Real-time collaboration
- Offline message queuing