import { Given, When, Then } from '@cucumber/cucumber';
import{LoginPage} from '../../pages/loginpage.js';


let loginpages;

Given('navigate to blaze app',async function () {
        loginpages = new LoginPage(this.page);
        await loginpages.navigate();   
         });

When('click and enter username and password',async function () {
           await loginpages.click();
           await loginpages.login("Mohan@27121999","Mohan@1999");
         });
         
Then('click login btn',async function () {
           await this.loginpages.click();
         });         