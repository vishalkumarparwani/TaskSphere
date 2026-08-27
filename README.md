# Orbit AI

Orbit AI is an AI powered task management app that combines task organization with an integrated AI chatbot. Users authenticate securely, manage tasks, track completed work, view deleted tasks, and interact with an AI assistant through a single web app.

## Features

### 🔐 Authentication
* User registration and login
* Passwords hashed with bcrypt via Passlib
* JWT based session tokens
* Invalid login and duplicate username handling
* Protected routes, endpoints require a valid token

### 📊 Dashboard
* Centralized overview of the application
* Quick access to task management and AI features

### 🤖 AI Chatbot
* Integrated AI assistant with a custom system prompt tuned for student use
* Natural language interaction for planning and breaking down tasks
* Multi provider backend, Groq and local Ollama models
* Gemini integration scaffolded in code but not active yet

### 📋 Task Management
* View all tasks
* Create and manage tasks
* Track completed tasks
* Delete button moves a task to a Deleted list, a soft delete
* Delete All in the Deleted list permanently removes those tasks
* CRUD based task operations

### 🌙 Dark Mode
* Dark interface
* Improved usability in low light environments

## Tech Stack

### Frontend
* HTML5
* CSS3
* JavaScript
* Fetch API for backend communication
* sessionStorage for client side token handling

### Backend
* Python
* FastAPI
* Pydantic for request validation
* SQLAlchemy ORM
* REST API

### Auth
* python jose for JWT encoding and decoding
* Passlib with bcrypt for password hashing
* python dotenv for environment configuration

### AI
* Groq API
* Ollama, local LLM support
* Google Gemini API, planned, not yet wired in

### Database & Tools
* SQL
* Git
* GitHub

## Application Flow

```text
User
 │
 ▼
Register / Login
 │
 ├── Invalid credentials or duplicate username
 │        └── Error response
 │
 ▼
JWT issued
 │
 ▼
Dashboard
 │
 ├── AI Chatbot
 │      ├── Groq
 │      └── Ollama
 │
 └── Task Management
        ├── All Tasks
        ├── Completed Tasks
        └── Deleted Tasks
               └── Delete All, permanent removal
```

## Screenshots

### 1. Login
Users authenticate through the login interface before accessing Orbit AI.

![Login](screenshots/login-screen.png)

### 2. Invalid Login
The application provides feedback when invalid authentication credentials are submitted.

![Invalid Login](screenshots/invalid-login.png)

### 3. Dashboard
The dashboard provides a centralized overview of the application's core functionality.

![Dashboard](screenshots/dashboard.png)

### 4. AI Chatbot
Orbit AI includes an integrated AI chatbot that allows users to interact with an AI assistant using natural language prompts.

![AI Chatbot](screenshots/ai-chatbot.png)

### 5. AI Response
The chatbot processes user prompts and returns AI generated responses within the application.

![AI Response](screenshots/ai-response.png)

### 6. All Tasks
Users can view and manage their tasks from the task management interface.

![All Tasks](screenshots/all-tasks.png)

### 7. Completed Tasks
Completed tasks are separated from active tasks, allowing users to track finished work.

![Completed Tasks](screenshots/completed-tasks.png)

### 8. Deleted Tasks
Deleted tasks are displayed in a dedicated section, with an option to permanently remove them all.

![Deleted Tasks](screenshots/deleted-tasks.png)

### 9. Dark Mode
Orbit AI supports a dark mode interface for a more comfortable viewing experience.

![Dark Mode](screenshots/dark-mode.png)

## Project Structure

```text
Orbit-AI/
│
├── frontend/
│   ├── auth.js
│   ├── index.html
│   ├── login.html
│   ├── main.js
│   └── style.css
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── auth.py
│   ├── database.py
│   └── requirements.txt
│
├── screenshots/
│   ├── login.png
│   ├── invalid-login.png
│   ├── dashboard.png
│   ├── chatbot.png
│   ├── ai-response.png
│   ├── all-tasks.png
│   ├── completed-tasks.png
│   ├── deleted-tasks.png
│   └── dark-mode.png
│
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
Make sure you have the following installed.

* Python 3.10 or higher
* Git
* A Groq API key, and optionally Ollama running locally

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/orbit-ai.git
cd orbit-ai
```

### 2. Configure Environment Variables

Create a `.env` file based on `.env.example`.

```env
SECRET_KEY=your_secret_key
GROQ_API_KEY=your_groq_api_key
```

Never commit your actual `.env` file or API keys to GitHub.

### 3. Set Up the Backend

Navigate to the backend directory.

```bash
cd backend
```

Install the required dependencies.

```bash
pip install -r requirements.txt
```

Start the FastAPI development server.

```bash
python -m uvicorn main:app --reload
```

### 4. Optional, Run Ollama Locally

If you want to use the Ollama provider, install Ollama and pull a model, then keep it running on port 11434 while the backend is active.

### 5. Run the Frontend

The frontend is built using HTML, CSS, and JavaScript.

Open the frontend through a local development server and navigate to:

```text
frontend/login.html
```

The backend must be running for API dependent functionality to work correctly.

## Environment Variables

Orbit AI uses environment variables for application secrets and AI API credentials.

| Variable | Purpose |
| --- | --- |
| `SECRET_KEY` | Signs and verifies JWT tokens |
| `GROQ_API_KEY` | Groq API authentication |

> `GEMINI_API_KEY` is not required yet since Gemini support is not active in the current code.

### `.env.example`

```env
SECRET_KEY=your_secret_key
GROQ_API_KEY=your_groq_api_key
```

> Security: never expose API keys or production secrets in source code, screenshots, or public repositories.

## Key Learning Outcomes

Building Orbit AI provided practical experience with:

* Full stack web application architecture
* Frontend development with HTML, CSS, and JavaScript
* REST API development with FastAPI
* JWT based authentication and protected endpoints
* Password hashing and secure credential storage
* CRUD based task management
* Database integration with SQLAlchemy
* Multi provider LLM API integration
* AI chatbot development with a custom system prompt
* Frontend to backend communication
* Environment variable and API key management
* Responsive UI development
* Dark mode implementation
* Git and GitHub workflow

## Author

Vishal Kumar

Computer Science Student, Full Stack and AI/ML Engineering
