import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'
import { RandomDataUtil } from '../../utils/dataGenerator';
dotenv.config();


test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web Login as Invalid user',async({page,homepage,loginpage,myaccountpage})=>{

    const logovisibilitystatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(logovisibilitystatus).toBeTruthy();

    await homepage.clickOnMyLoginLink();
    await page.waitForLoadState('domcontentloaded');
    const loginTitleVisibilityStatus=await loginpage.checkReturningCustomerTextisVisible();
    expect(loginTitleVisibilityStatus).toBeTruthy();
    const emailaddress=RandomDataUtil.getEmail();
    const password=RandomDataUtil.getPassword(10);
    await loginpage.userLogin(emailaddress,password);

    const failedloginmessagevisibilitystatus=await loginpage.checkFailedLoginWarningMessageisVisible();
    expect(failedloginmessagevisibilitystatus).toBeTruthy();
    const failedloginmessagetext=await loginpage.ValidateFailedLoginWarningMessage();
    expect(failedloginmessagetext).toContain('Warning: No match for E-Mail Address and/or Password.');
    




})