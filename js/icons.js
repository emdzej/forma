// forma's icons: line drawings on a 24 grid, drawn with a 1.8 stroke in currentColor; '|' between the
// paths of one. Every binding draws them the same way (an <svg viewBox="0 0 24 24"> with one <path> per
// part), and takes a name from here or paths of its own. Add new ones here, not in an app.
export const ICONS = {
  // the frame
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M12 2v2|M12 20v2|M4.9 4.9l1.4 1.4|M17.7 17.7l1.4 1.4|M2 12h2|M20 12h2|M4.9 19.1l1.4-1.4|M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5',
  contrast: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 3v18',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7|M5.6 5.6l3.9 3.9|M14.5 14.5l3.9 3.9|M18.4 5.6l-3.9 3.9|M9.5 14.5l-3.9 3.9',
  bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.9 1.9 0 0 0 3.4 0',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  toolbox: 'M3.5 8.5h17v10.5h-17z|M8.5 8.5V6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2.5|M3.5 13h17|M10.5 12v2|M13.5 12v2',
  menu: 'M4 6h16|M4 12h16|M4 18h16',
  more: 'M5 12h.01|M12 12h.01|M19 12h.01',
  collapse: 'M4 4v16|M20 12H9|M13 8l-4 4 4 4',
  expand: 'M4 4v16|M9 12h11|M16 8l4 4-4 4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  out: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3|M10 17l5-5-5-5|M15 12H4',
  // what a message says
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 11v5|M12 8h.01',
  warn: 'M12 4 2.5 20h19z|M12 10v4|M12 17h.01',
  x: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M15 9l-6 6|M9 9l6 6',
  ok: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M8 12.3l2.8 2.8 5.4-5.5',
  check: 'M20 6 9 17l-5-5',
  close: 'M6 6l12 12|M18 6L6 18',
  // things and actions
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13|M15.5 15.5 20 20',
  plus: 'M12 5v14|M5 12h14',
  chevron: 'M9 6l6 6-6 6',
  down: 'M12 4v12|M6 10l6 6 6-6|M5 20h14',
  download: 'M12 4v11|M7.5 10.5 12 15l4.5-4.5|M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  upload: 'M12 15V4|M7.5 8.5 12 4l4.5 4.5|M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  link: 'M14 4h6v6|M20 4l-9 9|M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  external: 'M7 17 17 7|M9 7h8v8',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z|M14 3v5h5',
  folder: 'M3 6.5h6l2 2h10V19H3z',
  plug: 'M9 3v5|M15 3v5|M6.5 8h11v3a5.5 5.5 0 0 1-11 0z|M12 16.5V21',
};
// (lifebuoy: help; auto: contrast; warning: warn; error: x; success: ok)
