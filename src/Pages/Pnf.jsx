import React from 'react';
import { Link } from 'react-router';

function Pnf() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="text-center">
        <img
          src="https://www.scopycode.com/includes/images/blog/404_error_page_not_found.gif"
          alt="404 Error Page Not Found"
          className="max-w-full h-auto"
          width="800px"
          height="800px"
        />
        <Link to={'/allbooks'}>
          <button className='bg-red-500 p-4 rounded-2xl m-5'>Buy Books</button></Link>
      
      </div>
    </div>
  );
}

export default Pnf;
