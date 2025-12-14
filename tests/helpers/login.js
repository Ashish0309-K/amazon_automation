const { expect } = require('@playwright/test');
const dotenv = require('dotenv');
dotenv.config();


async function loginIfNeeded(page) {
const email = process.env.AMZ_EMAIL;
const pass = process.env.AMZ_PASS;
const useFixtures = String(process.env.USE_FIXTURES || 'false').toLowerCase() === 'true';
if (useFixtures) {
console.log('Running in fixtures mode — skipping real login');
return;
}
if (!email || !pass) throw new Error('Set AMZ_EMAIL and AMZ_PASS in .env');


await page.goto('https://www.amazon.in/');
await page.click('a#nav-link-accountList');


// If already signed in, a greeting usually appears
if (await page.$('text=Hello,')) return;


await page.fill('input#ap_email', email);
await page.click('input#continue');
await page.fill('input#ap_password', pass);
await page.click('input#signInSubmit');


// Basic 2FA handling: wait for 2FA field and pause for manual entry
if (await page.$('input#auth-mfa-otpcode') || await page.$('input[name="otpCode"]')) {
console.log('2FA detected. Please complete 2FA manually in the browser window within 120s.');
await page.waitForTimeout(120_000);
}


// Dismiss any common popups
const dismiss = await page.$('button#glowDoneButton, button[aria-label="Close"]');
if (dismiss) await dismiss.click().catch(() => {});
}
module.exports = { loginIfNeeded };