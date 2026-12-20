import React, { use, useState } from 'react';
import logo from '../../public/logo2.png';
import { IoIosEye, IoIosEyeOff } from 'react-icons/io';
import logo1 from '../../public/logo1.png';
import axios from 'axios';
import ClipLoader from 'react-spinners/ClipLoader';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import { serverUrl } from '../App';

function SignUp() {

  const [inputClicked, setInputClicked] = useState({
    name: false,
    username: false,
    email: false,
    password: false,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleFocus = (field) => {
    setInputClicked((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field, value) => {
    if (!value) {
      setInputClicked((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSignUp = async () => {
    setLoading(true);
    setErr("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name,
          userName,
          email,
          password,
        },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-linear-to-b from-black to-gray-900 flex justify-center items-center">
      <div className="w-[90%] lg:max-w-3xl bg-white rounded-2xl flex flex-col lg:flex-row overflow-hidden border-2 border-[#1a1f23] shadow-lg">

        {/* ---------- LEFT SIDE ---------- */}
        <div className="w-full lg:w-1/2 flex flex-col items-center p-6 gap-5">
          <div className="flex gap-2.5 items-center text-[20px] font-semibold mt-5">
            <span>Sign Up to</span>
            <img src={logo} alt="logo" className="w-17.5 h-auto" />
          </div>

          {/* Name */}
          <div className="relative w-[90%] mt-5">
            <label
              htmlFor="name"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.name || name
                ? '-top-2.5 text-sm text-gray-600'
                : 'top-3 text-gray-500'
                }`}
            >
              Enter Your Name
            </label>
            <input
              id="name"
              type="text"
              onFocus={() => handleFocus('name')}
              onBlur={(e) => handleBlur('name', e.target.value)}
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {/* Username */}
          <div className="relative w-[90%]">
            <label
              htmlFor="username"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.username || userName
                ? '-top-2.5 text-sm text-gray-600'
                : 'top-3 text-gray-500'
                }`}
            >
              Enter Username
            </label>
            <input
              id="username"
              type="text"
              onFocus={() => handleFocus('username')}
              onBlur={(e) => handleBlur('username', e.target.value)}
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {/* Email */}
          <div className="relative w-[90%]">
            <label
              htmlFor="email"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.email || email
                ? '-top-2.5 text-sm text-gray-600'
                : 'top-3 text-gray-500'
                }`}
            >
              Enter Your Email
            </label>
            <input
              id="email"
              type="email"
              onFocus={() => handleFocus('email')}
              onBlur={(e) => handleBlur('email', e.target.value)}
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {/* Password */}
          <div className="relative w-[90%]">
            <label
              htmlFor="password"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.password || password
                ? '-top-2.5 text-sm text-gray-600'
                : 'top-3 text-gray-500'
                }`}
            >
              Enter Your Password
            </label>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              onFocus={() => handleFocus('password')}
              onBlur={(e) => handleBlur('password', e.target.value)}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 pr-10 outline-none focus:border-gray-700 transition"
              required
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-[50%] -translate-y-1/2 text-2xl text-gray-800 cursor-pointer"
            >
              {showPassword ? <IoIosEye /> : <IoIosEyeOff />}
            </div>
          </div>
          {err && <p className="text-red-600">{err}</p>}
          {/* Sign Up Button */}
          <button
            className="w-[90%] h-12.5 mt-6 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition flex justify-center items-center"
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? <ClipLoader color="white" size={30} /> : 'Sign Up'}
          </button>

          {/* Sign In Text */}
          <p className="cursor-pointer text-gray-800 text-sm" onClick={() => navigate('/signin')}>
            Already have an account?{' '}
            <span className="border-b-2 border-b-black pb-0.75 text-black">
              Sign In
            </span>
          </p>
        </div>

        {/* ---------- RIGHT SIDE ---------- */}
        <div className="hidden lg:flex w-1/2 bg-black text-white flex-col justify-center items-center p-10 text-center">
          <img src={logo1} alt="logo" className="w-[40%]" />
          <p className="text-gray-300 text-[15px] mt-4 font-medium">
            Not Just a Platform, It's a VYBE
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
