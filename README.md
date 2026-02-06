# ICE — In Case of Emergency

A demonstration-grade MVP of a mobile-first emergency response web application. Built per the PRD and PRD Rules.

## Features

- **Auth**: Signup (username/email + password) and login
- **KYC**: Mandatory verification form before emergency use
- **Emergency trigger**: Press-and-slide button with 5-second cancel window
- **Emergency types**: Police, Fire, Medical, General Distress
- **Simulated MARS**: Client-side state progression (PENDING → RECEIVED → DISPATCHED → CLOSED)
- **Status timeline**: Real-time updates for emergency status

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Netlify

```bash
npm run build
```

Deploy the `dist` folder. A `netlify.toml` is included for build configuration.

## Disclaimer

This is a demonstration environment. No real emergency services are contacted.
