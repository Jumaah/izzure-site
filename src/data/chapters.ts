import chapter1 from '../assets/chapter-1.jpg'
import chapter2 from '../assets/chapter-2.jpg'
import chapter3 from '../assets/chapter-3.jpg'
import chapter4 from '../assets/chapter-4.jpg'
import type { Chapter } from '../types'
import { unsplash } from './site'

/** Maison hero image (preserved from the approved prototype). */
export const maisonHeroImage = chapter1

/* Chapter copy is taken from the current IZZURE site; English is a draft translation. */
export const chapters: Chapter[] = [
  {
    index: '01',
    title: { ar: 'البداية', en: 'The Beginning' },
    latin: 'The Beginning',
    image: unsplash('photo-1550160769-fba1011934fb', 1400),
    imageAlt: { ar: 'زجاجة عطر صغيرة على ورقة ملاحظات', en: 'A small perfume bottle on lined notepaper' },
    imageIsPlaceholder: true,
    excerpt: {
      ar: 'انطلقنا من سؤال: هل يمكن للعطر أن يكون أكثر من مجرد رائحة؟',
      en: 'We began with a question: can a fragrance be more than a scent?',
    },
    body: {
      ar: 'في سوق يُختزل فيه العطر غالبًا إلى خلطات جاهزة، يبدأ جوهر هذا الفن في التلاشي. ما يملأ الرفوف ليس دائمًا ابتكارًا، بل تكرارًا متشابهًا. وسط هذا الواقع، بدأت فكرة تأسيس دار عطور حقيقية تتشكل، تسأل: هل يمكن أن يترك العطر حضورًا حقيقيًا؟',
      en: 'In a market where fragrance is often reduced to ready-made blends, the essence of the art begins to fade. What fills the shelves is not always creation, but repetition. Within this reality, the idea of a true perfume house took shape, asking: can a fragrance leave a real presence?',
    },
  },
  {
    index: '02',
    title: { ar: 'البحث', en: 'The Research' },
    latin: 'The Research',
    image: chapter2,
    imageAlt: { ar: 'مواد خام وقوارير على طاولة داكنة', en: 'Raw materials and vials on a dark table' },
    imageIsPlaceholder: false,
    excerpt: {
      ar: 'لم تبدأ الرحلة بهدف الصنع فقط، بل بهدف الفهم.',
      en: 'The journey did not begin only to make, but to understand.',
    },
    body: {
      ar: 'مع الوقت، والدراسة، والنظر الدقيق في كل تفصيلة، بدأ الأساس يتشكل بهدوء. أساس يقوم على الوضوح، والتوازن، ودقة التنفيذ.',
      en: 'With time, study and close attention to every detail, a foundation quietly took shape. A foundation built on clarity, balance and precise execution.',
    },
  },
  {
    index: '03',
    title: { ar: 'الإبداع الأول', en: 'The First Creation' },
    latin: 'The First Creation',
    image: chapter3,
    imageAlt: { ar: 'أدوات زجاجية في مختبر العطور', en: 'Glassware in the perfume laboratory' },
    imageIsPlaceholder: false,
    excerpt: {
      ar: 'الهدف ليس التقليد، بل إعادة التفسير.',
      en: 'The aim is not imitation, but reinterpretation.',
    },
    body: {
      ar: 'كل تركيبة تُبنى بعناية وانضباط. ما هو موجود لا يُنسخ، بل يُعاد تقديمه برؤية أكثر وعيًا، للوصول إلى توازن أعمق وهوية أكثر حضورًا.',
      en: 'Every composition is built with care and discipline. What exists is not copied, but presented again with a more conscious vision, reaching a deeper balance and a more present identity.',
    },
  },
  {
    index: '04',
    title: { ar: 'الرؤية', en: 'The Vision' },
    latin: 'The Vision',
    image: chapter4,
    imageAlt: { ar: 'زجاجة عطر مضاءة في غرفة داكنة', en: 'A lit perfume bottle in a dark room' },
    imageIsPlaceholder: false,
    excerpt: {
      ar: 'نهجنا لا يقوم على الكثرة، بل على المعنى.',
      en: 'Our approach is not built on quantity, but on meaning.',
    },
    body: {
      ar: 'ومع كل إصدار، الهدف هو ترسيخ معيار أكثر هدوءًا ووعيًا، حيث لا يكون العطر مجرد رائحة، بل حضورًا يتحدث بطابعه الخاص.',
      en: 'With every release, the aim is to establish a calmer, more conscious standard, where fragrance is not simply a scent, but a presence that speaks in its own character.',
    },
  },
]
