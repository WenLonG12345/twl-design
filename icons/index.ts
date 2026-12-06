import type { Locale } from '@/lib/i18n'

/** Text that changes with the locale. `tags` are extra search words (other names, festivals, dishes). */
export type IconCopy = { name: string; tags: string[] }

export type Motion =
  | 'draw' | 'swing' | 'sway' | 'bounce' | 'pop' | 'spin' | 'wiggle' | 'shake'
  | 'beat' | 'tilt' | 'lift' | 'rise' | 'flicker' | 'float' | 'flip'

export type RegionalIcon = {
  slug: string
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
    added: '2026-12-06',
    motion: 'swing',
    body: '<path d="M4 21V4h16v17"/><path d="M2.5 4h19"/><path d="M12 4v3"/><g class="m"><circle cx="12" cy="13" r="6"/><circle cx="12" cy="13" r="2"/></g>',
    i18n: {
      en: { name: 'Gong', tags: ['chinese gong', 'lion dance', 'grand opening', 'music', 'percussion', 'chinese new year'] },
      'zh-CN': { name: '锣', tags: ['铜锣', '舞狮', '开张', '音乐', '春节'] },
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
