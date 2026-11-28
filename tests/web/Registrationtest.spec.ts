import {test,expect} from '../../fixtures/fixture'
import dotenv from 'dotenv'
import { RandomDataUtil } from '../../utils/dataGenerator';
dotenv.config();

test.beforeEach('Test Setup',async({page})=>{

    let applicationurl=process.env.WEB_APP_URL!;
    await page.goto(applicationurl);
    await expect(page).toHaveURL(applicationurl);


})

test('@web Registration of New User',async({homepage,registrationpage})=>{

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


})

