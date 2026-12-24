/** 화면이 새로 그려진 다음 그 자리로 내려간다. 움직임을 줄인 기기에서는 바로 옮긴다. */
export function goTo(id: string) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' })),
  )
}
