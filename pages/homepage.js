export class HomePage{
    constructor(page){
         this.page = page;
         this.categories = page.locator("//div[@class='list-group']//descendant::a[text()='Laptops']");
         this.laptop = page.locator("//a[text()='Dell i7 8gb']");
         this.addcart = page.locator("//a[text()='Add to cart']");
         
    }

    async homePage(){
        //await this.addcart.click();
        this.page.on('dialog',async dialog=>
        {
        console.log('Dialog message:', dialog.message());
        await dialog.accept();    
        })
        await this.page.waitForTimeout(7000);
        await this.categories.click();
        await this.laptop.click();
        await this.addcart.click();
        //await this.page.pause()
}}
