# LeagueLine Lite

A web app for managing esports tournaments.

**Problem:** Tournament slots and team approvals are hard to track through chats and forms.

**Users:** Organizers, team managers and fans.

## Features
- Registration and login with three roles
- Create, edit and delete leagues
- Search, filter and bookmark leagues
- Team join requests with approve or reject
- Win/loss standings

## Stack
React, React Router, Axios, Tailwind CSS, Spring Boot (Java 21), Supabase PostgreSQL

## Team
Keith Charven Canada

## Setup
Requires Java 21, Node.js 22.12 or newer, and a Supabase project with the tables in docs/architecture.md.

1. Copy the backend lines of `.env.example` into `backend/.env` and fill them in.
2. Backend: `cd backend`, then `.\mvnw.cmd spring-boot:run`
3. Frontend: `cd frontend`, `npm install`, then `npm run dev`

Source code is in `backend/src` and `frontend/src`. Backend tests are in `backend/src/test`.

## Known limitations
Roles are not yet enforced by the backend, and passwords are not yet hashed.

## Task board
https://trello.com/b/LWrIWBmf/leagueline-an-esports-league-management-system
