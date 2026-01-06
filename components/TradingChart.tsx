'use client'

import { useEffect, useRef } from 'react'

export default function TradingChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size based on container
    const container = canvas.parentElement
    if (container) {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width || 600
      canvas.height = rect.height || 300
    }

    const width = canvas.width
    const height = canvas.height

    // Generate initial price data
    const points = 50
    const data: number[] = []
    let price = height / 2
    for (let i = 0; i < points; i++) {
      price += (Math.random() - 0.5) * 30
      price = Math.max(20, Math.min(height - 20, price))
      data.push(price)
    }

    let offset = 0
    let lastTime = 0

    const draw = (currentTime: number) => {
      if (currentTime - lastTime < 50) {
        animationFrameRef.current = requestAnimationFrame(draw)
        return
      }
      lastTime = currentTime

      // Clear canvas
      ctx.clearRect(0, 0, width, height)

      // Draw grid
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)'
      ctx.lineWidth = 1
      for (let i = 0; i <= 10; i++) {
        const y = (height / 10) * i
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      for (let i = 0; i <= 20; i++) {
        const x = (width / 20) * i
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      // Create animated data
      const animatedData: number[] = []
      for (let i = 0; i < points; i++) {
        const index = (i + offset) % points
        animatedData.push(data[index])
      }

      // Draw gradient fill
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)')
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0)')
      
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.moveTo(0, animatedData[0])
      for (let i = 1; i < animatedData.length; i++) {
        const x = (width / (points - 1)) * i
        ctx.lineTo(x, animatedData[i])
      }
      ctx.lineTo(width, height)
      ctx.lineTo(0, height)
      ctx.closePath()
      ctx.fill()

      // Draw price line
      ctx.strokeStyle = '#3b82f6'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(0, animatedData[0])
      
      for (let i = 1; i < animatedData.length; i++) {
        const x = (width / (points - 1)) * i
        ctx.lineTo(x, animatedData[i])
      }
      
      ctx.stroke()

      // Draw price points
      ctx.fillStyle = '#3b82f6'
      for (let i = 0; i < animatedData.length; i += 5) {
        const x = (width / (points - 1)) * i
        ctx.beginPath()
        ctx.arc(x, animatedData[i], 4, 0, Math.PI * 2)
        ctx.fill()
      }

      offset = (offset + 1) % points
      animationFrameRef.current = requestAnimationFrame(draw)
    }

    animationFrameRef.current = requestAnimationFrame(draw)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div className="relative w-full h-full min-h-[250px]">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  )
}

