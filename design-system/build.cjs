const fs = require('node:fs');
const path = require('node:path');
const { createElement: h } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { Button, Avatar, Navigation, CaseCard, PublicationCard, LinkTile, Metrics, ExperienceTable } = require('./ui.cjs');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const theme = read('../tokens.tailwind.css');
if (!theme.includes('@theme static {')) throw Error('Expected the portfolio Tailwind v4 theme');
// Browsers require a selector for custom properties. Keep values in the shared theme.
const variables = theme.replace('@theme static {', ':root {');
const sections = [['Карточки', '#cards'], ['CV', '#cv'], ['Метрики', '#metrics']];
const publications = [
  ['Теперь вы — дизайн-лид. Как выжить и начать перформить', 'Статья, Vc.ru', 'https://vc.ru/design/1558154-teper-vy-dizain-lid-kak-vyzhit-i-nachat-performit'],
  ['Менеджер+Дизайнер: как получить максимум эффективности', 'Видео, «UX-марафон»', 'https://ux-marafon.ru/speakers/speaker?id=180']
];
const doc = h('html', { lang:'ru' },
  h('head', null, h('meta', { charSet:'utf-8' }), h('meta', { name:'viewport', content:'width=device-width, initial-scale=1' }),
    h('title', null, 'Компоненты портфолио · Александр Букин'), h('style', { dangerouslySetInnerHTML: { __html: variables } }), h('link', { rel:'stylesheet', href:'styles.css' })),
  h('body', null, h('main', null,
    h(Navigation, { home:'../index.html', items:sections }),
    h('header', null, h('h1', null, 'Компоненты', h('br'), 'портфолио'), h('div', { className:'identity' },
      h(Avatar, { src:'../favicon.svg', alt:'Знак Александра Букина' }), h(Avatar, { src:'../assets/hero/photo.jpg', alt:'Александр Букин' }))),
    h('section', { id:'cards' }, h('h2', null, 'Карточка кейса'), h(CaseCard, { href:'../cases/case1.html', image:'../assets/cases/case-1.png', meta:'Magnit Omni · 2025', title:'Запуски форматов в Магните: как в этом помогли процессы и найм' })),
    h('section', null, h('h2', null, 'Публикации'), h('div', { className:'publications' }, publications.map(([title,source,href], i) =>
      h(PublicationCard, { key:href, title, source, href, image:'../assets/publications/pub-'+(i+1)+'.png', mobileImage:'../assets/publications/mobile/pub-'+(i+1)+'.png' })))),
    h('section', { id:'cv' }, h('div', { className:'heading' }, h('h2', null, 'CV'), h(Button, { as:'a', href:'../cv/Alexander-Bukin-CV.pdf', download:true }, 'Скачать PDF')),
      h(ExperienceTable, { rows:[['2022–2026','Magnit Omni','Design Lead','4 года'],['2021–2022','Biodata App','Principle Designer','1 год']] })),
    h('section', { id:'metrics' }, h('h2', null, 'Метрики'), h('div', { className:'metrics' },
      h(Metrics, { tone:'pink', items:[['Средний чек', '+31%']] }), h(Metrics, { items:[['CES', '×60']] }))),
    h('section', null, h('h2', null, 'Ссылки'), h('div', { className:'links' },
      h(LinkTile, { label:'Behance', href:'https://www.behance.net/bagd', icon:'../assets/links/behance.svg' }),
      h(LinkTile, { label:'Dribbble', href:'https://dribbble.com/BAGD', icon:'../assets/links/dribbble.svg' })))) ,
    h('script', { dangerouslySetInnerHTML: { __html: `
      const menu = document.querySelector('.menu');
      menu.addEventListener('click', event => {
        if (event.target.closest('a')) menu.open = false;
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.open) {
          menu.open = false;
          menu.querySelector('summary').focus();
        }
      });
    ` } })));
fs.writeFileSync(path.join(__dirname, 'index.html'), '<!doctype html>\n'+renderToStaticMarkup(doc)+'\n');
