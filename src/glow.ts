// .glow 요소 위에서 커서 위치를 CSS 변수로 넘긴다. 빛 모양은 styles.css의 glow 부분.
export function trackGlow() {
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !(e.target instanceof Element)) return
    const el = e.target.closest<HTMLElement>('.glow')
    if (!el) return
    const { left, top } = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - left}px`)
    el.style.setProperty('--my', `${e.clientY - top}px`)
  }
  document.addEventListener('pointermove', onMove, { passive: true })
  return () => document.removeEventListener('pointermove', onMove)
}
