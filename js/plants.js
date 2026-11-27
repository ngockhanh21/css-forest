const terrariumBase = `
  <path d="M20 97q40-15 80 0l-7 12H27Z" fill="#6D4C3D"/>
  <path d="M20 96q40-14 80 0" fill="none" stroke="#6B9E3E" stroke-width="4" stroke-linecap="round"/>
`;

const makePlantSvg = artwork =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" aria-hidden="true">${artwork}${terrariumBase}</svg>`;

export const PLANT_SVGS = Object.freeze({
  "reu-da": makePlantSvg(`
    <path d="m31 91 8-24 18-12 21 8 11 28Z" fill="#8A8171"/>
    <path d="m42 78 8-13 9 2 4 14m6-17 8 4 5 13" fill="none" stroke="#B8AA94" stroke-width="3" stroke-linecap="round"/>
    <path d="M37 78q6-10 13-4t12-2q8-9 15 0t11 7l4 14H34Z" fill="#3E7B56"/>
    <circle cx="45" cy="82" r="3" fill="#6B9E3E"/><circle cx="71" cy="77" r="3" fill="#6B9E3E"/>
  `),
  "duong-xi": makePlantSvg(`
    <path d="M60 91Q45 57 31 34M60 91Q75 55 91 32M60 91Q60 49 59 25" fill="none" stroke="#2C4C3B" stroke-width="3" stroke-linecap="round"/>
    <g fill="#3E7B56">
      <path d="M42 57Q27 57 26 48q13-2 16 9Zm-5-9Q25 43 29 35q11 3 8 13Zm13 27Q35 76 31 68q11-6 19 7Zm28-19q15 0 16-9-13-2-16 9Zm5-9q12-5 8-13-11 3-8 13ZM66 72q15 1 19-7-11-6-19 7Z"/>
      <path d="M54 46q-11-9-5-16 10 5 5 16Zm12 0q11-9 5-16-10 5-5 16Zm-9 22q-12-7-8-15 11 4 8 15Zm7 0q12-7 8-15-11 4-8 15Z"/>
    </g>
  `),
  "lan-hai": makePlantSvg(`
    <path d="M60 88V52" fill="none" stroke="#3E7B56" stroke-width="3"/>
    <path d="M59 83Q38 70 31 80q12 15 28 8Zm3 1q20-15 28-5-11 16-28 10Z" fill="#6B9E3E"/>
    <path d="M60 53q-8-13-1-23 8 9 2 23Zm-2-5q-15-5-16-17 14 2 17 17Zm4 0q15-5 16-17-14 2-17 17Z" fill="#D98E9A"/>
    <path d="M56 52q4-9 8 0l-2 9h-5Z" fill="#E9C66B"/>
    <path d="M53 62q7-5 14 0-1 11-7 11t-7-11Z" fill="#F2D9C6"/>
  `),
  "trau-ba": makePlantSvg(`
    <path d="M60 90V35" fill="none" stroke="#2C4C3B" stroke-width="3"/>
    <path d="M59 54Q31 55 28 34q19-15 34 8 8-21 27-16 2 23-26 30Zm0 24Q35 82 32 63q17-13 29 6 8-19 25-14 2 22-25 27Z" fill="#3E7B56"/>
    <path d="M59 54 48 43m12 35L48 68m13-14 13-10m-13 29 13-10" fill="none" stroke="#B5C98B" stroke-width="2"/>
    <path d="M57 45q-7 2-8 9 7 0 11-5m1 26q7-1 10-7-7-2-12 3" fill="#FCFBF7"/>
  `),
  "co-may": makePlantSvg(`
    <path d="M39 92q4-24 0-42m10 42q8-31 2-53m8 53q-1-35 5-58m5 58q-4-27 6-46m4 46q-1-21 9-35" fill="none" stroke="#6B9E3E" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 52q-10-4-9-12 11 1 12 9m11-8q-8-8-2-15 9 6 4 14m10-6q-6-9 1-15 7 8 1 16m8 6q-1-10 8-12 2 9-7 14m8 2q5-9 13-6-3 10-12 10" fill="#3E7B56"/>
    <path d="M40 43 31 40m19 5-1-9m11 1 1-9m9 17 6-9m5 13 8-4" stroke="#D8B66A" stroke-width="2" stroke-linecap="round"/>
  `),

  "cu-nang": makePlantSvg(`
    <path d="M42 92q2-25 0-48m12 48q-1-35 4-61m11 61q-4-30 4-50m8 50q-1-23 8-40" fill="none" stroke="#6B9E3E" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 50q-11-8-8-17 11 4 10 13m13-10q-8-10 0-17 9 8 3 17m12 14q-1-11 9-13 4 10-6 15m3 8q9-9 17-3-6 9-15 9" fill="#3E7B56"/>
    <path d="M35 88q8-8 15 0m3 3q7-10 15-2m4 2q8-8 15 1" fill="none" stroke="#B58A53" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 94q4 5 8 0m14-1q4 6 8 0m11 1q4 5 8 0" fill="none" stroke="#D5B982" stroke-width="2"/>
  `),
  "khoai-nuoc": makePlantSvg(`
    <path d="M60 94V55m0 22L37 60m23 14 23-21m-23 2L44 36" fill="none" stroke="#3E7B56" stroke-width="3" stroke-linecap="round"/>
    <path d="M37 60Q18 47 25 36q20-4 35 17-5 18-23 7Zm23 14q3-24 26-31 11 12-4 27-10 8-22 4ZM44 36Q35 19 47 13q17 8 15 32-10 10-18-9Z" fill="#6B9E3E"/>
    <path d="M37 60 26 39m34 35 17-24M44 36 48 18" fill="none" stroke="#B5C98B" stroke-width="2"/>
  `),
  "gung-rung": makePlantSvg(`
    <path d="M46 92V43m15 49V32m13 60V47" fill="none" stroke="#3E7B56" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 56Q28 44 31 34q16 4 18 18m12-6Q48 27 54 18q16 10 9 27m11 17q11-18 20-12-2 15-18 18m-30 4q-12-15-22-9 4 15 20 17" fill="#6B9E3E"/>
    <path d="M39 92q8-10 16-2l8 3q8-7 16 0l7 3H34Z" fill="#D9A665"/>
    <path d="M47 92q7-4 12 1m11-2 7 2" fill="none" stroke="#B66F45" stroke-width="3" stroke-linecap="round"/>
  `),
  "nghe-den": makePlantSvg(`
    <path d="M42 92V48m17 44V33m17 59V46" fill="none" stroke="#3E7B56" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 59Q23 45 30 34q18 5 17 22m12-12Q54 25 64 18q13 13 1 29m11 16q9-17 19-12-2 15-17 19m-29 5Q31 61 24 72q8 14 22 8" fill="#2C4C3B"/>
    <path d="M35 94q9-13 17-5 8 8 15 1 8-8 17 2l6 5H31Z" fill="#6D4C3D"/>
    <path d="M44 92q4-6 9-1m11 1q5-7 10-2m-30 5 6-1" fill="none" stroke="#47352E" stroke-width="3" stroke-linecap="round"/>
  `),
  "sam-ngoc-linh": makePlantSvg(`
    <path d="M60 76V41m0 32L43 59m17 9 18-14" fill="none" stroke="#3E7B56" stroke-width="3"/>
    <g fill="#6B9E3E">
      <ellipse cx="42" cy="55" rx="8" ry="15" transform="rotate(-38 42 55)"/>
      <ellipse cx="54" cy="42" rx="7" ry="14" transform="rotate(-18 54 42)"/>
      <ellipse cx="68" cy="42" rx="7" ry="14" transform="rotate(18 68 42)"/>
      <ellipse cx="79" cy="54" rx="8" ry="15" transform="rotate(38 79 54)"/>
    </g>
    <path d="M60 75q-6 8-4 17m4-8q9 3 9 12m-13-7q-8 1-9 9" fill="none" stroke="#D8B66A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="53" cy="70" r="3" fill="#D75C54"/><circle cx="67" cy="69" r="3" fill="#D75C54"/>
  `),

  "sen-hong": makePlantSvg(`
    <path d="M60 93V57m0 22Q43 60 33 65m27 28Q76 62 88 64" fill="none" stroke="#3E7B56" stroke-width="3"/>
    <path d="M31 66q17-17 34-1-13 17-34 1Zm24 14q19-19 37-6-15 18-37 6Z" fill="#3E7B56"/>
    <path d="M60 57q-15-4-14-17 12-2 15 11-2-19 7-25 9 10 0 26 11-13 21-8-2 14-21 16 13 3 13 14-13 5-21-9-6 13-18 10 0-12 18-18Z" fill="#E88D9D"/>
    <circle cx="60" cy="53" r="5" fill="#E9C66B"/>
  `),
  "sung-nuoc": makePlantSvg(`
    <path d="M43 94q2-22 1-42m29 42q-3-19-2-39" fill="none" stroke="#3E7B56" stroke-width="3"/>
    <path d="M44 69Q19 54 24 43q22-4 37 19-4 15-17 7Zm27 4q-2-24 22-32 12 12-2 28-8 9-20 4Z" fill="#3E7B56"/>
    <path d="M60 56q-12-8-7-17 10 4 10 13 2-16 12-16 6 11-5 20 13-8 20 0-7 11-20 8 8 7 4 14-10 0-14-11-5 9-13 6-1-10 13-17Z" fill="#C98FCE"/>
    <circle cx="60" cy="56" r="4" fill="#E9C66B"/>
    <path d="M32 91q12-5 22 0m14 0q10-5 20 0" fill="none" stroke="#6B9E3E" stroke-width="3" stroke-linecap="round"/>
  `),
  "thuy-truc": makePlantSvg(`
    <g fill="none" stroke-linecap="round">
      <path d="M43 94V34m17 60V20m17 74V39" stroke="#6B9E3E" stroke-width="7"/>
      <path d="M39 66h8m9-14h8m-8 27h8m5-25h8m-8 23h8" stroke="#D8B66A" stroke-width="2"/>
      <path d="M44 43q-15-14-23-7 6 14 22 12m35 0q15-14 23-7-6 14-22 12M60 34q11-16 20-12-2 14-18 17" stroke="#3E7B56" stroke-width="3"/>
    </g>
    <path d="M36 94q12-7 24 0t24 0" fill="none" stroke="#6D4C3D" stroke-width="3"/>
  `),
  "hoa-ban": makePlantSvg(`
    <path d="M60 94V44m0 24L41 54m19 4 19-17" fill="none" stroke="#6D4C3D" stroke-width="3" stroke-linecap="round"/>
    <path d="M43 55q-12-12-22-5 3 14 20 12m39-11q12-12 22-5-3 14-20 12" fill="#6B9E3E"/>
    <g fill="#F1C5D0">
      <path d="M31 39q-12-10-3-18 11 4 8 16 5-14 16-11 2 12-12 16 16-2 18 9-11 9-21-2-6 13-17 8-2-12 10-18Z"/>
      <path d="M75 31q-10-12-1-19 11 5 6 17 7-13 17-9 0 12-14 14 15 0 15 11-12 7-20-5-8 12-18 5 0-12 15-14Z"/>
    </g>
    <circle cx="40" cy="42" r="3" fill="#E9C66B"/><circle cx="84" cy="34" r="3" fill="#E9C66B"/>
  `),
  "do-quyen": makePlantSvg(`
    <path d="M59 94V56m0 22L43 64m16 8 19-18" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M43 65q-12-12-21-4 5 13 21 10m38-18q11-13 21-6-3 15-19 14" fill="#3E7B56"/>
    <g fill="#E88D9D">
      <path d="M33 48q-11-8-5-17 10 4 8 14 5-12 15-8 1 11-12 13 13-1 15 8-10 8-18-1-6 10-15 6-2-10 10-15Z"/>
      <path d="M75 39q-9-10-2-18 10 5 5 15 7-11 16-6-1 11-13 11 13 1 13 10-11 6-17-5-7 10-16 4 1-10 14-11Z"/>
      <path d="M59 62q-9-9-2-16 9 5 5 14 6-10 14-5-1 10-12 11 12 1 11 9-10 5-15-4-6 9-14 3 0-9 13-10Z"/>
    </g>
    <circle cx="43" cy="48" r="2.5" fill="#E9C66B"/><circle cx="82" cy="39" r="2.5" fill="#E9C66B"/>
  `),

  "tre-nga": makePlantSvg(`
    <g fill="none" stroke-linecap="round">
      <path d="M42 94V24m17 70V15m18 79V29" stroke="#6B9E3E" stroke-width="8"/>
      <path d="M38 67h8m9-14h8m-8 27h8m9-40h8m-8 26h8" stroke="#DDBE73" stroke-width="2"/>
      <path d="M44 38q-17-13-25-3 8 14 23 10m35-8q16-14 25-4-7 15-23 11m-20-9q12-17 22-13-2 15-20 18" stroke="#3E7B56" stroke-width="3"/>
    </g>
  `),
  "truc-quan-tu": makePlantSvg(`
    <path d="M42 94V35m18 59V18m18 76V31" fill="none" stroke="#3E7B56" stroke-width="7" stroke-linecap="round"/>
    <path d="M38 65h8m10-18h8m-8 30h8m10-23h8m-8 27h8" stroke="#B5C98B" stroke-width="2"/>
    <path d="M44 43Q29 28 20 35q7 13 23 12m35-6q15-16 24-9-6 14-22 14M60 29q-6-17 4-22 9 12 0 24m-2 22q12-15 21-10-4 14-20 15" fill="#6B9E3E"/>
    <path d="M33 91q14-8 27 0t27 0" fill="none" stroke="#D8B66A" stroke-width="2"/>
  `),
  "vau-dang": makePlantSvg(`
    <g fill="none" stroke-linecap="round">
      <path d="M40 94V38m19 56V23m18 71V34" stroke="#2C4C3B" stroke-width="8"/>
      <path d="M36 66h8m11-18h8m-8 30h8m10-25h8m-8 25h8" stroke="#9AAE74" stroke-width="2"/>
      <path d="M42 48q-17-16-26-8 7 15 24 13m37-9q17-16 26-7-7 16-24 13m-20 1q11-18 22-15-1 16-20 20" stroke="#6B9E3E" stroke-width="3"/>
    </g>
    <path d="M31 93h57" stroke="#8A8171" stroke-width="3" stroke-linecap="round"/>
  `),
  "mai-vang": makePlantSvg(`
    <path d="M60 94V38m0 30L39 52m21 5 22-19" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M41 54q-12-12-21-5 3 13 19 12m43-13q11-13 21-5-3 14-20 12" fill="#3E7B56"/>
    <g fill="#E8BD55">
      <circle cx="34" cy="31" r="6"/><circle cx="45" cy="26" r="6"/><circle cx="40" cy="38" r="6"/>
      <circle cx="77" cy="24" r="6"/><circle cx="88" cy="29" r="6"/><circle cx="82" cy="37" r="6"/>
    </g>
    <g fill="#A87939"><circle cx="40" cy="32" r="2"/><circle cx="82" cy="30" r="2"/></g>
  `),
  "tra-shan": makePlantSvg(`
    <path d="M60 94V48m0 26L39 55m21 9 22-19M59 49 47 35m13 13 15-18" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 55q-8-12 2-18 12 7 4 17 11-12 18-3-7 12-22 8Zm28-6q-4-14 8-18 9 10-2 19 14-9 19 2-11 9-25 2Zm-18-15q-4-13 7-17 10 11-1 19 13-10 19 0-10 10-25 3Z" fill="#3E7B56"/>
    <circle cx="45" cy="83" r="2" fill="#D8B66A"/><circle cx="75" cy="73" r="2" fill="#D8B66A"/>
  `),

  "co-dau": makePlantSvg(`
    <path d="M36 93q6-28 2-45m14 45q1-35 9-53m8 53q-3-31 6-47m8 47q-1-22 8-36" fill="none" stroke="#6B9E3E" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 54q-10-8-5-15 10 3 8 12m20-5q-8-10 0-16 9 8 2 16m14 11q2-12 11-12 3 11-7 15m-30 2q-10-8-16-2 5 10 15 8" fill="#3E7B56"/>
    <g fill="#FCFBF7" stroke="#E9C66B" stroke-width="1">
      <circle cx="36" cy="38" r="4"/><circle cx="62" cy="31" r="4"/><circle cx="86" cy="50" r="4"/>
      <circle cx="50" cy="62" r="3"/><circle cx="78" cy="66" r="3"/>
    </g>
    <circle cx="36" cy="38" r="1.5" fill="#E9C66B"/><circle cx="62" cy="31" r="1.5" fill="#E9C66B"/>
  `),
  "sim-tim": makePlantSvg(`
    <path d="M60 93V47m0 24L42 57m18 5 20-20" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 58q-12-11-21-3 4 13 20 10m41-23q13-11 21-2-4 13-21 11" fill="#3E7B56"/>
    <g fill="#8D63A9">
      <path d="M34 41q-10-9-3-17 10 5 5 15 7-12 16-6-2 11-14 10 13 2 11 11-11 5-16-5-8 8-15 1 2-10 16-9Z"/>
      <path d="M76 32q-10-10-2-17 10 5 5 15 7-11 16-5-2 11-14 10 13 2 11 11-11 5-16-5-8 8-15 1 2-10 15-10Z"/>
    </g>
    <circle cx="39" cy="41" r="3" fill="#E9C66B"/><circle cx="81" cy="32" r="3" fill="#E9C66B"/>
    <circle cx="65" cy="77" r="3" fill="#563E70"/><circle cx="73" cy="83" r="3" fill="#563E70"/>
  `),
  "mua-rung": makePlantSvg(`
    <path d="M58 93V51m0 26L42 65m16 5 19-18" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 65q-12-11-20-3 4 12 19 10m38-20q12-12 21-5-3 14-19 13" fill="#3E7B56"/>
    <g fill="#D98E9A">
      <ellipse cx="38" cy="40" rx="6" ry="12" transform="rotate(-40 38 40)"/>
      <ellipse cx="49" cy="34" rx="6" ry="12" transform="rotate(-10 49 34)"/>
      <ellipse cx="60" cy="39" rx="6" ry="12" transform="rotate(28 60 39)"/>
      <ellipse cx="54" cy="50" rx="6" ry="12" transform="rotate(65 54 50)"/>
      <ellipse cx="43" cy="51" rx="6" ry="12" transform="rotate(-65 43 51)"/>
    </g>
    <circle cx="49" cy="42" r="4" fill="#E9C66B"/>
  `),
  "trau-rung": makePlantSvg(`
    <path d="M41 92q8-26 20-47m-11 26q-18-6-25 2 11 11 23 4m15-19q17-13 25-6-8 14-24 11m-8 23q16-10 24-2-9 12-24 7" fill="none" stroke="#3E7B56" stroke-width="3" stroke-linecap="round"/>
    <path d="M49 70Q30 64 34 48q18-6 29 15-3 12-14 7Zm13-16q2-19 21-22 9 13-5 26-8 5-16-4Zm-3 28q5-18 23-17 7 13-8 22-9 3-15-5Z" fill="#3E7B56"/>
    <path d="M47 70 38 52m15 6 15-18m2 47 12-15" fill="none" stroke="#A8C887" stroke-width="2"/>
  `),
  "so-do": makePlantSvg(`
    <path d="M60 94V50m0 25L40 61m20 6 20-22m-20 5L49 34" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M41 62q-12-11-21-4 4 13 20 11m41-31q12-13 22-5-4 14-20 13m-31-9q-8-14 2-20 11 8 5 20" fill="#6B9E3E"/>
    <g fill="#E87962">
      <path d="M32 47q-10-8-4-16 9 4 6 13 6-10 15-5-2 10-13 9 12 2 10 10-10 5-15-4-7 8-14 2 2-9 15-9Z"/>
      <path d="M76 36q-9-9-2-16 9 5 4 14 7-10 15-4-3 10-13 8 11 3 8 11-10 4-14-5-8 7-14 0 3-9 16-8Z"/>
    </g>
    <circle cx="39" cy="47" r="2.5" fill="#E9C66B"/><circle cx="82" cy="36" r="2.5" fill="#E9C66B"/>
  `),

  "duoc-can-gio": makePlantSvg(`
    <path d="M60 82V40m0 41L37 96m23-14 24 14M52 82 34 96m36-14 18 14" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 47Q42 35 44 23q14-3 18 16 3-21 17-20 5 13-16 28 19-11 27-2-9 13-29 11Z" fill="#3E7B56"/>
    <path d="M60 48 49 28m13 18 12-21m-16 27 20-6" fill="none" stroke="#A8C887" stroke-width="2"/>
    <path d="M33 96q7-5 14 0m23 0q7-5 14 0" fill="none" stroke="#8A8171" stroke-width="3"/>
  `),
  "tram-tra": makePlantSvg(`
    <path d="M60 94V47m0 27L42 58m18 8 19-18m-19-2L48 32" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 58q-10-11-19-3 4 12 19 10m39-26q12-12 21-4-3 13-19 12m-34-15q-3-13 8-18 10 10 0 21" fill="#3E7B56"/>
    <g fill="#FCFBF7" stroke="#E9C66B" stroke-width="1.5">
      <circle cx="35" cy="39" r="5"/><circle cx="45" cy="34" r="5"/><circle cx="51" cy="43" r="5"/>
      <circle cx="75" cy="31" r="5"/><circle cx="85" cy="34" r="5"/><circle cx="81" cy="44" r="5"/>
    </g>
    <circle cx="44" cy="39" r="2" fill="#E9C66B"/><circle cx="80" cy="36" r="2" fill="#E9C66B"/>
  `),
  "mam-bien": makePlantSvg(`
    <path d="M60 92V41m0 51L48 99m12-7 13 7" fill="none" stroke="#3E7B56" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 52Q43 36 47 23q15 1 16 23 4-24 19-24 4 14-18 31 19-10 27 0-9 13-30 8Z" fill="#6B9E3E"/>
    <path d="M60 52 52 28m12 24 11-23" fill="none" stroke="#B5C98B" stroke-width="2"/>
    <path d="M46 89q-6 7-1 13m15-13q-2 10 5 13m8-13q7 8 2 13" fill="none" stroke="#C4935B" stroke-width="3" stroke-linecap="round"/>
    <path d="M34 96h52" stroke="#8A8171" stroke-width="3" stroke-linecap="round"/>
  `),
  "ban-chua": makePlantSvg(`
    <path d="M60 94V43m0 36L40 61m20 10 21-21" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M41 61Q25 44 30 34q18-2 30 22-6 12-19 5Zm39-11q10-21 25-17 4 16-20 26-10 1-5-9Z" fill="#3E7B56"/>
    <path d="M60 47q-13-14-5-23 13 5 10 19 7-16 19-11-1 15-17 20 17-2 20 9-12 9-24-3-7 12-18 7-1-12 15-18Z" fill="#6B9E3E"/>
    <path d="M47 80q-6 8-1 13m24-13q7 7 2 13" fill="none" stroke="#B87B52" stroke-width="3"/>
  `),
  "dua-nuoc": makePlantSvg(`
    <path d="M59 95V61m0 12L37 43m22 34L29 60m30 17 26-28m-26 32 32-11" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M37 43Q20 24 17 17q13 1 24 19m-12 24Q10 51 9 44q13-1 25 14m51-13q15-23 23-26-1 15-20 33m29-10q-6-7-18 17" fill="none" stroke="#3E7B56" stroke-width="5" stroke-linecap="round"/>
    <path d="M59 61v-18" stroke="#6B9E3E" stroke-width="5"/>
    <path d="M54 94q6-7 12 0" fill="none" stroke="#C4935B" stroke-width="4" stroke-linecap="round"/>
  `),

  "lan-phi-diep": makePlantSvg(`
    <path d="M56 92q8-25 1-52m1 21q-17-14-24-4 7 13 22 10m2-18q16-15 24-6-6 14-23 12" fill="none" stroke="#3E7B56" stroke-width="4" stroke-linecap="round"/>
    <g fill="#C98FCE">
      <path d="M39 38q-10-9-3-17 10 4 7 14 6-12 16-7 0 11-13 11 14 2 12 11-10 6-16-4-7 9-15 3 2-10 15-11Z"/>
      <path d="M73 30q-10-9-3-17 10 4 7 14 6-12 16-7 0 11-13 11 14 2 12 11-10 6-16-4-7 9-15 3 2-10 15-11Z"/>
    </g>
    <circle cx="48" cy="39" r="3" fill="#E9C66B"/><circle cx="82" cy="31" r="3" fill="#E9C66B"/>
  `),
  "hoa-giay-rung": makePlantSvg(`
    <path d="M36 94q15-16 8-37 16-13 5-29m-8 43q-16-11-22-3 8 13 22 8m16-24q17-14 26-7-8 15-24 12m-1 17q16-12 24-5-8 14-24 10" fill="none" stroke="#6D4C3D" stroke-width="3" stroke-linecap="round"/>
    <g fill="#D96F9F">
      <path d="M33 40 20 30l15-3 3-15 8 13 14-4-9 13 8 11-15-3-8 12-1-15Z"/>
      <path d="M78 52 65 42l15-3 3-15 8 13 14-4-9 13 8 11-15-3-8 12-1-15Z"/>
    </g>
    <path d="M37 36q8-8 15 0-8 10-15 0Zm45 12q8-8 15 0-8 10-15 0Z" fill="#F1C5D0"/>
    <circle cx="44" cy="35" r="2" fill="#E9C66B"/><circle cx="89" cy="47" r="2" fill="#E9C66B"/>
  `),
  "day-gam": makePlantSvg(`
    <path d="M35 94q15-17 8-31t12-27q12-11 5-23m-17 44q-16-9-22-1 8 12 23 7m13-28q15-9 22-1-7 12-21 7m-1 20q17-9 24-1-7 12-24 7" fill="none" stroke="#3E7B56" stroke-width="4" stroke-linecap="round"/>
    <path d="M43 64Q25 58 29 45q17-5 27 13-3 11-13 6Zm16-27q2-18 19-20 8 12-5 24-8 4-14-4Z" fill="#6B9E3E"/>
    <circle cx="69" cy="59" r="5" fill="#7B4B83"/><circle cx="78" cy="65" r="5" fill="#9A5A9C"/><circle cx="68" cy="72" r="5" fill="#68406F"/>
    <path d="M63 56q8 4 15 5" fill="none" stroke="#D8B66A" stroke-width="2"/>
  `),
  "phong-lan-que": makePlantSvg(`
    <path d="M60 91V48m0 33L42 66m18 11 20-19" fill="none" stroke="#3E7B56" stroke-width="3" stroke-linecap="round"/>
    <path d="M42 66q-13-11-22-3 5 13 22 10m39-16q12-11 21-3-5 13-21 10" fill="#6B9E3E"/>
    <g fill="#F2D9C6">
      <path d="M36 43q-10-8-4-16 10 4 7 13 6-11 15-6 0 11-13 10 13 3 10 11-10 4-15-5-7 8-14 1 2-9 14-8Z"/>
      <path d="M75 34q-10-9-3-16 10 4 7 14 6-11 15-6-1 10-13 9 13 3 10 11-10 5-15-5-7 8-14 2 2-9 13-9Z"/>
    </g>
    <circle cx="44" cy="43" r="3" fill="#E9C66B"/><circle cx="83" cy="34" r="3" fill="#E9C66B"/>
    <path d="M50 24q9-8 17 0" fill="none" stroke="#D8B66A" stroke-width="2"/>
  `),
  "tam-gui": makePlantSvg(`
    <path d="M60 94V48m0 25L40 58m20 9 20-20" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M41 58q-11-13-20-6 3 14 19 13m40-18q12-13 21-5-4 14-20 12" fill="#3E7B56"/>
    <path d="M60 55Q43 39 48 27q15 0 17 21 5-20 18-19 4 13-18 28 19-9 26 1-9 12-29 7Z" fill="#6B9E3E"/>
    <circle cx="49" cy="78" r="4" fill="#D85A55"/><circle cx="58" cy="83" r="4" fill="#C84E4E"/><circle cx="69" cy="77" r="4" fill="#D85A55"/>
    <path d="M49 78q8-4 10 5m0 0q8-9 10-6" fill="none" stroke="#6B9E3E" stroke-width="2"/>
  `),

  "bang-lang": makePlantSvg(`
    <path d="M60 94V55m0 25L45 92m15-16 15 16m-15-40L45 42m15 15 18-15" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#3E7B56">
      <circle cx="39" cy="43" r="14"/><circle cx="55" cy="34" r="15"/><circle cx="73" cy="38" r="15"/>
      <circle cx="82" cy="50" r="13"/><circle cx="51" cy="53" r="16"/><circle cx="68" cy="53" r="15"/>
    </g>
    <g fill="#B984C5"><circle cx="42" cy="35" r="4"/><circle cx="58" cy="29" r="4"/><circle cx="75" cy="38" r="4"/><circle cx="48" cy="49" r="4"/><circle cx="71" cy="53" r="4"/></g>
  `),
  "phuong-vi": makePlantSvg(`
    <path d="M60 95V57m0 26L45 96m15-18 16 18m-16-42L43 42m17 15 19-17" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#3E7B56"><circle cx="40" cy="43" r="14"/><circle cx="56" cy="34" r="15"/><circle cx="73" cy="39" r="15"/><circle cx="81" cy="51" r="13"/><circle cx="50" cy="54" r="16"/><circle cx="68" cy="53" r="15"/></g>
    <g fill="#E87962">
      <path d="M37 37q-8-7-2-13 8 4 5 11 5-8 12-3-2 8-10 7 9 3 6 9-8 3-11-4-6 6-11 0 2-7 11-7Z"/>
      <path d="M68 33q-8-7-2-13 8 4 5 11 5-8 12-3-2 8-10 7 9 3 6 9-8 3-11-4-6 6-11 0 2-7 11-7Z"/>
      <path d="M52 54q-8-7-2-13 8 4 5 11 5-8 12-3-2 8-10 7 9 3 6 9-8 3-11-4-6 6-11 0 2-7 11-7Z"/>
    </g>
    <circle cx="45" cy="38" r="2" fill="#E9C66B"/><circle cx="76" cy="34" r="2" fill="#E9C66B"/>
  `),
  "loc-vung": makePlantSvg(`
    <path d="M60 95V42m0 16Q48 44 38 37m22 27q14-19 26-22" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M38 37q-15-10-22-2 7 13 23 11m25 18q16-11 24-2-7 13-23 10" fill="#3E7B56"/>
    <path d="M45 42q-3-15-15-14m35 24q8-14 20-12" fill="none" stroke="#6D4C3D" stroke-width="2"/>
    <g fill="#E87962">
      <path d="M31 28q-8-8-1-14 8 4 4 11 6-8 12-2-2 8-10 7 9 3 5 9-8 2-10-5-6 5-11-1 2-7 11-5Z"/>
      <path d="M82 34q-8-8-1-14 8 4 4 11 6-8 12-2-2 8-10 7 9 3 5 9-8 2-10-5-6 5-11-1 2-7 11-5Z"/>
    </g>
    <path d="M36 39q7 12 4 29m40-16q-8 12-5 28" fill="none" stroke="#D98E9A" stroke-width="2" stroke-linecap="round"/>
  `),
  "sau-dong": makePlantSvg(`
    <path d="M60 95V51m0 28L42 62m18 12 19-19m-19-4L47 36" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#6B9E3E">
      <path d="M41 62Q23 49 29 38q18-3 31 18-5 13-19 6Zm38-9Q83 34 98 39q3 15-20 25-10-1 1-11Z"/>
      <path d="M47 37Q37 20 48 14q14 9 14 29-8 9-15-6Z"/>
    </g>
    <path d="M43 61 32 42m40 14 17-14M48 37l4-16" fill="none" stroke="#A8C887" stroke-width="2"/>
    <path d="M43 95h35" stroke="#8A8171" stroke-width="3" stroke-linecap="round"/>
  `),
  "phong-huong": makePlantSvg(`
    <path d="M60 94V54m0 23L42 62m18 12 20-20" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 62Q23 50 28 38q18-4 32 18-6 14-18 6Zm38-13q5-20 21-18 5 15-18 27-10 0-3-9Z" fill="#6B9E3E"/>
    <path d="m60 56-3-23 7 10 12-12-3 18 17 2-16 8 9 13-15-7-9 16-1-18-16 3 14-11Z" fill="#D9864E"/>
    <path d="m60 56-3-23 7 10 12-12-3 18 17 2-16 8 9 13-15-7-9 16-1-18-16 3 14-11Z" fill="none" stroke="#E9C66B" stroke-width="1.5"/>
  `),

  "po-mu": makePlantSvg(`
    <path d="M59 94V19m1 11L43 44m17-4 18 16M60 51 39 68m21-8 22 17M60 69 44 87m16-9 16 10" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="m60 13-12 23h9l-17 24h15L36 85h48L66 60h14L64 36h9Z" fill="#2C4C3B"/>
    <path d="m60 27-8 15m10 7 11 14m-14 4L48 78" stroke="#6B9E3E" stroke-width="3" stroke-linecap="round"/>
  `),
  "kim-giao": makePlantSvg(`
    <path d="M60 93V22m0 24L40 34m20 25 22-16m-22 34L38 64m22 13 22-13" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <g fill="#3E7B56">
      <path d="M42 35Q29 19 20 28q6 15 21 13Zm4 12Q31 35 25 47q10 12 23 5Zm-5 17Q25 53 20 65q11 11 23 4Zm35-22q14-17 23-7-6 15-21 11Zm-3 18q15-11 21 1-10 11-23 5Zm1 16q17-12 22 0-11 12-24 4Z"/>
      <path d="M58 31Q46 16 39 24q4 13 19 13Zm5 18q12-18 21-10-5 15-20 16Z"/>
    </g>
  `),
  "thuy-tung": makePlantSvg(`
    <path d="M60 94V24m0 17L42 51m18 1 17-13M60 58 39 68m21-1 22-13M60 76 43 86m17-9 19 10" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="m60 16-13 25h9L39 61h17L34 88h52L65 61h16L64 41h9Z" fill="#3E7B56"/>
    <path d="M60 25v62m0-45-9 9m9 8 10 8m-10 7-11 9" fill="none" stroke="#6B9E3E" stroke-width="2"/>
    <path d="M52 92q8-5 16 0" fill="none" stroke="#8A8171" stroke-width="3"/>
  `),
  "thong-do": makePlantSvg(`
    <path d="M59 94V23m1 17L42 52m18 1 20-15M59 62 37 71m22-2 24-12M59 78 43 87m16-9 19 9" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="m60 15-12 25h9L39 62h17L34 88h52L65 62h17L64 40h9Z" fill="#2C4C3B"/>
    <path d="M45 48q-15-11-23-3 9 13 22 10m37-11q15-11 23-3-9 13-22 10" fill="none" stroke="#6B9E3E" stroke-width="3" stroke-linecap="round"/>
    <path d="M49 94q11-6 22 0" fill="none" stroke="#B58A53" stroke-width="3"/>
  `),
  "tram-huong": makePlantSvg(`
    <path d="M60 94V49m0 29L42 63m18 12 20-19m-20-7L48 34" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 63Q24 50 29 39q18-4 31 18-5 13-18 6Zm38-13q5-18 20-17 5 14-17 26-10 0-3-9Z" fill="#3E7B56"/>
    <path d="M48 37Q38 20 49 14q14 9 13 29-8 9-14-6Z" fill="#6B9E3E"/>
    <path d="M57 91q6-9 13-2 8 8 14 2" fill="none" stroke="#C5844B" stroke-width="5" stroke-linecap="round"/>
    <path d="M59 87q5 4 10 0" fill="none" stroke="#E9C66B" stroke-width="2"/>
  `),

  "nghien-co": makePlantSvg(`
    <path d="M60 96V57m0 24L48 94m12-21 14 23" fill="none" stroke="#6D4C3D" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 61Q41 52 38 38m22 25q20-11 23-27M58 53Q48 38 52 26m10 27q13-15 10-28" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <g fill="#2C4C3B">
      <circle cx="38" cy="34" r="15"/><circle cx="55" cy="28" r="17"/><circle cx="73" cy="32" r="15"/>
      <circle cx="84" cy="42" r="14"/><circle cx="44" cy="47" r="15"/><circle cx="64" cy="43" r="18"/>
    </g>
    <g fill="#6B9E3E"><circle cx="48" cy="24" r="4"/><circle cx="74" cy="29" r="4"/><circle cx="36" cy="42" r="3"/></g>
  `),
  "sao-den": makePlantSvg(`
    <path d="M60 94V48m0 28L42 61m18 6 20-20m-20 3L47 36" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <g fill="#3E7B56" stroke="#2C4C3B" stroke-width="1">
      <path d="m40 57 3-7 4 5 7-1-3 6 3 6-7-1-5 5-1-7-6-4Z"/>
      <path d="m78 43 3-7 4 5 7-1-3 6 3 6-7-1-5 5-1-7-6-4Z"/>
      <path d="m46 31 3-7 4 5 7-1-3 6 3 6-7-1-5 5-1-7-6-4Z"/>
      <path d="m70 64 3-7 4 5 7-1-3 6 3 6-7-1-5 5-1-7-6-4Z"/>
    </g>
  `),
  "lim-xanh": makePlantSvg(`
    <path d="M60 95V52m0 29L44 96m16-19 17 19" fill="none" stroke="#6D4C3D" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 56Q39 48 37 34m23 23q22-11 25-29M58 47Q47 31 51 21m12 27q14-15 12-29" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <g fill="#2C4C3B">
      <circle cx="36" cy="31" r="14"/><circle cx="52" cy="27" r="17"/><circle cx="72" cy="30" r="17"/>
      <circle cx="86" cy="40" r="14"/><circle cx="43" cy="47" r="16"/><circle cx="65" cy="45" r="19"/>
      <circle cx="82" cy="52" r="13"/>
    </g>
    <path d="M59 82q-6 8-3 13m5-10q8 3 9 10" fill="none" stroke="#B58A53" stroke-width="3" stroke-linecap="round"/>
    <g fill="#6B9E3E"><circle cx="43" cy="27" r="3"/><circle cx="69" cy="25" r="4"/><circle cx="86" cy="41" r="3"/></g>
  `),
  "go-do": makePlantSvg(`
    <path d="M60 94V48m0 28L42 61m18 6 21-20m-21 1L47 35" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#3E7B56">
      <ellipse cx="38" cy="52" rx="13" ry="18" transform="rotate(-42 38 52)"/>
      <ellipse cx="54" cy="36" rx="12" ry="17" transform="rotate(-20 54 36)"/>
      <ellipse cx="75" cy="37" rx="12" ry="18" transform="rotate(24 75 37)"/>
      <ellipse cx="84" cy="53" rx="12" ry="17" transform="rotate(48 84 53)"/>
    </g>
    <path d="M38 52 53 68m1-32 6 32m15-31L60 68m24-15L60 68" fill="none" stroke="#A8C887" stroke-width="2"/>
    <path d="M56 91q5-7 10 0" fill="none" stroke="#C5844B" stroke-width="4"/>
  `),
  "cho-chi": makePlantSvg(`
    <path d="M60 97V52m0 38L46 98m14-11 15 11" fill="none" stroke="#6D4C3D" stroke-width="9" stroke-linecap="round"/>
    <path d="M60 57Q39 49 37 34m23 24q21-12 24-29M58 49Q47 35 51 22m11 27q14-16 11-29" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#2C4C3B">
      <circle cx="36" cy="32" r="14"/><circle cx="52" cy="27" r="17"/><circle cx="71" cy="29" r="17"/>
      <circle cx="86" cy="37" r="14"/><circle cx="42" cy="46" r="15"/><circle cx="63" cy="44" r="19"/>
      <circle cx="81" cy="50" r="13"/>
    </g>
    <g fill="#6B9E3E"><circle cx="43" cy="28" r="3"/><circle cx="68" cy="24" r="4"/><circle cx="86" cy="39" r="3"/></g>
  `)
});
