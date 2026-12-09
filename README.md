# Password Reset Flow

A password reset flow with email verification. A user enters their email, receives a link
containing a random string, and can set a new password only while the link is valid.

## Tech Stack
- Front-end: React (Vite), Bootstrap, Bootstrap Icons, Google Font (Poppins)
- Back-end: Node.js, Express, Mongoose (MongoDB Atlas), Nodemailer, bcryptjs

## Flow
1. User enters email on the Forgot Password page.
2. Server checks if the user exists. If not, an error message is returned.
3. If found, a random string is generated, stored in the DB with an expiry (15 minutes) and emailed as a link.
4. When the link is opened, the random string is sent to the server and verified.
5. If it matches and has not expired, the reset form is shown. Otherwise an error/alert is shown.
6. On submit, the new password is hashed and saved, and the random string is cleared.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create a test user |
| POST | /api/auth/login | Login (verify the new password) |
| POST | /api/auth/forgot-password | Send reset link to email |
| GET | /api/auth/reset-password/:token | Verify random string |
| POST | /api/auth/reset-password/:token | Save new password |

## Run Locally
### Server
```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm run dev
```
### Client
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## Deployment
- Server: Render (Root Directory `server`, Build `npm install`, Start `npm start`)
- Client: Netlify (Base `client`, Build `npm run build`, Publish `client/dist`)

## Environment Variables
Server: `PORT`, `MONGO_URI`, `CLIENT_URL`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`
Client: `VITE_API_URL`
