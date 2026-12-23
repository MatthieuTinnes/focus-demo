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
  if (event.key === ' ') startBtn.click()
  if (event.key === 'r') resetBtn.click()
})

render()
