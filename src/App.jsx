import { Route, Routes } from 'react-router';
import './App.css';
import Home from './users/Pages/Home';
import { useEffect, useState } from 'react';
import Preload from './components/Preload';
import Auths from './Pages/Auths';
import AllBooks from './users/Pages/AllBooks';
import ViewBooks from './users/Pages/ViewBooks';
import Careers from './users/Pages/Careers';
import Contact from './users/Pages/Contact';
import Profile from './users/Pages/Profile';
import Pnf from './Pages/Pnf';
import AdminBooks from './admins/Pages/AdminBooks';
import AdminHome from './admins/Pages/AdminHome';
import AdminCareers from './admins/Pages/AdminCareers';
import AdminSetting from './admins/Pages/AdminSetting';
import EditProfile from './users/Components/Editprofile';


function App() {
  const [isLoading, setIsloading] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsloading(true);
    }, 4000);
  }, []);



  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auths />} />
        <Route path="/register" element={<Auths register />} />
      <Route path="/allbooks" element={<AllBooks />} />
      <Route path="/Viewbook/:id" element={<ViewBooks />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin-home" element={<AdminHome />} />
         <Route path="/admin-books" element={<AdminBooks />} />
          <Route path="/Editprofile" element={<EditProfile />} />
           <Route path="/admin-careers" element={<AdminCareers />
          } />
           <Route path="/admin-settings" element={<AdminSetting />} />
       <Route path="*" element={<Pnf />} />
      </Routes>
    </>
  );
}

export default App;
