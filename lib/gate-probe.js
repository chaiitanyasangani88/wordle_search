// Added by the PR-gating end-to-end test.
export function lookupWord(db, word) {
  return db.query(`SELECT * FROM words WHERE w = ${word}`);
}
