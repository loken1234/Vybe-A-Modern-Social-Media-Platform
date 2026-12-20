import React from 'react'
import logo from "../../public/logo1.png";
import { FaRegHeart } from "react-icons/fa6";
import StoryCard from './StoryCard';
import Nav from './Nav';
import Post from './Post';
import {BiMessageAltDetail} from "react-icons/bi";
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Feed() {
  const { postData } = useSelector(state => state.post);
  const { userData } = useSelector(state => state.user);
  const { storyList , currentUserStory } = useSelector(state => state.story);
  const navigate = useNavigate();

  return (
    <div className="lg:w-[50%] w-full bg-black min-h-[100vh] lg:h-[100vh] relative lg:overflow-y-auto">
      {/* Header */}
      <div className='w-full h-[100px] flex justify-between items-center p-[10px] lg:hidden'>
        <img src={logo} alt="logo" className='w-[80px]' />
        <div className="flex items-center gap-[10px] "></div>
        <div className="flex items-center gap-[10px] ">
          <FaRegHeart className="text-white w-[25px] h-[25px]" />
          <BiMessageAltDetail className="text-white w-[25px] h-[25px]" onClick={()=>navigate("/messages")}/>
        </div>
      </div>

      {/* Story section */}
      <div className="flex w-full overflow-auto gap-[10px] items-center p-[20px]">

        <StoryCard userName={"Your Story"} ProfileImage={userData?.user?.profileImage} story={currentUserStory} />

        {storyList?.map((story, index) => {

          return (

          <StoryCard userName={story?.author?.userName} ProfileImage={story?.author?.profileImage} story={story} key={index}/>

          )

        })}

      </div>

      {/* White section (visible now) */}
      <div className="w-full min-h-[100vh] flex flex-col items-center gap-[20px] p-[10px] bg-white rounded-t-[60px] relative pb-[120px]">
        <Nav />
        {postData?.map((post, index) => {
          return (
            <Post post={post} key={index}></Post>
          )
        })}
      </div>
    </div>
  );
}
