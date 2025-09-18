import { commonAPI } from "./commonAPI"
import { URLserver } from "./URLserver"


 //api calls
 export const registerAPI=(reqBody)=>{
 return commonAPI('POST',`${URLserver}/api/register`,reqBody,{})
 }
 export const loginAPI=(reqBody)=>{
 return commonAPI('POST',`${URLserver}/api/login`,reqBody,{})
}
export const GoogleloginAPI=(reqBody)=>{
    return commonAPI('POST',`${URLserver}/api/google-login`,reqBody,{})
   }
export const UploadBookAPI =(reqBody,reqHeader)=>{
    return commonAPI('POST',`${URLserver}/api/addBook`,reqBody,reqHeader)
   }
    export const getHomeBookAPI =()=>{
    return commonAPI('GET',`${URLserver}/api/homeBooks`)
   }
       export const getAllBookAPI =(searchKey,reqHeader)=>{
    return commonAPI('GET',`${URLserver}/api/allBooks?search=${searchKey}`,"",reqHeader)
   }
          export const getABookAPI =(id, reqHeader)=>{
    return commonAPI('GET',`${URLserver}/api/getABook/${id}`,"",reqHeader)
   }
   //...........................admin.......................................
          export const getAdminAllBookAPI =(reqHeader)=>{
    return commonAPI('GET',`${URLserver}/api/admin-allBooks`,"",reqHeader)
   }
             export const adminApprovedBookAPI =(reqHeader,reqBody)=>{
    return commonAPI('PUT',`${URLserver}/api/admin-approvedBook`,reqBody,reqHeader)
   }

             export const getAdminAllUsersAPI =(reqHeader)=>{
    return commonAPI('GET',`${URLserver}/api/admin-allUsers`,"",reqHeader)
   }
              export const updateAdminAPI =(reqHeader,reqBody)=>{
    return commonAPI('PUT',`${URLserver}/api/updateAdmin`,reqBody,reqHeader)
   }

 