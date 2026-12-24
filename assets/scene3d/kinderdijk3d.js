var KinderdijkScene=(()=>{var Fs=Object.create;var Bo=Object.defineProperty;var Ps=Object.getOwnPropertyDescriptor;var _s=Object.getOwnPropertyNames;var Bs=Object.getPrototypeOf,Gs=Object.prototype.hasOwnProperty;var Hs=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},Qt=(e,t)=>{for(var o in t)Bo(e,o,{get:t[o],enumerable:!0})},$a=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _s(t))!Gs.call(e,a)&&a!==o&&Bo(e,a,{get:()=>t[a],enumerable:!(n=Ps(t,a))||n.enumerable});return e};var Kt=(e,t,o)=>(o=e!=null?Fs(Bs(e)):{},$a(t||!e||!e.__esModule?Bo(o,"default",{value:e,enumerable:!0}):o,e)),Ns=e=>$a(Bo({},"__esModule",{value:!0}),e);var Nt=Hs((Li,Ya)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");Ya.exports=THREE});var Ri={};Qt(Ri,{QUALITY_NAMES:()=>Ti,REVISION:()=>Si,create:()=>Ci,pictureScale:()=>zs});var Ne=Kt(Nt());var Go={};Qt(Go,{ATMOSPHERE:()=>Pt,CAMERA:()=>Jt,FRAME:()=>Is,LANDMARKS:()=>Ks,LAYOUT:()=>At,LEVELS:()=>It,LIGHT:()=>Os,MILLS:()=>Ws,MILL_HUB_OFFSET:()=>la,MILL_SHAFT_TILT_DEG:()=>Xa,POST:()=>qs,QUALITY:()=>Us,SEED:()=>ca,SUN:()=>io,WIND:()=>jt,cameraForward:()=>Vs,millFrame:()=>js,sunDirection:()=>mo});var Is={width:2752,height:1536,aspect:1.7916666666666667},Jt={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function Vs(e=Jt.yawDeg,t=Jt.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var io={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function mo(e=io.azimuthDeg,t=io.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var jt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},It={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},At={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},Xa=13,la=3.6,Ws=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Pt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60},Os={fill:.18,fillColor:[.8,.9,1]},qs={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Us={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.2,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.4,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},ca=20261222,Ks=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function js(e){let t=e.yawDeg*Math.PI/180,o=Xa*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*la,e.ground+e.hub,e.z+n[2]*la]}}var rt=Kt(Nt());var Za=Math.PI/180;function en(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new rt.Vector2(0,1)},uWindDir:{value:new rt.Vector2(jt.dir[0],jt.dir[1])},uWindSpeed:{value:jt.speed},uWindGust:{value:new rt.Vector3(jt.gust,jt.gustScale,jt.gustSpeed)},uSunDir:{value:new rt.Vector3(...mo())},uSunColor:{value:new rt.Color(...io.color).multiplyScalar(io.intensity)},uAmbient:{value:1},uFillLight:{value:new rt.Color(0,0,0)},uSkyZenith:{value:new rt.Color(...Pt.zenith)},uSkyMid:{value:new rt.Color(...Pt.mid)},uSkyHorizon:{value:new rt.Color(...Pt.horizon)},uGlowColor:{value:new rt.Color(...Pt.glow)},uGlowShape:{value:new rt.Vector2(Pt.glowWidthDeg*Za,Math.sin(Pt.glowHeightDeg*Za))},uHaze:{value:new rt.Vector2(Pt.hazeDensity,Pt.hazeHeight)},uHazeTint:{value:new rt.Color(1,1,1)},uGroundScale:{value:1}}}}var $s=`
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
`,Ys=`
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
`,Xs=`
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
`,Qa=!1;function tn(e){Qa||(Qa=!0,rt.ShaderChunk.kd_shared_pars=$s,rt.ShaderChunk.kd_wind=Ys,rt.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,rt.ShaderChunk.kd_haze=Xs)}function ua(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,i){o&&o.call(this,a,i),Object.assign(a.uniforms,on(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function on(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function an(e,t){Object.assign(e.uniforms,on(t.uniforms,e.uniforms))}function Ho(e){return e-Math.floor(e)}function No(e,t){let o=Ho(e*.1031),n=Ho(t*.1031),a=Ho(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,Ho((o+n)*a)}function Ja(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=No(o,n),c=No(o+1,n),p=No(o,n+1),f=No(o+1,n+1);return s+(c-s)*r+(p-s)*l+(s-c-p+f)*r*l}function nn(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,i=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*i)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*i)/a.uWindGust.value.y,s=Ja(r,l)*.65+Ja(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function sn(e=""){let t=ca>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,i)=>a+(i-a)*n(),n.int=(a,i)=>Math.floor(n.range(a,i+1)),n.gauss=()=>{let a=0,i=0;for(;a===0;)a=n();for(;i===0;)i=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*i)},n.pick=a=>a[Math.floor(n()*a.length)],n}var go=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function rn(){let e=new Map,t=new Map,o=new Set;function n(h){if(e.has(h.id))throw new Error(`Parameter defined twice: ${h.id}`);if(!go.includes(h.tab))throw new Error(`Unknown tab "${h.tab}" for ${h.id}`);let g={type:"range",...h};return g.default=ha(g.value),e.set(g.id,g),g.onChange&&l(g.id,g.onChange),g}function a(h){let g=e.get(h);if(!g)throw new Error(`Unknown parameter: ${h}`);return g.value}function i(h,g,b={}){let z=e.get(h);if(!z)return!1;if(z.type==="range"){if(g=Number(g),!Number.isFinite(g))return!1;b.unclamped||(g=Math.min(z.max,Math.max(z.min,g)))}return z.value=g,b.silent||r(h,g),!0}function r(h,g){let b=t.get(h);if(b)for(let z of b)z(g,h);for(let z of o)z(h,g)}function l(h,g){return t.has(h)||t.set(h,new Set),t.get(h).add(g),()=>t.get(h).delete(g)}function s(h){return o.add(h),()=>o.delete(h)}function c(h){let g=e.get(h);g&&g.type==="button"&&r(h,!0)}function p(h){for(let g of e.values())h&&g.tab!==h||g.type==="button"||g.type==="readout"||g.noReset||i(g.id,ha(g.default))}function f(h=!1){let g={};for(let b of e.values())b.type==="button"||b.type==="readout"||b.noExport||h&&JSON.stringify(b.value)===JSON.stringify(b.default)||(g[b.id]=b.value);return g}function d(h){for(let g in h)e.has(g)&&i(g,h[g])}function y(h){let g=[...e.values()].filter(b=>!h||b.tab===h);return h?g.sort((b,z)=>(b.order||0)-(z.order||0)):g}function w(h,g){let b=e.get(h);b&&(b.default=ha(g))}return{define:n,get:a,set:i,on:l,onAny:s,press:c,reset:p,exportValues:f,importValues:d,list:y,setDefault:w,has:h=>e.has(h)}}function ha(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var ln="kinderdijk.panel.v1";function Zs(){try{return JSON.parse(localStorage.getItem(ln))||{}}catch{return{}}}function Qs(e){try{localStorage.setItem(ln,JSON.stringify(e))}catch{}}function je(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Js(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function er(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function tr(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function cn(e,t,o={}){let n=Zs(),a=o.open??!1,i=go.includes(n.tab)?n.tab:go[0],r=new Map,l=je("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[je("span",{class:"kd-toggle-dot"}),je("span",{text:"Debug"})]),s=je("div",{class:"kd-tabs",role:"tablist"}),c=je("div",{class:"kd-body",role:"tabpanel"}),p=je("span",{class:"kd-status","aria-live":"polite"}),f=je("button",{type:"button",class:"kd-btn",text:"Reset tab"}),d=je("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=je("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),w=je("div",{class:"kd-footer"},[f,d,y,p]),h=je("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});h.hidden=!0;let g=je("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,c,h,w]);g.hidden=!0,e.append(l,g);let b=new Map;for(let k of go){let R=je("button",{type:"button",class:"kd-tab",role:"tab",text:k});R.addEventListener("click",()=>x(k)),b.set(k,R),s.append(R)}function z(k){a=k,g.hidden=!a,l.setAttribute("aria-expanded",String(a)),l.classList.toggle("is-open",a),a&&(S(),b.get(i).scrollIntoView({block:"nearest",inline:"center"}))}l.addEventListener("click",()=>z(!a));function x(k){i=k,n.tab=k,Qs(n),S(),b.get(k).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function S(){for(let[v,E]of b)E.classList.toggle("is-active",v===i),E.setAttribute("aria-selected",String(v===i));r.clear(),c.textContent="",h.hidden=!0;let k=t.list(i).filter(v=>!v.hidden);if(!k.length){c.append(je("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let R=null;for(let v of k)v.group&&v.group!==R&&(R=v.group,c.append(je("h3",{class:"kd-group",text:R}))),c.append(m(v))}function m(k){let R=`kd-${k.id.replace(/[^a-z0-9]/gi,"-")}`;if(k.type==="button"){let L=je("button",{type:"button",class:"kd-btn kd-btn-wide",text:k.label});return L.addEventListener("click",()=>t.press(k.id)),je("div",{class:"kd-row kd-row-button"},[L])}let v=je("label",{class:"kd-label",for:R,text:k.label});if(k.type==="readout"){let L=je("output",{class:"kd-readout",id:R});return r.set(k.id,()=>L.textContent=String(t.get(k.id))),r.get(k.id)(),je("div",{class:"kd-row"},[v,L])}if(k.type==="toggle"){let L=je("input",{type:"checkbox",id:R,class:"kd-check"});return L.addEventListener("change",()=>t.set(k.id,L.checked)),r.set(k.id,()=>L.checked=!!t.get(k.id)),r.get(k.id)(),je("div",{class:"kd-row kd-row-toggle"},[v,L])}if(k.type==="select"){let L=je("select",{id:R,class:"kd-select"});for(let H of k.options){let C=typeof H=="object"?H.value:H,M=typeof H=="object"?H.label:H;L.append(je("option",{value:C,text:M}))}return L.addEventListener("change",()=>t.set(k.id,L.value)),r.set(k.id,()=>L.value=String(t.get(k.id))),r.get(k.id)(),je("div",{class:"kd-row"},[v,L])}if(k.type==="color"){let L=je("input",{type:"color",id:R,class:"kd-color"}),H=k.scale??1;return L.addEventListener("input",()=>t.set(k.id,tr(L.value).map(C=>C*H))),r.set(k.id,()=>L.value=er(t.get(k.id).map(C=>C/H))),r.get(k.id)(),je("div",{class:"kd-row"},[v,L])}let E=je("input",{type:"range",id:R,class:"kd-range",min:k.min,max:k.max,step:k.step??.01}),F=je("output",{class:"kd-value",for:R});return E.addEventListener("input",()=>t.set(k.id,parseFloat(E.value))),r.set(k.id,()=>{let L=t.get(k.id);E.value=L,F.textContent=Js(L,k.step??.01)+(k.unit?` ${k.unit}`:"")}),r.get(k.id)(),je("div",{class:"kd-row kd-row-range"},[v,E,F])}t.onAny(k=>{let R=r.get(k);R&&R()});function T(k){p.textContent=k,clearTimeout(T.t),T.t=setTimeout(()=>p.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(i),T(`${i} reset`)}),d.addEventListener("click",()=>{t.reset(),T("All reset")}),y.addEventListener("click",async()=>{let k=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(k),T("Copied")}catch{h.hidden=!1,h.value=k,h.focus(),h.select(),T("Select and copy")}}),z(a),{setOpen:z,selectTab:x,refresh:S,get isOpen(){return a},get activeTab(){return i},setVisible(k){e.style.display=k?"":"none"}}}var un=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var Xe=Kt(Nt());var Ze=Kt(Nt()),dn=16;function hn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var ar=Array.from({length:dn},(e,t)=>[hn(t+1,2)-.5,hn(t+1,3)-.5]),nr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,sr=`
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
}`;function fn(e){let t=new Ze.ShaderMaterial({vertexShader:nr,fragmentShader:sr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new Ze.Vector3},uHub:{value:Array.from({length:5},()=>new Ze.Vector2)},uTurn:{value:Array.from({length:5},()=>new Ze.Vector4)},uFull:{value:new Ze.Vector2(1,1)},uSmall:{value:new Ze.Vector2(1,1)},uShift:{value:new Ze.Vector2},uTake:{value:new Ze.Vector4(.2,1,0,1.25)},uUnproject:{value:new Ze.Matrix4},uPastVP:{value:new Ze.Matrix4},uEye:{value:new Ze.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new Ze.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,i=0,r=0,l=new Ze.Matrix4,s=new Ze.Matrix4,c=[];function p(f){let{x:d,y}=o.uFull.value;f.forEach((w,h)=>{if(h>=o.uHub.value.length)return;let g=w.rotation.z,b=Math.atan2(Math.sin((c[h]??g)-g),Math.cos((c[h]??g)-g));c[h]=g;let z=s.multiplyMatrices(l,w.parent.matrixWorld).elements,x=(I,B)=>{let K=z[3]*I+z[7]*B+z[15];return[((z[0]*I+z[4]*B+z[12])/K*.5+.5)*d,((z[1]*I+z[5]*B+z[13])/K*.5+.5)*y]},S=x(0,0),m=x(1,0),T=x(0,1),k=m[0]-S[0],R=T[0]-S[0],v=m[1]-S[1],E=T[1]-S[1],F=k*E-R*v||1e-9,L=Math.cos(b)-1,H=Math.sin(b),C=E/F,M=-R/F,P=-v/F,A=k/F,G=L*C-H*P,V=L*M-H*A,D=H*C+L*P,_=H*M+L*A;o.uHub.value[h].set(S[0],S[1]),o.uTurn.value[h].set(k*G+R*D,k*V+R*_,v*G+E*D,v*V+E*_)})}return{uniforms:o,setSize(f,d){this.release();let y={type:Ze.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:Ze.LinearFilter,magFilter:Ze.LinearFilter,generateMipmaps:!1};n=[new Ze.WebGLRenderTarget(f,d,y),new Ze.WebGLRenderTarget(f,d,y)],o.uFull.value.set(f,d)},restart(f=0){i=Math.min(i,f)},shift(f,d,y){let w=ar[r%dn];r++,o.uShift.value.set(w[0],w[1]),o.uSmall.value.set(d,y);let h=f.projectionMatrix.elements;return h[8]-=2*w[0]/d,h[9]-=2*w[1]/y,o.uShift.value},gather(f,d,y,w,h,g=null){return o.tNow.value=f,o.tDepth.value=g,o.uSky.value=g?1:0,o.uRange.value.set(y.near,y.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(i+1)>.06?1/(i+1):0,o.uTake.value.z=w&&i>0?1:0,l.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),p(h),o.tBefore.value=d,o.uShiftBefore.value.z=w||i===0||!d?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(y.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,i++,n[a].texture},release(){for(let f of n)f.dispose();n=[],i=0},dispose(){this.release(),t.dispose()}}}var rr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ir=`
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
}`,lr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,cr=`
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
}`,ur=`
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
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
    c = clamp(c + uSharp * own * (c - 0.25 * (n.rgb + s.rgb + e.rgb + w.rgb)), vec3(0.0), most * 1.05);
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
}`;function pn(e,t,o={}){let n=new Xe.Mesh(new Xe.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new Xe.Scene;a.add(n);let i=new Xe.OrthographicCamera(-1,1,1,-1,0,1),r=(C,M)=>new Xe.ShaderMaterial({vertexShader:rr,fragmentShader:C,uniforms:M,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(ir,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(lr,{tSrc:{value:null},uTexel:{value:new Xe.Vector2}}),c=r(cr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Xe.Vector2}}),p=r(ur,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Xe.Vector2(1,1)}}),f=null,d=null,y=null,w=[],h=[],g={w:0,h:0,msaa:-1,scale:1},b=null,z={w:0,h:0},x=null,S=5,m={value:.6};function T(C,M,P,A=null){if(y=null,g.w===C&&g.h===M&&g.msaa===P&&g.scale===A)return;g={w:C,h:M,msaa:P,scale:A},H(),z={w:Math.max(2,Math.round(C*(A??1))),h:Math.max(2,Math.round(M*(A??1)))},A!==null&&(x=fn(R),x.setSize(C,M)),f=new Xe.WebGLRenderTarget(z.w,z.h,{type:Xe.HalfFloatType,samples:P,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&x?new Xe.DepthTexture(z.w,z.h):null}),f.texture.minFilter=Xe.LinearFilter,f.texture.magFilter=Xe.LinearFilter,d=x?f.clone():null,b=null;let G=Math.max(2,Math.floor(C/2)),V=Math.max(2,Math.floor(M/2));for(let D=0;D<S;D++){let _={type:Xe.HalfFloatType,depthBuffer:!1,minFilter:Xe.LinearFilter,magFilter:Xe.LinearFilter};w.push(new Xe.WebGLRenderTarget(G,V,_)),D<S-1&&h.push(new Xe.WebGLRenderTarget(G,V,_)),G=Math.max(2,Math.floor(G/2)),V=Math.max(2,Math.floor(V/2))}p.uniforms.uResolution.value.set(C,M)}function k(C){if(x){z.w=Math.max(2,Math.round(f.width*C)),z.h=Math.max(2,Math.round(f.height*C));for(let M of[f,d])M.viewport.set(0,0,z.w,z.h),M.scissor.set(0,0,z.w,z.h),M.scissorTest=C<1;b=null}}function R(C,M){n.material=C,e.setRenderTarget(M),e.render(a,i)}function v(C,M,P={}){let A=p.uniforms;A.uExposure.value=t.get("light.exposure"),A.uContrast.value=t.get("light.contrast"),A.uSaturation.value=t.get("light.saturation"),A.uVignette.value=t.get("light.vignette"),A.uGrain.value=t.get("light.grain"),A.uGrainColor.value=t.get("light.grainColor"),A.uSeed.value=P.grainSeed??0;let G=t.get("light.glare"),V=P.bloom!==!1&&(t.get("light.bloom")>0||G>0);A.uGlare.value=V?G:0,A.uHalo.value=V?1:0,A.uSoft.value=t.get("light.softness")*g.w/2752,A.uSharp.value=x?m.value:0,A.uSmooth.value=t.get("light.smoothing")*g.w/2752,x&&P.restart!==void 0&&x.restart(P.restart),x&&([f,d]=[d,f],x.shift(M,z.w,z.h),P.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(C,M);let D=f.texture;if(x&&(M.updateProjectionMatrix(),P.gathering.value=0,D=x.gather(f.texture,b,M,P.moved,P.rotors||[],f.depthTexture),b=f.texture),P.hold){E={picture:D,opts:P,bloomOn:V,glare:G},e.setRenderTarget(null);return}L(D,P,V,G,x&&f.depthTexture?1:0,0)}let E=null;function F(C){if(!E)return!1;let M=E;return E=null,L(C||M.picture,M.opts,M.bloomOn,M.glare,C?0:x&&f.depthTexture?1:0,C?1:0,M.picture),!0}function L(C,M,P,A,G,V,D=C){let _=p.uniforms;if(P&&M.keepBloom&&y)_.tBloom.value=y;else if(P){l.uniforms.tSrc.value=D,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=A,R(l,w[0]);for(let B=1;B<S;B++)s.uniforms.tSrc.value=w[B-1].texture,s.uniforms.uTexel.value.set(.5/w[B-1].width,.5/w[B-1].height),R(s,w[B]);let I=w[S-1];for(let B=S-2;B>=0;B--)c.uniforms.tSrc.value=I.texture,c.uniforms.tAdd.value=w[B].texture,c.uniforms.uTexel.value.set(1/I.width,1/I.height),R(c,h[B]),I=h[B];_.tBloom.value=I.texture,y=I.texture}else _.tBloom.value=w[0].texture,y=null;_.tScene.value=C,_.uSky.value=G,_.uHost.value=V,R(p,M.output??null),e.setRenderTarget(null)}function H(){for(let C of[f,d])C&&(C.depthTexture&&C.depthTexture.dispose(),C.dispose());d=null,x&&x.dispose(),x=null;for(let C of w)C.dispose();for(let C of h)C.dispose();w=[],h=[]}return{sharp:m,setSize:T,setShare:k,render:v,finish:F,get held(){return E},dispose:H,get temporal(){return x},get small(){return z},get sceneTarget(){return f},get bloomTexture(){return y}}}var da=[.4,.52,1.75],hr=8,mn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function fa(e,t,o,n){let a=da.length,i=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let c=a;r[2]>=hr&&r[1]-r[0]<Math.PI&&(r[0]>0?c=a+da.filter(p=>r[0]>=p).length:r[1]<0&&(c=a-da.filter(p=>-r[1]>=p).length)),i[c].push(s)}for(let s of[-1,1])for(let c=a;c>=1;c--){let p=a+s*c;if(i[p].length&&i[p].length*o<n){for(let f of i[p])i[p-s].push(f);i[p]=[]}}let l=[a];for(let s=1;s<=a;s++)l.push(a-s,a+s);return l.filter(s=>i[s].length).map(s=>Uint32Array.from(i[s]).sort())}var Io=(e,t,o)=>[mn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function pa(e,t,o,n){let a=0,i=0;if(t((b,z)=>{let x=Math.hypot(b-e.x,z-e.z)||1;a+=(b-e.x)/x,i+=(z-e.z)/x}),Math.hypot(a,i)<1e-6)return null;let r=Math.atan2(a,i),l=1/0,s=-1/0,c=1/0,p=0,f=!1;if(t((b,z,x=0)=>{let S=Math.hypot(b-e.x,z-e.z);if(S<=x*1.05+.5){f=!0;return}let m=mn(Math.atan2(b-e.x,z-e.z)-r),T=Math.asin(x/S);l=Math.min(l,m-T),s=Math.max(s,m+T),c=Math.min(c,S-x),p=Math.max(p,S+x)}),f||!(s-l<2))return null;let d=(s-l)/2,y=r+(l+s)/2,w=p/Math.cos(d),h=new Float32Array(24),g=0;for(let[b,z]of[[c,y-d],[c,y+d],[w,y-d],[w,y+d]])for(let x of[o,n])h[g++]=e.x+Math.sin(z)*b,h[g++]=x,h[g++]=e.z+Math.cos(z)*b;return h}function gn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),i=(r,l)=>{r.frustumCulled=!1;let s={mesh:r,block:l,inside:!0};return t.push(s),s};return{pieces:t,add:i,addSet(r,l){r.frustumCulled=!1;let s=l.map(c=>i(c.mesh,c.block));return o.push({whole:r,members:s}),s},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let c=l[s*4],p=l[s*4+1],f=l[s*4+2],d=l[s*4+3];a[s]=d+c,a[4+s]=d-c,a[8+s]=d+p,a[12+s]=d-p,a[16+s]=d+f}for(let s of t){let c=s.block,p=!0;if(c)for(let f=0;f<20&&p;f+=4){let d=!1;for(let y=0;y<24&&!d;y+=3)d=a[f]*c[y]+a[f+1]*c[y+1]+a[f+2]*c[y+2]+a[f+3]>0;p=d}s.inside=p,s.mesh.visible=p&&s.mesh.userData.on!==!1}for(let{whole:s,members:c}of o){let p=c.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=p&&s.userData.on!==!1,p)for(let f of c)f.mesh.visible=!1}}}}function vo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function vn(e,t,o,n,{grow:a=r=>r,reach:i=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,s=(l?l.length:r.count)/3,c=d=>l?l[d]:d;return fa(s,(d,y)=>{y[0]=1/0,y[1]=-1/0,y[2]=1/0;for(let w=0;w<3;w++){let h=c(d*3+w),[g,b]=Io(o,r.getX(h),r.getZ(h));y[0]=Math.min(y[0],g-i/Math.max(b,1)),y[1]=Math.max(y[1],g+i/Math.max(b,1)),y[2]=Math.min(y[2],b-i)}},1,n).map(d=>{let y=new e.BufferGeometry;for(let S in t.attributes)y.setAttribute(S,t.attributes[S]);let w=new Uint32Array(d.length*3);for(let S=0;S<d.length;S++)for(let m=0;m<3;m++)w[S*3+m]=c(d[S]*3+m);y.setIndex(new e.BufferAttribute(w,1));let h=1/0,g=-1/0,b=new e.Box3,z=new e.Vector3;for(let S=0;S<w.length;S++)b.expandByPoint(z.fromBufferAttribute(r,w[S])),h=Math.min(h,z.y,a(z.y)),g=Math.max(g,z.y,a(z.y));y.boundingSphere=b.getBoundingSphere(new e.Sphere);let x=pa(o,S=>{for(let m=0;m<w.length;m++)S(r.getX(w[m]),r.getZ(w[m]),i)},h-i,g+i);return{geometry:y,block:x}})}function wn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,i=(a?a.length:n.count)/3,r=s=>a?a[s]:s,l=[[],[]];for(let s=0;s<i;s++){let c=r(s*3),p=r(s*3+1),f=r(s*3+2),d=o(n.getX(c),n.getY(c),n.getZ(c),n.getX(p),n.getY(p),n.getZ(p),n.getX(f),n.getY(f),n.getZ(f));l[d?0:1].push(c,p,f)}return l.map(s=>{if(!s.length)return null;let c=new e.BufferGeometry;for(let p in t.attributes)c.setAttribute(p,t.attributes[p]);return c.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),c})}var Vo={side:2.2,up:.5},dr=.05;function yn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-Vo.up,o,o+Vo.up],i=new Map,r=[[0,0]];for(let c=0;c<8;c++)r.push([Math.cos(c*Math.PI/4)*3,Math.sin(c*Math.PI/4)*3],[Math.cos(c*Math.PI/4)*3*.5,Math.sin(c*Math.PI/4)*3*.5]);let l=(c,p)=>{let f=Math.round(c),d=Math.round(p),y=(f+32768)*65536+(d+32768),w=i.get(y);return w===void 0&&(w=r.some(([h,g])=>e.groundHeight(f+h,d+g)<dr),i.set(y,w)),w},s={lean:!0,point(c,p,f){let d=Math.max(p,0);for(let y of a){let w=y/(y+d);if(l(t+(c-t)*w,n+(f-n)*w))return!0}return!1},update(c,p){let f=c.position;return s.lean=p&&Math.hypot(f.x-t,f.z-n)<=Vo.side&&Math.abs(f.y-o)<=Vo.up,s.lean}};return s}var ht=Kt(Nt()),fr=1.5,pr=2800,xn=6,wo=6,ma=3;function bn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,i=null,r={w:0,h:0},l=0,s=0,c=!1,p=-1,f=new ht.PerspectiveCamera,d={tColor:{value:null},tDepth:{value:null},uFine:{value:new ht.Vector3},uShift:{value:null},uSmall:{value:null}},y=new ht.ShaderMaterial({name:"still parts",uniforms:d,vertexShader:`
uniform vec3 uFine;
void main() {
  // The lower part of the frame, as high as the stored picture reaches and a pixel or two more.
  gl_Position = vec4(position.x, mix(-1.0, min(1.0, 2.0 * uFine.z / uFine.y - 0.99), position.y * 0.5 + 0.5), 0.0, 1.0);
}`,fragmentShader:`
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform vec3 uFine;
uniform vec2 uShift; // of this frame, in its own pixels
uniform vec2 uSmall; // size this frame is drawn at
void main() {
  vec2 at = (gl_FragCoord.xy - uShift) / uSmall * uFine.xy;
  ivec2 p = clamp(ivec2(floor(at)), ivec2(0), ivec2(uFine.xy) - 1);
  if (float(p.y) >= uFine.z) discard;
  float depth = texelFetch(tDepth, p, 0).r;
  if (depth >= 1.0) discard; // the sky
  gl_FragDepth = depth;
  gl_FragColor = vec4(texelFetch(tColor, p, 0).rgb, 1.0);
}`,toneMapped:!1}),w=new ht.Mesh(new ht.PlaneGeometry(2,2),y);w.name="still parts",w.frustumCulled=!1,w.renderOrder=10,w.layers.set(n.MAIN_ONLY),w.visible=!1,t.add(w),o.domElement.addEventListener("webglcontextrestored",()=>l=0);function h(){a=[],e.modules.terrain?.group?.traverse(T=>T.isMesh&&a.push(T));let m=new Set;for(let T of e.modules.windmills?.rotors||[])T.traverse(k=>m.add(k));e.modules.windmills?.group?.traverse(T=>T.isMesh&&!m.has(T)&&!T.material.transparent&&a.push(T));for(let T of[e.sunLight,e.fillLight])T.layers.enable(ma)}let g=new ht.Vector3;function b(m){let T=0;m.getWorldDirection(g),g.y=0,g.normalize().multiplyScalar(5e3).add(m.position),g.y=0,T=g.project(m).y*.5+.6;for(let k of e.CONFIG.MILLS)g.set(k.x,k.ground*1.8+k.hub+7,k.z),g.clone().applyMatrix4(m.matrixWorldInverse).z<0&&(T=Math.max(T,g.project(m).y*.5+.5));return Math.min(1,Math.max(.05,T))}function z(m){let T=Math.min(fr,pr/e.size.width),k=Math.round(e.size.width*T),R=Math.round(e.size.height*T),v=Math.min(R,Math.ceil(b(m)*R/32)*32);if(!i||i.width!==k||i.height!==v||r.h!==R){x();let E=new ht.DepthTexture(k,v);i=new ht.WebGLRenderTarget(k,v,{type:ht.HalfFloatType,depthTexture:E,minFilter:ht.NearestFilter,magFilter:ht.NearestFilter,generateMipmaps:!1}),i.scissorTest=!0,r={w:k,h:R},d.tColor.value=i.texture,d.tDepth.value=E,d.uFine.value.set(k,R,v)}}function x(){i&&(i.depthTexture.dispose(),i.dispose()),i=null,c=!1}function S(m,T){f.copy(m,!1),f.layers.set(ma),f.setViewOffset(r.w,r.h,0,r.h-i.height,i.width,i.height),f.updateMatrixWorld(!0);let k=Math.floor(i.width*T/wo),R=Math.floor(i.width*(T+1)/wo);i.scissor.set(k,0,R-k,i.height);for(let E of a)E.layers.enable(ma);let v=o.autoClear;o.autoClear=!1,o.setRenderTarget(i),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=v}return{before(m,T,k){if(!T||!e.quality.still||e.isShot)return i&&x(),l=0,null;if(a||h(),l=k?l+1:0,l<xn)return c=!1,s=0,null;if(l===xn&&z(m),s>=wo&&p!==e.envEpoch&&(s=0),s<wo&&(s===0&&(p=e.envEpoch),S(m,s++),s===wo&&(c=!0)),!c)return null;d.uShift.value=T.uniforms.uShift.value,d.uSmall.value=T.uniforms.uSmall.value;let R=a.filter(v=>v.visible);for(let v of R)v.visible=!1;return w.visible=!0,()=>{for(let v of R)v.visible=!0;w.visible=!1}},get active(){return c},get target(){return i}}}function Wo(e){return e-Math.floor(e)}function Oo(e,t){let o=Wo(e*.1031),n=Wo(t*.1031),a=Wo(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,Wo((o+n)*a)}function Je(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=Oo(o,n),c=Oo(o+1,n),p=Oo(o,n+1),f=Oo(o+1,n+1);return s+(c-s)*r+(p-s)*l+(s-c-p+f)*r*l}function Be(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var qo=9e3,mr=(()=>{let e=At.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-qo],e[e.length-1]=[-qo,e[e.length-1][1]],e.push([-qo,-qo]),e})();function gr(e,t,o){let n=1/0,a=!1;for(let r=0,l=o.length-1;r<o.length;l=r++){let s=o[l][0],c=o[l][1],p=o[r][0],f=o[r][1],d=p-s,y=f-c,w=e-s,h=t-c,g=Math.min(1,Math.max(0,(w*d+h*y)/(d*d+y*y))),b=w-d*g,z=h-y*g;n=Math.min(n,b*b+z*z),c>t!=f>t&&e<(p-s)*(t-c)/(f-c)+s&&(a=!a)}let i=Math.sqrt(n);return a?i:-i}function yo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Be(0,1.2,n)+(-It.waterBed-.3)*Be(2.5,7.5,n))}function vr(e,t){return(Je(e*.2+51,t*.2+23)-.5)*4.6+(Je(e*.75+9,t*.75+64)-.5)*1.5+(Je(e*2.6+19,t*2.6+37)-.5)*.45}function Uo(e,t){let o=gr(e,t,mr)+xo(e,t)*.4;return Math.abs(o)>12?o:o+vr(e,t)*(1-Be(6,12,Math.abs(o)))}function xo(e,t){let o=Be(-9,-6,e)*(1-Be(0,2,e));return(o>0?o*((Je(t*.075+2.6,13.4)-.5)*3.2+(Je(t*.21+40.2,5.1)-.5)*1.4):0)+(Je(e*.11+3.1,t*.11+7.7)-.5)*1.6+(Je(e*.42+31,t*.42+17)-.5)*.5}function wr(e){let t=At.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Be(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=i=>t[o-1][i]+(t[o][i]-t[o-1][i])*n;return{near:a(1)+(Je(e*.17+4,21)-.5)*.5+(Je(e*.6,27)-.5)*.4+(Je(e*1.7,29)-.5)*.25,far:a(2)+(Je(e*.13+9,35)-.5)*.7+(Je(e*.5,39)-.5)*.4}}function yr(e,t){return Je(e*.42+3,t*.27)*.75+Je(e*.95+11,t*.6+8)*.25}function xr(e,t,o){let n=At.dike,a=xo(e,t),i=n.xWater+a*.35,r=i+2.1+(Je(t*.11+17,44)-.5)*.9;if(e<=i)return yo(e-i,It.dikeTop);if(e>=o)return yo(o-e,It.dikeTop);let l=It.dikeTop,s;e<r?s=l*Be(i-.3,r,e)-.06*(1-Be(i,i+.5,e)):e<=n.xCrestR?s=l:s=Math.max(l*(1-Be(n.xCrestR,Math.min(o,7.2),e)),.06*(1-Be(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Be(2.4,3.3,e)*(1-Be(3.7,5.2,e))*(.05+.17*Je(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Be(.45,.8,Je(e*1.1+31,t*.45+77))*Be(o-1.6,o-.9,e)*(1-Be(o-.6,o,e)));let c=(n.xCrestL+n.xCrestR)/2,p=(n.xCrestR-n.xCrestL)/2;s+=.14*Math.max(0,1-((e-c)/p)**2)*Be(.8,1,s/l),s-=.18*(1-Be(-1.5,.5,e))*Be(.35,.8,s);let f=kn(t),d=Math.abs(e-f.center)-f.half,y=(yr(e,t)-.5)*.32*(1-.6*Be(3.5,5,e)),w=.05*Be(0,.2,d)*(1-Be(.35,.8,d));return s+=Be(.2,.7,s)*(Be(.2,1.1,d)*(y-.04)-w)-.03*Ko(e,t),s}function kn(e){return{center:At.path.xCenter-.18*Be(24,42,-e)-.14*Be(42,60,-e)-.25*Be(75,145,-e),half:At.path.width*(.5-.09*Be(24,40,-e))}}function ga(e,t,o){return 1-Be(.35*o,o,Math.abs(-e-t))}function Ko(e,t){let o=kn(t),n=e-o.center,a=(Je(e*.4+3,t*.21)-.5)*.16+(Je(e*1.9+7,t*.4)-.5)*.18+(Je(e*3.7+2,t*.8+31)-.5)*.16,i=1-Be(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*ga(t,16.5,2.6),.6*ga(t,26,3),ga(t,35,4)),l=Be(38,46,-t)*Be(.3,.55,Je(t*.3+12,71))*.6,s=Math.max(r,l),c=1-Be(.08,.26,Math.abs(n-.1)+a);return i*(1-c*s)*(1-Be(140,165,-t))}function jo(e,t){let o=xo(e,t),n=Uo(e,t),a=yo(n,It.leftBank);n>0&&n<3.5&&(a+=.36*Be(.35,.85,Je(e*.7+81,t*.7+12))*Be(0,.45,n)*(1-Be(1.2,3.5,n))),a=Math.max(a,yo(Math.min(t-At.basinSouthShoreZ,At.dike.xWater-e)+o*.6,It.leftBank));let i=wr(t),r=e-i.far,l=yo(r,It.field,1.1+4.9*Be(98,116,-t));r>0&&r<6&&(l+=(.03+.13*Je(t*.21+15,57))*Be(0,.7,r)*(1-Be(1.2,6,r))*Be(-112,-96,t)),a=Math.max(a,l);let s=xr(e,t,i.near),c=s>a;return a=Math.max(a,s),a>.15&&!c&&(a+=(Je(e*.06+5,t*.06+9)-.5)*.12*Be(.15,.4,a)),a}function va(e,t){if(jo(e,t)<=0)return"water";let n=At.dike;return e>n.xWater-1&&e<n.xDitch+1?Ko(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=At.ditchRight.xFar-1?"field":Uo(e,t)>0?"millLand":"southShore"}var Mn=`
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
`;var br=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,kr=`
precision highp float;
uniform sampler2D tFlock;
uniform mat4 uMainVP;
uniform float uExposure;
varying vec3 vDir;
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
// Inverse of the final pass's tone curve (Narkowicz fit): the scene light that comes out as y.
vec3 uncurve(vec3 y) {
  y = clamp(y, 0.0, 0.98);
  vec3 a = 2.51 - 2.43 * y;
  vec3 b = 0.03 - 0.59 * y;
  return (-b + sqrt(b * b + 0.56 * a * y)) / (2.0 * a);
}
void main() {
  vec4 c = uMainVP * vec4(normalize(vDir), 0.0);
  if (c.w < 1e-4) discard;
  vec2 uv = c.xy / c.w * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  vec4 birds = texture2D(tFlock, uv);
  if (birds.a < 0.004) discard;
  vec3 shown = birds.rgb / birds.a;
  gl_FragColor = vec4(uncurve(toLinear(shown)) / max(uExposure, 1e-3) * birds.a, birds.a);
}`;function Sn(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:br,fragmentShader:kr,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});i.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,i);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(s){i.uniforms.tFlock.value=s||null,l.visible=!!s},update(s){l.visible&&(i.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),i.dispose()}}}var xa={};Qt(xa,{create:()=>Fr});function Mr(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,i=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(i),o[n*3+1]=r*Math.sin(i),o[n*3+2]=a}return o}function wa(e,t,o,n,a){let i=Mr(o,a),r=o/t,l=new Float32Array(t),s=new Int32Array(t),c=new Float32Array(t);for(let f=0;f<t;f++){let d=(f+.5)*r,y=Math.floor(d),w=d-y;s[f]=y%o,c[f]=w,l[f]=w*w*w*(w*(w*6-15)+10)}let p=0;for(let f=0;f<t;f++){let d=s[f],y=(d+1)%o,w=c[f],h=l[f];for(let g=0;g<t;g++){let b=s[g],z=(b+1)%o,x=c[g],S=l[g],m=(d*o+b)*o,T=(d*o+z)*o,k=(y*o+b)*o,R=(y*o+z)*o;for(let v=0;v<t;v++,p++){let E=s[v],F=(E+1)%o,L=c[v],H=l[v],C;C=(m+E)*3;let M=i[C]*L+i[C+1]*x+i[C+2]*w;C=(m+F)*3;let P=i[C]*(L-1)+i[C+1]*x+i[C+2]*w;C=(T+E)*3;let A=i[C]*L+i[C+1]*(x-1)+i[C+2]*w;C=(T+F)*3;let G=i[C]*(L-1)+i[C+1]*(x-1)+i[C+2]*w;C=(k+E)*3;let V=i[C]*L+i[C+1]*x+i[C+2]*(w-1);C=(k+F)*3;let D=i[C]*(L-1)+i[C+1]*x+i[C+2]*(w-1);C=(R+E)*3;let _=i[C]*L+i[C+1]*(x-1)+i[C+2]*(w-1);C=(R+F)*3;let I=i[C]*(L-1)+i[C+1]*(x-1)+i[C+2]*(w-1),B=M+(P-M)*H,K=A+(G-A)*H,Y=V+(D-V)*H,ne=_+(I-_)*H,Q=B+(K-B)*S,se=Y+(ne-Y)*S;e[p]+=(Q+(se-Q)*h)*n*1.55}}}}var Sr=e=>e<0?0:e>1?1:e;function Tr(e,t,o){let n=o.length,a=0,i=0;for(let s=0;s<n;s++)a+=o[s],i+=o[s]*o[s];let r=a/n,l=.15/Math.sqrt(i/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Sr(.5+(o[s]-r)*l)*255)}function Tn(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,s,c]=i[r];wa(a,t,l,.5,e),wa(a,t,s,.3,e),wa(a,t,c,.2,e),Tr(n,r,a)}return{data:n,size:t}}var ya=`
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
`;var Cn=8,Cr=32,zr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,zn=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,En=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Rr=`
#include <kd_shared_pars>
${ya}
${En}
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
}`,Er=`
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
}`,Ar=`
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
}`,Dr=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Ar}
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
}`,Lr=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?ya:""}
${En}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col = kdAtmosphere(d);
  ${e?`
  if (d.y > 0.0) {
    float j = kdIGN(floor(gl_FragCoord.xy));
    vec4 c = kdMarchClouds(vec3(0.0, 0.003, 0.0), d, j, 14);
    col = col * c.a + c.rgb;
  }`:""}
  // In the environment map the lower half is dark ground, not sky.
  col = mix(col, vec3(0.012, 0.010, 0.008), smoothstep(0.0, -0.12, d.y));
  gl_FragColor = vec4(col, 1.0);
}`;function Rn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Fr(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:i}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,c=()=>{e.envDirty=!0},p=U=>i.define({tab:"Sky",group:"Clouds",...U});p({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:U=>(l.uCloudA.value.z=(U-.5)*2,c())}),p({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:U=>(l.uCloudA.value.w=s*U,c())}),p({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:U=>(l.uCloudB.value.x=1/U,c())}),p({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:U=>l.uCloudB.value.y=U}),p({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:U=>(l.uCloudB.value.z=U,c())}),p({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:U=>(l.uCloudA.value.x=U/1e3,c())}),p({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:U=>(l.uCloudA.value.y=U/1e3,c())}),p({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:U=>(l.uCloudG.value.set(1+5*U,1+Math.min(1,U/.15),0,0),c())}),p({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:U=>(l.uCloudC.value.w=U,c())}),p({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),p({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),p({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=U=>i.define({tab:"Quality",order:20,group:"Clouds",...U});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:U=>e.leveling()||(e.quality.cloudSteps=U)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:U=>e.leveling()||(e.quality.cloudScale=U,C())});let d={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:d[e.quality.cloudCell]||d[2],options:Object.values(d),onChange:U=>e.leveling()||(e.quality.cloudCell=U===d[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:U=>e.leveling()||(e.quality.cloudEvery=U)}),p({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:U=>(l.uCloudE.value.x=U,c())}),p({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:U=>(l.uCloudD.value.w=U,c())}),p({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudE.value.y=U,c())}),p({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudE.value.z=U,c())}),p({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:U=>(l.uCloudE.value.w=U,c())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:U=>(l.uCloudB.value.w=U,c())});let y=null;if(r){let U=Tn(e.rng("cloud-noise"),64);y=new t.Data3DTexture(U.data,U.size,U.size,U.size),y.format=t.RGBAFormat,y.type=t.UnsignedByteType,y.minFilter=y.magFilter=t.LinearFilter,y.wrapS=y.wrapT=y.wrapR=t.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,l.tCloudNoise.value=y}let w=new t.PlaneGeometry(2,2),h=new t.Mesh(w,null);h.frustumCulled=!1;let g=new t.Scene;g.add(h);let b=new t.OrthographicCamera(-1,1,1,-1,0,1),z=(U,Ce)=>new t.ShaderMaterial({vertexShader:zr,fragmentShader:U,uniforms:Ce,depthTest:!1,depthWrite:!1}),x={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},S=null,m=null;r&&(S=z(Rr,{...a,...l,...x,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),m=z(Er,{...x,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let T={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},k=0,R=0,v=null,E=null,F=[null,null],L=0,H=!1;function C(){let U=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),Ce=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(U===k&&Ce===R)){k=U,R=Ce;for(let Ve of[v,E,F[0],F[1]])Ve&&Ve.dispose();v=null,E=null,F=[new t.WebGLRenderTarget(U,Ce,T),new t.WebGLRenderTarget(U,Ce,T)];for(let Ve of F)Ve.texture.wrapS=Ve.texture.wrapT=t.ClampToEdgeWrapping;H=!1,x.uBufRes.value.set(U,Ce),M.uniforms.uCloudTex.value.set(U,Ce,0)}}let M=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:zn,fragmentShader:Dr,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),P=new t.Mesh(w,M);P.frustumCulled=!1,P.renderOrder=1e3,P.name="sky",o.add(P);let A=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:zn,fragmentShader:Lr(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),G=new t.Scene,V=new t.Mesh(w,A);V.frustumCulled=!1,G.add(V);let D=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),_=new t.CubeCamera(.1,10,D),I=new t.PMREMGenerator(n),B=null,K=-10,Y=null;function ne(){let U=e.pass;e.pass="environment",_.update(n,G),e.pass=U,B=I.fromCubemap(D.texture,B),o.environment=B.texture,e.envDirty=!1,e.envEpoch++,Y=a.uTime.value}let Q=Math.PI/180,se=new t.Matrix4,ie=new t.Matrix4,be=new t.Matrix4,Ae=new t.Matrix4,xe=new t.Vector3,De=-1,ce=null,ke=0,Pe=0,Ge=0,O={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let U=0;U<16;U++){let[Ce,Ve]=O[2][U%4],[at,yt]=O[2][U>>2];O[4].push([2*Ce+at,2*Ve+yt])}function $(U){let Ce=a.uWindDir.value,Ve=a.uWindSpeed.value/3*U/1e3,at=i.get("clouds.drift")*Ve,yt=i.get("clouds.lowDrift")*Ve;l.uCloudC.value.x=Ce.x*at,l.uCloudC.value.y=Ce.y*at,l.uCloudF.value.x=Ce.x*yt,l.uCloudF.value.y=Ce.y*yt,l.uCloudC.value.z=U*.001*i.get("clouds.evolve");let pt=a.uSunDir.value,mt=Math.hypot(pt.x,pt.z)||1;l.uCloudD.value.x=pt.x/mt,l.uCloudD.value.y=pt.z/mt,l.uCloudD.value.z=1/70*(.35+.65*(a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function de(U){let Ce=U.matrixWorld.elements;x.uCamBasis.value.set(Ce[0],Ce[4],Ce[8],Ce[1],Ce[5],Ce[9],Ce[2],Ce[6],Ce[10]);let Ve=U.projectionMatrix.elements;x.uProjInv.value.set(1/Ve[0],1/Ve[5],Ve[8],Ve[9]),S.uniforms.uCamPosKm.value.setFromMatrixPosition(U.matrixWorld).multiplyScalar(.001)}function We(U,Ce){h.material=U,n.setRenderTarget(Ce),n.render(g,b)}function Ie(U,Ce,Ve,at,yt){let pt;if(U===1)v||(v=new t.WebGLRenderTarget(k,R,T)),pt=v;else{let kt=Math.ceil(k/U);E&&E.width!==kt&&(E.dispose(),E=null),E||(E=new t.WebGLRenderTarget(kt,Math.ceil(R/U),T)),pt=E}let mt=U===1?[0,0]:O[U][Ce%(U*U)],no=Rn(Ce%64+1,2),Ft=Rn(Ce%64+1,3);S.uniforms.uPixel.value.set(U,mt[0]+no,mt[1]+Ft),S.uniforms.uSeq.value=Ce*.61803398875%1,S.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),We(S,pt);let vt=F[L],Tt=F[1-L],xt=m.uniforms;xt.tMarch.value=pt.texture,xt.tHistory.value=vt.texture,xt.uMarchRes.value.set(pt.width,pt.height),xt.uPixel.value.set(U,mt[0],mt[1]),xt.uBlend.value.set(Ve,at,yt?1:0),xt.uPrevVP.value.copy(ie),We(m,Tt),L=1-L,H=!0,M.uniforms.tClouds.value=Tt.texture,M.uniforms.uCloudTex.value.z=1}function it(){let U=e.camera,Ce=a.uTime.value;C(),$(Ce);let Ve=Math.round(e.quality.cloudEvery||1);if(Ve>1&&!e.isShot&&H&&e.accumEpoch===De&&ce!==null&&Ce!==ce&&e.frame%Ve!==Ve-1)return;de(U),se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),M.uniforms.uMainVP.value.copy(se);let at=e.accumEpoch!==De||!H,yt=!be.equals(U.matrixWorld)||!Ae.equals(U.projectionMatrix)||Ce!==ce,pt=ce===null?0:Ce-ce,mt=i.get("clouds.drift")*(a.uWindSpeed.value/3)*pt/1e3;m.uniforms.uTravel.value.set(a.uWindDir.value.x*mt,a.uWindDir.value.y*mt,l.uCloudA.value.x+.72*l.uCloudA.value.y),De=e.accumEpoch,ce=Ce,be.copy(U.matrixWorld),Ae.copy(U.projectionMatrix);let no=n.getRenderTarget();if(e.isShot){if(at||yt){for(let Ft=0;Ft<Cn;Ft++)Ie(1,Ft,1/(Ft+1),1,!0);ke=Cn}}else if(!at&&!yt)ke<Cr&&(Ie(1,ke,1/(ke+5),1,!0),ke++);else{(at||Math.abs(pt)>.5)&&(Pe=0);let Ft=[1,.5,.34,.25,.12,.06][Pe]??0,vt=e.quality.cloudCell===4?4:2,Tt=Math.max(vt===4?.2:.1,1/(1+Math.floor(Pe/(vt*vt))));Ie(vt,Ge,Tt,H?Ft:1,!1),Ge++,Pe++,ke=0}ie.copy(se),n.setRenderTarget(no)}C();for(let U of i.list())U.id.startsWith("clouds.")&&U.onChange&&U.onChange(U.value);return{framesToConverge:1,update(){},prerender(){r?it():$(a.uTime.value);let U=performance.now()/1e3,Ce=a.uTime.value;if((Y===null||(e.isShot?Ce!==Y:Math.abs(Ce-Y)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||U-K>.4)){K=U;let Ve=n.getRenderTarget();ne(),n.setRenderTarget(Ve)}},resize(){C()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",d[e.quality.cloudCell]||d[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),C()},dispose(){o.remove(P),o.environment===B?.texture&&(o.environment=null),w.dispose(),M.dispose(),A.dispose(),S&&S.dispose(),m&&m.dispose(),y&&y.dispose();for(let U of[v,E,F[0],F[1],B])U&&U.dispose();D.dispose(),I.dispose()}}}var ka={};Qt(ka,{create:()=>Ur});function An(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,i=a.dike;function r(F,L){let H=Math.hypot(F,L);if(H>=2700)return .4;let C=n(F,L);if(H<=2200)return C;let M=(H-2200)/500;return C+(.4-C)*M*M*(3-2*M)}let l=.125,s=2*16384/l+1,c=new Map,p=(F,L)=>{let H=L*s+F,C=c.get(H);return C===void 0&&c.set(H,C=r(F*l-16384,L*l-16384)),C},f=F=>2*16384/l/2**F;function d(F,L,H){if(F<3)return!0;let C=f(F),M=C*l,P=L*M-16384,A=H*M-16384,G=Math.max(P,0,-(P+M)),V=Math.max(A,0,-(A+M)),D=Math.hypot(G,V);if(D>=2700)return M>Math.max(512,D*.5);if(M>Math.max(1,D*.2))return!0;let _=A>12;if(M<=Math.max(.25,D*(_?.02:.006)))return!1;if(D<130&&P<3.3&&P+M>-.4&&M>Math.max(.25,D*.03)||P<i.xDitch+1&&P+M>i.xWater-1&&M>Math.max(.5,D*.05))return!0;let I=L*C,B=H*C,K=C/4,Y=p(I,B),ne=p(I+C,B),Q=p(I,B+C),se=p(I+C,B+C),ie=p(I+C/2,B+C/2),be=0,Ae=($,de)=>be=Math.max(be,Math.abs($-de)),xe=p(I+C/2,B),De=p(I+C/2,B+C),ce=p(I,B+C/2),ke=p(I+C,B+C/2);Ae(xe,(Y+ne)/2),Ae(De,(Q+se)/2),Ae(ce,(Y+Q)/2),Ae(ke,(ne+se)/2),Ae(p(I+K,B+K),(Y+ie)/2),Ae(p(I+3*K,B+K),(ne+ie)/2),Ae(p(I+K,B+3*K),(Q+ie)/2),Ae(p(I+3*K,B+3*K),(se+ie)/2);let Pe=Math.max(.012,D*.001),Ge=Math.max(Y,ne,Q,se,ie,xe,De,ce,ke);return Math.min(Y,ne,Q,se,ie,xe,De,ce,ke)<.03&&Ge>-.03&&(Pe=Math.max(.0015,D*8e-4)),Ge<-.12&&(Pe=Math.max(.12,Pe*10)),_&&(Pe*=4),be>Pe}let y=(F,L,H)=>(F*262144+L)*262144+H,w=new Map,h=[];(function F(L,H,C){if(L<17&&d(L,H,C)){w.set(y(L,H,C),!1);for(let M=0;M<4;M++)F(L+1,H*2+(M&1),C*2+(M>>1))}else w.set(y(L,H,C),!0),h.push([L,H,C])})(0,0,0);let g=[[-1,0],[1,0],[0,-1],[0,1]],b=h.slice();for(;b.length;){let[F,L,H]=b.pop();if(w.get(y(F,L,H))!==!0)continue;let C=2**F;for(let[M,P]of g){let A=L+M,G=H+P;if(A<0||G<0||A>=C||G>=C)continue;let V=0;for(;F-V>=0&&w.get(y(F-V,A>>V,G>>V))===void 0;)V++;if(V<2)continue;let D=F-V,_=A>>V,I=G>>V;w.set(y(D,_,I),!1);for(let B=0;B<4;B++){let K=[D+1,_*2+(B&1),I*2+(B>>1)];w.set(y(...K),!0),h.push(K),b.push(K)}b.push([F,L,H])}}let z=[],x=[],S=new Map,m=(F,L,H)=>{let C=L*s+F,M=S.get(C);if(M!==void 0)return M;M=z.length/3,S.set(C,M);let P=F*l-16384,A=L*l-16384;z.push(P,p(F,L),A);let G=Math.max(.1,H*.35),V=(r(P+G,A)-r(P-G,A))/(2*G),D=(r(P,A+G)-r(P,A-G))/(2*G),_=Math.hypot(V,1,D);return x.push(-V/_,1/_,-D/_),M},T=e.mirrorNeed,k={mirrored:[],main:[],unmirrored:[]};h.sort((F,L)=>L[0]-F[0]);for(let[F,L,H]of h){if(w.get(y(F,L,H))!==!0)continue;let C=f(F),M=C*l,P=L*C,A=H*C,G=2**F,V=(Q,se)=>{let ie=L+Q,be=H+se;return ie>=0&&be>=0&&ie<G&&be<G&&w.get(y(F,ie,be))===!1},D=[m(P,A,M)];V(-1,0)&&D.push(m(P,A+C/2,M)),D.push(m(P,A+C,M)),V(0,1)&&D.push(m(P+C/2,A+C,M)),D.push(m(P+C,A+C,M)),V(1,0)&&D.push(m(P+C,A+C/2,M)),D.push(m(P+C,A,M)),V(0,-1)&&D.push(m(P+C/2,A,M));let _=m(P+C/2,A+C/2,M),I=-1/0;for(let Q of D)I=Math.max(I,z[Q*3+1]);let B=P*l-16384;if(I<-.3)continue;let K=I<-.05||B>=i.xCrestL&&B+M<=i.xCrestR,Y=K||M>6||T.point(z[_*3],z[_*3+1]*1+.5,z[_*3+2]);for(let Q=0;Q<D.length&&!Y;Q++)Y=T.point(z[D[Q]*3],z[D[Q]*3+1]+.5,z[D[Q]*3+2]);let ne=k[K?"main":Y?"mirrored":"unmirrored"];for(let Q=0;Q<D.length;Q++)ne.push(_,D[Q],D[(Q+1)%D.length])}let R=new t.Float32BufferAttribute(z,3),v=new t.Float32BufferAttribute(x,3),E=[];for(let F in k){if(!k[F].length)continue;let L=new t.BufferGeometry;L.setAttribute("position",R),L.setAttribute("normal",v),L.setIndex(new t.Uint32BufferAttribute(k[F],1)),E.push({name:F,geometry:L,mainOnly:F!=="mirrored",triangles:k[F].length/3})}return E}var _t={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Pr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,_r=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Br=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Gr=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,ba=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function Dn(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:i}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(T,k)=>new a.ShaderMaterial({vertexShader:Pr,fragmentShader:T,uniforms:k,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=[],p=[],f=null,d=null,y="",w=(T,k)=>{r.material=T,i.setRenderTarget(k),i.render(r,l)},h=T=>{let k=i.getContext();return i.setRenderTarget(T),k.checkFramebufferStatus(k.FRAMEBUFFER)===k.FRAMEBUFFER_COMPLETE};for(let T of o)t[`tNR_${T}`]={value:null},t[`uMean_${T}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(_t.x,_t.z,1/_t.w,1/_t.d)},t.uFieldEdge={value:new a.Vector2(1.5/_t.cols,1.5/_t.rows)};let g=s(_r,{tN:{value:null},tR:{value:null}}),b=s(Br,{tA:{value:null}});p.push(g,b);function z(){let T=g;for(let k of o){let R=t[`tNor_${k}`].value,v=t[`tRgh_${k}`].value,{width:E,height:F}=R.image;if(v.image.width!==E||v.image.height!==F)return!1;let L=new a.WebGLRenderTarget(E,F,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:R.anisotropy});if(c.push(L),T.uniforms.tN.value=R,T.uniforms.tR.value=v,w(T,L),!h(L))return!1;t[`tNR_${k}`].value=L.texture}return!0}function x(){let T=i.getContext(),k=b,R=i.extensions.has("EXT_color_buffer_float"),v=new a.WebGLRenderTarget(1,1,{type:R?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});c.push(v);let E=new Float32Array(4);for(let F=0;F<8&&T.getError()!==T.NO_ERROR;F++);for(let F of o){if(k.uniforms.tA.value=t[`tAlb_${F}`].value,w(k,v),!h(v)||(E.fill(-1),T.readPixels(0,0,1,1,T.RGBA,T.FLOAT,E),T.getError()!==T.NO_ERROR))return!1;for(let L=0;L<3;L++)if(!(E[L]>5e-4&&E[L]<=1.0001))return!1;t[`uMean_${F}`].value.set(Math.max(E[0],.01),Math.max(E[1],.01),Math.max(E[2],.01))}return!0}function S(){return d||(d=s(Gr(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(_t.cols,_t.rows)}}),p.push(d)),f||(f=new a.WebGLRenderTarget(_t.cols,_t.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),c.push(f)),w(d,f),h(f)?(t.tGroundFields.value=f.texture,y=String(t.uTexScale.value),!0):!1}let m=T=>{let k=i.getRenderTarget(),R=!1;try{R=T()}catch(v){console.warn("ground: a prepared texture could not be made, keeping the plain way",v)}return i.setRenderTarget(k),R};return{get loaded(){return o.every(T=>ba(t[`tAlb_${T}`].value)&&ba(t[`tNor_${T}`].value)&&ba(t[`tRgh_${T}`].value))},make(){for(let k of c)k.dispose();c.length=0,f=null,t.tGroundFields.value=null;let T=m(()=>z()&&x());for(let k of o)if(!T)t[`tNR_${k}`].value=null;else for(let R of["tNor","tRgh"])t[`${R}_${k}`].value.dispose();if(!T)for(let k of c.splice(0))k.dispose();return{packed:T,fields:m(S)}},refresh(){f&&t.tGroundFields.value&&y!==String(t.uTexScale.value)&&m(S)},dispose(){for(let T of c)T.dispose();for(let T of p)T.dispose();r.geometry.dispose()}}}var $o={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function Ln(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},i=[];for(let d in $o){let y=$o[d],w=(h,g)=>{let b=e.loadTexture(`${d}_${h}.webp`,{srgb:g});return i.push(b),{value:b}};a[`tAlb_${d}`]=w("albedo",!0),a[`tNor_${d}`]=w("normal",!1),a[`tRgh_${d}`]=w("rough",!1),a[`uGain_${d}`]={value:new t.Vector4(...y.target,y.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=d=>{Object.assign(d.uniforms,a),e.addSharedUniforms(d),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Hr}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
        ${Nr}`).replace("#include <map_fragment>",Ir).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let l=Dn(e,{uniforms:a,names:Object.keys($o),fieldsGlsl:Fn}),s=null,c=!0,p=()=>{let d={};s?.packed&&c&&(d.KD_PACKED=1),s?.fields&&c&&(d.KD_FIELDS=1),JSON.stringify(d)!==JSON.stringify(r.defines||{})&&(r.defines=d,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:i,SETS:$o,prepare(){if(!s){if(!l.loaded)return;s=l.make(),p()}l.refresh()},usePrepared(d){c=!!d,p()},get prepared(){return{packed:!!(s?.packed&&c),fields:!!(s?.fields&&c)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),l.dispose()}}}var Hr=`
// The tussocks on the far bank of the canal stand as flat-topped steps. Some are worn down and some stand
// higher, so the bank's top line is uneven.
float kLipZone = uBankLip * (1.0 - smoothstep(uDikeX.x - 8.0, uDikeX.x - 1.5, position.x)) * smoothstep(-34.0, -44.0, position.z);
if (kLipZone > 0.0 && position.y > 0.42) {
  float kTall = kdNoise2(position.xz * 0.6 + 7.0) * 0.6 + kdNoise2(position.xz * 1.7 + 31.0) * 0.4;
  transformed.y += kLipZone * (position.y - 0.42) * (mix(0.2, 1.5, smoothstep(0.25, 0.75, kTall)) - 1.0);
}
// Rough growth on the near bank of the right-hand ditch: clumps of uneven height that stand in front of the water.
float kRimZone = uDitchRim * smoothstep(5.8, 6.9, position.x) * (1.0 - smoothstep(8.3, 8.7, position.x))
  * smoothstep(-40.0, -52.0, position.z) * (1.0 - smoothstep(-128.0, -142.0, position.z));
vRim = 0.0;
if (kRimZone > 0.0 && position.y > 0.0) {
  float kClump = kdNoise2(vec2(position.x * 0.6 + 4.0, position.z * 0.11 + 9.0)) * 0.65 + kdNoise2(vec2(position.x * 1.1 + 14.0, position.z * 0.33 + 3.0)) * 0.35;
  float kRise = kRimZone * smoothstep(0.0, 0.05, position.y) * (0.06 + 0.36 * smoothstep(0.3, 0.75, kClump));
  transformed.y += kRise;
  vRim = min(kRise * 8.0, 1.0);
}
`,Fn=`
const mat2 kdRot1 = mat2(0.799, 0.602, -0.602, 0.799); // 37 degrees
const mat2 kdRot2 = mat2(0.292, -0.956, 0.956, 0.292); // -73 degrees

// Rotated octaves of value noise, 0..1, around 0.5.
float kdFbm(vec2 p) {
  float a = kdNoise2(p) * 0.5;
  p = kdRot1 * p * 2.13 + 17.3;
  a += kdNoise2(p) * 0.29;
  p = kdRot2 * p * 2.31 + 5.7;
  return a + kdNoise2(p) * 0.21;
}

// Hollows and humps of the dike's turf: the same formula as dikeRelief() in src/core/ground.js.
float kdRelief(vec2 p) {
  return kdNoise2(vec2(p.x * 0.42 + 3.0, p.y * 0.27)) * 0.75 + kdNoise2(vec2(p.x * 0.95 + 11.0, p.y * 0.6 + 8.0)) * 0.25;
}

// 1 on the dike, between its waterline and the ditch.
float kdOnDike(float x) {
  return smoothstep(uDikeX.x - 1.5, uDikeX.x + 0.5, x) * (1.0 - smoothstep(uDikeX.w - 0.5, uDikeX.w + 1.5, x));
}

// x: mottling of a few meters, y: broad dry and green stretches, z: hollows and paler growth, longer
// along the dike, w: the dike's humps.
vec4 kdFieldsAt(vec2 p) {
  return vec4(
    kdFbm(kdRot1 * p * 0.16 + 9.0),
    kdFbm(p * 0.021 + 3.0),
    kdFbm(p * mix(vec2(0.07, 0.04), vec2(0.34, 0.1), kdOnDike(p.x)) / uTexScale + 23.0),
    kdRelief(p));
}
`,Nr=`
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
varying vec4 vGround;
varying float vRim;
uniform vec3 uGroundTint;
uniform float uTexScale, uPathVis, uWetness;
uniform float uTrackPatches, uTrackRagged, uBankLip;
uniform vec3 uPathShape;
uniform vec4 uDikeX;
uniform sampler2D tAlb_grass, tAlb_soil, tAlb_path;
uniform vec4 uGain_grass, uGain_soil, uGain_path;
// A surface's lookups, as kdSample takes them. Packed (groundPrepared.js): the normal and the roughness
// come from one texture and the mean color is a number. Plain: one texture each, and the mean is looked up.
#ifdef KD_PACKED
uniform sampler2D tNR_grass, tNR_soil, tNR_path;
uniform vec3 uMean_grass, uMean_soil, uMean_path;
#define KD_GRASS tAlb_grass, tNR_grass, uMean_grass, uGain_grass
#define KD_SOIL tAlb_soil, tNR_soil, uMean_soil, uGain_soil
#define KD_PATH tAlb_path, tNR_path, uMean_path, uGain_path
#else
uniform sampler2D tNor_grass, tRgh_grass;
uniform sampler2D tNor_soil, tRgh_soil;
uniform sampler2D tNor_path, tRgh_path;
#define KD_GRASS tAlb_grass, tNor_grass, tRgh_grass, uGain_grass
#define KD_SOIL tAlb_soil, tNor_soil, tRgh_soil, uGain_soil
#define KD_PATH tAlb_path, tNor_path, tRgh_path, uGain_path
#endif
#ifdef KD_FIELDS
uniform sampler2D tGroundFields;
uniform vec4 uFieldBox;
uniform vec2 uFieldEdge;
#endif
${Fn}

struct KdSurf { vec3 alb; vec2 bump; float rough; };

// Two rotated samples at unrelated sizes, mixed by noise, so no tile is ever seen twice.
// For lookups outside every branch (the grass, which nearly every pixel needs).
#ifdef KD_PACKED
KdSurf kdSample(sampler2D tA, sampler2D tNR, vec3 mean, vec4 gain, vec2 p, float mixN, float bump) {
#else
KdSurf kdSample(sampler2D tA, sampler2D tN, sampler2D tR, vec4 gain, vec2 p, float mixN, float bump) {
  // Divide each sample by its own average (the smallest mip), so only the detail remains.
  vec3 mean = max(textureLod(tA, vec2(0.5), 12.0).rgb, vec3(0.01));
#endif
  float k = 1.0 / (gain.w * uTexScale);
  vec2 q = vec2(p.x, -p.y);
  vec2 u1 = q * k;
  vec2 u2 = kdRot1 * q * k * 0.43 + 0.37;
  float m = smoothstep(0.3, 0.7, mixN);
  vec3 a = mix(texture2D(tA, u1).rgb, texture2D(tA, u2).rgb, m) / mean;
#ifdef KD_PACKED
  vec3 r1 = texture2D(tNR, u1).xyz;
  vec3 r2 = texture2D(tNR, u2).xyz;
#else
  vec3 r1 = vec3(texture2D(tN, u1).xy, texture2D(tR, u1).g);
  vec3 r2 = vec3(texture2D(tN, u2).xy, texture2D(tR, u2).g);
#endif
  vec2 n1 = r1.xy * 2.0 - 1.0;
  vec2 n2 = (r2.xy * 2.0 - 1.0) * kdRot1; // transpose = rotate back
  KdSurf s;
  s.alb = a * gain.rgb;
  s.bump = mix(n1, n2, m) * bump;
  s.rough = mix(r1.z, r2.z, m);
  return s;
}
// The same for a surface that is looked up inside a branch only some pixels take (soil, gravel).
// px, py: how p changes from this pixel to the next across and down (dFdx, dFdy of p, taken outside
// every branch). The lookups get their mip level from these: a plain lookup inside a branch would
// pick its mip level from garbage along the branch's edge.
#ifdef KD_PACKED
KdSurf kdSampleIn(sampler2D tA, sampler2D tNR, vec3 mean, vec4 gain, vec2 p, vec2 px, vec2 py, float mixN, float bump) {
#else
KdSurf kdSampleIn(sampler2D tA, sampler2D tN, sampler2D tR, vec4 gain, vec2 p, vec2 px, vec2 py, float mixN, float bump) {
  vec3 mean = max(textureLod(tA, vec2(0.5), 12.0).rgb, vec3(0.01));
#endif
  float k = 1.0 / (gain.w * uTexScale);
  vec2 q = vec2(p.x, -p.y);
  vec2 u1 = q * k;
  vec2 u2 = kdRot1 * q * k * 0.43 + 0.37;
  vec2 x1 = vec2(px.x, -px.y) * k;
  vec2 y1 = vec2(py.x, -py.y) * k;
  vec2 x2 = kdRot1 * x1 * 0.43;
  vec2 y2 = kdRot1 * y1 * 0.43;
  float m = smoothstep(0.3, 0.7, mixN);
  vec3 a = mix(textureGrad(tA, u1, x1, y1).rgb, textureGrad(tA, u2, x2, y2).rgb, m) / mean;
#ifdef KD_PACKED
  vec3 r1 = textureGrad(tNR, u1, x1, y1).xyz;
  vec3 r2 = textureGrad(tNR, u2, x2, y2).xyz;
#else
  vec3 r1 = vec3(textureGrad(tN, u1, x1, y1).xy, textureGrad(tR, u1, x1, y1).g);
  vec3 r2 = vec3(textureGrad(tN, u2, x2, y2).xy, textureGrad(tR, u2, x2, y2).g);
#endif
  vec2 n1 = r1.xy * 2.0 - 1.0;
  vec2 n2 = (r2.xy * 2.0 - 1.0) * kdRot1;
  KdSurf s;
  s.alb = a * gain.rgb;
  s.bump = mix(n1, n2, m) * bump;
  s.rough = mix(r1.z, r2.z, m);
  return s;
}

// 1 inside a grass patch of half length w, a meters ahead.
float kdPatch(float z, float a, float w) { return 1.0 - smoothstep(0.35 * w, w, abs(-z - a)); }

// The bare track: the same formula as track() and pathMask() in src/core/ground.js, with a finer edge.
// x: 1 on the track, y: meters from its middle, z: its half width. nibble: how far its edge is moved here.
vec3 kdTrack(vec2 p, float fine, out float nibble) {
  float a = -p.y;
  float d = p.x - uPathShape.x + 0.18 * smoothstep(24.0, 42.0, a) + 0.14 * smoothstep(42.0, 60.0, a) + 0.25 * smoothstep(75.0, 145.0, a);
  float hw = uPathShape.y * (0.5 - 0.09 * smoothstep(24.0, 40.0, a));
  nibble = (kdNoise2(vec2(p.x * 0.4 + 3.0, p.y * 0.21)) - 0.5) * 0.16 + (kdNoise2(vec2(p.x * 1.9 + 7.0, p.y * 0.4)) - 0.5) * 0.18 + (kdNoise2(vec2(p.x * 3.7 + 2.0, p.y * 0.8 + 31.0)) - 0.5) * 0.16 + fine;
  float body = 1.0 - smoothstep(hw + nibble - 0.05, hw + nibble + 0.05, abs(d));
  float near = max(max(0.5 * kdPatch(p.y, 16.5, 2.6), 0.6 * kdPatch(p.y, 26.0, 3.0)), kdPatch(p.y, 35.0, 4.0));
  float strip = smoothstep(38.0, 46.0, a) * smoothstep(0.3, 0.55, kdNoise2(vec2(p.y * 0.3 + 12.0, 71.0))) * 0.6;
  float patches = max(near, strip);
  float middle = 1.0 - smoothstep(0.08, 0.26, abs(d - 0.1) + nibble);
  return vec3(body * (1.0 - middle * patches) * (1.0 - smoothstep(140.0, 165.0, a)), d, hw);
}

// The track as it is worn in: each edge wanders on its own, in long bulges and pinches, shorter bites and
// tongues of grass that creep in, by up to a fifth of the track's width. Low growth runs along the middle
// between the wheel lanes, wide in one stretch and worn away in the next, and takes in the patches of turf.
// trk and nibble come from kdTrack(). x: 1 on bare gravel, y: 1 in the middle strip.
vec2 kdRaggedTrack(vec2 p, vec3 trk, float nibble) {
  float a = -p.y;
  float side = trk.y < 0.0 ? 0.0 : 37.0;
  float wander = (kdNoise2(vec2(a * 0.085 + side, 3.0)) - 0.5) * 0.28 + (kdNoise2(vec2(a * 0.29 + side, 11.0)) - 0.5) * 0.18 + (kdNoise2(vec2(a * 0.95 + side, 23.0)) - 0.5) * 0.1;
  float tongue = 0.14 * smoothstep(0.62, 0.85, kdNoise2(vec2(a * 0.4 + side, 51.0)));
  float edge = trk.z + nibble + clamp(wander - tongue, -0.26, 0.2);
  float body = 1.0 - smoothstep(edge - 0.05, edge + 0.05, abs(trk.y));
  float near = max(max(0.5 * kdPatch(p.y, 16.5, 2.6), 0.6 * kdPatch(p.y, 26.0, 3.0)), kdPatch(p.y, 35.0, 4.0));
  float far = smoothstep(38.0, 46.0, a) * smoothstep(0.3, 0.55, kdNoise2(vec2(p.y * 0.3 + 12.0, 71.0))) * 0.6;
  float turf = (1.0 - smoothstep(0.08, 0.26, abs(trk.y - 0.1) + nibble)) * max(near, far);
  float mid = abs(trk.y - 0.1 - (kdNoise2(vec2(a * 0.17, 77.0)) - 0.5) * 0.3);
  float width = 0.1 + 0.16 * smoothstep(0.25, 0.75, kdNoise2(vec2(a * 0.12 + 9.0, 5.0)));
  float strip = 1.0 - smoothstep(0.3 * width, width, mid + nibble);
  // Sparse low growth: nowhere a closed cover, and missing altogether in some stretches.
  float grown = 0.42 * smoothstep(0.44, 0.64, kdNoise2(vec2(a * 0.45 + 2.0, 19.0)) * 0.6 + kdNoise2(vec2(a * 1.6, 29.0)) * 0.4);
  return vec2(body * (1.0 - max(turf, strip * grown)) * (1.0 - smoothstep(140.0, 165.0, a)), strip);
}

// Clods, scuffs and small hollows of the worn track, as a height around 0.5: 15 to 80 cm across, and longer
// along the track, the way wheels and feet drag them out. big: how strong the largest of them are, 1 as worn.
float kdClods(vec2 p, float big) {
  return kdNoise2(p * vec2(2.3, 0.34) + 5.0) * 0.42 * big + 0.21 * (1.0 - big) + kdNoise2(kdRot1 * (p * vec2(5.1, 0.8)) + 21.0) * 0.33 + kdNoise2(kdRot2 * (p * vec2(10.7, 1.9)) + 63.0) * 0.25;
}

// Gravel: rounded pebbles, one per cell, with random place, size and shade: about -1..1 around
// zero, lighter toward each pebble's far top and dark at its foot on the viewer's side.
float kdPebbles(vec2 p) {
  p.y += 0.5 * mod(floor(p.x), 2.0);
  vec2 cell = floor(p);
  float r1 = kdHash21(cell);
  float r2 = kdHash21(cell + 71.3);
  vec2 q = fract(p) - 0.5 - (vec2(r1, r2) - 0.5) * 0.6;
  float r = 0.16 + 0.3 * fract(r1 * 7.3 + r2 * 3.1);
  float on = 1.0 - smoothstep(r * 0.6, r * 1.15, length(q));
  return on * (fract(r1 * 13.7) * 1.5 - 0.55 - q.y / r * 0.6);
}
// The gravel keeps its grain into the distance: what one sees there are the larger stones and clods. So the
// pebble size follows the size of a pixel, in steps of two that fade into each other. Seen at a flat angle
// a standing pebble hides the ground behind it, so its patch of ground is longer the farther away it is.
// grow: how many times larger than that the stones are.
float kdGravel(vec2 p, float dist, float pixel, float grow) {
  float level = log2(max(max(dist * 0.0021, pixel * 2.2), 0.012) * uTexScale * grow);
  float l0 = floor(level);
  float g[2];
  for (int i = 0; i < 2; i++) {
    float size = exp2(l0 + float(i));
    float stretch = clamp(size * 200.0, 1.0, 60.0);
    g[i] = kdPebbles(vec2(p.x, p.y / stretch) / size + 9.1 * l0 + 9.1 * float(i));
  }
  return mix(g[0], g[1], level - l0);
}
`,Ir=`
vec2 kp = vGround.xz;
float kh = vGround.w;
float kdist = length(vViewPosition);
vec2 kdPx = dFdx(kp);
vec2 kdPy = dFdy(kp);
vec2 kdBump = vec2(0.0);
float kdRough = 0.85;
float kdSpec = 0.1;
float kdAO = 0.6;
vec3 kdThrough = vec3(0.0);
// The turf's slow patterns: from the texture drawn at load where it reaches, worked out beyond it.
// Without that texture each of them is worked out further down, where it is needed.
#ifdef KD_FIELDS
vec2 kdFieldUv = (kp - uFieldBox.xy) * uFieldBox.zw;
vec4 kdField;
if (all(greaterThan(kdFieldUv, uFieldEdge)) && all(lessThan(kdFieldUv, 1.0 - uFieldEdge))) kdField = textureLod(tGroundFields, kdFieldUv, 0.0);
else kdField = kdFieldsAt(kp);
float nMid = kdField.x;
#else
float nMid = kdFbm(kdRot1 * kp * 0.16 + 9.0);
#endif
// The grass's own surface, which nearly every pixel needs, is looked up here, outside every branch.
KdSurf g = kdSample(KD_GRASS, kp, nMid, 0.3);
// More than a hand under the water the ground is never seen: from 5 cm down the water covers it
// completely, and the mirror camera's picture is cut off at the surface. Dark wet soil, no more.
if (kh < -0.3) {
  diffuseColor.rgb = clamp(uGain_soil.rgb * 0.4 * uGroundTint, vec3(0.012), vec3(0.8));
} else {
float kNear = 1.0 - smoothstep(25.0, 90.0, kdist);
#ifdef KD_FIELDS
float nBig = kdField.y;
#else
float nBig = kdFbm(kp * 0.021 + 3.0);
#endif
float nFine = kdFbm(kdRot2 * kp * 1.1);
float nTiny = 0.5;
if (kNear > 0.0) nTiny = mix(0.5, kdNoise2(kdRot1 * kp * 7.0), kNear);
float kSlope = 1.0 - normalize(vNormal * mat3(viewMatrix)).y;

// Where we are: dike, right-hand field, or mill land.
float kOnDike = kdOnDike(kp.x);
float kCrest = smoothstep(uDikeX.y - 0.6, uDikeX.y + 0.3, kp.x) * (1.0 - smoothstep(uDikeX.z - 0.3, uDikeX.z + 0.8, kp.x));
float kWest = 1.0 - smoothstep(uDikeX.x - 8.0, uDikeX.x - 1.5, kp.x);

// Grass: dull green on the dike and in the field, brown and olive on the mill land. Everything here is back
// lit at dusk, so no patch is bright: the ground only carries broad, gentle changes, and the plants the detail.
g.alb = mix(uGain_grass.rgb, g.alb, 0.3);
float dry = mix(0.1, 0.5, kWest) + (nBig - 0.5) * 1.2 + (nMid - 0.5) * 0.9;
vec3 kTone = mix(mix(vec3(1.38, 1.1, 0.85), vec3(0.85, 0.8, 0.52), kWest), vec3(0.68, 1.0, 0.46), kOnDike);
g.alb *= mix(kTone, mix(kTone * vec3(1.35, 1.0, 0.95), vec3(1.35, 0.72, 0.6), kWest), clamp(dry, 0.0, 1.0));
// Hollows and paler growth: patches of a few meters, longer along the dike.
#ifdef KD_FIELDS
float kPatch = kdField.z;
#else
float kPatch = kdFbm(kp * mix(vec2(0.07, 0.04), vec2(0.34, 0.1), kOnDike) / uTexScale + 23.0);
#endif
g.alb *= mix(vec3(0.6, 0.66, 0.68), vec3(1.42, 1.32, 1.16), smoothstep(0.3, 0.7, kPatch));
// The meadow beyond the ditch is seen almost edge-on. Its clumps, hollows and drains are laid out by direction
// and by how far below the horizon they lie, so they are as wide as they are high to the eye, not smeared.
float kField = smoothstep(uDikeX.w + 1.0, uDikeX.w + 6.0, kp.x) * step(kp.y, -20.0);
if (kField > 0.0) {
  vec2 kSeen = vec2(atan(kp.x, -kp.y) * 1965.0, 4300.0 / max(length(kp), 1.0));
  float kClump = kdFbm(kSeen * vec2(0.045, 0.21) / uTexScale + 11.0) * 0.6 + kdFbm(kSeen * vec2(0.013, 0.3) + 47.0) * 0.4;
  g.alb *= mix(vec3(1.0), mix(vec3(0.55, 0.62, 0.7), vec3(1.55, 1.5, 1.25), smoothstep(0.3, 0.68, kClump)), kField);
}
// The rougher growth along the far side of the ditch is a little paler than the grazed meadow behind it.
g.alb *= 1.0 + 0.45 * smoothstep(10.5, 13.0, kp.x) * (1.0 - smoothstep(14.0, 19.0, kp.x));
// The rounded dike: palest along the crown by the path, darker down both of its slopes.
g.alb *= mix(1.0, 0.55 + 0.6 * smoothstep(-2.6, 0.3, kp.x) * (1.0 - 0.45 * smoothstep(3.2, 5.5, kp.x)), kOnDike);
// Hollows see less of the sky than humps, and their grass is ranker and darker.
#ifdef KD_FIELDS
g.alb *= mix(1.0, mix(0.55, 1.2, smoothstep(0.28, 0.7, kdField.w)), kOnDike);
#else
if (kOnDike > 0.0) g.alb *= mix(1.0, mix(0.55, 1.2, smoothstep(0.28, 0.7, kdRelief(kp))), kOnDike);
#endif
g.rough = mix(0.96, g.rough, 0.3);

// Soil: at the waterline, under water, and showing through on steep or worn spots.
// (Its surface is looked up further down, once it is known where any soil shows.)
float edgeN = (nMid - 0.5) * 0.16 + (nFine - 0.5) * 0.12 + (nTiny - 0.5) * 0.03;
float reach = 0.16 * uWetness;
// Along the far ditch the meadow meets the water at a very flat angle; keep its damp edge as narrow as elsewhere.
kh *= 1.0 + 4.0 * smoothstep(98.0, 116.0, -kp.y) * smoothstep(8.8, 10.0, kp.x);
kh *= 1.0 + 1.5 * kField * smoothstep(0.12, 0.3, kh);
float soilM = 1.0 - smoothstep(0.05 + 0.5 * reach, 0.14 + 1.4 * reach, kh + edgeN);
soilM = max(soilM, smoothstep(0.62, 0.78, nFine * 0.6 + nMid * 0.4) * 0.45 * smoothstep(0.02, 0.1, kSlope + 0.02 * nMid));

// Path: a rough gravel track of gray-mauve grit. Two worn wheel lanes, paler and cooler, run beside a browner
// middle; clods, scuffs and darker damp patches lie all over it.
// All of it lies on the crown of the dike (kCrest), and the gravel itself only where the track runs.
float pathM = 0.0;
float beside = 1.0;
KdSurf t = KdSurf(vec3(0.0), vec2(0.0), 1.0);
if (kCrest > 0.0) {
float over = max(uPathVis - 1.0, 0.0);
float nEdge = kdFbm(vec2(kp.x * 3.1, kp.y * 0.9) + 40.0);
float kNibble;
vec3 track = kdTrack(kp, (nEdge - 0.5) * 0.2 + over * 0.3, kNibble);
vec2 ragged = vec2(track.x, 0.0);
if (uTrackRagged > 0.0) ragged = mix(ragged, kdRaggedTrack(kp, track, kNibble), uTrackRagged);
float lane = 1.0 - smoothstep(0.06, 0.36, abs(abs(track.y) - uPathShape.z * track.z / (uPathShape.y * 0.5)) + (nEdge - 0.5) * 0.16);
// Grass beside the wheels is worn and yellowed, and dirt shows through it.
beside = abs(track.y) - track.z;
float worn = (1.0 - smoothstep(0.1, 0.9, beside + (nMid - 0.5) * 1.2)) * kCrest;
g.alb *= mix(vec3(1.0), vec3(1.75, 0.98, 0.9), worn * smoothstep(0.2, 0.6, nFine));
pathM = ragged.x * kCrest;
pathM *= clamp(uPathVis * 1.35 - 0.35 * nFine * step(uPathVis, 0.999), 0.0, 1.0);
if (pathM > 0.0) {
// With the patches switch the stones are larger and fainter: grain of a few pixels, not of single pixels.
float gravel = kdGravel(kp, kdist, length(kdPx), 1.0 + 0.4 * uTrackPatches) * mix(1.0, 0.26, uTrackPatches);
t = kdSampleIn(KD_PATH, kp, kdPx, kdPy, nMid, mix(0.25, 0.1, uTrackPatches));
t.alb = mix(uGain_path.rgb, t.alb, mix(0.4, 0.1, uTrackPatches));
t.alb *= mix(vec3(0.98, 0.88, 0.89), vec3(1.1, 0.98, 1.03), lane);
// The earth of the middle strip is darker and browner than the rolled lanes.
t.alb *= mix(vec3(1.0), vec3(0.86, 0.84, 0.8), ragged.y);
// Damp and dry: broad soft patches, darker and lighter. They are laid out by direction and by how far below
// the horizon they lie, as the meadow's clumps are, so from the path they are as wide as they are high, and
// they are strongest near the viewer.
vec2 kSeenT = vec2(atan(kp.x, -kp.y) * 1965.0, 3144.0 / max(length(kp), 1.0));
float kBroad = kdNoise2(kSeenT * 0.0075 + 3.7);
t.alb *= mix(vec3(1.0), mix(vec3(0.85, 0.83, 0.85), vec3(1.14, 1.13, 1.11), smoothstep(0.2, 0.8, kBroad)), uTrackPatches * (1.0 - 0.6 * smoothstep(15.0, 45.0, kdist)));
// Damp patches: brown and dark, a meter or so wide, mostly off the wheel lanes.
float moist = smoothstep(0.5, 0.68, kdFbm(kp * vec2(1.5, 0.2) + 12.0) + 0.05 - 0.09 * lane);
t.alb *= mix(vec3(1.06, 1.05, 1.08), vec3(0.86, 0.82, 0.82), moist);
// The only light is the low sky ahead: the far side of every clod catches it, the side toward the viewer is dark.
float kClodBig = mix(1.0, 0.5, uTrackPatches); // the broad patches take over the largest clods' share
float clodFar = kdClods(kp - vec2(0.04, 0.16), kClodBig);
float clodNear = kdClods(kp + vec2(0.04, 0.16), kClodBig);
t.alb *= clamp(1.06 + 0.65 * (clodNear - clodFar) + 0.6 * (0.5 * (clodNear + clodFar) - 0.5), 0.45, 1.6);
// Small dark clods and hoof-sized pits, crowded together in some places and missing in others.
float pits = smoothstep(0.58, 0.8, kdNoise2(kp * vec2(9.0, 2.6) + 80.0) + 0.5 * (nFine - 0.5) + 0.35 * (kdNoise2(kdRot1 * kp * vec2(27.0, 11.0)) - 0.5)) * smoothstep(0.42, 0.62, kdNoise2(kp * vec2(1.9, 0.4) + 33.0));
t.alb *= 1.0 - mix(0.42, 0.2, uTrackPatches) * pits * (1.0 - smoothstep(30.0, 60.0, kdist));
// Loose grit and stones gather along the edges and in some stretches; the rest is rolled smooth by wheels.
float grit = clamp(smoothstep(0.4, 0.65, kdFbm(kp * vec2(1.7, 0.35) + 57.0)) + smoothstep(-0.4, -0.05, beside), 0.0, 1.0);
t.alb *= max(1.04 + mix(0.22, 0.62, grit) * gravel, 0.25);
t.alb *= mix(0.58, 1.0, smoothstep(9.5, 19.0, kdist)); // in the shade of the viewer's side of the dike
t.alb *= (1.0 + 0.6 * over) * (1.0 + 0.15 * smoothstep(22.0, 70.0, kdist)); // paler at a flat angle
t.rough = 1.0;
// Every spot is either gravel or grass: where the two meet, tufts and crumbs decide which, with no soft fade.
// They are longer along the track than across it, because the eye sees the ground at a flat angle.
float tufts = kdNoise2(kdRot1 * (kp * vec2(11.0, 2.2)) + 40.0) + kdNoise2(kdRot2 * (kp * vec2(34.0, 7.0))) - 1.0;
pathM = smoothstep(0.38, 0.62, pathM + tufts * 1.6 * min(1.0, 4.0 * pathM * (1.0 - pathM)));
}
}

// Height-aware blends keep the edges ragged instead of cross-faded.
float gLum = dot(g.alb, vec3(0.4)) / 0.09;
soilM = clamp(soilM + (0.5 - gLum * 0.5) * 0.35 * soilM * (1.0 - soilM) * 4.0, 0.0, 1.0);
soilM *= 1.0 - (1.0 - smoothstep(0.0, 0.4, beside)) * kCrest; // no bare clay in the turf on the track
soilM *= 1.0 - vRim; // nor in the rough growth that stands up along the ditch
KdSurf s = KdSurf(vec3(0.0), vec2(0.0), 0.0);
if (soilM > 0.0) {
  s = kdSampleIn(KD_SOIL, kp, kdPx, kdPy, nFine, 0.9);
  s.alb *= 0.8 + 0.4 * nMid;
}
vec3 kAlb = mix(g.alb, s.alb, soilM);
kdBump = mix(g.bump, s.bump, soilM);
kdRough = mix(g.rough, s.rough, soilM);
kAlb = mix(kAlb, t.alb, pathM);
kdBump = mix(kdBump, t.bump, pathM);
kdRough = mix(kdRough, t.rough, pathM);

// Tussocks on the bank of the mill land stand up dark against the paler meadow behind them.
// Along the far bank of the canal (lip switch) the dark is broken: most of the growth at the waterline is
// about as light as the meadow, and only some clumps and some stretches of the damp foot stay dark.
float kLip = uBankLip * kWest * smoothstep(-34.0, -44.0, kp.y);
float kLipN = 0.5;
if (kLip > 0.0) kLipN = kdNoise2(kp * 0.45 + 91.0) * 0.5 + kdNoise2(kp * 1.3 + 13.0) * 0.3 + kdNoise2(kp * 3.4 + 47.0) * 0.2;
float kLipDark = smoothstep(0.52, 0.72, kLipN);
// The land behind that bank, some tens of meters of it, is dry and pale in the low light.
float kLipNear = kLip * smoothstep(-72.0, -50.0, kp.x);
kAlb *= mix(vec3(1.0), vec3(1.32, 1.34, 1.8), kLipNear);
kAlb *= mix(1.0, mix(0.45, mix(1.1, 0.6, kLipDark), kLip), smoothstep(0.43, 0.56, kh) * kWest * (1.0 - smoothstep(110.0, 160.0, kdist)));

// Damp band: darker toward the water's edge and below it.
float damp = (1.0 - smoothstep(0.02 + 0.3 * reach, 0.06 + 1.7 * reach, kh + edgeN * 0.7)) * min(uWetness * 3.0, 1.0) * (1.0 - 0.7 * vRim);
float wet = (1.0 - smoothstep(0.015, 0.03 + 0.6 * reach, kh + edgeN * 0.35)) * min(uWetness * 3.0, 1.0);
kAlb *= mix(1.0, mix(0.42, mix(0.95, 0.5, kLipDark), kLip), damp);
float gloss = clamp((uWetness - 1.0) * 0.5, 0.0, 1.0); // only a very wet shore shines
kdRough = mix(kdRough, mix(0.85, 0.26, gloss), wet);
kdBump *= mix(1.0, 0.55, wet);
kdBump *= mix(0.35, 1.0, kNear);

// Grass and rough dirt hide most grazing reflection in their own small shadows.
kdSpec = mix(0.15, 0.05 + 0.75 * gloss, max(wet, damp * 0.5)) * (1.0 - pathM);
kdSpec *= 1.0 - 0.7 * smoothstep(40.0, 90.0, kdist); // plants shade the mud on far banks
// The foot of the bank sits in the shade of the growth above it.
kdAO = mix(mix(0.9, 0.95, soilM), 1.0, pathM) * mix(1.0, mix(0.6, mix(1.0, 0.7, kLipDark), kLip), damp);
kdAO *= mix(1.0, mix(mix(0.7, 1.0, kLip), 1.0, smoothstep(0.2, 0.42, kh + edgeN)), kWest);
// Low dry growth on the mill land, seen edge-on against the sunset, glows with the light behind it.
vec3 kView = normalize(vGround.xyz - cameraPosition);
float kToSun = max(dot(normalize(kView.xz), normalize(uSunDir.xz)), 0.0);
if (kWest * smoothstep(25.0, 80.0, kdist) > 0.0) kdThrough = kdAtmosphere(normalize(vec3(kView.x, 0.05, kView.z))) * kAlb * uGroundTint * vec3(1.0, 0.56, 0.6)
  * kWest * (1.0 - soilM * (1.0 - kLipNear)) * smoothstep(25.0, 80.0, kdist) * (0.03 + 0.12 * pow(kToSun, 12.0))
  * mix(smoothstep(0.28, 0.7, kPatch), 3.4 - 2.4 * smoothstep(0.35, 0.7, kLipN), kLipNear); // the far bank of the canal glows through all along, less in its dark clumps
// The last fields sink into the same haze as the far trees, so land and sky do not meet in a hard line.
float kFar = 0.35 * (1.0 - exp(-max(kdist - 380.0, 0.0) / 1000.0));
if (kFar > 0.0) kdThrough = mix(kdThrough, kdAtmosphere(normalize(vec3(kView.x, 0.04, kView.z))) * mix(vec3(0.44, 0.36, 0.36), vec3(0.6, 0.34, 0.3), smoothstep(0.75, 1.0, kToSun)), kFar);
diffuseColor.rgb = clamp(kAlb * uGroundTint, vec3(0.012), vec3(0.8)) * (1.0 - kFar);
}
`;function lo(e){let{THREE:t}=e,o=[],n=[],a=[],i=[],r=[],l=new t.Vector3,s=new t.Vector3,c=new t.Matrix3;return{get triangles(){return o.length/9},add(p,f,d,y=0){let w=p.index?p.toNonIndexed():p,h=w.attributes.position,g=w.attributes.normal;c.getNormalMatrix(f);for(let b=0;b<h.count;b++){l.fromBufferAttribute(h,b);let z=typeof d=="function"?d(l.x,l.y,l.z):d;l.applyMatrix4(f),s.fromBufferAttribute(g,b).applyMatrix3(c).normalize(),o.push(l.x,l.y,l.z),n.push(s.x,s.y,s.z),a.push(z[0],z[1],z[2]),i.push(y),r.push(-1)}},vertex(p,f,d,y,w=0){o.push(p[0],p[1],p[2]),n.push(f[0],f[1],f[2]),a.push(d[0],d[1],d[2]),i.push(w),r.push(y)},build(){let p=new t.BufferGeometry;return p.setAttribute("position",new t.Float32BufferAttribute(o,3)),p.setAttribute("normal",new t.Float32BufferAttribute(n,3)),p.setAttribute("color",new t.Float32BufferAttribute(a,3)),p.setAttribute("aGround",new t.Float32BufferAttribute(i,1)),p.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),p}}}function Pn(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:i}=t,r=i(),l=n.yawDeg*Math.PI/180,s=[Math.cos(l),0,-Math.sin(l)],c=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],p=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function d(w,h){let g=(w-a.width/2)/p,b=(a.height/2-h)/p;return[0,1,2].map(z=>r[z]+s[z]*g+c[z]*b)}let y=1249;return{atDistance(w,h){let g=d(w,y),b=Math.hypot(g[0],g[2]);return[f[0]+g[0]/b*h,f[2]+g[2]/b*h]},heightAt(w,h,g){let b=d(w,y-h);return f[1]+b[1]/Math.hypot(b[0],b[2])*g},onGround(w,h){let g=d(w,h);for(let b=5;b<900;b+=.05){let z=f[0]+g[0]*b,x=f[2]+g[2]*b,S=Math.max(0,o(z,x));if(f[1]+g[1]*b<=S)return[z,S,x]}return null},shoreAlong(w,h,g){let b=d(w,y),z=Math.hypot(b[0],b[2]);for(let x=g;x<400;x+=.05){let S=f[0]+b[0]/z*x,m=f[2]+b[2]/z*x;if(o(S,m)>=h)return[S,m,x]}return null}}}var Vr=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function _n(e,t,o){let{THREE:n,groundHeight:a,ground:i}=e,r=e.rng("terrain-landscape"),l=lo(e),s=lo(e),c=new n.Matrix4,p=[.056,.05,.03],f=(D,_=0)=>[p[0]*D*(1+_*.6),p[1]*D*(1+Math.max(-_,0)*1.2),p[2]*D*(1-_*(_>0?.6:1.4))];function d(D,_,I,B,K,Y,ne,Q=0,se=l){let ie=[];for(let $=-B;$<D+B;$+=B*r.range(.35,.8))ie.push([$,B*r.range(.45,.95),r.range(1-K*1.7,1+K*.45)]);let be=Math.min(.5,K*1.5),Ae=Math.max(4,Math.ceil(D/_)),xe=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],De=[],ce=0;for(let $=0;$<=Ae;$++){let de=$/Ae*D,We=Y(de);for(;ce<ie.length&&ie[ce][0]<de-B;)ce++;let Ie=.92-be*1.1;for(let Ve=ce;Ve<ie.length&&ie[Ve][0]<de+B;Ve++){let at=(de-ie[Ve][0])/ie[Ve][1];at*at<1&&(Ie=Math.max(Ie,ie[Ve][2]*(1-be+be*Math.sqrt(1-at*at))))}Ie*=.9+.13*i.noise2(de*.9+ne,3.3)+.09*i.noise2(de*.31+ne,9.3);let it=Math.max(0,We.top*Ie),U=(i.noise2(de*.13+ne,8.1)-.5)*I*.5,Ce=.45+1.1*i.noise2(de*1.3/B+ne,1.7);De.push({c:f(Ce*(1-.3*Math.max(Q,0)),Q+.35*i.noise2(de*.05+ne,5.5)),pts:xe.map(([Ve,at],yt)=>{let pt=(i.noise2(de*.4+yt*7.3+ne,yt*3.1)-.5)*I*.16*(at>0?1:0),mt=Ve*I+U+pt;return[We.x+We.out[0]*mt,at===0?-.2:.3+it*at,We.z+We.out[1]*mt,at]})})}let ke=new n.Vector3,Pe=new n.Vector3,Ge=($,de)=>{let We=De[Math.max(0,$-1)].pts[de],Ie=De[Math.min(Ae,$+1)].pts[de],it=De[$].pts[Math.max(0,de-1)],U=De[$].pts[Math.min(xe.length-1,de+1)];return ke.set(Ie[0]-We[0],Ie[1]-We[1],Ie[2]-We[2]),Pe.set(U[0]-it[0],U[1]-it[1],U[2]-it[2]),ke.cross(Pe).normalize(),ke.toArray()},O=($,de)=>se.vertex(De[$].pts[de],Ge($,de),De[$].c,De[$].pts[de][3]);for(let $=0;$<Ae;$++)for(let de=0;de<xe.length-1;de++)O($,de),O($+1,de),O($+1,de+1),O($,de),O($+1,de+1),O($,de+1)}Vr.forEach((D,_)=>{let I=D.p,B=Math.hypot(...[0,1].map(Q=>t.atDistance(I[I.length-1][0],D.dist)[Q]-t.atDistance(I[0][0],D.dist)[Q])),K=I[0][0],Y=I[I.length-1][0],ne=Q=>{let se=1;for(;se<I.length-1&&I[se][0]<Q;)se++;let ie=Math.min(1,Math.max(0,(Q-I[se-1][0])/(I[se][0]-I[se-1][0])));return I[se-1][1]+(I[se][1]-I[se-1][1])*ie};d(B,D.step||1.3,D.depth,D.crown,D.rough,Q=>{let se=K+(Y-K)*Q/B,ie=.6*i.noise2(se*.021+_*9.1,4.4)+.4*i.noise2(se*.06+_*5.3,8.8),be=ne(se),Ae=be+(D.uneven||0)*(Math.max(be,0)*1.9+2)*(ie-.45),xe=D.dist*(1+.04*Math.sin(se*.011+_)),[De,ce]=t.atDistance(se,xe),ke=Math.hypot(De,ce);return{x:De,z:ce,top:be===0&&Ae<=0?0:Math.max(0,t.heightAt(se,Ae,xe)),out:[De/ke,ce/ke]}},_*31.7+5,D.warm,_===0?s:l)});let y=62;for(;y<294;){let D=Math.min(r.range(9,26),297-y),_=r.range(650,1700),I=r.range(6,13),B=D*Math.PI*_/180,K=y,Y=r.range(0,500);d(B,_*.008,26,r.range(9,18),.35,ne=>{let Q=ne/B,se=(K+D*Q)*Math.PI/180,ie=_*(1+.12*(i.noise2(Q*3+Y,2.2)-.5)),be=Math.min(1,Q*9,(1-Q)*9);return{x:Math.sin(se)*ie,z:-Math.cos(se)*ie,top:I*be*(.55+.7*i.noise2(Q*9+Y,6.6)),out:[Math.sin(se),-Math.cos(se)]}},Y),y+=D*r.range(.7,1.15)}let w=[0,1,2,3].map(D=>{let _=new n.IcosahedronGeometry(1,1),I=_.attributes.position,B=new n.Vector3;for(let K=0;K<I.count;K++){B.fromBufferAttribute(I,K);let Y=.78+.5*i.noise2(B.x*2.1+D*9+B.y*1.3,B.z*2.1+B.y*1.7+20);I.setXYZ(K,B.x*Y,B.y*Y,B.z*Y),B.normalize(),_.attributes.normal.setXYZ(K,B.x,B.y,B.z)}return _});function h(D,_,I,B,K,Y,ne=0){c.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(B,K,B*r.range(.8,1.2))),c.setPosition(D,_,I),l.add(w[r.int(0,3)],c,f(Y*r.range(.8,1.25),ne+r.range(0,.4)))}function g(D,_,I,B,K){let Y=Math.max(0,a(D,_)),ne=Math.sqrt(7/K);for(let Q=0;Q<K;Q++){let se=r.range(-.45,.45);h(D+se*B,Y+I*r.range(.12,.5+.25*(1-ne))*(1.1-Math.abs(se)),_+r.range(-.35,.35)*B,B*r.range(.12,.28)*ne,I*r.range(.26,.5)*ne,1.15,-.5)}}{let[D,_]=t.atDistance(2240,640),I=t.heightAt(2240,26,640);h(D,I*.45,_,1.3,I*.5,.8);for(let B=0;B<13;B++){let K=r.range(.12,.95),Y=1.7*Math.sin(Math.PI*(.12+.8*K));h(D+r.range(-.8,.8)*Y,I*K,_,Y*r.range(.35,.65),I*r.range(.05,.1),.8)}}for(let[D,_,I,B]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[K,Y]=t.atDistance(D,I);g(K,Y,t.heightAt(D,_,I)-a(K,Y),B,26)}function b(D,_,I,B=0){let K=D/1965;for(let[Y,ne,Q]of I){let[se,ie]=t.atDistance(Y,D*r.range(.98,1.02)),be=t.heightAt(Y,ne,D),Ae=Q*K;h(se,be*.42,ie,Ae*.85,be*.46,_,B);for(let xe=0;xe<9;xe++){let De=r.range(-1,1);h(se+De*Ae*.8,be*(.84-.42*De*De-r.range(0,.12)),ie,Ae*r.range(.2,.36),be*r.range(.12,.17),_,B)}}}b(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),b(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let z=1.9,x=new n.Vector3(0,1,0),S=new n.Vector3,m=new n.Vector3,T=new n.Vector3,k=new n.Quaternion;function R(D,_,I,B=640){let K=B/1965,[Y,ne]=t.atDistance(D,B),Q=t.heightAt(D,_,B),se=I*K,ie=[-ne/B,Y/B],be=Math.round(8+I*1.8);for(let Ae=0;Ae<be;Ae++){let xe=r.range(-1,1),De=xe*se*.9,ce=(Q-.4)*Math.sqrt(1-.75*xe*xe)*r.range(.8,1),ke=Math.hypot(De,ce),Pe=r.range(.3,.72);S.set(ie[0]*De,ce,ie[1]*De).normalize(),c.compose(m.set(Y+ie[0]*De*Pe,.3+ce*Pe,ne+ie[1]*De*Pe),k.setFromUnitVectors(x,S),T.set(.3+.045*ke,ke*.28,.3+.045*ke)),l.add(w[r.int(0,3)],c,f(z*r.range(.85,1.2),1))}}R(1288,23,21),R(1183,6,11),R(1425,7,9),R(1887,23,8);for(let D of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[_,I]=t.atDistance(D,420),B=t.heightAt(D,r.range(19,25),420);for(let K=0;K<4;K++)h(_+r.range(-.12,.12),B*(.45+.15*K),I,.38-.05*K,B*.12,z,1)}b(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),b(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let v=e.CONFIG.MILLS,E=0;for(let D=0;D<900&&E<30;D++){let _=r()<.3,I=-r.range(_?190:420,1100),B=_?r.range(30,420):-r.range(36,140);if(a(B,I)<.3||v.some(Y=>Math.hypot(B-Y.x,I-Y.z)<24))continue;let K=r.range(1.4,3);g(B,I,K,K*r.range(1.2,2.4),7),E++}let F=new n.BoxGeometry(1,1,1),L=(()=>{let D=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),_=new n.ExtrudeGeometry(D,{depth:1,bevelEnabled:!1});return _.translate(0,0,-.5),_.rotateY(Math.PI/2),_})(),H=new n.ConeGeometry(.7071,1,4);H.rotateY(Math.PI/4),H.translate(0,.5,0);let C=(D,_,I,B,K,Y,ne)=>c.makeRotationY(B).scale(new n.Vector3(K,Y,ne)).setPosition(D,_,I),M=[.1,.066,.052],P=[.055,.062,.066];function A(D,_,I,B,K,Y,ne=r.range(-.5,.5)){let[Q,se]=t.atDistance(D,_),ie=Math.max(.3,a(Q,se))-.1,be=Math.atan2(-Q,-se)+ne;o.add(F,C(Q,ie+K/2,se,be,I,K,B),M,ie),o.add(L,C(Q,ie+K,se,be,I+.8,Y,B+1),P,ie),o.add(F,C(Q+Math.cos(be)*I*.3,ie+K+Y,se-Math.sin(be)*I*.3,be,.9,1.6,.9),M,ie)}A(2768,330,11,5,1.5,1.3,.12),A(2840,330,8.4,5.6,1.6,1.6,.2),A(262,690,11,7,2.1,2.4,.5),A(352,660,8,6,2,1.9,-.2),A(60,640,12,7,2,2.2,-.3),A(-180,700,14,9,2.4,3.2,.3),A(3180,600,13,8,2.3,3,-.3);{let D=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),_=new n.ExtrudeGeometry(D,{depth:1,steps:5,bevelEnabled:!1});_.translate(0,0,-.5);let I=_.attributes.position;for(let Q=0;Q<I.count;Q++)I.setY(Q,I.getY(Q)*(1-.16*(1-4*(I.getZ(Q)+.1)**2)));_.rotateY(Math.PI/2),_.computeVertexNormals();let[B,K]=t.atDistance(1834,166),Y=a(B,K)-.1,ne=Math.atan2(-B,-K)+1.1;o.add(F,C(B,Y+.55,K,ne,2.7,1.1,2.3),[.05,.036,.03],Y),o.add(_,C(B,Y+1,K,ne,3.1,1.45,3.1),[.04,.03,.026],Y)}for(let[D,_,I]of[[2515,318,8],[2701,300,4.2]]){let[B,K]=t.atDistance(D,_),Y=Math.max(.3,a(B,K)),ne=Math.atan2(-B,-K);o.add(F,C(B,Y+.45,K,ne,I,.9,3.2),[.03,.04,.018],Y),o.add(L,C(B,Y+.9,K,ne,I,.4,3.4),[.3,.29,.3],Y)}function G(D,_,I,B,K){let[Y,ne]=t.atDistance(D,_),Q=t.heightAt(D,I,_),se=Math.atan2(-Y,-ne)+.35;if(o.add(F,C(Y,Q*.4,ne,se,B,Q*.8,B),K?M:[.05,.03,.03],.4),o.add(H,C(Y,Q*.8,ne,se,B*1.04,Q*.2,B*1.04),P,.4),!K)return;let ie=B*2.6;o.add(F,C(Y+Math.cos(se)*ie,Q*.1,ne-Math.sin(se)*ie,se,B*4.2,Q*.2,B*2),M,.4),o.add(L,C(Y+Math.cos(se)*ie,Q*.2,ne-Math.sin(se)*ie,se,B*4.2,Q*.15,B*2.2),P,.4)}G(1487,700,27,1.3,!1),G(3420,1900,30,4,!0);let V=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=D=>{e.addSharedUniforms(D),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
varying float vRim;
varying vec3 vTree;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 kdThrough;
        float kdFar; // how much of a far tree is lost in the haze above the wet meadows
        {
          // Leaf clumps: holes and tufts toward the outline, sized to stay two or three pixels wide.
          // The edge goes to multisample coverage, so far crowns end softly instead of in square steps.
          // Laid out by direction and height as seen from the dike, so the clumps are never drawn out.
          vec2 q = vec2(atan(vTree.x, -vTree.z), vTree.y / length(vTree.xz)) * 1300.0;
          q = mat2(0.86, 0.5, -0.5, 0.86) * q; // turn the noise grid so it never lines up with the pixels
          float n = kdNoise2(q * 0.13 + 3.0) * 0.25 + kdNoise2(q * 0.4) * 0.35 + kdNoise2(mat2(0.6, 0.8, -0.8, 0.6) * q * 0.9 + 7.0) * 0.4;
          float facing = dot(normalize(vNormal), normalize(vViewPosition));
          float solid = vRim < -0.5 ? 1.3 * facing * facing - 0.22 : (1.0 - vRim) * 3.0 + 0.12;
          diffuseColor.a = clamp((0.42 + solid - n) / 0.45, 0.0, 1.0);
          if (diffuseColor.a < (uGather > 0.5 ? 0.42 : 0.1)) discard;
          if (uGather > 0.5) diffuseColor.a = 1.0; // frames are gathered (core/temporal.js): alpha holds motion there, and the gathering softens the edge
          diffuseColor.rgb *= 0.65 + 0.7 * n;
          // Thin spring crowns let the sky behind them through, most of all toward the glow and near their
          // tops, so far trees sink into the light instead of standing in front of it as gray cutouts.
          vec3 view = normalize(vTree - cameraPosition);
          float toSun = max(dot(normalize(view.xz), normalize(uSunDir.xz)), 0.0);
          float thin = smoothstep(120.0, 900.0, length(vViewPosition)) * (0.35 + 0.65 * smoothstep(1.0, 9.0, vTree.y));
          float bare = smoothstep(0.11, 0.14, vColor.r); // 1 on leafless crowns, the palest here
          kdThrough = (1.0 - 0.7 * bare) * kdAtmosphere(normalize(vec3(view.x, 0.05, view.z))) * mix(vec3(0.7, 0.42, 0.36), vec3(1.0, 0.36, 0.3), smoothstep(0.75, 1.0, toSun)) * thin
            * (0.02 + 0.1 * pow(toSun, 10.0)) * (0.6 + 0.8 * n) * min(vColor.g / 0.05, 1.2); // pale, bare crowns let more through
          // The leafy rim of a nearer wood lets some of the sky through as well.
          vec3 sky = kdAtmosphere(normalize(vec3(view.x, 0.04, view.z)));
          kdThrough += sky * vec3(0.13, 0.055, 0.04) * smoothstep(0.7, 1.0, vRim) * n;
          // Bare crowns are mostly gaps: the sky shows through them, reddened.
          kdThrough += sky * vec3(0.13, 0.05, 0.035) * bare * (0.5 + n);
          // Haze: a thin veil of the sky's own warm color, always darker than the open sky.
          kdFar = 0.25 * (1.0 - exp(-max(length(vViewPosition) - 310.0, 0.0) / 1100.0));
          kdThrough = mix(kdThrough, sky * mix(vec3(0.36, 0.34, 0.36), vec3(0.6, 0.34, 0.3), smoothstep(0.75, 1.0, toSun)), kdFar);
          diffuseColor.rgb *= 1.0 - kdFar;
        }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:s,treeMaterial:V}}var Wr=[.74,.66,.62],Or=[.21,.185,.155],Yo=[.06,.05,.042];function Bn(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:i}=e,r=e.rng("terrain-props"),l=lo(e),s=lo(e),c=[],p=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),d=new o.Matrix4,y=new o.Matrix4,w=new o.Euler,h=new o.Quaternion,g=(k,R=.18)=>{let v=1+r.range(-R,R);return k.map(E=>E*v)},b=(k,R,v,E,F,L,H,C,M,P,A=0,G=0,V=0)=>{y.compose(new o.Vector3(F,L,H),h.setFromEuler(w.set(A,G,V)),new o.Vector3(C,M,P)).premultiply(d),k.add(R,y,v,E)},z=(k,R,v,E,F=0,L=0)=>d.compose(new o.Vector3(k,R,v),h.setFromEuler(w.set(F,E,L,"YXZ")),new o.Vector3(1,1,1)),x=(k,R)=>Math.atan2(-k,-R);w.order="XYZ";function S(k,R,v,E){let[F,L,H]=t.onGround(k,R);z(F,L-.1,H,x(F,H)+E),w.order="XYZ";let C=v,M=(...P)=>b(s,p,g(Wr,.06),L,...P);for(let P of[-1,.45,1]){let A=P*(C/2-.12);M(A,.21,.2,.07,.46,.07),M(A,.42,-.25,.07,.9,.06,-.16),M(A,.41,0,.05,.06,.5)}for(let P=0;P<4;P++)M(0,.455,.2-P*.13,C,.03,.1);M(0,.41,.26,C,.09,.03),M(0,.84,-.31,C,.11,.03,-.16),c.push({what:"bench",x:F,z:H,radius:C/2+.4})}S(790,1289,2.4,.25),S(1171,1291,3,-.05);{let[,,k]=t.shoreAlong(1313,0,40),[R,v]=t.atDistance(1313,k-.7);z(R,0,v,x(R,v)+.12,0,.02),w.order="XYZ";for(let E=0;E<4;E++)b(l,p,g(Or),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-E*.24,2.5+r.range(-.15,.15),.045,.21);for(let E of[-1,.05,1])for(let F of[-.3,.32])b(l,f,g(Yo),0,E,-.05,F,.05,.5,.05);c.push({what:"jetty",x:R,z:v,radius:1.25})}{let R=i.LAYOUT.path.xCenter-1.25,v=n(R,-188);z(R,v,-188,.05),w.order="XYZ";for(let E of[-1,1])b(s,p,g(Yo),v,E*.6,.66,0,.13,1.35,.13);for(let E=0;E<6;E++)b(s,p,g(Yo),v,0,.26+E*.19,0,1.15,.183,.05);b(s,p,g(Yo),v,0,.72,.05,1.3,.11,.05,0,0,.7),c.push({what:"gate",x:R,z:-188,radius:1.2})}for(let[k,R,v,E]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let F=n(k,R);z(k,F,R,r.range(0,3)),w.order="XYZ",b(s,f,g([.075,.066,.055]),F,0,v/2-.12,0,.055,v,.055,E,0,E*.6),c.push({what:"post",x:k,z:R,radius:.15})}let m=[0,1,2].map(k=>{let R=new o.IcosahedronGeometry(1,0),v=R.attributes.position;for(let E=0;E<v.count;E++){let F=.75+.45*a.noise2(v.getX(E)*3+k*11,v.getZ(E)*3+v.getY(E)*5+9);v.setXYZ(E,v.getX(E)*F,v.getY(E)*F*.65,v.getZ(E)*F)}return R.computeVertexNormals(),R});for(let k=0,R=0;k<420&&R<12e3;R++){let v=6-62*Math.pow(r(),1.4),E=i.LAYOUT.path.xCenter+r.range(-1.35,1.35),F=a.pathMask(E,v);if(r()>.06+3.2*F*(1-F)+.35*F)continue;let L=.01+.045*Math.pow(r(),3.5),H=n(E,v);z(E,H+L*.1,v,r.range(0,6.28)),w.order="XYZ";let C=r.range(.75,1.15);b(s,m[k%3],[.27*C,.21*C,.18*C],H,0,0,0,L,L,L*r.range(.7,1.3)),k++}let T=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return T.name="terrain props",T.onBeforeCompile=k=>{e.addSharedUniforms(k),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},T.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:s,material:T,places:c}}var qr=1500;async function Ur(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.Group;i.name="terrain";let r=(T,k,R,v,{order:E=0,parent:F=i,tall:L=1.8}={})=>{let H=P=>{let A=new t.Mesh(P,R);return A.name=T,A.renderOrder=E,v&&A.layers.set(a.MAIN_ONLY),F.add(A),A},C=vn(t,k,e.eye,qr,{grow:P=>P*L+.5}).map(P=>({mesh:H(P.geometry),block:P.block}));if(C.length===1)return e.culler.add(C[0].mesh,C[0].block),[C[0].mesh];k.boundingSphere||k.computeBoundingSphere();let M=H(k);return e.culler.addSet(M,C),[M,...C.map(P=>P.mesh)]},l=Ln(e),s=[],c=new t.Group;c.name="ground",i.add(c);for(let T of An(e)){let k=r(`ground ${T.name}`,T.geometry,l.material,T.mainOnly,{order:10,parent:c});T.name==="unmirrored"&&s.push(...k)}let p=Pn(e),f=Bn(e,p),d=_n(e,p,f.dry),y=e.mirrorNeed,[w,h]=wn(t,d.trees.build(),(T,k,R,v,E,F,L,H,C)=>y.point(T,k,R)||y.point(v,E,F)||y.point(L,H,C)||y.point((T+v+L)/3,(k+E+H)/3,(R+F+C)/3)||y.point((T+v)/2,(k+E)/2,(R+F)/2)||y.point((v+L)/2,(E+H)/2,(F+C)/2)||y.point((L+T)/2,(H+k)/2,(C+R)/2)),g=[],b=[];if(w&&b.push(...r("far trees",w,d.treeMaterial,!1,{tall:3})),h){let T=r("far trees",h,d.treeMaterial,!0,{tall:3});b.push(...T),g.push(...T)}b.push(...r("right wood",d.wood.build(),d.treeMaterial,!0,{tall:3})),g.push(...s);let z=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(i);let x=l.uniforms,S=(T,k,R)=>n.define({id:`terrain.${T}`,tab:"Terrain",label:k,...R});S("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:T=>x.uPathVis.value=T}),S("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:T=>x.uGroundTint.value.setRGB(...T)}),S("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:T=>x.uTexScale.value=T}),S("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:T=>x.uWetness.value=T});let m=(T,k,R,v)=>S(T,k,{min:0,max:1,step:.01,value:v,onChange:E=>R.value=E});return m("trackPatches","Track: grain gathered into damp and dry patches",x.uTrackPatches,0),m("trackRagged","Track: wandering edges and middle strip",x.uTrackRagged,0),m("bankLip","Far bank waterline: lighter, broken lip",x.uBankLip,0),m("ditchRim","Right ditch: rough near bank hides water",x.uDitchRim,1),S("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:T=>{for(let k of b)k.userData.on=T>.001,k.scale.y=Math.max(T,.001)}}),{group:i,ground:c,places:f.places,groundMaterial:l,update(){if(l.prepare(),y.lean!==z){z=y.lean;for(let T of g)T.layers.set(z?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(i),i.traverse(T=>T.geometry&&T.geometry.dispose()),l.material.dispose(),l.dispose(),d.treeMaterial.dispose(),f.material.dispose();for(let T of l.textures)T.dispose()}}}var za={};Qt(za,{create:()=>ei});var tt=Kt(Nt()),Vt=e=>e.isVector3?e:new tt.Vector3(e[0],e[1],e[2]),Xo=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,i=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=i*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,i,r){let l=new tt.Vector3().subVectors(n,t).cross(new tt.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],c=[0,1,2,0,2,3];s.forEach((p,f)=>this.vert(p,l,i[c[f]][0],i[c[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let i=t.map(Vt),r=i.length,l=[],s=[],c=this.rnd()*3,p=this.rnd()*3,f=.86+.14*this.rnd();for(let d=0;d<r;d++){let y=new tt.Vector3().subVectors(i[Math.min(r-1,d+1)],i[Math.max(0,d-1)]).normalize(),w=Vt(Array.isArray(n[0])||n[0]?.isVector3?n[d]:n),h=w.clone().addScaledVector(y,-w.dot(y)).normalize(),g=new tt.Vector3().crossVectors(y,h),[b,z]=typeof o=="function"?o(d/(r-1)):o,x=(S,m)=>i[d].clone().addScaledVector(h,S*b/2).addScaledVector(g,m*z/2);l.push([x(-1,-1),x(1,-1),x(1,1),x(-1,1)]),d&&(c+=i[d].distanceTo(i[d-1])),s.push([c/this.tile,b/this.tile,z/this.tile])}for(let d=0;d<r-1;d++)for(let y=0;y<4;y++){let w=(y+1)%4,h=s[d][1+y%2],g=p+y*.27;this.quad(l[d][y],l[d][w],l[d+1][w],l[d+1][y],[[g,s[d][0]],[g+h,s[d][0]],[g+h,s[d+1][0]],[g,s[d+1][0]]],f)}if(!a.open){let d=[[0,0],[.1,0],[.1,.1],[0,.1]],y=l[0],w=l[r-1];this.quad(y[3],y[2],y[1],y[0],d,f),this.quad(w[0],w[1],w[2],w[3],d,f)}}box(t,o,n,a,i){let r=Vt(t),[l,s]=i?i.map(Vt):[new tt.Vector3(1,0,0),new tt.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],l)}pole(t,o,n,a,i=7,r={}){let l=Vt(t),s=Vt(o),c=new tt.Vector3().subVectors(s,l),p=c.length();c.normalize();let f=Math.abs(c.y)>.9?new tt.Vector3(1,0,0):new tt.Vector3(0,1,0);f.addScaledVector(c,-f.dot(c)).normalize();let d=new tt.Vector3().crossVectors(c,f),y=this.rnd()*3,w=this.rnd()*3,h=.86+.14*this.rnd(),g=r.segs??1,b=r.bend??0,z=(x,S)=>{let m=S/g,T=x/i*Math.PI*2,k=n+(a-n)*m,R=f.clone().multiplyScalar(Math.cos(T)).addScaledVector(d,Math.sin(T)),v=l.clone().addScaledVector(c,p*m).addScaledVector(R,k);return v.y-=b*4*m*(1-m),[v,R,y+x/i*6.28*n/this.tile,w+p*m/this.tile]};for(let x=0;x<g;x++)for(let S=0;S<i;S++){let m=[z(S,x),z(S+1,x),z(S+1,x+1),z(S,x+1)];for(let T of[0,1,2,0,2,3])this.vert(m[T][0],m[T][1],m[T][2],m[T][3],h)}for(let x=1;x<i-1;x++){for(let S of[0,x+1,x])this.vert(z(S,0)[0],c.clone().negate(),S*.03,0,h);for(let S of[0,x,x+1])this.vert(z(S,g)[0],c,S*.03,0,h)}}grid(t,o,n,{wrap:a=!1,flip:i=!1}={}){let r=[];for(let d=0;d<=o;d++)for(let y=0;y<=t;y++)r.push(n(y,d));let l=(d,y)=>r[y*(t+1)+d],s=r.map(()=>new tt.Vector3),c=[],p=new tt.Vector3,f=new tt.Vector3;for(let d=0;d<o;d++)for(let y=0;y<t;y++){let w=d*(t+1)+y,h=[w,w+1,w+t+2,w+t+1];for(let g of[[h[0],h[1],h[2]],[h[0],h[2],h[3]]]){let b=i?[g[0],g[2],g[1]]:g;p.subVectors(r[b[1]].p,r[b[0]].p),f.subVectors(r[b[2]].p,r[b[0]].p);let z=p.clone().cross(f);if(!(z.lengthSq()<1e-14)){for(let x of b)s[x].add(z);c.push(b)}}}if(a)for(let d=0;d<=o;d++){let y=s[d*(t+1)],w=s[d*(t+1)+t];y.add(w),w.copy(y)}for(let d of s)d.normalize();for(let d of c)for(let y of d)r[y].tint&&(this.tint=r[y].tint),this.sheltered=!!r[y].sheltered,this.vert(r[y].p,s[y],r[y].u,r[y].v,r[y].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,n,a=[0,0,1],i=[1,0,0],r=20,l=6){let s=Vt(t),c=Vt(a),p=Vt(i),f=new tt.Vector3().crossVectors(c,p);this.grid(r,l,(d,y)=>{let w=d/r*Math.PI*2,h=y/l*Math.PI*2,g=p.clone().multiplyScalar(Math.cos(w)).addScaledVector(f,Math.sin(w));return{p:s.clone().addScaledVector(g,o+n*Math.cos(h)).addScaledVector(c,n*Math.sin(h)),u:w,v:h}})}get triangles(){return this.pos.length/9}geometry(){let t=new tt.BufferGeometry;return t.setAttribute("position",new tt.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new tt.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new tt.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new tt.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new tt.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var In=Kt(Nt()),{PI:et,sin:dt,cos:$e,min:Zo,max:Qo,abs:So,pow:co,round:Vn}=Math,$t=(e,t,o)=>Zo(o,Qo(t,e)),qe=(e,t,o)=>e+(t-e)*o,Bt=(e,t,o)=>{let n=$t((o-e)/(t-e),0,1);return n*n*(3-2*n)},ye=(e,t,o)=>new In.Vector3(e,t,o);function Ta(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,i]=e[n],[r,l]=e[n+1],s=r-a,c=n?(l-e[n-1][1])/(r-e[n-1][0]):(l-i)/s,p=n+2<o?(e[n+2][1]-i)/(e[n+2][0]-a):(l-i)/s,f=(t-a)/s,d=f*f,y=d*f;return(2*y-3*d+1)*i+(y-2*d+f)*s*c+(-2*y+3*d)*l+(y-d)*s*p}}var gt=2.2,Kr=Ta([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function Wn(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:i=1,drop:r=0,droop:l=0}={}){let s=e.hub-2.24,c=f=>t*Kr(qe(2.2,11.65,(f-gt)/(s-gt)));return{k:t,top:s,R:c,profile:f=>qe($r(f),.96*co(Qo(0,1-co(f,n)),.5),o*Bt(0,.2,f)),capW:t*a,capH:i,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:f=>c(f)*$e(et/8)}}function On(e,t,o){let n=e-Vn(e/(et/4))*(et/4),a=t*$e(et/8)/$e(n),i=t*(1-o),r=$t(.5+(i-a)/(2*.022*t),0,1);return qe(i,a,r)-.022*t*r*(1-r)}function qn(e,t,o,{cols:n=12,rows:a=40,off:i=[0,0],tip:r=[0,0],relief:l=1}){let s=n*8,c=(w,h,g)=>{let b=$t((g-gt)/(t.top-gt),0,1);return ye(i[0]+r[0]*b+dt(w)*h,g,i[1]+r[1]*b+$e(w)*h)},{top:p,R:f}=t,d=[[.62,gt+.3],[.5,gt+.06],[.3,gt-.03],[.12,gt-.02],[.02,gt+.06]],y=a+d.length;return e.grid(s,y,(w,h)=>{let g=w/s*et*2,b=w%s/s,z,x=0;if(h<d.length)x=d[h][0],z=d[h][1];else{let M=(h-d.length)/a;z=qe(gt+.16,p,M)}let S=b*8,m=o(S*2.2+3,z*.7)-.5,T=o(S*9,z*2.6+40)-.5,k=h<d.length?(o(S*14,90)-.5)*.18*l:0,R=On(g,f(Qo(z,gt)),.012)-x+(m*.13+T*.05)*l,v=qe(.55,1,Bt(0,1.5,p-z)),E=h<d.length-1?.55:qe(.85,1,Bt(0,.5,z-gt)),F=.78+.45*(o(S*6+7,z*.22)-.5)+.6*(o(S*1.3,z*.35+20)-.5),L=o(S*.9+60,z*.22+5)-.5,H=[1+.7*L,1,1+1.1*L],C=.5*(o(S*1.7+11,z*.45)-.5);return{p:c(g,R,z+k),u:w/s*14+C,v:z/2,k:Zo(1.1,F)*v*E,tint:H,sheltered:h<d.length}},{wrap:!0}),c}function Un(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,i=[-.6,0,.5,1.3,gt+.32];e.grid(a,i.length-1,(r,l)=>{let s=r/a*et*2,c=i[l],p=s-Vn(s/(et/4))*(et/4),f=t.k*qe(5.42,5.25,$t(c/gt,0,1))*$e(et/8)/$e(p);return{p:ye(o[0]+dt(s)*f,c,o[1]+$e(s)*f),u:r/a*16,v:c/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function Kn(e,t,{off:o=[0,0],front:n=0}){let i=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,s)=>{let c=l/48*et*2,p=On(c,r[s]*t.k*1.01,.04);return{p:ye(o[0]+dt(c)*p,i[s],o[1]+$e(c)*p),u:l/48*14,v:i[s]/1.5,k:[.6,1,.9,.55][s]*qe(1,.3,Bt(.9,.975,$e(c-n+.12))),sheltered:!0}},{wrap:!0})}function bo(e,t,o){let n=t*et/180,a=ye(dt(n),0,$e(n)),i=ye($e(n),0,-dt(n));return{N:a,X:i,at(r,l,s=0,c=null){let p=(c??(l<gt?e.k*qe(5.42,5.25,l/gt)*$e(et/8):e.apothem(l)))+s;return ye(o[0],l,o[1]).addScaledVector(a,p).addScaledVector(i,r)}}}var Ca=[.7,.68,.61],Ma=[.12,.09,.06],jr=[.035,.034,.036];function ko(e,t,o,n,a,i,r){let l=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),c=Qo(l.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,p=(y,w,h=0)=>o.at(y,w,h,c),f=ye(0,1,0);t.color=[.055,.044,.035],t.beam([p(n,a-r/2-.1,-.3),p(n,a+r/2+.1,-.3)],[i+.2,.62],o.X),e.color=jr,e.beam([p(n,a-r/2,.012),p(n,a+r/2,.012)],[i,.03],o.X),e.color=Ma;let d=.065;for(let y of[-1,1])e.beam([p(n+y*i/2,a-r/2,.03),p(n+y*i/2,a+r/2,.03)],[d,.06],o.X);e.beam([p(n-i/2-.03,a+r/2,.03),p(n+i/2+.03,a+r/2,.03)],[d,.06],f),e.beam([p(n-i/2-.1,a-r/2-.03,.06),p(n+i/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([p(n,a-r/2,.03),p(n,a+r/2,.03)],[.035,.035],o.X),e.beam([p(n-i/2,a,.03),p(n+i/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([p(n,a-r*.4,.05),p(n,a-r*.05,.05)],[i*.42,.02],o.X),t.beam([p(n+i/2+.28,a-r/2,.03),p(n+i/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([p(n-i/2-.22,a+r/2+.17,.06),p(n+i/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function jn(e,t,o,n,a,i){let r=ye(0,1,0);e.detail=t.detail=o.detail=.45;let l=(x,S,m,T)=>{let k=n.k*5.4*$e(et/8)+.03,R=(E,F,L=0)=>x.at(E,F,L,k);t.color=[.06,.047,.037];let v=5;for(let E=0;E<v;E++){let F=S-T/2+(E+.5)*T/v;t.beam([R(F,.28,0),R(F,.28+m,0)],[T/v-.015,.06+.012*(E%2)],x.X)}for(let E of[.65,.28+m-.4])t.beam([R(S-T/2,E,.05),R(S+T/2,E,.05)],[.13,.05],r);e.color=Ma;for(let E of[-1,1])e.beam([R(S+E*(T/2+.05),.1,.03),R(S+E*(T/2+.05),.33+m,.03)],[.1,.12],x.X);e.beam([R(S-T/2-.12,.35+m,.03),R(S+T/2+.12,.35+m,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let E=0;E<7;E++)o.beam([R(S-T/2-.45,.22,.14+E*.2),R(S+T/2+.45,.22,.14+E*.2)],[.18,.05],x.N);for(let E of[-1,0,1])o.beam([R(S+E*(T/2+.2),.1,.05),R(S+E*(T/2+.2),.1,1.4)],[.12,.16],x.X);o.beam([R(S-T/2-.2,.08,1.62),R(S+T/2+.2,.08,1.62)],[.3,.07],x.N)},s=bo(n,45,a);l(s,1.3,1.85,1),l(bo(n,225,a),0,1.85,1.1),ko(e,t,s,.12,3.95,.62,.68),ko(e,t,s,0,6.75,.55,.6),ko(e,t,bo(n,180,a),.1,5.2,.55,.62),ko(e,t,bo(n,270,a),0,4.4,.6,.66),ko(e,t,bo(n,225,a),0,5.6,.6,.66),e.detail=.6;let c=.52,p=x=>[s.at(x,0,1,n.k*5.42*$e(et/8)),s.at(x,3.95,.12)],[f,d]=p(-.4),[y,w]=p(.4);for(let[x,S,m]of[[0,c,[.5,.48,.42]],[c,1,Ma]]){e.color=m;for(let[T,k]of[[f,d],[y,w]])e.beam([T.clone().lerp(k,x),T.clone().lerp(k,S)],[.06,.1],s.X);for(let T=1;T<14;T++){let k=T/14;k>x&&k<=S&&e.pole(f.clone().lerp(d,k),y.clone().lerp(w,k),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:h,r:g}=i,b=(x,S,m)=>ye(0,S,0).addScaledVector(g,x).addScaledVector(h,m);e.detail=.75,e.color=[.6,.57,.5],e.pole(b(-5.5,.2,3.5),b(-4.7,3.75,3.15),.075,.06,7),e.pole(b(-5.65,1.75,3.45),b(-5,1.1,3.4),.04,.04,6);let z=-4.35;for(let x of[4.9,5.5])e.beam([b(z,-.2,x),b(z,.5,x)],[.2,.14],g);e.beam([b(z-.35,.5,5.2),b(z+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([b(-4,.3,5.3),b(-3.2,1.45,5.2)],[.42,.3],h),e.color=Ca,e.beam([b(-3.2,1.45,5.2),b(-2.95,2,5.2)],[.3,.24],h)}function $n(e,t,o,n,a){t.detail=e.detail=.7;let i=[];for(let r=0;r<9;r++){let l=et*.5+et*(r+.5)/9;i.push([$e(l-et/2+et/2)*9.6,-dt(l-et/2)*9.6])}i.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of i){let s=ye(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,l),c=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,c-.5,s.z],[s.x,c+.2,s.z],.13,.12,8),e.color=Ca,e.pole([s.x,c+.2,s.z],[s.x,c+.36,s.z],.128,.11,8)}}function Yn(e,t,o,n){let{n:a,r:i}=t,{rnd:r}=e,l=(d,y,w)=>{let h=ye(0,0,0).addScaledVector(i,d).addScaledVector(a,w);return h.y=o(h.x,h.z)+y,h},s=ye(0,1,0);e.detail=.4;let c=n*3.6,p=n*7.8;e.color=[.06,.045,.035],e.beam([l(c,1.1,2.6),l(p,.55,2.6)],d=>[qe(3,1.7,d),2.4],s),e.color=[.075,.05,.036],e.beam([l(c-n*.3,2.75,2.6),l((c+p)/2,1.95,2.6),l(p+n*.35,1.35,2.7)],[2.9,.16],a);for(let d=0;d<6;d++){let y=-n*(5.1+d*.45);e.color=[.1,.07,.05].map(w=>w*r.range(.7,1.2)),e.beam([l(y,-.2,3.2),l(y+r.range(-.1,.1),r.range(.7,1.5)*(1-d*.09),3.2)],[.5,.9],i)}e.color=[.13,.1,.075];let f=null;for(let d=0;d<13;d++){let y=-11+d*1.85+r.range(-.3,.3),w=r.range(.95,1.35),h=6.6+r.range(-.25,.25);if(e.beam([l(y,-.3,h),l(y+r.range(-.12,.12),w,h)],[.14,.12],i),f&&r()<.8)for(let g of[.45,.85])e.beam([l(f[0],g,f[1]),l(y,g+r.range(-.12,.08),h)],[.09,.05],s);f=[y,h]}}var $r=Ta([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),ft=3.05,Gn=(e,t)=>e-.62*t*t*Bt(0,ft,e),Sa=-5.45;function Mo(e,t){let o=$t((-t-1)/4.45,0,1),n=co(1-co(o,6),.5),a=e.capW*qe(3.42,3.16,Bt(-1,ft,t))*n,i=Ta([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*i*co(1-co(o,7),.62)}}function Xn(e,t,o,n,a,{slices:i=40,across:r=40,dx:l=0,relief:s=1,hero:c=!0}){let p=n.eave,f=S=>p-n.droop*S,d=(S,m,T=0)=>{let{w:k,h:R}=Mo(n,S),v=1-So(m),E=v<=0?0:.5-.5*$e(et*v),F=n.profile(E)*k*(m<0?-1:1);return ye(l+F*(1-T/3),f(S)+E*R*(1-T/4),Gn(S,E))},y=S=>{let m=1-S/i;return qe(ft,Sa,m*(1.6-.6*m))};e.detail=0;let w=[];for(let S=0;S<=i;S++)w.push(y(S));w[0]=Sa+.001,e.grid(r,i,(S,m)=>{let T=S/r*2-1,k=d(w[m],T),R=w[m],v=$t((k.y-p)/3.9,0,1),E=(a(k.z*1.1+5,T*4+50)-.5)*.14+(a(k.z*4+9,T*11+70)-.5)*.05,F=ye(l,p+1.2,$t(k.z,-3,1.5)),L=k.clone().sub(F).normalize();k.addScaledVector(L,E*s),(S===0||S===r)&&(k.y+=(a(k.z*5,33)-.5)*.12*s);let H=.84+.3*(a(k.z*3+2,T*1.5+8)-.5)+.25*(a(k.z*.8,T*2+15)-.5),C=R>-3?R/2:-1.5-(et/2-Math.atan2(So(k.x-l)+1e-4,-(R+3)))*1.6;return{p:k,u:C,v:v*2.4,k:Zo(1,H)*qe(.8,1,Bt(0,.12,v))}},{flip:!0}),e.grid(r,2,(S,m)=>{let T=S/r*2-1,k=d(ft,T,m===0?0:.32);return k.z+=[0,.03,-.45][m],{p:k,u:T*3,v:m*.15,k:[.9,.7,.5][m],sheltered:!0}},{flip:!0}),e.grid(1,i,(S,m)=>{let{w:T}=Mo(n,w[m]);return{p:ye(l+(S?1:-1)*T*.985,f(w[m])+.03,w[m]),u:S,v:w[m]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let h=c?13:5,g=Mo(n,ft).w*.95,b=Mo(n,ft).h,z=S=>{let m=0,T=1,k=So(S)/(Mo(n,ft).w*.965);for(let R=0;R<18;R++){let v=(m+T)/2;n.profile(v)>k?m=v:T=v}return m*b*.985};for(let S=0;S<h;S++){let m=qe(-g,g,S/h),T=qe(-g,g,(S+1)/h),k=ft-.34+(c?.03*(S%2):0),R=.8+.2*a(S*3.3,4);t.color=[.066*R,.051*R,.039*R];let v=f(ft)-.12-.12*Bt(g,g*.6,So(m+T)/2),E=ye(l+m,v,k),F=ye(l+T,v,k),L=P=>Gn(ft,P/b)-ft,H=ye(l+T,f(ft)+z(T),k+L(z(T))),C=ye(l+m,f(ft)+z(m),k+L(z(m))),M=S*.37;if(t.quad(E,F,H,C,[[M,0],[M+.13,0],[M+.13,(H.y-v)/2],[M,(C.y-v)/2]]),c){let P=ye(0,0,-.04);t.quad(F,F.clone().add(P),H.clone().add(P),H,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(E.clone().add(P),E,C,C.clone().add(P),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let x=(S,m,T,k,R,v)=>{o.color=v;let E=14,F=ye(l+S,m,ft+.32),L=ye(0,0,1),H=C=>{let M=C/E*et*2,P=.62-.38*$e(M)*R;return ye(F.x+$e(M)*T,m+dt(M)*k*P+.12*$e(M)*R,F.z)};for(let C=0;C<E;C++)for(let M of[F,H(C),H(C+1)])o.vert(M,L,0,0)};t.color=[.05,.04,.032],t.detail=c?.3:.4,t.beam([ye(l-g*.72,p+.22,ft+.2),ye(l,p+.24,ft+.24),ye(l+g*.72,p+.22,ft+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,c&&(x(-.62,p+.22,.72,.36,-1,[.6,.55,.52]),x(1.3,p+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([ye(l-g*.84,p+.02,ft+.3),ye(l+g*.84,p+.02,ft+.3)],[.06,.03],[0,1,0]))}function Zn(e,t,o,{dx:n=0,layout:a={},hero:i=!0,sides:r=7,fat:l=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},c=o.eave,p=[.22,.18,.14],f=(x,S,m)=>x.clone().addScaledVector(S.clone().sub(x).normalize(),-m);e.color=p,e.detail=.15;let d=ye(n,.55,s.foot),y=o.hub-1.12;e.beam([ye(n-s.spruit,y,s.spruitZ),ye(n,y,s.spruitZ),ye(n+s.spruit,y,s.spruitZ)],x=>{let S=1-So(x-.5);return[.34*l*(.4+.6*S),.36*l*(.4+.6*S)]},[0,0,1]);let w=c+.3;e.beam([ye(n-s.short,w,s.shortZ),ye(n+s.short,w,s.shortZ)],[.28*l,.28*l],[0,0,1]);let h=ye(n,c+.75,Sa+1);e.shade=(x,S)=>qe(.62,1,Bt(0,1.4,c+.2-S)),e.pole(d.clone().add(ye(0,-.1,-.12)),h,.24*l,.17*l,r+1,{segs:i?4:1}),e.shade=null;for(let x of[-1,1]){e.detail=.2;let S=ye(n+x*(s.spruit-.3),y,s.spruitZ-.2),m=d.clone().add(ye(x*.22,.05,.1));e.pole(m,f(S,m,.5),.135*l,.115*l,r,{segs:i?4:1,bend:.1}),e.detail=.35;let T=ye(n+x*(s.short-.25),w,s.shortZ-.18),k=d.clone().lerp(h,.09).add(ye(x*.2,0,0));e.pole(k,f(T,k,.45),.105*l,.09*l,r,{segs:i?3:1,bend:.05})}if(!i&&!a.wheel)return;e.detail=i?.55:.5;let g=ye(n,1.35,s.foot-.35),b=.42,z=i?16:8;e.pole(g.clone().add(ye(-.55,0,0)),g.clone().add(ye(.75,0,0)),.13,.11,8),e.ring(g.clone().add(ye(b,0,0)),.78,.055,[1,0,0],[0,1,0],z,i?6:4);for(let x=0;x<8;x++){let S=x*et/4+.2,m=ye(0,$e(S),dt(S));e.pole(g.clone().add(ye(b,0,0)),g.clone().add(ye(b,0,0)).addScaledVector(m,1.08),.035,.03,5)}for(let x of[-.42,.18])e.beam([ye(n+x,.05,s.foot+.1),ye(n+x,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([ye(n-.7,.12,s.foot-.1),ye(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Qn(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var Yr=[.055,.043,.034],Hn=[.05,.04,.032],Nn=[.19,.125,.09];function Jn(e,t,o,n,a){let{bars:i,bar:r,lath:l,segs:s,r0:c=2.05,lead:p,board:f,slim:d=[1,1,1,1],edge:y,twist:w,hero:h,mid:g,rnd:b}=a,z=m=>$t((m-c)/(n-c),0,1),x=m=>qe(...f,z(m)),S=m=>qe(...y,z(m));for(let m=0;m<4;m++){let T=A=>qe(...p,z(A))*d[m],k=m*et/2,R=m%2?-.2:.2,v=(A,G,V)=>{let D=qe(...w,z(G))*et/180,_=G<c?D*Bt(1,c,G):D,I=A*$e(_)+V*dt(_),B=-A*dt(_)+V*$e(_)+R;return ye(I*$e(k)-G*dt(k),I*dt(k)+G*$e(k),B)},E=A=>v(1,A,0).sub(v(0,A,0)),F=(A,G,V,D,_)=>Array.from({length:_+1},(I,B)=>v(A(qe(V,D,B/_)),qe(V,D,B/_),G)),L=(A,G,V)=>Array.from({length:V+1},(D,_)=>E(qe(A,G,_/V))),H=ye(-dt(k),$e(k),0);e.detail=0,e.color=Yr;let C=ye($e(k),dt(k),0);e.beam([0,.5,1].map(A=>ye(-dt(k)*A*n,$e(k)*A*n,R)),A=>[qe(.46,.24,A),qe(.36,.17,A)],C);let M=h?3:1,P=1.85;for(let A=0;A<M;A++){let G=B=>qe(T(B),x(B),(A+.5)/M),V=B=>(x(B)-T(B))/M+(h?.02:0),D=.8+.4*b();e.color=Hn.map(B=>B*D);let _=P+(h?b()*.12:0),I=n+(h?(b()-.5)*.12:0);e.beam(F(G,.215-.022*A,_,I,s),B=>[V(qe(_,I,B)),.045],L(_,I,s))}if(h){let A=b()*6,G=s*2;e.color=Hn.map(V=>V*1.1),e.beam(F(V=>x(V)-.03+.035*dt(V*1.7+A),.2,P+.5,n-.35,G),V=>[.17+.05*dt(V*23+A),.12],L(P+.5,n-.35,G))}e.color=Nn;for(let A=i?1:3;A<=3;A++){e.detail=A===3?.05:.35;let G=c-.05+(h?(A===3?.6:0)+b()*.35:0),V=b()*6,D=h?.045:0,_=l*(h?.85+.4*b():1);e.beam(F(I=>qe(x(I),S(I),A/3)+D*dt(I*.9+V),-.05,G,n+.02,s),[_,_*.6],L(G,n,s))}for(let A=0;A<i;A++){let G=A===0||A===i-1,V=h&&!G?b():1,D=qe(c+.05,n-.04,A/(i-1))+(h&&!G?(b()-.5)*.15:0);e.detail=.2+.75*(A*7%i/i);let _=r*(h?.65+.7*b():1),I=h?(b()-.5)*.11:0,B=S(D)+(h?.02+b()*.07:.02)-(h&&A<2?(2-A)*.35:0);V<.05&&(B=qe(x(D),B,.66));let K=V>.05&&V<.12?.14*(b()<.5?-1:1):0,Y=qe(x(D),B,.5),ne=K?[v(0,D,0),v(Y,D+K,0),v(B,D+I,0)]:[v(0,D,0),v(B,D+I,0)];if(e.beam(ne,[_,_*.62],H),V>.12&&V<.17&&e.beam([v(x(D),D+.11,.03),v(qe(x(D),B,.4+.5*b()),D+.15,.03)],[_,_*.6],H),g&&b()<.3){let Q=qe(x(D),S(D),b()*.6);e.beam([v(Q,D,.03),v(Zo(S(D),Q+.5+.8*b()),D,.03)],[r*1.7,r*.6],H)}}o&&(o.color=Nn,o.grid(1,s,(A,G)=>{let V=qe(c,n,G/s);return{p:v(A?S(V):x(V),V,-.02),u:A,v:G,k:1}})),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([H.clone().multiplyScalar(1.72).setZ(R),H.clone().multiplyScalar(1.8).setZ(R)],[.465,.37],C),t.color=[.4,.35,.29],t.pole(v(T(6)+.02,6,.27),v(x(2.6),2.6,.29),.018,.018,4))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([ye(0,0,-.55),ye(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,h?12:6),t){t.detail=.25,t.color=Ca,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let m=0;m<4;m++){let T=m*et/2+.6;t.pole([$e(T)*.02,dt(T)*.02,.49],[$e(T+.5)*.17,dt(T+.5)*.17,.49],.04,.03,5)}}}var Jo=Math.PI/180,es={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,veil:.1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},veil:.19,sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},veil:.26,sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},veil:.24,sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},ts=[.195,.135,.107],Xr=[.115,.078,.055],Zr=[.2,.12,.085],Qr=[.76,.4,.12],os=[.15,.75,1],as=[1,.2,.05],Jr=.13;async function ei(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:i}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,s=[],c=ai(e),p=n.CAMERA.position;for(let h of n.MILLS){let g=n.millFrame(h),b=e.rng(`windmill-${h.id}`),z=es[h.id]??es.mill3,x=h.detail==="hero",S=h.detail==="mid",m=Wn(h,z.k,z.cap),T={value:1},k={value:new t.Vector2},R={},v={value:new t.Vector3(0,0,h.radius)},E={body:os.map(ce=>ce*(z.air??0)),cap:os.map((ce,ke)=>.2*ce*(z.air??0)+.3*as[ke]*(z.bleed??0)),yard:[0,0,0],sails:as.map(ce=>ce*(z.bleed??0))},F=(ce,ke)=>{var Pe;return R[Pe=`${ce}-${ke}`]??(R[Pe]=ni(e,ce,ke,x?c[ke]:null,{uDetail:T,uHaze:k,uSag:v,uAir:{value:new t.Vector3(...E[ce])}},z.veil))},L={body:{},yard:{},cap:{},sails:{}},H=(ce,ke)=>{var Ge;let Pe=x||ke==="veil"?ke:"plain";return(Ge=L[ce])[Pe]??(Ge[Pe]=new Xo(b))},C=(ce,ke,Pe,Ge)=>{let O=H(ce,ke);return O.detail=0,O.shade=null,O.tile=Ge??1.5,O.color=Pe,O},M=new t.Vector3(p[0]-h.x,0,p[2]-h.z).normalize(),P=new t.Vector3(M.z,0,-M.x),A=x?-.18:0,G=x?-.2:0,V=[P.x*A,P.z*A],D=[P.x*G,P.z*G],_=x?{cols:14,rows:44,relief:1}:S?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};qn(C("body","thatch",ts,2),m,l,{..._,off:V,tip:D}),Un(C("body","brick",Zr,2),m,{off:V,cols:x?4:2}),Kn(C("body","paint",Qr),m,{off:[V[0]+D[0],V[1]+D[1]],front:(h.yawDeg-z.turn)*Jo});let I={n:M,r:P},B=(ce,ke)=>e.groundHeight(h.x+ce,h.z+ke)-h.ground;if(x){let ce=H("body","paint"),ke=H("body","wood_weathered");jn(ce,H("body","wood_tarred"),ke,m,V,I),$n(ce,ke,m,I,B)}else Yn(C("yard","wood_weathered"),I,B,z.clutter);let K=x?{slices:44,across:44,relief:1}:S?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},Y=A+G;Xn(C("cap","thatch",x?Xr:ts,2),H("cap","wood_tarred"),H("cap","paint"),m,l,{...K,dx:Y,hero:x}),Zn(H("cap","wood_weathered"),H("cap","wood_tarred"),m,{dx:A,layout:z.tail,hero:x,sides:x?8:S?6:4,fat:x?1.15:S?1:1.15}),(x||S)&&Qn(H("cap","paint"),m,Y);let ne=x?{bars:32,bar:.064,lath:.07,segs:10}:S?{bars:34,bar:.05,lath:.07,segs:5}:{bars:0,lath:.05,segs:3};Jn(H("sails","wood_weathered"),x||S?H("sails","paint"):null,z.veil?H("sails","veil"):null,h.radius,{...ne,...z.sail,hero:x,mid:S,rnd:b});let Q=new t.Group;Q.name=h.id;let se=new t.Group;se.rotation.y=z.turn*Jo;let ie=new t.Group,be=new t.Group;be.position.set(0,h.hub,n.MILL_HUB_OFFSET),be.rotation.x=-g.tilt;let Ae=new t.Group;be.add(Ae),ie.add(be),Q.add(se,ie),r.add(Q);let xe=0,De=0;for(let[ce,ke]of[["body",se],["yard",Q],["cap",ie],["sails",Ae]])for(let Pe in L[ce]){let Ge=L[ce][Pe];if(!Ge.pos.length)continue;x&&c[Pe]&&(Ge.col=Ge.col.map(($,de)=>$/oi[Pe][de%3]));let O=new t.Mesh(Ge.geometry(),F(ce,Pe));O.name=`${h.id}-${ce}-${Pe}`,ke.add(O),xe+=Ge.triangles,De++}s.push({m:h,f:g,root:Q,cap:ie,sails:Ae,mats:R,uDetail:T,uHaze:k,uSag:v,haze:z.haze,triangles:xe,calls:De,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let f=!1,d=()=>{let h=a.get("mills.select");return h==="All"?s:[s[Number(h.slice(5))-1]]},y=(h,g)=>b=>{if(!f)for(let z of d())z.set[h]=b,g?.(z,b)},w=(h,g,b,z,x)=>a.define({id:`mills.${h}`,tab:"Windmills",label:g,...z,onChange:y(b,x)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((h,g)=>`Mill ${g+1}`)],onChange(){let h=d()[0].set;f=!0;for(let[g,b]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${g}`)&&a.set(`mills.${g}`,h[b]);f=!1}}),w("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),w("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),w("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),w("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(h,g)=>{for(let b in h.mats)h.mats[b].color.setScalar(g*ns)}),w("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(h,g)=>{h.uDetail.value=g;for(let b in h.mats)h.mats[b].normalMap&&h.mats[b].normalScale.setScalar(g)}),{group:r,rotors:s.map(h=>h.sails),stats:s.map(({m:h,triangles:g,calls:b})=>({id:h.id,triangles:g,calls:b})),update(h,g){let b=i.uWindSpeed.value/n.WIND.speed,z=i.uGroundScale.value;for(let x of s){x.uHaze.value.set(i.uHaze.value.x*x.haze,i.uHaze.value.y);let S=x.m.rpm*2*Math.PI/60*x.set.speed*b;x.spin=e.isShot?S*g:(x.spin+S*h)%(2*Math.PI),x.sails.rotation.z=(x.m.bladeDeg+x.set.angle)*Jo+x.spin;let m=4*Jr/x.m.radius**2;x.uSag.value.x=-Math.sin(x.sails.rotation.z)*m,x.uSag.value.y=-Math.cos(x.sails.rotation.z)*m,x.cap.rotation.y=x.f.yaw+x.set.turn*Jo,x.root.position.set(x.m.x,x.m.ground*z,x.m.z)}},dispose(){o.remove(r),r.traverse(h=>h.geometry?.dispose());for(let h of s)for(let g in h.mats)h.mats[g].dispose();for(let h in c)for(let g of Object.values(c[h]))g.dispose()}}}var ti=["thatch","brick","wood_tarred","wood_weathered"],oi={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function ai(e){let t={};for(let o of ti)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var ns=.5;function ni(e,t,o,n,a,i){let r={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,veil:.92}[o],l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n?1:r,metalness:0,...n??{}});(o==="thatch"||o==="plain"||o==="veil")&&(l.side=e.THREE.DoubleSide),o==="veil"&&(l.transparent=!0,l.opacity=i,l.depthWrite=!1),l.color.setScalar(ns),l.name=`mill-${o}`;let s=o==="brick",c=(o==="thatch"||o==="plain"||s)&&t!=="sails";return l.onBeforeCompile=p=>{Object.assign(p.uniforms,a),e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let f=[];o.startsWith("wood")&&f.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),c&&f.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),f.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${f.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"&&o!=="veil"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${c}-${s}-${o.startsWith("wood")}-${o==="veil"}`,l}var Ia={};Qt(Ia,{create:()=>fi});var ho=Kt(Nt()),J=(e=0,t=0,o=0)=>new ho.Vector3(e,t,o),rs=J(0,1,0),Ct=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,i=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),i,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let c=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-c:c),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],i=J();for(let r=0;r<t.length;r++){i.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(i.y)>.95?J(1,0,0):J().crossVectors(i,rs).normalize(),s=J().crossVectors(i,l).normalize();l.crossVectors(s,i);let c=[];for(let p=0;p<3;p++){let f=p/3*Math.PI*2,d=J().addScaledVector(l,Math.cos(f)).addScaledVector(s,Math.sin(f));c.push(this.vert(t[r],d.clone().multiplyScalar(o[r]),d,{...n,ref:Math.max(o[0],1e-4)}))}a.push(c)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let s=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][s]),this.tri(a[r][s],a[r+1][l],a[r+1][s])}}strip(t,o,n){let a=null;for(let i=0;i<t.length;i++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},l=n.fray?i/(t.length-1):0,s=[this.vert(t[i],J(-o[i],0,0),J(0,0,1),r,void 0,-1,l),this.vert(t[i],J(o[i],0,0),J(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,i,r){let l=[];for(let s=0;s<=n;s++){let c=r.low+(Math.PI/2-r.low)*s/n,p=[],f=s===n?1:o;for(let d=0;d<f;d++){let y=(d+s*.5)/o*Math.PI*2,[w,h]=a(y,c),g=J(t.x+Math.cos(y)*Math.cos(c)*w,t.y+Math.sin(c)*h,t.z+Math.sin(y)*Math.cos(c)*w),b=J(Math.cos(y)*Math.cos(c)/w,Math.max(0,Math.sin(c))/h,Math.sin(y)*Math.cos(c)/w).normalize();p.push(this.vert(g,J(),b,{...r,ref:1,color:i(g)},void 0,r.soft?1-s/n:0))}l.push(p)}for(let s=0;s<n;s++)for(let c=0;c<o;c++){let p=(c+1)%o,f=l[s+1];this.tri(l[s][c],f[c%f.length],l[s][p]),f.length>1&&this.tri(l[s][p],f[c],f[p])}}blade(t,o,n,a,i=si){let r=t.length,l=null,s=J(),c=p=>a.fade?p<1-a.fade?Ra*p/(1-a.fade):Ra+(1-Ra)*(p-1+a.fade)/a.fade:0;for(let p=0;p<r;p++){let f=p/(r-1);s.copy(t[Math.min(p+1,r-1)]).sub(t[Math.max(p-1,0)]).normalize();let d=J().copy(n).addScaledVector(s,-n.dot(s)).normalize(),y=a.normal||J().crossVectors(d,s).normalize(),w=(a.flutter||0)*f*f,h={...a,ref:o};if(p===r-1){let g=this.vert(t[p],J(),y,h,w,0,1);this.tri(l[0],l[1],g)}else{let g=o*i(f),b=[this.vert(t[p],d.clone().multiplyScalar(-g),y,h,w,-1,c(f)),this.vert(t[p],d.clone().multiplyScalar(g),y,h,w,1,c(f))];l&&(this.tri(l[0],l[1],b[0]),this.tri(b[0],l[1],b[1])),l=b}}}leaf(t,o,n,a,i,r){let l=J().copy(t).addScaledVector(o,a*.42),s=J().copy(t).addScaledVector(o,a);s.y-=a*.12;let c=J().copy(n).addScaledVector(o,-n.dot(o)).normalize(),p=r.normal||J().crossVectors(c,o).normalize(),f={...r,ref:i},d=this.vert(t,J(),p,f,0),y=this.vert(l,c.clone().multiplyScalar(i),p,f,(r.flutter||0)*.5),w=this.vert(l,c.clone().multiplyScalar(-i),p,f,(r.flutter||0)*.5),h=this.vert(s,J(),p,f,r.flutter||0);this.tri(d,y,w),this.tri(w,y,h)}build(){let t=new ho.BufferGeometry,o=(n,a,i)=>t.setAttribute(n,new ho.Float32BufferAttribute(a,i));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Ra=.76;function si(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Ye=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Fe=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ea=[.27,.185,.128],uo=[.235,.175,.13],Wt=[.175,.1,.066],ea=[.225,.15,.1],Co=[.21,.125,.085],ri=[.08,.155,.032],Aa=[.105,.165,.04],Da=[.2,.145,.062],To=[.08,.118,.03],eo=[.2,.15,.056],Gt=[.27,.155,.078],La=[.125,.16,.06],Fa=[.3,.135,.055];var ii=[.085,.066,.046],ss=[.056,.08,.024],to=[.09,.158,.033],is=[.2,.15,.04],Dt=e=>Math.min(1,Math.max(0,e)),zo=.55;function Pa(e,t,o,n,a,i,r=0,l=1){let s=t()*Math.PI*2,c=t(),p=(c<.6?t.range(0,.18):c<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);c>=.85&&(a*=t.range(.5,.75));let f=a*l*(c<.6?t.range(.05,.08):c<.85?t.range(.07,.1):t.range(.035,.06)),d=c<.6?[.35,.9,1,.3]:[.35,1,.85,.35],y=d.map((w,h)=>{let g=h/(d.length-1);return o.clone().addScaledVector(n,a*g*(1-.3*p*g)).add(J(Math.cos(s)*a*p*.6*g*g,-a*p*.55*g*g,Math.sin(s)*a*p*.6*g*g))});e.strip(y,d.map(w=>f*w),{...i,soft:.8,fray:l===1,refWidth:f})}function ls(e,t,o,n,a,i){let r=t()*Math.PI*2,l=t.range(.3,1.9),s=t.range(.4,2.2),c=[0,.5,1].map(p=>J(o.x+Math.cos(r)*n*(.62*p+.1*p*p),o.y+n*.55*(l*p-s*p*p),o.z+Math.sin(r)*n*(.62*p+.1*p*p)));e.blade(c,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...i,soft:zo})}function li(e,t,{x:o=0,z:n=0,H:a=1.8,detail:i=0,plume:r=!0,broken:l=0,leafy:s=1,plumeSize:c=1,open:p,radius:f=[.0032,.0085],glow:d=1,droop:y=0,blur:w=0,tone:h=null,foot:g=null,upright:b=!1,plumeWide:z=1,plumeGlow:x=d}){let S=t(),m=b?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),T=t.range(-Math.PI,Math.PI),k=Math.pow(t(),4)*.2,R=T+t.gauss()*.9,v=h?Fe(h,Wt,t()*(g?.2:.5)):Fe(Fe(Ea,uo,t()),Wt,Math.pow(t(),1.5)*.9),E=Ye(v,t.range(.68,1.12)),F=g&&Ye(g,t.range(.7,1.15)),L=g?_=>Fe(F,E,Dt((_.y/a-.45)/.5)):E,H=_=>J(o+a*(m*_*Math.cos(T)+k*_*_*Math.cos(R)),a*_*(1-.5*(m+k)**2),n+a*(m*_*Math.sin(T)+k*_*_*Math.sin(R))),C=[4,3,2][i],M=[J(o,-.35,n)];for(let _=1;_<=C;_++)M.push(H(_/C));let P=t.range(...f),A=M[M.length-1].clone(),G=H(1).sub(H(.92)).normalize();if(l){let _=H(l),I=t.range(-Math.PI,Math.PI),B=t.range(-.9,.35),K=J(Math.cos(I),B,Math.sin(I)).normalize(),Y=a*(1-l)*.95;M.length=0,M.push(J(o,-.35,n),H(l*.5),_,_.clone().addScaledVector(K,Y*.55),_.clone().addScaledVector(K,Y).add(J(0,-Y*.1,0))),A=M[M.length-1].clone(),G=K}let V=M.map((_,I)=>P*(1-.25*(I/(M.length-1))));e.strip(M,V,{color:L,thin:.45*d,phase:S,open:p,soft:zo,blur:w});let D=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][i]*s);for(let _=0;_<D;_++){let I=.25+.68*(_+t())/Math.max(1,D);if(l&&I>l)break;ls(e,t,H(I),t.range(.18,.45)*(1.1-.35*I),P*t.range(.9,1.6),{color:Ye(Fe(Ea,v,h?.9:.6),t.range(.65,1.1)),thin:.8*d,flutter:1,phase:S,open:p,blur:w})}r&&Pa(e,t,A,G,t.range(.09,.22)*(a/1.8)*c,{color:Ye(Fe(Co,v,t.range(.2,.7)),t.range(.7,1)),thin:.5*x,flutter:.5,phase:S,open:p,blur:w},y,z)}var Ro=.18;function _a(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:i=.8,brokenChance:r=.06,leafy:l=1,plumeSize:s=1,vary:c=.16,open:p,radius:f,glow:d,droop:y,blur:w,tone:h,foot:g,upright:b,plumeWide:z,plumeGlow:x}){let S=new Ct(Ro,a);for(let m=0;m<t;m++){let T=e()*Math.PI*2,k=t===1?0:Math.sqrt(e())*o,R=a*(1+e.gauss()*c*.7-(e()<.2?e()*.25:0)),v=e()<r?e.range(.4,.82):0;li(S,e,{x:Math.cos(T)*k,z:Math.sin(T)*k,H:Math.max(a*.45,Math.min(a*1.3,R)),detail:n,plume:e()<i,broken:v,leafy:l,plumeSize:s,open:p,radius:f,glow:d,droop:y,blur:w,tone:h,foot:g,upright:b,plumeWide:z,plumeGlow:x})}return S.build()}function Eo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:i=.14,plumeChance:r=.8,plumeSize:l=1,leafy:s=1,tone:c=ea,glow:p=.7,uneven:f=1,radius:d=[.004,.0075],fill:y=3,blur:w=0}){let h=new Ct(Ro,n),g=Fe(c,Co,.5);for(let b=0;b<y;b++){let z=e()*Math.PI*2,x=Math.sqrt(e())*o,S=n*e.range(.6,1),m=e()*Math.PI*2,T=e.gauss()*i*1.5,k=Ye(Fe(g,uo,e()*.3),.9+f*e.range(-.15,.15)),R=Ye(Fe(k,Wt,.6),.6),v=[0,.5,1].map(E=>J(Math.cos(z)*x+Math.cos(m)*T*S*E,E?S*E:-.35,Math.sin(z)*x+Math.sin(m)*T*S*E));h.blade(v,e.range(.03,.055),J(Math.cos(m+1.57),0,Math.sin(m+1.57)),{color:E=>Fe(R,k,Dt(E.y/S)),thin:E=>.1+.5*p*Dt(E.y/S)**2,flutter:.3,phase:e(),normal:J(Math.cos(z)*.5,.7,Math.sin(z)*.5).normalize(),soft:.8},()=>1)}for(let b=0;b<t;b++){let z=e()*Math.PI*2,x=Math.sqrt(e())*o,S=Math.cos(z)*x,m=Math.sin(z)*x,T=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),k=Math.abs(e.gauss())*i+(e()<.12?e.range(1,3)*i:0),R=e()*Math.PI*2,v=Math.pow(e(),3)*e.range(-.6,1.2)*i,E=R+e.gauss()*1.2,F=G=>J(S+T*(k*G*Math.cos(R)+v*G*G*Math.cos(E)),T*G*(1-.4*G*(k+Math.abs(v))**2),m+T*(k*G*Math.sin(R)+v*G*G*Math.sin(E))),L=Ye(Fe(c,e()<.25?Wt:uo,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),H=Ye(Fe(L,Wt,.6),.55),C=G=>Fe(H,L,Dt(G.y/T)),M=e(),P=e.range(...d);h.strip([J(S,-.35,m),F(.5),F(1)],[P,P*.85,P*.6],{color:C,thin:G=>.1+.4*p*Dt(G.y/T)**2,phase:M,soft:zo,blur:w});let A=Math.round(e.range(0,2.4)*s);for(let G=0;G<A;G++)ls(h,e,F(e.range(.4,.92)),e.range(.2,.45),P*e.range(1.1,2),{color:Ye(L,e.range(.7,1.05)),thin:.8*p,flutter:1,phase:M,blur:w});e()<r&&Pa(h,e,F(1),F(1).sub(F(.85)).normalize(),e.range(.1,.22)*l,{color:Ye(Fe(Co,L,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*p,flutter:.6,phase:M,blur:w})}return h.build()}function fo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:i=3,vary:r=.2,fan:l=.13,tone:s=ea,glow:c=.7,uneven:p=1,foot:f=.8,tips:d=0,blur:y=0}){let w=new Ct(Ro,a),h=g=>g<.55?.65+g*.65:1-(g-.55)*1.5;for(let g=0;g<t;g++){let b=e()*Math.PI*2,z=Math.sqrt(e())*o,x=Math.cos(b)*z,S=Math.sin(b)*z,m=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),T=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),k=e()*Math.PI*2,R=G=>J(x+Math.cos(k)*T*m*G*(.5+.5*G),m*G,S+Math.sin(k)*T*m*G*(.5+.5*G)),v=[J(x,-.35,S)];for(let G=1;G<=i;G++)v.push(R(G/i));let E=Ye(Fe(s,e()<.25?Wt:uo,e()*.7),1+p*e.range(-.15,.2)),F=Ye(Fe(E,Wt,.5),f),L=G=>Fe(F,E,Dt(G.y/m)),H=G=>.12+c*Math.max(0,G.y/m)**2,C=e(),M=e()*Math.PI,P=J(Math.cos(M),0,Math.sin(M)),A=J(x/o,.7,S/o).normalize();w.blade(v,n*e.range(.45,1.3),P,{color:L,thin:H,flutter:.3,phase:C,normal:A,soft:.7,blur:y},h)}for(let g=0;g<d;g++){let b=e()*Math.PI*2,z=Math.sqrt(e())*o,x=a*e.range(.1,.2),S=J(Math.cos(b)*z,a*e.range(.78,1.04)-x*.4,Math.sin(b)*z);Pa(w,e,S,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),x,{color:Ye(Fe(s,Co,.6),e.range(.75,1)),thin:.5*c,flutter:.5,phase:e(),blur:Math.max(y,.15)},.2)}return w.build()}function cs(e,{strands:t,spread:o,width:n,H:a=1.8,fan:i=.2,tone:r=ea,glow:l=.3,foot:s=.65,fade:c=.45}){let p=new Ct(Ro,a),f=Fe(r,Fe(Wt,uo,.75),.35),d=Ye(Fe(f,Wt,.5),s),y=J(0,.8,.6);for(let w=0;w<t;w++){let h=e()*Math.PI*2,g=Math.sqrt(e())*o,b=Math.cos(h)*g,z=Math.sin(h)*g,x=a*e.range(.5,1.1),S=e.gauss()*i,m=E=>J(b+S*x*E,x*E,z),T=e.range(.88,1.12),k=E=>Ye(Fe(d,f,Dt(E.y/a)),T),R=E=>.12+l*Dt(E.y/a)**2,v=e.gauss()*.35;p.blade([J(b,-.35,z),m(.4),m(.8),m(1)],n*e.range(.6,1.4),J(Math.cos(v),0,Math.sin(v)),{color:k,thin:R,flutter:.3,phase:e(),normal:y,blur:.3,fade:c},()=>1)}return p.build()}function Ba(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:i=.75,size:r=1}){let l=new Ct(Ro,n);for(let s=0;s<t;s++){let c=e()*Math.PI*2,p=Math.sqrt(e())*o,f=J(Math.cos(c)*p,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(c)*p),d=e.range(.09,.2)*r,y=d*e.range(.22,.38),w=e()*Math.PI*2,h=e.range(.25,1.3),g=J(Math.cos(w)*Math.sin(h),Math.cos(h),Math.sin(w)*Math.sin(h)),b=[0,.5,1].map(x=>f.clone().addScaledVector(g,d*x).add(J(0,-d*.25*h*x*x,0))),z=Ye(Fe(Co,e()<.5?ea:uo,e.range(.1,.8)),e.range(.5,1.3));l.strip(b,[y*.6,y,y*.45],{color:z,thin:.5*i,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:y})}return l.build()}function Ao(e,{blades:t,spread:o,H:n,halfWidth:a,segs:i=2,flex:r=.05,dry:l=.15,arch:s=.6,glow:c=.45,blur:p=0}){let f=new Ct(r,n);for(let d=0;d<t;d++){let y=e()*Math.PI*2,w=Math.sqrt(e())*o,h=y+e.gauss()*.7,g=n*e.range(.45,1.05),b=g*s*e.range(.15,1.1),z=[];for(let m=0;m<=i;m++){let T=m/i;z.push(J(Math.cos(y)*w+Math.cos(h)*b*T*T,g*(T*1.12-.12*T*T-b/g*.22*T*T)-(m===0?.06:0),Math.sin(y)*w+Math.sin(h)*b*T*T))}let x=e()<l?Fe(Da,Aa,e()*.7):Fe(ri,Aa,e()*.7),S=J(-Math.sin(h),e.range(-.3,.3),Math.cos(h)).applyAxisAngle(rs,e.gauss()*.6);f.blade(z,a*e.range(.7,1.25),S,{color:Ye(x,e.range(.75,1.2)),thin:c,flutter:.35,phase:e()*.35,soft:zo,blur:p})}return f.build()}function Ga(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:i=.07,comb:r=.6,tall:l=.1,sides:s=6,flex:c=.09,tipGlow:p=1,floor:f=1,dry:d=0,blur:y=0,rim:w=0,green:h=1}){let g=new Ct(c,i+n),b=[to[0]*.85,to[1]*.85*h,to[2]*.85],z=Ye(b,f),x=[e()*6.283,e()*6.283],S=m=>[t*(1+.16*Math.sin(2*m+x[0])+.1*Math.sin(3*m+x[1])),i];g.dome(J(),s,1,S,()=>z,{low:-.5,thin:0,phase:0,open:-1,soft:w});for(let m=0;m<o;m++){let T=e()*Math.PI*2,k=Math.sqrt(e())*t,R=J(Math.cos(T)*k,i*.5*(1-(k/t)**2),Math.sin(T)*k),v=e()<l,E=n*(v?e.range(1.2,1.9):e.range(.5,1.15)),F=e.gauss()*1.2,L=v?e.range(.1,.4):r*e.range(.5,1.3),H=[0,.5,1].map(P=>J(R.x+Math.cos(F)*E*L*P,R.y+E*(P-.45*L*P*P),R.z+Math.sin(F)*E*L*P)),C=e()<d?Ye(Fe(Da,to,e.range(.4,.75)),.85):Ye(b,e.range(.7,1.3)*(v?1.06:1)),M=Fe(C,is,e.range(.2,.6)*p);g.blade(H,a*e.range(.7,1.3),J(-Math.sin(F),e.range(-.3,.3),Math.cos(F)),{color:P=>Fe(C,M,Dt((P.y-R.y)/(E*.8))**2),thin:v?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:y})}return g.build()}function us(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:i,sides:r=6,dry:l=.08,flex:s=.12}){let c=o+a*.7,p=new Ct(s,c),f=w=>-(.3+.7*Dt(w.y/c)),d=[e()*6.283,e()*6.283],y=w=>[t*(1+.22*Math.sin(2*w+d[0])+.14*Math.sin(3*w+d[1])),o];p.dome(J(),r,2,y,()=>Ye(to,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let w=0;w<n;w++){let h=e()*Math.PI*2,g=Math.sqrt(e()),b=J(Math.cos(h)*g*t*.9,o*.7*(1-g*g),Math.sin(h)*g*t*.9),z=h+e.gauss()*.9,x=a*e.range(.4,1.25),S=.25+.75*g*e(),m=[0,.5,1].map(R=>J(b.x+Math.cos(z)*x*S*R,b.y+x*(R-.5*S*R*R),b.z+Math.sin(z)*x*S*R)),T=Ye(e()<l?Ye(Fe(Da,to,e.range(.3,.7)),.8):Fe(to,Aa,e()*.3),e.range(.6,1.3)),k=Fe(T,is,e.range(.2,.6));p.blade(m,i*e.range(.7,1.4),J(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:R=>Fe(T,k,Dt((R.y-b.y)/(x*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return p.build()}var ci={scrub:{core:To,blade:[To,Fe(To,eo,.6)],dry:Fe(eo,Gt,.5)},murky:{core:Fe(To,Gt,.3),blade:[Fe(To,Gt,.25),Fe(eo,Gt,.45)],dry:Fe(eo,Gt,.6)},withered:{core:Ye(Gt,.55),blade:[Fe(eo,Gt,.6),Gt],dry:Ea}},ui=.35;function Do(e,{R:t,H:o,blades:n,sides:a,rings:i,halfWidth:r,segs:l,bladeLength:s,dry:c=.06,flex:p=.05,upright:f=0,tones:d="scrub",glow:y=.5}){let w=ci[d],h=new Ct(p,o+s*(.6+.4*f)),g=[e()*6.283,e()*6.283],b=x=>[t*(1+.16*Math.sin(2*x+g[0])+.1*Math.sin(3*x+g[1])),o];h.dome(J(),a,i,b,x=>Ye(w.core,(.5+.3*Math.max(0,x.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let z=.75*(1-.7*f);for(let x=0;x<n;x++){let S=e()*Math.PI*2,m=Math.asin(Math.pow(e(),.8)),T=J(Math.cos(S)*Math.cos(m),Math.sin(m)+ui,Math.sin(S)*Math.cos(m)).normalize(),k=J(Math.cos(S)*Math.cos(m)*t*.9,Math.sin(m)*o*.8,Math.sin(S)*Math.cos(m)*t*.9),R=S+e.gauss()*.8,v=s*e.range(.45,1.2),E=e.range(.35,.95)+.5*f,F=[];for(let H=0;H<=l;H++){let C=H/l;F.push(J(k.x+Math.cos(R)*v*z*C,k.y+v*(E*C-.55*(1-.7*f)*C*C),k.z+Math.sin(R)*v*z*C))}let L=e()<c?Fe(w.dry,w.blade[1],e()*.6):Fe(w.blade[0],w.blade[1],e());h.blade(F,r*e.range(.7,1.3),J(-Math.sin(R),e.range(-.3,.3),Math.cos(R)),{color:Ye(L,e.range(.92,1.08)),thin:H=>.2+y*Math.max(0,H.y/h.height),flutter:.35,phase:e()*.3,normal:T,soft:zo})}return h.build()}function hs(e,{H:t,R:o,body:n,stems:a,leaves:i,whips:r,leafSize:l=.12,detail:s=0,tree:c=!1,brown:p=0}){let f=new Ct(.08,t),d=[],y=(M,P,A,G)=>d.push({p:M,d:P,size:A,young:G}),w=M=>{let P=Math.min(1,Math.hypot(M.x,M.z)/o),A=Math.min(1,Math.max(0,M.y/(t*n)));return Math.min(1,.6+.3*A*A+.1*P+(M.y>t*n?.35:0))},h=[];for(let M=0;M<7;M++)h.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let g=M=>{let P=0,A=0,G=0;for(let[V,D,_]of h){let I=Math.exp(5*(Math.cos(M-V)-1));P+=D*I,A+=_*I,G+=I}return[P/G,A/G]},b=[0,1,2,3].map(()=>e()*6.283),z=M=>.5+.28*Math.sin(M.x*4.4/o+b[0])*Math.sin(M.y*6/t+b[1])+.22*Math.sin(M.z*7/o+b[2]+M.y*1.9);function x(M,P,A,G,V,D,_=.13){let I=V===0?5:V===1?3:2,B=[M.clone()],K=P.clone(),Y=M.clone();for(let se=0;se<I;se++)K.add(J(e.gauss()*_,D*e.range(.4,1.2),e.gauss()*_)).normalize(),Y.addScaledVector(K,A/I),B.push(Y.clone());let ne=B.map((se,ie)=>G*(1-.72*(ie/I))),Q={color:Ye(ii,e.range(.8,1.2)),thin:0,phase:.1,open:w};return V===0&&s===0?f.tube(B,ne,Q):f.strip(B,ne,Q),B}let S=(M,P)=>{let A=Math.min(.9999,P)*(M.length-1),G=Math.floor(A);return M[G].clone().lerp(M[G+1],A-G)},m=(M,P)=>{let A=Math.min(M.length-2,Math.floor(P*(M.length-1)));return M[A+1].clone().sub(M[A]).normalize()},T=(M,P,A,G,V)=>{for(let D=0;D<P;D++){let _=A+(1-A)*e(),I=m(M,_).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();y(S(M,_),I,G*e.range(.65,1.3),V)}},k=[];if(c){let M=x(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let P=0;P<a;P++){let A=.22+.76*((P+e()*.6)/a),G=P*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,A*1.05)))*(1+.4*Math.cos(G-2.6));k.push(x(S(M,A),J(Math.cos(G),.75,Math.sin(G)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let M=0;M<a;M++){let P=M/a*6.283+e.gauss()*.4,A=e.range(.15,.85),[G,V]=g(P),D=J(Math.cos(P)*Math.sin(A),Math.cos(A),Math.sin(P)*Math.sin(A)),_=Math.min(t*n*V/Math.max(.35,Math.cos(A)),o*G/Math.max(.2,Math.sin(A)))*e.range(.85,1.05);k.push(x(J(Math.cos(P)*.2,-.2,Math.sin(P)*.2),D,_,e.range(.018,.034),0,.05))}let R=[];for(let M of k){let P=c?5:s===0?6:3;for(let A=0;A<P;A++){let G=.3+.7*((A+e())/P),V=e()*6.283,D=m(M,G).add(J(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),_=x(S(M,G),D,(c?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);R.push(_)}}let v=[];for(let M=0;M<r;M++){let P=e()*6.283,[A,G]=g(P),V=Math.sqrt(e()),D=J(Math.cos(P)*V*o*A*.9,t*n*G*Math.sqrt(1-.8*V*V)*.8,Math.sin(P)*V*o*A*.9),_=(t-D.y)*(1-.45*V*V)*(.35+.65*G)*(.15+.85*Math.pow(e(),1.5)),I=.15+.45*V,B=x(D,J(Math.cos(P)*I+e.gauss()*.22,1,Math.sin(P)*I+e.gauss()*.22).normalize(),Math.max(.3,_),.007,1,.05,.3);v.push(B);let K=e.int(1,3);for(let Y=0;Y<K;Y++){let ne=x(S(B,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),_*e.range(.22,.5),.004,2,.12,.3);v.push(ne),e()<.5&&v.push(x(S(ne,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),_*e.range(.1,.25),.003,2,.12,.3))}}let E=Math.round(i*(c?0:s===0?.5:.2)),F=Math.round(i*(c?.4:.1));for(let M=0;M<F/5;M++)T(e.pick(R),5,c?.4:.25,l,!1);if(v.length)for(let M=0;M<E;M++){let P=S(e.pick(v),Math.min(.99,.2+.8*Math.sqrt(e())));y(P.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(c)for(let M=0;M<i*.6;M++){let P=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));y(J(P.x*o*.95,t*.64+P.y*t*.34,P.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let L=c?J(0,t*.52,0):J(0,.1,0),H=i-d.length;for(let M=0;M<H&&!c;M++){let P=e()*6.283,[A,G]=g(P),V=Math.asin(Math.pow(e(),.8)),D=.78+.3*e()+.05*e.gauss(),_=t*n*G,I=J(L.x+Math.cos(P)*Math.cos(V)*o*A*D,L.y+Math.sin(V)*_*D,L.z+Math.sin(P)*Math.cos(V)*o*A*D);y(I,J(Math.cos(P)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(P)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!c){let M=P=>{let[A,G]=g(P),V=s===0?e.range(.76,.9):e.range(.62,.72);return[o*A*V,t*n*G*V]};f.dome(L,s===0?14:10,s===0?5:3,M,()=>Ye(Fe(ss,eo,p*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:P=>w(P)*.85})}let C=f.index.length;for(let M=d.length-1;M>0;M--){let P=Math.floor(e()*(M+1));[d[M],d[P]]=[d[P],d[M]]}for(let M of d){let P=w(M.p),G=J((M.p.x-L.x)/o,(M.p.y-L.y)/(t*n*(c?.4:1)),(M.p.z-L.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(c?.4:.2)).normalize(),V=z(M.p);f.leaf(M.p,M.d,J(e.gauss(),e.gauss(),e.gauss()),M.size,M.size*e.range(.26,.42),{normal:G,color:Ye(Fe(ss,eo,c?.3+.3*V:Math.min(1,p+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:c?.6:.04+.22*Math.min(1,Math.max(0,(M.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:P})}return{geometry:f.build(),branchIndexCount:C}}var Ha=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function ds(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),i=r(!0);return{material:a,sprite:i,uniforms:o,clumpUniforms:n};function r(l){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=l?"plant clumps":"plants",l&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=c=>{e.addSharedUniforms(c),Object.assign(c.uniforms,o),l&&Object.assign(c.uniforms,n);let p=(y,w,h)=>{if(!y.includes(w))throw new Error(`plant material: shader part not found: ${w}`);return y.replace(w,h)},f=c.vertexShader;f=p(f,"#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
attribute vec3 aSide;
attribute vec4 aBend;
attribute vec3 aMisc;
attribute vec3 aSoft;
attribute vec4 iPlant; // phase, color shift -1..1, green or gray shift -1..1, openness to the sky 0..1
uniform float uVegPixel;
uniform float uVegHeight;
uniform float uVegBend;
uniform float uVegVariation;
uniform float uVegThrough;
uniform float uVegClump;
varying float vOpen;
varying vec3 vThrough;
varying vec4 vSoft;
varying vec3 vTurf; // place on the ground (x, z) and, for turf only, the strength of the grass clumps
varying float vMove; // sideways motion on screen since the frame before, in pixels of the full picture
#ifdef KD_SPRITE
attribute vec4 iClump; // which picture, how often it repeats across, wind travel of the top in meters, height along the plant at the top (negative: turf)
attribute vec4 iLie;   // x: how much the ground rises across the clump, meters per meter
varying vec3 vClumpUv;
varying vec3 vToneAdd;
#define KD_TURF (iClump.w < 0.0)
#define KD_FLEX iClump.z
#else
#define KD_TURF (aMisc.z < 0.0)
#define KD_FLEX aMisc.x
#endif
// The plant's own tone on a color of its model: lighter or darker, warmer or cooler, and for turf the tone
// of the ground it stands on.
vec3 kdTone(vec3 c) {
    float shift = iPlant.y;
    float kdWarm = 1.0;
    if (KD_TURF) {
      // Grass clumps (uVegClump): a tussock or patch of turf keeps half of its own tone, so tussocks differ half
      // as much from the turf they stand in.
      shift = mix(shift, 0.5 * shift - 0.1, uVegClump);
      // Turf takes part of its tone from the ground it stands on, so neighbors match: slow lighter and darker
      // stretches a few steps wide, and finer clumps. The patches are long along the dike (z): from eye height the
      // ground is seen so flat that round patches would lie in the picture as thin streaks, and long ones show
      // as clumps.
      vec2 kdSpot = instanceMatrix[3].xz + (mat3(instanceMatrix) * position).xz;
      float kdSlow = (kdNoise2(kdSpot * vec2(0.9, 0.25) + vec2(63.0, 11.0)) - 0.5) * 1.8;
      // The closed floor under the blades (a dome: its width is 1) keeps to the slow part. It has too few corners
      // to carry a finer pattern, which would show on it as flat facets.
      // A clump picture has the blades' own tones in it already.
#ifdef KD_SPRITE
      float kdFine = 0.0;
#else
      float kdFine = aMisc.y > 0.5 ? 0.0 : (kdNoise2(kdSpot * vec2(2.9, 0.5) + vec2(5.0, 25.0)) - 0.5) * 1.8 + (kdNoise2(kdSpot * vec2(6.0, 1.0) + vec2(17.0, 43.0)) - 0.5) * 1.6 + (kdNoise2(kdSpot * vec2(14.0, 2.2) + vec2(31.0, 7.0)) - 0.5) * 2.6;
#endif
      // Grass clumps (uVegClump): every blade moves toward the common green of the turf and toward the tone of
      // the floor it stands on, and the lightest blades are dimmed, so the light and dark lie in the clumps
      // (see the fragment shader) and not in single bright blades.
      if (aMisc.y < 0.5) c = mix(c, vec3(0.078, 0.148, 0.03), 0.85 * uVegClump);
      shift = min(shift + kdSlow + kdFine * (1.0 - 0.85 * uVegClump), mix(1.4, 0.9, uVegClump));
      // Rough grass at dusk: the light clumps are dry and yellow-olive, the hollows a deep green.
      kdWarm = clamp(1.1 + 0.5 * shift * uVegVariation, 0.5, 1.6);
    }
    shift *= uVegVariation;
    c *= exp2(shift * 0.55);
    c.r *= kdWarm;
    vec3 warm = c * vec3(1.16, 0.95, 0.74);
    vec3 cool = c * vec3(0.84, 1.06, 1.12);
    return mix(c, iPlant.z > 0.0 ? warm : cool, abs(iPlant.z) * uVegVariation);
}`),f=p(f,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),f=p(f,"#include <begin_vertex>",`
  vec3 kdRoot = instanceMatrix[3].xyz;
  vec3 kdAxis = position - aSide;
  kdAxis.y *= kdAxis.y > 0.0 ? uVegHeight : 1.0;
  mat3 kdInst = mat3(instanceMatrix);
  vec3 kdWorldAxis = kdInst * kdAxis;
  vec3 kdSide = kdInst * aSide;
  vec3 kdToCam = cameraPosition - (kdRoot + kdWorldAxis);
  float kdDist = length(kdToCam);
  // How many times too narrow the part is for the screen. Narrow parts are widened to the smallest width.
  // Only parts a few pixels wide get their soft edge: on a thinner one it would break the line into dashes.
  float kdNarrow = 0.5 * uVegPixel * kdDist / (abs(aMisc.y) * length(kdInst[0]));
  // A part that stands out of focus (aSoft.z above 1) is blurred: it is never drawn as a hairline but some
  // pixels wide, and keeps its soft edge at any size (w: the coverage below which the edge is cut off).
  float kdBlur = max(abs(aSoft.z) - 1.0, 0.0);
  float kdKeep = kdBlur > 0.0 ? 1.0 : 1.0 - smoothstep(0.15, 0.4, kdNarrow);
  float kdWide = clamp(kdNarrow * (1.0 + 2.0 * kdBlur), 1.0, 24.0);
  // A part far out of focus is drawn nearly twice as wide and keeps a solid middle: all soft edge, its few
  // steps of coverage would break a thin stalk into beads.
  // (Lead, cycle 9 verify: the solid middle made the stalks read as thick dark cards, so the edge is as it was.)
  float kdEdge = min(abs(aSoft.z), 0.8);
  vSoft = vec4(aSoft.xy, sign(aSoft.z) * kdEdge * kdKeep, kdBlur > 0.0 ? 0.1 : 0.3);
  if (aMisc.y < 0.0) {
    vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), kdToCam));
    kdSide = across * aSide.x * length(kdInst[0]);
    // Shade the strip as the round stem it stands for.
    vNormal = normalize(mat3(viewMatrix) * (kdToCam / kdDist + across * sign(aSide.x) * 1.1));
#ifdef KD_SPRITE
    kdWorldAxis.y += iLie.x * aSide.x * length(kdInst[0]); // the clump's foot follows the ground
#endif
  }
  // Turf is lit as level ground, whatever way a blade or the bank leans: seen at a flat angle, leaning
  // parts would otherwise show their dark underside.
  if (KD_TURF) vNormal = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
  float kdPhase = fract(iPlant.x + aBend.w);
#ifdef KD_SPRITE
  float kdH = aBend.x * abs(iClump.w);
  vClumpUv = vec3((aSoft.x * 0.5 + 0.5) * iClump.y, position.y, iClump.x);
#else
  float kdH = aBend.x;
#endif
  // The wind's strength at the root, worked out once for the lean and for the flutter.
  float kdGust = kdWindStrength(kdRoot.xz);
  vec3 kdOff = kdWindBendAt(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust);
  vec3 kdFar = kdOff;
  float kdFl = aBend.y * uVegBend * min(KD_FLEX * 0.13, 0.03) * kdGust;
  float kdT = uTime * (4.2 + 2.6 * kdPhase) + kdPhase * 40.0 + position.y * 9.0 + position.x * 7.0;
  // Every plant has a curve of its own, so copies of one model never lean alike.
  float kdOwn = 6.2832 * fract(iPlant.x * 7.31);
  kdWorldAxis.xz += vec2(cos(kdOwn), sin(kdOwn)) * (KD_FLEX * 0.8 * fract(iPlant.x * 31.7) * kdH * kdH * length(kdInst[1]));
  kdOff += kdFl * vec3(sin(kdT), 0.7 * sin(kdT * 1.37 + 1.0), cos(kdT * 0.83));
  vec3 transformed = kdRoot + kdWorldAxis + kdSide * kdWide + kdOff;
  transformed.y += max(kdRoot.y, 0.0) * (uGroundScale - 1.0);
  vTurf = vec3(transformed.xz, KD_TURF ? uVegClump : 0.0);

  // Open to the sky: more toward the tips and at the edge of a stand. Turf (negative value) is lit alike all over.
  float kdTop = clamp(kdH, 0.0, 1.0);
  vOpen = aMisc.z < 0.0
    ? -aMisc.z * mix(0.7, 1.0, iPlant.w)
    : aMisc.z * mix(mix(0.3, 1.0, iPlant.w), 1.0, kdTop * kdTop * 0.75) * mix(0.55, 1.0, smoothstep(0.0, 0.5, kdTop));
  vec3 kdView = -kdToCam / kdDist;
  float kdLow = mix(0.3, 1.0, smoothstep(-0.3, 0.02, kdView.y));
#ifdef KD_SPRITE
  // Openness and thinness come from the picture (see the fragment shader).
  vOpen = 1.0;
  vThrough = kdAtmosphere(normalize(vec3(kdView.x, max(kdView.y, 0.03), kdView.z))) * (uVegThrough * kdLow * 0.5);
#else
  vThrough = kdAtmosphere(normalize(vec3(kdView.x, max(kdView.y, 0.03), kdView.z))) * (aBend.z * uVegThrough * kdLow * vOpen * vOpen * 0.5);
#endif
`),f=p(f,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),f=p(f,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),c.vertexShader=f;let d=c.fragmentShader;d=p(d,"#include <common>",`#include <common>
varying float vOpen;
varying vec3 vThrough;
varying vec4 vSoft;
varying vec3 vTurf;
varying float vMove;
#ifdef KD_SPRITE
uniform highp sampler2DArray tClumpA;
uniform highp sampler2DArray tClumpB;
uniform vec3 uClumpLook;
varying vec3 vClumpUv;
varying vec3 vToneAdd;
#endif
float kdClumpHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float kdClumpNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(kdClumpHash(i), kdClumpHash(i + vec2(1.0, 0.0)), f.x), mix(kdClumpHash(i + vec2(0.0, 1.0)), kdClumpHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`),d=p(d,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${Ha("vSoft")}
#ifdef KD_SPRITE
  vec4 kdClumpA = texture(tClumpA, vClumpUv, uClumpLook.x);
  vec4 kdClumpB = texture(tClumpB, vClumpUv, uClumpLook.x);
  vec2 kdTexel = vClumpUv.xy * vec2(textureSize(tClumpA, 0).xy);
  float kdSmall = max(0.0, 0.5 * log2(max(dot(dFdx(kdTexel), dFdx(kdTexel)), dot(dFdy(kdTexel), dFdy(kdTexel)))));
  kdCover *= clamp(kdClumpA.a * (1.0 + uClumpLook.z * kdSmall), 0.0, 1.0);
#endif
#ifdef KD_SPRITE
  float kdCut = uClumpLook.y;
#else
  float kdCut = vSoft.w;
#endif
  // While frames are gathered the alpha channel holds motion (below), so the card cannot fade the edge by it:
  // about half covered counts as covered, and the gathering makes the edge soft.
  if (uGather > 0.5) kdCut = max(kdCut, 0.42);
  if (kdCover < kdCut) discard;
  diffuseColor.a = kdCover;
#ifdef KD_SPRITE
  diffuseColor.rgb = max(vec3(0.004), diffuseColor.rgb * kdClumpA.rgb / max(kdClumpA.a, 0.004) + vToneAdd);
#endif
  if (vTurf.z > 0.0) {
    // Grass clumps: light and dark lie on the ground in clumps a hand or two wide and a step long (long along
    // the dike, because the ground is seen so flat), on the blades and on the floor between them alike.
    vec2 kdAt = vTurf.xy * vec2(7.0, 1.1);
    float kdClump = 0.65 * kdClumpNoise(kdAt) + 0.35 * kdClumpNoise(kdAt * 0.45 + 13.0);
    diffuseColor.rgb *= exp2(min((kdClump - 0.5) * 2.8, 0.45) * vTurf.z); // the light clumps stay dim: dusk grass has deep hollows, no bright patches
  }
  float faceDirection = 1.0;
  vec3 normal = normalize(vNormal);
  if (dot(normal, vViewPosition) < 0.0) normal = -normal;
  // Lean the normal toward the sky, so thin blades take light like the soft mass they belong to.
  normal = normalize(normal + 0.55 * (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 nonPerturbedNormal = normal;`),d=p(d,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),d=p(d,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),c.fragmentShader=d},s.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",s}}var zt=128;function Na(e,t,o,n=0){let a=t.attributes.position,i=t.attributes.aSide,r=t.index.array,l=a.count,s=new Int32Array(l);for(let h=0;h<l;h++)s[h]=h;let c=h=>{for(;s[h]!==h;)s[h]=s[s[h]],h=s[h];return h};for(let h=0;h<r.length;h+=3){let g=c(r[h]);s[c(r[h+1])]=g,s[c(r[h+2])]=g}let p=new Float32Array(i.array),f=new Float32Array(a.array),d=new Uint8Array(l);for(let h=0;h<l;h++)Math.abs(p[h*3])+Math.abs(p[h*3+1])+Math.abs(p[h*3+2])>1e-9&&(d[c(h)]=1);let y=new Uint8Array(l);for(let h=n;h<r.length;h++)y[r[h]]=1;for(let h=0;h<l;h++)if(y[h])if(d[c(h)])for(let g=0;g<3;g++)f[h*3+g]+=(o-1)*p[h*3+g],p[h*3+g]*=o;else n||(f[h*3]*=o,f[h*3+2]*=o);let w=vo(e,t);return w.setAttribute("position",new e.BufferAttribute(f,3)),w.setAttribute("aSide",new e.BufferAttribute(p,3)),w.computeBoundingSphere(),w.computeBoundingBox(),w}function fs(e,t,o,n,a,i){let r=[],l=[Array.from(e)];for(;l.length;){let s=l.pop(),c=1/0,p=-1/0,f=1/0,d=-1/0;for(let g of s)c=Math.min(c,t[g]),p=Math.max(p,t[g]),f=Math.min(f,o[g]),d=Math.max(d,o[g]);let y=(f+d)/2,w=(p-c)/a(y),h=(d-f)/i(y);if(s.length>1&&(s.length>1.5*n(y)||w>1||h>1)){let g=w>=h?t:o;s.sort((z,x)=>g[z]-g[x]||z-x);let b=s.length>>1;l.push(s.slice(0,b),s.slice(b))}else r.push(s)}return r}function ps(e,t,o,n){let{xs:a,ys:i,zs:r,sizes:l}=t,s=o.length,c=0,p=0,f=0,d=0,y=0;for(let A of o)c+=a[A]/s,p+=r[A]/s,f+=i[A]/s,d+=l[A*2]/s,y+=l[A*2+1]/s;let w=Math.hypot(c-e.x,p-e.z)||1,h=(c-e.x)/w,g=(p-e.z)/w,b=-g,z=h,x=1/0,S=-1/0,m=1/0,T=-1/0,k=0,R=0,v=0,E=0;for(let A of o){let G=(a[A]-c)*b+(r[A]-p)*z,V=(a[A]-e.x)*h+(r[A]-e.z)*g;x=Math.min(x,G),S=Math.max(S,G),m=Math.min(m,V),T=Math.max(T,V),k+=G*G,R+=G*(i[A]-f),v+=(V-w)*(V-w),E+=(V-w)*(i[A]-f)}let F=(A,G)=>Math.max(-G,Math.min(G,A)),L=F(R/(k+.3*s),.4),H=F(E/(v+.3*s),.4),C=f-H*(w-m),M=Math.atan2(e.y-C,m),P=(n.max.y-Math.min(0,n.min.y))*y;return{n:s,x:e.x+h*m,y:C,z:e.z+g*m,fx:h,fz:g,ax:b,az:z,front:m,spread:S-x,deep:T-m,sx:d,sy:y,pitch:M,lieAcross:L,rise:P+(T-m)*Math.max(0,Math.sin(M)+H)}}function ms(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,i=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
attribute vec3 aSide;
attribute vec4 aBend;
attribute vec3 aMisc;
attribute vec3 aSoft;
attribute vec4 iPlant;
attribute vec3 iGround; // the ground around the plant: its height at x = z = 0 and its rise along x and z
uniform vec3 uBakeToCam;
uniform float uBakeWidth;
uniform float uBakeTone;
uniform vec3 uBakeLie;
varying vec4 vSoft;
varying vec3 vAlbedo;
varying vec2 vAux;
varying float vAbove;
void main() {
  // The plant as the plant material places it (vegetation/material.js), in still air.
  vec3 kdRoot = instanceMatrix[3].xyz;
  vec3 kdAxis = position - aSide;
  mat3 kdInst = mat3(instanceMatrix);
  vec3 kdWorldAxis = kdInst * kdAxis;
  vec3 kdSide = kdInst * aSide;
  float kdNarrow = 0.5 * uBakeWidth / (abs(aMisc.y) * length(kdInst[0]));
  float kdBlur = max(abs(aSoft.z) - 1.0, 0.0);
  float kdKeep = kdBlur > 0.0 ? 1.0 : 1.0 - smoothstep(0.15, 0.4, kdNarrow);
  float kdWide = clamp(kdNarrow * (1.0 + 2.0 * kdBlur), 1.0, 24.0);
  float kdEdge = min(abs(aSoft.z), 0.8);
  vSoft = vec4(aSoft.xy, sign(aSoft.z) * kdEdge * kdKeep, 0.0);
  if (aMisc.y < 0.0) kdSide = normalize(cross(vec3(0.0, 1.0, 0.0), uBakeToCam)) * aSide.x * length(kdInst[0]);
  float kdH = aBend.x;
  float kdOwn = 6.2832 * fract(iPlant.x * 7.31);
  kdWorldAxis.xz += vec2(cos(kdOwn), sin(kdOwn)) * (aMisc.x * 0.8 * fract(iPlant.x * 31.7) * kdH * kdH * length(kdInst[1]));
  float kdTop = clamp(kdH, 0.0, 1.0);
  float open = aMisc.z < 0.0
    ? -aMisc.z * mix(0.7, 1.0, iPlant.w)
    : aMisc.z * mix(mix(0.3, 1.0, iPlant.w), 1.0, kdTop * kdTop * 0.75) * mix(0.55, 1.0, smoothstep(0.0, 0.5, kdTop));
  vAux = vec2(open, aBend.z);
  // Lighter and darker plants within the clump; the clump's own tone is added when it is drawn.
  vAlbedo = color * exp2((iPlant.y - uBakeTone) * 0.55);
  // Without the ground's slope across the clump: the card leans with the ground it is drawn on.
  vec3 at = kdRoot + kdWorldAxis + kdSide * kdWide;
  vAbove = at.y - iGround.x - dot(at.xz, iGround.yz);
  at.y -= uBakeLie.z * dot(at.xz, uBakeLie.xy);
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
}`,fragmentShader:`
uniform float uBakeMode;
varying vec4 vSoft;
varying vec3 vAlbedo;
varying vec2 vAux;
varying float vAbove;
void main() {
  if (vAbove < 0.0) discard; // what the ground hides is not in the picture, which stands in front of that ground
${Ha("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),c=null,p=null,f=0,d=new o.Matrix4,y=new o.Color;function w(g){if(c&&g<=f)return!1;for(let z of[c,p])z&&z.dispose();f=Math.max(8,Math.ceil(g/8)*8);let b={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};c=new o.WebGLArrayRenderTarget(zt,zt,f,{...b,type:o.HalfFloatType}),p=new o.WebGLArrayRenderTarget(zt,zt,f,{...b,type:o.UnsignedByteType});for(let z of[c,p])z.texture.wrapS=o.RepeatWrapping,z.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=c.texture,t.tClumpB.value=p.texture,!0}function h(g,b,z,x,S,m,T,k){c.texture.generateMipmaps=p.texture.generateMipmaps=k;let{xs:R,ys:v,zs:E,matrices:F,data:L}=z,H=x.length,C=vo(o,b);C.setDrawRange(0,Math.min(b.index.count,T));let M=new o.InstancedMesh(C,s,H),P=new Float32Array(H*4),A=new Float32Array(H*3),G=0,V=S.pitch,D=[S.fx*Math.cos(V),-Math.sin(V),S.fz*Math.cos(V)],_=[S.fx*Math.sin(V),Math.cos(V),S.fz*Math.sin(V)],I=b.attributes.position.array,B=m*S.front,K=0,Y=1/0,ne=-1/0,Q=0;x.forEach((xe,De)=>{d.fromArray(F,xe*16),d.elements[12]=R[xe]-S.x,d.elements[13]=v[xe]-S.y,d.elements[14]=E[xe]-S.z,M.setMatrixAt(De,d),P.set(L.subarray(xe*4,xe*4+4),De*4),G+=L[xe*4+1]/H;let ce=a(R[xe],E[xe]),ke=(a(R[xe]+.4,E[xe])-a(R[xe]-.4,E[xe]))/.8,Pe=(a(R[xe],E[xe]+.4)-a(R[xe],E[xe]-.4))/.8;A.set([ce-S.y-ke*(R[xe]-S.x)-Pe*(E[xe]-S.z),ke,Pe],De*3);let Ge=d.elements;for(let O=0;O<I.length;O+=3){let $=Ge[0]*I[O]+Ge[4]*I[O+1]+Ge[8]*I[O+2]+Ge[12],de=Ge[2]*I[O]+Ge[6]*I[O+1]+Ge[10]*I[O+2]+Ge[14],We=$*S.ax+de*S.az,Ie=Ge[1]*I[O]+Ge[5]*I[O+1]+Ge[9]*I[O+2]+Ge[13]-S.lieAcross*We,it=$*_[0]+Ie*_[1]+de*_[2];K=Math.max(K,Math.abs(We)),Y=Math.min(Y,it),ne=Math.max(ne,it),Q=Math.max(Q,Math.hypot($,Ie,de))}}),K+=B+.02,Y-=B*.5+.01,ne+=B+.02,C.setAttribute("iPlant",new o.InstancedBufferAttribute(P,4)),C.setAttribute("iGround",new o.InstancedBufferAttribute(A,3)),M.frustumCulled=!1,i.add(M);let se=Q+10;r.left=-K,r.right=K,r.bottom=Y,r.top=ne,r.near=.01,r.far=2*se,r.position.set(-D[0]*se,-D[1]*se,-D[2]*se),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-D[0],-D[1],-D[2]),l.uBakeWidth.value=B,l.uBakeTone.value=G,l.uBakeLie.value.set(S.ax,S.az,S.lieAcross);let ie=n.getRenderTarget(),be=n.getClearAlpha();n.getClearColor(y),n.setClearColor(0,0);for(let xe of[0,1])l.uBakeMode.value=xe,n.setRenderTarget(xe?p:c,g),n.clear(),n.render(i,r);n.setRenderTarget(ie),n.setClearColor(y,be),i.remove(M);for(let xe of Object.keys(C.attributes))xe!=="iPlant"&&xe!=="iGround"&&C.deleteAttribute(xe);C.setIndex(null),C.dispose(),M.dispose();let Ae=Math.cos(V);return{w:2*K,h:(ne-Y)/Ae,y0:Y/Ae}}return{reserve:w,bake:h,read(g){let b=new Uint8Array(zt*zt*4),z=n.getRenderTarget();n.setRenderTarget(p,g),n.readRenderTargetPixels(p,0,0,zt,zt,b);let x=new Uint16Array(zt*zt*4);return n.setRenderTarget(c,g),n.readRenderTargetPixels(c,0,0,zt,zt,x),n.setRenderTarget(z),{aux:b,color:x}},get layers(){return f},dispose(){for(let g of[c,p])g&&g.dispose();c=p=null,f=0,s.dispose()}}}function gs(e){let o=[],n=[],a=[],i=[],r=[],l=[],s=[],c=[];for(let d=0;d<3;d++){let y=d/2;for(let w of[-1,1])o.push(w*.5,y,0),n.push(0,0,1),a.push(1,1,1),i.push(w*.5,0,0),r.push(y,0,0,0),l.push(0,-.5,1),s.push(w,0,0);if(d){let w=(d-1)*2;c.push(w,w+1,w+2,w+2,w+1,w+3)}}let p=new e.BufferGeometry,f=(d,y,w)=>p.setAttribute(d,new e.Float32BufferAttribute(y,w));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",i,3),f("aBend",r,4),f("aMisc",l,3),f("aSoft",s,3),p.setIndex(c),p.computeBoundingSphere(),p.computeBoundingBox(),p}var St=Math.PI/180,bt=1.8,hi=4.5,di=3e3;async function fi(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:i,MILLS:r,CAMERA:l}=n,{noise2:s,millLandDistance:c,shoreWobble:p,pathMask:f}=e.ground,d=e.groundHeight,{material:y,sprite:w,uniforms:h,clumpUniforms:g}=ds(e);e.applyHaze(y),e.applyHaze(w);let b=new t.Group;b.name="vegetation";let z=[],x=[],S={leftMass:0,bedPlumes:0},m=(u,N,W)=>{let te=Math.min(1,Math.max(0,(W-u)/(N-u)));return te*te*(3-2*te)},T=(u,N)=>Math.atan2(-u,-N)/St,k=(u,N,W=7)=>r.every(te=>Math.hypot(u-te.x,N-te.z)>W),R=new t.Matrix4,v=new t.Quaternion,E=new t.Quaternion,F=new t.Euler,L=new t.Vector3,H=new t.Vector3,C=[];function M(u,N,W,{density:te,layer:me=e.LAYERS.BOTH,rnd:j,keepOrder:le=!1,over:he=bt,leaves:fe=null,share:Re=null}){if(!W.length)return;if(!le)for(let ee=W.length-1;ee>0;ee--){let re=Math.floor(j()*(ee+1));[W[ee],W[re]]=[W[re],W[ee]]}let Ee=new Float32Array(W.length*16),oe=new Float32Array(W.length*4),pe=new Float32Array(W.length),q=new Float32Array(W.length),X=new Float32Array(W.length),ve=new Float32Array(W.length*2);W.forEach((ee,re)=>{F.set(ee.tz||0,0,-(ee.tx||0)),v.setFromEuler(F),E.setFromAxisAngle(t.Object3D.DEFAULT_UP,ee.yaw),v.multiply(E),R.compose(L.set(ee.x,ee.y??d(ee.x,ee.z),ee.z),v,H.set(ee.s,ee.s*(ee.sy||1),ee.s)),R.toArray(Ee,re*16),pe[re]=L.x,q[re]=L.y,X[re]=L.z,ve[re*2]=H.x,ve[re*2+1]=H.y,oe[re*4]=j(),oe[re*4+1]=ee.c??j.range(-1,1),oe[re*4+2]=ee.g??j.range(-.4,.4),oe[re*4+3]=ee.open??1}),N.boundingSphere||N.computeBoundingSphere(),N.boundingBox||N.computeBoundingBox(),C.push({name:u,geometry:N,inst:{n:W.length,matrices:Ee,data:oe,xs:pe,ys:q,zs:X,sizes:ve},density:te,layer:me,over:he,leaves:fe,share:Re,id:C.length})}let P=new Set(["iPlant","iClump","iLie"]),A=[];function G(u,N,W,te,me,j,le,he=null){let{matrices:fe,data:Re,xs:Ee,ys:oe,zs:pe,sizes:q}=te,X=N.boundingSphere,ve=N.index.count/3/le.over,ee=(Le,ge,we)=>(Math.hypot(X.center.x,X.center.z)+X.radius)*Math.max(q[Le*2],q[Le*2+1]*.35*ge)*(1+we)+.3,re=(Le,ge)=>{let we=me[Le],[Oe,He]=Io(e.eye,Ee[we],pe[we]),lt=ee(we,1,.3),ot=lt<He?Math.asin(lt/He):Math.PI;ge[0]=Oe-ot,ge[1]=Oe+ot,ge[2]=He-lt},_e=Le=>{let ge=vo(t,N),we=new t.InstancedMesh(ge,W,Le.length),Oe=new Float32Array(Le.length*4);Le.forEach((He,lt)=>{we.setMatrixAt(lt,R.fromArray(fe,He*16)),Oe.set(Re.subarray(He*4,He*4+4),lt*4)}),ge.setAttribute("iPlant",new t.InstancedBufferAttribute(Oe,4));for(let[He,lt,ot]of he||[]){let ct=new Float32Array(Le.length*ot);Le.forEach((Z,ae)=>ct.set(lt.subarray(Z*ot,Z*ot+ot),ae*ot)),ge.setAttribute(He,new t.InstancedBufferAttribute(ct,ot))}return we.name=u,we.layers.set(j),we.computeBoundingSphere(),we.userData.ranks=Le,b.add(we),A.push(we),we},ze=(Le,ge)=>{Le.bound=(we,Oe,He)=>{let lt=1/0,ot=-1/0;for(let ct of ge){let Z=(X.center.y+X.radius)*q[ct*2+1]*we;lt=Math.min(lt,oe[ct]-X.radius*q[ct*2+1]),ot=Math.max(ot,Math.max(oe[ct],0)*He+Z*(1+Oe))}Le.block=pa(e.eye,ct=>{for(let Z of ge)ct(Ee[Z],pe[Z],ee(Z,we,Oe))},lt-.3,ot+.3)},x.push(Le)},Se=fa(me.length,re,ve,di).map(Le=>Le.map(ge=>me[ge])),Ke=Se.map(_e);if(Se.length===1)ze(e.culler.add(Ke[0],null),Se[0]);else{let Le=_e(me);e.culler.addSet(Le,Ke.map(ge=>({mesh:ge,block:null}))).forEach((ge,we)=>ze(ge,Se[we])),Ke.unshift(Le)}return z.push({...le,name:u,meshes:Ke}),Ke}let V=(u,N,W)=>{let te=Array.from({length:N},()=>[]);for(let me of u)te[Math.floor(W()*N)].push(me);return te};function D(u,N,W=.1,te=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*W+N.gauss()*te,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*W+N.gauss()*te,u}let _=(u,N)=>i.dike.xWater+p(u,N)*.35;function I(u,N){let W=_(u,N)-u,te=s(u*.33+12,N*.21+5),me=s(u*.9+60,N*.75+33),j=(m(.4,.7,s(u*.3+31,N*.5+77))*2.1+.35*me+.9*s(u*1.7+19,N*.9+4)-.3)*m(-24,-42,N)-.3*m(-34,-20,N),le=m(-12,-17,N),he=-.35-j+le*((s(N*.35+5,3.3)-.5)*.9+(s(N*1.1+1,7.7)-.5)*.5-1.2*m(.55,.8,s(N*.23+3,9.5))),fe=1.25+(te-.5)*1+(me-.5)*.6,Re=.3+.7*m(.2,.45,me),Ee=1-m(he-.2,he+.5,W),oe=m(he-.35,he+.2,W)*(1-.8*m(fe*.4,fe+.5,W))*(1-m(fe+.6,fe+1.8,W))*Re*(1-.75*Ee*m(.4,.62,s(u*1.2+13,N*1.1+8))),pe=Math.hypot(u-l.position[0],N-l.position[2]),q=W-fe,X=2.2+6.8*(1-m(18,26,pe)),ve=.6+.6*s(u*.17+40,N*.13+8)+.4*(te-.5),ee=1+(1-m(13,21,pe))*Math.exp(-Math.max(0,q)/1.5),re=25*Math.exp(-Math.max(0,q)/1.9)*ee*m(0,.8,q)*(1-m(X-1.2,X,q))*ve*(1-m(30,37,T(u,N)))*(.85+.15*m(34,27,T(u,N))),_e=le*(1-m(he-1.3,he-.1,W)**2)*m(he-1.5,he-1.2,W)*m(.35,.7,s(u*.8+3,N*.45+91));return{d:W,D:pe,out:q,dense:oe,loose:re,stray:_e,over:Ee,land:he}}let B=(u,N)=>(1.3+.4*s(u*.4+7,N*.3+21)+.3*s(u*1.5+41,N*1.2+2)**2)*(.88+.24*s(u*2.1+3,N*.9+57))*(.74+.32*s(N*.3+3,5.5)+.2*s(N*.08+11,2.5))*(1-.5*m(-50,-120,N));function K(){let u=e.rng("reed-belt"),N=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],W={};for(let q of N){let X=[],ve=[],ee=[],ze=(q.z1-q.z0)*11.8,Se=Math.max(q.dense,q.loose*30),Ke=Math.round(ze*Se*bt);for(let Le=0;Le<Ke;Le++){let ge=u.range(-13,-1.2),we=u.range(q.z0,q.z1),Oe=u()*Se,He=I(ge,we),lt=.85*Math.max(0,-d(ge,we)),ot=1-.16*m(-22,-12,we);if(Oe<q.dense*He.dense){let ct=(Math.min(2,ot*B(ge,we))*(1-.3*m(.2,1.2,-He.d)-.15*m(-.3,1.2,He.out))+lt)/2.1,Z=s(ge*1.3+90,we*.9+14),ae=u()<.1?u.range(1.08,1.2):1,Me=(2.05+lt+1.5*m(12,18,He.D))/2.4,ue=D({x:ge,z:we,s:Math.min(Me,ct*u.range(.8,1.1)*ae),yaw:u()*6.283,thin:He.out>-.45,open:.5+.2*m(-.6,.6,He.out),c:u.gauss()*.25+(Z-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=He.over*u.range(.05,.4),X.push(ue)}else if(Oe<q.dense*He.dense+q.loose*He.loose/hi){let ct=Math.min(2.2,2.6-.052*He.D)+.5*(1-m(.8,2.5,He.out))*m(18,26,He.D);if(ct<.9)continue;let Z=u()<.25?u.int(1,2):u.int(3,8),ae=u.range(.15,.6),Me=1-.6*u()**1.3;for(let ue=0;ue<Z;ue++){let Te=u()*6.283,Qe=ae*Math.sqrt(u()),ut=ct*Math.max(.33,Math.min(1.08,Me*u.range(.6,1.12)))+lt,Mt=D({x:ge+Math.cos(Te)*Qe,z:we+Math.sin(Te)*Qe,s:ut/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Mt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Mt.tz+=u.range(-.15,.15)),ve.push(Mt)}}else Oe<q.dense*.4*He.stray&&ee.push(D({x:ge,z:we,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}W[q.name]={tufts:X,loose:ve,strays:ee}}let te=q=>_a(u,q),me={density:"reed",rnd:u},j={...me,layer:e.LAYERS.MAIN_ONLY},le={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...j,share:()=>1-.25*Math.min(1,S.bedPlumes)},fe=W.near.tufts.filter(q=>!q.thin),Re=W.near.tufts.filter(q=>q.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((q,X,ve)=>M(`reed bed near ${X}`,Eo(u,{...le,fill:7,...q}),fe.filter((ee,re)=>re%ve.length===X),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((q,X,ve)=>M(`reed bed edge ${X}`,Eo(u,{...le,fill:3,...q}),Re.filter((ee,re)=>re%ve.length===X),j)),M("reed bed near mirror",te({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),W.near.tufts.map(q=>({...q})),{...me,layer:e.LAYERS.REFLECTION_ONLY});let Ee={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Fa,blur:.5,upright:!0},oe=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(W.near.loose.concat(W.side.loose),oe.length,u).forEach((q,X)=>M(`reed stalk ${X}`,te({...Ee,...oe[X]}),q,me)),M("reed stray",te({...Ee,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),W.near.strays.concat(W.mid.strays,W.far.strays),j);let pe=q=>q.z<-60;V(W.mid.tufts.filter(q=>!pe(q)),2,u).forEach((q,X)=>M(`reed bed mid ${X}`,Eo(u,{reeds:6,spread:.4,vary:.2+.06*X,fan:.08+.05*X,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),q,me)),M("reed loose mid",te({...Ee,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),W.mid.loose,me),M("reed mass far",fo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),W.far.tufts.concat(W.far.loose,W.mid.tufts.filter(pe)),me),M("reed tuft side",te({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),W.side.tufts,me),Y(W.near.tufts,W.mid.tufts.filter(q=>!pe(q)))}function Y(u,N){let W=e.rng("reed-bed-plumes"),te=()=>S.bedPlumes,me=(oe,pe)=>W.gauss()*.2+(s(oe*1.3+90,pe*.9+14)-.5)*.9,j=oe=>({x:oe.x+W.gauss()*.12,z:oe.z+W.gauss()*.12,s:oe.s*(.78+.24*s(oe.z*.8+31,6.6)),yaw:W()*6.283,tx:oe.tx,tz:oe.tz,c:me(oe.x,oe.z)+1.05,g:W.range(.1,.6),open:oe.open}),le=oe=>I(oe.x,oe.z).over<.4,he={density:"reed",rnd:W,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:te};V(u.filter(le).map(j),2,W).forEach((oe,pe)=>M(`reed bed plumes ${pe}`,Ba(W,{tufts:20,spread:.4,size:1.2,from:.25}),oe,he)),M("reed bed plumes mid",Ba(W,{tufts:9,spread:.45,size:1.4,from:.3}),N.filter(le).map(j),he);let fe=[],Re=[],Ee=Math.round(2520*1.5);for(let oe=0;oe<Ee;oe++){let pe=W.range(-70,-11),q=_(i.dike.xWater,pe)+W.range(-.9,2.1),X=d(q,pe);if(X<-.1)continue;let ve=I(q,pe),ee=ve.land-ve.d;ee>.5&&ee<1.7&&W()<.25*m(.62,.75,s(q*1.1+51,pe*.7+17))?fe.push(D({x:q,z:pe,y:X,s:W.range(.35,.6),yaw:W()*6.283,c:me(q,pe)+.8,g:W.range(.1,.6),open:.6},W,.12,.1)):ee>-.9&&ee<.4&&W()<m(.45,.6,s(pe*.45+29,3.1))*(.4+.6*m(.3,.6,s(q*1.4+7,pe*1.2+29)))&&Re.push({x:q,z:pe,y:X,s:W.range(1.5,2.9),sy:W.range(.8,1.15),yaw:W()*6.283,c:W.gauss()*.3-1,g:W.range(0,.5),open:.4})}M("reed clumps in grass",Eo(W,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,he),M("grass among reeds",Ao(W,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Re,{...he,density:"grass"})}function ne(){let u=e.rng("mill-land"),N=l.position,W=i.millShore.map(Z=>[...Z]);W[0]=[-11.5,-760],W[W.length-1]=[-150,-6];let te=[],me=[],j=[],le=[],he=[],fe=[],Re=[],Ee=[],oe=(Z,ae)=>{let Me=T(Z,ae);return m(43,48,Me)*(1-m(61,64,Me))},pe=(Z,ae)=>{let Me=T(Z,ae);return m(53,55.5,Me)*(1-m(60,61.5,Me))},q=(Z,ae,Me)=>{let ue=T(Z,ae),Te=m(17,19,ue)*(1-m(42,46,ue))*m(-106,-92,ae);return .13+.045*Math.max(0,Me-2)+4*(1-Te)},X=(Z,ae)=>1-m(31,36,T(Z,ae)),ve=(Z,ae,Me)=>{let ue=T(Z,ae),Te=Math.hypot(Z-N[0],ae-N[2]);return ue<30.7||ue>33.8||Te>170?!0:d(Z,ae)+Me<N[1]-.0128*Te-.3},ee=(Z,ae,Me,ue)=>{let Te=Math.hypot(Z-N[0],ae-N[2]);ve(Z,ae,.8*Me)&&(Te<95?te:me).push({x:Z,z:ae,s:Me,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Z=0;Z+1<W.length;Z++){let[ae,Me]=W[Z],[ue,Te]=W[Z+1],Qe=Math.hypot(ue-ae,Te-Me),ut=-(Te-Me)/Qe,Mt=(ue-ae)/Qe,Et=Math.round(Qe*34*bt);for(let qt=0;qt<Et;qt++){let Po=u(),po=u.range(-7,7),nt=ae+(ue-ae)*Po+ut*po,st=Me+(Te-Me)*Po+Mt*po,ia=Math.hypot(nt-N[0],st-N[2]);if(u()>Math.min(1,(42/ia)**1.5))continue;let Ut=c(nt,st);if(Ut<-.5||!k(nt,st,6.5))continue;let ro=s(nt*.13+80,st*.13+14),Xt=s(nt*.5+8,st*.5+54),Zt=m(-31,-37,nt)*m(-55,-40,st),_o=oe(nt,st),Es=m(.55,.72,s(nt*.21+5,st*.21+61)+.1*Zt+.4*Zt*_o);if(q(nt,st,Ut)<.5){u()<.05?Re.push(D({x:nt,z:st,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Ut<1.5&&u()<.7*(.3+Xt)&&fe.push({x:nt,z:st,s:u.range(.4,.9)*(.5+ro),sy:u.range(.6,1.4)*(1-.4*m(.5,1.5,Ut)),yaw:u()*6.283,c:-.5+1*X(nt,st)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let Ua=s(nt*.3+50,st*.3+7),Ka=1+6*ro+4*Zt;if(u()<(.6+.4*_o)*Es*(1-m(Ka,Ka+2+3*Xt,Ut))*(.25+.75*m(.4,1,Ut))){let Ls=pe(nt,st)*Zt,ja=(.2+.3*Xt+.3*ro+.2*Zt+.15*Zt*_o+.16*Ls*m(0,2,Ut))*u.range(.6,1.15);if(!ve(nt,st,2*ja))continue;(ia<95?j:le).push(D({x:nt,z:st,s:ja,yaw:u()*6.283,c:u.gauss()*.2+(Ua-.5)*.6-.7-.5*_o+.1*X(nt,st),g:u.range(-.3,.2)-.6*(1-X(nt,st)),open:.8},u,.14,.09));continue}let As=m(-.5,1.4,Ut),Ds=(.45+1.5*ro*ro+.5*Xt*ro+.35*Zt)*(.55+.45*As)*(1+.5*m(90,300,ia));u()<.55+.6*Xt&&ee(nt,st,Ds,{g:(Xt-.65)*1.2+u.gauss()*.15+.8*X(nt,st),c:(Ua-.5)*2+(Xt-.5)*.8+1.5+.4*X(nt,st)+u.gauss()*.2})}}for(let Z=0;Z<3e3*bt;Z++){let ae=u.range(16,46)*St,Me=44*Math.pow(2.6,u()),ue=-Math.sin(ae)*Me,Te=-Math.cos(ae)*Me,Qe=c(ue,Te),ut=q(ue,Te,Qe);if(Qe<.1||ut>.85||!k(ue,Te,6.5))continue;let Mt=s(ue*.22+41,Te*.16+8),Et=s(ue*.7+8,Te*.5+54);u()>.45+Et||he.push({x:ue,z:Te,s:u.range(.8,1.5),sy:Math.min(2.4,ut/.17*(.35+.9*Et)),yaw:u()*6.283,c:(Mt-.5)*1.2+(Et-.5)*.5+u.gauss()*.1+1.1+.8*X(ue,Te),g:(Mt-.5)*.8,open:.8})}r.forEach((Z,ae)=>{let Me=Math.round((ae===0?90:60)*bt);for(let ue=0;ue<Me;ue++){let Te=u()*6.283,Qe=u.range(5.4,9.5),ut=s(Math.cos(Te)*2.2+20+ae*9,Math.sin(Te)*2.2+20);ee(Z.x+Math.cos(Te)*Qe,Z.z+Math.sin(Te)*Qe,(.35+.5*ut*ut)*(ae===0?.6:1.1),{c:(ut-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let re=Math.round(1500*bt);for(let Z=0;Z<re;Z++){let ae=u.range(2,100)*St,Me=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(ae)*Me,Te=-Math.cos(ae)*Me;if(c(ue,Te)<5||!k(ue,Te))continue;let Qe=s(ue*.055+2,Te*.055+90);u()>.15+1.1*m(.3,.65,Qe)||ee(ue,Te,Math.min(q(ue,Te,12)*1.6,.5+.9*Qe)*u.range(.7,1.3)*(1+.5*m(90,300,Me)),{g:u.range(.4,1),c:(s(ue*.12+33,Te*.12)-.5)*1+.8+u.gauss()*.2})}let _e=Math.round(3e3*bt);for(let Z=0;Z<_e;Z++){let ae=u.range(11,58)*St,Me=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(ae)*Me,Te=-Math.cos(ae)*Me;if(c(ue,Te)<3||!k(ue,Te,9))continue;let Qe=s(ue*.045+12,Te*.045+40),ut=s(ue*.16+2,Te*.16+81),Mt=104+44*(Qe-.5)+16*(ut-.5);if(u()>m(Mt-9,Mt+12,Me)*(.2+.9*m(.25,.6,.6*ut+.4*s(ue*.09+5,Te*.09+70))))continue;let Et=m(.2,.8,s(ue*.09+12,Te*.05+40)),qt=(.12+.34*Et*(.4+Qe)+.3*ut)*u.range(.6,1.2);ve(ue,Te,2*qt)&&Ee.push(D({x:ue,z:Te,s:qt,yaw:u()*6.283,c:(ut-.5)*.9+(Qe-.5)*.9+u.gauss()*.12+.75+.35*m(130,210,Me)-.6*m(36,46,ae/St),g:u.range(.2,.9)-.9*m(.7,1,Et),open:.8},u,.1,.06))}let ze=[],Se=Math.round(3400*bt);for(let Z=0;Z<Se;Z++){let ae=u.range(38,78),Me=38+34*Math.sqrt(u()),ue=-Math.sin(ae*St)*Me,Te=-Math.cos(ae*St)*Me,Qe=c(ue,Te);if(Qe>3.4||Qe<-6.5)continue;let ut=s(ue*.28+14,Te*.28+66),Mt=m(38,41,ae)*(1-m(72,78,ae))*m(-6.5+2.5*ut,-3.5+2*ut,Qe)*(1-.6*m(1.5,3.4,Qe));if(u()>Mt)continue;let Et=m(44.5,46.5,ae)*(1-m(53.5,55.5,ae)),qt=s(ue*1.1+3,Te*1.1+47),Po=(1.5+.55*m(42,47,ae))*(.94+.24*ut)*(.84+.34*qt)*(1-.32*Et)*u.range(.85,1.08),po=Math.max(d(ue,Te),-.1);ze.push(D({x:ue,z:Te,y:po,s:(Po-po)/2,yaw:u()*6.283,c:u.gauss()*.3+(ut-.5)*.8+(qt-.5)*.7-.2+.3*m(47,41,ae)+.7*m(51,56,ae)-.4*Et,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ke=e.rng("left-reed-mass"),Le=ze.map(Z=>{let ae=T(Z.x,Z.z),Me=1-.38*m(.4,.7,s(Z.x*.17+90,Z.z*.17+12))-.16*s(Z.x*.6+7,Z.z*.6+33),ue=s(Z.x*.28+14,Z.z*.28+66),Te=s(Z.x*1.1+3,Z.z*1.1+47),Qe=m(44.5,46.5,ae)*(1-m(53.5,55.5,ae));return{x:Z.x,z:Z.z,y:Z.y,s:Z.s*Me*1.1,yaw:ae*St,tx:Z.tx,tz:Z.tz,c:Ke.gauss()*.06+(ue-.5)*1.1+(Te-.5)*.7-.3+.3*m(47,41,ae)+.7*m(51,56,ae)-.8*Qe,g:Ke.range(.2,.5),open:.45}}),ge={density:"grass",rnd:u},we={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},Oe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(te,3,u).forEach((Z,ae)=>M(`bank growth ${ae}`,Do(u,{...we,...Oe[ae],sides:7,rings:2,segs:2}),Z,ge));let He=he.map(Z=>u()<X(Z.x,Z.z));["scrub","withered"].forEach((Z,ae)=>M(`yard turf ${Z}`,Do(u,{...we,tones:Z,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((Me,ue)=>He[ue]===(ae===1)),ge)),M("bank growth far",Do(u,{...we,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),me,ge);let lt=fe.map(Z=>u()<X(Z.x,Z.z));["scrub","withered"].forEach((Z,ae)=>M(`yard fringe ${Z}`,Do(u,{...we,tones:Z,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((Me,ue)=>lt[ue]===(ae===1)),ge));let ot={density:"reed",rnd:u},ct={segs:2,tone:Gt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Z,ae)=>M(`bank reed ${ae}`,fo(u,{...ct,glow:.18,...Z}),j.filter((Me,ue)=>ue%2===ae),ot)),M("bank reed stems",_a(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Re,ot),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Z,ae)=>M(`reed stand left ${ae}`,fo(u,{segs:2,tone:La,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Z}),ze.filter((Me,ue)=>ue%2===ae),{...ot,share:()=>1-S.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Z,ae)=>M(`reed mass left ${ae}`,cs(Ke,{tone:La,glow:.3,foot:.5,...Z}),Le.filter((Me,ue)=>ue%2===ae),{density:"reed",rnd:Ke,share:()=>S.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Z,ae)=>M(`reed field ${ae}`,fo(u,{...ct,tone:Fa,glow:.05,uneven:.1,foot:1,...Z}),Ee.filter((Me,ue)=>ue%2===ae),{...ot,layer:e.LAYERS.MAIN_ONLY})),M("bank reed far",fo(u,{...ct,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),le,ot)}function Q(){let u=e.rng("dike-grass"),N={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},W=[],te=[],me=[],j=[],le=(ee,re)=>.5*ee-.85*re-.6,he=(ee,re)=>1-m(-2.2,0,ee+.7-(s(re*.3+14,2.7)-.5)*1.2-(s(re*1.1+5,8.1)-.5)*.5),fe=ee=>m(-19,-13,ee),Re=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Ee=(ee,re,_e,ze,Se)=>{let Ke=Math.round((re-ee)*12.2*_e*bt);for(let Le=0;Le<Ke;Le++){let ge=u.range(-3.9,8.3),we=u.range(ee,re),Oe=d(ge,we);if(Oe<(ge<0?-.24:.02))continue;let He=f(ge,we);if(He>.12&&!(He<.55&&u()<.25))continue;let lt=s(ge*.8+17,we*.45+70),ot=Math.max(1-m(-2.9,-1.3,ge),m(5,7.4,ge)*.85),ct=he(ge,we),Z=ge>-.3&&ge<2.7,ae=m(-1.6,-.2,ge)*(1-m(3.4,4.6,ge)),Me={x:ge,z:we,y:Oe+.01-.04*Math.min(1,4*Math.max(He,f(ge-.45,we),f(ge+.45,we))),yaw:Re+(s(ge*.5+9,we*.3+41)-.5)*2.4+u.gauss()*.8,c:le(ae,ct)+.2-.3*fe(we),g:.3*ae+.1-.6*fe(we),open:.6+.4*ae};Me.tx=Math.atan((d(ge-.2,we)-d(ge+.2,we))/.4),Me.tz=Math.atan((d(ge,we-.2)-d(ge,we+.2))/.4);let ue=(.75+.5*lt+ot*.4)*(Z||He>.12?.6:1)*u.range(.8,1.2);Me.s=ze?ue*1.15:ue,Me.sy=1-.55*m(5.4,7,ge),Se.push(Me)}};Ee(-34,-9.5,4.6,!1,W),Ee(-160,-34,2.3,!0,me),Ee(-9.5,14,1.6,!0,j);let oe=Math.round(50.5*12.2*7.5*bt);for(let ee=0;ee<oe;ee++){let re=u.range(-3.9,8.3),_e=u.range(-60,-9.5),ze=d(re,_e);if(ze<(re<0?-.1:.05)||Math.max(f(re,_e),f(re-.15,_e),f(re+.15,_e))>.1)continue;let Se=re>-.3&&re<2.7,Ke=m(.25,.7,s(re*.9+44,_e*.6+3))*(.4+.6*m(.3,.6,s(re*2.6+7,_e*1.9+60)));if(u()>(Se?.3:.15+.85*Ke)*m(-62,-30,_e))continue;let Le=Math.max(1-m(-2.9,-1.3,re),m(5,7.4,re)*.85),ge=he(re,_e),we=m(-1.6,-.2,re)*(1-m(3.4,4.6,re)),Oe=u()<.3;te.push({x:re,z:_e,y:ze-.01,s:(.55+1*u()**2.2)*(Se?.55:.8+.45*Le)*(1+.5*m(-30,-60,_e))*(Oe?.7:1),sy:u.range(.7,1.3)*(1-.4*m(5.4,7,re))*(Oe?1.5:1),yaw:u()*6.283,c:le(we,ge)+(Oe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(_e),g:u.range(.2,.8)-.8*fe(_e),open:.6+.4*we})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((ee,re,_e)=>M(`turf ${re}`,Ga(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...ee}),W.filter((ze,Se)=>Se%_e.length===re),N)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((ee,re,_e)=>M(`tussock ${re}`,us(u,ee),te.filter((ze,Se)=>Se%_e.length===re),N));let pe=[],q=Math.round(85*2.6*7*bt);for(let ee=0;ee<q;ee++){let re=u.range(-95,-10),_e=_(i.dike.xWater,re)+u.range(-.9,1.7),ze=d(_e,re);if(ze<-.12)continue;let Se=s(_e*.7+23,re*.38+51);u()>m(.3,.65,Se)*(1-m(.9,1.7,_e-_(_e,re)))||pe.push({x:_e,z:re,y:ze,s:u.range(.9,1.8)*(.6+.8*Se),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}M("verge tufts",Ao(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,N),M("turf mid",Ga(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),me,N),M("grass side",Ao(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),j,N);let X=[],ve=Math.round(1500*bt);for(let ee=0;ee<ve;ee++){let re=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),_e=u.range(-75,-1.5)*St,ze=u()<.3,Se=-Math.cos(_e)*re,Ke=ze?i.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(_e)*re,Le=d(Ke,Se);if(Ke<16||Le<.02)continue;let ge=s(Ke*.05+9,Se*.05+3);X.push({x:Ke,z:Se,y:Le,s:(ze?.8:.4+.6*ge)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}M("field grass",Ao(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),X,N)}function se(){let u=e.rng("shrubs"),N=(q,X)=>{let ve=l.yawDeg*St+Math.atan((1376-q)/2023);return{x:-Math.sin(ve)*X,z:-Math.cos(ve)*X}},W=(q,X,ve,ee=1)=>({...N(q,X),s:ve,sy:ee,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),te=[W(385,51.5,1.12),W(470,53.5,.95),W(590,51.5,.98),W(655,53,.72),W(8,57,1),W(530,52,.85),W(430,50.5,.8,1.1),W(560,50.5,.78),W(626,50.5,.8,1.1),W(-50,56,.95),W(500,50.5,.72),W(352,52.5,.7),W(410,54.5,.98),W(545,55,.92),W(-160,56,1),W(605,54.5,.85),W(450,50.6,.6,.8),W(610,50,.5,.8),W(480,50.4,.6,.8),W(345,52,.5,.8)],me=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(q=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...q})),j={density:"shrub",rnd:u,keepOrder:!0,over:1.2};me.forEach((q,X)=>M(`shrub ${X}`,q.geometry,te.filter((ve,ee)=>ee%4===X),{...j,leaves:q}));let le=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});M("small tree",le.geometry,[W(832,109,1),W(812,113,.7)].map(q=>({...q,c:1.1,g:.8})),{...j,leaves:le,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(q=>({...W(...q),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(q=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...q})).forEach((q,X)=>M(`thicket ${X}`,q.geometry,he.filter((ve,ee)=>ee%2===X),{...j,leaves:q}));let Re=[],Ee=(q,X,ve)=>Re.push({x:q,z:X,s:ve,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((q,X)=>{if(X!==0)for(let ve=0;ve<8;ve++){let ee=u.range(-.4,Math.PI+.6),re=u.range(7,14);Ee(q.x+Math.cos(ee)*re,q.z+Math.sin(ee)*re,(.3+.55*u()**1.5)*(1+X*.15))}});for(let q=0;q<46;q++){let X=-118*Math.pow(6,u()),ve=-30.5-24*u()**1.7;k(ve,X,9)&&Ee(ve,X,(.22+.85*u()**2.2)*(1-X/1100))}for(let q of[1110,1190,1300,1330,1445,1500]){let X=N(q+u.range(-15,15),u.range(118,170));Ee(X.x,X.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(q=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...q})).forEach((q,X)=>M(`bush ${X}`,q.geometry,Re.filter((ve,ee)=>ee%3===X),{...j,leaves:q}));function pe(q){let X=hs(u,{...q,leaves:Math.round(q.leaves*1.6)});return X.leafIndexCount=X.geometry.index.count-X.branchIndexCount,X.over=1.6,X}}K(),ne(),Q(),se(),o.add(b);let ie=e.quality,be={reed:1,grass:ie.plants?.grass??1,shrub:ie.plants?.shrub??1},Ae=(u,N=1)=>{let W=.45+.55*ie.vegetation,te=Math.min(1,Math.min(1.6,be.shrub)/u.over*W)*N;return u.branchIndexCount+Math.floor(u.leafIndexCount*te/6)*6},xe=u=>{let N=be[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,N*1.6)*(N>1?N:1))):Math.min(u.total,Math.round(u.total/u.over*N*ie.vegetation*(u.share?u.share():1)))},De=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ce=De(e.quality.lod),ke=ms(e,g),Pe=gs(t),Ge={x:e.eye.x,y:l.position[1],z:e.eye.z},O=3,$=8,de=(u,N)=>{let W=Math.imul(N+1,2654435761)^Math.imul(u+7,40503);return W=Math.imul(W^W>>>15,2246822507),W^=W>>>13,(W>>>0)/4294967296},We=()=>{let u=2*Math.tan(e.camera.fov*St/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ie(u,N){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[N]){let{xs:W,zs:te,sizes:me}=u.inst,j=u.geometry.boundingBox,le=2*Math.max(j.max.x,-j.min.x)*me[N*2]+.2,he=!1;for(let fe=-1;fe<=1&&!he;fe+=.25)he=f(W[N]+fe*le,te[N])>.1||it(W[N]+fe*le,te[N]);u.tight[N]=he?1:-1}return u.tight[N]>0}let it=(u,N)=>u>i.path.xCenter&&d(u,N)<.03;function U(u,N){let{xs:W,zs:te,n:me}=u.inst,[j,le]=ce.on?ce[u.density]:[1/0,1/0],he=[],fe=[],Re=[];for(let q=0;q<me;q++){let X=Math.hypot(W[q]-Ge.x,te[q]-Ge.z)*N*(u.leaves?1:.85+.3*de(u.id,q));(X<j||X<le&&Ie(u,q)?he:X<le?fe:Re).push(q)}let Ee=u.geometry.index.count/3,oe=(q,X)=>q.concat(X).sort((ve,ee)=>ve-ee),pe=q=>q.length*Ee/u.over;return Re.length&&pe(Re)<3e3&&!u.leaves&&([fe,Re]=[oe(fe,Re),[]]),fe.length&&pe(fe)<600&&([he,fe]=[oe(he,fe),[]]),{whole:he,fewer:fe,clumps:Re,far:N}}let Ce=(u,N)=>u.whole.length===N.whole.length&&u.fewer.length===N.fewer.length;function Ve(u){if(u.model)return u.model;let N=u.geometry.attributes.aMisc,W=u.geometry.attributes.aBend,te=0,me=0;for(let oe=0;oe<N.count;oe++)N.getZ(oe)<0&&te++,me=Math.max(me,W.getX(oe));let{xs:j,zs:le,n:he}=u.inst,fe=new Float32Array(he),Re=new Float32Array(he);for(let oe=0;oe<he;oe++){let[pe,q]=Io(e.eye,j[oe],le[oe]);fe[oe]=pe*q,Re[oe]=q}let Ee=0;for(let oe=0;oe<he;oe++)Ee+=u.geometry.boundingBox.max.y*u.inst.sizes[oe*2+1]/he;return u.model={flex:N.getX(0),turf:te>N.count/2,top:Math.max(.2,me),tall:Ee,across:fe,depth:Re}}function at(u,N,W){if(u.front>170)return[N,W];let te=Math.atan(N/2/u.front)/St,me=T(u.x-Ge.x,u.z-Ge.z);if(me+te<30.7||me-te>33.8)return[N,W];let j=Math.max(30.7-me,me-33.8),le=2*u.front*Math.tan(j*St);return le>.4*N?[le,W]:[N,Math.min(W,Math.max(.15,Ge.y-.0128*u.front-.3-u.y))]}let yt=(u,N)=>Math.max(f(u,N),f(u-.3,N),f(u+.3,N))>.1;function pt(u,N){let W=j=>{let le=0;for(;le<N/2&&f(u.x+j*(le+.1)*u.ax,u.z+j*(le+.1)*u.az)<.1&&!it(u.x+j*(le+.1)*u.ax,u.z+j*(le+.1)*u.az);)le+=.1;return Math.min(le,N/2)},[te,me]=[W(-1),W(1)];return te+me>N-.01?[N,0]:[Math.max(.1,te+me),(me-te)/2]}let mt=0;function no(){let u=new Set(A);for(let j of A){b.remove(j);let le=j.geometry;for(let he of Object.keys(le.attributes))P.has(he)||le.deleteAttribute(he);le.setIndex(null),le.dispose(),j.dispose()}e.culler.drop(u),A.length=0,x.length=0,z.length=0;let N=ce.on?1/ce.mirror:1,W=[],te=[];for(let j of C){let le={density:j.density,total:j.inst.n,over:j.over,leaves:j.leaves,share:j.share},he;if(j.layer===e.LAYERS.BOTH){let fe=U(j,1),Re=N===1?fe:U(j,N);he=Ce(fe,Re)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,Re]]}else he=[[j.layer,U(j,j.layer===e.LAYERS.REFLECTION_ONLY?N:1)]];j.pictures=null;for(let[fe,Re]of he){if(Re.whole.length&&G(j.name,j.geometry,y,j.inst,Uint32Array.from(Re.whole),fe,le),Re.fewer.length){j.wide||(j.wide=j.leaves?Na(t,j.geometry,1.5,j.leaves.branchIndexCount):Na(t,j.geometry,2));let Ee=j.leaves?Re.fewer:Re.fewer.filter(oe=>oe%2===0);Ee.length&&G(`${j.name} (fewer)`,j.wide,y,j.inst,Uint32Array.from(Ee),fe,{...le,leafShare:.5})}if(Re.clumps.length){let Ee=Ve(j),oe=ce[j.density][1],pe=[[],[]],q=xe(le),X=Re.clumps.filter(ze=>ze<q);for(let ze of X)yt(j.inst.xs[ze],j.inst.zs[ze])||pe[j.inst.xs[ze]<i.path.xCenter?0:1].push(ze);let ve=j.leaves?X.map(ze=>[ze]):pe.flatMap(ze=>ze.length?fs(ze,Ee.across,Ee.depth,Se=>ce.clump*Math.min(6,Math.max(1,Se*Re.far/oe)),Se=>Math.max(1,.05*Se),Se=>Math.max(.8,Math.min(.15*Se,.7*Ee.tall/(Ge.y/Se+.05)))):[]);if(!ve.length)continue;let ee=ve.map(ze=>ps(Ge,j.inst,ze,j.geometry.boundingBox)),re=ze=>{let Se={kind:j,group:ve[ze],place:ee[ze],layer:te.length};return te.push(Se),Se},_e;if(j.leaves&&j.inst.n<=$)j.pictures||(j.pictures=[]),_e=ve.map((ze,Se)=>j.pictures[ze[0]]||(j.pictures[ze[0]]=re(Se)));else{let ze=ee.map(Se=>Se.front/Se.sy);if(!j.pictures){let Se=ve.map((Oe,He)=>He).sort((Oe,He)=>ze[Oe]-ze[He]),Ke=ve.map(Oe=>Oe.length).sort((Oe,He)=>Oe-He)[ve.length>>1],Le=Se.filter(Oe=>ve[Oe].length===Ke),ge=Le.length>=O?Le:Se,we=new Set(Array.from({length:O},(Oe,He)=>ge[Math.floor((He+.5)/O*ge.length)]));j.pictures=[...we].map(Oe=>Object.assign(re(Oe),{away:ze[Oe]}))}_e=ze.map(Se=>j.pictures.reduce((Ke,Le)=>Math.abs(Math.log(Le.away/Se))<Math.abs(Math.log(Ke.away/Se))?Le:Ke))}W.push({kind:j,layer:fe,groups:ve,places:ee,pick:_e})}}}if(te.length){ke.reserve(te.length),mt=We();let j=te[te.length-1];for(let le of te)Object.assign(le,ke.bake(le.layer,le.kind.geometry,le.kind.inst,le.group,le.place,mt,le.kind.leaves?Ae(le.kind.leaves):1/0,le===j))}let me=new Map;for(let{kind:j,layer:le,groups:he,places:fe,pick:Re}of W){let Ee=Ve(j);me.has(le)||me.set(le,[]);let{data:oe}=j.inst;he.forEach((pe,q)=>{let X=fe[q],ve=Re[q],ee=ve.place,[re,_e]=at(X,Math.max(.05,X.spread+(ve.w-ee.spread)*(X.sx/ee.sx)),ve.h*(X.rise/ee.rise)),[ze,Se]=j.leaves?[re,0]:pt(X,re),Ke=[0,0,0];for(let ge of pe)for(let we=0;we<3;we++)Ke[we]+=oe[ge*4+1+we]/pe.length;let Le=X.n/ee.n*(ze/re);me.get(le).push({front:X.front,x:X.x+Se*X.ax,y:X.y+Se*X.lieAcross+ve.y0*(_e/ve.h),z:X.z+Se*X.az,w:ze,h:_e,plant:[de(j.id+2e3,pe[0]),Ke[0],Ke[1],Ke[2]],clump:[ve.layer,(Le<.75?Le:Math.max(1,Math.round(Le)))*(j.leaves||de(j.id+3e3,pe[0])<.5?1:-1),Ee.flex,(Ee.turf?-1:1)*Ee.top],lie:X.lieAcross})})}for(let[j,le]of me){le.sort((oe,pe)=>oe.front-pe.front);let he=le.length,fe={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},Re=new Float32Array(he*4),Ee=new Float32Array(he*4);le.forEach((oe,pe)=>{R.compose(L.set(oe.x,oe.y,oe.z),v.identity(),H.set(oe.w,oe.h,oe.w)),R.toArray(fe.matrices,pe*16),fe.data.set(oe.plant,pe*4),fe.xs[pe]=oe.x,fe.ys[pe]=oe.y,fe.zs[pe]=oe.z,fe.sizes[pe*2]=oe.w,fe.sizes[pe*2+1]=oe.h,Re.set(oe.clump,pe*4),Ee[pe*4]=oe.lie}),G("clumps",Pe,w,fe,Uint32Array.from(fe.xs.keys()),j,{clumps:!0,total:he,over:1,leaves:null},[["iClump",Re,4],["iLie",Ee,4]])}}no();let Ft=(u,N)=>{let W=0,te=u.length;for(;W<te;){let me=W+te>>1;u[me]<N?W=me+1:te=me}return W};function vt(){for(let u of z){let N=u.clumps?u.total:xe(u),W=u.leaves?Ae(u.leaves,u.leafShare):null;u.count=N;for(let te of u.meshes)te.count=Ft(te.userData.ranks,N),W!==null&&te.geometry.setDrawRange(0,W),te.userData.on=te.count>0,te.visible=te.userData.on}}let Tt=0,xt=()=>ce.on&&(Tt=performance.now()),kt=u=>a.define({tab:"Foliage",step:.01,...u});kt({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:bt,value:1,onChange:u=>(be.reed=u,vt(),xt())}),kt({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:bt,value:be.grass,onChange:u=>(be.grass=u,vt(),xt())}),kt({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:be.shrub,onChange:u=>(be.shrub=u,vt(),xt())}),kt({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>h.uVegHeight.value=u}),kt({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>h.uVegVariation.value=u}),kt({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>h.uVegThrough.value=u}),kt({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>h.uVegBend.value=u}),kt({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(S.leftMass=u,vt(),xt())}),kt({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(S.bedPlumes=u,vt(),xt())}),kt({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>h.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:ie.vegetation,onChange:u=>e.leveling()||(ie.vegetation=u,vt(),xt())});let Rs=(u,N,W,te,me)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:N,value:W(ce),...me,onChange:j=>{e.leveling()||(te(ce,j),Tt=performance.now())}}),so={unit:"m",min:5,max:400,step:5},Oa=[["lod","Simpler plants with distance",u=>u.on,(u,N)=>u.on=!!N,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,N)=>u.reed[0]=N,so],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,N)=>u.reed[1]=N,so],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,N)=>u.grass[0]=N,so],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,N)=>u.grass[1]=N,so],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,N)=>u.shrub[0]=N,so],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,N)=>u.shrub[1]=N,so],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,N)=>u.mirror=N,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,N)=>u.clump=N,{min:2,max:12,step:1}]];for(let u of Oa)Rs(...u);vt();let na="";function sa(){let u=Math.max(1,h.uVegHeight.value),N=.3*h.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),W=Math.max(1,e.uniforms.uGroundScale.value),te=`${u.toFixed(2)} ${N.toFixed(2)} ${W.toFixed(2)}`;if(te!==na){na=te;for(let me of x)me.bound(u,N,W)}}sa();function ra(){Tt=0,no(),vt(),na="",sa(),e.invalidate()}let qa=()=>xt();return e.renderer.domElement.addEventListener("webglcontextrestored",qa),{group:b,update(){let u=We();ce.on&&!Tt&&Math.abs(Math.log2(u/mt))>.4&&(Tt=performance.now()),Tt&&(e.isShot||performance.now()-Tt>250)&&ra(),sa(),h.uVegPixel.value=u,g.uClumpLook.value.y=ie.msaa?.15:.4},setQuality(u){ie=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ce=De(u.lod);for(let[N,,W]of Oa)e.showQuality(`quality.${N}`,W(ce));ra()},useLevels(u){return ce.on===u?!1:(ce.on=u,ra(),!0)},levels:()=>({lod:ce,bakedAngle:mt,layers:ke.layers,kinds:C.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(N=>({layer:N.layer,n:N.group.length,w:N.w,h:N.h,y0:N.y0,front:N.place.front,spread:N.place.spread,deep:N.place.deep,rise:N.place.rise}))})),entries:z.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>ke.read(u)}),describe(){return z.map(u=>{let N=u.meshes[0],W=N.geometry,te=Math.min(W.index.count,W.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:te,tris:te*u.count,pieces:u.meshes.length,reflected:N.layers.mask!==2,main:N.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",qa),o.remove(b);for(let u of z)for(let N of u.meshes)N.geometry.dispose(),N.dispose();for(let u of C)u.wide?.dispose();ke.dispose(),Pe.dispose(),w.dispose(),y.dispose()}}}var Wa={};Qt(Wa,{create:()=>ki});var vs={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ta=.3,ws=-1.6,Ot=8;async function ys(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:i,z0:r,w:l,h:s}=t,c=(t.x1-i)/l,p=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,d=new Uint16Array(l*s),y=Math.ceil(l/Ot),w=Math.ceil(s/Ot),h=new Float32Array((y+1)*(w+1));for(let x=0;x<=w;x++){let S=r+Math.min(x*Ot,s)*p;for(let m=0;m<=y;m++)h[x*(y+1)+m]=a(i+Math.min(m*Ot,l)*c,S)}let g=f(ta);for(let x=0;x<w;x++){for(let S=0;S<y;S++){let m=x*(y+1)+S,T=h[m],k=h[m+1],R=h[m+y+1],v=h[m+y+2],E=Math.min(T,k,R,v),F=Math.max(T,k,R,v),L=Math.min(l,(S+1)*Ot),H=Math.min(s,(x+1)*Ot),C=E>=ta?g:F-E<1e-4&&F<-1?f(E):-1;for(let M=x*Ot;M<H;M++){let P=M*l;if(C>=0){d.fill(C,P+S*Ot,P+L);continue}let A=r+(M+.5)*p;for(let G=S*Ot;G<L;G++){let V=a(i+(G+.5)*c,A);d[P+G]=f(V>ta?ta:V<ws?ws:V)}}}o&&await o()}let b=new n.DataTexture(d,l,s,n.RedFormat,n.HalfFloatType);b.minFilter=b.magFilter=n.LinearFilter,b.wrapS=b.wrapT=n.ClampToEdgeWrapping,b.generateMipmaps=!1,b.colorSpace=n.NoColorSpace,b.needsUpdate=!0;let z=new n.Vector4(i,r,1/(t.x1-i),1/(t.z1-r));return{texture:b,map:z}}async function xs(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(i=>setTimeout(i,0)),t=performance.now())},n=await ys(e,vs.near,o),a=await ys(e,vs.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var Va={kMin:7,kMax:44};function bs(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),i=new Float32Array(224),r=0;for(let h=0;h<56;h++){let g=7*Math.pow(6.285714285714286,(h+a())/56),b=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),z=Math.round(g*Math.cos(b)),x=Math.round(g*Math.sin(b));z===0&&x===0&&(z=1);let S=.7+.6*a();i.set([z,x,S,a()*Math.PI*2],h*4),r+=.5*S*S}for(let h=0;h<56;h++)i[h*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:i}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,fragmentShader:`
      precision highp float;
      uniform vec4 uWaves[56];
      varying vec2 vUv;
      void main() {
        vec2 s = vec2(0.0);
        for (int i = 0; i < 56; i++) {
          vec4 w = uWaves[i];
          s += normalize(w.xy) * (w.z * cos(6.28318530718 * dot(w.xy, vUv) + w.w));
        }
        gl_FragColor = vec4(s, s * s);
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new o.Mesh(new o.PlaneGeometry(2,2),s);c.frustumCulled=!1;let p=new o.Scene;p.add(c);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),d=n.getRenderTarget(),y=n.getActiveCubeFace(),w=n.getActiveMipmapLevel();return n.setRenderTarget(l),n.render(p,f),n.setRenderTarget(d,y,w),c.geometry.dispose(),s.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function ks(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var pi=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,mi=`
precision highp float;
uniform sampler2D tSrc;
uniform vec4 uSrc;      // where the source step lives in its texture: scale, offset, lowest v, highest v
uniform float uTexel;   // one source row, in v
uniform float uSide;    // sideways offset of the two lookups, in u
varying vec2 vUv;
#ifdef FIRST
uniform highp sampler2D tDepth;
uniform vec4 uProjXY;   // mirror projection: [0][0], [1][1], [2][0], [2][1]
uniform vec4 uProjZ;    // its third row, which holds the oblique clip plane
float invDistance(vec2 uv) {
  float zb = textureLod(tDepth, uv, 0.0).r;
  if (zb >= 0.9999999) return 0.0; // sky
  vec2 r = (uv * 2.0 - 1.0 + uProjXY.zw) / uProjXY.xy;
  float t = uProjZ.w / (zb * 2.0 - 1.0 - uProjZ.x * r.x - uProjZ.y * r.y + uProjZ.z);
  return 1.0 / max(t * sqrt(dot(r, r) + 1.0), 0.05);
}
#endif
void main() {
  float v = vUv.y * uSrc.x + uSrc.y;
  vec2 a = vec2(vUv.x - uSide, clamp(v - 0.75 * uTexel, uSrc.z, uSrc.w));
  vec2 b = vec2(vUv.x + uSide, clamp(v + 0.75 * uTexel, uSrc.z, uSrc.w));
  vec4 c = 0.5 * (textureLod(tSrc, a, 0.0) + textureLod(tSrc, b, 0.0));
#ifdef FIRST
  c.a = 0.5 * (invDistance(vec2(vUv.x, v - 0.5 * uTexel)) + invDistance(vec2(vUv.x, v + 0.5 * uTexel)));
#endif
  gl_FragColor = c;
}`;function Ms(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},i=new t.BufferGeometry;i.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=k=>new t.ShaderMaterial({defines:k,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:pi,fragmentShader:mi,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),s=r({}),c=new t.Mesh(i,s);c.frustumCulled=!1;let p=new t.Scene;p.add(c);let f=new t.OrthographicCamera(-1,1,1,-1,0,1),d=null,y=null,w=null,h=[],g={w:0,h:0,samples:-1};function b(){for(let k of[d,y,w])k&&k.dispose();d&&d.depthTexture&&d.depthTexture.dispose(),d=y=w=null}function z(k,R,v){if(k=Math.max(8,Math.round(k)),R=Math.max(8,Math.round(R)),v=Math.max(0,Math.min(v|0,o.capabilities.maxSamples||0)),d&&g.w===k&&g.h===R&&g.samples===v)return;b(),g={w:k,h:R,samples:v};let E=new t.DepthTexture(k,R);d=new t.WebGLRenderTarget(k,R,{type:t.HalfFloatType,samples:v,depthBuffer:!0,stencilBuffer:!1,depthTexture:E,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),d.texture.name="water reflection",h=[{atlas:null,y:0,h:R}];let F=[0,0],L=R;for(let C=1;C<=6;C++){L=Math.max(1,Math.ceil(L/2));let M=C&1;h.push({atlas:M,y:F[M],h:L}),F[M]+=L+2}let H={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};y=new t.WebGLRenderTarget(k,Math.max(1,F[1]),H),w=new t.WebGLRenderTarget(k,Math.max(1,F[0]),H),y.scissorTest=w.scissorTest=!0,a.tRefl.value=d.texture,a.tPyrA.value=y.texture,a.tPyrB.value=w.texture,a.uLvl.value[0].set(1,0,.5/R,1-.5/R);for(let C=1;C<=6;C++){let M=h[C],P=(M.atlas?y:w).height;a.uLvl.value[C].set(M.h/P,M.y/P,(M.y+.5)/P,(M.y+M.h-.5)/P)}}function x(k,R){let v=k.matrixWorld.elements;n.matrix.set(-v[0],v[4],v[8],v[12],v[1],-v[5],-v[9],2*R-v[13],-v[2],v[6],v[10],v[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=k.near,n.far=k.far,n.fov=k.fov,n.aspect=k.aspect;let E=n.projectionMatrix.copy(k.projectionMatrix),F=E.elements;for(let _ of[0,4,8,12,1,5,9,13])F[_]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*g.h*Math.abs(F[5]),g.h);let L=n.matrixWorld.elements,H=L[1],C=L[5],M=L[9],P=L[13]-R+.003,A=(Math.sign(H)+F[8])/F[0],G=(Math.sign(C)+F[9])/F[5],V=(1+F[10])/F[14],D=2/(H*A+C*G-M+P*V);F[2]=H*D,F[6]=C*D,F[10]=M*D+1,F[14]=P*D,n.projectionMatrixInverse.copy(E).invert(),l.uniforms.uProjXY.value.set(F[0],F[5],F[8],F[9]),l.uniforms.uProjZ.value.set(F[2],F[6],F[10],F[14])}let S=new t.Color;function m(k,R,v){if(!d)return!1;R.updateMatrixWorld();let E=R.matrixWorld.elements;if(E[13]<=v+.02)return!1;let F=R.projectionMatrix.elements,L=-Math.abs(E[1])*((1+Math.abs(F[8]))/F[0])-Math.abs(E[5])*((1+Math.abs(F[9]))/F[5])-E[9];if(R.isPerspectiveCamera&&L>=0)return!1;x(R,v);let H=o.getRenderTarget(),C=o.getActiveCubeFace(),M=o.getActiveMipmapLevel(),P=o.xr.enabled,A=o.shadowMap.autoUpdate,G=o.autoClear;o.getClearColor(S);let V=o.getClearAlpha(),D=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(d),o.clear(!0,!0,!1),e.culler.run(n),o.render(k,n),e.pass=D;for(let _=1;_<=6;_++){let I=h[_-1],B=h[_],K=_===1?d:I.atlas?y:w,Y=B.atlas?y:w,ne=_===1?l:s;ne.uniforms.tSrc.value=K.texture,ne.uniforms.uSrc.value.copy(a.uLvl.value[_-1]),_===1&&(ne.uniforms.uSrc.value.set(1,0,0,1),ne.uniforms.tDepth.value=d.depthTexture),ne.uniforms.uTexel.value=1/K.height,ne.uniforms.uSide.value=_>=4?(_&1?1:-1)*.1*2**_/g.w:0,c.material=ne,Y.viewport.set(0,B.y,g.w,B.h),Y.scissor.set(0,B.y,g.w,B.h),o.setRenderTarget(Y),o.render(p,f)}}finally{e.pass=D,o.setRenderTarget(H,C,M),o.xr.enabled=P,o.shadowMap.autoUpdate=A,o.autoClear=G,o.setClearColor(S,V)}return!0}function T(){b(),i.dispose(),s.dispose(),l.dispose()}return{uniforms:a,mirror:n,setSize:z,render:m,dispose:T,levels:6,overscan:1.08,get target(){return d},get atlases(){return[y,w]}}}var Ss=`
uniform sampler2D tGroundNear;
uniform sampler2D tGroundFar;
uniform vec4 uGroundNear; // xy: world xz of the texture's corner, zw: one over its size in meters
uniform vec4 uGroundFar;

// Height of the ground above the water at a world xz, meters. Negative is depth.
float kdGroundFar(vec2 xz) {
  return textureLod(tGroundFar, (xz - uGroundFar.xy) * uGroundFar.zw, 0.0).r;
}
float kdGround(vec2 xz) {
  vec2 un = (xz - uGroundNear.xy) * uGroundNear.zw;
  vec2 e = min(un, 1.0 - un);
  float w = clamp(min(e.x, e.y) * 30.0, 0.0, 1.0); // blend the two over the fine texture's rim
  if (w <= 0.0) return kdGroundFar(xz);
  float hNear = textureLod(tGroundNear, un, 0.0).r;
  if (w >= 1.0) return hNear;
  return mix(kdGroundFar(xz), hNear, w);
}
`,gi=`
#include <kd_shared_pars>
#include <kd_atmosphere>
varying vec3 vRel;      // position relative to the camera, world axes
varying vec3 vSkyLight; // mean radiance of the sky: lights the water body, the bed and the wet margin
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vRel = wp.xyz - cameraPosition;
  vec3 sky = kdAtmosphere(vec3(0.0, 1.0, 0.0)) * 0.25;
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 1.0471976 + 0.3;
    sky += kdAtmosphere(normalize(vec3(cos(a), 0.45, sin(a)))) * 0.125;
  }
  vSkyLight = sky * uAmbient + uFillLight; // plus the overhead fill that lights the land above the waterline
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,vi=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${Ss}
uniform sampler2D tRefl;  // the mirrored scene
uniform sampler2D tPyrA;  // odd steps of its vertical-blur pyramid
uniform sampler2D tPyrB;  // even steps
uniform vec4 uLvl[7];     // per step: v scale, v offset, lowest v, highest v
uniform mat4 uTexMat;     // world position to reflection texture coordinates
uniform vec2 uReflInfo;   // focal length and height of the reflection image, pixels

uniform sampler2D tRipple;  // slope along and across the wind, and their squares
uniform vec4 uLayerMat[4];  // world xz to tile coordinates: xy is the first row, zw the second
uniform vec2 uLayerOff[4];
uniform vec4 uLayerAxis[4]; // xy: the layer's along-wind axis in world xz, zw: its cross axis
uniform float uLayerAmp[4]; // root-mean-square slope each layer adds in a steady breeze
uniform float uLayerSwell[4]; // and the slope of the slow, broad undulation it adds above ripple strength 1
uniform float uLayerLane[4];  // and the slope it has inside a lane of ruffled water

uniform float uReflection;
uniform float uDistortion;
uniform float uRoughness;
uniform float uBrightness;
uniform float uDepthDarkening;
uniform float uPatches;
uniform float uLanes;
uniform float uWavelets;
uniform float uStreaks;
uniform vec3 uTint;
uniform vec2 uMainProj;   // the main camera's projection scale: [0][0] and [1][1]
uniform vec3 uPatchMap;   // xy: drift of the calm and ruffled patches, z: their size
uniform vec2 uSoften;     // x: distance where ripple detail starts to soften, y: most mip levels dropped
uniform vec2 uFray;       // x: columns per radian of view, y: their clock
uniform int uDebug;       // development views, see water.js
uniform float uFarGold;     // gold stain of the far water under the sunset glow
uniform float uNearRed;     // orange, then red, stain of the near water toward the sunset
uniform float uFarPale;     // paleness of the far water off to the side of the sunset
uniform float uLineThin;    // how far the thin level lines of lane ripples and wavelets are thinned out
uniform float uMillMirror;  // how far the mirror image of a tall dark thing is darkened

varying vec3 vRel;
varying vec3 vSkyLight;

vec4 kdPyramid(int i, vec2 uv) {
  vec4 e = uLvl[i];
  vec2 p = vec2(uv.x, clamp(uv.y * e.x + e.y, e.z, e.w));
  if ((i & 1) == 1) return textureLod(tPyrA, p, 0.0);
  return textureLod(tPyrB, p, 0.0);
}

// The reflection at uv, smeared vertically. lod 0 is sharp; each step doubles the smear.
vec3 kdReflection(vec2 uv, float lod) {
  lod = clamp(lod, 0.0, 5.999);
  int i0 = int(floor(lod));
  float t = lod - float(i0);
  bool evenFirst = (i0 & 1) == 0;
  int ie = evenFirst ? i0 : i0 + 1;
  int io = evenFirst ? i0 + 1 : i0;
  vec3 ce;
  if (ie == 0) ce = textureLod(tRefl, uv, 0.0).rgb;
  else ce = kdPyramid(ie, uv).rgb;
  vec3 co = kdPyramid(io, uv).rgb;
  return evenFirst ? mix(ce, co, t) : mix(co, ce, t);
}

// One narrow column of the view has its own share of the film of fine ripples, 0 to 1. Columns
// are a few pixels wide and of uneven width. Each keeps most of its own share and lets the rest
// drift, at its own time, so the strokes they draw out of a reflection waver without trading places.
float kdFrayColumn(float i, float clock) {
  i -= step(0.72, kdHash21(vec2(i, 5.3))); // some columns pair up with the one to their left
  float beat = clock + kdHash21(vec2(i, 9.1));
  float b = floor(beat);
  float f = beat - b;
  float drift = mix(kdHash21(vec2(i, b)), kdHash21(vec2(i, b + 1.0)), f * f * (3.0 - 2.0 * f));
  return mix(kdHash21(vec2(i, 2.7)), drift, 0.3);
}
// The same across the view: c counts columns, w is fwidth(c), taken outside every branch.
// A column narrower than a pixel gives its mean.
float kdFray(float c, float w, float clock) {
  float i = floor(c);
  float side = smoothstep(1.0 - min(w, 1.0), 1.0, c - i); // one pixel of blend where two columns meet
  float v = mix(kdFrayColumn(i, clock), kdFrayColumn(i + 1.0, clock), side);
  return mix(v, 0.5, smoothstep(0.5, 1.0, w));
}

void main() {
  vec3 P = cameraPosition + vRel;
  float dist = length(vRel);
  vec3 V = vRel / dist; // from the eye to the water
  vec2 fwd = normalize(V.xz + vec2(1e-6, 0.0));

  // --- Depth and shelter ---------------------------------------------------------
  float ground = kdGround(P.xz);
  float depth = max(-ground, 0.0);
  float upwind = kdGroundFar(P.xz - uWindDir * 7.0);
  float lee = smoothstep(-0.7, -0.05, upwind);       // a bank just upwind keeps the wind off
  float shallows = 1.0 - smoothstep(0.03, 0.55, depth); // so do reeds and a shelving bed

  // --- How ruffled the surface is here --------------------------------------------
  // At ripple strength 1 the water is still: a smooth mirror with a fine film that softens
  // reflections and frays their ends. Raising the strength brings a slow, low undulation and
  // then lets the wind break the surface, first in the gust fronts and in wide patches whose
  // edges a finer mottling frays, so calm and ruffled water meet along irregular lines.
  float wind = kdWindStrength(P.xz);
  float gust = clamp((wind - 0.5) * 1.25, 0.0, 2.2);
  gust *= gust;
  vec2 pq = P.xz - uPatchMap.xy;
  pq = vec2(dot(pq, uWindDir), dot(pq, vec2(-uWindDir.y, uWindDir.x))) / uPatchMap.z;
  float wide = kdNoise2(pq * vec2(0.026, 0.07) + 3.7);
  float mid = kdNoise2(pq * vec2(0.085, 0.19) + 19.1);
  float mottle = kdNoise2(pq * vec2(0.45, 0.9) + 7.9) - 0.5;
  mottle *= 1.0 - smoothstep(40.0, 160.0, dist); // too small to draw far away
  float pn = wide * 0.55 + mid * 0.45 + mottle * 0.3;
  float patches = mix(1.0, mix(0.1, 1.7, smoothstep(0.42, 0.66, pn)), uPatches);
  float ruffle = 0.05 * uDistortion * uDistortion * gust * patches * mix(1.0, 0.3, lee) * mix(1.0, 0.25, shallows);
  float lively = mix(1.0, 0.45 + 0.65 * patches, uPatches); // the still water's film is uneven too
  float swell = uDistortion * smoothstep(1.0, 2.0, uDistortion) * lively;
  // Some patches carry mostly fine ripples, others longer wavelets.
  float longer = mix(1.0, smoothstep(0.25, 0.75, mid), uPatches);
  float fineGain = mix(1.25, 0.75, longer);
  float longGain = mix(0.3, 1.5, longer);
  // Even still water keeps a few narrow lanes of fine ripples lying across the wind. Seen low
  // over the water they are thin level bands in which reflections go softer. Shelter kills
  // them, and far away they are too thin to draw.
  float lane = kdNoise2(pq * vec2(0.5, 0.04) + 11.3) + 0.3 * (kdNoise2(pq * vec2(1.6, 0.11) + 5.1) - 0.5);
  lane = smoothstep(0.6, 0.85, lane) * (1.0 - smoothstep(35.0, 110.0, dist));
  lane *= uLanes * uDistortion * mix(1.0, 0.3, lee) * mix(1.0, 0.25, shallows);

  // --- Ripples -----------------------------------------------------------------------
  // Each layer gives the mean slope over this pixel and the slope it can no longer resolve.
  // Past a few meters the finest resolved detail is handed to the smear early: ripples drawn a
  // few pixels apart read as ruled lines on a still frame and shimmer in motion.
  float soften = clamp(log2(dist / uSoften.x), 0.0, uSoften.y);
  // The wave trains are pushed back and forth along the wind by a slow field, which bends
  // their crests so none runs straight for long.
  vec2 Pw = P.xz + uWindDir * ((kdNoise2(pq * vec2(0.07, 0.13) + 31.7) - 0.5) * 3.0 * uPatchMap.z);
  // Seen low over the water, the crests a lane's ripples and the wavelets below still draw are
  // thin level lines a few pixels apart, ruled across whatever the water mirrors there. Thinned
  // out (ripple line thinning 1), most crests are dropped and the rest are fainter and cut short
  // along their length, so a few uneven dashes are left. What a pixel cannot resolve is untouched.
  float sparse = mix(1.0, 0.5 * smoothstep(0.4, 0.7, kdNoise2(pq * vec2(2.2, 0.45) + 63.1)), uLineThin);
  vec2 slope = vec2(0.0);
  float varAlong = 0.0; // unresolved slope variance along the line of sight
  for (int i = 0; i < 4; i++) {
    vec2 uv = vec2(dot(uLayerMat[i].xy, Pw), dot(uLayerMat[i].zw, Pw)) + uLayerOff[i];
    vec4 r = texture(tRipple, uv, soften);
    vec2 ax = uLayerAxis[i].xy;
    vec2 bx = uLayerAxis[i].zw;
    float outside = uLayerAmp[i] * (i < 2 ? fineGain : longGain) * ruffle + uLayerSwell[i] * swell;
    float inLane = uLayerLane[i] * lane;
    float a = outside + inLane;
    slope += (outside + inLane * sparse) * (r.x * ax + r.y * bx);
    vec2 var = max(r.zw - r.xy * r.xy, 0.0) * (a * a);
    float fa = dot(ax, fwd);
    float fb = dot(bx, fwd);
    varAlong += var.x * fa * fa + var.y * fb * fb;
  }
  // Still water is not glass. Low, flat wavelets about a meter long lie on it here and there,
  // loose groups of them and more inside the lanes, with calm water between. Each tips the
  // mirror by a fraction of a degree along the wind, so the sky it shows steps up or down a
  // little: seen low over the water, a short soft level break where the mirrored colors shift,
  // and a pixel or two of waver in the slanted edge of a reflection. They are made of noise, not
  // of wave trains, so no two are alike and nothing repeats. Where a pixel covers more than one
  // of them they are left out.
  vec2 wq = pq * vec2(1.25, 0.3);
  vec2 wpx = fwidth(wq);
  float wsee = max(wpx.x, wpx.y);
  float wave = (kdNoise2(wq + 41.3) - 0.5) * (1.0 - smoothstep(0.3, 0.8, wsee));
  wave += 0.5 * (kdNoise2(wq * vec2(2.6, 2.1) + 17.9) - 0.5) * (1.0 - smoothstep(0.12, 0.33, wsee));
  float gather = smoothstep(0.35, 0.75, kdNoise2(pq * vec2(0.19, 0.045) + 27.1));
  slope += uWindDir * (0.006 * uWavelets * uDistortion * (0.2 + gather + 1.5 * lane) * mix(1.0, 0.4, shallows) * wave * sparse);

  // Where the flat mirror would look, and how far away the thing reflected there is.
  vec4 c0 = uTexMat * vec4(P, 1.0);
  float invD = kdPyramid(3, c0.xy / c0.w).a;
  float reach = clamp(1.0 - dist * invD, 0.0, 1.0); // 0: the reflected thing stands right here, 1: it is the sky

  float rough = uRoughness * 0.007 * lively; // slope of a film of ripples too fine to draw
  // The film is not even: every line of sight crosses its own narrow strip of it. So each
  // column of the picture, a few pixels wide, stretches the mirror image by its own amount,
  // and a few columns also show it a little longer or shorter (below). The end of a reflection
  // then fades out in fine soft strokes of uneven length, and what is thin and upright in the
  // mirror, a reed, a post, stays a thin stroke. Only what stands near the water that shows it
  // is treated so: the far sky's soft cloud bars and the lattice of a distant sail would turn
  // into hatching.
  float az = atan(V.x, -V.z);
  // The columns lean a few degrees off the vertical, one way here and the other way there, so
  // the strokes they draw do not stand like the teeth of a comb.
  az -= (kdNoise2(vec2(az * 9.0, 4.7)) - 0.5) * 0.5 * V.y;
  // Both only count where something stands in the water's mirror: on open water that mirrors the
  // sky their weights below are zero, and most water in view is that. So they are worked out
  // only where they count, which changes no pixel.
  float uneven = uStreaks * (1.0 - smoothstep(0.45, 0.8, reach));
  float fc1 = az * uFray.x;
  float fc2 = az * uFray.x * 0.83 + 40.0;
  float fw1 = fwidth(fc1);
  float fw2 = fwidth(fc2);
  float stretch = 0.0;
  if (uneven > 0.0) stretch = kdFray(fc1, fw1, uFray.y);
  float tooth = 0.0;
  if (invD > 0.0 && reach > 0.0) tooth = kdFray(fc2, fw2, uFray.y * 1.3 + 3.0) * 2.0 - 1.0;
  // Most columns smear less than the mean and stay crisp; about one in four draws its part of
  // the mirror image out into a long soft streak.
  varAlong = (varAlong + rough * rough) * mix(1.0, mix(0.3, 30.0, stretch * stretch * stretch * stretch), min(uneven, 1.0));
  float sigma = sqrt(varAlong);

  // --- Reflection ----------------------------------------------------------------------
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  float cosV = max(dot(N, -V), 0.0);
  // At a low angle the eye sees mostly the ripple faces tilted toward it; the ones tilted away
  // hide behind them. So rough water reflects from higher up in the sky than a flat mirror
  // would: by 2 sigma^2 / angle when the angle is large, by about 2.5 sigma at the horizon.
  float lift = 2.0 * varAlong / (cosV + 0.8 * sigma + 1e-5);
  vec3 R = reflect(V, N);
  R.y = max(R.y, 0.0015) + lift;
  // The sky marches its clouds for the main picture only. A reflected sky ray that points a
  // little past the picture's edge (the camera looks down) borrows the clouds at the edge, so
  // the water near the eye does not mirror an empty sky. Far past the edge, or where the edge
  // shows land, it keeps its own direction and finds the plain sky.
  vec3 Rv = mat3(viewMatrix) * R;
  if (Rv.z < -0.05) {
    vec2 at = Rv.xy * uMainProj / -Rv.z;
    vec2 held = clamp(at, -1.0, 1.0);
    float past = max(abs(at.x - held.x), abs(at.y - held.y));
    if (past > 0.0 && past < 0.8) {
      // Fold the direction back over the edge instead of holding it there: the borrowed clouds then
      // run on as clouds, where a held edge would draw every column out into a stripe.
      vec2 folded = clamp(2.0 * held - at, -1.0, 1.0);
      vec3 Rc = normalize(vec3(folded / uMainProj, -1.0) * mat3(viewMatrix));
      vec4 cc = uTexMat * vec4(Rc, 0.0);
      float open = Rc.y > 0.002 ? 1.0 - smoothstep(0.0, 0.002, kdPyramid(3, cc.xy / cc.w).a) : 0.0;
      // Folding far brings the bright sky above the horizon into the water at the camera's feet. Let go
      // of the borrowed clouds before the fold comes down that low.
      open *= smoothstep(0.08, 0.25, Rc.y);
      R = mix(R, Rc, open * smoothstep(0.9, 1.0, reach) * (1.0 - smoothstep(0.3, 0.8, past)));
    }
  }
  // Follow the bent ray for that distance, then see where the mirror camera has that point.
  vec4 c1 = uTexMat * vec4(P * invD + R * reach, invD);
  vec2 uv = c1.xy / c1.w;
  // Ripples too small to see smear the reflection along the vertical: a slope s along the line
  // of sight turns the reflected ray by 2s, a slope across it hardly at all. Near the horizon
  // only the faces tilted toward the eye count, which narrows the spread to about 1.3 sigma.
  vec4 ch = uTexMat * vec4(R.x, 0.0, R.z, 0.0);
  float horizon = ch.y / ch.w;
  // The fraying: a column mirrors a point a little higher or lower on the thing that stands
  // there. Many columns hardly do and some do by up to a meter, never by more than a share of
  // that point's own height, so a reflection stays joined to the foot of what casts it and only
  // its far end breaks up: thin dark strokes of uneven length run on below it, and shorter
  // pale ones reach up into it, none like its neighbor.
  float high = cameraPosition.y * reach / max(1.0 - reach, 0.02); // height of the mirrored point above the water
  float fray = tooth * abs(tooth) * (tooth > 0.0 ? 0.4 : 1.4) * uStreaks * min(uDistortion, 1.0) * lively;
  uv.y += sign(uv.y - horizon) * fray * min(0.5 * high, 0.8) * invD * uReflInfo.x / uReflInfo.y;
  float toHorizon = abs(uv.y - horizon) * uReflInfo.y;
  // The smear grows with the square of the reach, faster than plain geometry asks: what stands
  // near the water that shows it (bank reeds, twigs) keeps its thin stems, the sky and the far
  // mills stay soft.
  float smear = (1.3 + 0.7 * cosV / (cosV + sigma + 1e-5)) * sigma * uReflInfo.x * reach * reach;
  smear = min(smear, 0.45 * toHorizon); // keep clear of the empty rows beyond the horizon
  // The last hand's width of water at a bank: the mirror goes a little soft.
  float margin = 1.0 - smoothstep(0.0, 0.1, depth);
  float lod = log2(max(smear, 0.5) * 2.0) + margin;
  vec3 refl = kdReflection(uv, lod);

  // Where the line of sight points, in plan: 0 straight at the sunset, 1 at a right angle to it or away.
  vec2 sunward = normalize(uSunDir.xz + vec2(1e-6, 0.0));
  float aside = dot(fwd, sunward) > 0.0 ? abs(fwd.x * sunward.y - fwd.y * sunward.x) : 1.0;
  float low = -V.y; // by the line of sight, so ripples do not make it flicker
  // Off to the side of the sunset the far reach mirrors a sky that is deep orange already, and
  // the photo's water holds a little less of that color than its sky.
  float pale = uFarPale * smoothstep(0.15, 0.22, aside) * (1.0 - smoothstep(0.045, 0.065, low));
  refl = mix(refl, vec3(dot(refl, vec3(0.2126, 0.7152, 0.0722))), 0.1 * pale);
  // A mill's body stands tall and dark against the glow, and in the photo the middle of its
  // mirror image is nearly black: the water gives back still less of what little light it has.
  // Tall and dark: mirrored from more than a few meters above the water, and far darker than
  // the open sky in that direction (the height alone is too soft at an outline to go by).
  // (The look at the open sky is taken only where the first two conditions hold.)
  float tall = smoothstep(2.5, 6.0, high) * (1.0 - smoothstep(0.97, 0.995, reach));
  if (tall > 0.0 && uMillMirror > 0.0) {
    vec3 clearSky = kdAtmosphere(normalize(vec3(R.x, max(R.y, 0.02), R.z)));
    float shade = dot(refl, vec3(0.2126, 0.7152, 0.0722)) / max(dot(clearSky, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
    tall *= 1.0 - smoothstep(0.06, 0.2, shade);
    refl *= 1.0 - 0.45 * uMillMirror * tall;
  }

  // --- How much of the light the mirror keeps ---------------------------------------------
  // Measured in the photo against the sky each patch of water mirrors: nearly all of the light
  // 3 degrees below the horizon and still more than four fifths at 7. Plain water would fall
  // from 0.75 to 0.5 over those angles. Reflection is the share kept at the horizon; mirror
  // brightness is how far that share holds up as the view steepens (1 is plain water).
  // The water right under the eye stays see-through.
  // The faces the eye sees are, on average, turned toward it by half the lift.
  float cosE = min(cosV + 0.5 * lift, 1.0);
  float plain = 0.02 + 0.98 * pow(1.0 - cosE, 5.0);
  float mirror = uReflection * (1.0 - pow(1.0 - plain, uBrightness));

  // --- Water body: peat-dark, the bed showing through where it is shallow ---------------
  float cosT = sqrt(1.0 - (1.0 - cosV * cosV) * 0.5625); // the ray after it bends into the water
  float clear = exp(-depth / cosT * 2.6 * uDepthDarkening);
  vec3 bed = vec3(0.085, 0.064, 0.04);
  vec3 deep = uTint * exp(-0.35 * (uDepthDarkening - 1.0));
  vec3 body = mix(deep, bed, clear) * vSkyLight;
  // The photo's water also sends back less green and blue of the sky than red, and by an amount
  // that changes with the angle. Measured on its brightest water (between the reeds) against
  // the sky that water mirrors: within 1.5 degrees of the horizon all of it, so the far reach
  // of the canal is as bright and as yellow as its sky; around 3 degrees about 0.65 and 0.5 of
  // the red share, so the water under the glow is gold where its sky is cream; at 4 to 5
  // degrees 0.8 and 0.75; from 6 degrees down all of it again, so the water at the
  // photographer's feet has the hue of its sky. Here that stain takes the hue of the water color
  // and builds up with depth like the darkening of the body, so the thin water at a bank
  // mirrors neutral.
  vec3 hue = uTint / max(max(uTint.r, uTint.g), max(uTint.b, 1e-4));
  float skim = 0.6 * (1.0 - smoothstep(0.045, 0.068, low)) + 0.48 * (1.0 - smoothstep(0.08, 0.112, low));
  skim *= smoothstep(0.024, 0.046, low); // none toward the horizon
  vec3 stain = pow(hue, vec3(skim * uDepthDarkening * (1.0 - clear)));
  // Toward the sunset the photo's water is not the color of the sky it mirrors. The far reach
  // under the glow, seen within 3 or 4 degrees of level, is a deep orange gold where its sky is
  // pale, and darker than that sky: it keeps three quarters of the red, less green, half the blue.
  float gold = uFarGold * (1.0 - smoothstep(0.13, 0.2, aside)) * (1.0 - smoothstep(0.058, 0.084, low));
  stain *= pow(vec3(0.72, 0.59, 0.47), vec3(gold));
  // The open water near the eye, from 5 degrees down, turns a deeper orange and then, toward 7
  // or 8 degrees, red: the mirrored sky (not a mirrored bank or mill) gets back the red the
  // mirror would lose at that angle, and loses blue first, then green instead.
  float redden = uNearRed * (1.0 - smoothstep(0.18, 0.27, aside)) * smoothstep(0.85, 0.98, reach);
  vec3 nearTint = mix(vec3(1.0), vec3(1.18, 0.96, 0.8), smoothstep(0.085, 0.112, low));
  nearTint = mix(nearTint, vec3(1.22, 0.82, 1.0), smoothstep(0.108, 0.135, low));
  stain *= pow(nearTint, vec3(redden));

  vec3 col = refl * stain * mirror + body * max(1.0 - mirror, 0.0);
  col = kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix);

  // The last centimeters thin out over the wet ground, so there is no hard waterline.
  float cover = smoothstep(0.004, 0.05, -ground);
  if (uDebug == 1) col = vec3(reach);
  if (uDebug == 2) col = vec3(ruffle, sigma * 500.0, lod / 6.0);
  if (uDebug == 3) col = vec3(depth, mirror, lane);
  if (uDebug == 4) col = vec3(0.5) + vec3(slope.x, 0.0, slope.y) * 40.0;
  if (uDebug == 5) col = textureLod(tRefl, c0.xy / c0.w, 0.0).rgb;
  if (uDebug == 6) col = vec3(invD * 20.0);
  gl_FragColor = vec4(col * cover, cover);
}`,wi=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${Ss}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,yi=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,oo={VERT:gi,WATER_FRAG:vi,LAND_FRAG:wi,BED_FRAG:yi};var ao=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],Ts=680,xi=.22,Ue={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function bi(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let s of t)n.set([s,0,l],3*a++);let i=[];for(let l=0;l<o.length-1;l++)for(let s=0;s<t.length-1;s++){let c=l*t.length+s,p=c+t.length;i.push(c,p,c+1,c+1,p,p+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(i),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function ki(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:i}=e,r=e.CONFIG.LEVELS.water,l=await xs(e),s=bs(e),c=Ms(e),p={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...p,...c.uniforms,tRipple:{value:s.texture},uLayerMat:{value:ao.map(()=>new t.Vector4)},uLayerOff:{value:ao.map(()=>new t.Vector2)},uLayerAxis:{value:ao.map(()=>new t.Vector4)},uLayerAmp:{value:ao.map(v=>v.amp)},uLayerSwell:{value:ao.map(v=>v.swell)},uLayerLane:{value:ao.map(v=>v.lane)},uReflection:{value:Ue.reflection},uDistortion:{value:Ue.distortion},uRoughness:{value:Ue.roughness},uBrightness:{value:Ue.brightness},uDepthDarkening:{value:Ue.depthDarkening},uPatches:{value:Ue.patches},uLanes:{value:Ue.lanes},uWavelets:{value:Ue.wavelets},uStreaks:{value:Ue.streaks},uFarGold:{value:Ue.farGold},uNearRed:{value:Ue.nearRed},uFarPale:{value:Ue.farPale},uLineThin:{value:Ue.lineThin},uMillMirror:{value:Ue.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ue.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(Ts,0)},uDebug:{value:+(e.options?.wdebug||0)}},d=bi(t),y=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:oo.VERT,fragmentShader:oo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),w=new t.Mesh(d,y);w.name="water",w.position.y=r,w.frustumCulled=!1,w.renderOrder=-500,w.layers.set(i.MAIN_ONLY);let h=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...p},vertexShader:oo.VERT,fragmentShader:oo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),g=new t.Mesh(d,h);g.name="water land mask",g.position.y=r+.02,g.frustumCulled=!1,g.layers.set(i.REFLECTION_ONLY);let b=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:p.uGroundColor},vertexShader:oo.VERT,fragmentShader:oo.BED_FRAG,toneMapped:!1}),z=new t.Mesh(d,b);z.name="water bed",z.position.y=r-.12,z.frustumCulled=!1,z.renderOrder=11,z.layers.set(i.MAIN_ONLY),o.add(z,w,g);let x=(v,E,F)=>n.define({id:`water.${v}`,tab:"Water",label:E,...F});x("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ue.reflection,onChange:v=>f.uReflection.value=v}),x("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ue.brightness,onChange:v=>f.uBrightness.value=v}),x("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ue.roughness,onChange:v=>f.uRoughness.value=v}),x("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ue.distortion,onChange:v=>f.uDistortion.value=v}),x("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ue.rippleSize}),x("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ue.rippleSpeed}),x("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ue.patches,onChange:v=>f.uPatches.value=v}),x("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ue.lanes,onChange:v=>f.uLanes.value=v}),x("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ue.wavelets,onChange:v=>f.uWavelets.value=v}),x("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ue.streaks,onChange:v=>f.uStreaks.value=v}),x("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ue.lineThin,onChange:v=>f.uLineThin.value=v}),x("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ue.farGold,onChange:v=>f.uFarGold.value=v}),x("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ue.nearRed,onChange:v=>f.uNearRed.value=v}),x("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ue.farPale,onChange:v=>f.uFarPale.value=v}),x("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ue.millMirror,onChange:v=>f.uMillMirror.value=v}),x("tint","Water color",{group:"Depth",type:"color",value:[...Ue.tint],scale:.25,onChange:v=>f.uTint.value.setRGB(v[0],v[1],v[2])}),x("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ue.depthDarkening,onChange:v=>f.uDepthDarkening.value=v});let S=v=>v-Math.floor(v),m=Math.sqrt(Va.kMin*Va.kMax);function T(v){let E=a.uWindDir.value,F=Math.atan2(E.y,E.x),L=n.get("water.rippleSize"),H=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));ao.forEach((M,P)=>{let A=F+M.rot,G=Math.cos(A),V=Math.sin(A),D=M.tile*L;f.uLayerAxis.value[P].set(G,V,-V,G),f.uLayerMat.value[P].set(G/D,V/D,-V/D,G/D);let _=ks(D/m)*H*M.pace;f.uLayerOff.value[P].set(S(M.u0-_*v/D),M.v0)});let C=v*a.uWindSpeed.value*.1;f.uPatchMap.value.set(E.x*C,E.y*C,Math.max(.5,Math.sqrt(L))),f.uFray.value.set(Ts/Math.sqrt(L),v*xi*H)}function k(){let v=e.quality;c.setSize(e.size.width*v.reflectionScale,e.size.height*v.reflectionScale,Math.min(4,Math.max(2,v.msaa)))}k(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:v=>e.leveling()||(e.quality.reflectionScale=v,k(),R=!1)}),T(0);let R=!1;return{mesh:w,reflection:c,framesToConverge:1,update(v,E){T(E)},prerender(){let v=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(v[0],v[5]),!(e.skipMirror&&R)){w.visible=!1,z.visible=!1;try{R=c.render(o,e.camera,r)}finally{w.visible=!0,z.visible=!0}}},resize(){k(),R=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),k(),R=!1},dispose(){o.remove(z,w,g),d.dispose(),y.dispose(),h.dispose(),b.dispose(),c.dispose(),s.dispose(),l.dispose()}}}var{FRAME:Lo,CAMERA:Rt,SUN:oa,WIND:aa,ATMOSPHERE:Yt,LIGHT:Cs,POST:Lt,QUALITY:Fo}=Go,wt=Math.PI/180,Ht=["sky","terrain","windmills","vegetation","water"],Mi={sky:xa,terrain:ka,windmills:za,vegetation:Ia,water:Wa},Si=Ne.REVISION,Ti=["low","medium","high"];function zs(e,t){let o=Fo[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}async function Ci(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(O=>setTimeout(O,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),i=Fo[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(v.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,c=null;tn(Mn);let p=en(),f=p.uniforms,d=rn(),y={taken:!1,color:new Ne.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Ne.NoToneMapping,target:null};function w(){y.taken||(y.taken=!0,y.autoClear=t.autoClear,t.getClearColor(y.color),y.alpha=t.getClearAlpha(),y.autoReset=t.info.autoReset,y.toneMapping=t.toneMapping,y.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Ne.NoToneMapping)}function h(){y.taken&&(y.taken=!1,t.autoClear=y.autoClear,t.setClearColor(y.color,y.alpha),t.info.autoReset=y.autoReset,t.toneMapping=y.toneMapping,t.setRenderTarget(y.target))}w();let g=new Ne.Scene,b=new Ne.PerspectiveCamera(Rt.fovY,Lo.aspect,Rt.near,Rt.far);b.rotation.order="YXZ";let z={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};b.layers.enable(z.MAIN_ONLY);let x=new Ne.DirectionalLight(16777215,0);g.add(x,x.target);let S=new Ne.HemisphereLight(16777215,7829367,0);g.add(S);let m=pn(t,d,{skyMask:!0}),T=new Ne.TextureLoader;T.setCrossOrigin("anonymous");let k=[],R=[],v={THREE:Ne,CONFIG:Go,renderer:t,scene:g,camera:b,params:d,shared:p,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:z,pass:"main",culler:gn(Ne),eye:{x:Rt.position[0],z:Rt.position[2],facing:Rt.yawDeg*wt},quality:{...Fo[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:x,fillLight:S,rng:sn,applyHaze:O=>ua(O,p),addSharedUniforms:O=>an(O,p),windStrengthAt:(O,$)=>nn(p,O,$),groundHeight:jo,groundKind:va,ground:{height:jo,kind:va,pathMask:Ko,millLandDistance:Uo,shoreWobble:xo,noise2:Je},loadTexture(O,$={}){let de,We=new Promise(it=>de=it),Ie=T.load(e.textureBase+O,de,void 0,()=>{console.warn(`Kinderdijk scene: texture ${O} did not load`),de()});return k.push(We),R.push(Ie),Ie.colorSpace=$.srgb?Ne.SRGBColorSpace:Ne.NoColorSpace,Ie.wrapS=Ie.wrapT=Ne.RepeatWrapping,$.repeat&&Ie.repeat.set($.repeat[0],$.repeat[1]),Ie.anisotropy=$.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Ie},envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){v.accumEpoch++,v.accumFrame=0},refreshMaterials(){g.traverse(O=>{if(O.material)for(let $ of Array.isArray(O.material)?O.material:[O.material])$&&!$.userData.noHaze&&ua($,p)})}};l(),zi(v);let E=!1;v.leveling=()=>E,v.showQuality=(O,$)=>{d.setDefault(O,$);let de=E;E=!0,d.set(O,$),E=de};let F=e.view||{},L={cssW:F.width>0?F.width:2,cssH:F.height>0?F.height:2,dpr:F.dpr||1,most:F.most>0?F.most:1/0,share:1},H=null;function C(O){let $=zs(i,{width:L.cssW,height:L.cssH,dpr:L.dpr,coarse:e.coarse}),de=Math.min($,L.most),We=Math.max(2,Math.round(L.cssW*de)),Ie=Math.max(2,Math.round(L.cssH*de));if(!O&&We===v.size.width&&Ie===v.size.height&&m.sceneTarget){m.setShare(L.share);return}v.size.width=We,v.size.height=Ie,m.setSize(We,Ie,v.quality.msaa,v.quality.drawScale),m.setShare(L.share),H?H.setSize(We,Ie):(H=new Ne.WebGLRenderTarget(We,Ie,{type:Ne.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Ne.LinearFilter,magFilter:Ne.LinearFilter,generateMipmaps:!1}),H.texture.name="kinderdijk output"),b.aspect=L.cssW/L.cssH;for(let it of Ht)v.modules[it]?.resize?.(We,Ie);v.invalidate()}let M=O=>b.aspect>Lo.aspect?2*Math.atan(Math.tan(O*wt/2)*Lo.aspect/b.aspect)/wt:O;function P(){b.position.set(d.get("cam.x"),d.get("cam.y"),d.get("cam.z")),b.rotation.set(d.get("cam.pitch")*wt,d.get("cam.yaw")*wt,0);let O=d.get("cam.fov"),$=O;b.aspect>Lo.aspect&&($=2*Math.atan(Math.tan(O*wt/2)*Lo.aspect/b.aspect)/wt),b.fov!==$&&(b.fov=$),b.updateProjectionMatrix(),b.updateMatrixWorld(!0)}let A=null,G=null,V=!1;function D(){if(!V){V=!0,c&&(c.textContent="",c.classList.remove("kd-root"),s=c=null),w();for(let O of Ht)v.modules[O]?.dispose?.();A&&A.dispose(),G&&G.before(b,null,!1),g.traverse(O=>{if(O.geometry&&O.geometry.dispose(),O.material)for(let $ of Array.isArray(O.material)?O.material:[O.material])$&&$.dispose()});for(let O of R)O.dispose();m.dispose(),H&&H.dispose(),w(),h()}}e.onTeardown&&e.onTeardown(D);let _=async()=>{if(h(),await o(),V||a())throw new Error("Kinderdijk scene: the build was called off");w()};v.mirrorNeed=yn(v);try{C(!0),P();let O=0;n(O,Ht.length+1);for(let $ of Ht)await _(),v.modules[$]=await Mi[$].create(v)||{},n(++O,Ht.length+1);v.refreshMaterials(),A=Sn(v),G=bn(v)}catch(O){throw D(),O}let I=()=>{E||(v.quality.drawScale=d.get("quality.temporal")?d.get("quality.drawScale"):null,w(),C(!0),h())};d.on("quality.temporal",I),d.on("quality.drawScale",I),d.on("quality.still",O=>E||(v.quality.still=O)),d.onAny(O=>{O.startsWith("tools.")&&O!=="tools.quality"||(v.invalidate(),O.startsWith("cam.")||v.lookEpoch++,(O.startsWith("light.sun")||O.startsWith("sky.")||O==="light.ambient")&&(v.envDirty=!0))});let B={0:"off",2:"2x",4:"4x"};function K(O,$){if(!Fo[O])return!1;$&&$.samples!==void 0&&(r=$.samples),i=O,Object.assign(v.quality,Fo[O]),l(),v.showQuality("quality.pixelRatio",v.quality.pixelRatio),v.showQuality("quality.msaa",B[v.quality.msaa]||"off"),v.showQuality("quality.temporal",v.quality.drawScale!==null),v.showQuality("quality.still",!!v.quality.still),v.quality.drawScale!==null&&v.showQuality("quality.drawScale",v.quality.drawScale),w();for(let de of Ht)v.modules[de]?.setQuality?.(v.quality);return C(!0),!0}let Y=new Ne.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ne=new Ne.Matrix4,Q=-1,se=-1,ie=0,be=0,Ae={calls:0,triangles:0};function xe(O,$,de=!1){v.time=$,f.uTime.value=$,P(),b.updateMatrixWorld();let We=!Y.equals(b.matrixWorld)||!ne.equals(b.projectionMatrix),Ie=Q===v.accumEpoch&&!We,it=Math.abs($-ie)>.5?0:se!==v.lookEpoch?3:void 0;se=v.lookEpoch,f.uMoved.value.set(ie,v.size.width),ie=$,Y.copy(b.matrixWorld),ne.copy(b.projectionMatrix),Q=v.accumEpoch,v.skipMirror=Ie&&(v.frame&1)===1&&!A.active,t.info.reset(),v.mirrorNeed.update(b,f.uGroundScale.value===1&&(!d.has("terrain.treeLine")||d.get("terrain.treeLine")===1)),A.update(b);for(let Ce of Ht)v.modules[Ce]?.update?.(O,$);for(let Ce of Ht)v.modules[Ce]?.prerender?.(v);v.culler.run(b);let U=G.before(b,m.temporal,!We&&it===void 0);m.render(g,b,{grainSeed:v.frame%97,bloom:v.quality.bloom,keepBloom:Ie&&(v.frame&1)===0,moved:We,restart:it,gathering:f.uGather,rotors:v.modules.windmills?.rotors,output:H,hold:de}),U&&U(),Ae.calls=t.info.render.calls,Ae.triangles=t.info.render.triangles,v.frame++,v.accumFrame++}try{if(h(),await Promise.all(k),V||a())throw new Error("Kinderdijk scene: the build was called off");try{w(),t.setRenderTarget(m.sceneTarget);let O=t.compileAsync(g,b);t.setRenderTarget(null),h(),await O}catch(O){console.warn("Kinderdijk scene: shaders are built by the first frame instead",O)}await _(),xe(0,0),n(Ht.length+1,Ht.length+1),h()}catch(O){throw D(),O}let De=()=>{let O=f.uSunDir.value,$=O.clone().transformDirection(b.matrixWorldInverse);return{sunDir:[O.x,O.y,O.z],sunView:[$.x,$.y,$.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x}};P(),b.updateMatrixWorld();let ce=De(),ke={fov:Jt.fovY,matrixWorld:b.matrixWorld.clone()},Pe=new Ne.Matrix4;return{ctx:v,params:d,get quality(){return i},setQuality(O){if(V)return!1;let $=K(O);return h(),$},resize(O,$,de,We){V||!(O>0&&$>0)||(L.cssW=O,L.cssH=$,L.dpr=de||1,L.most=We>0?We:1/0,w(),C(!1),h())},setShare(O){O=Math.round(Math.min(1,Math.max(.5,O))*100)/100,O!==L.share&&(L.share=O,m.setShare(O))},get share(){return L.share},setFlock(O){A.setTexture(O)},world(O){if(V)return;let $=Math.min(.1,Math.max(0,O||0));be+=$,w(),xe($,be,!0),h()},finish(O){V||!m.held||(w(),t.info.reset(),m.finish(O||null),Ae.calls+=t.info.render.calls,Ae.triangles+=t.info.render.triangles,h())},hdr:{get texture(){return m.held?m.held.picture:null},get width(){return v.size.width},get height(){return v.size.height}},depth:{get texture(){let O=m.sceneTarget&&m.sceneTarget.depthTexture;return O||null},get width(){return m.sceneTarget?m.sceneTarget.width:0},get height(){return m.sceneTarget?m.sceneTarget.height:0},near:Jt.near,far:Jt.far},get light(){return{...De(),was:ce}},get lens(){let O=1/Math.tan(M(ke.fov)*wt/2);return{x:O/b.aspect,y:O}},get cameraMoved(){b.updateMatrixWorld();let O=Math.tan(ke.fov*wt/2)/Math.tan(d.get("cam.fov")*wt/2);Pe.copy(b.matrixWorldInverse).multiply(ke.matrixWorld);let $=Math.abs(O-1)<1e-6;for(let de=0;$&&de<16;de++)$=Math.abs(Pe.elements[de]-(de%5===0?1:0))<1e-6;return $?null:{view:Pe.elements.slice(),zoom:O}},frame(O){if(V)return;let $=Math.min(.1,Math.max(0,O||0));be+=$,w(),xe($,be),h()},output:{get texture(){return H.texture},get width(){return H.width},get height(){return H.height}},glare:{get texture(){return m.bloomTexture?m.bloomTexture:null},get keep(){return 1-d.get("light.glare")*2.3},get exposure(){return d.get("light.exposure")}},get grade(){return{exposure:d.get("light.exposure"),contrast:d.get("light.contrast"),saturation:d.get("light.saturation")}},setting(O,$){return $!==void 0&&d.set(O,$),d.get(O)},panel(O){if(V||!O)return null;if(!s){if(!document.getElementById("kd-panel-css")){let $=document.createElement("style");$.id="kd-panel-css",$.textContent=un,document.head.appendChild($)}O.classList.add("kd-root"),c=O,s=cn(O,d,{open:!1})}return s},stats(){return{time:be,calls:Ae.calls,triangles:Ae.triangles,size:{...v.size},quality:i,share:L.share,programs:t.info.programs?.length??0}},dispose:D}}function zi(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),i=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:i(Yt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:i(Yt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:i(Yt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:i(Yt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Yt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*wt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Yt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*wt)}),a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:1,onChange:c=>o.uHaze.value.x=Yt.hazeDensity*c}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Yt.hazeHeight,onChange:c=>o.uHaze.value.y=c}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)});let r=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...mo(t.get("light.sunDirection"),c));let p=t.get("light.sunColor");o.uSunColor.value.setRGB(p[0],p[1],p[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,n.color.setRGB(p[0],p[1],p[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:oa.elevationDeg,onChange:r}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:oa.azimuthDeg,onChange:r}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:i(oa.color),onChange:r}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:oa.intensity,onChange:r}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let l=()=>{let c=t.get("light.fillColor"),p=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=p*Math.PI,o.uFillLight.value.setRGB(c[0]*p,c[1]*p,c[2]*p)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Cs.fill,onChange:l}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:i(Cs.fillColor),onChange:l}),l(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Lt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Lt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Lt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Lt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Lt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Lt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Lt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Lt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Lt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Lt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Lt.grainColor}),r();let s=Math.atan2(aa.dir[0],aa.dir[1])/wt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:aa.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(s),onChange:c=>o.uWindDir.value.set(Math.sin(c*wt),Math.cos(c*wt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:aa.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Rt.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Rt.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Rt.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Rt.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Rt.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Rt.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return Ns(Ri);})();
