import type { Locale } from '@/lib/i18n'

/** Text that changes with the locale. `tags` are extra search words (other names, festivals, dishes). */
export type IconCopy = { name: string; tags: string[] }

export type RegionalIcon = {
  slug: string
  /** ISO date, used for sorting and the sitemap. */
  added: string
  /** Inner SVG markup on a 24×24 grid, drawn with strokes only so it inherits stroke width and colour. */
  body: string
  /** Every locale is required, so a missing translation fails the type check. */
  i18n: Record<Locale, IconCopy>
}

// Drawing rules (same as Lucide, so the two sets sit side by side): 24×24 viewBox, keep shapes inside 2–22,
// stroke 2, round caps and joins, no fills. To add an icon: append it here; the page, search and sitemap pick it up.
export const icons: RegionalIcon[] = [
  {
    slug: 'hongbao',
    added: '2026-12-06',
    body: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 7c2.5 2 4.5 3 7 3s4.5-1 7-3"/><circle cx="12" cy="14.5" r="2.5"/>',
    i18n: {
      en: { name: 'Red packet', tags: ['hongbao', 'ang pao', 'ang pow', 'lai see', 'chinese new year', 'gift', 'money'] },
      'zh-CN': { name: '红包', tags: ['利是', '压岁钱', '新年', '春节', '过年'] },
    },
  },
  {
    slug: 'lantern',
    added: '2026-12-06',
    body: '<path d="M12 2v2"/><rect x="9" y="4" width="6" height="2" rx="1"/><ellipse cx="12" cy="12" rx="7" ry="6"/><ellipse cx="12" cy="12" rx="3" ry="6"/><rect x="9" y="18" width="6" height="2" rx="1"/><path d="M12 20v2"/>',
    i18n: {
      en: { name: 'Lantern', tags: ['chinese lantern', 'mid-autumn', 'chinese new year', 'festival', 'chap goh mei'] },
      'zh-CN': { name: '灯笼', tags: ['红灯笼', '中秋', '元宵', '春节', '节日'] },
    },
  },
  {
    slug: 'mooncake',
    added: '2026-12-06',
    body: '<path d="M12 3.8a2.8 2.8 0 0 1 4.82 1.57 2.8 2.8 0 0 1 2.98 4.1 2.8 2.8 0 0 1 0 5.06 2.8 2.8 0 0 1-2.98 4.1A2.8 2.8 0 0 1 12 20.2a2.8 2.8 0 0 1-4.82-1.57 2.8 2.8 0 0 1-2.98-4.1 2.8 2.8 0 0 1 0-5.06 2.8 2.8 0 0 1 2.98-4.1A2.8 2.8 0 0 1 12 3.8z"/><circle cx="12" cy="12" r="4.5"/><path d="m12 9.8 2.2 2.2-2.2 2.2L9.8 12z"/>',
    i18n: {
      en: { name: 'Mooncake', tags: ['mid-autumn', 'mooncake festival', 'pastry', 'lantern festival'] },
      'zh-CN': { name: '月饼', tags: ['中秋', '中秋节', '糕点'] },
    },
  },
  {
    slug: 'mandarin-orange',
    added: '2026-12-06',
    body: '<circle cx="12" cy="14" r="8"/><path d="M12 6V4"/><path d="M12 4c1.5-1.8 4-2.2 6-1.2-1.2 1.9-3.6 2.5-6 1.2z"/>',
    i18n: {
      en: { name: 'Mandarin orange', tags: ['kam', 'chinese new year', 'fruit', 'luck', 'tangerine'] },
      'zh-CN': { name: '柑橘', tags: ['年柑', '橘子', '大吉', '春节', '水果'] },
    },
  },
  {
    slug: 'gold-ingot',
    added: '2026-12-06',
    body: '<path d="M2 10c0 5 4.5 9 10 9s10-4 10-9c-2.5 1.5-5 2-10 2S4.5 11.5 2 10z"/><path d="M7 11.6C7 8.6 9.2 6.5 12 6.5s5 2.1 5 5.1"/>',
    i18n: {
      en: { name: 'Gold ingot', tags: ['yuanbao', 'sycee', 'wealth', 'prosperity', 'chinese new year'] },
      'zh-CN': { name: '元宝', tags: ['金元宝', '招财', '发财', '春节'] },
    },
  },
  {
    slug: 'firecracker',
    added: '2026-12-06',
    body: '<rect x="8" y="9" width="8" height="13" rx="1.5"/><path d="M8 13h8M8 18h8"/><path d="M12 9V7c0-1.5 1-2.5 2.5-3"/><path d="M17 2.5 18 2M17.5 5h1.5M16 1.5V1"/>',
    i18n: {
      en: { name: 'Firecracker', tags: ['chinese new year', 'celebration', 'grand opening', 'festival'] },
      'zh-CN': { name: '鞭炮', tags: ['爆竹', '炮竹', '春节', '开张', '庆祝'] },
    },
  },
  {
    slug: 'ketupat',
    added: '2026-12-06',
    body: '<path d="m12 3 8 8-8 8-8-8z"/><path d="m8 7 8 8M16 7l-8 8"/><path d="m12 19-2 3M12 19l2 3"/>',
    i18n: {
      en: { name: 'Ketupat', tags: ['hari raya', 'aidilfitri', 'eid', 'rice dumpling', 'malay'] },
      'zh-CN': { name: '马来粽', tags: ['开斋节', '哈芝节', '椰叶饭', '马来'] },
    },
  },
  {
    slug: 'oil-lamp',
    added: '2026-12-06',
    body: '<path d="M12 3c2 2.5 3 4.3 3 5.8a3 3 0 0 1-6 0C9 7.3 10 5.5 12 3z"/><path d="M12 11.8V14"/><path d="M4 14h16c0 3.3-3.6 6-8 6s-8-2.7-8-6z"/><path d="M9.5 20v2h5v-2"/>',
    i18n: {
      en: { name: 'Oil lamp', tags: ['diya', 'pelita', 'deepavali', 'diwali', 'hari raya', 'light'] },
      'zh-CN': { name: '油灯', tags: ['屠妖节', '排灯节', '开斋节', '灯火'] },
    },
  },
  {
    slug: 'coconut-drink',
    added: '2026-12-06',
    body: '<path d="M4 11c0 5.5 3.6 10 8 10s8-4.5 8-10"/><ellipse cx="12" cy="11" rx="8" ry="2.5"/><path d="m13 10.5 3-8.5h2.5"/>',
    i18n: {
      en: { name: 'Coconut drink', tags: ['air kelapa', 'young coconut', 'kelapa muda', 'drink', 'tropical'] },
      'zh-CN': { name: '椰子水', tags: ['椰青', '嫩椰', '饮料', '热带'] },
    },
  },
  {
    slug: 'durian',
    added: '2026-12-06',
    body: '<path d="M12 6.32L14.29 5.02L15.48 7.63L17.99 8.15L17.63 11.07L19.4 13.2L17.63 15.33L17.99 18.25L15.48 18.77L14.29 21.38L12 20.08L9.71 21.38L8.52 18.77L6.01 18.25L6.37 15.33L4.6 13.2L6.37 11.07L6.01 8.15L8.52 7.63L9.71 5.02z"/><path d="M12 6.3V2.5"/>',
    i18n: {
      en: { name: 'Durian', tags: ['musang king', 'fruit', 'king of fruits', 'durian season'] },
      'zh-CN': { name: '榴莲', tags: ['猫山王', '水果', '果王'] },
    },
  },
  {
    slug: 'teh-tarik',
    added: '2026-12-06',
    body: '<path d="M5 3h6v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M5 4H4a1.5 1.5 0 0 0 0 3h1"/><path d="M11 3.5c3 .5 4 4 4 9.5"/><path d="M10 13h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4z"/><path d="M19 14h1a1.5 1.5 0 0 1 0 3h-1"/>',
    i18n: {
      en: { name: 'Teh tarik', tags: ['pulled tea', 'mamak', 'kopitiam', 'drink', 'milk tea'] },
      'zh-CN': { name: '拉茶', tags: ['奶茶', '嘛嘛档', '茶室', '饮料'] },
    },
  },
  {
    slug: 'satay',
    added: '2026-12-06',
    body: '<g transform="rotate(45 12 12)"><path d="M8 2.5v19M16 2.5v19"/><rect x="6.25" y="4" width="3.5" height="3.5" rx="1"/><rect x="6.25" y="10.5" width="3.5" height="3.5" rx="1"/><rect x="14.25" y="4" width="3.5" height="3.5" rx="1"/><rect x="14.25" y="10.5" width="3.5" height="3.5" rx="1"/></g>',
    i18n: {
      en: { name: 'Satay', tags: ['sate', 'skewer', 'grill', 'bbq', 'hawker food'] },
      'zh-CN': { name: '沙爹', tags: ['烤肉串', '串烧', '小贩美食'] },
    },
  },
  {
    slug: 'nasi-lemak',
    added: '2026-12-06',
    body: '<path d="M12 4 3 17l9 4 9-4z"/><path d="M12 4v17"/><path d="M6.5 12 12 14.5l5.5-2.5"/>',
    i18n: {
      en: { name: 'Nasi lemak', tags: ['nasi lemak bungkus', 'banana leaf', 'breakfast', 'rice', 'malaysian food'] },
      'zh-CN': { name: '椰浆饭', tags: ['包装椰浆饭', '香蕉叶', '早餐', '马来西亚美食'] },
    },
  },
  {
    slug: 'dim-sum-steamer',
    added: '2026-12-06',
    body: '<path d="M12 5V3.5"/><path d="M3 10c0-2.8 4-5 9-5s9 2.2 9 5"/><path d="M3 10h18v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 13h18M8 13v6M12 13v6M16 13v6"/>',
    i18n: {
      en: { name: 'Dim sum steamer', tags: ['bamboo steamer', 'dim sum', 'yum cha', 'dumpling', 'breakfast'] },
      'zh-CN': { name: '点心蒸笼', tags: ['蒸笼', '点心', '饮茶', '早茶', '包点'] },
    },
  },
  {
    slug: 'tiffin-carrier',
    added: '2026-12-06',
    body: '<path d="M8 7V3h8v4"/><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M4 11.7h16M4 16.3h16"/>',
    i18n: {
      en: { name: 'Tiffin carrier', tags: ['tingkat', 'lunch box', 'food delivery', 'catering', 'takeaway'] },
      'zh-CN': { name: '叠叠格', tags: ['饭格', '便当', '外卖', '送餐', '包伙食'] },
    },
  },
  {
    slug: 'hawker-stall',
    added: '2026-12-06',
    body: '<path d="M4 3h16l1 5H3z"/><path d="M3 8a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0"/><path d="M5 10.5V21M19 10.5V21M3 16h18"/><path d="M8.5 13.5h7a3.5 2.5 0 0 1-7 0z"/>',
    i18n: {
      en: { name: 'Hawker stall', tags: ['food stall', 'gerai', 'pasar malam', 'night market', 'street food'] },
      'zh-CN': { name: '小贩档口', tags: ['熟食档', '夜市', '巴刹', '街边小吃'] },
    },
  },
  {
    slug: 'shophouse',
    added: '2026-12-06',
    body: '<path d="m3 7 9-4 9 4"/><path d="M4 7v14h16V7"/><rect x="7" y="9" width="3" height="3.5" rx=".5"/><rect x="14" y="9" width="3" height="3.5" rx=".5"/><path d="M4 15h16"/><path d="M7 21v-2.5a1.5 1.5 0 0 1 3 0V21M14 21v-2.5a1.5 1.5 0 0 1 3 0V21"/><path d="M2 21h20"/>',
    i18n: {
      en: { name: 'Shophouse', tags: ['peranakan', 'heritage', 'five-foot way', 'kedai', 'old town'] },
      'zh-CN': { name: '店屋', tags: ['南洋老店', '娘惹', '五脚基', '老街'] },
    },
  },
  {
    slug: 'wau',
    added: '2026-12-06',
    body: '<path d="M12 2v20"/><path d="M12 5c-3.5 0-7 1.5-9 4.5 3-1 6-1.5 9-1.5s6 .5 9 1.5C19 6.5 15.5 5 12 5z"/><path d="M4.5 13c2 1.5 4.5 2.5 7.5 2.5s5.5-1 7.5-2.5c-1 4-4 6-7.5 6s-6.5-2-7.5-6z"/>',
    i18n: {
      en: { name: 'Wau', tags: ['wau bulan', 'moon kite', 'kite', 'kelantan', 'malay'] },
      'zh-CN': { name: '月亮风筝', tags: ['马来风筝', '风筝', '吉兰丹'] },
    },
  },
  {
    slug: 'hibiscus',
    added: '2026-12-06',
    body: '<path d="M12 7.5a3.6 3.6 0 1 1 4.28 3.11 3.6 3.6 0 1 1-1.63 5.03 3.6 3.6 0 1 1-5.3 0 3.6 3.6 0 1 1-1.63-5.03A3.6 3.6 0 1 1 12 7.5z"/><circle cx="12" cy="12" r="1.5"/>',
    i18n: {
      en: { name: 'Hibiscus', tags: ['bunga raya', 'national flower', 'malaysia', 'flower'] },
      'zh-CN': { name: '大红花', tags: ['扶桑花', '国花', '马来西亚', '花'] },
    },
  },
]

/** A standalone SVG file for one icon, ready to paste or save. */
export const iconSvg = (icon: RegionalIcon, strokeWidth = 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${icon.body}</svg>`

export const getIcon = (slug: string) => icons.find((i) => i.slug === slug)

/** Served path of the icon's standalone file (app/icons/[file]/route.ts). */
export const iconFile = (icon: RegionalIcon) => `/icons/${icon.slug}.svg`

const pascal = (slug: string) => slug.replace(/(?:^|-)(\w)/g, (_, c: string) => c.toUpperCase())

/** A React component for one icon. The body only uses attributes that are already valid JSX. */
export const iconJsx = (icon: RegionalIcon) => `export function ${pascal(icon.slug)}Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      ${icon.body.replace(/></g, '>\n      <')}
    </svg>
  )
}`
