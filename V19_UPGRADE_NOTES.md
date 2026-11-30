# Wonder World V19 Audit Fixes

## Snapshot and branch safety
- Pre-upgrade snapshot: `backup/pre-v19-2026-12-01`
- Working branch: `v19-audit-fixes`
- Production branch `main` was not modified.

## Changes in this milestone
1. Root Firestore rules now allow public reads for site-control documents and verified-admin writes for `siteControl`, `sitePages`, and `siteModules`.
2. Admin role documents are readable only by their owner and cannot be created or changed from client code.
3. User learning data remains private to the signed-in UID.
4. Wonder World V18 now has an explicit Firebase Email/Password sign-in, account creation, manual cloud upload/restore, and opt-in auto-sync. A local snapshot is saved before cloud restore.
5. Wonder World V18 now registers a service worker and uses a static web manifest. Previously requested assets can be cached; first-time external resources still need an online visit.
6. Manushree Wonder World no longer accepts a browser-side passcode hash. Admin operations require Firebase Authentication plus `/admins/{uid}` with `{ role: "admin" }`. Admin-created announcements are stored in the protected `manushreeAdminItems` collection.

## Required Firebase Console setup before live use
1. In Authentication, enable Email/Password sign-in.
2. Create the owner account(s) in Firebase Authentication.
3. In Firestore, create one document at `admins/OWNER_UID` for each authorized owner, with field `role` = `admin`. Copy the exact Firebase Authentication UID. Do not let public clients write this collection.
4. Publish the repository's root `firestore.rules` to the intended Firebase project.
5. Add `vishwendrasir.github.io` to Firebase Authentication authorized domains if it is not already present.

## Validation notes
- Source checks can verify the committed files and syntax structure, but cannot prove the deployed Firebase project's active rules, enabled providers, authorized domains, or real device/browser runtime.
- Cloud sync is opt-in: users sign in, then choose Upload this device or Load cloud backup. Auto-sync begins only after that choice.
- The service worker caches the app shell and assets as they are requested. A first offline launch before the first online visit cannot cache external CDN resources.
