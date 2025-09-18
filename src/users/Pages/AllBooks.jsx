import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Pagefooter from '../../components/Pagefooter'
import { Button } from 'flowbite-react'
import { FiSearch } from "react-icons/fi";
import { Card } from 'flowbite-react';
import { getAllBookAPI } from '../../services/allAPI';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import {SearchContext} from '../../context/SearchContextShare';

function AllBooks() {
  const {searchKey,setSearchKey}=useContext(SearchContext)
  console.log(searchKey);
  

  // to hold token
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const [tempData, setTempData] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  // API call to get books
  const getAllBooks = async (searchKey,token) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    try {
      const result = await getAllBookAPI(searchKey,reqHeader)
      console.log(result);
      setAllBooks(result.data)
      setTempData(result.data) // assign book details
    } catch (err) {
      console.log(err);
    }
  }

  // filter handler
  const handleFilter = (data) => {
    if (data === 'no-filter') {
      setAllBooks(tempData)
    } else {
      setAllBooks(
        tempData.filter(
          (item) => item.category?.toLowerCase().trim() === data.toLowerCase().trim()
        )
      )
    }
  }

  // search handler
  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setAllBooks(tempData)
    } else {
      setAllBooks(
        tempData.filter(
          (item) => item.title?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }
  }

  // to get token
  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
  }, [])

  useEffect(() => {
    if (token) {
      getAllBooks(searchKey,token)
    }
  }, [token,searchKey])

  return (
    <div>
      <Header />
      <h1 className='text-center text-4xl mt-20'>Collections</h1>

      {/* Search Bar */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
        <div className="sm:col-span-4">
          <div className="mt-2">
            <div className="flex justify-between items-center rounded-md bg-white pl-3 outline outline-1 outline-gray-300 focus-within:outline-2 focus-within:outline-indigo-600">
              <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm">Book Name :{""}</div>
              <input
              value={searchKey}
              onChange={e=>setSearchKey(e.target.value)}
                id="username"
                name="username"
                type="text"
              
                placeholder="Search book..."
                className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm"
              />
              <Button className='bg-green-400' onClick={handleSearch}>
                Search <FiSearch className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex mt-10">
        {/* Sidebar Filter */}
        <div className="w-64 flex-none border-r border-gray-200">
          <h1 className='mb-3 p-5 text-3xl'>Filters</h1>

          <div className='mb-1 p-2'>
            <input type="radio" onClick={() => handleFilter('literary fiction')} id='literary' name="filter" />
            <label htmlFor="literary" className='ml-2'>Literary Fiction</label>
          </div>

          <div className='mb-1 p-2'>
            <input type="radio" onClick={() => handleFilter('philosophy')} id='philosophy' name="filter" />
            <label htmlFor="philosophy" className='ml-2'>Philosophy</label>
          </div>

          <div className='mb-1 p-2'>
            <input type="radio" onClick={() => handleFilter('thriller')} id='thriller' name="filter" />
            <label htmlFor="thriller" className='ml-2'>Thriller</label>
          </div>

          <div className='mb-1 p-2'>
            <input type="radio" onClick={() => handleFilter('romance')} id='romance' name="filter" />
            <label htmlFor="romance" className='ml-2'>Romance</label>
          </div>

          <div className='mb-1 p-2'>
            <input type="radio" onClick={() => handleFilter('no-filter')} id='no-filter' name="filter" />
            <label htmlFor="no-filter" className='ml-2'>No Filter</label>
          </div>
        </div>

        {/* Books Section */}
<div className="flex-1">
  <section className="py-12 text-center">
    {allBooks && allBooks.length > 0 ? (
      <div className="flex flex-wrap justify-evenly p-5">
        {allBooks.map((item, index) => (
          item?.status !== "pending" && item?.status !== "sold" && (  // ✅ filter by status
            <Link to={`/Viewbook/${item._id}`} key={index}>
              <Card className="w-60 p-4 shadow-md hover:shadow-lg transition">
                <img
                  src={item.imageUrl || "https://via.placeholder.com/150"}
                  alt={item.title || "Book Image"}
                  className="h-64 w-full object-cover"
                />
                <h5 className="text-2xl font-bold mt-4">{item.title}</h5>
                <p className="font-normal text-gray-700">Price: {item.price}</p>
              </Card>
            </Link>
          )
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-600">No books available</p>
    )}
  </section>
</div>

      </div>

      <Pagefooter />
    </div>
  )
}

export default AllBooks
