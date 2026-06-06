export class RemoveProductCartPage {

    constructor(page){
        this.page = page;
        this.addtocartbutton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartlink = page.locator('.shopping_cart_link');
        this.removebutton = page.locator('#remove-sauce-labs-backpack');
        this.continueShopping = page.locator('#continue-shopping');
    }

    async removeproductcart(){
        await this.addtocartbutton.click();
        await this.cartlink.click();
        await this.removebutton.click();
        const isRemoveButtonVisible = await this.removebutton.isVisible();
        console.log('Is the remove button visible?', isRemoveButtonVisible);
        await this.continueShopping.click();
        console.log('Product removed from cart successfully');
    }

}