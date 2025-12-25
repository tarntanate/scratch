import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Terrain({ year }) {
  const mesh = useRef()

  // Base subsidence rate: e.g., 2cm per year visually exaggerated
  // Bangkok is sinking ~1-2cm/year. 
  // We exaggerate for visual effect: 1 unit = 1 meter.
  // 20 years * 2cm = 40cm = 0.4m.
  // Let's make it more dramatic: 0.1 units per year.
  
  // Also we want some parts to be lower than others (canals, low-lying areas).
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(30, 30, 128, 128)
    const pos = geo.attributes.position
    const count = pos.count
    
    // Create some noise/variation for "city" features
    for (let i = 0; i < count; i++) {
        const x = pos.getX(i)
        const y = pos.getY(i)
        
        // Simple "river" through the middle (approximate Chao Phraya)
        const riverFactor = Math.cos(x * 0.3) * Math.sin(y * 0.2)
        let z = Math.random() * 0.1 // Minimal noise
        
        // Low lying areas
        if (riverFactor > 0.5) {
            z -= 0.5 // River bed
        }
        
        // General city elevation (some parts higher)
        // Central area higher
        const dist = Math.sqrt(x*x + y*y)
        if (dist < 5) z += 0.2
        
        pos.setZ(i, z)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame(() => {
    // Animate subsidence? 
    // Or just set position based on year?
    // Let's just update position Z (up/down in our rotated group)
    // Actually, in the group, Z is up/down relative to the plane because of rotation.
    // But `group rotation={[-Math.PI / 2, 0, 0]}` makes Y up in world space correspond to Z in local plane space?
    // No. Plane geometry is XY plane. Rotated -90 around X makes it XZ plane.
    // So Z was the normal.
    // Wait. PlaneGeometry is XY.
    // rotation -90deg X -> Y becomes -Z (forward), Z becomes Y (up).
    // So pos.setZ sets the "height" relative to the plane.
    // So changing Z attribute is changing height.
    
    // Subsidence: The ground LOSE height.
    // We can just lower the whole mesh, or update vertices (expensive).
    // Let's lower the whole mesh.
    
    if (mesh.current) {
        // Initial height 0.
        // Drop rate: 0.05 units per year.
        mesh.current.position.z = - (year * 0.05)
    }
  })

  return (
    <mesh ref={mesh} receiveShadow geometry={geometry}>
      <meshStandardMaterial 
        color="#3a3a3a" 
        roughness={0.8} 
        metalness={0.2}
        flatShading
      />
    </mesh>
  )
}
