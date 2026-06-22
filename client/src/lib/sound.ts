let ctx: AudioContext | null = null

function getContext() {
  if (!ctx) ctx = new AudioContext()
  if (ctx.state === "suspended") ctx.resume()
  return ctx
}

function tone(freq: number, duration: number, type: OscillatorType, volume: number, delay = 0) {
  const audioCtx = getContext()
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()

  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = volume

  osc.connect(gain)
  gain.connect(audioCtx.destination)

  const start = audioCtx.currentTime + delay
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)
  osc.start(start)
  osc.stop(start + duration)
}

export const sounds = {
  key: () => tone(440, 0.045, "square", 0.04),
  submit: () => tone(280, 0.1, "sine", 0.1),
  error: () => tone(140, 0.18, "sawtooth", 0.1),
  win: () => [523, 659, 784, 1046].forEach((freq, i) => tone(freq, 0.2, "sine", 0.12, i * 0.12)),
}
