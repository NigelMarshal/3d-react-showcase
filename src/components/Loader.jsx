import { Html } from "@react-three/drei";
import React from "react";

// The portal keeps the loader in one element, without it Html moves and fails to unmount in React 19
const Loader = ({ portal }) => {
  return (
    <Html portal={portal}>
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
        <div className="w-[10vw] h-[10vw] rounded-full">Loading...</div>
      </div>
    </Html>
  );
};

export default Loader;
