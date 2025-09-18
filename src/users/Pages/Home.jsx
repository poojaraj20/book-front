import React, { useContext, useEffect, useState } from "react";
import Header from "../Components/Header";
import { Button, Card } from "flowbite-react";
import { PiBooksBold } from "react-icons/pi";
import Pagefooter from "../../components/Pagefooter";
import { getHomeBookAPI } from "../../services/allAPI";
import { Link, useNavigate } from "react-router";
import {SearchContext} from '../../context/SearchContextShare';

function Home() {
  const navigate=useNavigate()
  const {searchKey,setSearchKey}=useContext(SearchContext)

  const [homeBooks, setHomeBooks] = useState([]);

  // function to fetch books
  const getHomeBooks = async () => {
    try {
      const result = await getHomeBookAPI();
      console.log(result);
      setHomeBooks(result.data);
    } catch (err) {
      console.log(err);
    }
  };
  const handleSearch=()=>{
    const token =sessionStorage.getItem("token")
    if(searchKey==""){
      alert("pls enter the book title")
    }
    else if(!token){
      alert("pls login")
      navigate('/login')

    }
    else if(searchKey && token)
    {
navigate('/allBooks')
    }
    else{
      alert("somethimg wrong")
    }

  }

  // ✅ useEffect should be at top level, not inside getHomeBooks
  useEffect(() => {
    getHomeBooks();
  }, []);

  return (
    <>
      <Header />
      {/* Banner */}
      <section
        id="banner"
        className="bg-[url('https://wallpaperbat.com/img/20606-wallpaper-flower-pink-rose-books-bud-rose-flower-pink.jpg')] bg-cover bg-top bg-fixed h-screen flex justify-center items-center text-center p-10"
      >
        <div>
          <h1 className="text-3xl mt-28">Books are lights to life...</h1>
          <p>Where every tale finds its shore.</p>
          <div className="mt-4">
            <div className="flex items-center rounded-md bg-white pl-3 shadow outline-1">
              <PiBooksBold className="text-xl text-gray-500" />
              <input
              onChange={e=>setSearchKey(e.target.value)}
              value={searchKey}
              id="book"
                name="book"
                type="text"
                placeholder="Choose your books"
                className="block w-full py-1.5 px-3 text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <Button onClick={handleSearch}>search</Button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 text-center">
        <h2 className="text-4xl">New Arrivals</h2>
        <p className="text-2xl">Explore Our Latest Collections</p>
      </section>

      {homeBooks.length > 0 ? (
        <div className="flex flex-wrap justify-evenly p-5">
          {homeBooks.map((item, index) => (
            <Card key={index} className="w-60 p-4 shadow-md">
              <img
                src={item.imageUrl } 
                alt={item.title}
                className="h-64 w-full object-cover"
              />
              <h5 className="text-2xl font-bold mt-4">{item.title}</h5>
              <p className="font-normal text-gray-700">
                Price: {item.price }
              </p>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No books available</p>
      )}
      <div className="text-center m-4"><center><Link to={'/allBooks'}><Button>Explore more.</Button></Link></center></div>

      {/* Featured Author */}
      <section className="p-10 flex flex-wrap justify-evenly">
        <div className="w-1/2 p-5">
          <h3 className="text-2xl">Featured Author</h3>
          <h4 className="text-4xl mb-5">PRIYANKA CHOPRA</h4>
          <p className="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam
            deleniti quia tenetur, assumenda incidunt voluptate ipsa fuga
            architecto at ratione cupiditate...
          </p>
        </div>
        <div className="w-1/2 p-5 flex justify-center">
          <img
            src="https://imgeng.jagran.com/webstories/42435/priyanka-chopra-haircare-routine-for-lusturous---shiny-hair-1679477951.jpeg"
            alt="Priyanka Chopra"
            className="h-64 w-64 rounded-lg object-cover"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="text-center p-10">
        <h2 className="text-4xl">Testimonials</h2>
        <div className="flex justify-evenly p-5">
          <Card className="w-80 p-5 text-center">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.IKUc0iPw752B1lhhP_6kcgHaJQ?w=1080&h=1350&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Testimonial"
              className="h-64 w-64 rounded-full object-cover mx-auto"
            />
            <h5 className="font-bold mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem
              perferendis sit.
            </h5>
          </Card>
        </div>
      </section>

      <Pagefooter />
    </>
  );
}

export default Home;
