var WaddenzeeScene=(()=>{var Gt=Object.create;var We=Object.defineProperty;var Pt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Bt=Object.getPrototypeOf,Wt=Object.prototype.hasOwnProperty;var Ot=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},Oe=(t,e)=>{for(var a in e)We(t,a,{get:e[a],enumerable:!0})},tt=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of At(e))!Wt.call(t,r)&&r!==a&&We(t,r,{get:()=>e[r],enumerable:!(o=Pt(e,r))||o.enumerable});return t};var _e=(t,e,a)=>(a=t!=null?Gt(Bt(t)):{},tt(e||!t||!t.__esModule?We(a,"default",{value:t,enumerable:!0}):a,t)),_t=t=>tt(We({},"__esModule",{value:!0}),t);var Me=Ot((jo,ot)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ot.exports=THREE});var Uo={};Oe(Uo,{QUALITY_NAMES:()=>_o,REVISION:()=>Oo,create:()=>Io,pictureScale:()=>Ft});var oe=_e(Me());var Ie={};Oe(Ie,{ATMOSPHERE:()=>qt,CAMERA:()=>ze,FRAME:()=>It,LIGHT:()=>Nt,POST:()=>Zt,QUALITY:()=>$t,SEED:()=>Kt,SKY_LOOK:()=>jt,SUN:()=>je,WIND:()=>Ut,cameraForward:()=>Vt,sunDirection:()=>Ne});var It={width:2e3,height:1116,aspect:1.7921146953405018},ze={position:[0,.35,0],yawDeg:26.28,pitchDeg:13.92,fovY:42.69,near:.05,far:12e3};function Vt(t=ze.yawDeg,e=ze.pitchDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var je={azimuthDeg:27.15,elevationDeg:-2.65,color:[.68,.25,.22],intensity:1};function Ne(t=je.azimuthDeg,e=je.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Ut={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},qt={zenith:[.045,.04,.09],mid:[.6,.25,.15],horizon:[.5,.22,.08],glow:[1.2,.85,.4],glowStrength:.3,glowWidthDeg:35,glowHeightDeg:9,hazeDensity:12e-5,haze:1,hazeTint:[.75,.62,.75],hazeHeight:40},jt={"clouds.coverage":.78,"clouds.density":1.3,"clouds.scale":.8,"clouds.softness":.2,"clouds.height":2100,"clouds.thickness":1500,"clouds.wisps":1.2,"clouds.underside":1.6,"clouds.bandCore":1.5,"clouds.leftBank":1},Nt={ambient:1.45,fill:.18,fillColor:[.8,.9,1]},Zt={exposure:1.2,contrast:1.08,saturation:1.14,redLimit:.68,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},$t={low:{name:"low",pixelRatio:1,drawScale:.5,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,msaa:2,msaaFull:0,bloom:!0,flat:{taps:1,bicubic:!1,aniso:2,detail:256,wind:!1,stand:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:2,bloom:!0,flat:{taps:3,bicubic:!1,aniso:4,detail:512,wind:!0,stand:3}},high:{name:"high",pixelRatio:1.5,drawScale:.7,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,msaa:2,msaaFull:4,bloom:!0,flat:{taps:5,bicubic:!0,aniso:8,detail:512,wind:!0,stand:4}}},Kt=20261227;var se=_e(Me());var Le={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function at(t=Le.azimuthDeg,e=Le.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var De={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55};var Ce={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60};var rt=20261222;var st=Math.PI/180;function nt(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new se.Vector2(0,1)},uWindDir:{value:new se.Vector2(De.dir[0],De.dir[1])},uWindSpeed:{value:De.speed},uWindGust:{value:new se.Vector3(De.gust,De.gustScale,De.gustSpeed)},uSunDir:{value:new se.Vector3(...at())},uSunColor:{value:new se.Color(...Le.color).multiplyScalar(Le.intensity)},uAmbient:{value:1},uFillLight:{value:new se.Color(0,0,0)},uSkyZenith:{value:new se.Color(...Ce.zenith)},uSkyMid:{value:new se.Color(...Ce.mid)},uSkyHorizon:{value:new se.Color(...Ce.horizon)},uGlowColor:{value:new se.Color(...Ce.glow)},uGlowShape:{value:new se.Vector2(Ce.glowWidthDeg*st,Math.sin(Ce.glowHeightDeg*st))},uHaze:{value:new se.Vector2(Ce.hazeDensity,Ce.hazeHeight)},uHazeTint:{value:new se.Color(1,1,1)},uGroundScale:{value:1}}}}var Yt=`
#ifndef KD_SHARED_PARS
#define KD_SHARED_PARS
uniform float uTime;
uniform float uGather;
uniform vec2 uMoved;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform vec3 uWindGust;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uAmbient;
uniform vec3 uFillLight;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uGlowColor;
uniform vec2 uGlowShape;
uniform vec2 uHaze;
uniform vec3 uHazeTint;
uniform float uGroundScale;
#endif
`,Jt=`
#ifndef KD_WIND
#define KD_WIND
float kdHash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float kdNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(kdHash21(i), kdHash21(i + vec2(1.0, 0.0)), u.x),
             mix(kdHash21(i + vec2(0.0, 1.0)), kdHash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float kdWindStrength(vec2 xz) {
  float travel = uTime * uWindSpeed * uWindGust.z;
  vec2 q = (xz - uWindDir * travel) / uWindGust.y;
  float g = kdNoise2(q) * 0.65 + kdNoise2(q * 2.7 + 11.3) * 0.35;
  return (uWindSpeed / 3.0) * (1.0 - 0.5 * uWindGust.x + 1.3 * uWindGust.x * g);
}
// root: world position of the plant's root. h01: 0 at the root, 1 at the tip.
// flex: meters of tip travel at strength 1. phase: per-plant random 0..1.
// kdWindBendThen: the same at another time, with the strength of now.
// kdWindBendAt takes the strength at the root (kdWindStrength), for a caller that needs it for more.
vec3 kdWindBendThen(vec3 root, float h01, float flex, float phase, float s, float time) {
  float lean = s * flex * h01 * h01;
  float t = time * (1.1 + 0.5 * phase) + phase * 6.2831;
  float sway = sin(t + root.x * 0.35 + root.z * 0.27) * 0.5 + sin(t * 2.3 + phase * 12.0) * 0.18;
  vec2 along = uWindDir * lean * (0.7 + 0.45 * sway);
  vec2 across = vec2(-uWindDir.y, uWindDir.x) * lean * 0.22 * sin(t * 1.7 + phase * 4.0);
  vec2 off = along + across;
  // Keep stem length roughly constant: tips drop a little as they lean over.
  float drop = -0.5 * dot(off, off) / max(0.6, h01 * 2.0 + 0.4);
  return vec3(off.x, drop * h01, off.y);
}
vec3 kdWindBendAt(vec3 root, float h01, float flex, float phase, float s) {
  return kdWindBendThen(root, h01, flex, phase, s, uTime);
}
vec3 kdWindBend(vec3 root, float h01, float flex, float phase) {
  return kdWindBendAt(root, h01, flex, phase, kdWindStrength(root.xz));
}
#endif
`,Qt=`
#ifndef KD_HAZE
#define KD_HAZE
vec3 kdApplyHaze(vec3 color, vec3 viewPos, mat4 vm) {
  float dist = length(viewPos);
  vec3 wdir = normalize(viewPos * mat3(vm));
  float y0 = abs(cameraPosition.y);
  float y1 = abs(cameraPosition.y + wdir.y * dist);
  float H = max(uHaze.y, 1.0);
  float dy = (y1 - y0) / H;
  float falloff = abs(dy) > 1e-3 ? (exp(-y0 / H) - exp(-y1 / H)) / dy : exp(-y0 / H);
  float tau = uHaze.x * dist * falloff;
  float keep = exp(-tau);
  return mix(kdHazeColor(wdir), color, keep);
}
#endif
`,lt=!1;function it(t){lt||(lt=!0,se.ShaderChunk.kd_shared_pars=Yt,se.ShaderChunk.kd_wind=Jt,se.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${t}
#endif
`,se.ShaderChunk.kd_haze=Qt)}function ut(t=""){let e=rt>>>0;for(let r=0;r<t.length;r++)e=Math.imul(e^t.charCodeAt(r),2654435761)>>>0;let a=e||1,o=()=>{a=a+1831565813>>>0;let r=a;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return o.range=(r,i)=>r+(i-r)*o(),o.int=(r,i)=>Math.floor(o.range(r,i+1)),o.gauss=()=>{let r=0,i=0;for(;r===0;)r=o();for(;i===0;)i=o();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*i)},o.pick=r=>r[Math.floor(o()*r.length)],o}var Fe=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function ht(){let t=new Map,e=new Map,a=new Set;function o(n){if(t.has(n.id))throw new Error(`Parameter defined twice: ${n.id}`);if(!Fe.includes(n.tab))throw new Error(`Unknown tab "${n.tab}" for ${n.id}`);let u={type:"range",...n};return u.default=Ze(u.value),t.set(u.id,u),u.onChange&&y(u.id,u.onChange),u}function r(n){let u=t.get(n);if(!u)throw new Error(`Unknown parameter: ${n}`);return u.value}function i(n,u,h={}){let H=t.get(n);if(!H)return!1;if(H.type==="range"){if(u=Number(u),!Number.isFinite(u))return!1;h.unclamped||(u=Math.min(H.max,Math.max(H.min,u)))}return H.value=u,h.silent||C(n,u),!0}function C(n,u){let h=e.get(n);if(h)for(let H of h)H(u,n);for(let H of a)H(n,u)}function y(n,u){return e.has(n)||e.set(n,new Set),e.get(n).add(u),()=>e.get(n).delete(u)}function d(n){return a.add(n),()=>a.delete(n)}function k(n){let u=t.get(n);u&&u.type==="button"&&C(n,!0)}function T(n){for(let u of t.values())n&&u.tab!==n||u.type==="button"||u.type==="readout"||u.noReset||i(u.id,Ze(u.default))}function c(n=!1){let u={};for(let h of t.values())h.type==="button"||h.type==="readout"||h.noExport||n&&JSON.stringify(h.value)===JSON.stringify(h.default)||(u[h.id]=h.value);return u}function m(n){for(let u in n)t.has(u)&&i(u,n[u])}function x(n){let u=[...t.values()].filter(h=>!n||h.tab===n);return n?u.sort((h,H)=>(h.order||0)-(H.order||0)):u}function S(n,u){let h=t.get(n);h&&(h.default=Ze(u))}return{define:o,get:r,set:i,on:y,onAny:d,press:k,reset:T,exportValues:c,importValues:m,list:x,setDefault:S,has:n=>t.has(n)}}function Ze(t){return typeof t=="object"&&t!==null?JSON.parse(JSON.stringify(t)):t}var dt="kinderdijk.panel.v1";function Xt(){try{return JSON.parse(localStorage.getItem(dt))||{}}catch{return{}}}function eo(t){try{localStorage.setItem(dt,JSON.stringify(t))}catch{}}function N(t,e={},a=[]){let o=document.createElement(t);for(let r in e)r==="class"?o.className=e[r]:r==="text"?o.textContent=e[r]:o.setAttribute(r,e[r]);for(let r of a)o.append(r);return o}function to(t,e){if(typeof t!="number")return String(t);let a=String(e??.01),o=a.includes("e-")?Number(a.split("e-")[1]):a.includes(".")?a.split(".")[1].length:0;return t.toFixed(Math.min(5,o))}function oo(t){let e=a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0");return`#${e(t[0])}${e(t[1])}${e(t[2])}`}function ao(t){let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function ct(t,e,a={}){let o=Xt(),r=a.open??!1,i=Fe.includes(o.tab)?o.tab:Fe[0],C=new Map,y=N("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[N("span",{class:"kd-toggle-dot"}),N("span",{text:"Debug"})]),d=N("div",{class:"kd-tabs",role:"tablist"}),k=N("div",{class:"kd-body",role:"tabpanel"}),T=N("span",{class:"kd-status","aria-live":"polite"}),c=N("button",{type:"button",class:"kd-btn",text:"Reset tab"}),m=N("button",{type:"button",class:"kd-btn",text:"Reset all"}),x=N("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),S=N("div",{class:"kd-footer"},[c,m,x,T]),n=N("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});n.hidden=!0;let u=N("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[d,k,n,S]);u.hidden=!0,t.append(y,u);let h=new Map;for(let f of Fe){let F=N("button",{type:"button",class:"kd-tab",role:"tab",text:f});F.addEventListener("click",()=>w(f)),h.set(f,F),d.append(F)}function H(f){r=f,u.hidden=!r,y.setAttribute("aria-expanded",String(r)),y.classList.toggle("is-open",r),r&&(E(),h.get(i).scrollIntoView({block:"nearest",inline:"center"}))}y.addEventListener("click",()=>H(!r));function w(f){i=f,o.tab=f,eo(o),E(),h.get(f).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function E(){for(let[B,g]of h)g.classList.toggle("is-active",B===i),g.setAttribute("aria-selected",String(B===i));C.clear(),k.textContent="",n.hidden=!0;let f=e.list(i).filter(B=>!B.hidden);if(!f.length){k.append(N("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let F=null;for(let B of f)B.group&&B.group!==F&&(F=B.group,k.append(N("h3",{class:"kd-group",text:F}))),k.append(Z(B))}function Z(f){let F=`kd-${f.id.replace(/[^a-z0-9]/gi,"-")}`;if(f.type==="button"){let D=N("button",{type:"button",class:"kd-btn kd-btn-wide",text:f.label});return D.addEventListener("click",()=>e.press(f.id)),N("div",{class:"kd-row kd-row-button"},[D])}let B=N("label",{class:"kd-label",for:F,text:f.label});if(f.type==="readout"){let D=N("output",{class:"kd-readout",id:F});return C.set(f.id,()=>D.textContent=String(e.get(f.id))),C.get(f.id)(),N("div",{class:"kd-row"},[B,D])}if(f.type==="toggle"){let D=N("input",{type:"checkbox",id:F,class:"kd-check"});return D.addEventListener("change",()=>e.set(f.id,D.checked)),C.set(f.id,()=>D.checked=!!e.get(f.id)),C.get(f.id)(),N("div",{class:"kd-row kd-row-toggle"},[B,D])}if(f.type==="select"){let D=N("select",{id:F,class:"kd-select"});for(let q of f.options){let z=typeof q=="object"?q.value:q,ae=typeof q=="object"?q.label:q;D.append(N("option",{value:z,text:ae}))}return D.addEventListener("change",()=>e.set(f.id,D.value)),C.set(f.id,()=>D.value=String(e.get(f.id))),C.get(f.id)(),N("div",{class:"kd-row"},[B,D])}if(f.type==="color"){let D=N("input",{type:"color",id:F,class:"kd-color"}),q=f.scale??1;return D.addEventListener("input",()=>e.set(f.id,ao(D.value).map(z=>z*q))),C.set(f.id,()=>D.value=oo(e.get(f.id).map(z=>z/q))),C.get(f.id)(),N("div",{class:"kd-row"},[B,D])}let g=N("input",{type:"range",id:F,class:"kd-range",min:f.min,max:f.max,step:f.step??.01}),A=N("output",{class:"kd-value",for:F});return g.addEventListener("input",()=>e.set(f.id,parseFloat(g.value))),C.set(f.id,()=>{let D=e.get(f.id);g.value=D,A.textContent=to(D,f.step??.01)+(f.unit?` ${f.unit}`:"")}),C.get(f.id)(),N("div",{class:"kd-row kd-row-range"},[B,g,A])}e.onAny(f=>{let F=C.get(f);F&&F()});function p(f){T.textContent=f,clearTimeout(p.t),p.t=setTimeout(()=>T.textContent="",1800)}return c.addEventListener("click",()=>{e.reset(i),p(`${i} reset`)}),m.addEventListener("click",()=>{e.reset(),p("All reset")}),x.addEventListener("click",async()=>{let f=JSON.stringify(e.exportValues(),null,2);try{await navigator.clipboard.writeText(f),p("Copied")}catch{n.hidden=!1,n.value=f,n.focus(),n.select(),p("Select and copy")}}),H(r),{setOpen:H,selectTab:w,refresh:E,get isOpen(){return r},get activeTab(){return i},setVisible(f){t.style.display=f?"":"none"}}}var ft=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
   scene's own page (core/panel.css in the Kinderdijk project), without that page's own rules.
   Everything hangs under .kd-root, the element the host hands over; the host's button opens it,
   so the panel's own "Debug" pill is not shown. */
.kd-root {
  --kd-ink: #f3ece4;
  --kd-ink-dim: #b9a99b;
  --kd-surface: rgba(24, 17, 20, 0.86);
  --kd-surface-2: rgba(255, 244, 230, 0.07);
  --kd-line: rgba(255, 236, 214, 0.14);
  --kd-accent: #ff9a52;
  --kd-accent-ink: #2a1406;
  position: fixed;
  top: calc(max(12px, env(safe-area-inset-top)) + 56px);
  left: max(12px, env(safe-area-inset-left));
  z-index: 45;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-height: calc(100% - 80px);
  pointer-events: none;
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 14px;
  line-height: 1.35;
  color: var(--kd-ink);
  text-align: left;
}
.kd-root > * {
  pointer-events: auto;
}
.kd-root > .kd-toggle {
  display: none;
}

.kd-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--kd-line);
  background: var(--kd-surface);
  color: var(--kd-ink);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.kd-toggle-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--kd-ink-dim);
  transition: background 0.2s ease;
}
.kd-toggle.is-open .kd-toggle-dot {
  background: var(--kd-accent);
}
.kd-toggle:focus-visible,
.kd-tab:focus-visible,
.kd-btn:focus-visible,
.kd-range:focus-visible,
.kd-select:focus-visible,
.kd-check:focus-visible,
.kd-color:focus-visible {
  outline: 2px solid var(--kd-accent);
  outline-offset: 2px;
}

.kd-panel {
  width: min(360px, calc(100vw - 24px));
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  border: 1px solid var(--kd-line);
  background: var(--kd-surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}
.kd-panel[hidden] {
  display: none;
}

.kd-tabs {
  display: flex;
  gap: 2px;
  padding: 6px 6px 0;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid var(--kd-line);
  flex: none;
}
.kd-tabs::-webkit-scrollbar {
  display: none;
}
.kd-tab {
  flex: none;
  min-height: 38px;
  padding: 0 11px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--kd-ink-dim);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.kd-tab.is-active {
  color: var(--kd-ink);
  border-bottom-color: var(--kd-accent);
}

.kd-body {
  padding: 8px 14px 10px;
  overflow-y: auto;
  min-height: 0;
  flex: 1 1 auto;
  max-height: min(56vh, 520px);
  overscroll-behavior: contain;
}
.kd-group {
  margin: 12px 0 2px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--kd-accent);
}
.kd-group:first-child {
  margin-top: 4px;
}
.kd-empty {
  margin: 14px 0;
  color: var(--kd-ink-dim);
  font-size: 13px;
}

.kd-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2px 10px;
  padding: 5px 0;
  min-width: 0;
}
.kd-row-range {
  grid-template-columns: 1fr auto;
  grid-template-areas: 'label value' 'range range';
}
.kd-row-range .kd-label {
  grid-area: label;
}
.kd-row-range .kd-value {
  grid-area: value;
}
.kd-row-range .kd-range {
  grid-area: range;
}
.kd-row-button {
  grid-template-columns: 1fr;
}
.kd-label {
  font-size: 13px;
  color: var(--kd-ink);
  min-width: 0;
}
.kd-value,
.kd-readout {
  font: 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  color: var(--kd-ink-dim);
  white-space: pre-line; /* a readout may hold a few lines (the speed test) */
}

.kd-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 28px;
  margin: 0;
  background: transparent;
  cursor: pointer;
  touch-action: pan-y;
}
.kd-range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: var(--kd-line);
}
.kd-range::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--kd-line);
}
.kd-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  margin-top: -7px;
  border-radius: 50%;
  border: 0;
  background: var(--kd-accent);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}
.kd-range::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 0;
  background: var(--kd-accent);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.kd-select,
.kd-color {
  min-height: 34px;
  border-radius: 8px;
  border: 1px solid var(--kd-line);
  background: var(--kd-surface-2);
  color: var(--kd-ink);
  font: inherit;
  font-size: 13px;
}
.kd-select {
  padding: 0 8px;
  max-width: 180px;
}
.kd-select option {
  color: #1b1210;
}
.kd-color {
  width: 52px;
  padding: 2px;
}
.kd-check {
  width: 22px;
  height: 22px;
  accent-color: var(--kd-accent);
}

.kd-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-top: 1px solid var(--kd-line);
  flex: none;
}
.kd-btn {
  min-height: 34px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--kd-line);
  background: var(--kd-surface-2);
  color: var(--kd-ink);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.kd-btn:hover {
  background: rgba(255, 244, 230, 0.13);
}
.kd-btn-accent {
  background: var(--kd-accent);
  border-color: transparent;
  color: var(--kd-accent-ink);
}
.kd-btn-accent:hover {
  background: #ffac6e;
}
.kd-btn-wide {
  width: 100%;
}
.kd-status {
  margin-left: auto;
  font-size: 12px;
  color: var(--kd-ink-dim);
}
.kd-copybox {
  margin: 0 10px 8px;
  border-radius: 8px;
  border: 1px solid var(--kd-line);
  background: rgba(0, 0, 0, 0.35);
  color: var(--kd-ink);
  font: 11px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  resize: none;
}

@media (max-width: 520px) {
  .kd-root {
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    top: calc(max(8px, env(safe-area-inset-top)) + 56px);
  }
  .kd-panel {
    width: 100%;
  }
  .kd-body {
    max-height: 42vh;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kd-root * {
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`;var Y=_e(Me());var J=_e(Me()),pt=16;function mt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}var so=Array.from({length:pt},(t,e)=>[mt(e+1,2)-.5,mt(e+1,3)-.5]),lo=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,no=`
precision highp float;
precision highp int;
#define MILLS 5
uniform sampler2D tNow;     // this frame, small
uniform sampler2D tBefore;  // the frame before, small
uniform vec3 uShiftBefore;  // its shift, and 1 when it can be used
uniform vec2 uHub[MILLS];   // per mill: the hub on screen, pixels of the full picture
uniform vec4 uTurn[MILLS];  // per mill: 2 x 2 matrix from a place (from the hub) to how far it was off a frame ago
uniform sampler2D tPast;    // gathered so far, full size
uniform vec2 uFull;         // size of the full picture
uniform vec2 uSmall;        // size of the part of tNow that is in use
uniform vec2 uShift;        // how far this frame was shifted, in its own pixels
uniform vec4 uTake;         // x: share a fresh sample gets when it falls on the middle of the pixel, y: least share (after a start), z: 1 = the camera moved, w: how far gathered colors may stray
uniform mat4 uUnproject;    // screen to world direction, this frame
uniform mat4 uPastVP;       // world to screen, the frame before
uniform vec3 uEye;          // the camera's place now
uniform highp sampler2D tDepth; // depth of this frame, small (only with uSky)
uniform float uSky;         // 1: alpha gathers the share of each pixel that is open (for a host page, see embed.js); 0: alpha is 1
uniform vec2 uRange;        // the camera's near and far

// 1 where the view is open: nothing was drawn but the sky, which lies on the far plane, or nothing
// stands in front of the water. A host's birds show there, and are hidden everywhere else. The water
// counts as open because nothing can fly behind it: what is seen at or beyond the place where the
// line of sight meets the water plane (y = 0) is the water itself, or its bed. 2% short of it still
// counts, which is some 5 cm of height from this camera.
float skyAt(ivec2 p) {
  float d = texelFetch(tDepth, p, 0).r;
  if (d >= 1.0) return 1.0;
  vec4 far = uUnproject * vec4((vec2(p) + 0.5 - uShift) / uSmall * 2.0 - 1.0, 1.0, 1.0);
  vec3 dir = far.xyz / far.w - uEye;
  if (dir.y >= 0.0) return 0.0;
  float plane = uEye.y / -dir.y * uRange.y;
  float seen = uRange.x * uRange.y / (uRange.y - d * (uRange.y - uRange.x));
  return seen >= plane * 0.98 ? 1.0 : 0.0;
}

// Brightness and two color differences: colors around a spot fill a tighter box in these than in red, green, blue.
vec3 toY(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * (c.r - c.b), -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
vec3 fromY(vec3 c) { return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }

// A sharp (Catmull-Rom) lookup in five taps: plain ones, repeated frame after frame, blur the picture away.
vec3 pastAt(vec2 uv) {
  vec2 p = uv * uFull;
  vec2 c = floor(p - 0.5) + 0.5;
  vec2 f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / uFull;
  vec2 t3 = (c + 2.0) / uFull;
  vec2 t12 = (c + w2 / w12) / uFull;
  vec4 s = vec4(textureLod(tPast, vec2(t12.x, t0.y), 0.0).rgb, 1.0) * (w12.x * w0.y)
    + vec4(textureLod(tPast, vec2(t0.x, t12.y), 0.0).rgb, 1.0) * (w0.x * w12.y)
    + vec4(textureLod(tPast, t12, 0.0).rgb, 1.0) * (w12.x * w12.y)
    + vec4(textureLod(tPast, vec2(t3.x, t12.y), 0.0).rgb, 1.0) * (w3.x * w12.y)
    + vec4(textureLod(tPast, vec2(t12.x, t3.y), 0.0).rgb, 1.0) * (w12.x * w3.y);
  return max(s.rgb / s.a, vec3(0.0));
}

void main() {
  vec2 at = gl_FragCoord.xy / uFull;
  // Where this pixel's middle lies among the small frame's pixels, and the nearest of those.
  vec2 q = at * uSmall + uShift;
  vec2 c = floor(q);
  vec2 grow = uFull / uSmall;
  ivec2 top = ivec2(uSmall) - 1;
  vec4 mid = texelFetch(tNow, clamp(ivec2(c), ivec2(0), top), 0);
  vec3 s = toY(mid.rgb);
  vec2 d = (c + 0.5 - q) * grow; // from this pixel's middle, in full-size pixels
  float hit = exp(-2.29 * dot(d, d));
  vec3 m1 = s;
  vec3 m2 = s * s;
  vec3 lo = s;
  vec3 hi = s;
  vec3 fresh = s * hit;
  float sum = hit;
  float move = mid.a - 1.0;
  float count = 1.0;
  float sky = 0.0, skyLo = 0.0, skyHi = 1.0;
  if (uSky > 0.5) {
    sky = skyAt(clamp(ivec2(c), ivec2(0), top));
    skyLo = skyHi = sky;
    sky *= hit;
  }
  for (int i = 0; i < 4; i++) {
    vec2 o = i == 0 ? vec2(-1.0, 0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(0.0, -1.0) : vec2(0.0, 1.0);
    vec4 n = texelFetch(tNow, clamp(ivec2(c + o), ivec2(0), top), 0);
    s = toY(n.rgb);
    d = (c + o + 0.5 - q) * grow;
    float w = exp(-2.29 * dot(d, d));
    fresh += s * w;
    sum += w;
    m1 += s;
    m2 += s * s;
    lo = min(lo, s);
    hi = max(hi, s);
    count += 1.0;
    // The motion of the thing that moves most: the edge of a sail belongs to the sail.
    if (abs(n.a - 1.0) > abs(move)) move = n.a - 1.0;
    if (uSky > 0.5) {
      float k = skyAt(clamp(ivec2(c + o), ivec2(0), top));
      sky += k * w;
      skyLo = min(skyLo, k);
      skyHi = max(skyHi, k);
    }
  }
  fresh /= sum;
  sky /= sum;
  if (uShiftBefore.z > 0.5) {
    vec2 b = floor(at * uSmall + uShiftBefore.xy);
    for (int i = 0; i < 5; i++) {
      vec2 o = i == 0 ? vec2(-1.0, 0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(0.0, -1.0) : i == 3 ? vec2(0.0, 1.0) : vec2(0.0);
      s = toY(texelFetch(tBefore, clamp(ivec2(b + o), ivec2(0), top), 0).rgb);
      m1 += s;
      m2 += s * s;
      lo = min(lo, s);
      hi = max(hi, s);
      count += 1.0;
    }
  }

  // How far what is seen here was off a frame ago, in full-size pixels.
  vec2 off = vec2(0.0);
  if (move > 0.6) {
    float near = 1e9;
    for (int i = 0; i < MILLS; i++) {
      vec2 r = gl_FragCoord.xy - uHub[i];
      float l = dot(r, r);
      if (l < near) {
        near = l;
        off = vec2(dot(uTurn[i].xy, r), dot(uTurn[i].zw, r));
      }
    }
  } else if (abs(move) > 0.001) {
    off.x = -move * 16.0;
  }

  vec3 past;
  float skyPast = 1.0;
  float known = 1.0;
  if (uTake.z < 0.5) {
    past = dot(off, off) < 0.0004 ? texelFetch(tPast, ivec2(gl_FragCoord.xy), 0).rgb : pastAt(at + off / uFull);
    if (uSky > 0.5) skyPast = dot(off, off) < 0.0004 ? texelFetch(tPast, ivec2(gl_FragCoord.xy), 0).a : textureLod(tPast, at + off / uFull, 0.0).a;
  } else {
    vec4 far = uUnproject * vec4(at * 2.0 - 1.0, 1.0, 1.0);
    vec3 dir = far.xyz / far.w - uEye;
    // On the water plane where the line of sight goes down, else far away.
    vec4 was = dir.y < 0.0 ? uPastVP * vec4(uEye + dir * (uEye.y / -dir.y), 1.0) : uPastVP * vec4(dir, 0.0);
    vec2 uv = was.xy / max(was.w, 1e-5) * 0.5 + 0.5 + off / uFull;
    known = (was.w > 0.0 && uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) ? 1.0 : 0.0;
    past = pastAt(clamp(uv, 0.0, 1.0));
    if (uSky > 0.5) skyPast = textureLod(tPast, clamp(uv, 0.0, 1.0), 0.0).a;
  }
  past = toY(past);

  // The colors around this spot in the new frame: their mean and spread. What was gathered may stray from
  // them by so much and no more.
  m1 /= count;
  vec3 spread = sqrt(max(m2 / count - m1 * m1, vec3(0.0))) * uTake.w + 0.004 * m1.x;
  vec3 low = max(lo, m1 - spread);
  vec3 high = min(hi, m1 + spread);
  vec3 held = clamp(past, min(low, high), max(low, high));
  float a = max(uTake.x * hit, uTake.y);
  a = mix(1.0, a, known);
  // The open share is gathered like a color: all open or all closed around the spot in the new frame
  // settles it at once, so a turning sail leaves no trail in it.
  float alpha = uSky > 0.5 ? mix(clamp(skyPast, skyLo, skyHi), sky, a) : 1.0;
  gl_FragColor = vec4(max(fromY(mix(held, fresh, a)), vec3(0.0)), alpha);
}`;function gt(t){let e=new J.ShaderMaterial({vertexShader:lo,fragmentShader:no,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new J.Vector3},uHub:{value:Array.from({length:5},()=>new J.Vector2)},uTurn:{value:Array.from({length:5},()=>new J.Vector4)},uFull:{value:new J.Vector2(1,1)},uSmall:{value:new J.Vector2(1,1)},uShift:{value:new J.Vector2},uTake:{value:new J.Vector4(.2,1,0,1.25)},uUnproject:{value:new J.Matrix4},uPastVP:{value:new J.Matrix4},uEye:{value:new J.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new J.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=e.uniforms,o=[],r=0,i=0,C=0,y=new J.Matrix4,d=new J.Matrix4,k=[];function T(c){let{x:m,y:x}=a.uFull.value;c.forEach((S,n)=>{if(n>=a.uHub.value.length)return;let u=S.rotation.z,h=Math.atan2(Math.sin((k[n]??u)-u),Math.cos((k[n]??u)-u));k[n]=u;let H=d.multiplyMatrices(y,S.parent.matrixWorld).elements,w=(V,$)=>{let le=H[3]*V+H[7]*$+H[15];return[((H[0]*V+H[4]*$+H[12])/le*.5+.5)*m,((H[1]*V+H[5]*$+H[13])/le*.5+.5)*x]},E=w(0,0),Z=w(1,0),p=w(0,1),f=Z[0]-E[0],F=p[0]-E[0],B=Z[1]-E[1],g=p[1]-E[1],A=f*g-F*B||1e-9,D=Math.cos(h)-1,q=Math.sin(h),z=g/A,ae=-F/A,Q=-B/A,R=f/A,P=D*z-q*Q,_=D*ae-q*R,I=q*z+D*Q,j=q*ae+D*R;a.uHub.value[n].set(E[0],E[1]),a.uTurn.value[n].set(f*P+F*I,f*_+F*j,B*P+g*I,B*_+g*j)})}return{material:e,uniforms:a,setSize(c,m){this.release();let x={type:J.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:J.LinearFilter,magFilter:J.LinearFilter,generateMipmaps:!1};o=[new J.WebGLRenderTarget(c,m,x),new J.WebGLRenderTarget(c,m,x)],a.uFull.value.set(c,m)},restart(c=0){i=Math.min(i,c)},shift(c,m,x){let S=so[C%pt];C++,a.uShift.value.set(S[0],S[1]),a.uSmall.value.set(m,x);let n=c.projectionMatrix.elements;return n[8]-=2*S[0]/m,n[9]-=2*S[1]/x,a.uShift.value},gather(c,m,x,S,n,u=null){return a.tNow.value=c,a.tDepth.value=u,a.uSky.value=u?1:0,a.uRange.value.set(x.near,x.far),a.tPast.value=o[r].texture,a.uTake.value.y=1/(i+1)>.06?1/(i+1):0,a.uTake.value.z=S&&i>0?1:0,y.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),T(n),a.tBefore.value=m,a.uShiftBefore.value.z=S||i===0||!m?0:1,a.uUnproject.value.copy(y).invert(),a.uEye.value.setFromMatrixPosition(x.matrixWorld),t(e,o[1-r]),a.uPastVP.value.copy(y),a.uShiftBefore.value.set(a.uShift.value.x,a.uShift.value.y,0),r=1-r,i++,o[r].texture},release(){for(let c of o)c.dispose();o=[],i=0},dispose(){this.release(),e.dispose()}}}var io=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,uo=`
precision highp float;
uniform sampler2D tSrc;
uniform float uThreshold;
uniform float uBloom; // strength of the bloom from very bright areas
uniform float uGlare; // share of all light that the lens scatters into a soft halo
varying vec2 vUv;
void main() {
  vec3 c = min(texture2D(tSrc, vUv).rgb, vec3(64.0));
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(uThreshold, uThreshold * 2.0, l);
  gl_FragColor = vec4(c * (k * uBloom + uGlare), 1.0);
}`,ho=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,co=`
precision highp float;
uniform sampler2D tSrc;
uniform sampler2D tAdd;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 0.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.0, 1.0)).rgb;
  c = c * 0.125 + texture2D(tSrc, vUv).rgb * 0.5;
  gl_FragColor = vec4(c * 0.6 + texture2D(tAdd, vUv).rgb, 1.0);
}`,fo=`
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform float uRedLimit;
uniform float uGlare;
uniform float uHalo; // 1 when the bloom and glare image is in use
uniform float uSharp; // how much of the detail that gathering frames softened is put back
uniform float uSoft; // lens softness: blur radius in pixels of this image
uniform float uSmooth; // noise reduction: reach in pixels of this image
uniform float uVignette;
uniform float uGrain;
uniform float uGrainColor;
uniform float uSeed;
uniform float uSky; // 1: the picture's alpha holds the share of open sky in each pixel, and is handed on
uniform float uHost; // 1: a host drew into the picture (finish()); its alpha is the share of each pixel that is still the scene's own
uniform vec2 uResolution;
varying vec2 vUv;

vec3 curve(vec3 x) {
  // Filmic shoulder and toe (Narkowicz fit).
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec4 c4 = texture2D(tScene, vUv);
  vec3 c = c4.rgb;
  if (uSharp > 0.0) {
    vec2 d = 1.0 / uResolution;
    vec4 n = texture2D(tScene, vUv + vec2(0.0, d.y));
    vec4 s = texture2D(tScene, vUv - vec2(0.0, d.y));
    vec4 e = texture2D(tScene, vUv + vec2(d.x, 0.0));
    vec4 w = texture2D(tScene, vUv - vec2(d.x, 0.0));
    // Only what gathering frames softened is sharpened: not what a host drew in afterwards, nor the
    // pixels next to it (a small dark shape on a bright sky would be sharpened to black).
    float own = uHost > 0.5 ? min(c4.a, min(min(n.a, s.a), min(e.a, w.a))) : 1.0;
    vec3 most = max(c, max(max(n.rgb, s.rgb), max(e.rgb, w.rgb)));
    // A host's own pixels pass as they are: their light can be below zero (see veil() below).
    if (own > 0.0) c = clamp(c + uSharp * own * (c - 0.25 * (n.rgb + s.rgb + e.rgb + w.rgb)), vec3(0.0), most * 1.05);
  } else if (uSoft > 0.01) {
    // A real lens and sensor never resolve single pixels: a small blur in scene light, so bright sky
    // eats a little into thin dark shapes.
    vec2 d = uSoft / uResolution;
    c = c * 0.25
      + (texture2D(tScene, vUv + vec2(d.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(d.x, 0.0)).rgb
       + texture2D(tScene, vUv + vec2(0.0, d.y)).rgb + texture2D(tScene, vUv - vec2(0.0, d.y)).rgb) * 0.125
      + (texture2D(tScene, vUv + d).rgb + texture2D(tScene, vUv - d).rgb
       + texture2D(tScene, vUv + vec2(d.x, -d.y)).rgb + texture2D(tScene, vUv + vec2(-d.x, d.y)).rgb) * 0.0625;
  }
  if (uSmooth > 0.01) {
    // A camera's noise reduction in the dark parts of the picture: it smears whatever differs by less than
    // the noise it expects at that brightness and leaves strong edges alone. Turf, gravel and the inside of a reed bed go soft and
    // painterly, while a stalk in front of bright water or a sail against the sky keeps its edge.
    vec2 e = uSmooth / uResolution;
    float lc = dot(c, vec3(0.2126, 0.7152, 0.0722)) * uExposure;
    float inv = 1.0 / (0.012 + 0.1 * sqrt(max(lc, 0.0)));
    vec3 acc = c;
    float wsum = 1.0;
    for (int k = 0; k < 3; k++) {
      float ring = (float(k) + 1.0) / 3.0;
      float ws = 1.0 - 0.45 * ring * ring;
      for (int i = 0; i < 8; i++) {
        float a = 0.7853982 * float(i) + 0.39 * float(k);
        vec3 s = texture2D(tScene, vUv + vec2(cos(a), sin(a)) * e * ring).rgb;
        float d = (dot(s, vec3(0.2126, 0.7152, 0.0722)) * uExposure - lc) * inv;
        float w = ws * exp(-d * d);
        acc += s * w;
        wsum += w;
      }
    }
    // Only where little light arrived: bright sky and bright water keep all their fine detail.
    c = mix(acc / wsum, c, smoothstep(0.08, 0.25, lc));
  }
  // Bloom and lens glare were weighted when they were gathered; the glare's light is taken from the picture.
  c = c * (1.0 - uGlare * 2.3) + texture2D(tBloom, vUv).rgb * uHalo;
  c = max(c, vec3(0.0)) * uExposure;
  // Vignette in scene light, like a lens.
  vec2 q = (vUv - 0.5) * vec2(1.0, uResolution.y / uResolution.x) * 2.0;
  float v = 1.0 - uVignette * smoothstep(0.35, 1.25, length(q));
  c *= v;
  // Tone curve: half per channel, half on luminance so strong reds stay red.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 perChannel = curve(c);
  vec3 onLuma = c * (curve(vec3(l)).r / max(l, 1e-5));
  c = mix(perChannel, min(onLuma, vec3(1.0)), 0.5);
  // Contrast around mid gray, then saturation.
  c = pow(max(c, vec3(0.0)), vec3(uContrast)) * pow(0.5, 1.0 - uContrast);
  float g = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(g), c, uSaturation);
  c = clamp(c, 0.0, 1.0);
  // Linear to sRGB.
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  if (uRedLimit < 0.999) {
    // Red limit: the most that red may stand out over green and blue, as a share of the red itself
    // (1: pure red is allowed, 0.6: red at most 2.5 times the stronger of the two). Colors well under
    // the limit pass unchanged, and above its knee they are pressed toward it, so reds keep their
    // order: the reddest stays the reddest. Red is left alone and green is raised, blue half as
    // far, which turns scarlet toward orange and coral without darkening it or turning it pink.
    float over = (c.r - max(c.g, c.b)) / max(c.r, 1e-4);
    float knee = 0.6 * uRedLimit;
    if (over > knee) {
      float room = max(uRedLimit - knee, 1e-4);
      float pressed = knee + room * (1.0 - exp(-(over - knee) / room));
      c.gb = c.r - (c.r - c.gb) * vec2(pressed / over, 0.5 + 0.5 * pressed / over);
    }
  }
  // Film grain, nearly even over all tones (as measured in the photo's dark and bright sky): per
  // pixel, plus a coarser mottle a few pixels wide.
  float n = hash(gl_FragCoord.xy + uSeed * 91.7) + hash(gl_FragCoord.yx * 1.37 + uSeed * 13.1) - 1.0;
  vec2 gc = gl_FragCoord.xy / 2.6;
  vec2 gi = floor(gc), gf = gc - gi;
  gf = gf * gf * (3.0 - 2.0 * gf);
  float coarse = mix(mix(hash(gi + uSeed * 7.3), hash(gi + vec2(1.0, 0.0) + uSeed * 7.3), gf.x),
                     mix(hash(gi + vec2(0.0, 1.0) + uSeed * 7.3), hash(gi + vec2(1.0, 1.0) + uSeed * 7.3), gf.x), gf.y) - 0.5;
  n = n * 0.85 + coarse * 0.7;
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c += n * uGrain * (0.8 + 0.2 * (1.0 - abs(lum * 2.0 - 1.0)));
  // Color noise: the photo's flat sky carries about twice the color noise that brightness grain alone
  // leaves, so each channel also gets a little grain of its own.
  vec2 gq = gl_FragCoord.xy + uSeed * 57.3;
  vec3 cn = vec3(hash(gq * 1.13 + 11.0), hash(gq.yx * 0.97 + 23.0), hash(gq * 1.31 + 37.0)) - 0.5;
  c += cn * uGrain * uGrainColor;
  // For a page that draws the scene as its backdrop (embed.js): alpha is the share of open sky in the
  // pixel, so that page can hide what it draws in the sky behind everything that stands in front of it.
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), uSky > 0.5 ? c4.a : 1.0);
}`;function vt(t,e,a={}){let o=new Y.Mesh(new Y.PlaneGeometry(2,2),null);o.frustumCulled=!1;let r=new Y.Scene;r.add(o);let i=new Y.OrthographicCamera(-1,1,1,-1,0,1),C=(R,P)=>new Y.ShaderMaterial({vertexShader:io,fragmentShader:R,uniforms:P,depthTest:!1,depthWrite:!1,toneMapped:!1}),y=C(uo,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),d=C(ho,{tSrc:{value:null},uTexel:{value:new Y.Vector2}}),k=C(co,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Y.Vector2}}),T=C(fo,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Y.Vector2(1,1)}}),c=null,m=null,x=null,S=[],n=[],u={w:0,h:0,msaa:-1,scale:1},h=null,H={w:0,h:0},w=null,E=5,Z={value:.6};function p(R,P,_,I=null){if(x=null,u.w===R&&u.h===P&&u.msaa===_&&u.scale===I)return;u={w:R,h:P,msaa:_,scale:I},ae(),H={w:Math.max(2,Math.round(R*(I??1))),h:Math.max(2,Math.round(P*(I??1)))},I!==null&&(w=gt(F),w.setSize(R,P)),c=new Y.WebGLRenderTarget(H.w,H.h,{type:Y.HalfFloatType,samples:_,depthBuffer:!0,stencilBuffer:!1,depthTexture:a.skyMask&&w?new Y.DepthTexture(H.w,H.h):null}),c.texture.minFilter=Y.LinearFilter,c.texture.magFilter=Y.LinearFilter,m=w?c.clone():null,h=null;let j=Math.max(2,Math.floor(R/2)),V=Math.max(2,Math.floor(P/2));for(let $=0;$<E;$++){let le={type:Y.HalfFloatType,depthBuffer:!1,minFilter:Y.LinearFilter,magFilter:Y.LinearFilter};S.push(new Y.WebGLRenderTarget(j,V,le)),$<E-1&&n.push(new Y.WebGLRenderTarget(j,V,le)),j=Math.max(2,Math.floor(j/2)),V=Math.max(2,Math.floor(V/2))}T.uniforms.uResolution.value.set(R,P)}function f(R){if(w){H.w=Math.max(2,Math.round(c.width*R)),H.h=Math.max(2,Math.round(c.height*R));for(let P of[c,m])P.viewport.set(0,0,H.w,H.h),P.scissor.set(0,0,H.w,H.h),P.scissorTest=R<1;h=null}}function F(R,P){o.material=R,t.setRenderTarget(P),t.render(r,i)}function B(R,P,_={}){let I=T.uniforms;I.uExposure.value=e.get("light.exposure"),I.uContrast.value=e.get("light.contrast"),I.uSaturation.value=e.get("light.saturation"),I.uRedLimit.value=a.redLimit?e.get(a.redLimit):1,I.uVignette.value=e.get("light.vignette"),I.uGrain.value=e.get("light.grain"),I.uGrainColor.value=e.get("light.grainColor"),I.uSeed.value=_.grainSeed??0;let j=e.get("light.glare"),V=_.bloom!==!1&&(e.get("light.bloom")>0||j>0);I.uGlare.value=V?j:0,I.uHalo.value=V?1:0,I.uSoft.value=e.get("light.softness")*u.w/2752,I.uSharp.value=w?Z.value:0,I.uSmooth.value=e.get("light.smoothing")*u.w/2752,w&&_.restart!==void 0&&w.restart(_.restart),w&&([c,m]=[m,c],w.shift(P,H.w,H.h),_.gathering.value=1),t.setRenderTarget(c),t.clear(),t.render(R,P);let $=c.texture;if(w&&(P.updateProjectionMatrix(),_.gathering.value=0,$=w.gather(c.texture,h,P,_.moved,_.rotors||[],c.depthTexture),h=c.texture),_.hold){g={picture:$,opts:_,bloomOn:V,glare:j},t.setRenderTarget(null);return}z($,_,V,j,w&&c.depthTexture?1:0,0)}let g=null;function A(R){if(!g)return!1;let P=g;return g=null,z(R||P.picture,P.opts,P.bloomOn,P.glare,R?0:w&&c.depthTexture?1:0,R?1:0,P.picture,P.veil),!0}function D(R,P,_,I){if(_&&P.keepBloom&&x)return x;if(_){y.uniforms.tSrc.value=R,y.uniforms.uThreshold.value=e.get("light.bloomThreshold"),y.uniforms.uBloom.value=e.get("light.bloom"),y.uniforms.uGlare.value=I,F(y,S[0]);for(let V=1;V<E;V++)d.uniforms.tSrc.value=S[V-1].texture,d.uniforms.uTexel.value.set(.5/S[V-1].width,.5/S[V-1].height),F(d,S[V]);let j=S[E-1];for(let V=E-2;V>=0;V--)k.uniforms.tSrc.value=j.texture,k.uniforms.tAdd.value=S[V].texture,k.uniforms.uTexel.value.set(1/j.width,1/j.height),F(k,n[V]),j=n[V];return x=j.texture,x}return x=null,S[0].texture}function q(){return g?(g.veil||(g.veil=D(g.picture,g.opts,g.bloomOn,g.glare)),t.setRenderTarget(null),g.bloomOn?{texture:g.veil,keep:1-g.glare*2.3}:null):null}function z(R,P,_,I,j,V,$=R,le=null){let ne=T.uniforms;ne.tBloom.value=le||D($,P,_,I),ne.tScene.value=R,ne.uSky.value=j,ne.uHost.value=V,F(T,P.output??null),t.setRenderTarget(null)}function ae(){for(let R of[c,m])R&&(R.depthTexture&&R.depthTexture.dispose(),R.dispose());m=null,w&&w.dispose(),w=null;for(let R of S)R.dispose();for(let R of n)R.dispose();S=[],n=[]}return{sharp:Z,passes:()=>[{root:r,camera:i,mesh:o,materials:[y,d,k,T,...w?[w.material]:[]]}],setSize:p,setShare:f,render:B,finish:A,veil:q,get held(){return g},dispose:ae,get temporal(){return w},get small(){return H},get sceneTarget(){return c},get bloomTexture(){return x}}}var wt=`
// Clear-sky radiance for a world direction, without clouds. Linear RGB, before exposure.
vec3 kdAtmosphere(vec3 dir) {
  float h = max(dir.y, 0.0);
  // Cosine of the azimuth difference to the sun: 1 toward the sun, -1 opposite.
  float c = dot(dir.xz, uSunDir.xz) * inversesqrt(max(dot(dir.xz, dir.xz) * dot(uSunDir.xz, uSunDir.xz), 1e-8));
  float away = 0.5 - 0.5 * c;
  // Sine of the same angle: positive to the right of the sun, negative to its left.
  float side = dot(dir.xz, vec2(-uSunDir.z, uSunDir.x)) * inversesqrt(max(dot(dir.xz, dir.xz) * dot(uSunDir.xz, uSunDir.xz), 1e-8));
  float right = smoothstep(0.1, 0.6, side);
  // The glow's center is 4 degrees right of the sun's bearing. az grows with the angle from it;
  // under is 1 straight above the glow and falls to nothing about 20 degrees to either side.
  vec2 gd = uSunDir.xz + 0.07 * vec2(-uSunDir.z, uSunDir.x);
  float gc = dot(dir.xz, gd) * inversesqrt(max(dot(dir.xz, dir.xz) * dot(gd, gd), 1e-8));
  float az = 2.0 * (1.0 - gc) / (uGlowShape.x * uGlowShape.x);
  float under = exp(-az * 2.5);
  // Vertical gradient.
  // The pink reaches highest above the sun; to either side the slate blue comes down lower.
  // In the last ten degrees the pink turns to peach on the left, to orange above the glow and
  // to red-orange on the right.
  vec3 low = mix(mix(vec3(1.04, 1.0, 0.86), vec3(1.42, 0.92, 0.5), right), vec3(1.1, 0.86, 0.42), under);
  vec3 mid = uSkyMid * mix(vec3(1.0), low, exp(-h * 7.0));
  vec3 col = mix(mid, uSkyZenith, smoothstep(0.10, 0.50 - 0.2 * smoothstep(0.0, 0.14, away), h));
  vec3 hor = mix(uSkyHorizon, uSkyMid * 0.42 + uSkyZenith * 1.5, smoothstep(0.08, 0.85, away));
  col = mix(col, hor, exp(-h * 8.5));
  // The half of the sky away from the sun is dimmer.
  col *= 1.0 - 0.5 * smoothstep(0.1, 1.0, away) * exp(-h * 1.6);
  // Glow above the hidden sun: a wide soft lobe in azimuth and height, and inside it a small
  // near-white core that sits a few degrees up, where the light clears the haze. The lobe is a
  // lens lying on the horizon: above the core's height it dies out nearly twice as fast.
  float gh = h - max(uSunDir.y, 0.0);
  float g = exp(-az - gh * gh / (uGlowShape.y * uGlowShape.y) * (1.0 + 0.9 * smoothstep(0.5, 1.4, gh / uGlowShape.y)));
  float gs = min(max(uGlowColor.r, max(uGlowColor.g, uGlowColor.b)) * 1.35, 1.0);
  col = col * (1.0 - 0.75 * gs * g) + uGlowColor * g;
  // A much wider, fainter skirt of the same light reaches the frame's edges along the horizon.
  col += uGlowColor * (0.4 * (1.0 - g) * (1.0 - 0.6 * right) * exp(-az * 0.15 - gh * gh / (2.0 * uGlowShape.y * uGlowShape.y)));
  // The wide lobe is saturated gold; the core adds what it takes to reach yellow-white. The core
  // ends sooner above than below, so the sky over it is gold and orange again.
  // It is a flat streak, three times as wide as it is tall, and yellow before it is white.
  float ch = (gh - 0.66 * uGlowShape.y) / ((gh > 0.66 * uGlowShape.y ? 0.27 : 0.3) * uGlowShape.y);
  col += uGlowColor * vec3(0.4, 1.08, 3.25) * exp(-az * 6.5 - ch * ch);
  // Higher up, 8 to 13 degrees above the horizon, the open sky over the glow is washed pale:
  // cream near the glow, a cool pale pink to its left and right.
  // To the right of the glow the pale pink reaches lower, down to 6 degrees.
  float wash = (h - 0.18) / (h > 0.18 ? 0.09 : mix(0.035, 0.065, right));
  col += uSkyMid * vec3(0.1, 0.43, 0.5) * exp(-az * 0.7 - wash * wash);
  // Haze at the horizon takes the blue and some of the green out of the light, so the sky turns
  // from yellow through gold to orange in its last few degrees and stays luminous down to the land.
  // To the left of the glow the haze is a thin salmon band; to the right it reaches higher and is red-orange.
  col *= 1.0 - exp(-h * mix(mix(25.0, 12.0, right), 18.0, under))
    * mix(mix(vec3(0.62, 0.68, 0.5), vec3(0.42, 0.6, 0.5), right), vec3(0.26, 0.7, 0.62), under);
  // Two to three degrees up, under the glow, the photo's sky is gold rather than peach: a little
  // more of the blue is lost there and the green holds.
  // The same, weaker, up to six degrees: the sky around the glow's core is gold, not cream.
  float gold = under * (exp(-(h - 0.027) * (h - 0.027) / (0.021 * 0.021)) + 0.6 * exp(-(h - 0.105) * (h - 0.105) / (0.04 * 0.04)));
  col *= vec3(1.0, 1.0 + 0.07 * gold, 1.0 - 0.36 * gold);
  // Deeper twilight is darker, a higher sun brighter. 1.0 at the photo's sun height (2.5 degrees below).
  return col * exp(clamp((uSunDir.y + 0.0436) * 7.0, -1.0, 0.45));
}

// Color that distant things fade toward. Looks along the horizon in the view direction. The haze
// is dust lit from behind, a deeper orange than the sky above it, so far trees and mills go warm
// as they fade, not pale.
vec3 kdHazeColor(vec3 dir) {
  vec3 d = normalize(vec3(dir.x, 0.035 + 0.25 * abs(dir.y), dir.z));
  return kdAtmosphere(d) * vec3(0.9, 0.72, 0.52) * uHazeTint;
}
`;var Ye={};Oe(Ye,{create:()=>Co});function mo(t,e){let a=new Float32Array(t*t*t*3);for(let o=0;o<t*t*t;o++){let r=e()*2-1,i=e()*Math.PI*2,C=Math.sqrt(1-r*r);a[o*3]=C*Math.cos(i),a[o*3+1]=C*Math.sin(i),a[o*3+2]=r}return a}function $e(t,e,a,o,r){let i=mo(a,r),C=a/e,y=new Float32Array(e),d=new Int32Array(e),k=new Float32Array(e);for(let c=0;c<e;c++){let m=(c+.5)*C,x=Math.floor(m),S=m-x;d[c]=x%a,k[c]=S,y[c]=S*S*S*(S*(S*6-15)+10)}let T=0;for(let c=0;c<e;c++){let m=d[c],x=(m+1)%a,S=k[c],n=y[c];for(let u=0;u<e;u++){let h=d[u],H=(h+1)%a,w=k[u],E=y[u],Z=(m*a+h)*a,p=(m*a+H)*a,f=(x*a+h)*a,F=(x*a+H)*a;for(let B=0;B<e;B++,T++){let g=d[B],A=(g+1)%a,D=k[B],q=y[B],z;z=(Z+g)*3;let ae=i[z]*D+i[z+1]*w+i[z+2]*S;z=(Z+A)*3;let Q=i[z]*(D-1)+i[z+1]*w+i[z+2]*S;z=(p+g)*3;let R=i[z]*D+i[z+1]*(w-1)+i[z+2]*S;z=(p+A)*3;let P=i[z]*(D-1)+i[z+1]*(w-1)+i[z+2]*S;z=(f+g)*3;let _=i[z]*D+i[z+1]*w+i[z+2]*(S-1);z=(f+A)*3;let I=i[z]*(D-1)+i[z+1]*w+i[z+2]*(S-1);z=(F+g)*3;let j=i[z]*D+i[z+1]*(w-1)+i[z+2]*(S-1);z=(F+A)*3;let V=i[z]*(D-1)+i[z+1]*(w-1)+i[z+2]*(S-1),$=ae+(Q-ae)*q,le=R+(P-R)*q,ne=_+(I-_)*q,W=j+(V-j)*q,ie=$+(le-$)*E,G=ne+(W-ne)*E;t[T]+=(ie+(G-ie)*n)*o*1.55}}}}var po=t=>t<0?0:t>1?1:t;function go(t,e,a){let o=a.length,r=0,i=0;for(let d=0;d<o;d++)r+=a[d],i+=a[d]*a[d];let C=r/o,y=.15/Math.sqrt(i/o-C*C);for(let d=0;d<o;d++)t[d*4+e]=Math.round(po(.5+(a[d]-C)*y)*255)}function xt(t,e=64){let a=e*e*e,o=new Uint8Array(a*4),r=new Float32Array(a),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let C=0;C<4;C++){r.fill(0);let[y,d,k]=i[C];$e(r,e,y,.5,t),$e(r,e,d,.3,t),$e(r,e,k,.2,t),go(o,C,r)}return{data:o,size:e}}var Ke=`
uniform highp sampler3D tCloudNoise;
uniform vec4 uCloudA; // x slab bottom (km), y slab thickness (km), z coverage shift, w extinction per km
uniform vec4 uCloudB; // x noise frequency (1 / scale), y detail (fine sizes, relief, torn edges), z softness, w underside light
uniform vec4 uCloudC; // xy drift offset of the sheet (km), z slow evolution phase, w amount of pale smoke under the sheet
uniform vec4 uCloudF; // xy drift offset of the loose cloud under the sheet (km), which travels slower
uniform vec4 uCloudD; // xy unit vector toward the sun's azimuth (x, z), z haze per km, w band correction (see uCloudE)
// Cycle 10 corrections, measured against the photo. Each is a strength: 1 is the tuned look, 0 leaves
// the Cycle 9 sky untouched. uCloudD.w: the band (a hot core left of the middle, a later and duskier
// start, a dustier right half). uCloudE.x: a calmer upper deck. y: one soft bank at the lower left.
// z: softer low clouds right of the glow. w: mauve patches in the dark cloud at the band's right end.
uniform vec4 uCloudE;
// How gradually the burning band gives way to the dark deck above it. x: how many times farther
// up the sun's light carries under the sheet than it did when the edge was tuned on the photo (1).
// There it died out within a few hundredths of the frame, and once the clouds traveled through
// that fixed edge it showed as a ruled line. y: the shape of the fade, 1 = as it was (steepest
// right at the edge, with a long faint tail), 2 = level at the edge, steepest halfway, and gone
// soon after, so the deck far above the band keeps its slate color.
uniform vec4 uCloudG;

const float KD_RE = 6371.0;
// The two shells, as fractions of the slab: loose cloud 0..KD_LOW_TOP, the sheet KD_VEIL.x..KD_VEIL.y.
const float KD_LOW_TOP = 0.26;
const vec2 KD_VEIL = vec2(0.64, 0.90);
// The long masses and bars of cloud lie along this direction, 26 degrees right of -Z. KD_ROLL_X is the direction across them.
const vec2 KD_ROLL = vec2(0.43837, -0.89879);
const vec2 KD_ROLL_X = vec2(0.89879, 0.43837);
// The photo camera's axes. The coverage map is typed in as positions in the photo's frame.
const vec3 KD_PHOTO_FWD = vec3(-0.43009, 0.23735, -0.87103);
const vec3 KD_PHOTO_RIGHT = vec3(0.89665, 0.0, -0.44274);
const vec3 KD_PHOTO_UP = vec3(0.10508, 0.97143, 0.21282);
// The share of the sun that level cloud gets on the sheet's sunward edge; relief adds to it or takes from it.
const float KD_SUN_LEVEL = 0.66;
// How much the masses count in the sun's relief: on the sheet, where they decide which parts burn
// and which hang in shadow, and on the loose cloud, where they tell a layer's lit side from its body.
const float KD_RELIEF_BIG = 1.3;
const float KD_RELIEF_BIG_LOW = 1.8;
// Lead, cycle 6 verify: how strongly the billows and the mottle show in the sunlight (fibers).
const float KD_FIBER = 1.35;

// Where the photo camera, standing at the origin, sees a cloud at w (km, world x and z) and height
// h (km): x from the left edge, y from the top edge, both 0..1 inside the frame. Directions far
// outside the frame, or behind the camera, run out smoothly to a far-off frame position.
vec2 kdFrame(vec2 w, float h) {
  vec3 d = normalize(vec3(w.x, h - dot(w, w) * (0.5 / KD_RE), w.y));
  float a = dot(d, KD_PHOTO_FWD) - 0.25;
  float q = 0.25 + 0.5 * (a + sqrt(a * a + 0.004));
  return vec2(0.5 + 0.71403 * dot(d, KD_PHOTO_RIGHT) / q, 0.5 - 1.2793 * dot(d, KD_PHOTO_UP) / q);
}

// 1 at u = 0, falling to 0 at u = 1 and beyond.
float kdBump(float u) {
  return 1.0 - smoothstep(0.25, 1.0, u * u);
}

// The sun's light dying out under the sheet. e: 0 where it starts to fade, falling further in.
// As tuned on the photo this was min(exp(e), 1). uCloudG stretches it and changes its shape; with
// uCloudG = (1, 1) it is that same curve. Whatever the shape, half of the light is left at the
// same place: 0.69 * uCloudG.x into the fade.
float kdFade(float e) {
  return exp(-0.6931 * pow(max(-e, 0.0) / (0.6931 * uCloudG.x), uCloudG.y));
}

// The coverage map, measured off the photo and typed in. f is a position in the photo's frame.
// Z (out): the deck's coverage 0..1, and its bottom and top as fractions of the slab.
// E (out): x = how deep under the sheet this is: 0 along the band's lower part, 1 well above the
// band, y = how wide the ramp from clear air to full cloud is here (times the softness slider),
// z = how dense full cloud is here.
// sky (out): x = 1 under open sky, falling to 0.1 deep under the sheet, y = 1 in the far field
// near the horizon, z = how much of the sun's light gets to the underside here: all of it along
// the sheet's sunward edge (the band), less and less the deeper under the sheet, w = the sky light
// on the underside (most in the middle of the frame's top, less toward its corners, least over
// the band itself, and more again at the right edge and on the gray layers at the left).
// tune (out): where the photo's cloud is calmer than the noise makes it. x = how even the
// underside of the deck's upper left is: 0 leaves the thin parts of the sheet pale and the thick
// parts dark, 1 gives both the same sky light. y = 1 at the deck's far left end, where the
// underside glows maroon in the band's red. z = 1 on the cloud bank at the left, below the band,
// which is soft: its rims fade out over a ramp twice as wide, it is half as dense, most of the
// mottle and of the grain is left out, and the heavy layer in it stays whole.
void kdLayout(vec2 f, bool low, out vec3 Z, out vec3 E, out vec4 sky, out vec3 tune) {
  // Beyond the frame's left and right edges the map runs out smoothly to what it holds just
  // outside them, so the sky carries on without a seam when the camera turns.
  float xl = 0.02 - f.x;
  float xr = f.x - 1.05;
  float x = f.x + (xl > 0.0 ? xl - 0.1 * (1.0 - exp(-xl / 0.1)) : 0.0) - (xr > 0.0 ? xr - 0.4 * (1.0 - exp(-xr / 0.4)) : 0.0);
  float y = f.y;
  // The lit band, the sheet's sunward edge, runs from the upper left to the right edge. Above its
  // upper edge the sun no longer reaches the underside, below its lower edge the sheet frays out.
  float rgt = smoothstep(0.45, 0.7, x);
  float up = max(0.17 + 0.22 * x, 0.21 + 0.13 * x) + 0.03 * rgt + 0.09 * smoothstep(0.5, 0.85, x);
  float dn = 0.27 + 0.46 * x + 0.07 * smoothstep(0.4, 0.7, x);
  // The band's width, never less than a sliver (left of the frame its two edges would cross).
  float bw = dn - up - 0.03;
  float t = (y - up) / (0.03 + 0.5 * (bw + sqrt(bw * bw + 0.0001))); // 0 on the band's upper edge, 1 on its lower edge
  // How far under the sheet: 0 along the band's lower part, 1 well above the band.
  float overcast = 1.0 - smoothstep(-0.85, 0.6, t);
  // Above the band's left half the photo's deck is one dusky mass with only faint mottling, most
  // even at the far left. There its end glows maroon: the band's red carries up under it and
  // little of the sky's slate light gets in.
  float above = smoothstep(-0.05, -0.45, t);
  // Fully even it lost its blind check ("a featureless blur"), so it goes a good half of the way:
  // the wisps keep their shapes at about half their contrast.
  float calm = 0.72 * uCloudE.x * above;
  float leftEnd = smoothstep(0.0, -0.3, t);
  float ember = 0.5 * leftEnd * smoothstep(0.13, 0.02, x) * smoothstep(0.05, 0.15, y);
  // What tells the band from the deck above it is laid out along t: where the sky's slate light
  // takes over, where the smoke under the deck begins, how far the sun reaches under the sheet.
  // Above the band's upper edge t is stretched by uCloudG.x, smoothly from the edge on, so the
  // red thins out into the purple over a wide stretch of sky. On the band and below it nothing
  // moves. The sun's own fade (kdFade) is stretched by the same factor.
  float tRaw = t;
  if (t < 0.0) t = -(-t / uCloudG.x + (1.0 - 1.0 / uCloudG.x) * 0.15 * (1.0 - exp(t / 0.15)));
  // Far field: flat patches that thin out toward the horizon and leave the sky around the glow open.
  float far = smoothstep(0.54, 0.60, y);
  float gx = (x - 0.5) / 0.15;
  float farCover = far * (1.0 - 0.45 * smoothstep(0.66, 0.72, y) - 0.5 * smoothstep(0.72, 0.765, y))
    * (1.0 - 0.8 * exp(-gx * gx) * smoothstep(0.68, 0.74, y)) * (0.6 + 0.4 * smoothstep(0.3, 0.6, x));
  // The far cloud gathers into streaks of very different thickness, unevenly spaced and
  // sloping a little down to the right, like the band above them.
  farCover *= 0.8 + 0.32 * sin(y * 84.0 - 7.0 * x + 2.4 * sin(y * 21.0 + 2.5 * x + 0.7)) + 0.36 * sin(y * 205.0 - 13.0 * x + 1.7 * sin(y * 47.0 + 4.0 * x));
  // Above the main mill's upright sail the sky stays clear: a pale gap under the band.
  vec2 gap = vec2((x - 0.47) / 0.08, (y - 0.56) / 0.035);
  farCover *= 1.0 - 0.9 * exp(-dot(gap, gap));
  // Right of it, under the band's torn edge, a second and wider stretch of open sky.
  vec2 gap2 = vec2((x - 0.68) / 0.12, (y - 0.612) / 0.035);
  float open2 = exp(-dot(gap2, gap2));
  farCover *= 1.0 - 0.75 * open2;
  // A line of red streaks crosses the sky above the glow, behind the main mill's sails, and a
  // short thick bar of cloud lies right above the glow's core.
  float streaks = kdBump((y - 0.625 - 0.08 * (x - 0.25)) / 0.03) * smoothstep(0.2, 0.3, x) * smoothstep(0.76, 0.62, x);
  float glowBar = kdBump((y - 0.668 - 0.05 * (x - 0.5)) / 0.02) * smoothstep(0.45, 0.5, x) * smoothstep(0.68, 0.58, x);
  // Three thin bars cross the glow itself, each of its own length.
  float thinBars = max(kdBump((y - 0.698 - 0.03 * (x - 0.5)) / 0.007) * smoothstep(0.40, 0.45, x) * smoothstep(0.60, 0.53, x),
    max(kdBump((y - 0.716 - 0.02 * (x - 0.5)) / 0.006) * smoothstep(0.47, 0.5, x) * smoothstep(0.68, 0.6, x),
      kdBump((y - 0.737 - 0.012 * (x - 0.5)) / 0.006) * smoothstep(0.42, 0.46, x) * smoothstep(0.56, 0.5, x)));

  // The sheet: closed above the band, nearly whole over it, frayed into scraps below it, over a
  // wider stretch on the left, where the band is narrow. Right of the middle the band's lower
  // half is no longer whole: long lit streaks that slope down to the right, with open sky
  // between them. Right of the pale gap above the main mill one tongue of it hangs lower.
  float cv = (0.95 + 0.25 * overcast) * (1.0 - smoothstep(0.6, 1.4 + 0.3 * smoothstep(0.3, 0.05, x) + 0.35 * kdBump((x - 0.54) / 0.05), t))
    * (1.0 - rgt * smoothstep(0.45, 0.9, t) * (0.45 + 0.3 * sin(y * 120.0 - 42.0 * x + 2.0 * sin(y * 33.0 + 6.0 * x)))) * (1.0 - 0.6 * open2);
  // Two lit layers among the gray cloud on the left.
  float lit1 = kdBump((y - 0.42 - 0.15 * x) / 0.065) * smoothstep(0.36, 0.22, x);
  float lit2 = kdBump((y - 0.595 - 0.05 * x) / 0.035) * smoothstep(0.44, 0.32, x);
  cv = max(cv, max(0.8 * lit1, max(0.92 * lit2, max(0.7 * streaks, max(0.76 * glowBar, 0.78 * thinBars)))));
  // The sun reaches under the sheet from its sunward edge and dies out deeper in, sooner toward
  // the right, and at the right edge it stops short of the band's upper edge. On the left a last
  // trace of it carries up to the top of the frame.
  float reach = kdFade((1.7 + 2.0 * smoothstep(0.3, 0.85, x)) * (tRaw + 0.15 - 0.35 * smoothstep(0.65, 1.0, x)));
  reach = max(reach, 0.4 * kdFade((y - up) / 0.07) * smoothstep(0.75, 0.15, x));
  // Where the band begins, left of the middle, its top is firm: the cloud right above the band's
  // upper edge gets clearly less than the band itself.
  reach *= 1.0 - 0.0 * smoothstep(0.08, 0.2, x) * smoothstep(0.33, 0.28, x) * smoothstep(-0.1, -0.3, t); // lead, cycle 9 verify: off, the band lost contrast
  // Most of it arrives in the band's middle, the hot core, and on the torn patches on the right,
  // which hang in the open. The band's upper edge on the right gets less.
  vec2 hot = vec2((x - 0.57) / 0.15, (t - 0.58) / 0.4);
  reach *= 0.98 - 0.1 * smoothstep(0.58, 0.7, x) * smoothstep(0.4, 0.1, t) + 0.24 * exp(-dot(hot, hot)) + 0.06 * smoothstep(0.55, 0.8, x) * smoothstep(0.1, 0.45, t);
  // Three dark masses hang into the band and keep the sun off it: a big one that comes down from
  // above, right of the core, one over the core's top, and a long one left of the core. The
  // band's far left end is dim too, and its lower half at the right edge, far from the sun's
  // bearing, gets a deeper red.
  vec2 bite = vec2((x - 0.66) / 0.08, (y - 0.365 - 0.5 * (x - 0.66)) / 0.06);
  vec2 bite2 = vec2((x - 0.39) / 0.07, (y - 0.385 - 0.25 * (x - 0.39)) / 0.025);
  vec2 bite3 = vec2((x - 0.57) / 0.09, (y - 0.265 - 0.3 * (x - 0.57)) / 0.045);
  vec2 bite4 = vec2((x - 0.3) / 0.07, (y - 0.28) / 0.035);
  reach *= (1.0 - 0.28 * exp(-dot(bite, bite))) * (1.0 - 0.28 * exp(-dot(bite2, bite2))) * (1.0 - 0.12 * exp(-dot(bite3, bite3))) * (1.0 - 0.0 * exp(-dot(bite4, bite4))) * (1.0 - 0.5 * smoothstep(0.16, 0.0, x)) * (1.0 - 0.16 * smoothstep(0.75, 1.0, x) * smoothstep(0.3, 0.7, t));
  // Band correction. Left of the middle, and again over the core's top, the photo's band starts
  // lower: the cloud right above it is still dusky maroon (caps). Under the left cap runs the
  // hottest streak of the band's left half, a narrow orange core.
  vec2 cap1 = vec2((x - 0.27) / 0.09, (y - 0.205 - 0.25 * (x - 0.27)) / 0.035);
  vec2 cap2 = vec2((x - 0.53) / 0.08, (y - 0.235 - 0.3 * (x - 0.53)) / 0.04);
  float caps = exp(-dot(cap1, cap1)) + 0.8 * exp(-dot(cap2, cap2));
  float cy = (y - 0.29 - 0.02 * (x - 0.33)) / 0.028;
  float core = smoothstep(0.12, 0.22, x) * smoothstep(0.56, 0.44, x) * exp(-cy * cy);
  reach *= 1.0 - uCloudD.w * (0.36 * caps - 0.14 * core);
  // The loose cloud under the sheet takes some red light too, less on the right.
  float under = 1.1 * kdFade(3.0 * (tRaw + 0.3)) * (1.0 - 0.6 * smoothstep(-0.3, 0.2, t))
    * (1.0 - 0.3 * smoothstep(0.25, 0.0, x) - 0.6 * smoothstep(0.45, 0.8, x));
  under = min(under, 1.2 - rgt);
  // Far streaks, more of them on the right.
  cv = max(cv, (0.6 + 0.2 * smoothstep(0.42, 0.7, x)) * farCover);
  // Cloud counts as out in the open only well below the band, and less so on the left, where
  // the layers are gray.
  float open = (1.0 - 0.9 * overcast) * (0.2 + 0.8 * smoothstep(0.6, 1.2, t)) * (0.6 + 0.4 * smoothstep(0.1, 0.45, x));
  // The ramp from clear air to full cloud is as wide as the noise's whole range where the cloud is
  // a closed layer, so thin cloud fades out over a long distance. It is a little narrower for the
  // sheet's lit patches on the right and for the far streaks, but wide enough everywhere that no
  // cloud gets an outline. Cloud in the open is also thinner stuff, so that its edges stay soft
  // when seen at a low angle.
  float ramp;
  float dens;
  if (!low) {
    // Thick overhead, thin in the far field, where it is seen edge on as streaks.
    Z = vec3(cv, 0.66, mix(0.88, 0.72, far));
    ramp = mix(mix(2.4, mix(2.4, 1.5, rgt), open), 2.2, far);
    dens = mix(2.0 * mix(1.0, mix(0.6, 1.7, rgt), open), 6.0, far);
  } else {
    // Thin pale smoke under the dark part of the sheet, little of it on the left and none in
    // front of the band.
    float cl = uCloudC.w * (0.46 - 0.12 * rgt) * (1.0 - smoothstep(-0.8, 0.0, t)) * (0.25 + 0.75 * smoothstep(0.2, 0.55, x));
    // Three gray layers on the left: one in front of the band's end, a heavy one lower down and a thin one under that.
    float bar1 = kdBump((y - 0.285 - 0.1 * x) / 0.075) * smoothstep(0.26, 0.10, x);
    // Soft bank correction: the photo's heavy layer is one narrower bank that slopes down to the
    // right, and the thin layer under it is fainter, so the lit cloud behind it shows.
    float bar2 = kdBump((y - 0.515 - 0.07 * x - uCloudE.y * (0.18 * min(x, 0.32) - 0.015)) / (0.07 - 0.02 * uCloudE.y)) * smoothstep(0.44, 0.28, x);
    float bar3 = kdBump((y - 0.6 - 0.05 * x) / 0.03) * smoothstep(0.46, 0.32, x) * smoothstep(0.06, 0.16, x) * (1.0 - 0.3 * uCloudE.y);
    // Gray bodies of loose cloud hang in front of the band's lower edge on the right.
    // They are a stack of thin streaks that slope down to the right, not one slab.
    // (Correction, uCloudE.z: the photo has no dark spindles here, so the streaks are thinner cloud.)
    float bodies = kdBump((y - 0.555 - 0.2 * (x - 0.55)) / 0.07) * smoothstep(0.48, 0.53, x)
      * (0.62 + 0.38 * sin(y * 150.0 - 30.0 * x + 2.0 * sin(y * 37.0 + 5.0 * x))) * (1.0 - 0.25 * uCloudE.z);
    // Thin scraps drift across the open sky on the left, under the band.
    float scraps = smoothstep(0.38, 0.45, y) * smoothstep(0.66, 0.58, y) * smoothstep(0.56, 0.44, x)
      * (0.75 + 0.25 * sin(y * 95.0 - 9.0 * x + 1.5 * sin(y * 31.0 + 4.0 * x)));
    cl = max(cl, max(0.85 * bar1, max(max(0.94 * bar2, 0.8 * bar3), max(0.6 * bodies, 0.32 * scraps))));
    // The burning sheet right above them lights them from behind: mauve, not slate.
    under = mix(under, 0.5, bodies);
    // The far field, and a long thin bank of haze along the left horizon.
    float bank = smoothstep(0.38, 0.22, x) * kdBump((y - 0.768) / 0.016);
    cl = max(cl, max(0.7 * farCover * (1.0 - 0.8 * smoothstep(0.3, 0.6, x)), 0.9 * bank));
    // The pale clearing above the main mill is not empty: faint wisps hang in it, far thinner
    // than any cloud and rose in the light of the band above them.
    vec2 cg = vec2((x - 0.45) / 0.08, (y - 0.515) / 0.08);
    float clearing = 1.0 - smoothstep(0.25, 1.0, dot(cg, cg));
    cl = max(cl, 0.5 * clearing);
    under = mix(under, 0.9, clearing);
    Z = vec3(cl, mix(0.12, 0.03, overcast), mix(0.18, 0.16, overcast));
    ramp = mix(3.4, 1.5, clearing);
    dens = mix(mix(5.0, mix(3.6, 4.2, rgt), max(open, far)), 0.28, clearing) + 5.0 * bank;
  }
  // The sky light on the underside. Deep under the sheet: most in the middle of the frame's top.
  // It dims slowly toward the right and toward the frame's top corners, and one dark mass hangs
  // right of the middle.
  vec2 lump = vec2((x - 0.57) / 0.09, (y - 0.16) / 0.11);
  // On the right a paler stretch near the top, under it a darker belt, and the corner is darkest.
  vec2 pale = vec2((x - 0.74) / 0.1, (y - 0.1) / 0.05);
  vec2 belt = vec2((x - 0.8) / 0.16, (y - 0.22) / 0.07);
  vec2 corner = vec2((x - 1.0) / 0.12, y / 0.08);
  float skyDeep = (0.62 + 0.75 * smoothstep(0.05, 0.4, x) - 0.4 * smoothstep(0.35, 0.95, x) - 0.4 * smoothstep(0.75, 1.0, x) * smoothstep(0.3, 0.05, y)
    - 0.5 * smoothstep(0.18, 0.0, y) * smoothstep(0.1, 0.3, x) * smoothstep(0.7, 0.5, x) + 0.25 * smoothstep(0.8, 1.0, x) * smoothstep(0.1, 0.25, y))
    * (1.0 - 0.4 * exp(-dot(lump, lump))) * (1.0 + 0.25 * exp(-dot(pale, pale)) - 0.45 * exp(-dot(belt, belt)) - 0.3 * exp(-dot(corner, corner)));
  // Near the band, and over the band itself, where little of it is left.
  float skyBand = 0.75 + 0.75 * kdBump((x - 0.42) / 0.2);
  float overBand = 1.0 - (0.8 + 0.1 * rgt - 0.6 * smoothstep(0.65, 0.9, x) * smoothstep(0.5, 0.0, t)) * smoothstep(-0.6, 0.05, t) + 0.5 * smoothstep(0.3, 0.05, x) * smoothstep(0.2, 0.6, t)
    + 0.9 * smoothstep(0.3, 0.06, x) * smoothstep(-0.3, 0.1, t) * smoothstep(1.2, 0.6, t);
  // The far cloud right of the glow is salmon and pink, not orange: it gets a little less of the
  // sun, and its upper streaks some of the sky's cool light.
  float salmon = far * smoothstep(0.58, 0.72, x);
  reach *= 1.0 - salmon * (0.1 + 0.1 * smoothstep(0.64, 0.69, y));
  float skyUnder = overBand * mix(skyBand, skyDeep, smoothstep(-0.4, -0.9, t)) * (1.0 - 0.33 * leftEnd * smoothstep(0.22, 0.07, x) * smoothstep(0.03, 0.09, y))
    + 0.9 * salmon * smoothstep(0.59, 0.63, y) * smoothstep(0.69, 0.64, y);
  // Band correction, second part: the caps take the sky's slate light instead of the sun's, and
  // right of the middle the band's upper edge and the deck right above it are dusty rose, not
  // deep red: the sky light reaches further down toward the band there.
  float dusty = smoothstep(0.52, 0.64, x) * (1.0 - 0.85 * smoothstep(0.68, 0.8, x)) * smoothstep(-0.52, -0.32, t) * smoothstep(0.25, -0.1, t);
  skyUnder += uCloudD.w * (0.25 * caps + 0.7 * dusty);
  sky = vec4(open, far, low ? under : reach, skyUnder);
  // The cloud's build changes over the same stretch: round billows deep under the sheet, long
  // fibrous masses along the band (see kdCloudDensity).
  E = vec3(1.0 - smoothstep(-0.85, 0.6, t), ramp, dens);
  // The soft bank starts below the band's lower edge: softened, that edge read as "cottony" in cycle 9.
  tune = vec3(calm, ember, uCloudE.y * smoothstep(0.42, 0.32, x) * smoothstep(0.45, 0.49, y) * smoothstep(0.66, 0.62, y));
}

// Density at p (km) whose altitude is alt (km), dist km from the camera. The two finest sizes
// are left out far away and in the cheap build.
// shape (out): x = the share of the sky's light that gets down to the sample through the cloud above it,
// y = height inside its deck, 0 at the base and 1 at the top,
// w = the relief: above zero where the cloud a short way toward the sun hangs lower than the cloud
// here and shades it, below zero where the sample stands proud and faces the sun,
// z = the same from the small sizes mostly, for the soft light of the sky.
// sky (out): see kdLayout. ember (out): kdLayout's tune.y.
float kdCloudDensity(vec3 p, float alt, float dist, out vec4 shape, out vec4 sky, out float ember) {
  shape = vec4(1.0, 0.0, 0.0, 0.0);
  sky = vec4(1.0, 0.0, 0.0, 1.0);
  ember = 0.0;
  float f = (alt - uCloudA.x) / uCloudA.y;
  if (f <= 0.0 || f >= KD_VEIL.y || (f > KD_LOW_TOP && f < KD_VEIL.x)) return 0.0;
  bool low = f < 0.5;
  // Motion. The cloud's own texture travels with the wind, the high sheet faster than the loose cloud
  // under it. The coverage map and the light do not travel: they belong to places in the sky (see fr
  // below). So cloud that drifts toward the horizon passes from the dark deck into the burning band,
  // frays into scraps under it and ends as thin bright streaks over the glow, and the picture as a
  // whole stays where it is.
  vec2 w = p.xz - (low ? uCloudF.xy : uCloudC.xy);
  float fq = uCloudB.x;
  float detail = uCloudB.y;
  // Masses. One lookup serves both decks, each reads its own channel.
  vec2 r = vec2(dot(w, KD_ROLL), dot(w, KD_ROLL_X));
  vec3 pb = vec3(r.x * 0.042, alt * 0.075 + 0.37 + uCloudC.z * 0.3, r.y * 0.075) * fq;
  vec4 big = texture(tCloudNoise, pb);
  // Each deck is placed in the frame as if it were flat, at the height of its underside, by where
  // the sample really is, not by where its texture came from. The masses push that place around,
  // so no edge of the map stays straight, and as they travel every edge moves and changes with
  // them. Toward the horizon, where a kilometer of cloud is a sliver of the frame, less and less.
  vec2 fr = kdFrame(p.xz, uCloudA.x + (low ? 0.14 : 0.72) * uCloudA.y);
  fr += (big.ab - 0.5) * vec2(0.11, 0.13) * (clamp((0.68 - fr.y) * 3.0, 0.0, 1.0) * detail);
  vec3 Z;
  vec3 E;
  vec3 tune;
  kdLayout(fr, low, Z, E, sky, tune);
  ember = tune.y;
  float cov = clamp(Z.x + uCloudA.z, 0.0, 1.2);
  if (cov <= 0.002) return 0.0;

  // Patches of the loose cloud, and the sheet's far streaks, float at different heights, so that they overlap as layers.
  float base = Z.y + (low ? (big.b - 0.5) * 0.15 * sky.x : clamp(big.b * 1.6 - 0.3, 0.0, 1.0) * 0.18 * sky.y);
  float hn = (f - base) / (Z.z - Z.y);
  if (hn <= 0.0 || hn >= 1.0) return 0.0;
  // Both decks thin out gradually toward their base and their top; the loose cloud is densest
  // near its base, the sheet in its middle.
  float prof = low ? smoothstep(0.0, 0.25, hn) * smoothstep(1.0, 0.25, hn) : smoothstep(0.0, 0.4, hn) * smoothstep(1.0, 0.6, hn);
  // Each noise has a mean of 0.5 and their sum stays within about 0.4 of it: coverage 0..1 slides
  // the start of the ramp across that range.
  float thr0 = mix(0.875, 0.125, cov);
  // The ramp's width in noise units. On the bank at the left it is twice as wide, around
  // the same middle, so the ramp starts earlier there.
  float rampW = max(uCloudB.z * E.y, 0.02);
  float thr = thr0 + (1.0 - prof) * 0.45 - 0.5 * rampW * tune.z;
  rampW *= 1.0 + tune.z;
  // Low clouds right of the glow (correction): their small marbling is toned down, in the shape
  // and in the light, and their rims fade out over a wider ramp, so the orange scraps read as soft
  // cloud and not as a pattern of blobs.
  float fine3 = uCloudE.z * smoothstep(0.52, 0.6, fr.x) * smoothstep(0.9, 0.8, fr.x) * smoothstep(0.41, 0.46, fr.y) * smoothstep(0.66, 0.6, fr.y);
  thr -= 0.4 * rampW * fine3;
  rampW *= 1.0 + fine3;
  // How much each size counts. The long masses count fully along the band and in the far field
  // and less than half deep under the sheet, where the round billows take over. Out in the open
  // the billows tear the loose layers into rags and fray the sheet's edge, and the mottle counts
  // more as well. Far away the masses show most, as level streaks.
  float wB = mix(low ? 1.0 - 0.3 * sky.x : mix(1.0, 1.2, sky.y), 0.6, E.x);
  float wM = mix(low ? mix(0.7, 1.0, sky.x) : mix(0.5, 0.8, max(sky.x, 0.4 * sky.y)), 1.0, E.x) * (1.0 - 0.75 * smoothstep(16.0, 40.0, dist)) * detail;
  float wF = (0.24 + 0.12 * sky.x) * (1.0 - 0.7 * tune.z) * (1.0 - 0.6 * fine3) * detail;
  float wG = 0.1 * (1.0 - 0.8 * tune.z) * (1.0 - 0.8 * fine3) * detail;
  float mass = low ? big.r : big.g;
  float n = 0.5 + (mass - 0.5) * wB;
  // Far streaks of the sheet are thin all through: a dip in the noise thins them, but does not
  // punch a round hole, which from the ground would look like an eye.
  if (!low) n = max(n, 0.43 * sky.y);
  float nMass = n;
  // Along the band, where the sheet is whole, a deep dip in the noise may thin the sheet but not
  // open it: a pinhole of pale sky in the burning cloud reads as a white fleck.
  // The heavy layer of the soft bank at the left is kept whole in the same way, so it is one
  // dusky body and not a stack of thin streaks.
  float whole = low ? 0.42 * tune.z * smoothstep(0.6, 0.85, cov) : 0.3 * smoothstep(0.85, 1.0, cov) * smoothstep(0.95, 0.6, E.x);
  if (max(n + 0.4 * (wM + wF + wG), whole) < thr) return 0.0;

  // Billows, as wide as they are long. The masses bend the lookup by up to a third of a billow's
  // own size, which tears the shapes a little without stirring them.
  vec2 q = r + (big.ba - 0.5) * (1.2 / fq);
  // Loose cloud out in the open, and all far cloud, is drawn out along the rolls: its billows and
  // its mottle are more than twice as long as wide there.
  float soft = max(sky.x, sky.y);
  float along = low ? mix(1.0, 0.42, soft) : 1.0;
  vec2 bs = vec2(0.25 * along, low ? 0.29 : 0.25);
  vec3 pm = vec3(q.x * bs.x, alt * 0.4 + (low ? 0.0 : 0.31) + uCloudC.z * 0.5, q.y * bs.y) * fq;
  vec4 mid = texture(tCloudNoise, pm);
  // Two channels, swapped from mass to mass, so that the pattern never visibly repeats.
  float swap = smoothstep(0.35, 0.65, big.a);
  float billow = mix(low ? mid.b : mid.a, low ? mid.g : mid.r, swap);
  n += (billow - 0.5) * wM;
  // Right end of the band (correction): the photo's deck runs on to the right edge as dark cloud
  // with lighter mauve patches, and the band under it is broken into brighter and darker cloud.
  // One more noise lookup, narrower than the billows across the view so that its patches come out
  // about as wide as tall in the picture: where it is high the underside takes more of
  // the sky's light and of the dull red that lingers under the sheet, which keeps the patches
  // mauve and not slate. The band gets more sun or less in patches the size of the billows,
  // from the billow channel this deck does not use for its shape.
  float rightEnd = uCloudE.w * smoothstep(0.78, 0.88, fr.x) * smoothstep(0.39, 0.45, fr.y);
  if (rightEnd > 0.0) {
    float spots = texture(tCloudNoise, vec3(pm.x * 0.5, pm.y, pm.z * 1.2) + 0.37).g;
    float pale = rightEnd * smoothstep(0.5, 0.45, fr.y) * smoothstep(0.45, 0.8, spots);
    sky.w += 0.3 * rightEnd * smoothstep(0.5, 0.45, fr.y) + 3.4 * pale;
    if (!low) sky.z *= 1.0 + pale + rightEnd * smoothstep(0.42, 0.47, fr.y) * smoothstep(0.7, 0.62, fr.y) * 0.6 * (0.22 - smoothstep(0.45, 0.75, mid.b));
  }
  float mottle = 0.5;
  float grain = 0.5;
  float near = 0.0;
  vec3 pf = vec3(0.0);
#ifndef KD_CLOUDS_CHEAP
  if (max(n + 0.4 * (wF + wG), whole) < thr) return 0.0;
  near = smoothstep(30.0, 12.0, dist);
  if (near > 0.0) {
    // Mottle, bent by the billows in the same way and turned a few degrees against them so the
    // two do not line up. Then grain, nearer still.
    vec2 q2 = q + ((low ? mid.ra : mid.gb) - 0.5) * (0.3 / fq);
    pf = vec3(q2.x * 0.95 * along + q2.y * 0.12, alt * 1.6 + uCloudC.z * 1.0, q2.y * 1.05 - q2.x * 0.1) * fq;
    vec4 e = texture(tCloudNoise, pf);
    mottle = mix(e.r, e.g, swap);
    float nearG = smoothstep(16.0, 7.0, dist);
    if (nearG > 0.0) grain = mix(0.5, texture(tCloudNoise, pf.zyx * 4.3 + 0.37).b, nearG);
  }
#endif
  n = max(n + ((mottle - 0.5) * wF + (grain - 0.5) * wG) * near, whole);
  // High overhead, above the photo's frame (which a phone held upright shows, and any tilted view),
  // the sheet is a thin veil, and a dip of one billow punched a small round hole through it: a dark
  // dot of sky that drifted along with the cloud, like an eye. There only the long masses may open
  // the sheet. The billows and the small sizes thin it, down to half the ramp, and no further.
  // Nothing inside the photo's frame is touched (its samples all lie at fr.y > -0.11).
  if (!low) n = max(n, mix(n, min(nMass, thr + 0.5 * rampW), smoothstep(-0.11, -0.17, fr.y)));
  // The ramp from clear air to full cloud starts level, so no outline can be traced. Cloud in the
  // open and far cloud start more gently still: their rims are thin veils that fade into the sky.
  float u = clamp((n - thr) / rampW, 0.0, 1.0);
  float d = u * u * (3.0 - 2.0 * u) * mix(1.0, u, soft);
  if (d < 0.001) return 0.0;

  // Relief. At each size, the same noise a short way toward the sun (1.5 km for the masses, 400 m
  // for the billows, 90 m for the mottle) minus the noise here. The step's direction swings up to
  // 50 degrees either way from mass to mass. The grain is too small to cast anything: its hollows
  // are simply darker.
  vec2 toSun = uCloudD.xy + vec2(-uCloudD.y, uCloudD.x) * ((big.b - 0.5) * 3.0);
  vec2 sr = vec2(dot(toSun, KD_ROLL), dot(toSun, KD_ROLL_X));
  vec4 bigS = texture(tCloudNoise, pb + vec3(sr.x * 0.042, 0.0, sr.y * 0.075) * 1.5);
  vec4 midS = texture(tCloudNoise, pm + vec3(sr.x * bs.x, 0.0, sr.y * bs.y) * 0.4);
  float reliefBig = ((low ? bigS.r : bigS.g) - mass) * wB;
  float relief = 0.7 * (mix(low ? midS.b : midS.a, low ? midS.g : midS.r, swap) - billow) * (1.0 + 0.4 * E.x) * (1.0 - 0.45 * fine3);
  float reliefFine = 0.0;
#ifndef KD_CLOUDS_CHEAP
  if (near > 0.0) {
    vec4 eS = texture(tCloudNoise, pf + vec3(sr.x * 0.95 * along + sr.y * 0.12, 0.0, sr.y * 1.05 - sr.x * 0.1) * 0.09);
    reliefFine = (0.32 * (1.0 - 0.7 * tune.z) * (1.0 - 0.7 * fine3) * (mix(eS.r, eS.g, swap) - mottle) + 0.25 * (1.0 - 0.8 * tune.z) * (1.0 - 0.8 * fine3) * (0.5 - grain)) * near;
    relief += reliefFine;
  }
#endif
  // Thick cloud lets little of the sky's light down to its underside, thin cloud most of it. On
  // the sheet that is what tells the dark lumps from the pale smoke between them.
  float thin = exp(-(low ? 5.0 : 6.5) * max(n - max(thr0, low ? 0.2 : 0.3), 0.0));
  // Where the map calls the sheet's underside even, thin and thick parts take nearly the same
  // light and the broad relief is flattened. The mottle and the grain keep theirs, so an even
  // deck is calm but not blank.
  float even = low ? 0.0 : tune.x;
  thin = mix(thin, 0.3, even);
  // The sun's relief. Loose cloud: the masses tell the side of a layer that faces the sun from the
  // body behind it. The sheet: the masses decide which broad parts hang in shadow (they darken far
  // more than they brighten, so where the light is strongest is the map's doing), least of all in
  // the hot core, which glows evenly. The small sizes count fully only where lit cloud meets
  // shaded cloud, as fibers along the edges of the masses, and a third inside either. Scraps of
  // the sheet that hang out in the open keep most of them: each has a lit side and a body.
  float reliefSun = KD_FIBER * relief + KD_RELIEF_BIG_LOW * reliefBig;
  if (!low) {
    float bigPart = KD_RELIEF_BIG * (1.0 - 0.5 * smoothstep(0.95, 1.2, sky.z)) * (reliefBig > 0.0 ? reliefBig : 0.4 * reliefBig);
    float level = KD_SUN_LEVEL - bigPart - 1.3 * (1.0 - sky.z);
    reliefSun = bigPart + KD_FIBER * relief * (1.0 - 0.5 * (1.0 - 0.7 * sky.x) * smoothstep(0.1, 0.3, abs(level - 0.28)));
  }
  // Deep under the sheet the sky's light comes from all around: its relief counts half.
  shape = vec4(thin, hn, ((relief + 0.6 * reliefBig) * (1.0 - even) + reliefFine * even) * detail * (1.0 - 0.5 * E.x), reliefSun * detail);
  return d * E.z * (1.0 - 0.45 * tune.z) * (1.0 - 0.3 * fine3);
}

// Sunlight arriving at p: color and strength after its path through the air, zero in the earth's shadow.
// x = strength (zero in the earth's shadow), y = amount of air the light has crossed.
vec2 kdSunPath(vec3 p, float alt) {
  // Sine of the sun's height as seen from p (the sun is higher for points nearer to it), plus the
  // bending of light near the horizon.
  float sy = uSunDir.y + dot(p.xz, uCloudD.xy) * (1.0 / KD_RE) + 0.0142;
  float lo = min(sy, 0.0);
  float ht = alt - 0.5 * KD_RE * lo * lo; // height above the terminator, km
  float gate = smoothstep(-0.30, 0.20, ht);
  float air = (5.6 * exp(-ht / 1.4) + 2.0 * exp(-max(ht, -0.3) / 0.3)) / (1.0 + max(sy, 0.0) * 40.0);
  return vec2(gate * uCloudB.w, air);
}
const vec3 KD_REDDEN = vec3(0.3, 1.2, 2.2);
// The sun's color after crossing amount "air" of atmosphere. A little blue sky light is mixed into
// the deep red, which turns scarlet into crimson.
vec3 kdSunColor(vec2 ga, float airScale) {
  vec3 c = uSunColor * ga.x * exp(-KD_REDDEN * (ga.y * airScale));
  c.b += 0.012 * c.r;
  return c;
}
vec3 kdCloudSun(vec3 p, float alt) {
  return kdSunColor(kdSunPath(p, alt), 1.0);
}

// Distance along a ray that climbs at rdy to the height h above its start (k: the earth's curve).
float kdShell(float h, float rdy, float k) {
  return 2.0 * h / (rdy + sqrt(max(rdy * rdy + 4.0 * k * h, 0.0)));
}

float kdHG(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5);
}

// Marches the cloud slab from ro (km) along rd. Returns the light added by the clouds in rgb and
// the share of the clear sky that still shows through in a: sky * a + rgb is the final color.
vec4 kdMarchClouds(vec3 ro, vec3 rd, float jitter, int steps) {
  vec3 col = vec3(0.0);
  float trans = 1.0;
  float cover = 0.0;
  if (rd.y < -0.003) return vec4(0.0, 0.0, 0.0, 1.0);
  float y0 = max(ro.y, 0.0);
  float k = (1.0 - rd.y * rd.y) * (0.5 / KD_RE);
  float bot = uCloudA.x - y0;
  // Where the ray enters and leaves the loose cloud's shell (x, y) and the sheet's (z, w).
  vec4 tt = min(vec4(kdShell(bot, rd.y, k), kdShell(bot + KD_LOW_TOP * uCloudA.y, rd.y, k),
    kdShell(bot + KD_VEIL.x * uCloudA.y, rd.y, k), kdShell(bot + KD_VEIL.y * uCloudA.y, rd.y, k)), 190.0);
  int perDeck = steps / 2;
  float cs = dot(rd, uSunDir);
  // Phase functions, scaled so that even scattering is 1.
  float ph2 = kdHG(cs, 0.3);
  float ph3 = kdHG(cs, 0.15);
  float forward = smoothstep(0.955, 0.99, cs);
  // Sky light. Under the sheet: dim slate blue from the dark sky. In the open: the mauve
  // of the bright pink and orange sky all around.
  vec3 ambShade = uSkyZenith * vec3(2.8, 3.0, 2.5);
  vec3 ambOpen = uSkyZenith * 0.5 + uSkyMid * 0.25 + uSkyHorizon * 0.15;
  // Warm light from the glow at the horizon, on the edges and undersides that face it.
  vec3 ambGlow = uSkyHorizon * 0.45 + uGlowColor * 0.1;
  float veilAlt = uCloudA.x + 0.77 * uCloudA.y;
  float fogK = uCloudD.z;
  if (bot > 0.0) {
    for (int i = 0; i < 2 * perDeck; i++) {
      bool second = i >= perDeck;
      float ta = second ? tt.z : tt.x;
      float dt = ((second ? tt.w : tt.y) - ta) / float(perDeck);
      float t = ta + (float(second ? i - perDeck : i) + jitter) * dt;
      vec3 p = ro + rd * t;
      float alt = y0 + rd.y * t + k * t * t;
      vec4 shape;
      vec4 sky;
      float ember;
      float d = kdCloudDensity(p, alt, t, shape, sky, ember);
      if (d > 0.003) {
        vec2 ga = kdSunPath(p, alt);
        float sheet = second ? 1.0 : 0.0;
        float under = sky.z * (1.0 - sheet);
        float open = sky.x * (1.0 - 0.8 * min(under, 1.0));
        // How much sun the sample gets, 0..1: most where its relief faces the sun, none in the
        // lee of a lump. On the sheet less and less of it gets in the deeper under the sheet, so
        // that far in only the proudest lumps still catch a glint. Loose cloud is lit where it
        // is thin and dark in its thick middle.
        float sun = clamp(KD_SUN_LEVEL - shape.w - (second ? 1.3 * (1.0 - sky.z) : 0.75 * (1.0 - shape.x) - 0.1), 0.0, 1.0);
        // Far loose cloud is seen against the light, from its shaded side.
        float lit = second ? 1.0 : smoothstep(0.3, 0.8, sky.x) * (1.0 - 0.75 * sky.y);
        // Sky light, a little stronger on the side of each lump that faces the bright horizon.
        // Deep under the sheet thin cloud is paler than thick cloud, and the sheet's own lumps are
        // darkest. In the open the tops are bright.
        float facing = clamp(1.0 - shape.z, 0.6, 1.5);
        float pale = shape.x * smoothstep(0.09, 0.02, sky.x);
        vec3 shade = ambShade * ((second ? 0.24 + 0.72 * pale : 0.32 + 0.45 * pale) * sky.w);
        vec3 clear = ambOpen * ((0.42 + 0.58 * shape.y * shape.y) * (0.55 + 1.2 * shape.x));
        // Near the band the loose cloud glows in the red light that gets under the sheet.
        // It reaches the side of a layer that faces the sun far more than the body behind it.
        vec3 light = (mix(shade, clear, smoothstep(0.1, 1.0, open) * (1.0 - sheet)) + ambOpen * (0.08 * sheet * min(sky.w, 1.0)) + kdCloudSun(p, veilAlt) * (0.8 * under * (0.4 + 1.2 * sun))) * facing;
        if (lit * ga.x > 0.004) {
          // The more sun, the less reddened the light: the proudest lumps burn yellow and
          // orange, level cloud scarlet, and the lee of a lump keeps only the dim crimson that
          // has bounced around inside the sheet. That last light dies out more slowly under
          // the sheet than the sun itself, as a dull red far in, strongest where the sheet is thin.
          // Scraps of the sheet out in the open hold half of it. Loose cloud has none: the body of
          // a layer keeps to the sky's mauve gray and only its sunward side and underside burn.
          // The hottest light has lost its blue.
          // The deck's far left end holds an even glow of that dull red.
          float amount = second ? mix(0.32 * (pow(sky.z, 0.5) + 0.5 * ember) * (0.7 + 0.6 * shape.x) * (1.0 - 0.5 * sky.x), 0.48, sun) : 0.48 * smoothstep(0.0, 0.7, sun);
          light += kdSunColor(ga, mix(1.25, 0.32, sun * sqrt(sun))) * vec3(1.0, 1.0, 1.0 - 0.5 * sun) * (lit * mix(ph3, ph2, sun) * amount);
          light += ambGlow * (open * lit * (1.0 - 0.7 * sheet) * sun * sun);
        }
        // Far cloud near the sun's bearing is seen through the thickest, most reddened air:
        // it keeps its red and loses its blue, so it stands orange against the pale glow.
        // Its thick parts are seen from their shaded side; its thin rims let the glow through.
        // Every far layer is brightest along its base and grayer toward its top.
        light *= 1.0 + sky.y * (0.3 - 0.65 * shape.y);
        light = light * mix(vec3(1.0), vec3(1.0, 0.8, 0.45) * (0.55 + 0.45 * shape.x), sky.y * forward) + uGlowColor * (0.3 * sky.y * forward * shape.x);
        float a = 1.0 - exp(-d * uCloudA.w * dt);
        float fog = exp(-t * fogK);
        col += light * (trans * a * fog);
        cover += trans * a * fog;
        trans *= 1.0 - a;
        if (trans < 0.012) break;
      }
    }
  }
  return vec4(col, 1.0 - cover);
}
`;var yt=8,vo=32,wo=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,bt=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,St=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,xo=`
#include <kd_shared_pars>
${Ke}
${St}
uniform mat3 uCamBasis;   // camera right, up, back in world space
uniform vec4 uProjInv;    // 1 / P[0][0], 1 / P[1][1], P[2][0], P[2][1]
uniform vec3 uCamPosKm;
uniform vec2 uBufRes;     // size of the full cloud buffer
uniform vec3 uPixel;      // x: buffer pixels per march pixel, yz: position of the sample inside that cell
uniform float uSeq;       // per-frame offset for the ray jitter
uniform int uSteps;       // ray steps
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 ndc = (cell * uPixel.x + uPixel.yz) / uBufRes * 2.0 - 1.0;
  vec3 vd = vec3((ndc.x + uProjInv.z) * uProjInv.x, (ndc.y + uProjInv.w) * uProjInv.y, -1.0);
  vec3 rd = normalize(uCamBasis * vd);
  gl_FragColor = kdMarchClouds(uCamPosKm, rd, fract(kdIGN(cell) + uSeq), uSteps);
}`,yo=`
uniform sampler2D tMarch;
uniform sampler2D tHistory;
uniform vec2 uBufRes;
uniform vec2 uMarchRes;
uniform vec3 uPixel;      // x: buffer pixels per march pixel, yz: which pixel of each cell was marched
uniform vec3 uBlend;      // x: weight of a fresh sample, y: weight of the upsampled march elsewhere, z: 1 = nothing moved
uniform mat3 uCamBasis;
uniform vec4 uProjInv;
uniform mat4 uPrevVP;
uniform vec3 uTravel;     // xy: how far the sheet's cloud traveled since the last frame (km, world x and z), z: the sheet's height (km)
// A sharp (Catmull-Rom) lookup of the history. The history is looked up between its pixels on every
// frame in which camera or cloud moves, and plain bilinear lookups, repeated, blur it away. The result
// is held within the four nearest pixels, so the sharp filter cannot ring.
vec4 kdHistory(vec2 uv) {
  vec2 p = uv * uBufRes;
  vec2 c = floor(p - 0.5) + 0.5;
  vec2 f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / uBufRes;
  vec2 t3 = (c + 2.0) / uBufRes;
  vec2 t12 = (c + w2 / w12) / uBufRes;
  vec4 r = (texture2D(tHistory, vec2(t0.x, t0.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t0.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t0.y)) * w3.x) * w0.y
    + (texture2D(tHistory, vec2(t0.x, t12.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t12.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t12.y)) * w3.x) * w12.y
    + (texture2D(tHistory, vec2(t0.x, t3.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t3.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t3.y)) * w3.x) * w3.y;
  ivec2 top = ivec2(uBufRes) - 1;
  ivec2 lo = clamp(ivec2(c), ivec2(0), top);
  ivec2 hi = min(lo + 1, top);
  vec4 a = texelFetch(tHistory, lo, 0);
  vec4 b = texelFetch(tHistory, ivec2(hi.x, lo.y), 0);
  vec4 d = texelFetch(tHistory, ivec2(lo.x, hi.y), 0);
  vec4 e = texelFetch(tHistory, hi, 0);
  return clamp(r, min(min(a, b), min(d, e)), max(max(a, b), max(d, e)));
}
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec4 hist;
  float valid = 1.0;
  if (uBlend.z > 0.5) {
    hist = texelFetch(tHistory, ivec2(cell), 0);
  } else {
    // Clouds are kilometers away, so the camera's own position does not matter. But the cloud seen
    // along this ray stood a little upwind one frame ago: follow it there, taking the sheet's
    // underside on the round earth as its height. Without this, the average over many frames
    // draws every moving cloud out along the wind. (The loose cloud under the sheet is lower and
    // slower by about the same ratio, so it crosses the picture at nearly the same rate.)
    vec2 ndc = gl_FragCoord.xy / uBufRes * 2.0 - 1.0;
    vec3 rd = normalize(uCamBasis * vec3((ndc.x + uProjInv.z) * uProjInv.x, (ndc.y + uProjInv.w) * uProjInv.y, -1.0));
    float y = max(rd.y, 0.0);
    float far = 6371.0 * (sqrt(y * y + uTravel.z / 3185.5) - y);
    vec4 c = uPrevVP * vec4(rd * far - vec3(uTravel.x, 0.0, uTravel.y), 0.0);
    vec2 uv = c.xy / max(c.w, 1e-5) * 0.5 + 0.5;
    valid = (c.w > 0.0 && uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) ? 1.0 : 0.0;
    hist = kdHistory(clamp(uv, 0.0, 1.0));
  }
  vec2 rel = cell - uPixel.yz;
  bool mine = uPixel.x < 1.5 || (mod(rel.x, uPixel.x) < 0.5 && mod(rel.y, uPixel.x) < 0.5);
  vec4 cur = texture2D(tMarch, ((rel) / uPixel.x + 0.5) / uMarchRes);
  float a = mix(1.0, mine ? uBlend.x : uBlend.y, valid);
  gl_FragColor = mix(hist, cur, a);
}`,bo=`
// Smooth (B-spline) bicubic lookup with four bilinear taps: no blocks, no ringing.
vec4 kdBicubic(sampler2D tex, vec2 uv, vec2 res) {
  vec2 st = uv * res - 0.5;
  vec2 f = fract(st);
  vec2 i = st - f;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / res;
  vec2 h1 = (i + 1.5 + w3 / g1) / res;
  return (texture2D(tex, vec2(h0.x, h0.y)) * g0.x + texture2D(tex, vec2(h1.x, h0.y)) * g1.x) * g0.y
       + (texture2D(tex, vec2(h0.x, h1.y)) * g0.x + texture2D(tex, vec2(h1.x, h1.y)) * g1.x) * g1.y;
}`,ko=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${bo}
uniform sampler2D tClouds;
uniform vec3 uCloudTex;   // xy: cloud buffer size, z: 1 when there are clouds to draw
uniform mat4 uMainVP;     // the main camera's view-projection
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col = kdAtmosphere(d);
  // The sun's disc and a tight halo, only once the slider lifts it over the horizon.
  float sd = dot(d, uSunDir);
  float up = smoothstep(-0.012, 0.004, uSunDir.y) * step(0.0, d.y);
  col += uSunColor * up * (60.0 * smoothstep(0.999955, 0.99998, sd) + 0.9 * pow(max(sd, 0.0), 900.0) + 0.12 * pow(max(sd, 0.0), 60.0));
  if (uCloudTex.z > 0.5) {
    // Any camera: find this direction in the main camera's cloud buffer.
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 uv = c.xy / c.w * 0.5 + 0.5;
      vec2 o = max(-uv, uv - 1.0);
      float outside = max(max(o.x, o.y), 0.0);
      if (outside < 0.1) {
        vec2 hp = 0.5 / uCloudTex.xy;
        vec4 cl = kdBicubic(tClouds, clamp(uv, hp, 1.0 - hp), uCloudTex.xy);
        float fade = 1.0 - smoothstep(0.0, 0.1, outside);
        col = mix(col, col * cl.a + cl.rgb, fade);
      }
    }
  }
  gl_FragColor = vec4(col, 1.0);
}`,So=t=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${t?Ke:""}
${St}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col = kdAtmosphere(d);
  ${t?`
  if (d.y > 0.0) {
    float j = kdIGN(floor(gl_FragCoord.xy));
    vec4 c = kdMarchClouds(vec3(0.0, 0.003, 0.0), d, j, 14);
    col = col * c.a + c.rgb;
  }`:""}
  // In the environment map the lower half is dark ground, not sky.
  col = mix(col, vec3(0.012, 0.010, 0.008), smoothstep(0.0, -0.12, d.y));
  gl_FragColor = vec4(col, 1.0);
}`;function kt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}async function Co(t){let{THREE:e,scene:a,renderer:o,uniforms:r,params:i}=t,C=t.options.clouds!=="0",y={tCloudNoise:{value:null},uCloudA:{value:new e.Vector4(1.8,2.4,0,5)},uCloudB:{value:new e.Vector4(1,1,.1,1)},uCloudC:{value:new e.Vector4(0,0,0,1)},uCloudD:{value:new e.Vector4(0,-1,.014,0)},uCloudE:{value:new e.Vector4(0,0,0,0)},uCloudF:{value:new e.Vector4(0,0,0,0)},uCloudG:{value:new e.Vector4(1,1,0,0)}},d=5,k=()=>{t.envDirty=!0},T=l=>i.define({tab:"Sky",group:"Clouds",...l});T({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:l=>(y.uCloudA.value.z=(l-.5)*2,k())}),T({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:l=>(y.uCloudA.value.w=d*l,k())}),T({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:l=>(y.uCloudB.value.x=1/l,k())}),T({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:l=>y.uCloudB.value.y=l}),T({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:l=>(y.uCloudB.value.z=l,k())}),T({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:l=>(y.uCloudA.value.x=l/1e3,k())}),T({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:l=>(y.uCloudA.value.y=l/1e3,k())}),T({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:l=>(y.uCloudG.value.set(1+5*l,1+Math.min(1,l/.15),0,0),k())}),T({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:l=>(y.uCloudC.value.w=l,k())}),T({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),T({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),T({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let c=l=>i.define({tab:"Quality",order:20,group:"Clouds",...l});c({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:t.quality.cloudSteps,onChange:l=>t.leveling()||(t.quality.cloudSteps=l)}),c({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:t.quality.cloudScale,onChange:l=>t.leveling()||(t.quality.cloudScale=l,z())});let m={2:"a quarter",4:"a sixteenth"};c({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:m[t.quality.cloudCell]||m[2],options:Object.values(m),onChange:l=>t.leveling()||(t.quality.cloudCell=l===m[4]?4:2)}),c({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:t.quality.cloudEvery||1,onChange:l=>t.leveling()||(t.quality.cloudEvery=l)}),T({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:l=>(y.uCloudE.value.x=l,k())}),T({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:l=>(y.uCloudD.value.w=l,k())}),T({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:l=>(y.uCloudE.value.y=l,k())}),T({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:l=>(y.uCloudE.value.z=l,k())}),T({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:l=>(y.uCloudE.value.w=l,k())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:l=>(y.uCloudB.value.w=l,k())});let x=null;if(C){let l=xt(t.rng("cloud-noise"),64);x=new e.Data3DTexture(l.data,l.size,l.size,l.size),x.format=e.RGBAFormat,x.type=e.UnsignedByteType,x.minFilter=x.magFilter=e.LinearFilter,x.wrapS=x.wrapT=x.wrapR=e.RepeatWrapping,x.unpackAlignment=1,x.needsUpdate=!0,y.tCloudNoise.value=x}let S=new e.PlaneGeometry(2,2),n=new e.Mesh(S,null);n.frustumCulled=!1;let u=new e.Scene;u.add(n);let h=new e.OrthographicCamera(-1,1,1,-1,0,1),H=(l,O)=>new e.ShaderMaterial({vertexShader:wo,fragmentShader:l,uniforms:O,depthTest:!1,depthWrite:!1}),w={uCamBasis:{value:new e.Matrix3},uProjInv:{value:new e.Vector4(1,1,0,0)},uBufRes:{value:new e.Vector2(8,8)},uPixel:{value:new e.Vector3(1,.5,.5)}},E=null,Z=null;C&&(E=H(xo,{...r,...y,...w,uPixel:{value:new e.Vector3(1,.5,.5)},uCamPosKm:{value:new e.Vector3},uSeq:{value:0},uSteps:{value:48}}),Z=H(yo,{...w,uPixel:{value:new e.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new e.Vector2(8,8)},uBlend:{value:new e.Vector3(1,1,1)},uPrevVP:{value:new e.Matrix4},uTravel:{value:new e.Vector3(0,0,3.5)}}));let p={type:e.HalfFloatType,format:e.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1},f=0,F=0,B=null,g=null,A=[null,null],D=0,q=!1;function z(){let l=Math.max(8,Math.round(t.size.width*t.quality.cloudScale)),O=Math.max(8,Math.round(t.size.height*t.quality.cloudScale));if(!(l===f&&O===F)){f=l,F=O;for(let te of[B,g,A[0],A[1]])te&&te.dispose();B=null,g=null,A=[new e.WebGLRenderTarget(l,O,p),new e.WebGLRenderTarget(l,O,p)];for(let te of A)te.texture.wrapS=te.texture.wrapT=e.ClampToEdgeWrapping;q=!1,w.uBufRes.value.set(l,O),ae.uniforms.uCloudTex.value.set(l,O,0)}}let ae=new e.ShaderMaterial({uniforms:{...r,tClouds:{value:null},uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:{value:new e.Matrix4}},vertexShader:bt,fragmentShader:ko,depthTest:!0,depthWrite:!1,side:e.DoubleSide}),Q=new e.Mesh(S,ae);Q.frustumCulled=!1,Q.renderOrder=1e3,Q.name="sky",a.add(Q);let R=new e.ShaderMaterial({uniforms:{...r,...y},vertexShader:bt,fragmentShader:So(C),depthTest:!1,depthWrite:!1,side:e.DoubleSide}),P=new e.Scene,_=new e.Mesh(S,R);_.frustumCulled=!1,P.add(_);let I=new e.WebGLCubeRenderTarget(64,{type:e.HalfFloatType}),j=new e.CubeCamera(.1,10,I),V=new e.PMREMGenerator(o),$=null,le=new e.CubeTexture;le.isPMREMTexture=!0,le.mipmaps=[256,128,64,32,16,8].map(l=>({width:l,height:l})),a.environment=le;let ne=-10,W=null;function ie(){let l=t.pass;t.pass="environment",j.update(o,P),t.pass=l,$=V.fromCubemap(I.texture,$),a.environment=$.texture,t.envDirty=!1,t.envEpoch++,W=r.uTime.value}let G=Math.PI/180,M=new e.Matrix4,L=new e.Matrix4,v=new e.Matrix4,U=new e.Matrix4,K=new e.Vector3,ue=-1,ee=null,re=0,de=0,s=0,b={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let l=0;l<16;l++){let[O,te]=b[2][l%4],[ye,Se]=b[2][l>>2];b[4].push([2*O+ye,2*te+Se])}function X(l){let O=r.uWindDir.value,te=r.uWindSpeed.value/3*l/1e3,ye=i.get("clouds.drift")*te,Se=i.get("clouds.lowDrift")*te;y.uCloudC.value.x=O.x*ye,y.uCloudC.value.y=O.y*ye,y.uCloudF.value.x=O.x*Se,y.uCloudF.value.y=O.y*Se,y.uCloudC.value.z=l*.001*i.get("clouds.evolve");let me=r.uSunDir.value,be=Math.hypot(me.x,me.z)||1;y.uCloudD.value.x=me.x/be,y.uCloudD.value.y=me.z/be,y.uCloudD.value.z=1/70*(.35+.65*(r.uHaze.value.x/t.CONFIG.ATMOSPHERE.hazeDensity))}function he(l){let O=l.matrixWorld.elements;w.uCamBasis.value.set(O[0],O[4],O[8],O[1],O[5],O[9],O[2],O[6],O[10]);let te=l.projectionMatrix.elements;w.uProjInv.value.set(1/te[0],1/te[5],te[8],te[9]),E.uniforms.uCamPosKm.value.setFromMatrixPosition(l.matrixWorld).multiplyScalar(.001)}function ce(l,O){n.material=l,o.setRenderTarget(O),o.render(u,h)}function ve(l,O,te,ye,Se){let me;if(l===1)B||(B=new e.WebGLRenderTarget(f,F,p)),me=B;else{let et=Math.ceil(f/l);g&&g.width!==et&&(g.dispose(),g=null),g||(g=new e.WebGLRenderTarget(et,Math.ceil(F/l),p)),me=g}let be=l===1?[0,0]:b[l][O%(l*l)],qe=kt(O%64+1,2),Ee=kt(O%64+1,3);E.uniforms.uPixel.value.set(l,be[0]+qe,be[1]+Ee),E.uniforms.uSeq.value=O*.61803398875%1,E.uniforms.uSteps.value=Math.round(t.quality.cloudSteps),ce(E,me);let Re=A[D],Be=A[1-D],He=Z.uniforms;He.tMarch.value=me.texture,He.tHistory.value=Re.texture,He.uMarchRes.value.set(me.width,me.height),He.uPixel.value.set(l,be[0],be[1]),He.uBlend.value.set(te,ye,Se?1:0),He.uPrevVP.value.copy(L),ce(Z,Be),D=1-D,q=!0,ae.uniforms.tClouds.value=Be.texture,ae.uniforms.uCloudTex.value.z=1}function fe(){let l=t.camera,O=r.uTime.value;z(),X(O);let te=Math.round(t.quality.cloudEvery||1);if(te>1&&!t.isShot&&q&&t.accumEpoch===ue&&ee!==null&&O!==ee&&t.frame%te!==te-1)return;he(l),M.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),ae.uniforms.uMainVP.value.copy(M);let ye=t.accumEpoch!==ue||!q,Se=!v.equals(l.matrixWorld)||!U.equals(l.projectionMatrix)||O!==ee,me=ee===null?0:O-ee,be=i.get("clouds.drift")*(r.uWindSpeed.value/3)*me/1e3;Z.uniforms.uTravel.value.set(r.uWindDir.value.x*be,r.uWindDir.value.y*be,y.uCloudA.value.x+.72*y.uCloudA.value.y),ue=t.accumEpoch,ee=O,v.copy(l.matrixWorld),U.copy(l.projectionMatrix);let qe=o.getRenderTarget();if(t.isShot){if(ye||Se){for(let Ee=0;Ee<yt;Ee++)ve(1,Ee,1/(Ee+1),1,!0);re=yt}}else if(!ye&&!Se)re<vo&&(ve(1,re,1/(re+5),1,!0),re++);else{(ye||Math.abs(me)>.5)&&(de=0);let Ee=[1,.5,.34,.25,.12,.06][de]??0,Re=t.quality.cloudCell===4?4:2,Be=Math.max(Re===4?.2:.1,1/(1+Math.floor(de/(Re*Re))));ve(Re,s,Be,q?Ee:1,!1),s++,de++,re=0}L.copy(M),o.setRenderTarget(qe)}t.passes?.push({root:u,camera:h,mesh:n,materials:C?[E,Z]:[]},{root:P,camera:j.children[0],mesh:_,materials:[R]},{compile:()=>V.compileCubemapShader()}),z();for(let l of i.list())l.id.startsWith("clouds.")&&l.onChange&&l.onChange(l.value);return{framesToConverge:1,update(){},prerender(){C?fe():X(r.uTime.value);let l=performance.now()/1e3,O=r.uTime.value;if((W===null||(t.isShot?O!==W:Math.abs(O-W)>20))&&(t.envDirty=!0),t.envDirty&&(t.isShot||l-ne>.4)){ne=l;let te=o.getRenderTarget();ie(),o.setRenderTarget(te)}},resize(){z()},setQuality(){t.showQuality("clouds.steps",t.quality.cloudSteps),t.showQuality("quality.cloudScale",t.quality.cloudScale),t.showQuality("quality.cloudCell",m[t.quality.cloudCell]||m[2]),t.showQuality("quality.cloudEvery",t.quality.cloudEvery||1),z()},dispose(){a.remove(Q),(a.environment===le||a.environment===$?.texture)&&(a.environment=null),S.dispose(),ae.dispose(),R.dispose(),E&&E.dispose(),Z&&Z.dispose(),x&&x.dispose();for(let l of[B,g,A[0],A[1],$])l&&l.dispose();I.dispose(),V.dispose()}}}var Qe={};Oe(Qe,{create:()=>Ao});var Ct="data:image/png;base64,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";var Eo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ge=`
precision highp float;
varying vec2 vUv;
uniform float uTexel;
float hash1(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash3(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}
// Value noise that repeats after 'period' cells.
float pnoise(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash1(mod(i, period));
  float b = hash1(mod(i + vec2(1.0, 0.0), period));
  float c = hash1(mod(i + vec2(0.0, 1.0), period));
  float d = hash1(mod(i + vec2(1.0, 1.0), period));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float pfbm(vec2 p, float period) {
  return 0.57 * pnoise(p, period) + 0.29 * pnoise(p * 2.0 + 5.3, period * 2.0) + 0.14 * pnoise(p * 4.0 + 9.1, period * 4.0);
}
float height(vec2 uv);
void main() {
  float e = uTexel;
  float h = height(vUv);
  vec2 s = vec2(height(vUv + vec2(e, 0.0)) - height(vUv - vec2(e, 0.0)), height(vUv + vec2(0.0, e)) - height(vUv - vec2(0.0, e))) / (2.0 * e) * SLOPE_K;
  s = clamp(s, -1.0, 1.0);
  gl_FragColor = vec4(s * 0.5 + 0.5, h, min(dot(s, s), 1.0));
}`,zo=`
#define SLOPE_K (1.0 / 60.0)
${Ge}
float height(vec2 uv) {
  float w1 = pfbm(uv * 3.0, 3.0) - 0.5;
  float w2 = pfbm(uv * 7.0 + 3.1, 7.0) - 0.5;
  // Eighteen crests to the picture, bent by the larger noise so that they wander, fork and merge.
  float ph = uv.y * 18.0 + 5.5 * w1 + 1.6 * w2 + 0.3 * sin(6.2832 * (uv.x * 4.0 + w2));
  float s = sin(6.2832 * ph + 0.55 * sin(6.2832 * ph));
  float h = pow(0.5 + 0.5 * s, 1.3);
  // In patches the marks are fainter, where the last of the water smoothed them.
  float amp = 0.25 + 0.75 * smoothstep(0.3, 0.62, pfbm(uv * 5.0 + 7.7, 5.0)) * (0.55 + 0.45 * smoothstep(0.35, 0.6, pnoise(uv * 13.0 + 1.9, 13.0)));
  h = 0.42 + (h - 0.42) * amp;
  h += 0.07 * (pfbm(uv * 40.0, 40.0) - 0.5) + 0.03 * (hash1(floor(uv / uTexel)) - 0.5);
  return clamp(h, 0.0, 1.0);
}`,Do=`
#define SLOPE_K (1.0 / 60.0)
${Ge}
const float G = 9.0;
float height(vec2 uv) {
  vec2 g = uv * G;
  vec2 ci = floor(g);
  float h = 0.0;
  // Whole stretches of the picture are bare: casts and shells come in loose groups.
  float crowd = smoothstep(0.38, 0.6, pfbm(uv * 3.0 + 1.7, 3.0));
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = ci + vec2(float(i), float(j));
      vec2 cw = mod(c, G);
      vec3 r = hash3(cw + 3.7);
      vec3 r2 = hash3(cw + 41.3);
      float present = step(1.0 - (0.2 + 0.6 * crowd), r2.x);
      vec2 d = g - (c + 0.25 + 0.5 * r.xy);
      // A cast is a little heap of coiled sand, wider than high and never round.
      float rad = mix(0.13, 0.36, r.z * r.z);
      float turn = r2.y * 6.2832;
      d = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * d;
      d.x *= mix(0.65, 1.0, r2.z);
      float rr = length(d) / rad;
      float bump = 1.0 - smoothstep(0.0, 1.0, rr);
      bump = bump * bump * (3.0 - 2.0 * bump);
      float coil = 0.72 + 0.28 * sin(atan(d.y, d.x) * 3.0 + rr * 8.0 + r.x * 20.0);
      h = max(h, present * bump * coil * mix(0.45, 1.0, r.y));
    }
  }
  // Grit between them.
  h = h * 0.9 + 0.1 * pfbm(uv * 30.0, 30.0) * (0.4 + 0.6 * crowd);
  return clamp(h, 0.0, 1.0);
}`,Ro=`
#define SLOPE_K (1.0 / 40.0)
${Ge}
float height(vec2 uv) {
  // Short crossing wave trains, bent by noise so that no line runs straight across the picture.
  vec2 w = uv + 0.035 * vec2(pfbm(uv * 4.0, 4.0), pfbm(uv * 4.0 + 2.9, 4.0));
  float h = 0.30 * sin(6.2832 * (5.0 * w.x + 2.0 * w.y))
    + 0.24 * sin(6.2832 * (-3.0 * w.x + 7.0 * w.y) + 1.3)
    + 0.18 * sin(6.2832 * (9.0 * w.x - 4.0 * w.y) + 4.1)
    + 0.13 * sin(6.2832 * (13.0 * w.x + 6.0 * w.y) + 2.2)
    + 0.30 * (pfbm(uv * 12.0, 12.0) - 0.5);
  return clamp(0.5 + 0.45 * h, 0.0, 1.0);
}`,Ho=`
#define SLOPE_K (1.0 / 24.0)
${Ge}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`,Mo=`
#define SLOPE_K (1.0 / 40.0)
${Ge}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`,we={hummock:{frag:Ho,k:24},ripple:{frag:zo,k:60,crests:18},lumps:{frag:Do,k:60},wave:{frag:Ro,k:40},grain:{frag:Mo,k:40}};function Tt(t,e,a){let{THREE:o,renderer:r}=t,i=new o.Mesh(new o.PlaneGeometry(2,2),null);i.frustumCulled=!1;let C=new o.Scene;C.add(i);let y=new o.OrthographicCamera(-1,1,1,-1,0,1),d=r.getRenderTarget(),k={};for(let T of Object.keys(we)){let c=T==="wave"||T==="hummock"||T==="grain"?Math.min(e,256):e,m=new o.WebGLRenderTarget(c,c,{type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,anisotropy:a,colorSpace:o.NoColorSpace});m.texture.name=`waddenzee ${T}`;let x=new o.ShaderMaterial({vertexShader:Eo,fragmentShader:we[T].frag,uniforms:{uTexel:{value:1/c}},depthTest:!1,depthWrite:!1,toneMapped:!1});i.material=x,r.setRenderTarget(m),r.render(C,y),x.dispose(),k[T]=m}return r.setRenderTarget(d),i.geometry.dispose(),k.dispose=()=>{for(let T of Object.keys(we))k[T].dispose()},k}var Lo=.7,Fo=.135,zt=`
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Et={1:[[.45,1]],3:[[-.9,.27],[.2,.46],[1.3,.27]],5:[[-1.5,.1],[-.7,.24],[0,.32],[.7,.24],[1.5,.1]]},Go=`
vec4 wzCloudsSmooth(vec2 uv) {
  vec2 res = uCloudTex.xy;
  vec2 st = uv * res - 0.5;
  vec2 f = fract(st);
  vec2 i = st - f;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / res;
  vec2 h1 = (i + 1.5 + w3 / g1) / res;
  return (texture2D(tClouds, vec2(h0.x, h0.y)) * g0.x + texture2D(tClouds, vec2(h1.x, h0.y)) * g1.x) * g0.y
       + (texture2D(tClouds, vec2(h0.x, h1.y)) * g0.x + texture2D(tClouds, vec2(h1.x, h1.y)) * g1.x) * g1.y;
}`,Po=`
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;function Dt(t){let o=(Et[t.taps]||Et[1]).map(([r,i])=>`  wzFacet(slopeWet, ${r.toFixed(2)} * sigma, ${i.toFixed(2)}, V, Vh, base, gloss, 0.0, sum, wsum);`).join(`
`);return`
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${t.wind?"#include <kd_wind>":""}
uniform sampler2D tLayout;
uniform sampler2D tHummock;
uniform sampler2D tRipple;
uniform sampler2D tLumps;
uniform sampler2D tWave;
uniform sampler2D tGrain;
uniform sampler2D tClouds;   // the sky module's picture of the clouds for the main view
uniform vec3 uCloudTex;      // xy: its size, z: 1 when there are clouds to read
uniform mat4 uMainVP;        // the main camera's view-projection, as the clouds were worked out
uniform sampler2D tFlock;    // the host's birds, premultiplied display color, laid over the window
uniform mat4 uFlockVP;       // the main camera's view-projection now
uniform vec2 uFlock;         // x: 1 with birds to mirror, y: the final pass's exposure
uniform vec3 uCam0;          // the camera the scene was built with: its place
uniform vec4 uAxes;          // xy: its forward on the ground (x, z), zw: its right
uniform vec4 uRipple;        // x: width of the ripple picture (m), y: height of the marks (m), z: of the finer layer, w: how far the picture is turned (radians)
uniform vec4 uLumps;         // x: width of the lumps picture (m), y: height of a cast (m), z: how dark a cast is, w: how many (0..1)
uniform vec4 uWater;         // x: water level against the map's own (m), y: relief of the map (m), z: how high over the water sand stays wet (m), w: wetness outside the map
uniform vec4 uWave;          // x: width of the wave picture (m), y: steepness of the wind ripples, z: how strongly the low light models the sand, w: how dark soaked sand is against dry
uniform vec4 uHummock;       // x: width of the hummock picture (m), y: height of the swells (m)
uniform vec3 uSand;          // the sand's own color, dry
uniform vec2 uFleck;         // x: how many flecks stand out of the wet (0..1), y: how high (m)
uniform vec2 uFar;           // far off: x: wetter than the map says by this much, y: how strongly it breaks up into pools and bars
uniform vec4 uFilm;          // x: roughness of wet sand (slope), y: how well soaked sand mirrors, z: height of the hand-wide dimples (m), w: wrinkles of standing water too small to see (slope)
uniform vec4 uMottle;        // the sand's color: x: patchiness, y: grain, z: bits of shell; w: depth of the hollows that hold the last water (m)
uniform vec3 uGlowDir;       // toward the bright sky low over the horizon
uniform vec3 uBed;           // the light that comes back out of shallow water: its bed under the sky overhead
uniform vec2 uVeil;          // the sea haze on the horizon: x: how thick, y: how high it reaches (slope)
uniform vec3 uVeilColor;     // its color, as light
uniform vec2 uDamp;          // damp sand: x: how much it shines, y: how rough (slope)
uniform vec3 uTint;          // what water and wet sand take out of the sky they mirror
uniform float uGlints;       // how many puddles too small to draw glint on wet sand (0..1)
uniform vec3 uSkyLight;      // light of the whole sky on a level surface, over pi
varying vec3 vWorld;
varying vec3 vView;

${t.bicubic?Go:Po}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
vec3 wzSky(vec3 d, float smoothly) {
  d.y = max(d.y, 0.003);
  d = normalize(d);
  vec3 col = kdAtmosphere(d);
  if (uCloudTex.z > 0.5) {
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 hp = 0.5 / uCloudTex.xy;
      vec2 uv = clamp(c.xy / c.w * 0.5 + 0.5, hp, 1.0 - hp);
      vec4 cl;
      if (smoothly > 0.5) cl = wzCloudsSmooth(uv);
      else cl = texture2D(tClouds, uv);
      col = col * cl.a + cl.rgb;
    }
  }
  // The lowest sliver of sky is not sky: the far shore stands there with the sea haze over it
  // (see VEIL_FRAG), and the farthest water mirrors those.
  float veil = max(1.0 - d.y / uVeil.y, 0.0);
  col = mix(col, uVeilColor, uVeil.x * veil * veil);
  // Water this shallow gives the sky back a little dimmer and warmer than it is.
  return col * uTint;
}

// One set of facets of the surface: those whose slope along the line of sight differs by 'tilt' from
// the pixel's mean (toward the eye when positive). They count by how many there are (w) and by how
// much of the view they fill, which is nothing for a facet that faces away.
void wzFacet(vec2 slope, float tilt, float w, vec3 V, vec2 Vh, vec3 base, float gloss, float smoothly, inout vec3 sum, inout float wsum) {
  vec2 s = slope - Vh * tilt;
  // A facet that faces away from the eye is hidden by the one in front of it: that one is seen.
  float along = dot(s, Vh);
  if (V.y - along * length(V.xz) < 0.0) s -= Vh * (2.0 * along);
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
  float nv = max(dot(n, V), 0.0);
  float seen = w * max(V.y - dot(s, V.xz), 0.02 * V.y);
  float f = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 lit = base * (0.55 + 0.45 * n.y);
  if (gloss > 0.004) lit = mix(lit, wzSky(reflect(-V, n), smoothly), f * gloss);
  sum += seen * lit;
  wsum += seen;
}

vec3 wzLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
// Inverse of the final pass's tone curve: the scene light that comes out as y.
vec3 wzUncurve(vec3 y) {
  y = clamp(y, 0.0, 0.98);
  vec3 a = 2.51 - 2.43 * y;
  vec3 b = 0.03 - 0.59 * y;
  return (-b + sqrt(b * b + 0.56 * a * y)) / (2.0 * a);
}

void main() {
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 V = toEye / dist;
  vec2 Vh = normalize(V.xz);
  float grazing = V.y / max(length(V.xz), 1e-4); // how steeply the eye looks down on the flat (slope)

  // Where this is on the layout map (see flat.js): to the side over forward, and eye height over forward.
  vec2 rel = vWorld.xz - uCam0.xz;
  vec2 g = vec2(dot(rel, uAxes.zw), dot(rel, uAxes.xy)); // right, forward (m)
  float fwd = max(g.y, 0.01);
  vec2 luv = vec2(g.x / fwd * (0.5 / ${Lo.toFixed(3)}) + 0.5, uCam0.y / fwd / ${Fo.toFixed(4)});
  float inMap = step(0.01, g.y) * smoothstep(0.0, 0.05, luv.x) * smoothstep(1.0, 0.95, luv.x) * smoothstep(1.0, 0.93, luv.y);
  // How much ground one pixel covers along its longer side (m).
  float footprint = max(length(dFdx(vWorld.xz)), length(dFdy(vWorld.xz)));

  // The small relief. The ripple marks lie across the view, turned a little.
  float cr = cos(uRipple.w), sr = sin(uRipple.w);
  vec2 gr = vec2(cr * g.x - sr * g.y, sr * g.x + cr * g.y);
  vec2 uvA = gr / uRipple.x;
  vec2 uvB = g / uLumps.x;
  vec4 A = texture2D(tRipple, uvA);
  vec4 B = texture2D(tLumps, uvB);
  // The swells, and the same picture read at other sizes: much larger as a slow unevenness many
  // strides wide (where the marks are strong, where casts lie, a wobble in every edge of the map),
  // and much smaller, turned, as dimples a hand wide.
  vec4 Hm = texture2D(tHummock, g / uHummock.x);
  vec4 slow = texture2D(tHummock, g.yx / (uHummock.x * 7.3) + 0.31);
  float dimpleSize = uHummock.x * 0.21;
  vec4 Hd = texture2D(tHummock, vec2(g.x + g.y, g.y - g.x) / dimpleSize + 0.61);
  luv += (vec2(slow.b, Hm.b) - 0.5) * vec2(0.008, 0.012) * min(luv.y * 6.0, 1.0);
  float wet = mix(uWater.w, texture2D(tLayout, clamp(luv, 0.002, 0.998)).r, inMap);
  // Far off the flat is bars of sand between long pools, which seen this low are thin strips of
  // water stacked over each other, each a few pixels high. They are laid out in the map's own
  // space (to the side over forward, eye height over forward), where a strip keeps its size in the
  // picture, and lie fixed on the ground all the same.
  vec2 fuv = vec2(g.x / fwd, uCam0.y / fwd);
  float farK = 1.0 - smoothstep(0.01, 0.028, fuv.y);
  vec4 Hf = texture2D(tHummock, fuv * vec2(1.2, 40.0) + 0.17);
  wet = clamp(wet + farK * uFar.x, 0.0, 1.0) * (1.0 - farK * uFar.y * (1.0 - smoothstep(0.35, 0.6, Hf.b)));
  // The creek: one narrow channel that runs in from the left, where the photo has it. The map's
  // blur would smear it over the sand beside it, so it is drawn as a line, and the sand along it
  // is wet but not under water.
  float creekQ = fuv.x < -0.4686 ? mix(0.0612, 0.0904, (fuv.x + 0.4686) / -0.2358) : mix(0.0612, 0.0451, (fuv.x + 0.4686) / 0.3073);
  creekQ += (slow.b - 0.5) * 0.002 + fuv.y * (0.02 * sin(fuv.x * 43.0) + 0.012 * sin(fuv.x * 101.0 + 1.3));
  float creekWide = 0.036 * (0.25 + 1.5 * smoothstep(0.15, 0.85, Hm.b));
  float creekOff = abs(fuv.y - creekQ) / (creekWide * fuv.y);
  float creekEnd = smoothstep(-0.17, -0.23, fuv.x);
  wet = min(wet, mix(0.5, 1.0, max(smoothstep(2.5, 8.0, creekOff), 1.0 - creekEnd)));
  wet = max(wet, (1.0 - smoothstep(0.6, 1.0, creekOff)) * creekEnd * 0.95);

  // How large a pixel is on the ground against one ripple mark: marks no longer told apart leave
  // the water's edge as wide as they are high.
  float told = 1.0 - smoothstep(0.25, 1.2, footprint / (uRipple.x / ${we.ripple.crests.toFixed(1)}));

  // Marks are strongest on sand that drains last, and fade under standing water and on the high banks.
  float markAmt = (0.35 + 0.65 * smoothstep(0.08, 0.45, wet)) * (1.0 - 0.85 * smoothstep(0.6, 0.8, wet)) * (0.55 + 0.9 * slow.b);
  float hR = uRipple.y * markAmt;
  // Casts and shells lie on drained sand, thickest in patches.
  float castAmt = uLumps.w * (1.0 - smoothstep(0.35, 0.75, wet)) * (0.5 + 0.5 * smoothstep(0.2, 0.55, 1.0 - slow.b)) * (1.0 - smoothstep(14.0, 32.0, fwd));
  float hL = uLumps.y * castAmt;
  vec2 sA = (A.rg * 2.0 - 1.0) * (${we.ripple.k.toFixed(1)} * hR / uRipple.x);
  vec2 sB = (B.rg * 2.0 - 1.0) * (${we.lumps.k.toFixed(1)} * hL / uLumps.x);
  float varA = max(A.a - dot(A.rg * 2.0 - 1.0, A.rg * 2.0 - 1.0), 0.0) * pow(${we.ripple.k.toFixed(1)} * hR / uRipple.x, 2.0);
  float varB = max(B.a - dot(B.rg * 2.0 - 1.0, B.rg * 2.0 - 1.0), 0.0) * pow(${we.lumps.k.toFixed(1)} * hL / uLumps.x, 2.0);
  // The swells stand out most where the sand is neither bank nor pool: there their hollows are puddles.
  float hH = uHummock.y * (0.5 + 0.5 * smoothstep(0.05, 0.4, wet));
  vec2 sH = (Hm.rg * 2.0 - 1.0) * (${we.hummock.k.toFixed(1)} * hH / uHummock.x);
  float hD = uFilm.z * (0.5 + 0.5 * slow.a * 4.0);
  vec2 sd = (Hd.rg * 2.0 - 1.0) * (${we.hummock.k.toFixed(1)} * hD / dimpleSize);
  vec2 sD = vec2(sd.x - sd.y, sd.x + sd.y);
  // Flecks: whatever stands a finger high out of the wet (casts, shells, crests of marks) covers
  // more of the view than the ground it stands on, so far off it stays a fleck a few pixels wide
  // however far it is. They are read in the map's own space, where a cell is as large in the
  // picture at any distance, and still lie fixed on the ground.
  float fleck = max(texture2D(tLumps, fuv * vec2(17.0, 41.0)).b, 0.8 * texture2D(tLumps, fuv.yx * vec2(23.0, 8.3) + 0.37).b);
  fleck = smoothstep(0.15, 0.5, fleck) * uFleck.x * (0.35 + 0.65 * smoothstep(0.25, 0.6, slow.b)) * smoothstep(1.5, 4.0, fwd);
  // The same goes for hollows: far off, the ones a pixel can show are strides long, and seen this
  // low they are dashes. They hold the last water, and where they are dry they are darker, damp sand.
  vec4 P = texture2D(tHummock, fuv * vec2(6.0, 30.0) + 0.3);
  // And for the grit of the flat, the puddles and lumps a few pixels wide that make wet sand glitter.
  vec4 Gs = texture2D(tGrain, fuv * vec2(4.4, 8.8));
  float inPicture = smoothstep(1.0, 4.0, fwd);
  float hollow = ((P.b - 0.5) * 0.45 + (Gs.b - 0.5) * 0.8) * inPicture;
  // The map's wetness as height over the water (m). At 0.6 of it the water stands level with the
  // sand: the hollows of the small relief fill before that and its crests drown after, and a pool's
  // floor falls away a third faster.
  float over = 0.6 - wet;
  float h = (over > 0.0 ? over : 1.3 * over) * uWater.y + (Hm.b - 0.5) * hH + (Hd.b - 0.5) * hD + (A.b - 0.42) * hR + B.b * hL + fleck * uFleck.y + hollow * uMottle.w - uWater.x;
  // A second, finer layer of marks close by.
  float near = 1.0 - smoothstep(4.0, 14.0, dist);
  vec4 A2 = texture2D(tRipple, vec2(gr.y, -gr.x) / (uRipple.x * 0.31) + 0.53);
  float hF = uRipple.z * near * (0.4 + 0.6 * markAmt);
  sA += (A2.gr * vec2(-1.0, 1.0) * 2.0 - vec2(-1.0, 1.0)) * (${we.ripple.k.toFixed(1)} * hF / (uRipple.x * 0.31));
  h += (A2.b - 0.42) * hF;
  // The slopes are in the pictures' own axes: turn them to the world's (x, z).
  vec2 sG = vec2(cr * sA.x + sr * sA.y, -sr * sA.x + cr * sA.y) + 0.35 * sB + sH + sD; // right, forward
  vec2 slope = uAxes.zw * sG.x + uAxes.xy * sG.y;
  float var = varA + varB;

  // Water covers what lies below its level, to a clean edge: one pixel wide, or as wide as the
  // marks too small for this pixel are high (then part of the pixel is hollows under water).
  float aw = 1.0 * fwidth(h) + 0.5 * hR * (1.0 - told) + 0.0002;
  float water = smoothstep(0.0, 1.0, 0.5 - h / aw);
  // Where a cast lies. Higher levels also look for casts that stand between the eye and this bit
  // of sand: seen this low, a mound a finger high hides a hand's width of the sand behind it, and
  // that is most of what is seen of it.
  // Smaller clods lie between them, many more of them.
  vec4 B2 = texture2D(tLumps, g.yx / (uLumps.x * 0.37) + 0.41);
  float castSeen = max(smoothstep(0.12, 0.4, B.b), 0.85 * smoothstep(0.2, 0.5, B2.b));
${t.stand?`
  if (hL > 0.001) {
    vec2 toward = vec2(dot(Vh, uAxes.zw), dot(Vh, uAxes.xy)) / uLumps.x;
    vec2 ddx = dFdx(uvB), ddy = dFdy(uvB);
    float reach = min(hL / grazing, 0.5);
    for (int i = 1; i <= ${t.stand}; i++) {
      float t = reach * float(i) / ${t.stand.toFixed(1)};
      float hb = textureGrad(tLumps, uvB + toward * t, ddx, ddy).b * hL;
      castSeen = max(castSeen, smoothstep(0.0, 0.3 * hL, hb - t * grazing));
    }
  }`:""}
  float onCast = max(castSeen * castAmt, fleck);
  // How wet the sand is: soaked at the water's edge, dry a finger's width above it. What stands
  // up out of it (a cast, a shell) drains first.
  float wetS = (1.0 - smoothstep(0.0, uWater.z, h)) * (1.0 - 0.8 * onCast);
  // Wet sand glints: the smallest puddles, a pixel or two each, mirror the sky like the pools.
  // They are a pixel or two each at any distance, so they are dealt out per pixel of the picture,
  // thicker where the grit says the sand holds water.
  vec2 cellG = floor(gl_FragCoord.xy);
  float dice = fract(sin(dot(cellG, vec2(12.9898, 78.233))) * 43758.5453);
  float glintZone = smoothstep(0.15, 0.6, max(wetS, 0.9 * smoothstep(0.1, 0.45, wet))) * smoothstep(0.25, 0.7, Gs.b) * (1.0 - onCast) * inPicture;
  water = max(water, step(1.0 - 0.35 * uGlints * glintZone, dice) * mix(0.15, ${t.taps>1?"0.9":"0.55"}, fract(dice * 37.0)));

  // Wind ripples on standing water: faint, the water is a mirror.
  vec2 drift = uWindDir * (uTime * 0.05 * uWindSpeed / 3.0);
  vec4 W1 = texture2D(tWave, (vWorld.xz - drift) / uWave.x);
  vec4 W2 = texture2D(tWave, (vWorld.zx * vec2(1.0, -1.0) - drift.yx * 1.7) / (uWave.x * 2.3) + 0.37);
  vec2 w1 = W1.rg * 2.0 - 1.0;
  vec2 w2 = W2.rg * 2.0 - 1.0;
  float ruffle = uWave.y * (uWindSpeed / 3.0)${t.wind?"":" * 0.5"};
${t.wind?`
  // Gusts ruffle the water in patches that travel with the wind; between them it lies still.
  ruffle *= 0.4 + 1.5 * smoothstep(0.75, 1.5, kdWindStrength(vWorld.xz * 6.0) / max(uWindSpeed / 3.0, 0.05));`:""}
  // The thinner the water, the less the wind moves it.
  ruffle *= 0.25 + 0.75 * smoothstep(0.0, 0.3, -over);
  // Ripples no longer told apart in this pixel are left to its roughness: drawn anyway, lines
  // that small beat against the pixel grid.
  float rippleSeen = 1.0 - smoothstep(0.2, 1.0, footprint / (uWave.x / 9.0));
  vec2 wv = (w1 + w2) * ruffle * rippleSeen;
  // Ripples too small for this pixel still tilt its mirror: what the picture's smaller copies lost.
  float lost = mix(W1.a + W2.a, max(W1.a - dot(w1, w1), 0.0) + max(W2.a - dot(w2, w2), 0.0), rippleSeen);
  float sigmaW = min(sqrt(ruffle * ruffle * lost + uFilm.w * uFilm.w), 0.02);
  // Seen this low, the facets that tilt toward the eye fill most of the view: the mean of what is
  // seen tilts by this much.
  float tiltW = sigmaW * sigmaW / (grazing + 0.8 * sigmaW);

  // The sand's own color. Wet sand is darker than dry, a cast darker still. It is patchy at every
  // size, from the slow unevenness down to grains, and strewn with pale bits of shell; all of that
  // less where it is soaked and smoothed.
  float detail = 1.0 - 0.7 * wetS;
  vec4 Gr = texture2D(tGrain, g / 0.43);
  vec4 Gr2 = texture2D(tGrain, g.yx / 2.9 + 0.19);
  float patches = (slow.b - 0.5) * 0.8 + (Gr2.b - 0.5) * 0.4 + (Hm.b - 0.5) * 0.8 + (Hd.b - 0.5) * 0.4 + hollow * 0.3;
  float mottle = max(1.0 + uMottle.x * detail * patches, 0.3) * (1.0 + uMottle.y * detail * (Gr.b - 0.5));
  float shell = smoothstep(0.62, 0.85, texture2D(tLumps, g.yx / 0.71 + 0.23).b) * uMottle.z * (1.0 - 0.6 * wetS) * (1.0 - onCast);
  vec3 albedo = uSand * mix(1.0, uWave.w, wetS) * mix(1.0, uLumps.z, onCast) * mottle;
  albedo = mix(albedo, vec3(0.42, 0.38, 0.34), shell);
  // Its light: the whole sky, and the bright sky low ahead, which models the relief. A slope that
  // faces the glow is lit, the near side of every mark and cast lies in its own shade.
  vec3 nS = normalize(vec3(-slope.x, 1.0, -slope.y));
  float lit = min(max(dot(nS, uGlowDir), 0.0) / uGlowDir.y, 3.0);
  vec3 base = albedo * uSkyLight * mix(1.0, lit, uWave.z);

  // Wet sand carries a film of water and mirrors the low sky as the pools do, dimmer and broken
  // up by the sand's own relief; the wetter, the more and the smoother. Dry sand mirrors nothing.
  // Farther from the water the sand is only damp: a faint, rough shine that takes its color from
  // higher in the sky, and none at all on the driest banks.
  // The hollows between the swells stay damp longest.
  float damp = max(smoothstep(0.1, 0.5, wet), 0.45 * (1.0 - smoothstep(0.2, 0.45, Hm.b))) * (1.0 - 0.8 * onCast);
  float gloss = max(uFilm.y * wetS * sqrt(wetS), uDamp.x * damp);
  // The film lies level over the sand's small relief: only a part of its slopes shows in the mirror.
  float sigma = min(sqrt(0.06 * var * detail * detail + pow(mix(uDamp.y, uFilm.x, wetS), 2.0)), 0.35);
  vec2 slopeWet = slope * 0.25 * (1.0 - 0.8 * wetS);
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${o}
  vec3 col = sum / max(wsum, 1e-5);
  // Standing water: level but for the wind, a mirror of the low sky.
  if (water > 0.003) {
    sum = vec3(0.0);
    wsum = 0.0;
    wzFacet(wv, tiltW, 1.0, V, Vh, uBed, 1.0, 1.0, sum, wsum);
    col = mix(col, sum / max(wsum, 1e-5), water);
  }
  vec2 slopeSeen = mix(slopeWet, wv, water);
  float mirror = mix(gloss, 1.0, water);

  // The host's birds, mirrored where the surface mirrors.
  if (uFlock.x > 0.5 && mirror > 0.02) {
    vec3 n = normalize(vec3(-slopeSeen.x, 1.0, -slopeSeen.y));
    vec3 r = reflect(-V, n);
    r.y = max(r.y, 0.003);
    vec4 c = uFlockVP * vec4(r, 0.0);
    vec2 uv = c.xy / max(c.w, 1e-4) * 0.5 + 0.5;
    if (c.w > 1e-4 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 birds = texture2D(tFlock, uv);
      if (birds.a > 0.004) {
        float f = (0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0)) * mirror;
        vec3 light = wzUncurve(wzLinear(birds.rgb / birds.a)) / max(uFlock.y, 1e-3);
        col = mix(col, mix(col, light, f), birds.a);
      }
    }
  }

  col = kdApplyHaze(col, vView, viewMatrix);
  // The farthest of the flat dissolves in the sea haze that stands on the horizon.
  col = mix(col, uVeilColor, uVeil.x * (0.5 * smoothstep(20.0, 300.0, fwd) + 0.5 * smoothstep(60.0, 1500.0, fwd)));
  gl_FragColor = vec4(col, 1.0);
}`}var Rt=`
uniform float uShoreHeight;
varying vec3 vView;
void main() {
  vec3 p = position;
  p.y *= uShoreHeight;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Ht=`
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
uniform vec3 uShoreColor;
uniform vec3 uSkyLight;
varying vec3 vView;
void main() {
  vec3 col = kdApplyHaze(uShoreColor * uSkyLight, vView, viewMatrix);
  gl_FragColor = vec4(col, 1.0);
}`,Mt=`
uniform vec2 uVeil;
uniform float uVeilFar;
varying float vUp;
void main() {
  vec3 p = position;
  vUp = p.y;
  p.y *= uVeil.y * uVeilFar;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Lt=`
uniform vec2 uVeil;
uniform vec3 uVeilColor;
varying float vUp;
void main() {
  float veil = 1.0 - vUp;
  gl_FragColor = vec4(uVeilColor, uVeil.x * veil * veil);
}`;var Je={level:0,relief:.03,reach:.017,filmRough:.02,filmGloss:.45,waterRough:.006,wetDark:.6,lightRelief:.5,mottle:.25,grain:.2,shells:.5,dimples:.004,hollows:.007,flecks:.12,fleckHeight:.008,outside:.18,farWet:0,farPools:.55,hummockSize:3.2,hummockHeight:.007,rippleSize:1.5,rippleHeight:.0012,rippleFine:.001,rippleTurn:32,castSize:2.4,castHeight:.05,castDark:.2,casts:1,waveSize:.6,waveSteep:.06,sand:[.15,.122,.128],skyLight:.52,shoreHeight:7,tint:[.86,.78,.9],bed:[.025,.025,.05],glints:.6,dampGloss:.32,dampRough:.035,veil:.6,veilHeight:200,veilColor:[.2,.125,.15],shoreColor:[.06,.045,.06]};async function Ao(t){let{THREE:e,scene:a,renderer:o,uniforms:r,params:i,CONFIG:C}=t,y=Math.PI/180,d=a.getObjectByName("sky"),k=d?d.material.uniforms:null,T=new e.Texture;T.colorSpace=e.NoColorSpace,T.minFilter=T.magFilter=e.LinearFilter,T.generateMipmaps=!1,T.wrapS=T.wrapT=e.ClampToEdgeWrapping,T.flipY=!1,t.pending.push(new Promise(v=>{let U=new Image;U.onload=()=>{T.image=U,T.needsUpdate=!0,v()},U.onerror=()=>{console.warn("Waddenzee scene: the layout map did not load"),v()},U.src=Ct}));let c=null,m="",x=o.capabilities.getMaxAnisotropy();function S(){let v=t.quality.flat,U=`${v.detail}|${Math.min(v.aniso,x)}`;U!==m&&(m=U,c&&c.dispose(),c=Tt(t,v.detail,Math.min(v.aniso,x)),h.tHummock.value=c.hummock.texture,h.tRipple.value=c.ripple.texture,h.tLumps.value=c.lumps.texture,h.tWave.value=c.wave.texture,h.tGrain.value=c.grain.texture)}let n=C.CAMERA,u=n.yawDeg*y,h={...r,tLayout:{value:T},tHummock:{value:null},tRipple:{value:null},tLumps:{value:null},tWave:{value:null},tGrain:{value:null},tClouds:k?k.tClouds:{value:null},uCloudTex:k?k.uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:k?k.uMainVP:{value:new e.Matrix4},tFlock:{value:null},uFlockVP:{value:new e.Matrix4},uFlock:{value:new e.Vector2(0,1)},uCam0:{value:new e.Vector3(...n.position)},uAxes:{value:new e.Vector4(-Math.sin(u),-Math.cos(u),Math.cos(u),-Math.sin(u))},uHummock:{value:new e.Vector4},uRipple:{value:new e.Vector4},uLumps:{value:new e.Vector4},uWater:{value:new e.Vector4},uWave:{value:new e.Vector4},uSand:{value:new e.Color},uFleck:{value:new e.Vector2},uFilm:{value:new e.Vector4},uFar:{value:new e.Vector2},uMottle:{value:new e.Vector4},uGlowDir:{value:new e.Vector3(0,1,0)},uBed:{value:new e.Color},uVeil:{value:new e.Vector2},uVeilFar:{value:2300},uVeilColor:{value:new e.Color},uGlints:{value:0},uTint:{value:new e.Color},uDamp:{value:new e.Vector2},uSkyLight:{value:new e.Color},uShoreHeight:{value:Je.shoreHeight},uShoreColor:{value:new e.Color(...Je.shoreColor)}},H=new Map;function w(v){let U=`${v.taps}|${v.bicubic}|${v.wind}|${v.stand}`,K=H.get(U);return K||(K=new e.ShaderMaterial({name:`waddenzee flat ${U}`,uniforms:h,vertexShader:zt,fragmentShader:Dt(v),toneMapped:!1}),H.set(U,K)),K}let E=64,Z=72,p=.15,f=Math.pow(n.far*.985/p,1/(E-1)),F=new Float32Array((E*Z+1)*3),B=[];F.set([n.position[0],0,n.position[2]],0);for(let v=0;v<E;v++){let U=p*Math.pow(f,v);for(let K=0;K<Z;K++){let ue=K/Z*Math.PI*2;F.set([n.position[0]+Math.sin(ue)*U,0,n.position[2]+Math.cos(ue)*U],(1+v*Z+K)*3);let ee=(K+1)%Z;if(v===0)B.push(0,1+K,1+ee);else{let re=1+(v-1)*Z,de=1+v*Z;B.push(re+K,de+K,de+ee,re+K,de+ee,re+ee)}}}let g=new e.BufferGeometry;g.setAttribute("position",new e.BufferAttribute(F,3)),g.setIndex(B);let A=new e.Mesh(g,w(t.quality.flat));A.name="flat",A.frustumCulled=!1,a.add(A);let D=t.rng("waddenzee shore"),q=360,z=new Float32Array((q+1)*2*3),ae=[],Q=Array.from({length:7},(v,U)=>({f:3+U*5+Math.floor(D()*4),a:.5/(U+1.5),p:D()*6.283}));for(let v=0;v<=q;v++){let U=v/q*Math.PI*2,K=.7;for(let de of Q)K+=de.a*Math.sin(U*de.f+de.p);let ue=2400+240*Math.sin(U*2+1.1),ee=n.position[0]+Math.sin(U)*ue,re=n.position[2]+Math.cos(U)*ue;z.set([ee,0,re,ee,Math.max(.25,K),re],v*6),v<q&&ae.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let R=new e.BufferGeometry;R.setAttribute("position",new e.BufferAttribute(z,3)),R.setIndex(ae);let P=new e.ShaderMaterial({name:"waddenzee shore",uniforms:h,vertexShader:Rt,fragmentShader:Ht,side:e.DoubleSide,toneMapped:!1}),_=new e.Mesh(R,P);_.name="far shore",_.frustumCulled=!1,a.add(_);let I=96,j=new Float32Array((I+1)*2*3),V=[];for(let v=0;v<=I;v++){let U=v/I*Math.PI*2,K=n.position[0]+Math.sin(U)*h.uVeilFar.value,ue=n.position[2]+Math.cos(U)*h.uVeilFar.value;j.set([K,0,ue,K,1,ue],v*6),v<I&&V.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let $=new e.BufferGeometry;$.setAttribute("position",new e.BufferAttribute(j,3)),$.setIndex(V);let le=new e.ShaderMaterial({name:"waddenzee sea haze",uniforms:h,vertexShader:Mt,fragmentShader:Lt,side:e.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1}),ne=new e.Mesh($,le);ne.name="sea haze",ne.frustumCulled=!1,ne.renderOrder=5,a.add(ne);let W=v=>i.define({tab:"Terrain",...v}),ie=v=>i.define({tab:"Water",...v}),G=Je,M=v=>i.get(v),L=()=>{h.uHummock.value.set(M("flat.hummockSize"),M("flat.hummockHeight"),0,0),h.uRipple.value.set(M("flat.rippleSize"),M("flat.rippleHeight"),M("flat.rippleFine"),M("flat.rippleTurn")*y),h.uLumps.value.set(M("flat.castSize"),M("flat.castHeight"),M("flat.castDark"),M("flat.casts")),h.uWater.value.set(M("water.level"),M("flat.relief"),M("water.reach"),M("flat.outside")),h.uWave.value.set(M("water.waveSize"),M("water.waveSteep"),M("flat.lightRelief"),M("flat.wetDark")),h.uSand.value.setRGB(...M("flat.sand")),h.uFleck.value.set(M("flat.flecks"),M("flat.fleckHeight")),h.uFar.value.set(M("flat.farWet"),M("flat.farPools")),h.uMottle.value.set(M("flat.mottle"),M("flat.grain"),M("flat.shells"),M("flat.hollows")),h.uFilm.value.set(M("water.filmRough"),M("water.filmGloss"),M("flat.dimples"),M("water.rough")),h.uBed.value.setRGB(...M("water.bed")),h.uGlints.value=M("water.glints"),h.uTint.value.setRGB(...M("water.tint")),h.uDamp.value.set(M("flat.dampGloss"),M("flat.dampRough")),h.uVeil.value.set(M("flat.veil"),M("flat.veilHeight")/h.uVeilFar.value),h.uVeilColor.value.setRGB(...M("flat.veilColor")),h.uShoreHeight.value=M("flat.shoreHeight"),h.uShoreColor.value.setRGB(...M("flat.shoreColor"))};return W({id:"flat.sand",group:"Sand",label:"Sand color (dry)",type:"color",value:[...G.sand],onChange:L}),W({id:"flat.skyLight",group:"Sand",label:"Sky light on the sand",min:0,max:4,step:.01,value:G.skyLight}),W({id:"flat.wetDark",group:"Sand",label:"Soaked sand against dry (1 = as light)",min:.2,max:1,step:.01,value:G.wetDark,onChange:L}),W({id:"flat.lightRelief",group:"Sand",label:"Low light models the relief",min:0,max:1,step:.01,value:G.lightRelief,onChange:L}),W({id:"flat.dampGloss",group:"Sand",label:"Shine of damp sand",min:0,max:.6,step:.01,value:G.dampGloss,onChange:L}),W({id:"flat.dampRough",group:"Sand",label:"Roughness of damp sand",min:.02,max:.35,step:.005,value:G.dampRough,onChange:L}),W({id:"flat.mottle",group:"Sand",label:"Patches of lighter and darker sand",min:0,max:1.5,step:.01,value:G.mottle,onChange:L}),W({id:"flat.grain",group:"Sand",label:"Grain",min:0,max:1.5,step:.01,value:G.grain,onChange:L}),W({id:"flat.shells",group:"Sand",label:"Bits of shell",min:0,max:1,step:.01,value:G.shells,onChange:L}),W({id:"flat.relief",group:"Lay of the land",label:"Relief (banks to pools)",unit:"m",min:.01,max:.2,step:.002,value:G.relief,onChange:L}),W({id:"flat.farWet",group:"Lay of the land",label:"Far off: wetter than the photo",min:-.5,max:.5,step:.01,value:G.farWet,onChange:L}),W({id:"flat.farPools",group:"Lay of the land",label:"Far off: pools and bars",min:0,max:1,step:.01,value:G.farPools,onChange:L}),W({id:"flat.hollows",group:"Lay of the land",label:"Hollows that hold the last water: depth",unit:"m",min:0,max:.03,step:5e-4,value:G.hollows,onChange:L}),W({id:"flat.dimples",group:"Lay of the land",label:"Dimples a hand wide: height",unit:"m",min:0,max:.02,step:5e-4,value:G.dimples,onChange:L}),W({id:"flat.outside",group:"Lay of the land",label:"Wetness beyond the photo",min:0,max:1,step:.01,value:G.outside,onChange:L}),W({id:"flat.hummockHeight",group:"Lay of the land",label:"Swells and puddles: height",unit:"m",min:0,max:.08,step:.001,value:G.hummockHeight,onChange:L}),W({id:"flat.hummockSize",group:"Lay of the land",label:"Swells and puddles: size",unit:"m",min:.8,max:12,step:.1,value:G.hummockSize,onChange:L}),W({id:"flat.rippleHeight",group:"Ripple marks",label:"Height",unit:"m",min:0,max:.04,step:5e-4,value:G.rippleHeight,onChange:L}),W({id:"flat.rippleSize",group:"Ripple marks",label:"Size (18 marks)",unit:"m",min:.5,max:4,step:.02,value:G.rippleSize,onChange:L}),W({id:"flat.rippleFine",group:"Ripple marks",label:"Fine layer height",unit:"m",min:0,max:.015,step:5e-4,value:G.rippleFine,onChange:L}),W({id:"flat.rippleTurn",group:"Ripple marks",label:"Turned by",unit:"deg",min:-90,max:90,step:1,value:G.rippleTurn,onChange:L}),W({id:"flat.casts",group:"Worm casts and shells",label:"Amount",min:0,max:1,step:.01,value:G.casts,onChange:L}),W({id:"flat.castHeight",group:"Worm casts and shells",label:"Height",unit:"m",min:0,max:.08,step:.001,value:G.castHeight,onChange:L}),W({id:"flat.castSize",group:"Worm casts and shells",label:"Size",unit:"m",min:.4,max:4,step:.02,value:G.castSize,onChange:L}),W({id:"flat.flecks",group:"Worm casts and shells",label:"Flecks far off",min:0,max:1,step:.01,value:G.flecks,onChange:L}),W({id:"flat.fleckHeight",group:"Worm casts and shells",label:"Flecks: height",unit:"m",min:0,max:.06,step:.001,value:G.fleckHeight,onChange:L}),W({id:"flat.castDark",group:"Worm casts and shells",label:"Darkness (1 = as the sand)",min:.1,max:1,step:.01,value:G.castDark,onChange:L}),W({id:"flat.shoreHeight",group:"Far shore",label:"Height",unit:"m",min:0,max:40,step:.5,value:G.shoreHeight,onChange:L}),W({id:"flat.shoreColor",group:"Far shore",label:"Color",type:"color",value:[...G.shoreColor],onChange:L}),W({id:"flat.veil",group:"Sea haze on the horizon",label:"Thickness",min:0,max:1,step:.01,value:G.veil,onChange:L}),W({id:"flat.veilHeight",group:"Sea haze on the horizon",label:"Height",unit:"m",min:10,max:400,step:5,value:G.veilHeight,onChange:L}),W({id:"flat.veilColor",group:"Sea haze on the horizon",label:"Color",type:"color",value:[...G.veilColor],onChange:L}),ie({id:"water.tint",group:"Tide",label:"Tint of the mirror image",type:"color",value:[...G.tint],onChange:L}),ie({id:"water.bed",group:"Tide",label:"Light out of shallow water",type:"color",value:[...G.bed],onChange:L}),ie({id:"water.glints",group:"Tide",label:"Glints on wet sand",min:0,max:1,step:.01,value:G.glints,onChange:L}),ie({id:"water.level",group:"Tide",label:"Water level",unit:"m",min:-.05,max:.08,step:.001,value:G.level,onChange:L}),ie({id:"water.reach",group:"Tide",label:"Sand stays wet up to this height over the water",unit:"m",min:.001,max:.04,step:.001,value:G.reach,onChange:L}),ie({id:"water.filmGloss",group:"Tide",label:"Mirror of soaked sand",min:0,max:1,step:.01,value:G.filmGloss,onChange:L}),ie({id:"water.filmRough",group:"Tide",label:"Roughness of wet sand",min:.005,max:.3,step:.005,value:G.filmRough,onChange:L}),ie({id:"water.rough",group:"Wind ripples",label:"Wrinkles too small to see",min:0,max:.1,step:.001,value:G.waterRough,onChange:L}),ie({id:"water.waveSteep",group:"Wind ripples",label:"Steepness",min:0,max:.4,step:.005,value:G.waveSteep,onChange:L}),ie({id:"water.waveSize",group:"Wind ripples",label:"Size",unit:"m",min:.2,max:4,step:.02,value:G.waveSize,onChange:L}),L(),S(),{setFlock(v){h.tFlock.value=v||null,h.uFlock.value.x=v?1:0},update(){let v=r.uSkyZenith.value,U=r.uSkyMid.value,K=r.uSkyHorizon.value,ue=r.uFillLight.value,ee=r.uAmbient.value*M("flat.skyLight"),re=r.uSunDir.value,de=Math.hypot(re.x,re.z)||1;h.uGlowDir.value.set(re.x/de*.9903,.1392,re.z/de*.9903),h.uSkyLight.value.setRGB((ue.r+v.r+.3*U.r+.2*K.r)*ee,(ue.g+v.g+.3*U.g+.2*K.g)*ee,(ue.b+v.b+.3*U.b+.2*K.b)*ee)},prerender(){let v=t.camera;h.uFlockVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),h.uFlock.value.y=M("light.exposure")},setQuality(){A.material=w(t.quality.flat),S()},dispose(){a.remove(A,_,ne),$.dispose(),le.dispose(),g.dispose(),R.dispose(),P.dispose();for(let v of H.values())v.dispose();c&&c.dispose(),T.dispose()}}}var{FRAME:Pe,CAMERA:Te,SUN:Ve,WIND:Ue,ATMOSPHERE:xe,LIGHT:Xe,POST:ge,QUALITY:Ae,SKY_LOOK:Bo}=Ie,pe=Math.PI/180,ke=["sky","flat"],Wo={sky:Ye,flat:Qe},Oo=oe.REVISION,_o=["low","medium","high"];function Ft(t,e){let a=Ae[t];if(!a||!e)return null;let o=Math.min(e.dpr||1,2)*a.pixelRatio*(e.coarse?.75:1);return Math.min(o,2560/Math.max(e.width||1,e.height||1,1),4)}async function Io(t){let e=t.renderer;if(!e||!e.isWebGLRenderer)throw new Error("Waddenzee scene: the host's three.js renderer is needed");let a=t.yieldFrame||(()=>new Promise(s=>setTimeout(s,0))),o=t.onProgress||(()=>{}),r=t.cancelled||(()=>!1),i=Ae[t.quality]?t.quality:"medium",C=t.samples,y=()=>{C!=null&&(p.quality.msaa=C>1?Math.min(4,Math.round(C)):0)},d=null,k=null;it(wt);let T=nt(),c=T.uniforms,m=ht(),x={taken:!1,color:new oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:oe.NoToneMapping,target:null};function S(){x.taken||(x.taken=!0,x.autoClear=e.autoClear,e.getClearColor(x.color),x.alpha=e.getClearAlpha(),x.autoReset=e.info.autoReset,x.toneMapping=e.toneMapping,x.target=e.getRenderTarget(),e.autoClear=!0,e.setClearColor(0,1),e.info.autoReset=!1,e.toneMapping=oe.NoToneMapping)}function n(){x.taken&&(x.taken=!1,e.autoClear=x.autoClear,e.setClearColor(x.color,x.alpha),e.info.autoReset=x.autoReset,e.toneMapping=x.toneMapping,e.setRenderTarget(x.target))}S();let u=new oe.Scene,h=null,H=s=>{let b=X=>{if(X!==h){s(X);for(let he of X.children)b(he)}};b(u)},w=new oe.PerspectiveCamera(Te.fovY,Pe.aspect,Te.near,Te.far);w.rotation.order="YXZ";let E=vt(e,m,{skyMask:!0,redLimit:"light.redLimit"}),Z=[],p={THREE:oe,CONFIG:Ie,renderer:e,scene:u,camera:w,params:m,shared:T,uniforms:c,options:{},isShot:!1,embedded:!0,pass:"main",quality:{...Ae[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},rng:ut,pending:Z,passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){p.accumEpoch++,p.accumFrame=0}};y(),Vo(p);for(let s of m.list())s.onChange&&s.type!=="button"&&s.onChange(s.value);let f=!1;p.leveling=()=>f,p.showQuality=(s,b)=>{m.setDefault(s,b);let X=f;f=!0,m.set(s,b),f=X};let F=t.view||{},B=s=>s&&s.width>0&&s.height>0?{w:Math.round(s.width),h:Math.round(s.height)}:null,g={cssW:F.width>0?F.width:2,cssH:F.height>0?F.height:2,dpr:F.dpr||1,most:F.most>0?F.most:1/0,share:1,out:B(F.out)},A=null;function D(s){let b=Ft(i,{width:g.cssW,height:g.cssH,dpr:g.dpr,coarse:t.coarse}),X=Math.min(b,g.most),he=Math.max(2,Math.round(g.cssW*X)),ce=Math.max(2,Math.round(g.cssH*X)),ve=g.out?Math.max(he,g.out.w):he,fe=g.out?Math.max(ce,g.out.h):ce;if(!s&&he===p.size.width&&ce===p.size.height&&E.sceneTarget){E.setShare(g.share),A&&(A.width!==ve||A.height!==fe)&&A.setSize(ve,fe);return}p.size.width=he,p.size.height=ce,E.setSize(he,ce,p.quality.msaa,p.quality.drawScale),E.setShare(g.share),A?A.setSize(ve,fe):(A=new oe.WebGLRenderTarget(ve,fe,{type:oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:oe.LinearFilter,magFilter:oe.LinearFilter,generateMipmaps:!1}),A.texture.name="waddenzee output"),w.aspect=g.cssW/g.cssH;for(let l of ke)p.modules[l]?.resize?.(he,ce);p.invalidate()}let q=s=>w.aspect>Pe.aspect?2*Math.atan(Math.tan(s*pe/2)*Pe.aspect/w.aspect)/pe:s;function z(){w.position.set(m.get("cam.x"),m.get("cam.y"),m.get("cam.z")),w.rotation.set(m.get("cam.pitch")*pe,m.get("cam.yaw")*pe,0);let s=m.get("cam.fov"),b=s;w.aspect>Pe.aspect&&(b=2*Math.atan(Math.tan(s*pe/2)*Pe.aspect/w.aspect)/pe),w.fov!==b&&(w.fov=b),w.updateProjectionMatrix(),w.updateMatrixWorld(!0)}function ae(){for(let[s,b]of Object.entries(Bo))m.has(s)&&(m.setDefault(s,b),m.set(s,b))}let Q=!1;function R(){if(!Q){Q=!0,k&&(k.textContent="",k.classList.remove("kd-root"),d=k=null),S();for(let s of ke)p.modules[s]?.dispose?.();h&&u.remove(h),h=null,H(s=>{if(s.geometry&&s.geometry.dispose(),s.material)for(let b of Array.isArray(s.material)?s.material:[s.material])b&&b.dispose()}),E.dispose(),A&&A.dispose(),S(),n()}}t.onTeardown&&t.onTeardown(R);let P=async()=>{if(n(),await a(),Q||r())throw new Error("Waddenzee scene: the build was called off");S()},_=new Set;function I(){try{e.setRenderTarget(E.sceneTarget);for(let s of e.compile(u,w))_.add(s);for(let{root:s,camera:b,mesh:X,materials:he,compile:ce}of[...p.passes.splice(0),...E.passes()]){if(ce){ce();continue}let ve=X.material;for(let fe of he)_.has(fe)||(X.material=fe,e.compile(s,b),_.add(fe));X.material=ve}}catch(s){console.warn("Waddenzee scene: shaders are built by the first frame instead",s)}e.setRenderTarget(null)}async function j(){let s=new Set(_);for(;;){for(let b of s)(e.properties.get(b).currentProgram?.isReady()??!0)&&s.delete(b);if(!s.size)return;await P()}}try{D(!0),z();let s=0;o(s,ke.length+1),I();for(let b of ke)await P(),p.modules[b]=await Wo[b].create(p)||{},b==="sky"&&ae(),I(),o(++s,ke.length+1)}catch(s){throw R(),s}let V=()=>{f||(p.quality.drawScale=m.get("quality.temporal")?m.get("quality.drawScale"):null,S(),D(!0),n())};m.on("quality.temporal",V),m.on("quality.drawScale",V),m.onAny(s=>{p.invalidate(),s.startsWith("cam.")||p.lookEpoch++,(s.startsWith("light.sun")||s.startsWith("sky.")||s==="light.ambient")&&(p.envDirty=!0)});let $={0:"off",2:"2x",4:"4x"};function le(s,b){if(!Ae[s])return!1;b&&b.samples!==void 0&&(C=b.samples),i=s,Object.assign(p.quality,Ae[s]),y(),p.showQuality("quality.pixelRatio",p.quality.pixelRatio),p.showQuality("quality.msaa",$[p.quality.msaa]||"off"),p.showQuality("quality.temporal",p.quality.drawScale!==null),p.quality.drawScale!==null&&p.showQuality("quality.drawScale",p.quality.drawScale),S();for(let X of ke)p.modules[X]?.setQuality?.(p.quality);return D(!0),!0}let ne=new oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),W=new oe.Matrix4,ie=-1,G=-1,M=0,L=0,v={calls:0,triangles:0};function U(s,b,X=!1){p.time=b,c.uTime.value=b,z(),w.updateMatrixWorld();let he=!ne.equals(w.matrixWorld)||!W.equals(w.projectionMatrix),ce=ie===p.accumEpoch&&!he,ve=Math.abs(b-M)>.5?0:G!==p.lookEpoch?3:void 0;G=p.lookEpoch,c.uMoved.value.set(M,p.size.width),M=b,ne.copy(w.matrixWorld),W.copy(w.projectionMatrix),ie=p.accumEpoch,e.info.reset();for(let fe of ke)p.modules[fe]?.update?.(s,b);for(let fe of ke)p.modules[fe]?.prerender?.(p);E.render(u,w,{grainSeed:p.frame%97,bloom:p.quality.bloom,keepBloom:ce&&(p.frame&1)===0,moved:he,restart:ve,gathering:c.uGather,rotors:[],output:A,hold:X}),v.calls=e.info.render.calls,v.triangles=e.info.render.triangles,p.frame++,p.accumFrame++}try{if(n(),await Promise.all(Z),Q||r())throw new Error("Waddenzee scene: the build was called off");S(),await j(),await P(),U(0,0),o(ke.length+1,ke.length+1),n()}catch(s){throw R(),s}let K=()=>{let s=c.uSunDir.value,b=s.clone().transformDirection(w.matrixWorldInverse);return{sunDir:[s.x,s.y,s.z],sunView:[b.x,b.y,b.z],sun:[c.uSunColor.value.r,c.uSunColor.value.g,c.uSunColor.value.b],ambient:c.uAmbient.value,haze:c.uHaze.value.x,glare:m.has("light.glare")?m.get("light.glare"):ge.glare}};z(),w.updateMatrixWorld();let ue=K(),ee={fov:ze.fovY,matrixWorld:w.matrixWorld.clone()},re=new oe.Matrix4;return{ctx:p,params:m,get quality(){return i},setQuality(s){if(Q)return!1;let b=le(s);return n(),b},resize(s,b,X,he,ce){Q||!(s>0&&b>0)||(g.cssW=s,g.cssH=b,g.dpr=X||1,g.most=he>0?he:1/0,g.out=B(ce),S(),D(!1),n())},setShare(s){s=Math.round(Math.min(1,Math.max(.5,s))*100)/100,s!==g.share&&(g.share=s,E.setShare(s))},get share(){return g.share},setFlock(s){p.modules.flat.setFlock(s)},world(s){if(Q)return;let b=Math.min(.1,Math.max(0,s||0));L+=b,S(),U(b,L,!0),n()},veil(){if(Q||!E.held)return null;S();let s=E.veil();return n(),s},finish(s){Q||!E.held||(S(),e.info.reset(),E.finish(s||null),v.calls+=e.info.render.calls,v.triangles+=e.info.render.triangles,n())},hdr:{get texture(){return E.held?E.held.picture:null},get width(){return p.size.width},get height(){return p.size.height}},depth:{get texture(){let s=E.sceneTarget&&E.sceneTarget.depthTexture;return s||null},get width(){return E.sceneTarget?E.sceneTarget.width:0},get height(){return E.sceneTarget?E.sceneTarget.height:0},near:ze.near,far:ze.far},get light(){return{...K(),was:ue}},adopt(s){Q||(h&&h!==s&&u.remove(h),h=s||null,h&&u.add(h))},get built(){return{camera:ee.matrixWorld.elements.slice()}},get lens(){let s=1/Math.tan(q(ee.fov)*pe/2);return{x:s/w.aspect,y:s}},get cameraMoved(){w.updateMatrixWorld();let s=Math.tan(ee.fov*pe/2)/Math.tan(m.get("cam.fov")*pe/2);re.copy(w.matrixWorldInverse).multiply(ee.matrixWorld);let b=Math.abs(s-1)<1e-6;for(let X=0;b&&X<16;X++)b=Math.abs(re.elements[X]-(X%5===0?1:0))<1e-6;return b?null:{view:re.elements.slice(),zoom:s}},frame(s){if(Q)return;let b=Math.min(.1,Math.max(0,s||0));L+=b,S(),U(b,L),n()},output:{get texture(){return A.texture},get width(){return A.width},get height(){return A.height}},glare:{get texture(){return E.bloomTexture?E.bloomTexture:null},get keep(){return 1-m.get("light.glare")*2.3},get exposure(){return m.get("light.exposure")}},get grade(){return{exposure:m.get("light.exposure"),contrast:m.get("light.contrast"),saturation:m.get("light.saturation")}},setting(s,b){return b!==void 0&&m.set(s,b),m.get(s)},panel(s){if(Q||!s)return null;if(!d){if(!document.getElementById("kd-panel-css")){let b=document.createElement("style");b.id="kd-panel-css",b.textContent=ft,document.head.appendChild(b)}s.classList.add("kd-root"),k=s,d=ct(s,m,{open:!1})}return d},stats(){return{time:L,calls:v.calls,triangles:v.triangles,size:{...p.size},quality:i,share:g.share,programs:e.info.programs?.length??0}},dispose:R}}function Vo(t){let{params:e,uniforms:a}=t,o=d=>e.define(d),r=d=>[d[0],d[1],d[2]];o({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:r(xe.zenith),scale:.5,onChange:d=>a.uSkyZenith.value.setRGB(...d)}),o({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:r(xe.mid),scale:1.5,onChange:d=>a.uSkyMid.value.setRGB(...d)}),o({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:r(xe.horizon),scale:3,onChange:d=>a.uSkyHorizon.value.setRGB(...d)}),o({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:r(xe.glow),scale:4,onChange:d=>a.uGlowColor.value.setRGB(...d).multiplyScalar(e.get("sky.glow"))}),o({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:xe.glowStrength,onChange:d=>a.uGlowColor.value.setRGB(...e.get("sky.glowColor")).multiplyScalar(d)}),o({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:xe.glowWidthDeg,onChange:d=>a.uGlowShape.value.x=d*pe}),o({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:xe.glowHeightDeg,onChange:d=>a.uGlowShape.value.y=Math.sin(d*pe)}),o({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:xe.haze,onChange:d=>a.uHaze.value.x=xe.hazeDensity*d}),o({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:xe.hazeHeight,onChange:d=>a.uHaze.value.y=d}),o({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:r(xe.hazeTint),onChange:d=>a.uHazeTint.value.setRGB(...d)});let i=()=>{let d=e.get("light.sunHeight");a.uSunDir.value.set(...Ne(e.get("light.sunDirection"),d));let k=e.get("light.sunColor");a.uSunColor.value.setRGB(k[0],k[1],k[2]).multiplyScalar(e.get("light.sunIntensity"))};o({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:Ve.elevationDeg,onChange:i}),o({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:Ve.azimuthDeg,onChange:i}),o({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:r(Ve.color),onChange:i}),o({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:Ve.intensity,onChange:i}),o({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:Xe.ambient,onChange:d=>(a.uAmbient.value=d,t.scene.environmentIntensity=d)});let C=()=>{let d=e.get("light.fillColor"),k=e.get("light.fill");a.uFillLight.value.setRGB(d[0]*k,d[1]*k,d[2]*k)};o({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Xe.fill,onChange:C}),o({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:r(Xe.fillColor),onChange:C}),C(),o({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:ge.exposure}),o({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:ge.contrast}),o({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:ge.saturation}),o({id:"light.redLimit",tab:"Lighting",group:"Final image",label:"Red limit (1 = none, lower = less red)",min:0,max:1,step:.01,value:ge.redLimit}),o({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:ge.bloom}),o({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:ge.bloomThreshold}),o({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:ge.glare}),o({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:ge.softness}),o({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:ge.smoothing}),o({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:ge.vignette}),o({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:ge.grain}),o({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:ge.grainColor}),i();let y=Math.atan2(Ue.dir[0],Ue.dir[1])/pe;o({id:"wind.strength",tab:"Water",order:50,group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:Ue.speed,onChange:d=>a.uWindSpeed.value=d}),o({id:"wind.direction",tab:"Water",order:50,group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(y),onChange:d=>a.uWindDir.value.set(Math.sin(d*pe),Math.cos(d*pe))}),o({id:"wind.gusts",tab:"Water",order:50,group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:Ue.gust,onChange:d=>a.uWindGust.value.x=d}),o({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Te.position[0]}),o({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:.3,max:40,step:.05,value:Te.position[1]}),o({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Te.position[2]}),o({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Te.yawDeg}),o({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Te.pitchDeg}),o({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Te.fovY}),o({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:t.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),o({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:t.quality.pixelRatio,hidden:!0}),o({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),o({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:t.quality.drawScale!==null}),o({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.quality.drawScale??.7})}return _t(Uo);})();
