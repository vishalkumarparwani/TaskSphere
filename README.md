# Orbit AI

**Orbit AI** is an AI-powered task management application that combines task organization with an integrated AI chatbot. It provides user authentication, task management, AI-assisted interactions, and a focused dashboard through a single web application.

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
  * Mark and track completed tasks
  * View deleted tasks
  * CRUD-based task operations

* 🌙 **Dark Mode**

  * Dark interface for improved usability
  * Persistent, user-friendly interface design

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
* LLM-powered chatbot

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

The login interface allows authenticated users to access Orbit AI.

### 2. Invalid Login

The application provides an error response when invalid credentials are submitted.

### 3. Dashboard

The dashboard provides a centralized view of the application's core functionality.

### 4. AI Chatbot

The integrated AI chatbot allows users to interact with an AI assistant using natural-language prompts.

### 5. AI Response

The AI assistant processes user prompts and returns generated responses within the application.

### 6. All Tasks

Users can view and manage their tasks from the task management interface.

### 7. Completed Tasks

Completed tasks are separated from active tasks, allowing users to track finished work.

### 8. Deleted Tasks

Deleted tasks are displayed in a dedicated section for managing removed tasks.

### 9. Dark Mode

Orbit AI supports a dark-mode interface for a more comfortable viewing experience.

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
* A supported LLM API key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/orbit-ai.git
cd orbit-ai
```

### 2. Configure Environment Variables

Create a `.env` file inside the `backend` directory based on `.env.example`.

```env
SECRET_KEY=your_secret_key

GEMINI_API_KEY=your_gemini_api_key

GROQ_API_KEY=your_groq_api_key
```

Never commit your actual `.env` file or API keys to GitHub.

### 3. Set Up the Backend

Navigate to the backend:

```bash
cd backend
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

The API will run locally through the FastAPI development server.

### 4. Run the Frontend

The frontend is built using plain HTML, CSS, and JavaScript.

Open:

```text
frontend/login.html
```

through a local development server or your preferred static-file server.

## Environment Variables

The project uses the following environment variables:

| Variable         | Purpose                           |
| ---------------- | --------------------------------- |
| `SECRET_KEY`     | Application/authentication secret |
| `GEMINI_API_KEY` | Google Gemini API authentication  |
| `GROQ_API_KEY`   | Groq API authentication           |

Example:

```env
SECRET_KEY=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

> **Security:** Never expose API keys or production secrets in source code or commit them to GitHub.

## Key Learning Outcomes

Building Orbit AI provided practical experience with:

* Full-stack web application architecture
* Frontend development with HTML, CSS, and JavaScript
* REST API development using FastAPI
* User authentication and protected endpoints
* CRUD-based task management
* Database integration
* LLM API integration
* AI chatbot development
* API key and environment-variable management
* Frontend-to-backend communication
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
* Improved AI context and task-aware responses

## Author

**Vishal Kumar**

Computer Science Student | Full-Stack & AI/ML Engineering
