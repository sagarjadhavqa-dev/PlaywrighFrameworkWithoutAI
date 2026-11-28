import * as fs from 'fs'
import {parse} from 'csv-parse/sync'
import * as XLSX from 'xlsx'

export class DataProvider{

   static readJson(filePath: string){

    const filecontent=fs.readFileSync(filePath,'utf-8')
    const logindata=JSON.parse(filecontent);
    return logindata;


   }

   static readCsv(filePath: string)
   {
       const fileContent=fs.readFileSync(filePath,'utf-8');
       const logindata=parse(fileContent,{columns:true,skip_empty_lines:true});
       return logindata;
   }

   static readExcel(filePath: string)
   {
       const workbook=XLSX.readFile(filePath);
       const sheetname=workbook.SheetNames[0];
       const sheet=workbook.Sheets[sheetname];

       const logindata=XLSX.utils.sheet_to_json(sheet,{header:1});
       return logindata;

   }


}