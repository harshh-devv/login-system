# Auth App (Node.js + Express)

Simple Register → Login → Secured page flow with attractive frontend.

## Setup
1) Install Node.js (https://nodejs.org/)
2) In terminal, run:
```bash
npm init -y
npm install express express-session body-parser
```
3) Start:
```bash
node server.js
```
4) Open http://localhost:3000

## Structure
```
auth-app/
├── server.js
├── public/
│   └── style.css
└── views/
    ├── login.html
    ├── register.html
    └── secured.html
```
