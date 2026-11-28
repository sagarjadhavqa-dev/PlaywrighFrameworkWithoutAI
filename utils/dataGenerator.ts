import { faker, Faker } from "@faker-js/faker";
import {Page} from '@playwright/test'

export class RandomDataUtil
{
  
 static getFirstName()
 {
   return faker.person.firstName();
    
 }

 static getLastName()
 {
  return faker.person.lastName();
 }

 static getFullName()
 {
  return `${this.getFirstName()} ${this.getLastName}`;
 }

 static getEmail()
 {
  return faker.internet.email();
 }

 static getPhoneNumber()
 {
  return faker.phone.number({style:'mobile'});
 }

 static getUsername()
 {
   return faker.internet.username();
 }

 static getPassword(passwordlength:number)
 {
    return faker.internet.password({length:passwordlength});
 }

 static getCountry()
 {
    return faker.location.country()
 }

 static getState()
 {
    return faker.location.state();
 }

 static getCity()
 {
    return faker.location.city();
 }

 static getStreet()
 {
    return faker.location.street().toString();
 }

 static getStreetAddress()
 {
    return faker.location.streetAddress();
 }

 static getZipcode()
 {
    return faker.location.zipCode();
 }

 static getLatitude()
 {
   return faker.location.latitude().toString();   
 }

 static getLongitude()
 {
    return faker.location.longitude().toString();
 }

 //Date & Time

 static getCurrentDate()
 {
     return faker.date.anytime().toISOString().split('T')[0];
 }

 static getRecentDate()
 {
   
  return faker.date.recent({days:10}).toISOString().split('T')[0];

 }

 static getFutureDate()
 {
   return faker.date.future({years:1}).toISOString().split('T')[0];
 }

 static getPastDate()
 {
  return faker.date.past({years:1}).toISOString().split('T')[0];
 }

 //Products

 static getProductName()
 {
  return faker.commerce.productName();
 }

 static getProductPrice()
 {
  return faker.commerce.price({min:1,max:500,dec:2});
 }

 static getProductDescription()
 {
  return faker.commerce.productDescription();
 }

 static getDepartment()
 {
  return faker.commerce.department();
 }

 static getImageURL()
 {
  return faker.image.url();
 }

 static getNumber()
 {
  return faker.number.int({min:1,max:999});
 }

 //API Payloads

 static generateInvalidLoginPayload()
 {
  return {
    username:this.getUsername(),
    password:this.getPassword(10)
  }
 }

 static generateProductPayload()
 {
  return{
    title: this.getProductName(),
    price:this.getProductPrice(),
    description:this.getProductDescription(),
    image:this.getImageURL(),
    category:'electronic'
  }
 }

 static generateUpdatedProductPayload()
 {
  return{
    title: `Updated ${this.getProductName()}`,
    price:this.getProductPrice(),
    description:this.getProductDescription(),
    image:this.getImageURL(),
    category:'electronic'
  }
 }

 static generateUserPayload()
 {
  return {
    email:this.getEmail(),
    username:this.getUsername(),
    password:this.getPassword(10),
    name:{
          firstname:this.getFirstName(),
          lastname:this.getLastName()
         },
    address:{
              city:this.getCity(),
              street:this.getStreet(),
              number:this.getNumber(),
              zipcode:this.getZipcode(),
              geolocation:{
                lat:this.getLatitude(),
                long:this.getLongitude()
              }

            },
     phone:this.getPhoneNumber()            

  }
 }

 static generateUserUpdatePayload()
 {
  return {
    email:this.getEmail(),
    username:`Updated ${this.getUsername()}`,
    password:this.getPassword(10),
    name:{
          firstname:this.getFirstName(),
          lastname:this.getLastName()
         },
    address:{
              city:this.getCity(),
              street:this.getStreet(),
              number:this.getNumber(),
              zipcode:this.getZipcode(),
              geolocation:{
                lat:this.getLatitude(),
                long:this.getLongitude()
              }

            },
     phone:this.getPhoneNumber()            

  }
 }

 static generateCartPayload(userId: number)
 {
   return {
      userId:userId,
      date:this.getCurrentDate(),
      products:[
       {productId:this.getNumber(),quantity:this.getNumber()}
      ]
    
   }
 }

 static generateUpdatedCartPayload(userId: number)
 {

  return {
      userId:userId,
      date:this.getCurrentDate(),
      products:[
        {productId:this.getNumber(),quantity:this.getNumber()}
        
      ]
    
   }

 }






}