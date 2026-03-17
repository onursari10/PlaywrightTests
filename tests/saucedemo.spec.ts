import { test, expect, Page,Locator } from '@playwright/test';

class LoginPage {
    readonly page:Page;
    readonly usernameKutusu:Locator;
    readonly passwordKutusu:Locator;
    readonly loginButonu:Locator;
    readonly hataMesaji:Locator;

    constructor(page:Page){
        this.page = page;
        this.usernameKutusu = page.locator('[data-test="username"]');
        this.passwordKutusu = page.locator('[data-test="password"]');
        this.loginButonu = page.locator('[data-test="login-button"]');
        this.hataMesaji = page.locator('[data-test="error"]');
    }
}


const hataliKullanicilar = [
    {
        testAdi: 'Sistemde kayıtlı olmayan kullanıcı ile giriş denemesi',
        kullaniciAdi: 'olmayan_adam',
        sifre:'sifre123',
        beklenenHata: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        testAdi:'Sistemden banlanmış(kilitli) kullanıcı ile giriş',
        kullaniciAdi:'locked_out_user',
        sifre:'secret_sauce',
        beklenenHata:'Epic sadface: Sorry, this user has been locked out.'
    }

];



test.beforeEach(async ({page})=> {
await page.goto('https://www.saucedemo.com/');

});

test('Kullanici basariyla giris yapip sepete urun ekleyebilmeli', async ({ page }) => {

const loginpage= new LoginPage(page);


  await loginpage.usernameKutusu.fill('standard_user');

  await loginpage.passwordKutusu.fill('secret_sauce');

  await loginpage.loginButonu.click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.locator('[data-test="shopping-cart-link"]').click();
  
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

});

/*test('Kullanıcı yanlış şifre ile giriş yapmamalı ve hata mesajı görmeli',async({page}) => {

const loginPage = new LoginPage(page);


await loginPage.usernameKutusu.fill('standard_user');

await loginPage.passwordKutusu.fill('Fake_Pass123');

await loginPage.loginButonu.click();

await expect(loginPage.hataMesaji).toHaveText('Epic sadface: Username and password do not match any user in this service');
});
*/

for(const kullanici of hataliKullanicilar) {

    test(kullanici.testAdi, async ({page})=> {

        const loginPage = new LoginPage(page);

        await loginPage.usernameKutusu.fill(kullanici.kullaniciAdi);

        await loginPage.passwordKutusu.fill(kullanici.sifre);

        await loginPage.loginButonu.click();

        await expect(loginPage.hataMesaji).toHaveText(kullanici.beklenenHata);


    });



}