var WaddenzeeScene=(()=>{var Lt=Object.create;var Pe=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Wt=Object.getPrototypeOf,Pt=Object.prototype.hasOwnProperty;var Vt=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},Ve=(t,e)=>{for(var a in e)Pe(t,a,{get:e[a],enumerable:!0})},tt=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of At(e))!Pt.call(t,s)&&s!==a&&Pe(t,s,{get:()=>e[s],enumerable:!(o=Bt(e,s))||o.enumerable});return t};var _e=(t,e,a)=>(a=t!=null?Lt(Wt(t)):{},tt(e||!t||!t.__esModule?Pe(a,"default",{value:t,enumerable:!0}):a,t)),_t=t=>tt(Pe({},"__esModule",{value:!0}),t);var He=Vt((Ko,ot)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ot.exports=THREE});var Uo={};Ve(Uo,{QUALITY_NAMES:()=>_o,REVISION:()=>Vo,create:()=>Io,pictureScale:()=>Gt});var oe=_e(He());var Ie={};Ve(Ie,{ATMOSPHERE:()=>qt,CAMERA:()=>Te,FRAME:()=>It,LIGHT:()=>jt,POST:()=>Xt,QUALITY:()=>Nt,SEED:()=>$t,SKY_LOOK:()=>Kt,SUN:()=>Ke,WIND:()=>Ut,cameraForward:()=>Ot,sunDirection:()=>je});var It={width:2e3,height:1116,aspect:1.7921146953405018},Te={position:[0,.35,0],yawDeg:26.28,pitchDeg:13.92,fovY:42.69,near:.05,far:12e3};function Ot(t=Te.yawDeg,e=Te.pitchDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Ke={azimuthDeg:27.15,elevationDeg:-2.65,color:[.68,.25,.22],intensity:1};function je(t=Ke.azimuthDeg,e=Ke.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Ut={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},qt={zenith:[.045,.04,.09],mid:[.6,.25,.15],horizon:[.5,.22,.08],glow:[1.2,.85,.4],glowStrength:.3,glowWidthDeg:35,glowHeightDeg:9,hazeDensity:12e-5,haze:1,hazeTint:[.75,.62,.75],hazeHeight:40},Kt={"clouds.coverage":.78,"clouds.density":1.3,"clouds.scale":.8,"clouds.softness":.2,"clouds.height":2100,"clouds.thickness":1500,"clouds.wisps":1.2,"clouds.wispy":.6,"clouds.farClear":.6,"clouds.underside":1.6,"clouds.bandCore":1.5,"clouds.leftBank":1},jt={ambient:1.45,fill:.18,fillColor:[.8,.9,1]},Xt={exposure:1.2,contrast:1.08,saturation:1.14,redLimit:.68,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Nt={low:{name:"low",pixelRatio:1,drawScale:.5,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,msaa:2,msaaFull:0,bloom:!0,flat:{taps:1,bicubic:!1,aniso:2,detail:256,wind:!1}},medium:{name:"medium",pixelRatio:1,drawScale:.6,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:2,bloom:!0,flat:{taps:3,bicubic:!1,aniso:4,detail:512,wind:!0}},high:{name:"high",pixelRatio:1.5,drawScale:.7,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,msaa:2,msaaFull:4,bloom:!0,flat:{taps:5,bicubic:!0,aniso:8,detail:512,wind:!0}}},$t=20261227;var re=_e(He());var Fe={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function at(t=Fe.azimuthDeg,e=Fe.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Me={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55};var Ce={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60};var st=20261222;var rt=Math.PI/180;function nt(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new re.Vector2(0,1)},uWindDir:{value:new re.Vector2(Me.dir[0],Me.dir[1])},uWindSpeed:{value:Me.speed},uWindGust:{value:new re.Vector3(Me.gust,Me.gustScale,Me.gustSpeed)},uSunDir:{value:new re.Vector3(...at())},uSunColor:{value:new re.Color(...Fe.color).multiplyScalar(Fe.intensity)},uAmbient:{value:1},uFillLight:{value:new re.Color(0,0,0)},uSkyZenith:{value:new re.Color(...Ce.zenith)},uSkyMid:{value:new re.Color(...Ce.mid)},uSkyHorizon:{value:new re.Color(...Ce.horizon)},uGlowColor:{value:new re.Color(...Ce.glow)},uGlowShape:{value:new re.Vector2(Ce.glowWidthDeg*rt,Math.sin(Ce.glowHeightDeg*rt))},uHaze:{value:new re.Vector2(Ce.hazeDensity,Ce.hazeHeight)},uHazeTint:{value:new re.Color(1,1,1)},uGroundScale:{value:1}}}}var Yt=`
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
`,Zt=`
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
`,lt=!1;function it(t){lt||(lt=!0,re.ShaderChunk.kd_shared_pars=Yt,re.ShaderChunk.kd_wind=Zt,re.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${t}
#endif
`,re.ShaderChunk.kd_haze=Qt)}function ht(t=""){let e=st>>>0;for(let s=0;s<t.length;s++)e=Math.imul(e^t.charCodeAt(s),2654435761)>>>0;let a=e||1,o=()=>{a=a+1831565813>>>0;let s=a;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return o.range=(s,i)=>s+(i-s)*o(),o.int=(s,i)=>Math.floor(o.range(s,i+1)),o.gauss=()=>{let s=0,i=0;for(;s===0;)s=o();for(;i===0;)i=o();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*i)},o.pick=s=>s[Math.floor(o()*s.length)],o}var Ge=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function ut(){let t=new Map,e=new Map,a=new Set;function o(n){if(t.has(n.id))throw new Error(`Parameter defined twice: ${n.id}`);if(!Ge.includes(n.tab))throw new Error(`Unknown tab "${n.tab}" for ${n.id}`);let h={type:"range",...n};return h.default=Xe(h.value),t.set(h.id,h),h.onChange&&w(h.id,h.onChange),h}function s(n){let h=t.get(n);if(!h)throw new Error(`Unknown parameter: ${n}`);return h.value}function i(n,h,u={}){let R=t.get(n);if(!R)return!1;if(R.type==="range"){if(h=Number(h),!Number.isFinite(h))return!1;u.unclamped||(h=Math.min(R.max,Math.max(R.min,h)))}return R.value=h,u.silent||C(n,h),!0}function C(n,h){let u=e.get(n);if(u)for(let R of u)R(h,n);for(let R of a)R(n,h)}function w(n,h){return e.has(n)||e.set(n,new Set),e.get(n).add(h),()=>e.get(n).delete(h)}function d(n){return a.add(n),()=>a.delete(n)}function b(n){let h=t.get(n);h&&h.type==="button"&&C(n,!0)}function z(n){for(let h of t.values())n&&h.tab!==n||h.type==="button"||h.type==="readout"||h.noReset||i(h.id,Xe(h.default))}function c(n=!1){let h={};for(let u of t.values())u.type==="button"||u.type==="readout"||u.noExport||n&&JSON.stringify(u.value)===JSON.stringify(u.default)||(h[u.id]=u.value);return h}function m(n){for(let h in n)t.has(h)&&i(h,n[h])}function y(n){let h=[...t.values()].filter(u=>!n||u.tab===n);return n?h.sort((u,R)=>(u.order||0)-(R.order||0)):h}function S(n,h){let u=t.get(n);u&&(u.default=Xe(h))}return{define:o,get:s,set:i,on:w,onAny:d,press:b,reset:z,exportValues:c,importValues:m,list:y,setDefault:S,has:n=>t.has(n)}}function Xe(t){return typeof t=="object"&&t!==null?JSON.parse(JSON.stringify(t)):t}var dt="kinderdijk.panel.v1";function Jt(){try{return JSON.parse(localStorage.getItem(dt))||{}}catch{return{}}}function eo(t){try{localStorage.setItem(dt,JSON.stringify(t))}catch{}}function j(t,e={},a=[]){let o=document.createElement(t);for(let s in e)s==="class"?o.className=e[s]:s==="text"?o.textContent=e[s]:o.setAttribute(s,e[s]);for(let s of a)o.append(s);return o}function to(t,e){if(typeof t!="number")return String(t);let a=String(e??.01),o=a.includes("e-")?Number(a.split("e-")[1]):a.includes(".")?a.split(".")[1].length:0;return t.toFixed(Math.min(5,o))}function oo(t){let e=a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0");return`#${e(t[0])}${e(t[1])}${e(t[2])}`}function ao(t){let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function ct(t,e,a={}){let o=Jt(),s=a.open??!1,i=Ge.includes(o.tab)?o.tab:Ge[0],C=new Map,w=j("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[j("span",{class:"kd-toggle-dot"}),j("span",{text:"Debug"})]),d=j("div",{class:"kd-tabs",role:"tablist"}),b=j("div",{class:"kd-body",role:"tabpanel"}),z=j("span",{class:"kd-status","aria-live":"polite"}),c=j("button",{type:"button",class:"kd-btn",text:"Reset tab"}),m=j("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=j("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),S=j("div",{class:"kd-footer"},[c,m,y,z]),n=j("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});n.hidden=!0;let h=j("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[d,b,n,S]);h.hidden=!0,t.append(w,h);let u=new Map;for(let f of Ge){let H=j("button",{type:"button",class:"kd-tab",role:"tab",text:f});H.addEventListener("click",()=>x(f)),u.set(f,H),d.append(H)}function R(f){s=f,h.hidden=!s,w.setAttribute("aria-expanded",String(s)),w.classList.toggle("is-open",s),s&&(E(),u.get(i).scrollIntoView({block:"nearest",inline:"center"}))}w.addEventListener("click",()=>R(!s));function x(f){i=f,o.tab=f,eo(o),E(),u.get(f).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function E(){for(let[W,g]of u)g.classList.toggle("is-active",W===i),g.setAttribute("aria-selected",String(W===i));C.clear(),b.textContent="",n.hidden=!0;let f=e.list(i).filter(W=>!W.hidden);if(!f.length){b.append(j("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let H=null;for(let W of f)W.group&&W.group!==H&&(H=W.group,b.append(j("h3",{class:"kd-group",text:H}))),b.append(X(W))}function X(f){let H=`kd-${f.id.replace(/[^a-z0-9]/gi,"-")}`;if(f.type==="button"){let M=j("button",{type:"button",class:"kd-btn kd-btn-wide",text:f.label});return M.addEventListener("click",()=>e.press(f.id)),j("div",{class:"kd-row kd-row-button"},[M])}let W=j("label",{class:"kd-label",for:H,text:f.label});if(f.type==="readout"){let M=j("output",{class:"kd-readout",id:H});return C.set(f.id,()=>M.textContent=String(e.get(f.id))),C.get(f.id)(),j("div",{class:"kd-row"},[W,M])}if(f.type==="toggle"){let M=j("input",{type:"checkbox",id:H,class:"kd-check"});return M.addEventListener("change",()=>e.set(f.id,M.checked)),C.set(f.id,()=>M.checked=!!e.get(f.id)),C.get(f.id)(),j("div",{class:"kd-row kd-row-toggle"},[W,M])}if(f.type==="select"){let M=j("select",{id:H,class:"kd-select"});for(let q of f.options){let T=typeof q=="object"?q.value:q,ae=typeof q=="object"?q.label:q;M.append(j("option",{value:T,text:ae}))}return M.addEventListener("change",()=>e.set(f.id,M.value)),C.set(f.id,()=>M.value=String(e.get(f.id))),C.get(f.id)(),j("div",{class:"kd-row"},[W,M])}if(f.type==="color"){let M=j("input",{type:"color",id:H,class:"kd-color"}),q=f.scale??1;return M.addEventListener("input",()=>e.set(f.id,ao(M.value).map(T=>T*q))),C.set(f.id,()=>M.value=oo(e.get(f.id).map(T=>T/q))),C.get(f.id)(),j("div",{class:"kd-row"},[W,M])}let g=j("input",{type:"range",id:H,class:"kd-range",min:f.min,max:f.max,step:f.step??.01}),A=j("output",{class:"kd-value",for:H});return g.addEventListener("input",()=>e.set(f.id,parseFloat(g.value))),C.set(f.id,()=>{let M=e.get(f.id);g.value=M,A.textContent=to(M,f.step??.01)+(f.unit?` ${f.unit}`:"")}),C.get(f.id)(),j("div",{class:"kd-row kd-row-range"},[W,g,A])}e.onAny(f=>{let H=C.get(f);H&&H()});function p(f){z.textContent=f,clearTimeout(p.t),p.t=setTimeout(()=>z.textContent="",1800)}return c.addEventListener("click",()=>{e.reset(i),p(`${i} reset`)}),m.addEventListener("click",()=>{e.reset(),p("All reset")}),y.addEventListener("click",async()=>{let f=JSON.stringify(e.exportValues(),null,2);try{await navigator.clipboard.writeText(f),p("Copied")}catch{n.hidden=!1,n.value=f,n.focus(),n.select(),p("Select and copy")}}),R(s),{setOpen:R,selectTab:x,refresh:E,get isOpen(){return s},get activeTab(){return i},setVisible(f){t.style.display=f?"":"none"}}}var ft=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var Y=_e(He());var Z=_e(He()),pt=16;function mt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}var ro=Array.from({length:pt},(t,e)=>[mt(e+1,2)-.5,mt(e+1,3)-.5]),lo=`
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
}`;function gt(t){let e=new Z.ShaderMaterial({vertexShader:lo,fragmentShader:no,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new Z.Vector3},uHub:{value:Array.from({length:5},()=>new Z.Vector2)},uTurn:{value:Array.from({length:5},()=>new Z.Vector4)},uFull:{value:new Z.Vector2(1,1)},uSmall:{value:new Z.Vector2(1,1)},uShift:{value:new Z.Vector2},uTake:{value:new Z.Vector4(.2,1,0,1.25)},uUnproject:{value:new Z.Matrix4},uPastVP:{value:new Z.Matrix4},uEye:{value:new Z.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new Z.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=e.uniforms,o=[],s=0,i=0,C=0,w=new Z.Matrix4,d=new Z.Matrix4,b=[];function z(c){let{x:m,y}=a.uFull.value;c.forEach((S,n)=>{if(n>=a.uHub.value.length)return;let h=S.rotation.z,u=Math.atan2(Math.sin((b[n]??h)-h),Math.cos((b[n]??h)-h));b[n]=h;let R=d.multiplyMatrices(w,S.parent.matrixWorld).elements,x=(O,N)=>{let le=R[3]*O+R[7]*N+R[15];return[((R[0]*O+R[4]*N+R[12])/le*.5+.5)*m,((R[1]*O+R[5]*N+R[13])/le*.5+.5)*y]},E=x(0,0),X=x(1,0),p=x(0,1),f=X[0]-E[0],H=p[0]-E[0],W=X[1]-E[1],g=p[1]-E[1],A=f*g-H*W||1e-9,M=Math.cos(u)-1,q=Math.sin(u),T=g/A,ae=-H/A,Q=-W/A,D=f/A,L=M*T-q*Q,_=M*ae-q*D,I=q*T+M*Q,K=q*ae+M*D;a.uHub.value[n].set(E[0],E[1]),a.uTurn.value[n].set(f*L+H*I,f*_+H*K,W*L+g*I,W*_+g*K)})}return{material:e,uniforms:a,setSize(c,m){this.release();let y={type:Z.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:Z.LinearFilter,magFilter:Z.LinearFilter,generateMipmaps:!1};o=[new Z.WebGLRenderTarget(c,m,y),new Z.WebGLRenderTarget(c,m,y)],a.uFull.value.set(c,m)},restart(c=0){i=Math.min(i,c)},shift(c,m,y){let S=ro[C%pt];C++,a.uShift.value.set(S[0],S[1]),a.uSmall.value.set(m,y);let n=c.projectionMatrix.elements;return n[8]-=2*S[0]/m,n[9]-=2*S[1]/y,a.uShift.value},gather(c,m,y,S,n,h=null){return a.tNow.value=c,a.tDepth.value=h,a.uSky.value=h?1:0,a.uRange.value.set(y.near,y.far),a.tPast.value=o[s].texture,a.uTake.value.y=1/(i+1)>.06?1/(i+1):0,a.uTake.value.z=S&&i>0?1:0,w.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),z(n),a.tBefore.value=m,a.uShiftBefore.value.z=S||i===0||!m?0:1,a.uUnproject.value.copy(w).invert(),a.uEye.value.setFromMatrixPosition(y.matrixWorld),t(e,o[1-s]),a.uPastVP.value.copy(w),a.uShiftBefore.value.set(a.uShift.value.x,a.uShift.value.y,0),s=1-s,i++,o[s].texture},release(){for(let c of o)c.dispose();o=[],i=0},dispose(){this.release(),e.dispose()}}}var io=`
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
}`;function vt(t,e,a={}){let o=new Y.Mesh(new Y.PlaneGeometry(2,2),null);o.frustumCulled=!1;let s=new Y.Scene;s.add(o);let i=new Y.OrthographicCamera(-1,1,1,-1,0,1),C=(D,L)=>new Y.ShaderMaterial({vertexShader:io,fragmentShader:D,uniforms:L,depthTest:!1,depthWrite:!1,toneMapped:!1}),w=C(ho,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),d=C(uo,{tSrc:{value:null},uTexel:{value:new Y.Vector2}}),b=C(co,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Y.Vector2}}),z=C(fo,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Y.Vector2(1,1)}}),c=null,m=null,y=null,S=[],n=[],h={w:0,h:0,msaa:-1,scale:1},u=null,R={w:0,h:0},x=null,E=5,X={value:.6};function p(D,L,_,I=null){if(y=null,h.w===D&&h.h===L&&h.msaa===_&&h.scale===I)return;h={w:D,h:L,msaa:_,scale:I},ae(),R={w:Math.max(2,Math.round(D*(I??1))),h:Math.max(2,Math.round(L*(I??1)))},I!==null&&(x=gt(H),x.setSize(D,L)),c=new Y.WebGLRenderTarget(R.w,R.h,{type:Y.HalfFloatType,samples:_,depthBuffer:!0,stencilBuffer:!1,depthTexture:a.skyMask&&x?new Y.DepthTexture(R.w,R.h):null}),c.texture.minFilter=Y.LinearFilter,c.texture.magFilter=Y.LinearFilter,m=x?c.clone():null,u=null;let K=Math.max(2,Math.floor(D/2)),O=Math.max(2,Math.floor(L/2));for(let N=0;N<E;N++){let le={type:Y.HalfFloatType,depthBuffer:!1,minFilter:Y.LinearFilter,magFilter:Y.LinearFilter};S.push(new Y.WebGLRenderTarget(K,O,le)),N<E-1&&n.push(new Y.WebGLRenderTarget(K,O,le)),K=Math.max(2,Math.floor(K/2)),O=Math.max(2,Math.floor(O/2))}z.uniforms.uResolution.value.set(D,L)}function f(D){if(x){R.w=Math.max(2,Math.round(c.width*D)),R.h=Math.max(2,Math.round(c.height*D));for(let L of[c,m])L.viewport.set(0,0,R.w,R.h),L.scissor.set(0,0,R.w,R.h),L.scissorTest=D<1;u=null}}function H(D,L){o.material=D,t.setRenderTarget(L),t.render(s,i)}function W(D,L,_={}){let I=z.uniforms;I.uExposure.value=e.get("light.exposure"),I.uContrast.value=e.get("light.contrast"),I.uSaturation.value=e.get("light.saturation"),I.uRedLimit.value=a.redLimit?e.get(a.redLimit):1,I.uVignette.value=e.get("light.vignette"),I.uGrain.value=e.get("light.grain"),I.uGrainColor.value=e.get("light.grainColor"),I.uSeed.value=_.grainSeed??0;let K=e.get("light.glare"),O=_.bloom!==!1&&(e.get("light.bloom")>0||K>0);I.uGlare.value=O?K:0,I.uHalo.value=O?1:0,I.uSoft.value=e.get("light.softness")*h.w/2752,I.uSharp.value=x?X.value:0,I.uSmooth.value=e.get("light.smoothing")*h.w/2752,x&&_.restart!==void 0&&x.restart(_.restart),x&&([c,m]=[m,c],x.shift(L,R.w,R.h),_.gathering.value=1),t.setRenderTarget(c),t.clear(),t.render(D,L);let N=c.texture;if(x&&(L.updateProjectionMatrix(),_.gathering.value=0,N=x.gather(c.texture,u,L,_.moved,_.rotors||[],c.depthTexture),u=c.texture),_.hold){g={picture:N,opts:_,bloomOn:O,glare:K},t.setRenderTarget(null);return}T(N,_,O,K,x&&c.depthTexture?1:0,0)}let g=null;function A(D){if(!g)return!1;let L=g;return g=null,T(D||L.picture,L.opts,L.bloomOn,L.glare,D?0:x&&c.depthTexture?1:0,D?1:0,L.picture,L.veil),!0}function M(D,L,_,I){if(_&&L.keepBloom&&y)return y;if(_){w.uniforms.tSrc.value=D,w.uniforms.uThreshold.value=e.get("light.bloomThreshold"),w.uniforms.uBloom.value=e.get("light.bloom"),w.uniforms.uGlare.value=I,H(w,S[0]);for(let O=1;O<E;O++)d.uniforms.tSrc.value=S[O-1].texture,d.uniforms.uTexel.value.set(.5/S[O-1].width,.5/S[O-1].height),H(d,S[O]);let K=S[E-1];for(let O=E-2;O>=0;O--)b.uniforms.tSrc.value=K.texture,b.uniforms.tAdd.value=S[O].texture,b.uniforms.uTexel.value.set(1/K.width,1/K.height),H(b,n[O]),K=n[O];return y=K.texture,y}return y=null,S[0].texture}function q(){return g?(g.veil||(g.veil=M(g.picture,g.opts,g.bloomOn,g.glare)),t.setRenderTarget(null),g.bloomOn?{texture:g.veil,keep:1-g.glare*2.3}:null):null}function T(D,L,_,I,K,O,N=D,le=null){let ne=z.uniforms;ne.tBloom.value=le||M(N,L,_,I),ne.tScene.value=D,ne.uSky.value=K,ne.uHost.value=O,H(z,L.output??null),t.setRenderTarget(null)}function ae(){for(let D of[c,m])D&&(D.depthTexture&&D.depthTexture.dispose(),D.dispose());m=null,x&&x.dispose(),x=null;for(let D of S)D.dispose();for(let D of n)D.dispose();S=[],n=[]}return{sharp:X,passes:()=>[{root:s,camera:i,mesh:o,materials:[w,d,b,z,...x?[x.material]:[]]}],setSize:p,setShare:f,render:W,finish:A,veil:q,get held(){return g},dispose:ae,get temporal(){return x},get small(){return R},get sceneTarget(){return c},get bloomTexture(){return y}}}var wt=`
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
`;var Ye={};Ve(Ye,{create:()=>Co});function mo(t,e){let a=new Float32Array(t*t*t*3);for(let o=0;o<t*t*t;o++){let s=e()*2-1,i=e()*Math.PI*2,C=Math.sqrt(1-s*s);a[o*3]=C*Math.cos(i),a[o*3+1]=C*Math.sin(i),a[o*3+2]=s}return a}function Ne(t,e,a,o,s){let i=mo(a,s),C=a/e,w=new Float32Array(e),d=new Int32Array(e),b=new Float32Array(e);for(let c=0;c<e;c++){let m=(c+.5)*C,y=Math.floor(m),S=m-y;d[c]=y%a,b[c]=S,w[c]=S*S*S*(S*(S*6-15)+10)}let z=0;for(let c=0;c<e;c++){let m=d[c],y=(m+1)%a,S=b[c],n=w[c];for(let h=0;h<e;h++){let u=d[h],R=(u+1)%a,x=b[h],E=w[h],X=(m*a+u)*a,p=(m*a+R)*a,f=(y*a+u)*a,H=(y*a+R)*a;for(let W=0;W<e;W++,z++){let g=d[W],A=(g+1)%a,M=b[W],q=w[W],T;T=(X+g)*3;let ae=i[T]*M+i[T+1]*x+i[T+2]*S;T=(X+A)*3;let Q=i[T]*(M-1)+i[T+1]*x+i[T+2]*S;T=(p+g)*3;let D=i[T]*M+i[T+1]*(x-1)+i[T+2]*S;T=(p+A)*3;let L=i[T]*(M-1)+i[T+1]*(x-1)+i[T+2]*S;T=(f+g)*3;let _=i[T]*M+i[T+1]*x+i[T+2]*(S-1);T=(f+A)*3;let I=i[T]*(M-1)+i[T+1]*x+i[T+2]*(S-1);T=(H+g)*3;let K=i[T]*M+i[T+1]*(x-1)+i[T+2]*(S-1);T=(H+A)*3;let O=i[T]*(M-1)+i[T+1]*(x-1)+i[T+2]*(S-1),N=ae+(Q-ae)*q,le=D+(L-D)*q,ne=_+(I-_)*q,P=K+(O-K)*q,ue=N+(le-N)*E,B=ne+(P-ne)*E;t[z]+=(ue+(B-ue)*n)*o*1.55}}}}var po=t=>t<0?0:t>1?1:t;function go(t,e,a){let o=a.length,s=0,i=0;for(let d=0;d<o;d++)s+=a[d],i+=a[d]*a[d];let C=s/o,w=.15/Math.sqrt(i/o-C*C);for(let d=0;d<o;d++)t[d*4+e]=Math.round(po(.5+(a[d]-C)*w)*255)}function xt(t,e=64){let a=e*e*e,o=new Uint8Array(a*4),s=new Float32Array(a),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let C=0;C<4;C++){s.fill(0);let[w,d,b]=i[C];Ne(s,e,w,.5,t),Ne(s,e,d,.3,t),Ne(s,e,b,.2,t),go(o,C,s)}return{data:o,size:e}}var $e=`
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
  // Wispiness (uCloudG.z, 0 as tuned): the masses are drawn out along the rolls and narrower across
  // them, the billows count for less and are drawn out too, and the ramp from clear air to cloud is
  // wider and starts later: long thin streaks with soft ends in place of banks of round cloud.
  float wisp = uCloudG.z;
  vec3 pb = vec3(r.x * 0.042 * (1.0 - 0.5 * wisp), alt * 0.075 + 0.37 + uCloudC.z * 0.3, r.y * 0.075 * (1.0 + 0.7 * wisp)) * fq;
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
  // Fewer clouds toward the horizon (uCloudG.w, 0 as tuned): cover thins out with distance.
  cov *= 1.0 - uCloudG.w * smoothstep(10.0, 40.0, dist);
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
  rampW *= 1.0 + 1.2 * wisp;
  float thr = thr0 + (1.0 - prof) * 0.45 - 0.5 * rampW * tune.z + 0.06 * wisp;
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
  float wM = mix(low ? mix(0.7, 1.0, sky.x) : mix(0.5, 0.8, max(sky.x, 0.4 * sky.y)), 1.0, E.x) * (1.0 - 0.75 * smoothstep(16.0, 40.0, dist)) * detail * (1.0 - 0.65 * wisp);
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
  float along = (low ? mix(1.0, 0.42, soft) : 1.0) * (1.0 - 0.55 * wisp);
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
${$e}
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
${t?$e:""}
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
}`;function kt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}async function Co(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:i}=t,C=t.options.clouds!=="0",w={tCloudNoise:{value:null},uCloudA:{value:new e.Vector4(1.8,2.4,0,5)},uCloudB:{value:new e.Vector4(1,1,.1,1)},uCloudC:{value:new e.Vector4(0,0,0,1)},uCloudD:{value:new e.Vector4(0,-1,.014,0)},uCloudE:{value:new e.Vector4(0,0,0,0)},uCloudF:{value:new e.Vector4(0,0,0,0)},uCloudG:{value:new e.Vector4(1,1,0,0)}},d=5,b=()=>{t.envDirty=!0},z=l=>i.define({tab:"Sky",group:"Clouds",...l});z({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:l=>(w.uCloudA.value.z=(l-.5)*2,b())}),z({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:l=>(w.uCloudA.value.w=d*l,b())}),z({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:l=>(w.uCloudB.value.x=1/l,b())}),z({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:l=>w.uCloudB.value.y=l}),z({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:l=>(w.uCloudB.value.z=l,b())}),z({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:l=>(w.uCloudA.value.x=l/1e3,b())}),z({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:l=>(w.uCloudA.value.y=l/1e3,b())}),z({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:l=>(w.uCloudG.value.x=1+5*l,w.uCloudG.value.y=1+Math.min(1,l/.15),b())}),z({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:l=>(w.uCloudG.value.z=l,b())}),z({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:l=>(w.uCloudG.value.w=l,b())}),z({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:l=>(w.uCloudC.value.w=l,b())}),z({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),z({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),z({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let c=l=>i.define({tab:"Quality",order:20,group:"Clouds",...l});c({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:t.quality.cloudSteps,onChange:l=>t.leveling()||(t.quality.cloudSteps=l)}),c({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:t.quality.cloudScale,onChange:l=>t.leveling()||(t.quality.cloudScale=l,T())});let m={2:"a quarter",4:"a sixteenth"};c({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:m[t.quality.cloudCell]||m[2],options:Object.values(m),onChange:l=>t.leveling()||(t.quality.cloudCell=l===m[4]?4:2)}),c({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:t.quality.cloudEvery||1,onChange:l=>t.leveling()||(t.quality.cloudEvery=l)}),z({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:l=>(w.uCloudE.value.x=l,b())}),z({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:l=>(w.uCloudD.value.w=l,b())}),z({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:l=>(w.uCloudE.value.y=l,b())}),z({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:l=>(w.uCloudE.value.z=l,b())}),z({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:l=>(w.uCloudE.value.w=l,b())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:l=>(w.uCloudB.value.w=l,b())});let y=null;if(C){let l=xt(t.rng("cloud-noise"),64);y=new e.Data3DTexture(l.data,l.size,l.size,l.size),y.format=e.RGBAFormat,y.type=e.UnsignedByteType,y.minFilter=y.magFilter=e.LinearFilter,y.wrapS=y.wrapT=y.wrapR=e.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,w.tCloudNoise.value=y}let S=new e.PlaneGeometry(2,2),n=new e.Mesh(S,null);n.frustumCulled=!1;let h=new e.Scene;h.add(n);let u=new e.OrthographicCamera(-1,1,1,-1,0,1),R=(l,V)=>new e.ShaderMaterial({vertexShader:wo,fragmentShader:l,uniforms:V,depthTest:!1,depthWrite:!1}),x={uCamBasis:{value:new e.Matrix3},uProjInv:{value:new e.Vector4(1,1,0,0)},uBufRes:{value:new e.Vector2(8,8)},uPixel:{value:new e.Vector3(1,.5,.5)}},E=null,X=null;C&&(E=R(xo,{...s,...w,...x,uPixel:{value:new e.Vector3(1,.5,.5)},uCamPosKm:{value:new e.Vector3},uSeq:{value:0},uSteps:{value:48}}),X=R(yo,{...x,uPixel:{value:new e.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new e.Vector2(8,8)},uBlend:{value:new e.Vector3(1,1,1)},uPrevVP:{value:new e.Matrix4},uTravel:{value:new e.Vector3(0,0,3.5)}}));let p={type:e.HalfFloatType,format:e.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1},f=0,H=0,W=null,g=null,A=[null,null],M=0,q=!1;function T(){let l=Math.max(8,Math.round(t.size.width*t.quality.cloudScale)),V=Math.max(8,Math.round(t.size.height*t.quality.cloudScale));if(!(l===f&&V===H)){f=l,H=V;for(let te of[W,g,A[0],A[1]])te&&te.dispose();W=null,g=null,A=[new e.WebGLRenderTarget(l,V,p),new e.WebGLRenderTarget(l,V,p)];for(let te of A)te.texture.wrapS=te.texture.wrapT=e.ClampToEdgeWrapping;q=!1,x.uBufRes.value.set(l,V),ae.uniforms.uCloudTex.value.set(l,V,0)}}let ae=new e.ShaderMaterial({uniforms:{...s,tClouds:{value:null},uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:{value:new e.Matrix4}},vertexShader:bt,fragmentShader:ko,depthTest:!0,depthWrite:!1,side:e.DoubleSide}),Q=new e.Mesh(S,ae);Q.frustumCulled=!1,Q.renderOrder=1e3,Q.name="sky",a.add(Q);let D=new e.ShaderMaterial({uniforms:{...s,...w},vertexShader:bt,fragmentShader:So(C),depthTest:!1,depthWrite:!1,side:e.DoubleSide}),L=new e.Scene,_=new e.Mesh(S,D);_.frustumCulled=!1,L.add(_);let I=new e.WebGLCubeRenderTarget(64,{type:e.HalfFloatType}),K=new e.CubeCamera(.1,10,I),O=new e.PMREMGenerator(o),N=null,le=new e.CubeTexture;le.isPMREMTexture=!0,le.mipmaps=[256,128,64,32,16,8].map(l=>({width:l,height:l})),a.environment=le;let ne=-10,P=null;function ue(){let l=t.pass;t.pass="environment",K.update(o,L),t.pass=l,N=O.fromCubemap(I.texture,N),a.environment=N.texture,t.envDirty=!1,t.envEpoch++,P=s.uTime.value}let B=Math.PI/180,F=new e.Matrix4,G=new e.Matrix4,v=new e.Matrix4,U=new e.Matrix4,$=new e.Vector3,ie=-1,ee=null,se=0,de=0,r=0,k={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let l=0;l<16;l++){let[V,te]=k[2][l%4],[ye,Se]=k[2][l>>2];k[4].push([2*V+ye,2*te+Se])}function J(l){let V=s.uWindDir.value,te=s.uWindSpeed.value/3*l/1e3,ye=i.get("clouds.drift")*te,Se=i.get("clouds.lowDrift")*te;w.uCloudC.value.x=V.x*ye,w.uCloudC.value.y=V.y*ye,w.uCloudF.value.x=V.x*Se,w.uCloudF.value.y=V.y*Se,w.uCloudC.value.z=l*.001*i.get("clouds.evolve");let me=s.uSunDir.value,be=Math.hypot(me.x,me.z)||1;w.uCloudD.value.x=me.x/be,w.uCloudD.value.y=me.z/be,w.uCloudD.value.z=1/70*(.35+.65*(s.uHaze.value.x/t.CONFIG.ATMOSPHERE.hazeDensity))}function he(l){let V=l.matrixWorld.elements;x.uCamBasis.value.set(V[0],V[4],V[8],V[1],V[5],V[9],V[2],V[6],V[10]);let te=l.projectionMatrix.elements;x.uProjInv.value.set(1/te[0],1/te[5],te[8],te[9]),E.uniforms.uCamPosKm.value.setFromMatrixPosition(l.matrixWorld).multiplyScalar(.001)}function ce(l,V){n.material=l,o.setRenderTarget(V),o.render(h,u)}function ve(l,V,te,ye,Se){let me;if(l===1)W||(W=new e.WebGLRenderTarget(f,H,p)),me=W;else{let et=Math.ceil(f/l);g&&g.width!==et&&(g.dispose(),g=null),g||(g=new e.WebGLRenderTarget(et,Math.ceil(H/l),p)),me=g}let be=l===1?[0,0]:k[l][V%(l*l)],qe=kt(V%64+1,2),Ee=kt(V%64+1,3);E.uniforms.uPixel.value.set(l,be[0]+qe,be[1]+Ee),E.uniforms.uSeq.value=V*.61803398875%1,E.uniforms.uSteps.value=Math.round(t.quality.cloudSteps),ce(E,me);let De=A[M],We=A[1-M],Re=X.uniforms;Re.tMarch.value=me.texture,Re.tHistory.value=De.texture,Re.uMarchRes.value.set(me.width,me.height),Re.uPixel.value.set(l,be[0],be[1]),Re.uBlend.value.set(te,ye,Se?1:0),Re.uPrevVP.value.copy(G),ce(X,We),M=1-M,q=!0,ae.uniforms.tClouds.value=We.texture,ae.uniforms.uCloudTex.value.z=1}function fe(){let l=t.camera,V=s.uTime.value;T(),J(V);let te=Math.round(t.quality.cloudEvery||1);if(te>1&&!t.isShot&&q&&t.accumEpoch===ie&&ee!==null&&V!==ee&&t.frame%te!==te-1)return;he(l),F.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),ae.uniforms.uMainVP.value.copy(F);let ye=t.accumEpoch!==ie||!q,Se=!v.equals(l.matrixWorld)||!U.equals(l.projectionMatrix)||V!==ee,me=ee===null?0:V-ee,be=i.get("clouds.drift")*(s.uWindSpeed.value/3)*me/1e3;X.uniforms.uTravel.value.set(s.uWindDir.value.x*be,s.uWindDir.value.y*be,w.uCloudA.value.x+.72*w.uCloudA.value.y),ie=t.accumEpoch,ee=V,v.copy(l.matrixWorld),U.copy(l.projectionMatrix);let qe=o.getRenderTarget();if(t.isShot){if(ye||Se){for(let Ee=0;Ee<yt;Ee++)ve(1,Ee,1/(Ee+1),1,!0);se=yt}}else if(!ye&&!Se)se<vo&&(ve(1,se,1/(se+5),1,!0),se++);else{(ye||Math.abs(me)>.5)&&(de=0);let Ee=[1,.5,.34,.25,.12,.06][de]??0,De=t.quality.cloudCell===4?4:2,We=Math.max(De===4?.2:.1,1/(1+Math.floor(de/(De*De))));ve(De,r,We,q?Ee:1,!1),r++,de++,se=0}G.copy(F),o.setRenderTarget(qe)}t.passes?.push({root:h,camera:u,mesh:n,materials:C?[E,X]:[]},{root:L,camera:K.children[0],mesh:_,materials:[D]},{compile:()=>O.compileCubemapShader()}),T();for(let l of i.list())l.id.startsWith("clouds.")&&l.onChange&&l.onChange(l.value);return{framesToConverge:1,update(){},prerender(){C?fe():J(s.uTime.value);let l=performance.now()/1e3,V=s.uTime.value;if((P===null||(t.isShot?V!==P:Math.abs(V-P)>20))&&(t.envDirty=!0),t.envDirty&&(t.isShot||l-ne>.4)){ne=l;let te=o.getRenderTarget();ue(),o.setRenderTarget(te)}},resize(){T()},setQuality(){t.showQuality("clouds.steps",t.quality.cloudSteps),t.showQuality("quality.cloudScale",t.quality.cloudScale),t.showQuality("quality.cloudCell",m[t.quality.cloudCell]||m[2]),t.showQuality("quality.cloudEvery",t.quality.cloudEvery||1),T()},dispose(){a.remove(Q),(a.environment===le||a.environment===N?.texture)&&(a.environment=null),S.dispose(),ae.dispose(),D.dispose(),E&&E.dispose(),X&&X.dispose(),y&&y.dispose();for(let l of[W,g,A[0],A[1],N])l&&l.dispose();I.dispose(),O.dispose()}}}var Qe={};Ve(Qe,{create:()=>Ao});var Ct="data:image/png;base64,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";var Eo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Le=`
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
}`,To=`
#define SLOPE_K (1.0 / 60.0)
${Le}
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
${Le}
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
${Le}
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
${Le}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`,Ho=`
#define SLOPE_K (1.0 / 40.0)
${Le}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`,we={hummock:{frag:Ro,k:24},ripple:{frag:To,k:60,crests:18},lumps:{frag:Mo,k:60},wave:{frag:Do,k:40},grain:{frag:Ho,k:40}};function zt(t,e,a){let{THREE:o,renderer:s}=t,i=new o.Mesh(new o.PlaneGeometry(2,2),null);i.frustumCulled=!1;let C=new o.Scene;C.add(i);let w=new o.OrthographicCamera(-1,1,1,-1,0,1),d=s.getRenderTarget(),b={};for(let z of Object.keys(we)){let c=z==="wave"||z==="hummock"||z==="grain"?Math.min(e,256):e,m=new o.WebGLRenderTarget(c,c,{type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,anisotropy:a,colorSpace:o.NoColorSpace});m.texture.name=`waddenzee ${z}`;let y=new o.ShaderMaterial({vertexShader:Eo,fragmentShader:we[z].frag,uniforms:{uTexel:{value:1/c}},depthTest:!1,depthWrite:!1,toneMapped:!1});i.material=y,s.setRenderTarget(m),s.render(C,w),y.dispose(),b[z]=m}return s.setRenderTarget(d),i.geometry.dispose(),b.dispose=()=>{for(let z of Object.keys(we))b[z].dispose()},b}var Fo=.7,Go=.135,Tt=`
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Et={1:[[.45,1]],3:[[-.9,.27],[.2,.46],[1.3,.27]],5:[[-1.5,.1],[-.7,.24],[0,.32],[.7,.24],[1.5,.1]]},Lo=`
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
}`,Bo=`
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;function Mt(t){let a=Et[t.taps]||Et[1],o=(a.length-1)/2,s=a.map(([i,C],w)=>`  wzFacet(slopeWet, ${i.toFixed(2)} * sigma, ${C.toFixed(2)}, V, Vh, base, gloss, ${t.bicubic&&w===o?"step(0.9, soak)":"0.0"}, sum, wsum);`).join(`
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

${t.bicubic?Lo:Bo}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
float wzSatin; // 1 on sand that is only damp, 0 on water: see wzSky
float wzClear; // how clearly the surface shows the clouds: 1 water, little on wet sand
vec3 wzSky(vec3 d, float smoothly) {
  d.y = max(d.y, 0.003);
  d = normalize(d);
  vec3 col = kdAtmosphere(d);
  // Wet sand is too rough a mirror to show a cloud: it gives back the sky's glow, evened out.
  if (uCloudTex.z > 0.5) col *= mix(0.8, 1.0, wzClear);
  if (uCloudTex.z > 0.5 && wzClear > 0.01) {
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 hp = 0.5 / uCloudTex.xy;
      vec2 uv = clamp(c.xy / c.w * 0.5 + 0.5, hp, 1.0 - hp);
      vec4 cl;
      if (smoothly > 0.5) cl = wzCloudsSmooth(uv);
      else cl = texture2D(tClouds, uv);
      col = mix(col, col * cl.a + cl.rgb, wzClear);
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
  wet = mix(wet, clamp(wet + uFar.x, 0.0, 0.57) * mix(1.0, smoothstep(0.3, 0.7, Hf.b), uFar.y), farK);
  // The creek: one narrow channel that runs in from the left, where the photo has it. The map's
  // blur would smear it over the sand beside it, so it is drawn as a line, and the sand along it
  // is wet but not under water.
  float creekQ = fuv.x < -0.4686 ? mix(0.0612, 0.0904, (fuv.x + 0.4686) / -0.2358) : mix(0.0612, 0.0451, (fuv.x + 0.4686) / 0.3073);
  creekQ += (slow.b - 0.5) * 0.002 + fuv.y * (0.02 * sin(fuv.x * 43.0) + 0.012 * sin(fuv.x * 101.0 + 1.3));
  float creekWide = 0.024 * (0.3 + 1.4 * smoothstep(0.15, 0.85, Hm.b)) * (0.3 + 0.7 * smoothstep(-0.22, -0.6, fuv.x));
  float creekOff = abs(fuv.y - creekQ) / (creekWide * fuv.y);
  float creekEnd = smoothstep(-0.17, -0.23, fuv.x);
  // What the map holds of the creek is a smear beside it: only the line counts.
  wet = min(wet, mix(0.3, 1.0, max(smoothstep(2.0, 9.0, abs(fuv.y - creekQ) / (0.036 * fuv.y)), 1.0 - creekEnd)));
  wet = max(wet, (1.0 - smoothstep(0.3, 1.0, creekOff)) * creekEnd * 0.585);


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
  // How wet the sand is. Under the water's edge it is water. Above it, sand that mirrors is not a
  // dim mirror: it is sand whose hollows hold water, each a whole mirror, between crests that are
  // only damp. The map says what share of it mirrors; which parts do is the relief's say, the
  // streaks of the ripple marks most of all. They are laid out in the map's own space, so a streak
  // is a few pixels high at any distance, as in the photo, and no single pixel stands alone.
  float ph = fuv.y * 250.0 + 1.3 * P.b + 0.6 * P.r + 3.0 * slow.b;
  float seen = 1.0 - smoothstep(0.25, 0.5, fwidth(ph));
  float streak = 0.36 * sin(6.2832 * ph) + 0.14 * sin(6.2832 * (2.7 * ph + 3.0 * P.a));
  float lie = clamp(0.5 + (streak * seen + 0.3 * (P.b - 0.5)) * uWater.z, 0.0, 1.0);
  float share = clamp(wet / 0.6, 0.0, 1.0);
  share *= share;
  float wetS = smoothstep(-0.35, 0.35, share * 1.12 - lie) * (1.0 - 0.9 * onCast);
  float pooled = smoothstep(0.6 - 0.07, 0.6 + 0.015, wet);
  wetS = max(wetS, smoothstep(0.6 - 0.015, 0.6 + 0.015, wet));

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
  float dark = max(wetS, smoothstep(0.0, 0.6, share) * (1.0 - onCast));
  vec4 Gr = texture2D(tGrain, g / 0.43);
  vec4 Gr2 = texture2D(tGrain, g.yx / 2.9 + 0.19);
  float patches = (slow.b - 0.5) * 0.8 + (Gr2.b - 0.5) * 0.4 + (Hm.b - 0.5) * 0.8 + (Hd.b - 0.5) * 0.4 + hollow * 0.3;
  float mottle = max(1.0 + uMottle.x * detail * patches, 0.3) * (1.0 + uMottle.y * detail * (Gr.b - 0.5));
  float shell = smoothstep(0.62, 0.85, texture2D(tLumps, g.yx / 0.71 + 0.23).b) * uMottle.z * (1.0 - 0.6 * wetS) * (1.0 - onCast);
  vec3 albedo = uSand * mix(1.0, uWave.w, dark) * mix(1.0, uLumps.z, onCast) * mottle * (1.0 + 1.0 * rim);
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
  float gloss = max(uFilm.y * wetS * (0.6 + 0.4 * wetS), uDamp.x * damp);
  base = mix(base, uBed, soak);
  // The film lies level over the sand's small relief: little of its slopes shows in the mirror, and
  // its roughness is the film's own, whatever the sand under it is like.
  float sigma = mix(uDamp.y, uFilm.x, wetS);
  // The film on sand lies over its ripple marks: the side of each that faces the eye mirrors the
  // dark sky high up, the side that faces away the bright sky low down. That banding is what tells
  // wet sand from water, which lies level. Where the marks drown at the water's edge it fades out.
  vec2 slopeWet = mix(slope * 0.3 * (1.0 - wetS) + Vh * (uWater.x * (0.35 + 0.65 * min(glitter, 1.0)) * cos(6.2832 * ph) * seen), wv, pooled);
  wzSatin = 1.0 - soak;
  wzClear = mix(0.12, 1.0, pooled);
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${s}
  vec3 col = sum / max(wsum, 1e-5);
  // A glint is the brightest the sky has to give: the facet that catches the glow.
  // Where the photo glitters the hollows are small and catch the brightest of the sky.
  col *= 1.0 + 0.3 * glitter * soak;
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
}`;var Ze={level:.03,relief:.03,reach:1,filmRough:.012,filmGloss:1,wetDark:.6,lightRelief:.5,mottle:.25,grain:.2,shells:0,dimples:.004,hollows:.008,flecks:.12,fleckHeight:.008,outside:.18,farWet:0,farPools:.5,hummockSize:3.2,hummockHeight:.007,rippleSize:1.5,rippleHeight:.002,rippleFine:.001,rippleTurn:32,castSize:1.1,castHeight:.03,castDark:.25,casts:1,waveSize:.6,waveSteep:.06,sand:[.17,.142,.13],skyLight:.52,shoreHeight:7,tint:[.86,.78,.9],bed:[.025,.025,.05],dampGloss:.22,dampRough:.035,veil:.6,veilHeight:200,veilColor:[.18,.125,.155],shoreColor:[.06,.045,.06]};async function Ao(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:i,CONFIG:C}=t,w=Math.PI/180,d=a.getObjectByName("sky"),b=d?d.material.uniforms:null,z=new e.Texture;z.colorSpace=e.NoColorSpace,z.minFilter=z.magFilter=e.LinearFilter,z.generateMipmaps=!1,z.wrapS=z.wrapT=e.ClampToEdgeWrapping,z.flipY=!1,t.pending.push(new Promise(v=>{let U=new Image;U.onload=()=>{z.image=U,z.needsUpdate=!0,v()},U.onerror=()=>{console.warn("Waddenzee scene: the layout map did not load"),v()},U.src=Ct}));let c=null,m="",y=o.capabilities.getMaxAnisotropy();function S(){let v=t.quality.flat,U=`${v.detail}|${Math.min(v.aniso,y)}`;U!==m&&(m=U,c&&c.dispose(),c=zt(t,v.detail,Math.min(v.aniso,y)),u.tHummock.value=c.hummock.texture,u.tRipple.value=c.ripple.texture,u.tLumps.value=c.lumps.texture,u.tWave.value=c.wave.texture,u.tGrain.value=c.grain.texture)}let n=C.CAMERA,h=n.yawDeg*w,u={...s,tLayout:{value:z},tHummock:{value:null},tRipple:{value:null},tLumps:{value:null},tWave:{value:null},tGrain:{value:null},tClouds:b?b.tClouds:{value:null},uCloudTex:b?b.uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:b?b.uMainVP:{value:new e.Matrix4},tFlock:{value:null},uFlockVP:{value:new e.Matrix4},uFlock:{value:new e.Vector2(0,1)},uCam0:{value:new e.Vector3(...n.position)},uAxes:{value:new e.Vector4(-Math.sin(h),-Math.cos(h),Math.cos(h),-Math.sin(h))},uHummock:{value:new e.Vector4},uRipple:{value:new e.Vector4},uLumps:{value:new e.Vector4},uWater:{value:new e.Vector4},uWave:{value:new e.Vector4},uSand:{value:new e.Color},uFleck:{value:new e.Vector2},uFilm:{value:new e.Vector4},uFar:{value:new e.Vector2},uMottle:{value:new e.Vector4},uGlowDir:{value:new e.Vector3(0,1,0)},uBed:{value:new e.Color},uVeil:{value:new e.Vector2},uVeilFar:{value:2300},uVeilColor:{value:new e.Color},uGlints:{value:0},uTint:{value:new e.Color},uDamp:{value:new e.Vector2},uSkyLight:{value:new e.Color},uShoreHeight:{value:Ze.shoreHeight},uShoreColor:{value:new e.Color(...Ze.shoreColor)}},R=new Map;function x(v){let U=`${v.taps}|${v.bicubic}|${v.wind}`,$=R.get(U);return $||($=new e.ShaderMaterial({name:`waddenzee flat ${U}`,uniforms:u,vertexShader:Tt,fragmentShader:Mt(v),toneMapped:!1}),R.set(U,$)),$}let E=64,X=72,p=.15,f=Math.pow(n.far*.985/p,1/(E-1)),H=new Float32Array((E*X+1)*3),W=[];H.set([n.position[0],0,n.position[2]],0);for(let v=0;v<E;v++){let U=p*Math.pow(f,v);for(let $=0;$<X;$++){let ie=$/X*Math.PI*2;H.set([n.position[0]+Math.sin(ie)*U,0,n.position[2]+Math.cos(ie)*U],(1+v*X+$)*3);let ee=($+1)%X;if(v===0)W.push(0,1+$,1+ee);else{let se=1+(v-1)*X,de=1+v*X;W.push(se+$,de+$,de+ee,se+$,de+ee,se+ee)}}}let g=new e.BufferGeometry;g.setAttribute("position",new e.BufferAttribute(H,3)),g.setIndex(W);let A=new e.Mesh(g,x(t.quality.flat));A.name="flat",A.frustumCulled=!1,a.add(A);let M=t.rng("waddenzee shore"),q=360,T=new Float32Array((q+1)*2*3),ae=[],Q=Array.from({length:7},(v,U)=>({f:3+U*5+Math.floor(M()*4),a:.5/(U+1.5),p:M()*6.283}));for(let v=0;v<=q;v++){let U=v/q*Math.PI*2,$=.7;for(let de of Q)$+=de.a*Math.sin(U*de.f+de.p);let ie=2400+240*Math.sin(U*2+1.1),ee=n.position[0]+Math.sin(U)*ie,se=n.position[2]+Math.cos(U)*ie;T.set([ee,0,se,ee,Math.max(.25,$),se],v*6),v<q&&ae.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let D=new e.BufferGeometry;D.setAttribute("position",new e.BufferAttribute(T,3)),D.setIndex(ae);let L=new e.ShaderMaterial({name:"waddenzee shore",uniforms:u,vertexShader:Dt,fragmentShader:Rt,side:e.DoubleSide,toneMapped:!1}),_=new e.Mesh(D,L);_.name="far shore",_.frustumCulled=!1,a.add(_);let I=96,K=new Float32Array((I+1)*2*3),O=[];for(let v=0;v<=I;v++){let U=v/I*Math.PI*2,$=n.position[0]+Math.sin(U)*u.uVeilFar.value,ie=n.position[2]+Math.cos(U)*u.uVeilFar.value;K.set([$,0,ie,$,1,ie],v*6),v<I&&O.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let N=new e.BufferGeometry;N.setAttribute("position",new e.BufferAttribute(K,3)),N.setIndex(O);let le=new e.ShaderMaterial({name:"waddenzee sea haze",uniforms:u,vertexShader:Ht,fragmentShader:Ft,side:e.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1}),ne=new e.Mesh(N,le);ne.name="sea haze",ne.frustumCulled=!1,ne.renderOrder=5,a.add(ne);let P=v=>i.define({tab:"Terrain",...v}),ue=v=>i.define({tab:"Water",...v}),B=Ze,F=v=>i.get(v),G=()=>{u.uHummock.value.set(F("flat.hummockSize"),F("flat.hummockHeight"),0,0),u.uRipple.value.set(F("flat.rippleSize"),F("flat.rippleHeight"),F("flat.rippleFine"),F("flat.rippleTurn")*w),u.uLumps.value.set(F("flat.castSize"),F("flat.castHeight"),F("flat.castDark"),F("flat.casts")),u.uWater.value.set(F("water.level"),F("flat.relief"),F("water.reach"),F("flat.outside")),u.uWave.value.set(F("water.waveSize"),F("water.waveSteep"),F("flat.lightRelief"),F("flat.wetDark")),u.uSand.value.setRGB(...F("flat.sand")),u.uFleck.value.set(F("flat.flecks"),F("flat.fleckHeight")),u.uFar.value.set(F("flat.farWet"),F("flat.farPools")),u.uMottle.value.set(F("flat.mottle"),F("flat.grain"),F("flat.shells"),F("flat.hollows")),u.uFilm.value.set(F("water.filmRough"),F("water.filmGloss"),F("flat.dimples"),0),u.uBed.value.setRGB(...F("water.bed")),u.uGlints.value=0,u.uTint.value.setRGB(...F("water.tint")),u.uDamp.value.set(F("flat.dampGloss"),F("flat.dampRough")),u.uVeil.value.set(F("flat.veil"),F("flat.veilHeight")/u.uVeilFar.value),u.uVeilColor.value.setRGB(...F("flat.veilColor")),u.uShoreHeight.value=F("flat.shoreHeight"),u.uShoreColor.value.setRGB(...F("flat.shoreColor"))};return P({id:"flat.sand",group:"Sand",label:"Sand color (dry)",type:"color",value:[...B.sand],onChange:G}),P({id:"flat.skyLight",group:"Sand",label:"Sky light on the sand",min:0,max:4,step:.01,value:B.skyLight}),P({id:"flat.wetDark",group:"Sand",label:"Soaked sand against dry (1 = as light)",min:.2,max:1,step:.01,value:B.wetDark,onChange:G}),P({id:"flat.lightRelief",group:"Sand",label:"Low light models the relief",min:0,max:1,step:.01,value:B.lightRelief,onChange:G}),P({id:"flat.dampGloss",group:"Sand",label:"Shine of damp sand",min:0,max:.6,step:.01,value:B.dampGloss,onChange:G}),P({id:"flat.dampRough",group:"Sand",label:"Roughness of damp sand",min:.02,max:.35,step:.005,value:B.dampRough,onChange:G}),P({id:"flat.mottle",group:"Sand",label:"Patches of lighter and darker sand",min:0,max:1.5,step:.01,value:B.mottle,onChange:G}),P({id:"flat.grain",group:"Sand",label:"Grain",min:0,max:1.5,step:.01,value:B.grain,onChange:G}),P({id:"flat.shells",group:"Sand",label:"Bits of shell",min:0,max:1,step:.01,value:B.shells,onChange:G}),P({id:"flat.relief",group:"Lay of the land",label:"Relief (banks to pools)",unit:"m",min:.01,max:.2,step:.002,value:B.relief,onChange:G}),P({id:"flat.farWet",group:"Lay of the land",label:"Far off: wetter than the photo",min:-.5,max:.5,step:.01,value:B.farWet,onChange:G}),P({id:"flat.farPools",group:"Lay of the land",label:"Far off: pools and bars",min:0,max:1,step:.01,value:B.farPools,onChange:G}),P({id:"flat.hollows",group:"Lay of the land",label:"Hollows that hold the last water: depth",unit:"m",min:0,max:.03,step:5e-4,value:B.hollows,onChange:G}),P({id:"flat.dimples",group:"Lay of the land",label:"Dimples a hand wide: height",unit:"m",min:0,max:.02,step:5e-4,value:B.dimples,onChange:G}),P({id:"flat.outside",group:"Lay of the land",label:"Wetness beyond the photo",min:0,max:1,step:.01,value:B.outside,onChange:G}),P({id:"flat.hummockHeight",group:"Lay of the land",label:"Swells and puddles: height",unit:"m",min:0,max:.08,step:.001,value:B.hummockHeight,onChange:G}),P({id:"flat.hummockSize",group:"Lay of the land",label:"Swells and puddles: size",unit:"m",min:.8,max:12,step:.1,value:B.hummockSize,onChange:G}),P({id:"flat.rippleHeight",group:"Ripple marks",label:"Height",unit:"m",min:0,max:.04,step:5e-4,value:B.rippleHeight,onChange:G}),P({id:"flat.rippleSize",group:"Ripple marks",label:"Size (18 marks)",unit:"m",min:.5,max:4,step:.02,value:B.rippleSize,onChange:G}),P({id:"flat.rippleFine",group:"Ripple marks",label:"Fine layer height",unit:"m",min:0,max:.015,step:5e-4,value:B.rippleFine,onChange:G}),P({id:"flat.rippleTurn",group:"Ripple marks",label:"Turned by",unit:"deg",min:-90,max:90,step:1,value:B.rippleTurn,onChange:G}),P({id:"flat.casts",group:"Worm casts and shells",label:"Amount",min:0,max:1,step:.01,value:B.casts,onChange:G}),P({id:"flat.castHeight",group:"Worm casts and shells",label:"Height",unit:"m",min:0,max:.08,step:.001,value:B.castHeight,onChange:G}),P({id:"flat.castSize",group:"Worm casts and shells",label:"Size (nine clods side by side)",unit:"m",min:.3,max:4,step:.02,value:B.castSize,onChange:G}),P({id:"flat.flecks",group:"Worm casts and shells",label:"Flecks far off",min:0,max:1,step:.01,value:B.flecks,onChange:G}),P({id:"flat.fleckHeight",group:"Worm casts and shells",label:"Flecks: height",unit:"m",min:0,max:.06,step:.001,value:B.fleckHeight,onChange:G}),P({id:"flat.castDark",group:"Worm casts and shells",label:"Darkness (1 = as the sand)",min:.1,max:1,step:.01,value:B.castDark,onChange:G}),P({id:"flat.shoreHeight",group:"Far shore",label:"Height",unit:"m",min:0,max:40,step:.5,value:B.shoreHeight,onChange:G}),P({id:"flat.shoreColor",group:"Far shore",label:"Color",type:"color",value:[...B.shoreColor],onChange:G}),P({id:"flat.veil",group:"Sea haze on the horizon",label:"Thickness",min:0,max:1,step:.01,value:B.veil,onChange:G}),P({id:"flat.veilHeight",group:"Sea haze on the horizon",label:"Height",unit:"m",min:10,max:400,step:5,value:B.veilHeight,onChange:G}),P({id:"flat.veilColor",group:"Sea haze on the horizon",label:"Color",type:"color",value:[...B.veilColor],onChange:G}),ue({id:"water.tint",group:"Tide",label:"Tint of the mirror image",type:"color",value:[...B.tint],onChange:G}),ue({id:"water.bed",group:"Tide",label:"Light out of shallow water",type:"color",value:[...B.bed],onChange:G}),ue({id:"water.level",group:"Tide",label:"Wet sand: steepness of its ripple marks",min:0,max:.3,step:.005,value:B.level,onChange:G}),ue({id:"water.reach",group:"Tide",label:"Wet sand: streaks of mirror (0 = an even, dim mirror)",min:0,max:1.5,step:.05,value:B.reach,onChange:G}),ue({id:"water.filmGloss",group:"Tide",label:"Mirror of soaked sand (1 = as the water)",min:0,max:1,step:.01,value:B.filmGloss,onChange:G}),ue({id:"water.filmRough",group:"Tide",label:"Roughness of water and soaked sand",min:.002,max:.3,step:.005,value:B.filmRough,onChange:G}),ue({id:"water.waveSteep",group:"Wind ripples",label:"Steepness",min:0,max:.4,step:.005,value:B.waveSteep,onChange:G}),ue({id:"water.waveSize",group:"Wind ripples",label:"Size",unit:"m",min:.2,max:4,step:.02,value:B.waveSize,onChange:G}),G(),S(),{setFlock(v){u.tFlock.value=v||null,u.uFlock.value.x=v?1:0},update(){let v=s.uSkyZenith.value,U=s.uSkyMid.value,$=s.uSkyHorizon.value,ie=s.uFillLight.value,ee=s.uAmbient.value*F("flat.skyLight"),se=s.uSunDir.value,de=Math.hypot(se.x,se.z)||1;u.uGlowDir.value.set(se.x/de*.9903,.1392,se.z/de*.9903),u.uSkyLight.value.setRGB((ie.r+v.r+.3*U.r+.2*$.r)*ee,(ie.g+v.g+.3*U.g+.2*$.g)*ee,(ie.b+v.b+.3*U.b+.2*$.b)*ee)},prerender(){let v=t.camera;u.uFlockVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),u.uFlock.value.y=F("light.exposure")},setQuality(){A.material=x(t.quality.flat),S()},dispose(){a.remove(A,_,ne),N.dispose(),le.dispose(),g.dispose(),D.dispose(),L.dispose();for(let v of R.values())v.dispose();c&&c.dispose(),z.dispose()}}}var{FRAME:Be,CAMERA:ze,SUN:Oe,WIND:Ue,ATMOSPHERE:xe,LIGHT:Je,POST:ge,QUALITY:Ae,SKY_LOOK:Wo}=Ie,pe=Math.PI/180,ke=["sky","flat"],Po={sky:Ye,flat:Qe},Vo=oe.REVISION,_o=["low","medium","high"];function Gt(t,e){let a=Ae[t];if(!a||!e)return null;let o=Math.min(e.dpr||1,2)*a.pixelRatio*(e.coarse?.75:1);return Math.min(o,2560/Math.max(e.width||1,e.height||1,1),4)}async function Io(t){let e=t.renderer;if(!e||!e.isWebGLRenderer)throw new Error("Waddenzee scene: the host's three.js renderer is needed");let a=t.yieldFrame||(()=>new Promise(r=>setTimeout(r,0))),o=t.onProgress||(()=>{}),s=t.cancelled||(()=>!1),i=Ae[t.quality]?t.quality:"medium",C=t.samples,w=()=>{C!=null&&(p.quality.msaa=C>1?Math.min(4,Math.round(C)):0)},d=null,b=null;it(wt);let z=nt(),c=z.uniforms,m=ut(),y={taken:!1,color:new oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:oe.NoToneMapping,target:null};function S(){y.taken||(y.taken=!0,y.autoClear=e.autoClear,e.getClearColor(y.color),y.alpha=e.getClearAlpha(),y.autoReset=e.info.autoReset,y.toneMapping=e.toneMapping,y.target=e.getRenderTarget(),e.autoClear=!0,e.setClearColor(0,1),e.info.autoReset=!1,e.toneMapping=oe.NoToneMapping)}function n(){y.taken&&(y.taken=!1,e.autoClear=y.autoClear,e.setClearColor(y.color,y.alpha),e.info.autoReset=y.autoReset,e.toneMapping=y.toneMapping,e.setRenderTarget(y.target))}S();let h=new oe.Scene,u=null,R=r=>{let k=J=>{if(J!==u){r(J);for(let he of J.children)k(he)}};k(h)},x=new oe.PerspectiveCamera(ze.fovY,Be.aspect,ze.near,ze.far);x.rotation.order="YXZ";let E=vt(e,m,{skyMask:!0,redLimit:"light.redLimit"}),X=[],p={THREE:oe,CONFIG:Ie,renderer:e,scene:h,camera:x,params:m,shared:z,uniforms:c,options:{},isShot:!1,embedded:!0,pass:"main",quality:{...Ae[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},rng:ht,pending:X,passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){p.accumEpoch++,p.accumFrame=0}};w(),Oo(p);for(let r of m.list())r.onChange&&r.type!=="button"&&r.onChange(r.value);let f=!1;p.leveling=()=>f,p.showQuality=(r,k)=>{m.setDefault(r,k);let J=f;f=!0,m.set(r,k),f=J};let H=t.view||{},W=r=>r&&r.width>0&&r.height>0?{w:Math.round(r.width),h:Math.round(r.height)}:null,g={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:W(H.out)},A=null;function M(r){let k=Gt(i,{width:g.cssW,height:g.cssH,dpr:g.dpr,coarse:t.coarse}),J=Math.min(k,g.most),he=Math.max(2,Math.round(g.cssW*J)),ce=Math.max(2,Math.round(g.cssH*J)),ve=g.out?Math.max(he,g.out.w):he,fe=g.out?Math.max(ce,g.out.h):ce;if(!r&&he===p.size.width&&ce===p.size.height&&E.sceneTarget){E.setShare(g.share),A&&(A.width!==ve||A.height!==fe)&&A.setSize(ve,fe);return}p.size.width=he,p.size.height=ce,E.setSize(he,ce,p.quality.msaa,p.quality.drawScale),E.setShare(g.share),A?A.setSize(ve,fe):(A=new oe.WebGLRenderTarget(ve,fe,{type:oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:oe.LinearFilter,magFilter:oe.LinearFilter,generateMipmaps:!1}),A.texture.name="waddenzee output"),x.aspect=g.cssW/g.cssH;for(let l of ke)p.modules[l]?.resize?.(he,ce);p.invalidate()}let q=r=>x.aspect>Be.aspect?2*Math.atan(Math.tan(r*pe/2)*Be.aspect/x.aspect)/pe:r;function T(){x.position.set(m.get("cam.x"),m.get("cam.y"),m.get("cam.z")),x.rotation.set(m.get("cam.pitch")*pe,m.get("cam.yaw")*pe,0);let r=m.get("cam.fov"),k=r;x.aspect>Be.aspect&&(k=2*Math.atan(Math.tan(r*pe/2)*Be.aspect/x.aspect)/pe),x.fov!==k&&(x.fov=k),x.updateProjectionMatrix(),x.updateMatrixWorld(!0)}function ae(){for(let[r,k]of Object.entries(Wo))m.has(r)&&(m.setDefault(r,k),m.set(r,k))}let Q=!1;function D(){if(!Q){Q=!0,b&&(b.textContent="",b.classList.remove("kd-root"),d=b=null),S();for(let r of ke)p.modules[r]?.dispose?.();u&&h.remove(u),u=null,R(r=>{if(r.geometry&&r.geometry.dispose(),r.material)for(let k of Array.isArray(r.material)?r.material:[r.material])k&&k.dispose()}),E.dispose(),A&&A.dispose(),S(),n()}}t.onTeardown&&t.onTeardown(D);let L=async()=>{if(n(),await a(),Q||s())throw new Error("Waddenzee scene: the build was called off");S()},_=new Set;function I(){try{e.setRenderTarget(E.sceneTarget);for(let r of e.compile(h,x))_.add(r);for(let{root:r,camera:k,mesh:J,materials:he,compile:ce}of[...p.passes.splice(0),...E.passes()]){if(ce){ce();continue}let ve=J.material;for(let fe of he)_.has(fe)||(J.material=fe,e.compile(r,k),_.add(fe));J.material=ve}}catch(r){console.warn("Waddenzee scene: shaders are built by the first frame instead",r)}e.setRenderTarget(null)}async function K(){let r=new Set(_);for(;;){for(let k of r)(e.properties.get(k).currentProgram?.isReady()??!0)&&r.delete(k);if(!r.size)return;await L()}}try{M(!0),T();let r=0;o(r,ke.length+1),I();for(let k of ke)await L(),p.modules[k]=await Po[k].create(p)||{},k==="sky"&&ae(),I(),o(++r,ke.length+1)}catch(r){throw D(),r}let O=()=>{f||(p.quality.drawScale=m.get("quality.temporal")?m.get("quality.drawScale"):null,S(),M(!0),n())};m.on("quality.temporal",O),m.on("quality.drawScale",O),m.onAny(r=>{p.invalidate(),r.startsWith("cam.")||p.lookEpoch++,(r.startsWith("light.sun")||r.startsWith("sky.")||r==="light.ambient")&&(p.envDirty=!0)});let N={0:"off",2:"2x",4:"4x"};function le(r,k){if(!Ae[r])return!1;k&&k.samples!==void 0&&(C=k.samples),i=r,Object.assign(p.quality,Ae[r]),w(),p.showQuality("quality.pixelRatio",p.quality.pixelRatio),p.showQuality("quality.msaa",N[p.quality.msaa]||"off"),p.showQuality("quality.temporal",p.quality.drawScale!==null),p.quality.drawScale!==null&&p.showQuality("quality.drawScale",p.quality.drawScale),S();for(let J of ke)p.modules[J]?.setQuality?.(p.quality);return M(!0),!0}let ne=new oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),P=new oe.Matrix4,ue=-1,B=-1,F=0,G=0,v={calls:0,triangles:0};function U(r,k,J=!1){p.time=k,c.uTime.value=k,T(),x.updateMatrixWorld();let he=!ne.equals(x.matrixWorld)||!P.equals(x.projectionMatrix),ce=ue===p.accumEpoch&&!he,ve=Math.abs(k-F)>.5?0:B!==p.lookEpoch?3:void 0;B=p.lookEpoch,c.uMoved.value.set(F,p.size.width),F=k,ne.copy(x.matrixWorld),P.copy(x.projectionMatrix),ue=p.accumEpoch,e.info.reset();for(let fe of ke)p.modules[fe]?.update?.(r,k);for(let fe of ke)p.modules[fe]?.prerender?.(p);E.render(h,x,{grainSeed:p.frame%97,bloom:p.quality.bloom,keepBloom:ce&&(p.frame&1)===0,moved:he,restart:ve,gathering:c.uGather,rotors:[],output:A,hold:J}),v.calls=e.info.render.calls,v.triangles=e.info.render.triangles,p.frame++,p.accumFrame++}try{if(n(),await Promise.all(X),Q||s())throw new Error("Waddenzee scene: the build was called off");S(),await K(),await L(),U(0,0),o(ke.length+1,ke.length+1),n()}catch(r){throw D(),r}let $=()=>{let r=c.uSunDir.value,k=r.clone().transformDirection(x.matrixWorldInverse);return{sunDir:[r.x,r.y,r.z],sunView:[k.x,k.y,k.z],sun:[c.uSunColor.value.r,c.uSunColor.value.g,c.uSunColor.value.b],ambient:c.uAmbient.value,haze:c.uHaze.value.x,glare:m.has("light.glare")?m.get("light.glare"):ge.glare}};T(),x.updateMatrixWorld();let ie=$(),ee={fov:Te.fovY,matrixWorld:x.matrixWorld.clone()},se=new oe.Matrix4;return{ctx:p,params:m,get quality(){return i},setQuality(r){if(Q)return!1;let k=le(r);return n(),k},resize(r,k,J,he,ce){Q||!(r>0&&k>0)||(g.cssW=r,g.cssH=k,g.dpr=J||1,g.most=he>0?he:1/0,g.out=W(ce),S(),M(!1),n())},setShare(r){r=Math.round(Math.min(1,Math.max(.5,r))*100)/100,r!==g.share&&(g.share=r,E.setShare(r))},get share(){return g.share},setFlock(r){p.modules.flat.setFlock(r)},world(r){if(Q)return;let k=Math.min(.1,Math.max(0,r||0));G+=k,S(),U(k,G,!0),n()},veil(){if(Q||!E.held)return null;S();let r=E.veil();return n(),r},finish(r){Q||!E.held||(S(),e.info.reset(),E.finish(r||null),v.calls+=e.info.render.calls,v.triangles+=e.info.render.triangles,n())},hdr:{get texture(){return E.held?E.held.picture:null},get width(){return p.size.width},get height(){return p.size.height}},depth:{get texture(){let r=E.sceneTarget&&E.sceneTarget.depthTexture;return r||null},get width(){return E.sceneTarget?E.sceneTarget.width:0},get height(){return E.sceneTarget?E.sceneTarget.height:0},near:Te.near,far:Te.far},get light(){return{...$(),was:ie}},adopt(r){Q||(u&&u!==r&&h.remove(u),u=r||null,u&&h.add(u))},get built(){return{camera:ee.matrixWorld.elements.slice()}},get lens(){let r=1/Math.tan(q(ee.fov)*pe/2);return{x:r/x.aspect,y:r}},get cameraMoved(){x.updateMatrixWorld();let r=Math.tan(ee.fov*pe/2)/Math.tan(m.get("cam.fov")*pe/2);se.copy(x.matrixWorldInverse).multiply(ee.matrixWorld);let k=Math.abs(r-1)<1e-6;for(let J=0;k&&J<16;J++)k=Math.abs(se.elements[J]-(J%5===0?1:0))<1e-6;return k?null:{view:se.elements.slice(),zoom:r}},frame(r){if(Q)return;let k=Math.min(.1,Math.max(0,r||0));G+=k,S(),U(k,G),n()},output:{get texture(){return A.texture},get width(){return A.width},get height(){return A.height}},glare:{get texture(){return E.bloomTexture?E.bloomTexture:null},get keep(){return 1-m.get("light.glare")*2.3},get exposure(){return m.get("light.exposure")}},get grade(){return{exposure:m.get("light.exposure"),contrast:m.get("light.contrast"),saturation:m.get("light.saturation")}},setting(r,k){return k!==void 0&&m.set(r,k),m.get(r)},panel(r){if(Q||!r)return null;if(!d){if(!document.getElementById("kd-panel-css")){let k=document.createElement("style");k.id="kd-panel-css",k.textContent=ft,document.head.appendChild(k)}r.classList.add("kd-root"),b=r,d=ct(r,m,{open:!1})}return d},stats(){return{time:G,calls:v.calls,triangles:v.triangles,size:{...p.size},quality:i,share:g.share,programs:e.info.programs?.length??0}},dispose:D}}function Oo(t){let{params:e,uniforms:a}=t,o=d=>e.define(d),s=d=>[d[0],d[1],d[2]];o({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:s(xe.zenith),scale:.5,onChange:d=>a.uSkyZenith.value.setRGB(...d)}),o({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:s(xe.mid),scale:1.5,onChange:d=>a.uSkyMid.value.setRGB(...d)}),o({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:s(xe.horizon),scale:3,onChange:d=>a.uSkyHorizon.value.setRGB(...d)}),o({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:s(xe.glow),scale:4,onChange:d=>a.uGlowColor.value.setRGB(...d).multiplyScalar(e.get("sky.glow"))}),o({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:xe.glowStrength,onChange:d=>a.uGlowColor.value.setRGB(...e.get("sky.glowColor")).multiplyScalar(d)}),o({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:xe.glowWidthDeg,onChange:d=>a.uGlowShape.value.x=d*pe}),o({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:xe.glowHeightDeg,onChange:d=>a.uGlowShape.value.y=Math.sin(d*pe)}),o({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:xe.haze,onChange:d=>a.uHaze.value.x=xe.hazeDensity*d}),o({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:xe.hazeHeight,onChange:d=>a.uHaze.value.y=d}),o({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:s(xe.hazeTint),onChange:d=>a.uHazeTint.value.setRGB(...d)});let i=()=>{let d=e.get("light.sunHeight");a.uSunDir.value.set(...je(e.get("light.sunDirection"),d));let b=e.get("light.sunColor");a.uSunColor.value.setRGB(b[0],b[1],b[2]).multiplyScalar(e.get("light.sunIntensity"))};o({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:Oe.elevationDeg,onChange:i}),o({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:Oe.azimuthDeg,onChange:i}),o({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:s(Oe.color),onChange:i}),o({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:Oe.intensity,onChange:i}),o({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:Je.ambient,onChange:d=>(a.uAmbient.value=d,t.scene.environmentIntensity=d)});let C=()=>{let d=e.get("light.fillColor"),b=e.get("light.fill");a.uFillLight.value.setRGB(d[0]*b,d[1]*b,d[2]*b)};o({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Je.fill,onChange:C}),o({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:s(Je.fillColor),onChange:C}),C(),o({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:ge.exposure}),o({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:ge.contrast}),o({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:ge.saturation}),o({id:"light.redLimit",tab:"Lighting",group:"Final image",label:"Red limit (1 = none, lower = less red)",min:0,max:1,step:.01,value:ge.redLimit}),o({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:ge.bloom}),o({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:ge.bloomThreshold}),o({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:ge.glare}),o({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:ge.softness}),o({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:ge.smoothing}),o({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:ge.vignette}),o({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:ge.grain}),o({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:ge.grainColor}),i();let w=Math.atan2(Ue.dir[0],Ue.dir[1])/pe;o({id:"wind.strength",tab:"Water",order:50,group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:Ue.speed,onChange:d=>a.uWindSpeed.value=d}),o({id:"wind.direction",tab:"Water",order:50,group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(w),onChange:d=>a.uWindDir.value.set(Math.sin(d*pe),Math.cos(d*pe))}),o({id:"wind.gusts",tab:"Water",order:50,group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:Ue.gust,onChange:d=>a.uWindGust.value.x=d}),o({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:ze.position[0]}),o({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:.3,max:40,step:.05,value:ze.position[1]}),o({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:ze.position[2]}),o({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:ze.yawDeg}),o({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:ze.pitchDeg}),o({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:ze.fovY}),o({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:t.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),o({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:t.quality.pixelRatio,hidden:!0}),o({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),o({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:t.quality.drawScale!==null}),o({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.quality.drawScale??.7})}return _t(Uo);})();
