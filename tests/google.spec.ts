import {test,expect} from '@playwright/test';

test('Google sayfasının açıldığını kontrol et', async ({page})=> {

await page.goto('https://www.google.com');

await expect(page).toHaveTitle(/Google/);


})