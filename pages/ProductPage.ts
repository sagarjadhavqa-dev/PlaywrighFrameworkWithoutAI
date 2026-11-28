import {Locator,Page,expect} from '@playwright/test'

export class Productpage{

    private readonly page:Page;
    private readonly productmainimage:Locator;
    private readonly productname:Locator;
    private readonly productprice:Locator;
    private readonly productquantityinputbox:Locator;
    private readonly addtocartbutton:Locator;


    constructor(page:Page)
    {
        this.page=page;
        this.productmainimage=page.locator('ul[class="thumbnails"] li ').first().locator('a img');
        this.productname=page.locator("div[class='col-sm-4'] h1").last();
        this.productprice=page.locator('[class="col-sm-4"] ul li h2');
        this.productquantityinputbox=page.getByLabel('Qty', { exact: true });
        this.addtocartbutton=page.getByRole('button', { name: 'Add to Cart' });

    }

    async checkProductImageisVisible()
    {
        
     await expect(this.productmainimage).toBeVisible();
    }

    async getProductName()
    {
        return await this.productname.innerText();
    }

    async getProductPrice()
    {
        return await this.productprice.innerText();
    }

    async addProductQuantity(productquantity:string)
    {
        await this.productquantityinputbox.clear();
        await this.productquantityinputbox.fill(productquantity);
    }

    async clickOnAddtoCartButton()
    {
        await this.addtocartbutton.click();
    }




}