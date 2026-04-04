# Skillzilla – Peer-to-Peer Skill Exchange Platform

**Skillzilla** is a trustworthy online ecosystem designed to allow users to connect and interchange skills directly. Whether you are a student, hobbyist, freelancer, or a life-long learner, this platform enables you to teach what you know and learn what you don't through a seamless peer-to-peer interface.

Visit here for live demo: `https://skillzilla-zt8p.vercel.app/`

## Quickstart

You can run the project in two ways:

1. **Docker Compose** – fully reproducible setup
2. **Local Python development** – for development and debugging

---

## Option 1: Run with Docker Compose

### Prerequisites

- Docker
- Docker Compose

### Start the application

From the project root:

````bash
docker-compose up --build
````
- Home: `http://localhost:3000`
---
## Option 2: Local python development

### Prerequisites
- Node.js (v18+ recommended)
- npm

1. Install dependencies

```bash
npm install
````

2. Run the server (development):

```bash
npm run dev
```

4. Open the app in your browser:

- Home: `http://localhost:3000`

---

## Features

- User Registration & Login
- Secure password hashing (CryptoJS)
- User profiles (skills offered & skills to learn)
- User directory browsing and filtering
- Chat system between users
- Inbox with unread message indicator
- Profile deletion
- Responsive UI using Tailwind CSS

### Core Functionality

- Users create profiles with skills they offer and want to learn.
- Users browse other profiles and connect.
- Chat system enables communication between users.
- Inbox system groups conversations and shows unread messages.
- Users can manage and delete their profiles.

---

## Architecture

The application follows a component-based architecture:

- **Frontend**: Next.js (React) handles UI and client-side logic
- **Backend**: Supabase provides database and API functionality
- **Database**: PostgreSQL (managed by Supabase)
- **Deployment**: Vercel hosts the frontend

**Flow:**
User → Browser → Frontend (Next.js) → Supabase → Database

---

## Security

- Passwords are hashed using SHA-256 (CryptoJS).
- Sensitive data is not stored in plain text.
- Environment variables are used for API keys.

---

## Technical Limitations

- Session management uses browser storage instead of secure token-based authentication
- Messaging is not fully real-time (uses polling)
- Scheduling and token-based exchange features are not yet implemented
- No automated unit or integration testing

---

## Future Improvements

- Real-time chat using WebSockets
- Scheduling system for sessions
- Feedback and rating system
- Token-based skill exchange
- Enhanced authentication and session management

---

## Project Structure

skillzilla/

├── app/                # Next.js pages (login, users, chat, etc.)
├── lib/                # Supabase configuration
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── README.md

---

## Environment Variables

Create a .env file in the root:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

© Skillzilla
