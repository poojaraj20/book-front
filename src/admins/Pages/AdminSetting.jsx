import React, { useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'

function AdminSetting() {
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    password: "",
    cpassword: "",
    profile: ""
  })
  const [preview,setPreview]=useState("")
    const handleUpload=async(e)=>{
    setAdminDetails({...adminDetails,profile:e.target.files[0]})
    console.log(adminDetails.profile);
    const url =URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
    console.log(preview);
 
    
    
    
  }
  const handleProfileUpdate=async()=>{
    console.log(adminDetails);
    
  }

  return (
    <div>
      <div>
        <AdminHeader />
        <div className="row flex h-150">
          <div className="flex flex-col items-center">
            <AdminSidebar />
          </div>

          {/* Main content area */}
          <div className="col flex flex-col justify-start w-full px-10 py-6">
            <h2 className="text-center text-2xl font-semibold mb-6">Settings</h2>

            {/* Two column layout */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
              
              {/* Left text */}
              <div className="w-full md:w-1/2 text-justify text-gray-700 leading-relaxed">
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Ab minus assumenda suscipit, doloribus omnis fuga vero dolorem
                  necessitatibus blanditiis odio autem excepturi fugiat temporibus asperiores
                  explicabo quos? Obcaecati, rerum excepturi? Nihil nostrum eligendi error
                  possimus dolores nulla adipisci natus, explicabo sint consequatur provident
                  saepe pariatur. Numquam sed ullam iste cumque qui! Voluptas, repellat
                  perferendis dolorem officia sunt iste culpa sequi. Tenetur impedit corrupti
                  culpa!
                </p>
              </div>

              {/* Right Card */}
              <div className="w-full md:w-1/2 bg-[#3b1e0f] text-white rounded-xl p-6 shadow-lg flex flex-col items-center">
                {/* Avatar */}
                <input id='profile' type="file" onChange={e=>handleUpload(e)}/>
                <img 
                  src={preview?preview:"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} 
                  alt="Avatar" 
                  className="w-28 mb-4 rounded-full"
                />

                {/* Form */}
                <div className="w-full">
                  <div className="mb-4">
                    <label className="block mb-2 text-sm">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      value={adminDetails.username}
                      onChange={(e) => setAdminDetails({...adminDetails, username: e.target.value})}
                      className="w-full px-3 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block mb-2 text-sm">Your Password</label>
                    <input 
                      type="password" 
                      placeholder="password" 
                      value={adminDetails.password}
                      onChange={(e) => setAdminDetails({...adminDetails, password: e.target.value})}
                      className="w-full px-3 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block mb-2 text-sm">Confirm Password</label>
                    <input 
                      type="password" 
                      placeholder="Confirm password" 
                      value={adminDetails.cpassword}
                      onChange={(e) => setAdminDetails({...adminDetails, cpassword: e.target.value})}
                      className="w-full px-3 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>

                  <button  onClick={handleProfileUpdate} className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-md text-white font-medium">
                   update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSetting
