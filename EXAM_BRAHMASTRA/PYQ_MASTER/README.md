# PYQ Brahmastra Master — Firebase Foundation

**Brand:** SCIENCE CENTRE LEARNING HUB — Guided by Vishwendra Sir  
**Repository:** VishwendraSir/Home-page  
**Path:** EXAM_BRAHMASTRA/PYQ_MASTER/  
**Build branch:** feature/pyq-brahmastra-master-firebase-2026-12-31

## Included in this foundation
- Responsive dashboard shell and Hindi/English language toggle
- 17 subject categories and exam-family navigation
- Five original bilingual practice MCQs (not official PYQs)
- Practice answers, explanations and revision bookmarks
- Five-question timed demo mock test and local result history
- Bilingual question authoring form; cloud save requires an editor role
- JSON structure/duplicate preview (does not upload)
- Firebase Authentication and Firestore connection scaffold
- Cloud Functions for student profile initialization, role grants and server-side mock-attempt finalization
- Firestore/Storage rules separating editorial questions, student-facing published records and private answer keys
- Isolated Firebase CLI configuration in firebase.pyq.json; root firebase.json is preserved

## Local preview
Serve this folder through HTTPS or localhost. ES module imports do not run from file://. Without firebase-config.js, the app runs in local preview mode and stores demo progress in browser localStorage.

## Firebase staging setup
1. Use a dedicated STAGING Firebase project. Enable Email/Password Authentication, Firestore and Storage.
2. Copy firebase-config.example.js to firebase-config.js and enter the Firebase Web App config. Do not commit firebase-config.js.
3. Install functions dependencies: npm --prefix EXAM_BRAHMASTRA/PYQ_MASTER/functions install.
4. Deploy only to the staging project after rule review: firebase --config firebase.pyq.json --project YOUR_STAGING_PROJECT_ID deploy --only functions,firestore:rules,storage.
5. Bootstrap the first super admin from a trusted local environment using GOOGLE_APPLICATION_CREDENTIALS and functions/bootstrap-admin.mjs.
6. Publish sanitized student-facing records in publishedQuestions; store correct answers separately in questionKeys. Never put answer keys in student-readable documents.
7. Create a published testBlueprints document with questionIds, marksPerCorrect and negativeMark before using the callable finalizer.

## Security and scope
- Firebase client config is public client configuration, not an admin secret. Never place service-account keys in browser code.
- New users receive Student role. Elevated roles are assigned only by trusted Admin SDK code.
- The current browser demo keeps mock-test scores local. The callable finalizer is backend groundwork; the browser does not yet create attempts or call it.
- The question studio writes draft records to the editorial questions collection. Student publishing workflow is not yet integrated end-to-end.
- Firestore/Storage rules have not been deployed. Run Firebase Emulator Suite security tests first.
- No production Firebase data migration, hosting deployment, or main-branch change has been made.
- Official PYQ labels require verified exam, year, paper and source evidence.

## Next development phase
Integrate the sanitized publishing workflow and secure attempt lifecycle in the client; add reviewer approval/version history, bulk import staging, duplicate checks, automated emulator tests, accessibility/mobile QA and staging deployment.
