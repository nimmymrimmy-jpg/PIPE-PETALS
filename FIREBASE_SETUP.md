# PIPE PETALS Firebase setup

The storefront now includes customer sign-in UI (email/password and phone OTP) and a separate admin sign-in path. Authentication stays disabled until the Firebase web-app config is added.

## 1. Create the Firebase project
- Open https://console.firebase.google.com/
- Create project: PIPE PETALS
- Choose the **Spark (no-cost)** plan.
- In Project Overview, click the Web app icon (</>) and register app nickname `PIPE PETALS Website`.
- Copy the Firebase config values into `firebase-config.js`.

## 2. Enable sign-in providers
Firebase Console → Build → Authentication → Get started:
- Enable Email/Password.
- Enable Phone.
Phone OTP SMS may have usage limits or charges depending on current Firebase pricing and region.

## 3. Create Firestore
Build → Firestore Database → Create database. Start in production mode.
Publish the contents of `firestore.rules` from the Firestore Rules tab.

## 4. Create the first admin safely
- Register the admin email through the website's email sign-up once.
- In Firestore Data, open collection `users`, find that user's UID document.
- Add field `role` (string) = `admin`.
- Do not let customers choose or edit their own role. The rules prevent that.
- Admin then signs in using the Admin tab.

## 5. Publish
Commit and push all files to the GitHub `main` branch. GitHub Pages will redeploy automatically if Pages is enabled for `main / (root)`.
