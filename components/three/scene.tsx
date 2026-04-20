"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { ParticleField } from "./particle-field"
import { WireframeSphere } from "./wireframe-sphere"
import { GlassTorus } from "./glass-torus"

interface SceneProps {
  mousePosition: React.MutableRefObject<{ x: number; y: number }>
}

function SceneContent({ mousePosition }: SceneProps) {
  return (
    <>
      <color attach="background" args={["#0a0a0a"]} />
      
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      
      <ParticleField mousePosition={mousePosition} />
      <WireframeSphere mousePosition={mousePosition} />
      <GlassTorus mousePosition={mousePosition} />
    </>
  )
}

export function Scene({ mousePosition }: SceneProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1]}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <SceneContent mousePosition={mousePosition} />
        </Suspense>
      </Canvas>
    </div>
  )
}
