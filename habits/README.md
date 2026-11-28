# Daily Habits

A habit tracker that runs entirely in your browser, with reminders. No server and no account. Your data stays on your device.

## Features
- Daily or custom-day habits with an optional reminder time
- Check habits off for today or earlier in the week
- Streaks, best streaks, 30-day completion and a 12-week consistency map
- Reminder notifications with a "Mark done" button
- Backup and restore by copy and paste
- Installable on your phone and works offline

## How reminders work
Reminders use the browser Notification API and a service worker, so there is no server to run.

- They fire at your chosen time while the app is open or still running in the background.
- If the phone had the app closed at the reminder time, the reminder appears the next time you open the app.
- To get them at an exact time with the app fully closed, you need a push server (for example Firebase Cloud Messaging or OneSignal). That is a possible next step.

### Turn reminders on
1. Host the app over https (see below) and open the link on your phone.
2. Install it: **Add to Home Screen** (iPhone, iOS 16.4 or later, this step is required for notifications) or **Install app** (Android Chrome).
3. Open the installed app, go to **Settings > Enable reminders** and allow notifications.

## Data storage
Habits and check-ins are saved in `localStorage`. Clearing browser data erases them, so use **Settings > Create backup** now and then.

## Run locally
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000. Notifications and install need https or localhost.

## Host free on GitHub Pages
```bash
git init
git add .
git commit -m "Daily Habits"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/daily-habits.git
git push -u origin main
```
Then open **Settings > Pages**, choose **Deploy from a branch**, `main`, `/ (root)`, and save. Your app will be live at `https://YOUR-USERNAME.github.io/daily-habits/`.
