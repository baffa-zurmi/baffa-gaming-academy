BAFFA GAMING AND ACADEMY — MORE GAMES + FIREBASE DATA SAVE

Website files: index.html, dashboard.html, css/, js/, images/, netlify.toml
Added games: Number Ninja, Word Scramble, Quick Quiz, Color Focus.

Student progress and comments now use Firebase Firestore directly (no missing /api endpoints). Student progress is stored in a private document per Firebase UID. Comments are shared among signed-in students; users can delete their own comments.

IMPORTANT SETUP:
1. In Firebase Console, open the baffa-gaming project.
2. Open Firestore Database and create the database if it does not exist.
3. In Firestore > Rules, paste the contents of FIRESTORE_RULES.txt and click Publish.
4. Ensure Firebase Authentication Email/Password sign-in is enabled.
5. Test login, completing a lesson, playing a game, posting a comment, and deleting your own comment.
6. Upload the site files when Netlify publishing is available. Netlify is currently reporting credits exhausted, so this ZIP is prepared but not deployed.

Firebase web config is public by design; security is enforced by Auth and Firestore Rules. Never put a Firebase Admin private key or service account file in this website ZIP.
