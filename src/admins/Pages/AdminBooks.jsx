import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import AdminHeader from "../Components/AdminHeader";
import AdminSidebar from "../Components/AdminSidebar";
import {
  adminApprovedBookAPI,
  getAdminAllBookAPI,
  getAdminAllUsersAPI,
} from "../../services/allAPI";

function AdminBooks() {
  const [bookStatus, setBookStatus] = useState(true);
  const [userStatus, setUserStatus] = useState(false);
  const [userBooks, setUserBooks] = useState([]);
  const [token, setToken] = useState("");
  const [allUsers, setAllUsers] = useState([]);

  // fetch all books
  const getAllBooksAdmin = async (token) => {
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await getAdminAllBookAPI(reqHeader);
      console.log("Books API raw result:", result.data);

      if (Array.isArray(result.data)) {
        setUserBooks(result.data);
      } else if (result.data && Array.isArray(result.data.books)) {
        setUserBooks(result.data.books);
      } else {
        setUserBooks([]);
      }
    } catch (err) {
      console.log("Error fetching books:", err);
      setUserBooks([]);
    }
  };

  // approve book
  const handleApprove = async (book) => {
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await adminApprovedBookAPI(book, reqHeader);
      console.log("Book approved:", result.data);
      getAllBooksAdmin(token); // refresh
    } catch (err) {
      console.log("Error approving book:", err);
    }
  };

  // fetch all users
  const getAllUsers = async () => {
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await getAdminAllUsersAPI(reqHeader);
      console.log("Users fetched:", result.data);
      setAllUsers(result.data || []);
      setBookStatus(false);
      setUserStatus(true);
    } catch (err) {
      console.log("Error fetching users:", err);
      setAllUsers([]);
    }
  };

  // get token once
  useEffect(() => {
    const savedToken = sessionStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // fetch books when token is ready
  useEffect(() => {
    if (token) {
      getAllBooksAdmin(token);
    }
  }, [token]);

  return (
    <div>
      <AdminHeader />
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/4">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="w-3/4 p-6">
          <h1 className="text-4xl font-extrabold text-center mt-2">Admin Panel</h1>

          {/* Tabs */}
          <div className="flex justify-center mt-5">
            <p
              className={`border p-3 m-2 cursor-pointer ${bookStatus ? "border-b-0 font-bold" : ""
                }`}
              onClick={() => {
                setBookStatus(true);
                setUserStatus(false);
              }}
            >
              Books List
            </p>
            <p
              className={`border p-3 m-2 cursor-pointer ${userStatus ? "border-b-0 font-bold" : ""
                }`}
              onClick={getAllUsers}
            >
              Users
            </p>
          </div>

          {/* Books Section */}
          {bookStatus && (
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {userBooks.length > 0 ? (
                userBooks.map((item, index) => (
                  <Card
                    key={index}
                    className="max-w-sm"
                    imgSrc={item.imageUrl || "https://via.placeholder.com/150"}
                  >
                    <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                      {item.title}
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      {item.author}
                    </p>
                    <p className="font-semibold text-blue-600">
                      Price: ${item.price}
                    </p>

                    {item.status === "pending" ? (
                      <Button onClick={() => handleApprove(item)}>
                        Approve
                        <svg
                          className="-mr-1 ml-2 h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 
                            0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 
                            11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 
                            0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </Button>
                    ) : item.status === "approved" ? (
                      <img
                        src="https://media.baamboozle.com/uploads/images/82679/1628851803_516365_url.gif"
                        width="100px"
                        alt="Approved"
                      />
                    ) : null}
                  </Card>
                ))
              ) : (
                <div className="text-center mt-10">
                  <img
                    src="/nobook.png"
                    alt="No books"
                    className="mx-auto w-40 h-40"
                  />
                  <p className="text-red-600 font-semibold mt-2">
                    No Book Added Yet
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Users Section */}
          {userStatus && (
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {allUsers.length > 0 ? (
                allUsers.map((item, index) => (
                  <Card
                    key={index}
                    className="max-w-sm bg-amber-50 shadow-md rounded-lg"
                  >
                    <img
                      src={item.
                        profile == "" ? 'https://static.vecteezy.com/system/resources/previews/016/259/007/non_2x/user-icon-design-free-vector.jpg' : `${item.profile}`
                      }
                      alt="User"
                      width="120px"
                      className="mx-auto rounded-full mt-4"
                    />
                    <h5 className="text-lg font-bold tracking-tight text-gray-900 mt-4">
                      ID: {item._id}
                    </h5>
                    <h5 className="text-lg font-semibold text-gray-900">
                      Name: {item.name}
                    </h5>
                    <h5 className="text-lg text-gray-700">Email: {item.email}</h5>
                  </Card>
                ))
              ) : (
                <p className="text-center text-red-600 font-semibold mt-4">
                  No registered users found
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminBooks;
