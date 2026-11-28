export const RoutesData={

  BASE_URL:"https://fakestoreapi.com/",

  //Authentication 

  AUTH:'auth/login',

  //Products
  GET_ALL_PRODUCTS:'products',
  POST_ADD_NEW_PRODUCT:'products',
  GET_SINGLE_PRODUCT:(id:number)=>`products/${id}`,
  PUT_UPDATE_PRODUCT:(id:number)=>`products/${id}`,
  DELETE_PRODUCT:(id:number)=>`products/${id}`,

  //Carts
  GET_ALL_CARTS:'carts',
  POST_ADD_NEW_CART:'carts',
  GET_SINGLE_CART:(id:number)=>`carts/${id}`,
  PUT_UPDATE_CART:(id:number)=>`carts/${id}`,
  DELETE_CART:(id:number)=>`carts/${id}`,

  //Users
  GET_ALL_USERS:'users',
  POST_ADD_NEW_USER:'users',
  GET_SINGLE_USER:(id:number)=>`users/${id}`,
  PUT_UPDATE_USER:(id:number)=>`users/${id}`,
  DELETE_USER:(id:number)=>`users/${id}`,

  


















}