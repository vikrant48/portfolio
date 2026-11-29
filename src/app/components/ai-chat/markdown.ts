// Minimal, safe Markdown → HTML for chat replies.
// Input is HTML-escaped first, so the only tags in the output are the ones produced here:
// p, br, strong, em, code, a, ul, ol, li. Angular's [innerHTML] sanitizer runs on top of this.

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function inline(text: string): string {
  const slots: string[] = [];
  const keep = (html: string) => `\u0000${slots.push(html) - 1}\u0000`;
  const anchor = (href: string, label: string) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

  let out = escapeHtml(text)
    .replace(/`([^`]+)`/g, (_, c) => keep(`<code>${c}</code>`))
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, href) => keep(anchor(href, label)))
    .replace(/https?:\/\/[^\s<]*[^\s<.,;:!?)\]'"]/g, url => keep(anchor(url, url)))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, '$1<em>$2</em>');

  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
}

export function renderMarkdown(src: string): string {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const lists: { indent: number; tag: 'ul' | 'ol' }[] = [];
  let para: string[] = [];
  let html = '';

  const flushPara = () => {
    if (para.length) html += `<p>${para.join('<br>')}</p>`;
    para = [];
  };
  const closeLists = (above = -1) => {
    while (lists.length && lists[lists.length - 1].indent > above) {
      html += `</li></${lists.pop()!.tag}>`;
    }
  };

  for (const raw of lines) {
    const line = raw.replace(/\t/g, '    ');

    if (!line.trim()) {
      flushPara();
      continue;
    }

    const heading = line.match(/^\s*#{1,6}\s+(.*)$/);
    if (heading) {
      flushPara();
      closeLists();
      html += `<p><strong>${inline(heading[1])}</strong></p>`;
      continue;
    }

    const item = line.match(/^(\s*)([*+-]|\d+[.)])\s+(.*)$/);
    if (item) {
      flushPara();
      const indent = item[1].length;
      const tag = /\d/.test(item[2]) ? 'ol' : 'ul';
      closeLists(indent);
      // Same level but bullets switched to numbers (or back): start a new list.
      if (lists.length && lists[lists.length - 1].indent === indent && lists[lists.length - 1].tag !== tag) {
        html += `</li></${lists.pop()!.tag}>`;
      }
      const top = lists[lists.length - 1];
      if (top && top.indent === indent) {
        html += `</li><li>${inline(item[3])}`;
      } else {
        html += `<${tag}><li>${inline(item[3])}`;
        lists.push({ indent, tag });
      }
      continue;
    }

    // Indented text right after a list item continues that item.
    if (lists.length && /^\s{2,}/.test(line)) {
      html += `<br>${inline(line.trim())}`;
      continue;
    }

    closeLists();
    para.push(inline(line.trim()));
  }

  flushPara();
  closeLists();
  return html;
}
