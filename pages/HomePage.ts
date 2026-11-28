import {Locator,Page} from '@playwright/test'
import { Registrationpage } from './RegistrationPage';
import { Loginpage } from './LoginPage';



export class Homepage{
  
    private readonly page:Page;
    private readonly opencartlogo:Locator;
    private readonly searchbox:Locator;
    private readonly searchbutton:Locator;
    private readonly myaccountlink:Locator;
    private readonly registerlink:Locator;
    private readonly Loginlink:Locator;
    private readonly wishlistlink:Locator;
    private readonly shoppingcartlink:Locator;
    private readonly addtocartbutton:Locator;
    private readonly logoutlink:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.opencartlogo=page.locator('div[id="logo"] a');
        this.searchbox=page.getByPlaceholder('Search', { exact: true });
        this.searchbutton=page.locator('button[class="btn btn-default btn-lg"]');
        this.myaccountlink=page.locator('span').filter({ hasText: 'My Account' }).first();
        this.registerlink=page.getByText('Register', { exact: true });
        this.Loginlink=page.getByText('Login', { exact: true });
        this.wishlistlink=page.locator('a[id="wishlist-total"]');
        this.shoppingcartlink=page.locator('a[title="Shopping Cart"]');
        this.addtocartbutton=page.locator('button[class="btn btn-inverse btn-block btn-lg dropdown-toggle"]');
        this.logoutlink=page.locator('a').filter({ hasText: 'Logout' }).first();
    }

    async checkIfOpenCartLogoIsPresent()
    {
        
        return await this.opencartlogo.isVisible();

    }

    async searchProduct(productname:string)
    {
        
        await this.searchbox.fill(productname);
    }

    async clickOnSearchButton()
    {
        
        await this.searchbutton.click();
    }

    async clickOnMyAccountLink()
    {
        
        await this.myaccountlink.click();
    }

    async clickOnMyRegisterLink()
    {
        
        await this.clickOnMyAccountLink();
        await this.registerlink.click();
        await this.page.waitForLoadState('domcontentloaded');
        return new Registrationpage(this.page);
    }

    async clickOnMyLoginLink()
    {
        await this.page.waitForLoadState('domcontentloaded');
        await this.clickOnMyAccountLink();
        await this.page.waitForTimeout(2000);
        await this.page.waitForLoadState('domcontentloaded');
        await this.Loginlink.click();
        return new Loginpage(this.page);
    }

    async clickOnWishListLink()
    {
        
        await this.wishlistlink.click();
    }

     async clickOnShoppingCartLink()
    {
        
        await this.shoppingcartlink.click();
    }

    async clickOnAddtoCartButton()
    {
        
        await this.addtocartbutton.click();
    }

    async isUserLoggedIn()
    {
        await this.clickOnMyAccountLink();
        return await this.logoutlink.isVisible();
    }


}