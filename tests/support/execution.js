import { setWorldConstructor } from "@cucumber/cucumber";
import {chromium} from "playwright";


class Excecution  {
    constructor(){
        this.browser = null;
        this.context = null;
        this.page = null;
    }

    async openBrowser() {
        this.browser = await chromium.launch({headless: false});
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }

    async closeBrowser(){
        await this.browser.close()
    }
}

setWorldConstructor(Excecution);