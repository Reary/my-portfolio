import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 2000 }) {
  const mesh = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40
      arr[i * 3 + 1] = (Math.random() - 0.5) * 40
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    return arr
  }, [count])

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.05
    mesh.current.rotation.x = t * 0.3
    mesh.current.rotation.y = t * 0.5
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#a855f7"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function FloatingSphere({ position, scale, speed }) {
  const mesh = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    mesh.current.position.y = position[1] + Math.sin(t * speed) * 0.5
    mesh.current.rotation.x = t * 0.2
    mesh.current.rotation.z = t * 0.1
  })
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#7e22ce"
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  )
}

export default function Background3D() {
  return (
    <div id="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#a855f7" />
        <Particles />
        <FloatingSphere position={[-4, 2, -2]} scale={1.5} speed={0.7} />
        <FloatingSphere position={[4, -1, -3]} scale={2} speed={0.5} />
        <FloatingSphere position={[0, -3, -1]} scale={1} speed={0.9} />
      </Canvas>
    </div>
  )
}
