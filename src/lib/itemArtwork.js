const ARTWORK_THEMES = {
  'Mobile phones': { bg1: '#1e3a8a', bg2: '#6d28d9', label: 'MOBILE DEVICE', glyph: 'phone' },
  Bags: { bg1: '#2563eb', bg2: '#7c3aed', label: 'BACKPACK / BAG', glyph: 'bag' },
  'Books and notebooks': { bg1: '#1d4ed8', bg2: '#5b21b6', label: 'ACADEMIC BOOK', glyph: 'book' },
  'ID cards': { bg1: '#312e81', bg2: '#7c3aed', label: 'UNIVERSITY ID', glyph: 'card' },
  Keys: { bg1: '#1e40af', bg2: '#6d28d9', label: 'CAMPUS KEYS', glyph: 'key' },
  Wallets: { bg1: '#1e3a8a', bg2: '#4c1d95', label: 'WALLET / PURSE', glyph: 'wallet' },
  Watches: { bg1: '#2563eb', bg2: '#6d28d9', label: 'WRISTWATCH', glyph: 'watch' },
  Earphones: { bg1: '#0284c7', bg2: '#6d28d9', label: 'AUDIO / BUDS', glyph: 'audio' },
  'Water bottles': { bg1: '#1d4ed8', bg2: '#7c3aed', label: 'BOTTLE / FLASK', glyph: 'bottle' },
  'Other belongings': { bg1: '#334155', bg2: '#5b21b6', label: 'BELONGING', glyph: 'box' },
};

function glyphSvg(glyph) {
  switch (glyph) {
    case 'phone':
      return `<rect x="172" y="64" width="56" height="96" rx="10" fill="none" stroke="white" stroke-width="4"/><line x1="192" y1="74" x2="208" y2="74" stroke="white" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="146" r="3.5" fill="white"/>`;
    case 'bag':
      return `<path d="M168 92 C168 74 232 74 232 92 L236 154 C236 160 231 164 225 164 L175 164 C169 164 164 160 164 154 Z" fill="none" stroke="white" stroke-width="4"/><path d="M184 82 C184 66 216 66 216 82" fill="none" stroke="white" stroke-width="4"/><line x1="172" y1="118" x2="228" y2="118" stroke="white" stroke-width="3.5"/>`;
    case 'book':
      return `<rect x="164" y="70" width="72" height="90" rx="6" fill="none" stroke="white" stroke-width="4"/><line x1="180" y1="70" x2="180" y2="160" stroke="white" stroke-width="3.5"/><line x1="192" y1="94" x2="222" y2="94" stroke="white" stroke-width="3.5" stroke-linecap="round"/><line x1="192" y1="110" x2="216" y2="110" stroke="white" stroke-width="3.5" stroke-linecap="round"/>`;
    case 'card':
      return `<rect x="152" y="80" width="96" height="64" rx="8" fill="none" stroke="white" stroke-width="4"/><circle cx="176" cy="108" r="10" fill="none" stroke="white" stroke-width="3.5"/><line x1="198" y1="100" x2="232" y2="100" stroke="white" stroke-width="3.5" stroke-linecap="round"/><line x1="198" y1="116" x2="224" y2="116" stroke="white" stroke-width="3.5" stroke-linecap="round"/>`;
    case 'key':
      return `<circle cx="180" cy="112" r="18" fill="none" stroke="white" stroke-width="4"/><line x1="198" y1="112" x2="244" y2="112" stroke="white" stroke-width="4" stroke-linecap="round"/><line x1="226" y1="112" x2="226" y2="128" stroke="white" stroke-width="4" stroke-linecap="round"/><line x1="240" y1="112" x2="240" y2="124" stroke="white" stroke-width="4" stroke-linecap="round"/>`;
    case 'wallet':
      return `<rect x="156" y="82" width="88" height="62" rx="8" fill="none" stroke="white" stroke-width="4"/><rect x="212" y="102" width="32" height="22" rx="4" fill="none" stroke="white" stroke-width="3.5"/><circle cx="224" cy="113" r="2.5" fill="white"/>`;
    case 'watch':
      return `<rect x="186" y="56" width="28" height="22" rx="4" fill="none" stroke="white" stroke-width="3.5"/><rect x="186" y="146" width="28" height="22" rx="4" fill="none" stroke="white" stroke-width="3.5"/><circle cx="200" cy="112" r="32" fill="none" stroke="white" stroke-width="4"/><polyline points="200,94 200,112 214,120" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round"/>`;
    case 'audio':
      return `<path d="M164 118 C164 84 236 84 236 118" fill="none" stroke="white" stroke-width="4"/><rect x="156" y="114" width="16" height="32" rx="7" fill="none" stroke="white" stroke-width="4"/><rect x="228" y="114" width="16" height="32" rx="7" fill="none" stroke="white" stroke-width="4"/>`;
    case 'bottle':
      return `<rect x="188" y="58" width="24" height="12" rx="3" fill="none" stroke="white" stroke-width="3.5"/><path d="M182 78 L218 78 L222 92 L222 158 C222 162 218 166 214 166 L186 166 C182 166 178 162 178 158 L178 92 Z" fill="none" stroke="white" stroke-width="4"/>`;
    default:
      return `<rect x="166" y="76" width="68" height="68" rx="10" fill="none" stroke="white" stroke-width="4"/><line x1="166" y1="98" x2="234" y2="98" stroke="white" stroke-width="3.5"/><line x1="190" y1="114" x2="210" y2="114" stroke="white" stroke-width="3.5" stroke-linecap="round"/>`;
  }
}

export function getCategoryArtwork(category, subtitle = '') {
  const theme = ARTWORK_THEMES[category] || ARTWORK_THEMES['Other belongings'];
  const safeLabel = (subtitle || theme.label).slice(0, 26).replace(/[<>&"]/g, '');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" width="400" height="220">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.bg1}" />
          <stop offset="100%" stop-color="${theme.bg2}" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g)" />
      <circle cx="340" cy="40" r="68" fill="white" fill-opacity="0.08" />
      <circle cx="54" cy="184" r="56" fill="white" fill-opacity="0.07" />
      ${glyphSvg(theme.glyph)}
      <text x="200" y="196" text-anchor="middle" fill="white" fill-opacity="0.9"
        font-family="Inter, Segoe UI, sans-serif" font-size="12" font-weight="700" letter-spacing="1.8">
        ${safeLabel.toUpperCase()}
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
