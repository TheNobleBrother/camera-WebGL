"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Html, ScrollControls, Scroll } from "@react-three/drei"
import { Suspense } from "react"
import { CameraModel } from "@/components/camera-model"

export default function Home() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200">

      <div className="absolute top-8 right-8 z-10 flex gap-8 text-gray-800">
        <button className="hover:text-red-600 transition-colors">Features</button>
        <button className="hover:text-red-600 transition-colors">Experience it</button>
        <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-colors">
          Buy now
        </button>
      </div>

      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} shadows gl={{ antialias: true, alpha: true }}>
        <ScrollControls pages={6} damping={0.15}>
          <Suspense
            fallback={
              <Html center>
                <div className="text-gray-800 text-xl font-semibold">Loading Professional Camera Model...</div>
              </Html>
            }
          >
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[15, 15, 8]}
              intensity={2.0}
              castShadow
              shadow-mapSize={[4096, 4096]}
              shadow-camera-far={50}
              shadow-camera-left={-15}
              shadow-camera-right={15}
              shadow-camera-top={15}
              shadow-camera-bottom={-15}
            />
            <pointLight position={[-10, -5, -10]} intensity={0.5} color="#f3f4f6" />
            <pointLight position={[10, 8, 15]} intensity={0.6} color="#ffffff" />
            <pointLight position={[0, 0, -15]} intensity={0.3} color="#3b82f6" />

            <Environment preset="studio" />

            <CameraModel color="#1a1a1a" isAnimating={false} position={[4, -1, -1]} />

            <ContactShadows position={[0, -3, 0]} opacity={0.3} scale={25} blur={2} far={8} color="#000000" />

            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minDistance={8}
              maxDistance={15}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI - Math.PI / 6}
              target={[4, -1, -1]}
            />
          </Suspense>

          <Scroll html style={{ width: "100%" }}>


            <div className="w-full h-screen flex items-center justify-start pl-16">
              <div className="max-w-md">
                <h1 className="text-6xl font-bold text-gray-900 mb-4">
                  Always shoot like a <span className="text-red-600">Pro</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Discover our most advanced camera and lens series yet: blazing fast AF, incredible low light
                  performance, superb image stabilization, sharp image quality, and so much more.
                </p>
                <button className="bg-red-600 text-white px-8 py-3 rounded-full text-lg hover:bg-red-700 transition-colors">
                  Know more
                </button>
              </div>
            </div>

            <div className="w-full h-screen flex items-center justify-end pr-16">
              <div className="max-w-md text-right">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Grade</h2>
                <p className="text-gray-600 mb-6">
                  30.4MP full-frame CMOS sensor delivers exceptional image quality with outstanding detail and dynamic
                  range.
                </p>
              </div>
            </div>

            <div className="w-full h-screen flex items-center justify-start pl-16">
              <div className="max-w-md">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Advanced Autofocus</h2>
                <p className="text-gray-600 mb-6">
                  61-point High Density Reticular AF system with 41 cross-type AF points for precise subject tracking.
                </p>
              </div>
            </div>

            <div className="w-full h-screen flex items-center justify-end pr-16">
              <div className="max-w-md text-right">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Dual Pixel CMOS AF</h2>
                <p className="text-gray-600 mb-6">
                  Revolutionary autofocus technology for smooth and precise focusing in both photo and video modes.
                </p>
              </div>
            </div>

            <div className="w-full h-screen flex items-center justify-start pl-16">
              <div className="max-w-md">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">4K Video Recording</h2>
                <p className="text-gray-600 mb-6">
                  Capture stunning 4K video at 30fps with full pixel readout and no crop for cinematic quality.
                </p>
              </div>
            </div>

            {/* <div className="w-full h-screen flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-500 text-lg mb-4">Start scrolling to explore</p>
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
                </div>
              </div>
            </div> */}
          </Scroll>
        </ScrollControls>
      </Canvas>
    </div>
  )
}
