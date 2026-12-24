import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ModelView from "./ModelView";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import * as Sentry from "@sentry/react";
import { models, sizes } from "../constants/index";
import { animateWithGsap, animateWithGsapTimeline } from "../utils/animations";

const Model = () => {
  const [size, setSize] = useState("small");
  const [model, setModel] = useState(models[0]);

  // Camera control for model view
  const cameraControlSmall = useRef();
  const cameraControlLarge = useRef();

  // Models
  const small = useRef(new THREE.Group());
  const large = useRef(new THREE.Group());

  // Rotation values of models
  const [smallRotation, setSmallRotation] = useState(0);
  const [largeRotation, setLargeRotation] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();
    if (size === "large") {
      animateWithGsapTimeline(tl, small, smallRotation, "#view1", "#view2", {
        transform: "translateX(-100%)",
        duration: 2,
      });
    }

    if (size === "small") {
      animateWithGsapTimeline(tl, large, largeRotation, "#view2", "#view1", {
        transform: "translateX(0)",
        duration: 2,
      });
    }
    // Only a new size may start the slide, not the end of a rotation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  useGSAP(() => {
    animateWithGsap("#heading", { y: 0, opacity: 1 });
  }, []);

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h2 id="heading" className="section-heading">
          Take a closer look.
        </h2>

        <Sentry.ErrorBoundary
          fallback={
            <p className="text-gray text-center py-20">
              The 3D model could not load here. The rest of the page still works.
            </p>
          }
        >
          <div className="flex flex-col items-center mt-5">
            <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
              <ModelView
                index={1}
                groupRef={small}
                gsapType="view1"
                controlRef={cameraControlSmall}
                setRotationState={setSmallRotation}
                item={model}
                size={size}
              />

              <ModelView
                index={2}
                groupRef={large}
                gsapType="view2"
                controlRef={cameraControlLarge}
                setRotationState={setLargeRotation}
                item={model}
                size={size}
              />

              <Canvas
                className="w-full h-full"
                style={{
                  position: "fixed",
                  top: 0,
                  bottom: 0,
                  left: 0,
                  right: 0,
                  overflow: "hidden",
                }}
                eventSource={document.getElementById("root")}
              >
                <View.Port />
              </Canvas>
            </div>
            <div className="mx-auto w-full">
              <p className="text-sm font-light text-center mb-5">{model.title}</p>
            </div>
            <div className="flex-center">
              <ul className="color-container">
                {models.map((item) => (
                  <li key={item.id} className="flex mx-2">
                    <button
                      type="button"
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: item.color[0] }}
                      aria-label={item.title}
                      aria-pressed={model.id === item.id}
                      onClick={() => setModel(item)}
                    />
                  </li>
                ))}
              </ul>
              <div className="size-btn-container">
                {sizes.map(({ label, value }) => (
                  <button
                    type="button"
                    className="size-btn"
                    style={{
                      backgroundColor: size === value ? "white" : "transparent",
                      color: size === value ? "black" : "white",
                    }}
                    key={label}
                    aria-pressed={size === value}
                    onClick={() => setSize(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Sentry.ErrorBoundary>
      </div>
    </section>
  );
};

export default Model;
