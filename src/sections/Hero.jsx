import { useRef } from 'react'
import CursorTrail from '../components/CursorTrail'
import HeroScene from '../components/HeroScene'
import HeroSkyline from '../components/HeroSkyline'
import { useHeroIntro } from '../hooks/useHeroIntro'
import { useIdle } from '../hooks/useIdle'
import { useInView } from '../hooks/useInView'
import { useTheme } from '../hooks/useTheme'
import { classNames } from '../utils/classNames'
import { PROFILE, HERO_LINES } from '../data'
import './Hero.css'

const NAME_PARTS = PROFILE.name.split(' ')

function Hero() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const sceneRef = useRef(null)
  const isHeroVisible = useInView(heroRef, { isInitiallyInView: true })
  const isIdle = useIdle()
  const isAnimating = isHeroVisible && !isIdle
  const isDark = useTheme() === 'dark'
  const { isPlaying, isDimming, isFlipped, isInstant, isReady } = useHeroIntro(sceneRef)

  return (
    <header className={classNames('hero', isFlipped && 'intro-done', isFlipped && isDark && 'flipped')} id="hero" ref={heroRef}>
      <CursorTrail isActive={isAnimating} />
      <HeroScene
        sceneRef={sceneRef}
        heroRef={heroRef}
        titleRef={titleRef}
        isPlaying={isPlaying}
        isDimmed={isDimming || (isFlipped && isDark)}
        isReady={isReady}
        isInstant={isInstant}
        isActive={isAnimating}
      />
      <HeroSkyline heroRef={heroRef} titleRef={titleRef} isActive={isAnimating} />
      <h1 className="wide" ref={titleRef}>
        {NAME_PARTS.map(part => <span key={part}>{part}</span>)}
      </h1>
      <p className="sub">
        {HERO_LINES.map(line => <span key={line}>{line}</span>)}
      </p>
    </header>
  )
}

export default Hero
