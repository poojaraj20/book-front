import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";   // ✅ fixed
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { GoogleloginAPI, loginAPI, registerAPI } from "../services/allAPI";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Auths({ register }) {
  // create a state for holding userdata
  const [userDetails, setUserdetails] = useState({
    username: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  // ✅ Register handler
  const handleRegister = async () => {
    const { username, email, password } = userDetails;
    if (!username || !email || !password) {
      toast("Please fill the form!");
    } else {
      try {
        const result = await registerAPI(userDetails);
        console.log(result);

        if (result.status === 200) {
          toast("Register successful!");
          setUserdetails({ username: "", email: "", password: "" });
          navigate("/login");
        } else {
          toast(result.response?.data || "Registration failed");
          setUserdetails({ username: "", email: "", password: "" });
        }
      } catch (err) {
        console.log("Register error:", err);
        toast("Something went wrong during registration");
      }
    }
  };

  // ✅ Login handler
  const handleLogin = async () => {
    const { email, password } = userDetails;
    if (!email || !password) {
      toast("Please fill the form!");
    } else {
      try {
        const result = await loginAPI(userDetails);
        console.log(result);

        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.user));
          sessionStorage.setItem("token", result.data.token);

          toast("Login successful!");
          setUserdetails({ username: "", email: "", password: "" });

          if (result.data.user.email === "admin@gmail.com") {
            navigate("/admin-home");
          } else {
            navigate("/");
          }
        } else {
          toast(result.response?.data || "Login failed");
          setUserdetails({ username: "", email: "", password: "" });
        }
      } catch (err) {
        console.log("Login error:", err);
        toast("Something went wrong during login");
      }
    }
  };

  // ✅ Google OAuth handler
  const handleGoogleAuth = async (credentialResponse) => {
    try {
      console.log(credentialResponse);
      const decode = jwtDecode(credentialResponse.credential);
      console.log(decode);

      const result = await GoogleloginAPI({
        username: decode.name,
        email: decode.email,
        password: "googlepswd",
        photo: decode.picture
      });

      console.log(result);

      if (result.status === 200) {
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user));
        sessionStorage.setItem("token", result.data.token);

        toast("Google login successful!");
        setUserdetails({ username: "", email: "", password: "" });

        navigate("/");
      } else {
        toast(result.response?.data || "Google login failed");
        setUserdetails({ username: "", email: "", password: "" });
      }
    } catch (err) {
      console.log("Google login error:", err);
      toast("Something went wrong with Google login");
    }
  };

  return (
    <div
      className="bg-[url('https://i.pinimg.com/originals/95/fc/9d/95fc9d6faecd2ecc13b1179ae07b3755.jpg')] bg-cover bg-top bg-fixed h-screen flex justify-center items-center text-center p-10"
    >
      <div>
        <div className="basis-128">
          <form className="flex max-w-md flex-col bg-white rounded-2xl gap-4 p-20">
            {register ? (
              <h1 className="text-center text-4xl">Register</h1>
            ) : (
              <h1 className="text-center text-4xl">Login</h1>
            )}

            <div className="text-center">
              {register && (
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="username">Username</Label>
                  </div>
                  <TextInput
                    onChange={(e) =>
                      setUserdetails({ ...userDetails, username: e.target.value })
                    }
                    id="username"
                    type="text"
                    placeholder="John Doe"
                    required
                  />
                </div>
              )}

              <div className="mb-2 block">
                <Label htmlFor="email">Your Email</Label>
              </div>
              <TextInput
                onChange={(e) =>
                  setUserdetails({ ...userDetails, email: e.target.value })
                }
                id="email"
                type="email"
                placeholder="name@flowbite.com"
                required
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Your Password</Label>
              </div>
              <TextInput
                onChange={(e) =>
                  setUserdetails({ ...userDetails, password: e.target.value })
                }
                id="password"
                type="password"
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember">Remember me</Label>
            </div>

            {register ? (
              <div className="text-center">
                <Button onClick={handleRegister} type="button">
                  Sign Up
                </Button>
                <p>
                  Already registered? <Link to={"/login"}>Login now</Link>
                </p>
              </div>
            ) : (
              <div className="text-center">
                <Button onClick={handleLogin} type="button">
                  Sign In
                </Button>
                <p>
                  New user? <Link to={"/register"}>Register Now</Link>
                </p>
                <div className="mt-4">
                  <p>.............. or ..............</p>
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      handleGoogleAuth(credentialResponse);
                    }}
                    onError={() => {
                      console.log("Google Login Failed");
                    }}
                  />
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Auths;
