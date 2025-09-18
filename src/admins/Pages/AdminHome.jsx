import React from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'

function AdminHome() {
  return (
    <div>
   
   <AdminHeader/>
   <div className="row flex h-150">
    <div className=" flex flex-col items-center">
      <AdminSidebar/>
    </div>
    <div className="col flex justify-around h-40">
<div className='bg-green-300 mx-10 p-10 rounded-2xl text-center shadow-2xl'>
  <p >total no of books</p>
  <p className='text-2xl font-extra-bolder'>100+</p>
</div>
<div className='bg-yellow-300  mx-10 p-10 rounded-2xl text-center shadow-2xl'>
  <p>total no of users</p>
   <p className='text-2xl font-extra-bolder'>100+</p>
</div>
<div className='bg-blue-300  mx-10 p-10 rounded-2xl text-center shadow-2xl'>
    <p>total no of employees</p>
   <p className='text-2xl font-extra-bolder'>100+</p>
</div>
    </div>
   </div>
    </div>
  )
}

export default AdminHome
