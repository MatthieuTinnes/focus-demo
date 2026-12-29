const WORK_MINUTES = 25

const timeEl = document.getElementById('time')
const startBtn = document.getElementById('start')
const resetBtn = document.getElementById('reset')

let remaining = WORK_MINUTES * 60
let timer = null

function render() {
  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0')
  const seconds = String(remaining % 60).padStart(2, '0')
  timeEl.textContent = `${minutes}:${seconds}`
  document.title = `${minutes}:${seconds} — Focus`
}

function tick() {
  if (remaining === 0) {
    clearInterval(timer)
    timer = null
    startBtn.textContent = 'Start'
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
  } else {
    timer = setInterval(tick, 1000)
    startBtn.textContent = 'Pause'
  }
})

resetBtn.addEventListener('click', () => {
  clearInterval(timer)
  timer = null
  remaining = WORK_MINUTES * 60
  startBtn.textContent = 'Start'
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
