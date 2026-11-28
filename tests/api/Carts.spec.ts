import {test,expect} from '@playwright/test'
import { RandomDataUtil } from '../../utils/dataGenerator'
import { RoutesData} from '../../api/endpoints/Routes'
import dotenv from 'dotenv'
import Ajv from 'ajv'
import fs from 'fs'
dotenv.config();

const cartid:number=Number(process.env.CART_ID);
const userid:number=Number(process.env.USER_ID);
let createdcartid:number=0;

test.describe('Carts API Testing',()=>{

test('@api Get All Carts',async({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_ALL_CARTS}`);
    const responsebody=await response.json();
    console.log(JSON.stringify(responsebody, null, 2));


    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(responsebody.length).toBe(7);
    expect(responsebody[0]).toHaveProperty('id');
    expect(responsebody[0].products[0]).toHaveProperty('productId',1);


})

test('@api Get Single Cart',async({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_CART(cartid)}`);
    const responsebody=await response.json();
    console.log(JSON.stringify(responsebody, null, 2));


    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    //expect(responsebody.length).toBe(7);
    expect(responsebody).toHaveProperty('id');
    expect(responsebody.products[0]).toHaveProperty('productId',1);
    expect(responsebody.products[1]).toHaveProperty('quantity',1);


})

test('@api Add a New Cart',async({request})=>{
   
    const cartrequestpayload=RandomDataUtil.generateCartPayload(userid);


    const response=await request.post(`${RoutesData.BASE_URL}${RoutesData.POST_ADD_NEW_CART}`,{data:cartrequestpayload});
    const responsebody=await response.json();
    console.log(JSON.stringify(responsebody, null, 2));


    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe('Created');

    createdcartid=responsebody.id;
    expect(responsebody.products[0].productId).toBe(cartrequestpayload.products[0].productId)
    


})

test('@api Update a Cart',async({request})=>{
   
    const cartrequestpayload=RandomDataUtil.generateUpdatedCartPayload(userid);


    const response=await request.put(`${RoutesData.BASE_URL}${RoutesData.PUT_UPDATE_CART(createdcartid)}`,{data:cartrequestpayload});
    const responsebody=await response.json();
    console.log(JSON.stringify(responsebody, null, 2));


    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    createdcartid=responsebody.id;
    expect(responsebody.products[0].productId).toBe(cartrequestpayload.products[0].productId)
    


})

test('@api Delete a Cart',async({request})=>{

    const response=await request.delete(`${RoutesData.BASE_URL}${RoutesData.DELETE_CART(createdcartid)}`);
     expect(response.status()).toBe(200);
     expect(response.statusText()).toBe('OK');
     

})

test('@api Get Single Cart-Schema Testing',async({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_CART(cartid)}`);
    const responsebody=await response.json();
    console.log(JSON.stringify(responsebody, null, 2));

    const cartschemafilepath='./api/schemas/cart_api_schema.json';
    const filecontent=fs.readFileSync(cartschemafilepath,'utf-8');
    const cartschema=JSON.parse(filecontent);

    const ajv=new Ajv();
    const validate=ajv.compile(cartschema);
    const isValid=validate(responsebody);
    expect(isValid).toBeTruthy();



    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
   
    expect(responsebody).toHaveProperty('id');
    expect(responsebody.products[0]).toHaveProperty('productId',1);
    expect(responsebody.products[1]).toHaveProperty('quantity',1);


})



test('@api Check FakeStoreAPI connectivity', async ({ request }) => {

    const response = await request.get(
        'https://fakestoreapi.com/carts/1',
        { timeout: 30000 }
    );

    console.log('Status:', response.status());
    console.log('Status Text:', response.statusText());
    console.log('Content Type:', response.headers()['content-type']);

    console.log('Response:', (await response.text()).substring(0, 500));

});






















})