# BankAssist
Accessible multilingual banking guidance kiosk for walk-in customers, designed to reduce wrong-counter visits and confusing paperwork.

## Run locally
Node.js 18+ is required. No dependencies, accounts or environment secrets are needed.
```sh
npm start
# Open http://localhost:4173
npm test
```
The static files can also run on any static host. Do not publish this repository or deploy publicly before review.

## Features
- 15 banking services, English/Hindi/Marathi UI and service keyword matching.
- Explicit branch versus self-service choice; document checklist and step-by-step assistance.
- Example counter directions, clearly simulated wait estimates and sample tokens (no real queue reservation).
- Large-text and dark modes, keyboard navigation, optional device-native speech.
- Session reset, no personal account data collection or persistent query history.
- No payments, actual banking API, authentication, or live branch queue. Service information is illustrative and must be configured/validated by a bank before real deployment.

## Design rationale
AEIOU: Activities (wrong queues and forms), Environment (crowded branches, mobile kiosks and varied literacy), Interactions (repeated staff queries), Objects (forms, counters, chatbot, knowledge base), Users (walk-in customers, seniors and staff). The experience uses buttons as the primary input and optional text matching; it intentionally avoids unrestricted generative advice.

## Structure
- index.html: accessible entry point
- styles.css: responsive layouts and themes
- app.js: navigation, rendering, session state
- data.js: localized services, FAQs and deterministic matching
- server.js: dependency-free local HTTP server
- data.test.js: automated knowledge-base and matcher checks

## Audit reference
See AUDIT.md for observed prototype problems, corrections and limitations.
