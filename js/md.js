// Markdown (text/markdown, as forma's apps take it: CommonMark's blocks and inlines with GFM's tables,
// strikethrough and autolinks; no raw HTML) into DOM nodes. Everything is made with createElement and
// text nodes, never innerHTML, so nothing a user wrote becomes markup. Links: http, https and mailto
// only; images: only the report's own attachments (attachment:name), through opts.image(name, alt).
'use strict';

const MD = (() => {
  const safeHref = (u) => /^(https?:\/\/|mailto:)/i.test(u) ? u : null;

  function inline(src, opts) {
    const out = document.createDocumentFragment();
    let i = 0, text = '';
    const flush = () => { if (text) { out.append(document.createTextNode(text)); text = ''; } };
    const wrap = (tag, inner) => { const e = document.createElement(tag); e.append(inline(inner, opts)); return e; };
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if (rest[0] === '\\' && /^[\\`*_{}\[\]()#+\-.!~|<>]/.test(rest[1] || '')) { text += rest[1]; i += 2; continue; }
      if (rest[0] === '\\' && rest[1] === '\n') { flush(); out.append(document.createElement('br')); i += 2; continue; }
      if ((m = /^ {2,}\n/.exec(rest))) { flush(); out.append(document.createElement('br')); i += m[0].length; continue; }
      if ((m = /^(`+)([\s\S]*?[^`])\1(?!`)/.exec(rest))) { flush(); const c = document.createElement('code'); c.textContent = m[2].replace(/^ (.*) $/, '$1'); out.append(c); i += m[0].length; continue; }
      if ((m = /^!\[([^\]]*)\]\(\s*attachment:([A-Za-z0-9._-]+)\s*\)/.exec(rest))) {
        flush();
        const node = opts.image ? opts.image(m[2], m[1]) : null;
        out.append(node || document.createTextNode('[' + (m[1] || m[2]) + ']'));
        i += m[0].length; continue;
      }
      if ((m = /^!\[([^\]]*)\]\(([^)]*)\)/.exec(rest))) { text += '[image not shown: ' + (m[1] || 'remote') + ']'; i += m[0].length; continue; }
      if ((m = /^\[([^\]]+)\]\(\s*<?((?:[^()\s<>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\s*\)/.exec(rest))) {
        flush();
        const href = safeHref(m[2]);
        if (href) { const a = wrap('a', m[1]); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow'; out.append(a); }
        else out.append(inline(m[1], opts));
        i += m[0].length; continue;
      }
      if ((m = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/.exec(rest)) || (m = /^((?:https?:\/\/)[^\s<]*[^\s<.,:;"')\]!?])/.exec(rest))) {
        if (m[0][0] === '<' || !/[\w]$/.test(text)) {
          flush();
          const a = document.createElement('a'); a.textContent = m[1]; a.href = m[1]; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow';
          out.append(a); i += m[0].length; continue;
        }
      }
      if ((m = /^(\*\*|__)(?=\S)([\s\S]*?\S)\1/.exec(rest))) { flush(); out.append(wrap('strong', m[2])); i += m[0].length; continue; }
      if ((m = /^~~(?=\S)([\s\S]*?\S)~~/.exec(rest))) { flush(); out.append(wrap('del', m[1])); i += m[0].length; continue; }
      if ((m = /^(\*|_)(?=\S)([\s\S]*?\S)\1(?![\w])/.exec(rest)) && (m[1] === '*' || !/\w$/.test(text))) { flush(); out.append(wrap('em', m[2])); i += m[0].length; continue; }
      text += rest[0]; i++;
    }
    flush();
    return out;
  }

  const isTableSep = (l) => /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(l) && l.includes('-');
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
  const listItem = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;

  function blocks(lines, opts) {
    const out = document.createDocumentFragment();
    let i = 0;
    while (i < lines.length) {
      const l = lines[i];
      let m;
      if (!l.trim()) { i++; continue; }
      if ((m = /^\s*(```+|~~~+)\s*([\w+-]*)\s*$/.exec(l))) {
        const fence = m[1], body = [];
        for (i++; i < lines.length && !lines[i].trim().startsWith(fence); i++) body.push(lines[i]);
        i++;
        const pre = document.createElement('pre'), code = document.createElement('code');
        code.textContent = body.join('\n'); pre.append(code); out.append(pre); continue;
      }
      if ((m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l))) {
        const h = document.createElement('h' + Math.min(6, m[1].length + 2)); h.append(inline(m[2], opts)); out.append(h); i++; continue;
      }
      if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l)) { out.append(document.createElement('hr')); i++; continue; }
      if (/^\s{0,3}>/.test(l)) {
        const body = [];
        for (; i < lines.length && /^\s{0,3}>/.test(lines[i]); i++) body.push(lines[i].replace(/^\s{0,3}>\s?/, ''));
        const q = document.createElement('blockquote'); q.append(blocks(body, opts)); out.append(q); continue;
      }
      if (l.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const t = document.createElement('table'), head = cells(l);
        const tr = document.createElement('tr');
        head.forEach((c) => { const th = document.createElement('th'); th.append(inline(c, opts)); tr.append(th); });
        const thead = document.createElement('thead'); thead.append(tr); t.append(thead);
        const tbody = document.createElement('tbody');
        for (i += 2; i < lines.length && lines[i].includes('|') && lines[i].trim(); i++) {
          const r = document.createElement('tr');
          cells(lines[i]).slice(0, head.length).forEach((c) => { const td = document.createElement('td'); td.append(inline(c, opts)); r.append(td); });
          tbody.append(r);
        }
        t.append(tbody); out.append(t); continue;
      }
      if ((m = listItem.exec(l))) {
        const ordered = /\d/.test(m[2]), list = document.createElement(ordered ? 'ol' : 'ul');
        if (ordered && parseInt(m[2], 10) !== 1) list.start = parseInt(m[2], 10);
        const indent = m[1].length;
        while (i < lines.length) {
          const im = listItem.exec(lines[i]);
          if (!im || im[1].length !== indent || /\d/.test(im[2]) !== ordered) break;
          const body = [im[3]];
          for (i++; i < lines.length; i++) {
            const n = lines[i];
            if (!n.trim()) { if (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1])) { body.push(''); continue; } break; }
            const nm = listItem.exec(n);
            if (nm && nm[1].length <= indent) break;
            if (!nm && !/^\s/.test(n)) { body.push(n); continue; }
            body.push(n.replace(new RegExp('^\\s{0,' + (indent + 4) + '}'), ''));
          }
          const li = document.createElement('li');
          const sub = blocks(body, opts);
          if (sub.childNodes.length === 1 && sub.firstChild.nodeName === 'P') li.append(...sub.firstChild.childNodes); else li.append(sub);
          list.append(li);
        }
        out.append(list); continue;
      }
      const para = [];
      for (; i < lines.length && lines[i].trim() && !/^\s*(```|~~~|#{1,6}\s|>)/.test(lines[i]) && !listItem.exec(lines[i]) &&
        !(lines[i].includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])); i++) para.push(lines[i]);
      if (!para.length) { para.push(lines[i]); i++; }
      const p = document.createElement('p'); p.append(inline(para.join('\n'), opts)); out.append(p);
    }
    return out;
  }

  // render: a markdown text as a fragment; opts.image(name, alt) gives an attachment's node (or null).
  function render(src, opts = {}) {
    return blocks(String(src).replace(/\r\n?/g, '\n').split('\n'), opts);
  }
  return { render };
})();
