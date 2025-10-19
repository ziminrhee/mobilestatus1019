'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useState, useEffect } from 'react'
import Blob from './Blob'

const ThreeScene = () => {
  const [cameraPosition, setCameraPosition] = useState([0.0, 0.0, 8.0])

  useEffect(() => {
    const updateCamera = () => {
      if (window.innerWidth <= 768) {
        setCameraPosition([0.0, 0.0, 8.5]) // 모바일에서 카메라 조금 더 가까이
      } else {
        setCameraPosition([0.0, 0.0, 8.0]) // 데스크톱 기본 위치
      }
    }
    
    updateCamera()
    window.addEventListener('resize', updateCamera)
    return () => window.removeEventListener('resize', updateCamera)
  }, [])

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas 
        camera={{ position: cameraPosition }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true }}
      >
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          zoomSpeed={0.6}
          panSpeed={0.5}
          rotateSpeed={0.4}
          touches={{
            ONE: 2, // TOUCH.ROTATE
            TWO: 0  // TOUCH.DOLLY_PAN
          }}
        />
        <Blob />
      </Canvas>
    </div>
  )
}

export default ThreeScene
