const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onUserCreated } = require("firebase-functions/v2/identity");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();

exports.initializeStudentProfile = onUserCreated(async (event) => {
  const user = event.data;
  await admin.auth().setCustomUserClaims(user.uid, { role: "student" });
  await db.doc("users/" + user.uid).set({
    displayName: user.displayName || "",
    email: user.email || "",
    role: "student",
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
});

exports.grantUserRole = onCall(async (request) => {
  if (!request.auth || request.auth.token.role !== "super_admin") {
    throw new HttpsError("permission-denied", "Only a super admin can grant roles.");
  }
  const uid = String(request.data?.uid || "");
  const role = String(request.data?.role || "");
  const allowed = ["student", "content_admin", "reviewer", "super_admin"];
  if (!uid || !allowed.includes(role)) throw new HttpsError("invalid-argument", "Valid uid and role are required.");
  await admin.auth().setCustomUserClaims(uid, { role });
  await db.doc("users/" + uid).set({ role, roleUpdatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
  await db.collection("auditLogs").add({
    action: "role_granted", targetUid: uid, role,
    actorUid: request.auth.uid, createdAt: admin.firestore.FieldValue.serverTimestamp()
  });
  return { ok: true, uid, role };
});

exports.finalizeMockAttempt = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in first.");
  const attemptId = String(request.data?.attemptId || "");
  const submittedAnswers = request.data?.answers || {};
  if (!attemptId || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new HttpsError("invalid-argument", "attemptId and answers are required.");
  }
  const attemptRef = db.doc("testAttempts/" + attemptId);
  const attemptSnap = await attemptRef.get();
  if (!attemptSnap.exists) throw new HttpsError("not-found", "Attempt not found.");
  const attempt = attemptSnap.data();
  if (attempt.uid !== request.auth.uid) throw new HttpsError("permission-denied", "This attempt belongs to another user.");
  if (attempt.status !== "in_progress") throw new HttpsError("failed-precondition", "Attempt is not open.");
  const blueprintSnap = await db.doc("testBlueprints/" + attempt.blueprintId).get();
  if (!blueprintSnap.exists || blueprintSnap.data().status !== "published") {
    throw new HttpsError("failed-precondition", "Published test blueprint not found.");
  }
  const blueprint = blueprintSnap.data();
  const ids = Array.isArray(blueprint.questionIds) ? blueprint.questionIds : [];
  if (!ids.length || ids.length > 300) throw new HttpsError("failed-precondition", "Blueprint question list is invalid.");
  const keyRefs = ids.map(id => db.doc("questionKeys/" + id));
  const keySnaps = await db.getAll(...keyRefs);
  let correct = 0, wrong = 0, skipped = 0;
  for (let i = 0; i < ids.length; i++) {
    const snap = keySnaps[i];
    if (!snap.exists) throw new HttpsError("failed-precondition", "Missing answer key for " + ids[i]);
    const selected = submittedAnswers[ids[i]];
    if (!selected) skipped++;
    else if (selected === snap.data().correctOptionId) correct++;
    else wrong++;
  }
  const marks = Number(blueprint.marksPerCorrect ?? 1);
  const negative = Number(blueprint.negativeMark ?? 0);
  const score = correct * marks - wrong * negative;
  const result = {
    status: "finalized", correctCount: correct, wrongCount: wrong, skippedCount: skipped,
    totalQuestions: ids.length, score, accuracy: Math.round((correct / ids.length) * 100),
    finalizedAt: admin.firestore.FieldValue.serverTimestamp()
  };
  await db.runTransaction(async tx => {
    const fresh = await tx.get(attemptRef);
    if (!fresh.exists || fresh.data().uid !== request.auth.uid || fresh.data().status !== "in_progress") {
      throw new HttpsError("failed-precondition", "Attempt was already finalized or changed.");
    }
    tx.update(attemptRef, result);
  });
  return { attemptId, ...result, finalizedAt: new Date().toISOString() };
});
