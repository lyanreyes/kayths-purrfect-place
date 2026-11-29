// Shared SVG art (pets, Lyan, props) extracted from reference/sample-sheets.html
window.SVG_DEFS = `
  <!-- Avatar canvas: 200 x 300 -->
  <g id="hair-back"><rect class="hair line" x="50" y="30" width="100" height="122" rx="30"/></g>
  <g id="body">
    <rect class="skin line" x="36" y="102" width="24" height="78" rx="11"/>
    <rect class="skin line" x="140" y="102" width="24" height="78" rx="11"/>
    <rect class="skin line" x="66" y="178" width="32" height="90" rx="8"/>
    <rect class="skin line" x="102" y="178" width="32" height="90" rx="8"/>
    <rect class="skin line" x="62" y="100" width="76" height="86" rx="12"/>
    <rect class="skin" x="90" y="90" width="20" height="16"/>
    <rect class="skin line" x="58" y="22" width="84" height="78" rx="24"/>
  </g>
  <g id="face">
    <path class="thin" d="M77,50 Q84,46 91,50 M109,50 Q116,46 123,50"/>
    <ellipse class="ink" cx="84" cy="63" rx="6" ry="8"/>
    <ellipse class="ink" cx="116" cy="63" rx="6" ry="8"/>
    <circle class="white" cx="86" cy="60" r="2.3"/>
    <circle class="white" cx="118" cy="60" r="2.3"/>
    <ellipse class="blush" cx="74" cy="78" rx="7" ry="4" opacity=".75"/>
    <ellipse class="blush" cx="126" cy="78" rx="7" ry="4" opacity=".75"/>
    <path class="lip" d="M93,80 Q100,89 107,80 Q100,83 93,80Z"/>
  </g>
  <g id="hair-front">
    <path class="hair line" d="M56,60 Q54,16 100,16 Q146,16 144,60 Q132,44 120,46 Q112,34 100,44 Q88,34 80,46 Q68,44 56,60Z"/>
  </g>
  <g id="shoes">
    <rect class="accent line" x="62" y="260" width="38" height="20" rx="9"/>
    <rect class="accent line" x="100" y="260" width="38" height="20" rx="9"/>
    <rect class="white" x="65" y="273" width="32" height="4" rx="2"/>
    <rect class="white" x="103" y="273" width="32" height="4" rx="2"/>
  </g>
  <g id="tee">
    <rect class="primary line" x="34" y="100" width="28" height="32" rx="10"/>
    <rect class="primary line" x="138" y="100" width="28" height="32" rx="10"/>
    <rect class="primary line" x="60" y="98" width="80" height="62" rx="12"/>
    <path class="thin" d="M88,100 Q100,112 112,100"/>
    <text x="100" y="140" text-anchor="middle" font-size="18">♡</text>
  </g>
  <g id="skirt">
    <path class="secondary line" d="M62,156 L138,156 L152,208 L48,208Z"/>
    <path class="thin" d="M80,158 L74,206 M100,158 L100,206 M120,158 L126,206"/>
  </g>
  <g id="dress">
    <path class="primary line" d="M64,100 L136,100 L138,150 L158,232 L42,232 L62,150Z"/>
    <path class="thin" d="M62,150 L138,150"/>
    <path class="white line" d="M90,146 L100,152 L110,146 L110,158 L100,152 L90,158Z"/>
    <path class="thin" d="M70,100 L70,90 M130,100 L130,90"/>
    <path class="thin" d="M50,226 Q60,218 70,226 Q80,218 90,226 Q100,218 110,226 Q120,218 130,226 Q140,218 150,226" opacity=".5"/>
  </g>
  <g id="jeans">
    <path class="denim line" d="M62,158 H138 V266 H104 V194 H96 V266 H62Z"/>
    <path class="thin" d="M70,172 Q78,178 86,172 M114,172 Q122,178 130,172" opacity=".6"/>
  </g>
  <g id="bag">
    <path class="thin" d="M150,176 Q164,140 178,176" stroke-width="3"/>
    <rect class="primary line" x="144" y="174" width="40" height="32" rx="9"/>
    <rect class="white line" x="158" y="184" width="12" height="9" rx="3"/>
  </g>
  <g id="maryjane">
    <path fill="#2B2328" class="line" d="M62,264 Q62,256 72,256 H92 Q100,256 100,266 V278 H62Z"/>
    <path fill="#2B2328" class="line" d="M100,264 Q100,256 110,256 H130 Q138,256 138,266 V278 H100Z"/>
    <path fill="none" stroke="#2B2328" stroke-width="4" d="M66,258 Q80,250 96,258 M104,258 Q120,250 134,258"/>
    <circle cx="88" cy="256" r="2.5" fill="#E8C66A"/><circle cx="126" cy="256" r="2.5" fill="#E8C66A"/>
    <path fill="none" stroke="#fff" stroke-width="2" opacity=".5" d="M68,268 Q72,262 78,262 M106,268 Q110,262 116,262"/>
  </g>
  <g id="zoomcat">
    <path class="primary line" d="M60,262 Q60,254 72,254 Q92,254 100,268 V276 H60Z"/>
    <path class="primary line" d="M100,262 Q100,254 112,254 Q132,254 140,268 V276 H100Z"/>
    <path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M66,268 Q80,258 94,266 M106,268 Q120,258 134,266"/>
    <rect class="white line" x="60" y="275" width="40" height="5" rx="2"/><rect class="white line" x="100" y="275" width="40" height="5" rx="2"/>
    <path fill="none" stroke="var(--ink)" stroke-width="1.6" d="M74,256 Q80,252 86,256 M114,256 Q120,252 126,256"/>
  </g>
  <!-- designer bag samples (parody brands, original logos). Canvas 160x160 -->
  <g id="bag-quilted">
    <path fill="none" stroke="#D4B15A" stroke-width="4" d="M36,70 Q80,8 124,70"/>
    <path fill="none" stroke="#B8923E" stroke-width="1.5" stroke-dasharray="3 3" d="M36,70 Q80,8 124,70"/>
    <rect fill="#2B2328" class="line" x="28" y="66" width="104" height="72" rx="10"/>
    <g fill="none" stroke="#fff" stroke-width="1.2" opacity=".28"><path d="M28,84 L76,138 M28,112 L52,138 M48,66 L120,138 M76,66 L132,122 M104,66 L132,94 M132,84 L84,138 M132,112 L108,138 M112,66 L40,138 M84,66 L28,122 M56,66 L28,94"/></g>
    <path fill="#2B2328" class="line" d="M28,74 Q28,66 38,66 H122 Q132,66 132,74 V100 Q80,112 28,100Z"/>
    <g transform="translate(80,100)"><ellipse rx="11" ry="9" fill="#E3C46E" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="0" cy="2" r="3.2" fill="#2B2328"/><circle cx="-4.5" cy="-3" r="1.6" fill="#2B2328"/><circle cx="0" cy="-5" r="1.6" fill="#2B2328"/><circle cx="4.5" cy="-3" r="1.6" fill="#2B2328"/></g>
  </g>
  <g id="bag-monogram">
    <path fill="none" stroke="#7A4E2E" stroke-width="7" stroke-linecap="round" d="M50,64 Q50,32 80,32 Q110,32 110,64"/>
    <path fill="#A9774A" class="line" d="M26,62 H134 L124,140 H36Z"/>
    <g font-size="11" fill="#E9C98E" opacity=".9" text-anchor="middle"><text x="48" y="84">🐾</text><text x="80" y="84" style="fill:#E9C98E">✦</text><text x="112" y="84">🐾</text><text x="64" y="106" style="fill:#E9C98E">✦</text><text x="96" y="106">🐾</text><text x="48" y="128" style="fill:#E9C98E">✦</text><text x="80" y="128">🐾</text><text x="112" y="128" style="fill:#E9C98E">✦</text></g>
    <rect fill="#7A4E2E" x="26" y="62" width="108" height="8"/>
  </g>
  <g id="bag-saddle">
    <path fill="none" stroke="var(--primary)" stroke-width="5" d="M40,72 Q40,20 84,22 Q128,24 126,70"/>
    <path class="primary line" d="M30,74 Q30,64 44,64 H116 Q132,64 130,82 Q126,138 80,138 Q34,138 30,96Z"/>
    <path fill="#F9C6D5" class="line" d="M44,64 H116 Q128,64 126,80 Q112,104 80,104 Q46,104 36,82 Q32,64 44,64Z"/>
    <text x="80" y="92" font-size="14" font-weight="700" text-anchor="middle" style="fill:#fff">KP</text>
  </g>
  <g id="flower"><g class="primary"><circle cx="0" cy="-9" r="7"/><circle cx="8.5" cy="-3" r="7"/><circle cx="5.5" cy="7.5" r="7"/><circle cx="-5.5" cy="7.5" r="7"/><circle cx="-8.5" cy="-3" r="7"/></g><circle cx="0" cy="0" r="5" fill="var(--sun)"/></g>
  <g id="flower-s"><g class="secondary"><circle cx="0" cy="-6" r="5"/><circle cx="6" cy="0" r="5"/><circle cx="0" cy="6" r="5"/><circle cx="-6" cy="0" r="5"/></g><circle r="3.5" fill="#fff"/></g>
  <linearGradient id="startbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDE7EE"/><stop offset=".6" stop-color="#FFF4EA"/><stop offset="1" stop-color="#E5F0DF"/></linearGradient>
  <filter id="blur8"><feGaussianBlur stdDeviation="6"/></filter>
  <g id="start-bg">
    <rect width="360" height="720" fill="url(#startbg)"/>
    <path d="M0,600 Q90,560 180,590 Q270,620 360,580 V720 H0Z" class="secondary" opacity=".55"/>
    <path d="M0,640 Q120,610 220,640 Q300,664 360,640 V720 H0Z" class="secondary" opacity=".8"/>
    <g transform="translate(40,90) scale(1.1)"><use href="#flower"/></g><g transform="translate(320,140)"><use href="#flower"/></g>
    <g transform="translate(70,520)"><use href="#flower-s"/></g><g transform="translate(300,500) scale(1.3)"><use href="#flower"/></g>
    <g transform="translate(30,330)"><use href="#flower-s"/></g><g transform="translate(336,330)"><use href="#flower-s"/></g>
    <g transform="translate(110,620)"><use href="#flower"/></g><g transform="translate(250,650) scale(.9)"><use href="#flower-s"/></g>
    <g transform="translate(190,40) scale(.8)"><use href="#flower-s"/></g>
    <g fill="var(--primary)" opacity=".5"><ellipse cx="120" cy="200" rx="4" ry="2.5" transform="rotate(30 120 200)"/><ellipse cx="260" cy="260" rx="4" ry="2.5" transform="rotate(-20 260 260)"/><ellipse cx="80" cy="440" rx="4" ry="2.5" transform="rotate(50 80 440)"/><ellipse cx="290" cy="420" rx="4" ry="2.5"/></g>
  </g>
  <g id="avatar-full">
    <use href="#hair-back"/><use href="#body"/><use href="#face"/><use href="#hair-front"/>
    <use href="#shoes"/><use href="#skirt"/><use href="#tee"/>
  </g>

  <!-- Cat canvas: 200 x 200, color via --catc -->
  <g id="cat-base">
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--ink)" stroke-width="16" stroke-linecap="round"/>
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--catc)" stroke-width="10" stroke-linecap="round"/>
    <use href="#cat-notail"/>
  </g>
  <g id="cat-notail">
    <ellipse class="shade" cx="104" cy="194" rx="62" ry="7"/>
    <ellipse class="catc line" cx="100" cy="150" rx="48" ry="40"/>
    <path class="catc line" d="M62,74 L64,34 L92,56Z"/>
    <path class="catc line" d="M138,74 L136,34 L108,56Z"/>
    <path class="blush" d="M68,66 L69,46 L84,58Z"/>
    <path class="blush" d="M132,66 L131,46 L116,58Z"/>
    <ellipse class="catc line" cx="100" cy="90" rx="46" ry="38"/>
    <ellipse class="catc line" cx="80" cy="186" rx="13" ry="8"/>
    <ellipse class="catc line" cx="120" cy="186" rx="13" ry="8"/>
    <path class="blush" d="M95,102 L105,102 L100,108Z"/>
    <path class="thin" d="M100,108 Q94,115 89,110 M100,108 Q106,115 111,110"/>
    <path class="thin" d="M60,98 L40,94 M60,104 L40,106 M140,98 L160,94 M140,104 L160,106"/>
  </g>
  <g id="cat-eyes">
    <ellipse class="ink" cx="82" cy="88" rx="6" ry="8"/><ellipse class="ink" cx="118" cy="88" rx="6" ry="8"/>
    <circle class="white" cx="84" cy="85" r="2.3"/><circle class="white" cx="120" cy="85" r="2.3"/>
  </g>
  <g id="cat-eyes-happy">
    <path class="thin" stroke-width="3" d="M75,90 Q82,81 89,90 M111,90 Q118,81 125,90"/>
    <ellipse class="blush" cx="70" cy="102" rx="7" ry="4" opacity=".7"/>
    <ellipse class="blush" cx="130" cy="102" rx="7" ry="4" opacity=".7"/>
  </g>
  <g id="tabby-stripes">
    <path class="thin" stroke-width="3" d="M90,56 L92,66 M100,53 L100,65 M110,56 L108,66 M58,140 L70,142 M56,154 L68,154 M142,140 L130,142 M144,154 L132,154"/>
  </g>
  <g id="tux-white">
    <ellipse class="white" cx="100" cy="150" rx="22" ry="26"/>
    <ellipse class="white" cx="100" cy="106" rx="16" ry="10"/>
    <ellipse class="white" cx="80" cy="187" rx="9" ry="5"/><ellipse class="white" cx="120" cy="187" rx="9" ry="5"/>
  </g>

  <!-- NYLA: fluffy cream long-hair, amber eyes, sassy -->
  <g id="nyla" style="--catc:var(--nyla)">
    <path d="M138,170 Q198,166 178,98" fill="none" stroke="var(--ink)" stroke-width="30" stroke-linecap="round"/>
    <path d="M138,170 Q198,166 178,98" fill="none" stroke="var(--nyla)" stroke-width="24" stroke-linecap="round"/>
    <use href="#cat-notail"/>
    <path fill="var(--nylalt)" d="M70,124 Q78,138 88,128 Q94,142 100,131 Q106,142 112,128 Q122,138 130,124 Q136,150 120,166 Q100,176 80,166 Q64,150 70,124Z"/>
    <path class="catc" d="M64,78 Q46,84 48,94 Q38,100 48,108 Q44,118 58,118 Q68,118 72,108Z"/>
    <path class="catc" d="M136,78 Q154,84 152,94 Q162,100 152,108 Q156,118 142,118 Q132,118 128,108Z"/>
    <path class="thin" stroke-width="3" d="M58,84 Q46,86 48,94 Q38,100 48,108 Q44,118 58,118 Q64,118 68,114 M142,84 Q154,86 152,94 Q162,100 152,108 Q156,118 142,118 Q136,118 132,114"/>
    <path fill="none" stroke="var(--nylalt)" stroke-width="2.5" stroke-linecap="round" d="M70,62 Q74,56 76,50 M130,62 Q126,56 124,50"/>
    <path class="thin" d="M94,54 Q98,44 106,48 Q101,49 102,54"/>
    <ellipse fill="var(--nylalt)" cx="100" cy="108" rx="17" ry="12"/>
    <path class="blush" d="M95,102 L105,102 L100,108Z"/>
    <path class="thin" d="M100,108 Q94,115 89,110 M100,108 Q106,115 111,110"/>
    <ellipse class="blush" cx="72" cy="104" rx="8" ry="4.5" opacity=".55"/><ellipse class="blush" cx="128" cy="104" rx="8" ry="4.5" opacity=".55"/>
    <path class="thin" d="M66,102 L38,98 M66,107 L38,111 M134,102 L162,98 M134,107 L162,111" opacity=".7"/>
  </g>
  <g id="nyla-eyes-sassy">
    <circle class="line" fill="var(--nylaeye)" cx="81" cy="89" r="9.5"/>
    <circle class="line" fill="var(--nylaeye)" cx="119" cy="89" r="9.5"/>
    <ellipse class="ink" cx="81" cy="91" rx="5" ry="6.2"/><ellipse class="ink" cx="119" cy="91" rx="5" ry="6.2"/>
    <circle class="white" cx="84.5" cy="89.5" r="2.8"/><circle class="white" cx="122.5" cy="89.5" r="2.8"/>
    <circle class="white" cx="78" cy="94.5" r="1.4"/><circle class="white" cx="116" cy="94.5" r="1.4"/>
    <path fill="var(--nyla)" d="M69,76 H94 V87 Q81,83 69,88Z M106,76 H131 V88 Q119,83 106,87Z"/>
    <path class="thin" stroke-width="3" d="M70,88 Q81,82.5 93,87 M107,87 Q119,82.5 130,88"/>
  </g>
  <g id="nyla-mouth-open"><ellipse class="lip line" cx="100" cy="115" rx="7" ry="8"/></g>

  <!-- VERLYN: long auburn hair (middle part), butter-yellow off-shoulder top, pendant necklace, beauty mark -->
  <g id="verlyn" style="--skin:var(--skinv)">
    <path fill="var(--hairv)" class="line" d="M50,60 Q46,22 100,22 Q154,22 150,60 L154,172 Q152,180 142,178 L58,178 Q48,180 46,172Z"/>
    <use href="#body"/>
    <use href="#skirt"/>
    <rect fill="var(--sun)" class="line" x="34" y="112" width="28" height="20" rx="9"/>
    <rect fill="var(--sun)" class="line" x="138" y="112" width="28" height="20" rx="9"/>
    <rect fill="var(--sun)" class="line" x="60" y="110" width="80" height="50" rx="10"/>
    <path class="thin" opacity=".35" d="M66,118 Q74,122 82,118 Q90,122 98,118 Q106,122 114,118 Q122,122 130,118"/>
    <path fill="none" stroke="#C9A24A" stroke-width="1.6" d="M88,100 Q100,112 112,100"/>
    <circle cx="100" cy="107" r="3" fill="#fff" stroke="#C9A24A" stroke-width="1.4"/>
    <g style="--accent:#FFFFFF"><use href="#shoes"/></g>
    <use href="#face"/>
    <path fill="var(--hairv)" class="line" d="M100,16 Q150,16 148,64 L150,166 Q148,178 140,188 Q134,178 130,166 L132,78 Q130,48 108,36 L88,27 Q70,38 68,74 L70,166 Q66,178 60,188 Q52,178 50,166 L52,64 Q50,16 100,16Z"/>
    <path fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" opacity=".55" d="M51,138 Q58,146 66,140 Q68,136 70,134 M149,138 Q142,146 134,140 Q132,136 130,134 M60,188 L62,172 M140,188 L138,172"/>
    <path fill="var(--hairv)" class="line" d="M88,20 Q62,26 57,66 Q53,96 60,112 Q64,120 72,118 Q64,96 68,74 Q70,40 88,27Z"/>
    <path fill="var(--hairv)" class="line" d="M88,20 Q140,18 144,68 Q148,96 140,112 Q136,120 128,118 Q136,96 132,78 Q130,48 108,36 L88,27Z"/>
    <path class="thin" d="M88,17 L88,27"/>
    <path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".28" d="M96,22 Q124,22 136,44 M58,124 V160 M142,124 V160 M60,74 Q58,92 62,106 M140,76 Q142,92 138,106"/>
  </g>

  <!-- LYAN: short black hair w/ fringe, navy polo tucked in, belt, slacks, brown shoes, silver watch -->
  <g id="lyan-face">
    <path class="thin" stroke-width="3.5" d="M75,52 L91,50 M109,50 L125,52"/>
    <ellipse class="ink" cx="84" cy="63" rx="5.5" ry="6"/><ellipse class="ink" cx="116" cy="63" rx="5.5" ry="6"/>
    <circle class="white" cx="86" cy="61" r="2"/><circle class="white" cx="118" cy="61" r="2"/>
    <ellipse class="blush" cx="74" cy="78" rx="7" ry="4" opacity=".35"/><ellipse class="blush" cx="126" cy="78" rx="7" ry="4" opacity=".35"/>
    <path class="thin" stroke-width="2.6" d="M88,80 Q100,90 112,80"/>
  </g>
  <g id="lyan" style="--skin:var(--skinl)">
    <use href="#body"/>
    <path fill="var(--slacks)" class="line" d="M62,176 H138 V266 H104 V196 H96 V266 H62Z"/>
    <path class="thin" opacity=".3" d="M80,186 V262 M120,186 V262"/>
    <rect fill="#6B4A33" class="line" x="60" y="258" width="40" height="20" rx="9"/>
    <rect fill="#6B4A33" class="line" x="100" y="258" width="40" height="20" rx="9"/>
    <rect fill="var(--navy)" class="line" x="34" y="100" width="28" height="32" rx="10"/>
    <rect fill="var(--navy)" class="line" x="138" y="100" width="28" height="32" rx="10"/>
    <rect fill="var(--navy)" class="line" x="60" y="98" width="80" height="80" rx="12"/>
    <rect fill="#5A3E2B" class="line" x="62" y="170" width="76" height="9" rx="2"/>
    <rect fill="#C9CCD1" stroke="var(--ink)" stroke-width="2" x="95" y="169" width="10" height="11" rx="2"/>
    <path fill="var(--navy)" class="line" d="M82,98 L100,114 L118,98 L112,92 L100,104 L88,92Z"/>
    <rect fill="#33416A" x="97" y="106" width="6" height="22" rx="2"/>
    <circle class="white" cx="100" cy="113" r="1.6"/><circle class="white" cx="100" cy="121" r="1.6"/>
    <rect fill="#C9CCD1" class="line" x="139" y="158" width="26" height="9" rx="3"/>
    <circle class="white" cx="152" cy="162.5" r="4" stroke="var(--ink)" stroke-width="1.5"/>
    <use href="#lyan-face"/>
    <path fill="var(--hairl)" opacity=".55" d="M59,40 Q56,52 59,62 L65,60 Q63,50 66,40Z M141,40 Q144,52 141,62 L135,60 Q137,50 134,40Z"/>
    <path fill="var(--hairl)" opacity=".22" d="M59,60 Q59,68 61,72 L65,70 L65,58Z M141,60 Q141,68 139,72 L135,70 L135,58Z"/>
    <path fill="var(--hairl)" class="line" d="M59,62 Q53,40 58,26 Q68,6 100,8 Q132,6 142,26 Q147,40 141,62 Q138,64 135,54 Q106,48 100,32 Q94,48 65,54 Q62,64 59,62Z"/>
    <path class="thin" d="M100,12 V32"/>
    <path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".2" d="M70,22 Q84,13 94,14 M106,14 Q116,13 130,22"/>
    <path class="thin" opacity=".4" stroke="#fff" d="M97,20 Q92,36 78,46 M103,20 Q108,36 122,46"/>
  </g>
  <!-- food gifts (renamed parody brands) -->
  <g id="bag-jolly">
    <path fill="#FFF8EE" class="line" d="M0,0 H44 V52 H0Z"/>
    <path class="thin" d="M0,8 L6,0 L12,8 L18,0 L24,8 L30,0 L36,8 L44,0" opacity=".4"/>
    <circle cx="22" cy="26" r="11" fill="#E2483D" stroke="var(--ink)" stroke-width="2"/>
    <text x="22" y="31" font-size="12" text-anchor="middle">🐻</text>
    <text x="22" y="47" font-size="6.5" font-weight="700" text-anchor="middle" style="fill:#E2483D">JOLLYPAWS</text>
  </g>
  <g id="milktea">
    <rect fill="var(--primary)" class="line" x="14" y="-14" width="5" height="22" rx="2"/>
    <ellipse fill="#fff" class="line" cx="16" cy="6" rx="16" ry="4"/>
    <path fill="#D9B48F" class="line" d="M0,6 H32 L28,52 H4Z"/>
    <g class="ink"><circle cx="10" cy="46" r="2.6"/><circle cx="16" cy="44" r="2.6"/><circle cx="22" cy="46" r="2.6"/><circle cx="13" cy="40" r="2.6"/><circle cx="20" cy="40" r="2.6"/></g>
    <rect fill="#fff" x="5" y="18" width="22" height="10" rx="3"/>
    <text x="16" y="26" font-size="7" font-weight="700" text-anchor="middle">KoKo</text>
  </g>

  <!-- shared pet helpers -->
  <clipPath id="catclip"><ellipse cx="100" cy="150" rx="48" ry="40"/><ellipse cx="100" cy="90" rx="46" ry="38"/><path d="M62,74 L64,34 L92,56Z M138,74 L136,34 L108,56Z"/></clipPath>
  <g id="cat-outline" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M62,74 L64,34 L92,56 M138,74 L136,34 L108,56"/>
    <ellipse cx="100" cy="150" rx="48" ry="40" clip-path="url(#nohead)"/><ellipse cx="100" cy="90" rx="46" ry="38"/>
  </g>
  <clipPath id="nohead"><path clip-rule="evenodd" d="M-50,-50 H260 V260 H-50Z M54,90 A46,38 0 1,0 146,90 A46,38 0 1,0 54,90Z"/></clipPath>
  <g id="cat-bits">
    <path class="blush" d="M68,66 L69,46 L84,58Z M132,66 L131,46 L116,58Z"/>
    <path class="blush" d="M95,102 L105,102 L100,108Z"/>
    <path class="thin" d="M100,108 Q94,115 89,110 M100,108 Q106,115 111,110"/>
  </g>
  <g id="eyes-green">
    <circle class="line" fill="var(--eyeg)" cx="81" cy="89" r="10"/><circle class="line" fill="var(--eyeg)" cx="119" cy="89" r="10"/>
    <ellipse class="ink" cx="81" cy="90" rx="5" ry="6.5"/><ellipse class="ink" cx="119" cy="90" rx="5" ry="6.5"/>
    <circle class="white" cx="84.5" cy="85.5" r="3.2"/><circle class="white" cx="122.5" cy="85.5" r="3.2"/>
    <circle class="white" cx="78" cy="93" r="1.6"/><circle class="white" cx="116" cy="93" r="1.6"/>
  </g>
  <g id="eyes-wink">
    <circle class="line" fill="var(--eyeg)" cx="81" cy="89" r="10"/><ellipse class="ink" cx="81" cy="90" rx="5" ry="6.5"/><circle class="white" cx="84.5" cy="85.5" r="3.2"/><circle class="white" cx="78" cy="93" r="1.6"/>
    <path class="thin" stroke-width="3" d="M111,90 Q118,82 125,90"/>
    <ellipse class="blush" cx="130" cy="102" rx="7" ry="4" opacity=".7"/>
  </g>
  <g id="eyes-shy">
    <circle class="line" fill="var(--eyeg)" cx="81" cy="90" r="9.5"/><circle class="line" fill="var(--eyeg)" cx="119" cy="90" r="9.5"/>
    <ellipse class="ink" cx="77.5" cy="91" rx="4.6" ry="6"/><ellipse class="ink" cx="115.5" cy="91" rx="4.6" ry="6"/>
    <circle class="white" cx="80" cy="87" r="2.8"/><circle class="white" cx="118" cy="87" r="2.8"/>
    <circle class="white" cx="75.5" cy="94" r="1.4"/><circle class="white" cx="113.5" cy="94" r="1.4"/>
    <path class="thin" stroke="#fff" d="M74,77 Q81,73 88,78 M112,78 Q119,73 126,77"/>
    <ellipse class="blush" cx="72" cy="104" rx="8" ry="4" opacity=".8"/><ellipse class="blush" cx="128" cy="104" rx="8" ry="4" opacity=".8"/>
    <path class="accent line" d="M140,64 Q146,74 140,78 Q134,74 140,64Z"/>
  </g>
  <g id="eyes-big">
    <circle class="line" fill="var(--eyeg)" cx="81" cy="88" r="10.5"/><circle class="line" fill="var(--eyeg)" cx="119" cy="88" r="10.5"/>
    <circle class="ink" cx="81" cy="89" r="4.8"/><circle class="ink" cx="119" cy="89" r="4.8"/>
    <circle class="white" cx="84.5" cy="84.5" r="3.4"/><circle class="white" cx="122.5" cy="84.5" r="3.4"/>
    <circle class="white" cx="78" cy="92.5" r="1.6"/><circle class="white" cx="116" cy="92.5" r="1.6"/>
  </g>

  <!-- BOWY: white + gray tabby cap, green eyes, black collar with tag -->
  <g id="bowy" style="--catc:#FBFAF7">
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--ink)" stroke-width="16" stroke-linecap="round"/>
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--bowy)" stroke-width="10" stroke-linecap="round"/>
    <use href="#cat-notail"/>
    <g clip-path="url(#catclip)">
      <path fill="var(--bowy)" d="M40,84 Q50,40 100,44 Q150,40 160,84 Q130,72 114,76 L100,100 L86,76 Q70,72 40,84Z"/>
      <path fill="var(--bowy)" d="M62,74 L64,28 L92,56Z M138,74 L136,28 L108,56Z"/>
      <ellipse fill="var(--bowy)" cx="148" cy="142" rx="16" ry="28"/>
      <path class="thin" opacity=".45" d="M90,54 L93,66 M100,50 L100,66 M110,54 L107,66 M140,128 L152,130 M138,142 L152,142 M140,156 L152,154"/>
    </g>
    <use href="#cat-outline"/><use href="#cat-bits"/>
    <rect class="ink" x="72" y="121" width="56" height="8" rx="4"/>
    <circle cx="100" cy="134" r="7" fill="#ECECEC" stroke="var(--ink)" stroke-width="2.5"/>
  </g>

  <!-- CHIKI: calico (black, orange, white), black tail, green eyes -->
  <g id="chiki" style="--catc:#FBFAF7">
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--ink)" stroke-width="16" stroke-linecap="round"/>
    <path d="M140,172 Q190,160 172,108" fill="none" stroke="var(--chikib)" stroke-width="10" stroke-linecap="round"/>
    <use href="#cat-notail"/>
    <g clip-path="url(#catclip)">
      <ellipse fill="var(--chikib)" cx="68" cy="74" rx="32" ry="36"/>
      <path fill="var(--chikib)" d="M138,74 L136,28 L108,56Z"/>
      <ellipse fill="var(--calico)" cx="134" cy="80" rx="20" ry="22"/>
      <ellipse fill="var(--calico)" cx="80" cy="96" rx="9" ry="8"/>
      <ellipse fill="var(--chikib)" cx="144" cy="148" rx="24" ry="34"/>
      <ellipse fill="var(--calico)" cx="122" cy="174" rx="16" ry="12"/>
      <ellipse fill="var(--calico)" cx="62" cy="158" rx="12" ry="16"/>
    </g>
    <use href="#cat-outline"/><use href="#cat-bits"/>
  </g>

  <!-- TOMY: fluffy black & white tuxedo, big yellow-green eyes, pink nose -->
  <g id="tomy" style="--catc:var(--tomy)">
    <path d="M138,170 Q196,164 176,100" fill="none" stroke="var(--ink)" stroke-width="24" stroke-linecap="round"/>
    <path d="M138,170 Q196,164 176,100" fill="none" stroke="var(--tomy)" stroke-width="18" stroke-linecap="round"/>
    <use href="#cat-notail"/>
    <g clip-path="url(#catclip)">
      <path class="white" d="M100,60 L114,86 Q140,96 134,116 Q122,132 100,132 Q78,132 66,116 Q60,96 86,86Z"/>
      <ellipse class="white" cx="100" cy="152" rx="28" ry="36"/>
    </g>
    <use href="#cat-outline"/>
    <path class="white line" d="M60,90 Q46,92 49,100 Q42,108 54,110 Q60,111 64,106Z M140,90 Q154,92 151,100 Q158,108 146,110 Q140,111 136,106Z"/>
    <ellipse class="white line" cx="80" cy="186" rx="13" ry="8"/><ellipse class="white line" cx="120" cy="186" rx="13" ry="8"/>
    <use href="#cat-bits"/>
    <path fill="none" stroke="#fff" stroke-width="1.6" d="M66,102 L28,94 M66,108 L28,112 M134,102 L172,94 M134,108 L172,112"/>
  </g>

  <!-- YUMI: senior fluffy beige terrier-mix dog, floppy hairy ears, beard -->
  <g id="yumi">
    <ellipse class="shade" cx="100" cy="194" rx="66" ry="7"/>
    <ellipse fill="var(--yumi)" class="line" cx="160" cy="134" rx="14" ry="10" transform="rotate(-30 160 134)"/>
    <ellipse fill="var(--yumi)" class="line" cx="100" cy="152" rx="52" ry="38"/>
    <ellipse fill="var(--yumi)" class="line" cx="76" cy="186" rx="15" ry="9"/><ellipse fill="var(--yumi)" class="line" cx="124" cy="186" rx="15" ry="9"/>
    <path class="thin" d="M70,184 V190 M76,184 V191 M82,184 V190 M118,184 V190 M124,184 V191 M130,184 V190" opacity=".5"/>
    <ellipse fill="var(--yumi)" class="line" cx="100" cy="88" rx="44" ry="40"/>
    <path fill="var(--yumi)" class="line" d="M86,56 Q86,42 98,44 Q106,36 114,46 Q120,50 116,58Z"/>
    <path fill="var(--yumi2)" class="line" d="M64,62 Q34,66 36,114 Q38,128 50,124 Q58,132 64,118 Q66,92 72,72Z"/>
    <path fill="var(--yumi2)" class="line" d="M136,62 Q166,66 164,114 Q162,128 150,124 Q142,132 136,118 Q134,92 128,72Z"/>
    <ellipse fill="var(--yumi3)" cx="100" cy="110" rx="22" ry="16"/>
    <path fill="var(--yumi3)" class="line" d="M80,114 Q80,128 90,126 Q94,134 100,130 Q106,134 110,126 Q120,128 120,114"/>
    <ellipse class="blush" cx="74" cy="104" rx="7" ry="4" opacity=".5"/><ellipse class="blush" cx="126" cy="104" rx="7" ry="4" opacity=".5"/>
    <ellipse fill="#3B2A26" cx="100" cy="103" rx="8.5" ry="6.5"/><ellipse class="white" cx="97" cy="101" rx="2.5" ry="1.5" opacity=".7"/>
    <path class="thin" d="M100,109 V114 M100,114 Q94,118 90,115 M100,114 Q106,118 110,115"/>
  </g>
  <g id="yumi-eyes"><ellipse class="ink" cx="84" cy="88" rx="5" ry="6"/><ellipse class="ink" cx="116" cy="88" rx="5" ry="6"/><circle class="white" cx="86" cy="86" r="1.8"/><circle class="white" cx="118" cy="86" r="1.8"/>
    <path fill="var(--yumi)" class="thin" d="M74,82 Q84,74 94,82 M106,82 Q116,74 126,82"/></g>
  <g id="yumi-eyes-sleep"><path class="thin" stroke-width="3" d="M77,89 Q84,95 91,89 M109,89 Q116,95 123,89"/></g>
  <g id="yumi-eyes-sparkle"><text x="84" y="94" font-size="15" text-anchor="middle">✨</text><text x="116" y="94" font-size="15" text-anchor="middle">✨</text></g>

  <!-- ROBBLE: very large fluffy cream dog, dark eyes, pinkish-brown nose. Canvas 240 x 220 -->
  <g id="robble">
    <ellipse class="shade" cx="120" cy="212" rx="86" ry="8"/>
    <g fill="var(--robble)" stroke="var(--ink)" stroke-width="3"><circle cx="188" cy="118" r="20"/><circle cx="202" cy="100" r="17"/><circle cx="190" cy="84" r="15"/></g>
    <ellipse fill="var(--robble)" class="line" cx="120" cy="158" rx="72" ry="54"/>
    <ellipse fill="var(--robble)" class="line" cx="88" cy="206" rx="18" ry="10"/><ellipse fill="var(--robble)" class="line" cx="152" cy="206" rx="18" ry="10"/>
    <path fill="#fff" opacity=".8" d="M84,128 Q92,142 102,134 Q110,148 120,138 Q130,148 138,134 Q148,142 156,128 Q160,164 120,180 Q80,164 84,128Z"/>
    <ellipse fill="var(--robble2)" class="line" cx="66" cy="84" rx="18" ry="28" transform="rotate(18 66 84)"/>
    <ellipse fill="var(--robble2)" class="line" cx="174" cy="84" rx="18" ry="28" transform="rotate(-18 174 84)"/>
    <ellipse fill="var(--robble)" class="line" cx="120" cy="92" rx="54" ry="48"/>
    <ellipse fill="#fff" cx="120" cy="112" rx="24" ry="17" opacity=".9"/>
    <ellipse fill="#9A615B" cx="120" cy="104" rx="10" ry="7.5"/><ellipse class="white" cx="116.5" cy="101.5" rx="3" ry="1.8" opacity=".7"/>
    <path class="thin" d="M120,111 V116 M120,116 Q113,121 108,117 M120,116 Q127,121 132,117"/>
    <ellipse class="lip line" cx="122" cy="124" rx="5" ry="6"/>
    <circle class="ink" cx="98" cy="88" r="8"/><circle class="ink" cx="142" cy="88" r="8"/>
    <circle class="white" cx="101" cy="84.5" r="3"/><circle class="white" cx="145" cy="84.5" r="3"/>
    <circle class="white" cx="95" cy="92" r="1.4"/><circle class="white" cx="139" cy="92" r="1.4"/>
    <ellipse class="blush" cx="86" cy="106" rx="8" ry="4.5" opacity=".55"/><ellipse class="blush" cx="154" cy="106" rx="8" ry="4.5" opacity=".55"/>
    <path class="thin" opacity=".35" d="M104,52 Q110,46 116,52 M124,52 Q130,46 136,52"/>
  </g>

  <!-- SNOW: pure white chaos cat -->
  <g id="snow" style="--catc:#FFFFFF"><use href="#cat-base"/></g>

  <!-- mini dress for icons -->
  <g id="dress-mini">
    <path class="primary line" d="M-14,-24 L14,-24 L15,-6 L26,24 L-26,24 L-15,-6Z"/>
    <path class="thin" d="M-15,-6 L15,-6"/>
  </g>

  <!-- parcel (front-left view), canvas 160 x 160 -->
  <g id="box-body">
    <rect class="box line" x="30" y="72" width="100" height="70" rx="4"/>
    <path class="box line" d="M130,72 L148,56 L148,124 L130,142Z"/>
    <path class="shade" d="M130,72 L148,56 L148,124 L130,142Z"/>
    <rect class="white line" x="44" y="98" width="34" height="22" rx="3"/>
    <path class="thin" d="M50,105 H72 M50,112 H64"/>
  </g>
`;
