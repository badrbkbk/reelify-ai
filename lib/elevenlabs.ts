// 🔊 ElevenLabs API - تحويل النص إلى صوت حقيقي
// مفتوح المصدر كجزء من الدمج

const ELEVENLABS_BASE = 'https://api.elevenlabs.io/v1'

export const VOICES = {
  arabic_male: 'pNInz6obpgDQGcFmaJgB',
  arabic_female: 'ThT5KcBeYPX3keUQqHPh',
  english_male: 'EXAVITQu4vr4xnSDxMaL',
  english_female: '21m00Tcm4TlvDq8ikWAM',
  french_male: 'VR6AewLTigWG4xSOukaG',
} as const

export type VoiceKey = keyof typeof VOICES

export interface TTSOptions {
  voiceKey?: VoiceKey
  voiceId?: string
  stability?: number
  similarityBoost?: number
  style?: number
  speed?: number
}

export async function textToSpeech(
  text: string,
  options: TTSOptions = {}
): Promise<ArrayBuffer> {
  const {
    voiceKey = 'arabic_male',
    voiceId,
    stability = 0.5,
    similarityBoost = 0.8,
    style = 0.2,
    speed = 1.0,
  } = options

  const selectedVoiceId = voiceId || VOICES[voiceKey]

  const response = await fetch(
    `${ELEVENLABS_BASE}/text-to-speech/${selectedVoiceId}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY!,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability,
          similarity_boost: similarityBoost,
          style,
          use_speaker_boost: true,
        },
        output_format: 'mp3_44100_128',
      }),
    }
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`ElevenLabs error: ${JSON.stringify(error)}`)
  }

  return response.arrayBuffer()
}

export async function getAvailableVoices() {
  const res = await fetch(`${ELEVENLABS_BASE}/voices`, {
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY! },
  })
  return res.json()
}
