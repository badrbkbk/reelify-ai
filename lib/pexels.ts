// 🎥 Pexels API - جلب مقاطع فيديو مجانية
// مفتوح المصدر: https://www.pexels.com/api/

export interface PexelsVideo {
  id: number
  url: string
  duration: number
  width: number
  height: number
  video_files: {
    id: number
    quality: string
    file_type: string
    width: number
    height: number
    link: string
  }[]
  video_pictures: { picture: string }[]
}

export interface PexelsResponse {
  total_results: number
  page: number
  per_page: number
  videos: PexelsVideo[]
}

const PEXELS_BASE = 'https://api.pexels.com/videos'

export async function searchVideos(
  keyword: string,
  options: {
    perPage?: number
    orientation?: 'landscape' | 'portrait' | 'square'
    minDuration?: number
    maxDuration?: number
  } = {}
): Promise<PexelsVideo[]> {
  const { perPage = 5, orientation = 'portrait', minDuration = 3, maxDuration = 15 } = options

  const params = new URLSearchParams({
    query: keyword,
    per_page: String(perPage),
    orientation,
    size: 'medium',
  })

  const res = await fetch(`${PEXELS_BASE}/search?${params}`, {
    headers: {
      Authorization: process.env.PEXELS_API_KEY!,
    },
    next: { revalidate: 3600 }, // cache 1 hour
  })

  if (!res.ok) throw new Error(`Pexels API error: ${res.status}`)

  const data: PexelsResponse = await res.json()

  // تصفية حسب المدة
  return data.videos.filter(
    v => v.duration >= minDuration && v.duration <= maxDuration
  )
}

export function getBestVideoFile(video: PexelsVideo, preferVertical = true): string {
  const files = video.video_files.filter(f => f.file_type === 'video/mp4')

  if (preferVertical) {
    const vertical = files.find(f => f.height > f.width)
    if (vertical) return vertical.link
  }

  // فضل جودة hd
  const hd = files.find(f => f.quality === 'hd')
  return (hd || files[0])?.link || ''
}

export async function getVideosForSegments(
  segments: { keyword: string; duration: number }[]
): Promise<string[]> {
  const videoUrls: string[] = []

  for (const segment of segments) {
    const videos = await searchVideos(segment.keyword, {
      perPage: 3,
      orientation: 'portrait',
      maxDuration: segment.duration + 5,
    })

    if (videos.length > 0) {
      videoUrls.push(getBestVideoFile(videos[0], true))
    }
  }

  return videoUrls
}
