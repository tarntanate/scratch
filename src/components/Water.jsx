import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'

export default function Water({ year }) {
  const mesh = useRef()

  useFrame((state) => {
    if (mesh.current) {
        // Water level rise.
        // Base level should be slightly below the "higher" ground but "above" river bed.
        // Let's say river bed is at -0.5.
        // Base water level: -0.2
        // Rise: 0.02 units per year (global warming)
        
        // Note: The Terrain is SINKING as well.
        // Visual Flood = Water Height - Terrain Height.
        // Since Terrain moves down, and Water moves up (or stays constant + sea level rise),
        // we handle sea level rise here.
        
        const seaLevelRise = year * 0.02 
        const baseLevel = -0.3
        
        // Make water undulate slightly
        mesh.current.position.z = baseLevel + seaLevelRise + Math.sin(state.clock.elapsedTime * 0.5) * 0.02
    }
  })

  return (
    <mesh ref={mesh} receiveShadow>
      <planeGeometry args={[30, 30, 1, 1]} />
      <meshPhysicalMaterial
        transmission={0.9} // Glass-like
        roughness={0.2} 
        thickness={0.5} 
        ior={1.33}
        color="#0066cc"
        opacity={0.8}
        transparent
      />
    </mesh>
  )
}
