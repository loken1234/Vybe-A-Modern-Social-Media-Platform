import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { setProfileData, setUserData } from '../redux/userSlice';
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import axios from 'axios';
import dpimage from "../../public/dpimage.webp";
import Nav from '../components/Nav';
import Post from '../components/Post';
import { setSelectedUser } from '../redux/messageSlice';
import { serverUrl } from '../App';

function Profile() {

  const { userName } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [postType, setPostType] = useState('posts');

  const handleProfile = async () => {

    try {
      const result = await axios.get(`${serverUrl}/api/user/getProfile/${userName}`, { withCredentials: true });
      dispatch(setProfileData(result.data));
      console.log(result.data);
    } catch (error) {
      console.log(error);
    }

  }

  const handleLogOut = async () => {

    try {
      const result = await axios.get(`${serverUrl}/api/auth/signout`, { withCredentials: true });
      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }

  }

  useEffect(() => {

    handleProfile();

  }, [userName, dispatch]);

  const { profileData, userData } = useSelector(state => state.user);
  const { postData } = useSelector(state => state.post);

  return (
    <div className="w-full min-h-screen bg-black">
      <div className="w-full h-[80px] flex items-center justify-between text-white p-[80px]">
        <div className="text-white w-[5px] h-[25px]" onClick={() => navigate(`/`)}><MdOutlineKeyboardBackspace className="h-[45px] w-[35px] cursor-pointer" /></div>
        <div className="font-semibold text-[20px]">{profileData?.userName}</div>
        <div className="font-semibold cursor-pointer tex-[20px] text-blue-500" onClick={handleLogOut}>Log Out</div>
      </div>
      <div className="w-full h-[150px] flex items-start justify-center gap-[20px] lg:gap-[50px] pt-[20px] px-[10px]">
        <div className='w-[80px] h-[80px] border-2 border-black rounded-full cursor-pointer overflow-hidden md:w-[140px] md:h-[140px]'>
          <img
            src={profileData?.profileImage || dpimage}
            alt="profile"
            className='w-full h-full object-cover'
          />
        </div>
        <div>
          <div className="font-semibold text-[22px] text-white">{profileData?.name || "New User"}</div>
          <div className="text-[17px] text-[#ffffffe8]">{profileData?.profession || "New User"}</div>
          <div className="text-[17px] text-[#ffffffe8]">{profileData?.bio}</div>
        </div>
      </div>

      <div className="w-full h-[100px] flex items-center justify-center gap-[40px] md:gap[60px] px-[20%] pt-[30px] text-white">
        <div>
          <div className="text-white text-[22px] md:text-[30px] font-semibold">{profileData?.posts?.length}</div>
          <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">Posts</div>
        </div>
        <div>

          <div className="flex items-center justify-center gap-[20px]">
            <div className="flex relative">
              {profileData?.followers?.slice(0, 3).map((user, index) => (

                <div
                  className={`w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden ${index > 0 ? "absolute" : ""
                    }`}
                  style={index > 0 ? { left: `${index * 9}px` } : {}}
                  key={index}
                >
                  <img
                    src={userData?.user?.profileImage || dpimage}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-white text-[22px] md:text-[30px] font-semibold">
              {profileData?.followers?.length}
            </div>
          </div>

          <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">Followers</div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-[20px]">
            <div className="flex relative">
              <div className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
                <img
                  src={userData?.user?.profileImage || dpimage}
                  alt="profile"
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden absolute left-[9px]'>
                <img
                  src={userData?.user?.profileImage || dpimage}
                  alt="profile"
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden absolute left-[18px]'>
                <img
                  src={userData?.user?.profileImage || dpimage}
                  alt="profile"
                  className='w-full h-full object-cover'
                />
              </div>
            </div>
            <div className="text-white text-[22px] md:text-[30px] font-semibold">
              {profileData?.following?.length}
            </div>
          </div>
          <div className="text-[18px] md:text-[22px] text-[#ffffffc7]">Following</div>
        </div>
      </div>

      <div className='w-full h-[80px] flex justify-center items-center gap-[20px] mt-[10px]'>

        {/* 👇 If this is the logged-in user’s own profile */}
        {profileData?._id === userData?.user?._id && (
          <button
            className="px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl" onClick={() => navigate("/editprofile")}
          >
            Edit Profile
          </button>
        )}

        {/* 👇 If this is someone else’s profile */}
        {profileData?._id !== userData?.user?._id && (
          <>
            {/* <FollowButton tailwind={"px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl"} targetUserId={profileData?._id}></FollowButton> */}
            <button
              className="px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl" onClick={() => {
                dispatch(setSelectedUser(profileData));
                navigate("/messageArea");
              }}
            >
              Message
            </button>
          </>
        )}
      </div>

      <div className='w-full min-h-[100vh] flex justify-center'>

        <div className='w-full max-w-[900px] flex flex-col items-center rounded-t-[30px] bg-white relative gap-[20px] pt-[30px] pb-[100px]'>

          {/* Tabs only for own profile */}
          {profileData?._id === userData?.user?._id && (
            <div className='w-[90%] max-w-[500px] h-[80px] bg-white rounded-full flex justify-center items-center gap-[10px]'>

              <div
                className={`${postType === "posts" ? "bg-black text-white shadow-2xl shadow-black" : ""} 
          w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer`}
                onClick={() => setPostType("posts")}
              >
                Posts
              </div>

              <div
                className={`${postType === "saved" ? "bg-black text-white shadow-2xl shadow-black" : ""} 
          w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer`}
                onClick={() => setPostType("saved")}
              >
                Saved
              </div>
            </div>
          )}

          {/* POSTS SECTION */}
          {profileData?._id === userData?.user?._id ? (
            <>
              {postType === "posts" &&
                postData.map(
                  (post, index) =>
                    post?.author?._id === profileData?._id && (
                      <Post key={post._id || index} post={post} />
                    )
                )}

              {postType === "saved" &&
                postData.map(
                  (post, index) =>
                    userData?.user?.saved?.includes(post._id) && (
                      <Post key={post._id || index} post={post} />
                    )
                )}
            </>
          ) : (
            postData.map(
              (post, index) =>
                post?.author?._id === profileData?._id && (
                  <Post key={post._id || index} post={post} />
                )
            )
          )}
          <Nav />
        </div>
      </div>
    </div>
  )
}

export default Profile


