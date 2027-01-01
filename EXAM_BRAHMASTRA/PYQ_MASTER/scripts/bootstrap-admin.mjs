// Run only in a trusted local admin environment.
// Keep the service-account JSON outside this repository.
// Set GOOGLE_APPLICATION_CREDENTIALS before running this script.
// Usage: node EXAM_BRAHMASTRA/PYQ_MASTER/scripts/bootstrap-admin.mjs USER_UID
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
const uid = process.argv[2];
if (!uid) throw new Error("Usage: node bootstrap-admin.mjs USER_UID");
initializeApp({ credential: applicationDefault() });
await getAuth().setCustomUserClaims(uid, { role: "super_admin" });
console.log("Super-admin role assigned to UID:", uid);
console.log("Sign out and sign in again to refresh the ID token.");
