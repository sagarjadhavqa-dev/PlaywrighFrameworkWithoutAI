import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'
dotenv.config();

test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web Login as already registered user',async({page,homepage,loginpage,myaccountpage})=>{

     const logovisibilitystatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(logovisibilitystatus).toBeTruthy(); 

    await homepage.clickOnMyLoginLink();
    await page.waitForLoadState('domcontentloaded');
    const loginTitleVisibilityStatus=await loginpage.checkReturningCustomerTextisVisible();
    expect(loginTitleVisibilityStatus).toBeTruthy();
    const emailaddress=process.env.APP_EMAIL!;
    const password=process.env.APP_PASSWORD!;
    await loginpage.userLogin(emailaddress,password);

    const myaccounttxtvisibilitystatus=await myaccountpage.checkMyAccounttextVisibility();
    expect(myaccounttxtvisibilitystatus).toBeTruthy();




})