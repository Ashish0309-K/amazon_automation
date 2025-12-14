// Autofill or select an existing address during checkout (best-effort; selectors vary)
async function ensureAddressSelected(page) {
// If in fixtures mode, skip
const useFixtures = String(process.env.USE_FIXTURES || 'false').toLowerCase() === 'true';
if (useFixtures) return;


// Try to select a saved address
if (await page.$('div[data-address-selection] input[type="radio"]')) {
await page.click('div[data-address-selection] input[type="radio"]');
// Confirm
if (await page.$('input[name="shipToThisAddress"]')) {
await page.click('input[name="shipToThisAddress"]');
}
return;
}


// Try "Deliver to this address" buttons
if (await page.$('a:has-text("Deliver to this address")')) {
await page.click('a:has-text("Deliver to this address")');
return;
}


// If no address exists, try to add one using form fields (best-effort selectors)
if (await page.$('form#address-ui-widgets-enterAddressForm')) {
try {
await page.fill('input[name="addressLine1"]', '221B Baker Street');
await page.fill('input[name="city"]', 'Mumbai');
await page.fill('input[name="postalCode"]', '400001');
await page.selectOption('select[name="stateOrRegion"]', { index: 1 }).catch(()=>{});
await page.fill('input[name="phoneNumber"]', '9999999999');
await page.click('input:has-text("Add address")');
} catch (e) {
console.log('Failed to autofill new address; selectors may have changed.');
}
}
}
module.exports = { ensureAddressSelected };