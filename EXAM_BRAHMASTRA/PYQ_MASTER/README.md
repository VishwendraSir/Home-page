# PYQ Brahmastra Master — Firebase Foundation

Brand: SCIENCE CENTRE LEARNING HUB — Guided by Vishwendra Sir  
Repository: VishwendraSir/Home-page  
Path: EXAM_BRAHMASTRA/PYQ_MASTER/

## Included in this foundation
- Responsive portal shell and bilingual Hindi/English display switch
- 17 subject categories and exam-family navigation
- Original starter MCQs, not official PYQs
- Practice with explanations and revision bookmarks
- Five-question timed demo mock test and local result history
- Bilingual question studio (Firebase editor role required)
- JSON structure validation preview (no upload)
- Firebase Authentication and Firestore connection scaffold
- Starter Firestore and Storage rules

## Firebase staging setup
1. Use a dedicated staging Firebase project.
2. Enable Email/Password Authentication.
3. Create Firestore and Storage.
4. Copy firebase-config.example.js to firebase-config.js and fill the Firebase Web App config.
5. Apply rules to staging only after review and emulator tests.
6. Assign custom role claims only with trusted Admin SDK code.
7. Serve this directory through HTTPS or localhost; ES modules do not run from file://.

## Security and scope
- firebase-config.js is intentionally not committed.
- Never put service-account keys in browser code.
- New users receive Student role; browser cannot grant elevated roles.
- Demo score is client-side. Production scoring must be implemented in trusted Cloud Functions.
- No production Firebase rules, data migration, hosting or main-branch changes were made.
- Official PYQ labels require evidence for exam, year, paper and source.

## Next phase
Trusted Cloud Functions, reviewer approval/version history, secure mock-test finalization, bulk import staging, duplicate checks, emulator security tests and staging deployment.
