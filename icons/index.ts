import type { Locale } from '@/lib/i18n'

/** Text that changes with the locale. `tags` are extra search words (other names, festivals, dishes). */
export type IconCopy = { name: string; tags: string[] }

export type Motion =
  | 'draw' | 'swing' | 'sway' | 'bounce' | 'pop' | 'spin' | 'wiggle' | 'shake'
  | 'beat' | 'tilt' | 'lift' | 'rise' | 'flicker' | 'float' | 'flip'

/** Display order of the category bands on the icons page. Labels live in the dictionary under icons.category. */
export const categories = ['festive', 'food', 'drinks', 'landmarks', 'places', 'culture', 'nature'] as const
export type Category = (typeof categories)[number]

export type RegionalIcon = {
  slug: string
  category: Category
  /** ISO date, used for sorting and the sitemap. */
  added: string
  /** Inner SVG markup on a 24×24 grid, drawn with strokes only so it inherits stroke width and colour.
   *  Mark the part that moves with class="m" (steam, a lid, a flame); without one the whole icon moves. The class is stripped from copies. */
  body: string
  /** Hover animation, defined in globals.css under "Icon motions". Defaults to redrawing the strokes. */
  motion?: Motion
  /** Every locale is required, so a missing translation fails the type check. */
  i18n: Record<Locale, IconCopy>
}

// Drawing rules (same as Lucide, so the two sets sit side by side): 24×24 viewBox, keep shapes inside 2–22,
// stroke 1.5, round caps and joins, no fills. To add an icon: append it here; the page, search and sitemap pick it up.
export const icons: RegionalIcon[] = [
  {
    slug: 'hongbao',
    category: 'festive',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 7c2.5 2 4.5 3 7 3s4.5-1 7-3"/><circle cx="12" cy="14.5" r="2.5"/>',
    i18n: {
      en: { name: 'Red packet', tags: ['hongbao', 'ang pao', 'ang pow', 'lai see', 'chinese new year', 'gift', 'money'] },
      'zh-CN': { name: '红包', tags: ['利是', '压岁钱', '新年', '春节', '过年'] },
    },
  },
  {
    slug: 'lantern',
    category: 'festive',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M12 2v2"/><rect x="9" y="4" width="6" height="2" rx="1"/><ellipse cx="12" cy="12" rx="7" ry="6"/><ellipse cx="12" cy="12" rx="3" ry="6"/><rect x="9" y="18" width="6" height="2" rx="1"/><path d="M12 20v2"/>',
    i18n: {
      en: { name: 'Lantern', tags: ['chinese lantern', 'mid-autumn', 'chinese new year', 'festival', 'chap goh mei'] },
      'zh-CN': { name: '灯笼', tags: ['红灯笼', '中秋', '元宵', '春节', '节日'] },
    },
  },
  {
    slug: 'mooncake',
    category: 'festive',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M12 3.8a2.8 2.8 0 0 1 4.82 1.57 2.8 2.8 0 0 1 2.98 4.1 2.8 2.8 0 0 1 0 5.06 2.8 2.8 0 0 1-2.98 4.1A2.8 2.8 0 0 1 12 20.2a2.8 2.8 0 0 1-4.82-1.57 2.8 2.8 0 0 1-2.98-4.1 2.8 2.8 0 0 1 0-5.06 2.8 2.8 0 0 1 2.98-4.1A2.8 2.8 0 0 1 12 3.8z"/><circle cx="12" cy="12" r="4.5"/><path d="m12 9.8 2.2 2.2-2.2 2.2L9.8 12z"/>',
    i18n: {
      en: { name: 'Mooncake', tags: ['mid-autumn', 'mooncake festival', 'pastry', 'lantern festival'] },
      'zh-CN': { name: '月饼', tags: ['中秋', '中秋节', '糕点'] },
    },
  },
  {
    slug: 'mandarin-orange',
    category: 'festive',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle cx="12" cy="14" r="8"/><path d="M12 6V4"/><path d="M12 4c1.5-1.8 4-2.2 6-1.2-1.2 1.9-3.6 2.5-6 1.2z"/>',
    i18n: {
      en: { name: 'Mandarin orange', tags: ['kam', 'chinese new year', 'fruit', 'luck', 'tangerine'] },
      'zh-CN': { name: '柑橘', tags: ['年柑', '橘子', '大吉', '春节', '水果'] },
    },
  },
  {
    slug: 'gold-ingot',
    category: 'festive',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M2 10c0 5 4.5 9 10 9s10-4 10-9c-2.5 1.5-5 2-10 2S4.5 11.5 2 10z"/><path d="M7 11.6C7 8.6 9.2 6.5 12 6.5s5 2.1 5 5.1"/>',
    i18n: {
      en: { name: 'Gold ingot', tags: ['yuanbao', 'sycee', 'wealth', 'prosperity', 'chinese new year'] },
      'zh-CN': { name: '元宝', tags: ['金元宝', '招财', '发财', '春节'] },
    },
  },
  {
    slug: 'firecracker',
    category: 'festive',
    added: '2026-12-06',
    motion: 'flicker',
    body: '<rect x="8" y="9" width="8" height="13" rx="1.5"/><path d="M8 13h8M8 18h8"/><path d="M12 9V7c0-1.5 1-2.5 2.5-3"/><path class="m" d="M17 2.5 18 2M17.5 5h1.5M16 1.5V1"/>',
    i18n: {
      en: { name: 'Firecracker', tags: ['chinese new year', 'celebration', 'grand opening', 'festival'] },
      'zh-CN': { name: '鞭炮', tags: ['爆竹', '炮竹', '春节', '开张', '庆祝'] },
    },
  },
  {
    slug: 'ketupat',
    category: 'festive',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="m12 3 8 8-8 8-8-8z"/><path d="m8 7 8 8M16 7l-8 8"/><path d="m12 19-2 3M12 19l2 3"/>',
    i18n: {
      en: { name: 'Ketupat', tags: ['hari raya', 'aidilfitri', 'eid', 'rice dumpling', 'malay'] },
      'zh-CN': { name: '马来粽', tags: ['开斋节', '哈芝节', '椰叶饭', '马来'] },
    },
  },
  {
    slug: 'oil-lamp',
    category: 'festive',
    added: '2026-12-06',
    motion: 'flicker',
    body: '<path class="m" d="M12 3c2 2.5 3 4.3 3 5.8a3 3 0 0 1-6 0C9 7.3 10 5.5 12 3z"/><path d="M12 11.8V14"/><path d="M4 14h16c0 3.3-3.6 6-8 6s-8-2.7-8-6z"/><path d="M9.5 20v2h5v-2"/>',
    i18n: {
      en: { name: 'Oil lamp', tags: ['diya', 'pelita', 'deepavali', 'diwali', 'hari raya', 'light'] },
      'zh-CN': { name: '油灯', tags: ['屠妖节', '排灯节', '开斋节', '灯火'] },
    },
  },
  {
    slug: 'coconut-drink',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<path d="M4 11c0 5.5 3.6 10 8 10s8-4.5 8-10"/><ellipse cx="12" cy="11" rx="8" ry="2.5"/><path d="m13 10.5 3-8.5h2.5"/>',
    i18n: {
      en: { name: 'Coconut drink', tags: ['air kelapa', 'young coconut', 'kelapa muda', 'drink', 'tropical'] },
      'zh-CN': { name: '椰子水', tags: ['椰青', '嫩椰', '饮料', '热带'] },
    },
  },
  {
    slug: 'durian',
    category: 'food',
    added: '2026-12-06',
    motion: 'beat',
    body: '<path d="M12 6.32L14.29 5.02L15.48 7.63L17.99 8.15L17.63 11.07L19.4 13.2L17.63 15.33L17.99 18.25L15.48 18.77L14.29 21.38L12 20.08L9.71 21.38L8.52 18.77L6.01 18.25L6.37 15.33L4.6 13.2L6.37 11.07L6.01 8.15L8.52 7.63L9.71 5.02z"/><path d="M12 6.3V2.5"/>',
    i18n: {
      en: { name: 'Durian', tags: ['musang king', 'fruit', 'king of fruits', 'durian season'] },
      'zh-CN': { name: '榴莲', tags: ['猫山王', '水果', '果王'] },
    },
  },
  {
    slug: 'teh-tarik',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'lift',
    body: '<g class="m"><path d="M5 3h6v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M5 4H4a1.5 1.5 0 0 0 0 3h1"/></g><path d="M11 3.5c3 .5 4 4 4 9.5"/><path d="M10 13h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4z"/><path d="M19 14h1a1.5 1.5 0 0 1 0 3h-1"/>',
    i18n: {
      en: { name: 'Teh tarik', tags: ['pulled tea', 'mamak', 'kopitiam', 'drink', 'milk tea'] },
      'zh-CN': { name: '拉茶', tags: ['奶茶', '嘛嘛档', '茶室', '饮料'] },
    },
  },
  {
    slug: 'satay',
    category: 'food',
    added: '2026-12-06',
    motion: 'shake',
    body: '<g transform="rotate(45 12 12)"><path d="M8 2.5v19M16 2.5v19"/><rect x="6.25" y="4" width="3.5" height="3.5" rx="1"/><rect x="6.25" y="10.5" width="3.5" height="3.5" rx="1"/><rect x="14.25" y="4" width="3.5" height="3.5" rx="1"/><rect x="14.25" y="10.5" width="3.5" height="3.5" rx="1"/></g>',
    i18n: {
      en: { name: 'Satay', tags: ['sate', 'skewer', 'grill', 'bbq', 'hawker food'] },
      'zh-CN': { name: '沙爹', tags: ['烤肉串', '串烧', '小贩美食'] },
    },
  },
  {
    slug: 'nasi-lemak',
    category: 'food',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="M12 4 3 17l9 4 9-4z"/><path d="M12 4v17"/><path d="M6.5 12 12 14.5l5.5-2.5"/>',
    i18n: {
      en: { name: 'Nasi lemak', tags: ['nasi lemak bungkus', 'banana leaf', 'breakfast', 'rice', 'malaysian food'] },
      'zh-CN': { name: '椰浆饭', tags: ['包装椰浆饭', '香蕉叶', '早餐', '马来西亚美食'] },
    },
  },
  {
    slug: 'dim-sum-steamer',
    category: 'food',
    added: '2026-12-06',
    motion: 'lift',
    body: '<g class="m"><path d="M12 5V3.5"/><path d="M3 10c0-2.8 4-5 9-5s9 2.2 9 5"/></g><path d="M3 10h18v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 13h18M8 13v6M12 13v6M16 13v6"/>',
    i18n: {
      en: { name: 'Dim sum steamer', tags: ['bamboo steamer', 'dim sum', 'yum cha', 'dumpling', 'breakfast'] },
      'zh-CN': { name: '点心蒸笼', tags: ['蒸笼', '点心', '饮茶', '早茶', '包点'] },
    },
  },
  {
    slug: 'tiffin-carrier',
    category: 'food',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<path d="M8 7V3h8v4"/><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M4 11.7h16M4 16.3h16"/>',
    i18n: {
      en: { name: 'Tiffin carrier', tags: ['tingkat', 'lunch box', 'food delivery', 'catering', 'takeaway'] },
      'zh-CN': { name: '叠叠格', tags: ['饭格', '便当', '外卖', '送餐', '包伙食'] },
    },
  },
  {
    slug: 'hawker-stall',
    category: 'places',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="M4 3h16l1 5H3z"/><path d="M3 8a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0"/><path d="M5 10.5V21M19 10.5V21M3 16h18"/><path d="M8.5 13.5h7a3.5 2.5 0 0 1-7 0z"/>',
    i18n: {
      en: { name: 'Hawker stall', tags: ['food stall', 'gerai', 'pasar malam', 'night market', 'street food'] },
      'zh-CN': { name: '小贩档口', tags: ['熟食档', '夜市', '巴刹', '街边小吃'] },
    },
  },
  {
    slug: 'shophouse',
    category: 'places',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="m3 7 9-4 9 4"/><path d="M4 7v14h16V7"/><rect x="7" y="9" width="3" height="3.5" rx=".5"/><rect x="14" y="9" width="3" height="3.5" rx=".5"/><path d="M4 15h16"/><path d="M7 21v-2.5a1.5 1.5 0 0 1 3 0V21M14 21v-2.5a1.5 1.5 0 0 1 3 0V21"/><path d="M2 21h20"/>',
    i18n: {
      en: { name: 'Shophouse', tags: ['peranakan', 'heritage', 'five-foot way', 'kedai', 'old town'] },
      'zh-CN': { name: '店屋', tags: ['南洋老店', '娘惹', '五脚基', '老街'] },
    },
  },
  {
    slug: 'wau',
    category: 'culture',
    added: '2026-12-06',
    motion: 'float',
    body: '<path d="M12 2v20"/><path d="M12 5c-3.5 0-7 1.5-9 4.5 3-1 6-1.5 9-1.5s6 .5 9 1.5C19 6.5 15.5 5 12 5z"/><path d="M4.5 13c2 1.5 4.5 2.5 7.5 2.5s5.5-1 7.5-2.5c-1 4-4 6-7.5 6s-6.5-2-7.5-6z"/>',
    i18n: {
      en: { name: 'Wau', tags: ['wau bulan', 'moon kite', 'kite', 'kelantan', 'malay'] },
      'zh-CN': { name: '月亮风筝', tags: ['马来风筝', '风筝', '吉兰丹'] },
    },
  },
  {
    slug: 'hibiscus',
    category: 'nature',
    added: '2026-12-06',
    motion: 'spin',
    body: '<path d="M12 7.5a3.6 3.6 0 1 1 4.28 3.11 3.6 3.6 0 1 1-1.63 5.03 3.6 3.6 0 1 1-5.3 0 3.6 3.6 0 1 1-1.63-5.03A3.6 3.6 0 1 1 12 7.5z"/><circle cx="12" cy="12" r="1.5"/>',
    i18n: {
      en: { name: 'Hibiscus', tags: ['bunga raya', 'national flower', 'malaysia', 'flower'] },
      'zh-CN': { name: '大红花', tags: ['扶桑花', '国花', '马来西亚', '花'] },
    },
  },
  {
    slug: 'kopi',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'rise',
    body: '<path d="M5 8h12l-1.5 9a2 2 0 0 1-2 1.7h-5a2 2 0 0 1-2-1.7z"/><path d="M16.7 10H18a2 2 0 0 1 0 4h-1.7"/><path d="M3 21h18"/><path class="m" d="M9 2c-.6.6-.6 1.2 0 1.8s.6 1.2 0 1.8M13 2c-.6.6-.6 1.2 0 1.8s.6 1.2 0 1.8"/>',
    i18n: {
      en: { name: 'Kopi', tags: ['kopitiam', 'coffee', 'kopi o', 'cup and saucer', 'breakfast', 'cafe'] },
      'zh-CN': { name: '咖啡', tags: ['茶室', '咖啡店', '咖啡乌', '早餐', '杯碟'] },
    },
  },
  {
    slug: 'ringgit',
    category: 'culture',
    added: '2026-12-06',
    motion: 'flip',
    body: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M7 15V9h2.25a1.5 1.5 0 0 1 0 3H7m2.25 0L11 15"/><path d="M13 15V9l2 3 2-3v6"/>',
    i18n: {
      en: { name: 'Ringgit', tags: ['rm', 'myr', 'money', 'banknote', 'price', 'cash', 'payment'] },
      'zh-CN': { name: '令吉', tags: ['马币', '钞票', '现金', '价格', '付款'] },
    },
  },
  {
    slug: 'pineapple',
    category: 'food',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<ellipse cx="12" cy="15" rx="5" ry="6.5"/><path d="M9.15 9.65 16.7 17.2M7.3 12.8l7.55 7.55M7.3 17.2l7.55-7.55M9.15 20.35l7.55-7.55"/><path d="M12 8.5V2.5M12 8.5C11 6.5 9.5 5.2 7.5 4.8M12 8.5c1-2 2.5-3.3 4.5-3.7"/>',
    i18n: {
      en: { name: 'Pineapple', tags: ['nanas', 'ong lai', 'chinese new year', 'fruit', 'johor', 'pineapple tart'] },
      'zh-CN': { name: '黄梨', tags: ['菠萝', '旺来', '凤梨', '黄梨挞', '春节', '水果'] },
    },
  },
  {
    slug: 'coconut-tree',
    category: 'nature',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M10 21c1-4 2-8 2-12"/><path d="M12 9C10 6.5 6.5 5.5 3 6.5M12 9c2-2.5 5.5-3.5 9-2.5M12 9c-2.5 0-5 1.5-6.5 4.5M12 9c2.5 0 5 1.5 6.5 4.5M12 9c0-2.5 1-4.8 2.5-6.5"/><path d="M6 21h10"/>',
    i18n: {
      en: { name: 'Coconut tree', tags: ['palm tree', 'pokok kelapa', 'beach', 'island', 'tropical', 'kampung'] },
      'zh-CN': { name: '椰子树', tags: ['棕榈树', '海边', '海岛', '热带', '甘榜'] },
    },
  },
  {
    slug: 'kampung-house',
    category: 'places',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="m2 11 10-7 10 7"/><path d="M4.5 9.3V16h15V9.3"/><path d="M3 16h18"/><path d="M6 16v5M10 16v5M14 16v5M18 16v5"/><rect x="10" y="10" width="4" height="3" rx=".5"/>',
    i18n: {
      en: { name: 'Kampung house', tags: ['rumah kampung', 'stilt house', 'malay house', 'village', 'homestay', 'balik kampung'] },
      'zh-CN': { name: '甘榜屋', tags: ['高脚屋', '马来屋', '乡村', '民宿', '回乡'] },
    },
  },
  {
    slug: 'mosque',
    category: 'places',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="M3 21v-7h12v7"/><path d="M3.5 14c0-3 2.5-5 5.5-6.5 3 1.5 5.5 3.5 5.5 6.5"/><path d="M9 7.5V5"/><path d="M7.5 21v-2.5a1.5 1.5 0 0 1 3 0V21"/><path d="M17.5 21V9.5h3V21"/><path d="M17.5 9.5 19 6l1.5 3.5"/><path d="M19 6V3.5"/><path d="M2 21h20"/>',
    i18n: {
      en: { name: 'Mosque', tags: ['masjid', 'surau', 'prayer room', 'hari raya', 'ramadan', 'muslim friendly'] },
      'zh-CN': { name: '清真寺', tags: ['回教堂', '祈祷室', '开斋节', '斋月', '穆斯林友好'] },
    },
  },
  {
    slug: 'gopuram',
    category: 'places',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="M3 21h18"/><path d="M5 21v-4h14v4M7 17v-4h10v4M8.5 13V9.5h7V13M10 9.5V7h4v2.5"/><path d="M12 7V4"/><path d="M10.5 21v-1.5a1.5 1.5 0 0 1 3 0V21"/>',
    i18n: {
      en: { name: 'Hindu temple', tags: ['gopuram', 'kuil', 'temple tower', 'deepavali', 'thaipusam', 'indian'] },
      'zh-CN': { name: '兴都庙', tags: ['印度庙', '庙塔', '屠妖节', '大宝森节', '印度'] },
    },
  },
  {
    slug: 'joss-sticks',
    category: 'festive',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M4 13h16"/><path d="M5.5 13 7 19.5a1.5 1.5 0 0 0 1.5 1h7a1.5 1.5 0 0 0 1.5-1L18.5 13"/><path class="m" d="M9 13V7M12 13V4M15 13V7"/>',
    i18n: {
      en: { name: 'Joss sticks', tags: ['incense', 'temple', 'hungry ghost', 'qing ming', 'prayer', 'chinese temple'] },
      'zh-CN': { name: '香炉', tags: ['上香', '拜拜', '寺庙', '中元节', '清明', '神香'] },
    },
  },
  {
    slug: 'songkok',
    category: 'culture',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<ellipse cx="12" cy="9" rx="8" ry="2"/><path d="m4 9 .8 6.5M20 9l-.8 6.5"/><path d="M4.8 15.5c1.8 1 4.4 1.5 7.2 1.5s5.4-.5 7.2-1.5"/>',
    i18n: {
      en: { name: 'Songkok', tags: ['kopiah', 'peci', 'hari raya', 'baju melayu', 'malay', 'wedding'] },
      'zh-CN': { name: '宋谷帽', tags: ['马来帽', '开斋节', '马来服', '马来', '婚礼'] },
    },
  },
  {
    slug: 'kompang',
    category: 'culture',
    added: '2026-12-06',
    motion: 'beat',
    body: '<ellipse cx="12" cy="10" rx="9" ry="5"/><path d="M3 10v3c0 2.8 4 5 9 5s9-2.2 9-5v-3"/><path d="M8 14.6v3M16 14.6v3"/>',
    i18n: {
      en: { name: 'Kompang', tags: ['frame drum', 'drum', 'malay wedding', 'kenduri', 'music', 'percussion'] },
      'zh-CN': { name: '马来手鼓', tags: ['手鼓', '鼓', '马来婚礼', '喜宴', '音乐'] },
    },
  },
  {
    slug: 'ice-kacang',
    category: 'food',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle class="m" cx="12" cy="3.5" r="1.5"/><path d="M5 12c0-4 3-7 7-7s7 3 7 7"/><path d="M7.5 9.5c1.5.8 3 .8 4.5 0s3-.8 4.5 0"/><path d="M3 12h18l-2 5a3 3 0 0 1-2.8 2H7.8A3 3 0 0 1 5 17z"/><path d="M9.5 19 9 21h6l-.5-2"/>',
    i18n: {
      en: { name: 'Ice kacang', tags: ['ais kacang', 'abc', 'air batu campur', 'shaved ice', 'dessert', 'cendol'] },
      'zh-CN': { name: '红豆冰', tags: ['刨冰', '冰沙', '甜品', '煎蕊', '小贩美食'] },
    },
  },
  {
    slug: 'claypot',
    category: 'food',
    added: '2026-12-06',
    motion: 'lift',
    body: '<g class="m"><path d="M5 10c0-2.5 3-4 7-4s7 1.5 7 4"/><path d="M11 6V4.5h2V6"/></g><path d="M4 10h16v4a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M4 12H2.5M20 12h1.5"/>',
    i18n: {
      en: { name: 'Claypot', tags: ['bak kut teh', 'claypot rice', 'clay pot', 'herbal soup', 'chinese food'] },
      'zh-CN': { name: '瓦煲', tags: ['肉骨茶', '瓦煲饭', '砂锅', '药材汤', '中餐'] },
    },
  },
  {
    slug: 'noodle-bowl',
    category: 'food',
    added: '2026-12-06',
    motion: 'rise',
    body: '<path d="M3 12h18c0 4.4-4 8-9 8s-9-3.6-9-8z"/><path d="m13 10 6.5-7.5M15.5 10.5 21 5"/><path class="m" d="M6 3c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5M9.5 4c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5"/>',
    i18n: {
      en: { name: 'Noodle bowl', tags: ['mee', 'noodles', 'laksa', 'wantan mee', 'pan mee', 'soup', 'chopsticks'] },
      'zh-CN': { name: '面碗', tags: ['面', '叻沙', '云吞面', '板面', '汤面', '筷子'] },
    },
  },
  {
    slug: 'kuih-lapis',
    category: 'food',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<path d="m3 9 9-4 9 4-9 4z"/><path d="M3 9v6l9 4 9-4V9"/><path d="M12 13v6"/><path d="m3 12 9 4 9-4"/>',
    i18n: {
      en: { name: 'Kuih lapis', tags: ['kueh lapis', 'layer cake', 'kuih', 'nyonya kuih', 'dessert', 'hari raya'] },
      'zh-CN': { name: '九层糕', tags: ['千层糕', '娘惹糕', '糕点', '甜品', '开斋节'] },
    },
  },
  {
    slug: 'teapot',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'tilt',
    body: '<path d="M5 12h14a7 7 0 0 1-14 0z"/><path d="M7 12a5 3 0 0 1 10 0"/><circle cx="12" cy="7.5" r="1.5"/><path d="M5.5 15 2.5 10.5"/><path d="M18.5 13.5c1.8-.6 3 .5 3 1.8 0 1.6-1.4 2.7-3.2 2.7"/>',
    i18n: {
      en: { name: 'Chinese teapot', tags: ['teapot', 'chinese tea', 'yum cha', 'tea house', 'pu-erh', 'tea ceremony'] },
      'zh-CN': { name: '茶壶', tags: ['茶', '中国茶', '饮茶', '茶楼', '普洱', '茶艺'] },
    },
  },
  {
    slug: 'banana-leaf',
    category: 'food',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M4 20C3 12 8 4 20 4c0 12-8 17-16 16z"/><path d="M4 20 15 9"/><path d="m8 16-.5-4M11.5 12.5 11 8.5M8 16l4 .5M11.5 12.5l4 .5"/>',
    i18n: {
      en: { name: 'Banana leaf', tags: ['banana leaf rice', 'daun pisang', 'nasi kandar', 'indian food', 'wrap'] },
      'zh-CN': { name: '香蕉叶', tags: ['香蕉叶饭', '印度餐', '扁担饭', '包叶'] },
    },
  },
  {
    slug: 'curry-puff',
    category: 'food',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<path d="M3 15.5a9 9 0 0 1 18 0c-2.5 1.3-5.5 2-9 2s-6.5-.7-9-2z"/><path d="M3.84 11.7 5.58 13.95M5.83 8.95 6.61 11.69M8.69 7.13 8.4 9.97M12.02 6.5 10.7 9.03M15.34 7.14 13.18 9.01M18.2 8.97 15.5 9.91M20.17 11.72 17.32 11.6"/> ',
    i18n: {
      en: { name: 'Curry puff', tags: ['karipap', 'epok-epok', 'pastry', 'snack', 'tea time', 'kuih'] },
      'zh-CN': { name: '咖喱角', tags: ['咖喱卜', '酥角', '糕点', '小吃', '下午茶'] },
    },
  },
  {
    slug: 'bubble-tea',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<path d="M6 8h12l-1.5 12.6a1.5 1.5 0 0 1-1.5 1.4H9a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M5 8h14"/><path d="M6.5 8c0-2 2.5-3 5.5-3s5.5 1 5.5 3"/><path d="M12.5 5 14 2h2"/><g class="m"><circle cx="9.6" cy="19" r=".5"/><circle cx="12" cy="18.2" r=".5"/><circle cx="14.4" cy="19" r=".5"/></g>',
    i18n: {
      en: { name: 'Bubble tea', tags: ['boba', 'pearl milk tea', 'tapioca', 'drink', 'milk tea'] },
      'zh-CN': { name: '珍珠奶茶', tags: ['波霸', '奶茶', '珍奶', '饮料'] },
    },
  },
  {
    slug: 'kaya-toast',
    category: 'food',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M6 21V11.5A4 4 0 0 1 8 4h8a4 4 0 0 1 2 7.5V21z"/><path d="M6 14.5c1.5 1 3 1 4 0s2.5-1 4 0 3 1 4 0"/>',
    i18n: {
      en: { name: 'Kaya toast', tags: ['roti bakar', 'toast', 'kopitiam', 'breakfast', 'coconut jam', 'bread'] },
      'zh-CN': { name: '咖椰吐司', tags: ['咖椰面包', '烤面包', '茶室', '早餐', '面包'] },
    },
  },
  {
    slug: 'cendol',
    category: 'food',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<path d="M5.5 6h13l-1.6 14.2a2 2 0 0 1-2 1.8H9.1a2 2 0 0 1-2-1.8z"/><path d="M8 13c1-1 2 1 3 0s2 1 3 0 1.5.8 2 0M8.5 17c1-1 2 1 3 0s2 1 3 0 1.2.8 1.6 0"/><path d="M6.3 9.5h11.4"/><path class="m" d="m13 11 4.5-9"/>',
    i18n: {
      en: { name: 'Cendol', tags: ['chendol', 'gula melaka', 'shaved ice', 'dessert', 'coconut milk', 'hawker food'] },
      'zh-CN': { name: '煎蕊', tags: ['珍多', '椰糖', '刨冰', '甜品', '椰浆', '小贩美食'] },
    },
  },
  {
    slug: 'chili',
    category: 'food',
    added: '2026-12-06',
    motion: 'shake',
    body: '<path d="M17 8c1 6-4 13-13 14 5-3 7-8 8-11 1-2.5 3-3.6 5-3z"/><path d="M14.3 8.6c1-1.4 3-1.8 4.6-.8"/><path d="M17 8c0-2 1-3.5 3-4.5"/>',
    i18n: {
      en: { name: 'Chili', tags: ['cili padi', 'sambal', 'spicy', 'pedas', 'chilli', 'hot'] },
      'zh-CN': { name: '辣椒', tags: ['指天椒', '叁巴', '辣', '辣度'] },
    },
  },
  {
    slug: 'padi',
    category: 'nature',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M7 22c0-7 2-13 6-15.5 3-1.8 5.3-.4 5.7 2.4L19 15.4"/><path d="M18.4 9.6Q16.65 9.7 16.26 11.4Q18 11.3 18.4 9.6zM18.6 9.6Q19 11.3 20.74 11.4Q20.35 9.7 18.6 9.6zM18.7 12.6Q16.95 12.7 16.56 14.4Q18.3 14.3 18.7 12.6zM18.9 12.6Q19.3 14.3 21.04 14.4Q20.65 12.7 18.9 12.6zM19 15.4Q17.82 16.8 18.74 18.39Q19.92 16.99 19 15.4z"/><path d="M7.6 17.5c-.6-2.8-2.5-5-5.1-6 .4 2.9 2.4 5.2 5.1 6z"/> ',
    i18n: {
      en: { name: 'Padi', tags: ['rice plant', 'paddy', 'harvest', 'gawai', 'kaamatan', 'farm'] },
      'zh-CN': { name: '稻穗', tags: ['稻米', '稻田', '丰收', '丰收节', '农场'] },
    },
  },
  {
    slug: 'tangyuan',
    category: 'festive',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<path d="M3 13h18c0 4-4 7-9 7s-9-3-9-7z"/><g class="m"><circle cx="7.6" cy="10.8" r="1.8"/><circle cx="12" cy="10.8" r="1.8"/><circle cx="16.4" cy="10.8" r="1.8"/></g><path d="M10 20v1.5h4V20"/>',
    i18n: {
      en: { name: 'Tangyuan', tags: ['glutinous rice balls', 'dong zhi', 'winter solstice', 'chap goh mei', 'dessert'] },
      'zh-CN': { name: '汤圆', tags: ['冬至', '元宵', '团圆', '甜品', '糯米'] },
    },
  },
  {
    slug: 'crescent-moon',
    category: 'festive',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M13 3.5a8.5 8.5 0 1 0 7.5 12.5A7 7 0 0 1 13 3.5z"/><path class="m" d="M17 4.9L17.65 6.61L19.47 6.7L18.05 7.84L18.53 9.6L17 8.6L15.47 9.6L15.95 7.84L14.53 6.7L16.35 6.61z"/>',
    i18n: {
      en: { name: 'Crescent moon', tags: ['hari raya', 'ramadan', 'aidilfitri', 'eid', 'bulan bintang', 'night'] },
      'zh-CN': { name: '新月', tags: ['开斋节', '斋月', '星月', '夜晚'] },
    },
  },
  {
    slug: 'lotus',
    category: 'nature',
    added: '2026-12-06',
    motion: 'float',
    body: '<path d="M12 5.5c2 2 3 4.5 3 7s-1 4.5-3 6c-2-1.5-3-3.5-3-6s1-5 3-7z"/><path d="M9.3 9.3C6.6 9 4 10 3 11.5c.5 4 4 7 9 7"/><path d="M14.7 9.3c2.7-.3 5.3.7 6.3 2.2-.5 4-4 7-9 7"/><path d="M6 21.5h12"/>',
    i18n: {
      en: { name: 'Lotus', tags: ['wesak', 'buddhist', 'temple', 'flower', 'vesak', 'spa'] },
      'zh-CN': { name: '莲花', tags: ['卫塞节', '佛教', '寺庙', '花', '荷花'] },
    },
  },
  {
    slug: 'gasing',
    category: 'culture',
    added: '2026-12-06',
    motion: 'spin',
    body: '<path d="M12 5c4.5 0 8.5 2 8.5 5 0 1.5-3.5 5.5-8.5 10-5-4.5-8.5-8.5-8.5-10 0-3 4-5 8.5-5z"/><path d="M3.8 10.5c2.2 1 5 1.5 8.2 1.5s6-.5 8.2-1.5"/><path d="M12 5V2.5"/><path d="M12 20v1.5"/>',
    i18n: {
      en: { name: 'Gasing', tags: ['spinning top', 'top', 'traditional game', 'kelantan', 'malay', 'toy'] },
      'zh-CN': { name: '陀螺', tags: ['马来陀螺', '传统游戏', '吉兰丹', '玩具'] },
    },
  },
  {
    slug: 'congkak',
    category: 'culture',
    added: '2026-12-06',
    motion: 'draw',
    body: '<path d="M4.5 7.5h15a2.75 2.75 0 0 1 0 5.5h-15a2.75 2.75 0 0 1 0-5.5z"/><path d="M1.75 10.25v3.5A2.75 2.75 0 0 0 4.5 16.5h15a2.75 2.75 0 0 0 2.75-2.75v-3.5"/><ellipse cx="4.7" cy="10.25" rx="1.1" ry=".8"/><ellipse cx="19.3" cy="10.25" rx="1.1" ry=".8"/><path d="M8.6 10.25h0M10.87 10.25h0M13.13 10.25h0M15.4 10.25h0"/>',
    i18n: {
      en: { name: 'Congkak', tags: ['congkak board', 'mancala', 'traditional game', 'board game', 'malay'] },
      'zh-CN': { name: '播棋', tags: ['马来播棋', '传统游戏', '棋盘', '马来'] },
    },
  },
  {
    slug: 'chinese-fan',
    category: 'culture',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M8.37 18.31 2.94 15.77A10 10 0 0 1 21.06 15.77L15.63 18.31A4 4 0 0 0 8.37 18.31z"/><path d="M9.48 16.89 5.71 12.23M11.1 16.1 9.75 10.26M12.9 16.1l1.35-5.84M14.52 16.89l3.77-4.66"/><path d="M12 18.5V21"/>',
    i18n: {
      en: { name: 'Chinese fan', tags: ['folding fan', 'hand fan', 'fan dance', 'chinese culture', 'festival'] },
      'zh-CN': { name: '折扇', tags: ['扇子', '扇舞', '中华文化', '节日'] },
    },
  },
  {
    slug: 'paper-umbrella',
    category: 'culture',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M2 12c2-4.5 6-7 10-7s8 2.5 10 7z"/><path d="M12 5 7 12M12 5l5 7M12 5v7"/><path d="M12 5V3"/><path d="M12 12v9"/>',
    i18n: {
      en: { name: 'Paper umbrella', tags: ['oil paper umbrella', 'parasol', 'chinese umbrella', 'wedding', 'heritage'] },
      'zh-CN': { name: '油纸伞', tags: ['纸伞', '中国伞', '婚礼', '传统'] },
    },
  },
  {
    slug: 'abacus',
    category: 'culture',
    added: '2026-12-06',
    motion: 'shake',
    body: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M3 8h18M3 12h18M3 16h18"/><g class="m"><circle cx="6" cy="8" r="1"/><circle cx="12.5" cy="8" r="1"/><circle cx="15" cy="8" r="1"/><circle cx="6" cy="12" r="1"/><circle cx="12.5" cy="12" r="1"/><circle cx="18" cy="12" r="1"/><circle cx="15" cy="16" r="1"/><circle cx="17.5" cy="16" r="1"/></g>',
    i18n: {
      en: { name: 'Abacus', tags: ['sempoa', 'accounting', 'shop', 'calculator', 'business', 'counting'] },
      'zh-CN': { name: '算盘', tags: ['珠算', '记账', '老店', '计算', '生意'] },
    },
  },
  {
    slug: 'gong',
    category: 'culture',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M4 21V4h16v17"/><path d="M2.5 4h19"/><path d="M12 4v3"/><g class="m"><circle cx="12" cy="13" r="6"/><circle cx="12" cy="13" r="2"/></g>',
    i18n: {
      en: { name: 'Gong', tags: ['chinese gong', 'lion dance', 'grand opening', 'music', 'percussion', 'chinese new year'] },
      'zh-CN': { name: '锣', tags: ['铜锣', '舞狮', '开张', '音乐', '春节'] },
    },
  },
  {
    slug: 'petronas-towers',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M5 22V9l1-1.5V6l1-1V3.5L7.5 2 8 3.5V5l1 1v1.5L10 9v13"/><path d="M14 22V9l1-1.5V6l1-1V3.5l.5-1.5.5 1.5V5l1 1v1.5L19 9v13"/><path d="M10 13h4M10 15h4"/><path d="M3 22h18"/>',
    i18n: {
      en: { name: 'Petronas Twin Towers', tags: ['klcc', 'twin towers', 'kuala lumpur', 'kl', 'skyline', 'skyscraper', 'city'] },
      'zh-CN': { name: '双峰塔', tags: ['国油双峰塔', '双子塔', '吉隆坡', '城中城', '地标', '摩天大楼'] },
    },
  },
  {
    slug: 'kl-tower',
    category: 'landmarks',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M12 7V2"/><path d="M9.5 9.5 10 7h4l.5 2.5"/><path d="M8 9.5h8L14.5 12h-5z"/><path d="M10.5 12 10 22M13.5 12l.5 10"/><path d="M7 22h10"/>',
    i18n: {
      en: { name: 'KL Tower', tags: ['menara kl', 'kuala lumpur tower', 'tv tower', 'kuala lumpur', 'observation deck'] },
      'zh-CN': { name: '吉隆坡塔', tags: ['电视塔', '吉隆坡', '观景台', '地标'] },
    },
  },
  {
    slug: 'merdeka-118',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M12 6V2"/><path d="m8 22 1.5-13L12 6l2.5 3L16 22"/><path d="m9.2 12 2.8-2 2.8 2M8.8 16.5l3.2-2.5 3.2 2.5"/><path d="M5 22h14"/>',
    i18n: {
      en: { name: 'Merdeka 118', tags: ['pnb 118', 'tallest building', 'kuala lumpur', 'skyscraper', 'merdeka'] },
      'zh-CN': { name: '默迪卡118', tags: ['独立118', '最高楼', '吉隆坡', '摩天大楼', '地标'] },
    },
  },
  {
    slug: 'sultan-abdul-samad',
    category: 'landmarks',
    added: '2026-12-06',
    motion: 'spin',
    body: '<path d="M3 22v-8h18v8"/><path d="M10 14V7h4v7"/><path d="M10 7c0-2 2-2.5 2-5 0 2.5 2 3 2 5"/><circle cx="12" cy="10" r="1.5"/><path class="m" d="M12 9.2v1.6"/><path d="M3 14c0-1.2 1-1.8 1.5-3 .5 1.2 1.5 1.8 1.5 3M18 14c0-1.2 1-1.8 1.5-3 .5 1.2 1.5 1.8 1.5 3"/><path d="M5.5 22v-3a1.5 1.5 0 0 1 3 0v3M10.5 22v-3a1.5 1.5 0 0 1 3 0v3M15.5 22v-3a1.5 1.5 0 0 1 3 0v3"/>',
    i18n: {
      en: { name: 'Sultan Abdul Samad Building', tags: ['dataran merdeka', 'merdeka square', 'clock tower', 'kuala lumpur', 'heritage', 'national day'] },
      'zh-CN': { name: '苏丹阿都沙末大厦', tags: ['独立广场', '钟楼', '吉隆坡', '国庆', '古迹'] },
    },
  },
  {
    slug: 'a-famosa',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M4 22V11h2V9h12v2h2v11"/><path d="m9 9 3-3 3 3"/><path d="M9.5 22v-4.5a2.5 2.5 0 0 1 5 0V22"/><path d="M2 22h20"/>',
    i18n: {
      en: { name: 'A Famosa', tags: ['porta de santiago', 'melaka', 'malacca', 'fort', 'heritage', 'unesco'] },
      'zh-CN': { name: '法摩沙城堡', tags: ['圣地亚哥城门', '马六甲', '古城门', '古迹', '世界遗产'] },
    },
  },
  {
    slug: 'penang-bridge',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M2 16h20"/><path d="M8 19V5M16 19V5"/><path d="M8 6 3 16M8 6l5 10M16 6l-5 10M16 6l5 10"/><path d="M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
    i18n: {
      en: { name: 'Penang Bridge', tags: ['jambatan pulau pinang', 'penang', 'bridge', 'cable-stayed', 'george town'] },
      'zh-CN': { name: '槟城大桥', tags: ['槟威大桥', '槟城', '大桥', '斜拉桥'] },
    },
  },
  {
    slug: 'batu-caves',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M2 22 6 9l3-3 3 2 3-3 3 3 4 14"/><path d="M9.5 13.5a2.5 2.5 0 0 1 5 0"/><path d="m9.5 22 .5-8.5M14.5 22l-.5-8.5"/><path d="M9.8 19h4.4M9.9 16.5h4.2"/>',
    i18n: {
      en: { name: 'Batu Caves', tags: ['thaipusam', 'murugan', 'selangor', 'cave temple', 'hindu', '272 steps'] },
      'zh-CN': { name: '黑风洞', tags: ['大宝森节', '莫鲁甘', '雪兰莪', '洞穴', '兴都庙'] },
    },
  },
  {
    slug: 'kek-lok-si',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M12 2v3.5"/><path d="m8.5 5 1 .5h5l1-.5M10.5 5.5V9M13.5 5.5V9"/><path d="m7.5 8.5 1 .5h7l1-.5M10 9v4M14 9v4"/><path d="m6.5 12.5 1 .5h9l1-.5M9.5 13v4M14.5 13v4"/><path d="m5.5 16.5 1 .5h11l1-.5M9 17v5M15 17v5"/><path d="M5 22h14"/>',
    i18n: {
      en: { name: 'Kek Lok Si pagoda', tags: ['pagoda', 'penang', 'air itam', 'buddhist temple', 'chinese temple', 'chinese new year'] },
      'zh-CN': { name: '极乐寺', tags: ['宝塔', '槟城', '亚依淡', '佛寺', '春节'] },
    },
  },
  {
    slug: 'mount-kinabalu',
    category: 'landmarks',
    added: '2026-12-06',
    motion: 'float',
    body: '<path d="m2 20 4-6 2 1 1.5-4 1.5 2 1.5-5 1.5 3 1.5-2 1.5 4 2 1 4 6z"/><path class="m" d="M3.5 7h5a1.75 1.75 0 0 0 0-3.5 2.5 2.5 0 0 0-4.6.6A1.5 1.5 0 0 0 3.5 7z"/>',
    i18n: {
      en: { name: 'Mount Kinabalu', tags: ['gunung kinabalu', 'sabah', 'mountain', 'hiking', 'climb', 'nature'] },
      'zh-CN': { name: '京那巴鲁山', tags: ['神山', '沙巴', '登山', '高山', '大自然'] },
    },
  },
  {
    slug: 'zongzi',
    category: 'festive',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M12 2v2"/><path d="M12 4 20.5 19h-17z"/><path d="m12 4-2.5 15"/><path d="M5.5 15.5c4.3 1 8.7 1 13 0"/>',
    i18n: {
      en: { name: 'Rice dumpling', tags: ['zongzi', 'bak chang', 'chang', 'dragon boat festival', 'duan wu', 'nyonya chang'] },
      'zh-CN': { name: '粽子', tags: ['肉粽', '端午', '端午节', '娘惹粽'] },
    },
  },
  {
    slug: 'kolam',
    category: 'festive',
    added: '2026-12-06',
    motion: 'spin',
    body: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-1.5-2.5-1.5-5 0-7 1.5 2 1.5 4.5 0 7M14 12c2.5-1.5 5-1.5 7 0-2 1.5-4.5 1.5-7 0M12 14c1.5 2.5 1.5 5 0 7-1.5-2-1.5-4.5 0-7M10 12c-2.5 1.5-5 1.5-7 0 2-1.5 4.5-1.5 7 0"/><path d="M6 6h.01M18 6h.01M6 18h.01M18 18h.01"/>',
    i18n: {
      en: { name: 'Kolam', tags: ['rangoli', 'deepavali', 'diwali', 'pongal', 'indian', 'pattern'] },
      'zh-CN': { name: '彩粉画', tags: ['兰果丽', '屠妖节', '排灯节', '丰收节', '印度'] },
    },
  },
  {
    slug: 'duit-raya',
    category: 'festive',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 6.5h14"/><path d="M14 10a3.5 3.5 0 1 0 0 6 3 3 0 0 1 0-6z"/>',
    i18n: {
      en: { name: 'Duit raya packet', tags: ['sampul duit raya', 'green packet', 'hari raya', 'aidilfitri', 'eid', 'money'] },
      'zh-CN': { name: '青包', tags: ['开斋节红包', '开斋节', '压岁钱', '马来'] },
    },
  },
  {
    slug: 'fireworks',
    category: 'festive',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M5.6 18.4l2.9-2.9M15.5 8.5l2.9-2.9"/><circle cx="12" cy="12" r="1"/>',
    i18n: {
      en: { name: 'Fireworks', tags: ['bunga api', 'new year', 'countdown', 'merdeka', 'celebration', 'festival'] },
      'zh-CN': { name: '烟花', tags: ['烟火', '新年', '倒数', '国庆', '庆祝'] },
    },
  },
  {
    slug: 'jalur-gemilang',
    category: 'festive',
    added: '2026-12-06',
    body: '<path d="M5 22V2"/><path d="M5 3h14v10H5"/><path d="M5 8h6V3"/><path d="M11 5.5h8M5 10.5h14"/>',
    i18n: {
      en: { name: 'Malaysian flag', tags: ['jalur gemilang', 'merdeka', 'national day', 'hari kebangsaan', 'malaysia day', 'patriotic'] },
      'zh-CN': { name: '马来西亚国旗', tags: ['辉煌条纹', '国庆', '独立日', '马来西亚日', '国旗'] },
    },
  },
  {
    slug: 'roti-canai',
    category: 'food',
    added: '2026-12-06',
    motion: 'spin',
    body: '<circle cx="12" cy="12" r="10"/><path d="M12 12a1.5 1.5 0 0 1 3 0 3 3 0 0 1-6 0 4.5 4.5 0 0 1 9 0 6 6 0 0 1-12 0"/>',
    i18n: {
      en: { name: 'Roti canai', tags: ['roti prata', 'mamak', 'flatbread', 'dhal', 'breakfast', 'supper'] },
      'zh-CN': { name: '印度煎饼', tags: ['印度飞饼', '嘛嘛档', '咖喱', '早餐', '宵夜'] },
    },
  },
  {
    slug: 'wok',
    category: 'food',
    added: '2026-12-06',
    motion: 'shake',
    body: '<path d="M4 11a8 6.5 0 0 0 16 0z"/><path d="M20 11h2"/><path d="M7 7.5c1.2-1.5 2.4-.5 3.6-2s2.4-.5 3.6-2M10 9c1.2-1.5 2.4-.5 3.6-2s2.4-.5 3.6-2"/>',
    i18n: {
      en: { name: 'Wok', tags: ['kuali', 'char kway teow', 'wok hei', 'tai chow', 'stir fry', 'chinese food'] },
      'zh-CN': { name: '炒锅', tags: ['镬', '炒粿条', '镬气', '大炒', '煮炒'] },
    },
  },
  {
    slug: 'apam-balik',
    category: 'food',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M3 16a9 9 0 0 1 18 0z"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M10 14h.01M12 12.5h.01M14 14h.01"/><path d="M2 19h20"/>',
    i18n: {
      en: { name: 'Apam balik', tags: ['peanut pancake', 'ban chang kuih', 'martabak manis', 'pasar malam', 'dessert'] },
      'zh-CN': { name: '曼煎糕', tags: ['面煎粿', '花生煎饼', '夜市', '甜点'] },
    },
  },
  {
    slug: 'lemang',
    category: 'food',
    added: '2026-12-06',
    body: '<rect x="5.5" y="6" width="5" height="16" rx="1.5"/><rect x="13.5" y="4" width="5" height="18" rx="1.5"/><path d="M5.5 11.5h5M5.5 17h5M13.5 10h5M13.5 16h5"/><path d="M8 6c0-1.5.8-2.5 2-3M16 4c0-1 .5-1.7 1.5-2"/>',
    i18n: {
      en: { name: 'Lemang', tags: ['bamboo rice', 'glutinous rice', 'hari raya', 'gawai', 'rendang', 'malay food'] },
      'zh-CN': { name: '竹筒饭', tags: ['糯米', '开斋节', '丰收节', '仁当', '马来美食'] },
    },
  },
  {
    slug: 'ondeh-ondeh',
    category: 'food',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle cx="8.5" cy="15.5" r="3.5"/><circle cx="15.5" cy="15.5" r="3.5"/><circle cx="12" cy="9" r="3.5"/><path d="M2.5 20.5h19"/><path d="M11 8h.01M13 10h.01M7.5 14.5h.01M16.5 16h.01"/>',
    i18n: {
      en: { name: 'Ondeh-ondeh', tags: ['onde-onde', 'klepon', 'gula melaka', 'kuih', 'nyonya kuih', 'dessert'] },
      'zh-CN': { name: '椰丝球', tags: ['椰糖球', '娘惹糕', '马来糕', '甜点'] },
    },
  },
  {
    slug: 'mangosteen',
    category: 'food',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle cx="12" cy="14" r="7.5"/><path d="M7.5 9c1-1 2-1.2 3 0 .5-1.3 2.5-1.3 3 0 1-1.2 2-1 3 0"/><path d="M12 7.7V3.5"/>',
    i18n: {
      en: { name: 'Mangosteen', tags: ['manggis', 'queen of fruits', 'fruit', 'tropical fruit'] },
      'zh-CN': { name: '山竹', tags: ['果后', '水果', '热带水果'] },
    },
  },
  {
    slug: 'drink-bag',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M8.5 8h7l3 10.5a3 3 0 0 1-2.9 3.5H8.4a3 3 0 0 1-2.9-3.5z"/><path d="M8.5 8c1-.7 2.2-1 3.5-1s2.5.3 3.5 1"/><path d="M13 7 15.5 2"/><path d="M11 7c-2.5-.5-3-3-1-3.5"/><path d="M6.6 13h10.8"/>',
    i18n: {
      en: { name: 'Takeaway drink bag', tags: ['tapau', 'bungkus', 'ikat tepi', 'teh ais', 'kopi ais', 'takeaway'] },
      'zh-CN': { name: '袋装饮料', tags: ['打包', '外带', '冰茶', '冰咖啡', '绑袋'] },
    },
  },
  {
    slug: 'sugarcane-juice',
    category: 'drinks',
    added: '2026-12-06',
    body: '<path d="M3.5 8h9l-1.2 13.5H4.7z"/><path d="M4 12h8"/><path d="m8.5 8 1.5-5"/><path d="M16 4v18M19 4v18M16 9h3M16 15h3"/><path d="M17.5 4c.5-1.3 1.7-2 3-2"/>',
    i18n: {
      en: { name: 'Sugarcane juice', tags: ['air tebu', 'sugar cane', 'fresh juice', 'pasar malam', 'drink'] },
      'zh-CN': { name: '甘蔗水', tags: ['甘蔗汁', '鲜榨', '夜市', '饮料'] },
    },
  },
  {
    slug: 'lime-juice',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<path d="M6 8h12l-1.5 13.5h-9z"/><path d="m13.5 8 2-6"/><circle cx="7" cy="6.5" r="3"/><path d="M7 3.5v6M4 6.5h6"/><rect x="9.5" y="12.5" width="3" height="3" rx=".5"/>',
    i18n: {
      en: { name: 'Lime juice', tags: ['air limau', 'limau ais', 'calamansi', 'kat zai', 'iced drink', 'drink'] },
      'zh-CN': { name: '酸柑水', tags: ['桔子水', '酸柑', '冰饮', '饮料'] },
    },
  },
  {
    slug: 'bandung',
    category: 'drinks',
    added: '2026-12-06',
    motion: 'lift',
    body: '<path d="M7 5h10l-1.2 15.6a1.5 1.5 0 0 1-1.5 1.4H9.7a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M7.6 13c1.5.8 3 .8 4.4 0s2.9-.8 4.4 0"/><path d="m12.5 9 3-7"/><rect x="9" y="7.5" width="2.5" height="2.5" rx=".5"/>',
    i18n: {
      en: { name: 'Air bandung', tags: ['bandung', 'rose syrup', 'sirap', 'milk', 'iced drink', 'ramadan'] },
      'zh-CN': { name: '万隆水', tags: ['玫瑰露', '玫瑰糖浆', '冰饮', '斋月', '饮料'] },
    },
  },
  {
    slug: 'kellie-castle',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M4 22V6h5v16"/><path d="M4 6V4h1.67v1h1.66V4H9v2"/><path d="M9 22V12h11v10"/><path d="M9 12v-1.5h2.2v1h2.2v-1h2.2v1h2.2v-1H20V12"/><path d="M6.5 9v1.5M6.5 14v1.5"/><path d="M11.5 22v-3a1.5 1.5 0 0 1 3 0v3M17.5 15v-1"/><path d="M2 22h20"/>',
    i18n: {
      en: { name: 'Kellie\'s Castle', tags: ['kellie castle', 'batu gajah', 'ipoh', 'perak', 'ruins', 'heritage'] },
      'zh-CN': { name: '凯利古堡', tags: ['怡保', '华都牙也', '霹雳', '古堡', '古迹'] },
    },
  },
  {
    slug: 'mulu-pinnacles',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="m3 22 3.5-15 1 4 1.5-8 2 11 1-4 2 12"/><path d="m13 22 2.5-10 1 3 1.5-6 2.5 13"/><path d="M2 22h20"/>',
    i18n: {
      en: { name: 'Mulu Pinnacles', tags: ['gunung mulu', 'sarawak', 'limestone', 'unesco', 'national park', 'hiking'] },
      'zh-CN': { name: '姆禄尖峰', tags: ['姆禄山', '砂拉越', '石灰岩', '世界遗产', '国家公园'] },
    },
  },
  {
    slug: 'penang-hill',
    category: 'landmarks',
    added: '2026-12-06',
    body: '<path d="M2 21 22 9"/><g transform="rotate(-31 12 13)"><rect x="7" y="8.5" width="10" height="6" rx="1"/><rect x="8.5" y="10" width="2.5" height="2" rx=".4"/><rect x="13" y="10" width="2.5" height="2" rx=".4"/></g><path d="M2 22h20"/>',
    i18n: {
      en: { name: 'Penang Hill', tags: ['bukit bendera', 'funicular', 'hill railway', 'penang', 'george town'] },
      'zh-CN': { name: '升旗山', tags: ['缆车', '登山火车', '槟城', '乔治市'] },
    },
  },
  {
    slug: 'canopy-walk',
    category: 'landmarks',
    added: '2026-12-06',
    motion: 'sway',
    body: '<ellipse cx="5" cy="6" rx="3" ry="3.5"/><ellipse cx="19" cy="6" rx="3" ry="3.5"/><path d="M5 9.5V22M19 9.5V22"/><path d="M5 13c4 4 10 4 14 0"/><path d="M5 10c4 4 10 4 14 0"/><path d="M9 15.6v-3M12 16.6v-3M15 15.6v-3"/>',
    i18n: {
      en: { name: 'Taman Negara canopy walk', tags: ['taman negara', 'canopy walkway', 'rope bridge', 'rainforest', 'pahang', 'eco tourism'] },
      'zh-CN': { name: '国家公园树冠吊桥', tags: ['国家公园', '吊桥', '雨林', '彭亨', '生态旅游'] },
    },
  },
  {
    slug: 'chinese-temple',
    category: 'places',
    added: '2026-12-06',
    body: '<path d="M2.5 10c2.5 0 4-1.5 5-3.5h9c1 2 2.5 3.5 5 3.5z"/><path d="M6 6.5c0-1.5 1-2.5 2.5-2.5M18 6.5c0-1.5-1-2.5-2.5-2.5M8.5 4h7"/><path d="M5 10v12M19 10v12"/><path d="M9.5 22v-6h5v6"/><path d="M3 22h18"/>',
    i18n: {
      en: { name: 'Chinese temple', tags: ['tokong', 'temple', 'kuil cina', 'clan house', 'joss house', 'prayer'] },
      'zh-CN': { name: '华人庙宇', tags: ['神庙', '宗祠', '会馆', '拜神', '佛堂'] },
    },
  },
  {
    slug: 'church',
    category: 'places',
    added: '2026-12-06',
    body: '<path d="M6 22V11l6-5 6 5v11"/><path d="M12 6V2M10.5 3.5h3"/><path d="M10 22v-3.5a2 2 0 0 1 4 0V22"/><circle cx="12" cy="12" r="1.5"/><path d="M3 22h18"/>',
    i18n: {
      en: { name: 'Church', tags: ['gereja', 'christmas', 'wedding', 'christian', 'chapel', 'easter'] },
      'zh-CN': { name: '教堂', tags: ['圣诞', '婚礼', '基督教', '礼拜堂', '复活节'] },
    },
  },
  {
    slug: 'longhouse',
    category: 'places',
    added: '2026-12-06',
    body: '<path d="M2 10.5 5 6h14l3 4.5"/><path d="M3 10.5h18V15H3z"/><path d="M5 15v6M10 15v6M14 15v6M19 15v6"/><path d="M7.5 12.5V15M12 12.5V15M16.5 12.5V15"/><path d="m10.5 21 1.5-6"/>',
    i18n: {
      en: { name: 'Longhouse', tags: ['rumah panjang', 'sarawak', 'iban', 'dayak', 'gawai', 'borneo'] },
      'zh-CN': { name: '长屋', tags: ['砂拉越', '伊班', '达雅', '丰收节', '婆罗洲'] },
    },
  },
  {
    slug: 'gurdwara',
    category: 'places',
    added: '2026-12-06',
    body: '<path d="M3.5 22V2.5"/><path d="m3.5 3 4 2-4 2"/><path d="M6.5 22V12h14v10"/><path d="M9.5 12c0-3 3.5-4 3.5-7 0 3 3.5 4 3.5 7"/><path d="M13 5V3"/><path d="M11.5 22v-3a1.5 1.5 0 0 1 3 0v3"/><path d="M2 22h20"/>',
    i18n: {
      en: { name: 'Gurdwara', tags: ['sikh temple', 'vaisakhi', 'langar', 'punjabi', 'nishan sahib'] },
      'zh-CN': { name: '锡克庙', tags: ['锡克教', '锡克寺庙', '旁遮普', '丰收节'] },
    },
  },
  {
    slug: 'kopitiam',
    category: 'places',
    added: '2026-12-06',
    body: '<ellipse cx="12" cy="8" rx="8" ry="2.5"/><path d="M12 10.5V20M9 21h6"/><path d="M3 14h3.5M4.75 14v7M17.5 14H21M19.25 14v7"/>',
    i18n: {
      en: { name: 'Kopitiam', tags: ['coffee shop', 'kedai kopi', 'marble table', 'breakfast', 'old town', 'cafe'] },
      'zh-CN': { name: '茶室', tags: ['咖啡店', '咖啡馆', '云石桌', '早餐', '老街'] },
    },
  },
  {
    slug: 'trishaw',
    category: 'culture',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M3 14h7v-3.5"/><path d="M3 10a4 4 0 0 1 4-4h3v4.5"/><path d="M10 14l8 4M16 10l2 8M14.5 10h3M10 14h3l3-4"/>',
    i18n: {
      en: { name: 'Trishaw', tags: ['beca', 'rickshaw', 'melaka', 'penang', 'tourism', 'heritage'] },
      'zh-CN': { name: '三轮车', tags: ['人力车', '马六甲', '槟城', '旅游', '古迹'] },
    },
  },
  {
    slug: 'perahu',
    category: 'culture',
    added: '2026-12-06',
    motion: 'float',
    body: '<path d="M2 12c1 4 3 6 6 6h8c3 0 5-2 6-6-6 1.5-14 1.5-20 0z"/><path d="M12 13.5V3"/><path d="m12 4 6 8h-6"/><path d="M3 21.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
    i18n: {
      en: { name: 'Fishing boat', tags: ['perahu', 'sampan', 'bot', 'fishing village', 'kampung nelayan', 'terengganu'] },
      'zh-CN': { name: '渔船', tags: ['舢板', '小船', '渔村', '登嘉楼'] },
    },
  },
  {
    slug: 'keris',
    category: 'culture',
    added: '2026-12-06',
    body: '<path d="M10.5 9c-1 1.5 1 2.5 0 4s1 2.5 0 4l1 4.5M13 9c-1 1.5 1 2.5 0 4s1 2.5 0 4l-1.5 4.5"/><path d="M8.5 9c0-1 1-1.5 2-1.5h3.5c.7 0 1 .7 1 1.5z"/><path d="M11 7.5V5c0-1.5 1-2.5 2.5-2.5"/>',
    i18n: {
      en: { name: 'Keris', tags: ['kris', 'dagger', 'malay weapon', 'silat', 'royal', 'heritage'] },
      'zh-CN': { name: '格里斯剑', tags: ['马来短剑', '短剑', '马来武术', '皇室', '传统'] },
    },
  },
  {
    slug: 'sepak-takraw',
    category: 'culture',
    added: '2026-12-06',
    motion: 'bounce',
    body: '<circle cx="12" cy="12" r="9"/><path d="m12 9 2.6 1.5v3L12 15l-2.6-1.5v-3z"/><path d="M12 9V3M14.6 10.5l5.2-3M14.6 13.5l5.2 3M12 15v6M9.4 13.5l-5.2 3M9.4 10.5l-5.2-3"/>',
    i18n: {
      en: { name: 'Sepak takraw', tags: ['takraw ball', 'rattan ball', 'kick volleyball', 'sukan', 'sport'] },
      'zh-CN': { name: '藤球', tags: ['藤编球', '体育', '运动', '球类'] },
    },
  },
  {
    slug: 'sape',
    category: 'culture',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<g transform="rotate(30 12 12)"><path d="M9.5 22c-1.3-4-1.3-9 0-12.5h5c1.3 3.5 1.3 8.5 0 12.5z"/><path d="M10.8 9.5V3.5h2.4v6"/><path d="M10.8 3.5c0-1 2.4-1.5 2.4 0"/><path d="M11.4 20V6M12.6 20V6"/></g>',
    i18n: {
      en: { name: 'Sape', tags: ['sapeh', 'sarawak', 'orang ulu', 'lute', 'music', 'borneo'] },
      'zh-CN': { name: '沙贝琴', tags: ['砂拉越', '乌鲁族', '弦乐器', '音乐', '婆罗洲'] },
    },
  },
  {
    slug: 'mahjong',
    category: 'culture',
    added: '2026-12-06',
    motion: 'flip',
    body: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 18h12"/><circle cx="12" cy="10.5" r="3.5"/><circle cx="12" cy="10.5" r="1.2"/>',
    i18n: {
      en: { name: 'Mahjong tile', tags: ['mahjong', 'mah-jong', 'chinese new year', 'game', 'tiles', 'family'] },
      'zh-CN': { name: '麻将', tags: ['麻雀', '麻将牌', '过年', '游戏', '打牌'] },
    },
  },
  {
    slug: 'rafflesia',
    category: 'nature',
    added: '2026-12-06',
    motion: 'pop',
    body: '<path d="M9.53 8.60C5.32 2.64 18.68 2.64 14.47 8.60C18.84 2.75 22.97 15.46 15.99 13.30C22.91 15.64 12.10 23.50 12.00 16.20C11.90 23.50 1.09 15.64 8.01 13.30C1.03 15.46 5.16 2.75 9.53 8.60z"/><circle cx="12" cy="12" r="2.6"/><path d="M12.00 5.00h.01M18.66 9.84h.01M16.11 17.66h.01M7.89 17.66h.01M5.34 9.84h.01"/>',
    i18n: {
      en: { name: 'Rafflesia', tags: ['bunga pakma', 'largest flower', 'corpse flower', 'sabah', 'rainforest'] },
      'zh-CN': { name: '大王花', tags: ['莱佛士花', '巨花', '沙巴', '雨林'] },
    },
  },
  {
    slug: 'hornbill',
    category: 'nature',
    added: '2026-12-06',
    motion: 'tilt',
    body: '<path d="M14.5 7.5c3-1.5 6 0 6.5 3.5.4 3-.5 6-.5 11"/><path d="M14.5 12.5c0 3 .5 6 0 9.5"/><path d="M14.5 7.5C10.5 8 6.5 10 3 14c4-.8 8-1.3 11.5-1.5"/><path d="M14 7.6c-1-1.8-3.5-2.5-6.5-2 1.5 1 2.8 2 3.3 3.1"/><circle cx="16.8" cy="9.6" r=".7"/>',
    i18n: {
      en: { name: 'Hornbill', tags: ['kenyalang', 'sarawak', 'land of the hornbills', 'bird', 'rainforest', 'borneo'] },
      'zh-CN': { name: '犀鸟', tags: ['砂拉越', '犀鸟之乡', '鸟', '雨林', '婆罗洲'] },
    },
  },
  {
    slug: 'pitcher-plant',
    category: 'nature',
    added: '2026-12-06',
    motion: 'lift',
    body: '<path d="M9 9c-1.5 3-3 7-1.5 10.5 1 2 8 2 9 0C18 16 16.5 12 15 9"/><ellipse cx="12" cy="9" rx="3" ry="1.2"/><path class="m" d="M13.5 8C14 5.5 16.5 4 19.5 4.5 18.5 6.5 16.5 7.8 13.5 8z"/><path d="M9.3 10C7 9 5 7 4.5 3.5"/>',
    i18n: {
      en: { name: 'Pitcher plant', tags: ['nepenthes', 'periuk kera', 'carnivorous plant', 'borneo', 'rainforest'] },
      'zh-CN': { name: '猪笼草', tags: ['食虫植物', '婆罗洲', '雨林', '植物'] },
    },
  },
  {
    slug: 'sea-turtle',
    category: 'nature',
    added: '2026-12-06',
    motion: 'wiggle',
    body: '<ellipse cx="12" cy="12.5" rx="5" ry="6.5"/><circle cx="12" cy="3.8" r="1.8"/><path d="M7.5 9.5C5.5 8.5 3.5 8.5 2 9.5c1 1.5 3 2 5.2 1.8M16.5 9.5c2-1 4-1 5.5 0-1 1.5-3 2-5.2 1.8M8.5 17c-1.5 1-2 2.5-2 4 1.5-.5 2.5-1.5 3-3M15.5 17c1.5 1 2 2.5 2 4-1.5-.5-2.5-1.5-3-3"/><path d="m12 10 2 1.5v2.5L12 15.5 10 14v-2.5z"/>',
    i18n: {
      en: { name: 'Sea turtle', tags: ['penyu', 'turtle', 'terengganu', 'redang', 'ocean', 'diving'] },
      'zh-CN': { name: '海龟', tags: ['乌龟', '登嘉楼', '热浪岛', '海洋', '潜水'] },
    },
  },
  {
    slug: 'rubber-tree',
    category: 'nature',
    added: '2026-12-06',
    motion: 'sway',
    body: '<path d="M7 9a3.5 3.5 0 0 1 1-6.5 4 4 0 0 1 8 0A3.5 3.5 0 0 1 17 9z"/><path d="m10.5 9-.5 13M13.5 9l.5 13"/><path d="m10.3 14 3.4-2M10.2 16.5l3.6-2"/><path d="M14 18h3v1.5a1.5 1.5 0 0 1-3 0"/><path d="M8 22h8"/>',
    i18n: {
      en: { name: 'Rubber tree', tags: ['pokok getah', 'latex', 'rubber tapping', 'estate', 'plantation', 'kampung'] },
      'zh-CN': { name: '橡胶树', tags: ['割胶', '胶园', '园丘', '胶汁', '乡村'] },
    },
  },
]

/** A standalone SVG file for one icon, ready to paste or save. */
export const iconSvg = (icon: RegionalIcon, strokeWidth = 1.5) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${clean(icon)}</svg>`

/** Body without the motion markers. */
const clean = (icon: RegionalIcon) => icon.body.replace(/ class="m"/g, '').replace(/<g>(.*?)<\/g>/g, '$1')

/** On-screen markup: keeps the motion part, names the motion for CSS, and adds pathLength="1" so every stroke draws in
 *  the same time. Copy, download and JSX use iconSvg, so they stay clean. */
export const iconDisplay = (icon: RegionalIcon) =>
  `<svg data-motion="${icon.motion ?? 'draw'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icon.body.replace(/<(path|rect|circle|ellipse|line|polyline|polygon)\b/g, '$& pathLength="1"')}</svg>`

export const getIcon = (slug: string) => icons.find((i) => i.slug === slug)

/** Served path of the icon's standalone file (app/icons/[file]/route.ts). */
export const iconFile = (icon: RegionalIcon) => `/icons/${icon.slug}.svg`

const pascal = (slug: string) => slug.replace(/(?:^|-)(\w)/g, (_, c: string) => c.toUpperCase())

/** A React component for one icon. The body only uses attributes that are already valid JSX. */
export const iconJsx = (icon: RegionalIcon) => `export function ${pascal(icon.slug)}Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      ${clean(icon).replace(/></g, '>\n      <')}
    </svg>
  )
}`
