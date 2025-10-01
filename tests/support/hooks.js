import { Before } from "@cucumber/cucumber";
import {LoginPage} from "../../pages/loginpage.js";

Before(async function (){
    await this.openBrowser();
    this.loginPage = new LoginPage(this.page);
   
})