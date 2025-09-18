import React from 'react'
import Header from '../Components/Header'
import { FiSearch } from "react-icons/fi";
import { Label, Textarea } from "flowbite-react";


import { Button, Card } from "flowbite-react";
import {  Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";


function Careers() {
   const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header/>
      <div className='p-20'>
        <h1 className='text-center mt-20 text-3xl'>Careers</h1>
        <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At inventore exercitationem fuga eos voluptatem eaque mollitia, explicabo cum est praesentium magnam aliquid, vero porro placeat blanditiis? Id aspernatur optio ad!
        Ex rem explicabo id magni velit libero adipisci voluptates voluptate animi facere sequi eaque deleniti, nobis amet, laboriosam pariatur dolores? Dolor consectetur neque voluptas aspernatur, quisquam rem temporibus obcaecati dicta!
        Beatae sint quidem fuga a similique pariatur, provident eaque est odit reprehenderit perspiciatis atque adipisci amet debitis numquam facere culpa id vel minima quas sunt quo! Facilis tempore harum natus!</p>
      </div>
        <div className="">
                      <div className="flex justify-between items-center rounded-md m-10 bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                        <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm/6"></div>
                        <input
                          id="username"
                          name="username"
                          type="text"
                          placeholder=""
                          className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                        />
                        <Button className='bg-green-400'>Search <FiSearch /></Button>
                      </div>
                    </div>
                    <div className="flex flex-row">
                      <div>
                        <Card className="max-w-sm bg-rose-300 w-200 ms-150 my-10">
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
       Store manager
      </h5>
      <ul className="font-normal text-gray-700 dark:text-gray-400">
       <li>kochi</li>
       <li>job type:</li>
       <li>salary</li>
       <li>qualification</li>
       <li>experinece</li>
       <li>description</li>
      </ul>
      <Button onClick={() => setOpenModal(true)} className='bg-blue-800'>
       Apply
        <svg className="-mr-1 ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </Button>
    </Card>
    <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Application form</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400 ">
              <input type="text" placeholder='Full name' className='w-80 p-2  rounded-2xl outline-2 me-3 my-2  ' />
              <input type="text" placeholder='Qualification' className='p-2  rounded-2xl outline-2 me-3 my-2' />
              <input type="text" placeholder='Email' className='w-80 p-2  rounded-2xl outline-2 me-3 my-2' />
              <input type="text" placeholder='phone no' className='p-2  rounded-2xl outline-2 me-3 my-2' />
            </p>
            <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                 <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="comment">Cover letter</Label>
      </div>
      <Textarea id="comment" placeholder="Leave a comment..." required rows={4} />
    </div>
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>I accept</Button>
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Decline
          </Button>
        </ModalFooter>
      </Modal>
                      </div>
                    </div>
  
    </div>
  )
}

export default Careers
