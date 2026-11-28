import {test as base,expect,Page} from '@playwright/test'
import { Homepage } from '../pages/HomePage'
import { Loginpage } from '../pages/LoginPage'
import { Registrationpage } from '../pages/RegistrationPage'
import { Forgotpasswordpage } from '../pages/ForgotPasswordpage'
import { MyAccountpage } from '../pages/MyAccountPage'
import { LogoutPage } from '../pages/LogoutPage'
import {SearchProductspage} from '../pages/SearchProductsPage'
import { Productpage } from '../pages/Productpage'
import { Shoppingcartpage } from '../pages/ShoppingcartPage'
import {AdminLoginpage} from '../pages/AdminLoginPage'
import {Admindashboardpage} from '../pages/AdminDashboardPage'
import {Admincustomerlistpage} from '../pages/AdminCustomerListPage'


type FIXTURE={homepage:Homepage,
              loginpage:Loginpage,
              registrationpage:Registrationpage,
              forgotpasswordpage:Forgotpasswordpage,
              myaccountpage:MyAccountpage,
              logoutpage:LogoutPage,
              searcproductpage:SearchProductspage,
              productpage:Productpage,
              shoppingcartpage:Shoppingcartpage,
              adminloginpage:AdminLoginpage,
              admindashboardpage:Admindashboardpage,
              admincustomerlistpage:Admincustomerlistpage
             }

    export const test=base.extend<FIXTURE>({
       homepage:async({page},use)=>{
        const homepage=new Homepage(page);
        await use(homepage)
       },
       loginpage:async({page},use)=>{
        const loginpage=new Loginpage(page);
        await use(loginpage);
       },
       registrationpage:async({page},use)=>{
        const registrationpage=new Registrationpage(page);
        await use(registrationpage);
       },
       forgotpasswordpage:async({page},use)=>{
        const forgotpasswordpage=new Forgotpasswordpage(page);
        await use(forgotpasswordpage);
       },
       myaccountpage:async({page},use)=>{
        const myaccountpage=new MyAccountpage(page);
        await use(myaccountpage);

       },
       logoutpage:async({page},use)=>{
        const logoutpage=new LogoutPage(page);
        await use(logoutpage);
       },
       searcproductpage:async({page},use)=>{
        const searcproductpage=new SearchProductspage(page);
        await use(searcproductpage);
       },
       productpage:async({page},use)=>{
        const productpage=new Productpage(page);
        await use(productpage);
       },
       shoppingcartpage:async({page},use)=>{
        const shoppingcartpage=new Shoppingcartpage(page);
        await use(shoppingcartpage);
       },
       adminloginpage:async({page},use)=>{
        const adminloginpage=new AdminLoginpage(page);
        await use(adminloginpage);
       },
       admindashboardpage:async({page},use)=>{
        const admindashboardpage=new Admindashboardpage(page);
        await use(admindashboardpage);
       },
       admincustomerlistpage:async({page},use)=>{
        const admincustomerlistpage=new Admincustomerlistpage(page);
        await use(admincustomerlistpage);
       }

     })       
     
     export {expect,Page}

     