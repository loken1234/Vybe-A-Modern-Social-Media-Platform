import React, { useRef, useState } from "react";
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { FiPlusSquare } from "react-icons/fi";
import VideoPlayer from "../components/VideoPlayer";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {  setMyslice } from "../redux/storySlice";
import { setLoopData } from "../redux/loopSlice";
import ClipLoader from "react-spinners/ClipLoader";
import { setUserData } from "../redux/userSlice";
import { serverUrl } from "../App";
function Upload() {

  const navigate = useNavigate();

  const [uploadType, setUploadType] = useState("post");
  const [frontendMedia, setFrontendMedia] = useState(null);
  const [backendMedia, setBackendMedia] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [caption, setcaption] = useState("");

  const mediaInput = useRef(null);
  const dispatch = useDispatch();
  const { postData } = useSelector(state => state.post);
  const { storyData } = useSelector(state => state.story);
  const { loopData } = useSelector(state => state.loop);
  const [loading, setLoading] = useState(false);

  const handleMedia = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    if (file.type.includes("image")) {
      setMediaType("image");
    } else {
      setMediaType("video");
    }

    setBackendMedia(file);
    setFrontendMedia(URL.createObjectURL(file));

  };

  const uploadPost = async () => {
    try {
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);
      const result = await axios.post(`${serverUrl}/api/post/upload`, formData, { withCredentials: true });
      setUserData((prev) => ({ ...prev, story: result.data }));
      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  const uploadStory = async () => {
    try {
      const formData = new FormData();
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);
      const result = await axios.post(`${serverUrl}/api/story/upload`, formData, { withCredentials: true });
      dispatch(setMyslice(result.data));
      setLoading(false);
      console.log(result.data);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  const uploadloop = async () => {
    try {
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);
      const result = await axios.post(`${serverUrl}/api/loop/upload`, formData, { withCredentials: true });
      dispatch(setLoopData([...loopData, result.data]));
      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  const handleUpload = () => {
    setLoading(true);
    if (uploadType == "post") {
      uploadPost();
    } else if (uploadType == "story") {
      uploadStory();
    } else {
      uploadloop();
    }
  }

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center">
      {/* Header */}
      <div className="w-full h-20 flex items-center gap-5 px-5 text-white pt-5">
        <MdOutlineKeyboardBackspace
          className="h-11 w-9 cursor-pointer"
          onClick={() => navigate("/")}
        />
        <h1 className="text-white text-[20px] font-semibold">
          Upload Media
        </h1>
      </div>

      {/* Tabs */}
      <div className="w-[90%] max-w-xl h-20 bg-white rounded-full flex justify-around items-center gap-2.5">
        <div
          className={`${uploadType === "post"
            ? "bg-black text-white shadow-2xl shadow-black"
            : ""
            } w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold rounded-full cursor-pointer hover:bg-black hover:text-white hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("post")}
        >
          Post
        </div>

        <div
          className={`${uploadType === "story"
            ? "bg-black text-white shadow-2xl shadow-black"
            : ""
            } w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold rounded-full cursor-pointer hover:bg-black hover:text-white hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("story")}
        >
          Story
        </div>

        <div
          className={`${uploadType === "loop"
            ? "bg-black text-white shadow-2xl shadow-black"
            : ""
            } w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold rounded-full cursor-pointer hover:bg-black hover:text-white hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("loop")}
        >
          Loop
        </div>
      </div>

      {/* Upload Box */}
      {!frontendMedia && (
        <div className="w-[80%] max-w-[500px] h-[250px] bg-[#0e1316] border-gray-800 border-2 flex flex-col items-center justify-center gap-[8px] mt-[15vh] rounded-2xl cursor-pointer hover:bg-[#353a3d]"
          onClick={() => mediaInput.current.click()}
        >
          <input
            type="file"
            accept={uploadType === "loop" ? "video/*" : ""}
            hidden
            ref={mediaInput}
            onChange={handleMedia}
          />
          <FiPlusSquare className="text-white w-[25px] h-[25px]" />
          <div className="text-white text-[19px] font-semibold">
            Upload {uploadType}
          </div>
        </div>
      )}

      {/* Preview */}
      {frontendMedia && (
        <div className="w-[80%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-[15vh]">
          {mediaType === "image" && (
            <div className="w-[80%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-[5vh]">
              <img
                src={frontendMedia}
                alt="media"
                className="h-[60%] rounded-2xl"
              />
              {uploadType !== "story" && (
                <input
                  type="text"
                  className="w-full border-b-gray-400 border-b-2 outline-none px-[10px] py-[5px] text-white mt-[20px] bg-transparent"
                  placeholder="write Caption"
                  onChange={(e) => setcaption(e.target.value)}
                  value={caption}
                />
              )}
            </div>
          )}

          {mediaType === "video" && (
            <div className="w-[80%] max-w-[500px] h-[250px] flex flex-col items-center justify-center mt-[5vh]">
              <VideoPlayer media={frontendMedia} />
              {uploadType !== "story" && (
                <input
                  type="text"
                  className="w-full border-b-gray-400 border-b-2 outline-none px-[10px] py-[5px] text-white mt-[20px] bg-transparent"
                  placeholder=" write Caption"
                  onChange={(e) => setcaption(e.target.value)} value={caption} />
              )}
            </div>
          )}
        </div>
      )}

      {/* Upload Button */}
      {frontendMedia && (
        <button className="px-[10px] w-[60%] max-w-[400px] py-[5px] h-[50px] bg-white mt-[50px] cursor-pointer rounded-2xl" onClick={handleUpload}>
          {loading ? <ClipLoader size={30} color="black"></ClipLoader> : `Upload ${uploadType}`}
        </button>
      )}
    </div>
  );
}

export default Upload;
