var WaddenzeeScene=(()=>{var Ft=Object.create;var _e=Object.defineProperty;var Wt=Object.getOwnPropertyDescriptor;var Bt=Object.getOwnPropertyNames;var At=Object.getPrototypeOf,_t=Object.prototype.hasOwnProperty;var Pt=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},Pe=(t,e)=>{for(var a in e)_e(t,a,{get:e[a],enumerable:!0})},tt=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Bt(e))!_t.call(t,r)&&r!==a&&_e(t,r,{get:()=>e[r],enumerable:!(o=Wt(e,r))||o.enumerable});return t};var Ve=(t,e,a)=>(a=t!=null?Ft(At(t)):{},tt(e||!t||!t.__esModule?_e(a,"default",{value:t,enumerable:!0}):a,t)),Vt=t=>tt(_e({},"__esModule",{value:!0}),t);var Le=Pt((Xo,ot)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ot.exports=THREE});var qo={};Pe(qo,{QUALITY_NAMES:()=>Vo,REVISION:()=>Po,create:()=>Io,pictureScale:()=>Gt});var oe=Ve(Le());var Ie={};Pe(Ie,{ATMOSPHERE:()=>Kt,CAMERA:()=>ze,FRAME:()=>It,LIGHT:()=>$t,POST:()=>Ut,QUALITY:()=>Yt,SEED:()=>Nt,SKY_LOOK:()=>Xt,SUN:()=>Xe,WIND:()=>qt,cameraForward:()=>Ot,sunDirection:()=>$e});var It={width:2e3,height:1116,aspect:1.7921146953405018},ze={position:[0,.35,0],yawDeg:26.28,pitchDeg:13.92,fovY:42.69,near:.05,far:12e3};function Ot(t=ze.yawDeg,e=ze.pitchDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Xe={azimuthDeg:27.15,elevationDeg:-2.65,color:[.68,.25,.22],intensity:1};function $e(t=Xe.azimuthDeg,e=Xe.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var qt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Kt={zenith:[.045,.04,.09],mid:[.6,.25,.15],horizon:[.5,.22,.08],glow:[1.2,.85,.4],glowStrength:.3,glowWidthDeg:35,glowHeightDeg:9,hazeDensity:12e-5,haze:1,hazeTint:[.75,.62,.75],hazeHeight:40},Xt={"clouds.coverage":.78,"clouds.density":1.3,"clouds.scale":.8,"clouds.softness":.2,"clouds.height":2100,"clouds.thickness":1500,"clouds.wisps":1.2,"clouds.underside":1.6,"clouds.bandCore":1.5,"clouds.leftBank":1},$t={ambient:1.45,fill:.18,fillColor:[.8,.9,1]},Ut={exposure:1.2,contrast:1.08,saturation:1.14,redLimit:.68,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Yt={low:{name:"low",pixelRatio:1,drawScale:.5,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,msaa:2,msaaFull:0,bloom:!0,flat:{taps:1,bicubic:!1,aniso:2,detail:256,wind:!1,stand:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:2,bloom:!0,flat:{taps:3,bicubic:!1,aniso:4,detail:512,wind:!0,stand:3}},high:{name:"high",pixelRatio:1.5,drawScale:.7,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,msaa:2,msaaFull:4,bloom:!0,flat:{taps:5,bicubic:!0,aniso:8,detail:512,wind:!0,stand:4}}},Nt=20261227;var se=Ve(Le());var Me={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function at(t=Me.azimuthDeg,e=Me.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var De={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55};var Ce={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60};var rt=20261222;var st=Math.PI/180;function nt(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new se.Vector2(0,1)},uWindDir:{value:new se.Vector2(De.dir[0],De.dir[1])},uWindSpeed:{value:De.speed},uWindGust:{value:new se.Vector3(De.gust,De.gustScale,De.gustSpeed)},uSunDir:{value:new se.Vector3(...at())},uSunColor:{value:new se.Color(...Me.color).multiplyScalar(Me.intensity)},uAmbient:{value:1},uFillLight:{value:new se.Color(0,0,0)},uSkyZenith:{value:new se.Color(...Ce.zenith)},uSkyMid:{value:new se.Color(...Ce.mid)},uSkyHorizon:{value:new se.Color(...Ce.horizon)},uGlowColor:{value:new se.Color(...Ce.glow)},uGlowShape:{value:new se.Vector2(Ce.glowWidthDeg*st,Math.sin(Ce.glowHeightDeg*st))},uHaze:{value:new se.Vector2(Ce.hazeDensity,Ce.hazeHeight)},uHazeTint:{value:new se.Color(1,1,1)},uGroundScale:{value:1}}}}var jt=`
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
`,lt=!1;function it(t){lt||(lt=!0,se.ShaderChunk.kd_shared_pars=jt,se.ShaderChunk.kd_wind=Zt,se.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${t}
#endif
`,se.ShaderChunk.kd_haze=Qt)}function ut(t=""){let e=rt>>>0;for(let r=0;r<t.length;r++)e=Math.imul(e^t.charCodeAt(r),2654435761)>>>0;let a=e||1,o=()=>{a=a+1831565813>>>0;let r=a;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return o.range=(r,i)=>r+(i-r)*o(),o.int=(r,i)=>Math.floor(o.range(r,i+1)),o.gauss=()=>{let r=0,i=0;for(;r===0;)r=o();for(;i===0;)i=o();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*i)},o.pick=r=>r[Math.floor(o()*r.length)],o}var Ge=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function ht(){let t=new Map,e=new Map,a=new Set;function o(n){if(t.has(n.id))throw new Error(`Parameter defined twice: ${n.id}`);if(!Ge.includes(n.tab))throw new Error(`Unknown tab "${n.tab}" for ${n.id}`);let u={type:"range",...n};return u.default=Ue(u.value),t.set(u.id,u),u.onChange&&x(u.id,u.onChange),u}function r(n){let u=t.get(n);if(!u)throw new Error(`Unknown parameter: ${n}`);return u.value}function i(n,u,h={}){let H=t.get(n);if(!H)return!1;if(H.type==="range"){if(u=Number(u),!Number.isFinite(u))return!1;h.unclamped||(u=Math.min(H.max,Math.max(H.min,u)))}return H.value=u,h.silent||C(n,u),!0}function C(n,u){let h=e.get(n);if(h)for(let H of h)H(u,n);for(let H of a)H(n,u)}function x(n,u){return e.has(n)||e.set(n,new Set),e.get(n).add(u),()=>e.get(n).delete(u)}function d(n){return a.add(n),()=>a.delete(n)}function k(n){let u=t.get(n);u&&u.type==="button"&&C(n,!0)}function E(n){for(let u of t.values())n&&u.tab!==n||u.type==="button"||u.type==="readout"||u.noReset||i(u.id,Ue(u.default))}function c(n=!1){let u={};for(let h of t.values())h.type==="button"||h.type==="readout"||h.noExport||n&&JSON.stringify(h.value)===JSON.stringify(h.default)||(u[h.id]=h.value);return u}function p(n){for(let u in n)t.has(u)&&i(u,n[u])}function y(n){let u=[...t.values()].filter(h=>!n||h.tab===n);return n?u.sort((h,H)=>(h.order||0)-(H.order||0)):u}function S(n,u){let h=t.get(n);h&&(h.default=Ue(u))}return{define:o,get:r,set:i,on:x,onAny:d,press:k,reset:E,exportValues:c,importValues:p,list:y,setDefault:S,has:n=>t.has(n)}}function Ue(t){return typeof t=="object"&&t!==null?JSON.parse(JSON.stringify(t)):t}var dt="kinderdijk.panel.v1";function Jt(){try{return JSON.parse(localStorage.getItem(dt))||{}}catch{return{}}}function eo(t){try{localStorage.setItem(dt,JSON.stringify(t))}catch{}}function $(t,e={},a=[]){let o=document.createElement(t);for(let r in e)r==="class"?o.className=e[r]:r==="text"?o.textContent=e[r]:o.setAttribute(r,e[r]);for(let r of a)o.append(r);return o}function to(t,e){if(typeof t!="number")return String(t);let a=String(e??.01),o=a.includes("e-")?Number(a.split("e-")[1]):a.includes(".")?a.split(".")[1].length:0;return t.toFixed(Math.min(5,o))}function oo(t){let e=a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0");return`#${e(t[0])}${e(t[1])}${e(t[2])}`}function ao(t){let e=parseInt(t.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function ct(t,e,a={}){let o=Jt(),r=a.open??!1,i=Ge.includes(o.tab)?o.tab:Ge[0],C=new Map,x=$("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[$("span",{class:"kd-toggle-dot"}),$("span",{text:"Debug"})]),d=$("div",{class:"kd-tabs",role:"tablist"}),k=$("div",{class:"kd-body",role:"tabpanel"}),E=$("span",{class:"kd-status","aria-live":"polite"}),c=$("button",{type:"button",class:"kd-btn",text:"Reset tab"}),p=$("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=$("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),S=$("div",{class:"kd-footer"},[c,p,y,E]),n=$("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});n.hidden=!0;let u=$("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[d,k,n,S]);u.hidden=!0,t.append(x,u);let h=new Map;for(let f of Ge){let L=$("button",{type:"button",class:"kd-tab",role:"tab",text:f});L.addEventListener("click",()=>w(f)),h.set(f,L),d.append(L)}function H(f){r=f,u.hidden=!r,x.setAttribute("aria-expanded",String(r)),x.classList.toggle("is-open",r),r&&(T(),h.get(i).scrollIntoView({block:"nearest",inline:"center"}))}x.addEventListener("click",()=>H(!r));function w(f){i=f,o.tab=f,eo(o),T(),h.get(f).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function T(){for(let[A,g]of h)g.classList.toggle("is-active",A===i),g.setAttribute("aria-selected",String(A===i));C.clear(),k.textContent="",n.hidden=!0;let f=e.list(i).filter(A=>!A.hidden);if(!f.length){k.append($("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let L=null;for(let A of f)A.group&&A.group!==L&&(L=A.group,k.append($("h3",{class:"kd-group",text:L}))),k.append(U(A))}function U(f){let L=`kd-${f.id.replace(/[^a-z0-9]/gi,"-")}`;if(f.type==="button"){let D=$("button",{type:"button",class:"kd-btn kd-btn-wide",text:f.label});return D.addEventListener("click",()=>e.press(f.id)),$("div",{class:"kd-row kd-row-button"},[D])}let A=$("label",{class:"kd-label",for:L,text:f.label});if(f.type==="readout"){let D=$("output",{class:"kd-readout",id:L});return C.set(f.id,()=>D.textContent=String(e.get(f.id))),C.get(f.id)(),$("div",{class:"kd-row"},[A,D])}if(f.type==="toggle"){let D=$("input",{type:"checkbox",id:L,class:"kd-check"});return D.addEventListener("change",()=>e.set(f.id,D.checked)),C.set(f.id,()=>D.checked=!!e.get(f.id)),C.get(f.id)(),$("div",{class:"kd-row kd-row-toggle"},[A,D])}if(f.type==="select"){let D=$("select",{id:L,class:"kd-select"});for(let K of f.options){let z=typeof K=="object"?K.value:K,ae=typeof K=="object"?K.label:K;D.append($("option",{value:z,text:ae}))}return D.addEventListener("change",()=>e.set(f.id,D.value)),C.set(f.id,()=>D.value=String(e.get(f.id))),C.get(f.id)(),$("div",{class:"kd-row"},[A,D])}if(f.type==="color"){let D=$("input",{type:"color",id:L,class:"kd-color"}),K=f.scale??1;return D.addEventListener("input",()=>e.set(f.id,ao(D.value).map(z=>z*K))),C.set(f.id,()=>D.value=oo(e.get(f.id).map(z=>z/K))),C.get(f.id)(),$("div",{class:"kd-row"},[A,D])}let g=$("input",{type:"range",id:L,class:"kd-range",min:f.min,max:f.max,step:f.step??.01}),B=$("output",{class:"kd-value",for:L});return g.addEventListener("input",()=>e.set(f.id,parseFloat(g.value))),C.set(f.id,()=>{let D=e.get(f.id);g.value=D,B.textContent=to(D,f.step??.01)+(f.unit?` ${f.unit}`:"")}),C.get(f.id)(),$("div",{class:"kd-row kd-row-range"},[A,g,B])}e.onAny(f=>{let L=C.get(f);L&&L()});function m(f){E.textContent=f,clearTimeout(m.t),m.t=setTimeout(()=>E.textContent="",1800)}return c.addEventListener("click",()=>{e.reset(i),m(`${i} reset`)}),p.addEventListener("click",()=>{e.reset(),m("All reset")}),y.addEventListener("click",async()=>{let f=JSON.stringify(e.exportValues(),null,2);try{await navigator.clipboard.writeText(f),m("Copied")}catch{n.hidden=!1,n.value=f,n.focus(),n.select(),m("Select and copy")}}),H(r),{setOpen:H,selectTab:w,refresh:T,get isOpen(){return r},get activeTab(){return i},setVisible(f){t.style.display=f?"":"none"}}}var ft=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var j=Ve(Le());var Z=Ve(Le()),mt=16;function pt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}var so=Array.from({length:mt},(t,e)=>[pt(e+1,2)-.5,pt(e+1,3)-.5]),lo=`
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
}`;function gt(t){let e=new Z.ShaderMaterial({vertexShader:lo,fragmentShader:no,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new Z.Vector3},uHub:{value:Array.from({length:5},()=>new Z.Vector2)},uTurn:{value:Array.from({length:5},()=>new Z.Vector4)},uFull:{value:new Z.Vector2(1,1)},uSmall:{value:new Z.Vector2(1,1)},uShift:{value:new Z.Vector2},uTake:{value:new Z.Vector4(.2,1,0,1.25)},uUnproject:{value:new Z.Matrix4},uPastVP:{value:new Z.Matrix4},uEye:{value:new Z.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new Z.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=e.uniforms,o=[],r=0,i=0,C=0,x=new Z.Matrix4,d=new Z.Matrix4,k=[];function E(c){let{x:p,y}=a.uFull.value;c.forEach((S,n)=>{if(n>=a.uHub.value.length)return;let u=S.rotation.z,h=Math.atan2(Math.sin((k[n]??u)-u),Math.cos((k[n]??u)-u));k[n]=u;let H=d.multiplyMatrices(x,S.parent.matrixWorld).elements,w=(O,Y)=>{let le=H[3]*O+H[7]*Y+H[15];return[((H[0]*O+H[4]*Y+H[12])/le*.5+.5)*p,((H[1]*O+H[5]*Y+H[13])/le*.5+.5)*y]},T=w(0,0),U=w(1,0),m=w(0,1),f=U[0]-T[0],L=m[0]-T[0],A=U[1]-T[1],g=m[1]-T[1],B=f*g-L*A||1e-9,D=Math.cos(h)-1,K=Math.sin(h),z=g/B,ae=-L/B,Q=-A/B,R=f/B,F=D*z-K*Q,V=D*ae-K*R,I=K*z+D*Q,X=K*ae+D*R;a.uHub.value[n].set(T[0],T[1]),a.uTurn.value[n].set(f*F+L*I,f*V+L*X,A*F+g*I,A*V+g*X)})}return{material:e,uniforms:a,setSize(c,p){this.release();let y={type:Z.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:Z.LinearFilter,magFilter:Z.LinearFilter,generateMipmaps:!1};o=[new Z.WebGLRenderTarget(c,p,y),new Z.WebGLRenderTarget(c,p,y)],a.uFull.value.set(c,p)},restart(c=0){i=Math.min(i,c)},shift(c,p,y){let S=so[C%mt];C++,a.uShift.value.set(S[0],S[1]),a.uSmall.value.set(p,y);let n=c.projectionMatrix.elements;return n[8]-=2*S[0]/p,n[9]-=2*S[1]/y,a.uShift.value},gather(c,p,y,S,n,u=null){return a.tNow.value=c,a.tDepth.value=u,a.uSky.value=u?1:0,a.uRange.value.set(y.near,y.far),a.tPast.value=o[r].texture,a.uTake.value.y=1/(i+1)>.06?1/(i+1):0,a.uTake.value.z=S&&i>0?1:0,x.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),E(n),a.tBefore.value=p,a.uShiftBefore.value.z=S||i===0||!p?0:1,a.uUnproject.value.copy(x).invert(),a.uEye.value.setFromMatrixPosition(y.matrixWorld),t(e,o[1-r]),a.uPastVP.value.copy(x),a.uShiftBefore.value.set(a.uShift.value.x,a.uShift.value.y,0),r=1-r,i++,o[r].texture},release(){for(let c of o)c.dispose();o=[],i=0},dispose(){this.release(),e.dispose()}}}var io=`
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
}`;function vt(t,e,a={}){let o=new j.Mesh(new j.PlaneGeometry(2,2),null);o.frustumCulled=!1;let r=new j.Scene;r.add(o);let i=new j.OrthographicCamera(-1,1,1,-1,0,1),C=(R,F)=>new j.ShaderMaterial({vertexShader:io,fragmentShader:R,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=C(uo,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),d=C(ho,{tSrc:{value:null},uTexel:{value:new j.Vector2}}),k=C(co,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new j.Vector2}}),E=C(fo,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new j.Vector2(1,1)}}),c=null,p=null,y=null,S=[],n=[],u={w:0,h:0,msaa:-1,scale:1},h=null,H={w:0,h:0},w=null,T=5,U={value:.6};function m(R,F,V,I=null){if(y=null,u.w===R&&u.h===F&&u.msaa===V&&u.scale===I)return;u={w:R,h:F,msaa:V,scale:I},ae(),H={w:Math.max(2,Math.round(R*(I??1))),h:Math.max(2,Math.round(F*(I??1)))},I!==null&&(w=gt(L),w.setSize(R,F)),c=new j.WebGLRenderTarget(H.w,H.h,{type:j.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:a.skyMask&&w?new j.DepthTexture(H.w,H.h):null}),c.texture.minFilter=j.LinearFilter,c.texture.magFilter=j.LinearFilter,p=w?c.clone():null,h=null;let X=Math.max(2,Math.floor(R/2)),O=Math.max(2,Math.floor(F/2));for(let Y=0;Y<T;Y++){let le={type:j.HalfFloatType,depthBuffer:!1,minFilter:j.LinearFilter,magFilter:j.LinearFilter};S.push(new j.WebGLRenderTarget(X,O,le)),Y<T-1&&n.push(new j.WebGLRenderTarget(X,O,le)),X=Math.max(2,Math.floor(X/2)),O=Math.max(2,Math.floor(O/2))}E.uniforms.uResolution.value.set(R,F)}function f(R){if(w){H.w=Math.max(2,Math.round(c.width*R)),H.h=Math.max(2,Math.round(c.height*R));for(let F of[c,p])F.viewport.set(0,0,H.w,H.h),F.scissor.set(0,0,H.w,H.h),F.scissorTest=R<1;h=null}}function L(R,F){o.material=R,t.setRenderTarget(F),t.render(r,i)}function A(R,F,V={}){let I=E.uniforms;I.uExposure.value=e.get("light.exposure"),I.uContrast.value=e.get("light.contrast"),I.uSaturation.value=e.get("light.saturation"),I.uRedLimit.value=a.redLimit?e.get(a.redLimit):1,I.uVignette.value=e.get("light.vignette"),I.uGrain.value=e.get("light.grain"),I.uGrainColor.value=e.get("light.grainColor"),I.uSeed.value=V.grainSeed??0;let X=e.get("light.glare"),O=V.bloom!==!1&&(e.get("light.bloom")>0||X>0);I.uGlare.value=O?X:0,I.uHalo.value=O?1:0,I.uSoft.value=e.get("light.softness")*u.w/2752,I.uSharp.value=w?U.value:0,I.uSmooth.value=e.get("light.smoothing")*u.w/2752,w&&V.restart!==void 0&&w.restart(V.restart),w&&([c,p]=[p,c],w.shift(F,H.w,H.h),V.gathering.value=1),t.setRenderTarget(c),t.clear(),t.render(R,F);let Y=c.texture;if(w&&(F.updateProjectionMatrix(),V.gathering.value=0,Y=w.gather(c.texture,h,F,V.moved,V.rotors||[],c.depthTexture),h=c.texture),V.hold){g={picture:Y,opts:V,bloomOn:O,glare:X},t.setRenderTarget(null);return}z(Y,V,O,X,w&&c.depthTexture?1:0,0)}let g=null;function B(R){if(!g)return!1;let F=g;return g=null,z(R||F.picture,F.opts,F.bloomOn,F.glare,R?0:w&&c.depthTexture?1:0,R?1:0,F.picture,F.veil),!0}function D(R,F,V,I){if(V&&F.keepBloom&&y)return y;if(V){x.uniforms.tSrc.value=R,x.uniforms.uThreshold.value=e.get("light.bloomThreshold"),x.uniforms.uBloom.value=e.get("light.bloom"),x.uniforms.uGlare.value=I,L(x,S[0]);for(let O=1;O<T;O++)d.uniforms.tSrc.value=S[O-1].texture,d.uniforms.uTexel.value.set(.5/S[O-1].width,.5/S[O-1].height),L(d,S[O]);let X=S[T-1];for(let O=T-2;O>=0;O--)k.uniforms.tSrc.value=X.texture,k.uniforms.tAdd.value=S[O].texture,k.uniforms.uTexel.value.set(1/X.width,1/X.height),L(k,n[O]),X=n[O];return y=X.texture,y}return y=null,S[0].texture}function K(){return g?(g.veil||(g.veil=D(g.picture,g.opts,g.bloomOn,g.glare)),t.setRenderTarget(null),g.bloomOn?{texture:g.veil,keep:1-g.glare*2.3}:null):null}function z(R,F,V,I,X,O,Y=R,le=null){let ne=E.uniforms;ne.tBloom.value=le||D(Y,F,V,I),ne.tScene.value=R,ne.uSky.value=X,ne.uHost.value=O,L(E,F.output??null),t.setRenderTarget(null)}function ae(){for(let R of[c,p])R&&(R.depthTexture&&R.depthTexture.dispose(),R.dispose());p=null,w&&w.dispose(),w=null;for(let R of S)R.dispose();for(let R of n)R.dispose();S=[],n=[]}return{sharp:U,passes:()=>[{root:r,camera:i,mesh:o,materials:[x,d,k,E,...w?[w.material]:[]]}],setSize:m,setShare:f,render:A,finish:B,veil:K,get held(){return g},dispose:ae,get temporal(){return w},get small(){return H},get sceneTarget(){return c},get bloomTexture(){return y}}}var wt=`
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
`;var je={};Pe(je,{create:()=>Co});function po(t,e){let a=new Float32Array(t*t*t*3);for(let o=0;o<t*t*t;o++){let r=e()*2-1,i=e()*Math.PI*2,C=Math.sqrt(1-r*r);a[o*3]=C*Math.cos(i),a[o*3+1]=C*Math.sin(i),a[o*3+2]=r}return a}function Ye(t,e,a,o,r){let i=po(a,r),C=a/e,x=new Float32Array(e),d=new Int32Array(e),k=new Float32Array(e);for(let c=0;c<e;c++){let p=(c+.5)*C,y=Math.floor(p),S=p-y;d[c]=y%a,k[c]=S,x[c]=S*S*S*(S*(S*6-15)+10)}let E=0;for(let c=0;c<e;c++){let p=d[c],y=(p+1)%a,S=k[c],n=x[c];for(let u=0;u<e;u++){let h=d[u],H=(h+1)%a,w=k[u],T=x[u],U=(p*a+h)*a,m=(p*a+H)*a,f=(y*a+h)*a,L=(y*a+H)*a;for(let A=0;A<e;A++,E++){let g=d[A],B=(g+1)%a,D=k[A],K=x[A],z;z=(U+g)*3;let ae=i[z]*D+i[z+1]*w+i[z+2]*S;z=(U+B)*3;let Q=i[z]*(D-1)+i[z+1]*w+i[z+2]*S;z=(m+g)*3;let R=i[z]*D+i[z+1]*(w-1)+i[z+2]*S;z=(m+B)*3;let F=i[z]*(D-1)+i[z+1]*(w-1)+i[z+2]*S;z=(f+g)*3;let V=i[z]*D+i[z+1]*w+i[z+2]*(S-1);z=(f+B)*3;let I=i[z]*(D-1)+i[z+1]*w+i[z+2]*(S-1);z=(L+g)*3;let X=i[z]*D+i[z+1]*(w-1)+i[z+2]*(S-1);z=(L+B)*3;let O=i[z]*(D-1)+i[z+1]*(w-1)+i[z+2]*(S-1),Y=ae+(Q-ae)*K,le=R+(F-R)*K,ne=V+(I-V)*K,_=X+(O-X)*K,he=Y+(le-Y)*T,W=ne+(_-ne)*T;t[E]+=(he+(W-he)*n)*o*1.55}}}}var mo=t=>t<0?0:t>1?1:t;function go(t,e,a){let o=a.length,r=0,i=0;for(let d=0;d<o;d++)r+=a[d],i+=a[d]*a[d];let C=r/o,x=.15/Math.sqrt(i/o-C*C);for(let d=0;d<o;d++)t[d*4+e]=Math.round(mo(.5+(a[d]-C)*x)*255)}function xt(t,e=64){let a=e*e*e,o=new Uint8Array(a*4),r=new Float32Array(a),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let C=0;C<4;C++){r.fill(0);let[x,d,k]=i[C];Ye(r,e,x,.5,t),Ye(r,e,d,.3,t),Ye(r,e,k,.2,t),go(o,C,r)}return{data:o,size:e}}var Ne=`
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
${Ne}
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
${t?Ne:""}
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
}`;function kt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}async function Co(t){let{THREE:e,scene:a,renderer:o,uniforms:r,params:i}=t,C=t.options.clouds!=="0",x={tCloudNoise:{value:null},uCloudA:{value:new e.Vector4(1.8,2.4,0,5)},uCloudB:{value:new e.Vector4(1,1,.1,1)},uCloudC:{value:new e.Vector4(0,0,0,1)},uCloudD:{value:new e.Vector4(0,-1,.014,0)},uCloudE:{value:new e.Vector4(0,0,0,0)},uCloudF:{value:new e.Vector4(0,0,0,0)},uCloudG:{value:new e.Vector4(1,1,0,0)}},d=5,k=()=>{t.envDirty=!0},E=l=>i.define({tab:"Sky",group:"Clouds",...l});E({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:l=>(x.uCloudA.value.z=(l-.5)*2,k())}),E({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:l=>(x.uCloudA.value.w=d*l,k())}),E({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:l=>(x.uCloudB.value.x=1/l,k())}),E({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:l=>x.uCloudB.value.y=l}),E({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:l=>(x.uCloudB.value.z=l,k())}),E({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:l=>(x.uCloudA.value.x=l/1e3,k())}),E({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:l=>(x.uCloudA.value.y=l/1e3,k())}),E({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:l=>(x.uCloudG.value.set(1+5*l,1+Math.min(1,l/.15),0,0),k())}),E({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:l=>(x.uCloudC.value.w=l,k())}),E({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),E({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),E({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let c=l=>i.define({tab:"Quality",order:20,group:"Clouds",...l});c({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:t.quality.cloudSteps,onChange:l=>t.leveling()||(t.quality.cloudSteps=l)}),c({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:t.quality.cloudScale,onChange:l=>t.leveling()||(t.quality.cloudScale=l,z())});let p={2:"a quarter",4:"a sixteenth"};c({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:p[t.quality.cloudCell]||p[2],options:Object.values(p),onChange:l=>t.leveling()||(t.quality.cloudCell=l===p[4]?4:2)}),c({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:t.quality.cloudEvery||1,onChange:l=>t.leveling()||(t.quality.cloudEvery=l)}),E({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:l=>(x.uCloudE.value.x=l,k())}),E({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:l=>(x.uCloudD.value.w=l,k())}),E({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:l=>(x.uCloudE.value.y=l,k())}),E({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:l=>(x.uCloudE.value.z=l,k())}),E({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:l=>(x.uCloudE.value.w=l,k())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:l=>(x.uCloudB.value.w=l,k())});let y=null;if(C){let l=xt(t.rng("cloud-noise"),64);y=new e.Data3DTexture(l.data,l.size,l.size,l.size),y.format=e.RGBAFormat,y.type=e.UnsignedByteType,y.minFilter=y.magFilter=e.LinearFilter,y.wrapS=y.wrapT=y.wrapR=e.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,x.tCloudNoise.value=y}let S=new e.PlaneGeometry(2,2),n=new e.Mesh(S,null);n.frustumCulled=!1;let u=new e.Scene;u.add(n);let h=new e.OrthographicCamera(-1,1,1,-1,0,1),H=(l,P)=>new e.ShaderMaterial({vertexShader:wo,fragmentShader:l,uniforms:P,depthTest:!1,depthWrite:!1}),w={uCamBasis:{value:new e.Matrix3},uProjInv:{value:new e.Vector4(1,1,0,0)},uBufRes:{value:new e.Vector2(8,8)},uPixel:{value:new e.Vector3(1,.5,.5)}},T=null,U=null;C&&(T=H(xo,{...r,...x,...w,uPixel:{value:new e.Vector3(1,.5,.5)},uCamPosKm:{value:new e.Vector3},uSeq:{value:0},uSteps:{value:48}}),U=H(yo,{...w,uPixel:{value:new e.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new e.Vector2(8,8)},uBlend:{value:new e.Vector3(1,1,1)},uPrevVP:{value:new e.Matrix4},uTravel:{value:new e.Vector3(0,0,3.5)}}));let m={type:e.HalfFloatType,format:e.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1},f=0,L=0,A=null,g=null,B=[null,null],D=0,K=!1;function z(){let l=Math.max(8,Math.round(t.size.width*t.quality.cloudScale)),P=Math.max(8,Math.round(t.size.height*t.quality.cloudScale));if(!(l===f&&P===L)){f=l,L=P;for(let te of[A,g,B[0],B[1]])te&&te.dispose();A=null,g=null,B=[new e.WebGLRenderTarget(l,P,m),new e.WebGLRenderTarget(l,P,m)];for(let te of B)te.texture.wrapS=te.texture.wrapT=e.ClampToEdgeWrapping;K=!1,w.uBufRes.value.set(l,P),ae.uniforms.uCloudTex.value.set(l,P,0)}}let ae=new e.ShaderMaterial({uniforms:{...r,tClouds:{value:null},uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:{value:new e.Matrix4}},vertexShader:bt,fragmentShader:ko,depthTest:!0,depthWrite:!1,side:e.DoubleSide}),Q=new e.Mesh(S,ae);Q.frustumCulled=!1,Q.renderOrder=1e3,Q.name="sky",a.add(Q);let R=new e.ShaderMaterial({uniforms:{...r,...x},vertexShader:bt,fragmentShader:So(C),depthTest:!1,depthWrite:!1,side:e.DoubleSide}),F=new e.Scene,V=new e.Mesh(S,R);V.frustumCulled=!1,F.add(V);let I=new e.WebGLCubeRenderTarget(64,{type:e.HalfFloatType}),X=new e.CubeCamera(.1,10,I),O=new e.PMREMGenerator(o),Y=null,le=new e.CubeTexture;le.isPMREMTexture=!0,le.mipmaps=[256,128,64,32,16,8].map(l=>({width:l,height:l})),a.environment=le;let ne=-10,_=null;function he(){let l=t.pass;t.pass="environment",X.update(o,F),t.pass=l,Y=O.fromCubemap(I.texture,Y),a.environment=Y.texture,t.envDirty=!1,t.envEpoch++,_=r.uTime.value}let W=Math.PI/180,M=new e.Matrix4,G=new e.Matrix4,v=new e.Matrix4,q=new e.Matrix4,N=new e.Vector3,ie=-1,ee=null,re=0,de=0,s=0,b={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let l=0;l<16;l++){let[P,te]=b[2][l%4],[ye,Se]=b[2][l>>2];b[4].push([2*P+ye,2*te+Se])}function J(l){let P=r.uWindDir.value,te=r.uWindSpeed.value/3*l/1e3,ye=i.get("clouds.drift")*te,Se=i.get("clouds.lowDrift")*te;x.uCloudC.value.x=P.x*ye,x.uCloudC.value.y=P.y*ye,x.uCloudF.value.x=P.x*Se,x.uCloudF.value.y=P.y*Se,x.uCloudC.value.z=l*.001*i.get("clouds.evolve");let pe=r.uSunDir.value,be=Math.hypot(pe.x,pe.z)||1;x.uCloudD.value.x=pe.x/be,x.uCloudD.value.y=pe.z/be,x.uCloudD.value.z=1/70*(.35+.65*(r.uHaze.value.x/t.CONFIG.ATMOSPHERE.hazeDensity))}function ue(l){let P=l.matrixWorld.elements;w.uCamBasis.value.set(P[0],P[4],P[8],P[1],P[5],P[9],P[2],P[6],P[10]);let te=l.projectionMatrix.elements;w.uProjInv.value.set(1/te[0],1/te[5],te[8],te[9]),T.uniforms.uCamPosKm.value.setFromMatrixPosition(l.matrixWorld).multiplyScalar(.001)}function ce(l,P){n.material=l,o.setRenderTarget(P),o.render(u,h)}function ve(l,P,te,ye,Se){let pe;if(l===1)A||(A=new e.WebGLRenderTarget(f,L,m)),pe=A;else{let et=Math.ceil(f/l);g&&g.width!==et&&(g.dispose(),g=null),g||(g=new e.WebGLRenderTarget(et,Math.ceil(L/l),m)),pe=g}let be=l===1?[0,0]:b[l][P%(l*l)],Ke=kt(P%64+1,2),Te=kt(P%64+1,3);T.uniforms.uPixel.value.set(l,be[0]+Ke,be[1]+Te),T.uniforms.uSeq.value=P*.61803398875%1,T.uniforms.uSteps.value=Math.round(t.quality.cloudSteps),ce(T,pe);let Re=B[D],Ae=B[1-D],He=U.uniforms;He.tMarch.value=pe.texture,He.tHistory.value=Re.texture,He.uMarchRes.value.set(pe.width,pe.height),He.uPixel.value.set(l,be[0],be[1]),He.uBlend.value.set(te,ye,Se?1:0),He.uPrevVP.value.copy(G),ce(U,Ae),D=1-D,K=!0,ae.uniforms.tClouds.value=Ae.texture,ae.uniforms.uCloudTex.value.z=1}function fe(){let l=t.camera,P=r.uTime.value;z(),J(P);let te=Math.round(t.quality.cloudEvery||1);if(te>1&&!t.isShot&&K&&t.accumEpoch===ie&&ee!==null&&P!==ee&&t.frame%te!==te-1)return;ue(l),M.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),ae.uniforms.uMainVP.value.copy(M);let ye=t.accumEpoch!==ie||!K,Se=!v.equals(l.matrixWorld)||!q.equals(l.projectionMatrix)||P!==ee,pe=ee===null?0:P-ee,be=i.get("clouds.drift")*(r.uWindSpeed.value/3)*pe/1e3;U.uniforms.uTravel.value.set(r.uWindDir.value.x*be,r.uWindDir.value.y*be,x.uCloudA.value.x+.72*x.uCloudA.value.y),ie=t.accumEpoch,ee=P,v.copy(l.matrixWorld),q.copy(l.projectionMatrix);let Ke=o.getRenderTarget();if(t.isShot){if(ye||Se){for(let Te=0;Te<yt;Te++)ve(1,Te,1/(Te+1),1,!0);re=yt}}else if(!ye&&!Se)re<vo&&(ve(1,re,1/(re+5),1,!0),re++);else{(ye||Math.abs(pe)>.5)&&(de=0);let Te=[1,.5,.34,.25,.12,.06][de]??0,Re=t.quality.cloudCell===4?4:2,Ae=Math.max(Re===4?.2:.1,1/(1+Math.floor(de/(Re*Re))));ve(Re,s,Ae,K?Te:1,!1),s++,de++,re=0}G.copy(M),o.setRenderTarget(Ke)}t.passes?.push({root:u,camera:h,mesh:n,materials:C?[T,U]:[]},{root:F,camera:X.children[0],mesh:V,materials:[R]},{compile:()=>O.compileCubemapShader()}),z();for(let l of i.list())l.id.startsWith("clouds.")&&l.onChange&&l.onChange(l.value);return{framesToConverge:1,update(){},prerender(){C?fe():J(r.uTime.value);let l=performance.now()/1e3,P=r.uTime.value;if((_===null||(t.isShot?P!==_:Math.abs(P-_)>20))&&(t.envDirty=!0),t.envDirty&&(t.isShot||l-ne>.4)){ne=l;let te=o.getRenderTarget();he(),o.setRenderTarget(te)}},resize(){z()},setQuality(){t.showQuality("clouds.steps",t.quality.cloudSteps),t.showQuality("quality.cloudScale",t.quality.cloudScale),t.showQuality("quality.cloudCell",p[t.quality.cloudCell]||p[2]),t.showQuality("quality.cloudEvery",t.quality.cloudEvery||1),z()},dispose(){a.remove(Q),(a.environment===le||a.environment===Y?.texture)&&(a.environment=null),S.dispose(),ae.dispose(),R.dispose(),T&&T.dispose(),U&&U.dispose(),y&&y.dispose();for(let l of[A,g,B[0],B[1],Y])l&&l.dispose();I.dispose(),O.dispose()}}}var Qe={};Pe(Qe,{create:()=>Bo});var Ct="data:image/png;base64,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";var To=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Fe=`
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
${Fe}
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
${Fe}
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
${Fe}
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
${Fe}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`,Lo=`
#define SLOPE_K (1.0 / 40.0)
${Fe}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`,we={hummock:{frag:Ho,k:24},ripple:{frag:zo,k:60,crests:18},lumps:{frag:Do,k:60},wave:{frag:Ro,k:40},grain:{frag:Lo,k:40}};function Et(t,e,a){let{THREE:o,renderer:r}=t,i=new o.Mesh(new o.PlaneGeometry(2,2),null);i.frustumCulled=!1;let C=new o.Scene;C.add(i);let x=new o.OrthographicCamera(-1,1,1,-1,0,1),d=r.getRenderTarget(),k={};for(let E of Object.keys(we)){let c=E==="wave"||E==="hummock"||E==="grain"?Math.min(e,256):e,p=new o.WebGLRenderTarget(c,c,{type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,anisotropy:a,colorSpace:o.NoColorSpace});p.texture.name=`waddenzee ${E}`;let y=new o.ShaderMaterial({vertexShader:To,fragmentShader:we[E].frag,uniforms:{uTexel:{value:1/c}},depthTest:!1,depthWrite:!1,toneMapped:!1});i.material=y,r.setRenderTarget(p),r.render(C,x),y.dispose(),k[E]=p}return r.setRenderTarget(d),i.geometry.dispose(),k.dispose=()=>{for(let E of Object.keys(we))k[E].dispose()},k}var Mo=.7,Go=.135,zt=`
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Tt={1:[[.45,1]],3:[[-.9,.27],[.2,.46],[1.3,.27]],5:[[-1.5,.1],[-.7,.24],[0,.32],[.7,.24],[1.5,.1]]},Fo=`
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
}`,Wo=`
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;function Dt(t){let a=Tt[t.taps]||Tt[1],o=(a.length-1)/2,r=a.map(([i,C],x)=>`  wzFacet(slopeWet, ${i.toFixed(2)} * sigma, ${C.toFixed(2)}, V, Vh, base, gloss, ${t.bicubic&&x===o?"step(0.9, soak)":"0.0"}, sum, wsum);`).join(`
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

${t.bicubic?Fo:Wo}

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
  vec2 luv = vec2(g.x / fwd * (0.5 / ${Mo.toFixed(3)}) + 0.5, uCam0.y / fwd / ${Go.toFixed(4)});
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
  vec4 lay = texture2D(tLayout, clamp(luv, 0.002, 0.998));
  float wet = mix(uWater.w, lay.r, inMap);
  float glitter = lay.g * inMap;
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
  wet = min(wet, mix(0.42, 1.0, max(smoothstep(2.5, 8.0, creekOff), 1.0 - creekEnd)));
  wet = max(wet, (1.0 - smoothstep(0.6, 1.0, creekOff)) * creekEnd * 0.95);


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
  float h = (over > 0.0 ? over : 1.3 * over) * uWater.y + (Hm.b - 0.5) * hH + (Hd.b - 0.5) * hD + (A.b - 0.42) * hR + (B.b - 0.08) * hL + fleck * uFleck.y + hollow * uMottle.w - uWater.x;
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
  // Wet sand glitters: the puddles in its hollows, too small to draw one by one, mirror the sky
  // like the pools. Seen this low each is a dash a pixel high, and they come in drifts, where the
  // map says the photo glitters. A dash is as wide in the picture at any distance.
  float drift = texture2D(tGrain, fuv * vec2(2.2, 14.0) + 0.37).b;
  float many = 0.9 * uGlints * smoothstep(0.12, 0.75, glitter) * (1.0 - onCast) * inPicture * (0.25 + 0.75 * smoothstep(0.25, 0.6, drift));
  float row = floor(gl_FragCoord.y);
  vec2 cellG = vec2(floor(fuv.x * 900.0 + 7.3 * fract(row * 0.618)), row);
  float dice = fract(sin(dot(cellG, vec2(12.9898, 78.233))) * 43758.5453);
  float glint = step(1.0 - many, dice);
  wetS = max(wetS, glint * mix(0.8, 1.0, fract(dice * 37.0)));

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
  float damp = max(smoothstep(0.1, 0.5, wet), 0.45 * (1.0 - smoothstep(0.2, 0.45, Hm.b)) * smoothstep(0.03, 0.25, wet)) * (1.0 - 0.8 * onCast);
  // At the water's edge the film is the water's own surface: soaked sand there mirrors as fully as
  // the pool beside it, with the same ripples and the same light from below, so no shoreline shows.
  // From there the mirror fades out with height over the water, through damp, to dry.
  float soak = wetS * wetS;
  float gloss = max(uFilm.y * soak, uDamp.x * damp);
  base = mix(base, uBed, soak);
  // The film lies level over the sand's small relief: little of its slopes shows in the mirror, and
  // its roughness is the film's own, whatever the sand under it is like.
  float sigma = mix(uDamp.y, uFilm.x, wetS);
  vec2 slopeWet = mix(slope * 0.12 * (1.0 - wetS), wv, soak);
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${r}
  vec3 col = sum / max(wsum, 1e-5);
  // A glint is the brightest the sky has to give: the facet that catches the glow.
  col *= 1.0 + 0.35 * glint;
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
}`,Lt=`
uniform vec2 uVeil;
uniform float uVeilFar;
varying float vUp;
void main() {
  vec3 p = position;
  vUp = p.y;
  p.y *= uVeil.y * uVeilFar;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Mt=`
uniform vec2 uVeil;
uniform vec3 uVeilColor;
varying float vUp;
void main() {
  float veil = 1.0 - vUp;
  gl_FragColor = vec4(uVeilColor, uVeil.x * veil * veil);
}`;var Ze={level:0,relief:.03,reach:.018,filmRough:.012,filmGloss:1,wetDark:.6,lightRelief:.5,mottle:.25,grain:.2,shells:.5,dimples:.004,hollows:.007,flecks:.12,fleckHeight:.008,outside:.18,farWet:0,farPools:.3,hummockSize:3.2,hummockHeight:.007,rippleSize:1.5,rippleHeight:.0012,rippleFine:.001,rippleTurn:32,castSize:2.4,castHeight:.05,castDark:.2,casts:1,waveSize:.6,waveSteep:.06,sand:[.15,.122,.128],skyLight:.52,shoreHeight:7,tint:[.86,.78,.9],bed:[.025,.025,.05],glints:.6,dampGloss:.32,dampRough:.035,veil:.6,veilHeight:200,veilColor:[.2,.125,.15],shoreColor:[.06,.045,.06]};async function Bo(t){let{THREE:e,scene:a,renderer:o,uniforms:r,params:i,CONFIG:C}=t,x=Math.PI/180,d=a.getObjectByName("sky"),k=d?d.material.uniforms:null,E=new e.Texture;E.colorSpace=e.NoColorSpace,E.minFilter=E.magFilter=e.LinearFilter,E.generateMipmaps=!1,E.wrapS=E.wrapT=e.ClampToEdgeWrapping,E.flipY=!1,t.pending.push(new Promise(v=>{let q=new Image;q.onload=()=>{E.image=q,E.needsUpdate=!0,v()},q.onerror=()=>{console.warn("Waddenzee scene: the layout map did not load"),v()},q.src=Ct}));let c=null,p="",y=o.capabilities.getMaxAnisotropy();function S(){let v=t.quality.flat,q=`${v.detail}|${Math.min(v.aniso,y)}`;q!==p&&(p=q,c&&c.dispose(),c=Et(t,v.detail,Math.min(v.aniso,y)),h.tHummock.value=c.hummock.texture,h.tRipple.value=c.ripple.texture,h.tLumps.value=c.lumps.texture,h.tWave.value=c.wave.texture,h.tGrain.value=c.grain.texture)}let n=C.CAMERA,u=n.yawDeg*x,h={...r,tLayout:{value:E},tHummock:{value:null},tRipple:{value:null},tLumps:{value:null},tWave:{value:null},tGrain:{value:null},tClouds:k?k.tClouds:{value:null},uCloudTex:k?k.uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:k?k.uMainVP:{value:new e.Matrix4},tFlock:{value:null},uFlockVP:{value:new e.Matrix4},uFlock:{value:new e.Vector2(0,1)},uCam0:{value:new e.Vector3(...n.position)},uAxes:{value:new e.Vector4(-Math.sin(u),-Math.cos(u),Math.cos(u),-Math.sin(u))},uHummock:{value:new e.Vector4},uRipple:{value:new e.Vector4},uLumps:{value:new e.Vector4},uWater:{value:new e.Vector4},uWave:{value:new e.Vector4},uSand:{value:new e.Color},uFleck:{value:new e.Vector2},uFilm:{value:new e.Vector4},uFar:{value:new e.Vector2},uMottle:{value:new e.Vector4},uGlowDir:{value:new e.Vector3(0,1,0)},uBed:{value:new e.Color},uVeil:{value:new e.Vector2},uVeilFar:{value:2300},uVeilColor:{value:new e.Color},uGlints:{value:0},uTint:{value:new e.Color},uDamp:{value:new e.Vector2},uSkyLight:{value:new e.Color},uShoreHeight:{value:Ze.shoreHeight},uShoreColor:{value:new e.Color(...Ze.shoreColor)}},H=new Map;function w(v){let q=`${v.taps}|${v.bicubic}|${v.wind}|${v.stand}`,N=H.get(q);return N||(N=new e.ShaderMaterial({name:`waddenzee flat ${q}`,uniforms:h,vertexShader:zt,fragmentShader:Dt(v),toneMapped:!1}),H.set(q,N)),N}let T=64,U=72,m=.15,f=Math.pow(n.far*.985/m,1/(T-1)),L=new Float32Array((T*U+1)*3),A=[];L.set([n.position[0],0,n.position[2]],0);for(let v=0;v<T;v++){let q=m*Math.pow(f,v);for(let N=0;N<U;N++){let ie=N/U*Math.PI*2;L.set([n.position[0]+Math.sin(ie)*q,0,n.position[2]+Math.cos(ie)*q],(1+v*U+N)*3);let ee=(N+1)%U;if(v===0)A.push(0,1+N,1+ee);else{let re=1+(v-1)*U,de=1+v*U;A.push(re+N,de+N,de+ee,re+N,de+ee,re+ee)}}}let g=new e.BufferGeometry;g.setAttribute("position",new e.BufferAttribute(L,3)),g.setIndex(A);let B=new e.Mesh(g,w(t.quality.flat));B.name="flat",B.frustumCulled=!1,a.add(B);let D=t.rng("waddenzee shore"),K=360,z=new Float32Array((K+1)*2*3),ae=[],Q=Array.from({length:7},(v,q)=>({f:3+q*5+Math.floor(D()*4),a:.5/(q+1.5),p:D()*6.283}));for(let v=0;v<=K;v++){let q=v/K*Math.PI*2,N=.7;for(let de of Q)N+=de.a*Math.sin(q*de.f+de.p);let ie=2400+240*Math.sin(q*2+1.1),ee=n.position[0]+Math.sin(q)*ie,re=n.position[2]+Math.cos(q)*ie;z.set([ee,0,re,ee,Math.max(.25,N),re],v*6),v<K&&ae.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let R=new e.BufferGeometry;R.setAttribute("position",new e.BufferAttribute(z,3)),R.setIndex(ae);let F=new e.ShaderMaterial({name:"waddenzee shore",uniforms:h,vertexShader:Rt,fragmentShader:Ht,side:e.DoubleSide,toneMapped:!1}),V=new e.Mesh(R,F);V.name="far shore",V.frustumCulled=!1,a.add(V);let I=96,X=new Float32Array((I+1)*2*3),O=[];for(let v=0;v<=I;v++){let q=v/I*Math.PI*2,N=n.position[0]+Math.sin(q)*h.uVeilFar.value,ie=n.position[2]+Math.cos(q)*h.uVeilFar.value;X.set([N,0,ie,N,1,ie],v*6),v<I&&O.push(v*2,v*2+2,v*2+1,v*2+1,v*2+2,v*2+3)}let Y=new e.BufferGeometry;Y.setAttribute("position",new e.BufferAttribute(X,3)),Y.setIndex(O);let le=new e.ShaderMaterial({name:"waddenzee sea haze",uniforms:h,vertexShader:Lt,fragmentShader:Mt,side:e.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1}),ne=new e.Mesh(Y,le);ne.name="sea haze",ne.frustumCulled=!1,ne.renderOrder=5,a.add(ne);let _=v=>i.define({tab:"Terrain",...v}),he=v=>i.define({tab:"Water",...v}),W=Ze,M=v=>i.get(v),G=()=>{h.uHummock.value.set(M("flat.hummockSize"),M("flat.hummockHeight"),0,0),h.uRipple.value.set(M("flat.rippleSize"),M("flat.rippleHeight"),M("flat.rippleFine"),M("flat.rippleTurn")*x),h.uLumps.value.set(M("flat.castSize"),M("flat.castHeight"),M("flat.castDark"),M("flat.casts")),h.uWater.value.set(M("water.level"),M("flat.relief"),M("water.reach"),M("flat.outside")),h.uWave.value.set(M("water.waveSize"),M("water.waveSteep"),M("flat.lightRelief"),M("flat.wetDark")),h.uSand.value.setRGB(...M("flat.sand")),h.uFleck.value.set(M("flat.flecks"),M("flat.fleckHeight")),h.uFar.value.set(M("flat.farWet"),M("flat.farPools")),h.uMottle.value.set(M("flat.mottle"),M("flat.grain"),M("flat.shells"),M("flat.hollows")),h.uFilm.value.set(M("water.filmRough"),M("water.filmGloss"),M("flat.dimples"),0),h.uBed.value.setRGB(...M("water.bed")),h.uGlints.value=M("water.glints"),h.uTint.value.setRGB(...M("water.tint")),h.uDamp.value.set(M("flat.dampGloss"),M("flat.dampRough")),h.uVeil.value.set(M("flat.veil"),M("flat.veilHeight")/h.uVeilFar.value),h.uVeilColor.value.setRGB(...M("flat.veilColor")),h.uShoreHeight.value=M("flat.shoreHeight"),h.uShoreColor.value.setRGB(...M("flat.shoreColor"))};return _({id:"flat.sand",group:"Sand",label:"Sand color (dry)",type:"color",value:[...W.sand],onChange:G}),_({id:"flat.skyLight",group:"Sand",label:"Sky light on the sand",min:0,max:4,step:.01,value:W.skyLight}),_({id:"flat.wetDark",group:"Sand",label:"Soaked sand against dry (1 = as light)",min:.2,max:1,step:.01,value:W.wetDark,onChange:G}),_({id:"flat.lightRelief",group:"Sand",label:"Low light models the relief",min:0,max:1,step:.01,value:W.lightRelief,onChange:G}),_({id:"flat.dampGloss",group:"Sand",label:"Shine of damp sand",min:0,max:.6,step:.01,value:W.dampGloss,onChange:G}),_({id:"flat.dampRough",group:"Sand",label:"Roughness of damp sand",min:.02,max:.35,step:.005,value:W.dampRough,onChange:G}),_({id:"flat.mottle",group:"Sand",label:"Patches of lighter and darker sand",min:0,max:1.5,step:.01,value:W.mottle,onChange:G}),_({id:"flat.grain",group:"Sand",label:"Grain",min:0,max:1.5,step:.01,value:W.grain,onChange:G}),_({id:"flat.shells",group:"Sand",label:"Bits of shell",min:0,max:1,step:.01,value:W.shells,onChange:G}),_({id:"flat.relief",group:"Lay of the land",label:"Relief (banks to pools)",unit:"m",min:.01,max:.2,step:.002,value:W.relief,onChange:G}),_({id:"flat.farWet",group:"Lay of the land",label:"Far off: wetter than the photo",min:-.5,max:.5,step:.01,value:W.farWet,onChange:G}),_({id:"flat.farPools",group:"Lay of the land",label:"Far off: pools and bars",min:0,max:1,step:.01,value:W.farPools,onChange:G}),_({id:"flat.hollows",group:"Lay of the land",label:"Hollows that hold the last water: depth",unit:"m",min:0,max:.03,step:5e-4,value:W.hollows,onChange:G}),_({id:"flat.dimples",group:"Lay of the land",label:"Dimples a hand wide: height",unit:"m",min:0,max:.02,step:5e-4,value:W.dimples,onChange:G}),_({id:"flat.outside",group:"Lay of the land",label:"Wetness beyond the photo",min:0,max:1,step:.01,value:W.outside,onChange:G}),_({id:"flat.hummockHeight",group:"Lay of the land",label:"Swells and puddles: height",unit:"m",min:0,max:.08,step:.001,value:W.hummockHeight,onChange:G}),_({id:"flat.hummockSize",group:"Lay of the land",label:"Swells and puddles: size",unit:"m",min:.8,max:12,step:.1,value:W.hummockSize,onChange:G}),_({id:"flat.rippleHeight",group:"Ripple marks",label:"Height",unit:"m",min:0,max:.04,step:5e-4,value:W.rippleHeight,onChange:G}),_({id:"flat.rippleSize",group:"Ripple marks",label:"Size (18 marks)",unit:"m",min:.5,max:4,step:.02,value:W.rippleSize,onChange:G}),_({id:"flat.rippleFine",group:"Ripple marks",label:"Fine layer height",unit:"m",min:0,max:.015,step:5e-4,value:W.rippleFine,onChange:G}),_({id:"flat.rippleTurn",group:"Ripple marks",label:"Turned by",unit:"deg",min:-90,max:90,step:1,value:W.rippleTurn,onChange:G}),_({id:"flat.casts",group:"Worm casts and shells",label:"Amount",min:0,max:1,step:.01,value:W.casts,onChange:G}),_({id:"flat.castHeight",group:"Worm casts and shells",label:"Height",unit:"m",min:0,max:.08,step:.001,value:W.castHeight,onChange:G}),_({id:"flat.castSize",group:"Worm casts and shells",label:"Size",unit:"m",min:.4,max:4,step:.02,value:W.castSize,onChange:G}),_({id:"flat.flecks",group:"Worm casts and shells",label:"Flecks far off",min:0,max:1,step:.01,value:W.flecks,onChange:G}),_({id:"flat.fleckHeight",group:"Worm casts and shells",label:"Flecks: height",unit:"m",min:0,max:.06,step:.001,value:W.fleckHeight,onChange:G}),_({id:"flat.castDark",group:"Worm casts and shells",label:"Darkness (1 = as the sand)",min:.1,max:1,step:.01,value:W.castDark,onChange:G}),_({id:"flat.shoreHeight",group:"Far shore",label:"Height",unit:"m",min:0,max:40,step:.5,value:W.shoreHeight,onChange:G}),_({id:"flat.shoreColor",group:"Far shore",label:"Color",type:"color",value:[...W.shoreColor],onChange:G}),_({id:"flat.veil",group:"Sea haze on the horizon",label:"Thickness",min:0,max:1,step:.01,value:W.veil,onChange:G}),_({id:"flat.veilHeight",group:"Sea haze on the horizon",label:"Height",unit:"m",min:10,max:400,step:5,value:W.veilHeight,onChange:G}),_({id:"flat.veilColor",group:"Sea haze on the horizon",label:"Color",type:"color",value:[...W.veilColor],onChange:G}),he({id:"water.tint",group:"Tide",label:"Tint of the mirror image",type:"color",value:[...W.tint],onChange:G}),he({id:"water.bed",group:"Tide",label:"Light out of shallow water",type:"color",value:[...W.bed],onChange:G}),he({id:"water.glints",group:"Tide",label:"Glints on wet sand",min:0,max:1,step:.01,value:W.glints,onChange:G}),he({id:"water.level",group:"Tide",label:"Water level",unit:"m",min:-.05,max:.08,step:.001,value:W.level,onChange:G}),he({id:"water.reach",group:"Tide",label:"Sand stays wet up to this height over the water",unit:"m",min:.001,max:.04,step:.001,value:W.reach,onChange:G}),he({id:"water.filmGloss",group:"Tide",label:"Mirror of soaked sand (1 = as the water)",min:0,max:1,step:.01,value:W.filmGloss,onChange:G}),he({id:"water.filmRough",group:"Tide",label:"Roughness of water and soaked sand",min:.002,max:.3,step:.005,value:W.filmRough,onChange:G}),he({id:"water.waveSteep",group:"Wind ripples",label:"Steepness",min:0,max:.4,step:.005,value:W.waveSteep,onChange:G}),he({id:"water.waveSize",group:"Wind ripples",label:"Size",unit:"m",min:.2,max:4,step:.02,value:W.waveSize,onChange:G}),G(),S(),{setFlock(v){h.tFlock.value=v||null,h.uFlock.value.x=v?1:0},update(){let v=r.uSkyZenith.value,q=r.uSkyMid.value,N=r.uSkyHorizon.value,ie=r.uFillLight.value,ee=r.uAmbient.value*M("flat.skyLight"),re=r.uSunDir.value,de=Math.hypot(re.x,re.z)||1;h.uGlowDir.value.set(re.x/de*.9903,.1392,re.z/de*.9903),h.uSkyLight.value.setRGB((ie.r+v.r+.3*q.r+.2*N.r)*ee,(ie.g+v.g+.3*q.g+.2*N.g)*ee,(ie.b+v.b+.3*q.b+.2*N.b)*ee)},prerender(){let v=t.camera;h.uFlockVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),h.uFlock.value.y=M("light.exposure")},setQuality(){B.material=w(t.quality.flat),S()},dispose(){a.remove(B,V,ne),Y.dispose(),le.dispose(),g.dispose(),R.dispose(),F.dispose();for(let v of H.values())v.dispose();c&&c.dispose(),E.dispose()}}}var{FRAME:We,CAMERA:Ee,SUN:Oe,WIND:qe,ATMOSPHERE:xe,LIGHT:Je,POST:ge,QUALITY:Be,SKY_LOOK:Ao}=Ie,me=Math.PI/180,ke=["sky","flat"],_o={sky:je,flat:Qe},Po=oe.REVISION,Vo=["low","medium","high"];function Gt(t,e){let a=Be[t];if(!a||!e)return null;let o=Math.min(e.dpr||1,2)*a.pixelRatio*(e.coarse?.75:1);return Math.min(o,2560/Math.max(e.width||1,e.height||1,1),4)}async function Io(t){let e=t.renderer;if(!e||!e.isWebGLRenderer)throw new Error("Waddenzee scene: the host's three.js renderer is needed");let a=t.yieldFrame||(()=>new Promise(s=>setTimeout(s,0))),o=t.onProgress||(()=>{}),r=t.cancelled||(()=>!1),i=Be[t.quality]?t.quality:"medium",C=t.samples,x=()=>{C!=null&&(m.quality.msaa=C>1?Math.min(4,Math.round(C)):0)},d=null,k=null;it(wt);let E=nt(),c=E.uniforms,p=ht(),y={taken:!1,color:new oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:oe.NoToneMapping,target:null};function S(){y.taken||(y.taken=!0,y.autoClear=e.autoClear,e.getClearColor(y.color),y.alpha=e.getClearAlpha(),y.autoReset=e.info.autoReset,y.toneMapping=e.toneMapping,y.target=e.getRenderTarget(),e.autoClear=!0,e.setClearColor(0,1),e.info.autoReset=!1,e.toneMapping=oe.NoToneMapping)}function n(){y.taken&&(y.taken=!1,e.autoClear=y.autoClear,e.setClearColor(y.color,y.alpha),e.info.autoReset=y.autoReset,e.toneMapping=y.toneMapping,e.setRenderTarget(y.target))}S();let u=new oe.Scene,h=null,H=s=>{let b=J=>{if(J!==h){s(J);for(let ue of J.children)b(ue)}};b(u)},w=new oe.PerspectiveCamera(Ee.fovY,We.aspect,Ee.near,Ee.far);w.rotation.order="YXZ";let T=vt(e,p,{skyMask:!0,redLimit:"light.redLimit"}),U=[],m={THREE:oe,CONFIG:Ie,renderer:e,scene:u,camera:w,params:p,shared:E,uniforms:c,options:{},isShot:!1,embedded:!0,pass:"main",quality:{...Be[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},rng:ut,pending:U,passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){m.accumEpoch++,m.accumFrame=0}};x(),Oo(m);for(let s of p.list())s.onChange&&s.type!=="button"&&s.onChange(s.value);let f=!1;m.leveling=()=>f,m.showQuality=(s,b)=>{p.setDefault(s,b);let J=f;f=!0,p.set(s,b),f=J};let L=t.view||{},A=s=>s&&s.width>0&&s.height>0?{w:Math.round(s.width),h:Math.round(s.height)}:null,g={cssW:L.width>0?L.width:2,cssH:L.height>0?L.height:2,dpr:L.dpr||1,most:L.most>0?L.most:1/0,share:1,out:A(L.out)},B=null;function D(s){let b=Gt(i,{width:g.cssW,height:g.cssH,dpr:g.dpr,coarse:t.coarse}),J=Math.min(b,g.most),ue=Math.max(2,Math.round(g.cssW*J)),ce=Math.max(2,Math.round(g.cssH*J)),ve=g.out?Math.max(ue,g.out.w):ue,fe=g.out?Math.max(ce,g.out.h):ce;if(!s&&ue===m.size.width&&ce===m.size.height&&T.sceneTarget){T.setShare(g.share),B&&(B.width!==ve||B.height!==fe)&&B.setSize(ve,fe);return}m.size.width=ue,m.size.height=ce,T.setSize(ue,ce,m.quality.msaa,m.quality.drawScale),T.setShare(g.share),B?B.setSize(ve,fe):(B=new oe.WebGLRenderTarget(ve,fe,{type:oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:oe.LinearFilter,magFilter:oe.LinearFilter,generateMipmaps:!1}),B.texture.name="waddenzee output"),w.aspect=g.cssW/g.cssH;for(let l of ke)m.modules[l]?.resize?.(ue,ce);m.invalidate()}let K=s=>w.aspect>We.aspect?2*Math.atan(Math.tan(s*me/2)*We.aspect/w.aspect)/me:s;function z(){w.position.set(p.get("cam.x"),p.get("cam.y"),p.get("cam.z")),w.rotation.set(p.get("cam.pitch")*me,p.get("cam.yaw")*me,0);let s=p.get("cam.fov"),b=s;w.aspect>We.aspect&&(b=2*Math.atan(Math.tan(s*me/2)*We.aspect/w.aspect)/me),w.fov!==b&&(w.fov=b),w.updateProjectionMatrix(),w.updateMatrixWorld(!0)}function ae(){for(let[s,b]of Object.entries(Ao))p.has(s)&&(p.setDefault(s,b),p.set(s,b))}let Q=!1;function R(){if(!Q){Q=!0,k&&(k.textContent="",k.classList.remove("kd-root"),d=k=null),S();for(let s of ke)m.modules[s]?.dispose?.();h&&u.remove(h),h=null,H(s=>{if(s.geometry&&s.geometry.dispose(),s.material)for(let b of Array.isArray(s.material)?s.material:[s.material])b&&b.dispose()}),T.dispose(),B&&B.dispose(),S(),n()}}t.onTeardown&&t.onTeardown(R);let F=async()=>{if(n(),await a(),Q||r())throw new Error("Waddenzee scene: the build was called off");S()},V=new Set;function I(){try{e.setRenderTarget(T.sceneTarget);for(let s of e.compile(u,w))V.add(s);for(let{root:s,camera:b,mesh:J,materials:ue,compile:ce}of[...m.passes.splice(0),...T.passes()]){if(ce){ce();continue}let ve=J.material;for(let fe of ue)V.has(fe)||(J.material=fe,e.compile(s,b),V.add(fe));J.material=ve}}catch(s){console.warn("Waddenzee scene: shaders are built by the first frame instead",s)}e.setRenderTarget(null)}async function X(){let s=new Set(V);for(;;){for(let b of s)(e.properties.get(b).currentProgram?.isReady()??!0)&&s.delete(b);if(!s.size)return;await F()}}try{D(!0),z();let s=0;o(s,ke.length+1),I();for(let b of ke)await F(),m.modules[b]=await _o[b].create(m)||{},b==="sky"&&ae(),I(),o(++s,ke.length+1)}catch(s){throw R(),s}let O=()=>{f||(m.quality.drawScale=p.get("quality.temporal")?p.get("quality.drawScale"):null,S(),D(!0),n())};p.on("quality.temporal",O),p.on("quality.drawScale",O),p.onAny(s=>{m.invalidate(),s.startsWith("cam.")||m.lookEpoch++,(s.startsWith("light.sun")||s.startsWith("sky.")||s==="light.ambient")&&(m.envDirty=!0)});let Y={0:"off",2:"2x",4:"4x"};function le(s,b){if(!Be[s])return!1;b&&b.samples!==void 0&&(C=b.samples),i=s,Object.assign(m.quality,Be[s]),x(),m.showQuality("quality.pixelRatio",m.quality.pixelRatio),m.showQuality("quality.msaa",Y[m.quality.msaa]||"off"),m.showQuality("quality.temporal",m.quality.drawScale!==null),m.quality.drawScale!==null&&m.showQuality("quality.drawScale",m.quality.drawScale),S();for(let J of ke)m.modules[J]?.setQuality?.(m.quality);return D(!0),!0}let ne=new oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),_=new oe.Matrix4,he=-1,W=-1,M=0,G=0,v={calls:0,triangles:0};function q(s,b,J=!1){m.time=b,c.uTime.value=b,z(),w.updateMatrixWorld();let ue=!ne.equals(w.matrixWorld)||!_.equals(w.projectionMatrix),ce=he===m.accumEpoch&&!ue,ve=Math.abs(b-M)>.5?0:W!==m.lookEpoch?3:void 0;W=m.lookEpoch,c.uMoved.value.set(M,m.size.width),M=b,ne.copy(w.matrixWorld),_.copy(w.projectionMatrix),he=m.accumEpoch,e.info.reset();for(let fe of ke)m.modules[fe]?.update?.(s,b);for(let fe of ke)m.modules[fe]?.prerender?.(m);T.render(u,w,{grainSeed:m.frame%97,bloom:m.quality.bloom,keepBloom:ce&&(m.frame&1)===0,moved:ue,restart:ve,gathering:c.uGather,rotors:[],output:B,hold:J}),v.calls=e.info.render.calls,v.triangles=e.info.render.triangles,m.frame++,m.accumFrame++}try{if(n(),await Promise.all(U),Q||r())throw new Error("Waddenzee scene: the build was called off");S(),await X(),await F(),q(0,0),o(ke.length+1,ke.length+1),n()}catch(s){throw R(),s}let N=()=>{let s=c.uSunDir.value,b=s.clone().transformDirection(w.matrixWorldInverse);return{sunDir:[s.x,s.y,s.z],sunView:[b.x,b.y,b.z],sun:[c.uSunColor.value.r,c.uSunColor.value.g,c.uSunColor.value.b],ambient:c.uAmbient.value,haze:c.uHaze.value.x,glare:p.has("light.glare")?p.get("light.glare"):ge.glare}};z(),w.updateMatrixWorld();let ie=N(),ee={fov:ze.fovY,matrixWorld:w.matrixWorld.clone()},re=new oe.Matrix4;return{ctx:m,params:p,get quality(){return i},setQuality(s){if(Q)return!1;let b=le(s);return n(),b},resize(s,b,J,ue,ce){Q||!(s>0&&b>0)||(g.cssW=s,g.cssH=b,g.dpr=J||1,g.most=ue>0?ue:1/0,g.out=A(ce),S(),D(!1),n())},setShare(s){s=Math.round(Math.min(1,Math.max(.5,s))*100)/100,s!==g.share&&(g.share=s,T.setShare(s))},get share(){return g.share},setFlock(s){m.modules.flat.setFlock(s)},world(s){if(Q)return;let b=Math.min(.1,Math.max(0,s||0));G+=b,S(),q(b,G,!0),n()},veil(){if(Q||!T.held)return null;S();let s=T.veil();return n(),s},finish(s){Q||!T.held||(S(),e.info.reset(),T.finish(s||null),v.calls+=e.info.render.calls,v.triangles+=e.info.render.triangles,n())},hdr:{get texture(){return T.held?T.held.picture:null},get width(){return m.size.width},get height(){return m.size.height}},depth:{get texture(){let s=T.sceneTarget&&T.sceneTarget.depthTexture;return s||null},get width(){return T.sceneTarget?T.sceneTarget.width:0},get height(){return T.sceneTarget?T.sceneTarget.height:0},near:ze.near,far:ze.far},get light(){return{...N(),was:ie}},adopt(s){Q||(h&&h!==s&&u.remove(h),h=s||null,h&&u.add(h))},get built(){return{camera:ee.matrixWorld.elements.slice()}},get lens(){let s=1/Math.tan(K(ee.fov)*me/2);return{x:s/w.aspect,y:s}},get cameraMoved(){w.updateMatrixWorld();let s=Math.tan(ee.fov*me/2)/Math.tan(p.get("cam.fov")*me/2);re.copy(w.matrixWorldInverse).multiply(ee.matrixWorld);let b=Math.abs(s-1)<1e-6;for(let J=0;b&&J<16;J++)b=Math.abs(re.elements[J]-(J%5===0?1:0))<1e-6;return b?null:{view:re.elements.slice(),zoom:s}},frame(s){if(Q)return;let b=Math.min(.1,Math.max(0,s||0));G+=b,S(),q(b,G),n()},output:{get texture(){return B.texture},get width(){return B.width},get height(){return B.height}},glare:{get texture(){return T.bloomTexture?T.bloomTexture:null},get keep(){return 1-p.get("light.glare")*2.3},get exposure(){return p.get("light.exposure")}},get grade(){return{exposure:p.get("light.exposure"),contrast:p.get("light.contrast"),saturation:p.get("light.saturation")}},setting(s,b){return b!==void 0&&p.set(s,b),p.get(s)},panel(s){if(Q||!s)return null;if(!d){if(!document.getElementById("kd-panel-css")){let b=document.createElement("style");b.id="kd-panel-css",b.textContent=ft,document.head.appendChild(b)}s.classList.add("kd-root"),k=s,d=ct(s,p,{open:!1})}return d},stats(){return{time:G,calls:v.calls,triangles:v.triangles,size:{...m.size},quality:i,share:g.share,programs:e.info.programs?.length??0}},dispose:R}}function Oo(t){let{params:e,uniforms:a}=t,o=d=>e.define(d),r=d=>[d[0],d[1],d[2]];o({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:r(xe.zenith),scale:.5,onChange:d=>a.uSkyZenith.value.setRGB(...d)}),o({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:r(xe.mid),scale:1.5,onChange:d=>a.uSkyMid.value.setRGB(...d)}),o({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:r(xe.horizon),scale:3,onChange:d=>a.uSkyHorizon.value.setRGB(...d)}),o({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:r(xe.glow),scale:4,onChange:d=>a.uGlowColor.value.setRGB(...d).multiplyScalar(e.get("sky.glow"))}),o({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:xe.glowStrength,onChange:d=>a.uGlowColor.value.setRGB(...e.get("sky.glowColor")).multiplyScalar(d)}),o({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:xe.glowWidthDeg,onChange:d=>a.uGlowShape.value.x=d*me}),o({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:xe.glowHeightDeg,onChange:d=>a.uGlowShape.value.y=Math.sin(d*me)}),o({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:xe.haze,onChange:d=>a.uHaze.value.x=xe.hazeDensity*d}),o({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:xe.hazeHeight,onChange:d=>a.uHaze.value.y=d}),o({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:r(xe.hazeTint),onChange:d=>a.uHazeTint.value.setRGB(...d)});let i=()=>{let d=e.get("light.sunHeight");a.uSunDir.value.set(...$e(e.get("light.sunDirection"),d));let k=e.get("light.sunColor");a.uSunColor.value.setRGB(k[0],k[1],k[2]).multiplyScalar(e.get("light.sunIntensity"))};o({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:Oe.elevationDeg,onChange:i}),o({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:Oe.azimuthDeg,onChange:i}),o({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:r(Oe.color),onChange:i}),o({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:Oe.intensity,onChange:i}),o({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:Je.ambient,onChange:d=>(a.uAmbient.value=d,t.scene.environmentIntensity=d)});let C=()=>{let d=e.get("light.fillColor"),k=e.get("light.fill");a.uFillLight.value.setRGB(d[0]*k,d[1]*k,d[2]*k)};o({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Je.fill,onChange:C}),o({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:r(Je.fillColor),onChange:C}),C(),o({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:ge.exposure}),o({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:ge.contrast}),o({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:ge.saturation}),o({id:"light.redLimit",tab:"Lighting",group:"Final image",label:"Red limit (1 = none, lower = less red)",min:0,max:1,step:.01,value:ge.redLimit}),o({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:ge.bloom}),o({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:ge.bloomThreshold}),o({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:ge.glare}),o({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:ge.softness}),o({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:ge.smoothing}),o({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:ge.vignette}),o({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:ge.grain}),o({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:ge.grainColor}),i();let x=Math.atan2(qe.dir[0],qe.dir[1])/me;o({id:"wind.strength",tab:"Water",order:50,group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:qe.speed,onChange:d=>a.uWindSpeed.value=d}),o({id:"wind.direction",tab:"Water",order:50,group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(x),onChange:d=>a.uWindDir.value.set(Math.sin(d*me),Math.cos(d*me))}),o({id:"wind.gusts",tab:"Water",order:50,group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:qe.gust,onChange:d=>a.uWindGust.value.x=d}),o({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Ee.position[0]}),o({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:.3,max:40,step:.05,value:Ee.position[1]}),o({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Ee.position[2]}),o({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Ee.yawDeg}),o({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Ee.pitchDeg}),o({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Ee.fovY}),o({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:t.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),o({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:t.quality.pixelRatio,hidden:!0}),o({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),o({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:t.quality.drawScale!==null}),o({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.quality.drawScale??.7})}return Vt(qo);})();
