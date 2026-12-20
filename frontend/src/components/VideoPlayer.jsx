import React, { useEffect, useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

function VideoPlayer({ media }) {

  const videoTag = useRef(null);
  const [mute, setMute] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = () => {
    if (isPlaying) {  
      videoTag.current.pause();
      setIsPlaying(false);
    } else {
      videoTag.current.play();
      setIsPlaying(true);
    }
  };

  useEffect(() => {

    const observer = new IntersectionObserver(([entry]) => {

      const video = videoTag.current;

      if (entry.isIntersecting) {
        video?.play()?.catch(() => {});
        setIsPlaying(true);
      } else {
        video?.pause();
        setIsPlaying(false);
      }

    }, { threshold: 0.6 });

    if (videoTag.current) {
      observer.observe(videoTag.current);
    }

    return () => {
      if (videoTag.current) {
        observer.unobserve(videoTag.current);
      }
    }

  }, []);

  return (
    <div className="h-[400px] w-full relative cursor-pointer rounded-2xl overflow-hidden">
      <video
        ref={videoTag}
        src={media}
        autoPlay
        loop
        playsInline
        muted={mute}
        className="h-full w-full object-cover"
        onClick={handleClick}
      />

      <div
        className="absolute bottom-[10px] right-[10px]"
        onClick={(e) => {
          setMute((prev) => !prev);
        }}
      >
        {mute ? (
          <FiVolumeX className="w-[20px] h-[20px] text-white" />
        ) : (
          <FiVolume2 className="w-[20px] h-[20px] text-white" />
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;
