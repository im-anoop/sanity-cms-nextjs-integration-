'use client'
import {useEffect} from 'react'
import {useRouter} from 'next/navigation'

export default function Swipe({prev, next}: {prev?: string | null; next?: string | null}) {
  const router = useRouter()

  useEffect(() => {
    let x = 0, y = 0, t = 0
    const start = (e: TouchEvent) => { x = e.touches[0].clientX; y = e.touches[0].clientY; t = Date.now() }
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x
      const dy = e.changedTouches[0].clientY - y
      if (Date.now() - t > 600 || Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return
      if (dx < 0 && next) router.push(next)
      else if (dx > 0 && prev) router.push(prev)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && next) router.push(next)
      if (e.key === 'ArrowLeft' && prev) router.push(prev)
    }
    window.addEventListener('touchstart', start, {passive: true})
    window.addEventListener('touchend', end, {passive: true})
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('touchstart', start)
      window.removeEventListener('touchend', end)
      window.removeEventListener('keydown', key)
    }
  }, [prev, next, router])

  return null
}