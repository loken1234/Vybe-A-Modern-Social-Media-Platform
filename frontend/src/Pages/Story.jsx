import axios from 'axios';
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import StoryCard2 from '../components/StoryCard2';
import { setStoryData } from '../redux/storySlice';


function Story() {

  const {userName} = useParams();
  const dispatch = useDispatch();
  const { storyData } = useSelector(state => state.story);

  const handleStory = async()=>{
    dispatch(setStoryData(null));
    try{
        const result = await axios.get(`${serverUrl}/api/story/getByUserName/${userName}`,{withCredentials:true});
        dispatch(setStoryData(result.data[0]));
    }catch(error){
        console.log(error);
    }
  }

  useEffect(()=>{
    if(userName){
      handleStory();
    }
  },[userName]);

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center">
      <StoryCard2 storyData={storyData} key={storyData?._id}/>
    </div>
  )
}

export default Story