{
  "name": "demonmail",
  "version": "1.0.0",
  "private": true,
  "description": "Render-ready custom-domain mail service starter",
  "main": "server.js",
  "engines": {
    "node": ">=22"
  },
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "bcryptjs": "^3.0.2",
    "connect-pg-simple": "^10.0.0",
    "dotenv": "^17.2.1",
    "express": "^5.1.0",
    "express-rate-limit": "^8.0.1",
    "express-session": "^1.18.2",
    "helmet": "^8.1.0",
    "pg": "^8.16.3",
    "resend": "^6.0.1",
    "svix": "^1.69.0"
  }
}
