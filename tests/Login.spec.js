const {test}=require('@playwright/test')
const {Loginpage, LoginPage}=require('../pages/Loginpage')
const users=require('../test-data/userdata.json')

for(const user of users.users){

test(`Login test for demoblaze ${user.username}`, async ({ page }) => {
    const loginobj=new LoginPage(page);//creating object

    await loginobj.gotoHomePage();
    await loginobj.openLogIn();
    await loginobj.login(user.username,user.password)

})
}