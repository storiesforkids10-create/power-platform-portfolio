import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei'
import { Suspense } from 'react'

function Core() {
  return (
    <Float speed={1.25} rotationIntensity={0.55} floatIntensity={0.8}>
      <mesh>
        <icosahedronGeometry args={[1.35, 5]} />
        <MeshDistortMaterial
          color="#5b8cff"
          roughness={0.18}
          metalness={0.72}
          distort={0.32}
          speed={1.8}
        />
      </mesh>
      <mesh scale={1.42}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.22} />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="scene" aria-label="Abstract animated 3D object">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.3} />
        <pointLight position={[4, 3, 4]} intensity={28} color="#8b5cf6" />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#38bdf8" />
        <Suspense fallback={null}>
          <Core />
          <Sparkles count={75} scale={5.5} size={2.2} speed={0.25} color="#a5c8ff" />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} />
      </Canvas>
    </div>
  )
}
