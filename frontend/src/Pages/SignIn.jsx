import React, { useState } from "react";
import logo from "/logo2.png"; // ✅ load from /public directly
import logo1 from "/logo1.png";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import axios from "axios";
import ClipLoader from "react-spinners/ClipLoader";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { serverUrl } from "../App";

function SignIn() {

  const [inputClicked, setInputClicked] = useState({
    username: false,
    password: false,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState('');

  const handleFocus = (field) => {
    setInputClicked((prev) => ({ ...prev, [field]: true }));
  };
  const handleBlur = (field, value) => {
    if (!value) setInputClicked((prev) => ({ ...prev, [field]: false }));
  };

  const handleSignIn = async () => {
    setLoading(true);
    setErr("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { userName, password },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      navigate("/");
    } catch (error) {
      console.log(error);
      setErr(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-b from-black to-gray-900 flex justify-center items-center py-10">
      <div className="w-[95%] sm:w-[85%] md:w-[75%] lg:max-w-4xl bg-white rounded-3xl flex flex-col lg:flex-row overflow-hidden border-2 border-[#1a1f23] shadow-[0_8px_25px_rgba(0,0,0,0.3)]">

        {/* ---------- LEFT SIDE ---------- */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center py-10 px-6 gap-6 min-h-137.5">
          {/* Logo */}
          <div className="flex gap-2.5 items-center text-[22px] font-semibold mt-3">
            <span>Sign In to</span>
            <img src={logo} alt="logo" className="w-20 h-auto" />
          </div>

          {/* Username */}
          <div className="relative w-[90%]">
            <label
              htmlFor="username"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.username || userName
                  ? "-top-2.5 text-sm text-gray-600"
                  : "top-3 text-gray-500"
                }`}
            >
              Enter Username
            </label>
            <input
              id="username"
              type="text"
              onFocus={() => handleFocus("username")}
              onBlur={(e) => handleBlur("username", e.target.value)}
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
              className="w-full h-13 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {/* Password */}
          <div className="relative w-[90%]">
            <label
              htmlFor="password"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.password || password
                  ? "-top-2.5 text-sm text-gray-600"
                  : "top-3 text-gray-500"
                }`}
            >
              Enter Your Password
            </label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              onFocus={() => handleFocus("password")}
              onBlur={(e) => handleBlur("password", e.target.value)}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full h-13 border-2 border-black rounded-2xl px-5 pr-12 outline-none focus:border-gray-700 transition"
              required
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl text-gray-800 cursor-pointer"
            >
              {showPassword ? <IoIosEye /> : <IoIosEyeOff />}
            </div>
          </div>

          <div className='w-[90%] flex justify-start text-gray-800 text-[14px] cursor-pointer hover:text-black transition  mb-2 '
            onClick={() => navigate("/forgot-password")}>
            Forgot Password
          </div>

          {err && <div className='w-[90%] flex justify-center text-red-600 text-[14px] cursor-pointer hover:text-black transition  mb-2 '>
            {err}
          </div>}

          {/* Sign In Button */}
          <button
            className="w-[90%] h-13 mt-8 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition flex justify-center items-center text-[16px]"
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? <ClipLoader color="white" size={28} /> : "Sign In"}
          </button>

          {/* Footer Text */}
          <p
            className="cursor-pointer text-gray-800 text-[14px] mt-2"

          >
            Want to create a new account?{" "}
            <span className="border-b-2 border-b-black pb-0.5 text-black" onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p>
        </div>

        {/* ---------- RIGHT SIDE ---------- */}
        <div className="hidden lg:flex w-1/2 bg-black text-white flex-col justify-center items-center p-10 text-center">
          <img src={logo1} alt="logo" className="w-[45%] mb-5" />
          <p className="text-gray-300 text-[16px] font-medium tracking-wide">
            Not Just a Platform, It’s a <span className="text-white">VYBE</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
