// 📝 TypeScript Types

export type Language = 'ar' | 'en' | 'fr'
export type VideoStyle = 'educational' | 'promotional' | 'storytelling' | 'funny'
export type VideoFormat = '9:16' | '16:9' | '1:1'
export type VideoDuration = 15 | 30 | 60

export interface VideoTemplate {
  id: string
  name: string
  nameAr: string
  style: VideoStyle
  preview: string  // thumbnail URL
  primaryColor: string
  fontFamily: string
  textPosition: 'top' | 'center' | 'bottom'
  hasSubtitles: boolean
}

export interface OnboardingState {
  step: number
  totalSteps: number
  data: {
    contentType?: VideoStyle
    topic?: string
    language?: Language
    duration?: VideoDuration
    voiceKey?: string
    selectedTemplate?: string
    script?: {
      title: string
      segments: {
        text: string
        keyword: string
        duration: number
      }[]
    }
  }
}

export interface GenerationJob {
  id: string
  status: 'idle' | 'generating-script' | 'fetching-videos' | 'generating-audio' | 'rendering' | 'done' | 'error'
  progress: number  // 0-100
  error?: string
  resultUrl?: string
}

export const VIDEO_TEMPLATES: VideoTemplate[] = [
  {
    id: 'dark-minimal',
    name: 'Dark Minimal',
    nameAr: 'داكن مينيمال',
    style: 'promotional',
    preview: '/templates/dark-minimal.jpg',
    primaryColor: '#6366f1',
    fontFamily: 'Cairo',
    textPosition: 'bottom',
    hasSubtitles: true,
  },
  {
    id: 'bright-energetic',
    name: 'Bright Energetic',
    nameAr: 'مشرق ونشيط',
    style: 'promotional',
    preview: '/templates/bright-energetic.jpg',
    primaryColor: '#f59e0b',
    fontFamily: 'Inter',
    textPosition: 'center',
    hasSubtitles: true,
  },
  {
    id: 'story-mode',
    name: 'Story Mode',
    nameAr: 'نمط القصة',
    style: 'storytelling',
    preview: '/templates/story-mode.jpg',
    primaryColor: '#ec4899',
    fontFamily: 'Cairo',
    textPosition: 'top',
    hasSubtitles: false,
  },
  {
    id: 'educational',
    name: 'Educational',
    nameAr: 'تعليمي',
    style: 'educational',
    preview: '/templates/educational.jpg',
    primaryColor: '#10b981',
    fontFamily: 'Inter',
    textPosition: 'bottom',
    hasSubtitles: true,
  },
]
