import {test,expect} from '@playwright/test';

test('Vikipedi üzerinde arama yapma testi', async ({page})=>{

    await page.goto('https://tr.wikipedia.org');

    await page.getByRole('searchbox', { name: 'Vikipedi üzerinde ara' }).fill('İzmir');

    await page.keyboard.press('Enter');

    await expect(page.getByRole('heading',{name:'İzmir', level:1})).toBeVisible();



});