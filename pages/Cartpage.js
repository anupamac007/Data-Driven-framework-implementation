const{expect}=require('@playwright/test')

exports.CartPage=class CartPage{
     
    constructor(page){

        this.page=page;

        //locators
        this.cartlink = page.locator('#cartur');
        this.cartedproduct = page.locator('td:has-text("Samsung galaxy s6")');

    }
    //first method
    
    async OpenCart(){
        await this.cartlink.click();

    }
    //second method

    async validateproduct(){
       await expect(this.cartedproduct).toBeVisible();

    }
}