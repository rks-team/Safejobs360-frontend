import axios from "axios";
import { BASE_URL } from "./url";



export const api = axios.create({
   
    baseURL : BASE_URL,
})
 api.interceptors.request.use((config)=>{
        const token = localStorage.getItem("token");
        if(token){
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config
    });

// const API_URL = "http://localhost:5000/api";

// export async function api(path:string,details:object){
//     const response = await fetch(API_URL + path , {
//         method : "POST",
//         headers : {"Content-Type":"application/json"},
//         body : JSON.stringify(details),
//     });
//     const data = await response.json();
//      if(!response.ok){
//         throw new Error(data.message);
//      }
//      return data;
// }