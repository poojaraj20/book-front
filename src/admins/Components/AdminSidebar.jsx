import React from 'react'
import { Link } from 'react-router'


function AdminSidebar() {
  return (
    <div>
      <div className='flex flex-col bg-rose-400 justify-center p-5 w-50 h-160'>
        <img src="https://tse4.mm.bing.net/th/id/OIP.-DNl2kWaAtor4Hz9V7mk6QHaGN?w=860&h=721&rs=1&pid=ImgDetMain&o=7&rm=3" width={'500px'} alt="" />
        <h1 className='text-center my-3 text-3xl'>Admin</h1>
        <ul className='text-center m-3'>
         <Link to='/admin-home'> <li className=' bg-blue-400  text-xl my-3'>home</li></Link>
       <Link to={'/admin-books'}> <li className=' text-xl my-3'>allbooks</li></Link>
        <Link to={'/admin-careers'}> <li className=' text-xl my-3'>careers</li></Link>
         <Link to={'/admin-settings'}> <li className=' text-xl'>settings</li></Link>
        </ul>
      </div>
    
    </div>
  )
}

export default AdminSidebar
