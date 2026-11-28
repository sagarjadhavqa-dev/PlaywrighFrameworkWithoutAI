import {Locator,Page} from '@playwright/test'
import { Forgotpasswordpage } from './ForgotPasswordpage';

export class Loginpage{

  private readonly page:Page;
  private readonly returningcustomertext:Locator;
  private readonly emailaddressinputfield:Locator;
  private readonly passwordinputfield:Locator;
  private readonly forgotpasswordlink:Locator;
  private readonly loginbutton:Locator;
  private readonly failedloginwarningtxt:Locator;


constructor(page:Page)
{
    this.page=page;
    this.returningcustomertext=page.getByRole('heading', { name: 'Returning Customer' });
    this.emailaddressinputfield=page.getByPlaceholder('E-Mail Address', { exact: true });
    this.passwordinputfield=page.getByPlaceholder('Password', { exact: true });
    this.forgotpasswordlink=page.getByRole('link', { name: 'Forgotten Password' });
    this.loginbutton=page.locator("input[value='Login']");
    this.failedloginwarningtxt=page.getByText('Warning: No match for E-Mail Address and/or Password.', { exact: true });


}

async checkReturningCustomerTextisVisible()
{
    return await this.returningcustomertext.isVisible();
}

async userLogin(emailaddress:string,password:string)
{
    await this.emailaddressinputfield.fill(emailaddress);
    await this.passwordinputfield.fill(password);
    await this.loginbutton.click();
}

async clickForgottenPasswordLink()
{
    await this.forgotpasswordlink.click();
    return new Forgotpasswordpage(this.page);

}

async checkFailedLoginWarningMessageisVisible()
{
    return await this.failedloginwarningtxt.isVisible();
}

async ValidateFailedLoginWarningMessage()
{
   return await this.failedloginwarningtxt.innerText();
}


}