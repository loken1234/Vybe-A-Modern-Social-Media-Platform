import React from 'react'
import { GoHomeFill } from "react-icons/go"
import { FiPlusSquare, FiSearch } from "react-icons/fi"
import { RxVideo } from "react-icons/rx"
import dpimage from "../../public/dpimage.webp";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
function Nav() {
  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);
  return (
    <div className="w-[90%] lg:w-[40%] h-[80px] bg-black flex items-center justify-around fixed bottom-[20px] rounded-full shadow-2xl shadow-[#000000] z-[100]">
      <div onClick={() => navigate("/")}><GoHomeFill className="text-white w-[25px] h-[25px] cursor-pointer"></GoHomeFill> </div>
      <div onClick={()=>navigate(`/search`)}><FiSearch className="text-white w-[25px] h-[25px] cursor-pointer "></FiSearch></div>
      <div><FiPlusSquare className="text-white w-[25px] h-[25px] cursor-pointer " onClick={()=>navigate(`/uploads`)}></FiPlusSquare></div>
      <div><RxVideo className="text-white w-[25px] h-[25px] cursor-pointer" onClick={()=>navigate("/loops")}></RxVideo></div>
      <div className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden cursor-pointer ' onClick={() => { navigate(`/profile/${userData?.user?.userName}`) }} >
        <img
          src={userData?.user?.profileImage || dpimage}
          alt="profile"
          className='w-full h-full object-cover'
        />
      </div>
    </div>
  )
}

export default Nav