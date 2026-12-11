import React,{useId} from 'react'

const stars=[
 [82,72,1],[191,156,.65],[380,81,.7],[452,118,.9],[526,62,1.1],[567,225,.8],[619,44,1.4],[645,183,.6],
 [707,85,.85],[752,143,.73],[776,277,.9],[829,202,1.3],[887,51,1],[930,125,1.1],[971,318,.7],[1016,226,.76],
 [1062,65,1.3],[1087,175,.68],[1128,238,1.4],[1173,98,1.2],[1216,133,.78],[1270,251,1.0],
 [1326,66,1.2],[1364,172,1],[1403,267,.77],[1442,127,1.12],[1467,212,.88],[795,142,.68],[1159,308,.76],
 [1013,370,.7],[1231,375,1.13],[602,296,.8],[568,386,.7],[1280,417,.75],[1401,378,.7],[701,382,.6],
]
// x, width, height, depth. The short slabs run into a single needle tower.
const buildings=[
 [693,27,12,5],[724,36,24,8],[756,31,41,6],[785,61,24,10],[817,33,44,8],[854,44,36,10],[892,38,67,10],
 [918,29,39,8],[951,58,51,12],[981,44,85,12],[1027,34,122,13],[1060,28,72,9],[1092,44,190,13],
 [1112,38,228,13],[1153,38,103,11],[1185,42,74,10],[1225,42,52,9],[1260,38,68,9],
 [1308,31,44,8],[1342,45,25,8],[1391,30,11,6],
]
const y=650

function Outline({b,id,i}){
 const [x,w,h,d]=b,t=y-h
 return <g>
   <path d={`M${x} ${y}V${t}l${d} -8h${w}l-${d} 8Z`} fill={`url(#${id}-roof)`} stroke="var(--wine)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
   <path d={`M${x+w} ${t}l${d} -8v${h+4}l-${d} 4Z`} fill="var(--ink)" stroke="var(--wine)" strokeOpacity=".62" />
   <path d={`M${x} ${y}V${t}h${w}V${y}Z`} fill={`url(#${id}-face)`} stroke="var(--rose)" strokeOpacity={i===13?.72:.31} />
   <path d={`M${x+2} ${t+2}h${w-4}v${h-5}h-${w-4}Z`} fill={`url(#${id}-windows)`} opacity={i%3===0?.63:.35}/>
   <path d={`M${x} ${t}h${w}`} stroke="var(--rose)" strokeOpacity={i===13?.95:.60} />
   {i===13&&<path d={`M${x+19} ${t}v-34m0 0h2`} stroke="var(--rose)" strokeOpacity=".86"/>}
 </g>
}

export function ShrineCity({detail=false}){
 const id='scene'+useId().replace(/[^a-z0-9]/gi,'')
 return <svg className={detail?'city-art city-art--detail':'city-art'} aria-hidden="true" focusable="false" viewBox="0 0 1500 840" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id={id+'-sky'} x1="0" y1="0" x2=".66" y2="1" gradientUnits="objectBoundingBox">
      <stop offset="0" stopColor="var(--ink)"/><stop offset=".37" stopColor="var(--ink)"/><stop offset=".66" stopColor="var(--plum)"/><stop offset=".84" stopColor="var(--wine)"/><stop offset=".97" stopColor="var(--rose)"/><stop offset="1" stopColor="var(--paper)"/>
    </linearGradient>
    <radialGradient id={id+'-glow'} cx=".78" cy=".98" r=".57" gradientTransform="translate(0 .30) scale(1 .72)">
      <stop stopColor="var(--rose)" stopOpacity=".72"/><stop offset=".49" stopColor="var(--wine)" stopOpacity=".40"/><stop offset="1" stopColor="var(--ink)" stopOpacity="0"/>
    </radialGradient>
    <linearGradient id={id+'-face'} x1="0" y1="0" x2=".23" y2="1">
      <stop stopColor="var(--rose)"/><stop offset=".27" stopColor="var(--wine)"/><stop offset=".6" stopColor="var(--plum)"/><stop offset="1" stopColor="var(--ink)"/>
    </linearGradient>
    <linearGradient id={id+'-roof'}><stop stopColor="var(--rose)"/><stop offset="1" stopColor="var(--wine)"/></linearGradient>
    <linearGradient id={id+'-water'} x2="0" y2="1">
      <stop stopColor="var(--plum)"/><stop offset=".30" stopColor="var(--wine)"/><stop offset=".72" stopColor="var(--plum)"/><stop offset="1" stopColor="var(--ink)"/>
    </linearGradient>
    <linearGradient id={id+'-reflection'} x2="0" y2="1">
      <stop stopColor="var(--white)" stopOpacity=".6"/><stop offset=".65" stopColor="var(--white)" stopOpacity=".12"/><stop offset="1" stopColor="var(--white)" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={id+'-streak'} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="var(--wine)" stopOpacity="0"/><stop offset=".5" stopColor="var(--rose)" stopOpacity=".36"/><stop offset=".91" stopColor="var(--paper)" stopOpacity=".8"/><stop offset="1" stopColor="var(--rose)" stopOpacity="0"/>
    </linearGradient>
    <pattern id={id+'-cells'} width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 0h2v12H0zm5 0h1v12H5zm4 0h1v12H9z" fill="var(--ink)" opacity=".32"/>
      <path d="M0 0h12v1H0zm0 6h12v1H0z" fill="var(--ink)" opacity=".30"/>
      <path d="M2 2h2v2H2zm5 4h1v3H7zm3 3h1v2h-1z" fill="var(--rose)" opacity=".17"/>
    </pattern>
    <pattern id={id+'-windows'} width="8" height="10" patternUnits="userSpaceOnUse">
      <path d="M1 1h2v4H1zm4 1h1v3H5zm-5 6h8v1H0z" fill="var(--paper)" opacity=".55"/>
    </pattern>
    <pattern id={id+'-ripples'} width="41" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 2h26v1H0zm29 2h12v1H29zM7 8h27v1H7z" fill="var(--white)"/>
    </pattern>
    <mask id={id+'-mask'} x="0" y="650" width="1500" height="190" maskUnits="userSpaceOnUse">
      <path d="M0 650h1500v190H0z" fill={`url(#${id}-ripples)`} />
      <path d="M0 650h1500v190H0z" fill={`url(#${id}-reflection)`} style={{mixBlendMode:'multiply'}}/>
    </mask>
    <clipPath id={id+'-watercrop'}><path d="M0 650h1500v190H0z"/></clipPath>
  </defs>
  <path d="M0 0h1500v652H0z" fill={`url(#${id}-sky)`}/>
  <path d="M0 0h1500v652H0z" fill={`url(#${id}-glow)`}/>
  <g fill="none" stroke={`url(#${id}-streak)`}>
   <path d="M-120 343C57 273 229 405 423 639" strokeWidth="1"/>
   <path d="M-10 166C242 29 558 171 729 357c89 98 165 198 210 293" strokeWidth="1.25"/>
   <path d="M605 -12C889 100 1168 174 1456 454" strokeWidth="1.1"/>
   <path d="M-9 181C247 48 549 180 716 363c82 91 167 205 200 280" opacity=".32"/>
  </g>
  <path d="M0 0h1500v650H0z" fill={`url(#${id}-cells)`} opacity=".52"/>
  <g fill="var(--paper)">
    {stars.map(([x,z,r],i)=><circle className={i%10===0?'sky-star':undefined} key={x} cx={x} cy={z} r={r} opacity={i%3===0?.85:.52}/>)}
    <path opacity=".77" d="M918 181h13v1h-13zm6-6h1v13h-1zm369 129h10v1h-10zm4-4h1v9h-1z"/>
  </g>
  <path d="M0 651L172 651l85-5 76 2 53-3 61 3 61-7 83 6 52-5 53 2 78-5 85 5 84 1 85 6 153-5 72 4 80-4 61 4 111 2v16H0z" fill="var(--plum)"/>
  <path d="M0 650h1500v190H0z" fill={`url(#${id}-water)`}/>
  <g clipPath={`url(#${id}-watercrop)`}>
   <g mask={`url(#${id}-mask)`} opacity=".62">
    <g transform="translate(-108 1118) skewX(-13) scale(1 -.72)">
     {buildings.map((b,i)=><Outline key={b[0]} b={b} id={id} i={i}/>)}
    </g>
   </g>
   <g stroke="var(--rose)" fill="none" opacity=".29">
    {Array.from({length:34},(_,i)=>{const x=(i*179+11)%1479,z=655+Math.pow(i/34,1.63)*179,w=13+i*3+(i%4)*11;return <path key={i} d={`M${x} ${z}h${w}`} strokeWidth={i%4===0?1.5:1}/>})}
   </g>
  </g>
  {buildings.map((b,i)=><Outline key={b[0]} b={b} id={id} i={i}/>)}
  <path d="M0 651h1500" stroke="var(--rose)" strokeOpacity=".41" />
  <path d="M709 651h640" stroke="var(--paper)" strokeOpacity=".35"/>
 </svg>
}
