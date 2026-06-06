export class Logoutpage{

    constructor (page){
        this.page = page;
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async logout(){
        await this.menuButton.click();
        await this.logoutLink.click();
        console.log('User logged out successfully');
    }
}