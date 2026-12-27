var KinderdijkScene=(()=>{var ur=Object.create;var $o=Object.defineProperty;var hr=Object.getOwnPropertyDescriptor;var dr=Object.getOwnPropertyNames;var fr=Object.getPrototypeOf,pr=Object.prototype.hasOwnProperty;var mr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},so=(e,t)=>{for(var o in t)$o(e,o,{get:t[o],enumerable:!0})},mn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of dr(t))!pr.call(e,a)&&a!==o&&$o(e,a,{get:()=>t[a],enumerable:!(n=hr(t,a))||n.enumerable});return e};var Qt=(e,t,o)=>(o=e!=null?ur(fr(e)):{},mn(t||!e||!e.__esModule?$o(o,"default",{value:e,enumerable:!0}):o,e)),gr=e=>mn($o({},"__esModule",{value:!0}),e);var Vt=mr((G0,gn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");gn.exports=THREE});var P0={};so(P0,{QUALITY_NAMES:()=>cn,REVISION:()=>D0,create:()=>L0,pictureScale:()=>nr});var Oe=Qt(Vt());var Yo={};so(Yo,{ATMOSPHERE:()=>Pt,CAMERA:()=>ro,FRAME:()=>vr,LANDMARKS:()=>Mr,LAYOUT:()=>Lt,LEVELS:()=>Wt,LIGHT:()=>xr,MILLS:()=>yr,MILL_HUB_OFFSET:()=>Ma,MILL_SHAFT_TILT_DEG:()=>vn,POST:()=>br,QUALITY:()=>kr,SEED:()=>Sa,SUN:()=>po,WIND:()=>Jt,cameraForward:()=>wr,millFrame:()=>Sr,sunDirection:()=>To});var vr={width:2752,height:1536,aspect:1.7916666666666667},ro={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function wr(e=ro.yawDeg,t=ro.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var po={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function To(e=po.azimuthDeg,t=po.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var Jt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Wt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Lt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},vn=13,Ma=3.6,yr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Pt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60},xr={fill:.18,fillColor:[.8,.9,1]},br={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},kr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.2,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.4,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},Sa=20261222,Mr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Sr(e){let t=e.yawDeg*Math.PI/180,o=vn*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*Ma,e.ground+e.hub,e.z+n[2]*Ma]}}var ft=Qt(Vt());var wn=Math.PI/180;function bn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new ft.Vector2(0,1)},uWindDir:{value:new ft.Vector2(Jt.dir[0],Jt.dir[1])},uWindSpeed:{value:Jt.speed},uWindGust:{value:new ft.Vector3(Jt.gust,Jt.gustScale,Jt.gustSpeed)},uSunDir:{value:new ft.Vector3(...To())},uSunColor:{value:new ft.Color(...po.color).multiplyScalar(po.intensity)},uAmbient:{value:1},uFillLight:{value:new ft.Color(0,0,0)},uSkyZenith:{value:new ft.Color(...Pt.zenith)},uSkyMid:{value:new ft.Color(...Pt.mid)},uSkyHorizon:{value:new ft.Color(...Pt.horizon)},uGlowColor:{value:new ft.Color(...Pt.glow)},uGlowShape:{value:new ft.Vector2(Pt.glowWidthDeg*wn,Math.sin(Pt.glowHeightDeg*wn))},uHaze:{value:new ft.Vector2(Pt.hazeDensity,Pt.hazeHeight)},uHazeTint:{value:new ft.Color(1,1,1)},uGroundScale:{value:1}}}}var Tr=`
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
`,Cr=`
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
`,zr=`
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
`,yn=!1;function kn(e){yn||(yn=!0,ft.ShaderChunk.kd_shared_pars=Tr,ft.ShaderChunk.kd_wind=Cr,ft.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,ft.ShaderChunk.kd_haze=zr)}function Qo(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,c){o&&o.call(this,a,c),Object.assign(a.uniforms,Mn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function Mn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function Sn(e,t){Object.assign(e.uniforms,Mn(t.uniforms,e.uniforms))}function Xo(e){return e-Math.floor(e)}function Zo(e,t){let o=Xo(e*.1031),n=Xo(t*.1031),a=Xo(e*.1031),c=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=c,n+=c,a+=c,Xo((o+n)*a)}function xn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,c=t-n,r=a*a*(3-2*a),i=c*c*(3-2*c),s=Zo(o,n),l=Zo(o+1,n),h=Zo(o,n+1),f=Zo(o+1,n+1);return s+(l-s)*r+(h-s)*i+(s-l-h+f)*r*i}function Tn(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,c=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*c)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*c)/a.uWindGust.value.y,s=xn(r,i)*.65+xn(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function Cn(e=""){let t=Sa>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,c)=>a+(c-a)*n(),n.int=(a,c)=>Math.floor(n.range(a,c+1)),n.gauss=()=>{let a=0,c=0;for(;a===0;)a=n();for(;c===0;)c=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*c)},n.pick=a=>a[Math.floor(n()*a.length)],n}var Co=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function zn(){let e=new Map,t=new Map,o=new Set;function n(m){if(e.has(m.id))throw new Error(`Parameter defined twice: ${m.id}`);if(!Co.includes(m.tab))throw new Error(`Unknown tab "${m.tab}" for ${m.id}`);let v={type:"range",...m};return v.default=Ta(v.value),e.set(v.id,v),v.onChange&&i(v.id,v.onChange),v}function a(m){let v=e.get(m);if(!v)throw new Error(`Unknown parameter: ${m}`);return v.value}function c(m,v,T={}){let A=e.get(m);if(!A)return!1;if(A.type==="range"){if(v=Number(v),!Number.isFinite(v))return!1;T.unclamped||(v=Math.min(A.max,Math.max(A.min,v)))}return A.value=v,T.silent||r(m,v),!0}function r(m,v){let T=t.get(m);if(T)for(let A of T)A(v,m);for(let A of o)A(m,v)}function i(m,v){return t.has(m)||t.set(m,new Set),t.get(m).add(v),()=>t.get(m).delete(v)}function s(m){return o.add(m),()=>o.delete(m)}function l(m){let v=e.get(m);v&&v.type==="button"&&r(m,!0)}function h(m){for(let v of e.values())m&&v.tab!==m||v.type==="button"||v.type==="readout"||v.noReset||c(v.id,Ta(v.default))}function f(m=!1){let v={};for(let T of e.values())T.type==="button"||T.type==="readout"||T.noExport||m&&JSON.stringify(T.value)===JSON.stringify(T.default)||(v[T.id]=T.value);return v}function d(m){for(let v in m)e.has(v)&&c(v,m[v])}function x(m){let v=[...e.values()].filter(T=>!m||T.tab===m);return m?v.sort((T,A)=>(T.order||0)-(A.order||0)):v}function g(m,v){let T=e.get(m);T&&(T.default=Ta(v))}return{define:n,get:a,set:c,on:i,onAny:s,press:l,reset:h,exportValues:f,importValues:d,list:x,setDefault:g,has:m=>e.has(m)}}function Ta(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Rn="kinderdijk.panel.v1";function Rr(){try{return JSON.parse(localStorage.getItem(Rn))||{}}catch{return{}}}function Er(e){try{localStorage.setItem(Rn,JSON.stringify(e))}catch{}}function je(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Ar(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function Jo(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function Dr(e,t=[0,0,0]){let o=Math.max(e[0],e[1],e[2]),n=o-Math.min(e[0],e[1],e[2]);if(o<=0)return[t[0],t[1],0];if(n<=1e-9)return[t[0],0,o];let a=o===e[0]?(e[1]-e[2])/n%6:o===e[1]?(e[2]-e[0])/n+2:(e[0]-e[1])/n+4;return a*=60,[a<0?a+360:a,n/o,o]}function ea(e,t,o){let n=a=>{let c=(a+e/60)%6;return o*(1-t*Math.max(0,Math.min(c,4-c,1)))};return[n(5),n(3),n(1)]}function En(e,t,o={}){let n=Rr(),a=o.open??!1,c=Co.includes(n.tab)?n.tab:Co[0],r=new Map,i=je("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[je("span",{class:"kd-toggle-dot"}),je("span",{text:"Debug"})]),s=je("div",{class:"kd-tabs",role:"tablist"}),l=je("div",{class:"kd-body",role:"tabpanel"}),h=je("span",{class:"kd-status","aria-live":"polite"}),f=je("button",{type:"button",class:"kd-btn",text:"Reset tab"}),d=je("button",{type:"button",class:"kd-btn",text:"Reset all"}),x=je("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),g=je("div",{class:"kd-footer"},[f,d,x,h]),m=je("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});m.hidden=!0;let v=je("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,l,m,g]);v.hidden=!0,e.append(i,v);let T=new Map;for(let p of Co){let M=je("button",{type:"button",class:"kd-tab",role:"tab",text:p});M.addEventListener("click",()=>k(p)),T.set(p,M),s.append(M)}function A(p){a=p,v.hidden=!a,i.setAttribute("aria-expanded",String(a)),i.classList.toggle("is-open",a),a&&(w(),T.get(c).scrollIntoView({block:"nearest",inline:"center"}))}i.addEventListener("click",()=>A(!a));function k(p){c=p,n.tab=p,Er(n),w(),T.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function w(){for(let[S,R]of T)R.classList.toggle("is-active",S===c),R.setAttribute("aria-selected",String(S===c));r.clear(),l.textContent="",m.hidden=!0;let p=t.list(c).filter(S=>!S.hidden);if(!p.length){l.append(je("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let M=null;for(let S of p)S.group&&S.group!==M&&(M=S.group,l.append(je("h3",{class:"kd-group",text:M}))),l.append(y(S))}function y(p){let M=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let H=je("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return H.addEventListener("click",()=>t.press(p.id)),je("div",{class:"kd-row kd-row-button"},[H])}let S=je("label",{class:"kd-label",for:M,text:p.label});if(p.type==="readout"){let H=je("output",{class:"kd-readout",id:M});return r.set(p.id,()=>H.textContent=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[S,H])}if(p.type==="toggle"){let H=je("input",{type:"checkbox",id:M,class:"kd-check"});return H.addEventListener("change",()=>t.set(p.id,H.checked)),r.set(p.id,()=>H.checked=!!t.get(p.id)),r.get(p.id)(),je("div",{class:"kd-row kd-row-toggle"},[S,H])}if(p.type==="select"){let H=je("select",{id:M,class:"kd-select"});for(let N of p.options){let D=typeof N=="object"?N.value:N,b=typeof N=="object"?N.label:N;H.append(je("option",{value:D,text:b}))}return H.addEventListener("change",()=>t.set(p.id,H.value)),r.set(p.id,()=>H.value=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[S,H])}if(p.type==="color"){let H=p.scale??1,N=je("span",{class:"kd-color-chip"}),D=je("button",{type:"button",id:M,class:"kd-color","aria-expanded":"false","aria-controls":`${M}-hsb`},[N]),b=je("div",{class:"kd-hsb",id:`${M}-hsb`});b.hidden=!0;let E=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],L=[0,0,0],P=!1,V=()=>t.get(p.id).map(F=>Math.min(1,Math.max(0,F/H)));return E.forEach((F,B)=>{let _=`${M}-${F.name.toLowerCase()}`;F.input=je("input",{type:"range",id:_,class:"kd-range",min:0,max:F.max,step:F.step}),F.out=je("output",{class:"kd-value",for:_}),F.input.addEventListener("input",()=>{L[B]=parseFloat(F.input.value),P=!0,t.set(p.id,ea(...L).map(O=>O*H)),P=!1}),b.append(je("label",{class:"kd-label",for:_,text:F.name}),F.input,F.out)}),D.addEventListener("click",()=>{b.hidden=!b.hidden,D.setAttribute("aria-expanded",String(!b.hidden))}),r.set(p.id,()=>{let F=V();N.style.background=Jo(F),P||(L=Dr(F,L));let[B,_,O]=L;E.forEach((U,K)=>{P||(U.input.value=L[K]),U.out.textContent=K===0?`${Math.round(B)}${U.unit}`:`${Math.round(L[K]*100)}${U.unit}`}),E[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),E[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${Jo(ea(B,0,O))}, ${Jo(ea(B,1,O))})`),E[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${Jo(ea(B,_,1))})`)}),r.get(p.id)(),je("div",{class:"kd-row kd-row-color"},[S,D,b])}let R=je("input",{type:"range",id:M,class:"kd-range",min:p.min,max:p.max,step:p.step??.01}),C=je("output",{class:"kd-value",for:M});return R.addEventListener("input",()=>t.set(p.id,parseFloat(R.value))),r.set(p.id,()=>{let H=t.get(p.id);R.value=H,C.textContent=Ar(H,p.step??.01)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),je("div",{class:"kd-row kd-row-range"},[S,R,C])}t.onAny(p=>{let M=r.get(p);M&&M()});function z(p){h.textContent=p,clearTimeout(z.t),z.t=setTimeout(()=>h.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(c),z(`${c} reset`)}),d.addEventListener("click",()=>{t.reset(),z("All reset")}),x.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),z("Copied")}catch{m.hidden=!1,m.value=p,m.focus(),m.select(),z("Select and copy")}}),A(a),{setOpen:A,selectTab:k,refresh:w,get isOpen(){return a},get activeTab(){return c},setVisible(p){e.style.display=p?"":"none"}}}var An=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var et=Qt(Vt());var at=Qt(Vt()),Ln=16;function Dn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var Fr=Array.from({length:Ln},(e,t)=>[Dn(t+1,2)-.5,Dn(t+1,3)-.5]),Pr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,_r=`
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
}`;function Fn(e){let t=new at.ShaderMaterial({vertexShader:Pr,fragmentShader:_r,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new at.Vector3},uHub:{value:Array.from({length:5},()=>new at.Vector2)},uTurn:{value:Array.from({length:5},()=>new at.Vector4)},uFull:{value:new at.Vector2(1,1)},uSmall:{value:new at.Vector2(1,1)},uShift:{value:new at.Vector2},uTake:{value:new at.Vector4(.2,1,0,1.25)},uUnproject:{value:new at.Matrix4},uPastVP:{value:new at.Matrix4},uEye:{value:new at.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new at.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,c=0,r=0,i=new at.Matrix4,s=new at.Matrix4,l=[];function h(f){let{x:d,y:x}=o.uFull.value;f.forEach((g,m)=>{if(m>=o.uHub.value.length)return;let v=g.rotation.z,T=Math.atan2(Math.sin((l[m]??v)-v),Math.cos((l[m]??v)-v));l[m]=v;let A=s.multiplyMatrices(i,g.parent.matrixWorld).elements,k=(_,O)=>{let U=A[3]*_+A[7]*O+A[15];return[((A[0]*_+A[4]*O+A[12])/U*.5+.5)*d,((A[1]*_+A[5]*O+A[13])/U*.5+.5)*x]},w=k(0,0),y=k(1,0),z=k(0,1),p=y[0]-w[0],M=z[0]-w[0],S=y[1]-w[1],R=z[1]-w[1],C=p*R-M*S||1e-9,H=Math.cos(T)-1,N=Math.sin(T),D=R/C,b=-M/C,E=-S/C,L=p/C,P=H*D-N*E,V=H*b-N*L,F=N*D+H*E,B=N*b+H*L;o.uHub.value[m].set(w[0],w[1]),o.uTurn.value[m].set(p*P+M*F,p*V+M*B,S*P+R*F,S*V+R*B)})}return{material:t,uniforms:o,setSize(f,d){this.release();let x={type:at.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:at.LinearFilter,magFilter:at.LinearFilter,generateMipmaps:!1};n=[new at.WebGLRenderTarget(f,d,x),new at.WebGLRenderTarget(f,d,x)],o.uFull.value.set(f,d)},restart(f=0){c=Math.min(c,f)},shift(f,d,x){let g=Fr[r%Ln];r++,o.uShift.value.set(g[0],g[1]),o.uSmall.value.set(d,x);let m=f.projectionMatrix.elements;return m[8]-=2*g[0]/d,m[9]-=2*g[1]/x,o.uShift.value},gather(f,d,x,g,m,v=null){return o.tNow.value=f,o.tDepth.value=v,o.uSky.value=v?1:0,o.uRange.value.set(x.near,x.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(c+1)>.06?1/(c+1):0,o.uTake.value.z=g&&c>0?1:0,i.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),h(m),o.tBefore.value=d,o.uShiftBefore.value.z=g||c===0||!d?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(x.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,c++,n[a].texture},release(){for(let f of n)f.dispose();n=[],c=0},dispose(){this.release(),t.dispose()}}}var Br=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Gr=`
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
}`,Hr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Nr=`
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
}`,Ir=`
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
}`;function Pn(e,t,o={}){let n=new et.Mesh(new et.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new et.Scene;a.add(n);let c=new et.OrthographicCamera(-1,1,1,-1,0,1),r=(L,P)=>new et.ShaderMaterial({vertexShader:Br,fragmentShader:L,uniforms:P,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Gr,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(Hr,{tSrc:{value:null},uTexel:{value:new et.Vector2}}),l=r(Nr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new et.Vector2}}),h=r(Ir,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new et.Vector2(1,1)}}),f=null,d=null,x=null,g=[],m=[],v={w:0,h:0,msaa:-1,scale:1},T=null,A={w:0,h:0},k=null,w=5,y={value:.6};function z(L,P,V,F=null){if(x=null,v.w===L&&v.h===P&&v.msaa===V&&v.scale===F)return;v={w:L,h:P,msaa:V,scale:F},b(),A={w:Math.max(2,Math.round(L*(F??1))),h:Math.max(2,Math.round(P*(F??1)))},F!==null&&(k=Fn(M),k.setSize(L,P)),f=new et.WebGLRenderTarget(A.w,A.h,{type:et.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&k?new et.DepthTexture(A.w,A.h):null}),f.texture.minFilter=et.LinearFilter,f.texture.magFilter=et.LinearFilter,d=k?f.clone():null,T=null;let B=Math.max(2,Math.floor(L/2)),_=Math.max(2,Math.floor(P/2));for(let O=0;O<w;O++){let U={type:et.HalfFloatType,depthBuffer:!1,minFilter:et.LinearFilter,magFilter:et.LinearFilter};g.push(new et.WebGLRenderTarget(B,_,U)),O<w-1&&m.push(new et.WebGLRenderTarget(B,_,U)),B=Math.max(2,Math.floor(B/2)),_=Math.max(2,Math.floor(_/2))}h.uniforms.uResolution.value.set(L,P)}function p(L){if(k){A.w=Math.max(2,Math.round(f.width*L)),A.h=Math.max(2,Math.round(f.height*L));for(let P of[f,d])P.viewport.set(0,0,A.w,A.h),P.scissor.set(0,0,A.w,A.h),P.scissorTest=L<1;T=null}}function M(L,P){n.material=L,e.setRenderTarget(P),e.render(a,c)}function S(L,P,V={}){let F=h.uniforms;F.uExposure.value=t.get("light.exposure"),F.uContrast.value=t.get("light.contrast"),F.uSaturation.value=t.get("light.saturation"),F.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,F.uVignette.value=t.get("light.vignette"),F.uGrain.value=t.get("light.grain"),F.uGrainColor.value=t.get("light.grainColor"),F.uSeed.value=V.grainSeed??0;let B=t.get("light.glare"),_=V.bloom!==!1&&(t.get("light.bloom")>0||B>0);F.uGlare.value=_?B:0,F.uHalo.value=_?1:0,F.uSoft.value=t.get("light.softness")*v.w/2752,F.uSharp.value=k?y.value:0,F.uSmooth.value=t.get("light.smoothing")*v.w/2752,k&&V.restart!==void 0&&k.restart(V.restart),k&&([f,d]=[d,f],k.shift(P,A.w,A.h),V.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(L,P);let O=f.texture;if(k&&(P.updateProjectionMatrix(),V.gathering.value=0,O=k.gather(f.texture,T,P,V.moved,V.rotors||[],f.depthTexture),T=f.texture),V.hold){R={picture:O,opts:V,bloomOn:_,glare:B},e.setRenderTarget(null);return}D(O,V,_,B,k&&f.depthTexture?1:0,0)}let R=null;function C(L){if(!R)return!1;let P=R;return R=null,D(L||P.picture,P.opts,P.bloomOn,P.glare,L?0:k&&f.depthTexture?1:0,L?1:0,P.picture,P.veil),!0}function H(L,P,V,F){if(V&&P.keepBloom&&x)return x;if(V){i.uniforms.tSrc.value=L,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=F,M(i,g[0]);for(let _=1;_<w;_++)s.uniforms.tSrc.value=g[_-1].texture,s.uniforms.uTexel.value.set(.5/g[_-1].width,.5/g[_-1].height),M(s,g[_]);let B=g[w-1];for(let _=w-2;_>=0;_--)l.uniforms.tSrc.value=B.texture,l.uniforms.tAdd.value=g[_].texture,l.uniforms.uTexel.value.set(1/B.width,1/B.height),M(l,m[_]),B=m[_];return x=B.texture,x}return x=null,g[0].texture}function N(){return R?(R.veil||(R.veil=H(R.picture,R.opts,R.bloomOn,R.glare)),e.setRenderTarget(null),R.bloomOn?{texture:R.veil,keep:1-R.glare*2.3}:null):null}function D(L,P,V,F,B,_,O=L,U=null){let K=h.uniforms;K.tBloom.value=U||H(O,P,V,F),K.tScene.value=L,K.uSky.value=B,K.uHost.value=_,M(h,P.output??null),e.setRenderTarget(null)}function b(){for(let L of[f,d])L&&(L.depthTexture&&L.depthTexture.dispose(),L.dispose());d=null,k&&k.dispose(),k=null;for(let L of g)L.dispose();for(let L of m)L.dispose();g=[],m=[]}return{sharp:y,passes:()=>[{root:a,camera:c,mesh:n,materials:[i,s,l,h,...k?[k.material]:[]]}],setSize:z,setShare:p,render:S,finish:C,veil:N,get held(){return R},dispose:b,get temporal(){return k},get small(){return A},get sceneTarget(){return f},get bloomTexture(){return x}}}var Ca=[.4,.52,1.75],Vr=8,_n=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function za(e,t,o,n){let a=Ca.length,c=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let l=a;r[2]>=Vr&&r[1]-r[0]<Math.PI&&(r[0]>0?l=a+Ca.filter(h=>r[0]>=h).length:r[1]<0&&(l=a-Ca.filter(h=>-r[1]>=h).length)),c[l].push(s)}for(let s of[-1,1])for(let l=a;l>=1;l--){let h=a+s*l;if(c[h].length&&c[h].length*o<n){for(let f of c[h])c[h-s].push(f);c[h]=[]}}let i=[a];for(let s=1;s<=a;s++)i.push(a-s,a+s);return i.filter(s=>c[s].length).map(s=>Uint32Array.from(c[s]).sort())}var ta=(e,t,o)=>[_n(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Ra(e,t,o,n){let a=0,c=0;if(t((T,A)=>{let k=Math.hypot(T-e.x,A-e.z)||1;a+=(T-e.x)/k,c+=(A-e.z)/k}),Math.hypot(a,c)<1e-6)return null;let r=Math.atan2(a,c),i=1/0,s=-1/0,l=1/0,h=0,f=!1;if(t((T,A,k=0)=>{let w=Math.hypot(T-e.x,A-e.z);if(w<=k*1.05+.5){f=!0;return}let y=_n(Math.atan2(T-e.x,A-e.z)-r),z=Math.asin(k/w);i=Math.min(i,y-z),s=Math.max(s,y+z),l=Math.min(l,w-k),h=Math.max(h,w+k)}),f||!(s-i<2))return null;let d=(s-i)/2,x=r+(i+s)/2,g=h/Math.cos(d),m=new Float32Array(24),v=0;for(let[T,A]of[[l,x-d],[l,x+d],[g,x-d],[g,x+d]])for(let k of[o,n])m[v++]=e.x+Math.sin(A)*T,m[v++]=k,m[v++]=e.z+Math.cos(A)*T;return m}function Bn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),c=(r,i)=>{r.frustumCulled=!1;let s={mesh:r,block:i,inside:!0};return t.push(s),s};return{pieces:t,add:c,addSet(r,i){r.frustumCulled=!1;let s=i.map(l=>c(l.mesh,l.block));return o.push({whole:r,members:s}),s},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let l=i[s*4],h=i[s*4+1],f=i[s*4+2],d=i[s*4+3];a[s]=d+l,a[4+s]=d-l,a[8+s]=d+h,a[12+s]=d-h,a[16+s]=d+f}for(let s of t){let l=s.block,h=!0;if(l)for(let f=0;f<20&&h;f+=4){let d=!1;for(let x=0;x<24&&!d;x+=3)d=a[f]*l[x]+a[f+1]*l[x+1]+a[f+2]*l[x+2]+a[f+3]>0;h=d}s.inside=h,s.mesh.visible=h&&s.mesh.userData.on!==!1}for(let{whole:s,members:l}of o){let h=l.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=h&&s.userData.on!==!1,h)for(let f of l)f.mesh.visible=!1}}}}function zo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Gn(e,t,o,n,{grow:a=r=>r,reach:c=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,s=(i?i.length:r.count)/3,l=d=>i?i[d]:d;return za(s,(d,x)=>{x[0]=1/0,x[1]=-1/0,x[2]=1/0;for(let g=0;g<3;g++){let m=l(d*3+g),[v,T]=ta(o,r.getX(m),r.getZ(m));x[0]=Math.min(x[0],v-c/Math.max(T,1)),x[1]=Math.max(x[1],v+c/Math.max(T,1)),x[2]=Math.min(x[2],T-c)}},1,n).map(d=>{let x=new e.BufferGeometry;for(let w in t.attributes)x.setAttribute(w,t.attributes[w]);let g=new Uint32Array(d.length*3);for(let w=0;w<d.length;w++)for(let y=0;y<3;y++)g[w*3+y]=l(d[w]*3+y);x.setIndex(new e.BufferAttribute(g,1));let m=1/0,v=-1/0,T=new e.Box3,A=new e.Vector3;for(let w=0;w<g.length;w++)T.expandByPoint(A.fromBufferAttribute(r,g[w])),m=Math.min(m,A.y,a(A.y)),v=Math.max(v,A.y,a(A.y));x.boundingSphere=T.getBoundingSphere(new e.Sphere);let k=Ra(o,w=>{for(let y=0;y<g.length;y++)w(r.getX(g[y]),r.getZ(g[y]),c)},m-c,v+c);return{geometry:x,block:k}})}function Hn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,c=(a?a.length:n.count)/3,r=s=>a?a[s]:s,i=[[],[]];for(let s=0;s<c;s++){let l=r(s*3),h=r(s*3+1),f=r(s*3+2),d=o(n.getX(l),n.getY(l),n.getZ(l),n.getX(h),n.getY(h),n.getZ(h),n.getX(f),n.getY(f),n.getZ(f));i[d?0:1].push(l,h,f)}return i.map(s=>{if(!s.length)return null;let l=new e.BufferGeometry;for(let h in t.attributes)l.setAttribute(h,t.attributes[h]);return l.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),l})}function Nn(e){return e-Math.floor(e)}function oa(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),n=e+o;return Nn((n+(t+o))*n)}var aa=e=>Nn(e*.1031);function In(){let e=NaN,t=NaN,o=0,n=0,a=0,c=0;return(r,i)=>{let s=Math.floor(r),l=Math.floor(i);if(s!==e||l!==t){let g=aa(s),m=aa(s+1),v=aa(l),T=aa(l+1);o=oa(g,v),n=oa(m,v),a=oa(g,T),c=oa(m,T),e=s,t=l}let h=r-s,f=i-l,d=h*h*(3-2*h),x=f*f*(3-2*f);return o+(n-o)*d+(a-o)*x+(o-n-a+c)*d*x}}var Vn=In(),[Wr,Or,qr,Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,ni,si,ri,ii,li,ci,ui,hi]=Array.from({length:24},In);function Ne(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var na=9e3,Tt=(()=>{let e=Lt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-na],e[e.length-1]=[-na,e[e.length-1][1]],e.push([-na,-na]),Float64Array.from(e.flatMap(([t,o],n)=>{let[a,c]=e[(n||e.length)-1];return[a,c,t,o,t-a,o-c]}))})(),Ro=Array.from({length:Tt.length/6},(e,t)=>t*6);function Wn(e,t,o){let n=Tt[e+4],a=Tt[e+5],c=t-Tt[e],r=o-Tt[e+1],i=Math.min(1,Math.max(0,(c*n+r*a)/(n*n+a*a))),s=c-n*i,l=r-a*i;return s*s+l*l}var go=8,Ot=128,Ea=new Array(Ot*Ot).fill(null);function di(e,t){let o=(e-Ot/2+.5)*go,n=(t-Ot/2+.5)*go,a=go*Math.SQRT1_2+.01,c=Ro.map(s=>Math.sqrt(Wn(s,o,n))),r=Math.min(...c)+2*a,i=go/2+.01;return{near:Ro.filter((s,l)=>c[l]<=r),cross:Ro.filter(s=>Math.min(Tt[s+1],Tt[s+3])<=n+i&&Math.max(Tt[s+1],Tt[s+3])>=n-i)}}function On(e,t){var l;let o=Math.floor(e/go)+Ot/2,n=Math.floor(t/go)+Ot/2,a=Ro,c=Ro;if(o>=0&&o<Ot&&n>=0&&n<Ot){let h=Ea[l=n*Ot+o]||(Ea[l]=di(o,n));a=h.near,c=h.cross}let r=1/0;for(let h=0;h<a.length;h++)r=Math.min(r,Wn(a[h],e,t));let i=!1;for(let h=0;h<c.length;h++){let f=c[h],d=Tt[f+1],x=Tt[f+3];d>t!=x>t&&e<Tt[f+4]*(t-d)/(x-d)+Tt[f]&&(i=!i)}let s=Math.sqrt(r);return i?s:-s}function Eo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ne(0,1.2,n)+(-Wt.waterBed-.3)*Ne(2.5,7.5,n))}function fi(e,t){return(jr(e*.2+51,t*.2+23)-.5)*4.6+($r(e*.75+9,t*.75+64)-.5)*1.5+(Yr(e*2.6+19,t*2.6+37)-.5)*.45}function Da(e,t){return qn(e,t,sa(e,t))}function qn(e,t,o){let n=On(e,t)+o*.4;return Math.abs(n)>12?n:n+fi(e,t)*(1-Ne(6,12,Math.abs(n)))}function sa(e,t){let o=Ne(-9,-6,e)*(1-Ne(0,2,e));return(o>0?o*((Xr(t*.075+2.6,13.4)-.5)*3.2+(Zr(t*.21+40.2,5.1)-.5)*1.4):0)+(Qr(e*.11+3.1,t*.11+7.7)-.5)*1.6+(Jr(e*.42+31,t*.42+17)-.5)*.5}var mo={z:NaN,near:0,far:0};function pi(e){if(e===mo.z)return mo;mo.z=e;let t=Lt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ne(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=c=>t[o-1][c]+(t[o][c]-t[o-1][c])*n;return mo.near=a(1)+(Wr(e*.17+4,21)-.5)*.5+(Or(e*.6,27)-.5)*.4+(qr(e*1.7,29)-.5)*.25,mo.far=a(2)+(Ur(e*.13+9,35)-.5)*.7+(Kr(e*.5,39)-.5)*.4,mo}function mi(e,t){return ei(e*.42+3,t*.27)*.75+ti(e*.95+11,t*.6+8)*.25}function gi(e,t,o,n){let a=Lt.dike,c=a.xWater+n*.35;if(e<=c)return Eo(e-c,Wt.dikeTop);if(e>=o)return Eo(o-e,Wt.dikeTop);let r=c+2.1+(oi(t*.11+17,44)-.5)*.9,i=Wt.dikeTop,s;e<r?s=i*Ne(c-.3,r,e)-.06*(1-Ne(c,c+.5,e)):e<=a.xCrestR?s=i:s=Math.max(i*(1-Ne(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ne(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ne(2.4,3.3,e)*(1-Ne(3.7,5.2,e))*(.05+.17*ai(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ne(.45,.8,ni(e*1.1+31,t*.45+77))*Ne(o-1.6,o-.9,e)*(1-Ne(o-.6,o,e)));let l=(a.xCrestL+a.xCrestR)/2,h=(a.xCrestR-a.xCrestL)/2;s+=.14*Math.max(0,1-((e-l)/h)**2)*Ne(.8,1,s/i),s-=.18*(1-Ne(-1.5,.5,e))*Ne(.35,.8,s);let f=Un(t),d=Math.abs(e-f.center)-f.half,x=(mi(e,t)-.5)*.32*(1-.6*Ne(3.5,5,e)),g=.05*Ne(0,.2,d)*(1-Ne(.35,.8,d));return s+=Ne(.2,.7,s)*(Ne(.2,1.1,d)*(x-.04)-g)-.03*ra(e,t),s}function Un(e){return{center:Lt.path.xCenter-.18*Ne(24,42,-e)-.14*Ne(42,60,-e)-.25*Ne(75,145,-e),half:Lt.path.width*(.5-.09*Ne(24,40,-e))}}function Aa(e,t,o){return 1-Ne(.35*o,o,Math.abs(-e-t))}function ra(e,t){let o=Un(t),n=e-o.center,a=(si(e*.4+3,t*.21)-.5)*.16+(ri(e*1.9+7,t*.4)-.5)*.18+(ii(e*3.7+2,t*.8+31)-.5)*.16,c=1-Ne(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*Aa(t,16.5,2.6),.6*Aa(t,26,3),Aa(t,35,4)),i=Ne(38,46,-t)*Ne(.3,.55,li(t*.3+12,71))*.6,s=Math.max(r,i),l=1-Ne(.08,.26,Math.abs(n-.1)+a);return c*(1-l*s)*(1-Ne(140,165,-t))}function ia(e,t){let o=sa(e,t),n=qn(e,t,o),a=Eo(n,Wt.leftBank);n>0&&n<3.5&&(a+=.36*Ne(.35,.85,ci(e*.7+81,t*.7+12))*Ne(0,.45,n)*(1-Ne(1.2,3.5,n))),a=Math.max(a,Eo(Math.min(t-Lt.basinSouthShoreZ,Lt.dike.xWater-e)+o*.6,Wt.leftBank));let{near:c,far:r}=pi(t),i=e-r,s=Eo(i,Wt.field,1.1+4.9*Ne(98,116,-t));i>0&&i<6&&(s+=(.03+.13*ui(t*.21+15,57))*Ne(0,.7,i)*(1-Ne(1.2,6,i))*Ne(-112,-96,t)),a=Math.max(a,s);let l=gi(e,t,c,o),h=l>a;return a=Math.max(a,l),a>.15&&!h&&(a+=(hi(e*.06+5,t*.06+9)-.5)*.12*Ne(.15,.4,a)),a}function La(e,t){if(ia(e,t)<=0)return"water";let n=Lt.dike;return e>n.xWater-1&&e<n.xDitch+1?ra(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Lt.ditchRight.xFar-1?"field":Da(e,t)>0?"millLand":"southShore"}function Kn(e,t){return e>22||On(e,t)>9.5}var la=3,ca={side:2.2,up:.5},vi=.05;function jn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-ca.up,o,o+ca.up],c=new Map,r=[[0,0]];for(let l=0;l<8;l++)r.push([Math.cos(l*Math.PI/4)*la,Math.sin(l*Math.PI/4)*la],[Math.cos(l*Math.PI/4)*la*.5,Math.sin(l*Math.PI/4)*la*.5]);let i=(l,h)=>{let f=Math.round(l),d=Math.round(h),x=(f+32768)*65536+(d+32768),g=c.get(x);return g===void 0&&(g=!Kn(f,d)&&r.some(([m,v])=>e.groundHeight(f+m,d+v)<vi),c.set(x,g)),g},s={lean:!0,point(l,h,f){let d=Math.max(h,0);for(let x of a){let g=x/(x+d);if(i(t+(l-t)*g,n+(f-n)*g))return!0}return!1},update(l,h){let f=l.position;return s.lean=h&&Math.hypot(f.x-t,f.z-n)<=ca.side&&Math.abs(f.y-o)<=ca.up,s.lean}};return s}var vt=Qt(Vt()),wi=1.5,yi=2800,$n=6,Ao=6,Fa=3;function Yn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,c=null,r={w:0,h:0},i=0,s=0,l=!1,h=-1,f=new vt.PerspectiveCamera,d={tColor:{value:null},tDepth:{value:null},uFine:{value:new vt.Vector3},uShift:{value:null},uSmall:{value:null}},x=new vt.ShaderMaterial({name:"still parts",uniforms:d,vertexShader:`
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
}`,toneMapped:!1}),g=new vt.Mesh(new vt.PlaneGeometry(2,2),x);g.name="still parts",g.frustumCulled=!1,g.renderOrder=10,g.layers.set(n.MAIN_ONLY),g.visible=!1,t.add(g),o.domElement.addEventListener("webglcontextrestored",()=>i=0);function m(){a=[],e.modules.terrain?.group?.traverse(z=>z.isMesh&&a.push(z));let y=new Set;for(let z of e.modules.windmills?.rotors||[])z.traverse(p=>y.add(p));e.modules.windmills?.group?.traverse(z=>z.isMesh&&!y.has(z)&&!z.material.transparent&&a.push(z));for(let z of[e.sunLight,e.fillLight])z.layers.enable(Fa)}let v=new vt.Vector3;function T(y){let z=0;y.getWorldDirection(v),v.y=0,v.normalize().multiplyScalar(5e3).add(y.position),v.y=0,z=v.project(y).y*.5+.6;for(let p of e.CONFIG.MILLS)v.set(p.x,p.ground*1.8+p.hub+7,p.z),v.clone().applyMatrix4(y.matrixWorldInverse).z<0&&(z=Math.max(z,v.project(y).y*.5+.5));return Math.min(1,Math.max(.05,z))}function A(y){let z=Math.min(wi,yi/e.size.width),p=Math.round(e.size.width*z),M=Math.round(e.size.height*z),S=Math.min(M,Math.ceil(T(y)*M/32)*32);if(!c||c.width!==p||c.height!==S||r.h!==M){k();let R=new vt.DepthTexture(p,S);c=new vt.WebGLRenderTarget(p,S,{type:vt.HalfFloatType,depthTexture:R,minFilter:vt.NearestFilter,magFilter:vt.NearestFilter,generateMipmaps:!1}),c.scissorTest=!0,r={w:p,h:M},d.tColor.value=c.texture,d.tDepth.value=R,d.uFine.value.set(p,M,S)}}function k(){c&&(c.depthTexture.dispose(),c.dispose()),c=null,l=!1}function w(y,z){f.copy(y,!1),f.layers.set(Fa),f.setViewOffset(r.w,r.h,0,r.h-c.height,c.width,c.height),f.updateMatrixWorld(!0);let p=Math.floor(c.width*z/Ao),M=Math.floor(c.width*(z+1)/Ao);c.scissor.set(p,0,M-p,c.height);for(let R of a)R.layers.enable(Fa);let S=o.autoClear;o.autoClear=!1,o.setRenderTarget(c),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=S}return{before(y,z,p){if(!z||!e.quality.still||e.isShot)return c&&k(),i=0,null;if(a||m(),i=p?i+1:0,i<$n)return l=!1,s=0,null;if(i===$n&&A(y),s>=Ao&&h!==e.envEpoch&&(s=0),s<Ao&&(s===0&&(h=e.envEpoch),w(y,s++),s===Ao&&(l=!0)),!l)return null;d.uShift.value=z.uniforms.uShift.value,d.uSmall.value=z.uniforms.uSmall.value;let M=a.filter(S=>S.visible);for(let S of M)S.visible=!1;return g.visible=!0,()=>{for(let S of M)S.visible=!0;g.visible=!1}},get active(){return l},get target(){return c}}}var Xn=`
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
`;var xi=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,bi=`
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
}`;function Zn(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,c=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:xi,fragmentShader:bi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});c.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,c);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(s){c.uniforms.tFlock.value=s||null,i.visible=!!s},update(s){i.visible&&(c.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),c.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),c.dispose()}}}var Ba={};so(Ba,{create:()=>Li});function ki(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,c=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(c),o[n*3+1]=r*Math.sin(c),o[n*3+2]=a}return o}function Pa(e,t,o,n,a){let c=ki(o,a),r=o/t,i=new Float32Array(t),s=new Int32Array(t),l=new Float32Array(t);for(let f=0;f<t;f++){let d=(f+.5)*r,x=Math.floor(d),g=d-x;s[f]=x%o,l[f]=g,i[f]=g*g*g*(g*(g*6-15)+10)}let h=0;for(let f=0;f<t;f++){let d=s[f],x=(d+1)%o,g=l[f],m=i[f];for(let v=0;v<t;v++){let T=s[v],A=(T+1)%o,k=l[v],w=i[v],y=(d*o+T)*o,z=(d*o+A)*o,p=(x*o+T)*o,M=(x*o+A)*o;for(let S=0;S<t;S++,h++){let R=s[S],C=(R+1)%o,H=l[S],N=i[S],D;D=(y+R)*3;let b=c[D]*H+c[D+1]*k+c[D+2]*g;D=(y+C)*3;let E=c[D]*(H-1)+c[D+1]*k+c[D+2]*g;D=(z+R)*3;let L=c[D]*H+c[D+1]*(k-1)+c[D+2]*g;D=(z+C)*3;let P=c[D]*(H-1)+c[D+1]*(k-1)+c[D+2]*g;D=(p+R)*3;let V=c[D]*H+c[D+1]*k+c[D+2]*(g-1);D=(p+C)*3;let F=c[D]*(H-1)+c[D+1]*k+c[D+2]*(g-1);D=(M+R)*3;let B=c[D]*H+c[D+1]*(k-1)+c[D+2]*(g-1);D=(M+C)*3;let _=c[D]*(H-1)+c[D+1]*(k-1)+c[D+2]*(g-1),O=b+(E-b)*N,U=L+(P-L)*N,K=V+(F-V)*N,X=B+(_-B)*N,re=O+(U-O)*w,se=K+(X-K)*w;e[h]+=(re+(se-re)*m)*n*1.55}}}}var Mi=e=>e<0?0:e>1?1:e;function Si(e,t,o){let n=o.length,a=0,c=0;for(let s=0;s<n;s++)a+=o[s],c+=o[s]*o[s];let r=a/n,i=.15/Math.sqrt(c/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Mi(.5+(o[s]-r)*i)*255)}function Qn(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),c=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,s,l]=c[r];Pa(a,t,i,.5,e),Pa(a,t,s,.3,e),Pa(a,t,l,.2,e),Si(n,r,a)}return{data:n,size:t}}var _a=`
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
`;var Jn=8,Ti=32,Ci=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,es=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,os=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,zi=`
#include <kd_shared_pars>
${_a}
${os}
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
}`,Ri=`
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
}`,Ei=`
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
}`,Ai=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Ei}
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
}`,Di=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?_a:""}
${os}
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
}`;function ts(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Li(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:c}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,l=()=>{e.envDirty=!0},h=G=>c.define({tab:"Sky",group:"Clouds",...G});h({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:G=>(i.uCloudA.value.z=(G-.5)*2,l())}),h({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:G=>(i.uCloudA.value.w=s*G,l())}),h({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:G=>(i.uCloudB.value.x=1/G,l())}),h({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:G=>i.uCloudB.value.y=G}),h({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:G=>(i.uCloudB.value.z=G,l())}),h({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:G=>(i.uCloudA.value.x=G/1e3,l())}),h({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:G=>(i.uCloudA.value.y=G/1e3,l())}),h({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:G=>(i.uCloudG.value.x=1+5*G,i.uCloudG.value.y=1+Math.min(1,G/.15),l())}),h({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudG.value.z=G,l())}),h({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudG.value.w=G,l())}),h({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:G=>(i.uCloudC.value.w=G,l())}),h({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),h({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),h({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=G=>c.define({tab:"Quality",order:20,group:"Clouds",...G});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:G=>e.leveling()||(e.quality.cloudSteps=G)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:G=>e.leveling()||(e.quality.cloudScale=G,D())});let d={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:d[e.quality.cloudCell]||d[2],options:Object.values(d),onChange:G=>e.leveling()||(e.quality.cloudCell=G===d[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:G=>e.leveling()||(e.quality.cloudEvery=G)}),h({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:G=>(i.uCloudE.value.x=G,l())}),h({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:G=>(i.uCloudD.value.w=G,l())}),h({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudE.value.y=G,l())}),h({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudE.value.z=G,l())}),h({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:G=>(i.uCloudE.value.w=G,l())}),c.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:G=>(i.uCloudB.value.w=G,l())});let x=null;if(r){let G=Qn(e.rng("cloud-noise"),64);x=new t.Data3DTexture(G.data,G.size,G.size,G.size),x.format=t.RGBAFormat,x.type=t.UnsignedByteType,x.minFilter=x.magFilter=t.LinearFilter,x.wrapS=x.wrapT=x.wrapR=t.RepeatWrapping,x.unpackAlignment=1,x.needsUpdate=!0,i.tCloudNoise.value=x}let g=new t.PlaneGeometry(2,2),m=new t.Mesh(g,null);m.frustumCulled=!1;let v=new t.Scene;v.add(m);let T=new t.OrthographicCamera(-1,1,1,-1,0,1),A=(G,Q)=>new t.ShaderMaterial({vertexShader:Ci,fragmentShader:G,uniforms:Q,depthTest:!1,depthWrite:!1}),k={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},w=null,y=null;r&&(w=A(zi,{...a,...i,...k,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),y=A(Ri,{...k,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let z={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,M=0,S=null,R=null,C=[null,null],H=0,N=!1;function D(){let G=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),Q=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(G===p&&Q===M)){p=G,M=Q;for(let ve of[S,R,C[0],C[1]])ve&&ve.dispose();S=null,R=null,C=[new t.WebGLRenderTarget(G,Q,z),new t.WebGLRenderTarget(G,Q,z)];for(let ve of C)ve.texture.wrapS=ve.texture.wrapT=t.ClampToEdgeWrapping;N=!1,k.uBufRes.value.set(G,Q),b.uniforms.uCloudTex.value.set(G,Q,0)}}let b=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:es,fragmentShader:Ai,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),E=new t.Mesh(g,b);E.frustumCulled=!1,E.renderOrder=1e3,E.name="sky",o.add(E);let L=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:es,fragmentShader:Di(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),P=new t.Scene,V=new t.Mesh(g,L);V.frustumCulled=!1,P.add(V);let F=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),B=new t.CubeCamera(.1,10,F),_=new t.PMREMGenerator(n),O=null,U=new t.CubeTexture;U.isPMREMTexture=!0,U.mipmaps=[256,128,64,32,16,8].map(G=>({width:G,height:G})),o.environment=U;let K=-10,X=null;function re(){let G=e.pass;e.pass="environment",B.update(n,P),e.pass=G,O=_.fromCubemap(F.texture,O),o.environment=O.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let se=Math.PI/180,te=new t.Matrix4,Me=new t.Matrix4,Ge=new t.Matrix4,de=new t.Matrix4,Se=new t.Vector3,Ce=-1,He=null,Ue=0,Ae=0,Ie=0,we={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let G=0;G<16;G++){let[Q,ve]=we[2][G%4],[Fe,ot]=we[2][G>>2];we[4].push([2*Q+Fe,2*ve+ot])}function le(G){let Q=a.uWindDir.value,ve=a.uWindSpeed.value/3*G/1e3,Fe=c.get("clouds.drift")*ve,ot=c.get("clouds.lowDrift")*ve;i.uCloudC.value.x=Q.x*Fe,i.uCloudC.value.y=Q.y*Fe,i.uCloudF.value.x=Q.x*ot,i.uCloudF.value.y=Q.y*ot,i.uCloudC.value.z=G*.001*c.get("clouds.evolve");let Ke=a.uSunDir.value,ut=Math.hypot(Ke.x,Ke.z)||1;i.uCloudD.value.x=Ke.x/ut,i.uCloudD.value.y=Ke.z/ut,i.uCloudD.value.z=1/70*(.35+.65*(a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Te(G){let Q=G.matrixWorld.elements;k.uCamBasis.value.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]);let ve=G.projectionMatrix.elements;k.uProjInv.value.set(1/ve[0],1/ve[5],ve[8],ve[9]),w.uniforms.uCamPosKm.value.setFromMatrixPosition(G.matrixWorld).multiplyScalar(.001)}function qe(G,Q){m.material=G,n.setRenderTarget(Q),n.render(v,T)}function tt(G,Q,ve,Fe,ot){let Ke;if(G===1)S||(S=new t.WebGLRenderTarget(p,M,z)),Ke=S;else{let ya=Math.ceil(p/G);R&&R.width!==ya&&(R.dispose(),R=null),R||(R=new t.WebGLRenderTarget(ya,Math.ceil(M/G),z)),Ke=R}let ut=G===1?[0,0]:we[G][Q%(G*G)],It=ts(Q%64+1,2),yt=ts(Q%64+1,3);w.uniforms.uPixel.value.set(G,ut[0]+It,ut[1]+yt),w.uniforms.uSeq.value=Q*.61803398875%1,w.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),qe(w,Ke);let We=C[H],rt=C[1-H],it=y.uniforms;it.tMarch.value=Ke.texture,it.tHistory.value=We.texture,it.uMarchRes.value.set(Ke.width,Ke.height),it.uPixel.value.set(G,ut[0],ut[1]),it.uBlend.value.set(ve,Fe,ot?1:0),it.uPrevVP.value.copy(Me),qe(y,rt),H=1-H,N=!0,b.uniforms.tClouds.value=rt.texture,b.uniforms.uCloudTex.value.z=1}function W(){let G=e.camera,Q=a.uTime.value;D(),le(Q);let ve=Math.round(e.quality.cloudEvery||1);if(ve>1&&!e.isShot&&N&&e.accumEpoch===Ce&&He!==null&&Q!==He&&e.frame%ve!==ve-1)return;Te(G),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),b.uniforms.uMainVP.value.copy(te);let Fe=e.accumEpoch!==Ce||!N,ot=!Ge.equals(G.matrixWorld)||!de.equals(G.projectionMatrix)||Q!==He,Ke=He===null?0:Q-He,ut=c.get("clouds.drift")*(a.uWindSpeed.value/3)*Ke/1e3;y.uniforms.uTravel.value.set(a.uWindDir.value.x*ut,a.uWindDir.value.y*ut,i.uCloudA.value.x+.72*i.uCloudA.value.y),Ce=e.accumEpoch,He=Q,Ge.copy(G.matrixWorld),de.copy(G.projectionMatrix);let It=n.getRenderTarget();if(e.isShot){if(Fe||ot){for(let yt=0;yt<Jn;yt++)tt(1,yt,1/(yt+1),1,!0);Ue=Jn}}else if(!Fe&&!ot)Ue<Ti&&(tt(1,Ue,1/(Ue+5),1,!0),Ue++);else{(Fe||Math.abs(Ke)>.5)&&(Ae=0);let yt=[1,.5,.34,.25,.12,.06][Ae]??0,We=e.quality.cloudCell===4?4:2,rt=Math.max(We===4?.2:.1,1/(1+Math.floor(Ae/(We*We))));tt(We,Ie,rt,N?yt:1,!1),Ie++,Ae++,Ue=0}Me.copy(te),n.setRenderTarget(It)}e.passes?.push({root:v,camera:T,mesh:m,materials:r?[w,y]:[]},{root:P,camera:B.children[0],mesh:V,materials:[L]},{compile:()=>_.compileCubemapShader()}),D();for(let G of c.list())G.id.startsWith("clouds.")&&G.onChange&&G.onChange(G.value);return{framesToConverge:1,update(){},prerender(){r?W():le(a.uTime.value);let G=performance.now()/1e3,Q=a.uTime.value;if((X===null||(e.isShot?Q!==X:Math.abs(Q-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||G-K>.4)){K=G;let ve=n.getRenderTarget();re(),n.setRenderTarget(ve)}},resize(){D()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",d[e.quality.cloudCell]||d[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),D()},dispose(){o.remove(E),(o.environment===U||o.environment===O?.texture)&&(o.environment=null),g.dispose(),b.dispose(),L.dispose(),w&&w.dispose(),y&&y.dispose(),x&&x.dispose();for(let G of[S,R,C[0],C[1],O])G&&G.dispose();F.dispose(),_.dispose()}}}var Ia={};so(Ia,{create:()=>Ui});function ua(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),n=new Float64Array(t),a=0,c=i=>{let s=i%4294967296,l=Math.imul(s^Math.imul((i-s)/4294967296,2654435761),2246822507);l^=l>>>15;let h=Math.imul(l,3266489909)>>>7&t-1;for(;o[h]!==i&&o[h]!==-1;)h=h+1&t-1;return h};function r(){let i=o,s=n;t*=2,o=new Float64Array(t).fill(-1),n=new Float64Array(t);for(let l=0;l<i.length;l++){if(i[l]===-1)continue;let h=c(i[l]);o[h]=i[l],n[h]=s[l]}}return{get(i){let s=c(i);return o[s]===i?n[s]:void 0},set(i,s){let l=c(i);o[l]!==i&&(o[l]=i,a++),n[l]=s,a*2>t&&r()}}}var qt=16384,Fi=17,Ga=2200,Ha=2700,as=.4;function ns(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,c=a.dike;function r(N,D){let b=Math.hypot(N,D);if(b>=Ha)return as;let E=n(N,D);if(b<=Ga)return E;let L=(b-Ga)/(Ha-Ga);return E+(as-E)*L*L*(3-2*L)}let i=.125,s=2*qt/i+1,l=ua(1<<17),h=(N,D)=>{let b=D*s+N,E=l.get(b);return E===void 0&&l.set(b,E=r(N*i-qt,D*i-qt)),E},f=N=>2*qt/i/2**N;function d(N,D,b){if(N<3)return!0;let E=f(N),L=E*i,P=D*L-qt,V=b*L-qt,F=Math.max(P,0,-(P+L)),B=Math.max(V,0,-(V+L)),_=Math.hypot(F,B);if(_>=Ha)return L>Math.max(512,_*.5);if(L>Math.max(1,_*.2))return!0;let O=V>12;if(L<=Math.max(.25,_*(O?.02:.006)))return!1;if(_<130&&P<3.3&&P+L>-.4&&L>Math.max(.25,_*.03)||P<c.xDitch+1&&P+L>c.xWater-1&&L>Math.max(.5,_*.05))return!0;let U=D*E,K=b*E,X=E/4,re=h(U,K),se=h(U+E,K),te=h(U,K+E),Me=h(U+E,K+E),Ge=h(U+E/2,K+E/2),de=0,Se=(Te,qe)=>de=Math.max(de,Math.abs(Te-qe)),Ce=h(U+E/2,K),He=h(U+E/2,K+E),Ue=h(U,K+E/2),Ae=h(U+E,K+E/2);Se(Ce,(re+se)/2),Se(He,(te+Me)/2),Se(Ue,(re+te)/2),Se(Ae,(se+Me)/2),Se(h(U+X,K+X),(re+Ge)/2),Se(h(U+3*X,K+X),(se+Ge)/2),Se(h(U+X,K+3*X),(te+Ge)/2),Se(h(U+3*X,K+3*X),(Me+Ge)/2);let Ie=Math.max(.012,_*.001),we=Math.max(re,se,te,Me,Ge,Ce,He,Ue,Ae);return Math.min(re,se,te,Me,Ge,Ce,He,Ue,Ae)<.03&&we>-.03&&(Ie=Math.max(.0015,_*8e-4)),we<-.12&&(Ie=Math.max(.12,Ie*10)),O&&(Ie*=4),de>Ie}let x=(N,D,b)=>(N*262144+D)*262144+b,g=1,m=0,v=ua(1<<17),T=[];(function N(D,b,E){if(D<Fi&&d(D,b,E)){v.set(x(D,b,E),m);for(let L=0;L<4;L++)N(D+1,b*2+(L&1),E*2+(L>>1))}else v.set(x(D,b,E),g),T.push([D,b,E])})(0,0,0);let A=[[-1,0],[1,0],[0,-1],[0,1]],k=T.slice();for(;k.length;){let[N,D,b]=k.pop();if(v.get(x(N,D,b))!==g)continue;let E=2**N;for(let[L,P]of A){let V=D+L,F=b+P;if(V<0||F<0||V>=E||F>=E)continue;let B=0;for(;N-B>=0&&v.get(x(N-B,V>>B,F>>B))===void 0;)B++;if(B<2)continue;let _=N-B,O=V>>B,U=F>>B;v.set(x(_,O,U),m);for(let K=0;K<4;K++){let X=[_+1,O*2+(K&1),U*2+(K>>1)];v.set(x(...X),g),T.push(X),k.push(X)}k.push([N,D,b])}}let w=[],y=[],z=ua(1<<17),p=(N,D,b)=>{let E=D*s+N,L=z.get(E);if(L!==void 0)return L;L=w.length/3,z.set(E,L);let P=N*i-qt,V=D*i-qt;w.push(P,h(N,D),V);let F=Math.max(.1,b*.35),B=(r(P+F,V)-r(P-F,V))/(2*F),_=(r(P,V+F)-r(P,V-F))/(2*F),O=Math.hypot(B,1,_);return y.push(-B/O,1/O,-_/O),L},M=e.mirrorNeed,S={mirrored:[],main:[],unmirrored:[]};T.sort((N,D)=>D[0]-N[0]);for(let[N,D,b]of T){if(v.get(x(N,D,b))!==g)continue;let E=f(N),L=E*i,P=D*E,V=b*E,F=2**N,B=(te,Me)=>{let Ge=D+te,de=b+Me;return Ge>=0&&de>=0&&Ge<F&&de<F&&v.get(x(N,Ge,de))===m},_=[p(P,V,L)];B(-1,0)&&_.push(p(P,V+E/2,L)),_.push(p(P,V+E,L)),B(0,1)&&_.push(p(P+E/2,V+E,L)),_.push(p(P+E,V+E,L)),B(1,0)&&_.push(p(P+E,V+E/2,L)),_.push(p(P+E,V,L)),B(0,-1)&&_.push(p(P+E/2,V,L));let O=p(P+E/2,V+E/2,L),U=-1/0;for(let te of _)U=Math.max(U,w[te*3+1]);let K=P*i-qt;if(U<-.3)continue;let X=U<-.05||K>=c.xCrestL&&K+L<=c.xCrestR,re=X||L>6||M.point(w[O*3],w[O*3+1]*1+.5,w[O*3+2]);for(let te=0;te<_.length&&!re;te++)re=M.point(w[_[te]*3],w[_[te]*3+1]+.5,w[_[te]*3+2]);let se=S[X?"main":re?"mirrored":"unmirrored"];for(let te=0;te<_.length;te++)se.push(O,_[te],_[(te+1)%_.length])}let R=new t.Float32BufferAttribute(w,3),C=new t.Float32BufferAttribute(y,3),H=[];for(let N in S){if(!S[N].length)continue;let D=new t.BufferGeometry;D.setAttribute("position",R),D.setAttribute("normal",C),D.setIndex(new t.Uint32BufferAttribute(S[N],1)),H.push({name:N,geometry:D,mainOnly:N!=="mirrored",triangles:S[N].length/3})}return H}var _t={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Pi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,_i=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Bi=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Gi=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Na=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function ss(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:c}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(z,p)=>new a.ShaderMaterial({vertexShader:Pi,fragmentShader:z,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=[],h=[],f=null,d="",x=(z,p)=>{r.material=z,c.setRenderTarget(p),c.render(r,i)},g=z=>{let p=c.getContext();return c.setRenderTarget(z),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let z of o)t[`tNR_${z}`]={value:null},t[`uMean_${z}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(_t.x,_t.z,1/_t.w,1/_t.d)},t.uFieldEdge={value:new a.Vector2(1.5/_t.cols,1.5/_t.rows)};let m=s(_i,{tN:{value:null},tR:{value:null}}),v=s(Bi,{tA:{value:null}}),T=s(Gi(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(_t.cols,_t.rows)}});h.push(m,v,T),e.passes?.push({root:r,camera:i,mesh:r,materials:h});function A(){let z=m;for(let p of o){let M=t[`tNor_${p}`].value,S=t[`tRgh_${p}`].value,{width:R,height:C}=M.image;if(S.image.width!==R||S.image.height!==C)return!1;let H=new a.WebGLRenderTarget(R,C,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:M.anisotropy});if(l.push(H),z.uniforms.tN.value=M,z.uniforms.tR.value=S,x(z,H),!g(H))return!1;t[`tNR_${p}`].value=H.texture}return!0}function k(){let z=c.getContext(),p=v,M=c.extensions.has("EXT_color_buffer_float"),S=new a.WebGLRenderTarget(1,1,{type:M?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});l.push(S);let R=new Float32Array(4);for(let C=0;C<8&&z.getError()!==z.NO_ERROR;C++);for(let C of o){if(p.uniforms.tA.value=t[`tAlb_${C}`].value,x(p,S),!g(S)||(R.fill(-1),z.readPixels(0,0,1,1,z.RGBA,z.FLOAT,R),z.getError()!==z.NO_ERROR))return!1;for(let H=0;H<3;H++)if(!(R[H]>5e-4&&R[H]<=1.0001))return!1;t[`uMean_${C}`].value.set(Math.max(R[0],.01),Math.max(R[1],.01),Math.max(R[2],.01))}return!0}function w(){return f||(f=new a.WebGLRenderTarget(_t.cols,_t.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),l.push(f)),x(T,f),g(f)?(t.tGroundFields.value=f.texture,d=String(t.uTexScale.value),!0):!1}let y=z=>{let p=c.getRenderTarget(),M=!1;try{M=z()}catch(S){console.warn("ground: a prepared texture could not be made, keeping the plain way",S)}return c.setRenderTarget(p),M};return{get loaded(){return o.every(z=>Na(t[`tAlb_${z}`].value)&&Na(t[`tNor_${z}`].value)&&Na(t[`tRgh_${z}`].value))},make(){for(let p of l)p.dispose();l.length=0,f=null,t.tGroundFields.value=null;let z=y(()=>A()&&k());for(let p of o)if(!z)t[`tNR_${p}`].value=null;else for(let M of["tNor","tRgh"])t[`${M}_${p}`].value.dispose();if(!z)for(let p of l.splice(0))p.dispose();return{packed:z,fields:y(w)}},refresh(){f&&t.tGroundFields.value&&d!==String(t.uTexScale.value)&&y(w)},dispose(){for(let z of l)z.dispose();for(let z of h)z.dispose();r.geometry.dispose()}}}var ha={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function rs(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},c=[];for(let d in ha){let x=ha[d],g=(m,v)=>{let T=e.loadTexture(`${d}_${m}.webp`,{srgb:v});return c.push(T),{value:T}};a[`tAlb_${d}`]=g("albedo",!0),a[`tNor_${d}`]=g("normal",!1),a[`tRgh_${d}`]=g("rough",!1),a[`uGain_${d}`]={value:new t.Vector4(...x.target,x.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=d=>{Object.assign(d.uniforms,a),e.addSharedUniforms(d),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Hi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
        ${Ni}`).replace("#include <map_fragment>",Ii).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=ss(e,{uniforms:a,names:Object.keys(ha),fieldsGlsl:is}),s=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let l=!0,h=()=>{let d={};s?.packed&&l&&(d.KD_PACKED=1),s?.fields&&l&&(d.KD_FIELDS=1),JSON.stringify(d)!==JSON.stringify(r.defines||{})&&(r.defines=d,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:c,SETS:ha,prepare(){if(!s){if(!i.loaded)return h();s=i.make(),h()}i.refresh()},usePrepared(d){l=!!d,h()},get prepared(){return{packed:!!(s?.packed&&l),fields:!!(s?.fields&&l)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),i.dispose()}}}var Hi=`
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
`,is=`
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
`,Ni=`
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
${is}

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
`,Ii=`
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
`;function vo(e){let{THREE:t}=e,o=[],n=[],a=[],c=[],r=[],i=new t.Vector3,s=new t.Vector3,l=new t.Matrix3;return{get triangles(){return o.length/9},add(h,f,d,x=0){let g=h.index?h.toNonIndexed():h,m=g.attributes.position,v=g.attributes.normal;l.getNormalMatrix(f);for(let T=0;T<m.count;T++){i.fromBufferAttribute(m,T);let A=typeof d=="function"?d(i.x,i.y,i.z):d;i.applyMatrix4(f),s.fromBufferAttribute(v,T).applyMatrix3(l).normalize(),o.push(i.x,i.y,i.z),n.push(s.x,s.y,s.z),a.push(A[0],A[1],A[2]),c.push(x),r.push(-1)}},vertex(h,f,d,x,g=0){o.push(h[0],h[1],h[2]),n.push(f[0],f[1],f[2]),a.push(d[0],d[1],d[2]),c.push(g),r.push(x)},build(){let h=new t.BufferGeometry;return h.setAttribute("position",new t.Float32BufferAttribute(o,3)),h.setAttribute("normal",new t.Float32BufferAttribute(n,3)),h.setAttribute("color",new t.Float32BufferAttribute(a,3)),h.setAttribute("aGround",new t.Float32BufferAttribute(c,1)),h.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),h}}}function ls(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:c}=t,r=c(),i=n.yawDeg*Math.PI/180,s=[Math.cos(i),0,-Math.sin(i)],l=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],h=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function d(g,m){let v=(g-a.width/2)/h,T=(a.height/2-m)/h;return[0,1,2].map(A=>r[A]+s[A]*v+l[A]*T)}let x=1249;return{atDistance(g,m){let v=d(g,x),T=Math.hypot(v[0],v[2]);return[f[0]+v[0]/T*m,f[2]+v[2]/T*m]},heightAt(g,m,v){let T=d(g,x-m);return f[1]+T[1]/Math.hypot(T[0],T[2])*v},onGround(g,m){let v=d(g,m);for(let T=5;T<900;T+=.05){let A=f[0]+v[0]*T,k=f[2]+v[2]*T,w=Math.max(0,o(A,k));if(f[1]+v[1]*T<=w)return[A,w,k]}return null},shoreAlong(g,m,v){let T=d(g,x),A=Math.hypot(T[0],T[2]);for(let k=v;k<400;k+=.05){let w=f[0]+T[0]/A*k,y=f[2]+T[2]/A*k;if(o(w,y)>=m)return[w,y,k]}return null}}}var Vi=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function cs(e,t,o){let{THREE:n,groundHeight:a,ground:c}=e,r=e.rng("terrain-landscape"),i=vo(e),s=vo(e),l=new n.Matrix4,h=[.056,.05,.03],f=(F,B=0)=>[h[0]*F*(1+B*.6),h[1]*F*(1+Math.max(-B,0)*1.2),h[2]*F*(1-B*(B>0?.6:1.4))];function d(F,B,_,O,U,K,X,re=0,se=i){let te=[];for(let we=-O;we<F+O;we+=O*r.range(.35,.8))te.push([we,O*r.range(.45,.95),r.range(1-U*1.7,1+U*.45)]);let Me=Math.min(.5,U*1.5),Ge=Math.max(4,Math.ceil(F/B)),de=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Se=[],Ce=0;for(let we=0;we<=Ge;we++){let le=we/Ge*F,Te=K(le);for(;Ce<te.length&&te[Ce][0]<le-O;)Ce++;let qe=.92-Me*1.1;for(let Q=Ce;Q<te.length&&te[Q][0]<le+O;Q++){let ve=(le-te[Q][0])/te[Q][1];ve*ve<1&&(qe=Math.max(qe,te[Q][2]*(1-Me+Me*Math.sqrt(1-ve*ve))))}qe*=.9+.13*c.noise2(le*.9+X,3.3)+.09*c.noise2(le*.31+X,9.3);let tt=Math.max(0,Te.top*qe),W=(c.noise2(le*.13+X,8.1)-.5)*_*.5,G=.45+1.1*c.noise2(le*1.3/O+X,1.7);Se.push({c:f(G*(1-.3*Math.max(re,0)),re+.35*c.noise2(le*.05+X,5.5)),pts:de.map(([Q,ve],Fe)=>{let ot=(c.noise2(le*.4+Fe*7.3+X,Fe*3.1)-.5)*_*.16*(ve>0?1:0),Ke=Q*_+W+ot;return[Te.x+Te.out[0]*Ke,ve===0?-.2:.3+tt*ve,Te.z+Te.out[1]*Ke,ve]})})}let He=new n.Vector3,Ue=new n.Vector3,Ae=(we,le)=>{let Te=Se[Math.max(0,we-1)].pts[le],qe=Se[Math.min(Ge,we+1)].pts[le],tt=Se[we].pts[Math.max(0,le-1)],W=Se[we].pts[Math.min(de.length-1,le+1)];return He.set(qe[0]-Te[0],qe[1]-Te[1],qe[2]-Te[2]),Ue.set(W[0]-tt[0],W[1]-tt[1],W[2]-tt[2]),He.cross(Ue).normalize(),He.toArray()},Ie=(we,le)=>se.vertex(Se[we].pts[le],Ae(we,le),Se[we].c,Se[we].pts[le][3]);for(let we=0;we<Ge;we++)for(let le=0;le<de.length-1;le++)Ie(we,le),Ie(we+1,le),Ie(we+1,le+1),Ie(we,le),Ie(we+1,le+1),Ie(we,le+1)}Vi.forEach((F,B)=>{let _=F.p,O=Math.hypot(...[0,1].map(re=>t.atDistance(_[_.length-1][0],F.dist)[re]-t.atDistance(_[0][0],F.dist)[re])),U=_[0][0],K=_[_.length-1][0],X=re=>{let se=1;for(;se<_.length-1&&_[se][0]<re;)se++;let te=Math.min(1,Math.max(0,(re-_[se-1][0])/(_[se][0]-_[se-1][0])));return _[se-1][1]+(_[se][1]-_[se-1][1])*te};d(O,F.step||1.3,F.depth,F.crown,F.rough,re=>{let se=U+(K-U)*re/O,te=.6*c.noise2(se*.021+B*9.1,4.4)+.4*c.noise2(se*.06+B*5.3,8.8),Me=X(se),Ge=Me+(F.uneven||0)*(Math.max(Me,0)*1.9+2)*(te-.45),de=F.dist*(1+.04*Math.sin(se*.011+B)),[Se,Ce]=t.atDistance(se,de),He=Math.hypot(Se,Ce);return{x:Se,z:Ce,top:Me===0&&Ge<=0?0:Math.max(0,t.heightAt(se,Ge,de)),out:[Se/He,Ce/He]}},B*31.7+5,F.warm,B===0?s:i)});let x=62;for(;x<294;){let F=Math.min(r.range(9,26),297-x),B=r.range(650,1700),_=r.range(6,13),O=F*Math.PI*B/180,U=x,K=r.range(0,500);d(O,B*.008,26,r.range(9,18),.35,X=>{let re=X/O,se=(U+F*re)*Math.PI/180,te=B*(1+.12*(c.noise2(re*3+K,2.2)-.5)),Me=Math.min(1,re*9,(1-re)*9);return{x:Math.sin(se)*te,z:-Math.cos(se)*te,top:_*Me*(.55+.7*c.noise2(re*9+K,6.6)),out:[Math.sin(se),-Math.cos(se)]}},K),x+=F*r.range(.7,1.15)}let g=[0,1,2,3].map(F=>{let B=new n.IcosahedronGeometry(1,1),_=B.attributes.position,O=new n.Vector3;for(let U=0;U<_.count;U++){O.fromBufferAttribute(_,U);let K=.78+.5*c.noise2(O.x*2.1+F*9+O.y*1.3,O.z*2.1+O.y*1.7+20);_.setXYZ(U,O.x*K,O.y*K,O.z*K),O.normalize(),B.attributes.normal.setXYZ(U,O.x,O.y,O.z)}return B});function m(F,B,_,O,U,K,X=0){l.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(O,U,O*r.range(.8,1.2))),l.setPosition(F,B,_),i.add(g[r.int(0,3)],l,f(K*r.range(.8,1.25),X+r.range(0,.4)))}function v(F,B,_,O,U){let K=Math.max(0,a(F,B)),X=Math.sqrt(7/U);for(let re=0;re<U;re++){let se=r.range(-.45,.45);m(F+se*O,K+_*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(se)),B+r.range(-.35,.35)*O,O*r.range(.12,.28)*X,_*r.range(.26,.5)*X,1.15,-.5)}}{let[F,B]=t.atDistance(2240,640),_=t.heightAt(2240,26,640);m(F,_*.45,B,1.3,_*.5,.8);for(let O=0;O<13;O++){let U=r.range(.12,.95),K=1.7*Math.sin(Math.PI*(.12+.8*U));m(F+r.range(-.8,.8)*K,_*U,B,K*r.range(.35,.65),_*r.range(.05,.1),.8)}}for(let[F,B,_,O]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[U,K]=t.atDistance(F,_);v(U,K,t.heightAt(F,B,_)-a(U,K),O,26)}function T(F,B,_,O=0){let U=F/1965;for(let[K,X,re]of _){let[se,te]=t.atDistance(K,F*r.range(.98,1.02)),Me=t.heightAt(K,X,F),Ge=re*U;m(se,Me*.42,te,Ge*.85,Me*.46,B,O);for(let de=0;de<9;de++){let Se=r.range(-1,1);m(se+Se*Ge*.8,Me*(.84-.42*Se*Se-r.range(0,.12)),te,Ge*r.range(.2,.36),Me*r.range(.12,.17),B,O)}}}T(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),T(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let A=1.9,k=new n.Vector3(0,1,0),w=new n.Vector3,y=new n.Vector3,z=new n.Vector3,p=new n.Quaternion;function M(F,B,_,O=640){let U=O/1965,[K,X]=t.atDistance(F,O),re=t.heightAt(F,B,O),se=_*U,te=[-X/O,K/O],Me=Math.round(8+_*1.8);for(let Ge=0;Ge<Me;Ge++){let de=r.range(-1,1),Se=de*se*.9,Ce=(re-.4)*Math.sqrt(1-.75*de*de)*r.range(.8,1),He=Math.hypot(Se,Ce),Ue=r.range(.3,.72);w.set(te[0]*Se,Ce,te[1]*Se).normalize(),l.compose(y.set(K+te[0]*Se*Ue,.3+Ce*Ue,X+te[1]*Se*Ue),p.setFromUnitVectors(k,w),z.set(.3+.045*He,He*.28,.3+.045*He)),i.add(g[r.int(0,3)],l,f(A*r.range(.85,1.2),1))}}M(1288,23,21),M(1183,6,11),M(1425,7,9),M(1887,23,8);for(let F of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[B,_]=t.atDistance(F,420),O=t.heightAt(F,r.range(19,25),420);for(let U=0;U<4;U++)m(B+r.range(-.12,.12),O*(.45+.15*U),_,.38-.05*U,O*.12,A,1)}T(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),T(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let S=e.CONFIG.MILLS,R=0;for(let F=0;F<900&&R<30;F++){let B=r()<.3,_=-r.range(B?190:420,1100),O=B?r.range(30,420):-r.range(36,140);if(a(O,_)<.3||S.some(K=>Math.hypot(O-K.x,_-K.z)<24))continue;let U=r.range(1.4,3);v(O,_,U,U*r.range(1.2,2.4),7),R++}let C=new n.BoxGeometry(1,1,1),H=(()=>{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),B=new n.ExtrudeGeometry(F,{depth:1,bevelEnabled:!1});return B.translate(0,0,-.5),B.rotateY(Math.PI/2),B})(),N=new n.ConeGeometry(.7071,1,4);N.rotateY(Math.PI/4),N.translate(0,.5,0);let D=(F,B,_,O,U,K,X)=>l.makeRotationY(O).scale(new n.Vector3(U,K,X)).setPosition(F,B,_),b=[.1,.066,.052],E=[.055,.062,.066];function L(F,B,_,O,U,K,X=r.range(-.5,.5)){let[re,se]=t.atDistance(F,B),te=Math.max(.3,a(re,se))-.1,Me=Math.atan2(-re,-se)+X;o.add(C,D(re,te+U/2,se,Me,_,U,O),b,te),o.add(H,D(re,te+U,se,Me,_+.8,K,O+1),E,te),o.add(C,D(re+Math.cos(Me)*_*.3,te+U+K,se-Math.sin(Me)*_*.3,Me,.9,1.6,.9),b,te)}L(2768,330,11,5,1.5,1.3,.12),L(2840,330,8.4,5.6,1.6,1.6,.2),L(262,690,11,7,2.1,2.4,.5),L(352,660,8,6,2,1.9,-.2),L(60,640,12,7,2,2.2,-.3),L(-180,700,14,9,2.4,3.2,.3),L(3180,600,13,8,2.3,3,-.3);{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),B=new n.ExtrudeGeometry(F,{depth:1,steps:5,bevelEnabled:!1});B.translate(0,0,-.5);let _=B.attributes.position;for(let re=0;re<_.count;re++)_.setY(re,_.getY(re)*(1-.16*(1-4*(_.getZ(re)+.1)**2)));B.rotateY(Math.PI/2),B.computeVertexNormals();let[O,U]=t.atDistance(1834,166),K=a(O,U)-.1,X=Math.atan2(-O,-U)+1.1;o.add(C,D(O,K+.55,U,X,2.7,1.1,2.3),[.05,.036,.03],K),o.add(B,D(O,K+1,U,X,3.1,1.45,3.1),[.04,.03,.026],K)}for(let[F,B,_]of[[2515,318,8],[2701,300,4.2]]){let[O,U]=t.atDistance(F,B),K=Math.max(.3,a(O,U)),X=Math.atan2(-O,-U);o.add(C,D(O,K+.45,U,X,_,.9,3.2),[.03,.04,.018],K),o.add(H,D(O,K+.9,U,X,_,.4,3.4),[.3,.29,.3],K)}function P(F,B,_,O,U){let[K,X]=t.atDistance(F,B),re=t.heightAt(F,_,B),se=Math.atan2(-K,-X)+.35;if(o.add(C,D(K,re*.4,X,se,O,re*.8,O),U?b:[.05,.03,.03],.4),o.add(N,D(K,re*.8,X,se,O*1.04,re*.2,O*1.04),E,.4),!U)return;let te=O*2.6;o.add(C,D(K+Math.cos(se)*te,re*.1,X-Math.sin(se)*te,se,O*4.2,re*.2,O*2),b,.4),o.add(H,D(K+Math.cos(se)*te,re*.2,X-Math.sin(se)*te,se,O*4.2,re*.15,O*2.2),E,.4)}P(1487,700,27,1.3,!1),P(3420,1900,30,4,!0);let V=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=F=>{e.addSharedUniforms(F),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:s,treeMaterial:V}}var Wi=[.74,.66,.62],Oi=[.21,.185,.155],da=[.06,.05,.042];function us(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:c}=e,r=e.rng("terrain-props"),i=vo(e),s=vo(e),l=[],h=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),d=new o.Matrix4,x=new o.Matrix4,g=new o.Euler,m=new o.Quaternion,v=(p,M=.18)=>{let S=1+r.range(-M,M);return p.map(R=>R*S)},T=(p,M,S,R,C,H,N,D,b,E,L=0,P=0,V=0)=>{x.compose(new o.Vector3(C,H,N),m.setFromEuler(g.set(L,P,V)),new o.Vector3(D,b,E)).premultiply(d),p.add(M,x,S,R)},A=(p,M,S,R,C=0,H=0)=>d.compose(new o.Vector3(p,M,S),m.setFromEuler(g.set(C,R,H,"YXZ")),new o.Vector3(1,1,1)),k=(p,M)=>Math.atan2(-p,-M);g.order="XYZ";function w(p,M,S,R){let[C,H,N]=t.onGround(p,M);A(C,H-.1,N,k(C,N)+R),g.order="XYZ";let D=S,b=(...E)=>T(s,h,v(Wi,.06),H,...E);for(let E of[-1,.45,1]){let L=E*(D/2-.12);b(L,.21,.2,.07,.46,.07),b(L,.42,-.25,.07,.9,.06,-.16),b(L,.41,0,.05,.06,.5)}for(let E=0;E<4;E++)b(0,.455,.2-E*.13,D,.03,.1);b(0,.41,.26,D,.09,.03),b(0,.84,-.31,D,.11,.03,-.16),l.push({what:"bench",x:C,z:N,radius:D/2+.4})}w(790,1289,2.4,.25),w(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[M,S]=t.atDistance(1313,p-.7);A(M,0,S,k(M,S)+.12,0,.02),g.order="XYZ";for(let R=0;R<4;R++)T(i,h,v(Oi),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-R*.24,2.5+r.range(-.15,.15),.045,.21);for(let R of[-1,.05,1])for(let C of[-.3,.32])T(i,f,v(da),0,R,-.05,C,.05,.5,.05);l.push({what:"jetty",x:M,z:S,radius:1.25})}{let M=c.LAYOUT.path.xCenter-1.25,S=n(M,-188);A(M,S,-188,.05),g.order="XYZ";for(let R of[-1,1])T(s,h,v(da),S,R*.6,.66,0,.13,1.35,.13);for(let R=0;R<6;R++)T(s,h,v(da),S,0,.26+R*.19,0,1.15,.183,.05);T(s,h,v(da),S,0,.72,.05,1.3,.11,.05,0,0,.7),l.push({what:"gate",x:M,z:-188,radius:1.2})}for(let[p,M,S,R]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let C=n(p,M);A(p,C,M,r.range(0,3)),g.order="XYZ",T(s,f,v([.075,.066,.055]),C,0,S/2-.12,0,.055,S,.055,R,0,R*.6),l.push({what:"post",x:p,z:M,radius:.15})}let y=[0,1,2].map(p=>{let M=new o.IcosahedronGeometry(1,0),S=M.attributes.position;for(let R=0;R<S.count;R++){let C=.75+.45*a.noise2(S.getX(R)*3+p*11,S.getZ(R)*3+S.getY(R)*5+9);S.setXYZ(R,S.getX(R)*C,S.getY(R)*C*.65,S.getZ(R)*C)}return M.computeVertexNormals(),M});for(let p=0,M=0;p<420&&M<12e3;M++){let S=6-62*Math.pow(r(),1.4),R=c.LAYOUT.path.xCenter+r.range(-1.35,1.35),C=a.pathMask(R,S);if(r()>.06+3.2*C*(1-C)+.35*C)continue;let H=.01+.045*Math.pow(r(),3.5),N=n(R,S);A(R,N+H*.1,S,r.range(0,6.28)),g.order="XYZ";let D=r.range(.75,1.15);T(s,y[p%3],[.27*D,.21*D,.18*D],N,0,0,0,H,H,H*r.range(.7,1.3)),p++}let z=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return z.name="terrain props",z.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},z.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:s,material:z,places:l}}var qi=1500;async function Ui(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,c=new t.Group;c.name="terrain";let r=(p,M,S,R,{order:C=0,parent:H=c,tall:N=1.8}={})=>{let D=L=>{let P=new t.Mesh(L,S);return P.name=p,P.renderOrder=C,R&&P.layers.set(a.MAIN_ONLY),H.add(P),P},b=Gn(t,M,e.eye,qi,{grow:L=>L*N+.5}).map(L=>({mesh:D(L.geometry),block:L.block}));if(b.length===1)return e.culler.add(b[0].mesh,b[0].block),[b[0].mesh];M.boundingSphere||M.computeBoundingSphere();let E=D(M);return e.culler.addSet(E,b),[E,...b.map(L=>L.mesh)]},i=rs(e),s=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,s),s.dispose();let l=[],h=new t.Group;h.name="ground",c.add(h);for(let p of ns(e)){let M=r(`ground ${p.name}`,p.geometry,i.material,p.mainOnly,{order:10,parent:h});p.name==="unmirrored"&&l.push(...M)}let f=ls(e),d=us(e,f),x=cs(e,f,d.dry),g=e.mirrorNeed,[m,v]=Hn(t,x.trees.build(),(p,M,S,R,C,H,N,D,b)=>g.point(p,M,S)||g.point(R,C,H)||g.point(N,D,b)||g.point((p+R+N)/3,(M+C+D)/3,(S+H+b)/3)||g.point((p+R)/2,(M+C)/2,(S+H)/2)||g.point((R+N)/2,(C+D)/2,(H+b)/2)||g.point((N+p)/2,(D+M)/2,(b+S)/2)),T=[],A=[];if(m&&A.push(...r("far trees",m,x.treeMaterial,!1,{tall:3})),v){let p=r("far trees",v,x.treeMaterial,!0,{tall:3});A.push(...p),T.push(...p)}A.push(...r("right wood",x.wood.build(),x.treeMaterial,!0,{tall:3})),T.push(...l);let k=!0;r("waterside props",d.wet.build(),d.material,!1),r("props and farms",d.dry.build(),d.material,!0),o.add(c);let w=i.uniforms,y=(p,M,S)=>n.define({id:`terrain.${p}`,tab:"Terrain",label:M,...S});y("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:p=>w.uPathVis.value=p}),y("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:p=>w.uGroundTint.value.setRGB(...p)}),y("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:p=>w.uTexScale.value=p}),y("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:p=>w.uWetness.value=p});let z=(p,M,S,R)=>y(p,M,{min:0,max:1,step:.01,value:R,onChange:C=>S.value=C});return z("trackPatches","Track: grain gathered into damp and dry patches",w.uTrackPatches,0),z("trackRagged","Track: wandering edges and middle strip",w.uTrackRagged,0),z("bankLip","Far bank waterline: lighter, broken lip",w.uBankLip,0),z("ditchRim","Right ditch: rough near bank hides water",w.uDitchRim,1),y("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:p=>{for(let M of A)M.userData.on=p>.001,M.scale.y=Math.max(p,.001)}}),{group:c,ground:h,places:d.places,groundMaterial:i,update(){if(i.prepare(),g.lean!==k){k=g.lean;for(let p of T)p.layers.set(k?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(c),c.traverse(p=>p.geometry&&p.geometry.dispose()),i.material.dispose(),i.dispose(),x.treeMaterial.dispose(),d.material.dispose();for(let p of i.textures)p.dispose()}}}var Ka={};so(Ka,{create:()=>s0});var lt=Qt(Vt()),Ut=e=>e.isVector3?e:new lt.Vector3(e[0],e[1],e[2]),fa=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,c=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=c*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,c,r){let i=new lt.Vector3().subVectors(n,t).cross(new lt.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],l=[0,1,2,0,2,3];s.forEach((h,f)=>this.vert(h,i,c[l[f]][0],c[l[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let c=t.map(Ut),r=c.length,i=[],s=[],l=this.rnd()*3,h=this.rnd()*3,f=.86+.14*this.rnd();for(let d=0;d<r;d++){let x=new lt.Vector3().subVectors(c[Math.min(r-1,d+1)],c[Math.max(0,d-1)]).normalize(),g=Ut(Array.isArray(n[0])||n[0]?.isVector3?n[d]:n),m=g.clone().addScaledVector(x,-g.dot(x)).normalize(),v=new lt.Vector3().crossVectors(x,m),[T,A]=typeof o=="function"?o(d/(r-1)):o,k=(w,y)=>c[d].clone().addScaledVector(m,w*T/2).addScaledVector(v,y*A/2);i.push([k(-1,-1),k(1,-1),k(1,1),k(-1,1)]),d&&(l+=c[d].distanceTo(c[d-1])),s.push([l/this.tile,T/this.tile,A/this.tile])}for(let d=0;d<r-1;d++)for(let x=0;x<4;x++){let g=(x+1)%4,m=s[d][1+x%2],v=h+x*.27;this.quad(i[d][x],i[d][g],i[d+1][g],i[d+1][x],[[v,s[d][0]],[v+m,s[d][0]],[v+m,s[d+1][0]],[v,s[d+1][0]]],f)}if(!a.open){let d=[[0,0],[.1,0],[.1,.1],[0,.1]],x=i[0],g=i[r-1];this.quad(x[3],x[2],x[1],x[0],d,f),this.quad(g[0],g[1],g[2],g[3],d,f)}}box(t,o,n,a,c){let r=Ut(t),[i,s]=c?c.map(Ut):[new lt.Vector3(1,0,0),new lt.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],i)}pole(t,o,n,a,c=7,r={}){let i=Ut(t),s=Ut(o),l=new lt.Vector3().subVectors(s,i),h=l.length();l.normalize();let f=Math.abs(l.y)>.9?new lt.Vector3(1,0,0):new lt.Vector3(0,1,0);f.addScaledVector(l,-f.dot(l)).normalize();let d=new lt.Vector3().crossVectors(l,f),x=this.rnd()*3,g=this.rnd()*3,m=.86+.14*this.rnd(),v=r.segs??1,T=r.bend??0,A=(k,w)=>{let y=w/v,z=k/c*Math.PI*2,p=n+(a-n)*y,M=f.clone().multiplyScalar(Math.cos(z)).addScaledVector(d,Math.sin(z)),S=i.clone().addScaledVector(l,h*y).addScaledVector(M,p);return S.y-=T*4*y*(1-y),[S,M,x+k/c*6.28*n/this.tile,g+h*y/this.tile]};for(let k=0;k<v;k++)for(let w=0;w<c;w++){let y=[A(w,k),A(w+1,k),A(w+1,k+1),A(w,k+1)];for(let z of[0,1,2,0,2,3])this.vert(y[z][0],y[z][1],y[z][2],y[z][3],m)}for(let k=1;k<c-1;k++){for(let w of[0,k+1,k])this.vert(A(w,0)[0],l.clone().negate(),w*.03,0,m);for(let w of[0,k,k+1])this.vert(A(w,v)[0],l,w*.03,0,m)}}grid(t,o,n,{wrap:a=!1,flip:c=!1}={}){let r=[];for(let d=0;d<=o;d++)for(let x=0;x<=t;x++)r.push(n(x,d));let i=(d,x)=>r[x*(t+1)+d],s=r.map(()=>new lt.Vector3),l=[],h=new lt.Vector3,f=new lt.Vector3;for(let d=0;d<o;d++)for(let x=0;x<t;x++){let g=d*(t+1)+x,m=[g,g+1,g+t+2,g+t+1];for(let v of[[m[0],m[1],m[2]],[m[0],m[2],m[3]]]){let T=c?[v[0],v[2],v[1]]:v;h.subVectors(r[T[1]].p,r[T[0]].p),f.subVectors(r[T[2]].p,r[T[0]].p);let A=h.clone().cross(f);if(!(A.lengthSq()<1e-14)){for(let k of T)s[k].add(A);l.push(T)}}}if(a)for(let d=0;d<=o;d++){let x=s[d*(t+1)],g=s[d*(t+1)+t];x.add(g),g.copy(x)}for(let d of s)d.normalize();for(let d of l)for(let x of d)r[x].tint&&(this.tint=r[x].tint),this.sheltered=!!r[x].sheltered,this.vert(r[x].p,s[x],r[x].u,r[x].v,r[x].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,n,a=[0,0,1],c=[1,0,0],r=20,i=6){let s=Ut(t),l=Ut(a),h=Ut(c),f=new lt.Vector3().crossVectors(l,h);this.grid(r,i,(d,x)=>{let g=d/r*Math.PI*2,m=x/i*Math.PI*2,v=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(f,Math.sin(g));return{p:s.clone().addScaledVector(v,o+n*Math.cos(m)).addScaledVector(l,n*Math.sin(m)),u:g,v:m}})}get triangles(){return this.pos.length/9}geometry(){let t=new lt.BufferGeometry;return t.setAttribute("position",new lt.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new lt.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new lt.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new lt.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new lt.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:hs,sin:ds,cos:Ki,min:ps,max:Kt,abs:Do,floor:fs,sqrt:ji,pow:Ml}=Math,jt=(e,t,o)=>ps(o,Kt(t,e)),Lo=(e,t,o)=>e+(t-e)*o,eo=(e,t,o)=>{let n=jt((o-e)/(t-e),0,1);return n*n*(3-2*n)},Bt={from:-.05,past:.03,over:1.045};function ms({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:c=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),s=n*Bt.over,l=o+Bt.past-Bt.from,h=1/Bt.over,f=-Bt.from/l,d=1-Bt.past/l,x=64,g=Float32Array.from({length:x*x},()=>c()),m=(C,H)=>{let N=fs(C),D=fs(H),b=C-N,E=H-D,L=N&x-1,P=N+1&x-1,V=(D&x-1)*x,F=(D+1&x-1)*x,B=b*b*(3-2*b),_=E*E*(3-2*E);return Lo(Lo(g[V+L],g[V+P],B),Lo(g[F+L],g[F+P],B),_)},v=[1/3,2/3,1].map((C,H)=>({u:C*h,w:.07*(H===2?1.1:.9+.3*c())/s,bow:.012*r*(c()-.5),ph:c()*6})),T=Array.from({length:a},(C,H)=>{let N=H===0||H===a-1;return{v:Lo(f+.004,d-.003,H/(a-1))+(N?0:r*(c()-.5)*.12/l),w:.064*(.75+.5*c())/l,tilt:r*(c()-.5)*.09/l,over:h+(.02+c()*.05)/s}}),A=.905*h,k=o-.5,w=1.75,y=.62,z=2.45,p=C=>{let H=(1.1-ji(Kt(0,1.21-.4*C)))/.2;return(1-H)*(1-H)*w+2*H*(1-H)*z+H*H*y},M=C=>k-.16*ds(hs*C),S=[.31,.62].map(C=>C*A),R=Array.from({length:e},(C,H)=>{let N=jt((H+.5)/e/A,0,1);return{hub:p(N),tip:M(N)}});for(let C=0;C<t;C++){let H=(C+.5)/t,N=(H-f)*l,D=T.filter(E=>(Do(H-E.v)-Do(E.tilt)*.5)*t<E.w*t*.95+3),b=.006*h*(.5+.5*Ki(H*t*(2*hs)/(t/16)));for(let E=0;E<e;E++){let L=(E+.5)/e,P=0,V=0;if(H>=f-.002&&H<=d+.004){for(let we of v){let le=Do(L-(we.u+we.bow*ds(H*9+we.ph)))*e,Te=we.w*e/2;P=Kt(P,jt(Te-le+.5,0,1)),V=Kt(V,1-eo(Te*.6,Te*1.9+1.5,le))}V=Kt(V,1-eo(1.5,5,L*e))}for(let we of D){if(L>we.over)continue;let le=Do(H-(we.v+we.tilt*(L-.5)))*t,Te=we.w*t/2;P=Kt(P,jt(Te-le+.5,0,1)),V=Kt(V,1-eo(Te*.6,Te*1.9+2,le))}let{hub:F,tip:B}=R[E],_=jt((A-b-L)*e+.5,0,1),O=jt((N-F)/l*t+.5,0,1),U=jt((B-N)/l*t+.5,0,1),K=_*O*U,X=ps((A-b-L)*s,L*s+.03,N-F,B-N),re=1-eo(.035,.06,X),se=0;for(let we of S)se=Kt(se,1-eo(.012,.028,Do(L-we)*s));let te=.985+.03*(m(E*.9,C*.9)-.5)+.012*(((E>>1)+(C>>1))%2),Me=.86+.14*eo(.15,.75,m(L*5.5+3.1,H*14+1.7)*.6+m(L*1.9,H*46)*.4),Ge=1-.16*(1-eo(0,.9,N-F))-.07*(1-eo(0,.25,X)),de=1-.05*V,Se=te*Me*Ge*de*(1-.07*se)*(1-.05*re),Ce=.8+.4*m(L*40+9,H*300+5),He=.78+.22*m(L*9+7,H*60+2),Ue=K*He*Me*(1-.45*re)*(1-.4*se)*(1-.72*V),Ae=(C*e+E)*4,Ie=Kt(K,P);i[Ae]=jt(Lo(Ce,Se,K),0,1)*255,i[Ae+1]=K*255,i[Ae+2]=jt(Ue,0,1)*255,i[Ae+3]=Ie*255}}return{data:i,width:e,height:t}}var vs=Qt(Vt());var{PI:st,sin:xt,cos:Qe,min:Oa,max:Go,abs:Bo,pow:wo,round:ws}=Math,to=(e,t,o)=>Oa(o,Go(t,e)),Ze=(e,t,o)=>e+(t-e)*o,Gt=(e,t,o)=>{let n=to((o-e)/(t-e),0,1);return n*n*(3-2*n)},be=(e,t,o)=>new vs.Vector3(e,t,o);function qa(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,c]=e[n],[r,i]=e[n+1],s=r-a,l=n?(i-e[n-1][1])/(r-e[n-1][0]):(i-c)/s,h=n+2<o?(e[n+2][1]-c)/(e[n+2][0]-a):(i-c)/s,f=(t-a)/s,d=f*f,x=d*f;return(2*x-3*d+1)*c+(x-2*d+f)*s*l+(-2*x+3*d)*i+(x-d)*s*h}}var bt=2.2,$i=qa([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function ys(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:c=1,drop:r=0,droop:i=0}={}){let s=e.hub-2.24,l=f=>t*$i(Ze(2.2,11.65,(f-bt)/(s-bt)));return{k:t,top:s,R:l,profile:f=>Ze(Xi(f),.96*wo(Go(0,1-wo(f,n)),.5),o*Gt(0,.2,f)),capW:t*a,capH:c,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:f=>l(f)*Qe(st/8)}}function xs(e,t,o){let n=e-ws(e/(st/4))*(st/4),a=t*Qe(st/8)/Qe(n),c=t*(1-o),r=to(.5+(c-a)/(2*.022*t),0,1);return Ze(c,a,r)-.022*t*r*(1-r)}function bs(e,t,o,{cols:n=12,rows:a=40,off:c=[0,0],tip:r=[0,0],relief:i=1}){let s=n*8,l=(g,m,v)=>{let T=to((v-bt)/(t.top-bt),0,1);return be(c[0]+r[0]*T+xt(g)*m,v,c[1]+r[1]*T+Qe(g)*m)},{top:h,R:f}=t,d=[[.62,bt+.3],[.5,bt+.06],[.3,bt-.03],[.12,bt-.02],[.02,bt+.06]],x=a+d.length;return e.grid(s,x,(g,m)=>{let v=g/s*st*2,T=g%s/s,A,k=0;if(m<d.length)k=d[m][0],A=d[m][1];else{let b=(m-d.length)/a;A=Ze(bt+.16,h,b)}let w=T*8,y=o(w*2.2+3,A*.7)-.5,z=o(w*9,A*2.6+40)-.5,p=m<d.length?(o(w*14,90)-.5)*.18*i:0,M=xs(v,f(Go(A,bt)),.012)-k+(y*.13+z*.05)*i,S=Ze(.55,1,Gt(0,1.5,h-A)),R=m<d.length-1?.55:Ze(.85,1,Gt(0,.5,A-bt)),C=.78+.45*(o(w*6+7,A*.22)-.5)+.6*(o(w*1.3,A*.35+20)-.5),H=o(w*.9+60,A*.22+5)-.5,N=[1+.7*H,1,1+1.1*H],D=.5*(o(w*1.7+11,A*.45)-.5);return{p:l(v,M,A+p),u:g/s*14+D,v:A/2,k:Oa(1.1,C)*S*R,tint:N,sheltered:m<d.length}},{wrap:!0}),l}function ks(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,c=[-.6,0,.5,1.3,bt+.32];e.grid(a,c.length-1,(r,i)=>{let s=r/a*st*2,l=c[i],h=s-ws(s/(st/4))*(st/4),f=t.k*Ze(5.42,5.25,to(l/bt,0,1))*Qe(st/8)/Qe(h);return{p:be(o[0]+xt(s)*f,l,o[1]+Qe(s)*f),u:r/a*16,v:l/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function Ms(e,t,{off:o=[0,0],front:n=0}){let c=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,s)=>{let l=i/48*st*2,h=xs(l,r[s]*t.k*1.01,.04);return{p:be(o[0]+xt(l)*h,c[s],o[1]+Qe(l)*h),u:i/48*14,v:c[s]/1.5,k:[.6,1,.9,.55][s]*Ze(1,.3,Gt(.9,.975,Qe(l-n+.12))),sheltered:!0}},{wrap:!0})}function Fo(e,t,o){let n=t*st/180,a=be(xt(n),0,Qe(n)),c=be(Qe(n),0,-xt(n));return{N:a,X:c,at(r,i,s=0,l=null){let h=(l??(i<bt?e.k*Ze(5.42,5.25,i/bt)*Qe(st/8):e.apothem(i)))+s;return be(o[0],i,o[1]).addScaledVector(a,h).addScaledVector(c,r)}}}var Ua=[.7,.68,.61],Va=[.12,.09,.06],Yi=[.035,.034,.036];function Po(e,t,o,n,a,c,r){let i=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),l=Go(i.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,h=(x,g,m=0)=>o.at(x,g,m,l),f=be(0,1,0);t.color=[.055,.044,.035],t.beam([h(n,a-r/2-.1,-.3),h(n,a+r/2+.1,-.3)],[c+.2,.62],o.X),e.color=Yi,e.beam([h(n,a-r/2,.012),h(n,a+r/2,.012)],[c,.03],o.X),e.color=Va;let d=.065;for(let x of[-1,1])e.beam([h(n+x*c/2,a-r/2,.03),h(n+x*c/2,a+r/2,.03)],[d,.06],o.X);e.beam([h(n-c/2-.03,a+r/2,.03),h(n+c/2+.03,a+r/2,.03)],[d,.06],f),e.beam([h(n-c/2-.1,a-r/2-.03,.06),h(n+c/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([h(n,a-r/2,.03),h(n,a+r/2,.03)],[.035,.035],o.X),e.beam([h(n-c/2,a,.03),h(n+c/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([h(n,a-r*.4,.05),h(n,a-r*.05,.05)],[c*.42,.02],o.X),t.beam([h(n+c/2+.28,a-r/2,.03),h(n+c/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([h(n-c/2-.22,a+r/2+.17,.06),h(n+c/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function Ss(e,t,o,n,a,c){let r=be(0,1,0);e.detail=t.detail=o.detail=.45;let i=(k,w,y,z)=>{let p=n.k*5.4*Qe(st/8)+.03,M=(R,C,H=0)=>k.at(R,C,H,p);t.color=[.06,.047,.037];let S=5;for(let R=0;R<S;R++){let C=w-z/2+(R+.5)*z/S;t.beam([M(C,.28,0),M(C,.28+y,0)],[z/S-.015,.06+.012*(R%2)],k.X)}for(let R of[.65,.28+y-.4])t.beam([M(w-z/2,R,.05),M(w+z/2,R,.05)],[.13,.05],r);e.color=Va;for(let R of[-1,1])e.beam([M(w+R*(z/2+.05),.1,.03),M(w+R*(z/2+.05),.33+y,.03)],[.1,.12],k.X);e.beam([M(w-z/2-.12,.35+y,.03),M(w+z/2+.12,.35+y,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let R=0;R<7;R++)o.beam([M(w-z/2-.45,.22,.14+R*.2),M(w+z/2+.45,.22,.14+R*.2)],[.18,.05],k.N);for(let R of[-1,0,1])o.beam([M(w+R*(z/2+.2),.1,.05),M(w+R*(z/2+.2),.1,1.4)],[.12,.16],k.X);o.beam([M(w-z/2-.2,.08,1.62),M(w+z/2+.2,.08,1.62)],[.3,.07],k.N)},s=Fo(n,45,a);i(s,1.3,1.85,1),i(Fo(n,225,a),0,1.85,1.1),Po(e,t,s,.12,3.95,.62,.68),Po(e,t,s,0,6.75,.55,.6),Po(e,t,Fo(n,180,a),.1,5.2,.55,.62),Po(e,t,Fo(n,270,a),0,4.4,.6,.66),Po(e,t,Fo(n,225,a),0,5.6,.6,.66),e.detail=.6;let l=.52,h=k=>[s.at(k,0,1,n.k*5.42*Qe(st/8)),s.at(k,3.95,.12)],[f,d]=h(-.4),[x,g]=h(.4);for(let[k,w,y]of[[0,l,[.5,.48,.42]],[l,1,Va]]){e.color=y;for(let[z,p]of[[f,d],[x,g]])e.beam([z.clone().lerp(p,k),z.clone().lerp(p,w)],[.06,.1],s.X);for(let z=1;z<14;z++){let p=z/14;p>k&&p<=w&&e.pole(f.clone().lerp(d,p),x.clone().lerp(g,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:m,r:v}=c,T=(k,w,y)=>be(0,w,0).addScaledVector(v,k).addScaledVector(m,y);e.detail=.75,e.color=[.6,.57,.5],e.pole(T(-5.5,.2,3.5),T(-4.7,3.75,3.15),.075,.06,7),e.pole(T(-5.65,1.75,3.45),T(-5,1.1,3.4),.04,.04,6);let A=-4.35;for(let k of[4.9,5.5])e.beam([T(A,-.2,k),T(A,.5,k)],[.2,.14],v);e.beam([T(A-.35,.5,5.2),T(A+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([T(-4,.3,5.3),T(-3.2,1.45,5.2)],[.42,.3],m),e.color=Ua,e.beam([T(-3.2,1.45,5.2),T(-2.95,2,5.2)],[.3,.24],m)}function Ts(e,t,o,n,a){t.detail=e.detail=.7;let c=[];for(let r=0;r<9;r++){let i=st*.5+st*(r+.5)/9;c.push([Qe(i-st/2+st/2)*9.6,-xt(i-st/2)*9.6])}c.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of c){let s=be(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,i),l=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,l-.5,s.z],[s.x,l+.2,s.z],.13,.12,8),e.color=Ua,e.pole([s.x,l+.2,s.z],[s.x,l+.36,s.z],.128,.11,8)}}function Cs(e,t,o,n){let{n:a,r:c}=t,{rnd:r}=e,i=(d,x,g)=>{let m=be(0,0,0).addScaledVector(c,d).addScaledVector(a,g);return m.y=o(m.x,m.z)+x,m},s=be(0,1,0);e.detail=.4;let l=n*3.6,h=n*7.8;e.color=[.06,.045,.035],e.beam([i(l,1.1,2.6),i(h,.55,2.6)],d=>[Ze(3,1.7,d),2.4],s),e.color=[.075,.05,.036],e.beam([i(l-n*.3,2.75,2.6),i((l+h)/2,1.95,2.6),i(h+n*.35,1.35,2.7)],[2.9,.16],a);for(let d=0;d<6;d++){let x=-n*(5.1+d*.45);e.color=[.1,.07,.05].map(g=>g*r.range(.7,1.2)),e.beam([i(x,-.2,3.2),i(x+r.range(-.1,.1),r.range(.7,1.5)*(1-d*.09),3.2)],[.5,.9],c)}e.color=[.13,.1,.075];let f=null;for(let d=0;d<13;d++){let x=-11+d*1.85+r.range(-.3,.3),g=r.range(.95,1.35),m=6.6+r.range(-.25,.25);if(e.beam([i(x,-.3,m),i(x+r.range(-.12,.12),g,m)],[.14,.12],c),f&&r()<.8)for(let v of[.45,.85])e.beam([i(f[0],v,f[1]),i(x,v+r.range(-.12,.08),m)],[.09,.05],s);f=[x,m]}}var Xi=qa([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),wt=3.05,gs=(e,t)=>e-.62*t*t*Gt(0,wt,e),Wa=-5.45;function _o(e,t){let o=to((-t-1)/4.45,0,1),n=wo(1-wo(o,6),.5),a=e.capW*Ze(3.42,3.16,Gt(-1,wt,t))*n,c=qa([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*c*wo(1-wo(o,7),.62)}}function zs(e,t,o,n,a,{slices:c=40,across:r=40,dx:i=0,relief:s=1,hero:l=!0}){let h=n.eave,f=w=>h-n.droop*w,d=(w,y,z=0)=>{let{w:p,h:M}=_o(n,w),S=1-Bo(y),R=S<=0?0:.5-.5*Qe(st*S),C=n.profile(R)*p*(y<0?-1:1);return be(i+C*(1-z/3),f(w)+R*M*(1-z/4),gs(w,R))},x=w=>{let y=1-w/c;return Ze(wt,Wa,y*(1.6-.6*y))};e.detail=0;let g=[];for(let w=0;w<=c;w++)g.push(x(w));g[0]=Wa+.001,e.grid(r,c,(w,y)=>{let z=w/r*2-1,p=d(g[y],z),M=g[y],S=to((p.y-h)/3.9,0,1),R=(a(p.z*1.1+5,z*4+50)-.5)*.14+(a(p.z*4+9,z*11+70)-.5)*.05,C=be(i,h+1.2,to(p.z,-3,1.5)),H=p.clone().sub(C).normalize();p.addScaledVector(H,R*s),(w===0||w===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let N=.84+.3*(a(p.z*3+2,z*1.5+8)-.5)+.25*(a(p.z*.8,z*2+15)-.5),D=M>-3?M/2:-1.5-(st/2-Math.atan2(Bo(p.x-i)+1e-4,-(M+3)))*1.6;return{p,u:D,v:S*2.4,k:Oa(1,N)*Ze(.8,1,Gt(0,.12,S))}},{flip:!0}),e.grid(r,2,(w,y)=>{let z=w/r*2-1,p=d(wt,z,y===0?0:.32);return p.z+=[0,.03,-.45][y],{p,u:z*3,v:y*.15,k:[.9,.7,.5][y],sheltered:!0}},{flip:!0}),e.grid(1,c,(w,y)=>{let{w:z}=_o(n,g[y]);return{p:be(i+(w?1:-1)*z*.985,f(g[y])+.03,g[y]),u:w,v:g[y]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let m=l?13:5,v=_o(n,wt).w*.95,T=_o(n,wt).h,A=w=>{let y=0,z=1,p=Bo(w)/(_o(n,wt).w*.965);for(let M=0;M<18;M++){let S=(y+z)/2;n.profile(S)>p?y=S:z=S}return y*T*.985};for(let w=0;w<m;w++){let y=Ze(-v,v,w/m),z=Ze(-v,v,(w+1)/m),p=wt-.34+(l?.03*(w%2):0),M=.8+.2*a(w*3.3,4);t.color=[.066*M,.051*M,.039*M];let S=f(wt)-.12-.12*Gt(v,v*.6,Bo(y+z)/2),R=be(i+y,S,p),C=be(i+z,S,p),H=E=>gs(wt,E/T)-wt,N=be(i+z,f(wt)+A(z),p+H(A(z))),D=be(i+y,f(wt)+A(y),p+H(A(y))),b=w*.37;if(t.quad(R,C,N,D,[[b,0],[b+.13,0],[b+.13,(N.y-S)/2],[b,(D.y-S)/2]]),l){let E=be(0,0,-.04);t.quad(C,C.clone().add(E),N.clone().add(E),N,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(R.clone().add(E),R,D,D.clone().add(E),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let k=(w,y,z,p,M,S)=>{o.color=S;let R=14,C=be(i+w,y,wt+.32),H=be(0,0,1),N=D=>{let b=D/R*st*2,E=.62-.38*Qe(b)*M;return be(C.x+Qe(b)*z,y+xt(b)*p*E+.12*Qe(b)*M,C.z)};for(let D=0;D<R;D++)for(let b of[C,N(D),N(D+1)])o.vert(b,H,0,0)};t.color=[.05,.04,.032],t.detail=l?.3:.4,t.beam([be(i-v*.72,h+.22,wt+.2),be(i,h+.24,wt+.24),be(i+v*.72,h+.22,wt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,l&&(k(-.62,h+.22,.72,.36,-1,[.6,.55,.52]),k(1.3,h+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([be(i-v*.84,h+.02,wt+.3),be(i+v*.84,h+.02,wt+.3)],[.06,.03],[0,1,0]))}function Rs(e,t,o,{dx:n=0,layout:a={},hero:c=!0,sides:r=7,fat:i=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},l=o.eave,h=[.22,.18,.14],f=(k,w,y)=>k.clone().addScaledVector(w.clone().sub(k).normalize(),-y);e.color=h,e.detail=.15;let d=be(n,.55,s.foot),x=o.hub-1.12;e.beam([be(n-s.spruit,x,s.spruitZ),be(n,x,s.spruitZ),be(n+s.spruit,x,s.spruitZ)],k=>{let w=1-Bo(k-.5);return[.34*i*(.4+.6*w),.36*i*(.4+.6*w)]},[0,0,1]);let g=l+.3;e.beam([be(n-s.short,g,s.shortZ),be(n+s.short,g,s.shortZ)],[.28*i,.28*i],[0,0,1]);let m=be(n,l+.75,Wa+1);e.shade=(k,w)=>Ze(.62,1,Gt(0,1.4,l+.2-w)),e.pole(d.clone().add(be(0,-.1,-.12)),m,.24*i,.17*i,r+1,{segs:c?4:1}),e.shade=null;for(let k of[-1,1]){e.detail=.2;let w=be(n+k*(s.spruit-.3),x,s.spruitZ-.2),y=d.clone().add(be(k*.22,.05,.1));e.pole(y,f(w,y,.5),.135*i,.115*i,r,{segs:c?4:1,bend:.1}),e.detail=.35;let z=be(n+k*(s.short-.25),g,s.shortZ-.18),p=d.clone().lerp(m,.09).add(be(k*.2,0,0));e.pole(p,f(z,p,.45),.105*i,.09*i,r,{segs:c?3:1,bend:.05})}if(!c&&!a.wheel)return;e.detail=c?.55:.5;let v=be(n,1.35,s.foot-.35),T=.42,A=c?16:8;e.pole(v.clone().add(be(-.55,0,0)),v.clone().add(be(.75,0,0)),.13,.11,8),e.ring(v.clone().add(be(T,0,0)),.78,.055,[1,0,0],[0,1,0],A,c?6:4);for(let k=0;k<8;k++){let w=k*st/4+.2,y=be(0,Qe(w),xt(w));e.pole(v.clone().add(be(T,0,0)),v.clone().add(be(T,0,0)).addScaledVector(y,1.08),.035,.03,5)}for(let k of[-.42,.18])e.beam([be(n+k,.05,s.foot+.1),be(n+k,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([be(n-.7,.12,s.foot-.1),be(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Es(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var Zi=[.055,.043,.034],Qi=[.05,.04,.032],Ji=[.19,.125,.09];function As(e,t,o,n,a){let{segs:c,r0:r=2.05,lead:i,board:s,slim:l=[1,1,1,1],edge:h,twist:f,hero:d,rnd:x}=a,g=T=>to((T-r)/(n-r),0,1),m=T=>Ze(...s,g(T)),v=T=>Ze(...h,g(T));for(let T=0;T<4;T++){let A=D=>Ze(...i,g(D))*l[T],k=T*st/2,w=T%2?-.2:.2,y=(D,b,E)=>{let L=Ze(...f,g(b))*st/180,P=b<r?L*Gt(1,r,b):L,V=D*Qe(P)+E*xt(P),F=-D*xt(P)+E*Qe(P)+w;return be(V*Qe(k)-b*xt(k),V*xt(k)+b*Qe(k),F)},z=D=>y(1,D,0).sub(y(0,D,0)),p=(D,b,E,L,P)=>Array.from({length:P+1},(V,F)=>y(D(Ze(E,L,F/P)),Ze(E,L,F/P),b)),M=(D,b,E)=>Array.from({length:E+1},(L,P)=>z(Ze(D,b,P/E))),S=be(-xt(k),Qe(k),0);e.detail=0,e.color=Zi;let R=be(Qe(k),xt(k),0);e.beam([0,.5,1].map(D=>be(-xt(k)*D*n,Qe(k)*D*n,w)),D=>[Ze(.46,.24,D),Ze(.36,.17,D)],R);let C=d?3:1,H=1.85;for(let D=0;D<C;D++){let b=F=>Ze(A(F),m(F),(D+.5)/C),E=F=>(m(F)-A(F))/C+(d?.02:0),L=.8+.4*x();e.color=Qi.map(F=>F*L);let P=H+(d?x()*.12:0),V=n+(d?(x()-.5)*.12:0);e.beam(p(b,.215-.022*D,P,V,c),F=>[E(Ze(P,V,F)),.045],M(P,V,c))}o.detail=0,o.color=Ji;let N=Go(8,c*2);o.grid(1,N,(D,b)=>{let E=Ze(r+Bt.from,n+Bt.past,b/N);return{p:y(D?Ze(m(E),v(E),Bt.over):m(E),E,0),u:D,v:b/N}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([S.clone().multiplyScalar(1.72).setZ(w),S.clone().multiplyScalar(1.8).setZ(w)],[.465,.37],R))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([be(0,0,-.55),be(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,d?12:6),t){t.detail=.25,t.color=Ua,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let T=0;T<4;T++){let A=T*st/2+.6;t.pole([Qe(A)*.02,xt(A)*.02,.49],[Qe(A+.5)*.17,xt(A+.5)*.17,.49],.04,.03,5)}}}var pa=Math.PI/180,Ds={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Ls=[.195,.135,.107],e0=[.115,.078,.055],t0=[.2,.12,.085],o0=[.76,.4,.12],Fs=[.15,.75,1],Ps=[1,.2,.05],a0=[.74,.7,.62],n0=.13;async function s0(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:c}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,s=[],l=l0(e),h=n.CAMERA.position,f=ms({rnd:e.rng("windmill-sailcloth")}),d=new t.DataTexture(f.data,f.width,f.height,t.RGBAFormat);d.wrapS=d.wrapT=t.ClampToEdgeWrapping,d.magFilter=t.LinearFilter,d.minFilter=t.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),d.needsUpdate=!0;let x={value:new t.Vector3(...a0)},g={value:.3},m={value:.5};for(let w of n.MILLS){let y=n.millFrame(w),z=e.rng(`windmill-${w.id}`),p=Ds[w.id]??Ds.mill3,M=w.detail==="hero",S=w.detail==="mid",R=ys(w,p.k,p.cap),C={value:1},H={value:new t.Vector2},N={},D={value:new t.Vector3(0,0,w.radius)},b={value:new t.Vector3(w.x,w.ground,w.z)},E={value:new t.Vector4(R.apothem(2.2)*1.04,R.apothem(R.top)*1.04,R.top,3.4*R.capH)},L={body:Fs.map(le=>le*(p.air??0)),cap:Fs.map((le,Te)=>.2*le*(p.air??0)+.3*Ps[Te]*(p.bleed??0)),yard:[0,0,0],sails:Ps.map(le=>le*(p.bleed??0))},P=(le,Te)=>{var qe;return N[qe=`${le}-${Te}`]??(N[qe]=h0(e,le,Te,Te==="sail"?{map:d}:M?l[Te]:null,{uDetail:C,uHaze:H,uSag:D,uAir:{value:new t.Vector3(...L[le])},uSailColor:x,uSailLight:g,uSailBright:m,uMill:b,uMillShape:E}))},V={body:{},yard:{},cap:{},sails:{}},F=(le,Te)=>{var tt;let qe=M||Te==="sail"?Te:"plain";return(tt=V[le])[qe]??(tt[qe]=new fa(z))},B=(le,Te,qe,tt)=>{let W=F(le,Te);return W.detail=0,W.shade=null,W.tile=tt??1.5,W.color=qe,W},_=new t.Vector3(h[0]-w.x,0,h[2]-w.z).normalize(),O=new t.Vector3(_.z,0,-_.x),U=M?-.18:0,K=M?-.2:0,X=[O.x*U,O.z*U],re=[O.x*K,O.z*K],se=M?{cols:14,rows:44,relief:1}:S?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};bs(B("body","thatch",Ls,2),R,i,{...se,off:X,tip:re}),ks(B("body","brick",t0,2),R,{off:X,cols:M?4:2}),Ms(B("body","paint",o0),R,{off:[X[0]+re[0],X[1]+re[1]],front:(w.yawDeg-p.turn)*pa});let te={n:_,r:O},Me=(le,Te)=>e.groundHeight(w.x+le,w.z+Te)-w.ground;if(M){let le=F("body","paint"),Te=F("body","wood_weathered");Ss(le,F("body","wood_tarred"),Te,R,X,te),Ts(le,Te,R,te,Me)}else Cs(B("yard","wood_weathered"),te,Me,p.clutter);let Ge=M?{slices:44,across:44,relief:1}:S?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},de=U+K;zs(B("cap","thatch",M?e0:Ls,2),F("cap","wood_tarred"),F("cap","paint"),R,i,{...Ge,dx:de,hero:M}),Rs(F("cap","wood_weathered"),F("cap","wood_tarred"),R,{dx:U,layout:p.tail,hero:M,sides:M?8:S?6:4,fat:M?1.15:S?1:1.15}),(M||S)&&Es(F("cap","paint"),R,de),As(F("sails","wood_weathered"),M||S?F("sails","paint"):null,F("sails","sail"),w.radius,{segs:M?10:S?5:3,...p.sail,hero:M,rnd:z});let Se=new t.Group;Se.name=w.id;let Ce=new t.Group;Ce.rotation.y=p.turn*pa;let He=new t.Group,Ue=new t.Group;Ue.position.set(0,w.hub,n.MILL_HUB_OFFSET),Ue.rotation.x=-y.tilt;let Ae=new t.Group;Ue.add(Ae),He.add(Ue),Se.add(Ce,He),r.add(Se);let Ie=0,we=0;for(let[le,Te]of[["body",Ce],["yard",Se],["cap",He],["sails",Ae]])for(let qe in V[le]){let tt=V[le][qe];if(!tt.pos.length)continue;M&&l[qe]&&(tt.col=tt.col.map((G,Q)=>G/i0[qe][Q%3]));let W=new t.Mesh(tt.geometry(),P(le,qe));W.name=`${w.id}-${le}-${qe}`,Te.add(W),Ie+=tt.triangles,we++}s.push({m:w,f:y,root:Se,cap:He,sails:Ae,mats:N,uDetail:C,uHaze:H,uSag:D,uMill:b,haze:p.haze,triangles:Ie,calls:we,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let v=!1,T=()=>{let w=a.get("mills.select");return w==="All"?s:[s[Number(w.slice(5))-1]]},A=(w,y)=>z=>{if(!v)for(let p of T())p.set[w]=z,y?.(p,z)},k=(w,y,z,p,M)=>a.define({id:`mills.${w}`,tab:"Windmills",label:y,...p,onChange:A(z,M)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((w,y)=>`Mill ${y+1}`)],onChange(){let w=T()[0].set;v=!0;for(let[y,z]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${y}`)&&a.set(`mills.${y}`,w[z]);v=!1}}),k("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),k("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),k("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),k("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(w,y)=>{for(let z in w.mats)w.mats[z].color.setScalar(y*_s)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:w=>m.value=w}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:w=>g.value=w}),k("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(w,y)=>{w.uDetail.value=y;for(let z in w.mats)w.mats[z].normalMap&&w.mats[z].normalScale.setScalar(y)}),{group:r,rotors:s.map(w=>w.sails),stats:s.map(({m:w,triangles:y,calls:z})=>({id:w.id,triangles:y,calls:z})),update(w,y){let z=c.uWindSpeed.value/n.WIND.speed,p=c.uGroundScale.value;for(let M of s){M.uHaze.value.set(c.uHaze.value.x*M.haze,c.uHaze.value.y);let S=M.m.rpm*2*Math.PI/60*M.set.speed*z;M.spin=e.isShot?S*y:(M.spin+S*w)%(2*Math.PI),M.sails.rotation.z=(M.m.bladeDeg+M.set.angle)*pa+M.spin;let R=4*n0/M.m.radius**2;M.uSag.value.x=-Math.sin(M.sails.rotation.z)*R,M.uSag.value.y=-Math.cos(M.sails.rotation.z)*R,M.cap.rotation.y=M.f.yaw+M.set.turn*pa,M.root.position.set(M.m.x,M.m.ground*p,M.m.z),M.uMill.value.copy(M.root.position)}},dispose(){o.remove(r),r.traverse(w=>w.geometry?.dispose());for(let w of s)for(let y in w.mats)w.mats[y].dispose();for(let w in l)for(let y of Object.values(l[w]))y.dispose();d.dispose()}}}var r0=["thatch","brick","wood_tarred","wood_weathered"],i0={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function l0(e){let t={};for(let o of r0)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var c0=`
uniform vec3 uSailColor;
uniform float uSailLight;
uniform float uSailBright;
uniform vec3 uMill;
uniform vec4 uMillShape;
vec4 kdSail;
// How much of the way from p along d the mill itself stands in: 1 behind its body or cap, 0 beside
// it, with an edge soft meters wide. The mill is taken as round about its upright axis.
float kdMillBehind(vec3 p, vec3 d, float soft) {
  vec2 rel = p.xz - uMill.xz;
  float t = -dot(rel, d.xz) / max(dot(d.xz, d.xz), 1e-5);
  if (t <= 0.0) return 0.0;
  vec3 q = p + d * t;
  float y = q.y - uMill.y;
  float up = (y - uMillShape.z) / uMillShape.w;
  float R = y < uMillShape.z ? mix(uMillShape.x, uMillShape.y, clamp(y / uMillShape.z, 0.0, 1.0)) : uMillShape.y * 1.12 * sqrt(max(0.0, 1.0 - up * up));
  return (1.0 - smoothstep(R - soft, R + soft, length(q.xz - uMill.xz))) * step(-0.5, y);
}`,u0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,_s=.5;function h0(e,t,o,n,a){let c={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:c,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(_s),i.name=`mill-${o}`;let s=o==="brick",l=(o==="thatch"||o==="plain"||s)&&t!=="sails";return i.onBeforeCompile=h=>{Object.assign(h.uniforms,a),e.addSharedUniforms(h),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let f=[];o.startsWith("wood")&&f.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),l&&f.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),f.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(f.push(u0),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?c0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${f.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${l}-${s}-${o.startsWith("wood")}-${r}`,i}var sn={};so(sn,{create:()=>x0});var xo=Qt(Vt()),J=(e=0,t=0,o=0)=>new xo.Vector3(e,t,o),Gs=J(0,1,0),zt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,c=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),c,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let l=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-l:l),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],c=J();for(let r=0;r<t.length;r++){c.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(c.y)>.95?J(1,0,0):J().crossVectors(c,Gs).normalize(),s=J().crossVectors(c,i).normalize();i.crossVectors(s,c);let l=[];for(let h=0;h<3;h++){let f=h/3*Math.PI*2,d=J().addScaledVector(i,Math.cos(f)).addScaledVector(s,Math.sin(f));l.push(this.vert(t[r],d.clone().multiplyScalar(o[r]),d,{...n,ref:Math.max(o[0],1e-4)}))}a.push(l)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let s=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][s]),this.tri(a[r][s],a[r+1][i],a[r+1][s])}}strip(t,o,n){let a=null;for(let c=0;c<t.length;c++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},i=n.fray?c/(t.length-1):0,s=[this.vert(t[c],J(-o[c],0,0),J(0,0,1),r,void 0,-1,i),this.vert(t[c],J(o[c],0,0),J(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,c,r){let i=[];for(let s=0;s<=n;s++){let l=r.low+(Math.PI/2-r.low)*s/n,h=[],f=s===n?1:o;for(let d=0;d<f;d++){let x=(d+s*.5)/o*Math.PI*2,[g,m]=a(x,l),v=J(t.x+Math.cos(x)*Math.cos(l)*g,t.y+Math.sin(l)*m,t.z+Math.sin(x)*Math.cos(l)*g),T=J(Math.cos(x)*Math.cos(l)/g,Math.max(0,Math.sin(l))/m,Math.sin(x)*Math.cos(l)/g).normalize();h.push(this.vert(v,J(),T,{...r,ref:1,color:c(v)},void 0,r.soft?1-s/n:0))}i.push(h)}for(let s=0;s<n;s++)for(let l=0;l<o;l++){let h=(l+1)%o,f=i[s+1];this.tri(i[s][l],f[l%f.length],i[s][h]),f.length>1&&this.tri(i[s][h],f[l],f[h])}}blade(t,o,n,a,c=d0){let r=t.length,i=null,s=J(),l=h=>a.fade?h<1-a.fade?ja*h/(1-a.fade):ja+(1-ja)*(h-1+a.fade)/a.fade:0;for(let h=0;h<r;h++){let f=h/(r-1);s.copy(t[Math.min(h+1,r-1)]).sub(t[Math.max(h-1,0)]).normalize();let d=J().copy(n).addScaledVector(s,-n.dot(s)).normalize(),x=a.normal||J().crossVectors(d,s).normalize(),g=(a.flutter||0)*f*f,m={...a,ref:o};if(h===r-1){let v=this.vert(t[h],J(),x,m,g,0,1);this.tri(i[0],i[1],v)}else{let v=o*c(f),T=[this.vert(t[h],d.clone().multiplyScalar(-v),x,m,g,-1,l(f)),this.vert(t[h],d.clone().multiplyScalar(v),x,m,g,1,l(f))];i&&(this.tri(i[0],i[1],T[0]),this.tri(T[0],i[1],T[1])),i=T}}}leaf(t,o,n,a,c,r){let i=J().copy(t).addScaledVector(o,a*.42),s=J().copy(t).addScaledVector(o,a);s.y-=a*.12;let l=J().copy(n).addScaledVector(o,-n.dot(o)).normalize(),h=r.normal||J().crossVectors(l,o).normalize(),f={...r,ref:c},d=this.vert(t,J(),h,f,0),x=this.vert(i,l.clone().multiplyScalar(c),h,f,(r.flutter||0)*.5),g=this.vert(i,l.clone().multiplyScalar(-c),h,f,(r.flutter||0)*.5),m=this.vert(s,J(),h,f,r.flutter||0);this.tri(d,x,g),this.tri(g,x,m)}build(){let t=new xo.BufferGeometry,o=(n,a,c)=>t.setAttribute(n,new xo.Float32BufferAttribute(a,c));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},ja=.76;function d0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Je=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],$a=[.27,.185,.128],yo=[.235,.175,.13],$t=[.175,.1,.066],ma=[.225,.15,.1],No=[.21,.125,.085],f0=[.08,.155,.032],Ya=[.105,.165,.04],Xa=[.2,.145,.062],Ho=[.08,.118,.03],io=[.2,.15,.056],Ht=[.27,.155,.078],Za=[.125,.16,.06],Qa=[.3,.135,.055];var p0=[.085,.066,.046],Bs=[.056,.08,.024],lo=[.09,.158,.033],Hs=[.2,.15,.04],Ft=e=>Math.min(1,Math.max(0,e)),Io=.55;function Ja(e,t,o,n,a,c,r=0,i=1){let s=t()*Math.PI*2,l=t(),h=(l<.6?t.range(0,.18):l<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);l>=.85&&(a*=t.range(.5,.75));let f=a*i*(l<.6?t.range(.05,.08):l<.85?t.range(.07,.1):t.range(.035,.06)),d=l<.6?[.35,.9,1,.3]:[.35,1,.85,.35],x=d.map((g,m)=>{let v=m/(d.length-1);return o.clone().addScaledVector(n,a*v*(1-.3*h*v)).add(J(Math.cos(s)*a*h*.6*v*v,-a*h*.55*v*v,Math.sin(s)*a*h*.6*v*v))});e.strip(x,d.map(g=>f*g),{...c,soft:.8,fray:i===1,refWidth:f})}function Ns(e,t,o,n,a,c){let r=t()*Math.PI*2,i=t.range(.3,1.9),s=t.range(.4,2.2),l=[0,.5,1].map(h=>J(o.x+Math.cos(r)*n*(.62*h+.1*h*h),o.y+n*.55*(i*h-s*h*h),o.z+Math.sin(r)*n*(.62*h+.1*h*h)));e.blade(l,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...c,soft:Io})}function m0(e,t,{x:o=0,z:n=0,H:a=1.8,detail:c=0,plume:r=!0,broken:i=0,leafy:s=1,plumeSize:l=1,open:h,radius:f=[.0032,.0085],glow:d=1,droop:x=0,blur:g=0,tone:m=null,foot:v=null,upright:T=!1,plumeWide:A=1,plumeGlow:k=d}){let w=t(),y=T?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),z=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,M=z+t.gauss()*.9,S=m?_e(m,$t,t()*(v?.2:.5)):_e(_e($a,yo,t()),$t,Math.pow(t(),1.5)*.9),R=Je(S,t.range(.68,1.12)),C=v&&Je(v,t.range(.7,1.15)),H=v?B=>_e(C,R,Ft((B.y/a-.45)/.5)):R,N=B=>J(o+a*(y*B*Math.cos(z)+p*B*B*Math.cos(M)),a*B*(1-.5*(y+p)**2),n+a*(y*B*Math.sin(z)+p*B*B*Math.sin(M))),D=[4,3,2][c],b=[J(o,-.35,n)];for(let B=1;B<=D;B++)b.push(N(B/D));let E=t.range(...f),L=b[b.length-1].clone(),P=N(1).sub(N(.92)).normalize();if(i){let B=N(i),_=t.range(-Math.PI,Math.PI),O=t.range(-.9,.35),U=J(Math.cos(_),O,Math.sin(_)).normalize(),K=a*(1-i)*.95;b.length=0,b.push(J(o,-.35,n),N(i*.5),B,B.clone().addScaledVector(U,K*.55),B.clone().addScaledVector(U,K).add(J(0,-K*.1,0))),L=b[b.length-1].clone(),P=U}let V=b.map((B,_)=>E*(1-.25*(_/(b.length-1))));e.strip(b,V,{color:H,thin:.45*d,phase:w,open:h,soft:Io,blur:g});let F=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][c]*s);for(let B=0;B<F;B++){let _=.25+.68*(B+t())/Math.max(1,F);if(i&&_>i)break;Ns(e,t,N(_),t.range(.18,.45)*(1.1-.35*_),E*t.range(.9,1.6),{color:Je(_e($a,S,m?.9:.6),t.range(.65,1.1)),thin:.8*d,flutter:1,phase:w,open:h,blur:g})}r&&Ja(e,t,L,P,t.range(.09,.22)*(a/1.8)*l,{color:Je(_e(No,S,t.range(.2,.7)),t.range(.7,1)),thin:.5*k,flutter:.5,phase:w,open:h,blur:g},x,A)}var Vo=.18;function en(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:c=.8,brokenChance:r=.06,leafy:i=1,plumeSize:s=1,vary:l=.16,open:h,radius:f,glow:d,droop:x,blur:g,tone:m,foot:v,upright:T,plumeWide:A,plumeGlow:k}){let w=new zt(Vo,a);for(let y=0;y<t;y++){let z=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,M=a*(1+e.gauss()*l*.7-(e()<.2?e()*.25:0)),S=e()<r?e.range(.4,.82):0;m0(w,e,{x:Math.cos(z)*p,z:Math.sin(z)*p,H:Math.max(a*.45,Math.min(a*1.3,M)),detail:n,plume:e()<c,broken:S,leafy:i,plumeSize:s,open:h,radius:f,glow:d,droop:x,blur:g,tone:m,foot:v,upright:T,plumeWide:A,plumeGlow:k})}return w.build()}function Wo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:c=.14,plumeChance:r=.8,plumeSize:i=1,leafy:s=1,tone:l=ma,glow:h=.7,uneven:f=1,radius:d=[.004,.0075],fill:x=3,blur:g=0}){let m=new zt(Vo,n),v=_e(l,No,.5);for(let T=0;T<x;T++){let A=e()*Math.PI*2,k=Math.sqrt(e())*o,w=n*e.range(.6,1),y=e()*Math.PI*2,z=e.gauss()*c*1.5,p=Je(_e(v,yo,e()*.3),.9+f*e.range(-.15,.15)),M=Je(_e(p,$t,.6),.6),S=[0,.5,1].map(R=>J(Math.cos(A)*k+Math.cos(y)*z*w*R,R?w*R:-.35,Math.sin(A)*k+Math.sin(y)*z*w*R));m.blade(S,e.range(.03,.055),J(Math.cos(y+1.57),0,Math.sin(y+1.57)),{color:R=>_e(M,p,Ft(R.y/w)),thin:R=>.1+.5*h*Ft(R.y/w)**2,flutter:.3,phase:e(),normal:J(Math.cos(A)*.5,.7,Math.sin(A)*.5).normalize(),soft:.8},()=>1)}for(let T=0;T<t;T++){let A=e()*Math.PI*2,k=Math.sqrt(e())*o,w=Math.cos(A)*k,y=Math.sin(A)*k,z=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*c+(e()<.12?e.range(1,3)*c:0),M=e()*Math.PI*2,S=Math.pow(e(),3)*e.range(-.6,1.2)*c,R=M+e.gauss()*1.2,C=P=>J(w+z*(p*P*Math.cos(M)+S*P*P*Math.cos(R)),z*P*(1-.4*P*(p+Math.abs(S))**2),y+z*(p*P*Math.sin(M)+S*P*P*Math.sin(R))),H=Je(_e(l,e()<.25?$t:yo,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),N=Je(_e(H,$t,.6),.55),D=P=>_e(N,H,Ft(P.y/z)),b=e(),E=e.range(...d);m.strip([J(w,-.35,y),C(.5),C(1)],[E,E*.85,E*.6],{color:D,thin:P=>.1+.4*h*Ft(P.y/z)**2,phase:b,soft:Io,blur:g});let L=Math.round(e.range(0,2.4)*s);for(let P=0;P<L;P++)Ns(m,e,C(e.range(.4,.92)),e.range(.2,.45),E*e.range(1.1,2),{color:Je(H,e.range(.7,1.05)),thin:.8*h,flutter:1,phase:b,blur:g});e()<r&&Ja(m,e,C(1),C(1).sub(C(.85)).normalize(),e.range(.1,.22)*i,{color:Je(_e(No,H,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*h,flutter:.6,phase:b,blur:g})}return m.build()}function bo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:c=3,vary:r=.2,fan:i=.13,tone:s=ma,glow:l=.7,uneven:h=1,foot:f=.8,tips:d=0,blur:x=0}){let g=new zt(Vo,a),m=v=>v<.55?.65+v*.65:1-(v-.55)*1.5;for(let v=0;v<t;v++){let T=e()*Math.PI*2,A=Math.sqrt(e())*o,k=Math.cos(T)*A,w=Math.sin(T)*A,y=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),z=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),p=e()*Math.PI*2,M=P=>J(k+Math.cos(p)*z*y*P*(.5+.5*P),y*P,w+Math.sin(p)*z*y*P*(.5+.5*P)),S=[J(k,-.35,w)];for(let P=1;P<=c;P++)S.push(M(P/c));let R=Je(_e(s,e()<.25?$t:yo,e()*.7),1+h*e.range(-.15,.2)),C=Je(_e(R,$t,.5),f),H=P=>_e(C,R,Ft(P.y/y)),N=P=>.12+l*Math.max(0,P.y/y)**2,D=e(),b=e()*Math.PI,E=J(Math.cos(b),0,Math.sin(b)),L=J(k/o,.7,w/o).normalize();g.blade(S,n*e.range(.45,1.3),E,{color:H,thin:N,flutter:.3,phase:D,normal:L,soft:.7,blur:x},m)}for(let v=0;v<d;v++){let T=e()*Math.PI*2,A=Math.sqrt(e())*o,k=a*e.range(.1,.2),w=J(Math.cos(T)*A,a*e.range(.78,1.04)-k*.4,Math.sin(T)*A);Ja(g,e,w,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),k,{color:Je(_e(s,No,.6),e.range(.75,1)),thin:.5*l,flutter:.5,phase:e(),blur:Math.max(x,.15)},.2)}return g.build()}function Is(e,{strands:t,spread:o,width:n,H:a=1.8,fan:c=.2,tone:r=ma,glow:i=.3,foot:s=.65,fade:l=.45}){let h=new zt(Vo,a),f=_e(r,_e($t,yo,.75),.35),d=Je(_e(f,$t,.5),s),x=J(0,.8,.6);for(let g=0;g<t;g++){let m=e()*Math.PI*2,v=Math.sqrt(e())*o,T=Math.cos(m)*v,A=Math.sin(m)*v,k=a*e.range(.5,1.1),w=e.gauss()*c,y=R=>J(T+w*k*R,k*R,A),z=e.range(.88,1.12),p=R=>Je(_e(d,f,Ft(R.y/a)),z),M=R=>.12+i*Ft(R.y/a)**2,S=e.gauss()*.35;h.blade([J(T,-.35,A),y(.4),y(.8),y(1)],n*e.range(.6,1.4),J(Math.cos(S),0,Math.sin(S)),{color:p,thin:M,flutter:.3,phase:e(),normal:x,blur:.3,fade:l},()=>1)}return h.build()}function tn(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:c=.75,size:r=1}){let i=new zt(Vo,n);for(let s=0;s<t;s++){let l=e()*Math.PI*2,h=Math.sqrt(e())*o,f=J(Math.cos(l)*h,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(l)*h),d=e.range(.09,.2)*r,x=d*e.range(.22,.38),g=e()*Math.PI*2,m=e.range(.25,1.3),v=J(Math.cos(g)*Math.sin(m),Math.cos(m),Math.sin(g)*Math.sin(m)),T=[0,.5,1].map(k=>f.clone().addScaledVector(v,d*k).add(J(0,-d*.25*m*k*k,0))),A=Je(_e(No,e()<.5?ma:yo,e.range(.1,.8)),e.range(.5,1.3));i.strip(T,[x*.6,x,x*.45],{color:A,thin:.5*c,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:x})}return i.build()}function Oo(e,{blades:t,spread:o,H:n,halfWidth:a,segs:c=2,flex:r=.05,dry:i=.15,arch:s=.6,glow:l=.45,blur:h=0}){let f=new zt(r,n);for(let d=0;d<t;d++){let x=e()*Math.PI*2,g=Math.sqrt(e())*o,m=x+e.gauss()*.7,v=n*e.range(.45,1.05),T=v*s*e.range(.15,1.1),A=[];for(let y=0;y<=c;y++){let z=y/c;A.push(J(Math.cos(x)*g+Math.cos(m)*T*z*z,v*(z*1.12-.12*z*z-T/v*.22*z*z)-(y===0?.06:0),Math.sin(x)*g+Math.sin(m)*T*z*z))}let k=e()<i?_e(Xa,Ya,e()*.7):_e(f0,Ya,e()*.7),w=J(-Math.sin(m),e.range(-.3,.3),Math.cos(m)).applyAxisAngle(Gs,e.gauss()*.6);f.blade(A,a*e.range(.7,1.25),w,{color:Je(k,e.range(.75,1.2)),thin:l,flutter:.35,phase:e()*.35,soft:Io,blur:h})}return f.build()}function on(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:c=.07,comb:r=.6,tall:i=.1,sides:s=6,flex:l=.09,tipGlow:h=1,floor:f=1,dry:d=0,blur:x=0,rim:g=0,green:m=1}){let v=new zt(l,c+n),T=[lo[0]*.85,lo[1]*.85*m,lo[2]*.85],A=Je(T,f),k=[e()*6.283,e()*6.283],w=y=>[t*(1+.16*Math.sin(2*y+k[0])+.1*Math.sin(3*y+k[1])),c];v.dome(J(),s,1,w,()=>A,{low:-.5,thin:0,phase:0,open:-1,soft:g});for(let y=0;y<o;y++){let z=e()*Math.PI*2,p=Math.sqrt(e())*t,M=J(Math.cos(z)*p,c*.5*(1-(p/t)**2),Math.sin(z)*p),S=e()<i,R=n*(S?e.range(1.2,1.9):e.range(.5,1.15)),C=e.gauss()*1.2,H=S?e.range(.1,.4):r*e.range(.5,1.3),N=[0,.5,1].map(E=>J(M.x+Math.cos(C)*R*H*E,M.y+R*(E-.45*H*E*E),M.z+Math.sin(C)*R*H*E)),D=e()<d?Je(_e(Xa,lo,e.range(.4,.75)),.85):Je(T,e.range(.7,1.3)*(S?1.06:1)),b=_e(D,Hs,e.range(.2,.6)*h);v.blade(N,a*e.range(.7,1.3),J(-Math.sin(C),e.range(-.3,.3),Math.cos(C)),{color:E=>_e(D,b,Ft((E.y-M.y)/(R*.8))**2),thin:S?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:x})}return v.build()}function Vs(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:c,sides:r=6,dry:i=.08,flex:s=.12}){let l=o+a*.7,h=new zt(s,l),f=g=>-(.3+.7*Ft(g.y/l)),d=[e()*6.283,e()*6.283],x=g=>[t*(1+.22*Math.sin(2*g+d[0])+.14*Math.sin(3*g+d[1])),o];h.dome(J(),r,2,x,()=>Je(lo,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let g=0;g<n;g++){let m=e()*Math.PI*2,v=Math.sqrt(e()),T=J(Math.cos(m)*v*t*.9,o*.7*(1-v*v),Math.sin(m)*v*t*.9),A=m+e.gauss()*.9,k=a*e.range(.4,1.25),w=.25+.75*v*e(),y=[0,.5,1].map(M=>J(T.x+Math.cos(A)*k*w*M,T.y+k*(M-.5*w*M*M),T.z+Math.sin(A)*k*w*M)),z=Je(e()<i?Je(_e(Xa,lo,e.range(.3,.7)),.8):_e(lo,Ya,e()*.3),e.range(.6,1.3)),p=_e(z,Hs,e.range(.2,.6));h.blade(y,c*e.range(.7,1.4),J(-Math.sin(A),e.range(-.3,.3),Math.cos(A)),{color:M=>_e(z,p,Ft((M.y-T.y)/(k*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return h.build()}var g0={scrub:{core:Ho,blade:[Ho,_e(Ho,io,.6)],dry:_e(io,Ht,.5)},murky:{core:_e(Ho,Ht,.3),blade:[_e(Ho,Ht,.25),_e(io,Ht,.45)],dry:_e(io,Ht,.6)},withered:{core:Je(Ht,.55),blade:[_e(io,Ht,.6),Ht],dry:$a}},v0=.35;function qo(e,{R:t,H:o,blades:n,sides:a,rings:c,halfWidth:r,segs:i,bladeLength:s,dry:l=.06,flex:h=.05,upright:f=0,tones:d="scrub",glow:x=.5}){let g=g0[d],m=new zt(h,o+s*(.6+.4*f)),v=[e()*6.283,e()*6.283],T=k=>[t*(1+.16*Math.sin(2*k+v[0])+.1*Math.sin(3*k+v[1])),o];m.dome(J(),a,c,T,k=>Je(g.core,(.5+.3*Math.max(0,k.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let A=.75*(1-.7*f);for(let k=0;k<n;k++){let w=e()*Math.PI*2,y=Math.asin(Math.pow(e(),.8)),z=J(Math.cos(w)*Math.cos(y),Math.sin(y)+v0,Math.sin(w)*Math.cos(y)).normalize(),p=J(Math.cos(w)*Math.cos(y)*t*.9,Math.sin(y)*o*.8,Math.sin(w)*Math.cos(y)*t*.9),M=w+e.gauss()*.8,S=s*e.range(.45,1.2),R=e.range(.35,.95)+.5*f,C=[];for(let N=0;N<=i;N++){let D=N/i;C.push(J(p.x+Math.cos(M)*S*A*D,p.y+S*(R*D-.55*(1-.7*f)*D*D),p.z+Math.sin(M)*S*A*D))}let H=e()<l?_e(g.dry,g.blade[1],e()*.6):_e(g.blade[0],g.blade[1],e());m.blade(C,r*e.range(.7,1.3),J(-Math.sin(M),e.range(-.3,.3),Math.cos(M)),{color:Je(H,e.range(.92,1.08)),thin:N=>.2+x*Math.max(0,N.y/m.height),flutter:.35,phase:e()*.3,normal:z,soft:Io})}return m.build()}function Ws(e,{H:t,R:o,body:n,stems:a,leaves:c,whips:r,leafSize:i=.12,detail:s=0,tree:l=!1,brown:h=0}){let f=new zt(.08,t),d=[],x=(b,E,L,P)=>d.push({p:b,d:E,size:L,young:P}),g=b=>{let E=Math.min(1,Math.hypot(b.x,b.z)/o),L=Math.min(1,Math.max(0,b.y/(t*n)));return Math.min(1,.6+.3*L*L+.1*E+(b.y>t*n?.35:0))},m=[];for(let b=0;b<7;b++)m.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let v=b=>{let E=0,L=0,P=0;for(let[V,F,B]of m){let _=Math.exp(5*(Math.cos(b-V)-1));E+=F*_,L+=B*_,P+=_}return[E/P,L/P]},T=[0,1,2,3].map(()=>e()*6.283),A=b=>.5+.28*Math.sin(b.x*4.4/o+T[0])*Math.sin(b.y*6/t+T[1])+.22*Math.sin(b.z*7/o+T[2]+b.y*1.9);function k(b,E,L,P,V,F,B=.13){let _=V===0?5:V===1?3:2,O=[b.clone()],U=E.clone(),K=b.clone();for(let se=0;se<_;se++)U.add(J(e.gauss()*B,F*e.range(.4,1.2),e.gauss()*B)).normalize(),K.addScaledVector(U,L/_),O.push(K.clone());let X=O.map((se,te)=>P*(1-.72*(te/_))),re={color:Je(p0,e.range(.8,1.2)),thin:0,phase:.1,open:g};return V===0&&s===0?f.tube(O,X,re):f.strip(O,X,re),O}let w=(b,E)=>{let L=Math.min(.9999,E)*(b.length-1),P=Math.floor(L);return b[P].clone().lerp(b[P+1],L-P)},y=(b,E)=>{let L=Math.min(b.length-2,Math.floor(E*(b.length-1)));return b[L+1].clone().sub(b[L]).normalize()},z=(b,E,L,P,V)=>{for(let F=0;F<E;F++){let B=L+(1-L)*e(),_=y(b,B).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();x(w(b,B),_,P*e.range(.65,1.3),V)}},p=[];if(l){let b=k(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let E=0;E<a;E++){let L=.22+.76*((E+e()*.6)/a),P=E*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,L*1.05)))*(1+.4*Math.cos(P-2.6));p.push(k(w(b,L),J(Math.cos(P),.75,Math.sin(P)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let b=0;b<a;b++){let E=b/a*6.283+e.gauss()*.4,L=e.range(.15,.85),[P,V]=v(E),F=J(Math.cos(E)*Math.sin(L),Math.cos(L),Math.sin(E)*Math.sin(L)),B=Math.min(t*n*V/Math.max(.35,Math.cos(L)),o*P/Math.max(.2,Math.sin(L)))*e.range(.85,1.05);p.push(k(J(Math.cos(E)*.2,-.2,Math.sin(E)*.2),F,B,e.range(.018,.034),0,.05))}let M=[];for(let b of p){let E=l?5:s===0?6:3;for(let L=0;L<E;L++){let P=.3+.7*((L+e())/E),V=e()*6.283,F=y(b,P).add(J(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),B=k(w(b,P),F,(l?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);M.push(B)}}let S=[];for(let b=0;b<r;b++){let E=e()*6.283,[L,P]=v(E),V=Math.sqrt(e()),F=J(Math.cos(E)*V*o*L*.9,t*n*P*Math.sqrt(1-.8*V*V)*.8,Math.sin(E)*V*o*L*.9),B=(t-F.y)*(1-.45*V*V)*(.35+.65*P)*(.15+.85*Math.pow(e(),1.5)),_=.15+.45*V,O=k(F,J(Math.cos(E)*_+e.gauss()*.22,1,Math.sin(E)*_+e.gauss()*.22).normalize(),Math.max(.3,B),.007,1,.05,.3);S.push(O);let U=e.int(1,3);for(let K=0;K<U;K++){let X=k(w(O,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),B*e.range(.22,.5),.004,2,.12,.3);S.push(X),e()<.5&&S.push(k(w(X,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),B*e.range(.1,.25),.003,2,.12,.3))}}let R=Math.round(c*(l?0:s===0?.5:.2)),C=Math.round(c*(l?.4:.1));for(let b=0;b<C/5;b++)z(e.pick(M),5,l?.4:.25,i,!1);if(S.length)for(let b=0;b<R;b++){let E=w(e.pick(S),Math.min(.99,.2+.8*Math.sqrt(e())));x(E.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(l)for(let b=0;b<c*.6;b++){let E=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));x(J(E.x*o*.95,t*.64+E.y*t*.34,E.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let H=l?J(0,t*.52,0):J(0,.1,0),N=c-d.length;for(let b=0;b<N&&!l;b++){let E=e()*6.283,[L,P]=v(E),V=Math.asin(Math.pow(e(),.8)),F=.78+.3*e()+.05*e.gauss(),B=t*n*P,_=J(H.x+Math.cos(E)*Math.cos(V)*o*L*F,H.y+Math.sin(V)*B*F,H.z+Math.sin(E)*Math.cos(V)*o*L*F);x(_,J(Math.cos(E)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(E)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!l){let b=E=>{let[L,P]=v(E),V=s===0?e.range(.76,.9):e.range(.62,.72);return[o*L*V,t*n*P*V]};f.dome(H,s===0?14:10,s===0?5:3,b,()=>Je(_e(Bs,io,h*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:E=>g(E)*.85})}let D=f.index.length;for(let b=d.length-1;b>0;b--){let E=Math.floor(e()*(b+1));[d[b],d[E]]=[d[E],d[b]]}for(let b of d){let E=g(b.p),P=J((b.p.x-H.x)/o,(b.p.y-H.y)/(t*n*(l?.4:1)),(b.p.z-H.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(l?.4:.2)).normalize(),V=A(b.p);f.leaf(b.p,b.d,J(e.gauss(),e.gauss(),e.gauss()),b.size,b.size*e.range(.26,.42),{normal:P,color:Je(_e(Bs,io,l?.3+.3*V:Math.min(1,h+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:l?.6:.04+.22*Math.min(1,Math.max(0,(b.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:E})}return{geometry:f.build(),branchIndexCount:D}}var an=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Os(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),c=r(!0);return{material:a,sprite:c,uniforms:o,clumpUniforms:n};function r(i){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=i?"plant clumps":"plants",i&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=l=>{e.addSharedUniforms(l),Object.assign(l.uniforms,o),i&&Object.assign(l.uniforms,n);let h=(x,g,m)=>{if(!x.includes(g))throw new Error(`plant material: shader part not found: ${g}`);return x.replace(g,m)},f=l.vertexShader;f=h(f,"#include <common>",`#include <common>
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
}`),f=h(f,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),f=h(f,"#include <begin_vertex>",`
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
`),f=h(f,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),f=h(f,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),l.vertexShader=f;let d=l.fragmentShader;d=h(d,"#include <common>",`#include <common>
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
}`),d=h(d,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${an("vSoft")}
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
  vec3 nonPerturbedNormal = normal;`),d=h(d,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),d=h(d,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),l.fragmentShader=d},s.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",s}}var Rt=128;function nn(e,t,o,n=0){let a=t.attributes.position,c=t.attributes.aSide,r=t.index.array,i=a.count,s=new Int32Array(i);for(let m=0;m<i;m++)s[m]=m;let l=m=>{for(;s[m]!==m;)s[m]=s[s[m]],m=s[m];return m};for(let m=0;m<r.length;m+=3){let v=l(r[m]);s[l(r[m+1])]=v,s[l(r[m+2])]=v}let h=new Float32Array(c.array),f=new Float32Array(a.array),d=new Uint8Array(i);for(let m=0;m<i;m++)Math.abs(h[m*3])+Math.abs(h[m*3+1])+Math.abs(h[m*3+2])>1e-9&&(d[l(m)]=1);let x=new Uint8Array(i);for(let m=n;m<r.length;m++)x[r[m]]=1;for(let m=0;m<i;m++)if(x[m])if(d[l(m)])for(let v=0;v<3;v++)f[m*3+v]+=(o-1)*h[m*3+v],h[m*3+v]*=o;else n||(f[m*3]*=o,f[m*3+2]*=o);let g=zo(e,t);return g.setAttribute("position",new e.BufferAttribute(f,3)),g.setAttribute("aSide",new e.BufferAttribute(h,3)),g.computeBoundingSphere(),g.computeBoundingBox(),g}function qs(e,t,o,n,a,c){let r=[],i=[Array.from(e)];for(;i.length;){let s=i.pop(),l=1/0,h=-1/0,f=1/0,d=-1/0;for(let v of s)l=Math.min(l,t[v]),h=Math.max(h,t[v]),f=Math.min(f,o[v]),d=Math.max(d,o[v]);let x=(f+d)/2,g=(h-l)/a(x),m=(d-f)/c(x);if(s.length>1&&(s.length>1.5*n(x)||g>1||m>1)){let v=g>=m?t:o;s.sort((A,k)=>v[A]-v[k]||A-k);let T=s.length>>1;i.push(s.slice(0,T),s.slice(T))}else r.push(s)}return r}function Us(e,t,o,n){let{xs:a,ys:c,zs:r,sizes:i}=t,s=o.length,l=0,h=0,f=0,d=0,x=0;for(let L of o)l+=a[L]/s,h+=r[L]/s,f+=c[L]/s,d+=i[L*2]/s,x+=i[L*2+1]/s;let g=Math.hypot(l-e.x,h-e.z)||1,m=(l-e.x)/g,v=(h-e.z)/g,T=-v,A=m,k=1/0,w=-1/0,y=1/0,z=-1/0,p=0,M=0,S=0,R=0;for(let L of o){let P=(a[L]-l)*T+(r[L]-h)*A,V=(a[L]-e.x)*m+(r[L]-e.z)*v;k=Math.min(k,P),w=Math.max(w,P),y=Math.min(y,V),z=Math.max(z,V),p+=P*P,M+=P*(c[L]-f),S+=(V-g)*(V-g),R+=(V-g)*(c[L]-f)}let C=(L,P)=>Math.max(-P,Math.min(P,L)),H=C(M/(p+.3*s),.4),N=C(R/(S+.3*s),.4),D=f-N*(g-y),b=Math.atan2(e.y-D,y),E=(n.max.y-Math.min(0,n.min.y))*x;return{n:s,x:e.x+m*y,y:D,z:e.z+v*y,fx:m,fz:v,ax:T,az:A,front:y,spread:w-k,deep:z-y,sx:d,sy:x,pitch:b,lieAcross:H,rise:E+(z-y)*Math.max(0,Math.sin(b)+N)}}function Ks(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,c=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${an("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),l=null,h=null,f=0,d=new o.Matrix4,x=new o.Color;function g(v){if(l&&v<=f)return!1;for(let A of[l,h])A&&A.dispose();f=Math.max(8,Math.ceil(v/8)*8);let T={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};l=new o.WebGLArrayRenderTarget(Rt,Rt,f,{...T,type:o.HalfFloatType}),h=new o.WebGLArrayRenderTarget(Rt,Rt,f,{...T,type:o.UnsignedByteType});for(let A of[l,h])A.texture.wrapS=o.RepeatWrapping,A.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=l.texture,t.tClumpB.value=h.texture,!0}function m(v,T,A,k,w,y,z,p){l.texture.generateMipmaps=h.texture.generateMipmaps=p;let{xs:M,ys:S,zs:R,matrices:C,data:H}=A,N=k.length,D=zo(o,T);D.setDrawRange(0,Math.min(T.index.count,z));let b=new o.InstancedMesh(D,s,N),E=new Float32Array(N*4),L=new Float32Array(N*3),P=0,V=w.pitch,F=[w.fx*Math.cos(V),-Math.sin(V),w.fz*Math.cos(V)],B=[w.fx*Math.sin(V),Math.cos(V),w.fz*Math.sin(V)],_=T.attributes.position.array,O=y*w.front,U=0,K=1/0,X=-1/0,re=0;k.forEach((de,Se)=>{d.fromArray(C,de*16),d.elements[12]=M[de]-w.x,d.elements[13]=S[de]-w.y,d.elements[14]=R[de]-w.z,b.setMatrixAt(Se,d),E.set(H.subarray(de*4,de*4+4),Se*4),P+=H[de*4+1]/N;let Ce=a(M[de],R[de]),He=(a(M[de]+.4,R[de])-a(M[de]-.4,R[de]))/.8,Ue=(a(M[de],R[de]+.4)-a(M[de],R[de]-.4))/.8;L.set([Ce-w.y-He*(M[de]-w.x)-Ue*(R[de]-w.z),He,Ue],Se*3);let Ae=d.elements;for(let Ie=0;Ie<_.length;Ie+=3){let we=Ae[0]*_[Ie]+Ae[4]*_[Ie+1]+Ae[8]*_[Ie+2]+Ae[12],le=Ae[2]*_[Ie]+Ae[6]*_[Ie+1]+Ae[10]*_[Ie+2]+Ae[14],Te=we*w.ax+le*w.az,qe=Ae[1]*_[Ie]+Ae[5]*_[Ie+1]+Ae[9]*_[Ie+2]+Ae[13]-w.lieAcross*Te,tt=we*B[0]+qe*B[1]+le*B[2];U=Math.max(U,Math.abs(Te)),K=Math.min(K,tt),X=Math.max(X,tt),re=Math.max(re,Math.hypot(we,qe,le))}}),U+=O+.02,K-=O*.5+.01,X+=O+.02,D.setAttribute("iPlant",new o.InstancedBufferAttribute(E,4)),D.setAttribute("iGround",new o.InstancedBufferAttribute(L,3)),b.frustumCulled=!1,c.add(b);let se=re+10;r.left=-U,r.right=U,r.bottom=K,r.top=X,r.near=.01,r.far=2*se,r.position.set(-F[0]*se,-F[1]*se,-F[2]*se),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-F[0],-F[1],-F[2]),i.uBakeWidth.value=O,i.uBakeTone.value=P,i.uBakeLie.value.set(w.ax,w.az,w.lieAcross);let te=n.getRenderTarget(),Me=n.getClearAlpha();n.getClearColor(x),n.setClearColor(0,0);for(let de of[0,1])i.uBakeMode.value=de,n.setRenderTarget(de?h:l,v),n.clear(),n.render(c,r);n.setRenderTarget(te),n.setClearColor(x,Me),c.remove(b);for(let de of Object.keys(D.attributes))de!=="iPlant"&&de!=="iGround"&&D.deleteAttribute(de);D.setIndex(null),D.dispose(),b.dispose();let Ge=Math.cos(V);return{w:2*U,h:(X-K)/Ge,y0:K/Ge}}return{reserve:g,bake:m,read(v){let T=new Uint8Array(Rt*Rt*4),A=n.getRenderTarget();n.setRenderTarget(h,v),n.readRenderTargetPixels(h,0,0,Rt,Rt,T);let k=new Uint16Array(Rt*Rt*4);return n.setRenderTarget(l,v),n.readRenderTargetPixels(l,0,0,Rt,Rt,k),n.setRenderTarget(A),{aux:T,color:k}},get layers(){return f},dispose(){for(let v of[l,h])v&&v.dispose();l=h=null,f=0,s.dispose()}}}function js(e){let o=[],n=[],a=[],c=[],r=[],i=[],s=[],l=[];for(let d=0;d<3;d++){let x=d/2;for(let g of[-1,1])o.push(g*.5,x,0),n.push(0,0,1),a.push(1,1,1),c.push(g*.5,0,0),r.push(x,0,0,0),i.push(0,-.5,1),s.push(g,0,0);if(d){let g=(d-1)*2;l.push(g,g+1,g+2,g+2,g+1,g+3)}}let h=new e.BufferGeometry,f=(d,x,g)=>h.setAttribute(d,new e.Float32BufferAttribute(x,g));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",c,3),f("aBend",r,4),f("aMisc",i,3),f("aSoft",s,3),h.setIndex(l),h.computeBoundingSphere(),h.computeBoundingBox(),h}var Ct=Math.PI/180,Mt=1.8,w0=4.5,y0=3e3;async function x0(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:c,MILLS:r,CAMERA:i}=n,{noise2:s,millLandDistance:l,shoreWobble:h,pathMask:f}=e.ground,d=e.groundHeight,{material:x,sprite:g,uniforms:m,clumpUniforms:v}=Os(e);e.applyHaze(x),e.applyHaze(g);let T=new t.Group;T.name="vegetation";let A=[],k=[],w={leftMass:0,bedPlumes:0},y=(u,I,q)=>{let oe=Math.min(1,Math.max(0,(q-u)/(I-u)));return oe*oe*(3-2*oe)},z=(u,I)=>Math.atan2(-u,-I)/Ct,p=(u,I,q=7)=>r.every(oe=>Math.hypot(u-oe.x,I-oe.z)>q),M=new t.Matrix4,S=new t.Quaternion,R=new t.Quaternion,C=new t.Euler,H=new t.Vector3,N=new t.Vector3,D=[];function b(u,I,q,{density:oe,layer:me=e.LAYERS.BOTH,rnd:$,keepOrder:ce=!1,over:he=Mt,leaves:fe=null,share:De=null}){if(!q.length)return;if(!ce)for(let ee=q.length-1;ee>0;ee--){let ie=Math.floor($()*(ee+1));[q[ee],q[ie]]=[q[ie],q[ee]]}let Le=new Float32Array(q.length*16),ae=new Float32Array(q.length*4),pe=new Float32Array(q.length),j=new Float32Array(q.length),Y=new Float32Array(q.length),ye=new Float32Array(q.length*2);q.forEach((ee,ie)=>{C.set(ee.tz||0,0,-(ee.tx||0)),S.setFromEuler(C),R.setFromAxisAngle(t.Object3D.DEFAULT_UP,ee.yaw),S.multiply(R),M.compose(H.set(ee.x,ee.y??d(ee.x,ee.z),ee.z),S,N.set(ee.s,ee.s*(ee.sy||1),ee.s)),M.toArray(Le,ie*16),pe[ie]=H.x,j[ie]=H.y,Y[ie]=H.z,ye[ie*2]=N.x,ye[ie*2+1]=N.y,ae[ie*4]=$(),ae[ie*4+1]=ee.c??$.range(-1,1),ae[ie*4+2]=ee.g??$.range(-.4,.4),ae[ie*4+3]=ee.open??1}),I.boundingSphere||I.computeBoundingSphere(),I.boundingBox||I.computeBoundingBox(),D.push({name:u,geometry:I,inst:{n:q.length,matrices:Le,data:ae,xs:pe,ys:j,zs:Y,sizes:ye},density:oe,layer:me,over:he,leaves:fe,share:De,id:D.length})}let E=new Set(["iPlant","iClump","iLie"]),L=[];function P(u,I,q,oe,me,$,ce,he=null){let{matrices:fe,data:De,xs:Le,ys:ae,zs:pe,sizes:j}=oe,Y=I.boundingSphere,ye=I.index.count/3/ce.over,ee=(Pe,ge,xe)=>(Math.hypot(Y.center.x,Y.center.z)+Y.radius)*Math.max(j[Pe*2],j[Pe*2+1]*.35*ge)*(1+xe)+.3,ie=(Pe,ge)=>{let xe=me[Pe],[$e,Ve]=ta(e.eye,Le[xe],pe[xe]),pt=ee(xe,1,.3),ct=pt<Ve?Math.asin(pt/Ve):Math.PI;ge[0]=$e-ct,ge[1]=$e+ct,ge[2]=Ve-pt},Be=Pe=>{let ge=zo(t,I),xe=new t.InstancedMesh(ge,q,Pe.length),$e=new Float32Array(Pe.length*4);Pe.forEach((Ve,pt)=>{xe.setMatrixAt(pt,M.fromArray(fe,Ve*16)),$e.set(De.subarray(Ve*4,Ve*4+4),pt*4)}),ge.setAttribute("iPlant",new t.InstancedBufferAttribute($e,4));for(let[Ve,pt,ct]of he||[]){let mt=new Float32Array(Pe.length*ct);Pe.forEach((Z,ne)=>mt.set(pt.subarray(Z*ct,Z*ct+ct),ne*ct)),ge.setAttribute(Ve,new t.InstancedBufferAttribute(mt,ct))}return xe.name=u,xe.layers.set($),xe.computeBoundingSphere(),xe.userData.ranks=Pe,T.add(xe),L.push(xe),xe},Ee=(Pe,ge)=>{Pe.bound=(xe,$e,Ve)=>{let pt=1/0,ct=-1/0;for(let mt of ge){let Z=(Y.center.y+Y.radius)*j[mt*2+1]*xe;pt=Math.min(pt,ae[mt]-Y.radius*j[mt*2+1]),ct=Math.max(ct,Math.max(ae[mt],0)*Ve+Z*(1+$e))}Pe.block=Ra(e.eye,mt=>{for(let Z of ge)mt(Le[Z],pe[Z],ee(Z,xe,$e))},pt-.3,ct+.3)},k.push(Pe)},ze=za(me.length,ie,ye,y0).map(Pe=>Pe.map(ge=>me[ge])),Xe=ze.map(Be);if(ze.length===1)Ee(e.culler.add(Xe[0],null),ze[0]);else{let Pe=Be(me);e.culler.addSet(Pe,Xe.map(ge=>({mesh:ge,block:null}))).forEach((ge,xe)=>Ee(ge,ze[xe])),Xe.unshift(Pe)}return A.push({...ce,name:u,meshes:Xe}),Xe}let V=(u,I,q)=>{let oe=Array.from({length:I},()=>[]);for(let me of u)oe[Math.floor(q()*I)].push(me);return oe};function F(u,I,q=.1,oe=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*q+I.gauss()*oe,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*q+I.gauss()*oe,u}let B=(u,I)=>c.dike.xWater+h(u,I)*.35;function _(u,I){let q=B(u,I)-u,oe=s(u*.33+12,I*.21+5),me=s(u*.9+60,I*.75+33),$=(y(.4,.7,s(u*.3+31,I*.5+77))*2.1+.35*me+.9*s(u*1.7+19,I*.9+4)-.3)*y(-24,-42,I)-.3*y(-34,-20,I),ce=y(-12,-17,I),he=-.35-$+ce*((s(I*.35+5,3.3)-.5)*.9+(s(I*1.1+1,7.7)-.5)*.5-1.2*y(.55,.8,s(I*.23+3,9.5))),fe=1.25+(oe-.5)*1+(me-.5)*.6,De=.3+.7*y(.2,.45,me),Le=1-y(he-.2,he+.5,q),ae=y(he-.35,he+.2,q)*(1-.8*y(fe*.4,fe+.5,q))*(1-y(fe+.6,fe+1.8,q))*De*(1-.75*Le*y(.4,.62,s(u*1.2+13,I*1.1+8))),pe=Math.hypot(u-i.position[0],I-i.position[2]),j=q-fe,Y=2.2+6.8*(1-y(18,26,pe)),ye=.6+.6*s(u*.17+40,I*.13+8)+.4*(oe-.5),ee=1+(1-y(13,21,pe))*Math.exp(-Math.max(0,j)/1.5),ie=25*Math.exp(-Math.max(0,j)/1.9)*ee*y(0,.8,j)*(1-y(Y-1.2,Y,j))*ye*(1-y(30,37,z(u,I)))*(.85+.15*y(34,27,z(u,I))),Be=ce*(1-y(he-1.3,he-.1,q)**2)*y(he-1.5,he-1.2,q)*y(.35,.7,s(u*.8+3,I*.45+91));return{d:q,D:pe,out:j,dense:ae,loose:ie,stray:Be,over:Le,land:he}}let O=(u,I)=>(1.3+.4*s(u*.4+7,I*.3+21)+.3*s(u*1.5+41,I*1.2+2)**2)*(.88+.24*s(u*2.1+3,I*.9+57))*(.74+.32*s(I*.3+3,5.5)+.2*s(I*.08+11,2.5))*(1-.5*y(-50,-120,I));function U(){let u=e.rng("reed-belt"),I=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],q={};for(let j of I){let Y=[],ye=[],ee=[],Ee=(j.z1-j.z0)*11.8,ze=Math.max(j.dense,j.loose*30),Xe=Math.round(Ee*ze*Mt);for(let Pe=0;Pe<Xe;Pe++){let ge=u.range(-13,-1.2),xe=u.range(j.z0,j.z1),$e=u()*ze,Ve=_(ge,xe),pt=.85*Math.max(0,-d(ge,xe)),ct=1-.16*y(-22,-12,xe);if($e<j.dense*Ve.dense){let mt=(Math.min(2,ct*O(ge,xe))*(1-.3*y(.2,1.2,-Ve.d)-.15*y(-.3,1.2,Ve.out))+pt)/2.1,Z=s(ge*1.3+90,xe*.9+14),ne=u()<.1?u.range(1.08,1.2):1,ke=(2.05+pt+1.5*y(12,18,Ve.D))/2.4,ue=F({x:ge,z:xe,s:Math.min(ke,mt*u.range(.8,1.1)*ne),yaw:u()*6.283,thin:Ve.out>-.45,open:.5+.2*y(-.6,.6,Ve.out),c:u.gauss()*.25+(Z-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Ve.over*u.range(.05,.4),Y.push(ue)}else if($e<j.dense*Ve.dense+j.loose*Ve.loose/w0){let mt=Math.min(2.2,2.6-.052*Ve.D)+.5*(1-y(.8,2.5,Ve.out))*y(18,26,Ve.D);if(mt<.9)continue;let Z=u()<.25?u.int(1,2):u.int(3,8),ne=u.range(.15,.6),ke=1-.6*u()**1.3;for(let ue=0;ue<Z;ue++){let Re=u()*6.283,nt=ne*Math.sqrt(u()),gt=mt*Math.max(.33,Math.min(1.08,ke*u.range(.6,1.12)))+pt,St=F({x:ge+Math.cos(Re)*nt,z:xe+Math.sin(Re)*nt,s:gt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(St.tx+=u.range(.2,.35)*(u()<.5?-1:1),St.tz+=u.range(-.15,.15)),ye.push(St)}}else $e<j.dense*.4*Ve.stray&&ee.push(F({x:ge,z:xe,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}q[j.name]={tufts:Y,loose:ye,strays:ee}}let oe=j=>en(u,j),me={density:"reed",rnd:u},$={...me,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...$,share:()=>1-.25*Math.min(1,w.bedPlumes)},fe=q.near.tufts.filter(j=>!j.thin),De=q.near.tufts.filter(j=>j.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((j,Y,ye)=>b(`reed bed near ${Y}`,Wo(u,{...ce,fill:7,...j}),fe.filter((ee,ie)=>ie%ye.length===Y),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((j,Y,ye)=>b(`reed bed edge ${Y}`,Wo(u,{...ce,fill:3,...j}),De.filter((ee,ie)=>ie%ye.length===Y),$)),b("reed bed near mirror",oe({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),q.near.tufts.map(j=>({...j})),{...me,layer:e.LAYERS.REFLECTION_ONLY});let Le={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Qa,blur:.5,upright:!0},ae=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(q.near.loose.concat(q.side.loose),ae.length,u).forEach((j,Y)=>b(`reed stalk ${Y}`,oe({...Le,...ae[Y]}),j,me)),b("reed stray",oe({...Le,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),q.near.strays.concat(q.mid.strays,q.far.strays),$);let pe=j=>j.z<-60;V(q.mid.tufts.filter(j=>!pe(j)),2,u).forEach((j,Y)=>b(`reed bed mid ${Y}`,Wo(u,{reeds:6,spread:.4,vary:.2+.06*Y,fan:.08+.05*Y,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),j,me)),b("reed loose mid",oe({...Le,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),q.mid.loose,me),b("reed mass far",bo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),q.far.tufts.concat(q.far.loose,q.mid.tufts.filter(pe)),me),b("reed tuft side",oe({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),q.side.tufts,me),K(q.near.tufts,q.mid.tufts.filter(j=>!pe(j)))}function K(u,I){let q=e.rng("reed-bed-plumes"),oe=()=>w.bedPlumes,me=(ae,pe)=>q.gauss()*.2+(s(ae*1.3+90,pe*.9+14)-.5)*.9,$=ae=>({x:ae.x+q.gauss()*.12,z:ae.z+q.gauss()*.12,s:ae.s*(.78+.24*s(ae.z*.8+31,6.6)),yaw:q()*6.283,tx:ae.tx,tz:ae.tz,c:me(ae.x,ae.z)+1.05,g:q.range(.1,.6),open:ae.open}),ce=ae=>_(ae.x,ae.z).over<.4,he={density:"reed",rnd:q,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:oe};V(u.filter(ce).map($),2,q).forEach((ae,pe)=>b(`reed bed plumes ${pe}`,tn(q,{tufts:20,spread:.4,size:1.2,from:.25}),ae,he)),b("reed bed plumes mid",tn(q,{tufts:9,spread:.45,size:1.4,from:.3}),I.filter(ce).map($),he);let fe=[],De=[],Le=Math.round(2520*1.5);for(let ae=0;ae<Le;ae++){let pe=q.range(-70,-11),j=B(c.dike.xWater,pe)+q.range(-.9,2.1),Y=d(j,pe);if(Y<-.1)continue;let ye=_(j,pe),ee=ye.land-ye.d;ee>.5&&ee<1.7&&q()<.25*y(.62,.75,s(j*1.1+51,pe*.7+17))?fe.push(F({x:j,z:pe,y:Y,s:q.range(.35,.6),yaw:q()*6.283,c:me(j,pe)+.8,g:q.range(.1,.6),open:.6},q,.12,.1)):ee>-.9&&ee<.4&&q()<y(.45,.6,s(pe*.45+29,3.1))*(.4+.6*y(.3,.6,s(j*1.4+7,pe*1.2+29)))&&De.push({x:j,z:pe,y:Y,s:q.range(1.5,2.9),sy:q.range(.8,1.15),yaw:q()*6.283,c:q.gauss()*.3-1,g:q.range(0,.5),open:.4})}b("reed clumps in grass",Wo(q,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,he),b("grass among reeds",Oo(q,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),De,{...he,density:"grass"})}function X(){let u=e.rng("mill-land"),I=i.position,q=c.millShore.map(Z=>[...Z]);q[0]=[-11.5,-760],q[q.length-1]=[-150,-6];let oe=[],me=[],$=[],ce=[],he=[],fe=[],De=[],Le=[],ae=(Z,ne)=>{let ke=z(Z,ne);return y(43,48,ke)*(1-y(61,64,ke))},pe=(Z,ne)=>{let ke=z(Z,ne);return y(53,55.5,ke)*(1-y(60,61.5,ke))},j=(Z,ne,ke)=>{let ue=z(Z,ne),Re=y(17,19,ue)*(1-y(42,46,ue))*y(-106,-92,ne);return .13+.045*Math.max(0,ke-2)+4*(1-Re)},Y=(Z,ne)=>1-y(31,36,z(Z,ne)),ye=(Z,ne,ke)=>{let ue=z(Z,ne),Re=Math.hypot(Z-I[0],ne-I[2]);return ue<30.7||ue>33.8||Re>170?!0:d(Z,ne)+ke<I[1]-.0128*Re-.3},ee=(Z,ne,ke,ue)=>{let Re=Math.hypot(Z-I[0],ne-I[2]);ye(Z,ne,.8*ke)&&(Re<95?oe:me).push({x:Z,z:ne,s:ke,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Z=0;Z+1<q.length;Z++){let[ne,ke]=q[Z],[ue,Re]=q[Z+1],nt=Math.hypot(ue-ne,Re-ke),gt=-(Re-ke)/nt,St=(ue-ne)/nt,Dt=Math.round(nt*34*Mt);for(let Xt=0;Xt<Dt;Xt++){let Ko=u(),So=u.range(-7,7),ht=ne+(ue-ne)*Ko+gt*So,dt=ke+(Re-ke)*Ko+St*So,ka=Math.hypot(ht-I[0],dt-I[2]);if(u()>Math.min(1,(42/ka)**1.5))continue;let Zt=l(ht,dt);if(Zt<-.5||!p(ht,dt,6.5))continue;let fo=s(ht*.13+80,dt*.13+14),ao=s(ht*.5+8,dt*.5+54),no=y(-31,-37,ht)*y(-55,-40,dt),jo=ae(ht,dt),rr=y(.55,.72,s(ht*.21+5,dt*.21+61)+.1*no+.4*no*jo);if(j(ht,dt,Zt)<.5){u()<.05?De.push(F({x:ht,z:dt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Zt<1.5&&u()<.7*(.3+ao)&&fe.push({x:ht,z:dt,s:u.range(.4,.9)*(.5+fo),sy:u.range(.6,1.4)*(1-.4*y(.5,1.5,Zt)),yaw:u()*6.283,c:-.5+1*Y(ht,dt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let dn=s(ht*.3+50,dt*.3+7),fn=1+6*fo+4*no;if(u()<(.6+.4*jo)*rr*(1-y(fn,fn+2+3*ao,Zt))*(.25+.75*y(.4,1,Zt))){let cr=pe(ht,dt)*no,pn=(.2+.3*ao+.3*fo+.2*no+.15*no*jo+.16*cr*y(0,2,Zt))*u.range(.6,1.15);if(!ye(ht,dt,2*pn))continue;(ka<95?$:ce).push(F({x:ht,z:dt,s:pn,yaw:u()*6.283,c:u.gauss()*.2+(dn-.5)*.6-.7-.5*jo+.1*Y(ht,dt),g:u.range(-.3,.2)-.6*(1-Y(ht,dt)),open:.8},u,.14,.09));continue}let ir=y(-.5,1.4,Zt),lr=(.45+1.5*fo*fo+.5*ao*fo+.35*no)*(.55+.45*ir)*(1+.5*y(90,300,ka));u()<.55+.6*ao&&ee(ht,dt,lr,{g:(ao-.65)*1.2+u.gauss()*.15+.8*Y(ht,dt),c:(dn-.5)*2+(ao-.5)*.8+1.5+.4*Y(ht,dt)+u.gauss()*.2})}}for(let Z=0;Z<3e3*Mt;Z++){let ne=u.range(16,46)*Ct,ke=44*Math.pow(2.6,u()),ue=-Math.sin(ne)*ke,Re=-Math.cos(ne)*ke,nt=l(ue,Re),gt=j(ue,Re,nt);if(nt<.1||gt>.85||!p(ue,Re,6.5))continue;let St=s(ue*.22+41,Re*.16+8),Dt=s(ue*.7+8,Re*.5+54);u()>.45+Dt||he.push({x:ue,z:Re,s:u.range(.8,1.5),sy:Math.min(2.4,gt/.17*(.35+.9*Dt)),yaw:u()*6.283,c:(St-.5)*1.2+(Dt-.5)*.5+u.gauss()*.1+1.1+.8*Y(ue,Re),g:(St-.5)*.8,open:.8})}r.forEach((Z,ne)=>{let ke=Math.round((ne===0?90:60)*Mt);for(let ue=0;ue<ke;ue++){let Re=u()*6.283,nt=u.range(5.4,9.5),gt=s(Math.cos(Re)*2.2+20+ne*9,Math.sin(Re)*2.2+20);ee(Z.x+Math.cos(Re)*nt,Z.z+Math.sin(Re)*nt,(.35+.5*gt*gt)*(ne===0?.6:1.1),{c:(gt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let ie=Math.round(1500*Mt);for(let Z=0;Z<ie;Z++){let ne=u.range(2,100)*Ct,ke=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(ne)*ke,Re=-Math.cos(ne)*ke;if(l(ue,Re)<5||!p(ue,Re))continue;let nt=s(ue*.055+2,Re*.055+90);u()>.15+1.1*y(.3,.65,nt)||ee(ue,Re,Math.min(j(ue,Re,12)*1.6,.5+.9*nt)*u.range(.7,1.3)*(1+.5*y(90,300,ke)),{g:u.range(.4,1),c:(s(ue*.12+33,Re*.12)-.5)*1+.8+u.gauss()*.2})}let Be=Math.round(3e3*Mt);for(let Z=0;Z<Be;Z++){let ne=u.range(11,58)*Ct,ke=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(ne)*ke,Re=-Math.cos(ne)*ke;if(l(ue,Re)<3||!p(ue,Re,9))continue;let nt=s(ue*.045+12,Re*.045+40),gt=s(ue*.16+2,Re*.16+81),St=104+44*(nt-.5)+16*(gt-.5);if(u()>y(St-9,St+12,ke)*(.2+.9*y(.25,.6,.6*gt+.4*s(ue*.09+5,Re*.09+70))))continue;let Dt=y(.2,.8,s(ue*.09+12,Re*.05+40)),Xt=(.12+.34*Dt*(.4+nt)+.3*gt)*u.range(.6,1.2);ye(ue,Re,2*Xt)&&Le.push(F({x:ue,z:Re,s:Xt,yaw:u()*6.283,c:(gt-.5)*.9+(nt-.5)*.9+u.gauss()*.12+.75+.35*y(130,210,ke)-.6*y(36,46,ne/Ct),g:u.range(.2,.9)-.9*y(.7,1,Dt),open:.8},u,.1,.06))}let Ee=[],ze=Math.round(3400*Mt);for(let Z=0;Z<ze;Z++){let ne=u.range(38,78),ke=38+34*Math.sqrt(u()),ue=-Math.sin(ne*Ct)*ke,Re=-Math.cos(ne*Ct)*ke,nt=l(ue,Re);if(nt>3.4||nt<-6.5)continue;let gt=s(ue*.28+14,Re*.28+66),St=y(38,41,ne)*(1-y(72,78,ne))*y(-6.5+2.5*gt,-3.5+2*gt,nt)*(1-.6*y(1.5,3.4,nt));if(u()>St)continue;let Dt=y(44.5,46.5,ne)*(1-y(53.5,55.5,ne)),Xt=s(ue*1.1+3,Re*1.1+47),Ko=(1.5+.55*y(42,47,ne))*(.94+.24*gt)*(.84+.34*Xt)*(1-.32*Dt)*u.range(.85,1.08),So=Math.max(d(ue,Re),-.1);Ee.push(F({x:ue,z:Re,y:So,s:(Ko-So)/2,yaw:u()*6.283,c:u.gauss()*.3+(gt-.5)*.8+(Xt-.5)*.7-.2+.3*y(47,41,ne)+.7*y(51,56,ne)-.4*Dt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Xe=e.rng("left-reed-mass"),Pe=Ee.map(Z=>{let ne=z(Z.x,Z.z),ke=1-.38*y(.4,.7,s(Z.x*.17+90,Z.z*.17+12))-.16*s(Z.x*.6+7,Z.z*.6+33),ue=s(Z.x*.28+14,Z.z*.28+66),Re=s(Z.x*1.1+3,Z.z*1.1+47),nt=y(44.5,46.5,ne)*(1-y(53.5,55.5,ne));return{x:Z.x,z:Z.z,y:Z.y,s:Z.s*ke*1.1,yaw:ne*Ct,tx:Z.tx,tz:Z.tz,c:Xe.gauss()*.06+(ue-.5)*1.1+(Re-.5)*.7-.3+.3*y(47,41,ne)+.7*y(51,56,ne)-.8*nt,g:Xe.range(.2,.5),open:.45}}),ge={density:"grass",rnd:u},xe={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},$e=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(oe,3,u).forEach((Z,ne)=>b(`bank growth ${ne}`,qo(u,{...xe,...$e[ne],sides:7,rings:2,segs:2}),Z,ge));let Ve=he.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,ne)=>b(`yard turf ${Z}`,qo(u,{...xe,tones:Z,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((ke,ue)=>Ve[ue]===(ne===1)),ge)),b("bank growth far",qo(u,{...xe,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),me,ge);let pt=fe.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,ne)=>b(`yard fringe ${Z}`,qo(u,{...xe,tones:Z,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((ke,ue)=>pt[ue]===(ne===1)),ge));let ct={density:"reed",rnd:u},mt={segs:2,tone:Ht};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Z,ne)=>b(`bank reed ${ne}`,bo(u,{...mt,glow:.18,...Z}),$.filter((ke,ue)=>ue%2===ne),ct)),b("bank reed stems",en(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),De,ct),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Z,ne)=>b(`reed stand left ${ne}`,bo(u,{segs:2,tone:Za,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Z}),Ee.filter((ke,ue)=>ue%2===ne),{...ct,share:()=>1-w.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Z,ne)=>b(`reed mass left ${ne}`,Is(Xe,{tone:Za,glow:.3,foot:.5,...Z}),Pe.filter((ke,ue)=>ue%2===ne),{density:"reed",rnd:Xe,share:()=>w.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Z,ne)=>b(`reed field ${ne}`,bo(u,{...mt,tone:Qa,glow:.05,uneven:.1,foot:1,...Z}),Le.filter((ke,ue)=>ue%2===ne),{...ct,layer:e.LAYERS.MAIN_ONLY})),b("bank reed far",bo(u,{...mt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,ct)}function re(){let u=e.rng("dike-grass"),I={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},q=[],oe=[],me=[],$=[],ce=(ee,ie)=>.5*ee-.85*ie-.6,he=(ee,ie)=>1-y(-2.2,0,ee+.7-(s(ie*.3+14,2.7)-.5)*1.2-(s(ie*1.1+5,8.1)-.5)*.5),fe=ee=>y(-19,-13,ee),De=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Le=(ee,ie,Be,Ee,ze)=>{let Xe=Math.round((ie-ee)*12.2*Be*Mt);for(let Pe=0;Pe<Xe;Pe++){let ge=u.range(-3.9,8.3),xe=u.range(ee,ie),$e=d(ge,xe);if($e<(ge<0?-.24:.02))continue;let Ve=f(ge,xe);if(Ve>.12&&!(Ve<.55&&u()<.25))continue;let pt=s(ge*.8+17,xe*.45+70),ct=Math.max(1-y(-2.9,-1.3,ge),y(5,7.4,ge)*.85),mt=he(ge,xe),Z=ge>-.3&&ge<2.7,ne=y(-1.6,-.2,ge)*(1-y(3.4,4.6,ge)),ke={x:ge,z:xe,y:$e+.01-.04*Math.min(1,4*Math.max(Ve,f(ge-.45,xe),f(ge+.45,xe))),yaw:De+(s(ge*.5+9,xe*.3+41)-.5)*2.4+u.gauss()*.8,c:ce(ne,mt)+.2-.3*fe(xe),g:.3*ne+.1-.6*fe(xe),open:.6+.4*ne};ke.tx=Math.atan((d(ge-.2,xe)-d(ge+.2,xe))/.4),ke.tz=Math.atan((d(ge,xe-.2)-d(ge,xe+.2))/.4);let ue=(.75+.5*pt+ct*.4)*(Z||Ve>.12?.6:1)*u.range(.8,1.2);ke.s=Ee?ue*1.15:ue,ke.sy=1-.55*y(5.4,7,ge),ze.push(ke)}};Le(-34,-9.5,4.6,!1,q),Le(-160,-34,2.3,!0,me),Le(-9.5,14,1.6,!0,$);let ae=Math.round(50.5*12.2*7.5*Mt);for(let ee=0;ee<ae;ee++){let ie=u.range(-3.9,8.3),Be=u.range(-60,-9.5),Ee=d(ie,Be);if(Ee<(ie<0?-.1:.05)||Math.max(f(ie,Be),f(ie-.15,Be),f(ie+.15,Be))>.1)continue;let ze=ie>-.3&&ie<2.7,Xe=y(.25,.7,s(ie*.9+44,Be*.6+3))*(.4+.6*y(.3,.6,s(ie*2.6+7,Be*1.9+60)));if(u()>(ze?.3:.15+.85*Xe)*y(-62,-30,Be))continue;let Pe=Math.max(1-y(-2.9,-1.3,ie),y(5,7.4,ie)*.85),ge=he(ie,Be),xe=y(-1.6,-.2,ie)*(1-y(3.4,4.6,ie)),$e=u()<.3;oe.push({x:ie,z:Be,y:Ee-.01,s:(.55+1*u()**2.2)*(ze?.55:.8+.45*Pe)*(1+.5*y(-30,-60,Be))*($e?.7:1),sy:u.range(.7,1.3)*(1-.4*y(5.4,7,ie))*($e?1.5:1),yaw:u()*6.283,c:ce(xe,ge)+($e?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(Be),g:u.range(.2,.8)-.8*fe(Be),open:.6+.4*xe})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((ee,ie,Be)=>b(`turf ${ie}`,on(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...ee}),q.filter((Ee,ze)=>ze%Be.length===ie),I)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((ee,ie,Be)=>b(`tussock ${ie}`,Vs(u,ee),oe.filter((Ee,ze)=>ze%Be.length===ie),I));let pe=[],j=Math.round(85*2.6*7*Mt);for(let ee=0;ee<j;ee++){let ie=u.range(-95,-10),Be=B(c.dike.xWater,ie)+u.range(-.9,1.7),Ee=d(Be,ie);if(Ee<-.12)continue;let ze=s(Be*.7+23,ie*.38+51);u()>y(.3,.65,ze)*(1-y(.9,1.7,Be-B(Be,ie)))||pe.push({x:Be,z:ie,y:Ee,s:u.range(.9,1.8)*(.6+.8*ze),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}b("verge tufts",Oo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,I),b("turf mid",on(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),me,I),b("grass side",Oo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,I);let Y=[],ye=Math.round(1500*Mt);for(let ee=0;ee<ye;ee++){let ie=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Be=u.range(-75,-1.5)*Ct,Ee=u()<.3,ze=-Math.cos(Be)*ie,Xe=Ee?c.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Be)*ie,Pe=d(Xe,ze);if(Xe<16||Pe<.02)continue;let ge=s(Xe*.05+9,ze*.05+3);Y.push({x:Xe,z:ze,y:Pe,s:(Ee?.8:.4+.6*ge)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}b("field grass",Oo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Y,I)}function se(){let u=e.rng("shrubs"),I=(j,Y)=>{let ye=i.yawDeg*Ct+Math.atan((1376-j)/2023);return{x:-Math.sin(ye)*Y,z:-Math.cos(ye)*Y}},q=(j,Y,ye,ee=1)=>({...I(j,Y),s:ye,sy:ee,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),oe=[q(385,51.5,1.12),q(470,53.5,.95),q(590,51.5,.98),q(655,53,.72),q(8,57,1),q(530,52,.85),q(430,50.5,.8,1.1),q(560,50.5,.78),q(626,50.5,.8,1.1),q(-50,56,.95),q(500,50.5,.72),q(352,52.5,.7),q(410,54.5,.98),q(545,55,.92),q(-160,56,1),q(605,54.5,.85),q(450,50.6,.6,.8),q(610,50,.5,.8),q(480,50.4,.6,.8),q(345,52,.5,.8)],me=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(j=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...j})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};me.forEach((j,Y)=>b(`shrub ${Y}`,j.geometry,oe.filter((ye,ee)=>ee%4===Y),{...$,leaves:j}));let ce=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});b("small tree",ce.geometry,[q(832,109,1),q(812,113,.7)].map(j=>({...j,c:1.1,g:.8})),{...$,leaves:ce,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(j=>({...q(...j),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(j=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...j})).forEach((j,Y)=>b(`thicket ${Y}`,j.geometry,he.filter((ye,ee)=>ee%2===Y),{...$,leaves:j}));let De=[],Le=(j,Y,ye)=>De.push({x:j,z:Y,s:ye,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((j,Y)=>{if(Y!==0)for(let ye=0;ye<8;ye++){let ee=u.range(-.4,Math.PI+.6),ie=u.range(7,14);Le(j.x+Math.cos(ee)*ie,j.z+Math.sin(ee)*ie,(.3+.55*u()**1.5)*(1+Y*.15))}});for(let j=0;j<46;j++){let Y=-118*Math.pow(6,u()),ye=-30.5-24*u()**1.7;p(ye,Y,9)&&Le(ye,Y,(.22+.85*u()**2.2)*(1-Y/1100))}for(let j of[1110,1190,1300,1330,1445,1500]){let Y=I(j+u.range(-15,15),u.range(118,170));Le(Y.x,Y.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(j=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...j})).forEach((j,Y)=>b(`bush ${Y}`,j.geometry,De.filter((ye,ee)=>ee%3===Y),{...$,leaves:j}));function pe(j){let Y=Ws(u,{...j,leaves:Math.round(j.leaves*1.6)});return Y.leafIndexCount=Y.geometry.index.count-Y.branchIndexCount,Y.over=1.6,Y}}U(),X(),re(),se(),o.add(T);let te=e.quality,Me={reed:1,grass:te.plants?.grass??1,shrub:te.plants?.shrub??1},Ge=(u,I=1)=>{let q=.45+.55*te.vegetation,oe=Math.min(1,Math.min(1.6,Me.shrub)/u.over*q)*I;return u.branchIndexCount+Math.floor(u.leafIndexCount*oe/6)*6},de=u=>{let I=Me[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,I*1.6)*(I>1?I:1))):Math.min(u.total,Math.round(u.total/u.over*I*te.vegetation*(u.share?u.share():1)))},Se=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),Ce=Se(e.quality.lod),He=Ks(e,v),Ue=js(t),Ae={x:e.eye.x,y:i.position[1],z:e.eye.z},Ie=3,we=8,le=(u,I)=>{let q=Math.imul(I+1,2654435761)^Math.imul(u+7,40503);return q=Math.imul(q^q>>>15,2246822507),q^=q>>>13,(q>>>0)/4294967296},Te=()=>{let u=2*Math.tan(e.camera.fov*Ct/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function qe(u,I){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[I]){let{xs:q,zs:oe,sizes:me}=u.inst,$=u.geometry.boundingBox,ce=2*Math.max($.max.x,-$.min.x)*me[I*2]+.2,he=!1;for(let fe=-1;fe<=1&&!he;fe+=.25)he=f(q[I]+fe*ce,oe[I])>.1||tt(q[I]+fe*ce,oe[I]);u.tight[I]=he?1:-1}return u.tight[I]>0}let tt=(u,I)=>u>c.path.xCenter&&d(u,I)<.03;function W(u,I){let{xs:q,zs:oe,n:me}=u.inst,[$,ce]=Ce.on?Ce[u.density]:[1/0,1/0],he=[],fe=[],De=[];for(let j=0;j<me;j++){let Y=Math.hypot(q[j]-Ae.x,oe[j]-Ae.z)*I*(u.leaves?1:.85+.3*le(u.id,j));(Y<$||Y<ce&&qe(u,j)?he:Y<ce?fe:De).push(j)}let Le=u.geometry.index.count/3,ae=(j,Y)=>j.concat(Y).sort((ye,ee)=>ye-ee),pe=j=>j.length*Le/u.over;return De.length&&pe(De)<3e3&&!u.leaves&&([fe,De]=[ae(fe,De),[]]),fe.length&&pe(fe)<600&&([he,fe]=[ae(he,fe),[]]),{whole:he,fewer:fe,clumps:De,far:I}}let G=(u,I)=>u.whole.length===I.whole.length&&u.fewer.length===I.fewer.length;function Q(u){if(u.model)return u.model;let I=u.geometry.attributes.aMisc,q=u.geometry.attributes.aBend,oe=0,me=0;for(let ae=0;ae<I.count;ae++)I.getZ(ae)<0&&oe++,me=Math.max(me,q.getX(ae));let{xs:$,zs:ce,n:he}=u.inst,fe=new Float32Array(he),De=new Float32Array(he);for(let ae=0;ae<he;ae++){let[pe,j]=ta(e.eye,$[ae],ce[ae]);fe[ae]=pe*j,De[ae]=j}let Le=0;for(let ae=0;ae<he;ae++)Le+=u.geometry.boundingBox.max.y*u.inst.sizes[ae*2+1]/he;return u.model={flex:I.getX(0),turf:oe>I.count/2,top:Math.max(.2,me),tall:Le,across:fe,depth:De}}function ve(u,I,q){if(u.front>170)return[I,q];let oe=Math.atan(I/2/u.front)/Ct,me=z(u.x-Ae.x,u.z-Ae.z);if(me+oe<30.7||me-oe>33.8)return[I,q];let $=Math.max(30.7-me,me-33.8),ce=2*u.front*Math.tan($*Ct);return ce>.4*I?[ce,q]:[I,Math.min(q,Math.max(.15,Ae.y-.0128*u.front-.3-u.y))]}let Fe=(u,I)=>Math.max(f(u,I),f(u-.3,I),f(u+.3,I))>.1;function ot(u,I){let q=$=>{let ce=0;for(;ce<I/2&&f(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az)<.1&&!tt(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az);)ce+=.1;return Math.min(ce,I/2)},[oe,me]=[q(-1),q(1)];return oe+me>I-.01?[I,0]:[Math.max(.1,oe+me),(me-oe)/2]}let Ke=0;function ut(){let u=new Set(L);for(let $ of L){T.remove($);let ce=$.geometry;for(let he of Object.keys(ce.attributes))E.has(he)||ce.deleteAttribute(he);ce.setIndex(null),ce.dispose(),$.dispose()}e.culler.drop(u),L.length=0,k.length=0,A.length=0;let I=Ce.on?1/Ce.mirror:1,q=[],oe=[];for(let $ of D){let ce={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},he;if($.layer===e.LAYERS.BOTH){let fe=W($,1),De=I===1?fe:W($,I);he=G(fe,De)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,De]]}else he=[[$.layer,W($,$.layer===e.LAYERS.REFLECTION_ONLY?I:1)]];$.pictures=null;for(let[fe,De]of he){if(De.whole.length&&P($.name,$.geometry,x,$.inst,Uint32Array.from(De.whole),fe,ce),De.fewer.length){$.wide||($.wide=$.leaves?nn(t,$.geometry,1.5,$.leaves.branchIndexCount):nn(t,$.geometry,2));let Le=$.leaves?De.fewer:De.fewer.filter(ae=>ae%2===0);Le.length&&P(`${$.name} (fewer)`,$.wide,x,$.inst,Uint32Array.from(Le),fe,{...ce,leafShare:.5})}if(De.clumps.length){let Le=Q($),ae=Ce[$.density][1],pe=[[],[]],j=de(ce),Y=De.clumps.filter(Ee=>Ee<j);for(let Ee of Y)Fe($.inst.xs[Ee],$.inst.zs[Ee])||pe[$.inst.xs[Ee]<c.path.xCenter?0:1].push(Ee);let ye=$.leaves?Y.map(Ee=>[Ee]):pe.flatMap(Ee=>Ee.length?qs(Ee,Le.across,Le.depth,ze=>Ce.clump*Math.min(6,Math.max(1,ze*De.far/ae)),ze=>Math.max(1,.05*ze),ze=>Math.max(.8,Math.min(.15*ze,.7*Le.tall/(Ae.y/ze+.05)))):[]);if(!ye.length)continue;let ee=ye.map(Ee=>Us(Ae,$.inst,Ee,$.geometry.boundingBox)),ie=Ee=>{let ze={kind:$,group:ye[Ee],place:ee[Ee],layer:oe.length};return oe.push(ze),ze},Be;if($.leaves&&$.inst.n<=we)$.pictures||($.pictures=[]),Be=ye.map((Ee,ze)=>$.pictures[Ee[0]]||($.pictures[Ee[0]]=ie(ze)));else{let Ee=ee.map(ze=>ze.front/ze.sy);if(!$.pictures){let ze=ye.map(($e,Ve)=>Ve).sort(($e,Ve)=>Ee[$e]-Ee[Ve]),Xe=ye.map($e=>$e.length).sort(($e,Ve)=>$e-Ve)[ye.length>>1],Pe=ze.filter($e=>ye[$e].length===Xe),ge=Pe.length>=Ie?Pe:ze,xe=new Set(Array.from({length:Ie},($e,Ve)=>ge[Math.floor((Ve+.5)/Ie*ge.length)]));$.pictures=[...xe].map($e=>Object.assign(ie($e),{away:Ee[$e]}))}Be=Ee.map(ze=>$.pictures.reduce((Xe,Pe)=>Math.abs(Math.log(Pe.away/ze))<Math.abs(Math.log(Xe.away/ze))?Pe:Xe))}q.push({kind:$,layer:fe,groups:ye,places:ee,pick:Be})}}}if(oe.length){He.reserve(oe.length),Ke=Te();let $=oe[oe.length-1];for(let ce of oe)Object.assign(ce,He.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,Ke,ce.kind.leaves?Ge(ce.kind.leaves):1/0,ce===$))}let me=new Map;for(let{kind:$,layer:ce,groups:he,places:fe,pick:De}of q){let Le=Q($);me.has(ce)||me.set(ce,[]);let{data:ae}=$.inst;he.forEach((pe,j)=>{let Y=fe[j],ye=De[j],ee=ye.place,[ie,Be]=ve(Y,Math.max(.05,Y.spread+(ye.w-ee.spread)*(Y.sx/ee.sx)),ye.h*(Y.rise/ee.rise)),[Ee,ze]=$.leaves?[ie,0]:ot(Y,ie),Xe=[0,0,0];for(let ge of pe)for(let xe=0;xe<3;xe++)Xe[xe]+=ae[ge*4+1+xe]/pe.length;let Pe=Y.n/ee.n*(Ee/ie);me.get(ce).push({front:Y.front,x:Y.x+ze*Y.ax,y:Y.y+ze*Y.lieAcross+ye.y0*(Be/ye.h),z:Y.z+ze*Y.az,w:Ee,h:Be,plant:[le($.id+2e3,pe[0]),Xe[0],Xe[1],Xe[2]],clump:[ye.layer,(Pe<.75?Pe:Math.max(1,Math.round(Pe)))*($.leaves||le($.id+3e3,pe[0])<.5?1:-1),Le.flex,(Le.turf?-1:1)*Le.top],lie:Y.lieAcross})})}for(let[$,ce]of me){ce.sort((ae,pe)=>ae.front-pe.front);let he=ce.length,fe={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},De=new Float32Array(he*4),Le=new Float32Array(he*4);ce.forEach((ae,pe)=>{M.compose(H.set(ae.x,ae.y,ae.z),S.identity(),N.set(ae.w,ae.h,ae.w)),M.toArray(fe.matrices,pe*16),fe.data.set(ae.plant,pe*4),fe.xs[pe]=ae.x,fe.ys[pe]=ae.y,fe.zs[pe]=ae.z,fe.sizes[pe*2]=ae.w,fe.sizes[pe*2+1]=ae.h,De.set(ae.clump,pe*4),Le[pe*4]=ae.lie}),P("clumps",Ue,g,fe,Uint32Array.from(fe.xs.keys()),$,{clumps:!0,total:he,over:1,leaves:null},[["iClump",De,4],["iLie",Le,4]])}}ut();let It=(u,I)=>{let q=0,oe=u.length;for(;q<oe;){let me=q+oe>>1;u[me]<I?q=me+1:oe=me}return q};function yt(){for(let u of A){let I=u.clumps?u.total:de(u),q=u.leaves?Ge(u.leaves,u.leafShare):null;u.count=I;for(let oe of u.meshes)oe.count=It(oe.userData.ranks,I),q!==null&&oe.geometry.setDrawRange(0,q),oe.userData.on=oe.count>0,oe.visible=oe.userData.on}}let We=0,rt=()=>Ce.on&&(We=performance.now()),it=u=>a.define({tab:"Foliage",step:.01,...u});it({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:Mt,value:1,onChange:u=>(Me.reed=u,yt(),rt())}),it({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:Mt,value:Me.grass,onChange:u=>(Me.grass=u,yt(),rt())}),it({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:Me.shrub,onChange:u=>(Me.shrub=u,yt(),rt())}),it({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>m.uVegHeight.value=u}),it({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>m.uVegVariation.value=u}),it({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>m.uVegThrough.value=u}),it({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>m.uVegBend.value=u}),it({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(w.leftMass=u,yt(),rt())}),it({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(w.bedPlumes=u,yt(),rt())}),it({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>m.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:te.vegetation,onChange:u=>e.leveling()||(te.vegetation=u,yt(),rt())});let sr=(u,I,q,oe,me)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:I,value:q(Ce),...me,onChange:$=>{e.leveling()||(oe(Ce,$),We=performance.now())}}),ho={unit:"m",min:5,max:400,step:5},un=[["lod","Simpler plants with distance",u=>u.on,(u,I)=>u.on=!!I,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,I)=>u.reed[0]=I,ho],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,I)=>u.reed[1]=I,ho],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,I)=>u.grass[0]=I,ho],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,I)=>u.grass[1]=I,ho],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,I)=>u.shrub[0]=I,ho],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,I)=>u.shrub[1]=I,ho],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,I)=>u.mirror=I,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,I)=>u.clump=I,{min:2,max:12,step:1}]];for(let u of un)sr(...u);yt();let xa="";function ba(){let u=Math.max(1,m.uVegHeight.value),I=.3*m.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),q=Math.max(1,e.uniforms.uGroundScale.value),oe=`${u.toFixed(2)} ${I.toFixed(2)} ${q.toFixed(2)}`;if(oe!==xa){xa=oe;for(let me of k)me.bound(u,I,q)}}ba();function Mo(){We=0,ut(),yt(),xa="",ba(),e.invalidate()}let hn=()=>rt();return e.renderer.domElement.addEventListener("webglcontextrestored",hn),{group:T,update(){let u=Te();Ce.on&&!We&&Math.abs(Math.log2(u/Ke))>.4&&(We=performance.now()),We&&(e.isShot||performance.now()-We>250)&&Mo(),ba(),m.uVegPixel.value=u,v.uClumpLook.value.y=te.msaa?.15:.4},setQuality(u){te=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),Ce=Se(u.lod);for(let[I,,q]of un)e.showQuality(`quality.${I}`,q(Ce));Mo()},useLevels(u){return Ce.on===u?!1:(Ce.on=u,Mo(),!0)},tryLevels(u){let I=Ce,q=Se(u);return JSON.stringify(q)===JSON.stringify(I)?null:(Ce=q,Mo(),()=>{Ce=I,Mo()})},levels:()=>({lod:Ce,bakedAngle:Ke,layers:He.layers,kinds:D.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(I=>({layer:I.layer,n:I.group.length,w:I.w,h:I.h,y0:I.y0,front:I.place.front,spread:I.place.spread,deep:I.place.deep,rise:I.place.rise}))})),entries:A.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>He.read(u)}),describe(){return A.map(u=>{let I=u.meshes[0],q=I.geometry,oe=Math.min(q.index.count,q.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:oe,tris:oe*u.count,pieces:u.meshes.length,reflected:I.layers.mask!==2,main:I.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",hn),o.remove(T);for(let u of A)for(let I of u.meshes)I.geometry.dispose(),I.dispose();for(let u of D)u.wide?.dispose();He.dispose(),Ue.dispose(),g.dispose(),x.dispose()}}}var ln={};so(ln,{create:()=>E0});var $s={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ga=.3,Ys=-1.6,Yt=8;async function Xs(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:c,z0:r,w:i,h:s}=t,l=(t.x1-c)/i,h=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,d=new Uint16Array(i*s),x=Math.ceil(i/Yt),g=Math.ceil(s/Yt),m=new Float32Array((x+1)*(g+1));for(let k=0;k<=g;k++){let w=r+Math.min(k*Yt,s)*h;for(let y=0;y<=x;y++)m[k*(x+1)+y]=a(c+Math.min(y*Yt,i)*l,w)}let v=f(ga);for(let k=0;k<g;k++){for(let w=0;w<x;w++){let y=k*(x+1)+w,z=m[y],p=m[y+1],M=m[y+x+1],S=m[y+x+2],R=Math.min(z,p,M,S),C=Math.max(z,p,M,S),H=Math.min(i,(w+1)*Yt),N=Math.min(s,(k+1)*Yt),D=R>=ga?v:C-R<1e-4&&C<-1?f(R):-1;for(let b=k*Yt;b<N;b++){let E=b*i;if(D>=0){d.fill(D,E+w*Yt,E+H);continue}let L=r+(b+.5)*h;for(let P=w*Yt;P<H;P++){let V=a(c+(P+.5)*l,L);d[E+P]=f(V>ga?ga:V<Ys?Ys:V)}}}o&&await o()}let T=new n.DataTexture(d,i,s,n.RedFormat,n.HalfFloatType);T.minFilter=T.magFilter=n.LinearFilter,T.wrapS=T.wrapT=n.ClampToEdgeWrapping,T.generateMipmaps=!1,T.colorSpace=n.NoColorSpace,T.needsUpdate=!0;let A=new n.Vector4(c,r,1/(t.x1-c),1/(t.z1-r));return{texture:T,map:A}}async function Zs(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(c=>setTimeout(c,0)),t=performance.now())},n=await Xs(e,$s.near,o),a=await Xs(e,$s.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var rn={kMin:7,kMax:44};function Qs(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),c=new Float32Array(224),r=0;for(let m=0;m<56;m++){let v=7*Math.pow(6.285714285714286,(m+a())/56),T=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),A=Math.round(v*Math.cos(T)),k=Math.round(v*Math.sin(T));A===0&&k===0&&(A=1);let w=.7+.6*a();c.set([A,k,w,a()*Math.PI*2],m*4),r+=.5*w*w}for(let m=0;m<56;m++)c[m*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:c}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new o.Mesh(new o.PlaneGeometry(2,2),s);l.frustumCulled=!1;let h=new o.Scene;h.add(l);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),d=n.getRenderTarget(),x=n.getActiveCubeFace(),g=n.getActiveMipmapLevel();return n.setRenderTarget(i),n.render(h,f),n.setRenderTarget(d,x,g),l.geometry.dispose(),s.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function Js(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var b0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,k0=`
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
}`;function er(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},c=new t.BufferGeometry;c.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:b0,fragmentShader:k0,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),s=r({}),l=new t.Mesh(c,s);l.frustumCulled=!1;let h=new t.Scene;h.add(l);let f=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:h,camera:f,mesh:l,materials:[i,s]});let d=null,x=null,g=null,m=[],v={w:0,h:0,samples:-1};function T(){for(let p of[d,x,g])p&&p.dispose();d&&d.depthTexture&&d.depthTexture.dispose(),d=x=g=null}function A(p,M,S){if(p=Math.max(8,Math.round(p)),M=Math.max(8,Math.round(M)),S=Math.max(0,Math.min(S|0,o.capabilities.maxSamples||0)),d&&v.w===p&&v.h===M&&v.samples===S)return;T(),v={w:p,h:M,samples:S};let R=new t.DepthTexture(p,M);d=new t.WebGLRenderTarget(p,M,{type:t.HalfFloatType,samples:S,depthBuffer:!0,stencilBuffer:!1,depthTexture:R,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),d.texture.name="water reflection",m=[{atlas:null,y:0,h:M}];let C=[0,0],H=M;for(let D=1;D<=6;D++){H=Math.max(1,Math.ceil(H/2));let b=D&1;m.push({atlas:b,y:C[b],h:H}),C[b]+=H+2}let N={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};x=new t.WebGLRenderTarget(p,Math.max(1,C[1]),N),g=new t.WebGLRenderTarget(p,Math.max(1,C[0]),N),x.scissorTest=g.scissorTest=!0,a.tRefl.value=d.texture,a.tPyrA.value=x.texture,a.tPyrB.value=g.texture,a.uLvl.value[0].set(1,0,.5/M,1-.5/M);for(let D=1;D<=6;D++){let b=m[D],E=(b.atlas?x:g).height;a.uLvl.value[D].set(b.h/E,b.y/E,(b.y+.5)/E,(b.y+b.h-.5)/E)}}function k(p,M){let S=p.matrixWorld.elements;n.matrix.set(-S[0],S[4],S[8],S[12],S[1],-S[5],-S[9],2*M-S[13],-S[2],S[6],S[10],S[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let R=n.projectionMatrix.copy(p.projectionMatrix),C=R.elements;for(let B of[0,4,8,12,1,5,9,13])C[B]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(R).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*v.h*Math.abs(C[5]),v.h);let H=n.matrixWorld.elements,N=H[1],D=H[5],b=H[9],E=H[13]-M+.003,L=(Math.sign(N)+C[8])/C[0],P=(Math.sign(D)+C[9])/C[5],V=(1+C[10])/C[14],F=2/(N*L+D*P-b+E*V);C[2]=N*F,C[6]=D*F,C[10]=b*F+1,C[14]=E*F,n.projectionMatrixInverse.copy(R).invert(),i.uniforms.uProjXY.value.set(C[0],C[5],C[8],C[9]),i.uniforms.uProjZ.value.set(C[2],C[6],C[10],C[14])}let w=new t.Color;function y(p,M,S){if(!d)return!1;M.updateMatrixWorld();let R=M.matrixWorld.elements;if(R[13]<=S+.02)return!1;let C=M.projectionMatrix.elements,H=-Math.abs(R[1])*((1+Math.abs(C[8]))/C[0])-Math.abs(R[5])*((1+Math.abs(C[9]))/C[5])-R[9];if(M.isPerspectiveCamera&&H>=0)return!1;k(M,S);let N=o.getRenderTarget(),D=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),E=o.xr.enabled,L=o.shadowMap.autoUpdate,P=o.autoClear;o.getClearColor(w);let V=o.getClearAlpha(),F=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(d),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=F;for(let B=1;B<=6;B++){let _=m[B-1],O=m[B],U=B===1?d:_.atlas?x:g,K=O.atlas?x:g,X=B===1?i:s;X.uniforms.tSrc.value=U.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[B-1]),B===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=d.depthTexture),X.uniforms.uTexel.value=1/U.height,X.uniforms.uSide.value=B>=4?(B&1?1:-1)*.1*2**B/v.w:0,l.material=X,K.viewport.set(0,O.y,v.w,O.h),K.scissor.set(0,O.y,v.w,O.h),o.setRenderTarget(K),o.render(h,f)}}finally{e.pass=F,o.setRenderTarget(N,D,b),o.xr.enabled=E,o.shadowMap.autoUpdate=L,o.autoClear=P,o.setClearColor(w,V)}return!0}function z(){T(),c.dispose(),s.dispose(),i.dispose()}return{uniforms:a,mirror:n,setSize:A,render:y,dispose:z,levels:6,overscan:1.08,get target(){return d},get atlases(){return[x,g]}}}var tr=`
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
`,M0=`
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
}`,S0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${tr}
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
}`,T0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${tr}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,C0=`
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
}`,co={VERT:M0,WATER_FRAG:S0,LAND_FRAG:T0,BED_FRAG:C0};var uo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],or=680,z0=.22,Ye={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function R0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let s of t)n.set([s,0,i],3*a++);let c=[];for(let i=0;i<o.length-1;i++)for(let s=0;s<t.length-1;s++){let l=i*t.length+s,h=l+t.length;c.push(l,h,l+1,l+1,h,h+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(c),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function E0(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:c}=e,r=e.CONFIG.LEVELS.water,i=await Zs(e),s=Qs(e),l=er(e),h={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...h,...l.uniforms,tRipple:{value:s.texture},uLayerMat:{value:uo.map(()=>new t.Vector4)},uLayerOff:{value:uo.map(()=>new t.Vector2)},uLayerAxis:{value:uo.map(()=>new t.Vector4)},uLayerAmp:{value:uo.map(S=>S.amp)},uLayerSwell:{value:uo.map(S=>S.swell)},uLayerLane:{value:uo.map(S=>S.lane)},uReflection:{value:Ye.reflection},uDistortion:{value:Ye.distortion},uRoughness:{value:Ye.roughness},uBrightness:{value:Ye.brightness},uDepthDarkening:{value:Ye.depthDarkening},uPatches:{value:Ye.patches},uLanes:{value:Ye.lanes},uWavelets:{value:Ye.wavelets},uStreaks:{value:Ye.streaks},uFarGold:{value:Ye.farGold},uNearRed:{value:Ye.nearRed},uFarPale:{value:Ye.farPale},uLineThin:{value:Ye.lineThin},uMillMirror:{value:Ye.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ye.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(or,0)},uDebug:{value:+(e.options?.wdebug||0)}},d=R0(t),x=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:co.VERT,fragmentShader:co.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),g=new t.Mesh(d,x);g.name="water",g.position.y=r,g.frustumCulled=!1,g.renderOrder=-500,g.layers.set(c.MAIN_ONLY);let m=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...h},vertexShader:co.VERT,fragmentShader:co.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),v=new t.Mesh(d,m);v.name="water land mask",v.position.y=r+.02,v.frustumCulled=!1,v.layers.set(c.REFLECTION_ONLY);let T=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:h.uGroundColor},vertexShader:co.VERT,fragmentShader:co.BED_FRAG,toneMapped:!1}),A=new t.Mesh(d,T);A.name="water bed",A.position.y=r-.12,A.frustumCulled=!1,A.renderOrder=11,A.layers.set(c.MAIN_ONLY),o.add(A,g,v);let k=(S,R,C)=>n.define({id:`water.${S}`,tab:"Water",label:R,...C});k("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ye.reflection,onChange:S=>f.uReflection.value=S}),k("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ye.brightness,onChange:S=>f.uBrightness.value=S}),k("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ye.roughness,onChange:S=>f.uRoughness.value=S}),k("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ye.distortion,onChange:S=>f.uDistortion.value=S}),k("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ye.rippleSize}),k("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ye.rippleSpeed}),k("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ye.patches,onChange:S=>f.uPatches.value=S}),k("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ye.lanes,onChange:S=>f.uLanes.value=S}),k("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ye.wavelets,onChange:S=>f.uWavelets.value=S}),k("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ye.streaks,onChange:S=>f.uStreaks.value=S}),k("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ye.lineThin,onChange:S=>f.uLineThin.value=S}),k("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ye.farGold,onChange:S=>f.uFarGold.value=S}),k("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ye.nearRed,onChange:S=>f.uNearRed.value=S}),k("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ye.farPale,onChange:S=>f.uFarPale.value=S}),k("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ye.millMirror,onChange:S=>f.uMillMirror.value=S}),k("tint","Water color",{group:"Depth",type:"color",value:[...Ye.tint],scale:.25,onChange:S=>f.uTint.value.setRGB(S[0],S[1],S[2])}),k("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ye.depthDarkening,onChange:S=>f.uDepthDarkening.value=S});let w=S=>S-Math.floor(S),y=Math.sqrt(rn.kMin*rn.kMax);function z(S){let R=a.uWindDir.value,C=Math.atan2(R.y,R.x),H=n.get("water.rippleSize"),N=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));uo.forEach((b,E)=>{let L=C+b.rot,P=Math.cos(L),V=Math.sin(L),F=b.tile*H;f.uLayerAxis.value[E].set(P,V,-V,P),f.uLayerMat.value[E].set(P/F,V/F,-V/F,P/F);let B=Js(F/y)*N*b.pace;f.uLayerOff.value[E].set(w(b.u0-B*S/F),b.v0)});let D=S*a.uWindSpeed.value*.1;f.uPatchMap.value.set(R.x*D,R.y*D,Math.max(.5,Math.sqrt(H))),f.uFray.value.set(or/Math.sqrt(H),S*z0*N)}function p(){let S=e.quality;l.setSize(e.size.width*S.reflectionScale,e.size.height*S.reflectionScale,Math.min(4,Math.max(2,S.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:S=>e.leveling()||(e.quality.reflectionScale=S,p(),M=!1)}),z(0);let M=!1;return{mesh:g,reflection:l,framesToConverge:1,update(S,R){z(R)},prerender(){let S=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(S[0],S[5]),!(e.skipMirror&&M)){g.visible=!1,A.visible=!1;try{M=l.render(o,e.camera,r)}finally{g.visible=!0,A.visible=!0}}},resize(){p(),M=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),M=!1},dispose(){o.remove(A,g,v),d.dispose(),x.dispose(),m.dispose(),T.dispose(),l.dispose(),s.dispose(),i.dispose()}}}var{FRAME:Uo,CAMERA:At,SUN:va,WIND:wa,ATMOSPHERE:oo,LIGHT:ar,POST:Et,QUALITY:ko}=Yo,kt=Math.PI/180,Nt=["sky","terrain","windmills","vegetation","water"],A0={sky:Ba,terrain:Ia,windmills:Ka,vegetation:sn,water:ln},D0=Oe.REVISION,cn=["low","medium","high"];function nr(e,t){let o=ko[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}async function L0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(W=>setTimeout(W,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),c=ko[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(C.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,l=null;kn(Xn);let h=bn(),f=h.uniforms,d=zn(),x={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function g(){x.taken||(x.taken=!0,x.autoClear=t.autoClear,t.getClearColor(x.color),x.alpha=t.getClearAlpha(),x.autoReset=t.info.autoReset,x.toneMapping=t.toneMapping,x.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function m(){x.taken&&(x.taken=!1,t.autoClear=x.autoClear,t.setClearColor(x.color,x.alpha),t.info.autoReset=x.autoReset,t.toneMapping=x.toneMapping,t.setRenderTarget(x.target))}g();let v=new Oe.Scene,T=null,A=W=>{let G=Q=>{if(Q!==T){W(Q);for(let ve of Q.children)G(ve)}};G(v)},k=new Oe.PerspectiveCamera(At.fovY,Uo.aspect,At.near,At.far);k.rotation.order="YXZ";let w={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};k.layers.enable(w.MAIN_ONLY);let y=new Oe.DirectionalLight(16777215,0);v.add(y,y.target);let z=new Oe.HemisphereLight(16777215,7829367,0);v.add(z);let p=Pn(t,d,{skyMask:!0}),M=new Oe.TextureLoader;M.setCrossOrigin("anonymous");let S=[],R=[],C={THREE:Oe,CONFIG:Yo,renderer:t,scene:v,camera:k,params:d,shared:h,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:w,pass:"main",culler:Bn(Oe),eye:{x:At.position[0],z:At.position[2],facing:At.yawDeg*kt},quality:{...ko[c]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:y,fillLight:z,rng:Cn,applyHaze:W=>Qo(W,h),addSharedUniforms:W=>Sn(W,h),windStrengthAt:(W,G)=>Tn(h,W,G),groundHeight:ia,groundKind:La,ground:{height:ia,kind:La,pathMask:ra,millLandDistance:Da,shoreWobble:sa,noise2:Vn},loadTexture(W,G={}){let Q,ve=new Promise(ot=>Q=ot),Fe=M.load(e.textureBase+W,Q,void 0,()=>{console.warn(`Kinderdijk scene: texture ${W} did not load`),Q()});return S.push(ve),R.push(Fe),Fe.colorSpace=G.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,Fe.wrapS=Fe.wrapT=Oe.RepeatWrapping,G.repeat&&Fe.repeat.set(G.repeat[0],G.repeat[1]),Fe.anisotropy=G.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Fe},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){C.accumEpoch++,C.accumFrame=0},refreshMaterials(){A(W=>{if(W.material)for(let G of Array.isArray(W.material)?W.material:[W.material])G&&!G.userData.noHaze&&Qo(G,h)})}};i(),F0(C);let H=!1;C.leveling=()=>H,C.showQuality=(W,G)=>{d.setDefault(W,G);let Q=H;H=!0,d.set(W,G),H=Q};let N=e.view||{},D=W=>W&&W.width>0&&W.height>0?{w:Math.round(W.width),h:Math.round(W.height)}:null,b={cssW:N.width>0?N.width:2,cssH:N.height>0?N.height:2,dpr:N.dpr||1,most:N.most>0?N.most:1/0,share:1,out:D(N.out)},E=null;function L(W){let G=nr(c,{width:b.cssW,height:b.cssH,dpr:b.dpr,coarse:e.coarse}),Q=Math.min(G,b.most),ve=Math.max(2,Math.round(b.cssW*Q)),Fe=Math.max(2,Math.round(b.cssH*Q)),ot=b.out?Math.max(ve,b.out.w):ve,Ke=b.out?Math.max(Fe,b.out.h):Fe;if(!W&&ve===C.size.width&&Fe===C.size.height&&p.sceneTarget){p.setShare(b.share),E&&(E.width!==ot||E.height!==Ke)&&E.setSize(ot,Ke);return}C.size.width=ve,C.size.height=Fe,p.setSize(ve,Fe,C.quality.msaa,C.quality.drawScale),p.setShare(b.share),E?E.setSize(ot,Ke):(E=new Oe.WebGLRenderTarget(ot,Ke,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),E.texture.name="kinderdijk output"),k.aspect=b.cssW/b.cssH;for(let ut of Nt)C.modules[ut]?.resize?.(ve,Fe);C.invalidate()}let P=W=>k.aspect>Uo.aspect?2*Math.atan(Math.tan(W*kt/2)*Uo.aspect/k.aspect)/kt:W;function V(){k.position.set(d.get("cam.x"),d.get("cam.y"),d.get("cam.z")),k.rotation.set(d.get("cam.pitch")*kt,d.get("cam.yaw")*kt,0);let W=d.get("cam.fov"),G=W;k.aspect>Uo.aspect&&(G=2*Math.atan(Math.tan(W*kt/2)*Uo.aspect/k.aspect)/kt),k.fov!==G&&(k.fov=G),k.updateProjectionMatrix(),k.updateMatrixWorld(!0)}let F=null,B=null,_=!1;function O(){if(!_){_=!0,l&&(l.textContent="",l.classList.remove("kd-root"),s=l=null),g();for(let W of Nt)C.modules[W]?.dispose?.();F&&F.dispose(),B&&B.before(k,null,!1),T&&v.remove(T),T=null,A(W=>{if(W.geometry&&W.geometry.dispose(),W.material)for(let G of Array.isArray(W.material)?W.material:[W.material])G&&G.dispose()});for(let W of R)W.dispose();p.dispose(),E&&E.dispose(),g(),m()}}e.onTeardown&&e.onTeardown(O);let U=async()=>{if(m(),await o(),_||a())throw new Error("Kinderdijk scene: the build was called off");g()},K=new Set;function X(){try{C.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let W of t.compile(v,k))K.add(W);for(let{root:W,camera:G,mesh:Q,materials:ve,compile:Fe}of[...C.passes.splice(0),...p.passes()]){if(Fe){Fe();continue}let ot=Q.material;for(let Ke of ve)K.has(Ke)||(Q.material=Ke,t.compile(W,G),K.add(Ke));Q.material=ot}}catch(W){console.warn("Kinderdijk scene: shaders are built by the first frame instead",W)}t.setRenderTarget(null)}C.buildShader=(W,G)=>{try{Qo(W,h),t.setRenderTarget(p.sceneTarget),t.compile(new Oe.Mesh(G,W),k,v),K.add(W)}catch(Q){console.warn("Kinderdijk scene: a shader is built later instead",Q)}t.setRenderTarget(null)};async function re(){let W=new Set(K);for(;;){for(let G of W)(t.properties.get(G).currentProgram?.isReady()??!0)&&W.delete(G);if(!W.size)return;await U()}}C.mirrorNeed=jn(C);try{L(!0),V();let W=0;n(W,Nt.length+1),X();for(let G of Nt)await U(),C.modules[G]=await A0[G].create(C)||{},X(),n(++W,Nt.length+1);F=Zn(C),B=Yn(C),X()}catch(W){throw O(),W}let se=()=>{H||(C.quality.drawScale=d.get("quality.temporal")?d.get("quality.drawScale"):null,g(),L(!0),m())};d.on("quality.temporal",se),d.on("quality.drawScale",se),d.on("quality.still",W=>H||(C.quality.still=W)),d.onAny(W=>{W.startsWith("tools.")&&W!=="tools.quality"||(C.invalidate(),W.startsWith("cam.")||C.lookEpoch++,(W.startsWith("light.sun")||W.startsWith("sky.")||W==="light.ambient")&&(C.envDirty=!0))});let te={0:"off",2:"2x",4:"4x"};function Me(W,G){if(!ko[W])return!1;G&&G.samples!==void 0&&(r=G.samples),c=W,Object.assign(C.quality,ko[W]),i(),C.showQuality("quality.pixelRatio",C.quality.pixelRatio),C.showQuality("quality.msaa",te[C.quality.msaa]||"off"),C.showQuality("quality.temporal",C.quality.drawScale!==null),C.showQuality("quality.still",!!C.quality.still),C.quality.drawScale!==null&&C.showQuality("quality.drawScale",C.quality.drawScale),g();for(let Q of Nt)C.modules[Q]?.setQuality?.(C.quality);return L(!0),!0}let Ge=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),de=new Oe.Matrix4,Se=-1,Ce=-1,He=0,Ue=0,Ae={calls:0,triangles:0};function Ie(W,G,Q=!1){C.time=G,f.uTime.value=G,V(),k.updateMatrixWorld();let ve=!Ge.equals(k.matrixWorld)||!de.equals(k.projectionMatrix),Fe=Se===C.accumEpoch&&!ve,ot=Math.abs(G-He)>.5?0:Ce!==C.lookEpoch?3:void 0;Ce=C.lookEpoch,f.uMoved.value.set(He,C.size.width),He=G,Ge.copy(k.matrixWorld),de.copy(k.projectionMatrix),Se=C.accumEpoch,C.skipMirror=Fe&&(C.frame&1)===1&&!F.active,t.info.reset(),C.mirrorNeed.update(k,f.uGroundScale.value===1&&(!d.has("terrain.treeLine")||d.get("terrain.treeLine")===1)),F.update(k);for(let ut of Nt)C.modules[ut]?.update?.(W,G);for(let ut of Nt)C.modules[ut]?.prerender?.(C);C.culler.run(k);let Ke=B.before(k,p.temporal,!ve&&ot===void 0);p.render(v,k,{grainSeed:C.frame%97,bloom:C.quality.bloom,keepBloom:Fe&&(C.frame&1)===0,moved:ve,restart:ot,gathering:f.uGather,rotors:C.modules.windmills?.rotors,output:E,hold:Q}),Ke&&Ke(),Ae.calls=t.info.render.calls,Ae.triangles=t.info.render.triangles,C.frame++,C.accumFrame++}try{if(m(),await Promise.all(S),_||a())throw new Error("Kinderdijk scene: the build was called off");g(),await re(),await U(),Ie(0,0),n(Nt.length+1,Nt.length+1),m()}catch(W){throw O(),W}let we=()=>{let W=f.uSunDir.value,G=W.clone().transformDirection(k.matrixWorldInverse);return{sunDir:[W.x,W.y,W.z],sunView:[G.x,G.y,G.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:d.has("light.glare")?d.get("light.glare"):Et.glare}};V(),k.updateMatrixWorld();let le=we(),Te={fov:ro.fovY,matrixWorld:k.matrixWorld.clone()},qe=new Oe.Matrix4;return{ctx:C,params:d,get quality(){return c},setQuality(W){if(_)return!1;let G=Me(W);return m(),G},resize(W,G,Q,ve,Fe){_||!(W>0&&G>0)||(b.cssW=W,b.cssH=G,b.dpr=Q||1,b.most=ve>0?ve:1/0,b.out=D(Fe),g(),L(!1),m())},setShare(W){W=Math.round(Math.min(1,Math.max(.5,W))*100)/100,W!==b.share&&(b.share=W,p.setShare(W))},get share(){return b.share},setFlock(W){F.setTexture(W)},world(W){if(_)return;let G=Math.min(.1,Math.max(0,W||0));Ue+=G,g(),Ie(G,Ue,!0),m()},veil(){if(_||!p.held)return null;g();let W=p.veil();return m(),W},finish(W){_||!p.held||(g(),t.info.reset(),p.finish(W||null),Ae.calls+=t.info.render.calls,Ae.triangles+=t.info.render.triangles,m())},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return C.size.width},get height(){return C.size.height}},depth:{get texture(){let W=p.sceneTarget&&p.sceneTarget.depthTexture;return W||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:ro.near,far:ro.far},get light(){return{...we(),was:le}},adopt(W){_||(T&&T!==W&&v.remove(T),T=W||null,T&&v.add(T))},get built(){return{camera:Te.matrixWorld.elements.slice()}},get lens(){let W=1/Math.tan(P(Te.fov)*kt/2);return{x:W/k.aspect,y:W}},get cameraMoved(){k.updateMatrixWorld();let W=Math.tan(Te.fov*kt/2)/Math.tan(d.get("cam.fov")*kt/2);qe.copy(k.matrixWorldInverse).multiply(Te.matrixWorld);let G=Math.abs(W-1)<1e-6;for(let Q=0;G&&Q<16;Q++)G=Math.abs(qe.elements[Q]-(Q%5===0?1:0))<1e-6;return G?null:{view:qe.elements.slice(),zoom:W}},frame(W){if(_)return;let G=Math.min(.1,Math.max(0,W||0));Ue+=G,g(),Ie(G,Ue),m()},output:{get texture(){return E.texture},get width(){return E.width},get height(){return E.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-d.get("light.glare")*2.3},get exposure(){return d.get("light.exposure")}},get grade(){return{exposure:d.get("light.exposure"),contrast:d.get("light.contrast"),saturation:d.get("light.saturation")}},setting(W,G){return G!==void 0&&d.set(W,G),d.get(W)},panel(W){if(_||!W)return null;if(!s){if(!document.getElementById("kd-panel-css")){let G=document.createElement("style");G.id="kd-panel-css",G.textContent=An,document.head.appendChild(G)}W.classList.add("kd-root"),l=W,s=En(W,d,{open:!1})}return s},stats(){return{time:Ue,calls:Ae.calls,triangles:Ae.triangles,size:{...C.size},quality:c,share:b.share,programs:t.info.programs?.length??0}},speedSteps(){if(_)return[];let W=C.modules,G=()=>{C.lookEpoch++,C.invalidate()},Q=We=>!We||!We.visible?null:(We.visible=!1,()=>We.visible=!0),ve=(We,rt)=>{if(!We||!We[rt])return null;let it=We[rt];return We[rt]=()=>{},()=>We[rt]=it},Fe=(We,rt)=>{let it=C.quality[We];return it===rt?null:(C.quality[We]=rt,()=>C.quality[We]=it)},ot=(...We)=>We.some(Boolean)?()=>We.forEach(rt=>rt&&rt()):null,Ke=We=>We?(g(),L(!0),m(),()=>{We(),g(),L(!0),m()}):null,ut=We=>()=>C.quality.drawScale===null||b.share!==1?null:(p.setShare(We),()=>p.setShare(b.share)),It=cn[cn.indexOf(c)-1];return[["without plants",()=>Q(W.vegetation?.group)],["every plant whole",()=>W.vegetation?.useLevels?.(!1)?()=>W.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${It})`,()=>It&&W.vegetation?.tryLevels?W.vegetation.tryLevels(ko[It].lod):null],["without mills",()=>Q(W.windmills?.group)],["without ground",()=>Q(W.terrain?.ground)],["without water",()=>ot(Q(W.water?.mesh),ve(W.water,"prerender"))],["water mirror image held",()=>ve(W.water,"prerender")],["still parts drawn every frame",()=>Fe("still",!1)],["clouds held",()=>ve(W.sky,"prerender")],["clouds worked out every second frame",()=>(C.quality.cloudEvery||1)===1?Fe("cloudEvery",2):null],["without glare",()=>Fe("bloom",!1)],["scene without edge smoothing",()=>Ke(C.quality.msaa?Fe("msaa",0):null)],["scene drawn at 70% size",ut(.7)],["scene drawn at 50% size",ut(.5)]].map(([We,rt])=>({name:We,apply(){let it=rt();return it?(G(),()=>{it(),G()}):null}}))},dispose:O}}function F0(e){let{params:t,uniforms:o,sunLight:n}=e,a=l=>t.define(l),c=l=>[l[0],l[1],l[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:c(oo.zenith),scale:.5,onChange:l=>o.uSkyZenith.value.setRGB(...l)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:c(oo.mid),scale:1.5,onChange:l=>o.uSkyMid.value.setRGB(...l)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:c(oo.horizon),scale:3,onChange:l=>o.uSkyHorizon.value.setRGB(...l)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:c(oo.glow),scale:4,onChange:l=>o.uGlowColor.value.setRGB(...l).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:l=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(l)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:oo.glowWidthDeg,onChange:l=>o.uGlowShape.value.x=l*kt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:oo.glowHeightDeg,onChange:l=>o.uGlowShape.value.y=Math.sin(l*kt)}),a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:1,onChange:l=>o.uHaze.value.x=oo.hazeDensity*l}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:oo.hazeHeight,onChange:l=>o.uHaze.value.y=l}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:l=>o.uHazeTint.value.setRGB(...l)});let r=()=>{let l=t.get("light.sunHeight");o.uSunDir.value.set(...To(t.get("light.sunDirection"),l));let h=t.get("light.sunColor");o.uSunColor.value.setRGB(h[0],h[1],h[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(l+.5)/4));n.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,n.color.setRGB(h[0],h[1],h[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:va.elevationDeg,onChange:r}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:va.azimuthDeg,onChange:r}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:c(va.color),onChange:r}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:va.intensity,onChange:r}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:l=>(o.uAmbient.value=l,e.scene.environmentIntensity=l)});let i=()=>{let l=t.get("light.fillColor"),h=t.get("light.fill");e.fillLight.color.setRGB(l[0],l[1],l[2]),e.fillLight.groundColor.setRGB(l[0]*.42,l[1]*.4,l[2]*.32),e.fillLight.intensity=h*Math.PI,o.uFillLight.value.setRGB(l[0]*h,l[1]*h,l[2]*h)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:ar.fill,onChange:i}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:c(ar.fillColor),onChange:i}),i(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Et.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Et.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Et.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Et.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Et.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Et.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Et.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Et.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Et.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Et.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Et.grainColor}),r();let s=Math.atan2(wa.dir[0],wa.dir[1])/kt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:wa.speed,onChange:l=>o.uWindSpeed.value=l}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(s),onChange:l=>o.uWindDir.value.set(Math.sin(l*kt),Math.cos(l*kt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:wa.gust,onChange:l=>o.uWindGust.value.x=l}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:l=>o.uGroundScale.value=l}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:At.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:At.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:At.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:At.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:At.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:At.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return gr(P0);})();
