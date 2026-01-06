"use client";
import { useRef, useState } from "react";
import { RiArrowLeftDoubleLine } from "react-icons/ri";
import { RiArrowRightDoubleFill } from "react-icons/ri";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { IoIosLink } from "react-icons/io";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  };

  const handleForward = () => {
    if (videoRef.current) { 
      videoRef.current.currentTime += 10;
    }
  };



const handleCopyLink = async () => {
  if (!videoRef.current) return;

  try {
    await navigator.clipboard.writeText(videoRef.current.src);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  } catch (error) {
    console.error("Failed to copy link", error);
  }
};
  return (
    <>
      <div className="w-full h-screen  flex items-center justify-center ">
        <div className="relative w-full max-w-[95vw] border max-h-[90vh] bg-[#0E3A8A] rounded-lg overflow-hidden bg-black/30">
          {/* Top Bar */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
            <button
              className=" flex justify-center items-center bg-white text-black font-medium text-sm px-3 py-2 rounded-md shadow"
            >
              <MdKeyboardArrowLeft size={22} className="text-gray-700 " />
              Back
            </button>

            <button
            onClick={handleCopyLink}
            className=" flex justify-center items-center gap-1 bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow">
              <IoIosLink className="mt-1"/> {copied ? "Link Copied ✅" : "Generate Share Link"}
            </button>
          </div>

          {/* Video */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
"
          />

          {/* Bottom Controls */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6  px-6 py-3 rounded-full">
            <button onClick={handleBackward} className="text-white text-2xl font-bold">
              <RiArrowLeftDoubleLine />
            </button>

            <button
              onClick={handlePlayPause}
              className="text-blue-500 text-2xl"
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>

            <button onClick={handleForward} className="text-white text-2xl font-bold">
              <RiArrowRightDoubleFill />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
