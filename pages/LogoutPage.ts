import {Locator,Page} from '@playwright/test'
import { Homepage } from './HomePage';

export class LogoutPage{

     private readonly page:Page;
     private readonly accountlogouttext:Locator;
     private readonly accountlogoutverificationmessage:Locator;
     private readonly continuebutton:Locator;

     constructor(page:Page)
     {
        this.page=page;
        this.accountlogouttext=page.getByRole('heading', { name: 'Account Logout' });
        this.accountlogoutverificationmessage=page.getByText('You have been logged off your account. It is now safe to leave the computer.', { exact: true });
        this.continuebutton=page.getByRole('link', { name: 'Continue' });

     }

     async checkLogoutTextVisibility()
     {
        this.page.waitForLoadState('domcontentloaded');
        return await this.accountlogouttext.isVisible();
     }

     async validateLogoutVerificationMessage()
     {
        return await this.accountlogoutverificationmessage.innerText();
     }

     async clickOnContinueButton()
     {
        await this.continuebutton.click();
        return new Homepage(this.page);
     }




}