# My Expense Tracker

A mobile-friendly expense tracker in plain HTML and JavaScript, with optional Firebase login and cloud saving.

## Features
- Add, edit and delete expenses; quick entry such as `250 lunch`, plus voice entry in supported browsers
- Month view, search, category totals and a monthly budget warning
- CSV download and WhatsApp sharing of the app link
- English, Telugu and Hindi (newer labels are English only)
- Optional email/password or mobile OTP login

**Live app:** https://iswaryagudi.github.io/expenses_tracker/

## Install on a phone
Open the live app in Chrome on Android, tap the three-dot menu, then **Install app** or **Add to Home screen**.

## Built with
HTML, CSS, JavaScript, Firebase Authentication, Cloud Firestore and GitHub Pages.

Without logging in, data stays in your browser only.

## Firebase setup
1. Create a project at console.firebase.google.com and add a Web app.
2. Copy `apiKey`, `authDomain`, `projectId` and `appId` into `firebase-config.js`.
3. Authentication > Sign-in method: enable Email/Password.
4. Authentication > Settings > Authorized domains: add your site's domain (for example `yourname.github.io`).
5. Firestore Database: create in production mode, paste `firestore.rules` into the Rules tab and publish.

### Mobile number login (optional, costs money)
1. Upgrade the project to the Blaze plan (needs a billing account). SMS is charged per message.
2. Enable the Phone sign-in method.
3. Authentication > Settings > SMS region policy: allow only the countries you need, such as India.
4. Set a budget alert in Google Cloud billing. An alert warns you but does not stop charges.
5. Set `phoneLogin: true` in `firebase-config.js`.

For testing, add a test phone number and code in the Phone provider settings; no SMS is sent.
Phone login may not work on `localhost`, so test on your hosted site.

## Deploy
Upload all files to your GitHub repository and turn on GitHub Pages.

## Test before sharing
- Two accounts cannot see each other's expenses.
- An expense added or edited on one device appears on another.

## Known limits
- Email and mobile logins create separate accounts with separate expenses.
- Logging in to an account that already has data replaces expenses saved only on this device. Download the CSV first.
- Logging out clears expenses from the device; log out only after you have been online.

## Privacy
With cloud saving, your Firebase project stores each user's email or mobile number, expenses and budget. Tell users this, and delete their data if they ask (in both Authentication and Firestore). Never upload a service account key.
