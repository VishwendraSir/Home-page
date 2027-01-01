# Firebase setup — PYQ Brahmastra Master

Use a dedicated STAGING Firebase project first. Do not point this configuration at production.

1. Enable Firebase Authentication > Email/Password.
2. Create Firestore and Storage.
3. Copy firebase-config.example.js to firebase-config.js and enter the Firebase Web App config.
4. Install functions dependencies: npm --prefix EXAM_BRAHMASTRA/PYQ_MASTER/functions install.
5. Review the Firestore and Storage rules, then test them in Firebase Emulator Suite.
6. Deploy to staging only: firebase --config firebase.pyq.json --project YOUR_STAGING_PROJECT_ID deploy --only functions,firestore:rules,storage.
7. Bootstrap the first super_admin using GOOGLE_APPLICATION_CREDENTIALS and functions/bootstrap-admin.mjs. Keep service-account JSON outside this repository.
8. Publish sanitized student-facing records in publishedQuestions. Keep answer keys in questionKeys, which are server-only.
9. Create a published testBlueprints record with questionIds, marksPerCorrect and negativeMark before enabling the secure finalizer.

The current browser build intentionally keeps demo mock-test results local. It does not yet create in_progress attempts or call finalizeMockAttempt. This avoids writing an incompatible or client-trusted score to Firestore. The callable finalizer is backend groundwork for the next integration step.
