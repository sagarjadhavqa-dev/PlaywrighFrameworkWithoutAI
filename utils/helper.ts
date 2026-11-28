import dotenv from 'dotenv'
dotenv.config();

export class Helper
{


    static convertPricetoNumber(price:string)
    {
       
        const realprice = Number(price.replace(/[$,]/g, ''));
        return realprice;


    }

    static getProductDetails()
    {
        return{
             productName:process.env.PRODUCT_NAME,
             productQuantity:process.env.PRODUCT_QUANTITY,
             productPrice:process.env.TOTAL_PRICE
        }
        
    }

    static async getLoginDetails()
    {
        return{
             email:process.env.APP_EMAIL,
         password:process.env.APP_PASSWORD
        }
        
        
    }
























}