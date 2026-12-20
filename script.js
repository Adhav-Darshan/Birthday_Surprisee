/* =========================================================================
   CUSTOMIZABLE SCRAPBOOK CONFIGURATION
   Drop your real PNGs/GIFs/JPGs/MP3 into assets/ or customize paths & text below.
   ========================================================================= */
const CONFIG = {
  audio: {
    src: "assets/love-me-thoda-aur.mp3.mpeg",
    fallbackSrc: "assets/love-me-thoda-aur.mp3",
    startTimeSeconds: 11, // Starts at 0:11 (11 seconds)
    volume: 0.6,
  },

  cover: {
    photoUrl: "assets/WhatsApp Image 2026-12-18 at 1.52.39 PM.jpeg",
    photoAlt: "My birthday girl",
    topTag: "MY GIRL",
    bottomTag: "GIRL",
    titleRows: ["HAPPY", "BIRTHDAY"],
    promptText: "Click anywhere to open",
  },

  candles: {
    initialHeader: "Blow out the Candles !!!",
    afterHeader: "Yay!! Happy Birthdayyy",
    topWishBefore: "Close your eyes and make a sweet wish...",
    topWishAfter: "Happy Birthday, my queen💟! May all your dreams come true today & always.",
    instructionText: "Click on the cake",
    afterInstructionText: "Make a sweet wish & open your gifts!",
    cakeBannerText: "Make a wish, my girl!",
    nextButtonText: "Next →",
  },

  acceptGifts: {
    header: "Accept your gifts?",
    yesText: "YES",
    noText: "NO",
    tryAgainHeader: "Please try again",
    okayText: "OKAY",
    leftWishTitle: "Birthday Wish",
    leftWishText: "Wishing you endless laughter, warm hugs, and every little joy your heart holds — today and always.",
    rightWishTitle: "Just for You",
    rightWishText: "May this new year of your life be your brightest chapter yet. You deserve the whole world, my girl.",
  },

  giftHub: {
    header: "Yay! Choose your gift",
    labels: {
      gift1: "Gift 1",
      gift2: "Gift 2",
      gift3: "Gift 3",
    },
    backButtonText: "← Back to Gifts",
  },

  gift1: {
    letterTitle: "My Dearest Mahii💗,",
    letterParagraphs: [
      "I've been trying to find the right words to express how much you mean to me. From the way you laugh at your own jokes to the quiet comfort of just having you beside me, you turn ordinary days into my favorite memories.",
      "Every moment with you feels lighter, warmer, and brighter. Thank you for being my best friend, my safe place, and my favorite person in the whole world.",
      "Happy birthday, my gurll. Here is to many more years of adventures, late-night talks, and growing together."
    ],
    letterSignOff: "Forever Yours\nSomeone who's always with you , always by your side , always there to love you",
    polaroids: [
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.43 PM.jpeg", caption: "My favorite smile" },
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.43 PM (1).jpeg", caption: "Always glowing" },
    ],
  },

  gift2: {
    header: "Some flowers for you!!",
    filmPhotos: [
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.41 PM.jpeg", alt: "Memory 1", position: "65% 28%" },
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.41 PM (1).jpeg", alt: "Memory 2", position: "56% 24%" },
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.41 PM (2).jpeg", alt: "Memory 3", position: "48% 32%" },
      { url: "assets/WhatsApp Image 2026-12-18 at 1.52.43 PM (1).jpeg", alt: "Memory 4", position: "center 18%" },
    ],
  },

  gift3: {
    topPhoto: { url: "assets/WhatsApp Image 2026-12-18 at 1.52.40 PM.jpeg", alt: "Birthday celebration" },
    circlePhoto: { url: "assets/WhatsApp Image 2026-12-18 at 1.52.39 PM.jpeg", alt: "Sweetest smile" },
    curvedNote: "The world is a better place with you in it",
    stampText: "Birthday Girl",
    bottomCaption: "You have a way of making ordinary moments feel special",
    rightMessageParagraphs: [
      "Happy birthday to the girl who makes my world brighter. I may not say it every day, but I am endlessly grateful for your kindness, your patience, and the way you care.",
      "You make life feel softer and happier just by being in it. Wishing you a year filled with everything you have been hoping for and more."
    ],
    rightSignOff: "With all my love,\nAlways yours",
  },
};

/* =========================================================================
   SVG DATA-URI FALLBACKS FOR ALL <img> PLACEHOLDERS (ZERO EMOJIS)
   Automatically displayed if the user has not placed a file in assets/ yet.
   ========================================================================= */
function svgToDataUri(svgString) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString.trim());
}

const FALLBACK_SVGS = {
  "cover-girl": svgToDataUri(`
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d8ecfb"/>
          <stop offset="100%" stop-color="#f6e5d6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#cb)"/>
      <path d="M138 168 Q134 252 152 280 L248 280 Q266 252 262 168 Q260 100 200 100 Q140 100 138 168 Z" fill="#463228"/>
      <circle cx="200" cy="166" r="52" fill="#f7cfb8"/>
      <path d="M148 156 Q172 114 205 118 Q240 116 252 156 Q224 134 200 136 Q172 138 148 156 Z" fill="#463228"/>
      <circle cx="183" cy="168" r="4.8" fill="#231a16"/>
      <circle cx="217" cy="168" r="4.8" fill="#231a16"/>
      <ellipse cx="170" cy="180" rx="7.5" ry="4" fill="#f49ca6" opacity="0.65"/>
      <ellipse cx="230" cy="180" rx="7.5" ry="4" fill="#f49ca6" opacity="0.65"/>
      <path d="M189 187 Q200 197 211 187" fill="none" stroke="#c35f5b" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M126 328 C126 262 154 240 200 240 C246 240 274 262 274 328 Z" fill="#7BAAD6"/>
      <text x="200" y="368" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-style="italic" fill="#173459">assets/cover-girl.jpg</text>
    </svg>
  `),

  "star-blue": svgToDataUri(`
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,6 49,28 73,30 54,45 60,69 40,56 20,69 26,45 7,30 31,28"
        fill="#5b9bd5" stroke="#173459" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `),

  "star-orange": svgToDataUri(`
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,6 49,28 73,30 54,45 60,69 40,56 20,69 26,45 7,30 31,28"
        fill="#f2a65a" stroke="#7f4318" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `),

  "garland-silver": svgToDataUri(`
    <svg viewBox="0 0 180 210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#a8bfd4"/>
          <stop offset="100%" stop-color="#eef5fc"/>
        </linearGradient>
      </defs>
      <path d="M18 0 Q10 68 24 130 Q30 165 18 198" fill="none" stroke="url(#gs)" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 0 Q54 72 34 138 Q26 172 40 205" fill="none" stroke="#8ab7df" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M64 0 Q50 82 70 148 Q78 178 64 208" fill="none" stroke="url(#gs)" stroke-width="7" stroke-linecap="round"/>
      <path d="M88 0 Q104 76 84 144 Q74 176 90 204" fill="none" stroke="#5f9bd2" stroke-width="7" stroke-linecap="round"/>
      <path d="M114 0 Q98 70 118 136 Q128 168 112 198" fill="none" stroke="url(#gs)" stroke-width="7" stroke-linecap="round"/>
      <path d="M138 0 Q154 64 134 128 Q126 158 140 188" fill="none" stroke="#8ab7df" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M160 0 Q146 58 162 116 Q168 144 156 174" fill="none" stroke="url(#gs)" stroke-width="6" stroke-linecap="round"/>
    </svg>
  `),

  "garland-blue-silver": svgToDataUri(`
    <svg viewBox="0 0 180 210" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 0 Q10 68 24 130 Q30 165 18 198" fill="none" stroke="#7BAAD6" stroke-width="7" stroke-linecap="round"/>
      <path d="M42 0 Q56 72 36 138 Q28 172 42 205" fill="none" stroke="#d9e7f3" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M68 0 Q54 82 74 148 Q82 178 68 208" fill="none" stroke="#4784be" stroke-width="7" stroke-linecap="round"/>
      <path d="M94 0 Q110 76 90 144 Q80 176 96 204" fill="none" stroke="#bdd6ec" stroke-width="7" stroke-linecap="round"/>
      <path d="M120 0 Q104 70 124 136 Q134 168 118 198" fill="none" stroke="#7BAAD6" stroke-width="7" stroke-linecap="round"/>
      <path d="M146 0 Q162 64 142 128 Q134 158 148 188" fill="none" stroke="#e5eef6" stroke-width="6.5" stroke-linecap="round"/>
    </svg>
  `),

  "raccoon-cover": svgToDataUri(`
    <svg viewBox="0 0 170 175" xmlns="http://www.w3.org/2000/svg">
      <path d="M124 134 Q156 124 150 96 Q142 82 126 100" fill="#8e9aa6" stroke="#3c4650" stroke-width="3"/>
      <ellipse cx="82" cy="128" rx="38" ry="32" fill="#a2aeb9" stroke="#3c4650" stroke-width="3"/>
      <ellipse cx="82" cy="132" rx="22" ry="22" fill="#edf2f6"/>
      <polygon points="44,62 38,34 66,50" fill="#8b97a3" stroke="#3c4650" stroke-width="3"/>
      <polygon points="120,62 126,34 98,50" fill="#8b97a3" stroke="#3c4650" stroke-width="3"/>
      <ellipse cx="82" cy="84" rx="42" ry="35" fill="#b4bfc9" stroke="#3c4650" stroke-width="3"/>
      <ellipse cx="64" cy="82" rx="15" ry="11" transform="rotate(-12 64 82)" fill="#46525e"/>
      <ellipse cx="100" cy="82" rx="15" ry="11" transform="rotate(12 100 82)" fill="#46525e"/>
      <circle cx="65" cy="81" r="4.5" fill="#ffffff"/><circle cx="66" cy="81" r="2.6" fill="#1c232b"/>
      <circle cx="99" cy="81" r="4.5" fill="#ffffff"/><circle cx="98" cy="81" r="2.6" fill="#1c232b"/>
      <ellipse cx="82" cy="95" rx="14" ry="11" fill="#f7f9fb"/>
      <ellipse cx="82" cy="92" rx="5.5" ry="4" fill="#2c353e"/>
      <path d="M76 99 Q82 104 88 99" fill="none" stroke="#3c4650" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="62,52 82,12 102,52" fill="#5e9ad4" stroke="#173459" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="77" cy="36" r="3.5" fill="#ffffff"/><circle cx="88" cy="43" r="3" fill="#ffffff"/>
      <circle cx="82" cy="12" r="6" fill="#ffffff" stroke="#173459" stroke-width="2"/>
    </svg>
  `),

  "raccoon-balloon": svgToDataUri(`
    <svg viewBox="0 0 170 185" xmlns="http://www.w3.org/2000/svg">
      <path d="M118 68 Q106 98 108 126" fill="none" stroke="#627d96" stroke-width="2.2"/>
      <path d="M138 52 Q118 90 108 126" fill="none" stroke="#627d96" stroke-width="2.2"/>
      <ellipse cx="118" cy="46" rx="18" ry="22" fill="#7BAAD6" stroke="#173459" stroke-width="2.2"/>
      <ellipse cx="140" cy="32" rx="16" ry="20" fill="#dff0fc" stroke="#173459" stroke-width="2.2"/>
      <ellipse cx="68" cy="138" rx="34" ry="28" fill="#a2aeb9" stroke="#3c4650" stroke-width="2.6"/>
      <ellipse cx="68" cy="142" rx="19" ry="18" fill="#e9eff4"/>
      <polygon points="36,80 30,54 56,68" fill="#8b97a3" stroke="#3c4650" stroke-width="2.6"/>
      <polygon points="100,80 106,54 80,68" fill="#8b97a3" stroke="#3c4650" stroke-width="2.6"/>
      <ellipse cx="68" cy="98" rx="35" ry="30" fill="#b4bfc9" stroke="#3c4650" stroke-width="2.6"/>
      <ellipse cx="53" cy="97" rx="12" ry="9" transform="rotate(-10 53 97)" fill="#46525e"/>
      <ellipse cx="83" cy="97" rx="12" ry="9" transform="rotate(10 83 97)" fill="#46525e"/>
      <circle cx="54" cy="96" r="3.5" fill="#ffffff"/><circle cx="55" cy="96" r="2" fill="#1d242b"/>
      <circle cx="82" cy="96" r="3.5" fill="#ffffff"/><circle cx="81" cy="96" r="2" fill="#1d242b"/>
      <ellipse cx="68" cy="108" rx="11" ry="8" fill="#f7f9fb"/>
      <ellipse cx="68" cy="105" rx="4.5" ry="3.2" fill="#2c353e"/>
      <polygon points="52,70 68,36 84,70" fill="#5e9ad4" stroke="#173459" stroke-width="2.4"/>
      <circle cx="68" cy="36" r="5" fill="#ffffff" stroke="#173459" stroke-width="1.8"/>
    </svg>
  `),

  "cake": svgToDataUri(`
    <svg viewBox="0 0 340 315" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="creamTier" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fffaf0"/>
          <stop offset="50%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#f3ead9"/>
        </linearGradient>
        <linearGradient id="blueDrip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a8d5f7"/>
          <stop offset="100%" stop-color="#7BAAD6"/>
        </linearGradient>
      </defs>

      <!-- Scalloped Porcelain Cake Stand + Powder-Blue Bow -->
      <ellipse cx="170" cy="282" rx="148" ry="20" fill="#B8D4EA" stroke="#173459" stroke-width="2.6"/>
      <ellipse cx="170" cy="276" rx="130" ry="13" fill="#ffffff" stroke="#7BAAD6" stroke-width="2"/>
      <ellipse cx="152" cy="296" rx="14" ry="7" transform="rotate(-15 152 296)" fill="#7BAAD6" stroke="#173459" stroke-width="2"/>
      <ellipse cx="188" cy="296" rx="14" ry="7" transform="rotate(15 188 296)" fill="#7BAAD6" stroke="#173459" stroke-width="2"/>
      <circle cx="170" cy="296" r="5.5" fill="#ffffff" stroke="#173459" stroke-width="2"/>

      <!-- Pastel Blue & White Macarons + White Chocolate Curls on Top -->
      <g transform="rotate(-14 108 82)">
        <rect x="92" y="70" width="32" height="10" rx="5" fill="#8ec2ee" stroke="#173459" stroke-width="1.8"/>
        <rect x="94" y="80" width="28" height="5" rx="2" fill="#ffffff"/>
        <rect x="92" y="85" width="32" height="10" rx="5" fill="#8ec2ee" stroke="#173459" stroke-width="1.8"/>
      </g>
      <g transform="rotate(14 232 82)">
        <rect x="216" y="70" width="32" height="10" rx="5" fill="#ffffff" stroke="#173459" stroke-width="1.8"/>
        <rect x="218" y="80" width="28" height="5" rx="2" fill="#7BAAD6"/>
        <rect x="216" y="85" width="32" height="10" rx="5" fill="#ffffff" stroke="#173459" stroke-width="1.8"/>
      </g>
      <!-- White Chocolate Fan Shards -->
      <polygon points="152,96 170,60 188,96" fill="#fffdf8" stroke="#c7b89e" stroke-width="2"/>
      <polygon points="136,96 148,70 160,96" fill="#e6f2fc" stroke="#7BAAD6" stroke-width="1.8"/>
      <polygon points="180,96 192,70 204,96" fill="#e6f2fc" stroke="#7BAAD6" stroke-width="1.8"/>

      <!-- Bottom Tier (Cream Buttercream + Polka Dots) -->
      <rect x="44" y="176" width="252" height="96" rx="18" fill="url(#creamTier)" stroke="#173459" stroke-width="2.6"/>
      <path d="M44 196 Q68 220 92 196 T140 196 T188 196 T236 196 T296 196 L296 180 Q296 174 282 174 L58 174 Q44 174 44 180 Z"
        fill="#d7ecfb" stroke="#5b90c4" stroke-width="2"/>
      <circle cx="76" cy="236" r="5" fill="#7BAAD6"/>
      <circle cx="116" cy="252" r="4.5" fill="#B8D4EA"/>
      <circle cx="158" cy="232" r="5" fill="#f2a65a" opacity="0.85"/>
      <circle cx="198" cy="252" r="4.5" fill="#7BAAD6"/>
      <circle cx="242" cy="234" r="5" fill="#f28aa4" opacity="0.85"/>
      <circle cx="272" cy="252" r="4" fill="#B8D4EA"/>

      <!-- Top Tier (Cream Buttercream + Glossy Sky-Blue Glaze Drip) -->
      <rect x="66" y="96" width="208" height="82" rx="16" fill="url(#creamTier)" stroke="#173459" stroke-width="2.6"/>
      <path d="M66 118 Q82 152 96 122 Q112 162 128 126 Q146 148 162 120 Q180 164 196 124 Q214 148 230 122 Q248 156 274 122 L274 102 Q274 94 260 94 L80 94 Q66 94 66 102 Z"
        fill="url(#blueDrip)" stroke="#173459" stroke-width="2.2"/>
      <!-- Gloss Highlights on Blue Drip -->
      <path d="M108 134 Q110 148 113 138" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <path d="M178 136 Q180 150 183 140" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>

      <!-- Piped Buttercream Swirl Rosettes & Berries Along Top Rim -->
      <circle cx="82" cy="96" r="10" fill="#ffffff" stroke="#7BAAD6" stroke-width="2"/>
      <circle cx="116" cy="94" r="11" fill="#d7ecfb" stroke="#173459" stroke-width="1.8"/>
      <circle cx="152" cy="94" r="11" fill="#ffffff" stroke="#7BAAD6" stroke-width="2"/>
      <circle cx="188" cy="94" r="11" fill="#d7ecfb" stroke="#173459" stroke-width="1.8"/>
      <circle cx="224" cy="94" r="11" fill="#ffffff" stroke="#7BAAD6" stroke-width="2"/>
      <circle cx="258" cy="96" r="10" fill="#d7ecfb" stroke="#173459" stroke-width="1.8"/>

      <!-- Bright Glazed Strawberries & Silver Pearls -->
      <circle cx="134" cy="88" r="6.5" fill="#e85d75" stroke="#781d2e" stroke-width="1.6"/>
      <circle cx="206" cy="88" r="6.5" fill="#e85d75" stroke="#781d2e" stroke-width="1.6"/>
      <circle cx="170" cy="156" r="4" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="100" cy="160" r="3.5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="240" cy="160" r="3.5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>

      <!-- Bottom Tier Piped Pearl Trim -->
      <circle cx="58" cy="272" r="5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="86" cy="272" r="5" fill="#d7ecfb" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="114" cy="272" r="5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="142" cy="272" r="5" fill="#d7ecfb" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="170" cy="272" r="5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="198" cy="272" r="5" fill="#d7ecfb" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="226" cy="272" r="5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="254" cy="272" r="5" fill="#d7ecfb" stroke="#7BAAD6" stroke-width="1.5"/>
      <circle cx="282" cy="272" r="5" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
    </svg>
  `),

  "dog-1": svgToDataUri(`
    <svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="78" rx="12" ry="22" transform="rotate(14 32 78)" fill="#c98e53" stroke="#664526" stroke-width="2.5"/>
      <ellipse cx="98" cy="78" rx="12" ry="22" transform="rotate(-14 98 78)" fill="#c98e53" stroke="#664526" stroke-width="2.5"/>
      <ellipse cx="65" cy="76" rx="33" ry="29" fill="#f3c68f" stroke="#664526" stroke-width="2.5"/>
      <ellipse cx="65" cy="112" rx="26" ry="18" fill="#f3c68f" stroke="#664526" stroke-width="2.5"/>
      <circle cx="53" cy="73" r="4" fill="#2f2116"/><circle cx="77" cy="73" r="4" fill="#2f2116"/>
      <ellipse cx="65" cy="83" rx="6" ry="4.5" fill="#3a281a"/>
      <path d="M58 90 Q65 96 72 90" fill="none" stroke="#3a281a" stroke-width="2.3" stroke-linecap="round"/>
      <polygon points="50,48 65,12 80,48" fill="#5b9ed8" stroke="#173459" stroke-width="2.4"/>
      <circle cx="65" cy="12" r="5" fill="#ffe17d" stroke="#173459" stroke-width="1.8"/>
    </svg>
  `),

  "dog-2": svgToDataUri(`
    <svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="78" rx="11" ry="22" transform="rotate(14 32 78)" fill="#5d6a75" stroke="#2d3740" stroke-width="2.5"/>
      <ellipse cx="98" cy="78" rx="11" ry="22" transform="rotate(-14 98 78)" fill="#5d6a75" stroke="#2d3740" stroke-width="2.5"/>
      <ellipse cx="65" cy="76" rx="33" ry="29" fill="#fdfbf7" stroke="#2d3740" stroke-width="2.5"/>
      <circle cx="51" cy="72" r="9" fill="#8998a6" opacity="0.55"/>
      <ellipse cx="65" cy="112" rx="25" ry="18" fill="#fdfbf7" stroke="#2d3740" stroke-width="2.5"/>
      <circle cx="53" cy="73" r="4" fill="#1e262d"/><circle cx="77" cy="73" r="4" fill="#1e262d"/>
      <ellipse cx="65" cy="83" rx="6" ry="4.5" fill="#232b33"/>
      <path d="M59 90 Q65 96 71 90" fill="none" stroke="#232b33" stroke-width="2.3" stroke-linecap="round"/>
      <polygon points="50,48 65,12 80,48" fill="#8ac4f0" stroke="#173459" stroke-width="2.4"/>
      <circle cx="65" cy="12" r="5" fill="#ffffff" stroke="#173459" stroke-width="1.8"/>
    </svg>
  `),

  "dog-3": svgToDataUri(`
    <svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="34" cy="74" rx="12" ry="19" transform="rotate(18 34 74)" fill="#a87954" stroke="#4a311e" stroke-width="2.5"/>
      <ellipse cx="96" cy="74" rx="12" ry="19" transform="rotate(-18 96 74)" fill="#a87954" stroke="#4a311e" stroke-width="2.5"/>
      <ellipse cx="65" cy="77" rx="33" ry="29" fill="#d9a679" stroke="#4a311e" stroke-width="2.5"/>
      <ellipse cx="65" cy="86" rx="16" ry="12" fill="#faebd7"/>
      <ellipse cx="65" cy="112" rx="25" ry="18" fill="#d9a679" stroke="#4a311e" stroke-width="2.5"/>
      <circle cx="53" cy="71" r="4" fill="#2b1b10"/><circle cx="77" cy="71" r="4" fill="#2b1b10"/>
      <ellipse cx="65" cy="82" rx="5.5" ry="4" fill="#322014"/>
      <path d="M59 89 Q65 95 71 89" fill="none" stroke="#322014" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="50,48 65,12 80,48" fill="#5da6df" stroke="#173459" stroke-width="2.4"/>
      <circle cx="65" cy="12" r="5" fill="#d8efff" stroke="#173459" stroke-width="1.8"/>
    </svg>
  `),

  "disco-ball": svgToDataUri(`
    <svg viewBox="0 0 120 145" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="dg" cx="38%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="48%" stop-color="#c9dceb"/>
          <stop offset="100%" stop-color="#6b859e"/>
        </radialGradient>
      </defs>
      <line x1="60" y1="0" x2="60" y2="32" stroke="#7890a6" stroke-width="3"/>
      <circle cx="60" cy="80" r="45" fill="url(#dg)" stroke="#4c647a" stroke-width="2.5"/>
      <ellipse cx="60" cy="80" rx="45" ry="15" fill="none" stroke="#6c849b" stroke-width="1.4"/>
      <ellipse cx="60" cy="80" rx="45" ry="31" fill="none" stroke="#6c849b" stroke-width="1.4"/>
      <ellipse cx="60" cy="80" rx="17" ry="45" fill="none" stroke="#6c849b" stroke-width="1.4"/>
      <ellipse cx="60" cy="80" rx="34" ry="45" fill="none" stroke="#6c849b" stroke-width="1.4"/>
      <line x1="60" y1="35" x2="60" y2="125" stroke="#6c849b" stroke-width="1.4"/>
      <line x1="15" y1="80" x2="105" y2="80" stroke="#6c849b" stroke-width="1.4"/>
      <rect x="38" y="55" width="12" height="10" rx="2" fill="#ffffff" opacity="0.9"/>
      <rect x="65" y="69" width="12" height="10" rx="2" fill="#ffffff" opacity="0.88"/>
      <path d="M20 42 L24 50 L32 54 L24 58 L20 66 L16 58 L8 54 L16 50 Z" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
      <path d="M98 96 L100 102 L106 104 L100 106 L98 112 L96 106 L90 104 L96 102 Z" fill="#ffffff" stroke="#7BAAD6" stroke-width="1.5"/>
    </svg>
  `),

  "cat-gift": svgToDataUri(`
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
      <path d="M188 86 Q178 122 162 150" fill="none" stroke="#6d8ca8" stroke-width="2.2"/>
      <path d="M208 104 Q188 134 162 150" fill="none" stroke="#6d8ca8" stroke-width="2.2"/>
      <ellipse cx="188" cy="60" rx="22" ry="27" fill="#63a8e0" stroke="#173459" stroke-width="2.2"/>
      <ellipse cx="210" cy="82" rx="19" ry="24" fill="#c7e4fa" stroke="#173459" stroke-width="2.2"/>
      <polygon points="66,64 56,34 86,52" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <polygon points="146,64 156,34 126,52" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="106" cy="156" rx="44" ry="38" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="106" cy="92" rx="45" ry="38" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <circle cx="88" cy="89" r="6" fill="#2c221c"/><circle cx="124" cy="89" r="6" fill="#2c221c"/>
      <circle cx="86" cy="87" r="2.2" fill="#ffffff"/><circle cx="122" cy="87" r="2.2" fill="#ffffff"/>
      <polygon points="102,96 110,96 106,101" fill="#e87a86"/>
      <path d="M98 104 Q102 109 106 103 Q110 109 114 104" fill="none" stroke="#5b3416" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="88,54 106,12 124,54" fill="#4f94d1" stroke="#173459" stroke-width="2.6"/>
      <line x1="94" y1="38" x2="118" y2="38" stroke="#ffffff" stroke-width="3"/>
      <circle cx="106" cy="12" r="6" fill="#ffffff" stroke="#173459" stroke-width="2"/>
      <rect x="74" y="138" width="64" height="50" rx="8" fill="#9cd3f8" stroke="#173459" stroke-width="2.6"/>
      <rect x="70" y="132" width="72" height="14" rx="5" fill="#5da6df" stroke="#173459" stroke-width="2.4"/>
      <rect x="100" y="132" width="12" height="56" fill="#ffffff"/>
      <ellipse cx="75" cy="154" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.5"/>
      <ellipse cx="137" cy="154" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.5"/>
    </svg>
  `),

  "cat-plead": svgToDataUri(`
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
      <polygon points="66,70 44,56 64,90" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <polygon points="146,70 168,56 148,90" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="106" cy="158" rx="40" ry="34" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="106" cy="96" rx="45" ry="38" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <polygon points="88,54 106,12 124,54" fill="#4f94d1" stroke="#173459" stroke-width="2.6"/>
      <circle cx="106" cy="12" r="6" fill="#ffffff" stroke="#173459" stroke-width="2"/>
      <circle cx="88" cy="93" r="10" fill="#1e1714"/><circle cx="124" cy="93" r="10" fill="#1e1714"/>
      <circle cx="85" cy="89" r="3.8" fill="#ffffff"/><circle cx="121" cy="89" r="3.8" fill="#ffffff"/>
      <ellipse cx="81" cy="105" rx="3.5" ry="5" fill="#8fd0fa"/><ellipse cx="131" cy="105" rx="3.5" ry="5" fill="#8fd0fa"/>
      <path d="M77 78 L91 82 M135 78 L121 82" stroke="#7d4a21" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M99 114 Q106 110 113 114" fill="none" stroke="#5b3416" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="74" y="138" width="64" height="50" rx="8" fill="#9cd3f8" stroke="#173459" stroke-width="2.6"/>
      <rect x="70" y="132" width="72" height="14" rx="5" fill="#5da6df" stroke="#173459" stroke-width="2.4"/>
      <rect x="100" y="132" width="12" height="56" fill="#ffffff"/>
      <ellipse cx="75" cy="154" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.5"/>
      <ellipse cx="137" cy="154" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.5"/>
    </svg>
  `),

  "cat-flowers": svgToDataUri(`
    <svg viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg">
      <polygon points="84,56 76,26 106,44" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <polygon points="164,56 172,26 142,44" fill="#f5a25d" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="124" cy="156" rx="44" ry="40" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <ellipse cx="124" cy="86" rx="44" ry="37" fill="#f8b272" stroke="#7d4a21" stroke-width="3"/>
      <circle cx="105" cy="82" r="5.5" fill="#2c221c"/><circle cx="143" cy="82" r="5.5" fill="#2c221c"/>
      <circle cx="103" cy="80" r="2" fill="#ffffff"/><circle cx="141" cy="80" r="2" fill="#ffffff"/>
      <polygon points="120,89 128,89 124,94" fill="#e87a86"/>
      <path d="M116 97 Q120 102 124 96 Q128 102 132 97" fill="none" stroke="#5b3416" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="94,145 154,145 124,205" fill="#d9ecfb" stroke="#3c6e9c" stroke-width="2.5"/>
      <circle cx="104" cy="128" r="14" fill="#63ace5" stroke="#173459" stroke-width="2"/><circle cx="104" cy="128" r="5" fill="#fff2a6"/>
      <circle cx="144" cy="128" r="14" fill="#ffffff" stroke="#5da4dc" stroke-width="2"/><circle cx="144" cy="128" r="5" fill="#9cd3f8"/>
      <circle cx="124" cy="116" r="15" fill="#a8d8fa" stroke="#173459" stroke-width="2"/><circle cx="124" cy="116" r="5.5" fill="#ffffff"/>
      <circle cx="124" cy="140" r="13" fill="#ffffff" stroke="#5da4dc" stroke-width="2"/>
      <ellipse cx="94" cy="160" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.4"/>
      <ellipse cx="154" cy="160" rx="10" ry="8" fill="#f8b272" stroke="#7d4a21" stroke-width="2.4"/>
    </svg>
  `),

  "cocktail": svgToDataUri(`
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <polygon points="18,18 62,18 40,46" fill="#a8d5f7" stroke="#173459" stroke-width="2.8" stroke-linejoin="round"/>
      <line x1="40" y1="46" x2="40" y2="66" stroke="#173459" stroke-width="3"/>
      <line x1="26" y1="66" x2="54" y2="66" stroke="#173459" stroke-width="3" stroke-linecap="round"/>
      <line x1="46" y1="30" x2="58" y2="10" stroke="#4f94d1" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="24" cy="18" r="5.5" fill="#f27d8f" stroke="#173459" stroke-width="1.8"/>
    </svg>
  `),

  "kiss-mark": svgToDataUri(`
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 40 C22 26 32 28 40 34 C48 28 58 26 66 40 C56 38 48 41 40 39 C32 41 24 38 14 40 Z"
        fill="#5da0d8" stroke="#173459" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M16 43 C26 57 54 57 64 43 C54 45 46 44 40 46 C34 44 26 45 16 43 Z"
        fill="#82c3f2" stroke="#173459" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>
  `),

  "gift-envelope": svgToDataUri(`
    <svg viewBox="0 0 160 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="24" width="132" height="88" rx="10" fill="#a8d5f7" stroke="#173459" stroke-width="3"/>
      <polyline points="16,28 80,76 144,28" fill="none" stroke="#173459" stroke-width="3" stroke-linejoin="round"/>
      <path d="M80 65 C74 58 64 62 66 71 C68 78 80 86 80 86 C80 86 92 78 94 71 C96 62 86 58 80 65 Z"
        fill="#ffffff" stroke="#173459" stroke-width="2.4"/>
    </svg>
  `),

  "gift-bouquet": svgToDataUri(`
    <svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
      <polygon points="44,72 106,72 75,136" fill="#d9ecfb" stroke="#3c6e9c" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="55" cy="52" r="15" fill="#68aee6" stroke="#173459" stroke-width="2.4"/><circle cx="55" cy="52" r="5" fill="#fff2a6"/>
      <circle cx="95" cy="52" r="15" fill="#ffffff" stroke="#5da4dc" stroke-width="2.4"/><circle cx="95" cy="52" r="5" fill="#9bd2f8"/>
      <circle cx="75" cy="36" r="16" fill="#b3defc" stroke="#173459" stroke-width="2.4"/><circle cx="75" cy="36" r="5.5" fill="#ffffff"/>
      <circle cx="75" cy="64" r="14" fill="#ffffff" stroke="#5da4dc" stroke-width="2.4"/>
    </svg>
  `),

  "gift-boxes": svgToDataUri(`
    <svg viewBox="0 0 160 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="88" width="116" height="54" rx="7" fill="#5da0d8" stroke="#173459" stroke-width="3"/>
      <rect x="18" y="80" width="124" height="14" rx="5" fill="#468ac6" stroke="#173459" stroke-width="2.8"/>
      <circle cx="40" cy="112" r="4.5" fill="#ffffff"/><circle cx="116" cy="112" r="4.5" fill="#ffffff"/>
      <rect x="74" y="80" width="12" height="62" fill="#173459"/>
      <rect x="34" y="48" width="92" height="34" rx="6" fill="#9bcdf4" stroke="#173459" stroke-width="2.8"/>
      <rect x="30" y="40" width="100" height="12" rx="4" fill="#7dbbe9" stroke="#173459" stroke-width="2.6"/>
      <rect x="75" y="40" width="10" height="42" fill="#173459"/>
      <ellipse cx="71" cy="28" rx="10" ry="6" transform="rotate(-18 71 28)" fill="#ffffff" stroke="#173459" stroke-width="2.2"/>
      <ellipse cx="89" cy="28" rx="10" ry="6" transform="rotate(18 89 28)" fill="#ffffff" stroke="#173459" stroke-width="2.2"/>
    </svg>
  `),

  "balloon-dog": svgToDataUri(`
    <svg viewBox="0 0 110 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#173459" stroke-width="2.4" fill="#6fb4ea">
        <ellipse cx="26" cy="40" rx="9" ry="15" transform="rotate(-12 26 40)"/>
        <ellipse cx="38" cy="36" rx="14" ry="9" transform="rotate(-10 38 36)"/>
        <ellipse cx="44" cy="52" rx="7" ry="12"/>
        <ellipse cx="40" cy="74" rx="7" ry="14"/>
        <ellipse cx="62" cy="58" rx="18" ry="9"/>
        <ellipse cx="78" cy="74" rx="7" ry="14"/>
        <ellipse cx="86" cy="46" rx="6" ry="11" transform="rotate(24 86 46)"/>
      </g>
    </svg>
  `),

  "blue-bow": svgToDataUri(`
    <svg viewBox="0 0 90 70" xmlns="http://www.w3.org/2000/svg">
      <path d="M45 35 C25 14 10 24 14 38 C18 50 35 44 45 35 Z" fill="#8ec3ee" stroke="#173459" stroke-width="2.5"/>
      <path d="M45 35 C65 14 80 24 76 38 C72 50 55 44 45 35 Z" fill="#8ec3ee" stroke="#173459" stroke-width="2.5"/>
      <path d="M40 40 L26 62 M50 40 L64 62" stroke="#5b9bd5" stroke-width="5" stroke-linecap="round"/>
      <circle cx="45" cy="35" r="7" fill="#5b9bd5" stroke="#173459" stroke-width="2.4"/>
    </svg>
  `),

  "pink-heart": svgToDataUri(`
    <svg viewBox="0 0 80 76" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 68 C40 68 8 47 8 25 C8 13 18 6 28 6 C35 6 40 11 40 15 C40 11 45 6 52 6 C62 6 72 13 72 25 C72 47 40 68 40 68 Z"
        fill="#f28aa4" stroke="#8b2f49" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `),

  "bunting-hb": svgToDataUri(`
    <svg viewBox="0 0 980 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Double draped ribbon strings -->
      <path d="M12 14 Q250 48 490 24 Q730 48 968 14" fill="none" stroke="#173459" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M12 18 Q250 52 490 28 Q730 52 968 18" fill="none" stroke="#B8D4EA" stroke-width="2" stroke-dasharray="6 5"/>
      <!-- End bows -->
      <ellipse cx="16" cy="14" rx="10" ry="6" fill="#7BAAD6" stroke="#173459" stroke-width="2"/>
      <ellipse cx="964" cy="14" rx="10" ry="6" fill="#7BAAD6" stroke="#173459" stroke-width="2"/>
      ${(() => {
      const letters = ["H", "A", "P", "P", "Y", "*", "B", "I", "R", "T", "H", "D", "A", "Y"];
      const fills = ["#173459", "#7BAAD6", "#FFFFFF", "#B8D4EA"];
      const textFills = ["#FFFFFF", "#FFFFFF", "#173459", "#173459"];
      return letters.map((ch, idx) => {
        const x = 34 + idx * 65;
        const t = idx / 13;
        const arch = Math.sin(t * Math.PI) * 18;
        const topY = 18 + arch;
        if (ch === "*") {
          return `<polygon points="${x + 28},${topY + 4} ${x + 34},${topY + 18} ${x + 48},${topY + 19} ${x + 37},${topY + 29} ${x + 41},${topY + 43} ${x + 28},${topY + 35} ${x + 15},${topY + 43} ${x + 19},${topY + 29} ${x + 8},${topY + 19} ${x + 22},${topY + 18}" fill="#f2a65a" stroke="#173459" stroke-width="2"/>`;
        }
        const cIdx = idx % 4;
        const w = 56;
        const h = 58;
        return `
            <path d="M${x} ${topY} L${x + w} ${topY} L${x + w} ${topY + h - 16} Q${x + w / 2} ${topY + h + 10} ${x} ${topY + h - 16} Z"
              fill="${fills[cIdx]}" stroke="#173459" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M${x + 5} ${topY + 5} L${x + w - 5} ${topY + 5} L${x + w - 5} ${topY + h - 17} Q${x + w / 2} ${topY + h + 3} ${x + 5} ${topY + h - 17} Z"
              fill="none" stroke="${cIdx === 2 || cIdx === 3 ? "#7BAAD6" : "#FFFFFF"}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.8"/>
            <text x="${x + w / 2}" y="${topY + 37}" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="25" fill="${textFills[cIdx]}">${ch}</text>
          `;
      }).join("");
    })()}
    </svg>
  `),

  "bunting-gingham": svgToDataUri(`
    <svg viewBox="0 0 760 76" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 8 Q380 34 752 8" fill="none" stroke="#173459" stroke-width="2.8"/>
      ${Array.from({ length: 12 }).map((_, idx) => {
    const x = 24 + idx * 60;
    const arch = Math.sin((idx / 11) * Math.PI) * 14;
    const topY = 10 + arch;
    const fill = idx % 2 === 0 ? "#8AB9E3" : "#FFFFFF";
    return `<polygon points="${x},${topY} ${x + 48},${topY} ${x + 24},${topY + 42}" fill="${fill}" stroke="#173459" stroke-width="2" stroke-linejoin="round"/>`;
  }).join("")}
    </svg>
  `),

  "streamer-blue": svgToDataUri(`
    <svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 64 Q42 18 76 48 T146 28" fill="none" stroke="#7BAAD6" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 76 Q58 38 92 64 T148 54" fill="none" stroke="#B8D4EA" stroke-width="5" stroke-linecap="round"/>
      <path d="M44 22 Q78 52 114 20" fill="none" stroke="#173459" stroke-width="2.8" stroke-dasharray="6 6" stroke-linecap="round"/>
      <circle cx="30" cy="30" r="5" fill="#7BAAD6"/><circle cx="106" cy="74" r="4.5" fill="#f2a65a"/><circle cx="132" cy="18" r="4" fill="#173459"/>
    </svg>
  `),

  "balloons-blue": svgToDataUri(`
    <svg viewBox="0 0 140 165" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 86 Q56 122 68 158" fill="none" stroke="#4f6d8a" stroke-width="2"/>
      <path d="M74 72 Q70 118 68 158" fill="none" stroke="#4f6d8a" stroke-width="2"/>
      <path d="M100 88 Q82 124 68 158" fill="none" stroke="#4f6d8a" stroke-width="2"/>
      <ellipse cx="44" cy="60" rx="22" ry="27" fill="#7BAAD6" stroke="#173459" stroke-width="2.4"/>
      <ellipse cx="37" cy="50" rx="5" ry="9" fill="#ffffff" opacity="0.65" transform="rotate(-15 37 50)"/>
      <ellipse cx="100" cy="64" rx="21" ry="26" fill="#FFFFFF" stroke="#173459" stroke-width="2.4"/>
      <ellipse cx="94" cy="54" rx="4.5" ry="8" fill="#B8D4EA" opacity="0.65" transform="rotate(-15 94 54)"/>
      <ellipse cx="72" cy="42" rx="24" ry="29" fill="#4682BC" stroke="#173459" stroke-width="2.4"/>
      <ellipse cx="64" cy="31" rx="5.5" ry="10" fill="#ffffff" opacity="0.55" transform="rotate(-15 64 31)"/>
    </svg>
  `),

  "flower-blue": svgToDataUri(`
    <svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#173459" stroke-width="2.2">
        <circle cx="45" cy="22" r="14" fill="#9AC7EE"/>
        <circle cx="67" cy="38" r="14" fill="#FFFFFF"/>
        <circle cx="59" cy="63" r="14" fill="#7BAAD6"/>
        <circle cx="31" cy="63" r="14" fill="#FFFFFF"/>
        <circle cx="23" cy="38" r="14" fill="#B8D4EA"/>
        <circle cx="45" cy="45" r="11" fill="#ffe184"/>
      </g>
    </svg>
  `),

  "photo-sample": svgToDataUri(`
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="400" fill="#e6f2fb"/>
      <circle cx="310" cy="88" r="38" fill="#ffe18c"/>
      <path d="M0 280 Q120 220 240 270 T400 250 L400 400 L0 400 Z" fill="#8ebde4"/>
      <text x="200" y="205" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-style="italic" fill="#173459">Your Photo Here</text>
    </svg>
  `),
};

function attachImageFallback(imgEl, fallbackKey) {
  function applyFallback() {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "true";
    imgEl.src = FALLBACK_SVGS[fallbackKey] || FALLBACK_SVGS["photo-sample"];
  }
  imgEl.addEventListener("error", applyFallback);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    applyFallback();
  }
}

/* =========================================================================
   RANSOM CUTOUT TILE RENDERER
   ========================================================================= */
function renderRansomWord(container, text) {
  container.innerHTML = "";
  let idx = 0;
  for (const ch of text) {
    if (ch === " ") {
      const gap = document.createElement("span");
      gap.style.width = "12px";
      container.appendChild(gap);
      continue;
    }
    const tile = document.createElement("span");
    tile.className = `ransom-tile v${idx % 5}`;
    tile.style.setProperty("--i", idx);
    tile.textContent = ch;
    idx++;
    container.appendChild(tile);
  }
}

/* =========================================================================
   APP INITIALIZATION
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Scale 16:9 Stage on desktop/tablet-landscape; keep responsive layout on phones (portrait & tilted landscape) and portrait tablets
  const wrapperEl = document.getElementById("viewport-wrapper");
  const stageEl = document.getElementById("stage");
  function isMobileViewport() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    return w <= 760 || h <= 560 || (w <= 960 && h > w) || (coarse && Math.min(w, h) <= 560);
  }
  function fitStage() {
    const mobile = isMobileViewport();
    document.body.classList.toggle("is-mobile", mobile);
    if (mobile) {
      wrapperEl.style.height = "";
      stageEl.style.transform = "none";
    } else {
      window.scrollTo(0, 0);
      const vv = window.visualViewport;
      const vw = Math.min(
        window.innerWidth,
        document.documentElement.clientWidth || Infinity,
        vv ? vv.width : Infinity
      );
      const vh = Math.min(
        window.innerHeight,
        document.documentElement.clientHeight || Infinity,
        vv ? vv.height : Infinity
      );
      wrapperEl.style.height = `${vh}px`;
      const scale = Math.min(vw / 1280, vh / 720);
      stageEl.style.transform = `translate(-50%, -50%) scale(${scale})`;
    }
  }
  fitStage();
  window.addEventListener("resize", fitStage);
  window.addEventListener("orientationchange", () => {
    fitStage();
    setTimeout(fitStage, 120);
    setTimeout(fitStage, 320);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitStage);
  }

  // 2. Attach SVG data-URI fallbacks to all static placeholder <img> tags
  document.querySelectorAll("img[data-fallback]").forEach((imgEl) => {
    attachImageFallback(imgEl, imgEl.getAttribute("data-fallback"));
  });

  // 3. Build 9 flickering candles on Page 2 cake
  const candlesOverlay = document.getElementById("p2-candles-overlay");
  const candleColors = ["#7BAAD6", "#f29ab0", "#ffd166", "#8fd1b0", "#5b9bd5"];
  for (let i = 0; i < 9; i++) {
    const candle = document.createElement("div");
    candle.className = "css-candle";
    candle.style.setProperty("--c-color", candleColors[i % candleColors.length]);
    candle.style.height = i % 2 === 0 ? "56px" : "48px";
    candle.innerHTML = `<span class="css-flame"></span><span class="css-smoke"></span>`;
    candlesOverlay.appendChild(candle);
  }

  // 4. Build silver spiral coil on Gift 3 notebook
  const spiralCoil = document.getElementById("g3-spiral-coil");
  for (let i = 0; i < 14; i++) {
    const ring = document.createElement("span");
    ring.className = "g3-coil-ring";
    spiralCoil.appendChild(ring);
  }

  // 5. Populate content from CONFIG
  populateFromConfig();

  // 6. Direct Audio Playback (starts immediately on page open at 0:11, with interaction unlock fallback if blocked by browser policy)
  const audioEl = document.getElementById("bg-music");

  let triedFallbackAudio = false;
  let hasAppliedStartOffset = false;
  let audioStarted = false;

  function getConfiguredSrcWithOffset() {
    const startAt = Number(CONFIG.audio.startTimeSeconds) || 0;
    return startAt > 0 ? `${CONFIG.audio.src}#t=${startAt}` : CONFIG.audio.src;
  }

  function switchToFallbackAudio() {
    if (!triedFallbackAudio && CONFIG.audio.fallbackSrc) {
      triedFallbackAudio = true;
      hasAppliedStartOffset = false;
      const startAt = Number(CONFIG.audio.startTimeSeconds) || 0;
      audioEl.src = startAt > 0 ? `${CONFIG.audio.fallbackSrc}#t=${startAt}` : CONFIG.audio.fallbackSrc;
      playWithOffset();
    }
  }

  audioEl.addEventListener("error", switchToFallbackAudio);
  audioEl.volume = CONFIG.audio.volume;

  const targetSrc = getConfiguredSrcWithOffset();
  const currentAttr = audioEl.getAttribute("src") || "";
  if (currentAttr !== targetSrc && currentAttr !== CONFIG.audio.src) {
    audioEl.src = targetSrc;
  }
  if (audioEl.error) {
    switchToFallbackAudio();
  }

  function applyStartOffset() {
    const startAt = Number(CONFIG.audio.startTimeSeconds) || 0;
    if (hasAppliedStartOffset || startAt <= 0) return;
    if (audioEl.readyState >= 1) {
      try {
        if (audioEl.currentTime < startAt - 0.5) {
          audioEl.currentTime = startAt;
        }
        hasAppliedStartOffset = true;
      } catch (_) { }
    }
  }

  audioEl.addEventListener("loadedmetadata", () => {
    applyStartOffset();
    playWithOffset();
  });
  audioEl.addEventListener("canplay", playWithOffset, { once: true });

  function playWithOffset() {
    if (audioStarted && !audioEl.paused) return;
    applyStartOffset();
    const p = audioEl.play();
    if (p !== undefined) {
      p.then(() => {
        audioStarted = true;
        applyStartOffset();
        removeUnlockListeners();
      }).catch(() => {
        // Browser blocked unmuted autoplay before user gesture; unlocks immediately on first interaction
      });
    }
  }

  function unlockAudio() {
    playWithOffset();
  }

  function removeUnlockListeners() {
    document.removeEventListener("pointerdown", unlockAudio);
    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("touchstart", unlockAudio);
    document.removeEventListener("touchend", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
  }

  document.addEventListener("pointerdown", unlockAudio);
  document.addEventListener("click", unlockAudio);
  document.addEventListener("touchstart", unlockAudio);
  document.addEventListener("touchend", unlockAudio);
  document.addEventListener("keydown", unlockAudio);

  // Attempt direct playback immediately on page load
  playWithOffset();

  // 7. Page Navigation Helper
  const allPages = document.querySelectorAll(".page");
  function goToPage(pageId) {
    allPages.forEach((p) => {
      const active = p.id === pageId;
      p.classList.toggle("page-active", active);
      p.setAttribute("aria-hidden", String(!active));
    });
    if (document.body.classList.contains("is-mobile")) {
      window.scrollTo(0, 0);
    }
  }

  // Page 1 -> Page 2 + Ensure Music Plays
  const page1 = document.getElementById("page-1");
  function handlePage1Advance() {
    playWithOffset();
    goToPage("page-2");
  }
  page1.addEventListener("click", handlePage1Advance);
  page1.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handlePage1Advance();
    }
  });

  // Page 2: Blow Out the Candles Exact Sequence
  const page2 = document.getElementById("page-2");
  const cakeBtn = document.getElementById("p2-cake-btn");
  const p2Header = document.getElementById("p2-header");
  const p2Instruction = document.getElementById("p2-instruction");
  const p2DogsGroup = document.getElementById("p2-dogs-group");
  const p2TopWish = document.getElementById("p2-top-wish");
  const p2CakeBanner = document.getElementById("p2-cake-banner");
  const p2NextBtn = document.getElementById("p2-next-btn");
  let candlesExtinguished = false;
  let canClickStageToAdvance = false;

  function burstBlueConfetti() {
    if (typeof confetti !== "function") return;
    const colors = ["#7BAAD6", "#B8D4EA", "#FFFFFF", "#C0C9D2", "#173459"];
    confetti({ particleCount: 95, spread: 78, origin: { y: 0.58 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 58, origin: { x: 0.12, y: 0.65 }, colors });
      confetti({ particleCount: 55, angle: 120, spread: 58, origin: { x: 0.88, y: 0.65 }, colors });
    }, 220);
  }

  cakeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (candlesExtinguished) {
      goToPage("page-3");
      return;
    }
    candlesExtinguished = true;
    cakeBtn.classList.add("candles-out");
    p2Header.textContent = CONFIG.candles.afterHeader;
    p2Header.classList.add("is-yay");
    p2TopWish.textContent = CONFIG.candles.topWishAfter;
    p2TopWish.classList.add("is-celebrating");
    p2DogsGroup.classList.add("visible");
    p2CakeBanner.classList.remove("hidden");
    p2CakeBanner.setAttribute("aria-hidden", "false");
    p2Instruction.textContent = CONFIG.candles.afterInstructionText;
    p2Instruction.classList.add("is-celebrating");
    p2NextBtn.classList.remove("hidden");
    burstBlueConfetti();
    setTimeout(() => {
      canClickStageToAdvance = true;
    }, 350);
  });

  p2NextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    goToPage("page-3");
  });

  page2.addEventListener("click", () => {
    if (!canClickStageToAdvance) return;
    goToPage("page-3");
  });

  // Page 3: YES / NO / OKAY Branching
  const p3Ask = document.getElementById("p3-ask-state");
  const p3Retry = document.getElementById("p3-retry-state");
  document.getElementById("p3-no-btn").addEventListener("click", () => {
    p3Ask.classList.add("hidden");
    p3Ask.setAttribute("aria-hidden", "true");
    p3Retry.classList.remove("hidden");
    p3Retry.setAttribute("aria-hidden", "false");
  });

  document.getElementById("p3-okay-btn").addEventListener("click", () => {
    p3Retry.classList.add("hidden");
    p3Retry.setAttribute("aria-hidden", "true");
    p3Ask.classList.remove("hidden");
    p3Ask.setAttribute("aria-hidden", "false");
  });

  document.getElementById("p3-yes-btn").addEventListener("click", () => {
    if (typeof confetti === "function") {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#7BAAD6", "#B8D4EA", "#FFFFFF"],
      });
    }
    goToPage("page-4");
  });

  // Page 4: Gift Hub <-> Gift 1, 2, 3 Pages
  document.querySelectorAll(".p4-gift-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-gift");
      goToPage(`page-gift-${id}`);
    });
  });

  document.querySelectorAll(".back-to-gifts-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToPage("page-4");
    });
  });

  document.querySelectorAll(".back-prev-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = btn.getAttribute("data-prev");
      if (btn.closest("#page-3") && !p3Retry.classList.contains("hidden")) {
        p3Retry.classList.add("hidden");
        p3Retry.setAttribute("aria-hidden", "true");
        p3Ask.classList.remove("hidden");
        p3Ask.setAttribute("aria-hidden", "false");
        return;
      }
      if (target) {
        goToPage(target);
      }
    });
  });

  // 8. Interactive Photo Lightbox for Polaroids, Film Strip, and Scrapbook Photos
  function openLightbox(src, caption) {
    const modal = document.createElement("div");
    modal.className = "photo-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="lightbox-card">
        <img src="${src}" alt="${caption || "Scrapbook photo"}" />
        <p class="lightbox-caption"></p>
      </div>
    `;
    modal.querySelector(".lightbox-caption").textContent = caption || "";
    function close() {
      modal.remove();
      document.removeEventListener("keydown", onEsc);
    }
    function onEsc(ev) {
      if (ev.key === "Escape") close();
    }
    modal.addEventListener("click", close);
    document.addEventListener("keydown", onEsc);
    document.body.appendChild(modal);
  }

  stageEl.addEventListener("click", (e) => {
    const item = e.target.closest(".polaroid-item, .g2-film-frame, .g3-top-photo, .g3-circle-photo");
    if (!item) return;
    const img = item.querySelector("img");
    const cap = item.querySelector(".polaroid-caption");
    if (img) openLightbox(img.src, cap ? cap.textContent : img.alt);
  });
});

/* =========================================================================
   POPULATE ALL PAGE CONTENT FROM CONFIG
   ========================================================================= */
function populateFromConfig() {
  // Page 1
  const coverPhoto = document.getElementById("p1-cover-photo");
  coverPhoto.dataset.fallbackApplied = "";
  coverPhoto.src = CONFIG.cover.photoUrl;
  coverPhoto.alt = CONFIG.cover.photoAlt;
  attachImageFallback(coverPhoto, "cover-girl");
  renderRansomWord(document.getElementById("p1-my-boy"), CONFIG.cover.topTag);
  renderRansomWord(document.getElementById("p1-bday-badge"), CONFIG.cover.bottomTag);
  renderRansomWord(document.getElementById("p1-happy-row"), CONFIG.cover.titleRows[0]);
  renderRansomWord(document.getElementById("p1-birthday-row"), CONFIG.cover.titleRows[1]);
  document.getElementById("p1-prompt").textContent = CONFIG.cover.promptText;

  // Page 2
  document.getElementById("p2-header").textContent = CONFIG.candles.initialHeader;
  document.getElementById("p2-top-wish").textContent = CONFIG.candles.topWishBefore;
  document.getElementById("p2-instruction").textContent = CONFIG.candles.instructionText;
  document.getElementById("p2-cake-banner").textContent = CONFIG.candles.cakeBannerText;
  document.getElementById("p2-next-btn").textContent = CONFIG.candles.nextButtonText;

  // Page 3
  document.getElementById("p3-header").textContent = CONFIG.acceptGifts.header;
  document.getElementById("p3-yes-btn").textContent = CONFIG.acceptGifts.yesText;
  document.getElementById("p3-no-btn").textContent = CONFIG.acceptGifts.noText;
  document.getElementById("p3-retry-header").textContent = CONFIG.acceptGifts.tryAgainHeader;
  document.getElementById("p3-okay-btn").textContent = CONFIG.acceptGifts.okayText;
  document.getElementById("p3-wish-left-title").textContent = CONFIG.acceptGifts.leftWishTitle;
  document.getElementById("p3-wish-left-text").textContent = CONFIG.acceptGifts.leftWishText;
  document.getElementById("p3-wish-right-title").textContent = CONFIG.acceptGifts.rightWishTitle;
  document.getElementById("p3-wish-right-text").textContent = CONFIG.acceptGifts.rightWishText;

  // Page 4
  document.getElementById("p4-header").textContent = CONFIG.giftHub.header;
  document.getElementById("p4-label-1").textContent = CONFIG.giftHub.labels.gift1;
  document.getElementById("p4-label-2").textContent = CONFIG.giftHub.labels.gift2;
  document.getElementById("p4-label-3").textContent = CONFIG.giftHub.labels.gift3;
  document.querySelectorAll(".back-to-gifts-btn").forEach((btn) => {
    btn.textContent = CONFIG.giftHub.backButtonText;
  });

  // Gift 1
  document.getElementById("g1-letter-title").textContent = CONFIG.gift1.letterTitle;
  const g1Body = document.getElementById("g1-letter-body");
  CONFIG.gift1.letterParagraphs.forEach((txt) => {
    const p = document.createElement("p");
    p.textContent = txt;
    g1Body.appendChild(p);
  });
  document.getElementById("g1-letter-signoff").innerText = CONFIG.gift1.letterSignOff;

  const g1Polaroids = document.getElementById("g1-polaroids");
  CONFIG.gift1.polaroids.forEach((item) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid-item";
    fig.style.margin = "0";
    fig.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <img src="${item.url}" alt="${item.caption}" />
      <figcaption class="polaroid-caption"></figcaption>
    `;
    attachImageFallback(fig.querySelector("img"), "photo-sample");
    fig.querySelector(".polaroid-caption").textContent = item.caption;
    g1Polaroids.appendChild(fig);
  });

  // Gift 2
  document.getElementById("g2-header").textContent = CONFIG.gift2.header;
  const g2Strip = document.getElementById("g2-film-strip");
  CONFIG.gift2.filmPhotos.forEach((item) => {
    const frame = document.createElement("div");
    frame.className = "g2-film-frame";
    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.alt;
    if (item.position) {
      img.style.objectPosition = item.position;
    }
    attachImageFallback(img, "photo-sample");
    frame.appendChild(img);
    g2Strip.appendChild(frame);
  });

  // Gift 3
  const g3Top = document.getElementById("g3-top-photo");
  const topImg = document.createElement("img");
  topImg.src = CONFIG.gift3.topPhoto.url;
  topImg.alt = CONFIG.gift3.topPhoto.alt;
  attachImageFallback(topImg, "photo-sample");
  g3Top.appendChild(topImg);

  const g3Circle = document.getElementById("g3-circle-photo");
  const circImg = document.createElement("img");
  circImg.src = CONFIG.gift3.circlePhoto.url;
  circImg.alt = CONFIG.gift3.circlePhoto.alt;
  attachImageFallback(circImg, "photo-sample");
  g3Circle.appendChild(circImg);

  document.getElementById("g3-curved-note").textContent = CONFIG.gift3.curvedNote;
  document.getElementById("g3-stamp").textContent = CONFIG.gift3.stampText;
  document.getElementById("g3-bottom-caption").textContent = CONFIG.gift3.bottomCaption;

  const g3Msg = document.getElementById("g3-right-message");
  CONFIG.gift3.rightMessageParagraphs.forEach((txt) => {
    const p = document.createElement("p");
    p.textContent = txt;
    g3Msg.appendChild(p);
  });
  document.getElementById("g3-right-signoff").innerText = CONFIG.gift3.rightSignOff;
}
