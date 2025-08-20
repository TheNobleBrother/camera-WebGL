"use client"

import { useRef, useState, useEffect } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { useGLTF, useScroll, Html } from "@react-three/drei"
import type { Group } from "three"

interface CameraModelProps {
  color: string
  isAnimating: boolean
  position: [number, number, number]
}

export function CameraModel({ color, isAnimating, position }: CameraModelProps) {
  const groupRef = useRef<Group>(null)
  const [hoveredPart, setHoveredPart] = useState<string | null>(null)
  const [cameraFeatures, setCameraFeatures] = useState<
    Array<{ name: string; description: string; position: [number, number, number] }>
  >([])
  const scroll = useScroll()
  const { viewport } = useThree()

  const { scene } = useGLTF("/models/camera.glb")

  useEffect(() => {
    setCameraFeatures([
      {
        name: "Camera Body",
        description: "Professional DSLR body with weather sealing and magnesium alloy construction",
        position: [0, 0, 0],
      },
      {
        name: "Lens System",
        description: "High-quality zoom lens with image stabilization and L-series optics",
        position: [0, 0, 2],
      },
      {
        name: "Viewfinder",
        description: "Optical viewfinder with 100% coverage for precise composition",
        position: [0, 1, -0.5],
      },
      {
        name: "LCD Screen",
        description: "3.2-inch touchscreen LCD for menu navigation and image review",
        position: [0, -0.5, -1],
      },
      {
        name: "Control Dial",
        description: "Mode selection dial for various shooting modes and settings",
        position: [-1, 1, 0],
      },
      {
        name: "Flash Unit",
        description: "Built-in pop-up flash with TTL metering for automatic exposure",
        position: [0, 1.5, 0.5],
      },
    ])
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      const scrollOffset = scroll.offset
      
      // Calculate which section we're in (6 sections total)
      const section = Math.floor(scrollOffset * 6)
      const sectionProgress = (scrollOffset * 6) % 1
      
      // Smooth rotation based on scroll section
      const targetRotationY = section * (Math.PI / 3) + sectionProgress * (Math.PI / 3)
      groupRef.current.rotation.y = targetRotationY
      
      // Subtle tilt based on scroll progress
      groupRef.current.rotation.x = Math.sin(scrollOffset * Math.PI * 2) * 0.2
      
      // Position the camera to align with text sections
      const baseX = 6 // Move camera to the right side
      const baseY = -1 // Lower the camera
      const baseZ = -1
      
      // Smooth position transitions between sections
      groupRef.current.position.x = baseX + Math.sin(scrollOffset * Math.PI) * 0.2
      groupRef.current.position.y = baseY + Math.sin(scrollOffset * Math.PI * 2) * 0.1
      groupRef.current.position.z = baseZ

      // Gentle floating animation when not scrolling
      if (!isAnimating && Math.abs(scrollOffset - 0) < 0.01) {
        groupRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5) * 0.05
        groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.01
      }
    }
  })

  // const getVisibleFeatures = () => {
  //   const scrollOffset = scroll.offset
  //   const featuresPerSection = 1 / cameraFeatures.length

  //   return cameraFeatures.filter((_, index) => {
  //     const featureStart = index * featuresPerSection
  //     const featureEnd = (index + 1) * featuresPerSection
  //     return scrollOffset >= featureStart && scrollOffset <= featureEnd + 0.1
  //   })
  // }

  return (
    <group ref={groupRef} position={position}>
      <primitive
        object={scene.clone()}
        scale={[2, 2, 2]}
        rotation={[0, Math.PI - Math.PI / 6, 0]}
        onPointerEnter={() => setHoveredPart("camera")}
        onPointerLeave={() => setHoveredPart(null)}
      />

      {/* {getVisibleFeatures().map((feature, index) => (
        <Html key={feature.name} position={feature.position} center distanceFactor={8} occlude>
          <div className="bg-black/90 text-white px-4 py-3 rounded-xl text-sm max-w-xs border border-white/20 backdrop-blur-sm">
            <div className="font-bold text-blue-400 mb-1">{feature.name}</div>
            <div className="text-gray-300 text-xs leading-relaxed">{feature.description}</div>
          </div>
        </Html>
      ))} */}

      {hoveredPart === "camera" && (
        <Html position={[0, 3, 0]} center>
          <div className="bg-gradient-to-r from-blue-900/90 to-purple-900/90 text-white px-6 py-4 rounded-2xl text-sm max-w-md border border-white/30 backdrop-blur-md">
            <div className="font-bold text-xl mb-2">Professional DSLR Camera</div>
            <div className="text-gray-200 text-sm">
              Scroll to explore different components and features of this professional camera system.
            </div>
          </div>
        </Html>
      )}
    </group>
  )
}

useGLTF.preload("/models/camera.glb")
