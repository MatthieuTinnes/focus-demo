const WORK_MINUTES = 25
const TOTAL_SECONDS = WORK_MINUTES * 60

const timeEl = document.getElementById('time')
const startBtn = document.getElementById('start')
const resetBtn = document.getElementById('reset')
const ringEl = document.getElementById('ring')

// Circumference from the SVG radius, so the dash maths follows the geometry.
const RING_CIRCUMFERENCE = 2 * Math.PI * ringEl.r.baseVal.value
ringEl.style.strokeDasharray = `${RING_CIRCUMFERENCE}`

let remaining = TOTAL_SECONDS
let timer = null

// Ring state. The ring is driven by the clock, not by the one-second ticks:
// `ringFrom` is the exact number of seconds left when the ring last started or
// paused, and `ringStartedAt` is when it started running (null while paused).
let ringFrom = TOTAL_SECONDS
let ringStartedAt = null
let ringFrame = null

function ringSeconds(now = performance.now()) {
  if (ringStartedAt === null) return ringFrom
  return Math.max(0, ringFrom - (now - ringStartedAt) / 1000)
}

function drawRing(seconds) {
  const fraction = Math.min(1, Math.max(0, seconds / TOTAL_SECONDS))
  ringEl.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - fraction)}`
}

function animateRing(now) {
  const seconds = ringSeconds(now)
  drawRing(seconds)
  ringFrame = seconds > 0 ? requestAnimationFrame(animateRing) : null
}

function startRing() {
  cancelAnimationFrame(ringFrame)
  ringStartedAt = performance.now()
  ringFrame = requestAnimationFrame(animateRing)
}

function pauseRing() {
  ringFrom = ringSeconds()
  ringStartedAt = null
  cancelAnimationFrame(ringFrame)
  ringFrame = null
  drawRing(ringFrom)
}

function resetRing() {
  ringFrom = TOTAL_SECONDS
  ringStartedAt = null
  cancelAnimationFrame(ringFrame)
  ringFrame = null
  drawRing(ringFrom)
}

function render() {
  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0')
  const seconds = String(remaining % 60).padStart(2, '0')
  timeEl.textContent = `${minutes}:${seconds}`
  document.title = `${minutes}:${seconds} — Focus`
  drawRing(ringSeconds())
}

function tick() {
  if (remaining === 0) {
    clearInterval(timer)
    timer = null
    startBtn.textContent = 'Start'
    pauseRing()
    return
  }
  remaining -= 1
  render()
}

startBtn.addEventListener('click', () => {
  if (timer) {
    clearInterval(timer)
    timer = null
    startBtn.textContent = 'Start'
    pauseRing()
  } else {
    timer = setInterval(tick, 1000)
    startBtn.textContent = 'Pause'
    startRing()
  }
})

resetBtn.addEventListener('click', () => {
  clearInterval(timer)
  timer = null
  remaining = TOTAL_SECONDS
  startBtn.textContent = 'Start'
  resetRing()
  render()
})

// Keyboard shortcuts: Space starts or pauses the timer, R resets it.
document.addEventListener('keydown', (event) => {
  // Leave browser and OS shortcuts (Ctrl+R, Cmd+R, ...) alone, and ignore auto-repeat
  // so that holding a key does not toggle or reset the timer repeatedly.
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return

  if (event.key === ' ') {
    // Stop the focused button from also being clicked natively (which would cancel
    // out our click) and stop the page from scrolling.
    event.preventDefault()
    startBtn.click()
  } else if (event.key.toLowerCase() === 'r') {
    resetBtn.click()
  }
})

render()
