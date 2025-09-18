import React, { useState, useEffect } from 'react'
import { IoLogInSharp } from "react-icons/io5";
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link } from 'react-router-dom';

function Header() {
  const [token, setToken] = useState("");
  const [userData, setUserData] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    let usertoken = sessionStorage.getItem("token");
    let userDetails = JSON.parse(sessionStorage.getItem('existingUser'));
    if (usertoken) {
      setToken(usertoken);
      setUserData(userDetails);
    }
  }, [token]);

  return (
    <div>
      <Navbar fluid rounded className='bg-rose-400 fixed top-0 left-0 w-full'>
        <NavbarBrand href="/">
          <img src="https://static.vecteezy.com/system/resources/previews/018/926/432/original/book-flat-icon-png.png"
            className="mr-3 h-6 sm:h-9"
            alt="Book Logo"
          />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Book World
          </span>
        </NavbarBrand>

        <div className="flex md:order-2 items-center relative">
          {token ? (
            <div className="relative">
              <img
                src={userData.profile}
                alt="profile"
                style={{ width: "50px", height: "50px", borderRadius: "50%", cursor: "pointer" }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              />

              {/* Dropdown */}
              {dropdownOpen && (
                <div style={styles.dropdown}>
                  <Link to="/profile" style={styles.dropdownItem}>Profile</Link>
                  <Link to="/settings" style={styles.dropdownItem}>Settings</Link>
                  <button style={styles.dropdownItem} onClick={() => {
                    sessionStorage.clear();
                    window.location.href = "/";
                  }}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to={'/login'}>
              <Button className='p-5 !bg-blue-800'>Login <IoLogInSharp className='text-4xl' /></Button>
            </Link>
          )}

          <NavbarToggle />
        </div>

        <NavbarCollapse>
          <NavbarLink href="/" active>Home</NavbarLink>
          <Link to="/allbooks">Books</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </NavbarCollapse>
      </Navbar>
    </div>
  );
}

export default Header;

// Inline CSS for dropdown
const styles = {
  dropdown: {
    position: "absolute",
    top: "60px",
    right: "0",
    backgroundColor: "white",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    width: "150px",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
  },
  dropdownItem: {
    padding: "10px",
    textDecoration: "none",
    color: "black",
    fontSize: "14px",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
    textAlign: "left"
  }
};
