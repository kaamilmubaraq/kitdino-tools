import {
  parseConvertMode,
  planCrop,
  planFrameRate,
  planVideo,
  resolveConvertOptions,
  resultSuffix,
} from './index'

describe('parseConvertMode', () => {
  it('reads formats, mute and unknown modes', () => {
    expect(parseConvertMode('webm')).toEqual({ format: 'webm', removeAudio: false })
    expect(parseConvertMode('mute')).toEqual({ format: 'mp4', removeAudio: true })
    expect(parseConvertMode('nonsense')).toEqual({ format: 'mp4', removeAudio: false })
    expect(parseConvertMode(undefined)).toEqual({ format: 'mp4', removeAudio: false })
  })

  it('opens the tools: rotate, crop, speed and the rest', () => {
    for (const focus of ['rotate', 'crop', 'resize', 'speed', 'volume', 'normalize', 'mono']) {
      expect(parseConvertMode(focus)).toEqual({ format: 'mp4', removeAudio: false, focus })
    }
  })
})

describe('resolveConvertOptions', () => {
  it('fills in defaults', () => {
    expect(resolveConvertOptions({})).toEqual({
      format: 'mp4',
      quality: 'high',
      maxShortSide: 0,
      removeAudio: false,
      rotate: 0,
      flip: false,
      crop: undefined,
      maxFrameRate: 0,
      speed: 1,
      gain: 1,
      normalize: false,
      mono: false,
    })
  })

  it('rejects removing the sound when saving only sound', () => {
    expect(() => resolveConvertOptions({ format: 'wav', removeAudio: true })).toThrow('Removing the sound')
  })

  it('rejects a bad picture size and an unknown format', () => {
    expect(() => resolveConvertOptions({ maxShortSide: -5 })).toThrow('pixels')
    expect(() => resolveConvertOptions({ format: 'avi' as never })).toThrow('Pick a format')
  })
})

describe('resolveConvertOptions: new options', () => {
  it('turns volume percent into a gain', () => {
    expect(resolveConvertOptions({ volume: 150 }).gain).toBe(1.5)
  })

  it('rejects speeds, volumes, turns and crops it cannot do', () => {
    expect(() => resolveConvertOptions({ speed: 0.25 })).toThrow('between 0.5x and 4x')
    expect(() => resolveConvertOptions({ speed: 5 })).toThrow('between 0.5x and 4x')
    expect(() => resolveConvertOptions({ volume: 400 })).toThrow('between 0% and 300%')
    expect(() => resolveConvertOptions({ rotate: 45 as never })).toThrow('90, 180 or 270')
    expect(() => resolveConvertOptions({ crop: '7:5' as never })).toThrow('crop shape')
    expect(() => resolveConvertOptions({ maxFrameRate: -3 })).toThrow('frame rate')
  })

  it('rejects picture changes when saving only sound', () => {
    expect(() => resolveConvertOptions({ format: 'wav', rotate: 90 })).toThrow('save a video')
    expect(() => resolveConvertOptions({ format: 'm4a', crop: '1:1' })).toThrow('save a video')
  })
})

describe('planCrop', () => {
  it('cuts a centred square from a wide picture', () => {
    expect(planCrop(1920, 1080, '1:1')).toEqual({ left: 420, top: 0, width: 1080, height: 1080 })
  })

  it('cuts a tall 9:16 strip from a wide picture', () => {
    const box = planCrop(1920, 1080, '9:16')
    expect(box).toEqual({ left: 656, top: 0, width: 606, height: 1080 })
    expect(box.width / box.height).toBeCloseTo(9 / 16, 2)
  })

  it('cuts a wide shape from a tall picture', () => {
    expect(planCrop(1080, 1920, '16:9')).toEqual({ left: 0, top: 656, width: 1080, height: 606 })
  })

  it('keeps every number even and inside the picture', () => {
    for (const ratio of ['1:1', '9:16', '16:9', '4:5', '4:3'] as const) {
      for (const [w, h] of [
        [1921, 1081],
        [640, 360],
        [1080, 1920],
        [333, 777],
      ] as const) {
        const box = planCrop(w, h, ratio)
        for (const value of Object.values(box)) expect(value % 2).toBe(0)
        expect(box.left + box.width).toBeLessThanOrEqual(w)
        expect(box.top + box.height).toBeLessThanOrEqual(h)
      }
    }
  })

  it('leaves a picture that already has the shape (nearly) whole', () => {
    const box = planCrop(1920, 1080, '16:9')
    expect(box).toEqual({ left: 0, top: 0, width: 1920, height: 1080 })
  })
})

describe('planFrameRate', () => {
  it('only limits a source that is faster', () => {
    expect(planFrameRate(60, 30)).toBe(30)
    expect(planFrameRate(30, 30)).toBeUndefined()
    expect(planFrameRate(24, 30)).toBeUndefined()
    expect(planFrameRate(60, 0)).toBeUndefined()
    expect(planFrameRate(undefined, 24)).toBe(24)
  })
})

describe('planVideo', () => {
  const base = { rotate: 0, flip: false, crop: undefined, maxShortSide: 0 } as const

  it('does nothing when nothing is asked', () => {
    expect(planVideo(1920, 1080, base)).toEqual({ rotate: 0, flip: false })
  })

  it('cuts from the turned picture: a 90 degree turn swaps width and height first', () => {
    const plan = planVideo(1920, 1080, { ...base, rotate: 90, crop: '16:9' })
    expect(plan.crop).toEqual({ left: 0, top: 656, width: 1080, height: 606 })
  })

  it('shrinks after cropping', () => {
    const plan = planVideo(1920, 1080, { ...base, crop: '1:1', maxShortSide: 720 })
    expect(plan.crop).toMatchObject({ width: 1080, height: 1080 })
    expect(plan.size).toEqual({ width: 720, height: 720 })
  })

  it('never makes the picture bigger', () => {
    expect(planVideo(640, 360, { ...base, maxShortSide: 720 }).size).toBeUndefined()
  })
})

describe('resultSuffix', () => {
  it('names the result after the first change', () => {
    expect(resultSuffix(resolveConvertOptions({}))).toBe('')
    expect(resultSuffix(resolveConvertOptions({ removeAudio: true }))).toBe('muted')
    expect(resultSuffix(resolveConvertOptions({ rotate: 90 }))).toBe('rotated')
    expect(resultSuffix(resolveConvertOptions({ speed: 2 }))).toBe('2x')
    expect(resultSuffix(resolveConvertOptions({ normalize: true }))).toBe('normalized')
    expect(resultSuffix(resolveConvertOptions({ volume: 50 }))).toBe('volume')
  })
})
