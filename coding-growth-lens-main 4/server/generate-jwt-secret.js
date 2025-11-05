#!/usr/bin/env node

/**
 * Generate a secure JWT secret for production use
 * Run: node generate-jwt-secret.js
 */

import crypto from 'crypto';

const secret = crypto.randomBytes(64).toString('hex');

console.log('\n🔐 Generated JWT Secret:\n');
console.log(secret);
console.log('\n📋 Copy this to your .env file:');
console.log(`JWT_SECRET=${secret}`);
console.log('\n⚠️  Keep this secret secure and never commit it to version control!\n');
