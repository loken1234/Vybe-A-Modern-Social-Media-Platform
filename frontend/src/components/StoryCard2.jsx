import { useEffect, useState } from "react";
import dp from "../../public/dpimage.webp";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { useSelector } from "react-redux";
import { FaEye } from "react-icons/fa6";
import VideoPlayer from "./VideoPlayer";

function StoryCard2({ storyData }) {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          navigate("/");
          return 100;
        }
        return prev + 1;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="relative w-full max-w-[500px] min-h-screen bg-black overflow-hidden mx-auto">

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gray-700 z-30">
        <div
          className="h-full bg-white transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header */}
      <div className="absolute top-2 left-0 w-full flex items-center gap-3 px-3 z-20 text-white">
        <MdOutlineKeyboardBackspace
          className="w-8 h-8 cursor-pointer"
          onClick={() => navigate("/")}
        />

        <div className="w-9 h-9 rounded-full overflow-hidden border border-black">
          <img
            src={storyData?.author?.profileImage || dp}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <span className="font-semibold truncate">
          {storyData?.author?.userName}
        </span>
      </div>

      {/* Story Media (FULL SCREEN) */}
      <div className="absolute inset-0">
        {storyData?.mediaType === "image" && (
          <img
            src={storyData?.media}
            alt="story"
            className="w-full h-full object-cover"
          />
        )}

        {storyData?.mediaType === "video" && (
          <VideoPlayer media={storyData?.media} />
        )}
      </div>

      {/* Viewers (only for owner) */}
      {storyData?.author?.userName === userData?.user?.userName && (
        <div className="absolute bottom-0 left-0 w-full p-3 z-20 text-white bg-gradient-to-t from-black">
          <div className="flex items-center gap-2">
            <FaEye />
            <span>{storyData?.viewers?.length}</span>
          </div>

          <div className="relative flex mt-2">
            {storyData?.viewers?.slice(0, 5).map((viewer, index) => (
              <div
                key={viewer?._id || index}
                className="w-8 h-8 rounded-full overflow-hidden border border-black absolute"
                style={{ left: `${index * 18}px` }}
              >
                <img
                  src={viewer?.profileImage || dp}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default StoryCard2;
