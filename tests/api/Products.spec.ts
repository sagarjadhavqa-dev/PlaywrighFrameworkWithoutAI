import {test,expect} from '@playwright/test'
import { RoutesData } from '../../api/endpoints/Routes'
import dotenv from 'dotenv'
import { RandomDataUtil } from '../../utils/dataGenerator';
import Ajv from 'ajv';
import fs from 'fs';
dotenv.config();

let PRODUCT_ID:number=Number(process.env.PRODUCT_ID);
let CREATED_PRODUCT_ID:number=0;
test.describe.configure({mode:'serial'});
 
test('@api Get All Products',async({request})=>{

     const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_ALL_PRODUCTS}`);
     const responsebody=await response.json();

     expect(response.status()).toBe(200);
     console.log(responsebody);
     expect(response.statusText()).toBe('OK');

     expect(responsebody[0].id).toBe(1);
     expect(responsebody[0]).toHaveProperty('title','Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops');

     expect(responsebody[1]).toHaveProperty('category');
     expect(responsebody[5]).toHaveProperty('image');
     expect(responsebody.length).toBe(20);
})

test('@api Add a new Product',async({request})=>{

     const requestPayload=RandomDataUtil.generateProductPayload();

     const response=await request.post(`${RoutesData.BASE_URL}${RoutesData.POST_ADD_NEW_PRODUCT}`,{data:requestPayload});
     const responsebody=await response.json();

     expect(response.status()).toBe(201);
     console.log(responsebody);
     expect(response.statusText()).toBe('Created');
     
     expect(responsebody).toHaveProperty('id');
     CREATED_PRODUCT_ID=responsebody.id;
     expect(responsebody).toHaveProperty('title',requestPayload.title);
     expect(responsebody).toHaveProperty('description',requestPayload.description);
     expect(responsebody).toHaveProperty('category',requestPayload.category);



     
})

test('@api Get a Single Product',async({request})=>{

      const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_PRODUCT(PRODUCT_ID)}`);
      const responsebody=await response.json();
      console.log(responsebody);

      expect(response.ok).toBeTruthy();
      expect(response.status()).toBe(200);

      expect(responsebody).toHaveProperty('id',1);
      expect(responsebody).toHaveProperty('title','Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops');
      expect(responsebody).toHaveProperty('price',109.95);
      expect(responsebody.rating).toHaveProperty('rate',3.9);




})

test('@api Update a Single Product',async({request})=>{

     const requestPayload=RandomDataUtil.generateUpdatedProductPayload();

     const response=await request.put(`${RoutesData.BASE_URL}${RoutesData.PUT_UPDATE_PRODUCT(CREATED_PRODUCT_ID)}`,{data:requestPayload});
     const responsebody=await response.json();

     expect(response.status()).toBe(200);
     console.log(responsebody);
     expect(response.statusText()).toBe('OK');
     
     expect(responsebody).toHaveProperty('id');
     CREATED_PRODUCT_ID=responsebody.id;
     expect(responsebody).toHaveProperty('title',requestPayload.title);
     expect(responsebody).toHaveProperty('description',requestPayload.description);
     expect(responsebody).toHaveProperty('category',requestPayload.category);


})

test('@api Delete a Single Product',async({request})=>{

     

     const response=await request.delete(`${RoutesData.BASE_URL}${RoutesData.DELETE_PRODUCT(CREATED_PRODUCT_ID)}`);
     
     expect(response.status()).toBe(200);
     expect(response.statusText()).toBe('OK');
     
     


})

test('@api Get a Single Product-Schema Testing',async({request})=>{
   
     const productjsonschemafilepath:string='./api/schemas/product_api_schema.json';   
     const filecontent=fs.readFileSync(productjsonschemafilepath,'utf-8');
     const productschema=JSON.parse(filecontent);

      const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_PRODUCT(PRODUCT_ID)}`);
      const responsebody=await response.json();
      console.log(responsebody);

      expect(response.ok).toBeTruthy();
      expect(response.status()).toBe(200);

      expect(responsebody).toHaveProperty('id',1);
      expect(responsebody).toHaveProperty('title','Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops');
      expect(responsebody).toHaveProperty('price',109.95);
      expect(responsebody.rating).toHaveProperty('rate',3.9);

      const ajv=new Ajv();

      const validate=ajv.compile(productschema);
      const isValid=validate(responsebody);
      expect(isValid).toBeTruthy();






})