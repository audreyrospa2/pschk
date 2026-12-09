export const locales = ['zh-hk', 'zh-cn', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'zh-hk';

export const htmlLang: Record<Locale, string> = { 'zh-hk': 'zh-HK', 'zh-cn': 'zh-CN', en: 'en' };
export const dateLocale: Record<Locale, string> = { 'zh-hk': 'zh-HK', 'zh-cn': 'zh-CN', en: 'en-GB' };
export const langLabel: Record<Locale, string> = { 'zh-hk': '繁', 'zh-cn': '简', en: 'EN' };
export const langName: Record<Locale, string> = { 'zh-hk': '繁體中文', 'zh-cn': '简体中文', en: 'English' };

// Flip `ready` to true when you build each page (src/pages/[lang]/<slug>.astro).
export const pages = [
  { key: 'home', slug: '', ready: true },
  { key: 'about', slug: 'about', ready: false },
  { key: 'classes', slug: 'classes', ready: false },
  { key: 'coaches', slug: 'coaches', ready: false },
  { key: 'competitions', slug: 'competitions', ready: false },
] as const;

export const ui = {
  'zh-hk': {
    siteName: '太平洋游泳會',
    nav: { home: '首頁', about: '關於我們', classes: '泳班資訊', coaches: '教練資訊', competitions: '比賽活動' },
    soon: '即將推出', menu: '選單', fax: '傳真號碼', close: '關閉', prev: '上一則', next: '下一則',
    scrollPrev: '向左', scrollNext: '向右', notFound: '找不到頁面', backHome: '返回首頁', langMenu: '語言',
    tags: { achievement: '泳會成就', notice: '通告', event: '活動' }, seeAll: '查看全部',
  },
  'zh-cn': {
    siteName: '太平洋游泳会',
    nav: { home: '首页', about: '关于我们', classes: '泳班资讯', coaches: '教练资讯', competitions: '比赛活动' },
    soon: '即将推出', menu: '菜单', fax: '传真号码', close: '关闭', prev: '上一则', next: '下一则',
    scrollPrev: '向左', scrollNext: '向右', notFound: '找不到页面', backHome: '返回首页', langMenu: '语言',
    tags: { achievement: '泳会成就', notice: '通告', event: '活动' }, seeAll: '查看全部',
  },
  en: {
    siteName: 'Pacific Swimming Club',
    nav: { home: 'Home', about: 'About Us', classes: 'Classes', coaches: 'Coaches', competitions: 'Competitions' },
    soon: 'Coming soon', menu: 'Menu', fax: 'Fax', close: 'Close', prev: 'Previous', next: 'Next',
    scrollPrev: 'Scroll left', scrollNext: 'Scroll right', notFound: 'Page not found', backHome: 'Back to home', langMenu: 'Language',
    tags: { achievement: 'Achievement', notice: 'Notice', event: 'Event' }, seeAll: 'See all',
  },
} as const;
