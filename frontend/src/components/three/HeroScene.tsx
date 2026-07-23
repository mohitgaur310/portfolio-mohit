import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

function ParticleField() {
  const points = useRef<THREE.Points>(null)
  const count = 900

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.03
    points.current.rotation.x += delta * 0.01
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#3B82F6"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function NeonOrb({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number]
  color: string
  scale?: number
}) {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.25
  })

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.25}
          metalness={0.7}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#09090B']} />
      <fog attach="fog" args={['#09090B', 8, 22]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 4]} intensity={1.2} color="#3B82F6" />
      <pointLight position={[-4, -2, 2]} intensity={0.8} color="#8B5CF6" />
      <pointLight position={[0, 2, -3]} intensity={0.6} color="#06B6D4" />
      <Stars radius={50} depth={40} count={1200} factor={3} saturation={0} fade speed={0.6} />
      <ParticleField />
      <NeonOrb position={[-3.2, 0.6, -1]} color="#3B82F6" scale={0.9} />
      <NeonOrb position={[3.4, -0.2, -2]} color="#8B5CF6" scale={0.7} />
      <NeonOrb position={[0.4, 1.8, -3]} color="#06B6D4" scale={0.45} />
    </>
  )
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/20 via-transparent to-bg" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#09090B_75%)]" />
    </div>
  )
}
