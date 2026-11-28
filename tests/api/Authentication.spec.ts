import {test,expect} from '@playwright/test'
import { RoutesData } from '../../api/endpoints/Routes'
import dotenv from 'dotenv'
import { RandomDataUtil } from '../../utils/dataGenerator';
dotenv.config();

test('@api Valid Authentication',async({request})=>{

  const payload={
    username:`${process.env.API_USERNAME}`,
    password:`${process.env.API_PASSWORD}`

  }  
  

  const response=await request.post(`${RoutesData.BASE_URL}${RoutesData.AUTH}`,{data:payload});
  const responsebody=await response.json();
  console.log(responsebody);
   
  expect(responsebody).toHaveProperty('token'); 
  expect(response.status()).toBe(201);
  expect(response.statusText()).toBe('Created');  


})

test('@api Invalid Authentication',async({request})=>{

  const requestpayload=RandomDataUtil.generateInvalidLoginPayload()
  

  const response=await request.post(`${RoutesData.BASE_URL}${RoutesData.AUTH}`,{data:requestpayload});
  const responsebody=await response.text();
  console.log(responsebody);
   
 
  expect(response.status()).toBe(401);
  expect(responsebody).toContain('username or password is incorrect');
   


})