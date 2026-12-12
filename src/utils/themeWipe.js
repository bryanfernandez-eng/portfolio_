const WIPE_MS = 1300
const WIPE_SIZE = 10
const EASING = 'cubic-bezier(.7,0,.2,1)'

const clamp = (value, max) => Math.min(Math.max(value, 0), max)

function originOf(origin) {
  const rect = origin.getBoundingClientRect()
  const x = clamp(rect.left + rect.width / 2, window.innerWidth)
  const y = clamp(rect.top + rect.height / 2, window.innerHeight)
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  return { x, y, radius }
}

export function startWipe(origin, onSwap, duration = WIPE_MS) {
  const { x, y, radius } = originOf(origin)
  const wipe = document.createElement('div')
  wipe.className = 'theme-wipe'
  wipe.style.left = `${x}px`
  wipe.style.top = `${y}px`
  document.body.appendChild(wipe)
  const scale = (radius * 2) / WIPE_SIZE + 2
  const animation = wipe.animate([{ transform: 'scale(0)' }, { transform: `scale(${scale})` }], { duration, easing: EASING, fill: 'forwards' })
  animation.onfinish = () => {
    onSwap()
    wipe.remove()
  }
  return () => {
    animation.cancel()
    wipe.remove()
  }
}

async function revealTransition({ x, y, radius }, onSwap) {
  const transition = document.startViewTransition(async () => {
    onSwap()
    await new Promise(resolve => setTimeout(resolve))
  })
  await transition.ready
  document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: WIPE_MS, easing: EASING, pseudoElement: '::view-transition-new(root)' },
  )
  await transition.finished
}

export async function playThemeWipe(origin, onSwap, isReduced) {
  if (isReduced) {
    onSwap()
    return
  }
  if (document.startViewTransition) {
    await revealTransition(originOf(origin), onSwap)
    return
  }
  await new Promise(resolve => {
    startWipe(origin, () => {
      onSwap()
      resolve()
    })
  })
}
