# Email Notifications Implementation — TODO

## Steps

- [x] 1. Read and understand codebase (auth, payment controllers, models)
- [x] 2. Install `nodemailer` in backend
- [x] 3. Create `backend/utils/emailService.js` — reusable email utility
- [x] 4. Update `backend/controllers/authController.js` — send registration email
- [x] 5. Update `backend/controllers/paymentController.js` — send payment confirmation email
- [x] 6. Create `backend/.env.example` — document required env vars
- [x] 7. Update `backend/package.json` — add nodemailer dependency
- [x] 8. Verify implementation (code review)

## Environment Variables Required

Add these to your `backend/.env` file:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM="Garage Pro <your-email@gmail.com>"
```

## How It Works

| Action | Email Triggered |
|--------|-----------------|
| **User Registration** (`POST /api/auth/register`) | Sends welcome email to the registered user with their name, email, and role |
| **Payment Created** (`POST /api/payments`) | Sends payment confirmation email to the customer with amount, method, status, and date |

Both emails are sent **non-blocking** — if email fails, the API request still succeeds and logs the error to the console.

