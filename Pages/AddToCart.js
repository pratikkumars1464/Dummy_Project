export class AddToCartPage {
    constructor(page) {
        this.page = page;
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartLink = page.locator('.shopping_cart_link');
        this.checkout = page.locator('#checkout');
        this.titlename = page.locator('.title');
        this.firstname = page.locator('#first-name');
        this.lastname = page.locator('#last-name');
        this.postalcode = page.locator('#postal-code');
        this.continue = page.locator('#continue');
        this.finish = page.locator('#finish');
        this.backToProducts = page.locator('#back-to-products');
        this.completetitle = page.locator('.complete-header');
    }

    async addtocart() {
        await this.addToCartButton.click();
        await this.cartLink.click();
        await this.checkout.click();
        await this.titlename.waitFor();
        await this.firstname.fill('John');
        await this.lastname.fill('Doe');
        await this.postalcode.fill('12345');
        await this.continue.click();
        await this.finish.waitFor();
        await this.finish.click();
        const isCompleteTitleVisible = await this.completetitle.isVisible();
        console.log('Is the complete title visible?', isCompleteTitleVisible);
        await this.backToProducts.click();
        console.log('Product added to cart and checkout completed successfully');
    }
}