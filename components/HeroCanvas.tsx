'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Chair() {
  const groupRef = useRef<THREE.Group>(null)
  const { mouse } = useThree()

  const woodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5a3420',
        roughness: 0.75,
        metalness: 0.05,
      }),
    []
  )

  const darkWoodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2A1A10',
        roughness: 0.85,
        metalness: 0.0,
      }),
    []
  )

  const goldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#F0CB97',
        roughness: 0.25,
        metalness: 0.7,
      }),
    []
  )

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.35 + mouse.x * 0.25
    groupRef.current.rotation.x = mouse.y * 0.08
    groupRef.current.position.y = -0.85 + Math.sin(t * 0.7) * 0.04
  })

  const legPositions: [number, number, number][] = [
    [0.58, 0.38, 0.58],
    [-0.58, 0.38, 0.58],
    [0.58, 0.38, -0.58],
    [-0.58, 0.38, -0.58],
  ]

  return (
    <group ref={groupRef}>
      {/* Seat */}
      <mesh material={woodMat} castShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[1.4, 0.12, 1.4]} />
      </mesh>

      {/* Cushion top */}
      <mesh
        material={new THREE.MeshStandardMaterial({ color: '#6b4232', roughness: 0.9 })}
        position={[0, 0.84, 0]}
      >
        <boxGeometry args={[1.32, 0.06, 1.32]} />
      </mesh>

      {/* Legs */}
      {legPositions.map(([x, y, z], i) => (
        <group key={i}>
          <mesh material={darkWoodMat} castShadow position={[x, y, z]}>
            <boxGeometry args={[0.08, 0.82, 0.08]} />
          </mesh>
          {/* Gold cap */}
          <mesh material={goldMat} position={[x, 0.02, z]}>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
          </mesh>
        </group>
      ))}

      {/* Back uprights */}
      {[-0.58, 0.58].map((x, i) => (
        <mesh key={i} material={darkWoodMat} castShadow position={[x, 1.4, -0.58]}>
          <boxGeometry args={[0.08, 1.1, 0.08]} />
        </mesh>
      ))}

      {/* Back slats */}
      {[0.92, 1.22, 1.52, 1.82].map((y, i) => (
        <mesh key={i} material={woodMat} castShadow position={[0, y, -0.58]}>
          <boxGeometry args={[1.14, 0.1, 0.06]} />
        </mesh>
      ))}

      {/* Top rail */}
      <mesh material={woodMat} castShadow position={[0, 1.97, -0.58]}>
        <boxGeometry args={[1.26, 0.15, 0.1]} />
      </mesh>

      {/* Armrests */}
      {[-0.72, 0.72].map((x, i) => (
        <group key={i}>
          <mesh material={woodMat} position={[x, 1.08, 0]}>
            <boxGeometry args={[0.1, 0.06, 1.0]} />
          </mesh>
        </group>
      ))}

      {/* Floor reflection */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial
          color="#1a0d07"
          roughness={1}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 5], fov: 45 }}
      shadows
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.5} color="#F0CB97" />
      <spotLight
        position={[3, 6, 3]}
        intensity={1.8}
        angle={Math.PI / 6}
        penumbra={0.5}
        decay={1}
        castShadow
        color="#FFE0B2"
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.3} color="#F9F9F9" />

      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.3}>
        <Chair />
      </Float>

      <Sparkles
        count={60}
        scale={8}
        size={1.2}
        speed={0.3}
        opacity={0.5}
        color="#F0CB97"
      />

      <Environment preset="warehouse" />
    </Canvas>
  )
}
