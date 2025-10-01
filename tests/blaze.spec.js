import {test,expect} from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import { HomePage } from "../pages/homepage";
import { CartPage } from "../pages/cartpage";
test("blaze app",async({page})=>{
    const  login = new LoginPage(page);
    const  home = new HomePage(page);
    const  cart = new CartPage(page);
    
await login.navigate();
await login.login("Mohan@27121999","Mohan@1999");
await home.homePage();
await cart.Cartadding();
})

