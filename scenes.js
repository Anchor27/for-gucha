// The two of you, drawn as SVG. Heads are about 32 wide, centred on 0,0.
(() => {
  const SKIN = "#b07850", SKIN2 = "#b98058", HAIR_M = "#1d1412", HAIR_F = "#43261a";
  const TEE = "#7d2536", KURTA = "#f4e4cc", TRIM = "#d9a566", JEANS = "#2c3354", LEG = "#c98f5a";
  const g = (x, y, inner, o = {}) =>
    `<g transform="translate(${x} ${y}) rotate(${o.r || 0}) scale(${o.s || 1})">${o.c ? `<g class="${o.c}">${inner}</g>` : inner}</g>`;
  const limb = (d, c, w = 9) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shut = (x, y) => `<path d="M${x - 3} ${y}q3 2.6 6 0" fill="none" stroke="#2a1712" stroke-width="1.5" stroke-linecap="round"/>`;
  const glad = (x, y) => `<path d="M${x - 3} ${y + 1}q3 -3.6 6 0" fill="none" stroke="#2a1712" stroke-width="1.6" stroke-linecap="round"/>`;

  // dx turns the face a little to one side
  const him = ({ eyes = "open", dx = 0, mouth = "smile" } = {}) => `
    <path d="M-5 12h10v13h-10z" fill="#99643f"/>
    <circle cx="-15" cy="2" r="3.2" fill="${SKIN}"/><circle cx="15" cy="2" r="3.2" fill="${SKIN}"/>
    <path d="M-15-4C-15-20 15-20 15-4L14 6C12 16 5 19 0 19S-12 16-14 6Z" fill="${SKIN}"/>
    <path d="M-14.6 3C-13 9-9 9 ${-6 + dx} 8.2C${-3 + dx} 6.4 ${3 + dx} 6.4 ${6 + dx} 8.2C9 9 13 9 14.6 3L14 6C12 16 5 19.4 0 19.4S-12 16-14 6Z" fill="#2a1712" opacity=".42"/>
    <path d="M-15.6 0C-18-23 18-23 15.6 0C15-7 12.5-10 9-10.6C3-11.8-3-11.8-9-10.6C-12.5-10-15-7-15.6 0Z" fill="${HAIR_M}"/>
    <path d="M${-8.5 + dx}-5q3-1.8 5.6 0M${2.9 + dx}-5q3-1.8 5.6 0" fill="none" stroke="${HAIR_M}" stroke-width="1.7" stroke-linecap="round"/>
    ${eyes === "open" ? `<circle cx="${-5.6 + dx}" cy="0" r="1.9" fill="#21130f"/><circle cx="${5.6 + dx}" cy="0" r="1.9" fill="#21130f"/><circle cx="${-5 + dx}" cy="-.7" r=".6" fill="#fff"/><circle cx="${6.2 + dx}" cy="-.7" r=".6" fill="#fff"/>`
      : eyes === "shut" ? shut(-5.6 + dx, 0) + shut(5.6 + dx, 0) : glad(-5.6 + dx, 0) + glad(5.6 + dx, 0)}
    <path d="M${dx * 1.3} 1.5q1.6 2.6-.4 3.4" fill="none" stroke="#8a5635" stroke-width="1.2" stroke-linecap="round"/>
    ${mouth === "sing" ? `<ellipse cx="${dx}" cy="11.6" rx="3" ry="3.4" fill="#5a1d20"/>` : `<path d="M${-4 + dx} 10.4q4 4.4 8 0z" fill="#fff4e6"/>`}`;

  const herHair = `<path d="M-17-2C-20-25 20-25 17-2C17 8 21 17 17 25C10 29-10 29-17 25C-21 17-17 8-17-2Z" fill="${HAIR_F}"/>`;
  const her = ({ eyes = "open", dx = 0, mouth = "smile" } = {}) => `
    ${herHair}
    <path d="M-4.5 12h9v13h-9z" fill="#a26b46"/>
    <path d="M-14-4C-14-19 14-19 14-4C14 8 7 18 0 18S-14 8-14-4Z" fill="${SKIN2}"/>
    <circle cx="${-8.5 + dx}" cy="6" r="3.2" fill="#d9705c" opacity=".38"/><circle cx="${8.5 + dx}" cy="6" r="3.2" fill="#d9705c" opacity=".38"/>
    <path d="M${-8.4 + dx} -6.6q2.6-2.4 5.4-1.6M${3 + dx} -8.2q2.8-.8 5.4 1.6" fill="none" stroke="${HAIR_F}" stroke-width="1.3" stroke-linecap="round"/>
    ${eyes === "open" ? [-5.6, 5.6].map((x) => `<circle cx="${x + dx}" cy=".6" r="3" fill="#a8682a"/><circle cx="${x + dx}" cy=".6" r="1.5" fill="#24120c"/><circle cx="${x + dx + 0.9}" cy="-.5" r=".9" fill="#fff"/><path d="M${x + dx - 3.6} -.6q3.6-4.800 7.2 0" fill="none" stroke="#24120c" stroke-width="1.5" stroke-linecap="round"/>`).join("")
      : eyes === "shut" ? shut(-5.6 + dx, 0) + shut(5.6 + dx, 0) : glad(-5.6 + dx, 0) + glad(5.6 + dx, 0)}
    <path d="M${dx * 1.3} 3q1.4 1.8-.4 2.4" fill="none" stroke="#935d3b" stroke-width="1.1" stroke-linecap="round"/>
    ${mouth === "sleep" ? `<path d="M${-2 + dx} 10.6q2 1.4 4 0" fill="none" stroke="#8c3038" stroke-width="1.6" stroke-linecap="round"/>` : `<path d="M${-4.6 + dx} 9q4.6 6.4 9.2 0z" fill="#fff4e6" stroke="#b1444c" stroke-width="1"/>`}
    <path d="M-15.4 5C-19-21-4-21 2-19C15-20 18-7 15.4 6C13.6-5 9-11 3-14C-3-8-12-6-15.4 5Z" fill="${HAIR_F}"/>
    <path d="M-11-13Q-4-19 3-17" fill="none" stroke="#7a4a30" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
  const herBack = `<path d="M-4.5 12h9v13h-9z" fill="#a26b46"/>${herHair}<path d="M-8 20Q-12 4-7-14M2 24Q3 4 1-17M10 21Q14 4 8-13" fill="none" stroke="#6b402a" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>`;

  const tee = `<path d="M-19 30Q-17 23-7 22Q0 27 7 22Q17 23 19 30L17 78H-17Z" fill="${TEE}"/>`;
  const kurta = `<path d="M-17 30Q-15 23-6 22Q0 27 6 22Q15 23 17 30L15 62L21 114H-21L-15 62Z" fill="${KURTA}"/><path d="M0 26V48" stroke="${TRIM}" stroke-width="2.4"/><path d="M-20.6 110H20.6" stroke="${TRIM}" stroke-width="3"/>`;
  const shoe = (x, y, c) => `<path d="M${x - 6} ${y}q0-6 6-6t7 6z" fill="${c}"/>`;
  const himBody = `${limb("M-8 78V146", JEANS, 13)}${limb("M8 78V146", JEANS, 13)}${shoe(-9, 155, "#efe3d2")}${shoe(9, 155, "#efe3d2")}${tee}`;
  const herBody = `${limb("M-7 108V147", LEG, 9)}${limb("M7 108V147", LEG, 9)}${shoe(-8, 155, "#8c3b3f")}${shoe(8, 155, "#8c3b3f")}${kurta}`;
  const lily = `<path d="M0 0Q2 14-3 32" fill="none" stroke="#7ea36b" stroke-width="2.6" stroke-linecap="round"/><path d="M0 20Q9 15 12 8Q4 9 0 20" fill="#7ea36b"/>
    <g fill="#fffaf2" stroke="#efcfc0" stroke-width=".7"><path d="M0 2Q-15-3-17-15Q-5-13 0 2"/><path d="M0 2Q15-3 17-15Q5-13 0 2"/><path d="M0 2Q-9-12-6-23Q1-15 0 2"/><path d="M0 2Q9-12 6-23Q-1-15 0 2"/><path d="M0 3Q-6-8 0-20Q6-8 0 3"/></g>
    <path d="M0 0L-3-10M0 0L0-12M0 0L3-10" stroke="#e59a3c" stroke-width="1.3" stroke-linecap="round"/>`;
  const heart = (x, y, s, c) => g(x, y, `<path d="M0 8C-14-2-8-12 0-5C8-12 14-2 0 8Z" fill="#f08a78"/>`, { s, c });
  const stars = (n, h, seed = 7) => {
    let o = "", r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) o += `<circle cx="${(r() * 300).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(0.6 + r()).toFixed(1)}" fill="#fff1d8" opacity="${(0.3 + r() * 0.6).toFixed(1)}"/>`;
    return o;
  };
  const wrap = (id, a, b, inner) =>
    `<svg viewBox="0 0 300 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <radialGradient id="${id}g"><stop stop-color="#ffd694" stop-opacity=".85"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
      </defs><rect width="300" height="310" fill="url(#${id})"/>${inner}</svg>`;

  /* 1. Late night: him on the sofa, her in bed, both on their phones */
  const bubble = (x, y, c) => g(x, y, `<path d="M-20-13h40a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-24l-9 9v-9h-7a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z" fill="#fff4e0"/><circle cx="-10" r="3" cy="-1" fill="#a5604c"/><circle r="3" cy="-1" fill="#a5604c"/><circle cx="10" cy="-1" r="3" fill="#a5604c"/>`, { c });
  const phone = (x, y, r) => g(x, y, `<rect x="-9" y="-15" width="18" height="30" rx="3.5" fill="#17101f"/><rect x="-6.500" y="-12" width="13" height="24" rx="1.500" fill="#ffe6b4"/>`, { r });
  const night = (x) => `<path d="M${x} 16h50v50h-50z" fill="#120f29"/><circle cx="${x + 34}" cy="32" r="7" fill="#ffe7b8"/><path d="M${x} 16h50v50h-50zM${x + 25} 16v50" stroke="#8a5b55" stroke-width="4" fill="none"/>`;
  const omegle = wrap("s1", "#2a1a33", "#3c2138", `
    <path d="M0 138H300V155H0Z" fill="#1f1329"/>${night(222)}
    <path d="M44 74q0-14 14-14h190q14 0 14 14v52H44z" fill="#9c4f49"/><path d="M153 62v50" stroke="#7f3d3f" stroke-width="3"/>
    <path d="M40 112h226v28H40z" fill="#b8615a"/><path d="M50 140v8M256 140v8" stroke="#120b1a" stroke-width="7"/>
    <circle class="pulse" cx="118" cy="66" r="66" fill="url(#s1g)"/>
    <rect x="46" y="72" width="40" height="42" rx="12" fill="#e2a86c" transform="rotate(-18 66 93)"/>
    ${limb("M166 108L250 112", JEANS, 17)}${limb("M166 106L206 76L232 110", JEANS, 17)}
    ${g(256, 110, shoe(0, 0, "#efe3d2"), { r: 76 })}${g(238, 112, shoe(0, 0, "#efe3d2"), { r: 20 })}
    ${limb("M116 100L160 106", TEE, 33)}
    ${g(84, 82, him({ dx: 3 }), { r: -52, s: 1.12 })}
    ${phone(134, 50, 28)}${limb("M122 98L152 82L137 60", SKIN, 9)}
    <path d="M24 92q0-10 11-10t11 10v48H24zM256 92q0-10 11-10t11 10v48h-22z" fill="#c96f63"/>
    <g transform="translate(0 155)">
      <path d="M0 0H300V155H0Z" fill="#4a2737"/><path d="M0 138H300V155H0Z" fill="#2c1626"/>${night(28)}
      <path d="M268 46q14 0 14 14v88h-14z" fill="#7a4238"/><path d="M20 112h252v28H20z" fill="#f0d9ba"/><path d="M26 138v12M276 138v12" stroke="#7a4238" stroke-width="8"/>
      <circle class="pulse" cx="184" cy="66" r="66" fill="url(#s1g)"/>
      <rect x="212" y="78" width="58" height="36" rx="14" fill="#fff1dc" transform="rotate(14 240 96)"/>
      ${limb("M190 100L160 106", KURTA, 30)}
      ${g(220, 82, her({ eyes: "glad", dx: -3 }), { r: 52, s: 1.12 })}
      <path d="M16 142V112Q30 88 66 94T118 84T170 92Q184 104 180 142Z" fill="#a2475a"/><path d="M170 92Q184 104 180 142H166Q170 108 156 90Z" fill="#c8697a"/>
      <g fill="#e39a8c" opacity=".7"><circle cx="46" cy="116" r="3"/><circle cx="78" cy="110" r="3"/><circle cx="110" cy="104" r="3"/><circle cx="62" cy="130" r="3"/><circle cx="96" cy="127" r="3"/><circle cx="130" cy="122" r="3"/><circle cx="142" cy="102" r="3"/></g>
      ${phone(168, 50, -28)}${limb("M184 100L152 82L165 60", SKIN2, 8.5)}
    </g>
    <path d="M0 153h300v5H0z" fill="#1a1022"/>
    ${bubble(182, 34, "say-a")}${bubble(122, 190, "say-b")}`);

  /* 2. Dancing on the mall's emergency staircase */
  const note = (x, y, c) => g(x, y, `<path d="M0 0v-18l12-3v17" fill="none" stroke="#ffe1a6" stroke-width="2.4"/><circle cx="-3" cy="0" r="3.6" fill="#ffe1a6"/><circle cx="9" cy="-4" r="3.6" fill="#ffe1a6"/>`, { c });
  let steps = "M96 262", treads = "", posts = "";
  for (let i = 0; i < 9; i++) {
    const x = 96 + i * 24, y = 262 - i * 19;
    steps += `V${y - 19}H${x + 24}`;
    treads += `M${x} ${y - 19}h24`;
    posts += `M${x + 12} ${y - 19}v-54`;
  }
  const mall = wrap("s2", "#6b4247", "#8d594c", `
    <path d="M0 0H300V26H0Z" fill="#4f2f3a"/><path d="M0 196H300" stroke="#a9705a" stroke-width="5" opacity=".6"/>
    <circle cx="150" cy="30" r="150" fill="url(#s2g)" class="bulb"/><rect x="112" y="24" width="76" height="9" rx="4" fill="#fff0c9"/>
    <path d="M14 88h66v174H14z" fill="#5d3038" stroke="#3f212c" stroke-width="5"/><path d="M22 176h50" stroke="#d9a566" stroke-width="6" stroke-linecap="round"/><rect x="34" y="104" width="26" height="42" rx="3" fill="#ffcf8a" opacity=".75"/>
    <rect x="12" y="50" width="70" height="26" rx="4" fill="#2f8f63"/><text x="47" y="69.500" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="18" letter-spacing="2" fill="#f2fff2">EXIT</text>
    <path d="${steps}V262Z" fill="#583641"/><path d="${treads}" stroke="#c98a6a" stroke-width="4"/>
    <path d="${posts}" stroke="#2e1a28" stroke-width="3.500"/><path d="M100 192L312 24" stroke="#d9654f" stroke-width="7" stroke-linecap="round"/>
    <path d="M0 262H300V310H0Z" fill="#46293a"/><path d="M0 262H300" stroke="#c98a6a" stroke-width="4"/>
    <circle cx="150" cy="190" r="120" fill="url(#s2g)" opacity=".5"/><ellipse cx="150" cy="288" rx="82" ry="9" fill="#24131f" opacity=".55"/>
    <g class="sway">
      ${g(118, 118, limb("M17 32Q26 46 29 62", SKIN, 8) + himBody + limb("M-16 32Q-34 24-42 2", SKIN, 8) + g(0, 0, him({ eyes: "glad", dx: 3, mouth: "sing" }), { r: 5 }), { s: 1.08 })}
      ${g(180, 118, herBody + limb("M15 32Q34 40 42 20", SKIN2, 7.5) + limb("M-15 32Q-26 46-28.5 62", SKIN2, 7.5) + g(0, 0, her({ eyes: "glad", dx: -3 }), { r: -7 }), { s: 1.08 })}
    </g>${note(96, 96, "tune")}${note(222, 92, "tune late")}${heart(150, 78, 1.1, "beat")}`);

  /* 3. Delhi metro */
  const metro = wrap("s3", "#7a5046", "#4b2f3d", `
    <path d="M14 40h272v104h-272z" fill="#1a1530"/>
    <svg x="14" y="40" width="272" height="104" viewBox="0 0 272 104"><g class="rush">${[0, 272].map((o) => `<g transform="translate(${o})"><path d="M20 30h54M130 22h40M200 38h50M60 78h70M180 72h60" stroke="#ffc877" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M0 56h30M96 52h30M226 58h26" stroke="#e8836a" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`).join("")}</g></svg>
    <g fill="none" stroke="#c99b7a" stroke-width="6"><rect x="14" y="40" width="272" height="104" rx="10"/><path d="M150 40v104"/></g>
    <path d="M0 14H300" stroke="#e7c69a" stroke-width="5"/>
    <g class="strap">${[36, 100, 206, 268].map((x) => `<path d="M${x} 14v16" stroke="#e7c69a" stroke-width="3"/><circle cx="${x}" cy="38" r="8" fill="none" stroke="#e7c69a" stroke-width="3.5"/>`).join("")}</g>
    <path d="M0 190h300v64h-300z" fill="#b0584d"/><path d="M0 252h300v58h-300z" fill="#2d1c2a"/><path d="M0 190h300" stroke="#d98a6a" stroke-width="4"/>
    <g class="ride">
      ${limb("M112 246L106 300", JEANS, 21)}${limb("M144 246L142 300", JEANS, 21)}${limb("M176 250L178 300", LEG, 14)}${limb("M200 250L202 300", LEG, 14)}
      <g class="breathe">${g(126, 150, tee + limb("M-17 32L-46 26L-56-6", SKIN, 9) + g(-58, -14, `<rect x="-8" y="-14" width="16" height="28" rx="3" fill="#1b1424"/><circle cx="4" cy="-9" r="2" fill="#ffe2a8"/>`, { r: -8 }), { s: 1.32 })}
      <path d="M170 196Q190 184 210 198L214 262H162Z" fill="${KURTA}"/><path d="M162 260H215" stroke="${TRIM}" stroke-width="4"/>
      ${limb("M206 208Q216 236 186 246", SKIN2, 10)}
      ${g(126, 150, him({ eyes: "open", dx: -2 }), { s: 1.32, r: 4 })}${g(171, 168, her({ eyes: "shut", mouth: "sleep" }), { s: 1.32, r: -26 })}</g>
    </g>
    <g font-family="Caveat,cursive" fill="#ffe9c4" font-size="24"><text x="206" y="132" class="zzz">z</text><text x="222" y="112" class="zzz late">z</text></g>
    <circle cx="52" cy="122" r="60" fill="url(#s3g)" class="flash"/>`);

  /* 4. Ahmedabad: scooty, rain */
  const wheel = (x) => `<circle cx="${x}" cy="258" r="21" fill="#17111f"/><circle cx="${x}" cy="258" r="11" fill="#8d8397"/><g class="spin" style="transform-origin:${x}px 258px"><path d="M${x - 10} 258h20M${x} 248v20" stroke="#4c4256" stroke-width="2.5"/></g>`;
  let drops = "";
  for (let i = 0; i < 26; i++) { const x = (i * 47) % 350, y = (i * 83) % 310; drops += `M${x} ${y}l-7 20`; }
  const city = `<path d="M0 196V140h34v-24h28v46h22v-62h36v40h26v-24h30v52h24v-74h34v50h24v-24h42V196Z"/>`;
  const scooty = wrap("s4", "#2b2440", "#8a4f52", `
    <g fill="#241a34" opacity=".75"><g class="drift">${city}<g transform="translate(300)">${city}</g></g></g>
    <g class="drift" fill="#ffc877" opacity=".8">${[14, 72, 98, 158, 214, 246, 314, 372, 398, 458, 514].map((x, i) => `<path d="M${x} ${150 + (i % 3) * 12}h6v8h-6z"/>`).join("")}</g>
    <path d="M0 196H300V310H0Z" fill="#35273f"/><path d="M0 279H300V310H0Z" fill="#251a30"/>
    <path class="road" d="M-60 294H400" stroke="#d9a566" stroke-width="4" stroke-dasharray="34 26"/>
    <path d="M233 194L330 168V256Z" fill="#ffdf9e" opacity=".38"/>
    <g class="bob">
      ${wheel(84)}${wheel(222)}
      <path d="M52 236Q56 206 98 204H150Q160 206 160 226V246H196L214 180" fill="none" stroke="#d9654f" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M52 240Q54 206 100 204H152Q160 226 156 246H112Q104 226 84 226T58 246Z" fill="#d9654f"/>
      <path d="M204 184Q222 180 228 200L226 236H208Z" fill="#d9654f"/><circle cx="229" cy="194" r="7" fill="#fff0c4"/>
      <path d="M66 202h88q4-8-6-9H78q-12 0-12 9z" fill="#2a1c30"/><path d="M212 180L200 164" stroke="#2a1c30" stroke-width="6" stroke-linecap="round"/>
      ${limb("M102 194L128 212L132 240", LEG, 12)}
      <path d="M82 130Q98 122 112 132L120 200H76Z" fill="#141017" stroke="#5d4a5c" stroke-width="1.500"/><path d="M76 199h44" stroke="${TRIM}" stroke-width="4"/>
      ${limb("M144 192L176 204L178 238", JEANS, 16)}${shoe(180, 246, "#efe3d2")}${shoe(134, 246, "#8c3b3f")}
      <path d="M126 130Q144 120 160 132L160 198H122Z" fill="${TEE}"/>
      ${limb("M154 138Q174 160 200 166", SKIN, 10)}${limb("M106 140Q126 168 158 164", SKIN2, 9)}
      ${g(148, 100, him({ eyes: "glad", dx: 5 }), { s: 1.2 })}${g(98, 100, her({ eyes: "glad", dx: 5 }), { s: 1.2, r: 5 })}
    </g>
    <path class="splash" d="M56 276q-14-6-22-20M62 278q-20 0-34-8M200 276q-10-4-14-12" stroke="#ffe3bd" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <g class="rain" stroke="#ffe9cf" stroke-width="1.8" stroke-linecap="round" opacity=".5"><path d="${drops}"/><path d="${drops}" transform="translate(0 -310)"/></g>`);

  /* 5. Goa: her first ocean */
  const wave = (y, c, cls) => `<path class="${cls}" d="M-60 ${y}q15-7 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V310H-60Z" fill="${c}"/>`;
  const goa = wrap("s5", "#4a2a4c", "#f0a060", `
    ${stars(16, 70)}<circle cx="150" cy="142" r="110" fill="url(#s5g)"/><circle cx="150" cy="142" r="36" fill="#ffe2a0"/>
    ${wave(146, "#8a4a5c", "wv")}<path d="M136 156h28M128 168h44M140 180h22" stroke="#ffdf9e" stroke-width="4" stroke-linecap="round" class="pulse"/>
    ${wave(178, "#6f3b55", "wv back")}${wave(204, "#54304c", "wv")}
    <path d="M0 240Q90 224 170 236T300 230V310H0Z" fill="#d79a68"/><path class="foam" d="M0 238Q90 222 170 234T300 228" fill="none" stroke="#fff0d8" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="112" cy="290" rx="34" ry="6" fill="#9a6246"/><ellipse cx="206" cy="292" rx="30" ry="6" fill="#9a6246"/>
    ${g(112, 130, `${limb("M-7 108V152", SKIN2, 9)}${limb("M7 108V152", SKIN2, 9)}<g class="cheer">${limb("M-15 32Q-34 14-42-14", SKIN2, 8)}${limb("M15 32Q34 14 42-14", SKIN2, 8)}</g><path d="M-17 30Q-15 23-6 22H6Q15 23 17 30L15 62L21 114H-21L-15 62Z" fill="${KURTA}"/><path d="M-20.6 110H20.6" stroke="${TRIM}" stroke-width="3"/>${herBack}`)}
    ${g(206, 132, himBody + limb("M-16 32Q-24 54-20 76", SKIN, 8) + limb("M16 32Q24 54 20 76", SKIN, 8) + him({ eyes: "glad", dx: -5 }))}
    ${heart(178, 96, 1, "beat")}`);

  /* Kota kachori in the rain */
  const kach = (x, y, k = 1, bite = false) => g(x, y, `<ellipse rx="12" ry="10" fill="#d98a35"/><ellipse cx="-2" cy="-2.500" rx="8" ry="5.500" fill="#f0b052"/><path d="M-5 3q4 2 8-1M2-4q3 0 4 2" fill="none" stroke="#a85f20" stroke-width="1.300" stroke-linecap="round"/>${bite ? `<path d="M5-10a5 5 0 0 0 1 7a5 5 0 0 0 5 5l5-3l-3-10z" fill="#8a4a1c"/>` : ""}`, { s: k });
  const steam = (x, y, c) => `<path class="${c}" d="M${x} ${y}q-6-8 0-15t0-15" fill="none" stroke="#fff1dc" stroke-width="2.600" stroke-linecap="round"/>`;
  let awning = "";
  for (let i = 0; i < 10; i++) awning += `<path d="M${i * 30} 50h30v26a15 12 0 0 1-30 0z" fill="${i % 2 ? "#f4e0c0" : "#c4483f"}"/>`;
  const leaf = `<path d="M-23 0Q0 20 23 0Q0-8-23 0Z" fill="#5f8a4c"/><path d="M-20 1Q0 9 20 1" fill="none" stroke="#86ad68" stroke-width="1.500"/>`;
  const kachori = wrap("s7", "#33233f", "#8a4a45", `
    <path d="M0 76H300V310H0Z" fill="#6b3a3a"/><circle cx="150" cy="140" r="150" fill="url(#s7g)" class="bulb"/>
    <rect x="42" y="12" width="216" height="34" rx="5" fill="#ffd894" stroke="#5a2a2c" stroke-width="3"/><text x="150" y="37" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="23" letter-spacing="1.500" fill="#8c2f30">KOTA KACHORI</text>
    ${awning}
    <path d="M150 76v18" stroke="#2c1a30" stroke-width="2.500"/><circle cx="150" cy="101" r="8" fill="#fff3cc"/>
    <path d="M0 214H300V310H0Z" fill="#8a4a3c"/><path d="M0 214H300" stroke="#e0a06a" stroke-width="6"/>
    <path d="M118 204h64l-7 10h-50z" fill="#c9c0cc"/>${kach(134, 198, 0.95)}${kach(166, 198, 0.95)}${kach(150, 197, 0.95)}${kach(142, 183, 0.95)}${kach(159, 183, 0.95)}${kach(150, 169, 0.95)}
    ${steam(140, 156, "tune")}${steam(160, 156, "tune late")}
    <g class="breathe">${g(74, 142, `${limb("M-8 78V130", JEANS, 13)}${limb("M8 78V130", JEANS, 13)}${tee}${him({ eyes: "glad", dx: 3 })}${g(6, 66, leaf + kach(-7, -5, 0.75) + kach(8, -5, 0.75))}${limb("M-16 32Q-34 58-13 67", SKIN, 8.5)}${kach(23, 14, 0.85, true)}${limb("M16 32Q44 40 27 20", SKIN, 8.5)}`, { s: 1.42 })}</g>
    <g class="munch">${g(226, 142, `${limb("M-7 108V130", LEG, 9)}${limb("M7 108V130", LEG, 9)}${kurta}${her({ eyes: "glad", dx: -3 })}${g(-4, 66, leaf + kach(-7, -5, 0.75) + kach(8, -5, 0.75))}${limb("M15 32Q34 58 14 67", SKIN2, 8)}${kach(-23, 14, 0.85, true)}${limb("M-15 32Q-44 40-27 20", SKIN2, 8)}`, { s: 1.42 })}</g>
    ${heart(150, 132, 1.1, "beat")}
    <g class="rain" stroke="#ffe9cf" stroke-width="1.800" stroke-linecap="round" opacity=".5"><path d="${drops}"/><path d="${drops}" transform="translate(0 -310)"/></g>`);

  /* 6. Feb: Pune station, she gets down from the train */
  const bunch = `${g(-9, 2, lily, { r: -24, s: 0.72 })}${g(9, 2, lily, { r: 24, s: 0.72 })}${g(0, -5, lily, { s: 0.8 })}<path d="M-15 10Q0 17 15 10L5 40H-5Z" fill="#e58a7a"/><path d="M-7 27h14" stroke="#fff1dc" stroke-width="3.500" stroke-linecap="round"/>`;
  const choc = `<rect x="-9" y="-17" width="18" height="34" rx="2.500" fill="#4a2416"/><path d="M0-15V0M-7-8H7" stroke="#7a4630" stroke-width="1.600"/><path d="M-9.500-1h19v18a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" fill="#c9414a"/><path d="M-9.500 5h19" stroke="#ffd894" stroke-width="3"/>`;
  const pane = (x, w) => `<rect x="${x}" y="116" width="${w}" height="44" rx="5" fill="#ffd894" stroke="#1c2c52" stroke-width="4"/>`;
  const station = wrap("s6", "#3a2446", "#c4705a", `
    ${stars(12, 40)}<path d="M0 0H300V20L0 34Z" fill="#2c1a30"/><path d="M0 34L300 20" stroke="#d9a566" stroke-width="3"/>
    <circle cx="70" cy="50" r="90" fill="url(#s6g)" opacity=".6"/>
    <path d="M124 82q0-14 14-14H300V250H124Z" fill="#34548c"/><path d="M124 82q0-14 14-14H300v12H124z" fill="#243b68"/><path d="M124 176H300v12H124z" fill="#f0d9ba"/>
    ${pane(134, 34)}${pane(252, 60)}
    <path d="M124 250H300V264H124Z" fill="#1a1222"/>
    <rect x="178" y="88" width="62" height="164" rx="4" fill="#ffd894" stroke="#1c2c52" stroke-width="5"/><path d="M209 92v156" stroke="#f0b565" stroke-width="2"/><circle cx="209" cy="160" r="90" fill="url(#s6g)" opacity=".55"/>
    <path d="M176 253h66v8h-66z" fill="#8d8397"/>
    <path d="M26 84V262M106 84V262" stroke="#2c1a30" stroke-width="5"/><rect x="12" y="46" width="108" height="42" rx="3" fill="#ffd23f" stroke="#2c1a30" stroke-width="3"/><text x="66" y="77" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="29" letter-spacing="3" fill="#1b1424">PUNE</text>
    <path d="M0 262H300V310H0Z" fill="#5b3a48"/><path d="M0 264H300" stroke="#ffd23f" stroke-width="5" stroke-dasharray="22 7"/>
    <ellipse cx="66" cy="294" rx="30" ry="5" fill="#2c1a30" opacity=".6"/>
    <g class="getdown">${g(209, 100, `${limb("M15 32Q30 26 36 8", SKIN2, 7.5)}${herBody}${limb("M-15 32Q-26 48-24 66", SKIN2, 7.5)}${her({ eyes: "glad", dx: -4 })}`, { s: 0.94 })}</g>
    <g class="eager">${g(66, 137, `${himBody}${him({ eyes: "glad", dx: 4 })}${g(-34, 66, choc, { r: -12 })}${limb("M-16 32Q-32 48-32 64", SKIN, 8)}${g(42, 40, bunch, { r: 12, s: 1.1 })}${limb("M16 32Q22 58 38 60", SKIN, 8)}`)}</g>
    ${heart(128, 116, 1.1, "beat")}`);

  /* Ending: run, hug, lily */
  const legs = (hipY) => `<g class="leg-a">${limb(`M0 ${hipY}L4 ${hipY + 34}L-8 ${hipY + 66}`, JEANS, 13)}</g><g class="leg-b">${limb(`M0 ${hipY}L4 ${hipY + 34}L-8 ${hipY + 66}`, "#3a4268", 13)}</g>`;
  window.REUNION = `<svg viewBox="0 0 300 190" aria-hidden="true">
    <defs><radialGradient id="rg"><stop stop-color="#ffd694" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="150" cy="110" rx="140" ry="80" fill="url(#rg)"/><ellipse cx="150" cy="182" rx="70" ry="5" fill="#120c1c" opacity=".5"/>
    <g class="before">
      ${g(182, 27, herBody + limb("M-15 32Q-28 48-24 66", SKIN2, 7.5) + limb("M15 32Q28 48 24 66", SKIN2, 7.5) + her({ eyes: "glad", dx: -4 }))}
      <g class="runner"><g class="bounce">${g(110, 25, legs(80) + tee + limb("M-14 34Q-30 48-22 62", SKIN, 8) + him({ eyes: "glad", dx: 5 }) + g(48, 40, lily, { r: 14 }) + limb("M14 34Q28 52 46 58", SKIN, 8), { r: 6 })}</g></g>
    </g>
    <g class="after"><g class="hugsway">
      ${g(138, 27, himBody + him({ eyes: "shut", dx: 4 }), { r: 2 })}
      ${g(166, 30, `${limb("M-7 108V145", LEG, 9)}${limb("M7 108V145", LEG, 9)}<path d="M-17 30Q-15 23-6 22H6Q15 23 17 30L15 62L21 114H-21L-15 62Z" fill="${KURTA}"/><path d="M-20.6 110H20.6" stroke="${TRIM}" stroke-width="3"/>${g(0, 0, herBack, { r: -14 })}${g(24, 58, lily, { r: 24, s: 0.9 })}${limb("M-40 40Q-12 66 18 60", SKIN, 9)}${limb("M-38 58Q-14 82 12 78", SKIN, 9)}`, { r: -3 })}
      </g>${heart(152, -2, 1.1, "rise-heart")}</g></svg>`;

  // the two faces that appear in the window at midnight
  window.WINDOW_COUPLE = `<svg viewBox="-34 -22 68 44" aria-hidden="true">${g(-11, 0, tee + him({ eyes: "glad", dx: 3 }), { s: 0.8, r: 5 })}${g(13, 1, kurta + her({ eyes: "glad", dx: -3 }), { s: 0.8, r: -8 })}</svg>`;
  window.SCENES = { omegle, mall, metro, kachori, scooty, goa, station };
})();
