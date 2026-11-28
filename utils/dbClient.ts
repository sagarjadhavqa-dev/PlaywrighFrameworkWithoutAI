import dotenv from 'dotenv'
import mysql from 'mysql2/promise'
dotenv.config();

export async function executeQuery(sql:string,param?:any[])
{
   const connect=await mysql.createConnection({

      host:process.env.DB_HOST,
      user:process.env.DB_USER,
      password:process.env.DB_PASSWORD,
      port:Number(process.env.DB_PORT)||3306,
      database:process.env.DB_NAME
    
    })

    const [result]=await connect.execute(sql,param);
    await connect.end();
    return result;

}
