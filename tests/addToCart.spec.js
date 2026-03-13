const {test}=require('@playwright/test')
//importing all the pages
const{loginpage, LoginPage}=require('../pages/Loginpage')
const{ProductPage}=require('../pages/ProductPage')
const{Cartpage, CartPage}=require('../pages/Cartpage')

test('Add product to cart', async ({page}) => {

    const loginob=new LoginPage(page);//creating object for LoginPage class
    const productobj=new ProductPage(page);//creating object for ProductPage class
    const cartobj=new CartPage(page);//creating object for CartPAge class

    await loginob.gotoHomePage();//calling methods by obj
    await loginob.openLogIn();
    await loginob.login('pavanol','test@123');

    await productobj.SelectProduct();//calling methods
    await productobj.AddProducttoCart();
    
    page.on('dialog',dialog=> dialog.accept());//dialog handler to handle alert
    
    await cartobj.OpenCart();
    await cartobj.validateproduct();







})

