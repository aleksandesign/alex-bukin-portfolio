const fs = require('node:fs');
const path = require('node:path');
const { createElement: h } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { PublicationRow } = require('./ui.cjs');

const publications = [
  {
    cover: 'design-lead',
    source: 'Vc.ru | Статья',
    title: 'Теперь вы — дизайн-лид. Как выжить и начать перформить',
    href: 'https://vc.ru/design/1558154-teper-vy-dizain-lid-kak-vyzhit-i-nachat-performit',
  },
  {
    cover: 'design-scale',
    source: 'Хабр | Статья для официального аккаунта Магнит',
    title: 'Дизайн в масштабе: как мы ускорили работу, связав макеты и оргструктуру',
    href: 'https://habr.com/ru/companies/magnit/articles/893130/',
  },
  {
    cover: 'ux-marathon',
    source: 'UX-марафон | Выступление на конференции',
    title: 'Менеджер+Дизайнер: как получить максимум эффективности',
    href: 'https://ux-marafon.ru/speakers/speaker?id=180',
  },
  {
    cover: 'promo-codes',
    source: 'Vc.ru | Статья для официального аккаунта Магнит',
    title: 'Как мы переосмыслили механику промокодов и увеличили конверсию в заказ',
    href: 'https://vc.ru/marketing/2914735-pereosmyslenie-mehaniki-promokodov-v-prilozhenii-magnit',
  },
  {
    cover: 'portfolio',
    background: 'promo-codes',
    source: 'Dsgners.ru | Статья',
    title: 'Портфолио как магнит — как привлечь внимание с помощью классных кейсов',
    href: 'https://dsgners.ru/mgntdsgn/13901-portfolio-kak-magnit-kak-privlech-vnimanie-rabotodatelya-s-pomoschyu-klassnyih-keysov',
  },
  {
    cover: 'ai-stream',
    source: 'YouTube | Совместный эфир с Юлей Урасовой про AI',
    title: 'Зачем работать с памятью вместо чата и как обучать ИИ-агента',
    href: 'https://youtu.be/iwOACh9R0HU?si=yfSg6HrX_kcjyTft',
  },
];

const pagePath = path.join(__dirname, '../index.html');
const page = fs.readFileSync(pagePath, 'utf8');
const start = '          <!-- Publications: npm run build:publications in design-system -->\n';
const end = '          <!-- End publications -->';
const startIndex = page.indexOf(start);
const endIndex = page.indexOf(end, startIndex + start.length);

if (startIndex < 0 || endIndex < 0) {
  throw new Error('Publications markers are missing from index.html');
}

const rows = publications.map(publication => {
  const sources = ['background', 'cover'].filter(key => publication[key]).map(key => ({
    name: publication[key],
    src: `assets/publications/list/${publication[key]}.png`,
  }));

  const row = renderToStaticMarkup(h(PublicationRow, { ...publication, images: sources }));
  return `          ${row}`;
}).join('\n');

fs.writeFileSync(pagePath, page.slice(0, startIndex + start.length) + rows + '\n' + page.slice(endIndex));
