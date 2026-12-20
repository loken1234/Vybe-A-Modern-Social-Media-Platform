import { useState } from "react";
import dpimage from "../../public/dpimage.webp";
import VideoPlayer from "./VideoPlayer";
import { GoHeart, GoHeartFill } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { MdOutlineComment } from "react-icons/md";
import { IoSendSharp } from "react-icons/io5";
import { setPostData } from "../redux/postSlice";
import axios from "axios";
import { serverUrl } from "../App.jsx";
import { setUserData } from "../redux/userSlice.js";
import getCurrentUser from "../hooks/getCurrentUser.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Post({ post }) {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const [showComment, setShowComment] = useState(false);
  const { postData } = useSelector(state => state.post);
  const [message, setMessage] = useState("");
  const { socket } = useSelector(state => state.socket);

  const handleLike = async () => {

    try {

      const result = await axios.get(`${serverUrl}/api/post/like/${post._id}`, { withCredentials: true });

    } catch (error) {

      console.log(error);

    }
  }

  const handleComment = async () => {
    try {

      const result = await axios.post(`${serverUrl}/api/post/comment/${post._id}`, { message }, { withCredentials: true });
      const updatedPost = result.data;
      const updatedPosts = postData?.map(p => p._id == post._id ? updatedPost : p);
      console.log(updatedPosts);
      dispatch(setPostData(updatedPosts));

    } catch (error) {

      console.log(error);

    }
  }

  const handleSaved = async () => {
    console.log(userData);
    try {

      const result = await axios.get(`${serverUrl}/api/post/save/${post._id}`, { withCredentials: true });
      console.log("API USER", result.data.user);
      console.log("API SAVED", result.data.user.saved);
      dispatch(setUserData(result.data));
      console.log(userData);

    } catch (error) {

      console.log(error);

    }
  }

  getCurrentUser();

  useEffect(() => {
    socket?.on("likedPost", (updatedData) => {
      const updatedPosts = postData?.map(p =>
        p._id == updatedData.postId
          ? { ...p, likes: updatedData.likes }
          : p
      );
      dispatch(setPostData(updatedPosts));
    })

    socket?.on("CommentedPost", (updatedData) => {
      const updatedPosts = postData?.map(p =>
        p._id == updatedData.postId
          ? { ...p, comments: updatedData.comments }
          : p
      );
      dispatch(setPostData(updatedPosts));
    })

    return () => {
      socket?.off("likedPost");
      socket?.off("CommentedPost");
    }

  }, [socket, postData])


  return (
    <div className="w-[90%] flex flex-col gap-[10px] bg-white items-center shadow-2xl shadow-[#00000058] rounded-2xl pb-[20px]">

      {/* HEADER */}
      <div className="w-full h-[80px] flex justify-between items-center px-[12px]">
        <div
          className="flex items-center gap-[10px] md:gap-[20px] cursor-pointer"
          onClick={() => post?.author?.userName && navigate(`/profile/${post.author.userName}`)}
        >
          <div className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] border-2 border-black rounded-full overflow-hidden">
            <img
              src={post?.author?.profileImage || dpimage}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-[150px] font-semibold truncate">
            {post?.author?.userName}
          </div>
        </div>
        {/* { console.log(post?.author?._id)}
        {userData.user._id != post?.author?._id && 
        <FollowButton tailwind={"px-[10px] md:px-[16px] py-[5px] h-[30px] md:h-[40px] bg-black text-white rounded-2xl text-[14px] md:text-[16px]"} targetUserId={post?.author?._id}></FollowButton>} */}

      </div>

      {/* MEDIA */}

      {post?.media && (
        <div className="w-[90%] flex items-center justify-center">
          {post?.mediaType === "image" && (
            <img
              src={post?.media}
              alt="media"
              className="w-[80%] rounded-2xl object-cover"
            />
          )}

          {post?.mediaType === "video" && (
            <div className="w-[80%] flex flex-col items-center justify-center">
              <VideoPlayer media={post?.media} />
            </div>
          )}
        </div>
      )}

      {/* ACTION BAR */}

      <div className="w-full h-[50px] flex justify-between items-center px-[20px] mt-[6px]">

        {/* LEFT : LIKE + COMMENT */}

        <div className="flex items-center gap-[18px]">
          <div className="flex items-center gap-[6px]">
            {!post?.likes?.includes(userData?.user?._id) && (
              <GoHeart className="w-[25px] h-[25px] cursor-pointer" onClick={handleLike} />
            )}
            {post?.likes?.includes(userData?.user?._id) && (
              <GoHeartFill className="w-[25px] h-[25px] cursor-pointer text-red-600" onClick={handleLike} />
            )}
            <span>{post?.likes?.length}</span>
          </div>

          <div className="flex items-center gap-[6px]">
            <MdOutlineComment className="w-[25px] h-[25px] cursor-pointer" onClick={() => setShowComment(!showComment)} />
            <span>{post?.comments?.length}</span>
          </div>
        </div>

        {/* RIGHT : BOOKMARK */}
        {/* <div >
          {!userData?.user?.saved?.includes(post?._id) && (
            <MdOutlineBookmarkBorder className="w-[25px] h-[25px] cursor-pointer" onClick={handleSaved} />
          )}
          {userData?.user?.saved?.includes(post?._id) && (
            <GoBookmarkFill className="w-[25px] h-[25px] cursor-pointer" onClick={handleSaved} />
          )}
        </div> */}

      </div>

      {/* CAPTION */}

      {post?.caption && <div className="w-full px-[20px] gap-[10px] flex justify-start items-center">
        <h1>{post?.author?.userName}</h1>
        <div>{post?.caption}</div>
      </div>}

      {showComment && (
        <div className="w-full flex flex-col gap-[30px] pb-[20px]">

          {/* COMMENT INPUT BAR */}

          <div className="w-full h-[80px] flex items-center gap-[15px] px-[20px] relative">

            <div className="w-full h-[80px] flex items-center justify-between px-[20px] relative" >

              <div className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] border-2 border-black rounded-full overflow-hidden" onClick={() => navigate(`/profile/${post?.author?.userName}`)}>

                <img
                  src={post?.author?.profileImage || dpimage}
                  alt="profile"
                  className="w-full h-full object-cover"
                />

              </div>

              <input
                type="text"
                className="flex-1 px-[10px] border-b-2 border-b-gray-500 outline-none h-[40px]"
                placeholder="Write comment..."
                onChange={(e) => setMessage(e.target.value)}
              />

              <button className="cursor-pointer">
                <IoSendSharp className="w-[25px] h-[25px]" onClick={handleComment} />
              </button>

            </div>

          </div>


          {/* COMMENTS LIST */}

          <div className="w-full max-h-[300px] overflow-auto">
            {post?.comments?.map((com, index) => (
              <div
                key={index}
                className="w-full px-[20px] py-[20px] flex items-center gap-[20px] border-b-2 border-b-gray-200"
              >
                <div className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] border-2 border-black rounded-full overflow-hidden">
                  <img
                    src={com?.author?.profileImage || dpimage}
                    alt="comment-user"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>{com?.message}</div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default Post;
