# Crud Operations Website

This project contains a full website with login, signup, and a PostgreSQL database backend.

Database connection URL:

`postgresql://postgres.qgmvwejniwmsznxlivib:FviPQ2wy61NpSZnq@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres`

## Run the site

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000` in your browser.

## Features

- Login and signup pages with animation and modern styling
- PostgreSQL database for user registration
- Express.js backend with session support
- Dashboard page after successful login

## Configuration

The server uses the PostgreSQL URL from the `DATABASE_URL` environment variable if available. Otherwise it falls back to the provided Supabase connection string.
