import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";

import CanvasLoader from "../atoms/Loader";

export const tintTexture = (texture, colorHex = "#bb86fc") => {
  const canvas = document.createElement("canvas");
  canvas.width = texture.image.width;
  canvas.height = texture.image.height;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(texture.image, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  const color = new THREE.Color(colorHex);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    if (a > 0) {
      const brightness = (r + g + b) / 3;

      // Only tint pixels that are neither too dark nor too light
      if (brightness > 40 && brightness < 220) {
        data[i] = Math.floor(color.r * 255);
        data[i + 1] = Math.floor(color.g * 255);
        data[i + 2] = Math.floor(color.b * 255);
      }
      // Else keep original (black, white, or very dark/light colors)
    }
  }

  ctx.putImageData(imageData, 0, 0);

  const newTexture = new THREE.Texture(canvas);
  newTexture.needsUpdate = true;
  return newTexture;
};


const Ball = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);

  // Tint decal purple only once per texture
  const purpleDecal = useMemo(() => tintTexture(decal, "#bb86fc"), [decal]);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />

      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb" // base color of the ball
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
          metalness={0.6}
          roughness={0.2}
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={purpleDecal} // use the purple-tinted texture
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enableZoom={false} />

        {/* Purple-themed lights */}
        <hemisphereLight intensity={0.15} skyColor="#915EFF" groundColor="#4b0f77" />
        <spotLight
          position={[-20, 50, 10]}
          angle={0.12}
          penumbra={1}
          intensity={1.2}
          castShadow
          shadow-mapSize={1024}
          color="#b366ff"
        />

        <Ball imgUrl={icon} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default BallCanvas;
