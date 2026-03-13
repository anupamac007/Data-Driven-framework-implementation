const{expect}=require('@playwright/test')
exports.ProductPage=class ProductPage{

    constructor(page){

        this.page=page;

        //Locators
        this.product1='text=Samsung galaxy s6';
        this.addtocart='text=Add to cart';
    }
    //first method

    async SelectProduct(){
        await this.page.click(this.product1);
    }
    //Second method

    async AddProducttoCart(){
        await this.page.click(this.addtocart);
    }
}