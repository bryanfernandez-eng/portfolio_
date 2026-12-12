const STORAGE_KEY = 'theme'
const listeners = new Set()

export const getTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

function applyTheme(theme, swapClass) {
  const root = document.documentElement
  root.classList.add(swapClass)
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove(swapClass)))
  root.dataset.theme = theme
  listeners.forEach(listener => listener())
}

export function setTheme(theme) {
  applyTheme(theme, 'theme-swap')
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    return
  }
}

export const isIntroPending = () => 'intro' in document.documentElement.dataset

export function endIntroTheme() {
  delete document.documentElement.dataset.intro
  applyTheme('dark', 'intro-swap')
}

export function subscribeTheme(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
