import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei'
import { Suspense, useRef } from 'react'

function OrbitRing({ radius, rotation, color, speed, tube = 0.012 }) {
  const ring = useRef()
  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed
  })
  return (
    <mesh ref={ring} rotation={rotation}>
      <torusGeometry args={[radius, tube, 16, 180]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} metalness={0.85} roughness={0.2} />
    </mesh>
  )
}

function Satellite({ position, color, size = 0.075 }) {
  const node = useRef()
  useFrame((state) => {
    if (node.current) node.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.4 + position[0] * 3) * 0.08
  })
  return (
    <mesh ref={node} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.7} metalness={0.6} roughness={0.18} />
    </mesh>
  )
}

function Core() {
  const core = useRef()
  useFrame((_, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.16
      core.current.rotation.x += delta * 0.08
    }
  })
  return (
    <group>
      <Float speed={1.15} rotationIntensity={0.22} floatIntensity={0.34}>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[1.05, 5]} />
            <MeshDistortMaterial color="#60a5fa" roughness={0.12} metalness={0.78} distort={0.24} speed={1.5} />
          </mesh>
          <mesh scale={1.22}>
            <icosahedronGeometry args={[1, 2]} />
            <meshBasicMaterial color="#54b7f2" wireframe transparent opacity={0.24} />
          </mesh>
          <mesh scale={0.72}>
            <icosahedronGeometry args={[1, 3]} />
            <meshBasicMaterial color="#d8f3ff" wireframe transparent opacity={0.12} />
          </mesh>
        </group>
      </Float>
      <OrbitRing radius={1.55} rotation={[1.05, 0.3, 0.25]} color="#168bd2" speed={0.22} />
      <OrbitRing radius={1.82} rotation={[0.25, 1.1, 0.7]} color="#38a7ed" speed={-0.16} tube={0.009} />
      <OrbitRing radius={2.08} rotation={[1.45, 0.15, 1.0]} color="#60a5fa" speed={0.1} tube={0.008} />
      <Satellite position={[1.55, 0.45, 0.25]} color="#8bcfff" size={0.09} />
      <Satellite position={[-1.72, -0.45, 0.1]} color="#8bcfff" size={0.07} />
      <Satellite position={[0.25, 1.85, -0.25]} color="#93c5fd" size={0.065} />
    </group>
  )
}

export default function Scene() {
  return (
    <div className="scene" aria-label="Animated three-dimensional technology-inspired sculpture">
      <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={22} color="#168bd2" />
        <pointLight position={[-4, -2, 3]} intensity={18} color="#38a7ed" />
        <pointLight position={[0, 3, -3]} intensity={9} color="#60a5fa" />
        <Suspense fallback={null}>
          <Core />
          <Sparkles count={110} scale={6} size={2} speed={0.22} color="#c4dfff" />
          <Stars radius={9} depth={5} count={180} factor={2} saturation={0.25} fade speed={0.35} />
        </Suspense>
      </Canvas>
    </div>
  )
}
