import { visit } from 'unist-util-visit';

// Custom writing blocks for articles. See WRITING-GUIDE.md for the syntax.
//
//   :::annotated{src="/images/post/shot.png" caption="Cart screen" pins="80,40;10,60"}
//   1. First note
//   2. Second note
//   :::
//
//   ::compare{before="/images/a.png" after="/images/b.png"}
//
//   :::improvement
//   Your proposal...
//   :::
//
//   :::insight
//   A key takeaway...
//   :::

const el = (tagName, className, children = [], extra = {}) => ({
  type: 'element',
  tagName,
  properties: { className: className ? [className] : undefined, ...extra },
  children,
});
const txt = (value) => ({ type: 'text', value });

function defaultPins(n) {
  const pins = [];
  for (let i = 0; i < n; i++) {
    const y = n === 1 ? 50 : 20 + (65 * i) / (n - 1);
    pins.push([i % 2 === 0 ? 92 : 8, Math.round(y)]);
  }
  return pins;
}

function parsePins(str, n) {
  if (!str) return defaultPins(n);
  const parsed = str
    .split(';')
    .map((p) => p.split(',').map((v) => parseFloat(v.trim())))
    .filter((p) => p.length === 2 && p.every((v) => !Number.isNaN(v)));
  const fallback = defaultPins(n);
  return Array.from({ length: n }, (_, i) => parsed[i] || fallback[i]);
}

function wrap(hName, className, children, props = {}) {
  return {
    type: 'blockWrap',
    data: { hName, hProperties: { className: [className], ...props } },
    children,
  };
}

function rawHast(hName, className, hChildren, props = {}) {
  return {
    type: 'blockRaw',
    data: { hName, hProperties: { className: [className], ...props }, hChildren },
  };
}

export default function remarkBlocks(options = {}) {
  const base = (options.base || '').replace(/\/$/, '');
  // Images written as /images/... get the site's base path added automatically
  const fix = (src) =>
    src && base && src.startsWith('/') && !src.startsWith(base + '/') ? base + src : src;
  return (tree) => {
    visit(tree, (node, index, parent) => {
      // Leave stray ":word" text alone (e.g. "ratio 3:x")
      if (node.type === 'textDirective') {
        parent.children[index] = { type: 'text', value: ':' + node.name + (node.children?.map((c) => c.value || '').join('') ? '[' + node.children.map((c) => c.value || '').join('') + ']' : '') };
        return;
      }

      // A paragraph that is only an image becomes a figure with a caption (from the title or alt)
      if (
        node.type === 'paragraph' &&
        node.children.length === 1 &&
        node.children[0].type === 'image'
      ) {
        const img = node.children[0];
        const cap = img.title || '';
        parent.children[index] = rawHast('figure', 'shot', [
          { type: 'element', tagName: 'img', properties: { src: fix(img.url), alt: img.alt || cap, loading: 'lazy' }, children: [] },
          ...(cap ? [el('figcaption', null, [txt(cap)])] : []),
        ]);
        return;
      }

      if (node.type !== 'containerDirective' && node.type !== 'leafDirective') return;
      const a = node.attributes || {};

      if (node.name === 'annotated') {
        const list = node.children.find((c) => c.type === 'list');
        const items = list ? list.children : [];
        const pins = parsePins(a.pins, items.length);
        const phoneKids = [
          { type: 'element', tagName: 'img', properties: { src: fix(a.src), alt: a.alt || a.caption || 'Screenshot', loading: 'lazy' }, children: [] },
          ...pins.map(([x, y], i) =>
            el('span', 'pin', [txt(String(i + 1))], { style: `left:${x}%;top:${y}%`, ariaHidden: 'true' })
          ),
        ];
        const frame = a.frame === 'none' ? 'frame-none' : a.frame === 'desktop' ? 'frame-desktop' : 'frame-phone';
        const children = [
          wrap('div', 'annotated-body', [
            rawHast('div', 'device ' + frame, phoneKids),
            ...(list ? [{ ...list, ordered: true, data: { hProperties: { className: ['notes'] } } }] : []),
          ]),
        ];
        if (a.caption) children.push(rawHast('figcaption', 'cap', [txt(a.caption)]));
        parent.children[index] = wrap('figure', 'annotated', children);
        return;
      }

      if (node.name === 'compare') {
        const side = (src, label, cls) =>
          el('figure', cls, [
            { type: 'element', tagName: 'img', properties: { src: fix(src), alt: label, loading: 'lazy' }, children: [] },
            el('figcaption', null, [txt(label)]),
          ]);
        parent.children[index] = rawHast('div', 'compare', [
          side(a.before, a.beforeLabel || 'Before', 'before'),
          side(a.after, a.afterLabel || 'After', 'after'),
        ]);
        return;
      }

      if (node.name === 'improvement' || node.name === 'insight') {
        const label = a.label || (node.name === 'improvement' ? 'My improvement' : 'Key insight');
        parent.children[index] = wrap('aside', 'callout callout-' + node.name, [
          rawHast('div', 'callout-label', [txt(label)]),
          ...node.children,
        ]);
        return;
      }
    });
  };
}
