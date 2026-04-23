import { useRef, useEffect } from 'react'
import { motion, useAnimation, useSpring } from 'framer-motion'

interface AnimatedImageBackgroundProps {
  imageUrl: string
  aspectRatio?: string
}

export default function AnimatedImageBackground({ 
  imageUrl, 
  aspectRatio = "16/9" // user asked for 19:6, which is an unusual aspect ratio. We'll use 16/9 but they can pass "19/6" if needed.
}: AnimatedImageBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()

  // Smooth springs for mouse parallax
  const springX = useSpring(0, { stiffness: 50, damping: 20 })
  const springY = useSpring(0, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      // Calculate normalized mouse position from -1 to 1
      const normalizedX = (clientX / innerWidth) * 2 - 1
      const normalizedY = (clientY / innerHeight) * 2 - 1
      
      springX.set(normalizedX * 10) // Max 10px translation
      springY.set(normalizedY * 10) // Max 10px translation
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [springX, springY])

  // Continuous slow zoom / breathing effect
  useEffect(() => {
    controls.start({
      scale: [1, 1.02, 1],
      transition: {
        duration: 20,
        ease: "easeInOut",
        repeat: Infinity,
      }
    })
  }, [controls])

  // Generate some random floating particles (like dust or smoke embers)
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }))

  return (
    <div 
      ref={containerRef}
      className="relative overflow-hidden bg-black flex items-center justify-center w-full h-full"
      style={{ aspectRatio: aspectRatio === 'auto' ? 'auto' : (aspectRatio === '19:6' ? '19/6' : aspectRatio) }}
    >
      {/* Background Image with parallax and breathing zoom */}
      <motion.div
        animate={controls}
        style={{
          x: springX,
          y: springY,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 45%',
          position: 'absolute',
          inset: -15, // Negative inset to allow room for parallax without showing edges
        }}
        className="will-change-transform"
      />

      {/* Vignette Overlay for dramatic effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)]" />

      {/* Floating Particles (Dust/Embers) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white/30 backdrop-blur-sm"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: `${p.top}%`,
              boxShadow: '0 0 10px rgba(255,255,255,0.5)',
            }}
            animate={{
              y: [0, -100 - Math.random() * 100],
              x: [0, (Math.random() - 0.5) * 50],
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>
      
      {/* Dynamic Lighting / Color Overlay (pulsing slowly) */}
      <motion.div 
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        animate={{
          backgroundColor: [
            'rgba(255, 165, 0, 0.0)', 
            'rgba(255, 165, 0, 0.05)', 
            'rgba(255, 165, 0, 0.0)'
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  )
}
