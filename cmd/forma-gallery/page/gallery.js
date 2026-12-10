// The gallery: each part of forma, as an app uses it (preact/kit.js on css/forma.css)
import { html, render, useState, Button, Pill, Field, Check, Facts, Dialog, Menu, Empty, Problem, toast, confirm,
  AppBar, Segmented, SideNav, NavGroup, NavItem, IconButton, ThemeToggle, Switch, Notice, Badge, Credit, Icon } from '/kit/preact/kit.js';

const PRIMARIES = [['#2563eb', 'Blue'], ['#25266b', 'Navy'], ['#0e7490', 'Teal'], ['#c41e3a', 'Red']];
const DOC = 'M7 3h7l5 5v13H7z|M14 3v5h5', STACK = 'M12 3 3 7.5 12 12l9-4.5z|M3 12l9 4.5 9-4.5', GRID = 'M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z';

function Gallery() {
  const [place, setPlace] = useState('parts');
  const [section, setSection] = useState('buttons');
  const [view, setView] = useState('open');
  const [primary, setPrimary] = useState(PRIMARIES[0][0]);
  const [dialog, setDialog] = useState(false);
  const [on, setOn] = useState(true);
  document.documentElement.style.setProperty('--primary', primary);
  document.documentElement.style.setProperty('--primary-hi', primary === '#25266b' ? 'light-dark(#25266b, #a9abff)' : 'light-dark(' + primary + ', color-mix(in oklab, ' + primary + ' 55%, white))');
  document.documentElement.style.setProperty('--primary-soft', 'color-mix(in oklab, ' + primary + ' 10%, var(--surface))');
  const go = (p) => (e) => { e.preventDefault(); setPlace(p); };
  return html`
    <${AppBar} name="forma" version="0.1.0" versionHref="https://github.com/emdzej/forma"
      logo=${html`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2" fill="var(--primary)" /><rect x="13" y="13" width="8" height="8" rx="2" fill="var(--accent)" /></svg>`}
      nav=${html`<${Segmented} label="Places" items=${[{ href: '#parts', label: 'Parts', current: place === 'parts', onClick: go('parts') },
        { href: '#frame', label: 'Frame', current: place === 'frame', onClick: go('frame') }, { href: '#type', label: 'Type', current: place === 'type', onClick: go('type') }]} />`}>
      <span class="status"><${Switch} checked=${on} onChange=${(e) => setOn(e.currentTarget.checked)} label="Available" /></span>
      <${IconButton} icon="bell" label="Notifications" dot />
      <${ThemeToggle} />
      <${Menu} icon="user" label="You" items=${[{ head: 'Sam Example', sub: 'Support, 2 products' }, { sep: true },
        { label: 'Notifications', icon: 'bell', run: () => toast('Notifications') }, { label: 'Sign out', icon: 'out', run: () => toast('Signed out') }]} />
      <${IconButton} icon="help" label="Help" />
    <//>
    <div class="frame">
      <${SideNav} label="Sections" storageKey="forma-gallery.side">
        <${NavGroup} title="Parts">
          <${NavItem} href="#buttons" icon=${STACK} label="Buttons" current=${section === 'buttons'} onClick=${(e) => { e.preventDefault(); setSection('buttons'); }} />
          <${NavItem} href="#forms" icon=${DOC} label="Forms" current=${section === 'forms'} onClick=${(e) => { e.preventDefault(); setSection('forms'); }} />
          <${NavItem} href="#data" icon=${GRID} label="Data" current=${section === 'data'} n=${12} onClick=${(e) => { e.preventDefault(); setSection('data'); }} />
        </>
        <${NavGroup} title="Views">
          <${NavItem} icon="bell" label="Needs answer" current=${view === 'open'} count=${4} onClick=${() => setView('open')} />
          <${NavItem} icon="check" label="Resolved" current=${view === 'done'} onClick=${() => setView('done')} />
        </>
        <${NavGroup} title="Primary">
          ${PRIMARIES.map(([c, name]) => html`<${NavItem} icon=${html`<span class="sw" style=${{ background: c }}></span>`} label=${name} current=${primary === c} onClick=${() => setPrimary(c)} />`)}
        </>
      <//>
      <main class="main">
        <h1>The parts</h1>
        <p>Every part of forma, in this theme and this primary colour. Switch both to check a change.</p>
        <section><h2>Buttons</h2>
          <div class="row"><${Button} kind="primary">Save<//><${Button}>Discard<//><${Button} kind="quiet">More<//><${Button} kind="danger">Delete<//><${Button} disabled>Disabled<//></div>
          <div class="row"><${Button} class="sm"><${Icon} d="down" size=${16} />Export<//><${Button} class="sm" kind="primary">Send<//>
            <${IconButton} icon="settings" label="Settings" /><${IconButton} icon="more" label="More" />
            <${Menu} label="Status" items=${[{ label: 'Open', run: () => {} }, { label: 'In progress', run: () => {} }, { sep: true }, { label: 'Delete', danger: true, run: () => {} }]} /></div>
          <div class="row"><${Segmented} label="Show" value=${view} onChange=${setView} items=${[{ value: 'open', label: 'Needs answer', n: 4 }, { value: 'wait', label: 'Waiting', n: 2 }, { value: 'done', label: 'Resolved' }]} /></div>
        </section>
        <section><h2>Status</h2>
          <div class="row"><${Pill} tone="open">Open<//><${Pill} tone="in_progress">In progress<//><${Pill} tone="waiting">Waiting on user<//><${Pill} tone="resolved">Resolved<//>
            <${Pill} tone="closed">Closed<//><${Pill} tone="live">Live<//><${Pill} tone="danger">Blocked<//><${Badge}>0.1.0<//></div>
          <${Notice} tone="info">Answers by email go out from this product's own mail server.<//>
          <${Notice} tone="warn"><b>Mail is off.</b> Answers by email wait until a mail server is set.<//>
          <${Notice} tone="danger">No answer from the server. Check the address, then try again.<//>
          <${Notice} tone="ok">Saved. The app shows it on its next start.<//>
        </section>
        <section><h2>Forms</h2>
          <div class="card">
            <p class="eyebrow">Look</p>
            <div class="row2">
              <${Field} label="Name" hint="As the app and this panel show it."><input value="Tidewater" /><//>
              <${Field} label="Language"><select><option>English</option><option>Polski</option></select><//>
              <${Field} label="Search"><input type="search" placeholder="Search tickets" /><//>
              <${Field} label="Disabled"><input value="Set by the deployment" disabled /><//>
            </div>
            <${Field} label="Welcome" wide><textarea rows="2">Tell us what went wrong.</textarea><//>
            <div class="checks"><${Check} label="Offer live answers" checked /><${Check} label="Ask for a contact" /></div>
            <${Problem} error=${new Error('The colour has to be a hex value, such as #0e7490.')} />
            <div class="row" style="justify-content:flex-end;margin:12px 0 0"><${Button} kind="quiet">Discard<//><${Button} kind="primary" onClick=${() => setDialog(true)}>Save<//></div>
          </div>
        </section>
        <section><h2>Data</h2>
          <div class="cols">
            <div class="card"><p class="eyebrow">The user</p><${Facts} items=${[['User', html`<span class="mono">u-7f3a91</span>`], ['First seen', '12 Mar 2026'], ['Tickets', '3'], ['Plan', 'Pro']]} /></div>
            <div class="card"><p class="eyebrow">The app</p><${Facts} items=${[['Version', '3.2.1 (482)'], ['System', 'macOS 16.1'], ['Key', html`<span class="mono">pk_tide_2f…</span>`]]} /></div>
          </div>
          <br />
          <table class="grid"><thead><tr><th>Product</th><th>Tickets</th><th>Status</th><th></th></tr></thead><tbody>
            <tr class="pick"><td>Tidewater<small>tidewater</small></td><td>14</td><td><${Pill} tone="ok">Mail on<//></td><td class="acts"><${Button} class="sm">Edit<//></td></tr>
            <tr class="pick"><td>Orbit Notes<small>orbit</small></td><td>9</td><td><${Pill} tone="off">Mail off<//></td><td class="acts"><${Button} class="sm">Edit<//></td></tr>
          </tbody></table>
          <br /><${Empty}>No tickets yet. They appear here as they arrive.<//>
        </section>
        <section><h2>Type</h2>
          <p>Inter for the interface; <code>JetBrains Mono</code> for ids, codes and logs: <span class="mono">#1042 0x7f3a 0O0</span>. <kbd>⌘</kbd> <kbd>Enter</kbd> sends.</p>
          <p class="muted">Muted: what's secondary.</p><p class="faint">Faint: hints and captions.</p>
          <p><a href="#">A link</a></p>
        </section>
      </main>
    </div>
    <${Credit} />
    ${dialog ? html`<${Dialog} title="Save the product?" onClose=${() => setDialog(false)}
        actions=${html`<${Button} onClick=${() => setDialog(false)}>Cancel<//><${Button} kind="primary" onClick=${() => { setDialog(false); toast('Saved'); }}>Save<//>`}>
      <p>The app shows the new look on its next start.</p><//>` : null}`;
}
render(html`<${Gallery} />`, document.getElementById('app'));
