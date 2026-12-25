import {
  OrbitControls,
  PerspectiveCamera,
  View,
} from "@react-three/drei";

import * as THREE from "three";
import Lights from "./Lights";
import Loader from "./Loader";
import IPhone from "./IPhone";
import { Suspense, useRef } from "react";

const ModelView = ({
  index,
  groupRef,
  gsapType,
  controlRef,
  setRotationState,
  size,
  item,
}) => {
  const viewRef = useRef();

  // OrbitControls switches touch scrolling off with an inline style, touch-pan-y! wins from it:
  // a finger that goes up or down scrolls the page, one that goes sideways turns the phone
  return (
    <View
      ref={viewRef}
      index={index}
      id={gsapType}
      className={`w-full h-full absolute touch-pan-y! ${index === 2 ? "right-[-100%]" : ""}`}
    >
      {/* Ambient light, kept low: it also reflects off the phone, and more of it washes the colours out */}
      <ambientLight intensity={1} />
      <PerspectiveCamera makeDefault position={[0, 0, 4]} />

      <Lights />
      <OrbitControls
        makeDefault
        ref={controlRef}
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.4}
        target={new THREE.Vector3(0, 0, 0)}
        onEnd={() => {
          setRotationState(controlRef.current.getAzimuthalAngle());
        }}
        item={item}
        size={size}
      />
      <group
        ref={groupRef}
        name={`${index === 1} ? 'small' : 'large'`}
        position={[0, 0, 0]}
      >
        <Suspense fallback={<Loader portal={viewRef} />}>
          <IPhone
            scale={index === 1 ? [15, 15, 15] : [17, 17, 17]}
            item={item}
            size={size}
          />
        </Suspense>
      </group>
    </View>
  );
};

export default ModelView;
