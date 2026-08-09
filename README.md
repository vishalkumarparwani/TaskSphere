# Orbit AI

**Orbit AI** is an AI-powered task management application that combines task organization with an integrated AI chatbot. It allows users to authenticate securely, manage tasks, track completed work, view deleted tasks, and interact with an AI assistant through a unified web application.

## Features

* 🔐 **Authentication**

  * User login
  * Invalid-login handling
  * Protected application access

* 📊 **Dashboard**

  * Centralized overview of the application
  * Quick access to task management and AI features

* 🤖 **AI Chatbot**

  * Integrated AI assistant
  * Natural-language interaction
  * AI-generated responses

* 📋 **Task Management**

  * View all tasks
  * Create and manage tasks
  * Track completed tasks
  * View deleted tasks
  * CRUD-based task operations

* 🌙 **Dark Mode**

  * Dark interface
  * Improved usability in low-light environments

## Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Python
* FastAPI
* REST API

### AI

* Google Gemini API
* Groq API
* Large Language Models (LLMs)

### Database & Tools

* SQL
* Git
* GitHub

## Application Flow

```text
User
 │
 ▼
Login
 │
 ├── Invalid credentials
 │        └── Error response
 │
 ▼
Dashboard
 │
 ├── AI Chatbot
 │      └── AI Response
 │
 └── Task Management
        ├── All Tasks
        ├── Completed Tasks
        └── Deleted Tasks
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

Orbit AI includes an integrated AI chatbot that allows users to interact with an AI assistant using natural-language prompts.

![AI Chatbot](screenshots/ai-chatbot.png)

### 5. AI Response

The chatbot processes user prompts and returns AI-generated responses within the application.

![AI Response](screenshots/ai-response.png)

### 6. All Tasks

Users can view and manage their tasks from the task management interface.

![All Tasks](screenshots/all-tasks.png)

### 7. Completed Tasks

Completed tasks are separated from active tasks, allowing users to track finished work.

![Completed Tasks](screenshots/completed-tasks.png)

### 8. Deleted Tasks

Deleted tasks are displayed in a dedicated section for managing removed tasks.

![Deleted Tasks](screenshots/deleted-tasks.png)

### 9. Dark Mode

Orbit AI supports a dark-mode interface for a more comfortable viewing experience.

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

Make sure you have the following installed:

* Python 3.10+
* Git
* A Gemini API key and/or Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/orbit-ai.git
cd orbit-ai
```

### 2. Configure Environment Variables

Create a `.env` file based on `.env.example`.

```env
SECRET_KEY=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

Never commit your actual `.env` file or API keys to GitHub.

### 3. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
python -m uvicorn main:app --reload
```

### 4. Run the Frontend

The frontend is built using HTML, CSS, and JavaScript.

Open the frontend through a local development server and navigate to:

```text
frontend/login.html
```

The backend must be running for API-dependent functionality to work correctly.

## Environment Variables

Orbit AI uses environment variables for application secrets and AI API credentials.

| Variable         | Purpose                           |
| ---------------- | --------------------------------- |
| `SECRET_KEY`     | Application/authentication secret |
| `GEMINI_API_KEY` | Google Gemini API authentication  |
| `GROQ_API_KEY`   | Groq API authentication           |

### `.env.example`

```env
SECRET_KEY=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

> **Security:** Never expose API keys or production secrets in source code, screenshots, or public repositories.

## Key Learning Outcomes

Building Orbit AI provided practical experience with:

* Full-stack web application architecture
* Frontend development with HTML, CSS, and JavaScript
* REST API development with FastAPI
* User authentication and protected endpoints
* CRUD-based task management
* Database integration
* LLM API integration
* AI chatbot development
* Frontend-to-backend communication
* Environment-variable and API-key management
* Responsive UI development
* Dark-mode implementation
* Git and GitHub workflow

## Future Improvements

* Task priorities and deadlines
* Task search and filtering
* AI-powered task recommendations
* AI-generated productivity summaries
* Persistent chatbot conversations
* Notifications and reminders
* Role-based access control
* Automated testing
* Docker containerization
* Production deployment
* Improved task-aware AI responses

## Author

**Vishal Kumar**

Computer Science Student | Full-Stack & AI/ML Engineering
