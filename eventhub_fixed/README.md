# EventHub — Event Management System

A React + Vite event management demo with JSON Server backend.

## Requirements
- Node.js (LTS recommended)
- npm

## Install dependencies
Open a terminal in this project folder and run:

```bash
npm install
```

## Run the backend
Open Terminal 1 in this folder:

```bash
npm run server
```

JSON Server runs at http://localhost:3000. Events are available at http://localhost:3000/events.
Keep this terminal open.

## Run the frontend
Open Terminal 2 in the same folder:

```bash
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production build check
```bash
npm run build
```

## Included features
- Home page and event listing
- Signup, login, logout
- Create, view, edit and delete events
- Search events by title, location or description
- Filter events by category
- Save and unsave events
- Saved events page

## Demo/security note
This is an educational demo. User records and demo passwords are stored in JSON Server, and the signed-in user and saved event IDs are stored in browser localStorage. Do not use real passwords or deploy this authentication approach as a production system. Add server-side authentication, password hashing and authorization before real-world use.
