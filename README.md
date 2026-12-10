# Password Reset Flow (with Registration and Login)

A complete authentication flow: users register, log in, and can reset a forgotten password
through an emailed link that contains a random string and expires after 15 minutes.

## Tech Stack
- Front-end: React (Vite), React Router, Bootstrap, Bootstrap Icons, Google Font (Poppins)
- Back-end: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, Nodemailer / Brevo API

## Features
- Register with name, email and password (password is stored as a bcrypt hash)
- Login (returns a JWT) and a protected Dashboard page with Logout
- Forgot Password: checks that the user exists, generates a random string, stores it in the DB and emails a reset link
- Reset Password: verifies the random string and expiry, saves the new password and clears the string
- Expired or invalid links show an alert to the user

## How to test
1. Open the frontend URL and click **Register**. Create an account with an email you can open.
2. Log in with the same email and password. You will land on the Dashboard.
3. Log out, then on the Login page click **Forgot password?** and enter your email.
   - An email that is not registered shows a "User not found" error.
4. Open the email (check Spam) and click the link. It opens the reset form on the front-end.
5. Enter a new password. The link works only once and expires after 15 minutes.
6. Log in with the new password to confirm it was changed.

Note: the back-end runs on a free plan, so the first request after a period of inactivity can take up to a minute.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create a user |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/auth/me | Current user (needs Bearer token) |
| POST | /api/auth/forgot-password | Send reset link to email |
| GET | /api/auth/reset-password/:token | Verify random string |
| POST | /api/auth/reset-password/:token | Save new password |

## Run Locally
```bash
# server
cd server
npm install
cp .env.example .env     # fill in your values
npm run dev

# client (new terminal)
cd client
npm install
cp .env.example .env
npm run dev
```

## Environment Variables
Server: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `EMAIL_USER`, `BREVO_API_KEY` (production),
`EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_PASS` (local Gmail SMTP)
Client: `VITE_API_URL`

## Deployment
- Server: Render (Root Directory `server`, Build `npm install`, Start `npm start`)
- Client: Netlify (Base `client`, Build `npm run build`, Publish `client/dist`)
