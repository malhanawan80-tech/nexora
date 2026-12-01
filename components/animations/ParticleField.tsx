'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useEffect, Suspense } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '@/store/uiStore'

interface ParticleFieldProps {
  count?: number
  color?: string
  size?: number
  speed?: number
  interactive?: boolean
  className?: string
  style?: React.CSSProperties
}

const PARTICLE_VERTEX_SHADER = `
  attribute float size;
  attribute vec3 customColor;
  varying vec3 vColor;
  varying float vSize;

  void main() {
    vColor = customColor;
    vSize = size;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const PARTICLE_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vSize;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
    gl_FragColor = vec4(vColor, alpha * 0.8);
  }
`

function ParticleSystem({
  count = 3000,
  color = '#BC13FE',
  size = 2,
  speed = 0.3,
  interactive = true,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const geometryRef = useRef<THREE.BufferGeometry>()
  const { scene, camera, size: viewportSize } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })
  const timeRef = useRef(0)
  const colors = useMemo(() => {
    const colorArray = new Float32Array(count * 3)
    const mainColor = new THREE.Color(color)
    const accentColor = new THREE.Color('#00F3FF')

    for (let i = 0; i < count; i++) {
      const ratio = i / count
      const mixedColor = mainColor.clone().lerp(accentColor, Math.sin(ratio * Math.PI * 4) * 0.5 + 0.5)
      colorArray[i * 3] = mixedColor.r
      colorArray[i * 3 + 1] = mixedColor.g
      colorArray[i * 3 + 2] = mixedColor.b
    }
    return colorArray
  }, [count, color])

  const sizes = useMemo(() => {
    const sizeArray = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      sizeArray[i] = Math.random() * size + 0.5
    }
    return sizeArray
  }, [count, size])

  useEffect(() => {
    if (!geometryRef.current) {
      geometryRef.current = new THREE.BufferGeometry()
      const positions = new Float32Array(count * 3)

      for (let i = 0; i < count; i++) {
        const radius = 20 + Math.random() * 60
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)
      }

      geometryRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometryRef.current.setAttribute('customColor', new THREE.BufferAttribute(colors, 3))
      geometryRef.current.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uViewportSize: { value: new THREE.Vector2(viewportSize.width, viewportSize.height) },
      },
    })

    const points = new THREE.Points(geometryRef.current, material)
    pointsRef.current = points
    scene.add(points)

    return () => {
      scene.remove(points)
      geometryRef.current?.dispose()
      material.dispose()
    }
  }, [scene, count, colors, sizes, viewportSize])

  useFrame((_, delta) => {
    timeRef.current += delta * speed

    if (pointsRef.current && geometryRef.current) {
      const positions = geometryRef.current.attributes.position.array as Float32Array

      for (let i = 0; i < count; i++) {
        const i3 = i * 3
        const x = positions[i3]
        const y = positions[i3 + 1]
        const z = positions[i3 + 2]

        // Orbital motion
        const radius = Math.sqrt(x * x + y * y + z * z)
        const theta = Math.atan2(y, x) + delta * speed * 0.2
        const phi = Math.acos(z / radius) + delta * speed * 0.1 * Math.sin(i * 0.01)

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i3 + 2] = radius * Math.cos(phi)

        // Vertical floating
        positions[i3 + 1] += Math.sin(timeRef.current * 0.5 + i * 0.1) * 0.02
      }

      geometryRef.current.attributes.position.needsUpdate = true

      // Mouse interaction
      if (interactive && pointsRef.current.material instanceof THREE.ShaderMaterial) {
        pointsRef.current.material.uniforms.uMouse.value.lerp(mouseRef.current, 0.1)
        pointsRef.current.material.uniforms.uTime.value = timeRef.current
      }
    }
  })

  useEffect(() => {
    if (!interactive) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [interactive])

  return null
}

export function ParticleField({
  count = 3000,
  color = '#BC13FE',
  size = 2,
  speed = 0.3,
  interactive = true,
  className = '',
  style,
}: ParticleFieldProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return (
      <div className={className} style={{ ...style, background: 'transparent' }} />
    )
  }

  return (
    <div className={className} style={{ ...style, width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 100], fov: 50 }}
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      >
        <Suspense fallback={null}>
          <ParticleSystem
            count={count}
            color={color}
            size={size}
            speed={speed}
            interactive={interactive}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

interface FloatingOrbsProps {
  count?: number
  className?: string
  style?: React.CSSProperties
}

function Orb({ index, count }: { index: number; count: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(Math.random() * Math.PI * 2)
  const { viewportSize } = useThree()

  useFrame((_, delta) => {
    timeRef.current += delta * (0.1 + (index / count) * 0.1)

    if (groupRef.current) {
      const radius = 15 + (index / count) * 30
      const angle = timeRef.current + (index / count) * Math.PI * 2

      groupRef.current.position.x = Math.cos(angle) * radius
      groupRef.current.position.z = Math.sin(angle) * radius
      groupRef.current.position.y = Math.sin(timeRef.current * 0.7 + index) * 3

      groupRef.current.rotation.x += delta * 0.2
      groupRef.current.rotation.y += delta * 0.3
      groupRef.current.rotation.z += delta * 0.1
    }
  })

  const geometry = useMemo(() => {
    const geometries = [
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.OctahedronGeometry(1.5, 1),
      new THREE.TetrahedronGeometry(1.5, 1),
      new THREE.DodecahedronGeometry(1.5, 1),
    ]
    return geometries[index % geometries.length]
  }, [index])

  const material = useMemo(() => {
    const colors = [0xBC13FE, 0x00F3FF, 0xFF2D95, 0x8B00CC]
    return new THREE.MeshPhysicalMaterial({
      color: colors[index % colors.length],
      metalness: 0.3,
      roughness: 0.4,
      transmission: 0.3,
      thickness: 0.5,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    })
  }, [index])

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
      <mesh
        geometry={geometry}
        material={new THREE.MeshBasicMaterial({
          color: 0xBC13FE,
          transparent: true,
          opacity: 0.1,
          side: THREE.BackSide,
        })}
        scale={1.3}
      />
    </group>
  )
}

export function FloatingOrbs({ count = 5, className = '', style }: FloatingOrbsProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className} style={style} />
  }

  return (
    <div className={className} style={{ ...style, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <Canvas
        camera={{ position: [0, 5, 60], fov: 40 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={1} color="#BC13FE" />
        <directionalLight position={[-10, 10, -10]} intensity={0.5} color="#00F3FF" />
        {Array.from({ length: count }, (_, i) => (
          <Orb key={i} index={i} count={count} />
        ))}
      </Canvas>
    </div>
  )
}