var WaddenzeeScene=(()=>{var Bt=Object.create;var _e=Object.defineProperty;var Vt=Object.getOwnPropertyDescriptor;var Ot=Object.getOwnPropertyNames;var It=Object.getPrototypeOf,Kt=Object.prototype.hasOwnProperty;var qt=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},Be=(t,e)=>{for(var a in e)_e(t,a,{get:e[a],enumerable:!0})},at=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ot(e))!Kt.call(t,s)&&s!==a&&_e(t,s,{get:()=>e[s],enumerable:!(o=Vt(e,s))||o.enumerable});return t};var Ve=(t,e,a)=>(a=t!=null?Bt(It(t)):{},at(e||!t||!t.__esModule?_e(a,"default",{value:t,enumerable:!0}):a,t)),Nt=t=>at(_e({},"__esModule",{value:!0}),t);var Le=qt((Zo,st)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");st.exports=THREE});var Yo={};Be(Yo,{QUALITY_NAMES:()=>No,REVISION:()=>qo,create:()=>Uo,pictureScale:()=>_t});var se=Ve(Le());var Oe={};Be(Oe,{ATMOSPHERE:()=>$t,CAMERA:()=>Te,FRAME:()=>Ut,LIGHT:()=>Qt,POST:()=>Jt,QUALITY:()=>Xt,SEED:()=>eo,SKY_LOOK:()=>Zt,SUN:()=>je,WIND:()=>Yt,cameraForward:()=>jt,sunDirection:()=>Ye});var Ut={width:2e3,height:1116,aspect:1.7921146953405018},Te={position:[0,.35,0],yawDeg:26.28,pitchDeg:13.92,fovY:42.69,near:.05,far:12e3};function jt(t=Te.yawDeg,e=Te.pitchDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var je={azimuthDeg:27.15,elevationDeg:-2.65,color:[.68,.25,.22],intensity:1};function Ye(t=je.azimuthDeg,e=je.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Yt={dir:[-.788,-.6157],speed:8,gust:.45,gustScale:38,gustSpeed:.55},$t={zenith:[.045,.04,.09],mid:[.6,.25,.15],horizon:[.5,.22,.08],glow:[1.1607843137254903,.8,.17254901960784313],glowStrength:.67,glowWidthDeg:26,glowHeightDeg:5.5,hazeDensity:12e-5,haze:.6,hazeTint:[.75,.62,.75],hazeHeight:40},Zt={"clouds.coverage":.77,"clouds.density":1.39,"clouds.scale":1.27,"clouds.softness":.2,"clouds.height":2210,"clouds.thickness":1610,"clouds.wisps":1.25,"clouds.wispy":.64,"clouds.farClear":.1,"clouds.evolve":4,"clouds.underside":1.6,"clouds.leftBank":.5,"clouds.rightSoft":1},Qt={ambient:1.45,fill:.18,fillColor:[.8,.9,1]},Jt={exposure:1.2,contrast:1.08,saturation:1.14,redLimit:.68,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Xt={low:{name:"low",pixelRatio:1,drawScale:.5,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,msaa:2,msaaFull:0,bloom:!0,flat:{taps:1,bicubic:!1,aniso:2,detail:256,wind:!1}},medium:{name:"medium",pixelRatio:1,drawScale:.6,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:2,bloom:!0,flat:{taps:3,bicubic:!1,aniso:4,detail:512,wind:!0}},high:{name:"high",pixelRatio:1.5,drawScale:.7,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,msaa:2,msaaFull:4,bloom:!0,flat:{taps:5,bicubic:!0,aniso:8,detail:512,wind:!0}}},eo=20261227;var le=Ve(Le());var Ge={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function rt(t=Ge.azimuthDeg,e=Ge.elevationDeg){let a=t*Math.PI/180,o=e*Math.PI/180;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]}var Ee={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55};var Se={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40};var nt=20261222;var lt=Math.PI/180;function ht(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new le.Vector2(0,1)},uWindDir:{value:new le.Vector2(Ee.dir[0],Ee.dir[1])},uWindSpeed:{value:Ee.speed},uWindGust:{value:new le.Vector3(Ee.gust,Ee.gustScale,Ee.gustSpeed)},uSunDir:{value:new le.Vector3(...rt())},uSunColor:{value:new le.Color(...Ge.color).multiplyScalar(Ge.intensity)},uAmbient:{value:1},uFillLight:{value:new le.Color(0,0,0)},uSkyZenith:{value:new le.Color(...Se.zenith)},uSkyMid:{value:new le.Color(...Se.mid)},uSkyHorizon:{value:new le.Color(...Se.horizon)},uGlowColor:{value:new le.Color(...Se.glow)},uGlowShape:{value:new le.Vector2(Se.glowWidthDeg*lt,Math.sin(Se.glowHeightDeg*lt))},uHaze:{value:new le.Vector2(Se.hazeDensity,Se.hazeHeight)},uHazeTint:{value:new le.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function ut(t,e,a,o){t.uHaze.value.set(e,a),t.uHazeSky.value=Math.max(0,e-o)*a}function dt(t){if(!(t>0))return"no haze";let e=Math.LN2/t;return e>=1e3?`${(e/1e3).toFixed(1)} km`:`${Math.round(e)} m`}var to=`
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
uniform float uHazeSky;
uniform float uGroundScale;
#endif
`,oo=`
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
`,ao=`
#ifndef KD_HAZE
#define KD_HAZE
vec3 kdHazeOver(vec3 color, vec3 viewPos, mat4 vm, float density) {
  float dist = length(viewPos);
  vec3 wdir = normalize(viewPos * mat3(vm));
  float y0 = abs(cameraPosition.y);
  float y1 = abs(cameraPosition.y + wdir.y * dist);
  float H = max(uHaze.y, 1.0);
  float dy = (y1 - y0) / H;
  float falloff = abs(dy) > 1e-3 ? (exp(-y0 / H) - exp(-y1 / H)) / dy : exp(-y0 / H);
  float tau = density * dist * falloff;
  float keep = exp(-tau);
  return mix(kdHazeColor(wdir), color, keep);
}
vec3 kdApplyHaze(vec3 color, vec3 viewPos, mat4 vm) { return kdHazeOver(color, viewPos, vm, uHaze.x); }
// Of uHaze.x, what the slider added to the haze as built (see setHaze). For a scene with a veil of
// its own in the distance: the haze as built goes under that veil, what the slider adds over it.
float kdHazeAdded() { return uHazeSky / max(uHaze.y, 1.0); }
#endif
`,it=!1;function ct(t){it||(it=!0,le.ShaderChunk.kd_shared_pars=to,le.ShaderChunk.kd_wind=oo,le.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${t}
#endif
`,le.ShaderChunk.kd_haze=ao)}function ft(t=""){let e=nt>>>0;for(let s=0;s<t.length;s++)e=Math.imul(e^t.charCodeAt(s),2654435761)>>>0;let a=e||1,o=()=>{a=a+1831565813>>>0;let s=a;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return o.range=(s,l)=>s+(l-s)*o(),o.int=(s,l)=>Math.floor(o.range(s,l+1)),o.gauss=()=>{let s=0,l=0;for(;s===0;)s=o();for(;l===0;)l=o();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*l)},o.pick=s=>s[Math.floor(o()*s.length)],o}var Fe=["Birds","Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function mt(){let t=new Map,e=new Map,a=new Set;function o(i){if(t.has(i.id))throw new Error(`Parameter defined twice: ${i.id}`);if(!Fe.includes(i.tab))throw new Error(`Unknown tab "${i.tab}" for ${i.id}`);let u={type:"range",...i};return u.default=$e(i.default!==void 0?i.default:u.value),t.set(u.id,u),u.onChange&&v(u.id,u.onChange),u}function s(i){let u=t.get(i);if(!u)throw new Error(`Unknown parameter: ${i}`);return u.value}function l(i,u,d={}){let R=t.get(i);if(!R)return!1;if(R.type==="range"){if(u=Number(u),!Number.isFinite(u))return!1;d.unclamped||(u=Math.min(R.max,Math.max(R.min,u)))}return R.value=u,d.silent||z(i,u),!0}function z(i,u){let d=e.get(i);if(d)for(let R of d)R(u,i);for(let R of a)R(i,u)}function v(i,u){return e.has(i)||e.set(i,new Set),e.get(i).add(u),()=>e.get(i).delete(u)}function G(i){return a.add(i),()=>a.delete(i)}function h(i){let u=t.get(i);u&&u.type==="button"&&z(i,!0)}function b(i){for(let u of t.values())i&&u.tab!==i||u.type==="button"||u.type==="readout"||u.noReset||l(u.id,$e(u.default))}function m(i=!1){let u={};for(let d of t.values())d.type==="button"||d.type==="readout"||d.noExport||i&&JSON.stringify(d.value)===JSON.stringify(d.default)||(u[d.id]=d.value);return u}function p(i){for(let u in i)t.has(u)&&l(u,i[u])}function k(i){let u=[...t.values()].filter(d=>!i||d.tab===i);return i?u.sort((d,R)=>(d.order||0)-(R.order||0)):u}function f(i,u){let d=t.get(i);d&&(d.default=$e(u))}return{define:o,get:s,set:l,on:v,onAny:G,press:h,reset:b,exportValues:m,importValues:p,list:k,setDefault:f,has:i=>t.has(i)}}function $e(t){return typeof t=="object"&&t!==null?JSON.parse(JSON.stringify(t)):t}var pt="kinderdijk.panel.v1";function so(){try{return JSON.parse(localStorage.getItem(pt))||{}}catch{return{}}}function ro(t){try{localStorage.setItem(pt,JSON.stringify(t))}catch{}}function q(t,e={},a=[]){let o=document.createElement(t);for(let s in e)s==="class"?o.className=e[s]:s==="text"?o.textContent=e[s]:o.setAttribute(s,e[s]);for(let s of a)o.append(s);return o}function no(t,e){if(typeof t!="number")return String(t);let a=String(e??.01),o=a.includes("e-")?Number(a.split("e-")[1]):a.includes(".")?a.split(".")[1].length:0;return t.toFixed(Math.min(5,o))}function Ie(t){let e=a=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0");return`#${e(t[0])}${e(t[1])}${e(t[2])}`}function lo(t,e=[0,0,0]){let a=Math.max(t[0],t[1],t[2]),o=a-Math.min(t[0],t[1],t[2]);if(a<=0)return[e[0],e[1],0];if(o<=1e-9)return[e[0],0,a];let s=a===t[0]?(t[1]-t[2])/o%6:a===t[1]?(t[2]-t[0])/o+2:(t[0]-t[1])/o+4;return s*=60,[s<0?s+360:s,o/a,a]}function Ke(t,e,a){let o=s=>{let l=(s+t/60)%6;return a*(1-e*Math.max(0,Math.min(l,4-l,1)))};return[o(5),o(3),o(1)]}function gt(t,e,a={}){let o=so(),s=a.open??!1,l=Fe.includes(o.tab)?o.tab:Fe[0],z=new Map,v=q("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[q("span",{class:"kd-toggle-dot"}),q("span",{text:"Debug"})]),G=q("div",{class:"kd-tabs",role:"tablist"}),h=q("div",{class:"kd-body",role:"tabpanel"}),b=q("span",{class:"kd-status","aria-live":"polite"}),m=q("button",{type:"button",class:"kd-btn",text:"Reset tab"}),p=q("button",{type:"button",class:"kd-btn",text:"Reset all"}),k=q("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),f=q("div",{class:"kd-footer"},[m,p,k,b]),i=q("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});i.hidden=!0;let u=q("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[G,h,i,f]);u.hidden=!0,t.append(v,u);let d=new Map;for(let c of Fe){let H=q("button",{type:"button",class:"kd-tab",role:"tab",text:c});H.addEventListener("click",()=>y(c)),d.set(c,H),G.append(H)}function R(c){s=c,u.hidden=!s,v.setAttribute("aria-expanded",String(s)),v.classList.toggle("is-open",s),s&&(E(),d.get(l).scrollIntoView({block:"nearest",inline:"center"}))}v.addEventListener("click",()=>R(!s));function y(c){l=c,o.tab=c,ro(o),E(),d.get(c).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function E(){for(let[V,x]of d)x.classList.toggle("is-active",V===l),x.setAttribute("aria-selected",String(V===l));z.clear(),h.textContent="",i.hidden=!0;let c=e.list(l).filter(V=>!V.hidden);if(!c.length){h.append(q("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let H=null;for(let V of c)V.group&&V.group!==H&&(H=V.group,h.append(q("h3",{class:"kd-group",text:H}))),h.append($(V)),V.note&&h.append(q("p",{class:"kd-note",text:V.note}))}function $(c){let H=`kd-${c.id.replace(/[^a-z0-9]/gi,"-")}`;if(c.type==="button"){let g=q("button",{type:"button",class:"kd-btn kd-btn-wide",text:c.label});return g.addEventListener("click",()=>e.press(c.id)),q("div",{class:"kd-row kd-row-button"},[g])}let V=q("label",{class:"kd-label",for:H,text:c.label});if(c.type==="readout"){let g=q("output",{class:"kd-readout",id:H});return z.set(c.id,()=>g.textContent=String(e.get(c.id))),z.get(c.id)(),q("div",{class:"kd-row"},[V,g])}if(c.type==="toggle"){let g=q("input",{type:"checkbox",id:H,class:"kd-check"});return g.addEventListener("change",()=>e.set(c.id,g.checked)),z.set(c.id,()=>g.checked=!!e.get(c.id)),z.get(c.id)(),q("div",{class:"kd-row kd-row-toggle"},[V,g])}if(c.type==="select"){let g=q("select",{id:H,class:"kd-select"});for(let Y of c.options){let N=typeof Y=="object"?Y.value:Y,T=typeof Y=="object"?Y.label:Y;g.append(q("option",{value:N,text:T}))}return g.addEventListener("change",()=>e.set(c.id,g.value)),z.set(c.id,()=>g.value=String(e.get(c.id))),z.get(c.id)(),q("div",{class:"kd-row"},[V,g])}if(c.type==="color"){let g=c.scale??1,Y=q("span",{class:"kd-color-chip"}),N=q("button",{type:"button",id:H,class:"kd-color","aria-expanded":"false","aria-controls":`${H}-hsb`},[Y]),T=q("div",{class:"kd-hsb",id:`${H}-hsb`});T.hidden=!0;let D=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],F=[0,0,0],B=!1,U=()=>e.get(c.id).map(M=>Math.min(1,Math.max(0,M/g)));return D.forEach((M,K)=>{let ee=`${H}-${M.name.toLowerCase()}`;M.input=q("input",{type:"range",id:ee,class:"kd-range",min:0,max:M.max,step:M.step}),M.out=q("output",{class:"kd-value",for:ee}),M.input.addEventListener("input",()=>{F[K]=parseFloat(M.input.value),B=!0,e.set(c.id,Ke(...F).map(oe=>oe*g)),B=!1}),T.append(q("label",{class:"kd-label",for:ee,text:M.name}),M.input,M.out)}),N.addEventListener("click",()=>{T.hidden=!T.hidden,N.setAttribute("aria-expanded",String(!T.hidden))}),z.set(c.id,()=>{let M=U();Y.style.background=Ie(M),B||(F=lo(M,F));let[K,ee,oe]=F;D.forEach((A,ie)=>{B||(A.input.value=F[ie]),A.out.textContent=ie===0?`${Math.round(K)}${A.unit}`:`${Math.round(F[ie]*100)}${A.unit}`}),D[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),D[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${Ie(Ke(K,0,oe))}, ${Ie(Ke(K,1,oe))})`),D[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${Ie(Ke(K,ee,1))})`)}),z.get(c.id)(),q("div",{class:"kd-row kd-row-color"},[V,N,T])}let x=c.curve||0,W=q("input",{type:"range",id:H,class:"kd-range",...x?{min:0,max:1,step:.002}:{min:c.min,max:c.max,step:c.step??.01}}),j=q("output",{class:"kd-value",for:H}),Q=c.step??.01;return W.addEventListener("input",()=>{let g=parseFloat(W.value);e.set(c.id,x?Math.round((c.min+(c.max-c.min)*g**x)/Q)*Q:g)}),z.set(c.id,()=>{let g=e.get(c.id);(!x||document.activeElement!==W)&&(W.value=x?((g-c.min)/(c.max-c.min))**(1/x):g),j.textContent=c.show?c.show(g):no(g,Q)+(c.unit?` ${c.unit}`:"")}),z.get(c.id)(),q("div",{class:"kd-row kd-row-range"},[V,W,j])}e.onAny(c=>{let H=z.get(c);H&&H()});function w(c){b.textContent=c,clearTimeout(w.t),w.t=setTimeout(()=>b.textContent="",1800)}return m.addEventListener("click",()=>{e.reset(l),w(`${l} reset`)}),p.addEventListener("click",()=>{e.reset(),w("All reset")}),k.addEventListener("click",async()=>{let c=JSON.stringify(e.exportValues(),null,2);try{await navigator.clipboard.writeText(c),w("Copied")}catch{i.hidden=!1,i.value=c,i.focus(),i.select(),w("Select and copy")}}),R(s),{setOpen:R,selectTab:y,refresh:E,get isOpen(){return s},get activeTab(){return l},setVisible(c){t.style.display=c?"":"none"}}}var vt=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
   scene's own page (core/panel.css in the Kinderdijk project), without that page's own rules.
   Everything hangs under .kd-root, the element the host hands over; the host's button opens it,
   so the panel's own "Debug" pill is not shown. */
.kd-root {
  --kd-ink: #f3ece4;
  --kd-ink-dim: #dccbbb;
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

/* The host page's own panels' shade and border, where it has them (Starlings' --panel-*). */
.kd-panel {
  width: min(360px, calc(100vw - 24px));
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  border: var(--panel-border, 1px solid var(--kd-line));
  background: var(--panel-shade, var(--kd-surface));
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
.kd-note {
  margin: 0 0 6px;
  color: var(--kd-ink-dim);
  font-size: 12px;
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
  padding: 3px;
  cursor: pointer;
}
.kd-color-chip {
  display: block;
  width: 100%;
  height: 26px;
  border-radius: 5px;
}
/* The color's three sliders, under its row. */
.kd-hsb {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: auto 1fr 38px;
  align-items: center;
  gap: 0 10px;
  padding: 2px 0 4px 10px;
}
.kd-hsb[hidden] {
  display: none;
}
.kd-hsb .kd-label {
  font-size: 12px;
  color: var(--kd-ink-dim);
}
.kd-hsb .kd-value {
  text-align: right;
}
.kd-hsb .kd-range::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 4px;
  background: var(--kd-track, var(--kd-line));
}
.kd-hsb .kd-range::-moz-range-track {
  height: 8px;
  border-radius: 4px;
  background: var(--kd-track, var(--kd-line));
}
.kd-hsb .kd-range::-webkit-slider-thumb {
  margin-top: -5px;
  background: #fff;
}
.kd-hsb .kd-range::-moz-range-thumb {
  background: #fff;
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
  text-shadow: none;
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
`;var J=Ve(Le());var X=Ve(Le()),xt=16;function wt(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}var ho=Array.from({length:xt},(t,e)=>[wt(e+1,2)-.5,wt(e+1,3)-.5]),uo=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,co=`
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
}`;function yt(t){let e=new X.ShaderMaterial({vertexShader:uo,fragmentShader:co,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new X.Vector3},uHub:{value:Array.from({length:5},()=>new X.Vector2)},uTurn:{value:Array.from({length:5},()=>new X.Vector4)},uFull:{value:new X.Vector2(1,1)},uSmall:{value:new X.Vector2(1,1)},uShift:{value:new X.Vector2},uTake:{value:new X.Vector4(.2,1,0,1.25)},uUnproject:{value:new X.Matrix4},uPastVP:{value:new X.Matrix4},uEye:{value:new X.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new X.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=e.uniforms,o=[],s=0,l=0,z=0,v=new X.Matrix4,G=new X.Matrix4,h=[];function b(m){let{x:p,y:k}=a.uFull.value;m.forEach((f,i)=>{if(i>=a.uHub.value.length)return;let u=f.rotation.z,d=Math.atan2(Math.sin((h[i]??u)-u),Math.cos((h[i]??u)-u));h[i]=u;let R=G.multiplyMatrices(v,f.parent.matrixWorld).elements,y=(M,K)=>{let ee=R[3]*M+R[7]*K+R[15];return[((R[0]*M+R[4]*K+R[12])/ee*.5+.5)*p,((R[1]*M+R[5]*K+R[13])/ee*.5+.5)*k]},E=y(0,0),$=y(1,0),w=y(0,1),c=$[0]-E[0],H=w[0]-E[0],V=$[1]-E[1],x=w[1]-E[1],W=c*x-H*V||1e-9,j=Math.cos(d)-1,Q=Math.sin(d),g=x/W,Y=-H/W,N=-V/W,T=c/W,D=j*g-Q*N,F=j*Y-Q*T,B=Q*g+j*N,U=Q*Y+j*T;a.uHub.value[i].set(E[0],E[1]),a.uTurn.value[i].set(c*D+H*B,c*F+H*U,V*D+x*B,V*F+x*U)})}return{material:e,uniforms:a,setSize(m,p){this.release();let k={type:X.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:X.LinearFilter,magFilter:X.LinearFilter,generateMipmaps:!1};o=[new X.WebGLRenderTarget(m,p,k),new X.WebGLRenderTarget(m,p,k)],a.uFull.value.set(m,p)},restart(m=0){l=Math.min(l,m)},shift(m,p,k){let f=ho[z%xt];z++,a.uShift.value.set(f[0],f[1]),a.uSmall.value.set(p,k);let i=m.projectionMatrix.elements;return i[8]-=2*f[0]/p,i[9]-=2*f[1]/k,a.uShift.value},gather(m,p,k,f,i,u=null){return a.tNow.value=m,a.tDepth.value=u,a.uSky.value=u?1:0,a.uRange.value.set(k.near,k.far),a.tPast.value=o[s].texture,a.uTake.value.y=1/(l+1)>.06?1/(l+1):0,a.uTake.value.z=f&&l>0?1:0,v.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),b(i),a.tBefore.value=p,a.uShiftBefore.value.z=f||l===0||!p?0:1,a.uUnproject.value.copy(v).invert(),a.uEye.value.setFromMatrixPosition(k.matrixWorld),t(e,o[1-s]),a.uPastVP.value.copy(v),a.uShiftBefore.value.set(a.uShift.value.x,a.uShift.value.y,0),s=1-s,l++,o[s].texture},release(){for(let m of o)m.dispose();o=[],l=0},dispose(){this.release(),e.dispose()}}}var fo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,mo=`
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
}`,po=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,go=`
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
}`,vo=`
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
}`;function bt(t,e,a={}){let o=new J.Mesh(new J.PlaneGeometry(2,2),null);o.frustumCulled=!1;let s=new J.Scene;s.add(o);let l=new J.OrthographicCamera(-1,1,1,-1,0,1),z=(T,D)=>new J.ShaderMaterial({vertexShader:fo,fragmentShader:T,uniforms:D,depthTest:!1,depthWrite:!1,toneMapped:!1}),v=z(mo,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),G=z(po,{tSrc:{value:null},uTexel:{value:new J.Vector2}}),h=z(go,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new J.Vector2}}),b=z(vo,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new J.Vector2(1,1)}}),m=null,p=null,k=null,f=[],i=[],u={w:0,h:0,msaa:-1,scale:1},d=null,R={w:0,h:0},y=null,E=5,$={value:.6};function w(T,D,F,B=null){if(k=null,u.w===T&&u.h===D&&u.msaa===F&&u.scale===B)return;u={w:T,h:D,msaa:F,scale:B},Y(),R={w:Math.max(2,Math.round(T*(B??1))),h:Math.max(2,Math.round(D*(B??1)))},B!==null&&(y=yt(H),y.setSize(T,D)),m=new J.WebGLRenderTarget(R.w,R.h,{type:J.HalfFloatType,samples:F,depthBuffer:!0,stencilBuffer:!1,depthTexture:a.skyMask&&y?new J.DepthTexture(R.w,R.h):null}),m.texture.minFilter=J.LinearFilter,m.texture.magFilter=J.LinearFilter,p=y?m.clone():null,d=null;let U=Math.max(2,Math.floor(T/2)),M=Math.max(2,Math.floor(D/2));for(let K=0;K<E;K++){let ee={type:J.HalfFloatType,depthBuffer:!1,minFilter:J.LinearFilter,magFilter:J.LinearFilter};f.push(new J.WebGLRenderTarget(U,M,ee)),K<E-1&&i.push(new J.WebGLRenderTarget(U,M,ee)),U=Math.max(2,Math.floor(U/2)),M=Math.max(2,Math.floor(M/2))}b.uniforms.uResolution.value.set(T,D)}function c(T){if(y){R.w=Math.max(2,Math.round(m.width*T)),R.h=Math.max(2,Math.round(m.height*T));for(let D of[m,p])D.viewport.set(0,0,R.w,R.h),D.scissor.set(0,0,R.w,R.h),D.scissorTest=T<1;d=null}}function H(T,D){o.material=T,t.setRenderTarget(D),t.render(s,l)}function V(T,D,F={}){let B=b.uniforms;B.uExposure.value=e.get("light.exposure"),B.uContrast.value=e.get("light.contrast"),B.uSaturation.value=e.get("light.saturation"),B.uRedLimit.value=a.redLimit?e.get(a.redLimit):1,B.uVignette.value=e.get("light.vignette"),B.uGrain.value=e.get("light.grain"),B.uGrainColor.value=e.get("light.grainColor"),B.uSeed.value=F.grainSeed??0;let U=e.get("light.glare"),M=F.bloom!==!1&&(e.get("light.bloom")>0||U>0);B.uGlare.value=M?U:0,B.uHalo.value=M?1:0,B.uSoft.value=e.get("light.softness")*u.w/2752,B.uSharp.value=y?$.value:0,B.uSmooth.value=e.get("light.smoothing")*u.w/2752,y&&F.restart!==void 0&&y.restart(F.restart),y&&([m,p]=[p,m],y.shift(D,R.w,R.h),F.gathering.value=1),t.setRenderTarget(m),t.clear(),t.render(T,D);let K=m.texture;if(y&&(D.updateProjectionMatrix(),F.gathering.value=0,K=y.gather(m.texture,d,D,F.moved,F.rotors||[],m.depthTexture),d=m.texture),F.hold){x={picture:K,opts:F,bloomOn:M,glare:U},t.setRenderTarget(null);return}g(K,F,M,U,y&&m.depthTexture?1:0,0)}let x=null;function W(T){if(!x)return!1;let D=x;return x=null,g(T||D.picture,D.opts,D.bloomOn,D.glare,T?0:y&&m.depthTexture?1:0,T?1:0,D.picture,D.veil),!0}function j(T,D,F,B){if(F&&D.keepBloom&&k)return k;if(F){v.uniforms.tSrc.value=T,v.uniforms.uThreshold.value=e.get("light.bloomThreshold"),v.uniforms.uBloom.value=e.get("light.bloom"),v.uniforms.uGlare.value=B,H(v,f[0]);for(let M=1;M<E;M++)G.uniforms.tSrc.value=f[M-1].texture,G.uniforms.uTexel.value.set(.5/f[M-1].width,.5/f[M-1].height),H(G,f[M]);let U=f[E-1];for(let M=E-2;M>=0;M--)h.uniforms.tSrc.value=U.texture,h.uniforms.tAdd.value=f[M].texture,h.uniforms.uTexel.value.set(1/U.width,1/U.height),H(h,i[M]),U=i[M];return k=U.texture,k}return k=null,f[0].texture}function Q(){return x?(x.veil||(x.veil=j(x.picture,x.opts,x.bloomOn,x.glare)),t.setRenderTarget(null),x.bloomOn?{texture:x.veil,keep:1-x.glare*2.3}:null):null}function g(T,D,F,B,U,M,K=T,ee=null){let oe=b.uniforms;oe.tBloom.value=ee||j(K,D,F,B),oe.tScene.value=T,oe.uSky.value=U,oe.uHost.value=M,H(b,D.output??null),t.setRenderTarget(null)}function Y(){for(let T of[m,p])T&&(T.depthTexture&&T.depthTexture.dispose(),T.dispose());p=null,y&&y.dispose(),y=null;for(let T of f)T.dispose();for(let T of i)T.dispose();f=[],i=[]}return{sharp:$,passes:()=>[{root:s,camera:l,mesh:o,materials:[v,G,h,b,...y?[y.material]:[]]}],setSize:w,setShare:c,render:V,finish:W,veil:Q,get held(){return x},dispose:Y,get temporal(){return y},get small(){return R},get sceneTarget(){return m},get bloomTexture(){return k}}}function kt(t){let{THREE:e,scene:a,renderer:o,LAYERS:s}=t,l=new e.PerspectiveCamera;s&&l.layers.enable(s.MAIN_ONLY);let z=new e.Vector3,v={calls:0,triangles:0},G=new Map;function h(f,i){if(f.isInstancedMesh||f.geometry.isInstancedBufferGeometry||f.name==="sky"||f.name==="still parts")return!1;let u=G.get(f.geometry);return u===void 0&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),u=f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld).max.y,G.set(f.geometry,u)),Math.max(u,0)*(t.uniforms.uGroundScale?.value??1)+.2<i}let b=[],m=new e.Vector3;function p(){for(let f of[-1,1]){let i=Math.tan(l.fov*Math.PI/360);if(m.set(f*i*l.aspect,-i,-1).transformDirection(l.matrixWorld).y<0)return}a.traverseVisible(f=>{f.isMesh&&f.geometry.attributes.position&&h(f,l.position.y)&&b.push(f)});for(let f of b)f.visible=!1}function k(f,i,u){l.position.setFromMatrixPosition(f.matrixWorld),l.up.set(0,1,0),l.lookAt(z.fromArray(u.at)),l.fov=u.fov,l.aspect=u.aspect,l.near=Math.max(f.near,u.near||0),l.far=f.far,l.updateProjectionMatrix(),l.updateMatrixWorld(!0);let{calls:d,triangles:R}=o.info.render,y=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1,t.culler&&t.culler.run(l),p();try{o.setRenderTarget(i),o.clear(),o.render(a,l)}finally{for(let E of b.splice(0))E.visible=!0;t.culler&&t.culler.run(f),o.shadowMap.autoUpdate=y}return v.calls=o.info.render.calls-d,v.triangles=o.info.render.triangles-R,v}return{draw:k}}var St=`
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

// The sky in the direction dir through the haze the slider added: a layer over the land, so it
// hides the sky just over the horizon first and least of it overhead.
vec3 kdHazeSky(vec3 sky, vec3 dir) {
  if (uHazeSky <= 0.0) return sky;
  return mix(kdHazeColor(dir), sky, exp(-uHazeSky / max(dir.y, 0.01)));
}
`;var Je={};Be(Je,{create:()=>Mo});function wo(t,e){let a=new Float32Array(t*t*t*3);for(let o=0;o<t*t*t;o++){let s=e()*2-1,l=e()*Math.PI*2,z=Math.sqrt(1-s*s);a[o*3]=z*Math.cos(l),a[o*3+1]=z*Math.sin(l),a[o*3+2]=s}return a}function Ze(t,e,a,o,s){let l=wo(a,s),z=a/e,v=new Float32Array(e),G=new Int32Array(e),h=new Float32Array(e);for(let m=0;m<e;m++){let p=(m+.5)*z,k=Math.floor(p),f=p-k;G[m]=k%a,h[m]=f,v[m]=f*f*f*(f*(f*6-15)+10)}let b=0;for(let m=0;m<e;m++){let p=G[m],k=(p+1)%a,f=h[m],i=v[m];for(let u=0;u<e;u++){let d=G[u],R=(d+1)%a,y=h[u],E=v[u],$=(p*a+d)*a,w=(p*a+R)*a,c=(k*a+d)*a,H=(k*a+R)*a;for(let V=0;V<e;V++,b++){let x=G[V],W=(x+1)%a,j=h[V],Q=v[V],g;g=($+x)*3;let Y=l[g]*j+l[g+1]*y+l[g+2]*f;g=($+W)*3;let N=l[g]*(j-1)+l[g+1]*y+l[g+2]*f;g=(w+x)*3;let T=l[g]*j+l[g+1]*(y-1)+l[g+2]*f;g=(w+W)*3;let D=l[g]*(j-1)+l[g+1]*(y-1)+l[g+2]*f;g=(c+x)*3;let F=l[g]*j+l[g+1]*y+l[g+2]*(f-1);g=(c+W)*3;let B=l[g]*(j-1)+l[g+1]*y+l[g+2]*(f-1);g=(H+x)*3;let U=l[g]*j+l[g+1]*(y-1)+l[g+2]*(f-1);g=(H+W)*3;let M=l[g]*(j-1)+l[g+1]*(y-1)+l[g+2]*(f-1),K=Y+(N-Y)*Q,ee=T+(D-T)*Q,oe=F+(B-F)*Q,A=U+(M-U)*Q,ie=K+(ee-K)*E,_=oe+(A-oe)*E;t[b]+=(ie+(_-ie)*i)*o*1.55}}}}var xo=t=>t<0?0:t>1?1:t;function yo(t,e,a){let o=a.length,s=0,l=0;for(let G=0;G<o;G++)s+=a[G],l+=a[G]*a[G];let z=s/o,v=.15/Math.sqrt(l/o-z*z);for(let G=0;G<o;G++)t[G*4+e]=Math.round(xo(.5+(a[G]-z)*v)*255)}function Ct(t,e=64){let a=e*e*e,o=new Uint8Array(a*4),s=new Float32Array(a),l=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let z=0;z<4;z++){s.fill(0);let[v,G,h]=l[z];Ze(s,e,v,.5,t),Ze(s,e,G,.3,t),Ze(s,e,h,.2,t),yo(o,z,s)}return{data:o,size:e}}var Qe=`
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
  rampW *= 1.0 + 0.5 * wisp;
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
`;var zt=8,bo=32,ko=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Tt=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Mt=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,So=`
#include <kd_shared_pars>
${Qe}
${Mt}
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
}`,Co=`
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
}`,zo=`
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
}`,To=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${zo}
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
  gl_FragColor = vec4(kdHazeSky(col, d), 1.0);
}`,Eo=t=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${t?Qe:""}
${Mt}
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
}`;function Et(t,e){let a=1,o=0;for(;t>0;)a/=e,o+=a*(t%e),t=Math.floor(t/e);return o}async function Mo(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:l}=t,z=t.options.clouds!=="0",v={tCloudNoise:{value:null},uCloudA:{value:new e.Vector4(1.8,2.4,0,5)},uCloudB:{value:new e.Vector4(1,1,.1,1)},uCloudC:{value:new e.Vector4(0,0,0,1)},uCloudD:{value:new e.Vector4(0,-1,.014,0)},uCloudE:{value:new e.Vector4(0,0,0,0)},uCloudF:{value:new e.Vector4(0,0,0,0)},uCloudG:{value:new e.Vector4(1,1,0,0)}},G=5,h=()=>{t.envDirty=!0},b=n=>l.define({tab:"Sky",group:"Clouds",...n});b({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:n=>(v.uCloudA.value.z=(n-.5)*2,h())}),b({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:n=>(v.uCloudA.value.w=G*n,h())}),b({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:n=>(v.uCloudB.value.x=1/n,h())}),b({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:n=>v.uCloudB.value.y=n}),b({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:n=>(v.uCloudB.value.z=n,h())}),b({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:n=>(v.uCloudA.value.x=n/1e3,h())}),b({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:n=>(v.uCloudA.value.y=n/1e3,h())}),b({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:n=>(v.uCloudG.value.x=1+5*n,v.uCloudG.value.y=1+Math.min(1,n/.15),h())}),b({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:n=>(v.uCloudG.value.z=n,h())}),b({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:n=>(v.uCloudG.value.w=n,h())}),b({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:n=>(v.uCloudC.value.w=n,h())}),b({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),b({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),b({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let m=n=>l.define({tab:"Quality",order:20,group:"Clouds",...n});m({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:t.quality.cloudSteps,onChange:n=>t.leveling()||(t.quality.cloudSteps=n)}),m({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:t.quality.cloudScale,onChange:n=>t.leveling()||(t.quality.cloudScale=n,g())});let p={2:"a quarter",4:"a sixteenth"};m({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:p[t.quality.cloudCell]||p[2],options:Object.values(p),onChange:n=>t.leveling()||(t.quality.cloudCell=n===p[4]?4:2)}),m({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:t.quality.cloudEvery||1,onChange:n=>t.leveling()||(t.quality.cloudEvery=n)}),b({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:n=>(v.uCloudE.value.x=n,h())}),b({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:n=>(v.uCloudD.value.w=n,h())}),b({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:n=>(v.uCloudE.value.y=n,h())}),b({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:n=>(v.uCloudE.value.z=n,h())}),b({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:n=>(v.uCloudE.value.w=n,h())}),l.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:n=>(v.uCloudB.value.w=n,h())});let k=null;if(z){let n=Ct(t.rng("cloud-noise"),64);k=new e.Data3DTexture(n.data,n.size,n.size,n.size),k.format=e.RGBAFormat,k.type=e.UnsignedByteType,k.minFilter=k.magFilter=e.LinearFilter,k.wrapS=k.wrapT=k.wrapR=e.RepeatWrapping,k.unpackAlignment=1,k.needsUpdate=!0,v.tCloudNoise.value=k}let f=new e.PlaneGeometry(2,2),i=new e.Mesh(f,null);i.frustumCulled=!1;let u=new e.Scene;u.add(i);let d=new e.OrthographicCamera(-1,1,1,-1,0,1),R=(n,O)=>new e.ShaderMaterial({vertexShader:ko,fragmentShader:n,uniforms:O,depthTest:!1,depthWrite:!1}),y={uCamBasis:{value:new e.Matrix3},uProjInv:{value:new e.Vector4(1,1,0,0)},uBufRes:{value:new e.Vector2(8,8)},uPixel:{value:new e.Vector3(1,.5,.5)}},E=null,$=null;z&&(E=R(So,{...s,...v,...y,uPixel:{value:new e.Vector3(1,.5,.5)},uCamPosKm:{value:new e.Vector3},uSeq:{value:0},uSteps:{value:48}}),$=R(Co,{...y,uPixel:{value:new e.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new e.Vector2(8,8)},uBlend:{value:new e.Vector3(1,1,1)},uPrevVP:{value:new e.Matrix4},uTravel:{value:new e.Vector3(0,0,3.5)}}));let w={type:e.HalfFloatType,format:e.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1},c=0,H=0,V=null,x=null,W=[null,null],j=0,Q=!1;function g(){let n=Math.max(8,Math.round(t.size.width*t.quality.cloudScale)),O=Math.max(8,Math.round(t.size.height*t.quality.cloudScale));if(!(n===c&&O===H)){c=n,H=O;for(let ae of[V,x,W[0],W[1]])ae&&ae.dispose();V=null,x=null,W=[new e.WebGLRenderTarget(n,O,w),new e.WebGLRenderTarget(n,O,w)];for(let ae of W)ae.texture.wrapS=ae.texture.wrapT=e.ClampToEdgeWrapping;Q=!1,y.uBufRes.value.set(n,O),Y.uniforms.uCloudTex.value.set(n,O,0)}}let Y=new e.ShaderMaterial({uniforms:{...s,tClouds:{value:null},uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:{value:new e.Matrix4}},vertexShader:Tt,fragmentShader:To,depthTest:!0,depthWrite:!1,side:e.DoubleSide}),N=new e.Mesh(f,Y);N.frustumCulled=!1,N.renderOrder=1e3,N.name="sky",a.add(N);let T=new e.ShaderMaterial({uniforms:{...s,...v},vertexShader:Tt,fragmentShader:Eo(z),depthTest:!1,depthWrite:!1,side:e.DoubleSide}),D=new e.Scene,F=new e.Mesh(f,T);F.frustumCulled=!1,D.add(F);let B=new e.WebGLCubeRenderTarget(64,{type:e.HalfFloatType}),U=new e.CubeCamera(.1,10,B),M=new e.PMREMGenerator(o),K=null,ee=new e.CubeTexture;ee.isPMREMTexture=!0,ee.mipmaps=[256,128,64,32,16,8].map(n=>({width:n,height:n})),a.environment=ee;let oe=-10,A=null;function ie(){let n=t.pass;t.pass="environment",U.update(o,D),t.pass=n,K=M.fromCubemap(B.texture,K),a.environment=K.texture,t.envDirty=!1,t.envEpoch++,A=s.uTime.value}let _=Math.PI/180,L=new e.Matrix4,P=new e.Matrix4,S=new e.Matrix4,I=new e.Matrix4,Z=new e.Vector3,ue=-1,he=null,re=0,ne=0,Me=0,r={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let n=0;n<16;n++){let[O,ae]=r[2][n%4],[xe,ke]=r[2][n>>2];r[4].push([2*O+xe,2*ae+ke])}function C(n){let O=s.uWindDir.value,ae=s.uWindSpeed.value/3*n/1e3,xe=l.get("clouds.drift")*ae,ke=l.get("clouds.lowDrift")*ae;v.uCloudC.value.x=O.x*xe,v.uCloudC.value.y=O.y*xe,v.uCloudF.value.x=O.x*ke,v.uCloudF.value.y=O.y*ke,v.uCloudC.value.z=n*.001*l.get("clouds.evolve");let fe=s.uSunDir.value,ye=Math.hypot(fe.x,fe.z)||1;v.uCloudD.value.x=fe.x/ye,v.uCloudD.value.y=fe.z/ye,v.uCloudD.value.z=1/70*(.35+.65*Math.min(1,s.uHaze.value.x/t.CONFIG.ATMOSPHERE.hazeDensity))}function te(n){let O=n.matrixWorld.elements;y.uCamBasis.value.set(O[0],O[4],O[8],O[1],O[5],O[9],O[2],O[6],O[10]);let ae=n.projectionMatrix.elements;y.uProjInv.value.set(1/ae[0],1/ae[5],ae[8],ae[9]),E.uniforms.uCamPosKm.value.setFromMatrixPosition(n.matrixWorld).multiplyScalar(.001)}function de(n,O){i.material=n,o.setRenderTarget(O),o.render(u,d)}function ce(n,O,ae,xe,ke){let fe;if(n===1)V||(V=new e.WebGLRenderTarget(c,H,w)),fe=V;else{let ot=Math.ceil(c/n);x&&x.width!==ot&&(x.dispose(),x=null),x||(x=new e.WebGLRenderTarget(ot,Math.ceil(H/n),w)),fe=x}let ye=n===1?[0,0]:r[n][O%(n*n)],Ue=Et(O%64+1,2),ze=Et(O%64+1,3);E.uniforms.uPixel.value.set(n,ye[0]+Ue,ye[1]+ze),E.uniforms.uSeq.value=O*.61803398875%1,E.uniforms.uSteps.value=Math.round(t.quality.cloudSteps),de(E,fe);let Re=W[j],We=W[1-j],He=$.uniforms;He.tMarch.value=fe.texture,He.tHistory.value=Re.texture,He.uMarchRes.value.set(fe.width,fe.height),He.uPixel.value.set(n,ye[0],ye[1]),He.uBlend.value.set(ae,xe,ke?1:0),He.uPrevVP.value.copy(P),de($,We),j=1-j,Q=!0,Y.uniforms.tClouds.value=We.texture,Y.uniforms.uCloudTex.value.z=1}function we(){let n=t.camera,O=s.uTime.value;g(),C(O);let ae=Math.round(t.quality.cloudEvery||1);if(ae>1&&!t.isShot&&Q&&t.accumEpoch===ue&&he!==null&&O!==he&&t.frame%ae!==ae-1)return;te(n),L.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Y.uniforms.uMainVP.value.copy(L);let xe=t.accumEpoch!==ue||!Q,ke=!S.equals(n.matrixWorld)||!I.equals(n.projectionMatrix)||O!==he,fe=he===null?0:O-he,ye=l.get("clouds.drift")*(s.uWindSpeed.value/3)*fe/1e3;$.uniforms.uTravel.value.set(s.uWindDir.value.x*ye,s.uWindDir.value.y*ye,v.uCloudA.value.x+.72*v.uCloudA.value.y),ue=t.accumEpoch,he=O,S.copy(n.matrixWorld),I.copy(n.projectionMatrix);let Ue=o.getRenderTarget();if(t.isShot){if(xe||ke){for(let ze=0;ze<zt;ze++)ce(1,ze,1/(ze+1),1,!0);re=zt}}else if(!xe&&!ke)re<bo&&(ce(1,re,1/(re+5),1,!0),re++);else{(xe||Math.abs(fe)>.5)&&(ne=0);let ze=[1,.5,.34,.25,.12,.06][ne]??0,Re=t.quality.cloudCell===4?4:2,We=Math.max(Re===4?.2:.1,1/(1+Math.floor(ne/(Re*Re))));ce(Re,Me,We,Q?ze:1,!1),Me++,ne++,re=0}P.copy(L),o.setRenderTarget(Ue)}t.passes?.push({root:u,camera:d,mesh:i,materials:z?[E,$]:[]},{root:D,camera:U.children[0],mesh:F,materials:[T]},{compile:()=>M.compileCubemapShader()}),g();for(let n of l.list())n.id.startsWith("clouds.")&&n.onChange&&n.onChange(n.value);return{framesToConverge:1,update(){},prerender(){z?we():C(s.uTime.value);let n=performance.now()/1e3,O=s.uTime.value;if((A===null||(t.isShot?O!==A:Math.abs(O-A)>20))&&(t.envDirty=!0),t.envDirty&&(t.isShot||n-oe>.4)){oe=n;let ae=o.getRenderTarget();ie(),o.setRenderTarget(ae)}},resize(){g()},setQuality(){t.showQuality("clouds.steps",t.quality.cloudSteps),t.showQuality("quality.cloudScale",t.quality.cloudScale),t.showQuality("quality.cloudCell",p[t.quality.cloudCell]||p[2]),t.showQuality("quality.cloudEvery",t.quality.cloudEvery||1),g()},dispose(){a.remove(N),(a.environment===ee||a.environment===K?.texture)&&(a.environment=null),f.dispose(),Y.dispose(),T.dispose(),E&&E.dispose(),$&&$.dispose(),k&&k.dispose();for(let n of[V,x,W[0],W[1],K])n&&n.dispose();B.dispose(),M.dispose()}}}var et={};Be(et,{create:()=>Oo});var Rt="data:image/png;base64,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";var Ho=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,De=`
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
}`,Do=`
#define SLOPE_K (1.0 / 60.0)
${De}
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
}`,Lo=`
#define SLOPE_K (1.0 / 60.0)
${De}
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
}`,Go=`
#define SLOPE_K (1.0 / 40.0)
${De}
float height(vec2 uv) {
  // Short crossing wave trains, bent by noise so that no line runs straight across the picture.
  vec2 w = uv + 0.035 * vec2(pfbm(uv * 4.0, 4.0), pfbm(uv * 4.0 + 2.9, 4.0));
  float h = 0.30 * sin(6.2832 * (5.0 * w.x + 2.0 * w.y))
    + 0.24 * sin(6.2832 * (-3.0 * w.x + 7.0 * w.y) + 1.3)
    + 0.18 * sin(6.2832 * (9.0 * w.x - 4.0 * w.y) + 4.1)
    + 0.13 * sin(6.2832 * (13.0 * w.x + 6.0 * w.y) + 2.2)
    + 0.30 * (pfbm(uv * 12.0, 12.0) - 0.5);
  return clamp(0.5 + 0.45 * h, 0.0, 1.0);
}`,Fo=`
#define SLOPE_K (1.0 / 24.0)
${De}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`,Ao=`
#define SLOPE_K (1.0 / 40.0)
${De}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`,Po=`
#define SLOPE_K (1.0 / 40.0)
${De}
// Value noise that repeats after 'period' cells, another count each way.
float pnoise2(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash1(mod(i, period));
  float b = hash1(mod(i + vec2(1.0, 0.0), period));
  float c = hash1(mod(i + vec2(0.0, 1.0), period));
  float d = hash1(mod(i + vec2(1.0, 1.0), period));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float height(vec2 uv) {
  // Bent a little, so that no streak is ruled.
  vec2 w = uv + vec2(0.02, 0.004) * (vec2(pnoise(uv * 8.0, 8.0), pnoise(uv * 8.0 + 4.1, 8.0)) - 0.5);
  float n = pnoise2(w * vec2(16.0, 128.0), vec2(16.0, 128.0));
  // A finer layer where the picture has the pixels for it.
  if (uTexel < 0.003) n = 0.65 * n + 0.35 * pnoise2(w * vec2(24.0, 192.0) + 3.7, vec2(24.0, 192.0));
  // Spread evenly over 0..1: as many streaks under any level as that level says.
  return clamp((n - 0.5) * 2.4 + 0.5, 0.0, 1.0);
}`,ge={hummock:{frag:Fo,k:24},ripple:{frag:Do,k:60,crests:18},lumps:{frag:Lo,k:60},wave:{frag:Go,k:40},grain:{frag:Ao,k:40},streak:{frag:Po,k:40}};function Ht(t,e,a){let{THREE:o,renderer:s}=t,l=new o.Mesh(new o.PlaneGeometry(2,2),null);l.frustumCulled=!1;let z=new o.Scene;z.add(l);let v=new o.OrthographicCamera(-1,1,1,-1,0,1),G=s.getRenderTarget(),h={};for(let b of Object.keys(ge)){let m=b==="wave"||b==="hummock"?Math.min(e,256):b==="streak"?512:e,p=new o.WebGLRenderTarget(m,m,{type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,anisotropy:a,colorSpace:o.NoColorSpace});p.texture.name=`waddenzee ${b}`;let k=new o.ShaderMaterial({vertexShader:Ho,fragmentShader:ge[b].frag,uniforms:{uTexel:{value:1/m}},depthTest:!1,depthWrite:!1,toneMapped:!1});l.material=k,s.setRenderTarget(p),s.render(z,v),k.dispose(),h[b]=p}return s.setRenderTarget(G),l.geometry.dispose(),h.dispose=()=>{for(let b of Object.keys(ge))h[b].dispose()},h}var Wo=.7,_o=.135,Lt=`
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Dt={1:[[.45,1]],3:[[-.9,.27],[.2,.46],[1.3,.27]],5:[[-1.5,.1],[-.7,.24],[0,.32],[.7,.24],[1.5,.1]]},Bo=`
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
}`,Vo=`
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;function Gt(t){let a=Dt[t.taps]||Dt[1],o=(a.length-1)/2,s={1:.25,3:.6}[a.length]||1,l=a.map(([z,v],G)=>`  wzFacet(slopeWet, ${z.toFixed(2)} * sigma, ${v.toFixed(2)}, V, Vh, base, gloss, ${t.bicubic&&G===o?"step(0.9, soak)":"0.0"}, sum, wsum);`).join(`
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
uniform sampler2D tStreak;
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
uniform vec4 uWater;         // x: how much the grain under wet sand's film scatters its mirror image, z: how much the grain breaks up its shine, w: wetness outside the map
uniform vec4 uWave;          // x: width of the wave picture (m), y: steepness of the wind ripples, z: how strongly the low light models the sand, w: how dark soaked sand is against dry
uniform vec4 uHummock;       // x: width of the hummock picture (m), y: height of the swells (m)
uniform vec3 uSand;          // the sand's own color, dry
uniform vec2 uFleck;         // x: how many flecks stand out of the wet (0..1), y: one drawn pixel, as a slope of the line of sight
uniform vec4 uTread;         // trodden sand: x: width of a footprint-sized hollow (m), y: its depth (m), z: how sharply wet sand breaks up into film and sand (0: an even sheen), w: how many times wider than high a hollow is seen
uniform vec2 uFar;           // far off: x: wetter than the map says by this much, y: how strongly it breaks up into pools and bars
uniform vec4 uFilm;          // x: roughness of water and soaked sand (slope), y: how well soaked sand mirrors (1: as the water), z: height of the hand-wide dimples (m)
uniform vec4 uMottle;        // the sand's color: x: patchiness, y: grain, z: bits of shell
uniform vec3 uGlowDir;       // toward the bright sky low over the horizon
uniform vec3 uBed;           // the light that comes back out of shallow water: its bed under the sky overhead
uniform vec2 uVeil;          // the sea haze on the horizon: x: how thick, y: how high it reaches (slope)
uniform vec3 uVeilColor;     // its color, as light
uniform vec2 uDamp;          // damp sand: x: how much it shines, y: how rough (slope)
uniform vec3 uTint;          // what water and wet sand take out of the sky they mirror
uniform vec3 uSkyLight;      // light of the whole sky on a level surface, over pi
varying vec3 vWorld;
varying vec3 vView;

${t.bicubic?Bo:Vo}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
// The layout map, read smoothly. A cell of it is many pixels wide in the picture, and read
// straight (each value a blend of its four cells) its cells show as blocks with creased edges
// wherever something is cut off at a level of it, as the water's edge is. This is the smooth
// curve through the same cells, from four blended lookups.
vec4 wzLayout(vec2 uv) {
  vec2 size = vec2(textureSize(tLayout, 0));
  vec2 x = uv * size - 0.5;
  vec2 f = fract(x);
  vec2 i = x - f;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / g0) / size;
  vec2 b = (i + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * texture2D(tLayout, a) + g1.x * texture2D(tLayout, vec2(b.x, a.y))) +
    g1.y * (g0.x * texture2D(tLayout, vec2(a.x, b.y)) + g1.x * texture2D(tLayout, b));
}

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
  col = kdHazeSky(col, d);
  float veil = max(1.0 - d.y / uVeil.y, 0.0);
  vec3 veilLight = kdHazeSky(uVeilColor, d);
  col = mix(col, veilLight, uVeil.x * veil * veil);
  // What mirrors the very lowest of it is water far off, seen through that same haze: it shows the
  // haze and none of the shapes of the clouds.
  col = mix(col, veilLight, 0.4 * (1.0 - smoothstep(0.015, 0.045, d.y)));
  // Water this shallow gives the sky back a little dimmer and warmer than it is.
  // Sand that is only damp is a rough mirror: what it gives back is drawn from much more of the
  // sky than the strip low over the horizon, so it has that strip's brightness and less of its
  // color. Left as it is, the yellow of the glow on mauve sand comes out green.
  col = mix(col, dot(col, vec3(0.3, 0.55, 0.15)) * vec3(1.2, 0.87, 0.93), wzSatin);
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
  vec2 luv = vec2(g.x / fwd * (0.5 / ${Wo.toFixed(3)}) + 0.5, uCam0.y / fwd / ${_o.toFixed(4)});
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
  vec4 lay = wzLayout(clamp(luv, 0.002, 0.998));
  float wet = mix(uWater.w, lay.r, inMap);
  float glitter = lay.g * inMap;
  // Far off the flat is bars of sand between long pools, which seen this low are thin strips of
  // water stacked over each other, each a few pixels high. They are laid out in the map's own
  // space (to the side over forward, eye height over forward), where a strip keeps its size in the
  // picture, and lie fixed on the ground all the same.
  vec2 fuv = vec2(g.x / fwd, uCam0.y / fwd);
  float farK = 1.0 - smoothstep(0.01, 0.028, fuv.y);
  vec4 Hf = texture2D(tHummock, fuv * vec2(0.8, 75.0) + 0.17);
  wet = mix(wet, clamp(wet + uFar.x, 0.0, 0.45) * mix(1.0, smoothstep(0.3, 0.7, Hf.b), uFar.y), farK);
  // The creek: one narrow channel that runs in from the left, where the photo has it. The map's
  // blur would smear it over the sand beside it, so it is drawn as a line, and the sand along it
  // is wet but not under water.
  float creekQ = fuv.x < -0.4686 ? mix(0.0612, 0.0904, (fuv.x + 0.4686) / -0.2358) : mix(0.0612, 0.0451, (fuv.x + 0.4686) / 0.3073);
  creekQ += (slow.b - 0.5) * 0.002 + fuv.y * (0.02 * sin(fuv.x * 43.0) + 0.012 * sin(fuv.x * 101.0 + 1.3));
  float creekWide = 0.024 * (0.3 + 1.4 * smoothstep(0.15, 0.85, Hm.b)) * (0.3 + 0.7 * smoothstep(-0.22, -0.6, fuv.x));
  float creekOff = abs(fuv.y - creekQ) / (creekWide * fuv.y);
  float creekEnd = smoothstep(-0.17, -0.23, fuv.x);
  // What the map holds of the creek is a smear beside it: only the line counts.
  float creekFar = abs(fuv.y - creekQ) / (0.036 * fuv.y);
  wet = min(wet, mix(0.3, 1.0, max(smoothstep(2.0, 9.0, creekFar), 1.0 - creekEnd)));
  // Its banks are as wet as it is, and dry out upward and downward as the pool's do.
  wet = max(wet, 0.6 * 0.98 * (1.0 - smoothstep(0.3, 4.5, creekFar)) * creekEnd);
  wet = max(wet, (1.0 - smoothstep(0.3, 1.0, creekOff)) * creekEnd * 0.585);


  // Marks are strongest on sand that drains last, and fade under standing water and on the high banks.
  float markAmt = (0.35 + 0.65 * smoothstep(0.08, 0.45, wet)) * (1.0 - 0.85 * smoothstep(0.6, 0.8, wet)) * (0.55 + 0.9 * slow.b);
  float hR = uRipple.y * markAmt;
  // Casts and shells lie on drained sand, thickest in patches.
  float castAmt = uLumps.w * (1.0 - 0.6 * smoothstep(0.22, 0.42, wet)) * (1.0 - smoothstep(0.5, 0.6, wet)) * (0.6 + 0.4 * smoothstep(0.2, 0.55, 1.0 - slow.b)) * (1.0 - smoothstep(4.6, 7.0, fwd));
  float hL = uLumps.y * castAmt;
  vec2 sA = (A.rg * 2.0 - 1.0) * (${ge.ripple.k.toFixed(1)} * hR / uRipple.x);
  vec2 sB = (B.rg * 2.0 - 1.0) * (${ge.lumps.k.toFixed(1)} * hL / 2.4);
  float varA = max(A.a - dot(A.rg * 2.0 - 1.0, A.rg * 2.0 - 1.0), 0.0) * pow(${ge.ripple.k.toFixed(1)} * hR / uRipple.x, 2.0);
  float varB = max(B.a - dot(B.rg * 2.0 - 1.0, B.rg * 2.0 - 1.0), 0.0) * pow(${ge.lumps.k.toFixed(1)} * hL / 2.4, 2.0);
  // The swells stand out most where the sand is neither bank nor pool: there their hollows are puddles.
  float hH = uHummock.y * (0.5 + 0.5 * smoothstep(0.05, 0.4, wet));
  vec2 sH = (Hm.rg * 2.0 - 1.0) * (${ge.hummock.k.toFixed(1)} * hH / uHummock.x);
  float hD = uFilm.z * (0.5 + 0.5 * slow.a * 4.0);
  vec2 sd = (Hd.rg * 2.0 - 1.0) * (${ge.hummock.k.toFixed(1)} * hD / dimpleSize);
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
  // Trodden sand: hollows and scuffs pressed in by a day of walkers, with the sand they threw up
  // between them. Their height, 0 the floor of a hollow and 1 the top of what stands between,
  // says where a film of water lies on wet sand and where the sand is damp.
  // Seen from this low, a hollow is a level streak: many times wider in the picture than it is
  // high (uTread.w times). So the hollows are laid out where a cell is that shape at any distance:
  // across, in meters on the ground; away, in shares of the distance. They lie fixed on the ground
  // and grow toward the eye. They come in four sizes, each half the one before, and a size counts
  // only where it is drawn a few pixels high: anything smaller than the picture's own pixels shows
  // as loose pixels, not as sand. So the nearer the sand, and the more pixels a level draws, the
  // finer its detail. Beyond where the largest can be drawn, streaks a few pixels high stand in
  // for them, laid out in the picture's own space.
  float pixel = uFleck.y; // one drawn pixel, as a slope of the line of sight
  float lf = log(fwd);
  vec4 reach = vec4(0.05, 0.025, 0.0125, 0.00625); // how long a hollow of each size is, as a share of its distance
  vec4 across = reach * (uTread.w * uCam0.y); // and how wide (m)
  vec4 high = reach * (uCam0.y / (pixel * fwd)); // how many pixels high each is drawn
  // The finest that can be drawn carries the picture; the larger ones under it only gather it
  // into patches.
  // (A streak of the picture is about two of its cells high, so a layer counts from where a cell
  // is most of a pixel.)
  vec4 can = smoothstep(0.4, 0.8, high);
  vec4 wS = can * (1.0 - 0.92 * vec4(can.yzw, 0.0));
  float wF = 1.0 - can.x;
  // The streak picture holds 16 cells across and 128 up.
  float S0 = texture2D(tStreak, vec2(g.x / (across.x * 16.0), lf / (reach.x * 128.0)) + 0.21).b;
  float S1 = texture2D(tStreak, vec2(g.x / (across.y * 16.0) + 0.37, lf / (reach.y * 128.0) + 0.61)).b;
  float S2 = texture2D(tStreak, vec2(g.x / (across.z * 16.0) + 0.83, lf / (reach.z * 128.0) + 0.19)).b;
  float S3 = texture2D(tStreak, vec2(g.x / (across.w * 16.0) + 0.11, lf / (reach.w * 128.0) + 0.47)).b;
  float SF = texture2D(tStreak, fuv / (vec2(uTread.w * 16.0, 128.0) * pixel) + 0.43).b;
  float wAll = wS.x + wS.y + wS.z + wS.w + wF;
  float treadH = (wS.x * S0 + wS.y * S1 + wS.z * S2 + wS.w * S3 + wF * SF) / wAll;
  // Layers added lie mostly near the middle: spread them evenly again, as many under any level as it says.
  treadH = clamp((treadH - 0.5) * 1.15 * wAll / sqrt(dot(wS, wS) + wF * wF) + 0.5, 0.0, 1.0);
  // Close by the footprints also shape the sand, for the low light to model. Standing water has
  // smoothed them away.
  float treadSeen = 1.0 - smoothstep(0.3, 1.0, footprint / uTread.x);
  vec4 T1 = texture2D(tGrain, g / (uTread.x * 42.0) + 0.21);
  float hT = uTread.y * treadSeen * (1.0 - smoothstep(0.6 - 0.1, 0.6 + 0.02, wet));
  vec2 sT = (T1.rg * 2.0 - 1.0) * (${ge.grain.k.toFixed(1)} * hT / (uTread.x * 42.0));
  // How far the map's wetness is from the water's edge: under 0 is open water, deeper inward.
  float over = 0.6 - wet;
  // A second, finer layer of marks close by.
  float near = 1.0 - smoothstep(4.0, 14.0, dist);
  vec4 A2 = texture2D(tRipple, vec2(gr.y, -gr.x) / (uRipple.x * 0.31) + 0.53);
  float hF = uRipple.z * near * (0.4 + 0.6 * markAmt);
  sA += (A2.gr * vec2(-1.0, 1.0) * 2.0 - vec2(-1.0, 1.0)) * (${ge.ripple.k.toFixed(1)} * hF / (uRipple.x * 0.31));
  // Marks too small for this pixel to tell apart are left out: drawn anyway, lines that small beat
  // against the pixel grid, and on wet sand that shows as scales.
  sA *= 1.0 - smoothstep(0.2, 0.8, footprint / (uRipple.x / ${ge.ripple.crests.toFixed(1)}));
  // The slopes are in the pictures' own axes: turn them to the world's (x, z).
  vec2 sG = vec2(cr * sA.x + sr * sA.y, -sr * sA.x + cr * sA.y) + 0.35 * sB + sH + sD + sT; // right, forward
  vec2 slope = uAxes.zw * sG.x + uAxes.xy * sG.y;

  // Clods and casts. Seen this low, what shows of one is its side, not the ground it covers: it
  // stands a hand high and hides a stride of sand behind it. So they are laid out where a cell is as
  // wide as a clod and as long as the sand one hides (a share of its distance, which is how far it
  // reaches up the picture), and each fills its cell as it would the view. They lie fixed on the
  // ground and grow toward the eye as anything does. Two sizes, the small ones many more.
  float along = log(fwd);
  // No two are the same shape: the swells' small picture bends each out of round.
  vec2 bend = (Hd.rg - 0.5) * 0.1;
  vec4 C1 = texture2D(tLumps, vec2(g.x / (uLumps.x * 1.5), along * 0.75) + 0.13 + bend, -0.7);
  vec4 C2 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.38) + 0.57, along * 2.9 + 0.29) + bend * 1.6);
  vec4 C3 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.75) + 0.31, along * 1.5 + 0.77) - bend.yx * 1.3);
  float clodH = max(max(C1.b, C3.b), 0.7 * C2.b);
  float castSeen = max(max(smoothstep(0.09, 0.2, C1.b), smoothstep(0.09, 0.2, C3.b)), smoothstep(0.13, 0.25, C2.b));
  // Its top, toward the far side, catches the glow.
  float rim = castSeen * (1.0 - castSeen) * 4.0 * castAmt * smoothstep(0.1, 0.5, max(max(1.0 - 2.0 * C1.g, 1.0 - 2.0 * C3.g), 1.0 - 2.0 * C2.g));
  float onCast = max(castSeen * castAmt, fleck);
  // How wet the sand is. Under the water's edge it is water. Beside it the sand is as wet as the
  // water and mirrors as much, and from there it dries: the map says how much of its shine is left.
  // Wet sand is not evenly wet. Its hollows hold a film of water, which mirrors, and what stands
  // between them is sand: the share says how high the film stands in the small relief, so that
  // much of the sand is film, in the shapes of its hollows. Almost dry, only the deepest of them
  // still glint; at the water's edge only the tops stand out, which makes the shore ragged.
  float share = clamp(wet / 0.6, 0.0, 1.0);
  share *= share;
  float ph = fuv.y * 250.0 + 0.5 * slow.b + 0.25 * P.b;
  float seen = 1.0 - smoothstep(0.25, 0.5, fwidth(ph));
  float grit = (Gs.b - 0.5) * (0.5 + 0.7 * min(glitter, 1.0)) + 0.12 * sin(6.2832 * ph) * seen;
  float pooled = smoothstep(0.6 - 0.03, 0.6 + 0.015, wet + (0.5 - treadH) * 0.06 * uTread.z);
  float even = clamp(share * (1.0 + 2.0 * uWater.z * grit * (1.0 - share)), 0.0, 1.0);
  // The edge of the film is as soft as a pixel is wide in that relief: no stair steps.
  float soft = clamp(1.5 * fwidth(treadH), 0.1, 0.4);
  float film = smoothstep(-soft, soft, even * (0.75 + 0.25 * even) * (1.0 + 2.0 * soft) - soft - treadH);
  // Sand that is all but dry has no film left: a last few full hollows would be single bright
  // specks, which read as faults in the picture, not as water.
  film *= smoothstep(0.08, 0.3, even);
  float wetS = mix(even, film, uTread.z) * (1.0 - 0.9 * onCast);
  wetS = max(wetS, pooled);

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
  float patches = (slow.b - 0.5) * 0.8 + (Gr2.b - 0.5) * 0.4 + (Hm.b - 0.5) * 0.8 + (Hd.b - 0.5) * 0.4 + hollow * 0.3 + (treadH - 0.5) * 0.9 * min(uTread.y / 0.01, 1.5);
  float mottle = max(1.0 + uMottle.x * detail * patches, 0.3) * (1.0 + uMottle.y * detail * (Gr.b - 0.5));
  float shell = smoothstep(0.62, 0.85, texture2D(tLumps, g.yx / 0.71 + 0.23).b) * uMottle.z * (1.0 - 0.6 * wetS) * (1.0 - onCast);
  vec3 albedo = uSand * mix(1.0, uWave.w, dark) * mix(1.0, uLumps.z, onCast) * mottle * (1.0 + 2.0 * rim);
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
  // The floors of the trodden hollows stay damp, what stands between them dries first.
  damp *= mix(1.0, 1.0 - smoothstep(0.3, 0.75, treadH), 0.6 * uTread.z);
  // At the water's edge the film is the water's own surface: soaked sand there mirrors as fully as
  // the pool beside it, with the same ripples and the same light from below, so no shoreline shows.
  // From there the mirror fades out with height over the water, through damp, to dry.
  float soak = wetS * wetS;
  float gloss = max(uFilm.y * wetS * (0.6 + 0.4 * wetS), uDamp.x * damp);
  base = mix(base, uBed, soak);
  // The film lies level over the sand's small relief: little of its slopes shows in the mirror, and
  // its roughness is the film's own, whatever the sand under it is like.
  float sigma = mix(uDamp.y, uFilm.x, wetS);
  // The film on sand lies over its grain, which tilts every bit of it another way: no image of the
  // sky holds together in it, only its light and color. That is what tells wet sand from water,
  // which lies level. At the water's edge, where the grain drowns, the two are the same.
  vec2 slopeWet = mix(slope * 0.3 * (1.0 - wetS) + (Gs.rg - 0.5) * (${s.toFixed(2)} * uWater.x * (1.0 - share * share)), wv, pooled);
  wzSatin = 0.7 * (1.0 - wetS);
  wzClear = mix(0.45, 1.0, max(share, wetS));
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${l}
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

  col = kdHazeOver(col, vView, viewMatrix, uHaze.x - kdHazeAdded());
  // The farthest of the flat dissolves in the sea haze that stands on the horizon.
  col = mix(col, uVeilColor, uVeil.x * (0.5 * smoothstep(8.0, 60.0, fwd) + 0.5 * smoothstep(30.0, 400.0, fwd)));
  if (uHazeSky > 0.0) col = kdHazeOver(col, vView, viewMatrix, kdHazeAdded());
  gl_FragColor = vec4(col, 1.0);
}`}var Ft=`
uniform float uShoreHeight;
varying vec3 vView;
void main() {
  vec3 p = position;
  p.y *= uShoreHeight;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,At=`
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
uniform vec3 uShoreColor;
uniform vec3 uSkyLight;
varying vec3 vView;
void main() {
  vec3 col = kdApplyHaze(uShoreColor * uSkyLight, vView, viewMatrix);
  gl_FragColor = vec4(col, 1.0);
}`,Pt=`
uniform vec2 uVeil;
uniform float uVeilFar;
varying float vUp;
varying vec3 vView;
void main() {
  vec3 p = position;
  vUp = p.y;
  p.y *= uVeil.y * uVeilFar;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Wt=`
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
varying vec3 vView;
uniform vec2 uVeil;
uniform vec3 uVeilColor;
varying float vUp;
void main() {
  float veil = 1.0 - vUp;
  vec3 col = uVeilColor;
  if (uHazeSky > 0.0) col = kdHazeOver(col, vView, viewMatrix, kdHazeAdded());
  gl_FragColor = vec4(col, uVeil.x * veil * veil);
}`;var Xe={level:.04,reach:.2,filmRough:.012,filmGloss:.75,wetDark:.2,lightRelief:.59,mottle:.06,grain:0,shells:0,dimples:.002,flecks:.12,outside:.18,farWet:.5,farPools:.46,hummockSize:.8,hummockHeight:0,rippleSize:4,rippleHeight:0,rippleFine:0,rippleTurn:32,treadSize:.12,tread:.01,streak:13,puddles:.25,castSize:1.1,castHeight:.03,castDark:.28,casts:1,waveSize:1.28,waveSteep:.035,sand:[.175,.14,.132],skyLight:.43,shoreHeight:5,tint:[.86,.78,.9],bed:[.05,.043000000000000003,.043000000000000003],dampGloss:.41,dampRough:.04,veil:.5,veilHeight:200,veilColor:[.18,.125,.155],shoreColor:[.06,.045,.06]};async function Oo(t){let{THREE:e,scene:a,renderer:o,uniforms:s,params:l,CONFIG:z}=t,v=Math.PI/180,G=a.getObjectByName("sky"),h=G?G.material.uniforms:null,b=new e.Texture;b.colorSpace=e.NoColorSpace,b.minFilter=b.magFilter=e.LinearFilter,b.generateMipmaps=!1,b.wrapS=b.wrapT=e.ClampToEdgeWrapping,b.flipY=!1,t.pending.push(new Promise(S=>{let I=new Image;I.onload=()=>{b.image=I,b.needsUpdate=!0,S()},I.onerror=()=>{console.warn("Waddenzee scene: the layout map did not load"),S()},I.src=Rt}));let m=null,p="",k=o.capabilities.getMaxAnisotropy();function f(){let S=t.quality.flat,I=`${S.detail}|${Math.min(S.aniso,k)}`;I!==p&&(p=I,m&&m.dispose(),m=Ht(t,S.detail,Math.min(S.aniso,k)),d.tHummock.value=m.hummock.texture,d.tRipple.value=m.ripple.texture,d.tLumps.value=m.lumps.texture,d.tWave.value=m.wave.texture,d.tGrain.value=m.grain.texture,d.tStreak.value=m.streak.texture)}let i=z.CAMERA,u=i.yawDeg*v,d={...s,tLayout:{value:b},tHummock:{value:null},tRipple:{value:null},tLumps:{value:null},tWave:{value:null},tGrain:{value:null},tStreak:{value:null},tClouds:h?h.tClouds:{value:null},uCloudTex:h?h.uCloudTex:{value:new e.Vector3(8,8,0)},uMainVP:h?h.uMainVP:{value:new e.Matrix4},tFlock:{value:null},uFlockVP:{value:new e.Matrix4},uFlock:{value:new e.Vector2(0,1)},uCam0:{value:new e.Vector3(...i.position)},uAxes:{value:new e.Vector4(-Math.sin(u),-Math.cos(u),Math.cos(u),-Math.sin(u))},uHummock:{value:new e.Vector4},uRipple:{value:new e.Vector4},uLumps:{value:new e.Vector4},uWater:{value:new e.Vector4},uWave:{value:new e.Vector4},uSand:{value:new e.Color},uFleck:{value:new e.Vector2},uFilm:{value:new e.Vector4},uFar:{value:new e.Vector2},uMottle:{value:new e.Vector4},uTread:{value:new e.Vector4},uGlowDir:{value:new e.Vector3(0,1,0)},uBed:{value:new e.Color},uVeil:{value:new e.Vector2},uVeilFar:{value:2300},uVeilColor:{value:new e.Color},uTint:{value:new e.Color},uDamp:{value:new e.Vector2},uSkyLight:{value:new e.Color},uShoreHeight:{value:Xe.shoreHeight},uShoreColor:{value:new e.Color(...Xe.shoreColor)}},R=new Map;function y(S){let I=`${S.taps}|${S.bicubic}|${S.wind}`,Z=R.get(I);return Z||(Z=new e.ShaderMaterial({name:`waddenzee flat ${I}`,uniforms:d,vertexShader:Lt,fragmentShader:Gt(S),toneMapped:!1}),R.set(I,Z)),Z}let E=64,$=72,w=.15,c=Math.pow(i.far*.985/w,1/(E-1)),H=new Float32Array((E*$+1)*3),V=[];H.set([i.position[0],0,i.position[2]],0);for(let S=0;S<E;S++){let I=w*Math.pow(c,S);for(let Z=0;Z<$;Z++){let ue=Z/$*Math.PI*2;H.set([i.position[0]+Math.sin(ue)*I,0,i.position[2]+Math.cos(ue)*I],(1+S*$+Z)*3);let he=(Z+1)%$;if(S===0)V.push(0,1+Z,1+he);else{let re=1+(S-1)*$,ne=1+S*$;V.push(re+Z,ne+Z,ne+he,re+Z,ne+he,re+he)}}}let x=new e.BufferGeometry;x.setAttribute("position",new e.BufferAttribute(H,3)),x.setIndex(V);let W=new e.Mesh(x,y(t.quality.flat));W.name="flat",W.frustumCulled=!1,a.add(W);let j=t.rng("waddenzee shore"),Q=360,g=new Float32Array((Q+1)*2*3),Y=[],N=Array.from({length:7},(S,I)=>({f:3+I*5+Math.floor(j()*4),a:.5/(I+1.5),p:j()*6.283}));for(let S=0;S<=Q;S++){let I=S/Q*Math.PI*2,Z=.7;for(let ne of N)Z+=ne.a*Math.sin(I*ne.f+ne.p);let ue=2400+240*Math.sin(I*2+1.1),he=i.position[0]+Math.sin(I)*ue,re=i.position[2]+Math.cos(I)*ue;g.set([he,0,re,he,Math.max(.25,Z),re],S*6),S<Q&&Y.push(S*2,S*2+2,S*2+1,S*2+1,S*2+2,S*2+3)}let T=new e.BufferGeometry;T.setAttribute("position",new e.BufferAttribute(g,3)),T.setIndex(Y);let D=new e.ShaderMaterial({name:"waddenzee shore",uniforms:d,vertexShader:Ft,fragmentShader:At,side:e.DoubleSide,toneMapped:!1}),F=new e.Mesh(T,D);F.name="far shore",F.frustumCulled=!1,a.add(F);let B=96,U=new Float32Array((B+1)*2*3),M=[];for(let S=0;S<=B;S++){let I=S/B*Math.PI*2,Z=i.position[0]+Math.sin(I)*d.uVeilFar.value,ue=i.position[2]+Math.cos(I)*d.uVeilFar.value;U.set([Z,0,ue,Z,1,ue],S*6),S<B&&M.push(S*2,S*2+2,S*2+1,S*2+1,S*2+2,S*2+3)}let K=new e.BufferGeometry;K.setAttribute("position",new e.BufferAttribute(U,3)),K.setIndex(M);let ee=new e.ShaderMaterial({name:"waddenzee sea haze",uniforms:d,vertexShader:Pt,fragmentShader:Wt,side:e.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1}),oe=new e.Mesh(K,ee);oe.name="sea haze",oe.frustumCulled=!1,oe.renderOrder=5,a.add(oe);let A=S=>l.define({tab:"Terrain",...S}),ie=S=>l.define({tab:"Water",...S}),_=Xe,L=S=>l.get(S),P=()=>{d.uHummock.value.set(L("flat.hummockSize"),L("flat.hummockHeight"),0,0),d.uRipple.value.set(L("flat.rippleSize"),L("flat.rippleHeight"),L("flat.rippleFine"),L("flat.rippleTurn")*v),d.uLumps.value.set(L("flat.castSize"),L("flat.castHeight"),L("flat.castDark"),L("flat.casts")),d.uWater.value.set(L("water.level"),0,L("water.reach"),L("flat.outside")),d.uWave.value.set(L("water.waveSize"),L("water.waveSteep"),L("flat.lightRelief"),L("flat.wetDark")),d.uSand.value.setRGB(...L("flat.sand")),d.uFleck.value.x=L("flat.flecks"),d.uTread.value.set(L("flat.treadSize"),L("flat.tread"),L("flat.puddles"),L("flat.streak")),d.uFar.value.set(L("flat.farWet"),L("flat.farPools")),d.uMottle.value.set(L("flat.mottle"),L("flat.grain"),L("flat.shells"),0),d.uFilm.value.set(L("water.filmRough"),L("water.filmGloss"),L("flat.dimples"),0),d.uBed.value.setRGB(...L("water.bed")),d.uTint.value.setRGB(...L("water.tint")),d.uDamp.value.set(L("flat.dampGloss"),L("flat.dampRough")),d.uVeil.value.set(L("flat.veil"),L("flat.veilHeight")/d.uVeilFar.value),d.uVeilColor.value.setRGB(...L("flat.veilColor")),d.uShoreHeight.value=L("flat.shoreHeight"),d.uShoreColor.value.setRGB(...L("flat.shoreColor"))};return A({id:"flat.sand",group:"Sand",label:"Sand color (dry)",type:"color",value:[..._.sand],onChange:P}),A({id:"flat.skyLight",group:"Sand",label:"Sky light on the sand",min:0,max:4,step:.01,value:_.skyLight}),A({id:"flat.wetDark",group:"Sand",label:"Soaked sand against dry (1 = as light)",min:.2,max:1,step:.01,value:_.wetDark,onChange:P}),A({id:"flat.lightRelief",group:"Sand",label:"Low light models the relief",min:0,max:1,step:.01,value:_.lightRelief,onChange:P}),A({id:"flat.dampGloss",group:"Sand",label:"Shine of damp sand",min:0,max:.6,step:.01,value:_.dampGloss,onChange:P}),A({id:"flat.dampRough",group:"Sand",label:"Roughness of damp sand",min:.02,max:.35,step:.005,value:_.dampRough,onChange:P}),A({id:"flat.mottle",group:"Sand",label:"Patches of lighter and darker sand",min:0,max:1.5,step:.01,value:_.mottle,onChange:P}),A({id:"flat.grain",group:"Sand",label:"Grain",min:0,max:1.5,step:.01,value:_.grain,onChange:P}),A({id:"flat.shells",group:"Sand",label:"Bits of shell",min:0,max:1,step:.01,value:_.shells,onChange:P}),A({id:"flat.farWet",group:"Lay of the land",label:"Far off: wetter than the photo",min:-.5,max:.5,step:.01,value:_.farWet,onChange:P}),A({id:"flat.farPools",group:"Lay of the land",label:"Far off: pools and bars",min:0,max:1,step:.01,value:_.farPools,onChange:P}),A({id:"flat.dimples",group:"Lay of the land",label:"Dimples a hand wide: height",unit:"m",min:0,max:.02,step:5e-4,value:_.dimples,onChange:P}),A({id:"flat.outside",group:"Lay of the land",label:"Wetness beyond the photo",min:0,max:1,step:.01,value:_.outside,onChange:P}),A({id:"flat.hummockHeight",group:"Lay of the land",label:"Swells and puddles: height",unit:"m",min:0,max:.08,step:.001,value:_.hummockHeight,onChange:P}),A({id:"flat.hummockSize",group:"Lay of the land",label:"Swells and puddles: size",unit:"m",min:.8,max:12,step:.1,value:_.hummockSize,onChange:P}),A({id:"flat.tread",group:"Trodden sand",label:"Footprints and scuffs: depth",unit:"m",min:0,max:.06,step:.001,value:_.tread,onChange:P}),A({id:"flat.treadSize",group:"Trodden sand",label:"Footprints: width",unit:"m",min:.05,max:.4,step:.005,value:_.treadSize,onChange:P}),A({id:"flat.puddles",group:"Trodden sand",label:"Wet sand: film in the hollows, sand between (0 = an even sheen)",min:0,max:1,step:.01,value:_.puddles,onChange:P}),A({id:"flat.streak",group:"Trodden sand",label:"Streakiness: how many times wider than high a hollow is seen",min:2,max:30,step:.5,value:_.streak,onChange:P}),A({id:"flat.rippleHeight",group:"Ripple marks",label:"Height",unit:"m",min:0,max:.04,step:5e-4,value:_.rippleHeight,onChange:P}),A({id:"flat.rippleSize",group:"Ripple marks",label:"Size (18 marks)",unit:"m",min:.5,max:4,step:.02,value:_.rippleSize,onChange:P}),A({id:"flat.rippleFine",group:"Ripple marks",label:"Fine layer height",unit:"m",min:0,max:.015,step:5e-4,value:_.rippleFine,onChange:P}),A({id:"flat.rippleTurn",group:"Ripple marks",label:"Turned by",unit:"deg",min:-90,max:90,step:1,value:_.rippleTurn,onChange:P}),A({id:"flat.casts",group:"Worm casts and shells",label:"Amount",min:0,max:1,step:.01,value:_.casts,onChange:P}),A({id:"flat.castHeight",group:"Worm casts and shells",label:"Height",unit:"m",min:0,max:.08,step:.001,value:_.castHeight,onChange:P}),A({id:"flat.castSize",group:"Worm casts and shells",label:"Size (nine clods side by side)",unit:"m",min:.3,max:4,step:.02,value:_.castSize,onChange:P}),A({id:"flat.flecks",group:"Worm casts and shells",label:"Flecks far off",min:0,max:1,step:.01,value:_.flecks,onChange:P}),A({id:"flat.castDark",group:"Worm casts and shells",label:"Darkness (1 = as the sand)",min:.1,max:1,step:.01,value:_.castDark,onChange:P}),A({id:"flat.shoreHeight",group:"Far shore",label:"Height",unit:"m",min:0,max:40,step:.5,value:_.shoreHeight,onChange:P}),A({id:"flat.shoreColor",group:"Far shore",label:"Color",type:"color",value:[..._.shoreColor],onChange:P}),A({id:"flat.veil",group:"Sea haze on the horizon",label:"Thickness",min:0,max:1,step:.01,value:_.veil,onChange:P}),A({id:"flat.veilHeight",group:"Sea haze on the horizon",label:"Height",unit:"m",min:10,max:400,step:5,value:_.veilHeight,onChange:P}),A({id:"flat.veilColor",group:"Sea haze on the horizon",label:"Color",type:"color",value:[..._.veilColor],onChange:P}),ie({id:"water.tint",group:"Tide",label:"Tint of the mirror image",type:"color",value:[..._.tint],onChange:P}),ie({id:"water.bed",group:"Tide",label:"Light out of shallow water",type:"color",value:[..._.bed],onChange:P}),ie({id:"water.level",group:"Tide",label:"Wet sand: how much its grain scatters the mirror image",min:0,max:.4,step:.005,value:_.level,onChange:P}),ie({id:"water.reach",group:"Tide",label:"Wet sand: grain in its shine (0 = an even shine)",min:0,max:1.5,step:.05,value:_.reach,onChange:P}),ie({id:"water.filmGloss",group:"Tide",label:"Mirror of soaked sand (1 = as the water)",min:0,max:1,step:.01,value:_.filmGloss,onChange:P}),ie({id:"water.filmRough",group:"Tide",label:"Roughness of water and soaked sand",min:.002,max:.3,step:.005,value:_.filmRough,onChange:P}),ie({id:"water.waveSteep",group:"Wind ripples",label:"Steepness",min:0,max:.4,step:.005,value:_.waveSteep,onChange:P}),ie({id:"water.waveSize",group:"Wind ripples",label:"Size",unit:"m",min:.2,max:4,step:.02,value:_.waveSize,onChange:P}),P(),f(),{setFlock(S){d.tFlock.value=S||null,d.uFlock.value.x=S?1:0},update(){let S=Math.max(2,t.size.height*(t.quality.drawScale??1));d.uFleck.value.y=2/(t.camera.projectionMatrix.elements[5]*S);let I=s.uSkyZenith.value,Z=s.uSkyMid.value,ue=s.uSkyHorizon.value,he=s.uFillLight.value,re=s.uAmbient.value*L("flat.skyLight"),ne=s.uSunDir.value,Me=Math.hypot(ne.x,ne.z)||1;d.uGlowDir.value.set(ne.x/Me*.9903,.1392,ne.z/Me*.9903),d.uSkyLight.value.setRGB((he.r+I.r+.3*Z.r+.2*ue.r)*re,(he.g+I.g+.3*Z.g+.2*ue.g)*re,(he.b+I.b+.3*Z.b+.2*ue.b)*re)},prerender(){let S=t.camera;d.uFlockVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),d.uFlock.value.y=L("light.exposure")},setQuality(){W.material=y(t.quality.flat),f()},dispose(){a.remove(W,F,oe),K.dispose(),ee.dispose(),x.dispose(),T.dispose(),D.dispose();for(let S of R.values())S.dispose();m&&m.dispose(),b.dispose()}}}var{FRAME:Ae,CAMERA:Ce,SUN:qe,WIND:Ne,ATMOSPHERE:me,LIGHT:tt,POST:ve,QUALITY:Pe,SKY_LOOK:Io}=Oe,pe=Math.PI/180,be=["sky","flat"],Ko={sky:Je,flat:et},qo=se.REVISION,No=["low","medium","high"];function _t(t,e){let a=Pe[t];if(!a||!e)return null;let o=Math.min(e.dpr||1,2)*a.pixelRatio*(e.coarse?.75:1);return Math.min(o,2560/Math.max(e.width||1,e.height||1,1),4)}async function Uo(t){let e=t.renderer;if(!e||!e.isWebGLRenderer)throw new Error("Waddenzee scene: the host's three.js renderer is needed");let a=t.yieldFrame||(()=>new Promise(r=>setTimeout(r,0))),o=t.onProgress||(()=>{}),s=t.cancelled||(()=>!1),l=Pe[t.quality]?t.quality:"medium",z=t.samples,v=()=>{z!=null&&(w.quality.msaa=z>1?Math.min(4,Math.round(z)):0)},G=null,h=null;ct(St);let b=ht(),m=b.uniforms,p=mt();for(let r of t.settings||[])p.define(r);let k={taken:!1,color:new se.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:se.NoToneMapping,target:null};function f(){k.taken||(k.taken=!0,k.autoClear=e.autoClear,e.getClearColor(k.color),k.alpha=e.getClearAlpha(),k.autoReset=e.info.autoReset,k.toneMapping=e.toneMapping,k.target=e.getRenderTarget(),e.autoClear=!0,e.setClearColor(0,1),e.info.autoReset=!1,e.toneMapping=se.NoToneMapping)}function i(){k.taken&&(k.taken=!1,e.autoClear=k.autoClear,e.setClearColor(k.color,k.alpha),e.info.autoReset=k.autoReset,e.toneMapping=k.toneMapping,e.setRenderTarget(k.target))}f();let u=new se.Scene,d=null,R=r=>{let C=te=>{if(te!==d){r(te);for(let de of te.children)C(de)}};C(u)},y=new se.PerspectiveCamera(Ce.fovY,Ae.aspect,Ce.near,Ce.far);y.rotation.order="YXZ";let E=bt(e,p,{skyMask:!0,redLimit:"light.redLimit"}),$=[],w={THREE:se,CONFIG:Oe,renderer:e,scene:u,camera:y,params:p,shared:b,uniforms:m,options:{},isShot:!1,embedded:!0,pass:"main",quality:{...Pe[l]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},rng:ft,pending:$,passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){w.accumEpoch++,w.accumFrame=0}};v(),jo(w);for(let r of p.list())r.onChange&&r.tab!=="Birds"&&r.type!=="button"&&r.onChange(r.value);let c=!1;w.leveling=()=>c,w.showQuality=(r,C)=>{p.setDefault(r,C);let te=c;c=!0,p.set(r,C),c=te};let H=t.view||{},V=r=>r&&r.width>0&&r.height>0?{w:Math.round(r.width),h:Math.round(r.height)}:null,x={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:V(H.out)},W=null;function j(r){let C=_t(l,{width:x.cssW,height:x.cssH,dpr:x.dpr,coarse:t.coarse}),te=Math.min(C,x.most),de=Math.max(2,Math.round(x.cssW*te)),ce=Math.max(2,Math.round(x.cssH*te)),we=x.out?Math.max(de,x.out.w):de,n=x.out?Math.max(ce,x.out.h):ce;if(!r&&de===w.size.width&&ce===w.size.height&&E.sceneTarget){E.setShare(x.share),W&&(W.width!==we||W.height!==n)&&W.setSize(we,n);return}w.size.width=de,w.size.height=ce,E.setSize(de,ce,w.quality.msaa,w.quality.drawScale),E.setShare(x.share),W?W.setSize(we,n):(W=new se.WebGLRenderTarget(we,n,{type:se.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:se.LinearFilter,magFilter:se.LinearFilter,generateMipmaps:!1}),W.texture.name="waddenzee output"),y.aspect=x.cssW/x.cssH;for(let O of be)w.modules[O]?.resize?.(de,ce);w.invalidate()}let Q=r=>y.aspect>Ae.aspect?2*Math.atan(Math.tan(r*pe/2)*Ae.aspect/y.aspect)/pe:r;function g(){y.position.set(p.get("cam.x"),p.get("cam.y"),p.get("cam.z")),y.rotation.set(p.get("cam.pitch")*pe,p.get("cam.yaw")*pe,0);let r=p.get("cam.fov"),C=r;y.aspect>Ae.aspect&&(C=2*Math.atan(Math.tan(r*pe/2)*Ae.aspect/y.aspect)/pe),y.fov!==C&&(y.fov=C),y.updateProjectionMatrix(),y.updateMatrixWorld(!0)}function Y(){for(let[r,C]of Object.entries(Io))p.has(r)&&(p.setDefault(r,C),p.set(r,C))}let N=!1;function T(){if(!N){N=!0,h&&(h.textContent="",h.classList.remove("kd-root"),G=h=null),f();for(let r of be)w.modules[r]?.dispose?.();d&&u.remove(d),d=null,R(r=>{if(r.geometry&&r.geometry.dispose(),r.material)for(let C of Array.isArray(r.material)?r.material:[r.material])C&&C.dispose()}),E.dispose(),W&&W.dispose(),f(),i()}}t.onTeardown&&t.onTeardown(T);let D=async()=>{if(i(),await a(),N||s())throw new Error("Waddenzee scene: the build was called off");f()},F=new Set;function B(){try{e.setRenderTarget(E.sceneTarget);for(let r of e.compile(u,y))F.add(r);for(let{root:r,camera:C,mesh:te,materials:de,compile:ce}of[...w.passes.splice(0),...E.passes()]){if(ce){ce();continue}let we=te.material;for(let n of de)F.has(n)||(te.material=n,e.compile(r,C),F.add(n));te.material=we}}catch(r){console.warn("Waddenzee scene: shaders are built by the first frame instead",r)}e.setRenderTarget(null)}async function U(){let r=new Set(F);for(;;){for(let C of r)(e.properties.get(C).currentProgram?.isReady()??!0)&&r.delete(C);if(!r.size)return;await D()}}try{j(!0),g();let r=0;o(r,be.length+1),B();for(let C of be)await D(),w.modules[C]=await Ko[C].create(w)||{},C==="sky"&&Y(),B(),o(++r,be.length+1)}catch(r){throw T(),r}let M=()=>{c||(w.quality.drawScale=p.get("quality.temporal")?p.get("quality.drawScale"):null,f(),j(!0),i())};p.on("quality.temporal",M),p.on("quality.drawScale",M),p.onAny(r=>{r.startsWith("birds.")||(w.invalidate(),r.startsWith("cam.")||w.lookEpoch++,(r.startsWith("light.sun")||r.startsWith("sky.")||r==="light.ambient")&&(w.envDirty=!0))});let K={0:"off",2:"2x",4:"4x"};function ee(r,C){if(!Pe[r])return!1;C&&C.samples!==void 0&&(z=C.samples),l=r,Object.assign(w.quality,Pe[r]),v(),w.showQuality("quality.pixelRatio",w.quality.pixelRatio),w.showQuality("quality.msaa",K[w.quality.msaa]||"off"),w.showQuality("quality.temporal",w.quality.drawScale!==null),w.quality.drawScale!==null&&w.showQuality("quality.drawScale",w.quality.drawScale),f();for(let te of be)w.modules[te]?.setQuality?.(w.quality);return j(!0),!0}let oe=kt(w),A=new se.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ie=new se.Matrix4,_=-1,L=-1,P=0,S=0,I={calls:0,triangles:0};function Z(r,C,te=!1){w.time=C,m.uTime.value=C,g(),y.updateMatrixWorld();let de=!A.equals(y.matrixWorld)||!ie.equals(y.projectionMatrix),ce=_===w.accumEpoch&&!de,we=Math.abs(C-P)>.5?0:L!==w.lookEpoch?3:void 0;L=w.lookEpoch,m.uMoved.value.set(P,w.size.width),P=C,A.copy(y.matrixWorld),ie.copy(y.projectionMatrix),_=w.accumEpoch,e.info.reset();for(let n of be)w.modules[n]?.update?.(r,C);for(let n of be)w.modules[n]?.prerender?.(w);E.render(u,y,{grainSeed:w.frame%97,bloom:w.quality.bloom,keepBloom:ce&&(w.frame&1)===0,moved:de,restart:we,gathering:m.uGather,rotors:[],output:W,hold:te}),I.calls=e.info.render.calls,I.triangles=e.info.render.triangles,w.frame++,w.accumFrame++}try{if(i(),await Promise.all($),N||s())throw new Error("Waddenzee scene: the build was called off");f(),await U(),await D(),Z(0,0),o(be.length+1,be.length+1),i()}catch(r){throw T(),r}let ue=()=>{let r=m.uSunDir.value,C=r.clone().transformDirection(y.matrixWorldInverse);return{sunDir:[r.x,r.y,r.z],sunView:[C.x,C.y,C.z],sun:[m.uSunColor.value.r,m.uSunColor.value.g,m.uSunColor.value.b],ambient:m.uAmbient.value,haze:m.uHaze.value.x,glare:p.has("light.glare")?p.get("light.glare"):ve.glare}};g(),y.updateMatrixWorld();let he=ue(),re={fov:Te.fovY,matrixWorld:y.matrixWorld.clone()},ne=new se.Matrix4;return{ctx:w,params:p,get quality(){return l},setQuality(r){if(N)return!1;let C=ee(r);return i(),C},resize(r,C,te,de,ce){N||!(r>0&&C>0)||(x.cssW=r,x.cssH=C,x.dpr=te||1,x.most=de>0?de:1/0,x.out=V(ce),f(),j(!1),i())},setShare(r){r=Math.round(Math.min(1,Math.max(.5,r))*100)/100,r!==x.share&&(x.share=r,E.setShare(r))},get share(){return x.share},setFlock(r){w.modules.flat.setFlock(r)},world(r){if(N)return;let C=Math.min(.1,Math.max(0,r||0));S+=C,f(),Z(C,S,!0),i()},veil(){if(N||!E.held)return null;f();let r=E.veil();return i(),r},finish(r){N||!E.held||(f(),e.info.reset(),E.finish(r||null),I.calls+=e.info.render.calls,I.triangles+=e.info.render.triangles,i())},closeUp(r,C){if(N)return null;f();try{return oe.draw(y,r,C)}finally{i()}},hdr:{get texture(){return E.held?E.held.picture:null},get width(){return w.size.width},get height(){return w.size.height}},depth:{get texture(){let r=E.sceneTarget&&E.sceneTarget.depthTexture;return r||null},get width(){return E.sceneTarget?E.sceneTarget.width:0},get height(){return E.sceneTarget?E.sceneTarget.height:0},near:Te.near,far:Te.far},get light(){return{...ue(),was:he}},adopt(r){N||(d&&d!==r&&u.remove(d),d=r||null,d&&u.add(d))},get built(){return{camera:re.matrixWorld.elements.slice()}},get lens(){let r=1/Math.tan(Q(re.fov)*pe/2);return{x:r/y.aspect,y:r}},get cameraMoved(){y.updateMatrixWorld();let r=Math.tan(re.fov*pe/2)/Math.tan(p.get("cam.fov")*pe/2);ne.copy(y.matrixWorldInverse).multiply(re.matrixWorld);let C=Math.abs(r-1)<1e-6;for(let te=0;C&&te<16;te++)C=Math.abs(ne.elements[te]-(te%5===0?1:0))<1e-6;return C?null:{view:ne.elements.slice(),zoom:r}},frame(r){if(N)return;let C=Math.min(.1,Math.max(0,r||0));S+=C,f(),Z(C,S),i()},output:{get texture(){return W.texture},get width(){return W.width},get height(){return W.height}},glare:{get texture(){return E.bloomTexture?E.bloomTexture:null},get keep(){return 1-p.get("light.glare")*2.3},get exposure(){return p.get("light.exposure")}},get grade(){return{exposure:p.get("light.exposure"),contrast:p.get("light.contrast"),saturation:p.get("light.saturation"),redLimit:p.get("light.redLimit")}},setting(r,C){return C!==void 0&&p.set(r,C),p.get(r)},panel(r){if(N||!r)return null;if(!G){if(!document.getElementById("kd-panel-css")){let C=document.createElement("style");C.id="kd-panel-css",C.textContent=vt,document.head.appendChild(C)}r.classList.add("kd-root"),h=r,G=gt(r,p,{open:!1})}return G},stats(){return{time:S,calls:I.calls,triangles:I.triangles,size:{...w.size},quality:l,share:x.share,programs:e.info.programs?.length??0}},dispose:T}}function jo(t){let{params:e,uniforms:a}=t,o=h=>e.define(h),s=h=>[h[0],h[1],h[2]];o({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:s(me.zenith),scale:.5,onChange:h=>a.uSkyZenith.value.setRGB(...h)}),o({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:s(me.mid),scale:1.5,onChange:h=>a.uSkyMid.value.setRGB(...h)}),o({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:s(me.horizon),scale:3,onChange:h=>a.uSkyHorizon.value.setRGB(...h)}),o({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:s(me.glow),scale:4,onChange:h=>a.uGlowColor.value.setRGB(...h).multiplyScalar(e.get("sky.glow"))}),o({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:me.glowStrength,onChange:h=>a.uGlowColor.value.setRGB(...e.get("sky.glowColor")).multiplyScalar(h)}),o({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:me.glowWidthDeg,onChange:h=>a.uGlowShape.value.x=h*pe}),o({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:me.glowHeightDeg,onChange:h=>a.uGlowShape.value.y=Math.sin(h*pe)});let l=()=>ut(a,me.hazeDensity*e.get("sky.hazeDensity"),e.get("sky.hazeHeight"),me.hazeDensity*me.haze);o({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:me.haze,show:h=>dt(me.hazeDensity*h),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:l}),o({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:me.hazeHeight,onChange:l}),o({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:s(me.hazeTint),onChange:h=>a.uHazeTint.value.setRGB(...h)});let z=()=>{let h=e.get("light.sunHeight");a.uSunDir.value.set(...Ye(e.get("light.sunDirection"),h));let b=e.get("light.sunColor");a.uSunColor.value.setRGB(b[0],b[1],b[2]).multiplyScalar(e.get("light.sunIntensity"))};o({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:qe.elevationDeg,onChange:z}),o({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:qe.azimuthDeg,onChange:z}),o({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:s(qe.color),onChange:z}),o({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:qe.intensity,onChange:z}),o({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:tt.ambient,onChange:h=>(a.uAmbient.value=h,t.scene.environmentIntensity=h)});let v=()=>{let h=e.get("light.fillColor"),b=e.get("light.fill");a.uFillLight.value.setRGB(h[0]*b,h[1]*b,h[2]*b)};o({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:tt.fill,onChange:v}),o({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:s(tt.fillColor),onChange:v}),v(),o({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:ve.exposure}),o({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:ve.contrast}),o({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:ve.saturation}),o({id:"light.redLimit",tab:"Lighting",group:"Final image",label:"Red limit (1 = none, lower = less red)",min:0,max:1,step:.01,value:ve.redLimit}),o({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:ve.bloom}),o({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:ve.bloomThreshold}),o({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:ve.glare}),o({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:ve.softness}),o({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:ve.smoothing}),o({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:ve.vignette}),o({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:ve.grain}),o({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:ve.grainColor}),z();let G=Math.atan2(Ne.dir[0],Ne.dir[1])/pe;o({id:"wind.strength",tab:"Water",order:50,group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:Ne.speed,onChange:h=>a.uWindSpeed.value=h}),o({id:"wind.direction",tab:"Water",order:50,group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(G),onChange:h=>a.uWindDir.value.set(Math.sin(h*pe),Math.cos(h*pe))}),o({id:"wind.gusts",tab:"Water",order:50,group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:Ne.gust,onChange:h=>a.uWindGust.value.x=h}),o({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Ce.position[0]}),o({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:.3,max:40,step:.05,value:Ce.position[1]}),o({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Ce.position[2]}),o({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Ce.yawDeg}),o({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Ce.pitchDeg}),o({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Ce.fovY}),o({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:t.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),o({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:t.quality.pixelRatio,hidden:!0}),o({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),o({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:t.quality.drawScale!==null}),o({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.quality.drawScale??.7})}return Nt(Yo);})();
