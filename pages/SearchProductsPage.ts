import {Locator,Page,expect} from '@playwright/test'

export class SearchProductspage{
  
    private  readonly page:Page;
    private readonly searchproducttext:Locator;
    private readonly categoriesdropdown:Locator;
    private readonly searchinsubcategoriescheckbox:Locator;
    private readonly searchinproductdescriptioncheckbox:Locator;
    private readonly searchbutton:Locator;
    private readonly sortbycategorydropdown:Locator;
    private readonly productscountdropdown:Locator;
    private readonly listbutton:Locator;
    private readonly gridbutton:Locator;
    private readonly productstext:Locator;
    private readonly productprice:Locator;
    private readonly productcaptionbox:Locator;


    constructor(page:Page)
    {
       this.page=page;
       this.searchproducttext=page.locator("div[id='content'] h1");
       this.categoriesdropdown=page.locator("select[name='category_id']");
       this.searchinsubcategoriescheckbox=page.locator('input[name="sub_category"]');
       this.searchinproductdescriptioncheckbox=page.locator('input[name="description"]');
       this.searchbutton=page.locator("//input[@id='button-search']");
       this.sortbycategorydropdown=page.locator("//select[@id='input-sort']");
       this.productscountdropdown=page.locator("//select[@id='input-limit']");
       this.listbutton=page.locator("//button[@id='list-view']");
       this.gridbutton=page.locator('#grid-view');
       this.productstext=page.locator('div.product-thumb').locator('div').nth(1).locator('a');
       this.productprice=page.locator('div.product-thumb').locator('div').nth(1).locator('p[class="price"]');
       this.productcaptionbox=page.locator('div[class="caption"]');


    }

    async verifyCorrectSearch()
    {
        this.page.waitForLoadState('domcontentloaded');
        return await this.searchproducttext.innerText();
    }

    async checksearchedProductisVisible(productname:string)
    {
        let productvisibilitystatus=true;
        const products=this.productstext;
        const productstext=await products.allInnerTexts();
       /*  for(let productext of productstext)
        {
              if(!productext.toLowerCase().includes(productname.toLowerCase()))
              {
                  productvisibilitystatus=false;
                  break;
              }
              
        } */
           //Using Every Method of an Array
      productvisibilitystatus=productstext.every((product)=>{
        return (product.toLowerCase()).includes(productname.toLowerCase());
       })       
        return productvisibilitystatus;
    }

    async selectProduct(productprice:string,productname:string)
    {
         const listofproductcaption=await this.productcaptionbox.all();
         for(const productcaption of listofproductcaption)
         {
            const productcaptiontext=await productcaption.innerText();
           if((productcaptiontext.toLowerCase()).includes(productname.toLowerCase())
              && (productcaptiontext.toLowerCase()).includes(productprice))
           {
              await productcaption.locator('a').click();
              break;
           }
            
         }

         

    }

    









}