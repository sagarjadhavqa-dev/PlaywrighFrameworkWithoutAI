import {Locator,Page} from '@playwright/test';
import {Homepage} from './HomePage'

export class Shoppingcartpage{

    private readonly page:Page;
    private readonly shoppingcarttitletext:Locator;
    private readonly shoppingcarttable:Locator;
    private readonly tablerows:Locator;
    private readonly tableheaders:Locator;
    private readonly tablefirstrow:Locator;
    private readonly checkoutbutton:Locator;
    private readonly usecouponcodelink:Locator;
    private readonly couponcodeinputbox:Locator;
    private readonly usegiftcertificatelink:Locator;
    private readonly giftcertificateinputbox:Locator;
    private readonly applycouponbutton:Locator;
    private readonly applygiftcertificatebutton:Locator;
    private readonly continueshoppinglink:Locator;
    


    constructor(page:Page)
    {
        this.page=page;
        this.shoppingcarttitletext=page.locator("div[id='content'] h1");
        this.shoppingcarttable=page.locator("div[class='table-responsive'] table[class='table table-bordered']");
        this.tablerows=page.locator("div[class='table-responsive'] table[class='table table-bordered']").locator('tbody tr');
        this.tablefirstrow=this.tablerows.first();
        this.tableheaders=page.locator("div[class='table-responsive'] table[class='table table-bordered']").locator('thead tr');
        this.checkoutbutton=page.locator('a').filter({ hasText: 'Checkout' }).last();
        this.usecouponcodelink=page.getByRole('link', { name: 'Use Coupon Code' });
        this.couponcodeinputbox=page.getByRole('textbox', { name: 'Enter your coupon here' });
        this.usegiftcertificatelink=page.getByRole('link', { name: 'Use Gift Certificate' });
        this.giftcertificateinputbox=page.getByLabel('Enter your gift certificate code here', { exact: true });
        this.applycouponbutton=page.locator('#button-coupon');
        this.applygiftcertificatebutton=page.locator('#button-voucher');
        this.continueshoppinglink=page.getByRole('link', { name: 'Continue Shopping' });
       

    }

    async validateCorrectProductDetails()
    {
       return this.tablefirstrow.innerText();

    }
    
    async checkVisibilityofShoppingCartTitleText()
    {
        await this.page.waitForLoadState('domcontentloaded');
        return await this.shoppingcarttitletext.isVisible();
    }

     async checkVisibilityofShoppingCartTable()
    {
        
        return await this.shoppingcarttable.isVisible();
    }

    async clickCheckOutButton()
    {
        await this.checkoutbutton.click();
    }

    async useCouponCode(couponcode:string)
    {
        await this.usecouponcodelink.click();
        await this.couponcodeinputbox.fill(couponcode);
        await this.applycouponbutton.click();
    }

    async useGiftCertificate(giftcertificate:string)
    {
        await this.usegiftcertificatelink.click();
        await this.giftcertificateinputbox.fill(giftcertificate);
        await this.applygiftcertificatebutton.click();
    }

    async clickonContinueShoppingLink()
    {
        await this.continueshoppinglink.click();
        return new Homepage(this.page);
    }




    
    
}