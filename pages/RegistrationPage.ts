import {expect, Locator,Page} from '@playwright/test'

export class Registrationpage{
 
    private readonly page:Page;
    private readonly registeraccounttxt:Locator;
    private readonly firstname:Locator;
    private readonly lastname:Locator;
    private readonly email:Locator;
    private readonly telephone:Locator;
    private readonly password:Locator;
    private readonly confirmpassword:Locator;
    private readonly privacypolicycheckbox:Locator;
    private readonly continuebutton:Locator;
    private readonly successregistrationtxt:Locator;

constructor(page:Page)
{
   this.page=page;
   this.registeraccounttxt=page.getByRole('heading', { name: /Register Account/i });
   this.firstname=page.getByRole('textbox', { name: 'First Name' });
   this.lastname=page.getByRole('textbox', { name: 'Last Name' });
   this.email=page.getByRole('textbox', { name: 'E-Mail' });
   this.telephone=page.getByRole('textbox', { name: 'Telephone' });
   this.password=page.getByLabel('Password', { exact: true });
   this.confirmpassword=page.getByLabel('Password Confirm');
   this.privacypolicycheckbox=page.locator('input[type="checkbox"]');
   this.continuebutton=page.locator("input[value='Continue']");
   this.successregistrationtxt=page.getByRole('heading', { name: 'Your Account Has Been Created!' });

}

async checkRegistrationTitleTextisPresent()
{
    return await this.registeraccounttxt.isVisible();
}

async registrationOfUser(firstname:string,lastname:string,email:string,telephone:string,password:string)
{
    await this.firstname.fill(firstname);
    await this.lastname.fill(lastname);
    await this.email.fill(email);
    await this.telephone.fill(telephone);
    await this.password.fill(password);
    await this.confirmpassword.fill(password);
    await this.privacypolicycheckbox.check();
    await this.continuebutton.click();
    await this.page.waitForLoadState('domcontentloaded');

    
}

async checkSucessRegistrationTextisVisible()
{
    
    return await this.successregistrationtxt.isVisible();
}

async validateSuccessRegistrationText()
{
    
    return await this.successregistrationtxt.innerText();
}


}