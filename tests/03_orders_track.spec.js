const { test, expect } = require('@playwright/test');
const { loginIfNeeded } = require('./helpers/login');
const fs = require('fs');


// This test reads latest orders and extracts tracking status.
// If USE_FIXTURES=true it will read fixtures/orders.json instead of hitting Amazon.


test('read latest orders and extract tracking status', async ({ page }) => {
const useFixtures = String(process.env.USE_FIXTURES || 'false').toLowerCase() === 'true';
if (useFixtures) {
const data = JSON.parse(fs.readFileSync('./fixtures/orders.json', 'utf8'));
console.log('Fixture orders:', data.orders);
expect(data.orders.length).toBeGreaterThan(0);
return;
}


await loginIfNeeded(page);
await page.goto('https://www.amazon.in/gp/your-account/order-history');
await page.waitForLoadState('networkidle');


const firstOrder = page.locator('div.a-box-group, div.order').first();
await expect(firstOrder).toBeVisible();


const title = await firstOrder.locator('a').first().innerText().catch(()=>'(no title)');
const status = await firstOrder.locator('span.a-color-secondary.value, span.order-status').first().innerText().catch(()=>'(no status)');


console.log('Latest order title:', title);
console.log('Latest order status:', status);


const trackLink = await firstOrder.locator('a:has-text("Track package"), a:has-text("View package")').first().elementHandle();
if (trackLink) {
await firstOrder.locator('a:has-text("Track package"), a:has-text("View package")').first().click();
await page.waitForLoadState('networkidle');
const trackingSummary = await page.locator('div.trackingSummary, div#tracking-section, div#shipment-progress').first().innerText().catch(()=>null);
console.log('Tracking summary:', trackingSummary);
} else {
console.log('No tracking link visible for latest order.');
}


expect(title).toBeTruthy();
});