import {Page,Locator} from '@playwright/test'
import { LogoutPage } from './LogoutPage';

export class MyAccountpage{

    private readonly page:Page;
    private readonly myaccounttxt:Locator;
    private readonly logoutbutton:Locator;

    constructor(page:Page){

        this.page=page;
        this.myaccounttxt=page.locator('#content').locator('h2').nth(0);
        this.logoutbutton=page.locator('div[class="list-group"] a',{hasText:'Logout'});
    }

    async checkMyAccounttextVisibility()
    {
       return await this.myaccounttxt.isVisible();
    }

    async checkLogoutLinkVisibility()
    {
        return await this.logoutbutton.isVisible();
    }

     async clickOnLogoutLink()
    {
      await this.logoutbutton.click();
      return new LogoutPage(this.page);
    }

}