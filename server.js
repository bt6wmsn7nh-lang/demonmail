services:
  - type: web
    name: demonmail
    runtime: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    healthCheckPath: /health
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: demonmail-db
          property: connectionString
      - key: SESSION_SECRET
        generateValue: true
      - key: MAIL_DOMAIN
        value: demonmail.com
      - key: RESEND_API_KEY
        sync: false
      - key: RESEND_WEBHOOK_SECRET
        sync: false
      - key: NODE_ENV
        value: production

databases:
  - name: demonmail-db
    plan: free
