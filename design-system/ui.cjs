// Adapted from the shadcn/ui Button, Card, Avatar and Table composition patterns.
// https://ui.shadcn.com/docs/components
const { createElement: h } = require('react');

function Button({ as = 'button', variant = 'action', children, ...props }) {
  return h(as, { ...(as === 'button' && { type: 'button' }), ...props, 'data-slot': 'button', 'data-variant': variant }, children);
}
function Card({ as = 'article', variant, children, ...props }) {
  return h(as, { ...props, 'data-slot': 'card', 'data-variant': variant }, children);
}
function CardTitle({ children }) {
  return h('h3', { 'data-slot': 'card-title' }, children);
}
function Avatar({ src, alt }) {
  return h('span', { 'data-slot': 'avatar' }, h('img', { src, alt }));
}
function Navigation({ home, items }) {
  const links = items.map(([name, href]) => h(Button, { key: href, as: 'a', variant: 'nav', href }, name));
  return h('nav', { 'aria-label': 'Навигация витрины' },
    h(Button, { as: 'a', variant: 'nav', href: home }, 'Александр Букин'),
    h('div', { className: 'nav-links' }, links),
    h('details', { className: 'menu' }, h('summary', null, 'Меню'), h('div', null, links)));
}
function CaseCard({ title, meta, href, image }) {
  return h(Card, { as: 'a', variant: 'case', href },
    h('div', { 'data-slot': 'card-content' }, h('p', { className: 'meta' }, meta),
      h(CardTitle, null, title), h(Button, { as: 'span' }, 'Подробнее')),
    h('img', { className: 'cover', src: image, alt: '' }));
}
function PublicationCard({ title, source, image, mobileImage, href }) {
  return h(Card, { as: 'a', variant: 'publication', href },
    h('picture', null, mobileImage && h('source', { media: '(max-width: 600px)', srcSet: mobileImage }), h('img', { src: image, alt: '' })),
    h('div', { 'data-slot': 'card-content' }, h(CardTitle, null, title), h('p', { className: 'meta' }, source)));
}
function PublicationRow({ title, source, images, href }) {
  return h('li', null,
    h(Card, { as: 'a', variant: 'publication-row', className: 'publication-row', href, target: '_blank', rel: 'noopener' },
      h('div', { className: 'publication-row__cover' }, images.map(({ name, src }) =>
        h('img', { key: name, className: `publication-row__image--${name}`, src, alt: '', loading: 'lazy', decoding: 'async' }))),
      h('div', { 'data-slot': 'card-content', className: 'publication-row__content' },
        h('p', { className: 'publication-row__source muted' }, source),
        h(CardTitle, null, title))));
}
function LinkTile({ label, href, icon }) {
  return h(Card, { as: 'a', variant: 'link', href }, h('img', { src: icon, alt: '' }), h('span', null, label));
}
function Metrics({ tone = 'green', items }) {
  return h(Card, { as: 'dl', variant: 'metrics', 'data-tone': tone },
    items.map(([label, value]) => h('div', { key: label }, h('dt', null, label), h('dd', null, value))));
}
function ExperienceTable({ rows }) {
  return h(Card, { as: 'div', variant: 'cv' }, h('table', { 'data-slot': 'table', 'aria-label': 'Опыт работы' },
    h('thead', null, h('tr', null, ['Период','Компания','Роль','Срок'].map(t => h('th', { key: t, scope: 'col' }, t)))),
    h('tbody', null, rows.map(row => h('tr', { key: row[0] }, row.map((cell, i) => h('td', { key: i }, cell)))))));
}
module.exports = { Button, Card, CardTitle, Avatar, Navigation, CaseCard, PublicationCard, PublicationRow, LinkTile, Metrics, ExperienceTable };
