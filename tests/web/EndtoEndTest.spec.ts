import {test,expect} from '../../fixtures/fixture';
import dotenv from 'dotenv';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';


dotenv.config();

test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web End to End Testing',async({page,homepage,registrationpage,loginpage,searcproductpage,logoutpage,productpage,shoppingcartpage,myaccountpage})=>{

    const logovisibilitystatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(logovisibilitystatus).toBeTruthy();
    
    await homepage.clickOnMyRegisterLink();
    
    const registrationtitlevisibilitystatus=await registrationpage.checkRegistrationTitleTextisPresent();
    expect(registrationtitlevisibilitystatus).toBeTruthy();
    const firstname=RandomDataUtil.getFirstName();
    const lastname=RandomDataUtil.getLastName();
    const email=RandomDataUtil.getEmail();
    const telephone=RandomDataUtil.getPhoneNumber();
    const password=RandomDataUtil.getPassword(10);
    
    await registrationpage.registrationOfUser(firstname,lastname,email,telephone,password);
    
    const registrationSucessVisibilityStatus=await registrationpage.checkSucessRegistrationTextisVisible();
    expect(registrationSucessVisibilityStatus).toBeTruthy();
    
    const sucessmessage=await registrationpage.validateSuccessRegistrationText();
    expect(sucessmessage).toContain('Your Account Has Been Created!');

    

    await myaccountpage.clickOnLogoutLink();

    const LogoutTextVisibilityStatus=await logoutpage.checkLogoutTextVisibility();
    expect(LogoutTextVisibilityStatus).toBeTruthy();

    const logoutverificationmessage=await logoutpage.validateLogoutVerificationMessage();
    expect(logoutverificationmessage).toContain('You have been logged off your account. It is now safe to leave the computer.');

    await logoutpage.clickOnContinueButton();

    await homepage.clickOnMyLoginLink();
    await page.waitForLoadState('domcontentloaded');
    const loginTitleVisibilityStatus=await loginpage.checkReturningCustomerTextisVisible();
    expect(loginTitleVisibilityStatus).toBeTruthy();
    
    await loginpage.userLogin(email,password);

    const myaccounttxtvisibilitystatus=await myaccountpage.checkMyAccounttextVisibility();
    expect(myaccounttxtvisibilitystatus).toBeTruthy();

    const productdetails=Helper.getProductDetails();
    const productname=productdetails.productName!;
    const productprice=productdetails.productPrice!;
    
    await homepage.searchProduct(productname);
    await homepage.clickOnSearchButton();
    
    const searchedproductname=await searcproductpage.verifyCorrectSearch();
    expect(searchedproductname).toContain(productname);
    
    const productvisibilitystatus=await searcproductpage.checksearchedProductisVisible(productname);
    expect(productvisibilitystatus).toBeTruthy();
    
    await searcproductpage.selectProduct(productprice,productname);

    await productpage.checkProductImageisVisible();
    
    const actualproductname=await productpage.getProductName();
    expect(actualproductname).toBe(productname);
    const actualproductprice=await productpage.getProductPrice();
    expect(actualproductprice).toBe(productprice);

    await productpage.clickOnAddtoCartButton();
    await page.waitForTimeout(3000);
    await homepage.clickOnShoppingCartLink();

    const productDetailstext=await shoppingcartpage.validateCorrectProductDetails();
    expect(productDetailstext).toContain(productname);
    expect(productDetailstext).toContain(productprice);



        


    






})