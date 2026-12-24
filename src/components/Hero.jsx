import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils";
import { reduceMotion } from "../utils/animations";
import { useEffect, useState } from "react";

const Hero = () => {
  // Set the video source based on the screen width
  const [videoSrc, setVideoSrc] = useState(
    window.innerWidth < 760 ? smallHeroVideo : heroVideo
  );

  const handleVideoSrcSet = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo);
    } else {
      setVideoSrc(heroVideo);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleVideoSrcSet);
    // Clean up the event listener
    return () => window.removeEventListener("resize", handleVideoSrcSet);
  });

  useGSAP(() => {
    gsap.to(".hero-title", { opacity: 1, delay: 1.5 });
    gsap.to("#cta", {
      opacity: 1,
      y: -50,
      delay: 2,
      duration: reduceMotion ? 0 : 0.5,
    });
  }, []);

  return (
    <section className="w-full nav-height bg-black relative">
      <div className="h-5/6 w-full flex-center flex-col">
        <h1 className="hero-title">iPhone 15 Pro</h1>
        <div className="md:w-10/12 w-9/12">
          <video
            className={reduceMotion ? "" : "pointer-events-none"}
            autoPlay={!reduceMotion}
            controls={reduceMotion}
            muted
            playsInline={true}
            key={videoSrc}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>
      <div
        id="cta"
        className="flex flex-col items-center opacity-0 translate-y-20"
      >
        <a href="#highlights" className="btn">
          Buy
        </a>
        <p className="font-normal text-xl">From 420AED or 4200AED</p>
      </div>
    </section>
  );
};

export default Hero;
