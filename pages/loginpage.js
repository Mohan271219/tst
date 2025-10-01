export class LoginPage {
    constructor(page){
        this.page = page;
        this.presslogin = page.locator("//a[@id='login2']");
        this.username = page.locator("//input[@id='loginusername']");
        this.password = page.locator("//input[@id='loginpassword']");
        this.loginbtn = page.locator("//button[@onclick='logIn()']");    //button[text()='Send message']
    }
    async navigate(){
        await this.page.goto("https://www.demoblaze.com/");
    }
    async login(usernameinput,passwordinput){
        await this.presslogin.click();
        await this.username.fill(usernameinput);
        await this.password.fill(passwordinput);
        await this.loginbtn.click();
    }
    async loginbutton(){
        await this.loginbtn.click();
    }
}