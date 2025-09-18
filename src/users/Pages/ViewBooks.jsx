import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'

import { Button } from 'flowbite-react'
import { MdPreview } from "react-icons/md";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { HiOutlineArrowRight, HiShoppingCart } from "react-icons/hi";
import { useParams } from 'react-router';
import { getABookAPI } from '../../services/allAPI';
import { URLserver } from '../../services/URLserver';
function ViewBooks() {
  const  {id} =useParams()
  console.log(id);
  const [token,setToken]=useState("")
  const [bookData,setBookData]=useState({})
  const [UploadedImages,setUploadedImages]=useState([])
  const getABook=async(id)=>{
       const reqHeader={
        Authorization :`Bearer ${token}`
      }
    try{
      const result=await getABookAPI(id,reqHeader)
      console.log(result);
      setBookData(result.data)
      setUploadedImages(result.data.UploadedImages)
      

    }
    catch(err)
    {
      console.log(err);
      
    }

  }
   useEffect(()=>{
     setToken(sessionStorage.getItem("token")) 
    },[token])
    console.log(token);
    
  useEffect(()=>{
    if(token){
  getABook(id)
    }},[token])
   const [openModal, setOpenModal] = useState(false);
  return (
    <div>
   <Header/>
  
   <div className='flex flex justify-around  mt-40 p-20 mx-20 border'>
    <div className='w-2/5'><img src={bookData?.imageUrl} alt="" width={"200px"} /></div>
    <div className='w-3/5'>
    <div className='flex justify-end'>
        <h3 className='text-3xl my-5'><MdPreview onClick={() => setOpenModal(true)} /></h3>

        
    </div>
<Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>uploaded images</ModalHeader>
        <ModalBody>
          <div className="space-y-6 flex justify-around">
            
            {
           UploadedImages? UploadedImages.map((item)=>(
               <div><img src={`${URLserver}/uploads/${item}`} width={'100px'} height={'100px'} alt="" />
           </div>
      

              )):"no images"
            }
          </div>
        </ModalBody>
      
   
      </Modal>

     <h3 className='text-2xl'>{bookData?.title}</h3>
     <p>- {bookData?.author}</p>
     <p>publisher:{bookData?.publisher}</p>
     <p>language:{bookData?.language}</p>
     <p>{bookData?.noofpages}</p>
     <p>seller mail: {bookData?.userMail}</p>
     <p>real price:{bookData?.price}</p>
     <p>isbn:{bookData?.isbn}</p><p>{bookData?.abstract}</p>
     <div className="flex flex-wrap gap-2">
      <Button>
        <HiShoppingCart className="mr-2 h-5 w-5" />
        Buy now
      </Button>
      <Button>
        Choose plan
        <HiOutlineArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
    </div>
   </div>
    </div>
  )
}

export default ViewBooks
