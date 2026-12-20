import React from 'react'
import dp from "../../public/dpimage.webp";
import { useNavigate } from 'react-router-dom';
import { useDispatch} from 'react-redux';
import { setProfileData } from '../redux/userSlice';
import FollowButton from './FollowButton';

function OtherUser({user}) {

 const navigate = useNavigate();
 const dispatch = useDispatch();

  const handleprofile = () =>{
    dispatch(setProfileData(user));
    navigate(`/profile/${user.userName}`);
  }
  
  return (
    <div className="w-full h-[80px] flex items-center justify-between border-b-2 border-gray-800">
      <div className='flex items-center gap-[10px]'>
        <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden' onClick={handleprofile} >
          <img
            src={user?.profileImage || dp}
            alt="profile"
            className='w-full h-full object-cover'
          />
        </div>

        {/* Name and Username */}
        <div className='cursor-pointer' onClick={handleprofile}>
          <div className='text-[18px] text-white font-semibold'>
            {user?.userName || "Username"}
          </div>
          <div className='text-[15px] text-gray-400 font-semibold'>
            {user?.name || "Name"}
          </div>
        </div>
      </div>
      <FollowButton tailwind={"px-[12px] min-w-[95px] py-[6px] bg-[white] text-black text-[14px] font-semibold rounded-2xl cursor-pointer hover:bg-gray-200"} targetUserId={user._id}/>
    </div>
  )
}

export default OtherUser