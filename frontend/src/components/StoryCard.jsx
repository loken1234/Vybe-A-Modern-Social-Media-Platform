import React from 'react'
import dpimage from "../../public/dpimage.webp";
import { FiPlusCircle } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../App';

function StoryCard({ ProfileImage, userName, story }) {

  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);

  const handleViewers = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/story/view/${story._id}`, { withCredentials: true });
    } catch (error) {
      console.log(error);
    }
  }

  const handleClick = () => {
    if (!story && userName == "Your Story") {
      navigate(`/uploads`);
    } else if (story && userName == "Your Story") {
      handleViewers();
      navigate(`/story/${userData?.user?.userName}`);
    } else {
      handleViewers();
      navigate(`/story/${userName}`);
    }
  }

  return (
    <div className="flex flex-col w-[80px]" >
      <div className={`w-[80px] h-[80px] ${story ? "bg-gradient-to-b from-blue-500 to-blue-950" : ""} rounded-4xl flex justify-center items-center relative`} onClick={handleClick}>
        <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden '>
          <img
            src={ProfileImage || dpimage}
            alt="profile"
            className='w-full h-full object-cover'
          />
          {!story && userName == "Your Story" && <div>
            <FiPlusCircle className="absolute bottom-[8px] right-[10px] bg-white text-black rounded-full w-[22px] h-[22px]" onClick={() => navigate(`/uploads`)} />
          </div>}
        </div>
      </div>
      <div className="text-[14px] text-center truncate w-full text-white">
        {userName}
      </div>
    </div>
  )
}

export default StoryCard

