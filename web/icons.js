const paths = {
  dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  network: 'M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4',
  tag: 'M3 4h9l9 9-8 8-10-10z M7.5 7.5h.1',
  users:
    'M15 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M13 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 4a3.5 3.5 0 0 1 0 7 M17 14a4 4 0 0 1 4 4v2',
  cart: 'M2 3h3l3 12h11l3-9H6 M10 20h.1 M18 20h.1',
  pen: 'm4 15 11-11 5 5L9 20l-6 1z M13 6l5 5',
  clipboard: 'M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 12h8 M8 16h6',
  settings: 'M3 6h5 M12 6h9 M3 12h10 M17 12h4 M3 18h2 M9 18h12 M8 3v6 M16 9v6 M7 15v6',
  calendar: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M8 14h2 M13 14h2',
  handshake: 'm2 8 4-3 4 2 3-2 8 3-2 8-3 3-4 1-7-6z M10 7l-2 4 2 1 4-3 5 5',
  basket: 'M2 9h20l-3 11H5z M7 9l4-6 M17 9l-4-6 M9 13v4 M15 13v4',
  box: 'm12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10 M7 4.8l9 5',
  shield: 'm12 2 8 3v6c0 6-5 9-8 11-4-2-8-5-8-11V5z M8 12l3 3 5-6',
  truck:
    'M2 5h12v11H2z M14 9h4l4 5v3h-2 M7 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  chart: 'M3 3v18h18 M7 17v-5 M12 17V8 M17 17V5',
  book: 'M4 3h14a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2z M4 17h16 M8 7h8 M8 11h6',
  wallet: 'M3 7V5l14-3v5 M3 7h18v13H3z M16 11h5v5h-5z',
  badge: 'M4 7h16v14H4z M9 3h6v6H9z M8 13h3 M8 17h8',
  tool: 'M14 4a6 6 0 0 0-7 7l-5 6 4 4 6-6a6 6 0 0 0 8-8l-4 4-3-3z',
  megaphone: 'M3 9h6l11-5v15L9 15H3z M7 15l2 6h3l-2-6',
  home: 'm3 10 9-7 9 7 M5 9v12h5v-7h4v7h5V9',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M15 15l6 6',
  arrow: 'M4 12h15 M14 6l6 6-6 6',
  chevron: 'm9 5 7 7-7 7',
  link: 'm9 15 6-6 M7 13l-2 2a3 3 0 0 0 4 5l4-4 M11 8l3-3a4 4 0 0 1 6 5l-2 2',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
  layers: 'm12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
  plus: 'M12 5v14 M5 12h14',
  check: 'm4 12 5 5L20 6',
  filter: 'M3 5h18l-7 8v6l-4 2v-8z',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8 M8 17h6',
  shirt: 'm8 3-6 4 3 5 3-1v10h8V11l3 1 3-5-6-4c-1 3-7 3-8 0z',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0 M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  coins: 'M3 7c0-4 14-4 14 0s-14 4-14 0z M3 7v5c0 3 10 4 14 0V7 M3 12v5c0 4 14 4 14 0v-3',
  bell: 'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5z M10 20a2 2 0 0 0 4 0',
  arrowUp: 'm5 16 6-6 4 3 5-8 M15 5h5v5',
  download: 'M12 2v13 M7 10l5 5 5-5 M3 16v5h18v-5',
  building: 'M4 21V3h13v18 M2 21h20 M8 7h1 M12 7h1 M8 11h1 M12 11h1 M8 15h1 M12 15h1',
  help: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3 M12 17h.1',
};
function icon(name, size = 20) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    (paths[name] || paths.file) +
    '"/></svg>'
  );
}
