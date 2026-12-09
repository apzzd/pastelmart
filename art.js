window.PastelArt = (() => {
  'use strict';

  const svgCache = new Map();
  const imgCache = new Map();

  const INK = '#4E4640';
  const CREAM = '#FFFDF9';

  function softShadow(cx = 32, cy = 54, rx = 16, ry = 3) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3E3A37" opacity="0.11"/>`;
  }

  function gloss(x, y, rx, ry, rot = -22) {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${CREAM}" opacity="0.58"/>`;
  }

  /* Keyed strictly by shared numeric product code (101–1210) from PastelCatalog */
  const ART_MAP = {
    /* ========================================================================
       PACK 1: BAKERY BASICS (101–110)
       ======================================================================== */
    // 101 — bread — Hearth & Crumb (Country Loaf)
    101: (c) => `
      ${softShadow(32, 50, 21, 3)}
      <path d="M 10 38 C 10 23, 21 18, 32 18 C 43 18, 54 23, 54 38 C 54 44, 48 47, 32 47 C 16 47, 10 44, 10 38 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 12 40 C 18 43, 46 43, 52 40" fill="none" stroke="#B6874E" stroke-width="2" stroke-linecap="round"/>
      <path d="M 20 23 L 25 30 M 29 22 L 34 30 M 38 23 L 43 30" stroke="#F8EBD4" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="25" rx="11" ry="4" fill="${CREAM}" opacity="0.22"/>
    `,

    // 102 — croissant — Maison Lune (Butter Croissant)
    102: (c) => `
      ${softShadow(32, 49, 19, 2.8)}
      <path d="M 13 41 C 11 32, 18 17, 32 17 C 46 17, 53 32, 51 41 C 50 44, 45 43, 43 38 C 40 31, 24 31, 21 38 C 19 43, 14 44, 13 41 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 25 18 C 26 23, 25 28, 24 33 M 39 18 C 38 23, 39 28, 40 33 M 18 25 C 20 29, 20 33, 19 38 M 46 25 C 44 29, 44 33, 45 38" fill="none" stroke="#B07F45" stroke-width="1.7" stroke-linecap="round"/>
      ${gloss(32, 21, 4.5, 1.6, 0)}
    `,

    // 103 — baguette — Petit Matin (French Baguette)
    103: (c) => `
      ${softShadow(32, 52, 17, 2.6)}
      <g transform="rotate(-36 32 32)">
        <rect x="6" y="24" width="52" height="16" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
        <path d="M 15 26 L 21 34 M 25 26 L 31 34 M 35 26 L 41 34 M 44 27 L 49 33" stroke="#F8E8CA" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    `,

    // 104 — bagel — Sunday Morning (Sesame Bagel)
    104: (c) => `
      ${softShadow(32, 52, 17, 3)}
      <ellipse cx="32" cy="33" rx="20" ry="18" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="33" rx="6.2" ry="5.4" fill="#F8F5F0" stroke="${INK}" stroke-width="2"/>
      <g fill="${CREAM}">
        <ellipse cx="22" cy="22" rx="1.6" ry="0.9" transform="rotate(-25 22 22)"/>
        <ellipse cx="32" cy="19" rx="1.6" ry="0.9"/>
        <ellipse cx="42" cy="23" rx="1.6" ry="0.9" transform="rotate(25 42 23)"/>
        <ellipse cx="19" cy="34" rx="1.6" ry="0.9" transform="rotate(75 19 34)"/>
        <ellipse cx="45" cy="35" rx="1.6" ry="0.9" transform="rotate(-70 45 35)"/>
        <ellipse cx="26" cy="45" rx="1.6" ry="0.9" transform="rotate(15 26 45)"/>
        <ellipse cx="38" cy="44" rx="1.6" ry="0.9" transform="rotate(-20 38 44)"/>
      </g>
      <circle cx="24" cy="27" r="1.1" fill="${INK}"/>
      <circle cx="40" cy="28" r="1.1" fill="${INK}"/>
      <circle cx="31" cy="46" r="1.1" fill="${INK}"/>
    `,

    // 105 — pretzel — Bavaria Bakehouse (Salted Pretzel)
    // 105 — pretzel — Bavaria Bakehouse (Salted Pretzel)
    // 105 — pretzel — Bavaria Bakehouse (Salted Pretzel)
    105: (c) => `
      ${softShadow(32, 51, 18, 2.8)}
      <!-- Outer plump golden dough loop -->
      <path d="M 32 45.5 C 18 45.5, 11.5 36.5, 12.5 26.5 C 13.4 18.2, 22.5 16.2, 28.2 21.8 C 31.2 24.8, 32.8 24.8, 35.8 21.8 C 41.5 16.2, 50.6 18.2, 51.5 26.5 C 52.5 36.5, 46 45.5, 32 45.5 Z" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 32 45.5 C 18 45.5, 11.5 36.5, 12.5 26.5 C 13.4 18.2, 22.5 16.2, 28.2 21.8 C 31.2 24.8, 32.8 24.8, 35.8 21.8 C 41.5 16.2, 50.6 18.2, 51.5 26.5 C 52.5 36.5, 46 45.5, 32 45.5 Z" fill="none" stroke="${c}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Under-crossing twisted dough arm (top-left to bottom-right) -->
      <path d="M 25.5 19.8 C 29.5 24.5, 34.5 34.5, 45.5 37.5" fill="none" stroke="${INK}" stroke-width="8.6" stroke-linecap="round"/>
      <path d="M 25.5 19.8 C 29.5 24.5, 34.5 34.5, 45.5 37.5" fill="none" stroke="${c}" stroke-width="5.0" stroke-linecap="round"/>
      <!-- Seamless golden blend at top-left arm connection -->
      <path d="M 27.4 21.6 L 23.6 18.6" fill="none" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Over-crossing twisted dough arm (top-right to bottom-left) -->
      <path d="M 38.5 19.8 C 34.5 24.5, 29.5 34.5, 18.5 37.5" fill="none" stroke="${INK}" stroke-width="8.6" stroke-linecap="round"/>
      <path d="M 38.5 19.8 C 34.5 24.5, 29.5 34.5, 18.5 37.5" fill="none" stroke="${c}" stroke-width="5.0" stroke-linecap="round"/>
      <!-- Seamless golden blend at top-right arm connection -->
      <path d="M 36.6 21.6 L 40.4 18.6" fill="none" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Coarse pretzel salt crystals -->
      <g fill="${CREAM}">
        <rect x="18.2" y="19.5" width="2.3" height="2.3" rx="0.5"/>
        <rect x="43.5" y="19.5" width="2.3" height="2.3" rx="0.5"/>
        <rect x="12.2" y="29.5" width="2.3" height="2.3" rx="0.5"/>
        <rect x="49.5" y="29.5" width="2.3" height="2.3" rx="0.5"/>
        <rect x="30.8" y="27.2" width="2.3" height="2.3" rx="0.5"/>
        <rect x="30.8" y="44.2" width="2.3" height="2.3" rx="0.5"/>
      </g>
    `,

    // 106 — pancakes — Maple Hollow (Brioche Stack)
    106: (c) => `
      ${softShadow(32, 52, 20, 3)}
      <ellipse cx="32" cy="48" rx="22" ry="5" fill="${CREAM}" stroke="${INK}" stroke-width="1.8"/>
      <rect x="14" y="39" width="36" height="8" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="15" y="31" width="34" height="8" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="16" y="23" width="32" height="8" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 19 23 L 45 23 C 45 27, 41 29, 39 26 C 37 24, 36 35, 33.5 35 C 31 35, 31 25, 28 27 C 25 29, 24 33, 22 33 C 20 33, 19 27, 19 23 Z" fill="#C48244"/>
      <rect x="26" y="17" width="12" height="5.5" rx="2" fill="#FFF3B8" stroke="${INK}" stroke-width="1.7"/>
    `,

    // 107 — waffle — Gaufre Co. (Honey Waffle)
    107: (c) => `
      ${softShadow(32, 53, 17, 2.8)}
      <rect x="14" y="15" width="36" height="36" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <g fill="#B58648" opacity="0.55">
        <rect x="20" y="21" width="6.5" height="6.5" rx="1.5"/>
        <rect x="29" y="21" width="6.5" height="6.5" rx="1.5"/>
        <rect x="38" y="21" width="6.5" height="6.5" rx="1.5"/>
        <rect x="20" y="30" width="6.5" height="6.5" rx="1.5"/>
        <rect x="29" y="30" width="6.5" height="6.5" rx="1.5"/>
        <rect x="38" y="30" width="6.5" height="6.5" rx="1.5"/>
        <rect x="20" y="39" width="6.5" height="6.5" rx="1.5"/>
        <rect x="29" y="39" width="6.5" height="6.5" rx="1.5"/>
        <rect x="38" y="39" width="6.5" height="6.5" rx="1.5"/>
      </g>
    `,

    // 108 — flatbread — Olive Branch (Herb Flatbread)
    108: (c) => `
      ${softShadow(32, 51, 19, 3)}
      <ellipse cx="32" cy="33" rx="21" ry="16" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="22" cy="27" rx="3.4" ry="2.1" fill="#B5905C" opacity="0.55"/>
      <ellipse cx="40" cy="37" rx="3.8" ry="2.2" fill="#B5905C" opacity="0.55"/>
      <path d="M 24 38 L 38 26" stroke="#7B9470" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="28" cy="32" rx="3" ry="1.3" transform="rotate(-35 28 32)" fill="#9AB38E"/>
      <ellipse cx="34" cy="32" rx="3" ry="1.3" transform="rotate(35 34 32)" fill="#9AB38E"/>
      <ellipse cx="32" cy="28" rx="3" ry="1.3" transform="rotate(-35 32 28)" fill="#9AB38E"/>
    `,

    // 109 — pie — Orchard Crust (Cinnamon Tart)
    109: (c) => `
      ${softShadow(32, 51, 19, 2.8)}
      <path d="M 12 31 L 52 31 L 47 46 C 46 49, 18 49, 17 46 Z" fill="#E8DFD3" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="30" rx="21" ry="8.5" fill="#F2D7A8" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="30" rx="16.5" ry="6" fill="${c}"/>
      <path d="M 32 27 C 36 27, 38 30, 34 32 C 30 34, 25 32, 27 29 C 29 26, 36 26, 40 29" fill="none" stroke="#8C5A36" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 110 — cinnamon_roll — Sugar Spool (Vanilla Swirl)
   110: (c) => `
      ${softShadow(32, 52, 16, 2.8)}
      <!-- Plump baked side wall for 3D pastry thickness -->
      <path d="M 13 30 C 13 43.5, 21 48, 32 48 C 43 48, 51 43.5, 51 30 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Rounded top bun surface -->
      <ellipse cx="32" cy="29.5" rx="19" ry="15" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <!-- Rolled spiced cinnamon spiral -->
      <path d="M 32 29.5 C 33.6 29.5, 34.2 31.2, 32.4 32.1 C 29.8 33.3, 27.2 31.4, 27.8 28.8 C 28.6 25.3, 34.4 24.5, 37.6 27.0 C 41.2 29.8, 39.4 35.2, 33.6 36.4 C 26.8 37.8, 20.6 33.8, 21.2 27.6 C 21.8 21.4, 30.2 19.2, 37.8 21.4 C 44.2 23.3, 46.6 28.6, 44.8 33.6" fill="none" stroke="#7A3E1D" stroke-width="2.3" stroke-linecap="round"/>
      <!-- Soft 3D under-edge for the icing spiral -->
      <path d="M 31.5 29.2 C 33.2 29.2, 33.8 30.8, 32.0 31.7 C 29.5 32.9, 27.0 31.0, 27.6 28.4 C 28.5 24.9, 34.3 24.1, 37.5 26.6 C 41.0 29.4, 39.2 34.8, 33.5 36.0 C 26.8 37.4, 20.8 33.4, 21.4 27.3 C 22.0 21.4, 30.2 19.3, 37.5 21.4 C 43.2 23.1, 45.6 27.6, 44.2 32.2" fill="none" stroke="#B8926A" stroke-width="4.4" stroke-linecap="round"/>
      <!-- Glossy cream-cheese icing spiral ribbon -->
      <path d="M 31.5 28.9 C 33.2 28.9, 33.8 30.5, 32.0 31.4 C 29.5 32.6, 27.0 30.7, 27.6 28.1 C 28.5 24.6, 34.3 23.8, 37.5 26.3 C 41.0 29.1, 39.2 34.5, 33.5 35.7 C 26.8 37.1, 20.8 33.1, 21.4 27.0 C 22.0 21.1, 30.2 19.0, 37.5 21.1 C 43.2 22.8, 45.6 27.3, 44.2 31.9" fill="none" stroke="#FFFDF9" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Subtle specular shine on the icing spiral -->
      <path d="M 28.6 25.0 C 31.2 23.8, 34.6 24.2, 36.8 25.8 M 22.8 23.4 C 26.0 20.4, 31.4 19.6, 36.2 20.8" fill="none" stroke="#FFFFFF" stroke-width="1.05" stroke-linecap="round"/>
    `,

    /* ========================================================================
       PACK 2: FRESH PRODUCE (201–210)
       ======================================================================== */
    // 201 — apple — Pippin Orchard (Honeycrisp Apples)
    201: (c) => `
      ${softShadow(32, 52, 15, 2.8)}
      <path d="M 32 19 C 32 13, 36 10, 39 10" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 33 16 C 37 11, 45 12, 45 16 C 42 19, 36 19, 33 16 Z" fill="#8FB085" stroke="${INK}" stroke-width="1.7"/>
      <path d="M 32 21 C 22 16, 13 23, 14 35 C 15 46, 24 51, 32 48 C 40 51, 49 46, 50 35 C 51 23, 42 16, 32 21 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 38 22 C 45 24, 48 33, 45 42" fill="none" stroke="#F4D59E" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>
      ${gloss(21, 28, 2.6, 5.2, -18)}
    `,

    // 202 — avocado — Sunridge Grove (Hass Avocados)
    202: (c) => `
      ${softShadow(32, 53, 14, 2.6)}
      <path d="M 32 12 C 22 12, 16 25, 16 37 C 16 47, 23 52, 32 52 C 41 52, 48 47, 48 37 C 48 25, 42 12, 32 12 Z" fill="#68855D" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 15.5 C 24.5 15.5, 19.5 26.5, 19.5 37 C 19.5 45, 25 48.5, 32 48.5 C 39 48.5, 44.5 45, 44.5 37 C 44.5 26.5, 39.5 15.5, 32 15.5 Z" fill="${c}"/>
      <ellipse cx="32" cy="36" rx="9.5" ry="10.5" fill="#DCE8C8" opacity="0.65"/>
      <circle cx="32" cy="38" r="8" fill="#B38060" stroke="${INK}" stroke-width="1.9"/>
      ${gloss(29.5, 35.5, 2.2, 1.4, -30)}
    `,

    // 203 — peach — Sweetbriar Farms (Sunburst Peaches)
    203: (c) => `
      ${softShadow(32, 52, 15, 2.8)}
      <path d="M 32 19 L 33 12" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M 33 15 C 38 11, 46 13, 45 17 C 41 19, 36 19, 33 15 Z" fill="#96B287" stroke="${INK}" stroke-width="1.7"/>
      <path d="M 32 20 C 21 15, 12 24, 14 36 C 16 46, 26 50, 32 51 C 38 50, 48 46, 50 36 C 52 24, 43 15, 32 20 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 20 C 27 27, 27 38, 32 49" fill="none" stroke="#D18870" stroke-width="1.9" stroke-linecap="round"/>
      ${gloss(21, 28, 2.5, 4.8, -16)}
    `,

    // 204 — strawberry — Berry Patch Co. (Garden Berries)
    204: (c) => `
      ${softShadow(32, 52, 13, 2.6)}
      <path d="M 18 22 C 15 33, 23 49, 32 51 C 41 49, 49 33, 46 22 C 41 18, 23 18, 18 22 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 16 L 32 11" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M 32 16 C 27 14, 20 16, 18 20 C 22 20, 26 19, 28 22 C 30 20, 31 20, 32 23 C 33 20, 34 20, 36 22 C 38 19, 42 20, 46 20 C 44 16, 37 14, 32 16 Z" fill="#8EB084" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <g fill="#FFF3C4">
        <ellipse cx="24" cy="29" rx="1.1" ry="1.6"/>
        <ellipse cx="32" cy="28" rx="1.1" ry="1.6"/>
        <ellipse cx="40" cy="29" rx="1.1" ry="1.6"/>
        <ellipse cx="27" cy="37" rx="1.1" ry="1.6"/>
        <ellipse cx="37" cy="37" rx="1.1" ry="1.6"/>
        <ellipse cx="32" cy="44" rx="1.1" ry="1.6"/>
      </g>
    `,

    // 205 — lemon — Amalfi Sun (Meyer Lemons)
    205: (c) => `
      ${softShadow(32, 50, 17, 2.6)}
      <path d="M 11 33 C 14 22, 22 18, 32 18 C 42 18, 50 22, 53 33 C 50 44, 42 48, 32 48 C 22 48, 14 44, 11 33 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 35 18 C 39 12, 47 13, 46 17 C 43 20, 38 20, 35 18 Z" fill="#96B287" stroke="${INK}" stroke-width="1.7"/>
      ${gloss(25, 25, 5, 2.1, -15)}
    `,

    // 206 — carrot — Cottontail Acres (Heirloom Carrots)
    206: (c) => `
      ${softShadow(32, 53, 12, 2.4)}
      <path d="M 27 19 C 21 12, 26 9, 32 17 C 32 9, 37 9, 34 17 C 40 10, 44 13, 37 19" fill="none" stroke="#86A87B" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 21 22 C 21 17, 43 17, 43 22 L 34.5 50 C 33.5 53, 30.5 53, 29.5 50 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 23 26 L 31 26 M 33 33 L 40 33 M 26 40 L 32 40" stroke="#C47E54" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 207 — broccoli — Greenmeadow (Tender Broccoli)
    207: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <path d="M 27 50 L 28 36 L 21 29 L 25 27 L 31 33 L 32 25 L 35 25 L 35 33 L 40 27 L 43 29 L 36 36 L 37 50 Z" fill="#C6DCBA" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="20" cy="25" r="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="44" cy="25" r="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="32" cy="19" r="10" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="20" cy="25" r="6.8" fill="${c}"/>
      <circle cx="44" cy="25" r="6.8" fill="${c}"/>
      <circle cx="32" cy="19" r="8.8" fill="${c}"/>
    `,

    // 208 — blueberry — Bluebell Hill (Wild Blueberries)
    208: (c) => `
      ${softShadow(32, 51, 17, 2.8)}
      <circle cx="23" cy="37" r="11" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="41" cy="37" r="11" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="32" cy="24" r="11" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <polygon points="29,13 32,16 35,13 34,17 30,17" fill="#788EB5" stroke="${INK}" stroke-width="1.3"/>
      <polygon points="18,28 21,30 23,27" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
      <polygon points="41,27 43,30 46,28" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
      ${gloss(28, 21, 2.4, 1.4, -25)}
    `,

    // 209 — cherry — Redbird Orchards (Rainier Cherries)
    209: (c) => `
      ${softShadow(32, 51, 18, 2.6)}
      <path d="M 22 31 Q 27 16 36 12 Q 40 20 42 31" fill="none" stroke="#7B9470" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 36 13 C 41 10, 48 12, 47 16 C 43 18, 38 17, 36 13 Z" fill="#96B287" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="21" cy="39" r="10.5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="43" cy="39" r="10.5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      ${gloss(17.5, 35.5, 2.5, 1.5, -30)}
      ${gloss(39.5, 35.5, 2.5, 1.5, -30)}
    `,

    // 210 — greens — Dewdrop Greens (Butter Lettuce)
    210: (c) => `
      ${softShadow(32, 52, 16, 2.8)}
      <path d="M 15 31 C 11 21, 22 13, 32 17 C 42 13, 53 21, 49 31 C 52 42, 43 50, 32 49 C 21 50, 12 42, 15 31 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 21 34 C 20 25, 27 21, 32 24 C 37 21, 44 25, 43 34 C 42 42, 36 45, 32 45 C 28 45, 22 42, 21 34 Z" fill="#BBD6AF"/>
      <path d="M 32 47 L 32 27 M 32 39 L 25 33 M 32 35 L 39 29" fill="none" stroke="#E4F0DE" stroke-width="2" stroke-linecap="round"/>
    `,

    /* ========================================================================
       PACK 3: DAIRY & CHILLED (301–310)
       ======================================================================== */
    // 301 — milk — Cloverfield Creamery (Meadow Milk)
    301: () => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 25 13 L 39 13 L 39 19 L 44 26 L 44 48 C 44 50, 20 50, 20 48 L 20 26 L 25 19 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="23" y="10" width="18" height="4.5" rx="2" fill="#9BB8CE" stroke="${INK}" stroke-width="1.8"/>
      <rect x="21" y="30" width="22" height="12" fill="#DCE7F0"/>
      <path d="M 27 36 Q 32 32 37 36 Q 32 40 27 36 Z" fill="#8FA3B5"/>
      ${gloss(24, 29, 1.6, 7, 0)}
    `,

    // 302 — cheese — Petit Fromage (Creamy Brie)
    302: (c) => `
      ${softShadow(32, 50, 19, 2.8)}
      <path d="M 12 30 L 42 16 L 52 30 L 52 46 L 12 46 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 12 30 L 42 16 L 52 30 Z" fill="#FFF8E6" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="22" cy="37" r="3.2" fill="#D4AE5C"/>
      <circle cx="34" cy="40" r="2.3" fill="#D4AE5C"/>
      <circle cx="43" cy="35" r="2.8" fill="#D4AE5C"/>
    `,

    // 303 — butter — Golden Churn (Cultured Butter)
    303: (c) => `
      ${softShadow(32, 50, 20, 2.8)}
      <ellipse cx="32" cy="45" rx="22" ry="5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 15 32 L 24 24 L 49 24 L 49 39 L 40 44 L 15 44 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 15 32 L 40 32 L 49 24 M 40 32 L 40 44" fill="none" stroke="${INK}" stroke-width="1.7"/>
      <path d="M 29 24 L 49 24 L 49 39 L 40 44 L 29 44 Z" fill="${CREAM}" opacity="0.82"/>
      <line x1="29" y1="24" x2="29" y2="44" stroke="#8FA3B5" stroke-width="1.7"/>
    `,

    // 304 — eggs — Marigold Coop (Pasture Eggs)
    304: () => `
      ${softShadow(32, 51, 18, 2.8)}
      <ellipse cx="23" cy="34" rx="11" ry="15" fill="#F5EBE0" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="41" cy="34" rx="11" ry="15" fill="#D9E6EA" stroke="${INK}" stroke-width="2"/>
      <circle cx="20" cy="30" r="1" fill="#B89F88"/>
      <circle cx="26" cy="38" r="1.1" fill="#B89F88"/>
      <circle cx="39" cy="29" r="1" fill="#8FA3B5"/>
      <circle cx="44" cy="37" r="1.1" fill="#8FA3B5"/>
      ${gloss(19, 27, 2, 4, -15)}
      ${gloss(37, 27, 2, 4, -15)}
    `,

    // 305 — yogurt — Velvet Spoon (Vanilla Yogurt)
    305: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 20 22 L 44 22 L 42 48 C 42 50, 22 50, 22 48 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
      <rect x="18" y="16" width="28" height="6" rx="3" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <rect x="21" y="29" width="22" height="12" fill="${c}" opacity="0.55"/>
      <path d="M 29 35 L 35 35 M 32 32 L 32 38" stroke="#E5C675" stroke-width="2" stroke-linecap="round"/>
    `,

    // 306 — oat_milk — Oat & Meadow (Barista Oat Milk)
    306: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 20 21 L 32 12 L 44 21 L 44 49 L 20 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 20 21 L 44 21" stroke="${INK}" stroke-width="1.9"/>
      <rect x="23" y="27" width="18" height="16" rx="3" fill="${CREAM}" opacity="0.85"/>
      <path d="M 32 40 L 32 30 M 32 37 L 28 34 M 32 34 L 36 31" stroke="#8FB085" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 307 — iced_latte — Café Breve (Chilled Latte)
    307: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <line x1="37" y1="9" x2="33" y2="21" stroke="#D9A79C" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 20 21 L 44 21 L 41 49 C 41 51, 23 51, 23 49 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 21 26 C 26 24, 30 31, 35 28 C 39 26, 42 29, 43 27 L 43 21 L 21 21 Z" fill="${CREAM}" opacity="0.85"/>
      <path d="M 18 21 C 18 14, 46 14, 46 21 Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
    `,

    // 308 — kefir — Flora Cultured (Berry Kefir)
    308: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#F5DCE4" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.88"/>
      <circle cx="30" cy="37" r="2.2" fill="#DE8B94"/>
      <circle cx="34.5" cy="37" r="2.2" fill="#DE8B94"/>
    `,

    // 309 — ice_cream — Cremeria Alba (Gelato Pint)
    309: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 19 23 L 45 23 L 42 49 C 42 51, 22 51, 22 49 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="17" y="17.5" width="30" height="5.5" rx="2.8" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="32" cy="36" rx="8.5" ry="6" fill="${CREAM}" opacity="0.88"/>
      <path d="M 29 36 C 29 33, 35 33, 35 36" fill="${c}"/>
    `,

    // 310 — lemonade — Citrus Press (Sparkling Citrus)
    310: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#DCE5D7" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.88"/>
      <circle cx="32" cy="37" r="3.4" fill="#E5CE7B"/>
    `,

    /* ========================================================================
       PACK 4: SWEET TREATS (401–410)
       ======================================================================== */
    // 401 — cupcake — Rosie’s Bake Shop (Rose Cupcake)
    401: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 19 34 L 45 34 L 42 49 C 42 51, 22 51, 22 49 Z" fill="#E8DFD3" stroke="${INK}" stroke-width="2"/>
      <line x1="25" y1="34" x2="26" y2="49" stroke="#CBBFB0" stroke-width="1.5"/>
      <line x1="32" y1="34" x2="32" y2="49" stroke="#CBBFB0" stroke-width="1.5"/>
      <line x1="39" y1="34" x2="38" y2="49" stroke="#CBBFB0" stroke-width="1.5"/>
      <!-- Smooth piped frosting swirl peak -->
      <path d="M 16.5 34 C 15.5 28.5, 20 26.5, 21.5 25 C 20 21.5, 24.5 19, 26.5 18 C 26.5 14.5, 31 13, 33.5 11.5 C 33 14.5, 36.5 16.5, 37.5 18.5 C 40.5 19.5, 43.5 22, 42.5 25 C 44.5 26.5, 48.5 28.5, 47.5 34 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Curved swirl ridges -->
      <path d="M 21.5 25 C 26 27.5, 36 27, 42.5 25" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M 26.5 18.2 C 30 20.2, 34.5 20, 37.5 18.5" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Soft cream highlight -->
      <path d="M 21 30.5 Q 32 28.5 43 30.5" fill="none" stroke="${CREAM}" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
      <circle cx="32" cy="11" r="3.2" fill="#E48894" stroke="${INK}" stroke-width="1.7"/>
    `,

    // 402 — donut — Uji Crumb (Matcha Donut)
    402: (c) => `
      ${softShadow(32, 52, 17, 2.8)}
      <circle cx="32" cy="33" r="19.5" fill="#E8C794" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 15 C 36.5 15, 39.5 17.2, 42.5 18.8 C 45.5 20.4, 49.5 24.5, 49.6 29.5 C 49.7 33.5, 47.6 36.5, 46.8 39.8 C 46.0 43.2, 42.2 47.6, 37.5 48.6 C 34.0 49.3, 30.0 49.3, 26.5 48.6 C 21.8 47.6, 18.0 43.2, 17.2 39.8 C 16.4 36.5, 14.3 33.5, 14.4 29.5 C 14.5 24.5, 18.5 20.4, 21.5 18.8 C 24.5 17.2, 27.5 15, 32 15 Z" fill="${c}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="32" cy="33" r="6" fill="#F8F5F0" stroke="${INK}" stroke-width="2"/>
      <circle cx="23" cy="22" r="1.4" fill="${CREAM}"/>
      <circle cx="32" cy="19" r="1.4" fill="#F29CA3"/>
      <circle cx="41" cy="23" r="1.4" fill="${CREAM}"/>
      <circle cx="20" cy="36" r="1.4" fill="#F29CA3"/>
      <circle cx="44" cy="35" r="1.4" fill="${CREAM}"/>
      <circle cx="32" cy="45" r="1.4" fill="#F29CA3"/>
    `,

    // 403 — shortcake — Fraise Patisserie (Berry Shortcake)
    403: () => `
      ${softShadow(32, 51, 18, 2.8)}
      <polygon points="14,30 49,21 50,46 14,46" fill="#F4DFBA" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="14,36 50,36 50,40 14,40" fill="${CREAM}"/>
      <polygon points="14,30 49,21 50,26 14,33" fill="${CREAM}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M 28 25 C 27 19, 32 14, 36 16 C 39 18, 38 24, 34 25 Z" fill="#E68A96" stroke="${INK}" stroke-width="1.7"/>
      <path d="M 32 15 L 36 13" stroke="#7B9470" stroke-width="2" stroke-linecap="round"/>
    `,

    // 404 — cookie — Biscuit Tin (Almond Sablé)
    404: (c) => `
      ${softShadow(32, 52, 17, 2.8)}
      <circle cx="32" cy="33" r="19" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="24" cy="25" r="2.4" fill="#7D5E4F"/>
      <circle cx="39" cy="24" r="2.1" fill="#7D5E4F"/>
      <circle cx="33" cy="33" r="2.6" fill="#7D5E4F"/>
      <circle cx="23" cy="39" r="2.2" fill="#7D5E4F"/>
      <circle cx="40" cy="40" r="2.4" fill="#7D5E4F"/>
    `,

    // 405 — chocolate — Atelier Cacao (Sea Salt Truffle)
    405: (c) => `
      ${softShadow(32, 53, 15, 2.6)}
      <rect x="17" y="13" width="30" height="39" rx="5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="21" y="17" width="9" height="6" rx="1.2" fill="#C9A392" opacity="0.45"/>
      <rect x="34" y="17" width="9" height="6" rx="1.2" fill="#C9A392" opacity="0.45"/>
      <path d="M 17 26 L 24 29 L 32 25 L 40 29 L 47 26 L 47 49 C 47 51, 17 51, 17 49 Z" fill="#F2DDD8" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <rect x="23" y="34" width="18" height="10" rx="2" fill="${CREAM}" stroke="#D8B47C" stroke-width="1.4"/>
    `,

    // 406 — macaron — Maison Pastille (Pastel Macarons)
    406: (c) => `
      ${softShadow(32, 50, 17, 2.8)}
      <path d="M 15 27 C 15 16, 49 16, 49 27 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 16 27 Q 19 29 22 27 Q 25 29 28 27 Q 31 29 34 27 Q 37 29 40 27 Q 43 29 46 27 L 48 27" fill="none" stroke="${INK}" stroke-width="1.6"/>
      <rect x="16" y="28" width="32" height="6.5" rx="3.2" fill="#DCE5D7" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 15 35 C 15 46, 49 46, 49 35 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      ${gloss(24, 21, 4, 1.5, -15)}
    `,

    // 407 — custard — Crème Douce (Caramel Flan)
    407: (c) => `
      ${softShadow(32, 50, 19, 2.8)}
      <ellipse cx="32" cy="46" rx="21" ry="4.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 17 45 L 22 20 C 23 17, 41 17, 42 20 L 47 45 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 20 26 C 24 29, 27 24, 32 27 C 37 30, 40 25, 44 26 L 42 20 C 41 17, 23 17, 22 20 Z" fill="#B5754A"/>
    `,

    // 408 — candy — Sucre Rose (Peach Bonbons)
    408: (c) => `
      ${softShadow(32, 48, 17, 2.6)}
      <polygon points="10,24 19,33 10,42 13,33" fill="#F7DFD8" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <polygon points="54,24 45,33 54,42 51,33" fill="#F7DFD8" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <rect x="17" y="21" width="30" height="24" rx="12" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 24 22 C 28 29, 28 37, 24 44 M 38 22 C 42 29, 42 37, 38 44" fill="none" stroke="${CREAM}" stroke-width="2.4" opacity="0.7"/>
    `,

    // 409 — lollipop — Sugarplum Confectionery (Swirl Lollipop)
    409: (c) => `
      ${softShadow(32, 54, 11, 2.2)}
      <line x1="32" y1="39" x2="32" y2="53" stroke="#D8C3A5" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="32" y1="39" x2="32" y2="53" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="32" cy="25" r="15" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 25 C 32 21, 36 21, 36 25 C 36 30, 27 30, 27 24 C 27 17, 39 17, 39 25 C 39 33, 24 34, 23 24" fill="none" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round"/>
    `,

    // 410 — birthday_cake — Meringue & Co. (Chiffon Cake)
    410: (c) => `
      ${softShadow(32, 52, 19, 2.8)}
      <rect x="14" y="28" width="36" height="21" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="18" width="24" height="11" rx="5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <line x1="32" y1="11" x2="32" y2="18" stroke="#E48894" stroke-width="2.5"/>
      <circle cx="32" cy="9.5" r="2" fill="#F2B86B"/>
      <path d="M 14 35 Q 20 39 26 35 Q 32 39 38 35 Q 44 39 50 35" fill="none" stroke="${CREAM}" stroke-width="2.4" stroke-linecap="round"/>
    `,

    /* ========================================================================
       PACK 5: ARTISANAL PANTRY (501–510)
       ======================================================================== */
    // 501 — honey — Meadowlark Apiary (Blossom Honey)
    501: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 22 20 L 42 20 C 47 26, 47 45, 41 49 L 23 49 C 17 45, 17 26, 22 20 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="21" y="13" width="22" height="7" rx="3.5" fill="#F5EFE6" stroke="${INK}" stroke-width="1.9"/>
      <line x1="21" y1="18" x2="43" y2="18" stroke="#D9A79C" stroke-width="2"/>
      <polygon points="32,27 38,30.5 38,37.5 32,41 26,37.5 26,30.5" fill="${CREAM}" opacity="0.9"/>
      ${gloss(21, 29, 1.5, 5, 12)}
    `,

    // 502 — coffee — Daybreak Roasters (Roast Beans)
    502: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 19 15 L 45 15 L 47 49 C 47 51, 17 51, 17 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="19" y1="20" x2="45" y2="20" stroke="${INK}" stroke-width="1.7"/>
      <rect x="21" y="25" width="22" height="18" rx="3" fill="${CREAM}" opacity="0.92"/>
      <ellipse cx="32" cy="34" rx="3.5" ry="5" transform="rotate(-20 32 34)" fill="#7A5A49"/>
      <path d="M 31 30 Q 33 34 33 38" fill="none" stroke="${CREAM}" stroke-width="1.3" stroke-linecap="round"/>
    `,

    // 503 — olive_oil — Villa Ulivo (Estate Olive Oil)
    503: (c) => `
      ${softShadow(32, 53, 13, 2.5)}
      <rect x="28" y="10" width="8" height="6" rx="2" fill="#C9A679" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 28 16 L 36 16 L 36 23 L 43 29 L 43 49 C 43 51, 21 51, 21 49 L 21 29 L 28 23 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22.5" y="31" width="19" height="13" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <ellipse cx="32" cy="38" rx="2.8" ry="4" fill="#8FB085"/>
      <path d="M 32 34 L 35 31" stroke="#6E8C63" stroke-width="1.7" stroke-linecap="round"/>
    `,

    // 504 — jam — Copper Kettle (Fig Preserve)
    504: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="21" width="28" height="29" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 17 15 C 17 12, 47 12, 47 15 L 48 21 Q 44 23 40 21 Q 36 23 32 21 Q 28 23 24 21 Q 20 23 16 21 Z" fill="#F7E4E1" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="28" width="20" height="15" rx="3" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="35.5" r="3.5" fill="#B57589"/>
    `,

    // 505 — pasta — Pastificio Sole (Bronze Fusilli)
    505: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="14" width="28" height="36" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="22" y="21" width="20" height="22" rx="4" fill="#F2E4CE" stroke="${INK}" stroke-width="1.5"/>
      <g fill="#E5C47B" stroke="${INK}" stroke-width="1.2">
        <polygon points="25,28 31,32 25,36"/>
        <polygon points="39,28 33,32 39,36"/>
        <rect x="30.5" y="30" width="3" height="4" rx="1"/>
      </g>
    `,

    // 506 — rice — Silver Grain (Jasmine Rice)
    506: (c) => `
      ${softShadow(32, 52, 16, 2.8)}
      <path d="M 18 16 L 46 16 L 48 48 C 48 50, 16 50, 16 48 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 18 21 L 46 21" stroke="#8FA3B5" stroke-width="2.5"/>
      <circle cx="32" cy="35" r="8" fill="${CREAM}" stroke="#8FA3B5" stroke-width="1.5"/>
      <ellipse cx="30" cy="34" rx="1.6" ry="3" transform="rotate(-15 30 34)" fill="#D9D2C5"/>
      <ellipse cx="34.5" cy="36" rx="1.6" ry="3" transform="rotate(20 34.5 36)" fill="#D9D2C5"/>
    `,

    // 507 — salt — Tide & Brine (Flaky Sea Salt)
    507: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#C9A87C" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 20 43 Q 26 38 32 42 Q 38 37 44 43 L 44 47 C 44 49, 20 49, 20 47 Z" fill="${CREAM}"/>
      <rect x="23" y="26" width="18" height="10" rx="2" fill="${CREAM}" opacity="0.9"/>
    `,

    // 508 — chestnut — Autumn Woods (Roasted Chestnuts)
    508: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 19 15 L 45 15 L 47 49 C 47 51, 17 51, 17 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="19" y1="20" x2="45" y2="20" stroke="${INK}" stroke-width="1.7"/>
      <rect x="21" y="25" width="22" height="18" rx="4" fill="${CREAM}" opacity="0.92"/>
      <path d="M 32 28 C 36 30, 38 35, 36 38 C 34 39, 30 39, 28 38 C 26 35, 28 30, 32 28 Z" fill="#8C6249"/>
    `,

    // 509 — chili — La Vera Pantry (Smoked Paprika)
    509: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#4E4640" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 19 37 L 45 37 L 45 47 C 45 49, 19 49, 19 47 Z" fill="#C46B54" opacity="0.8"/>
      <rect x="22" y="25" width="20" height="11" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <path d="M 29 33 C 31 28, 35 28, 36 31" fill="none" stroke="#C46B54" stroke-width="2" stroke-linecap="round"/>
    `,

    // 510 — peanut_butter — Stoneground Nut Co. (Almond Butter)
    510: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#8FA3B5" stroke="${INK}" stroke-width="1.9"/>
      <rect x="21" y="27" width="22" height="15" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 28 34 C 28 31, 32 31, 32 33 C 32 31, 36 31, 36 34 C 36 37, 32 37, 32 35 C 32 37, 28 37, 28 34 Z" fill="#C99B63"/>
    `,

/* ========================================================================
       PACK 6: ASIAN STREET & SNACK BAR (601–610)
       ======================================================================== */
    // 601 — takoyaki — Osaka Cart (Octopus Takoyaki)
    601: (c) => `
      ${softShadow(32, 51, 19, 2.8)}
      <path d="M 11 35 L 53 35 L 47 47 C 46 49, 18 49, 17 47 Z" fill="#DFC39D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="21" cy="31" r="7.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="32" cy="29" r="8" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="43" cy="31" r="7.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 17 28 Q 21 25 25 28 M 28 26 Q 32 23 36 26 M 39 28 Q 43 25 47 28" fill="none" stroke="#8C583A" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 19 30 Q 21 28 23 30 M 30 28 Q 32 26 34 28 M 41 30 Q 43 28 45 30" fill="none" stroke="${CREAM}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="32" cy="24" r="1.2" fill="#7B9470"/>
      <circle cx="21" cy="26" r="1.1" fill="#7B9470"/>
      <circle cx="43" cy="26" r="1.1" fill="#7B9470"/>
    `,

    // 602 — taiyaki — Koi Pastry (Red Bean Taiyaki)
    602: (c) => `
      ${softShadow(32, 50, 19, 2.6)}
      <path d="M 12 32 C 16 19, 34 17, 43 26 L 52 19 L 49 32 L 52 45 L 43 38 C 34 47, 16 45, 12 32 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="20" cy="29" r="1.8" fill="${INK}"/>
      <path d="M 27 25 C 29 29, 29 35, 27 39 M 33 24 C 35 29, 35 35, 33 39" fill="none" stroke="#B5844A" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="30" cy="32" rx="4" ry="2.2" fill="#A86872" opacity="0.55"/>
      ${gloss(23, 23, 3.5, 1.3, -15)}
    `,

    // 603 — onigiri — Kome Corner (Plum Onigiri)
    603: () => `
      ${softShadow(32, 52, 16, 2.6)}
      <path d="M 32 14 C 38 14, 50 38, 48 45 C 46 50, 18 50, 16 45 C 14 38, 26 14, 32 14 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
      <rect x="25" y="38" width="14" height="11" rx="2" fill="#4E5B53" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="32" cy="28" r="2.8" fill="#E6969F"/>
    `,

    // 604 — katsu_sando — Tokyo Bakery (Crispy Katsu Sando)
    604: (c) => `
      ${softShadow(32, 50, 19, 2.8)}
      <rect x="13" y="18" width="38" height="30" rx="6" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
      <rect x="13" y="27" width="38" height="12" rx="5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 15 27 L 49 27" stroke="#7A4B34" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 16 39 Q 24 41 32 39 Q 40 41 48 39" fill="none" stroke="#9AB38E" stroke-width="2" stroke-linecap="round"/>
      <line x1="20" y1="33" x2="23" y2="33" stroke="#B58044" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="30" y1="32" x2="34" y2="32" stroke="#B58044" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="40" y1="34" x2="43" y2="34" stroke="#B58044" stroke-width="1.6" stroke-linecap="round"/>
    `,

    // 605 — tteokbokki — Myeongdong Cup (Spicy Tteokbokki)
    605: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <ellipse cx="26" cy="21" rx="4.5" ry="2.6" transform="rotate(-22 26 21)" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <ellipse cx="37" cy="21" rx="4.5" ry="2.6" transform="rotate(18 37 21)" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <ellipse cx="32" cy="19" rx="4.5" ry="2.6" fill="#E8A698" stroke="${INK}" stroke-width="1.7"/>
      <path d="M 18 23 L 46 23 L 42 49 C 42 51, 22 51, 22 49 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="20" y="30" width="24" height="11" fill="${c}" opacity="0.82"/>
      <circle cx="31" cy="17" r="1.2" fill="#7B9470"/>
      <circle cx="35" cy="18" r="1" fill="${CREAM}"/>
    `,

    // 606 — boba_tea — Boba & Co. (Brown Sugar Boba)
    606: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <line x1="37" y1="9" x2="33" y2="21" stroke="#E29EA8" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M 20 21 L 44 21 L 41 49 C 41 51, 23 51, 23 49 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 21 26 C 25 31, 28 25, 32 30 C 36 34, 39 27, 43 31" fill="none" stroke="#8C6249" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="26" cy="45" r="2.2" fill="#5A4237"/>
      <circle cx="32" cy="46" r="2.2" fill="#5A4237"/>
      <circle cx="38" cy="45" r="2.2" fill="#5A4237"/>
      <circle cx="29" cy="41.5" r="2" fill="#5A4237"/>
      <circle cx="35" cy="41.5" r="2" fill="#5A4237"/>
      <path d="M 18 21 C 18 15, 46 15, 46 21 Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
    `,

    // 607 — cup_ramen — Night Stall (Cup Noodles)
    607: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 21 22 C 25 17, 39 17, 43 22" fill="#F2D8A7" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="32" cy="20" r="3.4" fill="${CREAM}" stroke="${INK}" stroke-width="1.4"/>
      <path d="M 32 20 C 32 18.8, 33.6 18.8, 33.6 20 C 33.6 21.4, 30.6 21.4, 30.6 19.8" fill="none" stroke="#E68A96" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M 18 23 L 46 23 L 42 49 C 42 51, 22 51, 22 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="20" y="30" width="24" height="11" fill="${CREAM}" opacity="0.92"/>
      <path d="M 24 35.5 Q 28 33 32 35.5 Q 36 38 40 35.5" fill="none" stroke="#D89B56" stroke-width="2" stroke-linecap="round"/>
    `,

    // 608 — pocky_sticks — Glico & Co. (Strawberry Biscuit Sticks)
    608: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <line x1="25" y1="11" x2="27" y2="23" stroke="#E4C294" stroke-width="3" stroke-linecap="round"/>
      <line x1="25" y1="11" x2="26.2" y2="18" stroke="#E88D9E" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="10" x2="32" y2="23" stroke="#E4C294" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="10" x2="32" y2="17" stroke="#E88D9E" stroke-width="3" stroke-linecap="round"/>
      <line x1="39" y1="11" x2="37" y2="23" stroke="#E4C294" stroke-width="3" stroke-linecap="round"/>
      <line x1="39" y1="11" x2="37.8" y2="18" stroke="#E88D9E" stroke-width="3" stroke-linecap="round"/>
      <rect x="19" y="21" width="26" height="29" rx="5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="35" r="3.4" fill="#E68A96"/>
    `,

    // 609 — dango — Kyoto Tea House (Hanami Dango)
    609: () => `
      ${softShadow(32, 52, 15, 2.6)}
      <line x1="15" y1="49" x2="49" y2="15" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="40" r="7.5" fill="#A3C296" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="33" cy="31" r="7.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="42" cy="22" r="7.5" fill="#E8AEBD" stroke="${INK}" stroke-width="1.9"/>
    `,

    // 610 — egg_tart — Kowloon Bake (Flaky Egg Tart)
    610: (c) => `
      ${softShadow(32, 51, 19, 2.8)}
      <path d="M 13 31 L 51 31 L 46 46 C 45 49, 19 49, 18 46 Z" fill="#E6BE86" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 21 31 L 23 47 M 28 31 L 29 48 M 36 31 L 35 48 M 43 31 L 41 47" stroke="#C49658" stroke-width="1.5"/>
      <ellipse cx="32" cy="30" rx="20" ry="8" fill="#F2D7A8" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="30" rx="15.5" ry="5.6" fill="${c}"/>
      ${gloss(27, 29, 4.5, 1.6, -12)}
    `,

    /* ========================================================================
       PACK 7: BOTANICAL APOTHECARY (701–710)
       ======================================================================== */
    // 701 — lavender — Provence Balm (Lavender Salve)
    701: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3.5" fill="${CREAM}" opacity="0.92"/>
      <line x1="32" y1="40" x2="32" y2="30" stroke="#7B9470" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="30" cy="31" r="1.6" fill="#9A88B5"/>
      <circle cx="34" cy="32" r="1.6" fill="#9A88B5"/>
      <circle cx="30" cy="35" r="1.6" fill="#9A88B5"/>
      <circle cx="34" cy="36" r="1.6" fill="#9A88B5"/>
    `,

    // 702 — tea — Kyoto Leaf (Matcha Tin)
    702: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="19" y="15" width="26" height="35" rx="7" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="16" rx="12" ry="3.2" fill="#E8DFD3" stroke="${INK}" stroke-width="1.8"/>
      <rect x="21" y="25" width="22" height="15" fill="${CREAM}" opacity="0.9"/>
      <path d="M 27 33 Q 32 27 37 33 Q 32 39 27 33 Z" fill="#7B9470"/>
    `,

    // 703 — soap — Savon Doux (Oatmeal Soap)
    703: (c) => `
      ${softShadow(32, 49, 18, 2.8)}
      <rect x="13" y="21" width="38" height="25" rx="11" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="18" y="25" width="28" height="17" rx="7" fill="none" stroke="${CREAM}" stroke-width="1.7" opacity="0.8"/>
      <circle cx="47" cy="16" r="4.2" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="52" cy="23" r="2.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.5"/>
    `,

    // 704 — candle — Kiso Studio (Hinoki Candle)
    704: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 32 10 C 35 14, 35 18, 32 19 C 29 18, 29 14, 32 10 Z" fill="#F2B86B" stroke="${INK}" stroke-width="1.6"/>
      <rect x="19" y="22" width="26" height="28" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="22" y="28" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.9"/>
      <line x1="26" y1="36" x2="38" y2="36" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
    `,

    // 705 — bouquet — Bloom & Stem (Dried Peonies)
    705: (c) => `
      ${softShadow(32, 53, 12, 2.4)}
      <polygon points="20,28 44,28 36,51 28,51" fill="#E6D5C1" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 26 36 L 38 36" stroke="#D9A79C" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="22" cy="22" r="7.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="42" cy="22" r="7.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="32" cy="17" r="8.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="32" cy="17" r="2.8" fill="#FFF3B8"/>
      <circle cx="22" cy="22" r="2.2" fill="#FFF3B8"/>
      <circle cx="42" cy="22" r="2.2" fill="#FFF3B8"/>
    `,

    // 706 — lotion — Botanica Dew (Rosehip Serum)
    706: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <path d="M 27 11 L 38 11 M 32 11 L 32 19" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <rect x="20" y="19" width="24" height="31" rx="9" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="23" y="26" width="18" height="17" rx="3.5" fill="${CREAM}" opacity="0.92"/>
      <path d="M 32 30 C 35 34, 35 38, 32 39 C 29 38, 29 34, 32 30 Z" fill="${c}"/>
    `,

    // 707 — hibiscus — Flora Infusions (Hibiscus Tea)
    707: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 19 15 L 45 15 L 47 49 C 47 51, 17 51, 17 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="19" y1="20" x2="45" y2="20" stroke="${INK}" stroke-width="1.7"/>
      <rect x="21" y="25" width="22" height="18" rx="3" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="34" r="2" fill="#E8B858"/>
      <circle cx="32" cy="30" r="2.1" fill="#D97284"/>
      <circle cx="35.8" cy="33" r="2.1" fill="#D97284"/>
      <circle cx="34.2" cy="37.2" r="2.1" fill="#D97284"/>
      <circle cx="29.8" cy="37.2" r="2.1" fill="#D97284"/>
      <circle cx="28.2" cy="33" r="2.1" fill="#D97284"/>
    `,

    // 708 — eucalyptus — Fern & Fog (Eucalyptus Stem)
    708: (c) => `
      ${softShadow(32, 52, 14, 2.5)}
      <polygon points="20,32 44,32 41,50 23,50" fill="#E2C7B5" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="18" y="28.5" width="28" height="5" rx="2.5" fill="#E2C7B5" stroke="${INK}" stroke-width="1.9"/>
      <line x1="32" y1="28.5" x2="32" y2="11" stroke="#6E8C63" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="26" cy="23" r="4" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="38" cy="21" r="4" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="27" cy="15" r="3.5" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="37" cy="14" r="3.2" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
    `,

    // 709 — chamomile — Chamomile Meadow (Chamomile Buds)
    709: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#F2E2BA" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3.5" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="35" r="2.4" fill="#E5BE5C"/>
      <circle cx="32" cy="30.5" r="1.6" fill="#D9D2C5"/>
      <circle cx="32" cy="39.5" r="1.6" fill="#D9D2C5"/>
      <circle cx="27.5" cy="35" r="1.6" fill="#D9D2C5"/>
      <circle cx="36.5" cy="35" r="1.6" fill="#D9D2C5"/>
    `,

    // 710 — succulent — Terracotta Pots (Potted Echeveria)
    710: (c) => `
      ${softShadow(32, 52, 14, 2.5)}
      <polygon points="20,32 44,32 41,50 23,50" fill="#EAE2D6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="18" y="28.5" width="28" height="5" rx="2.5" fill="#EAE2D6" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="23" cy="22" rx="5.5" ry="8.5" transform="rotate(-28 23 22)" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="41" cy="22" rx="5.5" ry="8.5" transform="rotate(28 41 22)" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="32" cy="18" rx="5" ry="9.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
    `,

    /* ========================================================================
       PACK 8: COZY BEVERAGES & CAFÉ (801–810)
       ======================================================================== */
    // 801 — cold_brew — Slow Drip Coffee (Velvet Cold Brew)
    801: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#D8C3A5" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.92"/>
      <ellipse cx="32" cy="37" rx="2.6" ry="3.8" transform="rotate(-20 32 37)" fill="#6E4E3B"/>
    `,

    // 802 — rose_latte — Damask Café (Rosewater Latte)
    802: (c) => `
      ${softShadow(32, 50, 16, 2.6)}
      <path d="M 45 27 C 52 27, 52 39, 45 39" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M 18 24 L 46 24 L 44 43 C 43 48, 21 48, 20 43 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="24" rx="14" ry="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 28 24 C 30 22, 34 22, 36 24" fill="none" stroke="#D9A79C" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 803 — yuzu_soda — Yuzu Press (Yuzu Fizz Can)
    803: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="19" y="15" width="26" height="35" rx="7" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="16" rx="12" ry="3.2" fill="#DCE5D7" stroke="${INK}" stroke-width="1.8"/>
      <rect x="21" y="25" width="22" height="15" fill="${CREAM}" opacity="0.9"/>
      <circle cx="32" cy="32.5" r="4.2" fill="#ECD088"/>
      <circle cx="40" cy="21" r="1.4" fill="${CREAM}"/>
      <circle cx="24" cy="44" r="1.3" fill="${CREAM}"/>
    `,

    // 804 — hojicha — Nara Tea Co. (Roasted Hojicha)
    804: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="20" y="18" width="24" height="32" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="19" y="13" width="26" height="6" rx="2.5" fill="#B58E65" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="25" width="20" height="17" rx="2" fill="${CREAM}" opacity="0.92"/>
      <path d="M 28 34 Q 32 28 36 34 Q 32 40 28 34 Z" fill="#8C6249"/>
    `,

    // 805 — peach_nectar — Bellini Orchards (White Peach Nectar)
    805: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#E8DFD3" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.9"/>
      <circle cx="32" cy="37" r="3.6" fill="#E5A28E"/>
    `,

    // 806 — chai_blend — Cardamom House (Spiced Chai Tin)
    806: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="19" y="15" width="26" height="35" rx="7" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="16" rx="12" ry="3.2" fill="#F2DEC4" stroke="${INK}" stroke-width="1.8"/>
      <rect x="21" y="25" width="22" height="15" fill="${CREAM}" opacity="0.92"/>
      <path d="M 32 28 L 32 37 M 28 30 L 36 35 M 36 30 L 28 35" stroke="#A87449" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 807 — elderflower — Hedgerow Tonics (Elderflower Cordial)
    807: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#DCE5D7" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="37" r="2" fill="#96B287"/>
      <circle cx="28" cy="35" r="1.4" fill="#96B287"/>
      <circle cx="36" cy="39" r="1.4" fill="#96B287"/>
    `,

    // 808 — cocoa_mix — Chocolaterie Alpine (Hot Cocoa)
    808: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="19" y="15" width="26" height="35" rx="7" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="16" rx="12" ry="3.2" fill="#F5DFD8" stroke="${INK}" stroke-width="1.8"/>
      <rect x="21" y="25" width="22" height="15" fill="${CREAM}" opacity="0.92"/>
      <rect x="28" y="30" width="8" height="6" rx="2" fill="#F2DDD8" stroke="#8C6249" stroke-width="1.4"/>
    `,

    // 809 — coconut_water — Paloma Grove (Coco Water)
    809: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 20 20 L 32 13 L 44 20 L 44 49 L 20 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="33" y="12" width="6" height="4" rx="1.5" fill="#8FB085" stroke="${INK}" stroke-width="1.6"/>
      <rect x="22" y="25" width="20" height="18" rx="3" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="34" r="5" fill="#8C6D58"/>
      <circle cx="32" cy="34" r="3" fill="${CREAM}"/>
    `,

    // 810 — kombucha — Wild Ferment (Hibiscus Kombucha)
    810: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#C9A87C" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="31" width="20" height="12" rx="2" fill="${CREAM}" opacity="0.92"/>
      <path d="M 27 37 Q 32 32 37 37 Q 32 42 27 37 Z" fill="#8FB085"/>
    `,

    /* ========================================================================
       PACK 9: FROZEN GELATO & TREATS (901–910)
       ======================================================================== */
    // 901 — pistachio_gelato — Bronte Gelateria (Pistachio Gelato)
    901: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 19 23 L 45 23 L 42 49 C 42 51, 22 51, 22 49 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="17" y="17.5" width="30" height="5.5" rx="2.8" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="32" cy="36" rx="8.5" ry="6" fill="${CREAM}" opacity="0.9"/>
      <ellipse cx="32" cy="36" rx="3" ry="4.2" transform="rotate(-18 32 36)" fill="#7B9470"/>
      <line x1="32" y1="32" x2="32" y2="40" stroke="${CREAM}" stroke-width="1.2"/>
    `,

    // 902 — mango_sorbet — Sorbetto Sole (Alphonso Sorbet)
    902: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 19 23 L 45 23 L 42 49 C 42 51, 22 51, 22 49 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="17" y="17.5" width="30" height="5.5" rx="2.8" fill="#FFF3D1" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="32" cy="36" rx="8.5" ry="6" fill="${CREAM}" opacity="0.9"/>
      <path d="M 28 36 C 29 32, 35 32, 36 36 C 35 40, 29 40, 28 36 Z" fill="#E8A858"/>
    `,

    // 903 — sakura_mochi — Mochi & Co. (Sakura Mochi)
    903: (c) => `
      ${softShadow(32, 51, 20, 2.8)}
      <rect x="11" y="42" width="42" height="6" rx="3" fill="#D8B894" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 14 42 C 14 29, 32 29, 32 42 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 42 C 32 29, 50 29, 50 42 Z" fill="#DCE5D7" stroke="${INK}" stroke-width="2"/>
      <circle cx="21" cy="34" r="1" fill="${CREAM}"/>
      <circle cx="39" cy="34" r="1" fill="${CREAM}"/>
    `,

    // 904 — berry_pop — Paleta Creamery (Raspberry Cream Bar)
    904: (c) => `
      ${softShadow(32, 54, 10, 2.2)}
      <rect x="29" y="40" width="6" height="13" rx="3" fill="#E6C79C" stroke="${INK}" stroke-width="1.9"/>
      <rect x="19" y="13" width="26" height="29" rx="12" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 19 30 C 24 27, 29 33, 34 29 C 38 26, 42 30, 45 29 L 45 33 C 45 38, 40 42, 34 42 L 30 42 C 24 42, 19 38, 19 33 Z" fill="${CREAM}" opacity="0.85"/>
      ${gloss(24, 20, 1.8, 5, 0)}
    `,

    // 905 — affogato_cup — Madagascar Cream (Vanilla Bean Tub)
    905: (c) => `
      ${softShadow(32, 51, 15, 2.6)}
      <path d="M 18 25 L 46 25 L 43 46 C 42 49, 22 49, 21 46 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
      <path d="M 20 25 C 21 17, 43 17, 44 25 Z" fill="#FFF7E8" stroke="${INK}" stroke-width="1.8"/>
    `,

    // 906 — choco_tartufo — Piemonte Sweets (Hazelnut Tartufo)
    906: (c) => `
      ${softShadow(32, 52, 16, 2.8)}
      <circle cx="32" cy="33" r="18" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 20 26 Q 32 21 44 26 M 18 33 Q 32 28 46 33 M 20 40 Q 32 35 44 40" fill="none" stroke="#5A3F32" stroke-width="2" stroke-linecap="round"/>
    `,

    // 907 — yuzu_granita — Sicilia Ice (Citrus Granita)
    907: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <path d="M 20 22 L 44 22 L 42 48 C 42 50, 22 50, 22 48 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 18 22 C 21 15, 29 14, 32 16 C 35 14, 43 15, 46 22 Z" fill="#FFF7D6" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="39" cy="16" r="4" fill="#ECD088" stroke="${INK}" stroke-width="1.6"/>
    `,

    // 908 — melon_ice — Hokkaido Frost (Melon Bar)
    908: (c) => `
      ${softShadow(32, 54, 10, 2.2)}
      <rect x="29" y="40" width="6" height="13" rx="3" fill="#E6C79C" stroke="${INK}" stroke-width="1.9"/>
      <rect x="19" y="13" width="26" height="29" rx="12" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="28" cy="24" r="1.2" fill="${INK}"/>
      <circle cx="36" cy="22" r="1.2" fill="${INK}"/>
      <circle cx="32" cy="29" r="1.2" fill="${INK}"/>
    `,

    // 909 — churro_bites — Canela Creamery (Cinnamon Ice Bites)
    909: (c) => `
      ${softShadow(32, 52, 19, 2.8)}
      <rect x="13" y="21" width="38" height="28" rx="6" fill="#E8DFD3" stroke="${INK}" stroke-width="2"/>
      <rect x="18" y="25" width="12" height="9" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
      <rect x="34" y="25" width="12" height="9" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
      <rect x="18" y="36" width="12" height="9" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
      <rect x="34" y="36" width="12" height="9" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
    `,

    // 910 — parfait_jar — Parfait Maison (Berry Parfait Jar)
    910: (c) => `
      ${softShadow(32, 53, 13, 2.4)}
      <path d="M 21 19 L 43 19 L 39 40 C 38 43, 26 43, 25 40 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
      <path d="M 22 26 L 42 26 L 41 32 L 23 32 Z" fill="${c}"/>
      <path d="M 24 35 L 40 35 L 39 40 L 25 40 Z" fill="#D8B47C"/>
      <line x1="32" y1="42" x2="32" y2="49" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="32" cy="50" rx="9" ry="2.8" fill="${CREAM}" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="32" cy="16" r="3.5" fill="#E68A96" stroke="${INK}" stroke-width="1.6"/>
    `,

    /* ========================================================================
       PACK 10: ARTISANAL SPICES & OILS (1001–1010)
       ======================================================================== */
    // 1001 — truffle_oil — Alba Reserve (White Truffle Oil)
    1001: (c) => `
      ${softShadow(32, 53, 13, 2.5)}
      <rect x="28" y="10" width="8" height="6" rx="2" fill="#4E4640" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 28 16 L 36 16 L 36 23 L 43 29 L 43 49 C 43 51, 21 51, 21 49 L 21 29 L 28 23 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22.5" y="31" width="19" height="13" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="37.5" r="3.6" fill="#5A4E46"/>
      <circle cx="30.8" cy="36.5" r="0.8" fill="${CREAM}" opacity="0.6"/>
    `,

    // 1002 — saffron_jar — La Mancha Spice (Saffron Threads)
    1002: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="21" width="28" height="29" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="14" width="24" height="7" rx="3.5" fill="#C9A87C" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 27 38 C 28 33, 30 31, 31 30 M 32 39 C 32 34, 33 31, 34 30 M 36 38 C 36 34, 37 32, 38 31" fill="none" stroke="#C96446" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 1003 — vanilla_bean — Bourbon Cured (Madagascar Vanilla)
    1003: (c) => `
      ${softShadow(32, 53, 13, 2.5)}
      <rect x="28" y="10" width="8" height="6" rx="2" fill="#8C6249" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 28 16 L 36 16 L 36 22 L 42 28 L 42 49 C 42 51, 22 51, 22 49 L 22 28 L 28 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="23" y="30" width="18" height="14" rx="2" fill="${CREAM}" opacity="0.92"/>
      <path d="M 28 41 L 35 33 M 30 41 L 37 33" stroke="#5A3F32" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 1004 — pink_salt — Khewra Mill (Pink Salt Mill)
    1004: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="21" y="19" width="22" height="31" rx="6" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 22 19 C 22 12, 42 12, 42 19 Z" fill="#C9A87C" stroke="${INK}" stroke-width="1.9"/>
      <polygon points="27,38 30,33 34,35 37,39 32,42" fill="${CREAM}" opacity="0.85"/>
      <polygon points="31,28 34,25 36,29" fill="${CREAM}" opacity="0.85"/>
    `,

    // 1005 — aged_balsamic — Modena Barrel (Aged Fig Balsamic)
    1005: (c) => `
      ${softShadow(32, 53, 13, 2.5)}
      <rect x="28" y="10" width="8" height="6" rx="2" fill="#8C5E49" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 28 16 L 36 16 L 36 23 L 43 29 L 43 49 C 43 51, 21 51, 21 49 L 21 29 L 28 23 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22.5" y="31" width="19" height="13" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <circle cx="30" cy="36" r="2.2" fill="#7A5268"/>
      <circle cx="34" cy="36" r="2.2" fill="#7A5268"/>
      <circle cx="32" cy="39.5" r="2.2" fill="#7A5268"/>
    `,

    // 1006 — yuzu_kosho — Kyushu Pantry (Green Yuzu Kosho)
    1006: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#ECD088" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <circle cx="32" cy="35" r="4" fill="#8FB085"/>
    `,

    // 1007 — sesame_oil — Goma Press (Toasted Sesame Oil)
    1007: (c) => `
      ${softShadow(32, 53, 13, 2.5)}
      <rect x="28" y="10" width="8" height="6" rx="2" fill="#C99B63" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 28 16 L 36 16 L 36 23 L 43 29 L 43 49 C 43 51, 21 51, 21 49 L 21 29 L 28 23 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22.5" y="31" width="19" height="13" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <ellipse cx="30" cy="37" rx="1.6" ry="2.8" transform="rotate(-20 30 37)" fill="#C99B63"/>
      <ellipse cx="34.5" cy="38" rx="1.6" ry="2.8" transform="rotate(20 34.5 38)" fill="#C99B63"/>
    `,

    // 1008 — lavender_sugar — Fleur de Sucre (Lavender Sugar)
    1008: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 32 30 L 33.2 33.8 L 37 35 L 33.2 36.2 L 32 40 L 30.8 36.2 L 27 35 L 30.8 33.8 Z" fill="#9A88B5"/>
    `,

    // 1009 — porcini_dust — Forest Forager (Porcini Powder)
    1009: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#E8DFD3" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 27 35 C 27 31, 37 31, 37 35 Z" fill="#8C6D58"/>
      <rect x="30.5" y="35" width="3" height="4.5" rx="1" fill="#C9B49E"/>
    `,

    // 1010 — citrus_zest — Valencia Confits (Candied Orange Peel)
    1010: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="20" width="28" height="30" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#DCE5D7" stroke="${INK}" stroke-width="1.9"/>
      <rect x="22" y="27" width="20" height="16" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 26 35 A 6 6 0 0 0 38 35 Z" fill="#E8B858"/>
    `,

    /* ========================================================================
       PACK 11: GLOBAL NOODLES & DUMPLINGS (1101–1110)
       ======================================================================== */
    // 1101 — matcha_soba — Togakushi Mills (Matcha Soba)
    1101: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="21" y="13" width="22" height="38" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="21" y="26" width="22" height="13" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/>
      <line x1="25" y1="15" x2="25" y2="25" stroke="#6E8C63" stroke-width="1.4"/>
      <line x1="30" y1="15" x2="30" y2="25" stroke="#6E8C63" stroke-width="1.4"/>
      <line x1="35" y1="15" x2="35" y2="25" stroke="#6E8C63" stroke-width="1.4"/>
      <line x1="39" y1="15" x2="39" y2="25" stroke="#6E8C63" stroke-width="1.4"/>
    `,

    // 1102 — sanuki_udon — Kagawa Noodle Co. (Sanuki Udon)
    1102: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 19 15 L 45 15 L 47 49 C 47 51, 17 51, 17 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="24" width="20" height="19" rx="3" fill="${CREAM}" opacity="0.92"/>
      <path d="M 26 30 C 30 28, 34 32, 38 30 M 26 35 C 30 33, 34 37, 38 35" fill="none" stroke="#8FA3B5" stroke-width="2.2" stroke-linecap="round"/>
    `,

    // 1103 — soup_dumpling — Bamboo Steamer (Xiao Long Bao)
    1103: (c) => `
      ${softShadow(32, 50, 17, 2.8)}
      <path d="M 15 36 C 15 24, 26 19, 32 16 C 38 19, 49 24, 49 36 C 49 45, 15 45, 15 36 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 20 L 24 28 M 32 20 L 32 30 M 32 20 L 40 28" stroke="#C9B496" stroke-width="1.6" stroke-linecap="round"/>
    `,

    // 1104 — har_gow — Pearl Dim Sum (Crystal Har Gow)
    1104: (c) => `
      ${softShadow(32, 49, 19, 2.8)}
      <path d="M 13 37 C 13 22, 51 22, 51 37 C 51 45, 13 45, 13 37 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="36" rx="11" ry="4.5" fill="#E8A29C" opacity="0.55"/>
      <path d="M 18 25 L 20 31 M 25 23 L 26 30 M 32 22 L 32 30 M 39 23 L 38 30 M 46 25 L 44 31" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    `,

    // 1105 — char_siu_bao — Lotus Bun Bakery (Fluffy Lotus Bao)
    1105: (c) => `
      ${softShadow(32, 50, 18, 2.8)}
      <path d="M 14 37 C 14 21, 50 21, 50 37 C 50 45, 14 45, 14 37 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="18" y="44" width="28" height="4" rx="2" fill="#E8DFD3" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="32" cy="28" r="2.2" fill="#E2A2AE"/>
      <circle cx="29.5" cy="30.5" r="1.6" fill="#E2A2AE"/>
      <circle cx="34.5" cy="30.5" r="1.6" fill="#E2A2AE"/>
    `,

    // 1106 — pho_kit — Saigon Herb Co. (Anise Pho Kit)
    1106: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 16 26 C 19 20, 45 20, 48 26" fill="#F2E4CE" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="38" cy="23" rx="4" ry="2" transform="rotate(-15 38 23)" fill="#8FB085"/>
      <path d="M 13 26 L 51 26 C 50 42, 41 48, 32 48 C 23 48, 14 42, 13 26 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="24" y="48" width="16" height="3.5" rx="1.5" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
    `,

    // 1107 — chili_crisp — Sichuan Pantry (Chili Crisp)
    1107: (c) => `
      ${softShadow(32, 52, 16, 2.6)}
      <rect x="17" y="21" width="30" height="29" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="19" y="14" width="26" height="7" rx="3.5" fill="#4E4640" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 18 37 L 46 37 L 46 46 C 46 48, 18 48, 18 46 Z" fill="#C46B54" opacity="0.82"/>
      <rect x="21" y="25" width="22" height="11" rx="2.5" fill="${CREAM}" opacity="0.94"/>
      <path d="M 28 33 C 30 28, 35 28, 36 31" fill="none" stroke="#C46B54" stroke-width="2.1" stroke-linecap="round"/>
    `,

    // 1108 — rice_cakes — Seoul Rice Mill (Sliced Tteokbokki)
    1108: (c) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 19 15 L 45 15 L 47 49 C 47 51, 17 51, 17 49 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="24" width="20" height="19" rx="3" fill="${CREAM}" opacity="0.92"/>
      <ellipse cx="29" cy="33" rx="3.5" ry="2.2" transform="rotate(-25 29 33)" fill="#EDE6DA" stroke="${INK}" stroke-width="1.3"/>
      <ellipse cx="35" cy="36" rx="3.5" ry="2.2" transform="rotate(-25 35 36)" fill="#EDE6DA" stroke="${INK}" stroke-width="1.3"/>
    `,

    // 1109 — scallion_pancake — Night Market Co. (Scallion Pancake)
    1109: (c) => `
      ${softShadow(32, 51, 19, 3)}
      <ellipse cx="32" cy="33" rx="21" ry="16" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 24 C 38 24, 42 30, 37 35 C 32 39, 23 36, 25 29" fill="none" stroke="#B58E54" stroke-width="2" stroke-linecap="round"/>
      <circle cx="24" cy="28" r="1.5" fill="#7B9470"/>
      <circle cx="46" cy="29" r="1.5" fill="#7B9470"/>
      <circle cx="27" cy="40" r="1.5" fill="#7B9470"/>
      <circle cx="43" cy="37" r="1.5" fill="#7B9470"/>
      <circle cx="24" cy="24" r="1.5" fill="#7B9470"/>
      <circle cx="37" cy="29" r="1.5" fill="#7B9470"/>
      <circle cx="31" cy="40" r="1.5" fill="#7B9470"/>
      <circle cx="20" cy="34" r="1.5" fill="#7B9470"/>
    `,

    // 1110 — sesame_noodle — Lantern Noodles (Sesame Noodles)
    1110: (c) => `
      ${softShadow(32, 52, 18, 2.8)}
      <rect x="13" y="18" width="38" height="31" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="17" y="22" width="30" height="23" rx="5" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M 21 31 Q 27 27 32 31 Q 37 35 43 31 M 21 37 Q 27 33 32 37 Q 37 41 43 37" fill="none" stroke="#D4A86A" stroke-width="2.2" stroke-linecap="round"/>
    `,

    /* ========================================================================
       PACK 12: FRESH FLORALS & HOME GOODS (1201–1210)
       ======================================================================== */
    // 1201 — pastel_tulips — Keukenhof Blooms (Pastel Tulip Bunch)
    1201: (c) => `
      ${softShadow(32, 53, 12, 2.4)}
      <line x1="23" y1="24" x2="29" y2="49" stroke="#7B9470" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="32" y1="21" x2="32" y2="50" stroke="#7B9470" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="41" y1="24" x2="35" y2="49" stroke="#7B9470" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="22,31 42,31 36,48 28,48" fill="#EAE2D6" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M 27 37 L 37 37" stroke="#D9A79C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 20 21 C 20 14, 26 14, 26 21 C 26 25, 20 25, 20 21 Z" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 38 21 C 38 14, 44 14, 44 21 C 44 25, 38 25, 38 21 Z" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 29 17 C 29 10, 35 10, 35 17 C 35 22, 29 22, 29 17 Z" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
    `,

    // 1202 — cherry_branch — Yoshino Florals (Blossom Branch)
    1202: (c) => `
      ${softShadow(32, 53, 12, 2.4)}
      <polygon points="22,31 42,31 37,51 27,51" fill="#E8DFD3" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 32 31 L 25 14 M 30 24 L 41 17" stroke="#7A5A49" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="25" cy="14" r="5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="41" cy="17" r="5" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="34" cy="21" r="4" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
    `,

    // 1203 — sunflower_stem — Solstice Stems (Mini Sunflowers)
    1203: (c) => `
      ${softShadow(32, 53, 12, 2.4)}
      <polygon points="22,31 42,31 37,51 27,51" fill="#DCE5D7" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="32" y1="31" x2="32" y2="21" stroke="#6E8C63" stroke-width="2.4"/>
      <circle cx="32" cy="18" r="9.5" fill="${c}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="32" cy="18" r="4.5" fill="#7A5A49" stroke="${INK}" stroke-width="1.5"/>
    `,

    // 1204 — linen_mist — Maison Lin (Linen Room Spray)
    1204: (c) => `
      ${softShadow(32, 52, 13, 2.5)}
      <path d="M 27 11 L 37 11 M 32 11 L 32 19" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="20" y="19" width="24" height="31" rx="9" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="23" y="26" width="18" height="17" rx="3.5" fill="${CREAM}" opacity="0.92"/>
      <path d="M 27 33 Q 32 30 37 33 M 27 37 Q 32 34 37 37" fill="none" stroke="#8FA3B5" stroke-width="1.8" stroke-linecap="round"/>
    `,

    // 1205 — soy_diffuser — Atelier Scent (Bergamot Diffuser)
    1205: (c) => `
      ${softShadow(32, 52, 14, 2.6)}
      <line x1="29" y1="22" x2="22" y2="10" stroke="#C9A679" stroke-width="2" stroke-linecap="round"/>
      <line x1="32" y1="22" x2="32" y2="9" stroke="#C9A679" stroke-width="2" stroke-linecap="round"/>
      <line x1="35" y1="22" x2="42" y2="10" stroke="#C9A679" stroke-width="2" stroke-linecap="round"/>
      <rect x="19" y="24" width="26" height="26" rx="8" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="23" y="30" width="18" height="14" rx="3" fill="${CREAM}" opacity="0.92"/>
    `,

    // 1206 — bonsai_tree — Omiya Nursery (Tabletop Bonsai)
    1206: (c) => `
      ${softShadow(32, 52, 15, 2.5)}
      <polygon points="18,37 46,37 42,50 22,50" fill="#B89B82" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 32 37 C 32 31, 28 28, 31 23" fill="none" stroke="#7A5A49" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="23" cy="24" rx="7" ry="4.5" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="41" cy="22" rx="7" ry="4.5" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="32" cy="16" rx="9" ry="5" fill="${c}" stroke="${INK}" stroke-width="1.8"/>
    `,

    // 1207 — clover_pot — Clover & Clay (Oxalis Pot)
    1207: (c) => `
      ${softShadow(32, 52, 14, 2.5)}
      <polygon points="20,32 44,32 41,50 23,50" fill="#E2C7B5" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="18" y="28.5" width="28" height="5" rx="2.5" fill="#E2C7B5" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="28" cy="18" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="36" cy="18" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="28" cy="25" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="36" cy="25" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.7"/>
    `,

    // 1208 — beeswax_taper — Apiary Candles (Taper Candles)
    1208: (c) => `
      ${softShadow(32, 52, 14, 2.5)}
      <ellipse cx="32" cy="48" rx="13" ry="3.5" fill="#D8B47C" stroke="${INK}" stroke-width="1.8"/>
      <rect x="28" y="20" width="8" height="28" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 32 10 C 35 14, 35 18, 32 19 C 29 18, 29 14, 32 10 Z" fill="#F2B86B" stroke="${INK}" stroke-width="1.6"/>
    `,

    // 1209 — silk_ribbon — Ruban Studio (Woven Gift Ribbon)
    1209: (c) => `
      ${softShadow(32, 52, 16, 2.6)}
      <path d="M 31 28 L 20 48 L 26 46 L 29 50 L 32 31" fill="${c}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M 33 28 L 44 48 L 38 46 L 35 50 L 32 31" fill="${c}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M 31 27 C 20 15, 11 21, 14 29 C 17 35, 26 32, 31 29 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 33 27 C 44 15, 53 21, 50 29 C 47 35, 38 32, 33 29 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="28.5" y="24" width="7" height="7" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/>
    `,

    // 1210 — monstera_leaf — Kiln & Leaf (Ceramic Vase & Fern)
    1210: (c) => `
      ${softShadow(32, 52, 14, 2.5)}
      <polygon points="20,32 44,32 41,50 23,50" fill="#EAE2D6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="18" y="28.5" width="28" height="5" rx="2.5" fill="#EAE2D6" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 32 28.5 L 32 13 M 32 24 L 22 18 M 32 22 L 42 16" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 32 28.5 L 32 13 M 32 24 L 22 18 M 32 22 L 42 16" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
    `,
    /* ========================================================================
       PACK 13: HALLOWEEN HARVEST (1301–1305)
       ======================================================================== */
    // 1301 — sugar_pumpkin — Patchwork Farm (Sugar Pumpkin)
    1301: (c, a) => `
      ${softShadow(32, 52, 18, 2.8)}
      <path d="M 30 20 C 30 14, 34 11, 37 13 L 35 20 Z" fill="${a}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M 35 16 C 39 14, 43 16, 42 19" fill="none" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="21" cy="35" rx="8.5" ry="14" fill="#DC8E4C" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="43" cy="35" rx="8.5" ry="14" fill="#DC8E4C" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="26" cy="35" rx="8.5" ry="14.5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="38" cy="35" rx="8.5" ry="14.5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="32" cy="35" rx="7.5" ry="15" fill="${c}" stroke="${INK}" stroke-width="2"/>
      ${gloss(28, 27, 1.8, 4.2, -10)}
    `,

    // 1302 — candy_corn — Cobweb Confectionery (Candy Corn Jar)
    1302: (c, a) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="18" y="21" width="28" height="29" rx="8" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <rect x="20" y="13" width="24" height="7" rx="3.5" fill="#D48A5E" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 19 20 L 45 20" stroke="#A594C8" stroke-width="2.2" stroke-linecap="round"/>
      <g transform="translate(26, 33) rotate(-18)">
        <path d="M 0 -6 L 5.5 6 C 5.5 7, -5.5 7, -5.5 6 Z" fill="${c}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M -2.6 0 L 2.6 0 L 4.3 4 L -4.3 4 Z" fill="#E88848"/>
        <path d="M 0 -6 L 2.6 0 L -2.6 0 Z" fill="${CREAM}"/>
      </g>
      <g transform="translate(38, 34) rotate(22)">
        <path d="M 0 -6 L 5.5 6 C 5.5 7, -5.5 7, -5.5 6 Z" fill="${c}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M -2.6 0 L 2.6 0 L 4.3 4 L -4.3 4 Z" fill="#E88848"/>
        <path d="M 0 -6 L 2.6 0 L -2.6 0 Z" fill="${CREAM}"/>
      </g>
      <g transform="translate(32, 41)">
        <path d="M 0 -6 L 5.5 6 C 5.5 7, -5.5 7, -5.5 6 Z" fill="${c}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M -2.6 0 L 2.6 0 L 4.3 4 L -4.3 4 Z" fill="#E88848"/>
        <path d="M 0 -6 L 2.6 0 L -2.6 0 Z" fill="${CREAM}"/>
      </g>
      ${gloss(22, 30, 1.4, 5, 0)}
    `,

    // 1303 — ghost_cookie — Midnight Oven (Ghost Sugar Cookies)
    1303: (c, a) => `
      ${softShadow(32, 52, 16, 2.8)}
      <path d="M 18 46 L 18 28 C 18 16, 46 16, 46 28 L 46 46 C 42 42, 39 46, 36 46 C 33 46, 33 42, 32 42 C 31 42, 31 46, 28 46 C 25 46, 22 42, 18 46 Z" fill="#E3C18D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 20.5 43.5 L 20.5 28 C 20.5 18.5, 43.5 18.5, 43.5 28 L 43.5 43.5 C 40.5 40.5, 38.5 43.5, 36 43.5 C 33.8 43.5, 33.2 40.5, 32 40.5 C 30.8 40.5, 30.2 43.5, 28 43.5 C 25.5 43.5, 23.5 40.5, 20.5 43.5 Z" fill="${c}"/>
      <circle cx="27" cy="28" r="2" fill="${INK}"/>
      <circle cx="37" cy="28" r="2" fill="${INK}"/>
      <ellipse cx="24" cy="31.5" rx="2.2" ry="1.3" fill="${a}" opacity="0.85"/>
      <ellipse cx="40" cy="31.5" rx="2.2" ry="1.3" fill="${a}" opacity="0.85"/>
      <path d="M 30 33 Q 32 35.5 34 33" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    `,

    // 1304 — caramel_apple — Orchard Spell (Caramel Dip Apple)
    1304: (c, a) => `
      ${softShadow(32, 52, 15, 2.6)}
      <rect x="30" y="9" width="4" height="14" rx="2" fill="#E6C79C" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 32 22 C 22 18, 14 24, 15 35 C 16 45, 24 50, 32 47 C 40 50, 48 45, 49 35 C 50 24, 42 18, 32 22 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 15.5 34 C 16.5 44, 24 49.5, 32 46.5 C 40 49.5, 47.5 44, 48.5 34 C 45 36, 42 32, 39 35 C 36 38, 33 32, 30 35 C 27 38, 24 32, 21 35 C 18.5 37, 17 34, 15.5 34 Z" fill="${a}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="25" cy="42" r="1.2" fill="#FFF3D1"/>
      <circle cx="32" cy="43" r="1.2" fill="#FFF3D1"/>
      <circle cx="39" cy="41" r="1.2" fill="#FFF3D1"/>
      ${gloss(22, 26, 2.2, 3.8, -18)}
    `,

    // 1305 — witch_brew — Cauldron & Co. (Fizzy Apple Brew)
    1305: (c, a) => `
      ${softShadow(32, 52, 14, 2.6)}
      <rect x="27" y="10" width="10" height="5.5" rx="2" fill="#C9A87C" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 27 15.5 L 37 15.5 L 37 22 L 43 29 L 43 48 C 43 50, 21 50, 21 48 L 21 29 L 27 22 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 22 39 L 42 39 L 42 47 C 42 48.5, 22 48.5, 22 47 Z" fill="${a}" opacity="0.65"/>
      <rect x="22" y="29" width="20" height="12" rx="2.5" fill="${CREAM}" opacity="0.92"/>
      <path d="M 32 31.5 L 33 34 L 35.5 35 L 33 36 L 32 38.5 L 31 36 L 28.5 35 L 31 34 Z" fill="${c}"/>
      <circle cx="38" cy="12" r="2.2" fill="${a}" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="42" cy="9" r="1.5" fill="${a}" stroke="${INK}" stroke-width="1.3"/>
    `,

    /* ========================================================================
       PACK 14: WINTER HOLIDAYS (1401–1405)
       ======================================================================== */
    // 1401 — gingerbread — Nutmeg Hearth (Gingerbread Pal)
    1401: (c, a) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 32 13 C 27 13, 24 17, 25 22 C 25.5 24, 27 25.5, 28 26 L 17 28 C 14 28.5, 14 33.5, 17 34 L 26 34 L 23 47 C 22.5 50, 27.5 51, 28.5 48 L 32 39 L 35.5 48 C 36.5 51, 41.5 50, 41 47 L 38 34 L 47 34 C 50 33.5, 50 28.5, 47 28 L 36 26 C 37 25.5, 38.5 24, 39 22 C 40 17, 37 13, 32 13 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="29.5" cy="19.5" r="1.3" fill="${INK}"/>
      <circle cx="34.5" cy="19.5" r="1.3" fill="${INK}"/>
      <path d="M 29.5 22.5 Q 32 24.5 34.5 22.5" fill="none" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="32" cy="30" r="1.6" fill="#E08B8B"/>
      <circle cx="32" cy="34.5" r="1.6" fill="#92B8A3"/>
      <path d="M 18 29.5 L 18 32.5 M 46 29.5 L 46 32.5" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>
    `,

    // 1402 — candy_cane — North Star Sweets (Peppermint Canes)
    1402: (c, a) => `
      ${softShadow(32, 52, 16, 2.6)}
      <g transform="rotate(-14 32 32)">
        <path d="M 24 47 L 24 23 C 24 15, 38 15, 38 23 C 38 26.5, 34 28, 32 25.5" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 24 47 L 24 23 C 24 15, 38 15, 38 23 C 38 26.5, 34 28, 32 25.5" fill="none" stroke="${a}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M 24 42 L 24 38 M 24 32 L 24 28 M 27 19 L 31 18 M 36 20 L 37 24" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/>
      </g>
      <g transform="rotate(16 32 32)">
        <path d="M 40 47 L 40 23 C 40 15, 26 15, 26 23 C 26 26.5, 30 28, 32 25.5" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 40 47 L 40 23 C 40 15, 26 15, 26 23 C 26 26.5, 30 28, 32 25.5" fill="none" stroke="${a}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M 40 42 L 40 38 M 40 32 L 40 28 M 37 19 L 33 18 M 28 20 L 27 24" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/>
      </g>
      <path d="M 32 33 L 25 29 L 27 36 Z M 32 33 L 39 29 L 37 36 Z" fill="#92B8A3" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="32" cy="33" r="2.2" fill="#92B8A3" stroke="${INK}" stroke-width="1.5"/>
    `,

    // 1403 — hot_cocoa — Fireside Mug (Marshmallow Cocoa)
    1403: (c, a) => `
      ${softShadow(32, 52, 16, 2.8)}
      <path d="M 43 29 L 47 29 C 51 29, 51 40, 47 40 L 42 40" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 18 25 L 43 25 L 41 46 C 41 48.5, 20 48.5, 20 46 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="30.5" cy="25" rx="12.5" ry="3.4" fill="#6E4E3B" stroke="${INK}" stroke-width="1.8"/>
      <rect x="23" y="20" width="6" height="5" rx="2" fill="${a}" stroke="${INK}" stroke-width="1.5"/>
      <rect x="31" y="20.5" width="6" height="5" rx="2" fill="${a}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M 27 15 Q 25 12 27 9 M 34 15 Q 32 12 34 9" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
      <path d="M 20 35 L 41 35" stroke="#E08B8B" stroke-width="2.4"/>
    `,

    // 1404 — ornament — Tinsel & Pine (Glass Bauble)
    1404: (c, a) => `
      ${softShadow(32, 53, 14, 2.6)}
      <circle cx="32" cy="12" r="2.8" fill="none" stroke="${INK}" stroke-width="1.8"/>
      <rect x="28" y="14.5" width="8" height="5.5" rx="1.5" fill="${a}" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="32" cy="34.5" r="15" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M 18 32 Q 32 38 46 32" fill="none" stroke="${CREAM}" stroke-width="2.4"/>
      <path d="M 18.5 38 Q 32 44 45.5 38" fill="none" stroke="${a}" stroke-width="2"/>
      <circle cx="26" cy="28" r="1.3" fill="${CREAM}"/>
      <circle cx="38" cy="29" r="1.3" fill="${CREAM}"/>
      ${gloss(25, 26, 2.2, 3.8, -22)}
    `,

    // 1405 — snowman_treat — Snowdrift Bakery (Frosty Meringue)
    1405: (c, a) => `
      ${softShadow(32, 52, 15, 2.6)}
      <path d="M 21 36 L 15 31 M 43 36 L 49 31" stroke="#8C6249" stroke-width="2" stroke-linecap="round"/>
      <circle cx="32" cy="39" r="11" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <circle cx="32" cy="24" r="7.5" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <rect x="26" y="14" width="12" height="3.5" rx="1.5" fill="#5C5652" stroke="${INK}" stroke-width="1.5"/>
      <rect x="28" y="10" width="8" height="4.5" rx="1" fill="#5C5652" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="29.8" cy="22.5" r="1.2" fill="${INK}"/>
      <circle cx="34.2" cy="22.5" r="1.2" fill="${INK}"/>
      <polygon points="32,24 38,25 32,26.2" fill="#F09E59"/>
      <path d="M 25 29.5 L 39 29.5" stroke="${a}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 35 29.5 L 36 35" stroke="${a}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="32" cy="37" r="1.3" fill="${INK}"/>
      <circle cx="32" cy="42" r="1.3" fill="${INK}"/>
    `,
  };

  function resolveCode(item) {
    if (!item) return null;
    if (typeof item === 'number') return item;
    if (item.code != null) return item.code;
    if (item.id && window.PastelCatalog?.PRODUCT_MAP?.[item.id]) {
      return window.PastelCatalog.PRODUCT_MAP[item.id].code;
    }
    return null;
  }

  function buildBodySvg(item) {
    const code = resolveCode(item);
    const renderer = code != null ? ART_MAP[code] : null;
    if (renderer) {
      return renderer(item.color || '#E3C18D', item.accent || CREAM);
    }
    return `
      ${softShadow(32, 52, 16, 2.8)}
      <rect x="16" y="17" width="32" height="33" rx="11" fill="${item.color || '#E3C18D'}" stroke="${INK}" stroke-width="2"/>
      <rect x="21" y="24" width="22" height="19" rx="5" fill="${CREAM}" opacity="0.9"/>
    `;
  }

  function getSvg(item) {
    if (!item) return '';
    const cacheKey = resolveCode(item) ?? item.id;
    if (svgCache.has(cacheKey)) return svgCache.get(cacheKey);

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true">
        ${buildBodySvg(item)}
      </svg>
    `.trim();

    svgCache.set(cacheKey, svg);
    return svg;
  }

  function getCanvasImage(item) {
    if (!item) return null;
    const cacheKey = resolveCode(item) ?? item.id;
    if (imgCache.has(cacheKey)) {
      const entry = imgCache.get(cacheKey);
      return entry.loaded ? entry.img : null;
    }

    const svg = getSvg(item);
    const img = new Image();
    const record = { img, loaded: false };
    img.onload = () => {
      record.loaded = true;
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    imgCache.set(cacheKey, record);
    return null;
  }

  function preloadAll(items) {
    items.forEach(item => getCanvasImage(item));
  }

  return {
    ART_MAP,
    getSvg,
    getCanvasImage,
    preloadAll
  };
})();