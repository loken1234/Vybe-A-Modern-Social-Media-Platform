import React, { useRef, useState } from 'react'
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import dpimage from "../../public/dpimage.webp";
import { setProfileData, setUserData } from '../redux/userSlice';
import ClipLoader from 'react-spinners/ClipLoader';
import axios from 'axios';
import { serverUrl } from '../App';


function EditProfile() {

  const { userData } = useSelector(state => state.user);
  const navigate = useNavigate();
  const imageInput = useRef()
  const [frontendImage, setFrontendImage] = useState(userData?.user?.profileImage || dpimage);
  const [backendImage, setBackendImage] = useState(null);
  const [name, setName] = useState(userData?.user?.name || "");
  const [userName, setuserName] = useState(userData?.user?.userName || "");
  const [bio, setBio] = useState(userData?.user?.bio || "");
  const [profession, setProfession] = useState(userData?.user?.profession || "");
  const [gender, setGender] = useState(userData?.user?.gender || "");
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {

    const file = e.target.files[0];
    setFrontendImage(URL.createObjectURL(file));
    setBackendImage(file);

  }

  const handleEditProfile = async (e) => {
    setLoading(true);
    try {
      const formdata = new FormData();
      formdata.append("name", name);
      formdata.append("userName", userName);
      formdata.append("bio", bio);
      formdata.append("profession", profession);
      formdata.append("gender", gender);
      if (backendImage) {
        formdata.append("profileImage", backendImage);
      }
      const result = await axios.put(`${serverUrl}/api/user/editProfile`, formdata, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      console.log(result.data.user);
      dispatch(setUserData(result.data));
      dispatch(setProfileData(result.data))
      navigate(`/profile/${result.data.userName}`);
    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="w-full min-h-[100vh] bg-black flex items-center flex-col gap-[20px] p-[20px]">
      <div className="w-full h-[80px] flex items-center gap-[20px] px-[20px] text-white pt-[20px]">
        <MdOutlineKeyboardBackspace className="h-[45px] w-[35px] cursor-pointer" onClick={() => navigate(`/profile/${userData?.user?.userName}`)} />
        <h1 className="text-white text-[20px] font-semibold">Edit Profile</h1>
      </div>
      <div className='w-[80px] h-[80px] border-2 border-black rounded-full cursor-pointer overflow-hidden md:w-[100px] md:h-[100px]' onClick={() => { imageInput.current.click() }}>
        <input type="file" accept="image/*" ref={imageInput} hidden onChange={handleImage} />
        <img
          src={frontendImage}
          alt="profile"
          className='w-full h-full object-cover'
        />
      </div>
      <div className="text-blue-500 text-center text-[18px] font-semibold cursor-pointer" onClick={() => { imageInput.current.click() }}>Change Your Profile Picture</div>

      <input type="text" className="w-[90%] max-w-xl h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl text-white px-[20px] outline-none" placeholder="Enter Your Name" onChange={(e) => { setName(e.target.value) }} value={name} />

      <input type="text" className="w-[90%] max-w-xl h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl text-white px-[20px] outline-none" placeholder="Enter Your userName" onChange={(e) => { setuserName(e.target.value) }} value={userName} />

      <input type="text" className="w-[90%] max-w-xl h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl text-white px-[20px] outline-none" placeholder="Bio" onChange={(e) => { setBio(e.target.value) }} value={bio} />

      <input type="text" className="w-[90%] max-w-xl h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl text-white px-[20px] outline-none" placeholder="Profession" onChange={(e) => { setProfession(e.target.value) }} value={profession} />

      <input type="text" className="w-[90%] max-w-xl h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl text-white px-[20px] outline-none" placeholder="Gender" onChange={(e) => { setGender(e.target.value) }} value={gender} />

      <button className="px-[100px] w-[60
      %] max-w-md py-[5px] h-[50px] bg-[white] cursor-pointer rounded-2xl" onClick={handleEditProfile}>{loading ? <ClipLoader color='black' size={30}></ClipLoader> : "Save Profile"}</button>
    </div>
  )
}

export default EditProfile
