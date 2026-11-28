import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'
import { Helper } from '../../utils/helper';
dotenv.config();

test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web Search Product',async({page,homepage,searcproductpage})=>{

    const openCartLogoVisibilityStatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(openCartLogoVisibilityStatus).toBeTruthy();

    const productdetails=Helper.getProductDetails();
    const productname=productdetails.productName!;
    const productprice=productdetails.productPrice!;

    await homepage.searchProduct(productname);
    await homepage.clickOnSearchButton();

    const searchedproductname=await searcproductpage.verifyCorrectSearch();
    expect(searchedproductname).toContain(productname);

    const productvisibilitystatus=await searcproductpage.checksearchedProductisVisible(productname);
    expect(productvisibilitystatus).toBeTruthy();

    await searcproductpage.selectProduct(productprice,productname)

})
