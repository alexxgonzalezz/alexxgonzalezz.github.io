import { useEffect, useRef } from 'react'
import styles from './Festive.module.css'

const random = (min, max) => min + Math.random() * (max - min)

function newFlake(width, height, fromTop) {
  const size = random(1, 3.2)
  return {
    x: random(0, width),
    y: fromTop ? -10 : random(0, height),
    size: Math.random() < 0.08 ? random(6, 9) : size, // unos pocos copos con seis brazos
    speed: 18 + size * 14,
    phase: random(0, Math.PI * 2),
    push: 0,
  }
}

function drawFlake(ctx, { x, y, size }) {
  ctx.beginPath()
  if (size < 5) {
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  for (let arm = 0; arm < 3; arm += 1) {
    const angle = (arm * Math.PI) / 3
    ctx.moveTo(x - Math.cos(angle) * size, y - Math.sin(angle) * size)
    ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size)
  }
  ctx.stroke()
}

// Nieve sobre toda la interfaz. Los copos se apartan del puntero.
export function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const pointer = { x: -999, y: -999 }
    let flakes = []
    let width = 0
    let height = 0
    let color = ''
    let frame = 0
    let last = performance.now()

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue('--snow')
    }
    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(160, Math.round(width / 9))
      flakes = Array.from({ length: count }, () => newFlake(width, height, false))
    }
    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1.4
      flakes.forEach((flake, index) => {
        const dx = flake.x - pointer.x
        const distance = Math.hypot(dx, flake.y - pointer.y)
        if (distance < 90) flake.push += Math.sign(dx || 1) * (90 - distance) * dt * 8
        flake.push *= 0.94
        flake.y += flake.speed * dt
        flake.x += (Math.sin(now / 1100 + flake.phase) * 14 + flake.push) * dt
        if (flake.y > height + 10) flakes[index] = newFlake(width, height, true)
        drawFlake(ctx, flake)
      })
      frame = requestAnimationFrame(tick)
    }

    const themeObserver = new MutationObserver(readColor)
    themeObserver.observe(document.documentElement, { attributes: true })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    readColor()
    resize()
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className={styles.snow} aria-hidden="true" />
}
