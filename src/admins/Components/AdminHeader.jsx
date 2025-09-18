import React from 'react'

import { IoLogInSharp } from "react-icons/io5";


import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link } from 'react-router-dom';

function AdminHeader() {
  return (
 <div>
     <Navbar fluid rounded className='bg-rose-400  fixed top-0 left-0 w-full'>  
      <NavbarBrand href="/">
        <img src="https://static.vecteezy.com/system/resources/previews/018/926/432/original/book-flat-icon-png.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Book world</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Link to={'/login'}>
         <Button className='p-5 !bg-blue-800' > logOut <IoLogInSharp className='text-4xl'/></Button>
        </Link>
       
        <NavbarToggle />
      </div>
 
    </Navbar>
    <marquee behavior="" direction="left" className="mt-20">Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore numquam culpa cumque id et consectetur sapiente distinctio quia voluptatem enim provident at, suscipit, quo amet .</marquee>
      
    </div>
  )
}

export default AdminHeader
