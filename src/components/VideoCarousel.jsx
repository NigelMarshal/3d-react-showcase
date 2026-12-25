import { useEffect, useRef, useState } from "react";
import { highlightsSlides } from "../constants";
import gsap from "gsap";
import { pauseImg, playImg, replayImg } from "../utils";
import { useGSAP } from "@gsap/react";
import { reduceMotion } from "../utils/animations";

// After the last slide the button offers a replay
const toNextSlide = (video) =>
  video.videoId === highlightsSlides.length - 1
    ? { ...video, isLastVideo: true }
    : { ...video, videoId: video.videoId + 1 };

const VideoCarousel = () => {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);

  const [video, setVideo] = useState({
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });

  const { isLastVideo, startPlay, videoId, isPlaying } = video;

  useGSAP(() => {
    gsap.to("#slider", {
      transform: `translateX(${-100 * videoId}%) `,
      duration: reduceMotion ? 0 : 2,
      ease: "power2.inOut",
    });
  }, [videoId]);

  // Start once, when the carousel first comes into view
  useGSAP(() => {
    gsap.to("#video", {
      scrollTrigger: {
        trigger: "#video",
        toggleActions: "play none none none",
      },
      onComplete: () => {
        setVideo((prevVideo) => ({
          ...prevVideo,
          startPlay: true,
          isPlaying: !reduceMotion,
        }));
      },
    });
  }, []);

  useEffect(() => {
    const current = videoRef.current[videoId];
    if (!isPlaying) {
      current.pause();
    } else if (startPlay) {
      current.play().catch((error) => {
        // The video does not load: go on with the next one
        if (error.name === "NotSupportedError") setVideo(toNextSlide);
        // The browser does not allow it (low power mode): the button must say "play"
        if (error.name === "NotAllowedError")
          setVideo((prevVideo) => ({ ...prevVideo, isPlaying: false }));
      });
    }
  }, [startPlay, videoId, isPlaying]);

  useEffect(() => {
    let currentProgress = 0;
    const current = videoRef.current[videoId];
    const dot = videoDivRef.current[videoId];
    const bar = videoSpanRef.current[videoId];
    //Animate the video progress bar
    const anim = gsap.to(bar, {
      onUpdate: () => {
        const progress = Math.ceil(anim.progress() * 100);

        if (progress !== currentProgress) {
          currentProgress = progress;
          gsap.to(dot, {
            width:
              window.innerWidth < 760
                ? "10vw"
                : window.innerWidth < 1200
                ? "10vW"
                : "4vw",
          });

          gsap.to(bar, {
            width: `${currentProgress}%`,
            backgroundColor: "white",
          });
        }
      },
      onComplete: () => {
        if (startPlay) {
          gsap.to(dot, {
            width: "12px",
          });
          gsap.to(bar, {
            backgroundColor: "#afafaf",
          });
        }
      },
    });
    if (!startPlay) return;

    const animUpdate = () => {
      anim.progress(
        current.currentTime / highlightsSlides[videoId].videoDuration
      );
    };
    gsap.ticker.add(animUpdate);

    return () => {
      gsap.ticker.remove(animUpdate);
      // Closes the dot of the slide that is over
      anim.progress(1);
    };
  }, [videoId, startPlay]);

  const handleProcess = (type) => {
    switch (type) {
      case "video-reset":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isLastVideo: false,
          videoId: 0,
        }));
        break;

      case "play":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: !prevVideo.isPlaying,
        }));
        break;

      case "pause":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: !prevVideo.isPlaying,
        }));
        break;

      default:
        return video;
    }
  };
  // Render the video carousel
  return (
    <>
      <div className="flex items-center">
        {highlightsSlides.map((list, i) => (
          <div key={list.id} id="slider" className="sm:pr-20 pr-10">
            <div className="video-carousel_container">
              <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black">
                <video
                  className={`${
                    list.id === 2 && "translate-x-44 pointer-events-none"
                  }`}
                  id="video"
                  playsInline={true}
                  // Only the slide that plays and the next one load in full
                  preload={
                    startPlay && i <= videoId + 1
                      ? "auto"
                      : i === 0
                      ? "metadata"
                      : "none"
                  }
                  muted
                  // Assign a ref to the video element. This allows access to the video element directly
                  ref={(el) => (videoRef.current[i] = el)}
                  // When the video starts playing, update the 'video' state to indicate that the video is playing
                  onPlay={() => {
                    setVideo((prevVideo) => ({
                      ...prevVideo,
                      isPlaying: true,
                    }));
                  }}
                  onEnded={() => setVideo(toNextSlide)}
                  // On the element and not in a <source>: only then play() reports a video that does not load
                  src={list.video}
                />
              </div>
              <div className="absolute top-12 left-[5%] z-10">
                {list.textLists.map((text) => (
                  <p className="md:text-2xl text-xl font-medium" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="relative flex-center mt-10">
        <div className="flex-center py-5 px-7 bg-gray-300 backdrop-blur-sm rounded-full">
          {highlightsSlides.map((list, i) => (
            <span
              key={list.id}
              className="mx-2 w-3 h-3 bg-gray-200 rounded-full relative"
              ref={(el) => (videoDivRef.current[i] = el)}
            >
              <span
                className="absolute h-full w-full rounded-full"
                ref={(el) => (videoSpanRef.current[i] = el)}
              />
            </span>
          ))}
        </div>

        <button
          type="button"
          className="control-btn"
          onClick={
            isLastVideo
              ? () => handleProcess("video-reset")
              : !isPlaying
              ? () => handleProcess("play")
              : () => handleProcess("pause")
          }
        >
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "replay" : !isPlaying ? "play" : "pause"}
          />
        </button>
      </div>
    </>
  );
};

export default VideoCarousel;
