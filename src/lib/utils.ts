// Turns "Why Instamart's *cart nudges* work" into HTML with the
// *starred* words shown in lavender italics.
export function titleHtml(title: string): string {
  const esc = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return esc.replace(/\*(.+?)\*/g, '<em>$1</em>');
}

export function plainTitle(title: string): string {
  return title.replace(/\*/g, '');
}

export const typeLabel: Record<string, string> = {
  teardown: 'Teardown',
  improvement: 'Improvement',
  review: 'Review',
};

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}

export const url = (path: string) =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')).replace(/\/+/g, '/');
