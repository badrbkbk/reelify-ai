// 🤖 OpenAI - توليد سكريبت وتقسيم الفيديو
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface VideoSegment {
  text: string        // نص الجزء
  keyword: string     // كلمة مفتاحية للبحث في Pexels
  duration: number    // مدة الجزء بالثواني
}

export interface GeneratedScript {
  title: string
  segments: VideoSegment[]
  totalDuration: number
  language: string
}

export async function generateVideoScript(
  topic: string,
  options: {
    language?: 'ar' | 'en' | 'fr'
    duration?: 15 | 30 | 60
    style?: 'educational' | 'promotional' | 'storytelling' | 'funny'
    targetAudience?: string
  } = {}
): Promise<GeneratedScript> {
  const { language = 'ar', duration = 30, style = 'educational', targetAudience = 'general' } = options

  const langNames = { ar: 'Arabic', en: 'English', fr: 'French' }
  const segmentCount = duration === 15 ? 3 : duration === 30 ? 5 : 8

  const prompt = `You are an expert short-form video scriptwriter.

Create a ${duration}-second ${style} video script about: "${topic}"
Language: ${langNames[language]}
Target audience: ${targetAudience}
Segments: ${segmentCount}

Respond with ONLY this JSON structure:
{
  "title": "Video title",
  "language": "${language}",
  "segments": [
    {
      "text": "Narration text for this segment",
      "keyword": "english search keyword for background video (max 3 words)",
      "duration": number_of_seconds
    }
  ]
}

Rules:
- Total duration must equal exactly ${duration} seconds
- Each segment 3-12 seconds
- Keywords must be in ENGLISH for Pexels search
- Text must be in ${langNames[language]}
- Make it engaging and concise`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const raw = completion.choices[0].message.content || '{}'
  const parsed = JSON.parse(raw)

  return {
    ...parsed,
    totalDuration: parsed.segments?.reduce((acc: number, s: VideoSegment) => acc + s.duration, 0) || duration,
  }
}

export async function extractKeywords(text: string): Promise<string[]> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{
      role: 'user',
      content: `Extract 3-5 English keywords for video search from this text. Return ONLY a JSON array of strings: "${text}"`
    }],
    response_format: { type: 'json_object' },
  })

  const result = JSON.parse(completion.choices[0].message.content || '{"keywords":[]}')
  return result.keywords || []
}
