export class CartPage{
    constructor(page){
        this.page = page;
        
        this.cart = page.locator("//a[text()='Cart']");  
        this.placeorder = page.locator("//button[text()='Place Order']");
        this.name = page.locator("//input[@id='name']");
        this.country = page.locator("//input[@id='country']");
        this.city = page.locator("//input[@id='city']");
        this.creditcard = page.locator("//input[@id='card']");
        this.month = page.locator("//input[@id='month']");
        this.year = page.locator("//input[@id='year']");
        this.purchase = page.locator("//button[text()='Purchase']");
        this.Okbutton= page.locator("//button[text()='OK']");
    }
    async Cartadding(){
       
        await this.cart.click();
        await this.placeorder.click();
        await this.name.fill("Karthi");
        await this.country.fill("India");
        await this.city.fill("Chennai");
        await this.creditcard.fill("1234567891235467");
        await this.month.fill("December");
        await this.year.fill("2026");
        await this.purchase.click();
        await this.Okbutton.click();
    }
}