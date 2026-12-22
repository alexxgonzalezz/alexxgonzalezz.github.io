import { useCallback, useEffect, useRef, useState } from 'react'

function legacyCopy(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.append(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  textarea.remove()
  return ok
}

// status: 'idle' | 'copied' | 'error'. Vuelve a 'idle' tras `resetMs`.
export function useCopyToClipboard(resetMs = 2000) {
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text) => {
      let ok = false
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
          ok = true
        } else {
          ok = legacyCopy(text)
        }
      } catch {
        try {
          ok = legacyCopy(text)
        } catch {
          ok = false
        }
      }
      setStatus(ok ? 'copied' : 'error')
      clearTimeout(timer.current)
      // El error se queda visible hasta el siguiente intento.
      if (ok) timer.current = setTimeout(() => setStatus('idle'), resetMs)
    },
    [resetMs],
  )

  return { status, copy }
}
