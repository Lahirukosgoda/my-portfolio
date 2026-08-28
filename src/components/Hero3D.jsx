import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Center, OrbitControls } from '@react-three/drei';

// 1. Model Component: Loads and renders the GLTF 3D model
function Model() {
  // Pass `true` as the 2nd argument to enable Google Draco mesh compression decoder
  const { scene } = useGLTF('/models/my-model.glb', true);

  // Ref attached to the group for slow continuous rotation
  const modelRef = useRef();

  // Smooth Y-axis rotation on every frame
  useFrame((state, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    // <Center> automatically calculates geometry bounds and places center at (0,0,0)
    <Center>
      {/* Scale set to 0.35 because raw model dimensions are ~10x11 units */}
      <group ref={modelRef} scale={0.35}>
        <primitive object={scene} />
      </group>
    </Center>
  );
}

// Preload the model asset with Draco support enabled
useGLTF.preload('/models/my-model.glb', true);

// 2. Hero3D Canvas Container Component
const Hero3D = () => {
  return (
    <div className="w-full h-full min-h-[320px] sm:min-h-[380px] relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Balanced Lighting Setup */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2.0} />
        <pointLight position={[-10, -10, -10]} intensity={1.0} />

        {/* Suspense handles async model loading gracefully */}
        <Suspense fallback={null}>
          <Model />
        </Suspense>

        {/* Mouse Orbit Controls for interactive rotation */}
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};

export default Hero3D;
