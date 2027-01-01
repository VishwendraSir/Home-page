# Firebase setup — PYQ Brahmastra Master

Use a dedicated STAGING Firebase project first.

1. Enable Firebase Authentication > Email/Password.
2. Create Firestore and Storage.
3. Install Firebase CLI and run npm install inside functions/.
4. Copy firebase-config.example.js to firebase-config.js and enter the web app config.
5. Deploy functions to staging with Firebase CLI.
6. Apply firestore.rules and storage.rules only to staging after Emulator Suite review.
7. Bootstrap the first super_admin from a trusted local Admin SDK environment; never from the browser.
8. Publish question display records in publishedQuestions and store correct answers separately in questionKeys. Do not copy answer keys into student-readable documents.
9. Create a testBlueprints document with status=published, questionIds, marksPerCorrect and negativeMark before enabling finalization.

The current browser build intentionally keeps demo mock-test results local. It does not yet create in_progress attempts or call finalizeMockAttempt. This avoids sending an incompatible or client-trusted score into Firestore. The callable finalizer is a backend foundation for the next integration step.
