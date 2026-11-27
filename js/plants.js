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
  "sen-hong": makePlantSvg(`
    <path d="M60 93V57m0 22Q43 60 33 65m27 28Q76 62 88 64" fill="none" stroke="#3E7B56" stroke-width="3"/>
    <path d="M31 66q17-17 34-1-13 17-34 1Zm24 14q19-19 37-6-15 18-37 6Z" fill="#3E7B56"/>
    <path d="M60 57q-15-4-14-17 12-2 15 11-2-19 7-25 9 10 0 26 11-13 21-8-2 14-21 16 13 3 13 14-13 5-21-9-6 13-18 10 0-12 18-18Z" fill="#E88D9D"/>
    <circle cx="60" cy="53" r="5" fill="#E9C66B"/>
  `),
  "tre-nga": makePlantSvg(`
    <g fill="none" stroke-linecap="round">
      <path d="M42 94V24m17 70V15m18 79V29" stroke="#6B9E3E" stroke-width="8"/>
      <path d="M38 67h8m9-14h8m-8 27h8m9-40h8m-8 26h8" stroke="#DDBE73" stroke-width="2"/>
      <path d="M44 38q-17-13-25-3 8 14 23 10m35-8q16-14 25-4-7 15-23 11m-20-9q12-17 22-13-2 15-20 18" stroke="#3E7B56" stroke-width="3"/>
    </g>
  `),
  "tra-shan": makePlantSvg(`
    <path d="M60 94V48m0 26L39 55m21 9 22-19M59 49 47 35m13 13 15-18" fill="none" stroke="#6D4C3D" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 55q-8-12 2-18 12 7 4 17 11-12 18-3-7 12-22 8Zm28-6q-4-14 8-18 9 10-2 19 14-9 19 2-11 9-25 2Zm-18-15q-4-13 7-17 10 11-1 19 13-10 19 0-10 10-25 3Z" fill="#3E7B56"/>
    <circle cx="45" cy="83" r="2" fill="#D8B66A"/><circle cx="75" cy="73" r="2" fill="#D8B66A"/>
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
  "mai-vang": makePlantSvg(`
    <path d="M60 94V38m0 30L39 52m21 5 22-19" fill="none" stroke="#6D4C3D" stroke-width="4" stroke-linecap="round"/>
    <path d="M41 54q-12-12-21-5 3 13 19 12m43-13q11-13 21-5-3 14-20 12" fill="#3E7B56"/>
    <g fill="#E8BD55">
      <circle cx="34" cy="31" r="6"/><circle cx="45" cy="26" r="6"/><circle cx="40" cy="38" r="6"/>
      <circle cx="77" cy="24" r="6"/><circle cx="88" cy="29" r="6"/><circle cx="82" cy="37" r="6"/>
    </g>
    <g fill="#A87939"><circle cx="40" cy="32" r="2"/><circle cx="82" cy="30" r="2"/></g>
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
