import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'

dotenv.config();

test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web Logout from the application',async({page,homepage,loginpage,myaccountpage,logoutpage})=>{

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

    await myaccountpage.clickOnLogoutLink();

    const LogoutTextVisibilityStatus=await logoutpage.checkLogoutTextVisibility();
    expect(LogoutTextVisibilityStatus).toBeTruthy();

    const logoutverificationmessage=await logoutpage.validateLogoutVerificationMessage();
    expect(logoutverificationmessage).toContain('You have been logged off your account. It is now safe to leave the computer.');

    await logoutpage.clickOnContinueButton();

    const logoutstatus=await homepage.isUserLoggedIn();
    expect(logoutstatus).toBeFalsy();

    




})