export class MultipleProductPage {
    constructor(page){
        this.page = page;
        this.addtocartbutton1 = page.locator('#add-to-cart-sauce-labs-bolt-t-shirt');
        this.addtocartbutton2 = page.locator('#add-to-cart-sauce-labs-fleece-jacket');
        this.cartlink = page.locator('.shopping_cart_link');
        this.checkout = page.locator('#checkout');
        this.titlename = page.locator('.title');
        this.firstname = page.locator('#first-name');
        this.lastname = page.locator('#last-name');
        this.postalcode = page.locator('#postal-code');
        this.continue = page.locator('#continue');
        this.finish = page.locator('#finish');
        this.completetitle = page.locator('.complete-header');
    }

    async multipleproduct(){
        await this.addtocartbutton1.click();
        await this.addtocartbutton2.click();
        await this.cartlink.click();
        await this.checkout.click();
        await this.titlename.waitFor();
        await this.firstname.fill('Ram');
        await this.lastname.fill('Doe');
        await this.postalcode.fill('12345');
        await this.continue.click();
        await this.finish.waitFor();
        await this.finish.click();
        const isCompleteTitleVisible = await this.completetitle.isVisible();
        console.log('Is the complete title visible?', isCompleteTitleVisible);
        console.log('Multiple products added to cart and checkout completed successfully');
    }
}