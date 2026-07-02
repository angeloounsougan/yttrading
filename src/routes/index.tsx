import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

const whatsappUrl =
  'https://chat.whatsapp.com/ISmPpetTZUO3QqLYT3BBu5?s=cl&p=i&mlu=3'

function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !ctx) {
      return
    }

    let animationFrame = 0
    let lastFrame = 0
    let prices = Array.from({ length: 120 }, () => Math.random() * 240 + 120)

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (timestamp: number) => {
      if (timestamp - lastFrame > 85) {
        lastFrame = timestamp
        prices = prices.slice(1)
        const nextPrice =
          prices[prices.length - 1] + (Math.random() * 32 - 16)
        prices.push(Math.max(80, Math.min(window.innerHeight - 80, nextPrice)))
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      const gradient = ctx.createLinearGradient(0, 0, window.innerWidth, 0)
      gradient.addColorStop(0, 'rgba(91, 242, 211, 0)')
      gradient.addColorStop(0.2, 'rgba(91, 242, 211, 0.45)')
      gradient.addColorStop(0.62, 'rgba(88, 166, 255, 0.72)')
      gradient.addColorStop(1, 'rgba(91, 242, 211, 0.05)')

      ctx.strokeStyle = gradient
      ctx.lineWidth = 2
      ctx.beginPath()

      const step = window.innerWidth / (prices.length - 1)

      prices.forEach((price, index) => {
        const x = index * step
        const y = price

        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })

      ctx.stroke()

      ctx.lineTo(window.innerWidth, window.innerHeight)
      ctx.lineTo(0, window.innerHeight)
      ctx.closePath()
      const fill = ctx.createLinearGradient(0, 0, 0, window.innerHeight)
      fill.addColorStop(0, 'rgba(91, 242, 211, 0.1)')
      fill.addColorStop(1, 'rgba(91, 242, 211, 0)')
      ctx.fillStyle = fill
      ctx.fill()

      animationFrame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    animationFrame = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <main className="site-shell">
      <canvas ref={canvasRef} className="chart-canvas" aria-hidden="true" />

      <section className="hero-section" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Communauté privée de trading</p>
          <h1 id="page-title">Y.L Trading</h1>
          <p className="hero-text">
            Apprends le trading avec une méthode claire, une discipline solide
            et un groupe qui privilégie la gestion du risque.
          </p>
          <a className="vip-button" href={whatsappUrl}>
            Rejoindre le groupe VIP
          </a>
        </div>
      </section>

      <section className="content-band" aria-labelledby="about-title">
        <div>
          <p className="section-kicker">À propos</p>
          <h2 id="about-title">Une approche simple, régulière et cadrée.</h2>
        </div>
        <p>
          Y.L Trading est une communauté dédiée à l’apprentissage du trading,
          aux stratégies lisibles et à la discipline des traders qui durent.
        </p>
      </section>

      <section className="warning-band" aria-labelledby="risk-title">
        <div>
          <p className="section-kicker">Avertissement</p>
          <h2 id="risk-title">Le risque fait partie du marché.</h2>
        </div>
        <p>
          Le trading comporte des risques. Vous pouvez perdre votre capital.
          Tradez toujours avec une bonne gestion du risque.
        </p>
      </section>
    </main>
  )
}
