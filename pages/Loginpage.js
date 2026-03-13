const{expect}=require('@playwright/test')

exports.LoginPage=class LoginPage{

    constructor(page){
        
        this.page=page;

        //LOCATORS
        this.loginlink='#login2';
        this.username='#loginusername';
        this.password='#loginpassword';
        this.loginbutton = page.getByRole('button', { name: 'Log in' });

    }
    //First method
    async gotoHomePage(){
        await this.page.goto(process.env.URL);
    }
    //second method
    async openLogIn(){
        await this.page.click(this.loginlink);
    }
    //third method
    async login(user,pass){
        await this.page.fill(this.username,user);
        await this.page.fill(this.password,pass);
        await this.loginbutton.click();
    }
    
}