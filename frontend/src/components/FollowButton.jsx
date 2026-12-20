import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App';
import { toogleFollow } from '../redux/userSlice';
import axios from 'axios';

function FollowButton({ targetUserId, tailwind }) {

  const { following } = useSelector(state => state.user);
  const isFollowing = following?.includes(targetUserId);
  const dispatch = useDispatch();

  const handleFollow = async () => {

    try {
      const result = await axios.get(`${serverUrl}/api/user/follow/${targetUserId}`, {withCredentials: true });
      dispatch(toogleFollow(targetUserId))
      console.log(result.data);
    } catch (error) {
       console.log(error);
    }
  }

  return (
    <button className={tailwind} onClick={handleFollow}>
      {isFollowing ? "Following" : "Follow"}
    </button>
  )

}

export default FollowButton ;