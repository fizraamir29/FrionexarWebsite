const P = {
  camera: 'M4 7h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 100-8 4 4 0 000 8z', play: 'M5 4h14v16H5zM10 9l5 3-5 3z',
  scissors: 'M6 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM8 8l12 10M8 16L20 6', pen: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  hash: 'M9 4L7 20M17 4l-2 16M4 9h16M3 15h16', chart: 'M4 20V12M10 20V6M16 20v-8M22 20H2', code: 'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
  megaphone: 'M3 11v3h4l8 5V6L7 11zM19 9v6', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5', target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
  bot: 'M5 8h14v10H5zM12 4v4M9 13h.01M15 13h.01', phone: 'M8 3h8v18H8zM11 18h2', arrow: 'M5 12h14M13 6l6 6-6 6', check: 'M5 12l5 5 9-10', left: 'M19 12H5M11 6l-6 6 6 6', ur: 'M7 17L17 7M8 7h9v9', plus: 'M12 5v14M5 12h14',
  send: 'M21 3L3 11l7 3 3 7zM10 14l11-11', rocket: 'M5 19c0-4 2-7 6-9l3-3c3-1 5-1 6-1 0 1 0 3-1 6l-3 3c-2 4-5 6-9 6zM9 15l-4 4', crown: 'M3 18h18M4 8l4 4 4-7 4 7 4-4-1 10H5z',
  ig: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01',
  fb: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z', li: 'M4 9h4v11H4zM6 4h.01M10 9h4v2c1-2 6-3 6 2v7h-4v-6c0-2-2-2-2 0v6h-4z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7', pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  cart: 'M3 4h2l2.4 11h10.2L20 8H7M10 20h.01M17 20h.01', layout: 'M3 4h18v16H3zM3 9h18M9 9v11', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2', cloud: 'M7 18h10a4 4 0 00.5-8A6 6 0 006 9a4.5 4.5 0 001 9z', chat: 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5',
  zap: 'M13 3L4 14h7l-1 7 9-11h-7z', brush: 'M15 4l5 5-8 8-5-5zM7 12l-3 8 8-3', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', menu: 'M4 7h16M4 12h16M4 17h16', x: 'M6 6l12 12M18 6L6 18', call: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
};
export function Icon({ n, s = 22 }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
}
export function Wa({ s = 22 }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" /></svg>;
}
export function Star() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>;
}
