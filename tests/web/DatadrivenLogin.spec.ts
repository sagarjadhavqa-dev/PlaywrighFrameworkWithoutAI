import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'
dotenv.config();
import { DataProvider } from '../../utils/DataReader';
import { executeQuery } from '../../utils/dbClient'


test.beforeAll('Deleting login activity data from database',async()=>{

    const query='DELETE FROM oc_customer_login'
    await executeQuery(query);
})


test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})
const filepath:string='./testdata/opencart_logindata.json';
const logindata=DataProvider.readJson(filepath);

for(let [index,data] of logindata.entries())
{
   test(`@database Login with ${data.testName}-${index+1}`,async({page,homepage,loginpage,myaccountpage})=>{

    const logovisibilitystatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(logovisibilitystatus).toBeTruthy();

    await homepage.clickOnMyLoginLink();
    await page.waitForLoadState('domcontentloaded');
    const loginTitleVisibilityStatus=await loginpage.checkReturningCustomerTextisVisible();
    expect(loginTitleVisibilityStatus).toBeTruthy();
    const emailaddress=data.email;
    const password=data.password;
    await loginpage.userLogin(emailaddress,password);

    if(data.testName==='Valid login')
    {
    const myaccounttxtvisibilitystatus=await myaccountpage.checkMyAccounttextVisibility();
    expect(myaccounttxtvisibilitystatus).toBeTruthy();
    }
    else{
    const failedloginmessagevisibilitystatus=await loginpage.checkFailedLoginWarningMessageisVisible();
    expect(failedloginmessagevisibilitystatus).toBeTruthy();
    const failedloginmessagetext=await loginpage.ValidateFailedLoginWarningMessage();
    expect(failedloginmessagetext).toContain(' Warning: No match for E-Mail Address and/or Password.');
    
    }
    




})

}

