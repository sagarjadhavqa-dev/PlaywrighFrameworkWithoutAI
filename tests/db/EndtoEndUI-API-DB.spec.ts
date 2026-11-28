import dotenv from 'dotenv'
import {test,expect} from '../../fixtures/fixture'
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Admindashboardpage } from '../../pages/AdminDashboardPage';
import {executeQuery} from '../../utils/dbClient'

dotenv.config();

/* 
 const SQL_QUERY=`SELECT customer_id, firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?`;
    const rows:any=await executeQuery(SQL_QUERY,[email]);
    expect(rows[0].firstname).toBe(firstname);
    expect(rows[0].lastname).toBe(lastname);
    expect(rows[0].email).toBe(email); */


 interface customerDBData{
     customer_id:number,
     firstname:string,
     lastname:string,
     email:string,
     status:string,
     date_ended:string


 }   

test('@database End to End UI-API-DB Testing',async({page,homepage,registrationpage,myaccountpage,logoutpage,admincustomerlistpage,admindashboardpage,adminloginpage})=>{

    await page.goto(`${process.env.WEB_APP_URL}`);
    await expect(page).toHaveURL(`${process.env.WEB_APP_URL}`);

   /*  const openCartVisibilityStatus=await homepage.checkIfOpenCartLogoIsPresent();
    expect(openCartVisibilityStatus).toBeTruthy(); */

    await homepage.clickOnMyRegisterLink();
    const registrationTitleVisibilityStatus=await registrationpage.checkRegistrationTitleTextisPresent();
    expect(registrationTitleVisibilityStatus).toBeTruthy();

    const firstname:string=RandomDataUtil.getFirstName();
    const lastname=RandomDataUtil.getLastName();
    const email=RandomDataUtil.getEmail();
    const telephone=RandomDataUtil.getPhoneNumber();
    const password=RandomDataUtil.getPassword(10);
    


    await registrationpage.registrationOfUser(firstname,lastname,email,telephone,password);
    const registrationSuccessMessage=await registrationpage.validateSuccessRegistrationText()
    expect(registrationSuccessMessage).toBe('Your Account Has Been Created!');

    const logoutVisibilityStatus=await myaccountpage.checkLogoutLinkVisibility();
    expect(logoutVisibilityStatus).toBeTruthy();

    await myaccountpage.clickOnLogoutLink();

    const sucessLogoutMessage=await logoutpage.validateLogoutVerificationMessage();
    expect(sucessLogoutMessage).toBe('You have been logged off your account. It is now safe to leave the computer.');

    await logoutpage.clickOnContinueButton();

    await adminloginpage.LaunchAdminPage();

    const logoLocator=await adminloginpage.checkApplicationLogoVisibility();
    await expect(logoLocator).toBeVisible();

    const loginTextLocator=await adminloginpage.checkLoginTextVisibility();
    const loginText=await loginTextLocator.innerText();
    expect(loginText).toBe(" Please enter your login details.");

    const adminusername=process.env.ADMIN_USERNAME!;
    const adminpassword=process.env.ADMIN_PASSWORD!;

    await adminloginpage.LoginasAdmin(adminusername,adminpassword);

    await admindashboardpage.handleModalSecurity();

    const dashboardTitleLocator=await admindashboardpage.checkVisibilityofDashboardtitle();
    await expect(dashboardTitleLocator).toBeVisible();

    const navigationTitleLocator=await admindashboardpage.checkVisibilityofNavigationtitle();
    await expect(navigationTitleLocator).toBeVisible();

    const navigationMenuLocator=await admindashboardpage.checkVisibilityofNavigationMenu();
    await expect(navigationMenuLocator).toBeVisible();

    await admindashboardpage.clickonCustomerMenu();
    await admindashboardpage.clickonCustomerList();

     const customerHeadingLocator=await admincustomerlistpage.checkVisibilityofCustomerHeading();
    await expect(customerHeadingLocator).toBeVisible();

    const customerTableLocator=await admincustomerlistpage.checkVisibilityofCustomerTable();
    await expect(customerTableLocator).toBeVisible();

    await admincustomerlistpage.clickOnDateAddedHeader();
    

    const customerDetailsAvailabilityStatus=await admincustomerlistpage.checkCustomerDetailsarePresent(email);
    expect(customerDetailsAvailabilityStatus).toBeTruthy(); 

    let SQL_QUERY='SELECT customer_id, firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?';
    const results=await executeQuery(SQL_QUERY,[email]) as customerDBData[]

    const [customerdata]=results;

    expect(customerdata.firstname).toBe(firstname);
    expect(customerdata.lastname).toBe(lastname);
    expect(customerdata.email).toBe(email);

    let SQL_QUERY_1='DELETE FROM oc_customer WHERE email = ?';
    await executeQuery(SQL_QUERY_1,[email]);
    let SQL_QUERY_2='SELECT customer_id FROM oc_customer WHERE email = ?';
    const resultafterdeletion=await executeQuery(SQL_QUERY_2,[email]) as customerDBData[];
    console.log(resultafterdeletion);
    expect(resultafterdeletion.length).toBe(0);
    

   
    







})