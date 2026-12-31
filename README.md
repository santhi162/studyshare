# StudyShare – Frontend Starter

This is a beginner-friendly frontend foundation for the StudyShare B.Tech notes-sharing project.

## Technologies
- HTML
- CSS
- Vanilla JavaScript
- Browser localStorage for temporary preview-only demo behaviour

## Run locally
1. Extract the ZIP.
2. Open the `StudyShare` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser for a basic preview.

## Pages
- `index.html` – landing page
- `login.html` – student login preview
- `signup.html` – student registration preview
- `admin-login.html` – separate admin login screen
- `dashboard.html` – student dashboard
- `browse.html` – search and filter sample materials
- `upload.html` – PDF form validation preview
- `my-uploads.html` – upload listing placeholder
- `bookmarks.html` – bookmark preview
- `admin-dashboard.html` – admin dashboard preview

## Important: Firebase is not connected yet
This starter is a frontend preview. Student demo accounts and bookmarks use browser localStorage, sample notes are illustrative, and the upload form only validates a selected PDF. No real user authentication, cloud upload, cross-device sharing, or secure admin access is provided yet.

Next implementation stage:
1. Create a Firebase project.
2. Configure Firebase Authentication (Email/Password).
3. Add Firestore and Firebase Storage.
4. Add `firebase-config.js` with your own Firebase web app configuration.
5. Replace localStorage demo logic with Firebase calls.
6. Deploy Firestore and Storage security rules. Admin privileges should be assigned and verified securely (for example, Firebase custom claims set by a trusted Admin SDK environment), never by trusting a role field supplied by the browser.

Never put Firebase service-account private keys in frontend code.
