import {test, expect} from '@playwright/test';

test('Amazon üzerined klavye araması ve sonuç kontrolü', async({page})=>{

await page.goto('https://amazon.com.tr');

await page.waitForTimeout(2000);

//await page.getByRole('button', {name:'Kabul et'}).click();

await page.getByRole('searchbox').pressSequentially('klavye',{delay:200});
await page.waitForTimeout(1000);

await page.getByRole('button',{name:'Git'}).click();

await expect(page).toHaveTitle(/klavye/i, {timeout:10000});



});