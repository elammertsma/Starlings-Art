var KinderdijkScene=(()=>{var Fs=Object.create;var Bo=Object.defineProperty;var Ps=Object.getOwnPropertyDescriptor;var _s=Object.getOwnPropertyNames;var Bs=Object.getPrototypeOf,Gs=Object.prototype.hasOwnProperty;var Hs=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},Qt=(e,t)=>{for(var o in t)Bo(e,o,{get:t[o],enumerable:!0})},$a=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _s(t))!Gs.call(e,a)&&a!==o&&Bo(e,a,{get:()=>t[a],enumerable:!(n=Ps(t,a))||n.enumerable});return e};var Kt=(e,t,o)=>(o=e!=null?Fs(Bs(e)):{},$a(t||!e||!e.__esModule?Bo(o,"default",{value:e,enumerable:!0}):o,e)),Ns=e=>$a(Bo({},"__esModule",{value:!0}),e);var Nt=Hs((Li,Ya)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");Ya.exports=THREE});var Ri={};Qt(Ri,{QUALITY_NAMES:()=>Ti,REVISION:()=>Si,create:()=>Ci,pictureScale:()=>zs});var Oe=Kt(Nt());var Go={};Qt(Go,{ATMOSPHERE:()=>Pt,CAMERA:()=>Jt,FRAME:()=>Is,LANDMARKS:()=>Ks,LAYOUT:()=>Dt,LEVELS:()=>It,LIGHT:()=>Os,MILLS:()=>Ws,MILL_HUB_OFFSET:()=>la,MILL_SHAFT_TILT_DEG:()=>Xa,POST:()=>qs,QUALITY:()=>Us,SEED:()=>ca,SUN:()=>io,WIND:()=>jt,cameraForward:()=>Vs,millFrame:()=>js,sunDirection:()=>mo});var Is={width:2752,height:1536,aspect:1.7916666666666667},Jt={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function Vs(e=Jt.yawDeg,t=Jt.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var io={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function mo(e=io.azimuthDeg,t=io.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var jt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},It={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Dt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},Xa=13,la=3.6,Ws=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Pt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60},Os={fill:.18,fillColor:[.8,.9,1]},qs={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Us={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.2,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.4,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},ca=20261222,Ks=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function js(e){let t=e.yawDeg*Math.PI/180,o=Xa*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*la,e.ground+e.hub,e.z+n[2]*la]}}var it=Kt(Nt());var Za=Math.PI/180;function en(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new it.Vector2(0,1)},uWindDir:{value:new it.Vector2(jt.dir[0],jt.dir[1])},uWindSpeed:{value:jt.speed},uWindGust:{value:new it.Vector3(jt.gust,jt.gustScale,jt.gustSpeed)},uSunDir:{value:new it.Vector3(...mo())},uSunColor:{value:new it.Color(...io.color).multiplyScalar(io.intensity)},uAmbient:{value:1},uFillLight:{value:new it.Color(0,0,0)},uSkyZenith:{value:new it.Color(...Pt.zenith)},uSkyMid:{value:new it.Color(...Pt.mid)},uSkyHorizon:{value:new it.Color(...Pt.horizon)},uGlowColor:{value:new it.Color(...Pt.glow)},uGlowShape:{value:new it.Vector2(Pt.glowWidthDeg*Za,Math.sin(Pt.glowHeightDeg*Za))},uHaze:{value:new it.Vector2(Pt.hazeDensity,Pt.hazeHeight)},uHazeTint:{value:new it.Color(1,1,1)},uGroundScale:{value:1}}}}var $s=`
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
`,Qa=!1;function tn(e){Qa||(Qa=!0,it.ShaderChunk.kd_shared_pars=$s,it.ShaderChunk.kd_wind=Ys,it.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,it.ShaderChunk.kd_haze=Xs)}function ua(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,i){o&&o.call(this,a,i),Object.assign(a.uniforms,on(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function on(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function an(e,t){Object.assign(e.uniforms,on(t.uniforms,e.uniforms))}function Ho(e){return e-Math.floor(e)}function No(e,t){let o=Ho(e*.1031),n=Ho(t*.1031),a=Ho(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,Ho((o+n)*a)}function Ja(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=No(o,n),c=No(o+1,n),p=No(o,n+1),f=No(o+1,n+1);return s+(c-s)*r+(p-s)*l+(s-c-p+f)*r*l}function nn(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,i=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*i)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*i)/a.uWindGust.value.y,s=Ja(r,l)*.65+Ja(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function sn(e=""){let t=ca>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,i)=>a+(i-a)*n(),n.int=(a,i)=>Math.floor(n.range(a,i+1)),n.gauss=()=>{let a=0,i=0;for(;a===0;)a=n();for(;i===0;)i=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*i)},n.pick=a=>a[Math.floor(n()*a.length)],n}var go=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function rn(){let e=new Map,t=new Map,o=new Set;function n(h){if(e.has(h.id))throw new Error(`Parameter defined twice: ${h.id}`);if(!go.includes(h.tab))throw new Error(`Unknown tab "${h.tab}" for ${h.id}`);let m={type:"range",...h};return m.default=ha(m.value),e.set(m.id,m),m.onChange&&l(m.id,m.onChange),m}function a(h){let m=e.get(h);if(!m)throw new Error(`Unknown parameter: ${h}`);return m.value}function i(h,m,b={}){let z=e.get(h);if(!z)return!1;if(z.type==="range"){if(m=Number(m),!Number.isFinite(m))return!1;b.unclamped||(m=Math.min(z.max,Math.max(z.min,m)))}return z.value=m,b.silent||r(h,m),!0}function r(h,m){let b=t.get(h);if(b)for(let z of b)z(m,h);for(let z of o)z(h,m)}function l(h,m){return t.has(h)||t.set(h,new Set),t.get(h).add(m),()=>t.get(h).delete(m)}function s(h){return o.add(h),()=>o.delete(h)}function c(h){let m=e.get(h);m&&m.type==="button"&&r(h,!0)}function p(h){for(let m of e.values())h&&m.tab!==h||m.type==="button"||m.type==="readout"||m.noReset||i(m.id,ha(m.default))}function f(h=!1){let m={};for(let b of e.values())b.type==="button"||b.type==="readout"||b.noExport||h&&JSON.stringify(b.value)===JSON.stringify(b.default)||(m[b.id]=b.value);return m}function d(h){for(let m in h)e.has(m)&&i(m,h[m])}function x(h){let m=[...e.values()].filter(b=>!h||b.tab===h);return h?m.sort((b,z)=>(b.order||0)-(z.order||0)):m}function v(h,m){let b=e.get(h);b&&(b.default=ha(m))}return{define:n,get:a,set:i,on:l,onAny:s,press:c,reset:p,exportValues:f,importValues:d,list:x,setDefault:v,has:h=>e.has(h)}}function ha(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var ln="kinderdijk.panel.v1";function Zs(){try{return JSON.parse(localStorage.getItem(ln))||{}}catch{return{}}}function Qs(e){try{localStorage.setItem(ln,JSON.stringify(e))}catch{}}function Ye(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Js(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function er(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function tr(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function cn(e,t,o={}){let n=Zs(),a=o.open??!1,i=go.includes(n.tab)?n.tab:go[0],r=new Map,l=Ye("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[Ye("span",{class:"kd-toggle-dot"}),Ye("span",{text:"Debug"})]),s=Ye("div",{class:"kd-tabs",role:"tablist"}),c=Ye("div",{class:"kd-body",role:"tabpanel"}),p=Ye("span",{class:"kd-status","aria-live":"polite"}),f=Ye("button",{type:"button",class:"kd-btn",text:"Reset tab"}),d=Ye("button",{type:"button",class:"kd-btn",text:"Reset all"}),x=Ye("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),v=Ye("div",{class:"kd-footer"},[f,d,x,p]),h=Ye("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});h.hidden=!0;let m=Ye("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,c,h,v]);m.hidden=!0,e.append(l,m);let b=new Map;for(let y of go){let R=Ye("button",{type:"button",class:"kd-tab",role:"tab",text:y});R.addEventListener("click",()=>g(y)),b.set(y,R),s.append(R)}function z(y){a=y,m.hidden=!a,l.setAttribute("aria-expanded",String(a)),l.classList.toggle("is-open",a),a&&(M(),b.get(i).scrollIntoView({block:"nearest",inline:"center"}))}l.addEventListener("click",()=>z(!a));function g(y){i=y,n.tab=y,Qs(n),M(),b.get(y).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function M(){for(let[S,E]of b)E.classList.toggle("is-active",S===i),E.setAttribute("aria-selected",String(S===i));r.clear(),c.textContent="",h.hidden=!0;let y=t.list(i).filter(S=>!S.hidden);if(!y.length){c.append(Ye("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let R=null;for(let S of y)S.group&&S.group!==R&&(R=S.group,c.append(Ye("h3",{class:"kd-group",text:R}))),c.append(w(S))}function w(y){let R=`kd-${y.id.replace(/[^a-z0-9]/gi,"-")}`;if(y.type==="button"){let _=Ye("button",{type:"button",class:"kd-btn kd-btn-wide",text:y.label});return _.addEventListener("click",()=>t.press(y.id)),Ye("div",{class:"kd-row kd-row-button"},[_])}let S=Ye("label",{class:"kd-label",for:R,text:y.label});if(y.type==="readout"){let _=Ye("output",{class:"kd-readout",id:R});return r.set(y.id,()=>_.textContent=String(t.get(y.id))),r.get(y.id)(),Ye("div",{class:"kd-row"},[S,_])}if(y.type==="toggle"){let _=Ye("input",{type:"checkbox",id:R,class:"kd-check"});return _.addEventListener("change",()=>t.set(y.id,_.checked)),r.set(y.id,()=>_.checked=!!t.get(y.id)),r.get(y.id)(),Ye("div",{class:"kd-row kd-row-toggle"},[S,_])}if(y.type==="select"){let _=Ye("select",{id:R,class:"kd-select"});for(let V of y.options){let D=typeof V=="object"?V.value:V,k=typeof V=="object"?V.label:V;_.append(Ye("option",{value:D,text:k}))}return _.addEventListener("change",()=>t.set(y.id,_.value)),r.set(y.id,()=>_.value=String(t.get(y.id))),r.get(y.id)(),Ye("div",{class:"kd-row"},[S,_])}if(y.type==="color"){let _=Ye("input",{type:"color",id:R,class:"kd-color"}),V=y.scale??1;return _.addEventListener("input",()=>t.set(y.id,tr(_.value).map(D=>D*V))),r.set(y.id,()=>_.value=er(t.get(y.id).map(D=>D/V))),r.get(y.id)(),Ye("div",{class:"kd-row"},[S,_])}let E=Ye("input",{type:"range",id:R,class:"kd-range",min:y.min,max:y.max,step:y.step??.01}),C=Ye("output",{class:"kd-value",for:R});return E.addEventListener("input",()=>t.set(y.id,parseFloat(E.value))),r.set(y.id,()=>{let _=t.get(y.id);E.value=_,C.textContent=Js(_,y.step??.01)+(y.unit?` ${y.unit}`:"")}),r.get(y.id)(),Ye("div",{class:"kd-row kd-row-range"},[S,E,C])}t.onAny(y=>{let R=r.get(y);R&&R()});function T(y){p.textContent=y,clearTimeout(T.t),T.t=setTimeout(()=>p.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(i),T(`${i} reset`)}),d.addEventListener("click",()=>{t.reset(),T("All reset")}),x.addEventListener("click",async()=>{let y=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(y),T("Copied")}catch{h.hidden=!1,h.value=y,h.focus(),h.select(),T("Select and copy")}}),z(a),{setOpen:z,selectTab:g,refresh:M,get isOpen(){return a},get activeTab(){return i},setVisible(y){e.style.display=y?"":"none"}}}var un=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var Qe=Kt(Nt());var Je=Kt(Nt()),dn=16;function hn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var ar=Array.from({length:dn},(e,t)=>[hn(t+1,2)-.5,hn(t+1,3)-.5]),nr=`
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
}`;function fn(e){let t=new Je.ShaderMaterial({vertexShader:nr,fragmentShader:sr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new Je.Vector3},uHub:{value:Array.from({length:5},()=>new Je.Vector2)},uTurn:{value:Array.from({length:5},()=>new Je.Vector4)},uFull:{value:new Je.Vector2(1,1)},uSmall:{value:new Je.Vector2(1,1)},uShift:{value:new Je.Vector2},uTake:{value:new Je.Vector4(.2,1,0,1.25)},uUnproject:{value:new Je.Matrix4},uPastVP:{value:new Je.Matrix4},uEye:{value:new Je.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new Je.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,i=0,r=0,l=new Je.Matrix4,s=new Je.Matrix4,c=[];function p(f){let{x:d,y:x}=o.uFull.value;f.forEach((v,h)=>{if(h>=o.uHub.value.length)return;let m=v.rotation.z,b=Math.atan2(Math.sin((c[h]??m)-m),Math.cos((c[h]??m)-m));c[h]=m;let z=s.multiplyMatrices(l,v.parent.matrixWorld).elements,g=(B,H)=>{let K=z[3]*B+z[7]*H+z[15];return[((z[0]*B+z[4]*H+z[12])/K*.5+.5)*d,((z[1]*B+z[5]*H+z[13])/K*.5+.5)*x]},M=g(0,0),w=g(1,0),T=g(0,1),y=w[0]-M[0],R=T[0]-M[0],S=w[1]-M[1],E=T[1]-M[1],C=y*E-R*S||1e-9,_=Math.cos(b)-1,V=Math.sin(b),D=E/C,k=-R/C,A=-S/C,L=y/C,G=_*D-V*A,N=_*k-V*L,F=V*D+_*A,P=V*k+_*L;o.uHub.value[h].set(M[0],M[1]),o.uTurn.value[h].set(y*G+R*F,y*N+R*P,S*G+E*F,S*N+E*P)})}return{uniforms:o,setSize(f,d){this.release();let x={type:Je.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:Je.LinearFilter,magFilter:Je.LinearFilter,generateMipmaps:!1};n=[new Je.WebGLRenderTarget(f,d,x),new Je.WebGLRenderTarget(f,d,x)],o.uFull.value.set(f,d)},restart(f=0){i=Math.min(i,f)},shift(f,d,x){let v=ar[r%dn];r++,o.uShift.value.set(v[0],v[1]),o.uSmall.value.set(d,x);let h=f.projectionMatrix.elements;return h[8]-=2*v[0]/d,h[9]-=2*v[1]/x,o.uShift.value},gather(f,d,x,v,h,m=null){return o.tNow.value=f,o.tDepth.value=m,o.uSky.value=m?1:0,o.uRange.value.set(x.near,x.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(i+1)>.06?1/(i+1):0,o.uTake.value.z=v&&i>0?1:0,l.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),p(h),o.tBefore.value=d,o.uShiftBefore.value.z=v||i===0||!d?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(x.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,i++,n[a].texture},release(){for(let f of n)f.dispose();n=[],i=0},dispose(){this.release(),t.dispose()}}}var rr=`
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
}`;function pn(e,t,o={}){let n=new Qe.Mesh(new Qe.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new Qe.Scene;a.add(n);let i=new Qe.OrthographicCamera(-1,1,1,-1,0,1),r=(A,L)=>new Qe.ShaderMaterial({vertexShader:rr,fragmentShader:A,uniforms:L,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(ir,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(lr,{tSrc:{value:null},uTexel:{value:new Qe.Vector2}}),c=r(cr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Qe.Vector2}}),p=r(ur,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Qe.Vector2(1,1)}}),f=null,d=null,x=null,v=[],h=[],m={w:0,h:0,msaa:-1,scale:1},b=null,z={w:0,h:0},g=null,M=5,w={value:.6};function T(A,L,G,N=null){if(x=null,m.w===A&&m.h===L&&m.msaa===G&&m.scale===N)return;m={w:A,h:L,msaa:G,scale:N},k(),z={w:Math.max(2,Math.round(A*(N??1))),h:Math.max(2,Math.round(L*(N??1)))},N!==null&&(g=fn(R),g.setSize(A,L)),f=new Qe.WebGLRenderTarget(z.w,z.h,{type:Qe.HalfFloatType,samples:G,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&g?new Qe.DepthTexture(z.w,z.h):null}),f.texture.minFilter=Qe.LinearFilter,f.texture.magFilter=Qe.LinearFilter,d=g?f.clone():null,b=null;let F=Math.max(2,Math.floor(A/2)),P=Math.max(2,Math.floor(L/2));for(let B=0;B<M;B++){let H={type:Qe.HalfFloatType,depthBuffer:!1,minFilter:Qe.LinearFilter,magFilter:Qe.LinearFilter};v.push(new Qe.WebGLRenderTarget(F,P,H)),B<M-1&&h.push(new Qe.WebGLRenderTarget(F,P,H)),F=Math.max(2,Math.floor(F/2)),P=Math.max(2,Math.floor(P/2))}p.uniforms.uResolution.value.set(A,L)}function y(A){if(g){z.w=Math.max(2,Math.round(f.width*A)),z.h=Math.max(2,Math.round(f.height*A));for(let L of[f,d])L.viewport.set(0,0,z.w,z.h),L.scissor.set(0,0,z.w,z.h),L.scissorTest=A<1;b=null}}function R(A,L){n.material=A,e.setRenderTarget(L),e.render(a,i)}function S(A,L,G={}){let N=p.uniforms;N.uExposure.value=t.get("light.exposure"),N.uContrast.value=t.get("light.contrast"),N.uSaturation.value=t.get("light.saturation"),N.uVignette.value=t.get("light.vignette"),N.uGrain.value=t.get("light.grain"),N.uGrainColor.value=t.get("light.grainColor"),N.uSeed.value=G.grainSeed??0;let F=t.get("light.glare"),P=G.bloom!==!1&&(t.get("light.bloom")>0||F>0);N.uGlare.value=P?F:0,N.uHalo.value=P?1:0,N.uSoft.value=t.get("light.softness")*m.w/2752,N.uSharp.value=g?w.value:0,N.uSmooth.value=t.get("light.smoothing")*m.w/2752,g&&G.restart!==void 0&&g.restart(G.restart),g&&([f,d]=[d,f],g.shift(L,z.w,z.h),G.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(A,L);let B=f.texture;if(g&&(L.updateProjectionMatrix(),G.gathering.value=0,B=g.gather(f.texture,b,L,G.moved,G.rotors||[],f.depthTexture),b=f.texture),G.hold){E={picture:B,opts:G,bloomOn:P,glare:F},e.setRenderTarget(null);return}D(B,G,P,F,g&&f.depthTexture?1:0,0)}let E=null;function C(A){if(!E)return!1;let L=E;return E=null,D(A||L.picture,L.opts,L.bloomOn,L.glare,A?0:g&&f.depthTexture?1:0,A?1:0,L.picture,L.veil),!0}function _(A,L,G,N){if(G&&L.keepBloom&&x)return x;if(G){l.uniforms.tSrc.value=A,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=N,R(l,v[0]);for(let P=1;P<M;P++)s.uniforms.tSrc.value=v[P-1].texture,s.uniforms.uTexel.value.set(.5/v[P-1].width,.5/v[P-1].height),R(s,v[P]);let F=v[M-1];for(let P=M-2;P>=0;P--)c.uniforms.tSrc.value=F.texture,c.uniforms.tAdd.value=v[P].texture,c.uniforms.uTexel.value.set(1/F.width,1/F.height),R(c,h[P]),F=h[P];return x=F.texture,x}return x=null,v[0].texture}function V(){return E?(E.veil||(E.veil=_(E.picture,E.opts,E.bloomOn,E.glare)),e.setRenderTarget(null),E.bloomOn?{texture:E.veil,keep:1-E.glare*2.3}:null):null}function D(A,L,G,N,F,P,B=A,H=null){let K=p.uniforms;K.tBloom.value=H||_(B,L,G,N),K.tScene.value=A,K.uSky.value=F,K.uHost.value=P,R(p,L.output??null),e.setRenderTarget(null)}function k(){for(let A of[f,d])A&&(A.depthTexture&&A.depthTexture.dispose(),A.dispose());d=null,g&&g.dispose(),g=null;for(let A of v)A.dispose();for(let A of h)A.dispose();v=[],h=[]}return{sharp:w,setSize:T,setShare:y,render:S,finish:C,veil:V,get held(){return E},dispose:k,get temporal(){return g},get small(){return z},get sceneTarget(){return f},get bloomTexture(){return x}}}var da=[.4,.52,1.75],hr=8,mn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function fa(e,t,o,n){let a=da.length,i=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let c=a;r[2]>=hr&&r[1]-r[0]<Math.PI&&(r[0]>0?c=a+da.filter(p=>r[0]>=p).length:r[1]<0&&(c=a-da.filter(p=>-r[1]>=p).length)),i[c].push(s)}for(let s of[-1,1])for(let c=a;c>=1;c--){let p=a+s*c;if(i[p].length&&i[p].length*o<n){for(let f of i[p])i[p-s].push(f);i[p]=[]}}let l=[a];for(let s=1;s<=a;s++)l.push(a-s,a+s);return l.filter(s=>i[s].length).map(s=>Uint32Array.from(i[s]).sort())}var Io=(e,t,o)=>[mn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function pa(e,t,o,n){let a=0,i=0;if(t((b,z)=>{let g=Math.hypot(b-e.x,z-e.z)||1;a+=(b-e.x)/g,i+=(z-e.z)/g}),Math.hypot(a,i)<1e-6)return null;let r=Math.atan2(a,i),l=1/0,s=-1/0,c=1/0,p=0,f=!1;if(t((b,z,g=0)=>{let M=Math.hypot(b-e.x,z-e.z);if(M<=g*1.05+.5){f=!0;return}let w=mn(Math.atan2(b-e.x,z-e.z)-r),T=Math.asin(g/M);l=Math.min(l,w-T),s=Math.max(s,w+T),c=Math.min(c,M-g),p=Math.max(p,M+g)}),f||!(s-l<2))return null;let d=(s-l)/2,x=r+(l+s)/2,v=p/Math.cos(d),h=new Float32Array(24),m=0;for(let[b,z]of[[c,x-d],[c,x+d],[v,x-d],[v,x+d]])for(let g of[o,n])h[m++]=e.x+Math.sin(z)*b,h[m++]=g,h[m++]=e.z+Math.cos(z)*b;return h}function gn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),i=(r,l)=>{r.frustumCulled=!1;let s={mesh:r,block:l,inside:!0};return t.push(s),s};return{pieces:t,add:i,addSet(r,l){r.frustumCulled=!1;let s=l.map(c=>i(c.mesh,c.block));return o.push({whole:r,members:s}),s},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let c=l[s*4],p=l[s*4+1],f=l[s*4+2],d=l[s*4+3];a[s]=d+c,a[4+s]=d-c,a[8+s]=d+p,a[12+s]=d-p,a[16+s]=d+f}for(let s of t){let c=s.block,p=!0;if(c)for(let f=0;f<20&&p;f+=4){let d=!1;for(let x=0;x<24&&!d;x+=3)d=a[f]*c[x]+a[f+1]*c[x+1]+a[f+2]*c[x+2]+a[f+3]>0;p=d}s.inside=p,s.mesh.visible=p&&s.mesh.userData.on!==!1}for(let{whole:s,members:c}of o){let p=c.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=p&&s.userData.on!==!1,p)for(let f of c)f.mesh.visible=!1}}}}function vo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function vn(e,t,o,n,{grow:a=r=>r,reach:i=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,s=(l?l.length:r.count)/3,c=d=>l?l[d]:d;return fa(s,(d,x)=>{x[0]=1/0,x[1]=-1/0,x[2]=1/0;for(let v=0;v<3;v++){let h=c(d*3+v),[m,b]=Io(o,r.getX(h),r.getZ(h));x[0]=Math.min(x[0],m-i/Math.max(b,1)),x[1]=Math.max(x[1],m+i/Math.max(b,1)),x[2]=Math.min(x[2],b-i)}},1,n).map(d=>{let x=new e.BufferGeometry;for(let M in t.attributes)x.setAttribute(M,t.attributes[M]);let v=new Uint32Array(d.length*3);for(let M=0;M<d.length;M++)for(let w=0;w<3;w++)v[M*3+w]=c(d[M]*3+w);x.setIndex(new e.BufferAttribute(v,1));let h=1/0,m=-1/0,b=new e.Box3,z=new e.Vector3;for(let M=0;M<v.length;M++)b.expandByPoint(z.fromBufferAttribute(r,v[M])),h=Math.min(h,z.y,a(z.y)),m=Math.max(m,z.y,a(z.y));x.boundingSphere=b.getBoundingSphere(new e.Sphere);let g=pa(o,M=>{for(let w=0;w<v.length;w++)M(r.getX(v[w]),r.getZ(v[w]),i)},h-i,m+i);return{geometry:x,block:g}})}function wn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,i=(a?a.length:n.count)/3,r=s=>a?a[s]:s,l=[[],[]];for(let s=0;s<i;s++){let c=r(s*3),p=r(s*3+1),f=r(s*3+2),d=o(n.getX(c),n.getY(c),n.getZ(c),n.getX(p),n.getY(p),n.getZ(p),n.getX(f),n.getY(f),n.getZ(f));l[d?0:1].push(c,p,f)}return l.map(s=>{if(!s.length)return null;let c=new e.BufferGeometry;for(let p in t.attributes)c.setAttribute(p,t.attributes[p]);return c.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),c})}var Vo={side:2.2,up:.5},dr=.05;function yn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-Vo.up,o,o+Vo.up],i=new Map,r=[[0,0]];for(let c=0;c<8;c++)r.push([Math.cos(c*Math.PI/4)*3,Math.sin(c*Math.PI/4)*3],[Math.cos(c*Math.PI/4)*3*.5,Math.sin(c*Math.PI/4)*3*.5]);let l=(c,p)=>{let f=Math.round(c),d=Math.round(p),x=(f+32768)*65536+(d+32768),v=i.get(x);return v===void 0&&(v=r.some(([h,m])=>e.groundHeight(f+h,d+m)<dr),i.set(x,v)),v},s={lean:!0,point(c,p,f){let d=Math.max(p,0);for(let x of a){let v=x/(x+d);if(l(t+(c-t)*v,n+(f-n)*v))return!0}return!1},update(c,p){let f=c.position;return s.lean=p&&Math.hypot(f.x-t,f.z-n)<=Vo.side&&Math.abs(f.y-o)<=Vo.up,s.lean}};return s}var dt=Kt(Nt()),fr=1.5,pr=2800,xn=6,wo=6,ma=3;function bn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,i=null,r={w:0,h:0},l=0,s=0,c=!1,p=-1,f=new dt.PerspectiveCamera,d={tColor:{value:null},tDepth:{value:null},uFine:{value:new dt.Vector3},uShift:{value:null},uSmall:{value:null}},x=new dt.ShaderMaterial({name:"still parts",uniforms:d,vertexShader:`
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
}`,toneMapped:!1}),v=new dt.Mesh(new dt.PlaneGeometry(2,2),x);v.name="still parts",v.frustumCulled=!1,v.renderOrder=10,v.layers.set(n.MAIN_ONLY),v.visible=!1,t.add(v),o.domElement.addEventListener("webglcontextrestored",()=>l=0);function h(){a=[],e.modules.terrain?.group?.traverse(T=>T.isMesh&&a.push(T));let w=new Set;for(let T of e.modules.windmills?.rotors||[])T.traverse(y=>w.add(y));e.modules.windmills?.group?.traverse(T=>T.isMesh&&!w.has(T)&&!T.material.transparent&&a.push(T));for(let T of[e.sunLight,e.fillLight])T.layers.enable(ma)}let m=new dt.Vector3;function b(w){let T=0;w.getWorldDirection(m),m.y=0,m.normalize().multiplyScalar(5e3).add(w.position),m.y=0,T=m.project(w).y*.5+.6;for(let y of e.CONFIG.MILLS)m.set(y.x,y.ground*1.8+y.hub+7,y.z),m.clone().applyMatrix4(w.matrixWorldInverse).z<0&&(T=Math.max(T,m.project(w).y*.5+.5));return Math.min(1,Math.max(.05,T))}function z(w){let T=Math.min(fr,pr/e.size.width),y=Math.round(e.size.width*T),R=Math.round(e.size.height*T),S=Math.min(R,Math.ceil(b(w)*R/32)*32);if(!i||i.width!==y||i.height!==S||r.h!==R){g();let E=new dt.DepthTexture(y,S);i=new dt.WebGLRenderTarget(y,S,{type:dt.HalfFloatType,depthTexture:E,minFilter:dt.NearestFilter,magFilter:dt.NearestFilter,generateMipmaps:!1}),i.scissorTest=!0,r={w:y,h:R},d.tColor.value=i.texture,d.tDepth.value=E,d.uFine.value.set(y,R,S)}}function g(){i&&(i.depthTexture.dispose(),i.dispose()),i=null,c=!1}function M(w,T){f.copy(w,!1),f.layers.set(ma),f.setViewOffset(r.w,r.h,0,r.h-i.height,i.width,i.height),f.updateMatrixWorld(!0);let y=Math.floor(i.width*T/wo),R=Math.floor(i.width*(T+1)/wo);i.scissor.set(y,0,R-y,i.height);for(let E of a)E.layers.enable(ma);let S=o.autoClear;o.autoClear=!1,o.setRenderTarget(i),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=S}return{before(w,T,y){if(!T||!e.quality.still||e.isShot)return i&&g(),l=0,null;if(a||h(),l=y?l+1:0,l<xn)return c=!1,s=0,null;if(l===xn&&z(w),s>=wo&&p!==e.envEpoch&&(s=0),s<wo&&(s===0&&(p=e.envEpoch),M(w,s++),s===wo&&(c=!0)),!c)return null;d.uShift.value=T.uniforms.uShift.value,d.uSmall.value=T.uniforms.uSmall.value;let R=a.filter(S=>S.visible);for(let S of R)S.visible=!1;return v.visible=!0,()=>{for(let S of R)S.visible=!0;v.visible=!1}},get active(){return c},get target(){return i}}}function Wo(e){return e-Math.floor(e)}function Oo(e,t){let o=Wo(e*.1031),n=Wo(t*.1031),a=Wo(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,Wo((o+n)*a)}function tt(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=Oo(o,n),c=Oo(o+1,n),p=Oo(o,n+1),f=Oo(o+1,n+1);return s+(c-s)*r+(p-s)*l+(s-c-p+f)*r*l}function Ne(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var qo=9e3,mr=(()=>{let e=Dt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-qo],e[e.length-1]=[-qo,e[e.length-1][1]],e.push([-qo,-qo]),e})();function gr(e,t,o){let n=1/0,a=!1;for(let r=0,l=o.length-1;r<o.length;l=r++){let s=o[l][0],c=o[l][1],p=o[r][0],f=o[r][1],d=p-s,x=f-c,v=e-s,h=t-c,m=Math.min(1,Math.max(0,(v*d+h*x)/(d*d+x*x))),b=v-d*m,z=h-x*m;n=Math.min(n,b*b+z*z),c>t!=f>t&&e<(p-s)*(t-c)/(f-c)+s&&(a=!a)}let i=Math.sqrt(n);return a?i:-i}function yo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ne(0,1.2,n)+(-It.waterBed-.3)*Ne(2.5,7.5,n))}function vr(e,t){return(tt(e*.2+51,t*.2+23)-.5)*4.6+(tt(e*.75+9,t*.75+64)-.5)*1.5+(tt(e*2.6+19,t*2.6+37)-.5)*.45}function Uo(e,t){let o=gr(e,t,mr)+xo(e,t)*.4;return Math.abs(o)>12?o:o+vr(e,t)*(1-Ne(6,12,Math.abs(o)))}function xo(e,t){let o=Ne(-9,-6,e)*(1-Ne(0,2,e));return(o>0?o*((tt(t*.075+2.6,13.4)-.5)*3.2+(tt(t*.21+40.2,5.1)-.5)*1.4):0)+(tt(e*.11+3.1,t*.11+7.7)-.5)*1.6+(tt(e*.42+31,t*.42+17)-.5)*.5}function wr(e){let t=Dt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ne(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=i=>t[o-1][i]+(t[o][i]-t[o-1][i])*n;return{near:a(1)+(tt(e*.17+4,21)-.5)*.5+(tt(e*.6,27)-.5)*.4+(tt(e*1.7,29)-.5)*.25,far:a(2)+(tt(e*.13+9,35)-.5)*.7+(tt(e*.5,39)-.5)*.4}}function yr(e,t){return tt(e*.42+3,t*.27)*.75+tt(e*.95+11,t*.6+8)*.25}function xr(e,t,o){let n=Dt.dike,a=xo(e,t),i=n.xWater+a*.35,r=i+2.1+(tt(t*.11+17,44)-.5)*.9;if(e<=i)return yo(e-i,It.dikeTop);if(e>=o)return yo(o-e,It.dikeTop);let l=It.dikeTop,s;e<r?s=l*Ne(i-.3,r,e)-.06*(1-Ne(i,i+.5,e)):e<=n.xCrestR?s=l:s=Math.max(l*(1-Ne(n.xCrestR,Math.min(o,7.2),e)),.06*(1-Ne(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ne(2.4,3.3,e)*(1-Ne(3.7,5.2,e))*(.05+.17*tt(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ne(.45,.8,tt(e*1.1+31,t*.45+77))*Ne(o-1.6,o-.9,e)*(1-Ne(o-.6,o,e)));let c=(n.xCrestL+n.xCrestR)/2,p=(n.xCrestR-n.xCrestL)/2;s+=.14*Math.max(0,1-((e-c)/p)**2)*Ne(.8,1,s/l),s-=.18*(1-Ne(-1.5,.5,e))*Ne(.35,.8,s);let f=kn(t),d=Math.abs(e-f.center)-f.half,x=(yr(e,t)-.5)*.32*(1-.6*Ne(3.5,5,e)),v=.05*Ne(0,.2,d)*(1-Ne(.35,.8,d));return s+=Ne(.2,.7,s)*(Ne(.2,1.1,d)*(x-.04)-v)-.03*Ko(e,t),s}function kn(e){return{center:Dt.path.xCenter-.18*Ne(24,42,-e)-.14*Ne(42,60,-e)-.25*Ne(75,145,-e),half:Dt.path.width*(.5-.09*Ne(24,40,-e))}}function ga(e,t,o){return 1-Ne(.35*o,o,Math.abs(-e-t))}function Ko(e,t){let o=kn(t),n=e-o.center,a=(tt(e*.4+3,t*.21)-.5)*.16+(tt(e*1.9+7,t*.4)-.5)*.18+(tt(e*3.7+2,t*.8+31)-.5)*.16,i=1-Ne(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*ga(t,16.5,2.6),.6*ga(t,26,3),ga(t,35,4)),l=Ne(38,46,-t)*Ne(.3,.55,tt(t*.3+12,71))*.6,s=Math.max(r,l),c=1-Ne(.08,.26,Math.abs(n-.1)+a);return i*(1-c*s)*(1-Ne(140,165,-t))}function jo(e,t){let o=xo(e,t),n=Uo(e,t),a=yo(n,It.leftBank);n>0&&n<3.5&&(a+=.36*Ne(.35,.85,tt(e*.7+81,t*.7+12))*Ne(0,.45,n)*(1-Ne(1.2,3.5,n))),a=Math.max(a,yo(Math.min(t-Dt.basinSouthShoreZ,Dt.dike.xWater-e)+o*.6,It.leftBank));let i=wr(t),r=e-i.far,l=yo(r,It.field,1.1+4.9*Ne(98,116,-t));r>0&&r<6&&(l+=(.03+.13*tt(t*.21+15,57))*Ne(0,.7,r)*(1-Ne(1.2,6,r))*Ne(-112,-96,t)),a=Math.max(a,l);let s=xr(e,t,i.near),c=s>a;return a=Math.max(a,s),a>.15&&!c&&(a+=(tt(e*.06+5,t*.06+9)-.5)*.12*Ne(.15,.4,a)),a}function va(e,t){if(jo(e,t)<=0)return"water";let n=Dt.dike;return e>n.xWater-1&&e<n.xDitch+1?Ko(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Dt.ditchRight.xFar-1?"field":Uo(e,t)>0?"millLand":"southShore"}var Mn=`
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
}`;function Sn(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:br,fragmentShader:kr,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});i.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,i);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(s){i.uniforms.tFlock.value=s||null,l.visible=!!s},update(s){l.visible&&(i.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),i.dispose()}}}var xa={};Qt(xa,{create:()=>Fr});function Mr(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,i=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(i),o[n*3+1]=r*Math.sin(i),o[n*3+2]=a}return o}function wa(e,t,o,n,a){let i=Mr(o,a),r=o/t,l=new Float32Array(t),s=new Int32Array(t),c=new Float32Array(t);for(let f=0;f<t;f++){let d=(f+.5)*r,x=Math.floor(d),v=d-x;s[f]=x%o,c[f]=v,l[f]=v*v*v*(v*(v*6-15)+10)}let p=0;for(let f=0;f<t;f++){let d=s[f],x=(d+1)%o,v=c[f],h=l[f];for(let m=0;m<t;m++){let b=s[m],z=(b+1)%o,g=c[m],M=l[m],w=(d*o+b)*o,T=(d*o+z)*o,y=(x*o+b)*o,R=(x*o+z)*o;for(let S=0;S<t;S++,p++){let E=s[S],C=(E+1)%o,_=c[S],V=l[S],D;D=(w+E)*3;let k=i[D]*_+i[D+1]*g+i[D+2]*v;D=(w+C)*3;let A=i[D]*(_-1)+i[D+1]*g+i[D+2]*v;D=(T+E)*3;let L=i[D]*_+i[D+1]*(g-1)+i[D+2]*v;D=(T+C)*3;let G=i[D]*(_-1)+i[D+1]*(g-1)+i[D+2]*v;D=(y+E)*3;let N=i[D]*_+i[D+1]*g+i[D+2]*(v-1);D=(y+C)*3;let F=i[D]*(_-1)+i[D+1]*g+i[D+2]*(v-1);D=(R+E)*3;let P=i[D]*_+i[D+1]*(g-1)+i[D+2]*(v-1);D=(R+C)*3;let B=i[D]*(_-1)+i[D+1]*(g-1)+i[D+2]*(v-1),H=k+(A-k)*V,K=L+(G-L)*V,$=N+(F-N)*V,se=P+(B-P)*V,Z=H+(K-H)*M,ne=$+(se-$)*M;e[p]+=(Z+(ne-Z)*h)*n*1.55}}}}var Sr=e=>e<0?0:e>1?1:e;function Tr(e,t,o){let n=o.length,a=0,i=0;for(let s=0;s<n;s++)a+=o[s],i+=o[s]*o[s];let r=a/n,l=.15/Math.sqrt(i/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Sr(.5+(o[s]-r)*l)*255)}function Tn(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,s,c]=i[r];wa(a,t,l,.5,e),wa(a,t,s,.3,e),wa(a,t,c,.2,e),Tr(n,r,a)}return{data:n,size:t}}var ya=`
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
}`;function Rn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Fr(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:i}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,c=()=>{e.envDirty=!0},p=q=>i.define({tab:"Sky",group:"Clouds",...q});p({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:q=>(l.uCloudA.value.z=(q-.5)*2,c())}),p({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:q=>(l.uCloudA.value.w=s*q,c())}),p({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:q=>(l.uCloudB.value.x=1/q,c())}),p({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:q=>l.uCloudB.value.y=q}),p({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:q=>(l.uCloudB.value.z=q,c())}),p({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:q=>(l.uCloudA.value.x=q/1e3,c())}),p({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:q=>(l.uCloudA.value.y=q/1e3,c())}),p({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:q=>(l.uCloudG.value.set(1+5*q,1+Math.min(1,q/.15),0,0),c())}),p({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:q=>(l.uCloudC.value.w=q,c())}),p({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),p({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),p({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=q=>i.define({tab:"Quality",order:20,group:"Clouds",...q});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:q=>e.leveling()||(e.quality.cloudSteps=q)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:q=>e.leveling()||(e.quality.cloudScale=q,D())});let d={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:d[e.quality.cloudCell]||d[2],options:Object.values(d),onChange:q=>e.leveling()||(e.quality.cloudCell=q===d[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:q=>e.leveling()||(e.quality.cloudEvery=q)}),p({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:q=>(l.uCloudE.value.x=q,c())}),p({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:q=>(l.uCloudD.value.w=q,c())}),p({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:q=>(l.uCloudE.value.y=q,c())}),p({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:q=>(l.uCloudE.value.z=q,c())}),p({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:q=>(l.uCloudE.value.w=q,c())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:q=>(l.uCloudB.value.w=q,c())});let x=null;if(r){let q=Tn(e.rng("cloud-noise"),64);x=new t.Data3DTexture(q.data,q.size,q.size,q.size),x.format=t.RGBAFormat,x.type=t.UnsignedByteType,x.minFilter=x.magFilter=t.LinearFilter,x.wrapS=x.wrapT=x.wrapR=t.RepeatWrapping,x.unpackAlignment=1,x.needsUpdate=!0,l.tCloudNoise.value=x}let v=new t.PlaneGeometry(2,2),h=new t.Mesh(v,null);h.frustumCulled=!1;let m=new t.Scene;m.add(h);let b=new t.OrthographicCamera(-1,1,1,-1,0,1),z=(q,he)=>new t.ShaderMaterial({vertexShader:zr,fragmentShader:q,uniforms:he,depthTest:!1,depthWrite:!1}),g={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},M=null,w=null;r&&(M=z(Rr,{...a,...l,...g,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),w=z(Er,{...g,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let T={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},y=0,R=0,S=null,E=null,C=[null,null],_=0,V=!1;function D(){let q=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),he=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(q===y&&he===R)){y=q,R=he;for(let Re of[S,E,C[0],C[1]])Re&&Re.dispose();S=null,E=null,C=[new t.WebGLRenderTarget(q,he,T),new t.WebGLRenderTarget(q,he,T)];for(let Re of C)Re.texture.wrapS=Re.texture.wrapT=t.ClampToEdgeWrapping;V=!1,g.uBufRes.value.set(q,he),k.uniforms.uCloudTex.value.set(q,he,0)}}let k=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:zn,fragmentShader:Dr,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),A=new t.Mesh(v,k);A.frustumCulled=!1,A.renderOrder=1e3,A.name="sky",o.add(A);let L=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:zn,fragmentShader:Lr(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),G=new t.Scene,N=new t.Mesh(v,L);N.frustumCulled=!1,G.add(N);let F=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),P=new t.CubeCamera(.1,10,F),B=new t.PMREMGenerator(n),H=null,K=-10,$=null;function se(){let q=e.pass;e.pass="environment",P.update(n,G),e.pass=q,H=B.fromCubemap(F.texture,H),o.environment=H.texture,e.envDirty=!1,e.envEpoch++,$=a.uTime.value}let Z=Math.PI/180,ne=new t.Matrix4,le=new t.Matrix4,Me=new t.Matrix4,Ve=new t.Matrix4,xe=new t.Vector3,ze=-1,ie=null,be=0,Ge=0,He=0,_e={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let q=0;q<16;q++){let[he,Re]=_e[2][q%4],[$e,lt]=_e[2][q>>2];_e[4].push([2*he+$e,2*Re+lt])}function De(q){let he=a.uWindDir.value,Re=a.uWindSpeed.value/3*q/1e3,$e=i.get("clouds.drift")*Re,lt=i.get("clouds.lowDrift")*Re;l.uCloudC.value.x=he.x*$e,l.uCloudC.value.y=he.y*$e,l.uCloudF.value.x=he.x*lt,l.uCloudF.value.y=he.y*lt,l.uCloudC.value.z=q*.001*i.get("clouds.evolve");let mt=a.uSunDir.value,gt=Math.hypot(mt.x,mt.z)||1;l.uCloudD.value.x=mt.x/gt,l.uCloudD.value.y=mt.z/gt,l.uCloudD.value.z=1/70*(.35+.65*(a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Le(q){let he=q.matrixWorld.elements;g.uCamBasis.value.set(he[0],he[4],he[8],he[1],he[5],he[9],he[2],he[6],he[10]);let Re=q.projectionMatrix.elements;g.uProjInv.value.set(1/Re[0],1/Re[5],Re[8],Re[9]),M.uniforms.uCamPosKm.value.setFromMatrixPosition(q.matrixWorld).multiplyScalar(.001)}function O(q,he){h.material=q,n.setRenderTarget(he),n.render(m,b)}function ee(q,he,Re,$e,lt){let mt;if(q===1)S||(S=new t.WebGLRenderTarget(y,R,T)),mt=S;else{let kt=Math.ceil(y/q);E&&E.width!==kt&&(E.dispose(),E=null),E||(E=new t.WebGLRenderTarget(kt,Math.ceil(R/q),T)),mt=E}let gt=q===1?[0,0]:_e[q][he%(q*q)],no=Rn(he%64+1,2),Ft=Rn(he%64+1,3);M.uniforms.uPixel.value.set(q,gt[0]+no,gt[1]+Ft),M.uniforms.uSeq.value=he*.61803398875%1,M.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),O(M,mt);let wt=C[_],Tt=C[1-_],xt=w.uniforms;xt.tMarch.value=mt.texture,xt.tHistory.value=wt.texture,xt.uMarchRes.value.set(mt.width,mt.height),xt.uPixel.value.set(q,gt[0],gt[1]),xt.uBlend.value.set(Re,$e,lt?1:0),xt.uPrevVP.value.copy(le),O(w,Tt),_=1-_,V=!0,k.uniforms.tClouds.value=Tt.texture,k.uniforms.uCloudTex.value.z=1}function We(){let q=e.camera,he=a.uTime.value;D(),De(he);let Re=Math.round(e.quality.cloudEvery||1);if(Re>1&&!e.isShot&&V&&e.accumEpoch===ze&&ie!==null&&he!==ie&&e.frame%Re!==Re-1)return;Le(q),ne.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k.uniforms.uMainVP.value.copy(ne);let $e=e.accumEpoch!==ze||!V,lt=!Me.equals(q.matrixWorld)||!Ve.equals(q.projectionMatrix)||he!==ie,mt=ie===null?0:he-ie,gt=i.get("clouds.drift")*(a.uWindSpeed.value/3)*mt/1e3;w.uniforms.uTravel.value.set(a.uWindDir.value.x*gt,a.uWindDir.value.y*gt,l.uCloudA.value.x+.72*l.uCloudA.value.y),ze=e.accumEpoch,ie=he,Me.copy(q.matrixWorld),Ve.copy(q.projectionMatrix);let no=n.getRenderTarget();if(e.isShot){if($e||lt){for(let Ft=0;Ft<Cn;Ft++)ee(1,Ft,1/(Ft+1),1,!0);be=Cn}}else if(!$e&&!lt)be<Cr&&(ee(1,be,1/(be+5),1,!0),be++);else{($e||Math.abs(mt)>.5)&&(Ge=0);let Ft=[1,.5,.34,.25,.12,.06][Ge]??0,wt=e.quality.cloudCell===4?4:2,Tt=Math.max(wt===4?.2:.1,1/(1+Math.floor(Ge/(wt*wt))));ee(wt,He,Tt,V?Ft:1,!1),He++,Ge++,be=0}le.copy(ne),n.setRenderTarget(no)}D();for(let q of i.list())q.id.startsWith("clouds.")&&q.onChange&&q.onChange(q.value);return{framesToConverge:1,update(){},prerender(){r?We():De(a.uTime.value);let q=performance.now()/1e3,he=a.uTime.value;if(($===null||(e.isShot?he!==$:Math.abs(he-$)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||q-K>.4)){K=q;let Re=n.getRenderTarget();se(),n.setRenderTarget(Re)}},resize(){D()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",d[e.quality.cloudCell]||d[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),D()},dispose(){o.remove(A),o.environment===H?.texture&&(o.environment=null),v.dispose(),k.dispose(),L.dispose(),M&&M.dispose(),w&&w.dispose(),x&&x.dispose();for(let q of[S,E,C[0],C[1],H])q&&q.dispose();F.dispose(),B.dispose()}}}var ka={};Qt(ka,{create:()=>Ur});function An(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,i=a.dike;function r(C,_){let V=Math.hypot(C,_);if(V>=2700)return .4;let D=n(C,_);if(V<=2200)return D;let k=(V-2200)/500;return D+(.4-D)*k*k*(3-2*k)}let l=.125,s=2*16384/l+1,c=new Map,p=(C,_)=>{let V=_*s+C,D=c.get(V);return D===void 0&&c.set(V,D=r(C*l-16384,_*l-16384)),D},f=C=>2*16384/l/2**C;function d(C,_,V){if(C<3)return!0;let D=f(C),k=D*l,A=_*k-16384,L=V*k-16384,G=Math.max(A,0,-(A+k)),N=Math.max(L,0,-(L+k)),F=Math.hypot(G,N);if(F>=2700)return k>Math.max(512,F*.5);if(k>Math.max(1,F*.2))return!0;let P=L>12;if(k<=Math.max(.25,F*(P?.02:.006)))return!1;if(F<130&&A<3.3&&A+k>-.4&&k>Math.max(.25,F*.03)||A<i.xDitch+1&&A+k>i.xWater-1&&k>Math.max(.5,F*.05))return!0;let B=_*D,H=V*D,K=D/4,$=p(B,H),se=p(B+D,H),Z=p(B,H+D),ne=p(B+D,H+D),le=p(B+D/2,H+D/2),Me=0,Ve=(De,Le)=>Me=Math.max(Me,Math.abs(De-Le)),xe=p(B+D/2,H),ze=p(B+D/2,H+D),ie=p(B,H+D/2),be=p(B+D,H+D/2);Ve(xe,($+se)/2),Ve(ze,(Z+ne)/2),Ve(ie,($+Z)/2),Ve(be,(se+ne)/2),Ve(p(B+K,H+K),($+le)/2),Ve(p(B+3*K,H+K),(se+le)/2),Ve(p(B+K,H+3*K),(Z+le)/2),Ve(p(B+3*K,H+3*K),(ne+le)/2);let Ge=Math.max(.012,F*.001),He=Math.max($,se,Z,ne,le,xe,ze,ie,be);return Math.min($,se,Z,ne,le,xe,ze,ie,be)<.03&&He>-.03&&(Ge=Math.max(.0015,F*8e-4)),He<-.12&&(Ge=Math.max(.12,Ge*10)),P&&(Ge*=4),Me>Ge}let x=(C,_,V)=>(C*262144+_)*262144+V,v=new Map,h=[];(function C(_,V,D){if(_<17&&d(_,V,D)){v.set(x(_,V,D),!1);for(let k=0;k<4;k++)C(_+1,V*2+(k&1),D*2+(k>>1))}else v.set(x(_,V,D),!0),h.push([_,V,D])})(0,0,0);let m=[[-1,0],[1,0],[0,-1],[0,1]],b=h.slice();for(;b.length;){let[C,_,V]=b.pop();if(v.get(x(C,_,V))!==!0)continue;let D=2**C;for(let[k,A]of m){let L=_+k,G=V+A;if(L<0||G<0||L>=D||G>=D)continue;let N=0;for(;C-N>=0&&v.get(x(C-N,L>>N,G>>N))===void 0;)N++;if(N<2)continue;let F=C-N,P=L>>N,B=G>>N;v.set(x(F,P,B),!1);for(let H=0;H<4;H++){let K=[F+1,P*2+(H&1),B*2+(H>>1)];v.set(x(...K),!0),h.push(K),b.push(K)}b.push([C,_,V])}}let z=[],g=[],M=new Map,w=(C,_,V)=>{let D=_*s+C,k=M.get(D);if(k!==void 0)return k;k=z.length/3,M.set(D,k);let A=C*l-16384,L=_*l-16384;z.push(A,p(C,_),L);let G=Math.max(.1,V*.35),N=(r(A+G,L)-r(A-G,L))/(2*G),F=(r(A,L+G)-r(A,L-G))/(2*G),P=Math.hypot(N,1,F);return g.push(-N/P,1/P,-F/P),k},T=e.mirrorNeed,y={mirrored:[],main:[],unmirrored:[]};h.sort((C,_)=>_[0]-C[0]);for(let[C,_,V]of h){if(v.get(x(C,_,V))!==!0)continue;let D=f(C),k=D*l,A=_*D,L=V*D,G=2**C,N=(Z,ne)=>{let le=_+Z,Me=V+ne;return le>=0&&Me>=0&&le<G&&Me<G&&v.get(x(C,le,Me))===!1},F=[w(A,L,k)];N(-1,0)&&F.push(w(A,L+D/2,k)),F.push(w(A,L+D,k)),N(0,1)&&F.push(w(A+D/2,L+D,k)),F.push(w(A+D,L+D,k)),N(1,0)&&F.push(w(A+D,L+D/2,k)),F.push(w(A+D,L,k)),N(0,-1)&&F.push(w(A+D/2,L,k));let P=w(A+D/2,L+D/2,k),B=-1/0;for(let Z of F)B=Math.max(B,z[Z*3+1]);let H=A*l-16384;if(B<-.3)continue;let K=B<-.05||H>=i.xCrestL&&H+k<=i.xCrestR,$=K||k>6||T.point(z[P*3],z[P*3+1]*1+.5,z[P*3+2]);for(let Z=0;Z<F.length&&!$;Z++)$=T.point(z[F[Z]*3],z[F[Z]*3+1]+.5,z[F[Z]*3+2]);let se=y[K?"main":$?"mirrored":"unmirrored"];for(let Z=0;Z<F.length;Z++)se.push(P,F[Z],F[(Z+1)%F.length])}let R=new t.Float32BufferAttribute(z,3),S=new t.Float32BufferAttribute(g,3),E=[];for(let C in y){if(!y[C].length)continue;let _=new t.BufferGeometry;_.setAttribute("position",R),_.setAttribute("normal",S),_.setIndex(new t.Uint32BufferAttribute(y[C],1)),E.push({name:C,geometry:_,mainOnly:C!=="mirrored",triangles:y[C].length/3})}return E}var _t={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Pr=`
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
}`,ba=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function Dn(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:i}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(T,y)=>new a.ShaderMaterial({vertexShader:Pr,fragmentShader:T,uniforms:y,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=[],p=[],f=null,d=null,x="",v=(T,y)=>{r.material=T,i.setRenderTarget(y),i.render(r,l)},h=T=>{let y=i.getContext();return i.setRenderTarget(T),y.checkFramebufferStatus(y.FRAMEBUFFER)===y.FRAMEBUFFER_COMPLETE};for(let T of o)t[`tNR_${T}`]={value:null},t[`uMean_${T}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(_t.x,_t.z,1/_t.w,1/_t.d)},t.uFieldEdge={value:new a.Vector2(1.5/_t.cols,1.5/_t.rows)};let m=s(_r,{tN:{value:null},tR:{value:null}}),b=s(Br,{tA:{value:null}});p.push(m,b);function z(){let T=m;for(let y of o){let R=t[`tNor_${y}`].value,S=t[`tRgh_${y}`].value,{width:E,height:C}=R.image;if(S.image.width!==E||S.image.height!==C)return!1;let _=new a.WebGLRenderTarget(E,C,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:R.anisotropy});if(c.push(_),T.uniforms.tN.value=R,T.uniforms.tR.value=S,v(T,_),!h(_))return!1;t[`tNR_${y}`].value=_.texture}return!0}function g(){let T=i.getContext(),y=b,R=i.extensions.has("EXT_color_buffer_float"),S=new a.WebGLRenderTarget(1,1,{type:R?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});c.push(S);let E=new Float32Array(4);for(let C=0;C<8&&T.getError()!==T.NO_ERROR;C++);for(let C of o){if(y.uniforms.tA.value=t[`tAlb_${C}`].value,v(y,S),!h(S)||(E.fill(-1),T.readPixels(0,0,1,1,T.RGBA,T.FLOAT,E),T.getError()!==T.NO_ERROR))return!1;for(let _=0;_<3;_++)if(!(E[_]>5e-4&&E[_]<=1.0001))return!1;t[`uMean_${C}`].value.set(Math.max(E[0],.01),Math.max(E[1],.01),Math.max(E[2],.01))}return!0}function M(){return d||(d=s(Gr(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(_t.cols,_t.rows)}}),p.push(d)),f||(f=new a.WebGLRenderTarget(_t.cols,_t.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),c.push(f)),v(d,f),h(f)?(t.tGroundFields.value=f.texture,x=String(t.uTexScale.value),!0):!1}let w=T=>{let y=i.getRenderTarget(),R=!1;try{R=T()}catch(S){console.warn("ground: a prepared texture could not be made, keeping the plain way",S)}return i.setRenderTarget(y),R};return{get loaded(){return o.every(T=>ba(t[`tAlb_${T}`].value)&&ba(t[`tNor_${T}`].value)&&ba(t[`tRgh_${T}`].value))},make(){for(let y of c)y.dispose();c.length=0,f=null,t.tGroundFields.value=null;let T=w(()=>z()&&g());for(let y of o)if(!T)t[`tNR_${y}`].value=null;else for(let R of["tNor","tRgh"])t[`${R}_${y}`].value.dispose();if(!T)for(let y of c.splice(0))y.dispose();return{packed:T,fields:w(M)}},refresh(){f&&t.tGroundFields.value&&x!==String(t.uTexScale.value)&&w(M)},dispose(){for(let T of c)T.dispose();for(let T of p)T.dispose();r.geometry.dispose()}}}var $o={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function Ln(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},i=[];for(let d in $o){let x=$o[d],v=(h,m)=>{let b=e.loadTexture(`${d}_${h}.webp`,{srgb:m});return i.push(b),{value:b}};a[`tAlb_${d}`]=v("albedo",!0),a[`tNor_${d}`]=v("normal",!1),a[`tRgh_${d}`]=v("rough",!1),a[`uGain_${d}`]={value:new t.Vector4(...x.target,x.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=d=>{Object.assign(d.uniforms,a),e.addSharedUniforms(d),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
`;function lo(e){let{THREE:t}=e,o=[],n=[],a=[],i=[],r=[],l=new t.Vector3,s=new t.Vector3,c=new t.Matrix3;return{get triangles(){return o.length/9},add(p,f,d,x=0){let v=p.index?p.toNonIndexed():p,h=v.attributes.position,m=v.attributes.normal;c.getNormalMatrix(f);for(let b=0;b<h.count;b++){l.fromBufferAttribute(h,b);let z=typeof d=="function"?d(l.x,l.y,l.z):d;l.applyMatrix4(f),s.fromBufferAttribute(m,b).applyMatrix3(c).normalize(),o.push(l.x,l.y,l.z),n.push(s.x,s.y,s.z),a.push(z[0],z[1],z[2]),i.push(x),r.push(-1)}},vertex(p,f,d,x,v=0){o.push(p[0],p[1],p[2]),n.push(f[0],f[1],f[2]),a.push(d[0],d[1],d[2]),i.push(v),r.push(x)},build(){let p=new t.BufferGeometry;return p.setAttribute("position",new t.Float32BufferAttribute(o,3)),p.setAttribute("normal",new t.Float32BufferAttribute(n,3)),p.setAttribute("color",new t.Float32BufferAttribute(a,3)),p.setAttribute("aGround",new t.Float32BufferAttribute(i,1)),p.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),p}}}function Pn(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:i}=t,r=i(),l=n.yawDeg*Math.PI/180,s=[Math.cos(l),0,-Math.sin(l)],c=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],p=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function d(v,h){let m=(v-a.width/2)/p,b=(a.height/2-h)/p;return[0,1,2].map(z=>r[z]+s[z]*m+c[z]*b)}let x=1249;return{atDistance(v,h){let m=d(v,x),b=Math.hypot(m[0],m[2]);return[f[0]+m[0]/b*h,f[2]+m[2]/b*h]},heightAt(v,h,m){let b=d(v,x-h);return f[1]+b[1]/Math.hypot(b[0],b[2])*m},onGround(v,h){let m=d(v,h);for(let b=5;b<900;b+=.05){let z=f[0]+m[0]*b,g=f[2]+m[2]*b,M=Math.max(0,o(z,g));if(f[1]+m[1]*b<=M)return[z,M,g]}return null},shoreAlong(v,h,m){let b=d(v,x),z=Math.hypot(b[0],b[2]);for(let g=m;g<400;g+=.05){let M=f[0]+b[0]/z*g,w=f[2]+b[2]/z*g;if(o(M,w)>=h)return[M,w,g]}return null}}}var Vr=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function _n(e,t,o){let{THREE:n,groundHeight:a,ground:i}=e,r=e.rng("terrain-landscape"),l=lo(e),s=lo(e),c=new n.Matrix4,p=[.056,.05,.03],f=(F,P=0)=>[p[0]*F*(1+P*.6),p[1]*F*(1+Math.max(-P,0)*1.2),p[2]*F*(1-P*(P>0?.6:1.4))];function d(F,P,B,H,K,$,se,Z=0,ne=l){let le=[];for(let De=-H;De<F+H;De+=H*r.range(.35,.8))le.push([De,H*r.range(.45,.95),r.range(1-K*1.7,1+K*.45)]);let Me=Math.min(.5,K*1.5),Ve=Math.max(4,Math.ceil(F/P)),xe=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],ze=[],ie=0;for(let De=0;De<=Ve;De++){let Le=De/Ve*F,O=$(Le);for(;ie<le.length&&le[ie][0]<Le-H;)ie++;let ee=.92-Me*1.1;for(let Re=ie;Re<le.length&&le[Re][0]<Le+H;Re++){let $e=(Le-le[Re][0])/le[Re][1];$e*$e<1&&(ee=Math.max(ee,le[Re][2]*(1-Me+Me*Math.sqrt(1-$e*$e))))}ee*=.9+.13*i.noise2(Le*.9+se,3.3)+.09*i.noise2(Le*.31+se,9.3);let We=Math.max(0,O.top*ee),q=(i.noise2(Le*.13+se,8.1)-.5)*B*.5,he=.45+1.1*i.noise2(Le*1.3/H+se,1.7);ze.push({c:f(he*(1-.3*Math.max(Z,0)),Z+.35*i.noise2(Le*.05+se,5.5)),pts:xe.map(([Re,$e],lt)=>{let mt=(i.noise2(Le*.4+lt*7.3+se,lt*3.1)-.5)*B*.16*($e>0?1:0),gt=Re*B+q+mt;return[O.x+O.out[0]*gt,$e===0?-.2:.3+We*$e,O.z+O.out[1]*gt,$e]})})}let be=new n.Vector3,Ge=new n.Vector3,He=(De,Le)=>{let O=ze[Math.max(0,De-1)].pts[Le],ee=ze[Math.min(Ve,De+1)].pts[Le],We=ze[De].pts[Math.max(0,Le-1)],q=ze[De].pts[Math.min(xe.length-1,Le+1)];return be.set(ee[0]-O[0],ee[1]-O[1],ee[2]-O[2]),Ge.set(q[0]-We[0],q[1]-We[1],q[2]-We[2]),be.cross(Ge).normalize(),be.toArray()},_e=(De,Le)=>ne.vertex(ze[De].pts[Le],He(De,Le),ze[De].c,ze[De].pts[Le][3]);for(let De=0;De<Ve;De++)for(let Le=0;Le<xe.length-1;Le++)_e(De,Le),_e(De+1,Le),_e(De+1,Le+1),_e(De,Le),_e(De+1,Le+1),_e(De,Le+1)}Vr.forEach((F,P)=>{let B=F.p,H=Math.hypot(...[0,1].map(Z=>t.atDistance(B[B.length-1][0],F.dist)[Z]-t.atDistance(B[0][0],F.dist)[Z])),K=B[0][0],$=B[B.length-1][0],se=Z=>{let ne=1;for(;ne<B.length-1&&B[ne][0]<Z;)ne++;let le=Math.min(1,Math.max(0,(Z-B[ne-1][0])/(B[ne][0]-B[ne-1][0])));return B[ne-1][1]+(B[ne][1]-B[ne-1][1])*le};d(H,F.step||1.3,F.depth,F.crown,F.rough,Z=>{let ne=K+($-K)*Z/H,le=.6*i.noise2(ne*.021+P*9.1,4.4)+.4*i.noise2(ne*.06+P*5.3,8.8),Me=se(ne),Ve=Me+(F.uneven||0)*(Math.max(Me,0)*1.9+2)*(le-.45),xe=F.dist*(1+.04*Math.sin(ne*.011+P)),[ze,ie]=t.atDistance(ne,xe),be=Math.hypot(ze,ie);return{x:ze,z:ie,top:Me===0&&Ve<=0?0:Math.max(0,t.heightAt(ne,Ve,xe)),out:[ze/be,ie/be]}},P*31.7+5,F.warm,P===0?s:l)});let x=62;for(;x<294;){let F=Math.min(r.range(9,26),297-x),P=r.range(650,1700),B=r.range(6,13),H=F*Math.PI*P/180,K=x,$=r.range(0,500);d(H,P*.008,26,r.range(9,18),.35,se=>{let Z=se/H,ne=(K+F*Z)*Math.PI/180,le=P*(1+.12*(i.noise2(Z*3+$,2.2)-.5)),Me=Math.min(1,Z*9,(1-Z)*9);return{x:Math.sin(ne)*le,z:-Math.cos(ne)*le,top:B*Me*(.55+.7*i.noise2(Z*9+$,6.6)),out:[Math.sin(ne),-Math.cos(ne)]}},$),x+=F*r.range(.7,1.15)}let v=[0,1,2,3].map(F=>{let P=new n.IcosahedronGeometry(1,1),B=P.attributes.position,H=new n.Vector3;for(let K=0;K<B.count;K++){H.fromBufferAttribute(B,K);let $=.78+.5*i.noise2(H.x*2.1+F*9+H.y*1.3,H.z*2.1+H.y*1.7+20);B.setXYZ(K,H.x*$,H.y*$,H.z*$),H.normalize(),P.attributes.normal.setXYZ(K,H.x,H.y,H.z)}return P});function h(F,P,B,H,K,$,se=0){c.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(H,K,H*r.range(.8,1.2))),c.setPosition(F,P,B),l.add(v[r.int(0,3)],c,f($*r.range(.8,1.25),se+r.range(0,.4)))}function m(F,P,B,H,K){let $=Math.max(0,a(F,P)),se=Math.sqrt(7/K);for(let Z=0;Z<K;Z++){let ne=r.range(-.45,.45);h(F+ne*H,$+B*r.range(.12,.5+.25*(1-se))*(1.1-Math.abs(ne)),P+r.range(-.35,.35)*H,H*r.range(.12,.28)*se,B*r.range(.26,.5)*se,1.15,-.5)}}{let[F,P]=t.atDistance(2240,640),B=t.heightAt(2240,26,640);h(F,B*.45,P,1.3,B*.5,.8);for(let H=0;H<13;H++){let K=r.range(.12,.95),$=1.7*Math.sin(Math.PI*(.12+.8*K));h(F+r.range(-.8,.8)*$,B*K,P,$*r.range(.35,.65),B*r.range(.05,.1),.8)}}for(let[F,P,B,H]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[K,$]=t.atDistance(F,B);m(K,$,t.heightAt(F,P,B)-a(K,$),H,26)}function b(F,P,B,H=0){let K=F/1965;for(let[$,se,Z]of B){let[ne,le]=t.atDistance($,F*r.range(.98,1.02)),Me=t.heightAt($,se,F),Ve=Z*K;h(ne,Me*.42,le,Ve*.85,Me*.46,P,H);for(let xe=0;xe<9;xe++){let ze=r.range(-1,1);h(ne+ze*Ve*.8,Me*(.84-.42*ze*ze-r.range(0,.12)),le,Ve*r.range(.2,.36),Me*r.range(.12,.17),P,H)}}}b(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),b(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let z=1.9,g=new n.Vector3(0,1,0),M=new n.Vector3,w=new n.Vector3,T=new n.Vector3,y=new n.Quaternion;function R(F,P,B,H=640){let K=H/1965,[$,se]=t.atDistance(F,H),Z=t.heightAt(F,P,H),ne=B*K,le=[-se/H,$/H],Me=Math.round(8+B*1.8);for(let Ve=0;Ve<Me;Ve++){let xe=r.range(-1,1),ze=xe*ne*.9,ie=(Z-.4)*Math.sqrt(1-.75*xe*xe)*r.range(.8,1),be=Math.hypot(ze,ie),Ge=r.range(.3,.72);M.set(le[0]*ze,ie,le[1]*ze).normalize(),c.compose(w.set($+le[0]*ze*Ge,.3+ie*Ge,se+le[1]*ze*Ge),y.setFromUnitVectors(g,M),T.set(.3+.045*be,be*.28,.3+.045*be)),l.add(v[r.int(0,3)],c,f(z*r.range(.85,1.2),1))}}R(1288,23,21),R(1183,6,11),R(1425,7,9),R(1887,23,8);for(let F of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[P,B]=t.atDistance(F,420),H=t.heightAt(F,r.range(19,25),420);for(let K=0;K<4;K++)h(P+r.range(-.12,.12),H*(.45+.15*K),B,.38-.05*K,H*.12,z,1)}b(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),b(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let S=e.CONFIG.MILLS,E=0;for(let F=0;F<900&&E<30;F++){let P=r()<.3,B=-r.range(P?190:420,1100),H=P?r.range(30,420):-r.range(36,140);if(a(H,B)<.3||S.some($=>Math.hypot(H-$.x,B-$.z)<24))continue;let K=r.range(1.4,3);m(H,B,K,K*r.range(1.2,2.4),7),E++}let C=new n.BoxGeometry(1,1,1),_=(()=>{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),P=new n.ExtrudeGeometry(F,{depth:1,bevelEnabled:!1});return P.translate(0,0,-.5),P.rotateY(Math.PI/2),P})(),V=new n.ConeGeometry(.7071,1,4);V.rotateY(Math.PI/4),V.translate(0,.5,0);let D=(F,P,B,H,K,$,se)=>c.makeRotationY(H).scale(new n.Vector3(K,$,se)).setPosition(F,P,B),k=[.1,.066,.052],A=[.055,.062,.066];function L(F,P,B,H,K,$,se=r.range(-.5,.5)){let[Z,ne]=t.atDistance(F,P),le=Math.max(.3,a(Z,ne))-.1,Me=Math.atan2(-Z,-ne)+se;o.add(C,D(Z,le+K/2,ne,Me,B,K,H),k,le),o.add(_,D(Z,le+K,ne,Me,B+.8,$,H+1),A,le),o.add(C,D(Z+Math.cos(Me)*B*.3,le+K+$,ne-Math.sin(Me)*B*.3,Me,.9,1.6,.9),k,le)}L(2768,330,11,5,1.5,1.3,.12),L(2840,330,8.4,5.6,1.6,1.6,.2),L(262,690,11,7,2.1,2.4,.5),L(352,660,8,6,2,1.9,-.2),L(60,640,12,7,2,2.2,-.3),L(-180,700,14,9,2.4,3.2,.3),L(3180,600,13,8,2.3,3,-.3);{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),P=new n.ExtrudeGeometry(F,{depth:1,steps:5,bevelEnabled:!1});P.translate(0,0,-.5);let B=P.attributes.position;for(let Z=0;Z<B.count;Z++)B.setY(Z,B.getY(Z)*(1-.16*(1-4*(B.getZ(Z)+.1)**2)));P.rotateY(Math.PI/2),P.computeVertexNormals();let[H,K]=t.atDistance(1834,166),$=a(H,K)-.1,se=Math.atan2(-H,-K)+1.1;o.add(C,D(H,$+.55,K,se,2.7,1.1,2.3),[.05,.036,.03],$),o.add(P,D(H,$+1,K,se,3.1,1.45,3.1),[.04,.03,.026],$)}for(let[F,P,B]of[[2515,318,8],[2701,300,4.2]]){let[H,K]=t.atDistance(F,P),$=Math.max(.3,a(H,K)),se=Math.atan2(-H,-K);o.add(C,D(H,$+.45,K,se,B,.9,3.2),[.03,.04,.018],$),o.add(_,D(H,$+.9,K,se,B,.4,3.4),[.3,.29,.3],$)}function G(F,P,B,H,K){let[$,se]=t.atDistance(F,P),Z=t.heightAt(F,B,P),ne=Math.atan2(-$,-se)+.35;if(o.add(C,D($,Z*.4,se,ne,H,Z*.8,H),K?k:[.05,.03,.03],.4),o.add(V,D($,Z*.8,se,ne,H*1.04,Z*.2,H*1.04),A,.4),!K)return;let le=H*2.6;o.add(C,D($+Math.cos(ne)*le,Z*.1,se-Math.sin(ne)*le,ne,H*4.2,Z*.2,H*2),k,.4),o.add(_,D($+Math.cos(ne)*le,Z*.2,se-Math.sin(ne)*le,ne,H*4.2,Z*.15,H*2.2),A,.4)}G(1487,700,27,1.3,!1),G(3420,1900,30,4,!0);let N=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return N.name="far trees",N.onBeforeCompile=F=>{e.addSharedUniforms(F),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},N.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:s,treeMaterial:N}}var Wr=[.74,.66,.62],Or=[.21,.185,.155],Yo=[.06,.05,.042];function Bn(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:i}=e,r=e.rng("terrain-props"),l=lo(e),s=lo(e),c=[],p=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),d=new o.Matrix4,x=new o.Matrix4,v=new o.Euler,h=new o.Quaternion,m=(y,R=.18)=>{let S=1+r.range(-R,R);return y.map(E=>E*S)},b=(y,R,S,E,C,_,V,D,k,A,L=0,G=0,N=0)=>{x.compose(new o.Vector3(C,_,V),h.setFromEuler(v.set(L,G,N)),new o.Vector3(D,k,A)).premultiply(d),y.add(R,x,S,E)},z=(y,R,S,E,C=0,_=0)=>d.compose(new o.Vector3(y,R,S),h.setFromEuler(v.set(C,E,_,"YXZ")),new o.Vector3(1,1,1)),g=(y,R)=>Math.atan2(-y,-R);v.order="XYZ";function M(y,R,S,E){let[C,_,V]=t.onGround(y,R);z(C,_-.1,V,g(C,V)+E),v.order="XYZ";let D=S,k=(...A)=>b(s,p,m(Wr,.06),_,...A);for(let A of[-1,.45,1]){let L=A*(D/2-.12);k(L,.21,.2,.07,.46,.07),k(L,.42,-.25,.07,.9,.06,-.16),k(L,.41,0,.05,.06,.5)}for(let A=0;A<4;A++)k(0,.455,.2-A*.13,D,.03,.1);k(0,.41,.26,D,.09,.03),k(0,.84,-.31,D,.11,.03,-.16),c.push({what:"bench",x:C,z:V,radius:D/2+.4})}M(790,1289,2.4,.25),M(1171,1291,3,-.05);{let[,,y]=t.shoreAlong(1313,0,40),[R,S]=t.atDistance(1313,y-.7);z(R,0,S,g(R,S)+.12,0,.02),v.order="XYZ";for(let E=0;E<4;E++)b(l,p,m(Or),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-E*.24,2.5+r.range(-.15,.15),.045,.21);for(let E of[-1,.05,1])for(let C of[-.3,.32])b(l,f,m(Yo),0,E,-.05,C,.05,.5,.05);c.push({what:"jetty",x:R,z:S,radius:1.25})}{let R=i.LAYOUT.path.xCenter-1.25,S=n(R,-188);z(R,S,-188,.05),v.order="XYZ";for(let E of[-1,1])b(s,p,m(Yo),S,E*.6,.66,0,.13,1.35,.13);for(let E=0;E<6;E++)b(s,p,m(Yo),S,0,.26+E*.19,0,1.15,.183,.05);b(s,p,m(Yo),S,0,.72,.05,1.3,.11,.05,0,0,.7),c.push({what:"gate",x:R,z:-188,radius:1.2})}for(let[y,R,S,E]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let C=n(y,R);z(y,C,R,r.range(0,3)),v.order="XYZ",b(s,f,m([.075,.066,.055]),C,0,S/2-.12,0,.055,S,.055,E,0,E*.6),c.push({what:"post",x:y,z:R,radius:.15})}let w=[0,1,2].map(y=>{let R=new o.IcosahedronGeometry(1,0),S=R.attributes.position;for(let E=0;E<S.count;E++){let C=.75+.45*a.noise2(S.getX(E)*3+y*11,S.getZ(E)*3+S.getY(E)*5+9);S.setXYZ(E,S.getX(E)*C,S.getY(E)*C*.65,S.getZ(E)*C)}return R.computeVertexNormals(),R});for(let y=0,R=0;y<420&&R<12e3;R++){let S=6-62*Math.pow(r(),1.4),E=i.LAYOUT.path.xCenter+r.range(-1.35,1.35),C=a.pathMask(E,S);if(r()>.06+3.2*C*(1-C)+.35*C)continue;let _=.01+.045*Math.pow(r(),3.5),V=n(E,S);z(E,V+_*.1,S,r.range(0,6.28)),v.order="XYZ";let D=r.range(.75,1.15);b(s,w[y%3],[.27*D,.21*D,.18*D],V,0,0,0,_,_,_*r.range(.7,1.3)),y++}let T=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return T.name="terrain props",T.onBeforeCompile=y=>{e.addSharedUniforms(y),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},T.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:s,material:T,places:c}}var qr=1500;async function Ur(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.Group;i.name="terrain";let r=(T,y,R,S,{order:E=0,parent:C=i,tall:_=1.8}={})=>{let V=A=>{let L=new t.Mesh(A,R);return L.name=T,L.renderOrder=E,S&&L.layers.set(a.MAIN_ONLY),C.add(L),L},D=vn(t,y,e.eye,qr,{grow:A=>A*_+.5}).map(A=>({mesh:V(A.geometry),block:A.block}));if(D.length===1)return e.culler.add(D[0].mesh,D[0].block),[D[0].mesh];y.boundingSphere||y.computeBoundingSphere();let k=V(y);return e.culler.addSet(k,D),[k,...D.map(A=>A.mesh)]},l=Ln(e),s=[],c=new t.Group;c.name="ground",i.add(c);for(let T of An(e)){let y=r(`ground ${T.name}`,T.geometry,l.material,T.mainOnly,{order:10,parent:c});T.name==="unmirrored"&&s.push(...y)}let p=Pn(e),f=Bn(e,p),d=_n(e,p,f.dry),x=e.mirrorNeed,[v,h]=wn(t,d.trees.build(),(T,y,R,S,E,C,_,V,D)=>x.point(T,y,R)||x.point(S,E,C)||x.point(_,V,D)||x.point((T+S+_)/3,(y+E+V)/3,(R+C+D)/3)||x.point((T+S)/2,(y+E)/2,(R+C)/2)||x.point((S+_)/2,(E+V)/2,(C+D)/2)||x.point((_+T)/2,(V+y)/2,(D+R)/2)),m=[],b=[];if(v&&b.push(...r("far trees",v,d.treeMaterial,!1,{tall:3})),h){let T=r("far trees",h,d.treeMaterial,!0,{tall:3});b.push(...T),m.push(...T)}b.push(...r("right wood",d.wood.build(),d.treeMaterial,!0,{tall:3})),m.push(...s);let z=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(i);let g=l.uniforms,M=(T,y,R)=>n.define({id:`terrain.${T}`,tab:"Terrain",label:y,...R});M("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:T=>g.uPathVis.value=T}),M("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:T=>g.uGroundTint.value.setRGB(...T)}),M("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:T=>g.uTexScale.value=T}),M("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:T=>g.uWetness.value=T});let w=(T,y,R,S)=>M(T,y,{min:0,max:1,step:.01,value:S,onChange:E=>R.value=E});return w("trackPatches","Track: grain gathered into damp and dry patches",g.uTrackPatches,0),w("trackRagged","Track: wandering edges and middle strip",g.uTrackRagged,0),w("bankLip","Far bank waterline: lighter, broken lip",g.uBankLip,0),w("ditchRim","Right ditch: rough near bank hides water",g.uDitchRim,1),M("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:T=>{for(let y of b)y.userData.on=T>.001,y.scale.y=Math.max(T,.001)}}),{group:i,ground:c,places:f.places,groundMaterial:l,update(){if(l.prepare(),x.lean!==z){z=x.lean;for(let T of m)T.layers.set(z?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(i),i.traverse(T=>T.geometry&&T.geometry.dispose()),l.material.dispose(),l.dispose(),d.treeMaterial.dispose(),f.material.dispose();for(let T of l.textures)T.dispose()}}}var za={};Qt(za,{create:()=>ei});var at=Kt(Nt()),Vt=e=>e.isVector3?e:new at.Vector3(e[0],e[1],e[2]),Xo=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,i=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=i*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,i,r){let l=new at.Vector3().subVectors(n,t).cross(new at.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],c=[0,1,2,0,2,3];s.forEach((p,f)=>this.vert(p,l,i[c[f]][0],i[c[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let i=t.map(Vt),r=i.length,l=[],s=[],c=this.rnd()*3,p=this.rnd()*3,f=.86+.14*this.rnd();for(let d=0;d<r;d++){let x=new at.Vector3().subVectors(i[Math.min(r-1,d+1)],i[Math.max(0,d-1)]).normalize(),v=Vt(Array.isArray(n[0])||n[0]?.isVector3?n[d]:n),h=v.clone().addScaledVector(x,-v.dot(x)).normalize(),m=new at.Vector3().crossVectors(x,h),[b,z]=typeof o=="function"?o(d/(r-1)):o,g=(M,w)=>i[d].clone().addScaledVector(h,M*b/2).addScaledVector(m,w*z/2);l.push([g(-1,-1),g(1,-1),g(1,1),g(-1,1)]),d&&(c+=i[d].distanceTo(i[d-1])),s.push([c/this.tile,b/this.tile,z/this.tile])}for(let d=0;d<r-1;d++)for(let x=0;x<4;x++){let v=(x+1)%4,h=s[d][1+x%2],m=p+x*.27;this.quad(l[d][x],l[d][v],l[d+1][v],l[d+1][x],[[m,s[d][0]],[m+h,s[d][0]],[m+h,s[d+1][0]],[m,s[d+1][0]]],f)}if(!a.open){let d=[[0,0],[.1,0],[.1,.1],[0,.1]],x=l[0],v=l[r-1];this.quad(x[3],x[2],x[1],x[0],d,f),this.quad(v[0],v[1],v[2],v[3],d,f)}}box(t,o,n,a,i){let r=Vt(t),[l,s]=i?i.map(Vt):[new at.Vector3(1,0,0),new at.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],l)}pole(t,o,n,a,i=7,r={}){let l=Vt(t),s=Vt(o),c=new at.Vector3().subVectors(s,l),p=c.length();c.normalize();let f=Math.abs(c.y)>.9?new at.Vector3(1,0,0):new at.Vector3(0,1,0);f.addScaledVector(c,-f.dot(c)).normalize();let d=new at.Vector3().crossVectors(c,f),x=this.rnd()*3,v=this.rnd()*3,h=.86+.14*this.rnd(),m=r.segs??1,b=r.bend??0,z=(g,M)=>{let w=M/m,T=g/i*Math.PI*2,y=n+(a-n)*w,R=f.clone().multiplyScalar(Math.cos(T)).addScaledVector(d,Math.sin(T)),S=l.clone().addScaledVector(c,p*w).addScaledVector(R,y);return S.y-=b*4*w*(1-w),[S,R,x+g/i*6.28*n/this.tile,v+p*w/this.tile]};for(let g=0;g<m;g++)for(let M=0;M<i;M++){let w=[z(M,g),z(M+1,g),z(M+1,g+1),z(M,g+1)];for(let T of[0,1,2,0,2,3])this.vert(w[T][0],w[T][1],w[T][2],w[T][3],h)}for(let g=1;g<i-1;g++){for(let M of[0,g+1,g])this.vert(z(M,0)[0],c.clone().negate(),M*.03,0,h);for(let M of[0,g,g+1])this.vert(z(M,m)[0],c,M*.03,0,h)}}grid(t,o,n,{wrap:a=!1,flip:i=!1}={}){let r=[];for(let d=0;d<=o;d++)for(let x=0;x<=t;x++)r.push(n(x,d));let l=(d,x)=>r[x*(t+1)+d],s=r.map(()=>new at.Vector3),c=[],p=new at.Vector3,f=new at.Vector3;for(let d=0;d<o;d++)for(let x=0;x<t;x++){let v=d*(t+1)+x,h=[v,v+1,v+t+2,v+t+1];for(let m of[[h[0],h[1],h[2]],[h[0],h[2],h[3]]]){let b=i?[m[0],m[2],m[1]]:m;p.subVectors(r[b[1]].p,r[b[0]].p),f.subVectors(r[b[2]].p,r[b[0]].p);let z=p.clone().cross(f);if(!(z.lengthSq()<1e-14)){for(let g of b)s[g].add(z);c.push(b)}}}if(a)for(let d=0;d<=o;d++){let x=s[d*(t+1)],v=s[d*(t+1)+t];x.add(v),v.copy(x)}for(let d of s)d.normalize();for(let d of c)for(let x of d)r[x].tint&&(this.tint=r[x].tint),this.sheltered=!!r[x].sheltered,this.vert(r[x].p,s[x],r[x].u,r[x].v,r[x].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,n,a=[0,0,1],i=[1,0,0],r=20,l=6){let s=Vt(t),c=Vt(a),p=Vt(i),f=new at.Vector3().crossVectors(c,p);this.grid(r,l,(d,x)=>{let v=d/r*Math.PI*2,h=x/l*Math.PI*2,m=p.clone().multiplyScalar(Math.cos(v)).addScaledVector(f,Math.sin(v));return{p:s.clone().addScaledVector(m,o+n*Math.cos(h)).addScaledVector(c,n*Math.sin(h)),u:v,v:h}})}get triangles(){return this.pos.length/9}geometry(){let t=new at.BufferGeometry;return t.setAttribute("position",new at.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new at.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new at.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new at.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new at.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var In=Kt(Nt()),{PI:ot,sin:ft,cos:Xe,min:Zo,max:Qo,abs:So,pow:co,round:Vn}=Math,$t=(e,t,o)=>Zo(o,Qo(t,e)),Ue=(e,t,o)=>e+(t-e)*o,Bt=(e,t,o)=>{let n=$t((o-e)/(t-e),0,1);return n*n*(3-2*n)},ye=(e,t,o)=>new In.Vector3(e,t,o);function Ta(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,i]=e[n],[r,l]=e[n+1],s=r-a,c=n?(l-e[n-1][1])/(r-e[n-1][0]):(l-i)/s,p=n+2<o?(e[n+2][1]-i)/(e[n+2][0]-a):(l-i)/s,f=(t-a)/s,d=f*f,x=d*f;return(2*x-3*d+1)*i+(x-2*d+f)*s*c+(-2*x+3*d)*l+(x-d)*s*p}}var vt=2.2,Kr=Ta([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function Wn(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:i=1,drop:r=0,droop:l=0}={}){let s=e.hub-2.24,c=f=>t*Kr(Ue(2.2,11.65,(f-vt)/(s-vt)));return{k:t,top:s,R:c,profile:f=>Ue($r(f),.96*co(Qo(0,1-co(f,n)),.5),o*Bt(0,.2,f)),capW:t*a,capH:i,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:f=>c(f)*Xe(ot/8)}}function On(e,t,o){let n=e-Vn(e/(ot/4))*(ot/4),a=t*Xe(ot/8)/Xe(n),i=t*(1-o),r=$t(.5+(i-a)/(2*.022*t),0,1);return Ue(i,a,r)-.022*t*r*(1-r)}function qn(e,t,o,{cols:n=12,rows:a=40,off:i=[0,0],tip:r=[0,0],relief:l=1}){let s=n*8,c=(v,h,m)=>{let b=$t((m-vt)/(t.top-vt),0,1);return ye(i[0]+r[0]*b+ft(v)*h,m,i[1]+r[1]*b+Xe(v)*h)},{top:p,R:f}=t,d=[[.62,vt+.3],[.5,vt+.06],[.3,vt-.03],[.12,vt-.02],[.02,vt+.06]],x=a+d.length;return e.grid(s,x,(v,h)=>{let m=v/s*ot*2,b=v%s/s,z,g=0;if(h<d.length)g=d[h][0],z=d[h][1];else{let k=(h-d.length)/a;z=Ue(vt+.16,p,k)}let M=b*8,w=o(M*2.2+3,z*.7)-.5,T=o(M*9,z*2.6+40)-.5,y=h<d.length?(o(M*14,90)-.5)*.18*l:0,R=On(m,f(Qo(z,vt)),.012)-g+(w*.13+T*.05)*l,S=Ue(.55,1,Bt(0,1.5,p-z)),E=h<d.length-1?.55:Ue(.85,1,Bt(0,.5,z-vt)),C=.78+.45*(o(M*6+7,z*.22)-.5)+.6*(o(M*1.3,z*.35+20)-.5),_=o(M*.9+60,z*.22+5)-.5,V=[1+.7*_,1,1+1.1*_],D=.5*(o(M*1.7+11,z*.45)-.5);return{p:c(m,R,z+y),u:v/s*14+D,v:z/2,k:Zo(1.1,C)*S*E,tint:V,sheltered:h<d.length}},{wrap:!0}),c}function Un(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,i=[-.6,0,.5,1.3,vt+.32];e.grid(a,i.length-1,(r,l)=>{let s=r/a*ot*2,c=i[l],p=s-Vn(s/(ot/4))*(ot/4),f=t.k*Ue(5.42,5.25,$t(c/vt,0,1))*Xe(ot/8)/Xe(p);return{p:ye(o[0]+ft(s)*f,c,o[1]+Xe(s)*f),u:r/a*16,v:c/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function Kn(e,t,{off:o=[0,0],front:n=0}){let i=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,s)=>{let c=l/48*ot*2,p=On(c,r[s]*t.k*1.01,.04);return{p:ye(o[0]+ft(c)*p,i[s],o[1]+Xe(c)*p),u:l/48*14,v:i[s]/1.5,k:[.6,1,.9,.55][s]*Ue(1,.3,Bt(.9,.975,Xe(c-n+.12))),sheltered:!0}},{wrap:!0})}function bo(e,t,o){let n=t*ot/180,a=ye(ft(n),0,Xe(n)),i=ye(Xe(n),0,-ft(n));return{N:a,X:i,at(r,l,s=0,c=null){let p=(c??(l<vt?e.k*Ue(5.42,5.25,l/vt)*Xe(ot/8):e.apothem(l)))+s;return ye(o[0],l,o[1]).addScaledVector(a,p).addScaledVector(i,r)}}}var Ca=[.7,.68,.61],Ma=[.12,.09,.06],jr=[.035,.034,.036];function ko(e,t,o,n,a,i,r){let l=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),c=Qo(l.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,p=(x,v,h=0)=>o.at(x,v,h,c),f=ye(0,1,0);t.color=[.055,.044,.035],t.beam([p(n,a-r/2-.1,-.3),p(n,a+r/2+.1,-.3)],[i+.2,.62],o.X),e.color=jr,e.beam([p(n,a-r/2,.012),p(n,a+r/2,.012)],[i,.03],o.X),e.color=Ma;let d=.065;for(let x of[-1,1])e.beam([p(n+x*i/2,a-r/2,.03),p(n+x*i/2,a+r/2,.03)],[d,.06],o.X);e.beam([p(n-i/2-.03,a+r/2,.03),p(n+i/2+.03,a+r/2,.03)],[d,.06],f),e.beam([p(n-i/2-.1,a-r/2-.03,.06),p(n+i/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([p(n,a-r/2,.03),p(n,a+r/2,.03)],[.035,.035],o.X),e.beam([p(n-i/2,a,.03),p(n+i/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([p(n,a-r*.4,.05),p(n,a-r*.05,.05)],[i*.42,.02],o.X),t.beam([p(n+i/2+.28,a-r/2,.03),p(n+i/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([p(n-i/2-.22,a+r/2+.17,.06),p(n+i/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function jn(e,t,o,n,a,i){let r=ye(0,1,0);e.detail=t.detail=o.detail=.45;let l=(g,M,w,T)=>{let y=n.k*5.4*Xe(ot/8)+.03,R=(E,C,_=0)=>g.at(E,C,_,y);t.color=[.06,.047,.037];let S=5;for(let E=0;E<S;E++){let C=M-T/2+(E+.5)*T/S;t.beam([R(C,.28,0),R(C,.28+w,0)],[T/S-.015,.06+.012*(E%2)],g.X)}for(let E of[.65,.28+w-.4])t.beam([R(M-T/2,E,.05),R(M+T/2,E,.05)],[.13,.05],r);e.color=Ma;for(let E of[-1,1])e.beam([R(M+E*(T/2+.05),.1,.03),R(M+E*(T/2+.05),.33+w,.03)],[.1,.12],g.X);e.beam([R(M-T/2-.12,.35+w,.03),R(M+T/2+.12,.35+w,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let E=0;E<7;E++)o.beam([R(M-T/2-.45,.22,.14+E*.2),R(M+T/2+.45,.22,.14+E*.2)],[.18,.05],g.N);for(let E of[-1,0,1])o.beam([R(M+E*(T/2+.2),.1,.05),R(M+E*(T/2+.2),.1,1.4)],[.12,.16],g.X);o.beam([R(M-T/2-.2,.08,1.62),R(M+T/2+.2,.08,1.62)],[.3,.07],g.N)},s=bo(n,45,a);l(s,1.3,1.85,1),l(bo(n,225,a),0,1.85,1.1),ko(e,t,s,.12,3.95,.62,.68),ko(e,t,s,0,6.75,.55,.6),ko(e,t,bo(n,180,a),.1,5.2,.55,.62),ko(e,t,bo(n,270,a),0,4.4,.6,.66),ko(e,t,bo(n,225,a),0,5.6,.6,.66),e.detail=.6;let c=.52,p=g=>[s.at(g,0,1,n.k*5.42*Xe(ot/8)),s.at(g,3.95,.12)],[f,d]=p(-.4),[x,v]=p(.4);for(let[g,M,w]of[[0,c,[.5,.48,.42]],[c,1,Ma]]){e.color=w;for(let[T,y]of[[f,d],[x,v]])e.beam([T.clone().lerp(y,g),T.clone().lerp(y,M)],[.06,.1],s.X);for(let T=1;T<14;T++){let y=T/14;y>g&&y<=M&&e.pole(f.clone().lerp(d,y),x.clone().lerp(v,y),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:h,r:m}=i,b=(g,M,w)=>ye(0,M,0).addScaledVector(m,g).addScaledVector(h,w);e.detail=.75,e.color=[.6,.57,.5],e.pole(b(-5.5,.2,3.5),b(-4.7,3.75,3.15),.075,.06,7),e.pole(b(-5.65,1.75,3.45),b(-5,1.1,3.4),.04,.04,6);let z=-4.35;for(let g of[4.9,5.5])e.beam([b(z,-.2,g),b(z,.5,g)],[.2,.14],m);e.beam([b(z-.35,.5,5.2),b(z+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([b(-4,.3,5.3),b(-3.2,1.45,5.2)],[.42,.3],h),e.color=Ca,e.beam([b(-3.2,1.45,5.2),b(-2.95,2,5.2)],[.3,.24],h)}function $n(e,t,o,n,a){t.detail=e.detail=.7;let i=[];for(let r=0;r<9;r++){let l=ot*.5+ot*(r+.5)/9;i.push([Xe(l-ot/2+ot/2)*9.6,-ft(l-ot/2)*9.6])}i.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of i){let s=ye(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,l),c=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,c-.5,s.z],[s.x,c+.2,s.z],.13,.12,8),e.color=Ca,e.pole([s.x,c+.2,s.z],[s.x,c+.36,s.z],.128,.11,8)}}function Yn(e,t,o,n){let{n:a,r:i}=t,{rnd:r}=e,l=(d,x,v)=>{let h=ye(0,0,0).addScaledVector(i,d).addScaledVector(a,v);return h.y=o(h.x,h.z)+x,h},s=ye(0,1,0);e.detail=.4;let c=n*3.6,p=n*7.8;e.color=[.06,.045,.035],e.beam([l(c,1.1,2.6),l(p,.55,2.6)],d=>[Ue(3,1.7,d),2.4],s),e.color=[.075,.05,.036],e.beam([l(c-n*.3,2.75,2.6),l((c+p)/2,1.95,2.6),l(p+n*.35,1.35,2.7)],[2.9,.16],a);for(let d=0;d<6;d++){let x=-n*(5.1+d*.45);e.color=[.1,.07,.05].map(v=>v*r.range(.7,1.2)),e.beam([l(x,-.2,3.2),l(x+r.range(-.1,.1),r.range(.7,1.5)*(1-d*.09),3.2)],[.5,.9],i)}e.color=[.13,.1,.075];let f=null;for(let d=0;d<13;d++){let x=-11+d*1.85+r.range(-.3,.3),v=r.range(.95,1.35),h=6.6+r.range(-.25,.25);if(e.beam([l(x,-.3,h),l(x+r.range(-.12,.12),v,h)],[.14,.12],i),f&&r()<.8)for(let m of[.45,.85])e.beam([l(f[0],m,f[1]),l(x,m+r.range(-.12,.08),h)],[.09,.05],s);f=[x,h]}}var $r=Ta([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),pt=3.05,Gn=(e,t)=>e-.62*t*t*Bt(0,pt,e),Sa=-5.45;function Mo(e,t){let o=$t((-t-1)/4.45,0,1),n=co(1-co(o,6),.5),a=e.capW*Ue(3.42,3.16,Bt(-1,pt,t))*n,i=Ta([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*i*co(1-co(o,7),.62)}}function Xn(e,t,o,n,a,{slices:i=40,across:r=40,dx:l=0,relief:s=1,hero:c=!0}){let p=n.eave,f=M=>p-n.droop*M,d=(M,w,T=0)=>{let{w:y,h:R}=Mo(n,M),S=1-So(w),E=S<=0?0:.5-.5*Xe(ot*S),C=n.profile(E)*y*(w<0?-1:1);return ye(l+C*(1-T/3),f(M)+E*R*(1-T/4),Gn(M,E))},x=M=>{let w=1-M/i;return Ue(pt,Sa,w*(1.6-.6*w))};e.detail=0;let v=[];for(let M=0;M<=i;M++)v.push(x(M));v[0]=Sa+.001,e.grid(r,i,(M,w)=>{let T=M/r*2-1,y=d(v[w],T),R=v[w],S=$t((y.y-p)/3.9,0,1),E=(a(y.z*1.1+5,T*4+50)-.5)*.14+(a(y.z*4+9,T*11+70)-.5)*.05,C=ye(l,p+1.2,$t(y.z,-3,1.5)),_=y.clone().sub(C).normalize();y.addScaledVector(_,E*s),(M===0||M===r)&&(y.y+=(a(y.z*5,33)-.5)*.12*s);let V=.84+.3*(a(y.z*3+2,T*1.5+8)-.5)+.25*(a(y.z*.8,T*2+15)-.5),D=R>-3?R/2:-1.5-(ot/2-Math.atan2(So(y.x-l)+1e-4,-(R+3)))*1.6;return{p:y,u:D,v:S*2.4,k:Zo(1,V)*Ue(.8,1,Bt(0,.12,S))}},{flip:!0}),e.grid(r,2,(M,w)=>{let T=M/r*2-1,y=d(pt,T,w===0?0:.32);return y.z+=[0,.03,-.45][w],{p:y,u:T*3,v:w*.15,k:[.9,.7,.5][w],sheltered:!0}},{flip:!0}),e.grid(1,i,(M,w)=>{let{w:T}=Mo(n,v[w]);return{p:ye(l+(M?1:-1)*T*.985,f(v[w])+.03,v[w]),u:M,v:v[w]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let h=c?13:5,m=Mo(n,pt).w*.95,b=Mo(n,pt).h,z=M=>{let w=0,T=1,y=So(M)/(Mo(n,pt).w*.965);for(let R=0;R<18;R++){let S=(w+T)/2;n.profile(S)>y?w=S:T=S}return w*b*.985};for(let M=0;M<h;M++){let w=Ue(-m,m,M/h),T=Ue(-m,m,(M+1)/h),y=pt-.34+(c?.03*(M%2):0),R=.8+.2*a(M*3.3,4);t.color=[.066*R,.051*R,.039*R];let S=f(pt)-.12-.12*Bt(m,m*.6,So(w+T)/2),E=ye(l+w,S,y),C=ye(l+T,S,y),_=A=>Gn(pt,A/b)-pt,V=ye(l+T,f(pt)+z(T),y+_(z(T))),D=ye(l+w,f(pt)+z(w),y+_(z(w))),k=M*.37;if(t.quad(E,C,V,D,[[k,0],[k+.13,0],[k+.13,(V.y-S)/2],[k,(D.y-S)/2]]),c){let A=ye(0,0,-.04);t.quad(C,C.clone().add(A),V.clone().add(A),V,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(E.clone().add(A),E,D,D.clone().add(A),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let g=(M,w,T,y,R,S)=>{o.color=S;let E=14,C=ye(l+M,w,pt+.32),_=ye(0,0,1),V=D=>{let k=D/E*ot*2,A=.62-.38*Xe(k)*R;return ye(C.x+Xe(k)*T,w+ft(k)*y*A+.12*Xe(k)*R,C.z)};for(let D=0;D<E;D++)for(let k of[C,V(D),V(D+1)])o.vert(k,_,0,0)};t.color=[.05,.04,.032],t.detail=c?.3:.4,t.beam([ye(l-m*.72,p+.22,pt+.2),ye(l,p+.24,pt+.24),ye(l+m*.72,p+.22,pt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,c&&(g(-.62,p+.22,.72,.36,-1,[.6,.55,.52]),g(1.3,p+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([ye(l-m*.84,p+.02,pt+.3),ye(l+m*.84,p+.02,pt+.3)],[.06,.03],[0,1,0]))}function Zn(e,t,o,{dx:n=0,layout:a={},hero:i=!0,sides:r=7,fat:l=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},c=o.eave,p=[.22,.18,.14],f=(g,M,w)=>g.clone().addScaledVector(M.clone().sub(g).normalize(),-w);e.color=p,e.detail=.15;let d=ye(n,.55,s.foot),x=o.hub-1.12;e.beam([ye(n-s.spruit,x,s.spruitZ),ye(n,x,s.spruitZ),ye(n+s.spruit,x,s.spruitZ)],g=>{let M=1-So(g-.5);return[.34*l*(.4+.6*M),.36*l*(.4+.6*M)]},[0,0,1]);let v=c+.3;e.beam([ye(n-s.short,v,s.shortZ),ye(n+s.short,v,s.shortZ)],[.28*l,.28*l],[0,0,1]);let h=ye(n,c+.75,Sa+1);e.shade=(g,M)=>Ue(.62,1,Bt(0,1.4,c+.2-M)),e.pole(d.clone().add(ye(0,-.1,-.12)),h,.24*l,.17*l,r+1,{segs:i?4:1}),e.shade=null;for(let g of[-1,1]){e.detail=.2;let M=ye(n+g*(s.spruit-.3),x,s.spruitZ-.2),w=d.clone().add(ye(g*.22,.05,.1));e.pole(w,f(M,w,.5),.135*l,.115*l,r,{segs:i?4:1,bend:.1}),e.detail=.35;let T=ye(n+g*(s.short-.25),v,s.shortZ-.18),y=d.clone().lerp(h,.09).add(ye(g*.2,0,0));e.pole(y,f(T,y,.45),.105*l,.09*l,r,{segs:i?3:1,bend:.05})}if(!i&&!a.wheel)return;e.detail=i?.55:.5;let m=ye(n,1.35,s.foot-.35),b=.42,z=i?16:8;e.pole(m.clone().add(ye(-.55,0,0)),m.clone().add(ye(.75,0,0)),.13,.11,8),e.ring(m.clone().add(ye(b,0,0)),.78,.055,[1,0,0],[0,1,0],z,i?6:4);for(let g=0;g<8;g++){let M=g*ot/4+.2,w=ye(0,Xe(M),ft(M));e.pole(m.clone().add(ye(b,0,0)),m.clone().add(ye(b,0,0)).addScaledVector(w,1.08),.035,.03,5)}for(let g of[-.42,.18])e.beam([ye(n+g,.05,s.foot+.1),ye(n+g,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([ye(n-.7,.12,s.foot-.1),ye(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Qn(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var Yr=[.055,.043,.034],Hn=[.05,.04,.032],Nn=[.19,.125,.09];function Jn(e,t,o,n,a){let{bars:i,bar:r,lath:l,segs:s,r0:c=2.05,lead:p,board:f,slim:d=[1,1,1,1],edge:x,twist:v,hero:h,mid:m,rnd:b}=a,z=w=>$t((w-c)/(n-c),0,1),g=w=>Ue(...f,z(w)),M=w=>Ue(...x,z(w));for(let w=0;w<4;w++){let T=L=>Ue(...p,z(L))*d[w],y=w*ot/2,R=w%2?-.2:.2,S=(L,G,N)=>{let F=Ue(...v,z(G))*ot/180,P=G<c?F*Bt(1,c,G):F,B=L*Xe(P)+N*ft(P),H=-L*ft(P)+N*Xe(P)+R;return ye(B*Xe(y)-G*ft(y),B*ft(y)+G*Xe(y),H)},E=L=>S(1,L,0).sub(S(0,L,0)),C=(L,G,N,F,P)=>Array.from({length:P+1},(B,H)=>S(L(Ue(N,F,H/P)),Ue(N,F,H/P),G)),_=(L,G,N)=>Array.from({length:N+1},(F,P)=>E(Ue(L,G,P/N))),V=ye(-ft(y),Xe(y),0);e.detail=0,e.color=Yr;let D=ye(Xe(y),ft(y),0);e.beam([0,.5,1].map(L=>ye(-ft(y)*L*n,Xe(y)*L*n,R)),L=>[Ue(.46,.24,L),Ue(.36,.17,L)],D);let k=h?3:1,A=1.85;for(let L=0;L<k;L++){let G=H=>Ue(T(H),g(H),(L+.5)/k),N=H=>(g(H)-T(H))/k+(h?.02:0),F=.8+.4*b();e.color=Hn.map(H=>H*F);let P=A+(h?b()*.12:0),B=n+(h?(b()-.5)*.12:0);e.beam(C(G,.215-.022*L,P,B,s),H=>[N(Ue(P,B,H)),.045],_(P,B,s))}if(h){let L=b()*6,G=s*2;e.color=Hn.map(N=>N*1.1),e.beam(C(N=>g(N)-.03+.035*ft(N*1.7+L),.2,A+.5,n-.35,G),N=>[.17+.05*ft(N*23+L),.12],_(A+.5,n-.35,G))}e.color=Nn;for(let L=i?1:3;L<=3;L++){e.detail=L===3?.05:.35;let G=c-.05+(h?(L===3?.6:0)+b()*.35:0),N=b()*6,F=h?.045:0,P=l*(h?.85+.4*b():1);e.beam(C(B=>Ue(g(B),M(B),L/3)+F*ft(B*.9+N),-.05,G,n+.02,s),[P,P*.6],_(G,n,s))}for(let L=0;L<i;L++){let G=L===0||L===i-1,N=h&&!G?b():1,F=Ue(c+.05,n-.04,L/(i-1))+(h&&!G?(b()-.5)*.15:0);e.detail=.2+.75*(L*7%i/i);let P=r*(h?.65+.7*b():1),B=h?(b()-.5)*.11:0,H=M(F)+(h?.02+b()*.07:.02)-(h&&L<2?(2-L)*.35:0);N<.05&&(H=Ue(g(F),H,.66));let K=N>.05&&N<.12?.14*(b()<.5?-1:1):0,$=Ue(g(F),H,.5),se=K?[S(0,F,0),S($,F+K,0),S(H,F+B,0)]:[S(0,F,0),S(H,F+B,0)];if(e.beam(se,[P,P*.62],V),N>.12&&N<.17&&e.beam([S(g(F),F+.11,.03),S(Ue(g(F),H,.4+.5*b()),F+.15,.03)],[P,P*.6],V),m&&b()<.3){let Z=Ue(g(F),M(F),b()*.6);e.beam([S(Z,F,.03),S(Zo(M(F),Z+.5+.8*b()),F,.03)],[r*1.7,r*.6],V)}}o&&(o.color=Nn,o.grid(1,s,(L,G)=>{let N=Ue(c,n,G/s);return{p:S(L?M(N):g(N),N,-.02),u:L,v:G,k:1}})),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([V.clone().multiplyScalar(1.72).setZ(R),V.clone().multiplyScalar(1.8).setZ(R)],[.465,.37],D),t.color=[.4,.35,.29],t.pole(S(T(6)+.02,6,.27),S(g(2.6),2.6,.29),.018,.018,4))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([ye(0,0,-.55),ye(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,h?12:6),t){t.detail=.25,t.color=Ca,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let w=0;w<4;w++){let T=w*ot/2+.6;t.pole([Xe(T)*.02,ft(T)*.02,.49],[Xe(T+.5)*.17,ft(T+.5)*.17,.49],.04,.03,5)}}}var Jo=Math.PI/180,es={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,veil:.1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},veil:.19,sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},veil:.26,sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},veil:.24,sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},ts=[.195,.135,.107],Xr=[.115,.078,.055],Zr=[.2,.12,.085],Qr=[.76,.4,.12],os=[.15,.75,1],as=[1,.2,.05],Jr=.13;async function ei(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:i}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,s=[],c=ai(e),p=n.CAMERA.position;for(let h of n.MILLS){let m=n.millFrame(h),b=e.rng(`windmill-${h.id}`),z=es[h.id]??es.mill3,g=h.detail==="hero",M=h.detail==="mid",w=Wn(h,z.k,z.cap),T={value:1},y={value:new t.Vector2},R={},S={value:new t.Vector3(0,0,h.radius)},E={body:os.map(ie=>ie*(z.air??0)),cap:os.map((ie,be)=>.2*ie*(z.air??0)+.3*as[be]*(z.bleed??0)),yard:[0,0,0],sails:as.map(ie=>ie*(z.bleed??0))},C=(ie,be)=>{var Ge;return R[Ge=`${ie}-${be}`]??(R[Ge]=ni(e,ie,be,g?c[be]:null,{uDetail:T,uHaze:y,uSag:S,uAir:{value:new t.Vector3(...E[ie])}},z.veil))},_={body:{},yard:{},cap:{},sails:{}},V=(ie,be)=>{var He;let Ge=g||be==="veil"?be:"plain";return(He=_[ie])[Ge]??(He[Ge]=new Xo(b))},D=(ie,be,Ge,He)=>{let _e=V(ie,be);return _e.detail=0,_e.shade=null,_e.tile=He??1.5,_e.color=Ge,_e},k=new t.Vector3(p[0]-h.x,0,p[2]-h.z).normalize(),A=new t.Vector3(k.z,0,-k.x),L=g?-.18:0,G=g?-.2:0,N=[A.x*L,A.z*L],F=[A.x*G,A.z*G],P=g?{cols:14,rows:44,relief:1}:M?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};qn(D("body","thatch",ts,2),w,l,{...P,off:N,tip:F}),Un(D("body","brick",Zr,2),w,{off:N,cols:g?4:2}),Kn(D("body","paint",Qr),w,{off:[N[0]+F[0],N[1]+F[1]],front:(h.yawDeg-z.turn)*Jo});let B={n:k,r:A},H=(ie,be)=>e.groundHeight(h.x+ie,h.z+be)-h.ground;if(g){let ie=V("body","paint"),be=V("body","wood_weathered");jn(ie,V("body","wood_tarred"),be,w,N,B),$n(ie,be,w,B,H)}else Yn(D("yard","wood_weathered"),B,H,z.clutter);let K=g?{slices:44,across:44,relief:1}:M?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},$=L+G;Xn(D("cap","thatch",g?Xr:ts,2),V("cap","wood_tarred"),V("cap","paint"),w,l,{...K,dx:$,hero:g}),Zn(V("cap","wood_weathered"),V("cap","wood_tarred"),w,{dx:L,layout:z.tail,hero:g,sides:g?8:M?6:4,fat:g?1.15:M?1:1.15}),(g||M)&&Qn(V("cap","paint"),w,$);let se=g?{bars:32,bar:.064,lath:.07,segs:10}:M?{bars:34,bar:.05,lath:.07,segs:5}:{bars:0,lath:.05,segs:3};Jn(V("sails","wood_weathered"),g||M?V("sails","paint"):null,z.veil?V("sails","veil"):null,h.radius,{...se,...z.sail,hero:g,mid:M,rnd:b});let Z=new t.Group;Z.name=h.id;let ne=new t.Group;ne.rotation.y=z.turn*Jo;let le=new t.Group,Me=new t.Group;Me.position.set(0,h.hub,n.MILL_HUB_OFFSET),Me.rotation.x=-m.tilt;let Ve=new t.Group;Me.add(Ve),le.add(Me),Z.add(ne,le),r.add(Z);let xe=0,ze=0;for(let[ie,be]of[["body",ne],["yard",Z],["cap",le],["sails",Ve]])for(let Ge in _[ie]){let He=_[ie][Ge];if(!He.pos.length)continue;g&&c[Ge]&&(He.col=He.col.map((De,Le)=>De/oi[Ge][Le%3]));let _e=new t.Mesh(He.geometry(),C(ie,Ge));_e.name=`${h.id}-${ie}-${Ge}`,be.add(_e),xe+=He.triangles,ze++}s.push({m:h,f:m,root:Z,cap:le,sails:Ve,mats:R,uDetail:T,uHaze:y,uSag:S,haze:z.haze,triangles:xe,calls:ze,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let f=!1,d=()=>{let h=a.get("mills.select");return h==="All"?s:[s[Number(h.slice(5))-1]]},x=(h,m)=>b=>{if(!f)for(let z of d())z.set[h]=b,m?.(z,b)},v=(h,m,b,z,g)=>a.define({id:`mills.${h}`,tab:"Windmills",label:m,...z,onChange:x(b,g)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((h,m)=>`Mill ${m+1}`)],onChange(){let h=d()[0].set;f=!0;for(let[m,b]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${m}`)&&a.set(`mills.${m}`,h[b]);f=!1}}),v("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),v("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),v("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),v("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(h,m)=>{for(let b in h.mats)h.mats[b].color.setScalar(m*ns)}),v("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(h,m)=>{h.uDetail.value=m;for(let b in h.mats)h.mats[b].normalMap&&h.mats[b].normalScale.setScalar(m)}),{group:r,rotors:s.map(h=>h.sails),stats:s.map(({m:h,triangles:m,calls:b})=>({id:h.id,triangles:m,calls:b})),update(h,m){let b=i.uWindSpeed.value/n.WIND.speed,z=i.uGroundScale.value;for(let g of s){g.uHaze.value.set(i.uHaze.value.x*g.haze,i.uHaze.value.y);let M=g.m.rpm*2*Math.PI/60*g.set.speed*b;g.spin=e.isShot?M*m:(g.spin+M*h)%(2*Math.PI),g.sails.rotation.z=(g.m.bladeDeg+g.set.angle)*Jo+g.spin;let w=4*Jr/g.m.radius**2;g.uSag.value.x=-Math.sin(g.sails.rotation.z)*w,g.uSag.value.y=-Math.cos(g.sails.rotation.z)*w,g.cap.rotation.y=g.f.yaw+g.set.turn*Jo,g.root.position.set(g.m.x,g.m.ground*z,g.m.z)}},dispose(){o.remove(r),r.traverse(h=>h.geometry?.dispose());for(let h of s)for(let m in h.mats)h.mats[m].dispose();for(let h in c)for(let m of Object.values(c[h]))m.dispose()}}}var ti=["thatch","brick","wood_tarred","wood_weathered"],oi={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function ai(e){let t={};for(let o of ti)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var ns=.5;function ni(e,t,o,n,a,i){let r={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,veil:.92}[o],l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n?1:r,metalness:0,...n??{}});(o==="thatch"||o==="plain"||o==="veil")&&(l.side=e.THREE.DoubleSide),o==="veil"&&(l.transparent=!0,l.opacity=i,l.depthWrite=!1),l.color.setScalar(ns),l.name=`mill-${o}`;let s=o==="brick",c=(o==="thatch"||o==="plain"||s)&&t!=="sails";return l.onBeforeCompile=p=>{Object.assign(p.uniforms,a),e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${c}-${s}-${o.startsWith("wood")}-${o==="veil"}`,l}var Ia={};Qt(Ia,{create:()=>fi});var ho=Kt(Nt()),Q=(e=0,t=0,o=0)=>new ho.Vector3(e,t,o),rs=Q(0,1,0),Ct=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,i=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),i,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let c=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-c:c),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],i=Q();for(let r=0;r<t.length;r++){i.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(i.y)>.95?Q(1,0,0):Q().crossVectors(i,rs).normalize(),s=Q().crossVectors(i,l).normalize();l.crossVectors(s,i);let c=[];for(let p=0;p<3;p++){let f=p/3*Math.PI*2,d=Q().addScaledVector(l,Math.cos(f)).addScaledVector(s,Math.sin(f));c.push(this.vert(t[r],d.clone().multiplyScalar(o[r]),d,{...n,ref:Math.max(o[0],1e-4)}))}a.push(c)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let s=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][s]),this.tri(a[r][s],a[r+1][l],a[r+1][s])}}strip(t,o,n){let a=null;for(let i=0;i<t.length;i++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},l=n.fray?i/(t.length-1):0,s=[this.vert(t[i],Q(-o[i],0,0),Q(0,0,1),r,void 0,-1,l),this.vert(t[i],Q(o[i],0,0),Q(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,i,r){let l=[];for(let s=0;s<=n;s++){let c=r.low+(Math.PI/2-r.low)*s/n,p=[],f=s===n?1:o;for(let d=0;d<f;d++){let x=(d+s*.5)/o*Math.PI*2,[v,h]=a(x,c),m=Q(t.x+Math.cos(x)*Math.cos(c)*v,t.y+Math.sin(c)*h,t.z+Math.sin(x)*Math.cos(c)*v),b=Q(Math.cos(x)*Math.cos(c)/v,Math.max(0,Math.sin(c))/h,Math.sin(x)*Math.cos(c)/v).normalize();p.push(this.vert(m,Q(),b,{...r,ref:1,color:i(m)},void 0,r.soft?1-s/n:0))}l.push(p)}for(let s=0;s<n;s++)for(let c=0;c<o;c++){let p=(c+1)%o,f=l[s+1];this.tri(l[s][c],f[c%f.length],l[s][p]),f.length>1&&this.tri(l[s][p],f[c],f[p])}}blade(t,o,n,a,i=si){let r=t.length,l=null,s=Q(),c=p=>a.fade?p<1-a.fade?Ra*p/(1-a.fade):Ra+(1-Ra)*(p-1+a.fade)/a.fade:0;for(let p=0;p<r;p++){let f=p/(r-1);s.copy(t[Math.min(p+1,r-1)]).sub(t[Math.max(p-1,0)]).normalize();let d=Q().copy(n).addScaledVector(s,-n.dot(s)).normalize(),x=a.normal||Q().crossVectors(d,s).normalize(),v=(a.flutter||0)*f*f,h={...a,ref:o};if(p===r-1){let m=this.vert(t[p],Q(),x,h,v,0,1);this.tri(l[0],l[1],m)}else{let m=o*i(f),b=[this.vert(t[p],d.clone().multiplyScalar(-m),x,h,v,-1,c(f)),this.vert(t[p],d.clone().multiplyScalar(m),x,h,v,1,c(f))];l&&(this.tri(l[0],l[1],b[0]),this.tri(b[0],l[1],b[1])),l=b}}}leaf(t,o,n,a,i,r){let l=Q().copy(t).addScaledVector(o,a*.42),s=Q().copy(t).addScaledVector(o,a);s.y-=a*.12;let c=Q().copy(n).addScaledVector(o,-n.dot(o)).normalize(),p=r.normal||Q().crossVectors(c,o).normalize(),f={...r,ref:i},d=this.vert(t,Q(),p,f,0),x=this.vert(l,c.clone().multiplyScalar(i),p,f,(r.flutter||0)*.5),v=this.vert(l,c.clone().multiplyScalar(-i),p,f,(r.flutter||0)*.5),h=this.vert(s,Q(),p,f,r.flutter||0);this.tri(d,x,v),this.tri(v,x,h)}build(){let t=new ho.BufferGeometry,o=(n,a,i)=>t.setAttribute(n,new ho.Float32BufferAttribute(a,i));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Ra=.76;function si(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Ze=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Pe=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ea=[.27,.185,.128],uo=[.235,.175,.13],Wt=[.175,.1,.066],ea=[.225,.15,.1],Co=[.21,.125,.085],ri=[.08,.155,.032],Aa=[.105,.165,.04],Da=[.2,.145,.062],To=[.08,.118,.03],eo=[.2,.15,.056],Gt=[.27,.155,.078],La=[.125,.16,.06],Fa=[.3,.135,.055];var ii=[.085,.066,.046],ss=[.056,.08,.024],to=[.09,.158,.033],is=[.2,.15,.04],Lt=e=>Math.min(1,Math.max(0,e)),zo=.55;function Pa(e,t,o,n,a,i,r=0,l=1){let s=t()*Math.PI*2,c=t(),p=(c<.6?t.range(0,.18):c<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);c>=.85&&(a*=t.range(.5,.75));let f=a*l*(c<.6?t.range(.05,.08):c<.85?t.range(.07,.1):t.range(.035,.06)),d=c<.6?[.35,.9,1,.3]:[.35,1,.85,.35],x=d.map((v,h)=>{let m=h/(d.length-1);return o.clone().addScaledVector(n,a*m*(1-.3*p*m)).add(Q(Math.cos(s)*a*p*.6*m*m,-a*p*.55*m*m,Math.sin(s)*a*p*.6*m*m))});e.strip(x,d.map(v=>f*v),{...i,soft:.8,fray:l===1,refWidth:f})}function ls(e,t,o,n,a,i){let r=t()*Math.PI*2,l=t.range(.3,1.9),s=t.range(.4,2.2),c=[0,.5,1].map(p=>Q(o.x+Math.cos(r)*n*(.62*p+.1*p*p),o.y+n*.55*(l*p-s*p*p),o.z+Math.sin(r)*n*(.62*p+.1*p*p)));e.blade(c,a,Q(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...i,soft:zo})}function li(e,t,{x:o=0,z:n=0,H:a=1.8,detail:i=0,plume:r=!0,broken:l=0,leafy:s=1,plumeSize:c=1,open:p,radius:f=[.0032,.0085],glow:d=1,droop:x=0,blur:v=0,tone:h=null,foot:m=null,upright:b=!1,plumeWide:z=1,plumeGlow:g=d}){let M=t(),w=b?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),T=t.range(-Math.PI,Math.PI),y=Math.pow(t(),4)*.2,R=T+t.gauss()*.9,S=h?Pe(h,Wt,t()*(m?.2:.5)):Pe(Pe(Ea,uo,t()),Wt,Math.pow(t(),1.5)*.9),E=Ze(S,t.range(.68,1.12)),C=m&&Ze(m,t.range(.7,1.15)),_=m?P=>Pe(C,E,Lt((P.y/a-.45)/.5)):E,V=P=>Q(o+a*(w*P*Math.cos(T)+y*P*P*Math.cos(R)),a*P*(1-.5*(w+y)**2),n+a*(w*P*Math.sin(T)+y*P*P*Math.sin(R))),D=[4,3,2][i],k=[Q(o,-.35,n)];for(let P=1;P<=D;P++)k.push(V(P/D));let A=t.range(...f),L=k[k.length-1].clone(),G=V(1).sub(V(.92)).normalize();if(l){let P=V(l),B=t.range(-Math.PI,Math.PI),H=t.range(-.9,.35),K=Q(Math.cos(B),H,Math.sin(B)).normalize(),$=a*(1-l)*.95;k.length=0,k.push(Q(o,-.35,n),V(l*.5),P,P.clone().addScaledVector(K,$*.55),P.clone().addScaledVector(K,$).add(Q(0,-$*.1,0))),L=k[k.length-1].clone(),G=K}let N=k.map((P,B)=>A*(1-.25*(B/(k.length-1))));e.strip(k,N,{color:_,thin:.45*d,phase:M,open:p,soft:zo,blur:v});let F=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][i]*s);for(let P=0;P<F;P++){let B=.25+.68*(P+t())/Math.max(1,F);if(l&&B>l)break;ls(e,t,V(B),t.range(.18,.45)*(1.1-.35*B),A*t.range(.9,1.6),{color:Ze(Pe(Ea,S,h?.9:.6),t.range(.65,1.1)),thin:.8*d,flutter:1,phase:M,open:p,blur:v})}r&&Pa(e,t,L,G,t.range(.09,.22)*(a/1.8)*c,{color:Ze(Pe(Co,S,t.range(.2,.7)),t.range(.7,1)),thin:.5*g,flutter:.5,phase:M,open:p,blur:v},x,z)}var Ro=.18;function _a(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:i=.8,brokenChance:r=.06,leafy:l=1,plumeSize:s=1,vary:c=.16,open:p,radius:f,glow:d,droop:x,blur:v,tone:h,foot:m,upright:b,plumeWide:z,plumeGlow:g}){let M=new Ct(Ro,a);for(let w=0;w<t;w++){let T=e()*Math.PI*2,y=t===1?0:Math.sqrt(e())*o,R=a*(1+e.gauss()*c*.7-(e()<.2?e()*.25:0)),S=e()<r?e.range(.4,.82):0;li(M,e,{x:Math.cos(T)*y,z:Math.sin(T)*y,H:Math.max(a*.45,Math.min(a*1.3,R)),detail:n,plume:e()<i,broken:S,leafy:l,plumeSize:s,open:p,radius:f,glow:d,droop:x,blur:v,tone:h,foot:m,upright:b,plumeWide:z,plumeGlow:g})}return M.build()}function Eo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:i=.14,plumeChance:r=.8,plumeSize:l=1,leafy:s=1,tone:c=ea,glow:p=.7,uneven:f=1,radius:d=[.004,.0075],fill:x=3,blur:v=0}){let h=new Ct(Ro,n),m=Pe(c,Co,.5);for(let b=0;b<x;b++){let z=e()*Math.PI*2,g=Math.sqrt(e())*o,M=n*e.range(.6,1),w=e()*Math.PI*2,T=e.gauss()*i*1.5,y=Ze(Pe(m,uo,e()*.3),.9+f*e.range(-.15,.15)),R=Ze(Pe(y,Wt,.6),.6),S=[0,.5,1].map(E=>Q(Math.cos(z)*g+Math.cos(w)*T*M*E,E?M*E:-.35,Math.sin(z)*g+Math.sin(w)*T*M*E));h.blade(S,e.range(.03,.055),Q(Math.cos(w+1.57),0,Math.sin(w+1.57)),{color:E=>Pe(R,y,Lt(E.y/M)),thin:E=>.1+.5*p*Lt(E.y/M)**2,flutter:.3,phase:e(),normal:Q(Math.cos(z)*.5,.7,Math.sin(z)*.5).normalize(),soft:.8},()=>1)}for(let b=0;b<t;b++){let z=e()*Math.PI*2,g=Math.sqrt(e())*o,M=Math.cos(z)*g,w=Math.sin(z)*g,T=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),y=Math.abs(e.gauss())*i+(e()<.12?e.range(1,3)*i:0),R=e()*Math.PI*2,S=Math.pow(e(),3)*e.range(-.6,1.2)*i,E=R+e.gauss()*1.2,C=G=>Q(M+T*(y*G*Math.cos(R)+S*G*G*Math.cos(E)),T*G*(1-.4*G*(y+Math.abs(S))**2),w+T*(y*G*Math.sin(R)+S*G*G*Math.sin(E))),_=Ze(Pe(c,e()<.25?Wt:uo,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),V=Ze(Pe(_,Wt,.6),.55),D=G=>Pe(V,_,Lt(G.y/T)),k=e(),A=e.range(...d);h.strip([Q(M,-.35,w),C(.5),C(1)],[A,A*.85,A*.6],{color:D,thin:G=>.1+.4*p*Lt(G.y/T)**2,phase:k,soft:zo,blur:v});let L=Math.round(e.range(0,2.4)*s);for(let G=0;G<L;G++)ls(h,e,C(e.range(.4,.92)),e.range(.2,.45),A*e.range(1.1,2),{color:Ze(_,e.range(.7,1.05)),thin:.8*p,flutter:1,phase:k,blur:v});e()<r&&Pa(h,e,C(1),C(1).sub(C(.85)).normalize(),e.range(.1,.22)*l,{color:Ze(Pe(Co,_,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*p,flutter:.6,phase:k,blur:v})}return h.build()}function fo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:i=3,vary:r=.2,fan:l=.13,tone:s=ea,glow:c=.7,uneven:p=1,foot:f=.8,tips:d=0,blur:x=0}){let v=new Ct(Ro,a),h=m=>m<.55?.65+m*.65:1-(m-.55)*1.5;for(let m=0;m<t;m++){let b=e()*Math.PI*2,z=Math.sqrt(e())*o,g=Math.cos(b)*z,M=Math.sin(b)*z,w=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),T=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),y=e()*Math.PI*2,R=G=>Q(g+Math.cos(y)*T*w*G*(.5+.5*G),w*G,M+Math.sin(y)*T*w*G*(.5+.5*G)),S=[Q(g,-.35,M)];for(let G=1;G<=i;G++)S.push(R(G/i));let E=Ze(Pe(s,e()<.25?Wt:uo,e()*.7),1+p*e.range(-.15,.2)),C=Ze(Pe(E,Wt,.5),f),_=G=>Pe(C,E,Lt(G.y/w)),V=G=>.12+c*Math.max(0,G.y/w)**2,D=e(),k=e()*Math.PI,A=Q(Math.cos(k),0,Math.sin(k)),L=Q(g/o,.7,M/o).normalize();v.blade(S,n*e.range(.45,1.3),A,{color:_,thin:V,flutter:.3,phase:D,normal:L,soft:.7,blur:x},h)}for(let m=0;m<d;m++){let b=e()*Math.PI*2,z=Math.sqrt(e())*o,g=a*e.range(.1,.2),M=Q(Math.cos(b)*z,a*e.range(.78,1.04)-g*.4,Math.sin(b)*z);Pa(v,e,M,Q(e.gauss()*.12,1,e.gauss()*.12).normalize(),g,{color:Ze(Pe(s,Co,.6),e.range(.75,1)),thin:.5*c,flutter:.5,phase:e(),blur:Math.max(x,.15)},.2)}return v.build()}function cs(e,{strands:t,spread:o,width:n,H:a=1.8,fan:i=.2,tone:r=ea,glow:l=.3,foot:s=.65,fade:c=.45}){let p=new Ct(Ro,a),f=Pe(r,Pe(Wt,uo,.75),.35),d=Ze(Pe(f,Wt,.5),s),x=Q(0,.8,.6);for(let v=0;v<t;v++){let h=e()*Math.PI*2,m=Math.sqrt(e())*o,b=Math.cos(h)*m,z=Math.sin(h)*m,g=a*e.range(.5,1.1),M=e.gauss()*i,w=E=>Q(b+M*g*E,g*E,z),T=e.range(.88,1.12),y=E=>Ze(Pe(d,f,Lt(E.y/a)),T),R=E=>.12+l*Lt(E.y/a)**2,S=e.gauss()*.35;p.blade([Q(b,-.35,z),w(.4),w(.8),w(1)],n*e.range(.6,1.4),Q(Math.cos(S),0,Math.sin(S)),{color:y,thin:R,flutter:.3,phase:e(),normal:x,blur:.3,fade:c},()=>1)}return p.build()}function Ba(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:i=.75,size:r=1}){let l=new Ct(Ro,n);for(let s=0;s<t;s++){let c=e()*Math.PI*2,p=Math.sqrt(e())*o,f=Q(Math.cos(c)*p,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(c)*p),d=e.range(.09,.2)*r,x=d*e.range(.22,.38),v=e()*Math.PI*2,h=e.range(.25,1.3),m=Q(Math.cos(v)*Math.sin(h),Math.cos(h),Math.sin(v)*Math.sin(h)),b=[0,.5,1].map(g=>f.clone().addScaledVector(m,d*g).add(Q(0,-d*.25*h*g*g,0))),z=Ze(Pe(Co,e()<.5?ea:uo,e.range(.1,.8)),e.range(.5,1.3));l.strip(b,[x*.6,x,x*.45],{color:z,thin:.5*i,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:x})}return l.build()}function Ao(e,{blades:t,spread:o,H:n,halfWidth:a,segs:i=2,flex:r=.05,dry:l=.15,arch:s=.6,glow:c=.45,blur:p=0}){let f=new Ct(r,n);for(let d=0;d<t;d++){let x=e()*Math.PI*2,v=Math.sqrt(e())*o,h=x+e.gauss()*.7,m=n*e.range(.45,1.05),b=m*s*e.range(.15,1.1),z=[];for(let w=0;w<=i;w++){let T=w/i;z.push(Q(Math.cos(x)*v+Math.cos(h)*b*T*T,m*(T*1.12-.12*T*T-b/m*.22*T*T)-(w===0?.06:0),Math.sin(x)*v+Math.sin(h)*b*T*T))}let g=e()<l?Pe(Da,Aa,e()*.7):Pe(ri,Aa,e()*.7),M=Q(-Math.sin(h),e.range(-.3,.3),Math.cos(h)).applyAxisAngle(rs,e.gauss()*.6);f.blade(z,a*e.range(.7,1.25),M,{color:Ze(g,e.range(.75,1.2)),thin:c,flutter:.35,phase:e()*.35,soft:zo,blur:p})}return f.build()}function Ga(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:i=.07,comb:r=.6,tall:l=.1,sides:s=6,flex:c=.09,tipGlow:p=1,floor:f=1,dry:d=0,blur:x=0,rim:v=0,green:h=1}){let m=new Ct(c,i+n),b=[to[0]*.85,to[1]*.85*h,to[2]*.85],z=Ze(b,f),g=[e()*6.283,e()*6.283],M=w=>[t*(1+.16*Math.sin(2*w+g[0])+.1*Math.sin(3*w+g[1])),i];m.dome(Q(),s,1,M,()=>z,{low:-.5,thin:0,phase:0,open:-1,soft:v});for(let w=0;w<o;w++){let T=e()*Math.PI*2,y=Math.sqrt(e())*t,R=Q(Math.cos(T)*y,i*.5*(1-(y/t)**2),Math.sin(T)*y),S=e()<l,E=n*(S?e.range(1.2,1.9):e.range(.5,1.15)),C=e.gauss()*1.2,_=S?e.range(.1,.4):r*e.range(.5,1.3),V=[0,.5,1].map(A=>Q(R.x+Math.cos(C)*E*_*A,R.y+E*(A-.45*_*A*A),R.z+Math.sin(C)*E*_*A)),D=e()<d?Ze(Pe(Da,to,e.range(.4,.75)),.85):Ze(b,e.range(.7,1.3)*(S?1.06:1)),k=Pe(D,is,e.range(.2,.6)*p);m.blade(V,a*e.range(.7,1.3),Q(-Math.sin(C),e.range(-.3,.3),Math.cos(C)),{color:A=>Pe(D,k,Lt((A.y-R.y)/(E*.8))**2),thin:S?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:x})}return m.build()}function us(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:i,sides:r=6,dry:l=.08,flex:s=.12}){let c=o+a*.7,p=new Ct(s,c),f=v=>-(.3+.7*Lt(v.y/c)),d=[e()*6.283,e()*6.283],x=v=>[t*(1+.22*Math.sin(2*v+d[0])+.14*Math.sin(3*v+d[1])),o];p.dome(Q(),r,2,x,()=>Ze(to,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let v=0;v<n;v++){let h=e()*Math.PI*2,m=Math.sqrt(e()),b=Q(Math.cos(h)*m*t*.9,o*.7*(1-m*m),Math.sin(h)*m*t*.9),z=h+e.gauss()*.9,g=a*e.range(.4,1.25),M=.25+.75*m*e(),w=[0,.5,1].map(R=>Q(b.x+Math.cos(z)*g*M*R,b.y+g*(R-.5*M*R*R),b.z+Math.sin(z)*g*M*R)),T=Ze(e()<l?Ze(Pe(Da,to,e.range(.3,.7)),.8):Pe(to,Aa,e()*.3),e.range(.6,1.3)),y=Pe(T,is,e.range(.2,.6));p.blade(w,i*e.range(.7,1.4),Q(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:R=>Pe(T,y,Lt((R.y-b.y)/(g*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return p.build()}var ci={scrub:{core:To,blade:[To,Pe(To,eo,.6)],dry:Pe(eo,Gt,.5)},murky:{core:Pe(To,Gt,.3),blade:[Pe(To,Gt,.25),Pe(eo,Gt,.45)],dry:Pe(eo,Gt,.6)},withered:{core:Ze(Gt,.55),blade:[Pe(eo,Gt,.6),Gt],dry:Ea}},ui=.35;function Do(e,{R:t,H:o,blades:n,sides:a,rings:i,halfWidth:r,segs:l,bladeLength:s,dry:c=.06,flex:p=.05,upright:f=0,tones:d="scrub",glow:x=.5}){let v=ci[d],h=new Ct(p,o+s*(.6+.4*f)),m=[e()*6.283,e()*6.283],b=g=>[t*(1+.16*Math.sin(2*g+m[0])+.1*Math.sin(3*g+m[1])),o];h.dome(Q(),a,i,b,g=>Ze(v.core,(.5+.3*Math.max(0,g.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let z=.75*(1-.7*f);for(let g=0;g<n;g++){let M=e()*Math.PI*2,w=Math.asin(Math.pow(e(),.8)),T=Q(Math.cos(M)*Math.cos(w),Math.sin(w)+ui,Math.sin(M)*Math.cos(w)).normalize(),y=Q(Math.cos(M)*Math.cos(w)*t*.9,Math.sin(w)*o*.8,Math.sin(M)*Math.cos(w)*t*.9),R=M+e.gauss()*.8,S=s*e.range(.45,1.2),E=e.range(.35,.95)+.5*f,C=[];for(let V=0;V<=l;V++){let D=V/l;C.push(Q(y.x+Math.cos(R)*S*z*D,y.y+S*(E*D-.55*(1-.7*f)*D*D),y.z+Math.sin(R)*S*z*D))}let _=e()<c?Pe(v.dry,v.blade[1],e()*.6):Pe(v.blade[0],v.blade[1],e());h.blade(C,r*e.range(.7,1.3),Q(-Math.sin(R),e.range(-.3,.3),Math.cos(R)),{color:Ze(_,e.range(.92,1.08)),thin:V=>.2+x*Math.max(0,V.y/h.height),flutter:.35,phase:e()*.3,normal:T,soft:zo})}return h.build()}function hs(e,{H:t,R:o,body:n,stems:a,leaves:i,whips:r,leafSize:l=.12,detail:s=0,tree:c=!1,brown:p=0}){let f=new Ct(.08,t),d=[],x=(k,A,L,G)=>d.push({p:k,d:A,size:L,young:G}),v=k=>{let A=Math.min(1,Math.hypot(k.x,k.z)/o),L=Math.min(1,Math.max(0,k.y/(t*n)));return Math.min(1,.6+.3*L*L+.1*A+(k.y>t*n?.35:0))},h=[];for(let k=0;k<7;k++)h.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let m=k=>{let A=0,L=0,G=0;for(let[N,F,P]of h){let B=Math.exp(5*(Math.cos(k-N)-1));A+=F*B,L+=P*B,G+=B}return[A/G,L/G]},b=[0,1,2,3].map(()=>e()*6.283),z=k=>.5+.28*Math.sin(k.x*4.4/o+b[0])*Math.sin(k.y*6/t+b[1])+.22*Math.sin(k.z*7/o+b[2]+k.y*1.9);function g(k,A,L,G,N,F,P=.13){let B=N===0?5:N===1?3:2,H=[k.clone()],K=A.clone(),$=k.clone();for(let ne=0;ne<B;ne++)K.add(Q(e.gauss()*P,F*e.range(.4,1.2),e.gauss()*P)).normalize(),$.addScaledVector(K,L/B),H.push($.clone());let se=H.map((ne,le)=>G*(1-.72*(le/B))),Z={color:Ze(ii,e.range(.8,1.2)),thin:0,phase:.1,open:v};return N===0&&s===0?f.tube(H,se,Z):f.strip(H,se,Z),H}let M=(k,A)=>{let L=Math.min(.9999,A)*(k.length-1),G=Math.floor(L);return k[G].clone().lerp(k[G+1],L-G)},w=(k,A)=>{let L=Math.min(k.length-2,Math.floor(A*(k.length-1)));return k[L+1].clone().sub(k[L]).normalize()},T=(k,A,L,G,N)=>{for(let F=0;F<A;F++){let P=L+(1-L)*e(),B=w(k,P).multiplyScalar(.6).add(Q(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();x(M(k,P),B,G*e.range(.65,1.3),N)}},y=[];if(c){let k=g(Q(0,-.2,0),Q(.05,1,.03),t*.8,.075,0,.1);for(let A=0;A<a;A++){let L=.22+.76*((A+e()*.6)/a),G=A*2.4+e.gauss()*.3,N=(.5+.55*Math.sin(Math.PI*Math.min(1,L*1.05)))*(1+.4*Math.cos(G-2.6));y.push(g(M(k,L),Q(Math.cos(G),.75,Math.sin(G)).normalize(),o*N*e.range(.85,1.2),.024,1,.13))}}else for(let k=0;k<a;k++){let A=k/a*6.283+e.gauss()*.4,L=e.range(.15,.85),[G,N]=m(A),F=Q(Math.cos(A)*Math.sin(L),Math.cos(L),Math.sin(A)*Math.sin(L)),P=Math.min(t*n*N/Math.max(.35,Math.cos(L)),o*G/Math.max(.2,Math.sin(L)))*e.range(.85,1.05);y.push(g(Q(Math.cos(A)*.2,-.2,Math.sin(A)*.2),F,P,e.range(.018,.034),0,.05))}let R=[];for(let k of y){let A=c?5:s===0?6:3;for(let L=0;L<A;L++){let G=.3+.7*((L+e())/A),N=e()*6.283,F=w(k,G).add(Q(Math.cos(N),.35,Math.sin(N)).multiplyScalar(.8)).normalize(),P=g(M(k,G),F,(c?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);R.push(P)}}let S=[];for(let k=0;k<r;k++){let A=e()*6.283,[L,G]=m(A),N=Math.sqrt(e()),F=Q(Math.cos(A)*N*o*L*.9,t*n*G*Math.sqrt(1-.8*N*N)*.8,Math.sin(A)*N*o*L*.9),P=(t-F.y)*(1-.45*N*N)*(.35+.65*G)*(.15+.85*Math.pow(e(),1.5)),B=.15+.45*N,H=g(F,Q(Math.cos(A)*B+e.gauss()*.22,1,Math.sin(A)*B+e.gauss()*.22).normalize(),Math.max(.3,P),.007,1,.05,.3);S.push(H);let K=e.int(1,3);for(let $=0;$<K;$++){let se=g(M(H,e.range(.2,.8)),Q(e.gauss()*.8,.8,e.gauss()*.8).normalize(),P*e.range(.22,.5),.004,2,.12,.3);S.push(se),e()<.5&&S.push(g(M(se,e.range(.3,.8)),Q(e.gauss()*.8,.7,e.gauss()*.8).normalize(),P*e.range(.1,.25),.003,2,.12,.3))}}let E=Math.round(i*(c?0:s===0?.5:.2)),C=Math.round(i*(c?.4:.1));for(let k=0;k<C/5;k++)T(e.pick(R),5,c?.4:.25,l,!1);if(S.length)for(let k=0;k<E;k++){let A=M(e.pick(S),Math.min(.99,.2+.8*Math.sqrt(e())));x(A.add(Q(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),Q(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(c)for(let k=0;k<i*.6;k++){let A=Q(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));x(Q(A.x*o*.95,t*.64+A.y*t*.34,A.z*o*.95),Q(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let _=c?Q(0,t*.52,0):Q(0,.1,0),V=i-d.length;for(let k=0;k<V&&!c;k++){let A=e()*6.283,[L,G]=m(A),N=Math.asin(Math.pow(e(),.8)),F=.78+.3*e()+.05*e.gauss(),P=t*n*G,B=Q(_.x+Math.cos(A)*Math.cos(N)*o*L*F,_.y+Math.sin(N)*P*F,_.z+Math.sin(A)*Math.cos(N)*o*L*F);x(B,Q(Math.cos(A)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(A)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!c){let k=A=>{let[L,G]=m(A),N=s===0?e.range(.76,.9):e.range(.62,.72);return[o*L*N,t*n*G*N]};f.dome(_,s===0?14:10,s===0?5:3,k,()=>Ze(Pe(ss,eo,p*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:A=>v(A)*.85})}let D=f.index.length;for(let k=d.length-1;k>0;k--){let A=Math.floor(e()*(k+1));[d[k],d[A]]=[d[A],d[k]]}for(let k of d){let A=v(k.p),G=Q((k.p.x-_.x)/o,(k.p.y-_.y)/(t*n*(c?.4:1)),(k.p.z-_.z)/o).normalize().add(Q(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(c?.4:.2)).normalize(),N=z(k.p);f.leaf(k.p,k.d,Q(e.gauss(),e.gauss(),e.gauss()),k.size,k.size*e.range(.26,.42),{normal:G,color:Ze(Pe(ss,eo,c?.3+.3*N:Math.min(1,p+N*N*.22)),e.range(.93,1.07)*(.9+.2*N)),thin:c?.6:.04+.22*Math.min(1,Math.max(0,(k.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:A})}return{geometry:f.build(),branchIndexCount:D}}var Ha=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function ds(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),i=r(!0);return{material:a,sprite:i,uniforms:o,clumpUniforms:n};function r(l){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=l?"plant clumps":"plants",l&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=c=>{e.addSharedUniforms(c),Object.assign(c.uniforms,o),l&&Object.assign(c.uniforms,n);let p=(x,v,h)=>{if(!x.includes(v))throw new Error(`plant material: shader part not found: ${v}`);return x.replace(v,h)},f=c.vertexShader;f=p(f,"#include <common>",`#include <common>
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
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),c.fragmentShader=d},s.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",s}}var zt=128;function Na(e,t,o,n=0){let a=t.attributes.position,i=t.attributes.aSide,r=t.index.array,l=a.count,s=new Int32Array(l);for(let h=0;h<l;h++)s[h]=h;let c=h=>{for(;s[h]!==h;)s[h]=s[s[h]],h=s[h];return h};for(let h=0;h<r.length;h+=3){let m=c(r[h]);s[c(r[h+1])]=m,s[c(r[h+2])]=m}let p=new Float32Array(i.array),f=new Float32Array(a.array),d=new Uint8Array(l);for(let h=0;h<l;h++)Math.abs(p[h*3])+Math.abs(p[h*3+1])+Math.abs(p[h*3+2])>1e-9&&(d[c(h)]=1);let x=new Uint8Array(l);for(let h=n;h<r.length;h++)x[r[h]]=1;for(let h=0;h<l;h++)if(x[h])if(d[c(h)])for(let m=0;m<3;m++)f[h*3+m]+=(o-1)*p[h*3+m],p[h*3+m]*=o;else n||(f[h*3]*=o,f[h*3+2]*=o);let v=vo(e,t);return v.setAttribute("position",new e.BufferAttribute(f,3)),v.setAttribute("aSide",new e.BufferAttribute(p,3)),v.computeBoundingSphere(),v.computeBoundingBox(),v}function fs(e,t,o,n,a,i){let r=[],l=[Array.from(e)];for(;l.length;){let s=l.pop(),c=1/0,p=-1/0,f=1/0,d=-1/0;for(let m of s)c=Math.min(c,t[m]),p=Math.max(p,t[m]),f=Math.min(f,o[m]),d=Math.max(d,o[m]);let x=(f+d)/2,v=(p-c)/a(x),h=(d-f)/i(x);if(s.length>1&&(s.length>1.5*n(x)||v>1||h>1)){let m=v>=h?t:o;s.sort((z,g)=>m[z]-m[g]||z-g);let b=s.length>>1;l.push(s.slice(0,b),s.slice(b))}else r.push(s)}return r}function ps(e,t,o,n){let{xs:a,ys:i,zs:r,sizes:l}=t,s=o.length,c=0,p=0,f=0,d=0,x=0;for(let L of o)c+=a[L]/s,p+=r[L]/s,f+=i[L]/s,d+=l[L*2]/s,x+=l[L*2+1]/s;let v=Math.hypot(c-e.x,p-e.z)||1,h=(c-e.x)/v,m=(p-e.z)/v,b=-m,z=h,g=1/0,M=-1/0,w=1/0,T=-1/0,y=0,R=0,S=0,E=0;for(let L of o){let G=(a[L]-c)*b+(r[L]-p)*z,N=(a[L]-e.x)*h+(r[L]-e.z)*m;g=Math.min(g,G),M=Math.max(M,G),w=Math.min(w,N),T=Math.max(T,N),y+=G*G,R+=G*(i[L]-f),S+=(N-v)*(N-v),E+=(N-v)*(i[L]-f)}let C=(L,G)=>Math.max(-G,Math.min(G,L)),_=C(R/(y+.3*s),.4),V=C(E/(S+.3*s),.4),D=f-V*(v-w),k=Math.atan2(e.y-D,w),A=(n.max.y-Math.min(0,n.min.y))*x;return{n:s,x:e.x+h*w,y:D,z:e.z+m*w,fx:h,fz:m,ax:b,az:z,front:w,spread:M-g,deep:T-w,sx:d,sy:x,pitch:k,lieAcross:_,rise:A+(T-w)*Math.max(0,Math.sin(k)+V)}}function ms(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,i=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
}`}),c=null,p=null,f=0,d=new o.Matrix4,x=new o.Color;function v(m){if(c&&m<=f)return!1;for(let z of[c,p])z&&z.dispose();f=Math.max(8,Math.ceil(m/8)*8);let b={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};c=new o.WebGLArrayRenderTarget(zt,zt,f,{...b,type:o.HalfFloatType}),p=new o.WebGLArrayRenderTarget(zt,zt,f,{...b,type:o.UnsignedByteType});for(let z of[c,p])z.texture.wrapS=o.RepeatWrapping,z.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=c.texture,t.tClumpB.value=p.texture,!0}function h(m,b,z,g,M,w,T,y){c.texture.generateMipmaps=p.texture.generateMipmaps=y;let{xs:R,ys:S,zs:E,matrices:C,data:_}=z,V=g.length,D=vo(o,b);D.setDrawRange(0,Math.min(b.index.count,T));let k=new o.InstancedMesh(D,s,V),A=new Float32Array(V*4),L=new Float32Array(V*3),G=0,N=M.pitch,F=[M.fx*Math.cos(N),-Math.sin(N),M.fz*Math.cos(N)],P=[M.fx*Math.sin(N),Math.cos(N),M.fz*Math.sin(N)],B=b.attributes.position.array,H=w*M.front,K=0,$=1/0,se=-1/0,Z=0;g.forEach((xe,ze)=>{d.fromArray(C,xe*16),d.elements[12]=R[xe]-M.x,d.elements[13]=S[xe]-M.y,d.elements[14]=E[xe]-M.z,k.setMatrixAt(ze,d),A.set(_.subarray(xe*4,xe*4+4),ze*4),G+=_[xe*4+1]/V;let ie=a(R[xe],E[xe]),be=(a(R[xe]+.4,E[xe])-a(R[xe]-.4,E[xe]))/.8,Ge=(a(R[xe],E[xe]+.4)-a(R[xe],E[xe]-.4))/.8;L.set([ie-M.y-be*(R[xe]-M.x)-Ge*(E[xe]-M.z),be,Ge],ze*3);let He=d.elements;for(let _e=0;_e<B.length;_e+=3){let De=He[0]*B[_e]+He[4]*B[_e+1]+He[8]*B[_e+2]+He[12],Le=He[2]*B[_e]+He[6]*B[_e+1]+He[10]*B[_e+2]+He[14],O=De*M.ax+Le*M.az,ee=He[1]*B[_e]+He[5]*B[_e+1]+He[9]*B[_e+2]+He[13]-M.lieAcross*O,We=De*P[0]+ee*P[1]+Le*P[2];K=Math.max(K,Math.abs(O)),$=Math.min($,We),se=Math.max(se,We),Z=Math.max(Z,Math.hypot(De,ee,Le))}}),K+=H+.02,$-=H*.5+.01,se+=H+.02,D.setAttribute("iPlant",new o.InstancedBufferAttribute(A,4)),D.setAttribute("iGround",new o.InstancedBufferAttribute(L,3)),k.frustumCulled=!1,i.add(k);let ne=Z+10;r.left=-K,r.right=K,r.bottom=$,r.top=se,r.near=.01,r.far=2*ne,r.position.set(-F[0]*ne,-F[1]*ne,-F[2]*ne),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-F[0],-F[1],-F[2]),l.uBakeWidth.value=H,l.uBakeTone.value=G,l.uBakeLie.value.set(M.ax,M.az,M.lieAcross);let le=n.getRenderTarget(),Me=n.getClearAlpha();n.getClearColor(x),n.setClearColor(0,0);for(let xe of[0,1])l.uBakeMode.value=xe,n.setRenderTarget(xe?p:c,m),n.clear(),n.render(i,r);n.setRenderTarget(le),n.setClearColor(x,Me),i.remove(k);for(let xe of Object.keys(D.attributes))xe!=="iPlant"&&xe!=="iGround"&&D.deleteAttribute(xe);D.setIndex(null),D.dispose(),k.dispose();let Ve=Math.cos(N);return{w:2*K,h:(se-$)/Ve,y0:$/Ve}}return{reserve:v,bake:h,read(m){let b=new Uint8Array(zt*zt*4),z=n.getRenderTarget();n.setRenderTarget(p,m),n.readRenderTargetPixels(p,0,0,zt,zt,b);let g=new Uint16Array(zt*zt*4);return n.setRenderTarget(c,m),n.readRenderTargetPixels(c,0,0,zt,zt,g),n.setRenderTarget(z),{aux:b,color:g}},get layers(){return f},dispose(){for(let m of[c,p])m&&m.dispose();c=p=null,f=0,s.dispose()}}}function gs(e){let o=[],n=[],a=[],i=[],r=[],l=[],s=[],c=[];for(let d=0;d<3;d++){let x=d/2;for(let v of[-1,1])o.push(v*.5,x,0),n.push(0,0,1),a.push(1,1,1),i.push(v*.5,0,0),r.push(x,0,0,0),l.push(0,-.5,1),s.push(v,0,0);if(d){let v=(d-1)*2;c.push(v,v+1,v+2,v+2,v+1,v+3)}}let p=new e.BufferGeometry,f=(d,x,v)=>p.setAttribute(d,new e.Float32BufferAttribute(x,v));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",i,3),f("aBend",r,4),f("aMisc",l,3),f("aSoft",s,3),p.setIndex(c),p.computeBoundingSphere(),p.computeBoundingBox(),p}var St=Math.PI/180,bt=1.8,hi=4.5,di=3e3;async function fi(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:i,MILLS:r,CAMERA:l}=n,{noise2:s,millLandDistance:c,shoreWobble:p,pathMask:f}=e.ground,d=e.groundHeight,{material:x,sprite:v,uniforms:h,clumpUniforms:m}=ds(e);e.applyHaze(x),e.applyHaze(v);let b=new t.Group;b.name="vegetation";let z=[],g=[],M={leftMass:0,bedPlumes:0},w=(u,I,W)=>{let te=Math.min(1,Math.max(0,(W-u)/(I-u)));return te*te*(3-2*te)},T=(u,I)=>Math.atan2(-u,-I)/St,y=(u,I,W=7)=>r.every(te=>Math.hypot(u-te.x,I-te.z)>W),R=new t.Matrix4,S=new t.Quaternion,E=new t.Quaternion,C=new t.Euler,_=new t.Vector3,V=new t.Vector3,D=[];function k(u,I,W,{density:te,layer:me=e.LAYERS.BOTH,rnd:j,keepOrder:ce=!1,over:de=bt,leaves:fe=null,share:Ee=null}){if(!W.length)return;if(!ce)for(let J=W.length-1;J>0;J--){let re=Math.floor(j()*(J+1));[W[J],W[re]]=[W[re],W[J]]}let Ae=new Float32Array(W.length*16),oe=new Float32Array(W.length*4),pe=new Float32Array(W.length),U=new Float32Array(W.length),Y=new Float32Array(W.length),ve=new Float32Array(W.length*2);W.forEach((J,re)=>{C.set(J.tz||0,0,-(J.tx||0)),S.setFromEuler(C),E.setFromAxisAngle(t.Object3D.DEFAULT_UP,J.yaw),S.multiply(E),R.compose(_.set(J.x,J.y??d(J.x,J.z),J.z),S,V.set(J.s,J.s*(J.sy||1),J.s)),R.toArray(Ae,re*16),pe[re]=_.x,U[re]=_.y,Y[re]=_.z,ve[re*2]=V.x,ve[re*2+1]=V.y,oe[re*4]=j(),oe[re*4+1]=J.c??j.range(-1,1),oe[re*4+2]=J.g??j.range(-.4,.4),oe[re*4+3]=J.open??1}),I.boundingSphere||I.computeBoundingSphere(),I.boundingBox||I.computeBoundingBox(),D.push({name:u,geometry:I,inst:{n:W.length,matrices:Ae,data:oe,xs:pe,ys:U,zs:Y,sizes:ve},density:te,layer:me,over:de,leaves:fe,share:Ee,id:D.length})}let A=new Set(["iPlant","iClump","iLie"]),L=[];function G(u,I,W,te,me,j,ce,de=null){let{matrices:fe,data:Ee,xs:Ae,ys:oe,zs:pe,sizes:U}=te,Y=I.boundingSphere,ve=I.index.count/3/ce.over,J=(Fe,ge,we)=>(Math.hypot(Y.center.x,Y.center.z)+Y.radius)*Math.max(U[Fe*2],U[Fe*2+1]*.35*ge)*(1+we)+.3,re=(Fe,ge)=>{let we=me[Fe],[qe,Ie]=Io(e.eye,Ae[we],pe[we]),ct=J(we,1,.3),nt=ct<Ie?Math.asin(ct/Ie):Math.PI;ge[0]=qe-nt,ge[1]=qe+nt,ge[2]=Ie-ct},Be=Fe=>{let ge=vo(t,I),we=new t.InstancedMesh(ge,W,Fe.length),qe=new Float32Array(Fe.length*4);Fe.forEach((Ie,ct)=>{we.setMatrixAt(ct,R.fromArray(fe,Ie*16)),qe.set(Ee.subarray(Ie*4,Ie*4+4),ct*4)}),ge.setAttribute("iPlant",new t.InstancedBufferAttribute(qe,4));for(let[Ie,ct,nt]of de||[]){let ut=new Float32Array(Fe.length*nt);Fe.forEach((X,ae)=>ut.set(ct.subarray(X*nt,X*nt+nt),ae*nt)),ge.setAttribute(Ie,new t.InstancedBufferAttribute(ut,nt))}return we.name=u,we.layers.set(j),we.computeBoundingSphere(),we.userData.ranks=Fe,b.add(we),L.push(we),we},Ce=(Fe,ge)=>{Fe.bound=(we,qe,Ie)=>{let ct=1/0,nt=-1/0;for(let ut of ge){let X=(Y.center.y+Y.radius)*U[ut*2+1]*we;ct=Math.min(ct,oe[ut]-Y.radius*U[ut*2+1]),nt=Math.max(nt,Math.max(oe[ut],0)*Ie+X*(1+qe))}Fe.block=pa(e.eye,ut=>{for(let X of ge)ut(Ae[X],pe[X],J(X,we,qe))},ct-.3,nt+.3)},g.push(Fe)},Se=fa(me.length,re,ve,di).map(Fe=>Fe.map(ge=>me[ge])),je=Se.map(Be);if(Se.length===1)Ce(e.culler.add(je[0],null),Se[0]);else{let Fe=Be(me);e.culler.addSet(Fe,je.map(ge=>({mesh:ge,block:null}))).forEach((ge,we)=>Ce(ge,Se[we])),je.unshift(Fe)}return z.push({...ce,name:u,meshes:je}),je}let N=(u,I,W)=>{let te=Array.from({length:I},()=>[]);for(let me of u)te[Math.floor(W()*I)].push(me);return te};function F(u,I,W=.1,te=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*W+I.gauss()*te,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*W+I.gauss()*te,u}let P=(u,I)=>i.dike.xWater+p(u,I)*.35;function B(u,I){let W=P(u,I)-u,te=s(u*.33+12,I*.21+5),me=s(u*.9+60,I*.75+33),j=(w(.4,.7,s(u*.3+31,I*.5+77))*2.1+.35*me+.9*s(u*1.7+19,I*.9+4)-.3)*w(-24,-42,I)-.3*w(-34,-20,I),ce=w(-12,-17,I),de=-.35-j+ce*((s(I*.35+5,3.3)-.5)*.9+(s(I*1.1+1,7.7)-.5)*.5-1.2*w(.55,.8,s(I*.23+3,9.5))),fe=1.25+(te-.5)*1+(me-.5)*.6,Ee=.3+.7*w(.2,.45,me),Ae=1-w(de-.2,de+.5,W),oe=w(de-.35,de+.2,W)*(1-.8*w(fe*.4,fe+.5,W))*(1-w(fe+.6,fe+1.8,W))*Ee*(1-.75*Ae*w(.4,.62,s(u*1.2+13,I*1.1+8))),pe=Math.hypot(u-l.position[0],I-l.position[2]),U=W-fe,Y=2.2+6.8*(1-w(18,26,pe)),ve=.6+.6*s(u*.17+40,I*.13+8)+.4*(te-.5),J=1+(1-w(13,21,pe))*Math.exp(-Math.max(0,U)/1.5),re=25*Math.exp(-Math.max(0,U)/1.9)*J*w(0,.8,U)*(1-w(Y-1.2,Y,U))*ve*(1-w(30,37,T(u,I)))*(.85+.15*w(34,27,T(u,I))),Be=ce*(1-w(de-1.3,de-.1,W)**2)*w(de-1.5,de-1.2,W)*w(.35,.7,s(u*.8+3,I*.45+91));return{d:W,D:pe,out:U,dense:oe,loose:re,stray:Be,over:Ae,land:de}}let H=(u,I)=>(1.3+.4*s(u*.4+7,I*.3+21)+.3*s(u*1.5+41,I*1.2+2)**2)*(.88+.24*s(u*2.1+3,I*.9+57))*(.74+.32*s(I*.3+3,5.5)+.2*s(I*.08+11,2.5))*(1-.5*w(-50,-120,I));function K(){let u=e.rng("reed-belt"),I=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],W={};for(let U of I){let Y=[],ve=[],J=[],Ce=(U.z1-U.z0)*11.8,Se=Math.max(U.dense,U.loose*30),je=Math.round(Ce*Se*bt);for(let Fe=0;Fe<je;Fe++){let ge=u.range(-13,-1.2),we=u.range(U.z0,U.z1),qe=u()*Se,Ie=B(ge,we),ct=.85*Math.max(0,-d(ge,we)),nt=1-.16*w(-22,-12,we);if(qe<U.dense*Ie.dense){let ut=(Math.min(2,nt*H(ge,we))*(1-.3*w(.2,1.2,-Ie.d)-.15*w(-.3,1.2,Ie.out))+ct)/2.1,X=s(ge*1.3+90,we*.9+14),ae=u()<.1?u.range(1.08,1.2):1,ke=(2.05+ct+1.5*w(12,18,Ie.D))/2.4,ue=F({x:ge,z:we,s:Math.min(ke,ut*u.range(.8,1.1)*ae),yaw:u()*6.283,thin:Ie.out>-.45,open:.5+.2*w(-.6,.6,Ie.out),c:u.gauss()*.25+(X-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Ie.over*u.range(.05,.4),Y.push(ue)}else if(qe<U.dense*Ie.dense+U.loose*Ie.loose/hi){let ut=Math.min(2.2,2.6-.052*Ie.D)+.5*(1-w(.8,2.5,Ie.out))*w(18,26,Ie.D);if(ut<.9)continue;let X=u()<.25?u.int(1,2):u.int(3,8),ae=u.range(.15,.6),ke=1-.6*u()**1.3;for(let ue=0;ue<X;ue++){let Te=u()*6.283,et=ae*Math.sqrt(u()),ht=ut*Math.max(.33,Math.min(1.08,ke*u.range(.6,1.12)))+ct,Mt=F({x:ge+Math.cos(Te)*et,z:we+Math.sin(Te)*et,s:ht/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Mt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Mt.tz+=u.range(-.15,.15)),ve.push(Mt)}}else qe<U.dense*.4*Ie.stray&&J.push(F({x:ge,z:we,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}W[U.name]={tufts:Y,loose:ve,strays:J}}let te=U=>_a(u,U),me={density:"reed",rnd:u},j={...me,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...j,share:()=>1-.25*Math.min(1,M.bedPlumes)},fe=W.near.tufts.filter(U=>!U.thin),Ee=W.near.tufts.filter(U=>U.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((U,Y,ve)=>k(`reed bed near ${Y}`,Eo(u,{...ce,fill:7,...U}),fe.filter((J,re)=>re%ve.length===Y),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((U,Y,ve)=>k(`reed bed edge ${Y}`,Eo(u,{...ce,fill:3,...U}),Ee.filter((J,re)=>re%ve.length===Y),j)),k("reed bed near mirror",te({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),W.near.tufts.map(U=>({...U})),{...me,layer:e.LAYERS.REFLECTION_ONLY});let Ae={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Fa,blur:.5,upright:!0},oe=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];N(W.near.loose.concat(W.side.loose),oe.length,u).forEach((U,Y)=>k(`reed stalk ${Y}`,te({...Ae,...oe[Y]}),U,me)),k("reed stray",te({...Ae,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),W.near.strays.concat(W.mid.strays,W.far.strays),j);let pe=U=>U.z<-60;N(W.mid.tufts.filter(U=>!pe(U)),2,u).forEach((U,Y)=>k(`reed bed mid ${Y}`,Eo(u,{reeds:6,spread:.4,vary:.2+.06*Y,fan:.08+.05*Y,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),U,me)),k("reed loose mid",te({...Ae,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),W.mid.loose,me),k("reed mass far",fo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),W.far.tufts.concat(W.far.loose,W.mid.tufts.filter(pe)),me),k("reed tuft side",te({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),W.side.tufts,me),$(W.near.tufts,W.mid.tufts.filter(U=>!pe(U)))}function $(u,I){let W=e.rng("reed-bed-plumes"),te=()=>M.bedPlumes,me=(oe,pe)=>W.gauss()*.2+(s(oe*1.3+90,pe*.9+14)-.5)*.9,j=oe=>({x:oe.x+W.gauss()*.12,z:oe.z+W.gauss()*.12,s:oe.s*(.78+.24*s(oe.z*.8+31,6.6)),yaw:W()*6.283,tx:oe.tx,tz:oe.tz,c:me(oe.x,oe.z)+1.05,g:W.range(.1,.6),open:oe.open}),ce=oe=>B(oe.x,oe.z).over<.4,de={density:"reed",rnd:W,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:te};N(u.filter(ce).map(j),2,W).forEach((oe,pe)=>k(`reed bed plumes ${pe}`,Ba(W,{tufts:20,spread:.4,size:1.2,from:.25}),oe,de)),k("reed bed plumes mid",Ba(W,{tufts:9,spread:.45,size:1.4,from:.3}),I.filter(ce).map(j),de);let fe=[],Ee=[],Ae=Math.round(2520*1.5);for(let oe=0;oe<Ae;oe++){let pe=W.range(-70,-11),U=P(i.dike.xWater,pe)+W.range(-.9,2.1),Y=d(U,pe);if(Y<-.1)continue;let ve=B(U,pe),J=ve.land-ve.d;J>.5&&J<1.7&&W()<.25*w(.62,.75,s(U*1.1+51,pe*.7+17))?fe.push(F({x:U,z:pe,y:Y,s:W.range(.35,.6),yaw:W()*6.283,c:me(U,pe)+.8,g:W.range(.1,.6),open:.6},W,.12,.1)):J>-.9&&J<.4&&W()<w(.45,.6,s(pe*.45+29,3.1))*(.4+.6*w(.3,.6,s(U*1.4+7,pe*1.2+29)))&&Ee.push({x:U,z:pe,y:Y,s:W.range(1.5,2.9),sy:W.range(.8,1.15),yaw:W()*6.283,c:W.gauss()*.3-1,g:W.range(0,.5),open:.4})}k("reed clumps in grass",Eo(W,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,de),k("grass among reeds",Ao(W,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Ee,{...de,density:"grass"})}function se(){let u=e.rng("mill-land"),I=l.position,W=i.millShore.map(X=>[...X]);W[0]=[-11.5,-760],W[W.length-1]=[-150,-6];let te=[],me=[],j=[],ce=[],de=[],fe=[],Ee=[],Ae=[],oe=(X,ae)=>{let ke=T(X,ae);return w(43,48,ke)*(1-w(61,64,ke))},pe=(X,ae)=>{let ke=T(X,ae);return w(53,55.5,ke)*(1-w(60,61.5,ke))},U=(X,ae,ke)=>{let ue=T(X,ae),Te=w(17,19,ue)*(1-w(42,46,ue))*w(-106,-92,ae);return .13+.045*Math.max(0,ke-2)+4*(1-Te)},Y=(X,ae)=>1-w(31,36,T(X,ae)),ve=(X,ae,ke)=>{let ue=T(X,ae),Te=Math.hypot(X-I[0],ae-I[2]);return ue<30.7||ue>33.8||Te>170?!0:d(X,ae)+ke<I[1]-.0128*Te-.3},J=(X,ae,ke,ue)=>{let Te=Math.hypot(X-I[0],ae-I[2]);ve(X,ae,.8*ke)&&(Te<95?te:me).push({x:X,z:ae,s:ke,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let X=0;X+1<W.length;X++){let[ae,ke]=W[X],[ue,Te]=W[X+1],et=Math.hypot(ue-ae,Te-ke),ht=-(Te-ke)/et,Mt=(ue-ae)/et,At=Math.round(et*34*bt);for(let qt=0;qt<At;qt++){let Po=u(),po=u.range(-7,7),st=ae+(ue-ae)*Po+ht*po,rt=ke+(Te-ke)*Po+Mt*po,ia=Math.hypot(st-I[0],rt-I[2]);if(u()>Math.min(1,(42/ia)**1.5))continue;let Ut=c(st,rt);if(Ut<-.5||!y(st,rt,6.5))continue;let ro=s(st*.13+80,rt*.13+14),Xt=s(st*.5+8,rt*.5+54),Zt=w(-31,-37,st)*w(-55,-40,rt),_o=oe(st,rt),Es=w(.55,.72,s(st*.21+5,rt*.21+61)+.1*Zt+.4*Zt*_o);if(U(st,rt,Ut)<.5){u()<.05?Ee.push(F({x:st,z:rt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Ut<1.5&&u()<.7*(.3+Xt)&&fe.push({x:st,z:rt,s:u.range(.4,.9)*(.5+ro),sy:u.range(.6,1.4)*(1-.4*w(.5,1.5,Ut)),yaw:u()*6.283,c:-.5+1*Y(st,rt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let Ua=s(st*.3+50,rt*.3+7),Ka=1+6*ro+4*Zt;if(u()<(.6+.4*_o)*Es*(1-w(Ka,Ka+2+3*Xt,Ut))*(.25+.75*w(.4,1,Ut))){let Ls=pe(st,rt)*Zt,ja=(.2+.3*Xt+.3*ro+.2*Zt+.15*Zt*_o+.16*Ls*w(0,2,Ut))*u.range(.6,1.15);if(!ve(st,rt,2*ja))continue;(ia<95?j:ce).push(F({x:st,z:rt,s:ja,yaw:u()*6.283,c:u.gauss()*.2+(Ua-.5)*.6-.7-.5*_o+.1*Y(st,rt),g:u.range(-.3,.2)-.6*(1-Y(st,rt)),open:.8},u,.14,.09));continue}let As=w(-.5,1.4,Ut),Ds=(.45+1.5*ro*ro+.5*Xt*ro+.35*Zt)*(.55+.45*As)*(1+.5*w(90,300,ia));u()<.55+.6*Xt&&J(st,rt,Ds,{g:(Xt-.65)*1.2+u.gauss()*.15+.8*Y(st,rt),c:(Ua-.5)*2+(Xt-.5)*.8+1.5+.4*Y(st,rt)+u.gauss()*.2})}}for(let X=0;X<3e3*bt;X++){let ae=u.range(16,46)*St,ke=44*Math.pow(2.6,u()),ue=-Math.sin(ae)*ke,Te=-Math.cos(ae)*ke,et=c(ue,Te),ht=U(ue,Te,et);if(et<.1||ht>.85||!y(ue,Te,6.5))continue;let Mt=s(ue*.22+41,Te*.16+8),At=s(ue*.7+8,Te*.5+54);u()>.45+At||de.push({x:ue,z:Te,s:u.range(.8,1.5),sy:Math.min(2.4,ht/.17*(.35+.9*At)),yaw:u()*6.283,c:(Mt-.5)*1.2+(At-.5)*.5+u.gauss()*.1+1.1+.8*Y(ue,Te),g:(Mt-.5)*.8,open:.8})}r.forEach((X,ae)=>{let ke=Math.round((ae===0?90:60)*bt);for(let ue=0;ue<ke;ue++){let Te=u()*6.283,et=u.range(5.4,9.5),ht=s(Math.cos(Te)*2.2+20+ae*9,Math.sin(Te)*2.2+20);J(X.x+Math.cos(Te)*et,X.z+Math.sin(Te)*et,(.35+.5*ht*ht)*(ae===0?.6:1.1),{c:(ht-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let re=Math.round(1500*bt);for(let X=0;X<re;X++){let ae=u.range(2,100)*St,ke=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(ae)*ke,Te=-Math.cos(ae)*ke;if(c(ue,Te)<5||!y(ue,Te))continue;let et=s(ue*.055+2,Te*.055+90);u()>.15+1.1*w(.3,.65,et)||J(ue,Te,Math.min(U(ue,Te,12)*1.6,.5+.9*et)*u.range(.7,1.3)*(1+.5*w(90,300,ke)),{g:u.range(.4,1),c:(s(ue*.12+33,Te*.12)-.5)*1+.8+u.gauss()*.2})}let Be=Math.round(3e3*bt);for(let X=0;X<Be;X++){let ae=u.range(11,58)*St,ke=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(ae)*ke,Te=-Math.cos(ae)*ke;if(c(ue,Te)<3||!y(ue,Te,9))continue;let et=s(ue*.045+12,Te*.045+40),ht=s(ue*.16+2,Te*.16+81),Mt=104+44*(et-.5)+16*(ht-.5);if(u()>w(Mt-9,Mt+12,ke)*(.2+.9*w(.25,.6,.6*ht+.4*s(ue*.09+5,Te*.09+70))))continue;let At=w(.2,.8,s(ue*.09+12,Te*.05+40)),qt=(.12+.34*At*(.4+et)+.3*ht)*u.range(.6,1.2);ve(ue,Te,2*qt)&&Ae.push(F({x:ue,z:Te,s:qt,yaw:u()*6.283,c:(ht-.5)*.9+(et-.5)*.9+u.gauss()*.12+.75+.35*w(130,210,ke)-.6*w(36,46,ae/St),g:u.range(.2,.9)-.9*w(.7,1,At),open:.8},u,.1,.06))}let Ce=[],Se=Math.round(3400*bt);for(let X=0;X<Se;X++){let ae=u.range(38,78),ke=38+34*Math.sqrt(u()),ue=-Math.sin(ae*St)*ke,Te=-Math.cos(ae*St)*ke,et=c(ue,Te);if(et>3.4||et<-6.5)continue;let ht=s(ue*.28+14,Te*.28+66),Mt=w(38,41,ae)*(1-w(72,78,ae))*w(-6.5+2.5*ht,-3.5+2*ht,et)*(1-.6*w(1.5,3.4,et));if(u()>Mt)continue;let At=w(44.5,46.5,ae)*(1-w(53.5,55.5,ae)),qt=s(ue*1.1+3,Te*1.1+47),Po=(1.5+.55*w(42,47,ae))*(.94+.24*ht)*(.84+.34*qt)*(1-.32*At)*u.range(.85,1.08),po=Math.max(d(ue,Te),-.1);Ce.push(F({x:ue,z:Te,y:po,s:(Po-po)/2,yaw:u()*6.283,c:u.gauss()*.3+(ht-.5)*.8+(qt-.5)*.7-.2+.3*w(47,41,ae)+.7*w(51,56,ae)-.4*At,g:u.range(-.5,.1),open:.45},u,.1,.06))}let je=e.rng("left-reed-mass"),Fe=Ce.map(X=>{let ae=T(X.x,X.z),ke=1-.38*w(.4,.7,s(X.x*.17+90,X.z*.17+12))-.16*s(X.x*.6+7,X.z*.6+33),ue=s(X.x*.28+14,X.z*.28+66),Te=s(X.x*1.1+3,X.z*1.1+47),et=w(44.5,46.5,ae)*(1-w(53.5,55.5,ae));return{x:X.x,z:X.z,y:X.y,s:X.s*ke*1.1,yaw:ae*St,tx:X.tx,tz:X.tz,c:je.gauss()*.06+(ue-.5)*1.1+(Te-.5)*.7-.3+.3*w(47,41,ae)+.7*w(51,56,ae)-.8*et,g:je.range(.2,.5),open:.45}}),ge={density:"grass",rnd:u},we={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},qe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];N(te,3,u).forEach((X,ae)=>k(`bank growth ${ae}`,Do(u,{...we,...qe[ae],sides:7,rings:2,segs:2}),X,ge));let Ie=de.map(X=>u()<Y(X.x,X.z));["scrub","withered"].forEach((X,ae)=>k(`yard turf ${X}`,Do(u,{...we,tones:X,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((ke,ue)=>Ie[ue]===(ae===1)),ge)),k("bank growth far",Do(u,{...we,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),me,ge);let ct=fe.map(X=>u()<Y(X.x,X.z));["scrub","withered"].forEach((X,ae)=>k(`yard fringe ${X}`,Do(u,{...we,tones:X,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((ke,ue)=>ct[ue]===(ae===1)),ge));let nt={density:"reed",rnd:u},ut={segs:2,tone:Gt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((X,ae)=>k(`bank reed ${ae}`,fo(u,{...ut,glow:.18,...X}),j.filter((ke,ue)=>ue%2===ae),nt)),k("bank reed stems",_a(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Ee,nt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((X,ae)=>k(`reed stand left ${ae}`,fo(u,{segs:2,tone:La,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...X}),Ce.filter((ke,ue)=>ue%2===ae),{...nt,share:()=>1-M.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((X,ae)=>k(`reed mass left ${ae}`,cs(je,{tone:La,glow:.3,foot:.5,...X}),Fe.filter((ke,ue)=>ue%2===ae),{density:"reed",rnd:je,share:()=>M.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((X,ae)=>k(`reed field ${ae}`,fo(u,{...ut,tone:Fa,glow:.05,uneven:.1,foot:1,...X}),Ae.filter((ke,ue)=>ue%2===ae),{...nt,layer:e.LAYERS.MAIN_ONLY})),k("bank reed far",fo(u,{...ut,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,nt)}function Z(){let u=e.rng("dike-grass"),I={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},W=[],te=[],me=[],j=[],ce=(J,re)=>.5*J-.85*re-.6,de=(J,re)=>1-w(-2.2,0,J+.7-(s(re*.3+14,2.7)-.5)*1.2-(s(re*1.1+5,8.1)-.5)*.5),fe=J=>w(-19,-13,J),Ee=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Ae=(J,re,Be,Ce,Se)=>{let je=Math.round((re-J)*12.2*Be*bt);for(let Fe=0;Fe<je;Fe++){let ge=u.range(-3.9,8.3),we=u.range(J,re),qe=d(ge,we);if(qe<(ge<0?-.24:.02))continue;let Ie=f(ge,we);if(Ie>.12&&!(Ie<.55&&u()<.25))continue;let ct=s(ge*.8+17,we*.45+70),nt=Math.max(1-w(-2.9,-1.3,ge),w(5,7.4,ge)*.85),ut=de(ge,we),X=ge>-.3&&ge<2.7,ae=w(-1.6,-.2,ge)*(1-w(3.4,4.6,ge)),ke={x:ge,z:we,y:qe+.01-.04*Math.min(1,4*Math.max(Ie,f(ge-.45,we),f(ge+.45,we))),yaw:Ee+(s(ge*.5+9,we*.3+41)-.5)*2.4+u.gauss()*.8,c:ce(ae,ut)+.2-.3*fe(we),g:.3*ae+.1-.6*fe(we),open:.6+.4*ae};ke.tx=Math.atan((d(ge-.2,we)-d(ge+.2,we))/.4),ke.tz=Math.atan((d(ge,we-.2)-d(ge,we+.2))/.4);let ue=(.75+.5*ct+nt*.4)*(X||Ie>.12?.6:1)*u.range(.8,1.2);ke.s=Ce?ue*1.15:ue,ke.sy=1-.55*w(5.4,7,ge),Se.push(ke)}};Ae(-34,-9.5,4.6,!1,W),Ae(-160,-34,2.3,!0,me),Ae(-9.5,14,1.6,!0,j);let oe=Math.round(50.5*12.2*7.5*bt);for(let J=0;J<oe;J++){let re=u.range(-3.9,8.3),Be=u.range(-60,-9.5),Ce=d(re,Be);if(Ce<(re<0?-.1:.05)||Math.max(f(re,Be),f(re-.15,Be),f(re+.15,Be))>.1)continue;let Se=re>-.3&&re<2.7,je=w(.25,.7,s(re*.9+44,Be*.6+3))*(.4+.6*w(.3,.6,s(re*2.6+7,Be*1.9+60)));if(u()>(Se?.3:.15+.85*je)*w(-62,-30,Be))continue;let Fe=Math.max(1-w(-2.9,-1.3,re),w(5,7.4,re)*.85),ge=de(re,Be),we=w(-1.6,-.2,re)*(1-w(3.4,4.6,re)),qe=u()<.3;te.push({x:re,z:Be,y:Ce-.01,s:(.55+1*u()**2.2)*(Se?.55:.8+.45*Fe)*(1+.5*w(-30,-60,Be))*(qe?.7:1),sy:u.range(.7,1.3)*(1-.4*w(5.4,7,re))*(qe?1.5:1),yaw:u()*6.283,c:ce(we,ge)+(qe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(Be),g:u.range(.2,.8)-.8*fe(Be),open:.6+.4*we})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((J,re,Be)=>k(`turf ${re}`,Ga(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...J}),W.filter((Ce,Se)=>Se%Be.length===re),I)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((J,re,Be)=>k(`tussock ${re}`,us(u,J),te.filter((Ce,Se)=>Se%Be.length===re),I));let pe=[],U=Math.round(85*2.6*7*bt);for(let J=0;J<U;J++){let re=u.range(-95,-10),Be=P(i.dike.xWater,re)+u.range(-.9,1.7),Ce=d(Be,re);if(Ce<-.12)continue;let Se=s(Be*.7+23,re*.38+51);u()>w(.3,.65,Se)*(1-w(.9,1.7,Be-P(Be,re)))||pe.push({x:Be,z:re,y:Ce,s:u.range(.9,1.8)*(.6+.8*Se),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}k("verge tufts",Ao(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,I),k("turf mid",Ga(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),me,I),k("grass side",Ao(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),j,I);let Y=[],ve=Math.round(1500*bt);for(let J=0;J<ve;J++){let re=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Be=u.range(-75,-1.5)*St,Ce=u()<.3,Se=-Math.cos(Be)*re,je=Ce?i.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Be)*re,Fe=d(je,Se);if(je<16||Fe<.02)continue;let ge=s(je*.05+9,Se*.05+3);Y.push({x:je,z:Se,y:Fe,s:(Ce?.8:.4+.6*ge)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}k("field grass",Ao(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Y,I)}function ne(){let u=e.rng("shrubs"),I=(U,Y)=>{let ve=l.yawDeg*St+Math.atan((1376-U)/2023);return{x:-Math.sin(ve)*Y,z:-Math.cos(ve)*Y}},W=(U,Y,ve,J=1)=>({...I(U,Y),s:ve,sy:J,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),te=[W(385,51.5,1.12),W(470,53.5,.95),W(590,51.5,.98),W(655,53,.72),W(8,57,1),W(530,52,.85),W(430,50.5,.8,1.1),W(560,50.5,.78),W(626,50.5,.8,1.1),W(-50,56,.95),W(500,50.5,.72),W(352,52.5,.7),W(410,54.5,.98),W(545,55,.92),W(-160,56,1),W(605,54.5,.85),W(450,50.6,.6,.8),W(610,50,.5,.8),W(480,50.4,.6,.8),W(345,52,.5,.8)],me=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(U=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...U})),j={density:"shrub",rnd:u,keepOrder:!0,over:1.2};me.forEach((U,Y)=>k(`shrub ${Y}`,U.geometry,te.filter((ve,J)=>J%4===Y),{...j,leaves:U}));let ce=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});k("small tree",ce.geometry,[W(832,109,1),W(812,113,.7)].map(U=>({...U,c:1.1,g:.8})),{...j,leaves:ce,over:1});let de=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(U=>({...W(...U),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(U=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...U})).forEach((U,Y)=>k(`thicket ${Y}`,U.geometry,de.filter((ve,J)=>J%2===Y),{...j,leaves:U}));let Ee=[],Ae=(U,Y,ve)=>Ee.push({x:U,z:Y,s:ve,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((U,Y)=>{if(Y!==0)for(let ve=0;ve<8;ve++){let J=u.range(-.4,Math.PI+.6),re=u.range(7,14);Ae(U.x+Math.cos(J)*re,U.z+Math.sin(J)*re,(.3+.55*u()**1.5)*(1+Y*.15))}});for(let U=0;U<46;U++){let Y=-118*Math.pow(6,u()),ve=-30.5-24*u()**1.7;y(ve,Y,9)&&Ae(ve,Y,(.22+.85*u()**2.2)*(1-Y/1100))}for(let U of[1110,1190,1300,1330,1445,1500]){let Y=I(U+u.range(-15,15),u.range(118,170));Ae(Y.x,Y.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(U=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...U})).forEach((U,Y)=>k(`bush ${Y}`,U.geometry,Ee.filter((ve,J)=>J%3===Y),{...j,leaves:U}));function pe(U){let Y=hs(u,{...U,leaves:Math.round(U.leaves*1.6)});return Y.leafIndexCount=Y.geometry.index.count-Y.branchIndexCount,Y.over=1.6,Y}}K(),se(),Z(),ne(),o.add(b);let le=e.quality,Me={reed:1,grass:le.plants?.grass??1,shrub:le.plants?.shrub??1},Ve=(u,I=1)=>{let W=.45+.55*le.vegetation,te=Math.min(1,Math.min(1.6,Me.shrub)/u.over*W)*I;return u.branchIndexCount+Math.floor(u.leafIndexCount*te/6)*6},xe=u=>{let I=Me[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,I*1.6)*(I>1?I:1))):Math.min(u.total,Math.round(u.total/u.over*I*le.vegetation*(u.share?u.share():1)))},ze=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ie=ze(e.quality.lod),be=ms(e,m),Ge=gs(t),He={x:e.eye.x,y:l.position[1],z:e.eye.z},_e=3,De=8,Le=(u,I)=>{let W=Math.imul(I+1,2654435761)^Math.imul(u+7,40503);return W=Math.imul(W^W>>>15,2246822507),W^=W>>>13,(W>>>0)/4294967296},O=()=>{let u=2*Math.tan(e.camera.fov*St/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function ee(u,I){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[I]){let{xs:W,zs:te,sizes:me}=u.inst,j=u.geometry.boundingBox,ce=2*Math.max(j.max.x,-j.min.x)*me[I*2]+.2,de=!1;for(let fe=-1;fe<=1&&!de;fe+=.25)de=f(W[I]+fe*ce,te[I])>.1||We(W[I]+fe*ce,te[I]);u.tight[I]=de?1:-1}return u.tight[I]>0}let We=(u,I)=>u>i.path.xCenter&&d(u,I)<.03;function q(u,I){let{xs:W,zs:te,n:me}=u.inst,[j,ce]=ie.on?ie[u.density]:[1/0,1/0],de=[],fe=[],Ee=[];for(let U=0;U<me;U++){let Y=Math.hypot(W[U]-He.x,te[U]-He.z)*I*(u.leaves?1:.85+.3*Le(u.id,U));(Y<j||Y<ce&&ee(u,U)?de:Y<ce?fe:Ee).push(U)}let Ae=u.geometry.index.count/3,oe=(U,Y)=>U.concat(Y).sort((ve,J)=>ve-J),pe=U=>U.length*Ae/u.over;return Ee.length&&pe(Ee)<3e3&&!u.leaves&&([fe,Ee]=[oe(fe,Ee),[]]),fe.length&&pe(fe)<600&&([de,fe]=[oe(de,fe),[]]),{whole:de,fewer:fe,clumps:Ee,far:I}}let he=(u,I)=>u.whole.length===I.whole.length&&u.fewer.length===I.fewer.length;function Re(u){if(u.model)return u.model;let I=u.geometry.attributes.aMisc,W=u.geometry.attributes.aBend,te=0,me=0;for(let oe=0;oe<I.count;oe++)I.getZ(oe)<0&&te++,me=Math.max(me,W.getX(oe));let{xs:j,zs:ce,n:de}=u.inst,fe=new Float32Array(de),Ee=new Float32Array(de);for(let oe=0;oe<de;oe++){let[pe,U]=Io(e.eye,j[oe],ce[oe]);fe[oe]=pe*U,Ee[oe]=U}let Ae=0;for(let oe=0;oe<de;oe++)Ae+=u.geometry.boundingBox.max.y*u.inst.sizes[oe*2+1]/de;return u.model={flex:I.getX(0),turf:te>I.count/2,top:Math.max(.2,me),tall:Ae,across:fe,depth:Ee}}function $e(u,I,W){if(u.front>170)return[I,W];let te=Math.atan(I/2/u.front)/St,me=T(u.x-He.x,u.z-He.z);if(me+te<30.7||me-te>33.8)return[I,W];let j=Math.max(30.7-me,me-33.8),ce=2*u.front*Math.tan(j*St);return ce>.4*I?[ce,W]:[I,Math.min(W,Math.max(.15,He.y-.0128*u.front-.3-u.y))]}let lt=(u,I)=>Math.max(f(u,I),f(u-.3,I),f(u+.3,I))>.1;function mt(u,I){let W=j=>{let ce=0;for(;ce<I/2&&f(u.x+j*(ce+.1)*u.ax,u.z+j*(ce+.1)*u.az)<.1&&!We(u.x+j*(ce+.1)*u.ax,u.z+j*(ce+.1)*u.az);)ce+=.1;return Math.min(ce,I/2)},[te,me]=[W(-1),W(1)];return te+me>I-.01?[I,0]:[Math.max(.1,te+me),(me-te)/2]}let gt=0;function no(){let u=new Set(L);for(let j of L){b.remove(j);let ce=j.geometry;for(let de of Object.keys(ce.attributes))A.has(de)||ce.deleteAttribute(de);ce.setIndex(null),ce.dispose(),j.dispose()}e.culler.drop(u),L.length=0,g.length=0,z.length=0;let I=ie.on?1/ie.mirror:1,W=[],te=[];for(let j of D){let ce={density:j.density,total:j.inst.n,over:j.over,leaves:j.leaves,share:j.share},de;if(j.layer===e.LAYERS.BOTH){let fe=q(j,1),Ee=I===1?fe:q(j,I);de=he(fe,Ee)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,Ee]]}else de=[[j.layer,q(j,j.layer===e.LAYERS.REFLECTION_ONLY?I:1)]];j.pictures=null;for(let[fe,Ee]of de){if(Ee.whole.length&&G(j.name,j.geometry,x,j.inst,Uint32Array.from(Ee.whole),fe,ce),Ee.fewer.length){j.wide||(j.wide=j.leaves?Na(t,j.geometry,1.5,j.leaves.branchIndexCount):Na(t,j.geometry,2));let Ae=j.leaves?Ee.fewer:Ee.fewer.filter(oe=>oe%2===0);Ae.length&&G(`${j.name} (fewer)`,j.wide,x,j.inst,Uint32Array.from(Ae),fe,{...ce,leafShare:.5})}if(Ee.clumps.length){let Ae=Re(j),oe=ie[j.density][1],pe=[[],[]],U=xe(ce),Y=Ee.clumps.filter(Ce=>Ce<U);for(let Ce of Y)lt(j.inst.xs[Ce],j.inst.zs[Ce])||pe[j.inst.xs[Ce]<i.path.xCenter?0:1].push(Ce);let ve=j.leaves?Y.map(Ce=>[Ce]):pe.flatMap(Ce=>Ce.length?fs(Ce,Ae.across,Ae.depth,Se=>ie.clump*Math.min(6,Math.max(1,Se*Ee.far/oe)),Se=>Math.max(1,.05*Se),Se=>Math.max(.8,Math.min(.15*Se,.7*Ae.tall/(He.y/Se+.05)))):[]);if(!ve.length)continue;let J=ve.map(Ce=>ps(He,j.inst,Ce,j.geometry.boundingBox)),re=Ce=>{let Se={kind:j,group:ve[Ce],place:J[Ce],layer:te.length};return te.push(Se),Se},Be;if(j.leaves&&j.inst.n<=De)j.pictures||(j.pictures=[]),Be=ve.map((Ce,Se)=>j.pictures[Ce[0]]||(j.pictures[Ce[0]]=re(Se)));else{let Ce=J.map(Se=>Se.front/Se.sy);if(!j.pictures){let Se=ve.map((qe,Ie)=>Ie).sort((qe,Ie)=>Ce[qe]-Ce[Ie]),je=ve.map(qe=>qe.length).sort((qe,Ie)=>qe-Ie)[ve.length>>1],Fe=Se.filter(qe=>ve[qe].length===je),ge=Fe.length>=_e?Fe:Se,we=new Set(Array.from({length:_e},(qe,Ie)=>ge[Math.floor((Ie+.5)/_e*ge.length)]));j.pictures=[...we].map(qe=>Object.assign(re(qe),{away:Ce[qe]}))}Be=Ce.map(Se=>j.pictures.reduce((je,Fe)=>Math.abs(Math.log(Fe.away/Se))<Math.abs(Math.log(je.away/Se))?Fe:je))}W.push({kind:j,layer:fe,groups:ve,places:J,pick:Be})}}}if(te.length){be.reserve(te.length),gt=O();let j=te[te.length-1];for(let ce of te)Object.assign(ce,be.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,gt,ce.kind.leaves?Ve(ce.kind.leaves):1/0,ce===j))}let me=new Map;for(let{kind:j,layer:ce,groups:de,places:fe,pick:Ee}of W){let Ae=Re(j);me.has(ce)||me.set(ce,[]);let{data:oe}=j.inst;de.forEach((pe,U)=>{let Y=fe[U],ve=Ee[U],J=ve.place,[re,Be]=$e(Y,Math.max(.05,Y.spread+(ve.w-J.spread)*(Y.sx/J.sx)),ve.h*(Y.rise/J.rise)),[Ce,Se]=j.leaves?[re,0]:mt(Y,re),je=[0,0,0];for(let ge of pe)for(let we=0;we<3;we++)je[we]+=oe[ge*4+1+we]/pe.length;let Fe=Y.n/J.n*(Ce/re);me.get(ce).push({front:Y.front,x:Y.x+Se*Y.ax,y:Y.y+Se*Y.lieAcross+ve.y0*(Be/ve.h),z:Y.z+Se*Y.az,w:Ce,h:Be,plant:[Le(j.id+2e3,pe[0]),je[0],je[1],je[2]],clump:[ve.layer,(Fe<.75?Fe:Math.max(1,Math.round(Fe)))*(j.leaves||Le(j.id+3e3,pe[0])<.5?1:-1),Ae.flex,(Ae.turf?-1:1)*Ae.top],lie:Y.lieAcross})})}for(let[j,ce]of me){ce.sort((oe,pe)=>oe.front-pe.front);let de=ce.length,fe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},Ee=new Float32Array(de*4),Ae=new Float32Array(de*4);ce.forEach((oe,pe)=>{R.compose(_.set(oe.x,oe.y,oe.z),S.identity(),V.set(oe.w,oe.h,oe.w)),R.toArray(fe.matrices,pe*16),fe.data.set(oe.plant,pe*4),fe.xs[pe]=oe.x,fe.ys[pe]=oe.y,fe.zs[pe]=oe.z,fe.sizes[pe*2]=oe.w,fe.sizes[pe*2+1]=oe.h,Ee.set(oe.clump,pe*4),Ae[pe*4]=oe.lie}),G("clumps",Ge,v,fe,Uint32Array.from(fe.xs.keys()),j,{clumps:!0,total:de,over:1,leaves:null},[["iClump",Ee,4],["iLie",Ae,4]])}}no();let Ft=(u,I)=>{let W=0,te=u.length;for(;W<te;){let me=W+te>>1;u[me]<I?W=me+1:te=me}return W};function wt(){for(let u of z){let I=u.clumps?u.total:xe(u),W=u.leaves?Ve(u.leaves,u.leafShare):null;u.count=I;for(let te of u.meshes)te.count=Ft(te.userData.ranks,I),W!==null&&te.geometry.setDrawRange(0,W),te.userData.on=te.count>0,te.visible=te.userData.on}}let Tt=0,xt=()=>ie.on&&(Tt=performance.now()),kt=u=>a.define({tab:"Foliage",step:.01,...u});kt({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:bt,value:1,onChange:u=>(Me.reed=u,wt(),xt())}),kt({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:bt,value:Me.grass,onChange:u=>(Me.grass=u,wt(),xt())}),kt({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:Me.shrub,onChange:u=>(Me.shrub=u,wt(),xt())}),kt({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>h.uVegHeight.value=u}),kt({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>h.uVegVariation.value=u}),kt({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>h.uVegThrough.value=u}),kt({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>h.uVegBend.value=u}),kt({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(M.leftMass=u,wt(),xt())}),kt({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(M.bedPlumes=u,wt(),xt())}),kt({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>h.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:le.vegetation,onChange:u=>e.leveling()||(le.vegetation=u,wt(),xt())});let Rs=(u,I,W,te,me)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:I,value:W(ie),...me,onChange:j=>{e.leveling()||(te(ie,j),Tt=performance.now())}}),so={unit:"m",min:5,max:400,step:5},Oa=[["lod","Simpler plants with distance",u=>u.on,(u,I)=>u.on=!!I,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,I)=>u.reed[0]=I,so],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,I)=>u.reed[1]=I,so],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,I)=>u.grass[0]=I,so],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,I)=>u.grass[1]=I,so],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,I)=>u.shrub[0]=I,so],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,I)=>u.shrub[1]=I,so],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,I)=>u.mirror=I,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,I)=>u.clump=I,{min:2,max:12,step:1}]];for(let u of Oa)Rs(...u);wt();let na="";function sa(){let u=Math.max(1,h.uVegHeight.value),I=.3*h.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),W=Math.max(1,e.uniforms.uGroundScale.value),te=`${u.toFixed(2)} ${I.toFixed(2)} ${W.toFixed(2)}`;if(te!==na){na=te;for(let me of g)me.bound(u,I,W)}}sa();function ra(){Tt=0,no(),wt(),na="",sa(),e.invalidate()}let qa=()=>xt();return e.renderer.domElement.addEventListener("webglcontextrestored",qa),{group:b,update(){let u=O();ie.on&&!Tt&&Math.abs(Math.log2(u/gt))>.4&&(Tt=performance.now()),Tt&&(e.isShot||performance.now()-Tt>250)&&ra(),sa(),h.uVegPixel.value=u,m.uClumpLook.value.y=le.msaa?.15:.4},setQuality(u){le=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ie=ze(u.lod);for(let[I,,W]of Oa)e.showQuality(`quality.${I}`,W(ie));ra()},useLevels(u){return ie.on===u?!1:(ie.on=u,ra(),!0)},levels:()=>({lod:ie,bakedAngle:gt,layers:be.layers,kinds:D.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(I=>({layer:I.layer,n:I.group.length,w:I.w,h:I.h,y0:I.y0,front:I.place.front,spread:I.place.spread,deep:I.place.deep,rise:I.place.rise}))})),entries:z.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>be.read(u)}),describe(){return z.map(u=>{let I=u.meshes[0],W=I.geometry,te=Math.min(W.index.count,W.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:te,tris:te*u.count,pieces:u.meshes.length,reflected:I.layers.mask!==2,main:I.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",qa),o.remove(b);for(let u of z)for(let I of u.meshes)I.geometry.dispose(),I.dispose();for(let u of D)u.wide?.dispose();be.dispose(),Ge.dispose(),v.dispose(),x.dispose()}}}var Wa={};Qt(Wa,{create:()=>ki});var vs={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ta=.3,ws=-1.6,Ot=8;async function ys(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:i,z0:r,w:l,h:s}=t,c=(t.x1-i)/l,p=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,d=new Uint16Array(l*s),x=Math.ceil(l/Ot),v=Math.ceil(s/Ot),h=new Float32Array((x+1)*(v+1));for(let g=0;g<=v;g++){let M=r+Math.min(g*Ot,s)*p;for(let w=0;w<=x;w++)h[g*(x+1)+w]=a(i+Math.min(w*Ot,l)*c,M)}let m=f(ta);for(let g=0;g<v;g++){for(let M=0;M<x;M++){let w=g*(x+1)+M,T=h[w],y=h[w+1],R=h[w+x+1],S=h[w+x+2],E=Math.min(T,y,R,S),C=Math.max(T,y,R,S),_=Math.min(l,(M+1)*Ot),V=Math.min(s,(g+1)*Ot),D=E>=ta?m:C-E<1e-4&&C<-1?f(E):-1;for(let k=g*Ot;k<V;k++){let A=k*l;if(D>=0){d.fill(D,A+M*Ot,A+_);continue}let L=r+(k+.5)*p;for(let G=M*Ot;G<_;G++){let N=a(i+(G+.5)*c,L);d[A+G]=f(N>ta?ta:N<ws?ws:N)}}}o&&await o()}let b=new n.DataTexture(d,l,s,n.RedFormat,n.HalfFloatType);b.minFilter=b.magFilter=n.LinearFilter,b.wrapS=b.wrapT=n.ClampToEdgeWrapping,b.generateMipmaps=!1,b.colorSpace=n.NoColorSpace,b.needsUpdate=!0;let z=new n.Vector4(i,r,1/(t.x1-i),1/(t.z1-r));return{texture:b,map:z}}async function xs(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(i=>setTimeout(i,0)),t=performance.now())},n=await ys(e,vs.near,o),a=await ys(e,vs.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var Va={kMin:7,kMax:44};function bs(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),i=new Float32Array(224),r=0;for(let h=0;h<56;h++){let m=7*Math.pow(6.285714285714286,(h+a())/56),b=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),z=Math.round(m*Math.cos(b)),g=Math.round(m*Math.sin(b));z===0&&g===0&&(z=1);let M=.7+.6*a();i.set([z,g,M,a()*Math.PI*2],h*4),r+=.5*M*M}for(let h=0;h<56;h++)i[h*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:i}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new o.Mesh(new o.PlaneGeometry(2,2),s);c.frustumCulled=!1;let p=new o.Scene;p.add(c);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),d=n.getRenderTarget(),x=n.getActiveCubeFace(),v=n.getActiveMipmapLevel();return n.setRenderTarget(l),n.render(p,f),n.setRenderTarget(d,x,v),c.geometry.dispose(),s.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function ks(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var pi=`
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
}`;function Ms(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},i=new t.BufferGeometry;i.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=y=>new t.ShaderMaterial({defines:y,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:pi,fragmentShader:mi,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),s=r({}),c=new t.Mesh(i,s);c.frustumCulled=!1;let p=new t.Scene;p.add(c);let f=new t.OrthographicCamera(-1,1,1,-1,0,1),d=null,x=null,v=null,h=[],m={w:0,h:0,samples:-1};function b(){for(let y of[d,x,v])y&&y.dispose();d&&d.depthTexture&&d.depthTexture.dispose(),d=x=v=null}function z(y,R,S){if(y=Math.max(8,Math.round(y)),R=Math.max(8,Math.round(R)),S=Math.max(0,Math.min(S|0,o.capabilities.maxSamples||0)),d&&m.w===y&&m.h===R&&m.samples===S)return;b(),m={w:y,h:R,samples:S};let E=new t.DepthTexture(y,R);d=new t.WebGLRenderTarget(y,R,{type:t.HalfFloatType,samples:S,depthBuffer:!0,stencilBuffer:!1,depthTexture:E,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),d.texture.name="water reflection",h=[{atlas:null,y:0,h:R}];let C=[0,0],_=R;for(let D=1;D<=6;D++){_=Math.max(1,Math.ceil(_/2));let k=D&1;h.push({atlas:k,y:C[k],h:_}),C[k]+=_+2}let V={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};x=new t.WebGLRenderTarget(y,Math.max(1,C[1]),V),v=new t.WebGLRenderTarget(y,Math.max(1,C[0]),V),x.scissorTest=v.scissorTest=!0,a.tRefl.value=d.texture,a.tPyrA.value=x.texture,a.tPyrB.value=v.texture,a.uLvl.value[0].set(1,0,.5/R,1-.5/R);for(let D=1;D<=6;D++){let k=h[D],A=(k.atlas?x:v).height;a.uLvl.value[D].set(k.h/A,k.y/A,(k.y+.5)/A,(k.y+k.h-.5)/A)}}function g(y,R){let S=y.matrixWorld.elements;n.matrix.set(-S[0],S[4],S[8],S[12],S[1],-S[5],-S[9],2*R-S[13],-S[2],S[6],S[10],S[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=y.near,n.far=y.far,n.fov=y.fov,n.aspect=y.aspect;let E=n.projectionMatrix.copy(y.projectionMatrix),C=E.elements;for(let P of[0,4,8,12,1,5,9,13])C[P]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*m.h*Math.abs(C[5]),m.h);let _=n.matrixWorld.elements,V=_[1],D=_[5],k=_[9],A=_[13]-R+.003,L=(Math.sign(V)+C[8])/C[0],G=(Math.sign(D)+C[9])/C[5],N=(1+C[10])/C[14],F=2/(V*L+D*G-k+A*N);C[2]=V*F,C[6]=D*F,C[10]=k*F+1,C[14]=A*F,n.projectionMatrixInverse.copy(E).invert(),l.uniforms.uProjXY.value.set(C[0],C[5],C[8],C[9]),l.uniforms.uProjZ.value.set(C[2],C[6],C[10],C[14])}let M=new t.Color;function w(y,R,S){if(!d)return!1;R.updateMatrixWorld();let E=R.matrixWorld.elements;if(E[13]<=S+.02)return!1;let C=R.projectionMatrix.elements,_=-Math.abs(E[1])*((1+Math.abs(C[8]))/C[0])-Math.abs(E[5])*((1+Math.abs(C[9]))/C[5])-E[9];if(R.isPerspectiveCamera&&_>=0)return!1;g(R,S);let V=o.getRenderTarget(),D=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),A=o.xr.enabled,L=o.shadowMap.autoUpdate,G=o.autoClear;o.getClearColor(M);let N=o.getClearAlpha(),F=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(d),o.clear(!0,!0,!1),e.culler.run(n),o.render(y,n),e.pass=F;for(let P=1;P<=6;P++){let B=h[P-1],H=h[P],K=P===1?d:B.atlas?x:v,$=H.atlas?x:v,se=P===1?l:s;se.uniforms.tSrc.value=K.texture,se.uniforms.uSrc.value.copy(a.uLvl.value[P-1]),P===1&&(se.uniforms.uSrc.value.set(1,0,0,1),se.uniforms.tDepth.value=d.depthTexture),se.uniforms.uTexel.value=1/K.height,se.uniforms.uSide.value=P>=4?(P&1?1:-1)*.1*2**P/m.w:0,c.material=se,$.viewport.set(0,H.y,m.w,H.h),$.scissor.set(0,H.y,m.w,H.h),o.setRenderTarget($),o.render(p,f)}}finally{e.pass=F,o.setRenderTarget(V,D,k),o.xr.enabled=A,o.shadowMap.autoUpdate=L,o.autoClear=G,o.setClearColor(M,N)}return!0}function T(){b(),i.dispose(),s.dispose(),l.dispose()}return{uniforms:a,mirror:n,setSize:z,render:w,dispose:T,levels:6,overscan:1.08,get target(){return d},get atlases(){return[x,v]}}}var Ss=`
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
}`,oo={VERT:gi,WATER_FRAG:vi,LAND_FRAG:wi,BED_FRAG:yi};var ao=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],Ts=680,xi=.22,Ke={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function bi(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let s of t)n.set([s,0,l],3*a++);let i=[];for(let l=0;l<o.length-1;l++)for(let s=0;s<t.length-1;s++){let c=l*t.length+s,p=c+t.length;i.push(c,p,c+1,c+1,p,p+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(i),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function ki(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:i}=e,r=e.CONFIG.LEVELS.water,l=await xs(e),s=bs(e),c=Ms(e),p={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...p,...c.uniforms,tRipple:{value:s.texture},uLayerMat:{value:ao.map(()=>new t.Vector4)},uLayerOff:{value:ao.map(()=>new t.Vector2)},uLayerAxis:{value:ao.map(()=>new t.Vector4)},uLayerAmp:{value:ao.map(S=>S.amp)},uLayerSwell:{value:ao.map(S=>S.swell)},uLayerLane:{value:ao.map(S=>S.lane)},uReflection:{value:Ke.reflection},uDistortion:{value:Ke.distortion},uRoughness:{value:Ke.roughness},uBrightness:{value:Ke.brightness},uDepthDarkening:{value:Ke.depthDarkening},uPatches:{value:Ke.patches},uLanes:{value:Ke.lanes},uWavelets:{value:Ke.wavelets},uStreaks:{value:Ke.streaks},uFarGold:{value:Ke.farGold},uNearRed:{value:Ke.nearRed},uFarPale:{value:Ke.farPale},uLineThin:{value:Ke.lineThin},uMillMirror:{value:Ke.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ke.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(Ts,0)},uDebug:{value:+(e.options?.wdebug||0)}},d=bi(t),x=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:oo.VERT,fragmentShader:oo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),v=new t.Mesh(d,x);v.name="water",v.position.y=r,v.frustumCulled=!1,v.renderOrder=-500,v.layers.set(i.MAIN_ONLY);let h=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...p},vertexShader:oo.VERT,fragmentShader:oo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),m=new t.Mesh(d,h);m.name="water land mask",m.position.y=r+.02,m.frustumCulled=!1,m.layers.set(i.REFLECTION_ONLY);let b=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:p.uGroundColor},vertexShader:oo.VERT,fragmentShader:oo.BED_FRAG,toneMapped:!1}),z=new t.Mesh(d,b);z.name="water bed",z.position.y=r-.12,z.frustumCulled=!1,z.renderOrder=11,z.layers.set(i.MAIN_ONLY),o.add(z,v,m);let g=(S,E,C)=>n.define({id:`water.${S}`,tab:"Water",label:E,...C});g("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ke.reflection,onChange:S=>f.uReflection.value=S}),g("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ke.brightness,onChange:S=>f.uBrightness.value=S}),g("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ke.roughness,onChange:S=>f.uRoughness.value=S}),g("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ke.distortion,onChange:S=>f.uDistortion.value=S}),g("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ke.rippleSize}),g("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ke.rippleSpeed}),g("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ke.patches,onChange:S=>f.uPatches.value=S}),g("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ke.lanes,onChange:S=>f.uLanes.value=S}),g("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ke.wavelets,onChange:S=>f.uWavelets.value=S}),g("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ke.streaks,onChange:S=>f.uStreaks.value=S}),g("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ke.lineThin,onChange:S=>f.uLineThin.value=S}),g("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ke.farGold,onChange:S=>f.uFarGold.value=S}),g("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ke.nearRed,onChange:S=>f.uNearRed.value=S}),g("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ke.farPale,onChange:S=>f.uFarPale.value=S}),g("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ke.millMirror,onChange:S=>f.uMillMirror.value=S}),g("tint","Water color",{group:"Depth",type:"color",value:[...Ke.tint],scale:.25,onChange:S=>f.uTint.value.setRGB(S[0],S[1],S[2])}),g("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ke.depthDarkening,onChange:S=>f.uDepthDarkening.value=S});let M=S=>S-Math.floor(S),w=Math.sqrt(Va.kMin*Va.kMax);function T(S){let E=a.uWindDir.value,C=Math.atan2(E.y,E.x),_=n.get("water.rippleSize"),V=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));ao.forEach((k,A)=>{let L=C+k.rot,G=Math.cos(L),N=Math.sin(L),F=k.tile*_;f.uLayerAxis.value[A].set(G,N,-N,G),f.uLayerMat.value[A].set(G/F,N/F,-N/F,G/F);let P=ks(F/w)*V*k.pace;f.uLayerOff.value[A].set(M(k.u0-P*S/F),k.v0)});let D=S*a.uWindSpeed.value*.1;f.uPatchMap.value.set(E.x*D,E.y*D,Math.max(.5,Math.sqrt(_))),f.uFray.value.set(Ts/Math.sqrt(_),S*xi*V)}function y(){let S=e.quality;c.setSize(e.size.width*S.reflectionScale,e.size.height*S.reflectionScale,Math.min(4,Math.max(2,S.msaa)))}y(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:S=>e.leveling()||(e.quality.reflectionScale=S,y(),R=!1)}),T(0);let R=!1;return{mesh:v,reflection:c,framesToConverge:1,update(S,E){T(E)},prerender(){let S=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(S[0],S[5]),!(e.skipMirror&&R)){v.visible=!1,z.visible=!1;try{R=c.render(o,e.camera,r)}finally{v.visible=!0,z.visible=!0}}},resize(){y(),R=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),y(),R=!1},dispose(){o.remove(z,v,m),d.dispose(),x.dispose(),h.dispose(),b.dispose(),c.dispose(),s.dispose(),l.dispose()}}}var{FRAME:Lo,CAMERA:Et,SUN:oa,WIND:aa,ATMOSPHERE:Yt,LIGHT:Cs,POST:Rt,QUALITY:Fo}=Go,yt=Math.PI/180,Ht=["sky","terrain","windmills","vegetation","water"],Mi={sky:xa,terrain:ka,windmills:za,vegetation:Ia,water:Wa},Si=Oe.REVISION,Ti=["low","medium","high"];function zs(e,t){let o=Fo[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}async function Ci(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(O=>setTimeout(O,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),i=Fo[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(C.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,c=null;tn(Mn);let p=en(),f=p.uniforms,d=rn(),x={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function v(){x.taken||(x.taken=!0,x.autoClear=t.autoClear,t.getClearColor(x.color),x.alpha=t.getClearAlpha(),x.autoReset=t.info.autoReset,x.toneMapping=t.toneMapping,x.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function h(){x.taken&&(x.taken=!1,t.autoClear=x.autoClear,t.setClearColor(x.color,x.alpha),t.info.autoReset=x.autoReset,t.toneMapping=x.toneMapping,t.setRenderTarget(x.target))}v();let m=new Oe.Scene,b=null,z=O=>{let ee=We=>{if(We!==b){O(We);for(let q of We.children)ee(q)}};ee(m)},g=new Oe.PerspectiveCamera(Et.fovY,Lo.aspect,Et.near,Et.far);g.rotation.order="YXZ";let M={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};g.layers.enable(M.MAIN_ONLY);let w=new Oe.DirectionalLight(16777215,0);m.add(w,w.target);let T=new Oe.HemisphereLight(16777215,7829367,0);m.add(T);let y=pn(t,d,{skyMask:!0}),R=new Oe.TextureLoader;R.setCrossOrigin("anonymous");let S=[],E=[],C={THREE:Oe,CONFIG:Go,renderer:t,scene:m,camera:g,params:d,shared:p,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:M,pass:"main",culler:gn(Oe),eye:{x:Et.position[0],z:Et.position[2],facing:Et.yawDeg*yt},quality:{...Fo[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:w,fillLight:T,rng:sn,applyHaze:O=>ua(O,p),addSharedUniforms:O=>an(O,p),windStrengthAt:(O,ee)=>nn(p,O,ee),groundHeight:jo,groundKind:va,ground:{height:jo,kind:va,pathMask:Ko,millLandDistance:Uo,shoreWobble:xo,noise2:tt},loadTexture(O,ee={}){let We,q=new Promise(Re=>We=Re),he=R.load(e.textureBase+O,We,void 0,()=>{console.warn(`Kinderdijk scene: texture ${O} did not load`),We()});return S.push(q),E.push(he),he.colorSpace=ee.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,he.wrapS=he.wrapT=Oe.RepeatWrapping,ee.repeat&&he.repeat.set(ee.repeat[0],ee.repeat[1]),he.anisotropy=ee.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),he},envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){C.accumEpoch++,C.accumFrame=0},refreshMaterials(){z(O=>{if(O.material)for(let ee of Array.isArray(O.material)?O.material:[O.material])ee&&!ee.userData.noHaze&&ua(ee,p)})}};l(),zi(C);let _=!1;C.leveling=()=>_,C.showQuality=(O,ee)=>{d.setDefault(O,ee);let We=_;_=!0,d.set(O,ee),_=We};let V=e.view||{},D=O=>O&&O.width>0&&O.height>0?{w:Math.round(O.width),h:Math.round(O.height)}:null,k={cssW:V.width>0?V.width:2,cssH:V.height>0?V.height:2,dpr:V.dpr||1,most:V.most>0?V.most:1/0,share:1,out:D(V.out)},A=null;function L(O){let ee=zs(i,{width:k.cssW,height:k.cssH,dpr:k.dpr,coarse:e.coarse}),We=Math.min(ee,k.most),q=Math.max(2,Math.round(k.cssW*We)),he=Math.max(2,Math.round(k.cssH*We)),Re=k.out?Math.max(q,k.out.w):q,$e=k.out?Math.max(he,k.out.h):he;if(!O&&q===C.size.width&&he===C.size.height&&y.sceneTarget){y.setShare(k.share),A&&(A.width!==Re||A.height!==$e)&&A.setSize(Re,$e);return}C.size.width=q,C.size.height=he,y.setSize(q,he,C.quality.msaa,C.quality.drawScale),y.setShare(k.share),A?A.setSize(Re,$e):(A=new Oe.WebGLRenderTarget(Re,$e,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),A.texture.name="kinderdijk output"),g.aspect=k.cssW/k.cssH;for(let lt of Ht)C.modules[lt]?.resize?.(q,he);C.invalidate()}let G=O=>g.aspect>Lo.aspect?2*Math.atan(Math.tan(O*yt/2)*Lo.aspect/g.aspect)/yt:O;function N(){g.position.set(d.get("cam.x"),d.get("cam.y"),d.get("cam.z")),g.rotation.set(d.get("cam.pitch")*yt,d.get("cam.yaw")*yt,0);let O=d.get("cam.fov"),ee=O;g.aspect>Lo.aspect&&(ee=2*Math.atan(Math.tan(O*yt/2)*Lo.aspect/g.aspect)/yt),g.fov!==ee&&(g.fov=ee),g.updateProjectionMatrix(),g.updateMatrixWorld(!0)}let F=null,P=null,B=!1;function H(){if(!B){B=!0,c&&(c.textContent="",c.classList.remove("kd-root"),s=c=null),v();for(let O of Ht)C.modules[O]?.dispose?.();F&&F.dispose(),P&&P.before(g,null,!1),b&&m.remove(b),b=null,z(O=>{if(O.geometry&&O.geometry.dispose(),O.material)for(let ee of Array.isArray(O.material)?O.material:[O.material])ee&&ee.dispose()});for(let O of E)O.dispose();y.dispose(),A&&A.dispose(),v(),h()}}e.onTeardown&&e.onTeardown(H);let K=async()=>{if(h(),await o(),B||a())throw new Error("Kinderdijk scene: the build was called off");v()};C.mirrorNeed=yn(C);try{L(!0),N();let O=0;n(O,Ht.length+1);for(let ee of Ht)await K(),C.modules[ee]=await Mi[ee].create(C)||{},n(++O,Ht.length+1);C.refreshMaterials(),F=Sn(C),P=bn(C)}catch(O){throw H(),O}let $=()=>{_||(C.quality.drawScale=d.get("quality.temporal")?d.get("quality.drawScale"):null,v(),L(!0),h())};d.on("quality.temporal",$),d.on("quality.drawScale",$),d.on("quality.still",O=>_||(C.quality.still=O)),d.onAny(O=>{O.startsWith("tools.")&&O!=="tools.quality"||(C.invalidate(),O.startsWith("cam.")||C.lookEpoch++,(O.startsWith("light.sun")||O.startsWith("sky.")||O==="light.ambient")&&(C.envDirty=!0))});let se={0:"off",2:"2x",4:"4x"};function Z(O,ee){if(!Fo[O])return!1;ee&&ee.samples!==void 0&&(r=ee.samples),i=O,Object.assign(C.quality,Fo[O]),l(),C.showQuality("quality.pixelRatio",C.quality.pixelRatio),C.showQuality("quality.msaa",se[C.quality.msaa]||"off"),C.showQuality("quality.temporal",C.quality.drawScale!==null),C.showQuality("quality.still",!!C.quality.still),C.quality.drawScale!==null&&C.showQuality("quality.drawScale",C.quality.drawScale),v();for(let We of Ht)C.modules[We]?.setQuality?.(C.quality);return L(!0),!0}let ne=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),le=new Oe.Matrix4,Me=-1,Ve=-1,xe=0,ze=0,ie={calls:0,triangles:0};function be(O,ee,We=!1){C.time=ee,f.uTime.value=ee,N(),g.updateMatrixWorld();let q=!ne.equals(g.matrixWorld)||!le.equals(g.projectionMatrix),he=Me===C.accumEpoch&&!q,Re=Math.abs(ee-xe)>.5?0:Ve!==C.lookEpoch?3:void 0;Ve=C.lookEpoch,f.uMoved.value.set(xe,C.size.width),xe=ee,ne.copy(g.matrixWorld),le.copy(g.projectionMatrix),Me=C.accumEpoch,C.skipMirror=he&&(C.frame&1)===1&&!F.active,t.info.reset(),C.mirrorNeed.update(g,f.uGroundScale.value===1&&(!d.has("terrain.treeLine")||d.get("terrain.treeLine")===1)),F.update(g);for(let lt of Ht)C.modules[lt]?.update?.(O,ee);for(let lt of Ht)C.modules[lt]?.prerender?.(C);C.culler.run(g);let $e=P.before(g,y.temporal,!q&&Re===void 0);y.render(m,g,{grainSeed:C.frame%97,bloom:C.quality.bloom,keepBloom:he&&(C.frame&1)===0,moved:q,restart:Re,gathering:f.uGather,rotors:C.modules.windmills?.rotors,output:A,hold:We}),$e&&$e(),ie.calls=t.info.render.calls,ie.triangles=t.info.render.triangles,C.frame++,C.accumFrame++}try{if(h(),await Promise.all(S),B||a())throw new Error("Kinderdijk scene: the build was called off");try{v(),t.setRenderTarget(y.sceneTarget);let O=t.compileAsync(m,g);t.setRenderTarget(null),h(),await O}catch(O){console.warn("Kinderdijk scene: shaders are built by the first frame instead",O)}await K(),be(0,0),n(Ht.length+1,Ht.length+1),h()}catch(O){throw H(),O}let Ge=()=>{let O=f.uSunDir.value,ee=O.clone().transformDirection(g.matrixWorldInverse);return{sunDir:[O.x,O.y,O.z],sunView:[ee.x,ee.y,ee.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:d.has("light.glare")?d.get("light.glare"):Rt.glare}};N(),g.updateMatrixWorld();let He=Ge(),_e={fov:Jt.fovY,matrixWorld:g.matrixWorld.clone()},De=new Oe.Matrix4;return{ctx:C,params:d,get quality(){return i},setQuality(O){if(B)return!1;let ee=Z(O);return h(),ee},resize(O,ee,We,q,he){B||!(O>0&&ee>0)||(k.cssW=O,k.cssH=ee,k.dpr=We||1,k.most=q>0?q:1/0,k.out=D(he),v(),L(!1),h())},setShare(O){O=Math.round(Math.min(1,Math.max(.5,O))*100)/100,O!==k.share&&(k.share=O,y.setShare(O))},get share(){return k.share},setFlock(O){F.setTexture(O)},world(O){if(B)return;let ee=Math.min(.1,Math.max(0,O||0));ze+=ee,v(),be(ee,ze,!0),h()},veil(){if(B||!y.held)return null;v();let O=y.veil();return h(),O},finish(O){B||!y.held||(v(),t.info.reset(),y.finish(O||null),ie.calls+=t.info.render.calls,ie.triangles+=t.info.render.triangles,h())},hdr:{get texture(){return y.held?y.held.picture:null},get width(){return C.size.width},get height(){return C.size.height}},depth:{get texture(){let O=y.sceneTarget&&y.sceneTarget.depthTexture;return O||null},get width(){return y.sceneTarget?y.sceneTarget.width:0},get height(){return y.sceneTarget?y.sceneTarget.height:0},near:Jt.near,far:Jt.far},get light(){return{...Ge(),was:He}},adopt(O){B||(b&&b!==O&&m.remove(b),b=O||null,b&&m.add(b))},get built(){return{camera:_e.matrixWorld.elements.slice()}},get lens(){let O=1/Math.tan(G(_e.fov)*yt/2);return{x:O/g.aspect,y:O}},get cameraMoved(){g.updateMatrixWorld();let O=Math.tan(_e.fov*yt/2)/Math.tan(d.get("cam.fov")*yt/2);De.copy(g.matrixWorldInverse).multiply(_e.matrixWorld);let ee=Math.abs(O-1)<1e-6;for(let We=0;ee&&We<16;We++)ee=Math.abs(De.elements[We]-(We%5===0?1:0))<1e-6;return ee?null:{view:De.elements.slice(),zoom:O}},frame(O){if(B)return;let ee=Math.min(.1,Math.max(0,O||0));ze+=ee,v(),be(ee,ze),h()},output:{get texture(){return A.texture},get width(){return A.width},get height(){return A.height}},glare:{get texture(){return y.bloomTexture?y.bloomTexture:null},get keep(){return 1-d.get("light.glare")*2.3},get exposure(){return d.get("light.exposure")}},get grade(){return{exposure:d.get("light.exposure"),contrast:d.get("light.contrast"),saturation:d.get("light.saturation")}},setting(O,ee){return ee!==void 0&&d.set(O,ee),d.get(O)},panel(O){if(B||!O)return null;if(!s){if(!document.getElementById("kd-panel-css")){let ee=document.createElement("style");ee.id="kd-panel-css",ee.textContent=un,document.head.appendChild(ee)}O.classList.add("kd-root"),c=O,s=cn(O,d,{open:!1})}return s},stats(){return{time:ze,calls:ie.calls,triangles:ie.triangles,size:{...C.size},quality:i,share:k.share,programs:t.info.programs?.length??0}},dispose:H}}function zi(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),i=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:i(Yt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:i(Yt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:i(Yt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:i(Yt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Yt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*yt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Yt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*yt)}),a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:1,onChange:c=>o.uHaze.value.x=Yt.hazeDensity*c}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Yt.hazeHeight,onChange:c=>o.uHaze.value.y=c}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)});let r=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...mo(t.get("light.sunDirection"),c));let p=t.get("light.sunColor");o.uSunColor.value.setRGB(p[0],p[1],p[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,n.color.setRGB(p[0],p[1],p[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:oa.elevationDeg,onChange:r}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:oa.azimuthDeg,onChange:r}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:i(oa.color),onChange:r}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:oa.intensity,onChange:r}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let l=()=>{let c=t.get("light.fillColor"),p=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=p*Math.PI,o.uFillLight.value.setRGB(c[0]*p,c[1]*p,c[2]*p)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Cs.fill,onChange:l}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:i(Cs.fillColor),onChange:l}),l(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Rt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Rt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Rt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Rt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Rt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Rt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Rt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Rt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Rt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Rt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Rt.grainColor}),r();let s=Math.atan2(aa.dir[0],aa.dir[1])/yt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:aa.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(s),onChange:c=>o.uWindDir.value.set(Math.sin(c*yt),Math.cos(c*yt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:aa.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Et.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Et.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Et.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Et.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Et.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Et.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return Ns(Ri);})();
