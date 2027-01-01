// Trusted local bootstrap only. Keep service-account JSON outside this repository.
// Run after npm install inside EXAM_BRAHMASTRA/PYQ_MASTER/functions.
// GOOGLE_APPLICATION_CREDENTIALS=/secure/path/service-account.json node EXAM_BRAHMASTRA/PYQ_MASTER/functions/bootstrap-admin.mjs USER_UID
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
const uid = process.argv[2];
if (!uid) throw new Error("Usage: bootstrap-admin.mjs USER_UID");
initializeApp({ credential: applicationDefault() });
await getAuth().setCustomUserClaims(uid, { role: "super_admin" });
console.log("Super-admin role assigned to UID:", uid);
console.log("Sign out and sign in again to refresh the user's ID token.");
