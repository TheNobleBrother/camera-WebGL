"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play, Pause, RotateCcw, Camera } from "lucide-react"

interface CameraUIProps {
  selectedColor: string
  onColorChange: (color: string) => void
  isAnimating: boolean
  onAnimationToggle: (animate: boolean) => void
}

const colorOptions = [
  { name: "Professional Black", value: "#1a1a1a" },
  { name: "Titanium Silver", value: "#8b8b8b" },
  { name: "Graphite Gray", value: "#4a4a4a" },
  { name: "Deep Navy", value: "#1e3a8a" },
  { name: "Classic Brown", value: "#8b4513" },
]

export function CameraUI({ selectedColor, onColorChange, isAnimating, onAnimationToggle }: CameraUIProps) {
  return (
    <>
      <div className="absolute top-6 left-6 z-10">
        <div className="flex items-center gap-3 mb-2">
          <Camera className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-bold text-white">ProCam Studio</h1>
        </div>
        <p className="text-slate-300">Professional DSLR Camera Experience</p>
      </div>

      {/* Controls Panel */}
      <Card className="absolute bottom-6 left-6 p-6 bg-black/90 backdrop-blur-md border-slate-600">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          Camera Customization
        </h3>

        {/* Color Selection */}
        <div className="mb-6">
          <p className="text-slate-300 text-sm mb-3">Body Finish</p>
          <div className="flex gap-3 flex-wrap">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                onClick={() => onColorChange(color.value)}
                className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedColor === color.value
                    ? "border-white shadow-lg shadow-white/20"
                    : "border-slate-500 hover:border-slate-300"
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Animation Controls */}
        <div>
          <p className="text-slate-300 text-sm mb-3">View Controls</p>
          <Button
            onClick={() => onAnimationToggle(!isAnimating)}
            variant="outline"
            size="sm"
            className="bg-transparent border-slate-500 text-white hover:bg-slate-700 hover:border-slate-400"
          >
            {isAnimating ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Stop Rotation
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Auto Rotate
              </>
            )}
          </Button>
        </div>
      </Card>

      <Card className="absolute bottom-6 right-6 p-6 bg-black/90 backdrop-blur-md border-slate-600 max-w-sm">
        <h3 className="text-white font-semibold mb-3">Camera Specifications</h3>
        <div className="text-slate-300 text-sm space-y-2">
          <div className="flex justify-between">
            <span>Sensor:</span>
            <span className="text-white">Full Frame CMOS</span>
          </div>
          <div className="flex justify-between">
            <span>Resolution:</span>
            <span className="text-white">45.7 MP</span>
          </div>
          <div className="flex justify-between">
            <span>ISO Range:</span>
            <span className="text-white">64-25,600</span>
          </div>
          <div className="flex justify-between">
            <span>Video:</span>
            <span className="text-white">8K/30p, 4K/120p</span>
          </div>
          <div className="flex justify-between">
            <span>AF Points:</span>
            <span className="text-white">693 Phase Detection</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-600">
          <p className="text-slate-400 text-xs">Drag to orbit • Scroll to zoom • Professional grade optics</p>
        </div>
      </Card>

      {/* Reset Button */}
      <Button
        onClick={() => window.location.reload()}
        variant="outline"
        size="sm"
        className="absolute top-6 right-6 bg-black/90 backdrop-blur-md border-slate-600 text-white hover:bg-slate-700"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Reset
      </Button>
    </>
  )
}
