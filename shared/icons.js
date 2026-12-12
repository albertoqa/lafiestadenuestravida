/* Iconos dibujados a línea para el programa. Cada trazo usa pathLength="1" para poder "dibujarse". */
window.BODA_ICONS = (function () {
  const P = 'pathLength="1"';
  return {
    anillos: `
      <svg viewBox="0 0 140 110" aria-hidden="true">
        <g transform="rotate(-18 70 60)">
          <ellipse ${P} cx="52" cy="66" rx="31" ry="19"/>
          <ellipse ${P} cx="52" cy="66" rx="25" ry="13.5"/>
          <ellipse ${P} cx="86" cy="60" rx="31" ry="19"/>
          <ellipse ${P} cx="86" cy="60" rx="25" ry="13.5"/>
        </g>
        <path class="acc" ${P} d="M96 24 l7 -9 l7 9 l-7 10 z"/>
        <path ${P} d="M103 15 v-2 M96 24 h14"/>
        <path ${P} d="M30 22 c-2 -7 6 -10 8 -4 c2 -6 10 -3 8 4 c-2 5 -8 8 -8 8 s-6 -3 -8 -8 z"/>
        <path ${P} d="M120 46 v8 M116 50 h8"/>
      </svg>`,
    copas: `
      <svg viewBox="0 0 140 110" aria-hidden="true">
        <g transform="translate(18 26) rotate(-13 22 22)">
          <path class="acc" ${P} d="M3 8 H41 C40 18 32 23 22 23 C12 23 4 18 3 8 Z"/>
          <path ${P} d="M0 2 H44 C44 18 34 25 22 25 C10 25 0 18 0 2 Z"/>
          <path ${P} d="M22 25 V58 M8 62 Q22 55 36 62"/>
          <path ${P} d="M22 40 c-9 -7 -16 -2 -11 3 c3 3 11 0 11 -3 c0 3 8 6 11 3 c5 -5 -2 -10 -11 -3 M22 40 l-6 11 M22 40 l6 11"/>
        </g>
        <g transform="translate(76 26) rotate(13 22 22)">
          <path class="acc" ${P} d="M3 8 H41 C40 18 32 23 22 23 C12 23 4 18 3 8 Z"/>
          <path ${P} d="M0 2 H44 C44 18 34 25 22 25 C10 25 0 18 0 2 Z"/>
          <path ${P} d="M22 25 V58 M8 62 Q22 55 36 62"/>
          <path ${P} d="M22 40 c-9 -7 -16 -2 -11 3 c3 3 11 0 11 -3 c0 3 8 6 11 3 c5 -5 -2 -10 -11 -3 M22 40 l-6 11 M22 40 l6 11"/>
        </g>
        <path ${P} d="M70 4 v10 M65 9 h10 M58 16 l-4 -4 M82 16 l4 -4"/>
      </svg>`,
    plato: `
      <svg viewBox="0 0 140 110" aria-hidden="true">
        <circle ${P} cx="70" cy="56" r="34"/>
        <circle ${P} cx="70" cy="56" r="25"/>
        <path class="acc" ${P} d="M62 62 c2 -12 12 -18 18 -16 c-1 9 -9 16 -18 16 z"/>
        <path ${P} d="M60 66 c6 -6 12 -12 20 -20"/>
        <path ${P} d="M18 24 v18 c0 6 3 9 6 9 s6 -3 6 -9 v-18 M24 24 v18 M24 51 v40"/>
        <path ${P} d="M116 24 c8 8 8 26 0 34 v33"/>
      </svg>`,
    bola: `
      <svg viewBox="0 0 140 110" aria-hidden="true">
        <path ${P} d="M70 2 V26"/>
        <circle class="acc" ${P} cx="70" cy="60" r="33"/>
        <ellipse ${P} cx="70" cy="60" rx="14" ry="33"/>
        <ellipse ${P} cx="70" cy="60" rx="26" ry="33"/>
        <path ${P} d="M37 60 H103 M41 44 Q70 38 99 44 M41 76 Q70 82 99 76"/>
        <path ${P} d="M114 22 l3 -10 l3 10 l10 3 l-10 3 l-3 10 l-3 -10 l-10 -3 z"/>
        <path ${P} d="M24 84 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z"/>
      </svg>`,
    autobus: `
      <svg viewBox="0 0 140 110" aria-hidden="true">
        <path ${P} d="M18 82 V40 Q18 28 30 28 H108 Q122 28 122 44 V82 Z"/>
        <path ${P} d="M26 36 H48 V56 H26 Z M54 36 H76 V56 H54 Z M82 36 H104 V56 H82 Z"/>
        <path ${P} d="M110 36 H116 V70 H110 Z"/>
        <path ${P} d="M18 64 H104"/>
        <circle class="acc" ${P} cx="40" cy="84" r="9"/>
        <circle class="acc" ${P} cx="98" cy="84" r="9"/>
        <path ${P} d="M8 92 H132"/>
        <path ${P} d="M120 6 a9 9 0 1 0 7 14 a7 7 0 1 1 -7 -14 z"/>
      </svg>`,
    // Trazo con bucle para unir un momento con el siguiente
    enlace: `
      <svg viewBox="0 0 120 90" aria-hidden="true" class="tl-link">
        <path pathLength="1" d="M8 8 C40 4 78 14 70 38 C64 56 40 50 48 36 C56 22 86 34 92 52 C96 66 100 76 110 84"/>
      </svg>`,
  };
})();
