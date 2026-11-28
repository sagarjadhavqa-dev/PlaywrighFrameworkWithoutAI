import {expect, Locator,Page} from '@playwright/test'
import { Admindashboardpage } from './AdminDashboardPage';
import dotenv from 'dotenv'
dotenv.config();

export class AdminLoginpage{
 private readonly page:Page;
 private readonly opencartlogo:Locator;
 private readonly pleaseenteryourlogindetailstxt:Locator;
 private readonly usernameinputfield:Locator;
 private readonly passwordinputfield:Locator;
 private readonly forgotpasswordLink:Locator;
 private readonly loginbutton:Locator;


 constructor(page:Page)
 {
    this.page=page;
    this.opencartlogo=page.getByAltText("OpenCart");
    this.pleaseenteryourlogindetailstxt=page.getByText(' Please enter your login details.');
    this.usernameinputfield=page.locator('#input-username');
    this.passwordinputfield=page.locator('#input-password');
    this.forgotpasswordLink=page.getByRole('link',{name:'Forgotten Password'});
    this.loginbutton=page.locator('button[type="submit"]');

 }

 async LaunchAdminPage()
 {
    await this.page.goto(`${process.env.ADMINBASE_URL}`);
    await expect(this.page).toHaveURL(`${process.env.ADMINBASE_URL}`)
 }
  
 async checkApplicationLogoVisibility()
 {
    return this.opencartlogo
 }

 async checkLoginTextVisibility()
 {
    return this.pleaseenteryourlogindetailstxt;
 }

 async LoginasAdmin(username:string,password:string)
 {
    try{
    await this.usernameinputfield.fill(username);
    await this.passwordinputfield.fill(password);
    await this.loginbutton.click();
    this.page.waitForLoadState('domcontentloaded')
    return new Admindashboardpage(this.page);

    }
    catch(error)
    {
      console.log('Login Failed',error);
      throw error;
    }
   
    
 }

















}