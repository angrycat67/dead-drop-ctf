#!/usr/bin/env node
/**
 * Generate a bcrypt hash for the admin password.
 * Usage: node scripts/hash-password.js "your-password-here"
 */

const bcrypt = require('bcryptjs');

const password = process.argv[2];

if (!password) {
  console.error('❌ Error: Please provide a password as an argument');
  console.error('Usage: node scripts/hash-password.js "your-password-here"');
  process.exit(1);
}

// Generate hash with cost factor 10 (same as in the login action)
const hash = bcrypt.hashSync(password, 10);

console.log('\n✅ Bcrypt hash generated successfully!\n');
console.log('Add this to your Vercel environment variables:');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`\nHash length: ${hash.length} characters (should be 60)`);

// Verify the hash works
const isValid = bcrypt.compareSync(password, hash);
console.log(`Verification test: ${isValid ? '✅ PASS' : '❌ FAIL'}`);

if (!isValid) {
  console.error('\n⚠️  WARNING: Hash verification failed! Something went wrong.');
  process.exit(1);
}

console.log('\n📋 Next steps:');
console.log('1. Copy the ADMIN_PASSWORD_HASH line above');
console.log('2. Go to your Vercel project settings → Environment Variables');
console.log('3. Add or update ADMIN_PASSWORD_HASH with the value above');
console.log('4. Make sure to apply it to Production, Preview, and Development');
console.log('5. Redeploy your application\n');
