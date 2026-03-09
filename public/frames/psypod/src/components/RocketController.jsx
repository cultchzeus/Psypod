import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

const PlaceholderRocket = (props) => {
  const group = useRef();
  
  // A simple placeholder consisting of a cylinder and a cone.
  // We use this because a valid GLTF model wasn't provided yet.
  useFrame((state, delta) => {
    // Slight hover effect
    group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
         <coneGeometry args={[0.5, 1, 32]} />
         <meshStandardMaterial color="#ff3333" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Engine */}
      <mesh position={[0, -1.2, 0]}>
         <cylinderGeometry args={[0.3, 0.5, 0.4, 32]} />
         <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
};

// If you want to load a real GLTF model later, uncomment this and pass the URL:
/*
export const RealRocketModel = ({ url, ...props }) => {
  const { nodes, materials } = useGLTF(url);
  return (
    <group {...props} dispose={null}>
       // <mesh geometry={nodes.Rocket.geometry} material={materials.Main} /> 
    </group>
  )
}
*/

export default function RocketController({ scrollProgress }) {
  // We place the Canvas completely above everything to render the 3D model
  // It handles its own camera and lighting.
  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      <Canvas camera={{ position: [0, 2, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} />
        <spotLight position={[-10, 10, 10]} angle={0.2} penumbra={1} intensity={1} />
        <PlaceholderRocket scale={1.5} rotation={[0.4, Math.PI, 0]} />
        {/* We can orbit manually for debugging */}
        {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
      </Canvas>
    </div>
  );
}
