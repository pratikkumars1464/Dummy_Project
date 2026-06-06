import {test, expect} from '@playwright/test';
import {LoginPage} from '../Pages/login.js';
import {AddToCartPage} from '../Pages/AddToCart.js';
import {RemoveProductCartPage} from '../Pages/RemoveProductCart.js';
import {MultipleProductPage} from '../Pages/MultipleProduct.js';
import {Logoutpage} from '../Pages/logoff.js';

test.describe('Test run', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('login test run a test', async ({ page }) => {

        // await page.goto('https://www.saucedemo.com/');

        const loginPage = new LoginPage(page);
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.title')).toHaveText('Products');
        await page.waitForTimeout(2000);

        const addToCartPage = new AddToCartPage(page);
        await addToCartPage.addtocart();
        await page.waitForTimeout(2000);

        const removeProductCartPage = new RemoveProductCartPage(page);
        await removeProductCartPage.removeproductcart();
        await page.waitForTimeout(2000);

        const multipleProductPage = new MultipleProductPage(page);
        await multipleProductPage.multipleproduct();
        await page.waitForTimeout(2000);

        const logout = new Logoutpage(page);
        await logout.logout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        console.log('Logout successful');
    });

});