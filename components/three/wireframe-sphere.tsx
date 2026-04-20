"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface WireframeSphereProps {
  mousePosition: React.MutableRefObject<{ x: number; y: number }>
}

export function WireframeSphere({ mousePosition }: WireframeSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08
      
      // Subtle mouse interaction
      meshRef.current.rotation.x += mousePosition.current.y * 0.1
      meshRef.current.rotation.y += mousePosition.current.x * 0.1
    }
    
    if (materialRef.current) {
      materialRef.current.opacity = 0.08 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -3]}>
      <icosahedronGeometry args={[3, 2]} />
      <meshBasicMaterial
        ref={materialRef}
        color="#ffffff"
        wireframe
        transparent
        opacity={0.05}
      />
    </mesh>
  )
}
