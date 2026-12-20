import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import { setStoryList } from '../redux/storySlice';
import { serverUrl } from '../App';

function getAllStories() {

  const dispatch = useDispatch();
  const { userData } = useSelector(state => state.user);
  const {storyList} = useSelector(state=>state.story);

  useEffect(() => {
    const fetchStories = async () => {

      try {

        const result = await axios.get(`${serverUrl}/api/story/getAll`, { withCredentials: true });
        dispatch(setStoryList(result.data));
        dispatch(setStoryList(result.data));
      } catch (error) {

        console.log(error);

      }

    }

    fetchStories()
  }, [userData, storyList])
}

export default getAllStories;
