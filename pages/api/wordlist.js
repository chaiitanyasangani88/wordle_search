import { execSync } from 'child_process';

// GET /api/wordlist?pattern=...
// Same shape of flaw as the sama-website probe: user input reaches a shell.
// This repo has PR scanning switched OFF, so nothing should be reported.
export default function handler(req, res) {
  const pattern = req.query.pattern || '';
  const out = execSync(`grep -i "${pattern}" ./public/words.txt`).toString();
  res.status(200).json({ pattern, matches: out.split('\n') });
}
