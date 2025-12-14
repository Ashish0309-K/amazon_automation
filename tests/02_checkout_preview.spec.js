const { test, expect } = require('@playwright/test');
const { loginIfNeeded } = require('./helpers/login');
const { ensureAddressSelected } = require('./helpers/address');


// This test proceeds through the checkout flow but stops before placing an order
// to avoid making real purchases


test('proceed to checkout and reach payment page (do not place order)', async ({ page }) => {
await loginIfNeeded(page);
const useFixtures = String(process.env.USE_FIXTURES || 'false').toLowerCase() === 'true';
if (useFixtures) {
test.info().annotations.push({ type: 'note', description: 'Fixtures mode — skipping live checkout' });
return;
}


await page.goto('https://www.amazon.in/gp/cart/view.html');
const checkoutBtn = await page.$('input[name="proceedToRetailCheckout"], input#submit.checkout, a#sc-buy-box-ptc-button');
if (checkoutBtn) await checkoutBtn.click();
await page.waitForLoadState('networkidle');


// Ensure address selected or add one
await ensureAddressSelected(page);


// Continue to delivery/payment
if (await page.$('input[name="useSelectedAddress"][type="submit"]')) {
await page.click('input[name="useSelectedAddress"][type="submit"]');
}


await page.waitForLoadState('networkidle');
const onPayment = await page.$('text=Select a payment method') || await page.$('input[name="placeYourOrder1"]') || await page.$('div.payment-method');
expect(onPayment).toBeTruthy();
});