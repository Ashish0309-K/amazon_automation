const { test, expect } = require('@playwright/test');
const { loginIfNeeded } = require('./helpers/login');


test('search product and add to cart', async ({ page }) => {
await loginIfNeeded(page);
const useFixtures = String(process.env.USE_FIXTURES || 'false').toLowerCase() === 'true';
if (useFixtures) {
test.info().annotations.push({ type: 'note', description: 'Fixtures mode — skipping live add-to-cart' });
return;
}


const query = 'wireless mouse';
await page.goto('https://www.amazon.in/');
await page.fill('input#twotabsearchtextbox', query);
await page.press('input#twotabsearchtextbox', 'Enter');
await page.waitForLoadState('networkidle');


const firstProduct = await page.locator('div.s-main-slot >> article').first();
await expect(firstProduct).toBeVisible();
await firstProduct.locator('a').first().click();


const pages = page.context().pages();
const productPage = pages[pages.length - 1];
await productPage.waitForLoadState('domcontentloaded');


if (await productPage.$('input#add-to-cart-button')) {
await productPage.click('input#add-to-cart-button');
} else if (await productPage.$('button#add-to-cart-button')) {
await productPage.click('button#add-to-cart-button');
} else {
await productPage.click('text=/Add to Cart/i');
}


await productPage.waitForTimeout(2000);
await productPage.click('a#nav-cart');
await expect(productPage.locator('div.sc-list-body')).toBeVisible();
const items = await productPage.locator('div.sc-list-item').count();
expect(items).toBeGreaterThan(0);
});