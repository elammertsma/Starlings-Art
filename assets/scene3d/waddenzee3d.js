var WaddenzeeScene=(()=>{var At=Object.create;var We=Object.defineProperty;var Lt=Object.getOwnPropertyDescriptor;var Bt=Object.getOwnPropertyNames;var Pt=Object.getPrototypeOf,Wt=Object.prototype.hasOwnProperty;var _t=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},_e=(t,e)=>{for(var a in e)We(t,a,{get:e[a],enumerable:!0})},tt=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Bt(e))!Wt.call(t,s)&&s!==a&&We(t,s,{get:()=>e[s],enumerable:!(o=Lt(e,s))||o.enumerable});return t};var Ve=(t,e,a)=>(a=t!=null?At(Pt(t)):{},tt(e||!t||!t.__esModule?We(a,"default",{value:t,enumerable:!0}):a,t)),Vt=t=>tt(We({},"__esModule",{value:!0}),t);var He=_t((Uo,ot)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ot.exports=THREE});var qo={};_e(qo,{QUALITY_NAMES:()=>Vo,REVISION:()=>_o,create:()=>Io,pictureScale:()=>Gt});var oe=Ve(He());var Ie={};_e(Ie,{ATMOSPHERE:()=>Kt,CAMERA:()=>Ee,FRAME:()=>It,LIGHT:()=>Nt,POST:()=>jt,QUALITY:()=>Xt,SEED:()=>Yt,SKY_LOOK:()=>Ut,SUN:()=>Ue,WIND:()=>qt,cameraForward:()=>Ot,sunDirection:()=>Ne});var It={width:2e3,height:1116,aspect:1.7921146953405018},Ee={position:[0,.35,0],yawDeg:26.28,pitchDeg:13.92,fovY:42.69,near:.05,far:12e3};function Ot(t=Ee.yawDeg,e=Ee.pitchDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Ue={azimuthDeg:27.15,elevationDeg:-2.65,color:[.68,.25,.22],intensity:1};function Ne(t=Ue.azimuthDeg,e=Ue.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var qt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Kt={zenith:[.045,.04,.09],mid:[.6,.25,.15],horizon:[.5,.22,.08],glow:[1.2,.85,.4],glowStrength:.3,glowWidthDeg:35,glowHeightDeg:9,hazeDensity:12e-5,haze:1,hazeTint:[.75,.62,.75],hazeHeight:40},Ut={"clouds.coverage":.78,"clouds.density":1.3,"clouds.scale":.8,"clouds.softness":.2,"clouds.height":2100,"clouds.thickness":1500,"clouds.wisps":1.2,"clouds.underside":1.6,"clouds.bandCore":1.5,"clouds.leftBank":1},Nt={ambient:1.45,fill:.18,fillColor:[.8,.9,1]},jt={exposure:1.2,contrast:1.08,saturation:1.14,redLimit:.68,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Xt={low:{name:"low",pixelRatio:1,drawScale:.5,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,msaa:2,msaaFull:0,bloom:!0,flat:{taps:1,bicubic:!1,aniso:2,detail:256,wind:!1}},medium:{name:"medium",pixelRatio:1,drawScale:.6,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:2,bloom:!0,flat:{taps:3,bicubic:!1,aniso:4,detail:512,wind:!0}},high:{name:"high",pixelRatio:1.5,drawScale:.7,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,msaa:2,msaaFull:4,bloom:!0,flat:{taps:5,bicubic:!0,aniso:8,detail:512,wind:!0}}},Yt=20261227;var re=Ve(He());var Fe={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function at(t=Fe.azimuthDeg,e=Fe.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Me={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55};var Ce={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60};var st=20261222;var rt=Math.PI/180;function nt(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new re.Vector2(0,1)},uWindDir:{value:new re.Vector2(Me.dir[0],Me.dir[1])},uWindSpeed:{value:Me.speed},uWindGust:{value:new re.Vector3(Me.gust,Me.gustScale,Me.gustSpeed)},uSunDir:{value:new re.Vector3(...at())},uSunColor:{value:new re.Color(...Fe.color).multiplyScalar(Fe.intensity)},uAmbient:{value:1},uFillLight:{value:new re.Color(0,0,0)},uSkyZenith:{value:new re.Color(...Ce.zenith)},uSkyMid:{value:new re.Color(...Ce.mid)},uSkyHorizon:{value:new re.Color(...Ce.horizon)},uGlowColor:{value:new re.Color(...Ce.glow)},uGlowShape:{value:new re.Vector2(Ce.glowWidthDeg*rt,Math.sin(Ce.glowHeightDeg*rt))},uHaze:{value:new re.Vector2(Ce.hazeDensity,Ce.hazeHeight)},uHazeTint:{value:new re.Color(1,1,1)},uGroundScale:{value:1}}}}var Jt=`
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
`,$t=`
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
`,Zt=`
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
`,lt=!1;function it(t){lt||(lt=!0,re.ShaderChunk.kd_shared_pars=Jt,re.ShaderChunk.kd_wind=$t,re.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${t}
#endif
`,re.ShaderChunk.kd_haze=Zt)}function ht(t=""){let e=st>>>0;for(let s=0;s<t.length;s++)e=Math.imul(e^t.charCodeAt(s),2654435761)>>>0;let a=e||1,o=()=>{a=a+1831565813>>>0;let s=a;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return o.range=(s,i)=>s+(i-s)*o(),o.int=(s,i)=>Math.floor(o.range(s,i+1)),o.gauss=()=>{let s=0,i=0;for(;s===0;)s=o();for(;i===0;)i=o();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*i)},o.pick=s=>s[Math.floor(o()*s.length)],o}var Ge=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function ut(){let t=new Map,e=new Map,a=new Set;function o(n){if(t.has(n.id))throw new Error(`Parameter defined twice: ${n.id}`);if(!Ge.includes(n.tab))throw new Error(`Unknown tab "${n.tab}" for ${n.id}`);let h={type:"range",...n};return h.default=je(h.value),t.set(h.id,h),h.onChange&&x(h.id,h.onChange),h}function s(n){let h=t.get(n);if(!h)throw new Error(`Unknown parameter: ${n}`);return h.value}function i(n,h,u={}){let R=t.get(n);if(!R)return!1;if(R.type==="range"){if(h=Number(h),!Number.isFinite(h))return!1;u.unclamped||(h=Math.min(R.max,Math.max(R.min,h)))}return R.value=h,u.silent||C(n,h),!0}function C(n,h){let u=e.get(n);if(u)for(let R of u)R(h,n);for(let R of a)R(n,h)}function x(n,h){return e.has(n)||e.set(n,new Set),e.get(n).add(h),()=>e.get(n).delete(h)}function d(n){return a.add(n),()=>a.delete(n)}function k(n){let h=t.get(n);h&&h.type==="button"&&C(n,!0)}function z(n){for(let h of t.values())n&&h.tab!==n||h.type==="button"||h.type==="readout"||h.noReset||i(h.id,je(h.default))}function c(n=!1){let h={};for(let u of t.values())u.type==="button"||u.type==="readout"||u.noExport||n&&JSON.stringify(u.value)===JSON.stringify(u.default)||(h[u.id]=u.value);return h}function m(n){for(let h in n)t.has(h)&&i(h,n[h])}function y(n){let h=[...t.values()].filter(u=>!n||u.tab===n);return n?h.sort((u,R)=>(u.order||0)-(R.order||0)):h}function S(n,h){let u=t.get(n);u&&(u.default=je(h))}return{define:o,get:s,set:i,on:x,onAny:d,press:k,reset:z,exportValues:c,importValues:m,list:y,setDefault:S,has:n=>t.has(n)}}function je(t){return typeof t=="object"&&t!==null?JSON.parse(JSON.stringify(t)):t}var dt="kinderdijk.panel.v1";function Qt(){try{return JSON.parse(localStorage.getItem(dt))||{}}catch{return{}}}function eo(t){try{localStorage.setItem(dt,JSON.stringify(t))}catch{}}function N(t,e={},a=[]){let o=document.createElement(t);for(let s in e)s==="class"?o.className=e[s]:s==="text"?o.textContent=e[s]:o.setAttribute(s,e[s]);for(let s of a)o.append(s);return o}function to(t,e){if(typeof t!="number")return String(t);let a=String(e??.01),o=a.includes("e-")?Number(a.split("e-")[1]):a.includes(".")?a.split(".")[1].length:0;return t.toFixed(Math.min(5,o))}function oo(t){let e=a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0");return`#${e(t[0])}${e(t[1])}${e(t[2])}`}function ao(t){let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function ct(t,e,a={}){let o=Qt(),s=a.open??!1,i=Ge.includes(o.tab)?o.tab:Ge[0],C=new Map,x=N("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[N("span",{class:"kd-toggle-dot"}),N("span",{text:"Debug"})]),d=N("div",{class:"kd-tabs",role:"tablist"}),k=N("div",{class:"kd-body",role:"tabpanel"}),z=N("span",{class:"kd-status","aria-live":"polite"}),c=N("button",{type:"button",class:"kd-btn",text:"Reset tab"}),m=N("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=N("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),S=N("div",{class:"kd-footer"},[c,m,y,z]),n=N("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});n.hidden=!0;let h=N("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[d,k,n,S]);h.hidden=!0,t.append(x,h);let u=new Map;for(let f of Ge){let H=N("button",{type:"button",class:"kd-tab",role:"tab",text:f});H.addEventListener("click",()=>w(f)),u.set(f,H),d.append(H)}function R(f){s=f,h.hidden=!s,x.setAttribute("aria-expanded",String(s)),x.classList.toggle("is-open",s),s&&(T(),u.get(i).scrollIntoView({block:"nearest",inline:"center"}))}x.addEventListener("click",()=>R(!s));function w(f){i=f,o.tab=f,eo(o),T(),u.get(f).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function T(){for(let[P,g]of u)g.classList.toggle("is-active",P===i),g.setAttribute("aria-selected",String(P===i));C.clear(),k.textContent="",n.hidden=!0;let f=e.list(i).filter(P=>!P.hidden);if(!f.length){k.append(N("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let H=null;for(let P of f)P.group&&P.group!==H&&(H=P.group,k.append(N("h3",{class:"kd-group",text:H}))),k.append(j(P))}function j(f){let H=`kd-${f.id.replace(/[^a-z0-9]/gi,"-")}`;if(f.type==="button"){let M=N("button",{type:"button",class:"kd-btn kd-btn-wide",text:f.label});return M.addEventListener("click",()=>e.press(f.id)),N("div",{class:"kd-row kd-row-button"},[M])}let P=N("label",{class:"kd-label",for:H,text:f.label});if(f.type==="readout"){let M=N("output",{class:"kd-readout",id:H});return C.set(f.id,()=>M.textContent=String(e.get(f.id))),C.get(f.id)(),N("div",{class:"kd-row"},[P,M])}if(f.type==="toggle"){let M=N("input",{type:"checkbox",id:H,class:"kd-check"});return M.addEventListener("change",()=>e.set(f.id,M.checked)),C.set(f.id,()=>M.checked=!!e.get(f.id)),C.get(f.id)(),N("div",{class:"kd-row kd-row-toggle"},[P,M])}if(f.type==="select"){let M=N("select",{id:H,class:"kd-select"});for(let K of f.options){let E=typeof K=="object"?K.value:K,ae=typeof K=="object"?K.label:K;M.append(N("option",{value:E,text:ae}))}return M.addEventListener("change",()=>e.set(f.id,M.value)),C.set(f.id,()=>M.value=String(e.get(f.id))),C.get(f.id)(),N("div",{class:"kd-row"},[P,M])}if(f.type==="color"){let M=N("input",{type:"color",id:H,class:"kd-color"}),K=f.scale??1;return M.addEventListener("input",()=>e.set(f.id,ao(M.value).map(E=>E*K))),C.set(f.id,()=>M.value=oo(e.get(f.id).map(E=>E/K))),C.get(f.id)(),N("div",{class:"kd-row"},[P,M])}let g=N("input",{type:"range",id:H,class:"kd-range",min:f.min,max:f.max,step:f.step??.01}),B=N("output",{class:"kd-value",for:H});return g.addEventListener("input",()=>e.set(f.id,parseFloat(g.value))),C.set(f.id,()=>{let M=e.get(f.id);g.value=M,B.textContent=to(M,f.step??.01)+(f.unit?` ${f.unit}`:"")}),C.get(f.id)(),N("div",{class:"kd-row kd-row-range"},[P,g,B])}e.onAny(f=>{let H=C.get(f);H&&H()});function p(f){z.textContent=f,clearTimeout(p.t),p.t=setTimeout(()=>z.textContent="",1800)}return c.addEventListener("click",()=>{e.reset(i),p(`${i} reset`)}),m.addEventListener("click",()=>{e.reset(),p("All reset")}),y.addEventListener("click",async()=>{let f=JSON.stringify(e.exportValues(),null,2);try{await navigator.clipboard.writeText(f),p("Copied")}catch{n.hidden=!1,n.value=f,n.focus(),n.select(),p("Select and copy")}}),R(s),{setOpen:R,selectTab:w,refresh:T,get isOpen(){return s},get activeTab(){return i},setVisible(f){t.style.display=f?"":"none"}}}var ft=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var J=Ve(He());var $=Ve(He()),pt=16;function mt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}var ro=Array.from({length:pt},(t,e)=>[mt(e+1,2)-.5,mt(e+1,3)-.5]),lo=`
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
}`;function gt(t){let e=new $.ShaderMaterial({vertexShader:lo,fragmentShader:no,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new $.Vector3},uHub:{value:Array.from({length:5},()=>new $.Vector2)},uTurn:{value:Array.from({length:5},()=>new $.Vector4)},uFull:{value:new $.Vector2(1,1)},uSmall:{value:new $.Vector2(1,1)},uShift:{value:new $.Vector2},uTake:{value:new $.Vector4(.2,1,0,1.25)},uUnproject:{value:new $.Matrix4},uPastVP:{value:new $.Matrix4},uEye:{value:new $.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new $.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=e.uniforms,o=[],s=0,i=0,C=0,x=new $.Matrix4,d=new $.Matrix4,k=[];function z(c){let{x:m,y}=a.uFull.value;c.forEach((S,n)=>{if(n>=a.uHub.value.length)return;let h=S.rotation.z,u=Math.atan2(Math.sin((k[n]??h)-h),Math.cos((k[n]??h)-h));k[n]=h;let R=d.multiplyMatrices(x,S.parent.matrixWorld).elements,w=(O,X)=>{let le=R[3]*O+R[7]*X+R[15];return[((R[0]*O+R[4]*X+R[12])/le*.5+.5)*m,((R[1]*O+R[5]*X+R[13])/le*.5+.5)*y]},T=w(0,0),j=w(1,0),p=w(0,1),f=j[0]-T[0],H=p[0]-T[0],P=j[1]-T[1],g=p[1]-T[1],B=f*g-H*P||1e-9,M=Math.cos(u)-1,K=Math.sin(u),E=g/B,ae=-H/B,Z=-P/B,D=f/B,A=M*E-K*Z,V=M*ae-K*D,I=K*E+M*Z,U=K*ae+M*D;a.uHub.value[n].set(T[0],T[1]),a.uTurn.value[n].set(f*A+H*I,f*V+H*U,P*A+g*I,P*V+g*U)})}return{material:e,uniforms:a,setSize(c,m){this.release();let y={type:$.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:$.LinearFilter,magFilter:$.LinearFilter,generateMipmaps:!1};o=[new $.WebGLRenderTarget(c,m,y),new $.WebGLRenderTarget(c,m,y)],a.uFull.value.set(c,m)},restart(c=0){i=Math.min(i,c)},shift(c,m,y){let S=ro[C%pt];C++,a.uShift.value.set(S[0],S[1]),a.uSmall.value.set(m,y);let n=c.projectionMatrix.elements;return n[8]-=2*S[0]/m,n[9]-=2*S[1]/y,a.uShift.value},gather(c,m,y,S,n,h=null){return a.tNow.value=c,a.tDepth.value=h,a.uSky.value=h?1:0,a.uRange.value.set(y.near,y.far),a.tPast.value=o[s].texture,a.uTake.value.y=1/(i+1)>.06?1/(i+1):0,a.uTake.value.z=S&&i>0?1:0,x.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),z(n),a.tBefore.value=m,a.uShiftBefore.value.z=S||i===0||!m?0:1,a.uUnproject.value.copy(x).invert(),a.uEye.value.setFromMatrixPosition(y.matrixWorld),t(e,o[1-s]),a.uPastVP.value.copy(x),a.uShiftBefore.value.set(a.uShift.value.x,a.uShift.value.y,0),s=1-s,i++,o[s].texture},release(){for(let c of o)c.dispose();o=[],i=0},dispose(){this.release(),e.dispose()}}}var io=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ho=`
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
}`,uo=`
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
}`;function vt(t,e,a={}){let o=new J.Mesh(new J.PlaneGeometry(2,2),null);o.frustumCulled=!1;let s=new J.Scene;s.add(o);let i=new J.OrthographicCamera(-1,1,1,-1,0,1),C=(D,A)=>new J.ShaderMaterial({vertexShader:io,fragmentShader:D,uniforms:A,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=C(ho,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),d=C(uo,{tSrc:{value:null},uTexel:{value:new J.Vector2}}),k=C(co,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new J.Vector2}}),z=C(fo,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new J.Vector2(1,1)}}),c=null,m=null,y=null,S=[],n=[],h={w:0,h:0,msaa:-1,scale:1},u=null,R={w:0,h:0},w=null,T=5,j={value:.6};function p(D,A,V,I=null){if(y=null,h.w===D&&h.h===A&&h.msaa===V&&h.scale===I)return;h={w:D,h:A,msaa:V,scale:I},ae(),R={w:Math.max(2,Math.round(D*(I??1))),h:Math.max(2,Math.round(A*(I??1)))},I!==null&&(w=gt(H),w.setSize(D,A)),c=new J.WebGLRenderTarget(R.w,R.h,{type:J.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:a.skyMask&&w?new J.DepthTexture(R.w,R.h):null}),c.texture.minFilter=J.LinearFilter,c.texture.magFilter=J.LinearFilter,m=w?c.clone():null,u=null;let U=Math.max(2,Math.floor(D/2)),O=Math.max(2,Math.floor(A/2));for(let X=0;X<T;X++){let le={type:J.HalfFloatType,depthBuffer:!1,minFilter:J.LinearFilter,magFilter:J.LinearFilter};S.push(new J.WebGLRenderTarget(U,O,le)),X<T-1&&n.push(new J.WebGLRenderTarget(U,O,le)),U=Math.max(2,Math.floor(U/2)),O=Math.max(2,Math.floor(O/2))}z.uniforms.uResolution.value.set(D,A)}function f(D){if(w){R.w=Math.max(2,Math.round(c.width*D)),R.h=Math.max(2,Math.round(c.height*D));for(let A of[c,m])A.viewport.set(0,0,R.w,R.h),A.scissor.set(0,0,R.w,R.h),A.scissorTest=D<1;u=null}}function H(D,A){o.material=D,t.setRenderTarget(A),t.render(s,i)}function P(D,A,V={}){let I=z.uniforms;I.uExposure.value=e.get("light.exposure"),I.uContrast.value=e.get("light.contrast"),I.uSaturation.value=e.get("light.saturation"),I.uRedLimit.value=a.redLimit?e.get(a.redLimit):1,I.uVignette.value=e.get("light.vignette"),I.uGrain.value=e.get("light.grain"),I.uGrainColor.value=e.get("light.grainColor"),I.uSeed.value=V.grainSeed??0;let U=e.get("light.glare"),O=V.bloom!==!1&&(e.get("light.bloom")>0||U>0);I.uGlare.value=O?U:0,I.uHalo.value=O?1:0,I.uSoft.value=e.get("light.softness")*h.w/2752,I.uSharp.value=w?j.value:0,I.uSmooth.value=e.get("light.smoothing")*h.w/2752,w&&V.restart!==void 0&&w.restart(V.restart),w&&([c,m]=[m,c],w.shift(A,R.w,R.h),V.gathering.value=1),t.setRenderTarget(c),t.clear(),t.render(D,A);let X=c.texture;if(w&&(A.updateProjectionMatrix(),V.gathering.value=0,X=w.gather(c.texture,u,A,V.moved,V.rotors||[],c.depthTexture),u=c.texture),V.hold){g={picture:X,opts:V,bloomOn:O,glare:U},t.setRenderTarget(null);return}E(X,V,O,U,w&&c.depthTexture?1:0,0)}let g=null;function B(D){if(!g)return!1;let A=g;return g=null,E(D||A.picture,A.opts,A.bloomOn,A.glare,D?0:w&&c.depthTexture?1:0,D?1:0,A.picture,A.veil),!0}function M(D,A,V,I){if(V&&A.keepBloom&&y)return y;if(V){x.uniforms.tSrc.value=D,x.uniforms.uThreshold.value=e.get("light.bloomThreshold"),x.uniforms.uBloom.value=e.get("light.bloom"),x.uniforms.uGlare.value=I,H(x,S[0]);for(let O=1;O<T;O++)d.uniforms.tSrc.value=S[O-1].texture,d.uniforms.uTexel.value.set(.5/S[O-1].width,.5/S[O-1].height),H(d,S[O]);let U=S[T-1];for(let O=T-2;O>=0;O--)k.uniforms.tSrc.value=U.texture,k.uniforms.tAdd.value=S[O].texture,k.uniforms.uTexel.value.set(1/U.width,1/U.height),H(k,n[O]),U=n[O];return y=U.texture,y}return y=null,S[0].texture}function K(){return g?(g.veil||(g.veil=M(g.picture,g.opts,g.bloomOn,g.glare)),t.setRenderTarget(null),g.bloomOn?{texture:g.veil,keep:1-g.glare*2.3}:null):null}function E(D,A,V,I,U,O,X=D,le=null){let ne=z.uniforms;ne.tBloom.value=le||M(X,A,V,I),ne.tScene.value=D,ne.uSky.value=U,ne.uHost.value=O,H(z,A.output??null),t.setRenderTarget(null)}function ae(){for(let D of[c,m])D&&(D.depthTexture&&D.depthTexture.dispose(),D.dispose());m=null,w&&w.dispose(),w=null;for(let D of S)D.dispose();for(let D of n)D.dispose();S=[],n=[]}return{sharp:j,passes:()=>[{root:s,camera:i,mesh:o,materials:[x,d,k,z,...w?[w.material]:[]]}],setSize:p,setShare:f,render:P,finish:B,veil:K,get held(){return g},dispose:ae,get temporal(){return w},get small(){return R},get sceneTarget(){return c},get bloomTexture(){return y}}}var wt=`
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
`;var Je={};_e(Je,{create:()=>Co});function mo(t,e){let a=new Float32Array(t*t*t*3);for(let o=0;o<t*t*t;o++){let s=e()*2-1,i=e()*Math.PI*2,C=Math.sqrt(1-s*s);a[o*3]=C*Math.cos(i),a[o*3+1]=C*Math.sin(i),a[o*3+2]=s}return a}function Xe(t,e,a,o,s){let i=mo(a,s),C=a/e,x=new Float32Array(e),d=new Int32Array(e),k=new Float32Array(e);for(let c=0;c<e;c++){let m=(c+.5)*C,y=Math.floor(m),S=m-y;d[c]=y%a,k[c]=S,x[c]=S*S*S*(S*(S*6-15)+10)}let z=0;for(let c=0;c<e;c++){let m=d[c],y=(m+1)%a,S=k[c],n=x[c];for(let h=0;h<e;h++){let u=d[h],R=(u+1)%a,w=k[h],T=x[h],j=(m*a+u)*a,p=(m*a+R)*a,f=(y*a+u)*a,H=(y*a+R)*a;for(let P=0;P<e;P++,z++){let g=d[P],B=(g+1)%a,M=k[P],K=x[P],E;E=(j+g)*3;let ae=i[E]*M+i[E+1]*w+i[E+2]*S;E=(j+B)*3;let Z=i[E]*(M-1)+i[E+1]*w+i[E+2]*S;E=(p+g)*3;let D=i[E]*M+i[E+1]*(w-1)+i[E+2]*S;E=(p+B)*3;let A=i[E]*(M-1)+i[E+1]*(w-1)+i[E+2]*S;E=(f+g)*3;let V=i[E]*M+i[E+1]*w+i[E+2]*(S-1);E=(f+B)*3;let I=i[E]*(M-1)+i[E+1]*w+i[E+2]*(S-1);E=(H+g)*3;let U=i[E]*M+i[E+1]*(w-1)+i[E+2]*(S-1);E=(H+B)*3;let O=i[E]*(M-1)+i[E+1]*(w-1)+i[E+2]*(S-1),X=ae+(Z-ae)*K,le=D+(A-D)*K,ne=V+(I-V)*K,W=U+(O-U)*K,ue=X+(le-X)*T,L=ne+(W-ne)*T;t[z]+=(ue+(L-ue)*n)*o*1.55}}}}var po=t=>t<0?0:t>1?1:t;function go(t,e,a){let o=a.length,s=0,i=0;for(let d=0;d<o;d++)s+=a[d],i+=a[d]*a[d];let C=s/o,x=.15/Math.sqrt(i/o-C*C);for(let d=0;d<o;d++)t[d*4+e]=Math.round(po(.5+(a[d]-C)*x)*255)}function xt(t,e=64){let a=e*e*e,o=new Uint8Array(a*4),s=new Float32Array(a),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let C=0;C<4;C++){s.fill(0);let[x,d,k]=i[C];Xe(s,e,x,.5,t),Xe(s,e,d,.3,t),Xe(s,e,k,.2,t),go(o,C,s)}return{data:o,size:e}}var Ye=`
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
${Ye}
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
${t?Ye:""}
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
}`;function kt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}async function Co(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:i}=t,C=t.options.clouds!=="0",x={tCloudNoise:{value:null},uCloudA:{value:new e.Vector4(1.8,2.4,0,5)},uCloudB:{value:new e.Vector4(1,1,.1,1)},uCloudC:{value:new e.Vector4(0,0,0,1)},uCloudD:{value:new e.Vector4(0,-1,.014,0)},uCloudE:{value:new e.Vector4(0,0,0,0)},uCloudF:{value:new e.Vector4(0,0,0,0)},uCloudG:{value:new e.Vector4(1,1,0,0)}},d=5,k=()=>{t.envDirty=!0},z=l=>i.define({tab:"Sky",group:"Clouds",...l});z({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:l=>(x.uCloudA.value.z=(l-.5)*2,k())}),z({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:l=>(x.uCloudA.value.w=d*l,k())}),z({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:l=>(x.uCloudB.value.x=1/l,k())}),z({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:l=>x.uCloudB.value.y=l}),z({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:l=>(x.uCloudB.value.z=l,k())}),z({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:l=>(x.uCloudA.value.x=l/1e3,k())}),z({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:l=>(x.uCloudA.value.y=l/1e3,k())}),z({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:l=>(x.uCloudG.value.set(1+5*l,1+Math.min(1,l/.15),0,0),k())}),z({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:l=>(x.uCloudC.value.w=l,k())}),z({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),z({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),z({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let c=l=>i.define({tab:"Quality",order:20,group:"Clouds",...l});c({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:t.quality.cloudSteps,onChange:l=>t.leveling()||(t.quality.cloudSteps=l)}),c({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:t.quality.cloudScale,onChange:l=>t.leveling()||(t.quality.cloudScale=l,E())});let m={2:"a quarter",4:"a sixteenth"};c({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:m[t.quality.cloudCell]||m[2],options:Object.values(m),onChange:l=>t.leveling()||(t.quality.cloudCell=l===m[4]?4:2)}),c({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:t.quality.cloudEvery||1,onChange:l=>t.leveling()||(t.quality.cloudEvery=l)}),z({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:l=>(x.uCloudE.value.x=l,k())}),z({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:l=>(x.uCloudD.value.w=l,k())}),z({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:l=>(x.uCloudE.value.y=l,k())}),z({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:l=>(x.uCloudE.value.z=l,k())}),z({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:l=>(x.uCloudE.value.w=l,k())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:l=>(x.uCloudB.value.w=l,k())});let y=null;if(C){let l=xt(t.rng("cloud-noise"),64);y=new e.Data3DTexture(l.data,l.size,l.size,l.size),y.format=e.RGBAFormat,y.type=e.UnsignedByteType,y.minFilter=y.magFilter=e.LinearFilter,y.wrapS=y.wrapT=y.wrapR=e.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,x.tCloudNoise.value=y}let S=new e.PlaneGeometry(2,2),n=new e.Mesh(S,null);n.frustumCulled=!1;let h=new e.Scene;h.add(n);let u=new e.OrthographicCamera(-1,1,1,-1,0,1),R=(l,_)=>new e.ShaderMaterial({vertexShader:wo,fragmentShader:l,uniforms:_,depthTest:!1,depthWrite:!1}),w={uCamBasis:{value:new e.Matrix3},uProjInv:{value:new e.Vector4(1,1,0,0)},uBufRes:{value:new e.Vector2(8,8)},uPixel:{value:new e.Vector3(1,.5,.5)}},T=null,j=null;C&&(T=R(xo,{...s,...x,...w,uPixel:{value:new e.Vector3(1,.5,.5)},uCamPosKm:{value:new e.Vector3},uSeq:{value:0},uSteps:{value:48}}),j=R(yo,{...w,uPixel:{value:new e.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new e.Vector2(8,8)},uBlend:{value:new e.Vector3(1,1,1)},uPrevVP:{value:new e.Matrix4},uTravel:{value:new e.Vector3(0,0,3.5)}}));let p={type:e.HalfFloatType,format:e.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1},f=0,H=0,P=null,g=null,B=[null,null],M=0,K=!1;function E(){let l=Math.max(8,Math.round(t.size.width*t.quality.cloudScale)),_=Math.max(8,Math.round(t.size.height*t.quality.cloudScale));if(!(l===f&&_===H)){f=l,H=_;for(let te of[P,g,B[0],B[1]])te&&te.dispose();P=null,g=null,B=[new e.WebGLRenderTarget(l,_,p),new e.WebGLRenderTarget(l,_,p)];for(let te of B)te.texture.wrapS=te.texture.wrapT=e.ClampToEdgeWrapping;K=!1,w.uBufRes.value.set(l,_),ae.uniforms.uCloudTex.value.set(l,_,0)}}let ae=new e.ShaderMaterial({uniforms:{...s,tClouds:{value:null},uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:{value:new e.Matrix4}},vertexShader:bt,fragmentShader:ko,depthTest:!0,depthWrite:!1,side:e.DoubleSide}),Z=new e.Mesh(S,ae);Z.frustumCulled=!1,Z.renderOrder=1e3,Z.name="sky",a.add(Z);let D=new e.ShaderMaterial({uniforms:{...s,...x},vertexShader:bt,fragmentShader:So(C),depthTest:!1,depthWrite:!1,side:e.DoubleSide}),A=new e.Scene,V=new e.Mesh(S,D);V.frustumCulled=!1,A.add(V);let I=new e.WebGLCubeRenderTarget(64,{type:e.HalfFloatType}),U=new e.CubeCamera(.1,10,I),O=new e.PMREMGenerator(o),X=null,le=new e.CubeTexture;le.isPMREMTexture=!0,le.mipmaps=[256,128,64,32,16,8].map(l=>({width:l,height:l})),a.environment=le;let ne=-10,W=null;function ue(){let l=t.pass;t.pass="environment",U.update(o,A),t.pass=l,X=O.fromCubemap(I.texture,X),a.environment=X.texture,t.envDirty=!1,t.envEpoch++,W=s.uTime.value}let L=Math.PI/180,F=new e.Matrix4,G=new e.Matrix4,v=new e.Matrix4,q=new e.Matrix4,Y=new e.Vector3,ie=-1,ee=null,se=0,de=0,r=0,b={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let l=0;l<16;l++){let[_,te]=b[2][l%4],[ye,Se]=b[2][l>>2];b[4].push([2*_+ye,2*te+Se])}function Q(l){let _=s.uWindDir.value,te=s.uWindSpeed.value/3*l/1e3,ye=i.get("clouds.drift")*te,Se=i.get("clouds.lowDrift")*te;x.uCloudC.value.x=_.x*ye,x.uCloudC.value.y=_.y*ye,x.uCloudF.value.x=_.x*Se,x.uCloudF.value.y=_.y*Se,x.uCloudC.value.z=l*.001*i.get("clouds.evolve");let me=s.uSunDir.value,be=Math.hypot(me.x,me.z)||1;x.uCloudD.value.x=me.x/be,x.uCloudD.value.y=me.z/be,x.uCloudD.value.z=1/70*(.35+.65*(s.uHaze.value.x/t.CONFIG.ATMOSPHERE.hazeDensity))}function he(l){let _=l.matrixWorld.elements;w.uCamBasis.value.set(_[0],_[4],_[8],_[1],_[5],_[9],_[2],_[6],_[10]);let te=l.projectionMatrix.elements;w.uProjInv.value.set(1/te[0],1/te[5],te[8],te[9]),T.uniforms.uCamPosKm.value.setFromMatrixPosition(l.matrixWorld).multiplyScalar(.001)}function ce(l,_){n.material=l,o.setRenderTarget(_),o.render(h,u)}function ve(l,_,te,ye,Se){let me;if(l===1)P||(P=new e.WebGLRenderTarget(f,H,p)),me=P;else{let et=Math.ceil(f/l);g&&g.width!==et&&(g.dispose(),g=null),g||(g=new e.WebGLRenderTarget(et,Math.ceil(H/l),p)),me=g}let be=l===1?[0,0]:b[l][_%(l*l)],Ke=kt(_%64+1,2),Te=kt(_%64+1,3);T.uniforms.uPixel.value.set(l,be[0]+Ke,be[1]+Te),T.uniforms.uSeq.value=_*.61803398875%1,T.uniforms.uSteps.value=Math.round(t.quality.cloudSteps),ce(T,me);let De=B[M],Pe=B[1-M],Re=j.uniforms;Re.tMarch.value=me.texture,Re.tHistory.value=De.texture,Re.uMarchRes.value.set(me.width,me.height),Re.uPixel.value.set(l,be[0],be[1]),Re.uBlend.value.set(te,ye,Se?1:0),Re.uPrevVP.value.copy(G),ce(j,Pe),M=1-M,K=!0,ae.uniforms.tClouds.value=Pe.texture,ae.uniforms.uCloudTex.value.z=1}function fe(){let l=t.camera,_=s.uTime.value;E(),Q(_);let te=Math.round(t.quality.cloudEvery||1);if(te>1&&!t.isShot&&K&&t.accumEpoch===ie&&ee!==null&&_!==ee&&t.frame%te!==te-1)return;he(l),F.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),ae.uniforms.uMainVP.value.copy(F);let ye=t.accumEpoch!==ie||!K,Se=!v.equals(l.matrixWorld)||!q.equals(l.projectionMatrix)||_!==ee,me=ee===null?0:_-ee,be=i.get("clouds.drift")*(s.uWindSpeed.value/3)*me/1e3;j.uniforms.uTravel.value.set(s.uWindDir.value.x*be,s.uWindDir.value.y*be,x.uCloudA.value.x+.72*x.uCloudA.value.y),ie=t.accumEpoch,ee=_,v.copy(l.matrixWorld),q.copy(l.projectionMatrix);let Ke=o.getRenderTarget();if(t.isShot){if(ye||Se){for(let Te=0;Te<yt;Te++)ve(1,Te,1/(Te+1),1,!0);se=yt}}else if(!ye&&!Se)se<vo&&(ve(1,se,1/(se+5),1,!0),se++);else{(ye||Math.abs(me)>.5)&&(de=0);let Te=[1,.5,.34,.25,.12,.06][de]??0,De=t.quality.cloudCell===4?4:2,Pe=Math.max(De===4?.2:.1,1/(1+Math.floor(de/(De*De))));ve(De,r,Pe,K?Te:1,!1),r++,de++,se=0}G.copy(F),o.setRenderTarget(Ke)}t.passes?.push({root:h,camera:u,mesh:n,materials:C?[T,j]:[]},{root:A,camera:U.children[0],mesh:V,materials:[D]},{compile:()=>O.compileCubemapShader()}),E();for(let l of i.list())l.id.startsWith("clouds.")&&l.onChange&&l.onChange(l.value);return{framesToConverge:1,update(){},prerender(){C?fe():Q(s.uTime.value);let l=performance.now()/1e3,_=s.uTime.value;if((W===null||(t.isShot?_!==W:Math.abs(_-W)>20))&&(t.envDirty=!0),t.envDirty&&(t.isShot||l-ne>.4)){ne=l;let te=o.getRenderTarget();ue(),o.setRenderTarget(te)}},resize(){E()},setQuality(){t.showQuality("clouds.steps",t.quality.cloudSteps),t.showQuality("quality.cloudScale",t.quality.cloudScale),t.showQuality("quality.cloudCell",m[t.quality.cloudCell]||m[2]),t.showQuality("quality.cloudEvery",t.quality.cloudEvery||1),E()},dispose(){a.remove(Z),(a.environment===le||a.environment===X?.texture)&&(a.environment=null),S.dispose(),ae.dispose(),D.dispose(),T&&T.dispose(),j&&j.dispose(),y&&y.dispose();for(let l of[P,g,B[0],B[1],X])l&&l.dispose();I.dispose(),O.dispose()}}}var Ze={};_e(Ze,{create:()=>Bo});var Ct="data:image/png;base64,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";var To=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ae=`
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
}`,Eo=`
#define SLOPE_K (1.0 / 60.0)
${Ae}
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
}`,Mo=`
#define SLOPE_K (1.0 / 60.0)
${Ae}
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
}`,Do=`
#define SLOPE_K (1.0 / 40.0)
${Ae}
float height(vec2 uv) {
  // Short crossing wave trains, bent by noise so that no line runs straight across the picture.
  vec2 w = uv + 0.035 * vec2(pfbm(uv * 4.0, 4.0), pfbm(uv * 4.0 + 2.9, 4.0));
  float h = 0.30 * sin(6.2832 * (5.0 * w.x + 2.0 * w.y))
    + 0.24 * sin(6.2832 * (-3.0 * w.x + 7.0 * w.y) + 1.3)
    + 0.18 * sin(6.2832 * (9.0 * w.x - 4.0 * w.y) + 4.1)
    + 0.13 * sin(6.2832 * (13.0 * w.x + 6.0 * w.y) + 2.2)
    + 0.30 * (pfbm(uv * 12.0, 12.0) - 0.5);
  return clamp(0.5 + 0.45 * h, 0.0, 1.0);
}`,Ro=`
#define SLOPE_K (1.0 / 24.0)
${Ae}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`,Ho=`
#define SLOPE_K (1.0 / 40.0)
${Ae}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`,we={hummock:{frag:Ro,k:24},ripple:{frag:Eo,k:60,crests:18},lumps:{frag:Mo,k:60},wave:{frag:Do,k:40},grain:{frag:Ho,k:40}};function zt(t,e,a){let{THREE:o,renderer:s}=t,i=new o.Mesh(new o.PlaneGeometry(2,2),null);i.frustumCulled=!1;let C=new o.Scene;C.add(i);let x=new o.OrthographicCamera(-1,1,1,-1,0,1),d=s.getRenderTarget(),k={};for(let z of Object.keys(we)){let c=z==="wave"||z==="hummock"||z==="grain"?Math.min(e,256):e,m=new o.WebGLRenderTarget(c,c,{type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,anisotropy:a,colorSpace:o.NoColorSpace});m.texture.name=`waddenzee ${z}`;let y=new o.ShaderMaterial({vertexShader:To,fragmentShader:we[z].frag,uniforms:{uTexel:{value:1/c}},depthTest:!1,depthWrite:!1,toneMapped:!1});i.material=y,s.setRenderTarget(m),s.render(C,x),y.dispose(),k[z]=m}return s.setRenderTarget(d),i.geometry.dispose(),k.dispose=()=>{for(let z of Object.keys(we))k[z].dispose()},k}var Fo=.7,Go=.135,Et=`
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Tt={1:[[.45,1]],3:[[-.9,.27],[.2,.46],[1.3,.27]],5:[[-1.5,.1],[-.7,.24],[0,.32],[.7,.24],[1.5,.1]]},Ao=`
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
}`,Lo=`
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;function Mt(t){let a=Tt[t.taps]||Tt[1],o=(a.length-1)/2,s=a.map(([i,C],x)=>`  wzFacet(slopeWet, ${i.toFixed(2)} * sigma, ${C.toFixed(2)}, V, Vh, base, gloss, ${t.bicubic&&x===o?"step(0.9, soak)":"0.0"}, sum, wsum);`).join(`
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
uniform vec4 uFilm;          // x: roughness of water and soaked sand (slope), y: how well soaked sand mirrors (1: as the water), z: height of the hand-wide dimples (m)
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

${t.bicubic?Ao:Lo}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
float wzSatin; // 1 on sand that is only damp, 0 on water: see wzSky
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
  // What mirrors the very lowest of it is water far off, seen through that same haze: it shows the
  // haze and none of the shapes of the clouds.
  col = mix(col, uVeilColor, 0.8 * (1.0 - smoothstep(0.015, 0.045, d.y)));
  // Water this shallow gives the sky back a little dimmer and warmer than it is.
  // Sand that is only damp is a rough mirror: what it gives back is drawn from much more of the
  // sky than the strip low over the horizon, and so cooler and greyer than what a pool shows.
  return col * uTint * mix(vec3(1.0), vec3(0.74, 0.96, 1.22), wzSatin);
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
  vec2 luv = vec2(g.x / fwd * (0.5 / ${Fo.toFixed(3)}) + 0.5, uCam0.y / fwd / ${Go.toFixed(4)});
  float inMap = step(0.01, g.y) * smoothstep(0.0, 0.05, luv.x) * smoothstep(1.0, 0.95, luv.x) * smoothstep(1.0, 0.93, luv.y);
  // How much ground one pixel covers along its longer side (m).
  float footprint = max(length(dFdx(vWorld.xz)), length(dFdy(vWorld.xz)));

  // The small relief. The ripple marks lie across the view, turned a little.
  float cr = cos(uRipple.w), sr = sin(uRipple.w);
  vec2 gr = vec2(cr * g.x - sr * g.y, sr * g.x + cr * g.y);
  vec2 uvA = gr / uRipple.x;
  vec2 uvB = g / 2.4;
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
  vec4 lay = texture2D(tLayout, clamp(luv, 0.002, 0.998));
  float wet = mix(uWater.w, lay.r, inMap);
  float glitter = lay.g * inMap;
  // Far off the flat is bars of sand between long pools, which seen this low are thin strips of
  // water stacked over each other, each a few pixels high. They are laid out in the map's own
  // space (to the side over forward, eye height over forward), where a strip keeps its size in the
  // picture, and lie fixed on the ground all the same.
  vec2 fuv = vec2(g.x / fwd, uCam0.y / fwd);
  float farK = 1.0 - smoothstep(0.01, 0.028, fuv.y);
  vec4 Hf = texture2D(tHummock, fuv * vec2(0.8, 75.0) + 0.17);
  // What the map holds of it is a blur; the strips themselves are thinner than its cells. So far
  // off the map only says how wet it is on the whole, and the strips are drawn: long, thin, and
  // none of them much brighter than the next.
  float strips = mix(0.08, 0.5, smoothstep(0.44, 0.56, Hf.b));
  wet = mix(wet, clamp(strips + 0.5 * (wet - 0.35) + uFar.x, 0.0, 0.59), farK * uFar.y);
  // The creek: one narrow channel that runs in from the left, where the photo has it. The map's
  // blur would smear it over the sand beside it, so it is drawn as a line, and the sand along it
  // is wet but not under water.
  float creekQ = fuv.x < -0.4686 ? mix(0.0612, 0.0904, (fuv.x + 0.4686) / -0.2358) : mix(0.0612, 0.0451, (fuv.x + 0.4686) / 0.3073);
  creekQ += (slow.b - 0.5) * 0.002 + fuv.y * (0.02 * sin(fuv.x * 43.0) + 0.012 * sin(fuv.x * 101.0 + 1.3));
  float creekWide = 0.024 * (0.3 + 1.4 * smoothstep(0.15, 0.85, Hm.b));
  float creekOff = abs(fuv.y - creekQ) / (creekWide * fuv.y);
  float creekEnd = smoothstep(-0.17, -0.23, fuv.x);
  // What the map holds of the creek is a smear beside it: only the line counts.
  wet = min(wet, mix(0.3, 1.0, max(smoothstep(2.0, 9.0, abs(fuv.y - creekQ) / (0.036 * fuv.y)), 1.0 - creekEnd)));
  wet = max(wet, (1.0 - smoothstep(0.6, 1.0, creekOff)) * creekEnd * 0.95);


  // Marks are strongest on sand that drains last, and fade under standing water and on the high banks.
  float markAmt = (0.35 + 0.65 * smoothstep(0.08, 0.45, wet)) * (1.0 - 0.85 * smoothstep(0.6, 0.8, wet)) * (0.55 + 0.9 * slow.b);
  float hR = uRipple.y * markAmt;
  // Casts and shells lie on drained sand, thickest in patches.
  float castAmt = uLumps.w * (1.0 - 0.6 * smoothstep(0.22, 0.42, wet)) * (1.0 - smoothstep(0.5, 0.6, wet)) * (0.6 + 0.4 * smoothstep(0.2, 0.55, 1.0 - slow.b)) * (1.0 - smoothstep(4.6, 7.0, fwd));
  float hL = uLumps.y * castAmt;
  vec2 sA = (A.rg * 2.0 - 1.0) * (${we.ripple.k.toFixed(1)} * hR / uRipple.x);
  vec2 sB = (B.rg * 2.0 - 1.0) * (${we.lumps.k.toFixed(1)} * hL / 2.4);
  float varA = max(A.a - dot(A.rg * 2.0 - 1.0, A.rg * 2.0 - 1.0), 0.0) * pow(${we.ripple.k.toFixed(1)} * hR / uRipple.x, 2.0);
  float varB = max(B.a - dot(B.rg * 2.0 - 1.0, B.rg * 2.0 - 1.0), 0.0) * pow(${we.lumps.k.toFixed(1)} * hL / 2.4, 2.0);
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
  // Beside the water they are full or dry, which makes its shore ragged; farther up the sand is
  // evenly damp and they hardly show.
  float hollow = ((P.b - 0.5) * 0.45 + (Gs.b - 0.5) * 0.8) * inPicture * mix(0.25, 1.0, smoothstep(0.3, 0.55, wet));
  // The map's wetness as height over the water (m). At 0.6 of it the water stands level with the
  // sand: the hollows of the small relief fill before that and its crests drown after, and a pool's
  // floor falls away a third faster.
  float over = 0.6 - wet;
  float h = (over > 0.0 ? over : 1.3 * over) * uWater.y + (Hm.b - 0.5) * hH + (Hd.b - 0.5) * hD + (A.b - 0.42) * hR + fleck * uFleck.y + hollow * uMottle.w - uWater.x;
  // A second, finer layer of marks close by.
  float near = 1.0 - smoothstep(4.0, 14.0, dist);
  vec4 A2 = texture2D(tRipple, vec2(gr.y, -gr.x) / (uRipple.x * 0.31) + 0.53);
  float hF = uRipple.z * near * (0.4 + 0.6 * markAmt);
  sA += (A2.gr * vec2(-1.0, 1.0) * 2.0 - vec2(-1.0, 1.0)) * (${we.ripple.k.toFixed(1)} * hF / (uRipple.x * 0.31));
  h += (A2.b - 0.42) * hF;
  // The slopes are in the pictures' own axes: turn them to the world's (x, z).
  vec2 sG = vec2(cr * sA.x + sr * sA.y, -sr * sA.x + cr * sA.y) + 0.35 * sB + sH + sD; // right, forward
  vec2 slope = uAxes.zw * sG.x + uAxes.xy * sG.y;

  // Clods and casts. Seen this low, what shows of one is its side, not the ground it covers: it
  // stands a hand high and hides a stride of sand behind it. So they are laid out where a cell is as
  // wide as a clod and as long as the sand one hides (a share of its distance, which is how far it
  // reaches up the picture), and each fills its cell as it would the view. They lie fixed on the
  // ground and grow toward the eye as anything does. Two sizes, the small ones many more.
  float along = log(fwd);
  // No two are the same shape: the swells' small picture bends each out of round.
  vec2 bend = (Hd.rg - 0.5) * 0.1;
  vec4 C1 = texture2D(tLumps, vec2(g.x / (uLumps.x * 1.5), along * 0.75) + 0.13 + bend);
  vec4 C2 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.38) + 0.57, along * 2.9 + 0.29) + bend * 1.6);
  vec4 C3 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.75) + 0.31, along * 1.5 + 0.77) - bend.yx * 1.3);
  float clodH = max(max(C1.b, C3.b), 0.7 * C2.b);
  float castSeen = max(max(smoothstep(0.08, 0.2, C1.b), smoothstep(0.08, 0.2, C3.b)), smoothstep(0.12, 0.26, C2.b));
  // Its top, toward the far side, catches the glow.
  float rim = castSeen * (1.0 - castSeen) * 4.0 * castAmt * smoothstep(0.1, 0.5, max(max(1.0 - 2.0 * C1.g, 1.0 - 2.0 * C3.g), 1.0 - 2.0 * C2.g));
  float onCast = max(castSeen * castAmt, fleck);
  h += (clodH - 0.06) * hL;
  // How wet the sand is: soaked at the water's edge, dry a finger's width above it. What stands
  // up out of it (a cast, a shell) drains first.
  float wetS = (1.0 - smoothstep(0.0, uWater.z, h)) * (1.0 - 0.8 * onCast);
  // Wet sand glitters: the puddles in its hollows, too small to draw one by one, mirror the sky
  // like the pools. Seen this low each is a dash a pixel high, and they come in drifts, where the
  // map says the photo glitters. A dash is as wide in the picture at any distance.
  float drift = texture2D(tGrain, fuv * vec2(2.2, 14.0) + 0.37).b;
  float many = uGlints * smoothstep(0.2, 0.9, glitter) * (1.0 - onCast) * inPicture * (0.5 + 0.5 * drift) * smoothstep(0.012, 0.03, fuv.y) * (1.0 - smoothstep(0.075, 0.1, fuv.y));
  float row = floor(gl_FragCoord.y);
  vec2 cellG = vec2(floor(fuv.x * 1400.0 + 7.3 * fract(row * 0.618)), row);
  float dice = fract(sin(dot(cellG, vec2(12.9898, 78.233))) * 43758.5453);
  // Most are smaller than a pixel and light it only in part.
  float glint = smoothstep(1.0 - many, 1.0, dice);
  // The creek runs, and its ripples catch the same light.
  float creek = (1.0 - smoothstep(0.3, 0.9, creekOff)) * creekEnd;
  glint = max(glint, 0.5 * creek);
  wetS = max(wetS, glint);

  // Wind ripples on standing water: faint, the water is a mirror.
  vec2 blown = uWindDir * (uTime * 0.05 * uWindSpeed / 3.0);
  vec4 W1 = texture2D(tWave, (vWorld.xz - blown) / uWave.x);
  vec4 W2 = texture2D(tWave, (vWorld.zx * vec2(1.0, -1.0) - blown.yx * 1.7) / (uWave.x * 2.3) + 0.37);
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

  // The sand's own color. Wet sand is darker than dry, a cast darker still. It is patchy at every
  // size, from the slow unevenness down to grains, and strewn with pale bits of shell; all of that
  // less where it is soaked and smoothed.
  float detail = 1.0 - 0.7 * wetS;
  vec4 Gr = texture2D(tGrain, g / 0.43);
  vec4 Gr2 = texture2D(tGrain, g.yx / 2.9 + 0.19);
  float patches = (slow.b - 0.5) * 0.8 + (Gr2.b - 0.5) * 0.4 + (Hm.b - 0.5) * 0.8 + (Hd.b - 0.5) * 0.4 + hollow * 0.3;
  float mottle = max(1.0 + uMottle.x * detail * patches, 0.3) * (1.0 + uMottle.y * detail * (Gr.b - 0.5));
  float shell = smoothstep(0.62, 0.85, texture2D(tLumps, g.yx / 0.71 + 0.23).b) * uMottle.z * (1.0 - 0.6 * wetS) * (1.0 - onCast);
  vec3 albedo = uSand * mix(1.0, uWave.w, wetS) * mix(1.0, uLumps.z, onCast) * mottle * (1.0 + 1.0 * rim);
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
  float damp = max(smoothstep(0.1, 0.5, wet), 0.25 * (1.0 - smoothstep(0.2, 0.45, Hm.b)) * smoothstep(0.03, 0.25, wet)) * (1.0 - 0.8 * onCast);
  // At the water's edge the film is the water's own surface: soaked sand there mirrors as fully as
  // the pool beside it, with the same ripples and the same light from below, so no shoreline shows.
  // From there the mirror fades out with height over the water, through damp, to dry.
  float soak = wetS * wetS;
  float gloss = max(uFilm.y * soak, uDamp.x * damp);
  base = mix(base, uBed, soak);
  // The film lies level over the sand's small relief: little of its slopes shows in the mirror, and
  // its roughness is the film's own, whatever the sand under it is like.
  float sigma = mix(uDamp.y, uFilm.x, wetS);
  vec2 slopeWet = mix(slope * 0.3 * (1.0 - wetS), wv, soak);
  wzSatin = 1.0 - soak;
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${s}
  vec3 col = sum / max(wsum, 1e-5);
  // A glint is the brightest the sky has to give: the facet that catches the glow.
  col *= 1.0 + vec3(0.12) * glint + vec3(0.25, 0.3, 0.35) * creek;
  vec2 slopeSeen = slopeWet;
  float mirror = gloss;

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
  col = mix(col, uVeilColor, uVeil.x * (0.5 * smoothstep(8.0, 60.0, fwd) + 0.5 * smoothstep(30.0, 400.0, fwd)));
  gl_FragColor = vec4(col, 1.0);
}`}var Dt=`
uniform float uShoreHeight;
varying vec3 vView;
void main() {
  vec3 p = position;
  p.y *= uShoreHeight;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Rt=`
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
uniform vec3 uShoreColor;
uniform vec3 uSkyLight;
varying vec3 vView;
void main() {
  vec3 col = kdApplyHaze(uShoreColor * uSkyLight, vView, viewMatrix);
  gl_FragColor = vec4(col, 1.0);
}`,Ht=`
uniform vec2 uVeil;
uniform float uVeilFar;
varying float vUp;
void main() {
  vec3 p = position;
  vUp = p.y;
  p.y *= uVeil.y * uVeilFar;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Ft=`
uniform vec2 uVeil;
uniform vec3 uVeilColor;
varying float vUp;
void main() {
  float veil = 1.0 - vUp;
  gl_FragColor = vec4(uVeilColor, uVeil.x * veil * veil);
}`;var $e={level:0,relief:.03,reach:.018,filmRough:.012,filmGloss:1,wetDark:.6,lightRelief:.5,mottle:.25,grain:.2,shells:.5,dimples:.004,hollows:.008,flecks:.12,fleckHeight:.008,outside:.18,farWet:0,farPools:.8,hummockSize:3.2,hummockHeight:.007,rippleSize:1.5,rippleHeight:.002,rippleFine:.001,rippleTurn:32,castSize:1.1,castHeight:.03,castDark:.15,casts:1,waveSize:.6,waveSteep:.06,sand:[.16,.14,.132],skyLight:.52,shoreHeight:7,tint:[.86,.78,.9],bed:[.025,.025,.05],glints:1,dampGloss:.22,dampRough:.035,veil:.6,veilHeight:200,veilColor:[.18,.125,.155],shoreColor:[.06,.045,.06]};async function Bo(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:i,CONFIG:C}=t,x=Math.PI/180,d=a.getObjectByName("sky"),k=d?d.material.uniforms:null,z=new e.Texture;z.colorSpace=e.NoColorSpace,z.minFilter=z.magFilter=e.LinearFilter,z.generateMipmaps=!1,z.wrapS=z.wrapT=e.ClampToEdgeWrapping,z.flipY=!1,t.pending.push(new Promise(v=>{let q=new Image;q.onload=()=>{z.image=q,z.needsUpdate=!0,v()},q.onerror=()=>{console.warn("Waddenzee scene: the layout map did not load"),v()},q.src=Ct}));let c=null,m="",y=o.capabilities.getMaxAnisotropy();function S(){let v=t.quality.flat,q=`${v.detail}|${Math.min(v.aniso,y)}`;q!==m&&(m=q,c&&c.dispose(),c=zt(t,v.detail,Math.min(v.aniso,y)),u.tHummock.value=c.hummock.texture,u.tRipple.value=c.ripple.texture,u.tLumps.value=c.lumps.texture,u.tWave.value=c.wave.texture,u.tGrain.value=c.grain.texture)}let n=C.CAMERA,h=n.yawDeg*x,u={...s,tLayout:{value:z},tHummock:{value:null},tRipple:{value:null},tLumps:{value:null},tWave:{value:null},tGrain:{value:null},tClouds:k?k.tClouds:{value:null},uCloudTex:k?k.uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:k?k.uMainVP:{value:new e.Matrix4},tFlock:{value:null},uFlockVP:{value:new e.Matrix4},uFlock:{value:new e.Vector2(0,1)},uCam0:{value:new e.Vector3(...n.position)},uAxes:{value:new e.Vector4(-Math.sin(h),-Math.cos(h),Math.cos(h),-Math.sin(h))},uHummock:{value:new e.Vector4},uRipple:{value:new e.Vector4},uLumps:{value:new e.Vector4},uWater:{value:new e.Vector4},uWave:{value:new e.Vector4},uSand:{value:new e.Color},uFleck:{value:new e.Vector2},uFilm:{value:new e.Vector4},uFar:{value:new e.Vector2},uMottle:{value:new e.Vector4},uGlowDir:{value:new e.Vector3(0,1,0)},uBed:{value:new e.Color},uVeil:{value:new e.Vector2},uVeilFar:{value:2300},uVeilColor:{value:new e.Color},uGlints:{value:0},uTint:{value:new e.Color},uDamp:{value:new e.Vector2},uSkyLight:{value:new e.Color},uShoreHeight:{value:$e.shoreHeight},uShoreColor:{value:new e.Color(...$e.shoreColor)}},R=new Map;function w(v){let q=`${v.taps}|${v.bicubic}|${v.wind}`,Y=R.get(q);return Y||(Y=new e.ShaderMaterial({name:`waddenzee flat ${q}`,uniforms:u,vertexShader:Et,fragmentShader:Mt(v),toneMapped:!1}),R.set(q,Y)),Y}let T=64,j=72,p=.15,f=Math.pow(n.far*.985/p,1/(T-1)),H=new Float32Array((T*j+1)*3),P=[];H.set([n.position[0],0,n.position[2]],0);for(let v=0;v<T;v++){let q=p*Math.pow(f,v);for(let Y=0;Y<j;Y++){let ie=Y/j*Math.PI*2;H.set([n.position[0]+Math.sin(ie)*q,0,n.position[2]+Math.cos(ie)*q],(1+v*j+Y)*3);let ee=(Y+1)%j;if(v===0)P.push(0,1+Y,1+ee);else{let se=1+(v-1)*j,de=1+v*j;P.push(se+Y,de+Y,de+ee,se+Y,de+ee,se+ee)}}}let g=new e.BufferGeometry;g.setAttribute("position",new e.BufferAttribute(H,3)),g.setIndex(P);let B=new e.Mesh(g,w(t.quality.flat));B.name="flat",B.frustumCulled=!1,a.add(B);let M=t.rng("waddenzee shore"),K=360,E=new Float32Array((K+1)*2*3),ae=[],Z=Array.from({length:7},(v,q)=>({f:3+q*5+Math.floor(M()*4),a:.5/(q+1.5),p:M()*6.283}));for(let v=0;v<=K;v++){let q=v/K*Math.PI*2,Y=.7;for(let de of Z)Y+=de.a*Math.sin(q*de.f+de.p);let ie=2400+240*Math.sin(q*2+1.1),ee=n.position[0]+Math.sin(q)*ie,se=n.position[2]+Math.cos(q)*ie;E.set([ee,0,se,ee,Math.max(.25,Y),se],v*6),v<K&&ae.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let D=new e.BufferGeometry;D.setAttribute("position",new e.BufferAttribute(E,3)),D.setIndex(ae);let A=new e.ShaderMaterial({name:"waddenzee shore",uniforms:u,vertexShader:Dt,fragmentShader:Rt,side:e.DoubleSide,toneMapped:!1}),V=new e.Mesh(D,A);V.name="far shore",V.frustumCulled=!1,a.add(V);let I=96,U=new Float32Array((I+1)*2*3),O=[];for(let v=0;v<=I;v++){let q=v/I*Math.PI*2,Y=n.position[0]+Math.sin(q)*u.uVeilFar.value,ie=n.position[2]+Math.cos(q)*u.uVeilFar.value;U.set([Y,0,ie,Y,1,ie],v*6),v<I&&O.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let X=new e.BufferGeometry;X.setAttribute("position",new e.BufferAttribute(U,3)),X.setIndex(O);let le=new e.ShaderMaterial({name:"waddenzee sea haze",uniforms:u,vertexShader:Ht,fragmentShader:Ft,side:e.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1}),ne=new e.Mesh(X,le);ne.name="sea haze",ne.frustumCulled=!1,ne.renderOrder=5,a.add(ne);let W=v=>i.define({tab:"Terrain",...v}),ue=v=>i.define({tab:"Water",...v}),L=$e,F=v=>i.get(v),G=()=>{u.uHummock.value.set(F("flat.hummockSize"),F("flat.hummockHeight"),0,0),u.uRipple.value.set(F("flat.rippleSize"),F("flat.rippleHeight"),F("flat.rippleFine"),F("flat.rippleTurn")*x),u.uLumps.value.set(F("flat.castSize"),F("flat.castHeight"),F("flat.castDark"),F("flat.casts")),u.uWater.value.set(F("water.level"),F("flat.relief"),F("water.reach"),F("flat.outside")),u.uWave.value.set(F("water.waveSize"),F("water.waveSteep"),F("flat.lightRelief"),F("flat.wetDark")),u.uSand.value.setRGB(...F("flat.sand")),u.uFleck.value.set(F("flat.flecks"),F("flat.fleckHeight")),u.uFar.value.set(F("flat.farWet"),F("flat.farPools")),u.uMottle.value.set(F("flat.mottle"),F("flat.grain"),F("flat.shells"),F("flat.hollows")),u.uFilm.value.set(F("water.filmRough"),F("water.filmGloss"),F("flat.dimples"),0),u.uBed.value.setRGB(...F("water.bed")),u.uGlints.value=F("water.glints"),u.uTint.value.setRGB(...F("water.tint")),u.uDamp.value.set(F("flat.dampGloss"),F("flat.dampRough")),u.uVeil.value.set(F("flat.veil"),F("flat.veilHeight")/u.uVeilFar.value),u.uVeilColor.value.setRGB(...F("flat.veilColor")),u.uShoreHeight.value=F("flat.shoreHeight"),u.uShoreColor.value.setRGB(...F("flat.shoreColor"))};return W({id:"flat.sand",group:"Sand",label:"Sand color (dry)",type:"color",value:[...L.sand],onChange:G}),W({id:"flat.skyLight",group:"Sand",label:"Sky light on the sand",min:0,max:4,step:.01,value:L.skyLight}),W({id:"flat.wetDark",group:"Sand",label:"Soaked sand against dry (1 = as light)",min:.2,max:1,step:.01,value:L.wetDark,onChange:G}),W({id:"flat.lightRelief",group:"Sand",label:"Low light models the relief",min:0,max:1,step:.01,value:L.lightRelief,onChange:G}),W({id:"flat.dampGloss",group:"Sand",label:"Shine of damp sand",min:0,max:.6,step:.01,value:L.dampGloss,onChange:G}),W({id:"flat.dampRough",group:"Sand",label:"Roughness of damp sand",min:.02,max:.35,step:.005,value:L.dampRough,onChange:G}),W({id:"flat.mottle",group:"Sand",label:"Patches of lighter and darker sand",min:0,max:1.5,step:.01,value:L.mottle,onChange:G}),W({id:"flat.grain",group:"Sand",label:"Grain",min:0,max:1.5,step:.01,value:L.grain,onChange:G}),W({id:"flat.shells",group:"Sand",label:"Bits of shell",min:0,max:1,step:.01,value:L.shells,onChange:G}),W({id:"flat.relief",group:"Lay of the land",label:"Relief (banks to pools)",unit:"m",min:.01,max:.2,step:.002,value:L.relief,onChange:G}),W({id:"flat.farWet",group:"Lay of the land",label:"Far off: wetter than the photo",min:-.5,max:.5,step:.01,value:L.farWet,onChange:G}),W({id:"flat.farPools",group:"Lay of the land",label:"Far off: pools and bars",min:0,max:1,step:.01,value:L.farPools,onChange:G}),W({id:"flat.hollows",group:"Lay of the land",label:"Hollows that hold the last water: depth",unit:"m",min:0,max:.03,step:5e-4,value:L.hollows,onChange:G}),W({id:"flat.dimples",group:"Lay of the land",label:"Dimples a hand wide: height",unit:"m",min:0,max:.02,step:5e-4,value:L.dimples,onChange:G}),W({id:"flat.outside",group:"Lay of the land",label:"Wetness beyond the photo",min:0,max:1,step:.01,value:L.outside,onChange:G}),W({id:"flat.hummockHeight",group:"Lay of the land",label:"Swells and puddles: height",unit:"m",min:0,max:.08,step:.001,value:L.hummockHeight,onChange:G}),W({id:"flat.hummockSize",group:"Lay of the land",label:"Swells and puddles: size",unit:"m",min:.8,max:12,step:.1,value:L.hummockSize,onChange:G}),W({id:"flat.rippleHeight",group:"Ripple marks",label:"Height",unit:"m",min:0,max:.04,step:5e-4,value:L.rippleHeight,onChange:G}),W({id:"flat.rippleSize",group:"Ripple marks",label:"Size (18 marks)",unit:"m",min:.5,max:4,step:.02,value:L.rippleSize,onChange:G}),W({id:"flat.rippleFine",group:"Ripple marks",label:"Fine layer height",unit:"m",min:0,max:.015,step:5e-4,value:L.rippleFine,onChange:G}),W({id:"flat.rippleTurn",group:"Ripple marks",label:"Turned by",unit:"deg",min:-90,max:90,step:1,value:L.rippleTurn,onChange:G}),W({id:"flat.casts",group:"Worm casts and shells",label:"Amount",min:0,max:1,step:.01,value:L.casts,onChange:G}),W({id:"flat.castHeight",group:"Worm casts and shells",label:"Height",unit:"m",min:0,max:.08,step:.001,value:L.castHeight,onChange:G}),W({id:"flat.castSize",group:"Worm casts and shells",label:"Size (nine clods side by side)",unit:"m",min:.3,max:4,step:.02,value:L.castSize,onChange:G}),W({id:"flat.flecks",group:"Worm casts and shells",label:"Flecks far off",min:0,max:1,step:.01,value:L.flecks,onChange:G}),W({id:"flat.fleckHeight",group:"Worm casts and shells",label:"Flecks: height",unit:"m",min:0,max:.06,step:.001,value:L.fleckHeight,onChange:G}),W({id:"flat.castDark",group:"Worm casts and shells",label:"Darkness (1 = as the sand)",min:.1,max:1,step:.01,value:L.castDark,onChange:G}),W({id:"flat.shoreHeight",group:"Far shore",label:"Height",unit:"m",min:0,max:40,step:.5,value:L.shoreHeight,onChange:G}),W({id:"flat.shoreColor",group:"Far shore",label:"Color",type:"color",value:[...L.shoreColor],onChange:G}),W({id:"flat.veil",group:"Sea haze on the horizon",label:"Thickness",min:0,max:1,step:.01,value:L.veil,onChange:G}),W({id:"flat.veilHeight",group:"Sea haze on the horizon",label:"Height",unit:"m",min:10,max:400,step:5,value:L.veilHeight,onChange:G}),W({id:"flat.veilColor",group:"Sea haze on the horizon",label:"Color",type:"color",value:[...L.veilColor],onChange:G}),ue({id:"water.tint",group:"Tide",label:"Tint of the mirror image",type:"color",value:[...L.tint],onChange:G}),ue({id:"water.bed",group:"Tide",label:"Light out of shallow water",type:"color",value:[...L.bed],onChange:G}),ue({id:"water.glints",group:"Tide",label:"Glints on wet sand",min:0,max:1,step:.01,value:L.glints,onChange:G}),ue({id:"water.level",group:"Tide",label:"Water level",unit:"m",min:-.05,max:.08,step:.001,value:L.level,onChange:G}),ue({id:"water.reach",group:"Tide",label:"Sand stays wet up to this height over the water",unit:"m",min:.001,max:.04,step:.001,value:L.reach,onChange:G}),ue({id:"water.filmGloss",group:"Tide",label:"Mirror of soaked sand (1 = as the water)",min:0,max:1,step:.01,value:L.filmGloss,onChange:G}),ue({id:"water.filmRough",group:"Tide",label:"Roughness of water and soaked sand",min:.002,max:.3,step:.005,value:L.filmRough,onChange:G}),ue({id:"water.waveSteep",group:"Wind ripples",label:"Steepness",min:0,max:.4,step:.005,value:L.waveSteep,onChange:G}),ue({id:"water.waveSize",group:"Wind ripples",label:"Size",unit:"m",min:.2,max:4,step:.02,value:L.waveSize,onChange:G}),G(),S(),{setFlock(v){u.tFlock.value=v||null,u.uFlock.value.x=v?1:0},update(){let v=s.uSkyZenith.value,q=s.uSkyMid.value,Y=s.uSkyHorizon.value,ie=s.uFillLight.value,ee=s.uAmbient.value*F("flat.skyLight"),se=s.uSunDir.value,de=Math.hypot(se.x,se.z)||1;u.uGlowDir.value.set(se.x/de*.9903,.1392,se.z/de*.9903),u.uSkyLight.value.setRGB((ie.r+v.r+.3*q.r+.2*Y.r)*ee,(ie.g+v.g+.3*q.g+.2*Y.g)*ee,(ie.b+v.b+.3*q.b+.2*Y.b)*ee)},prerender(){let v=t.camera;u.uFlockVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),u.uFlock.value.y=F("light.exposure")},setQuality(){B.material=w(t.quality.flat),S()},dispose(){a.remove(B,V,ne),X.dispose(),le.dispose(),g.dispose(),D.dispose(),A.dispose();for(let v of R.values())v.dispose();c&&c.dispose(),z.dispose()}}}var{FRAME:Le,CAMERA:ze,SUN:Oe,WIND:qe,ATMOSPHERE:xe,LIGHT:Qe,POST:ge,QUALITY:Be,SKY_LOOK:Po}=Ie,pe=Math.PI/180,ke=["sky","flat"],Wo={sky:Je,flat:Ze},_o=oe.REVISION,Vo=["low","medium","high"];function Gt(t,e){let a=Be[t];if(!a||!e)return null;let o=Math.min(e.dpr||1,2)*a.pixelRatio*(e.coarse?.75:1);return Math.min(o,2560/Math.max(e.width||1,e.height||1,1),4)}async function Io(t){let e=t.renderer;if(!e||!e.isWebGLRenderer)throw new Error("Waddenzee scene: the host's three.js renderer is needed");let a=t.yieldFrame||(()=>new Promise(r=>setTimeout(r,0))),o=t.onProgress||(()=>{}),s=t.cancelled||(()=>!1),i=Be[t.quality]?t.quality:"medium",C=t.samples,x=()=>{C!=null&&(p.quality.msaa=C>1?Math.min(4,Math.round(C)):0)},d=null,k=null;it(wt);let z=nt(),c=z.uniforms,m=ut(),y={taken:!1,color:new oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:oe.NoToneMapping,target:null};function S(){y.taken||(y.taken=!0,y.autoClear=e.autoClear,e.getClearColor(y.color),y.alpha=e.getClearAlpha(),y.autoReset=e.info.autoReset,y.toneMapping=e.toneMapping,y.target=e.getRenderTarget(),e.autoClear=!0,e.setClearColor(0,1),e.info.autoReset=!1,e.toneMapping=oe.NoToneMapping)}function n(){y.taken&&(y.taken=!1,e.autoClear=y.autoClear,e.setClearColor(y.color,y.alpha),e.info.autoReset=y.autoReset,e.toneMapping=y.toneMapping,e.setRenderTarget(y.target))}S();let h=new oe.Scene,u=null,R=r=>{let b=Q=>{if(Q!==u){r(Q);for(let he of Q.children)b(he)}};b(h)},w=new oe.PerspectiveCamera(ze.fovY,Le.aspect,ze.near,ze.far);w.rotation.order="YXZ";let T=vt(e,m,{skyMask:!0,redLimit:"light.redLimit"}),j=[],p={THREE:oe,CONFIG:Ie,renderer:e,scene:h,camera:w,params:m,shared:z,uniforms:c,options:{},isShot:!1,embedded:!0,pass:"main",quality:{...Be[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},rng:ht,pending:j,passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){p.accumEpoch++,p.accumFrame=0}};x(),Oo(p);for(let r of m.list())r.onChange&&r.type!=="button"&&r.onChange(r.value);let f=!1;p.leveling=()=>f,p.showQuality=(r,b)=>{m.setDefault(r,b);let Q=f;f=!0,m.set(r,b),f=Q};let H=t.view||{},P=r=>r&&r.width>0&&r.height>0?{w:Math.round(r.width),h:Math.round(r.height)}:null,g={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:P(H.out)},B=null;function M(r){let b=Gt(i,{width:g.cssW,height:g.cssH,dpr:g.dpr,coarse:t.coarse}),Q=Math.min(b,g.most),he=Math.max(2,Math.round(g.cssW*Q)),ce=Math.max(2,Math.round(g.cssH*Q)),ve=g.out?Math.max(he,g.out.w):he,fe=g.out?Math.max(ce,g.out.h):ce;if(!r&&he===p.size.width&&ce===p.size.height&&T.sceneTarget){T.setShare(g.share),B&&(B.width!==ve||B.height!==fe)&&B.setSize(ve,fe);return}p.size.width=he,p.size.height=ce,T.setSize(he,ce,p.quality.msaa,p.quality.drawScale),T.setShare(g.share),B?B.setSize(ve,fe):(B=new oe.WebGLRenderTarget(ve,fe,{type:oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:oe.LinearFilter,magFilter:oe.LinearFilter,generateMipmaps:!1}),B.texture.name="waddenzee output"),w.aspect=g.cssW/g.cssH;for(let l of ke)p.modules[l]?.resize?.(he,ce);p.invalidate()}let K=r=>w.aspect>Le.aspect?2*Math.atan(Math.tan(r*pe/2)*Le.aspect/w.aspect)/pe:r;function E(){w.position.set(m.get("cam.x"),m.get("cam.y"),m.get("cam.z")),w.rotation.set(m.get("cam.pitch")*pe,m.get("cam.yaw")*pe,0);let r=m.get("cam.fov"),b=r;w.aspect>Le.aspect&&(b=2*Math.atan(Math.tan(r*pe/2)*Le.aspect/w.aspect)/pe),w.fov!==b&&(w.fov=b),w.updateProjectionMatrix(),w.updateMatrixWorld(!0)}function ae(){for(let[r,b]of Object.entries(Po))m.has(r)&&(m.setDefault(r,b),m.set(r,b))}let Z=!1;function D(){if(!Z){Z=!0,k&&(k.textContent="",k.classList.remove("kd-root"),d=k=null),S();for(let r of ke)p.modules[r]?.dispose?.();u&&h.remove(u),u=null,R(r=>{if(r.geometry&&r.geometry.dispose(),r.material)for(let b of Array.isArray(r.material)?r.material:[r.material])b&&b.dispose()}),T.dispose(),B&&B.dispose(),S(),n()}}t.onTeardown&&t.onTeardown(D);let A=async()=>{if(n(),await a(),Z||s())throw new Error("Waddenzee scene: the build was called off");S()},V=new Set;function I(){try{e.setRenderTarget(T.sceneTarget);for(let r of e.compile(h,w))V.add(r);for(let{root:r,camera:b,mesh:Q,materials:he,compile:ce}of[...p.passes.splice(0),...T.passes()]){if(ce){ce();continue}let ve=Q.material;for(let fe of he)V.has(fe)||(Q.material=fe,e.compile(r,b),V.add(fe));Q.material=ve}}catch(r){console.warn("Waddenzee scene: shaders are built by the first frame instead",r)}e.setRenderTarget(null)}async function U(){let r=new Set(V);for(;;){for(let b of r)(e.properties.get(b).currentProgram?.isReady()??!0)&&r.delete(b);if(!r.size)return;await A()}}try{M(!0),E();let r=0;o(r,ke.length+1),I();for(let b of ke)await A(),p.modules[b]=await Wo[b].create(p)||{},b==="sky"&&ae(),I(),o(++r,ke.length+1)}catch(r){throw D(),r}let O=()=>{f||(p.quality.drawScale=m.get("quality.temporal")?m.get("quality.drawScale"):null,S(),M(!0),n())};m.on("quality.temporal",O),m.on("quality.drawScale",O),m.onAny(r=>{p.invalidate(),r.startsWith("cam.")||p.lookEpoch++,(r.startsWith("light.sun")||r.startsWith("sky.")||r==="light.ambient")&&(p.envDirty=!0)});let X={0:"off",2:"2x",4:"4x"};function le(r,b){if(!Be[r])return!1;b&&b.samples!==void 0&&(C=b.samples),i=r,Object.assign(p.quality,Be[r]),x(),p.showQuality("quality.pixelRatio",p.quality.pixelRatio),p.showQuality("quality.msaa",X[p.quality.msaa]||"off"),p.showQuality("quality.temporal",p.quality.drawScale!==null),p.quality.drawScale!==null&&p.showQuality("quality.drawScale",p.quality.drawScale),S();for(let Q of ke)p.modules[Q]?.setQuality?.(p.quality);return M(!0),!0}let ne=new oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),W=new oe.Matrix4,ue=-1,L=-1,F=0,G=0,v={calls:0,triangles:0};function q(r,b,Q=!1){p.time=b,c.uTime.value=b,E(),w.updateMatrixWorld();let he=!ne.equals(w.matrixWorld)||!W.equals(w.projectionMatrix),ce=ue===p.accumEpoch&&!he,ve=Math.abs(b-F)>.5?0:L!==p.lookEpoch?3:void 0;L=p.lookEpoch,c.uMoved.value.set(F,p.size.width),F=b,ne.copy(w.matrixWorld),W.copy(w.projectionMatrix),ue=p.accumEpoch,e.info.reset();for(let fe of ke)p.modules[fe]?.update?.(r,b);for(let fe of ke)p.modules[fe]?.prerender?.(p);T.render(h,w,{grainSeed:p.frame%97,bloom:p.quality.bloom,keepBloom:ce&&(p.frame&1)===0,moved:he,restart:ve,gathering:c.uGather,rotors:[],output:B,hold:Q}),v.calls=e.info.render.calls,v.triangles=e.info.render.triangles,p.frame++,p.accumFrame++}try{if(n(),await Promise.all(j),Z||s())throw new Error("Waddenzee scene: the build was called off");S(),await U(),await A(),q(0,0),o(ke.length+1,ke.length+1),n()}catch(r){throw D(),r}let Y=()=>{let r=c.uSunDir.value,b=r.clone().transformDirection(w.matrixWorldInverse);return{sunDir:[r.x,r.y,r.z],sunView:[b.x,b.y,b.z],sun:[c.uSunColor.value.r,c.uSunColor.value.g,c.uSunColor.value.b],ambient:c.uAmbient.value,haze:c.uHaze.value.x,glare:m.has("light.glare")?m.get("light.glare"):ge.glare}};E(),w.updateMatrixWorld();let ie=Y(),ee={fov:Ee.fovY,matrixWorld:w.matrixWorld.clone()},se=new oe.Matrix4;return{ctx:p,params:m,get quality(){return i},setQuality(r){if(Z)return!1;let b=le(r);return n(),b},resize(r,b,Q,he,ce){Z||!(r>0&&b>0)||(g.cssW=r,g.cssH=b,g.dpr=Q||1,g.most=he>0?he:1/0,g.out=P(ce),S(),M(!1),n())},setShare(r){r=Math.round(Math.min(1,Math.max(.5,r))*100)/100,r!==g.share&&(g.share=r,T.setShare(r))},get share(){return g.share},setFlock(r){p.modules.flat.setFlock(r)},world(r){if(Z)return;let b=Math.min(.1,Math.max(0,r||0));G+=b,S(),q(b,G,!0),n()},veil(){if(Z||!T.held)return null;S();let r=T.veil();return n(),r},finish(r){Z||!T.held||(S(),e.info.reset(),T.finish(r||null),v.calls+=e.info.render.calls,v.triangles+=e.info.render.triangles,n())},hdr:{get texture(){return T.held?T.held.picture:null},get width(){return p.size.width},get height(){return p.size.height}},depth:{get texture(){let r=T.sceneTarget&&T.sceneTarget.depthTexture;return r||null},get width(){return T.sceneTarget?T.sceneTarget.width:0},get height(){return T.sceneTarget?T.sceneTarget.height:0},near:Ee.near,far:Ee.far},get light(){return{...Y(),was:ie}},adopt(r){Z||(u&&u!==r&&h.remove(u),u=r||null,u&&h.add(u))},get built(){return{camera:ee.matrixWorld.elements.slice()}},get lens(){let r=1/Math.tan(K(ee.fov)*pe/2);return{x:r/w.aspect,y:r}},get cameraMoved(){w.updateMatrixWorld();let r=Math.tan(ee.fov*pe/2)/Math.tan(m.get("cam.fov")*pe/2);se.copy(w.matrixWorldInverse).multiply(ee.matrixWorld);let b=Math.abs(r-1)<1e-6;for(let Q=0;b&&Q<16;Q++)b=Math.abs(se.elements[Q]-(Q%5===0?1:0))<1e-6;return b?null:{view:se.elements.slice(),zoom:r}},frame(r){if(Z)return;let b=Math.min(.1,Math.max(0,r||0));G+=b,S(),q(b,G),n()},output:{get texture(){return B.texture},get width(){return B.width},get height(){return B.height}},glare:{get texture(){return T.bloomTexture?T.bloomTexture:null},get keep(){return 1-m.get("light.glare")*2.3},get exposure(){return m.get("light.exposure")}},get grade(){return{exposure:m.get("light.exposure"),contrast:m.get("light.contrast"),saturation:m.get("light.saturation")}},setting(r,b){return b!==void 0&&m.set(r,b),m.get(r)},panel(r){if(Z||!r)return null;if(!d){if(!document.getElementById("kd-panel-css")){let b=document.createElement("style");b.id="kd-panel-css",b.textContent=ft,document.head.appendChild(b)}r.classList.add("kd-root"),k=r,d=ct(r,m,{open:!1})}return d},stats(){return{time:G,calls:v.calls,triangles:v.triangles,size:{...p.size},quality:i,share:g.share,programs:e.info.programs?.length??0}},dispose:D}}function Oo(t){let{params:e,uniforms:a}=t,o=d=>e.define(d),s=d=>[d[0],d[1],d[2]];o({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:s(xe.zenith),scale:.5,onChange:d=>a.uSkyZenith.value.setRGB(...d)}),o({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:s(xe.mid),scale:1.5,onChange:d=>a.uSkyMid.value.setRGB(...d)}),o({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:s(xe.horizon),scale:3,onChange:d=>a.uSkyHorizon.value.setRGB(...d)}),o({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:s(xe.glow),scale:4,onChange:d=>a.uGlowColor.value.setRGB(...d).multiplyScalar(e.get("sky.glow"))}),o({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:xe.glowStrength,onChange:d=>a.uGlowColor.value.setRGB(...e.get("sky.glowColor")).multiplyScalar(d)}),o({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:xe.glowWidthDeg,onChange:d=>a.uGlowShape.value.x=d*pe}),o({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:xe.glowHeightDeg,onChange:d=>a.uGlowShape.value.y=Math.sin(d*pe)}),o({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:xe.haze,onChange:d=>a.uHaze.value.x=xe.hazeDensity*d}),o({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:xe.hazeHeight,onChange:d=>a.uHaze.value.y=d}),o({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:s(xe.hazeTint),onChange:d=>a.uHazeTint.value.setRGB(...d)});let i=()=>{let d=e.get("light.sunHeight");a.uSunDir.value.set(...Ne(e.get("light.sunDirection"),d));let k=e.get("light.sunColor");a.uSunColor.value.setRGB(k[0],k[1],k[2]).multiplyScalar(e.get("light.sunIntensity"))};o({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:Oe.elevationDeg,onChange:i}),o({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:Oe.azimuthDeg,onChange:i}),o({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:s(Oe.color),onChange:i}),o({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:Oe.intensity,onChange:i}),o({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:Qe.ambient,onChange:d=>(a.uAmbient.value=d,t.scene.environmentIntensity=d)});let C=()=>{let d=e.get("light.fillColor"),k=e.get("light.fill");a.uFillLight.value.setRGB(d[0]*k,d[1]*k,d[2]*k)};o({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Qe.fill,onChange:C}),o({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:s(Qe.fillColor),onChange:C}),C(),o({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:ge.exposure}),o({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:ge.contrast}),o({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:ge.saturation}),o({id:"light.redLimit",tab:"Lighting",group:"Final image",label:"Red limit (1 = none, lower = less red)",min:0,max:1,step:.01,value:ge.redLimit}),o({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:ge.bloom}),o({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:ge.bloomThreshold}),o({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:ge.glare}),o({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:ge.softness}),o({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:ge.smoothing}),o({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:ge.vignette}),o({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:ge.grain}),o({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:ge.grainColor}),i();let x=Math.atan2(qe.dir[0],qe.dir[1])/pe;o({id:"wind.strength",tab:"Water",order:50,group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:qe.speed,onChange:d=>a.uWindSpeed.value=d}),o({id:"wind.direction",tab:"Water",order:50,group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(x),onChange:d=>a.uWindDir.value.set(Math.sin(d*pe),Math.cos(d*pe))}),o({id:"wind.gusts",tab:"Water",order:50,group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:qe.gust,onChange:d=>a.uWindGust.value.x=d}),o({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:ze.position[0]}),o({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:.3,max:40,step:.05,value:ze.position[1]}),o({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:ze.position[2]}),o({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:ze.yawDeg}),o({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:ze.pitchDeg}),o({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:ze.fovY}),o({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:t.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),o({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:t.quality.pixelRatio,hidden:!0}),o({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),o({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:t.quality.drawScale!==null}),o({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.quality.drawScale??.7})}return Vt(qo);})();
