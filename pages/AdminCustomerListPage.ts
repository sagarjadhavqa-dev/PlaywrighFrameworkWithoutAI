import {Locator,Page} from '@playwright/test'


export class Admincustomerlistpage{

    private readonly page:Page;
    private readonly customerheading:Locator;
    private readonly customertable:Locator;
    private readonly customernamefilter:Locator;
    private readonly emailfilter:Locator;
    private readonly customergroupdropdown:Locator;
    private readonly statusdropdown:Locator;
    private readonly ipfilter:Locator;
    private readonly dateaddedfilter:Locator;
    private readonly filterbutton:Locator;
    private readonly tablerow:Locator;
    private readonly dateaddedheader:Locator;

    



   constructor(page:Page)
   {
       this.page=page;
       this.customerheading=page.getByRole('heading', { name: 'Customers' });
       this.customertable=page.locator('table.table.table-bordered.table-hover');
       this.customernamefilter=page.getByRole('textbox', { name: 'Customer Name' });
       this.emailfilter=page.getByRole('textbox', { name: 'E-Mail' });
       this.customergroupdropdown=page.getByRole('combobox', { name: 'Customer Group' });
       this.statusdropdown=page.getByRole('combobox', { name: 'Status' });
       this.ipfilter=page.getByRole('textbox', { name: 'IP' });
       this.dateaddedfilter=page.getByRole('textbox', { name: 'Date Added' });
       this.filterbutton=page.getByRole('button', { name: 'Filter' });
       this.tablerow=this.customertable.locator('tbody tr');
       this.dateaddedheader=this.customertable.locator('thead td').nth(6);

       

   }

   async checkVisibilityofCustomerHeading()
   {
       return this.customerheading;
   }

   async checkVisibilityofCustomerTable()
   {
       return this.customertable;
   }

   async checkCustomerDetailsarePresent(customeremail:string)
   {
    let availabilitystatus=false;
    const rowstext=await this.tablerow.allInnerTexts();
    for(let rowtext of rowstext)
    {
        if(rowtext.includes(customeremail))
        {
            availabilitystatus=true;
            break;
            
        }
    }
    return availabilitystatus;
   }

   async clickOnDateAddedHeader()
   {
    await this.dateaddedheader.click();
    await this.page.waitForLoadState('domcontentloaded');
   }

  



}

