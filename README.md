> 🎬 **Reelify Starter is live** — the complete, production-ready version of this concept (studio UI, EN/AR/FR scripts, 9:16 export, BYOK OpenAI/Pexels/ElevenLabs) is available as a Next.js starter kit: https://payhip.com/b/NaH0J — live demo: https://reelify-starter-demo.vercel.app/studio
> This public repo remains the early open skeleton.
 # 🎬 Reelify AI — AI Short Video Generator

> منصة لإنشاء فيديوهات Reels/TikTok بالذكاء الاصطناعي — مشابهة لـ Eromify

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-blue)
![FFmpeg](https://img.shields.io/badge/FFmpeg-WASM-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ الميزات

- 🤖 توليد سكريبت تلقائي بـ OpenAI GPT-4
- 🎥 جلب مقاطع فيديو من Pexels API
- 🔊 تحويل النص لصوت بـ ElevenLabs
- ✂️ دمج الفيديو + الصوت + النصوص بـ FFmpeg (WASM)
- 🎨 واجهة Onboarding متعددة الخطوات
- 📱 تصميم Vertical (9:16) مثالي للـ Reels
- 🌍 دعم عربي + إنجليزي + فرنسي
- 💾 تصدير MP4 مباشر

## 🏗️ هيكل المشروع

```
reelify-ai/
├── app/                    # Next.js App Router
│   ├── page.tsx            # الصفحة الرئيسية
│   ├── onboarding/         # مراحل Onboarding
│   ├── studio/             # محرر الفيديو
│   └── api/                # API Routes
│       ├── generate-script/ # توليد السكريبت
│       ├── fetch-videos/    # جلب فيديوهات Pexels
│       └── text-to-speech/  # ElevenLabs TTS
├── components/             # مكونات React
│   ├── onboarding/         # خطوات Onboarding
│   ├── studio/             # محرر الفيديو
│   └── ui/                 # مكونات UI مشتركة
├── lib/                    # دوال مساعدة
│   ├── pexels.ts           # Pexels API
│   ├── elevenlabs.ts       # ElevenLabs API
│   ├── openai.ts           # OpenAI API
│   └── ffmpeg.ts           # FFmpeg processing
├── store/                  # Zustand state management
├── types/                  # TypeScript types
└── public/                 # ملفات ثابتة
```

## 🚀 التشغيل السريع

```bash
# تثبيت المتطلبات
npm install

# إعداد متغيرات البيئة
cp .env.example .env.local

# تشغيل المشروع
npm run dev
```

## 🔑 متغيرات البيئة

```env
PEXELS_API_KEY=your_pexels_key       # مجاني: pexels.com/api
ELEVENLABS_API_KEY=your_elevenlabs   # مجاني: elevenlabs.io
OPENAI_API_KEY=your_openai_key       # openai.com
```

## 📦 المكتبات المستخدمة (مفتوحة المصدر)

| المكتبة | الوصف | الرابط |
|---------|-------|--------|
| FFmpeg WASM | معالجة الفيديو في المتصفح | [github](https://github.com/ffmpegwasm/ffmpeg.wasm) |
| Framer Motion | تأثيرات الحركة | [framer.com](https://www.framer.com/motion/) |
| Zustand | إدارة الحالة | [github](https://github.com/pmndrs/zustand) |
| Lucide React | أيقونات SVG | [lucide.dev](https://lucide.dev/) |
| OpenAI SDK | توليد النصوص | [github](https://github.com/openai/openai-node) |

## 📱 الخطوات (Onboarding Flow)

1. **اختر نوع المحتوى** — تجاري / تعليمي / سوشيال ميديا
2. **اكتب موضوع الفيديو** — OpenAI يولد السكريبت
3. **اختر الأسلوب البصري** — الفيديوهات من Pexels
4. **اختر الصوت** — ElevenLabs TTS
5. **معاينة وتصدير** — FFmpeg يدمج كل شيء

## 📄 الرخصة
MIT License — مفتوح المصدر بالكامل
