import React from 'react';
import logo from "../../public/logo1.png";
import { FaRegHeart } from "react-icons/fa6";
import dpimage from "../../public/dpimage.webp";
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import axios from 'axios';
import OtherUser from './OtherUser';
import { serverUrl } from '../App';
export default function LeftHome() {
  
  const { userData , suggestedUsers} = useSelector(state => state.user);
  const dispatch = useDispatch();

  const handleLogOut = async()=>{
    try{
      const result = await axios.get(`${serverUrl}/api/auth/signout`,{withCredentials:true}); 
      dispatch(setUserData(null));
    }catch(error){
       console.log(error);
    }
  }

  return (
    <div className='w-[25%] hidden lg:block min-h-screen bg-black border-r-2 border-gray-900'>

      {/* Header */}
      <div className='w-full h-[100px] flex justify-between items-center p-[20px]'>
        <img src={logo} alt="logo" className='w-[80px]' />
        <FaRegHeart className="text-white w-[25px] h-[25px]" />
      </div>

      {/* User Info */}
      <div className='flex items-center justify-between w-full gap-[10px] px-[10px] border-b-2 border-b-gray-900 py-[10px] '>
        {/* Profile Image and Text */}
        <div className='flex items-center gap-[10px]'>
          <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
            <img
              src={userData?.user?.profileImage || dpimage}
              alt="profile"
              className='w-full h-full object-cover'
            />
          </div>

          {/* Name and Username */}
          <div>
            <div className='text-[18px] text-white font-semibold'>
              {userData?.user?.userName || "Username"}
            </div>
            <div className='text-[15px] text-gray-400 font-semibold'>
              {userData?.user?.name || "Name"}
            </div>
          </div>
        </div>

        {/* Log Out */}
        <div className='text-blue-500 font-semibold cursor-pointer' onClick={handleLogOut}>Log Out</div>
      </div>

      <div className="w-full flex flex-col gap-[20px] p-[20px] max-h-[calc(100vh-220px)] overflow-y-auto">
        <h1 className="text-[white] text-[19px]">
          Suggested Users
        </h1>
        {suggestedUsers && suggestedUsers?.users?.map((user, index) => {
          return <OtherUser key={user._id || index} user={user}></OtherUser>
        })}
      </div>
    </div>
  );
}
