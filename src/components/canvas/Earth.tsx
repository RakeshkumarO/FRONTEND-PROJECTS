import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, Stars, useTexture } from '@react-three/drei';

// A simple loader component to show while the 3D model is loading
const CanvasLoader: React.FC = () => {
  return null; // For now, we'll just return null, but you could have a spinner here
};

const Earth: React.FC = () => {
  // Texture from Three.js examples
  const [earthTexture] = useTexture(['https://threejs.org/examples/textures/land_ocean_ice_cloud_2048.jpg']);

  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial 
        map={earthTexture}
        metalness={0.1}
        roughness={0.7}
      />
    </mesh>
  );
};

const EarthCanvas: React.FC = () => {
  return (
    <Canvas
      shadows
      frameloop='demand'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.8}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <group scale={2.5}>
            <Earth />
        </group>
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
