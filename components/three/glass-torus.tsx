"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface GlassTorusProps {
  mousePosition: React.MutableRefObject<{ x: number; y: number }>
}

export function GlassTorus({ mousePosition }: GlassTorusProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1 + Math.PI * 0.25
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      meshRef.current.rotation.z = mousePosition.current.x * 0.2
    }
  })

  return (
    <mesh ref={meshRef} position={[2.5, 0, -1]}>
      <torusGeometry args={[0.8, 0.35, 16, 32]} />
      <meshStandardMaterial
        color="#ffffff"
        transparent
        opacity={0.08}
        wireframe={false}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  )
}
