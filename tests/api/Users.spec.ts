import {test,expect} from '@playwright/test'
import { RandomDataUtil } from '../../utils/dataGenerator'
import { RoutesData} from '../../api/endpoints/Routes'
import dotenv from 'dotenv'
import fs from 'fs'
import Ajv from 'ajv'
dotenv.config();

const userid:number=Number(process.env.USER_ID);
let createduserid:number=0;
test.describe('User API Testing',()=>{


test('@api Get All Users',async ({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_ALL_USERS}`);
    const responsebody=await response.json();
    
    console.log(responsebody);
    expect(responsebody.length).toBe(10);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');


})    

test('@api Get Single User',async ({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_USER(userid)}`);
    const responsebody=await response.json();
    
    console.log(responsebody);
   
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');
    expect(responsebody.email).toBe('john@gmail.com');
    expect(responsebody.username).toBe('johnd');


})  

test('@api Create a New User',async ({request})=>{

    const userRequestPayload=RandomDataUtil.generateUserPayload();
    const response=await request.post(`${RoutesData.BASE_URL}${RoutesData.POST_ADD_NEW_USER}`,{data:userRequestPayload});
    const responsebody=await response.json();
    
    console.log(JSON.stringify(responsebody,null,2));
   
    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe('Created');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');
    expect([1, 11]).toContain(responsebody.id);
    createduserid=responsebody.id;


}) 

test('@api Update a New User',async ({request})=>{

    const userRequestPayload=RandomDataUtil.generateUserUpdatePayload();
    const response=await request.put(`${RoutesData.BASE_URL}${RoutesData.PUT_UPDATE_USER(createduserid)}`,{data:userRequestPayload});
    const responsebody=await response.json();
    
    console.log(JSON.stringify(responsebody,null,2));
   
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');
    


})

test('@api Delete a New User',async ({request})=>{

    
    const response=await request.delete(`${RoutesData.BASE_URL}${RoutesData.DELETE_USER(createduserid)}`);  
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');
    console.log(response);
    


})

test('@api Get Single User-Schema Testing',async ({request})=>{

    const response=await request.get(`${RoutesData.BASE_URL}${RoutesData.GET_SINGLE_USER(userid)}`);
    const responsebody=await response.json();

    const userschemafilepath='./api/schemas/user_api_schema.json';
    const filecontent=fs.readFileSync(userschemafilepath,'utf-8');
    const userjsonschema=JSON.parse(filecontent);
    
    console.log(responsebody);
   
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['connection']).toBe('keep-alive');
    expect(responsebody.email).toBe('john@gmail.com');
    expect(responsebody.username).toBe('johnd');

    const ajv=new Ajv();
    const validate=ajv.compile(userjsonschema);
    const isValid=validate(responsebody);
    expect(isValid).toBeTruthy;


})







})