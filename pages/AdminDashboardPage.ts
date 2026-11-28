import {Locator,Page} from '@playwright/test'
import { Admincustomerlistpage } from './AdminCustomerListPage';

export class Admindashboardpage{

    private readonly page:Page;
    private readonly modalsecurity:Locator;
    private readonly modalsecurityclosebutton:Locator;
    private readonly dashboardtxt:Locator;
    private readonly logoutlink:Locator;
    private readonly userprofilelink:Locator;
    private readonly navigationtxt:Locator;
    private readonly navigationmenu:Locator;
    private readonly customermenu:Locator;
    private readonly customerlist:Locator;
    private readonly totalorderstitle:Locator;
    private readonly totalordercount:Locator;
    private readonly totalsalestitle:Locator;
    private readonly totalsalescount:Locator;
    private readonly totalcustomerstitle:Locator;
    private readonly totalcustomerscount:Locator;



   constructor(page:Page)
   {
       this.page=page;
       this.modalsecurity=page.locator("div[id='modal-security']");
       this.modalsecurityclosebutton=page.locator('button.close');
       this.dashboardtxt=page.locator('h1').filter({ hasText: 'Dashboard' });
       this.logoutlink=page.locator('a').filter({ hasText: 'Logout' });
       this.userprofilelink=page.locator('a').filter({ hasText: 'John Doe' });
       this.navigationtxt=page.locator("#navigation");
       this.navigationmenu=page.locator('#menu:visible');
       this.customermenu=page.locator('#menu-customer');
       this.customerlist=page.locator('#menu-customer li a').first();
       this.totalorderstitle=page.locator('div.tile.tile-primary').first().locator('div').nth(0);
       this.totalordercount=page.locator('h2.pull-right').first();
       this.totalsalestitle=page.locator('div.tile.tile-primary').nth(1).locator('div').nth(0);
       this.totalsalescount=page.locator('h2.pull-right').nth(1);;
       this.totalcustomerstitle=page.locator('div.tile.tile-primary').nth(2).locator('div').nth(0);
       this.totalcustomerscount=page.locator('h2.pull-right').nth(2);


   }

   async handleModalSecurity()
   {
      try{
        await this.modalsecurity.waitFor({state:'visible',timeout:4000})

        if(await this.modalsecurity.isVisible())
        {
          await this.modalsecurityclosebutton.click();
          await this.modalsecurity.waitFor({state:'hidden'})
        }
      }
      catch(error)
      {
         console.log('modal security dialog is not visible',error);
      }
   }

   async clickOnModalSecurityCloseButton()
   {
      await this.modalsecurityclosebutton.click();
   }

   async checkVisibilityofDashboardtitle()
   {
     return this.dashboardtxt;
   }

   async checkVisibilityofNavigationtitle()
   {
     return this.navigationtxt;
   }

   async checkVisibilityofNavigationMenu()
   {
     return this.navigationmenu;
   }

   async clickonCustomerMenu()
   { 
    await this.customermenu.click()

   }

   async clickonCustomerList()
   { 
    await this.customerlist.click();
    return new Admincustomerlistpage(this.page);

   }



}

