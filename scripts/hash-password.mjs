// One-off script — generates the value for ADMIN_PASSWORD_HASH.
// Usage: node scripts/hash-password.mjs "your-chosen-password"

import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error("Usage: node scripts/hash-password.mjs <password>");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
console.log("\nAdd this to your .env.local / Vercel env vars:\n");
console.log(`ADMIN_PASSWORD_HASH="${hash}"`);
