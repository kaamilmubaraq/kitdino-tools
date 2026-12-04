import {
  AUDIO_FORMAT_IDS,
  isMediaFormatId,
  outputName,
  sameFormatAs,
  stem,
  VIDEO_FORMAT_IDS,
} from './formats'
import { explainDiscards, hasWebCodecs } from './support'

describe('formats', () => {
  it('splits video and audio, and never offers copy-only formats as targets', () => {
    expect(VIDEO_FORMAT_IDS).toEqual(['mp4', 'webm', 'mov', 'mkv'])
    expect(AUDIO_FORMAT_IDS).toContain('wav')
    expect(AUDIO_FORMAT_IDS).not.toContain('mp3')
    expect(AUDIO_FORMAT_IDS).not.toContain('flac')
  })

  it('knows its own ids', () => {
    expect(isMediaFormatId('mp4')).toBe(true)
    expect(isMediaFormatId('toString')).toBe(false)
    expect(isMediaFormatId(undefined)).toBe(false)
  })

  it('names results after the input', () => {
    expect(stem('holiday.final.MOV')).toBe('holiday.final')
    expect(stem('noext')).toBe('noext')
    expect(outputName('holiday.mov', 'mp4')).toBe('holiday.mp4')
    expect(outputName('holiday.mov', 'mp4', 'compressed')).toBe('holiday-compressed.mp4')
    expect(outputName('noext', 'wav')).toBe('noext-converted.wav')
  })

  it('keeps the container when asked', () => {
    expect(sameFormatAs('QuickTime File Format', true)).toBe('mov')
    expect(sameFormatAs('WebM', false)).toBe('weba')
    expect(sameFormatAs('MP3', false)).toBe('mp3')
    expect(sameFormatAs('MP3', false, true)).toBe('m4a')
    expect(sameFormatAs('FLAC', false, true)).toBe('wav')
    expect(sameFormatAs('FLAC', false)).toBe('flac')
    expect(sameFormatAs('MP4', false)).toBe('m4a')
  })
})

describe('support', () => {
  it('detects WebCodecs from the scope it is given', () => {
    expect(hasWebCodecs({})).toBe(false)
    expect(hasWebCodecs({ VideoEncoder() {}, VideoDecoder() {}, AudioEncoder() {} })).toBe(true)
  })

  it('explains why a conversion cannot run', () => {
    expect(explainDiscards(['undecodable_source_codec'], 'MP4')).toContain('cannot read')
    expect(explainDiscards(['no_encodable_target_codec'], 'WebM')).toContain('WebM')
    expect(explainDiscards(['cannot_copy'], 'MOV')).toContain('MOV')
  })
})
