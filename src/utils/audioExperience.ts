type AudioEffect = (context: AudioContext, destination: AudioNode) => void

let sharedContext: AudioContext | null = null
let sharedMaster: GainNode | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') {
    return null
  }

  if (!sharedContext || sharedContext.state === 'closed') {
    try {
      const context = new window.AudioContext()
      const compressor = context.createDynamicsCompressor()
      const master = context.createGain()

      compressor.threshold.value = -18
      compressor.knee.value = 12
      compressor.ratio.value = 8
      compressor.attack.value = 0.003
      compressor.release.value = 0.18
      master.gain.value = 0.62

      compressor.connect(master)
      master.connect(context.destination)

      sharedContext = context
      sharedMaster = master
    } catch {
      return null
    }
  }

  return sharedContext
}

export function unlockAudio(): void {
  const context = getAudioContext()
  if (context?.state === 'suspended') {
    void context.resume().catch(() => undefined)
  }
}

function runEffect(effect: AudioEffect): void {
  const context = getAudioContext()
  const destination = sharedMaster
  if (!context || !destination) return

  const play = () => {
    if (context.state !== 'running') return
    try {
      effect(context, destination)
    } catch {
      // Audio is an enhancement; failures must never interrupt the experience.
    }
  }

  if (context.state === 'running') {
    play()
  } else {
    // resume() is also called from the user's gesture handlers when available.
    void context.resume().then(play).catch(() => undefined)
  }
}

/** Attach once at app level so the first real user gesture unlocks Web Audio. */
export function installAudioUnlock(): () => void {
  if (typeof window === 'undefined') return () => undefined

  const unlock = () => {
    const context = getAudioContext()
    if (context?.state === 'suspended') {
      void context.resume().catch(() => undefined)
    }
  }

  window.addEventListener('pointerdown', unlock, { passive: true })
  window.addEventListener('keydown', unlock)

  return () => {
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('keydown', unlock)
  }
}

function playNoise(
  context: AudioContext,
  destination: AudioNode,
  options: {
    duration: number
    peak: number
    highpass: number
    lowpass: number
    attack?: number
    delay?: number
  },
): void {
  const { duration, peak, highpass, lowpass, attack = 0.025, delay = 0 } = options
  const now = context.currentTime + delay
  const length = Math.max(1, Math.floor(context.sampleRate * duration))
  const buffer = context.createBuffer(1, length, context.sampleRate)
  const channel = buffer.getChannelData(0)

  for (let i = 0; i < length; i += 1) {
    channel[i] = Math.random() * 2 - 1
  }

  const source = context.createBufferSource()
  const highpassFilter = context.createBiquadFilter()
  const lowpassFilter = context.createBiquadFilter()
  const envelope = context.createGain()

  source.buffer = buffer
  highpassFilter.type = 'highpass'
  highpassFilter.frequency.setValueAtTime(highpass, now)
  lowpassFilter.type = 'lowpass'
  lowpassFilter.frequency.setValueAtTime(lowpass, now)

  envelope.gain.setValueAtTime(0.0001, now)
  envelope.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), now + attack)
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  source.connect(highpassFilter)
  highpassFilter.connect(lowpassFilter)
  lowpassFilter.connect(envelope)
  envelope.connect(destination)
  source.onended = () => {
    source.disconnect()
    highpassFilter.disconnect()
    lowpassFilter.disconnect()
    envelope.disconnect()
  }
  source.start(now)
  source.stop(now + duration + 0.02)
}

function playTone(
  context: AudioContext,
  destination: AudioNode,
  frequency: number,
  options: { duration: number; peak: number; delay?: number; endFrequency?: number },
): void {
  const { duration, peak, delay = 0, endFrequency } = options
  const now = context.currentTime + delay
  const oscillator = context.createOscillator()
  const envelope = context.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, now)
  if (endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration)
  }

  envelope.gain.setValueAtTime(0.0001, now)
  envelope.gain.linearRampToValueAtTime(peak, now + 0.012)
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  oscillator.connect(envelope)
  envelope.connect(destination)
  oscillator.onended = () => {
    oscillator.disconnect()
    envelope.disconnect()
  }
  oscillator.start(now)
  oscillator.stop(now + duration + 0.02)
}

/** A short airy puff followed by a very soft extinguish sound. */
export function playCandleBlow(): void {
  runEffect((context, destination) => {
    playNoise(context, destination, {
      duration: 0.42,
      peak: 0.17,
      highpass: 300,
      lowpass: 1900,
      attack: 0.055,
    })
    playNoise(context, destination, {
      duration: 0.16,
      peak: 0.027,
      highpass: 1200,
      lowpass: 3600,
      attack: 0.012,
      delay: 0.2,
    })
  })
}

/** A restrained two-note sparkle for the candle's visual reignition. */
export function playCandleReignite(): void {
  runEffect((context, destination) => {
    playTone(context, destination, 880, { duration: 0.24, peak: 0.022 })
    playTone(context, destination, 1174.66, { duration: 0.3, peak: 0.018, delay: 0.1 })
  })
}

/** A gentle airy whoosh that follows the gift box during its fall. */
export function playBoxFall(): void {
  runEffect((context, destination) => {
    playNoise(context, destination, {
      duration: 0.56,
      peak: 0.105,
      highpass: 170,
      lowpass: 1450,
      attack: 0.09,
    })
    playNoise(context, destination, {
      duration: 0.34,
      peak: 0.035,
      highpass: 650,
      lowpass: 2300,
      attack: 0.12,
      delay: 0.08,
    })
  })
}

/** A soft low impact, synchronized with the box's first contact with the floor. */
export function playBoxImpact(): void {
  runEffect((context, destination) => {
    playTone(context, destination, 142, {
      duration: 0.2,
      peak: 0.17,
      endFrequency: 68,
    })
    playNoise(context, destination, {
      duration: 0.105,
      peak: 0.048,
      highpass: 90,
      lowpass: 520,
      attack: 0.008,
    })
  })
}

/** A light lid movement with a tiny warm chime as the gift opens. */
export function playBoxOpen(): void {
  runEffect((context, destination) => {
    playNoise(context, destination, {
      duration: 0.24,
      peak: 0.036,
      highpass: 520,
      lowpass: 1750,
      attack: 0.045,
    })
    playTone(context, destination, 392, { duration: 0.34, peak: 0.025, delay: 0.08 })
    playTone(context, destination, 587.33, { duration: 0.42, peak: 0.018, delay: 0.2 })
  })
}

/** A quiet ascending music-box motif, initiated by the user's tap. */
export function playMusicBoxActivate(): void {
  runEffect((context, destination) => {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((frequency, index) => {
      playTone(context, destination, frequency, {
        duration: 0.48,
        peak: index === 3 ? 0.026 : 0.032,
        delay: index * 0.13,
      })
    })
  })
}
