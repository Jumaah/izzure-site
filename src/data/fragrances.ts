import izharStage from '../assets/izhar-stage.jpg'
import type { Fragrance, MomentKey, Localized } from '../types'
import { unsplash } from './site'

const notesPending = [
  { label: { ar: 'النوتات العليا', en: 'Top notes' }, value: null },
  { label: { ar: 'نوتات القلب', en: 'Heart notes' }, value: null },
  { label: { ar: 'النوتات الأساسية', en: 'Base notes' }, value: null },
]

/*
 * Names, lines, attributes and Izhar's notes come from the current site.
 * Product images for Layan, Ghaym and Sirr reuse the Izhar photograph
 * until final assets are supplied.
 */
export const fragrances: Fragrance[] = [
  {
    slug: 'izhar',
    index: '01',
    name: { ar: 'إزهار', en: 'Izhar' },
    latin: 'Izhar',
    latinIsPlaceholder: false,
    line: {
      ar: 'نفحات زهرية ناعمة، يوازنها مسك دافئ ولمسة نظيفة أنيقة.',
      en: 'Soft floral accords, balanced by warm musk and a clean, elegant touch.',
    },
    description: {
      ar: 'تركيبة ربيعية راقية صُممت لتبدو مشرقة وهادئة ومصقولة من اللحظة الأولى حتى الاستقرار الأخير.',
      en: 'A refined spring composition, crafted to feel luminous, calm and polished from the first moment to the final drydown.',
    },
    notes: [
      {
        label: { ar: 'النوتات العليا', en: 'Top notes' },
        value: { ar: 'بتلات ناعمة · إشراقة منعشة', en: 'Soft petals · fresh radiance' },
      },
      {
        label: { ar: 'نوتات القلب', en: 'Heart notes' },
        value: { ar: 'أزهار · مسك دافئ', en: 'Blossoms · warm musk' },
      },
      {
        label: { ar: 'النوتات الأساسية', en: 'Base notes' },
        value: { ar: 'أخشاب نظيفة · عنبر ناعم', en: 'Clean woods · soft amber' },
      },
    ],
    character: { ar: 'زهري ناعم', en: 'Soft floral' },
    moment: { ar: 'نهاري، ربيعي، منعش', en: 'Daytime, spring, fresh' },
    momentKey: 'day',
    volume: { ar: '50 مل', en: '50 ml' },
    tone: '#E4EBE7',
    toneDeep: '#245F58',
    image: izharStage,
    imageIsPlaceholder: false,
    mood: unsplash('photo-1760339346607-83f7b36a9c14'),
  },
  {
    slug: 'layan',
    index: '02',
    name: { ar: 'ليان', en: 'Layan' },
    latin: 'Layan',
    latinIsPlaceholder: true,
    line: { ar: 'فاكهي مشمس بلمسة أنثوية.', en: 'Sunlit and fruity, with a feminine touch.' },
    description: null,
    notes: notesPending,
    character: { ar: 'فاكهي مشمس', en: 'Sunlit fruity' },
    moment: { ar: 'صيفي، مشرق', en: 'Summer, radiant' },
    momentKey: 'summer',
    volume: { ar: '50 مل', en: '50 ml' },
    tone: '#EEE4D3',
    toneDeep: '#8A6A3E',
    image: izharStage,
    imageIsPlaceholder: true,
    mood: unsplash('photo-1584995124038-f6fe4fe869f0'),
  },
  {
    slug: 'ghaym',
    index: '03',
    name: { ar: 'غيم', en: 'Ghaym' },
    latin: 'Ghaym',
    latinIsPlaceholder: true,
    line: { ar: 'خشبي عطري بإحساس هادئ.', en: 'Aromatic woods with a calm presence.' },
    description: null,
    notes: notesPending,
    character: { ar: 'خشبي عطري', en: 'Aromatic woody' },
    moment: { ar: 'مسائي، إصدار محدود', en: 'Evening, limited edition' },
    momentKey: 'evening',
    volume: null,
    tone: '#D9DEDB',
    toneDeep: '#3D4A47',
    image: izharStage,
    imageIsPlaceholder: true,
    mood: unsplash('photo-1521194263619-39ecc5b55c61'),
  },
  {
    slug: 'sirr',
    index: '04',
    name: { ar: 'سر', en: 'Sirr' },
    latin: 'Sirr',
    latinIsPlaceholder: true,
    line: { ar: 'شرقي دافئ بإصدار موسمي.', en: 'Warm and oriental, a seasonal edition.' },
    description: null,
    notes: notesPending,
    character: { ar: 'شرقي دافئ', en: 'Warm oriental' },
    moment: { ar: 'شتوي، حصري', en: 'Winter, exclusive' },
    momentKey: 'winter',
    volume: null,
    tone: '#D8CBBB',
    toneDeep: '#5A4632',
    image: izharStage,
    imageIsPlaceholder: true,
    mood: unsplash('photo-1558956986-f9d2e42b57e8'),
  },
]

/** The two fragrances introduced on the homepage. */
export const featuredSlugs = ['izhar', 'layan'] as const
export const featuredFragrances: Fragrance[] = featuredSlugs
  .map((slug) => fragrances.find((f) => f.slug === slug))
  .filter((f): f is Fragrance => Boolean(f))

export const moments: { key: MomentKey; label: Localized }[] = [
  { key: 'all', label: { ar: 'كل العطور', en: 'All' } },
  { key: 'day', label: { ar: 'للنهار', en: 'Day' } },
  { key: 'summer', label: { ar: 'للصيف', en: 'Summer' } },
  { key: 'evening', label: { ar: 'للمساء', en: 'Evening' } },
  { key: 'winter', label: { ar: 'للشتاء', en: 'Winter' } },
]

export function findFragrance(slug: string): Fragrance | undefined {
  return fragrances.find((f) => f.slug === slug)
}
