import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Stars } from '@react-three/drei'
import { Suspense } from 'react'
import Terrain from './Terrain'
import Water from './Water'

export default function Scene({ year }) {
  return (
    <Canvas shadows dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 10, 20]} fov={50} />
      <OrbitControls 
        maxPolarAngle={Math.PI / 2.1} 
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={50}
      />
      
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize={[1024, 1024]} 
      />

      <Suspense fallback={null}>
        <Environment preset="night" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <group rotation={[-Math.PI / 2, 0, 0]}>
          <Terrain year={year} />
          <Water year={year} />
        </group>
      </Suspense>
      
      <fog attach="fog" args={['#050511', 10, 60]} />
      <color attach="background" args={['#050511']} />
    </Canvas>
  )
}
