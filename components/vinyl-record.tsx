"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"

function VinylDisc({ playing }: { playing: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const speedRef = useRef(0.005)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    // Smooth speed transitions
    const target = playing ? 0.08 : 0.005
    speedRef.current += (target - speedRef.current) * 0.05
    groupRef.current.rotation.z -= speedRef.current
    // Floating
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.6) * 0.06
  })

  return (
    <group ref={groupRef} rotation={[Math.PI / 3, 0, 0]}>
      {/* Outer disc */}
      <mesh>
        <cylinderGeometry args={[1.5, 1.5, 0.04, 96]} />
        <meshStandardMaterial
          color="#0a0908"
          metalness={0.6}
          roughness={0.35}
        />
      </mesh>

      {/* Groove rings (concentric) */}
      {Array.from({ length: 24 }).map((_, i) => {
        const r = 0.55 + i * 0.04
        return (
          <mesh key={i} position={[0, 0.021, 0]}>
            <torusGeometry args={[r, 0.002, 8, 96]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        )
      })}

      {/* Center label */}
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.005, 64]} />
        <meshStandardMaterial
          color="#C9A227"
          metalness={0.5}
          roughness={0.4}
          emissive="#C9A227"
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Center hole */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.01, 32]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      {/* Inner ring on label */}
      <mesh position={[0, 0.028, 0]}>
        <torusGeometry args={[0.42, 0.003, 8, 64]} />
        <meshStandardMaterial color="#7a6118" metalness={0.6} />
      </mesh>
    </group>
  )
}

function Tonearm({ playing }: { playing: boolean }) {
  const armRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (!armRef.current) return
    const target = playing ? -0.35 : -0.9
    armRef.current.rotation.z += (target - armRef.current.rotation.z) * 0.05
  })

  return (
    <group ref={armRef} position={[1.2, 0.15, -0.6]} rotation={[0, 0, -0.9]}>
      {/* Pivot base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.12, 32]} />
        <meshStandardMaterial color="#1a1825" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Arm */}
      <mesh position={[-0.55, 0, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.1, 0.04, 0.04]} />
        <meshStandardMaterial color="#2a2622" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Headshell */}
      <mesh position={[-1.05, -0.04, 0]}>
        <boxGeometry args={[0.18, 0.08, 0.12]} />
        <meshStandardMaterial color="#0a0908" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Needle */}
      <mesh position={[-1.13, -0.1, 0]}>
        <coneGeometry args={[0.012, 0.05, 8]} />
        <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  )
}

export function VinylRecord({ playing = false }: { playing?: boolean }) {
  return (
    <div
      className="relative w-full h-full"
      data-cursor="drag"
      aria-label="3D vinyl record"
    >
      <Canvas
        camera={{ position: [0, 1.4, 2.6], fov: 38 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.25} />
        <pointLight
          position={[3, 4, 2]}
          intensity={1.4}
          color="#C9A227"
          distance={10}
        />
        <pointLight
          position={[-3, -2, 2]}
          intensity={0.6}
          color="#7eb8ff"
          distance={10}
        />
        <pointLight position={[0, 0, 4]} intensity={0.3} color="#ede8dc" />

        <VinylDisc playing={playing} />
        <Tonearm playing={playing} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}
