import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { onFontsReady } from '../utils/fonts'
import { endIntroTheme, isIntroPending } from '../utils/theme'
import { startWipe } from '../utils/themeWipe'

const STORAGE_KEY = 'lensIntro'
const DIM_DELAY_MS = 3300
const WIPE_MS = 1900

function rememberIntro() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    return
  }
}

export function useHeroIntro(sceneRef) {
  const [shouldPlay] = useState(isIntroPending)
  const [phase, setPhase] = useState(shouldPlay ? 'idle' : 'instant')

  useEffect(() => {
    if (!shouldPlay) return
    let timer = 0
    let cancelWipe = null
    const play = () => {
      setPhase('playing')
      timer = setTimeout(() => {
        setPhase('dimmed')
        const screen = sceneRef.current.querySelector('#screen')
        cancelWipe = startWipe(screen, () => {
          flushSync(() => {
            setPhase('flipped')
            endIntroTheme()
          })
          rememberIntro()
        }, WIPE_MS)
      }, DIM_DELAY_MS)
    }
    const stopFonts = onFontsReady(play)
    return () => {
      stopFonts()
      clearTimeout(timer)
      cancelWipe?.()
    }
  }, [shouldPlay, sceneRef])

  return {
    isPlaying: phase !== 'idle',
    isDimming: phase === 'dimmed',
    isFlipped: phase === 'flipped' || phase === 'instant',
    isInstant: phase === 'instant',
    isReady: phase === 'flipped' || phase === 'instant',
  }
}
