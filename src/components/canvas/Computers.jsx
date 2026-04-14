import React, { Suspense, useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../atoms/Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const computerRef = useRef();

  // rotation state
  const directionRef = useRef(1); // 1 = clockwise, -1 = counter-clockwise
  const maxAngle = Math.PI / 6; // 30 degrees in radians

  useFrame(() => {
    if (!isMobile && computerRef.current) {
      // rotate by small increment
      computerRef.current.rotation.y += 0.0008 * directionRef.current;

      // reverse direction if angle exceeds ±30 degrees
      if (computerRef.current.rotation.y > maxAngle) directionRef.current = -1;
      if (computerRef.current.rotation.y < -maxAngle) directionRef.current = 1;
    }
  });

  return (
    <mesh ref={computerRef}>
      {/* Lights */}
     <hemisphereLight
  intensity={0.2}
  skyColor="#ff0033"
  groundColor="#1a0000"
/>

<spotLight
  position={[-20, 50, 10]}
  angle={0.12}
  penumbra={1}
  intensity={1.5}
  castShadow
  shadow-mapSize={1024}
  color="#ff1a1a"
/>

<pointLight intensity={1} color="#ff0000" />
      {/* 3D model */}
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -3, -2.2] : [0, -3.25, -1.5]}
        rotation={[-0.01, 0, -0.1]} // start at 0 rotation
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => mediaQuery.removeEventListener("change", handleMediaQueryChange);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
