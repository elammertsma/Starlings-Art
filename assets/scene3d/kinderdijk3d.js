var KinderdijkScene=(()=>{var gr=Object.create;var Qo=Object.defineProperty;var vr=Object.getOwnPropertyDescriptor;var wr=Object.getOwnPropertyNames;var yr=Object.getPrototypeOf,xr=Object.prototype.hasOwnProperty;var br=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},co=(e,t)=>{for(var o in t)Qo(e,o,{get:t[o],enumerable:!0})},yn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of wr(t))!xr.call(e,a)&&a!==o&&Qo(e,a,{get:()=>t[a],enumerable:!(n=vr(t,a))||n.enumerable});return e};var oo=(e,t,o)=>(o=e!=null?gr(yr(e)):{},yn(t||!e||!e.__esModule?Qo(o,"default",{value:e,enumerable:!0}):o,e)),kr=e=>yn(Qo({},"__esModule",{value:!0}),e);var qt=br((Wl,xn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");xn.exports=THREE});var Il={};co(Il,{QUALITY_NAMES:()=>fn,REVISION:()=>_l,create:()=>Gl,pictureScale:()=>hr,preload:()=>Bl});var qe=oo(qt());var Jo={};co(Jo,{ATMOSPHERE:()=>It,CAMERA:()=>uo,FRAME:()=>Mr,LANDMARKS:()=>Rr,LAYOUT:()=>Bt,LEVELS:()=>Ut,LIGHT:()=>zr,MILLS:()=>Tr,MILL_HUB_OFFSET:()=>za,MILL_SHAFT_TILT_DEG:()=>bn,POST:()=>Cr,QUALITY:()=>Er,SEED:()=>Ca,SUN:()=>vo,WIND:()=>ao,cameraForward:()=>Sr,millFrame:()=>Dr,sunDirection:()=>Do});var Mr={width:2752,height:1536,aspect:1.7916666666666667},uo={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function Sr(e=uo.yawDeg,t=uo.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var vo={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Do(e=vo.azimuthDeg,t=vo.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var ao={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Ut={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Bt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},bn=13,za=3.6,Tr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],It={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},zr={fill:.18,fillColor:[.8,.9,1]},Cr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Er={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},Ca=20261222,Rr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Dr(e){let t=e.yawDeg*Math.PI/180,o=bn*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*za,e.ground+e.hub,e.z+n[2]*za]}}var vt=oo(qt());var kn=Math.PI/180,wo=`
float kdDither() {
  return 0.04 + 0.92 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + fract(uGather));
}`;function Tn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new vt.Vector2(0,1)},uWindDir:{value:new vt.Vector2(ao.dir[0],ao.dir[1])},uWindSpeed:{value:ao.speed},uWindGust:{value:new vt.Vector3(ao.gust,ao.gustScale,ao.gustSpeed)},uSunDir:{value:new vt.Vector3(...Do())},uSunColor:{value:new vt.Color(...vo.color).multiplyScalar(vo.intensity)},uAmbient:{value:1},uFillLight:{value:new vt.Color(0,0,0)},uSkyZenith:{value:new vt.Color(...It.zenith)},uSkyMid:{value:new vt.Color(...It.mid)},uSkyHorizon:{value:new vt.Color(...It.horizon)},uGlowColor:{value:new vt.Color(...It.glow)},uGlowShape:{value:new vt.Vector2(It.glowWidthDeg*kn,Math.sin(It.glowHeightDeg*kn))},uHaze:{value:new vt.Vector2(It.hazeDensity,It.hazeHeight)},uHazeTint:{value:new vt.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function zn(e,t,o,n){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-n)*o}function Cn(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Ar=`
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
`,Lr=`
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
`,Fr=`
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
`,Mn=!1;function En(e){Mn||(Mn=!0,vt.ShaderChunk.kd_shared_pars=Ar,vt.ShaderChunk.kd_wind=Lr,vt.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,vt.ShaderChunk.kd_haze=Fr)}function oa(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,l){o&&o.call(this,a,l),Object.assign(a.uniforms,Rn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function Rn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function Dn(e,t){Object.assign(e.uniforms,Rn(t.uniforms,e.uniforms))}function ea(e){return e-Math.floor(e)}function ta(e,t){let o=ea(e*.1031),n=ea(t*.1031),a=ea(e*.1031),l=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=l,n+=l,a+=l,ea((o+n)*a)}function Sn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,l=t-n,r=a*a*(3-2*a),i=l*l*(3-2*l),s=ta(o,n),h=ta(o+1,n),c=ta(o,n+1),f=ta(o+1,n+1);return s+(h-s)*r+(c-s)*i+(s-h-c+f)*r*i}function An(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,l=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*l)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*l)/a.uWindGust.value.y,s=Sn(r,i)*.65+Sn(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function Ln(e=""){let t=Ca>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,l)=>a+(l-a)*n(),n.int=(a,l)=>Math.floor(n.range(a,l+1)),n.gauss=()=>{let a=0,l=0;for(;a===0;)a=n();for(;l===0;)l=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*l)},n.pick=a=>a[Math.floor(n()*a.length)],n}var Ao=["Birds","Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function Fn(){let e=new Map,t=new Map,o=new Set;function n(m){if(e.has(m.id))throw new Error(`Parameter defined twice: ${m.id}`);if(!Ao.includes(m.tab))throw new Error(`Unknown tab "${m.tab}" for ${m.id}`);let w={type:"range",...m};return w.default=Ea(m.default!==void 0?m.default:w.value),e.set(w.id,w),w.onChange&&i(w.id,w.onChange),w}function a(m){let w=e.get(m);if(!w)throw new Error(`Unknown parameter: ${m}`);return w.value}function l(m,w,T={}){let A=e.get(m);if(!A)return!1;if(A.type==="range"){if(w=Number(w),!Number.isFinite(w))return!1;T.unclamped||(w=Math.min(A.max,Math.max(A.min,w)))}return A.value=w,T.silent||r(m,w),!0}function r(m,w){let T=t.get(m);if(T)for(let A of T)A(w,m);for(let A of o)A(m,w)}function i(m,w){return t.has(m)||t.set(m,new Set),t.get(m).add(w),()=>t.get(m).delete(w)}function s(m){return o.add(m),()=>o.delete(m)}function h(m){let w=e.get(m);w&&w.type==="button"&&r(m,!0)}function c(m){for(let w of e.values())m&&w.tab!==m||w.type==="button"||w.type==="readout"||w.noReset||l(w.id,Ea(w.default))}function f(m=!1){let w={};for(let T of e.values())T.type==="button"||T.type==="readout"||T.noExport||m&&JSON.stringify(T.value)===JSON.stringify(T.default)||(w[T.id]=T.value);return w}function d(m){for(let w in m)e.has(w)&&l(w,m[w])}function y(m){let w=[...e.values()].filter(T=>!m||T.tab===m);return m?w.sort((T,A)=>(T.order||0)-(A.order||0)):w}function g(m,w){let T=e.get(m);T&&(T.default=Ea(w))}return{define:n,get:a,set:l,on:i,onAny:s,press:h,reset:c,exportValues:f,importValues:d,list:y,setDefault:g,has:m=>e.has(m)}}function Ea(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Pn="kinderdijk.panel.v1";function Pr(){try{return JSON.parse(localStorage.getItem(Pn))||{}}catch{return{}}}function _r(e){try{localStorage.setItem(Pn,JSON.stringify(e))}catch{}}function je(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Br(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function aa(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function Gr(e,t=[0,0,0]){let o=Math.max(e[0],e[1],e[2]),n=o-Math.min(e[0],e[1],e[2]);if(o<=0)return[t[0],t[1],0];if(n<=1e-9)return[t[0],0,o];let a=o===e[0]?(e[1]-e[2])/n%6:o===e[1]?(e[2]-e[0])/n+2:(e[0]-e[1])/n+4;return a*=60,[a<0?a+360:a,n/o,o]}function na(e,t,o){let n=a=>{let l=(a+e/60)%6;return o*(1-t*Math.max(0,Math.min(l,4-l,1)))};return[n(5),n(3),n(1)]}function _n(e,t,o={}){let n=Pr(),a=o.open??!1,l=Ao.includes(n.tab)?n.tab:Ao[0],r=new Map,i=je("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[je("span",{class:"kd-toggle-dot"}),je("span",{text:"Debug"})]),s=je("div",{class:"kd-tabs",role:"tablist"}),h=je("div",{class:"kd-body",role:"tabpanel"}),c=je("span",{class:"kd-status","aria-live":"polite"}),f=je("button",{type:"button",class:"kd-btn",text:"Reset tab"}),d=je("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=je("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),g=je("div",{class:"kd-footer"},[f,d,y,c]),m=je("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});m.hidden=!0;let w=je("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,h,m,g]);w.hidden=!0,e.append(i,w);let T=new Map;for(let p of Ao){let S=je("button",{type:"button",class:"kd-tab",role:"tab",text:p});S.addEventListener("click",()=>k(p)),T.set(p,S),s.append(S)}function A(p){a=p,w.hidden=!a,i.setAttribute("aria-expanded",String(a)),i.classList.toggle("is-open",a),a&&(v(),T.get(l).scrollIntoView({block:"nearest",inline:"center"}))}i.addEventListener("click",()=>A(!a));function k(p){l=p,n.tab=p,_r(n),v(),T.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function v(){for(let[C,D]of T)D.classList.toggle("is-active",C===l),D.setAttribute("aria-selected",String(C===l));r.clear(),h.textContent="",m.hidden=!0;let p=t.list(l).filter(C=>!C.hidden);if(!p.length){h.append(je("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let S=null;for(let C of p)C.group&&C.group!==S&&(S=C.group,h.append(je("h3",{class:"kd-group",text:S}))),h.append(x(C)),C.note&&h.append(je("p",{class:"kd-note",text:C.note}))}function x(p){let S=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let z=je("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return z.addEventListener("click",()=>t.press(p.id)),je("div",{class:"kd-row kd-row-button"},[z])}let C=je("label",{class:"kd-label",for:S,text:p.label});if(p.type==="readout"){let z=je("output",{class:"kd-readout",id:S});return r.set(p.id,()=>z.textContent=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[C,z])}if(p.type==="toggle"){let z=je("input",{type:"checkbox",id:S,class:"kd-check"});return z.addEventListener("change",()=>t.set(p.id,z.checked)),r.set(p.id,()=>z.checked=!!t.get(p.id)),r.get(p.id)(),je("div",{class:"kd-row kd-row-toggle"},[C,z])}if(p.type==="select"){let z=je("select",{id:S,class:"kd-select"});for(let b of p.options){let M=typeof b=="object"?b.value:b,R=typeof b=="object"?b.label:b;z.append(je("option",{value:M,text:R}))}return z.addEventListener("change",()=>t.set(p.id,z.value)),r.set(p.id,()=>z.value=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[C,z])}if(p.type==="color"){let z=p.scale??1,b=je("span",{class:"kd-color-chip"}),M=je("button",{type:"button",id:S,class:"kd-color","aria-expanded":"false","aria-controls":`${S}-hsb`},[b]),R=je("div",{class:"kd-hsb",id:`${S}-hsb`});R.hidden=!0;let F=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],I=[0,0,0],P=!1,B=()=>t.get(p.id).map(_=>Math.min(1,Math.max(0,_/z)));return F.forEach((_,W)=>{let q=`${S}-${_.name.toLowerCase()}`;_.input=je("input",{type:"range",id:q,class:"kd-range",min:0,max:_.max,step:_.step}),_.out=je("output",{class:"kd-value",for:q}),_.input.addEventListener("input",()=>{I[W]=parseFloat(_.input.value),P=!0,t.set(p.id,na(...I).map(U=>U*z)),P=!1}),R.append(je("label",{class:"kd-label",for:q,text:_.name}),_.input,_.out)}),M.addEventListener("click",()=>{R.hidden=!R.hidden,M.setAttribute("aria-expanded",String(!R.hidden))}),r.set(p.id,()=>{let _=B();b.style.background=aa(_),P||(I=Gr(_,I));let[W,q,U]=I;F.forEach((Y,ee)=>{P||(Y.input.value=I[ee]),Y.out.textContent=ee===0?`${Math.round(W)}${Y.unit}`:`${Math.round(I[ee]*100)}${Y.unit}`}),F[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),F[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${aa(na(W,0,U))}, ${aa(na(W,1,U))})`),F[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${aa(na(W,q,1))})`)}),r.get(p.id)(),je("div",{class:"kd-row kd-row-color"},[C,M,R])}let D=p.curve||0,E=je("input",{type:"range",id:S,class:"kd-range",...D?{min:0,max:1,step:.002}:{min:p.min,max:p.max,step:p.step??.01}}),N=je("output",{class:"kd-value",for:S}),H=p.step??.01;return E.addEventListener("input",()=>{let z=parseFloat(E.value);t.set(p.id,D?Math.round((p.min+(p.max-p.min)*z**D)/H)*H:z)}),r.set(p.id,()=>{let z=t.get(p.id);(!D||document.activeElement!==E)&&(E.value=D?((z-p.min)/(p.max-p.min))**(1/D):z),N.textContent=p.show?p.show(z):Br(z,H)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),je("div",{class:"kd-row kd-row-range"},[C,E,N])}t.onAny(p=>{let S=r.get(p);S&&S()});function L(p){c.textContent=p,clearTimeout(L.t),L.t=setTimeout(()=>c.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(l),L(`${l} reset`)}),d.addEventListener("click",()=>{t.reset(),L("All reset")}),y.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),L("Copied")}catch{m.hidden=!1,m.value=p,m.focus(),m.select(),L("Select and copy")}}),A(a),{setOpen:A,selectTab:k,refresh:v,get isOpen(){return a},get activeTab(){return l},setVisible(p){e.style.display=p?"":"none"}}}var Bn=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var nt=oo(qt());var st=oo(qt()),Hn=16;function Gn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var Ir=Array.from({length:Hn},(e,t)=>[Gn(t+1,2)-.5,Gn(t+1,3)-.5]),Nr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Vr=`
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
}`;function In(e){let t=new st.ShaderMaterial({vertexShader:Nr,fragmentShader:Vr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new st.Vector3},uHub:{value:Array.from({length:5},()=>new st.Vector2)},uTurn:{value:Array.from({length:5},()=>new st.Vector4)},uFull:{value:new st.Vector2(1,1)},uSmall:{value:new st.Vector2(1,1)},uShift:{value:new st.Vector2},uTake:{value:new st.Vector4(.2,1,0,1.25)},uUnproject:{value:new st.Matrix4},uPastVP:{value:new st.Matrix4},uEye:{value:new st.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new st.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,l=0,r=0,i=new st.Matrix4,s=new st.Matrix4,h=[];function c(f){let{x:d,y}=o.uFull.value;f.forEach((g,m)=>{if(m>=o.uHub.value.length)return;let w=g.rotation.z,T=Math.atan2(Math.sin((h[m]??w)-w),Math.cos((h[m]??w)-w));h[m]=w;let A=s.multiplyMatrices(i,g.parent.matrixWorld).elements,k=(_,W)=>{let q=A[3]*_+A[7]*W+A[15];return[((A[0]*_+A[4]*W+A[12])/q*.5+.5)*d,((A[1]*_+A[5]*W+A[13])/q*.5+.5)*y]},v=k(0,0),x=k(1,0),L=k(0,1),p=x[0]-v[0],S=L[0]-v[0],C=x[1]-v[1],D=L[1]-v[1],E=p*D-S*C||1e-9,N=Math.cos(T)-1,H=Math.sin(T),z=D/E,b=-S/E,M=-C/E,R=p/E,F=N*z-H*M,I=N*b-H*R,P=H*z+N*M,B=H*b+N*R;o.uHub.value[m].set(v[0],v[1]),o.uTurn.value[m].set(p*F+S*P,p*I+S*B,C*F+D*P,C*I+D*B)})}return{material:t,uniforms:o,setSize(f,d){this.release();let y={type:st.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:st.LinearFilter,magFilter:st.LinearFilter,generateMipmaps:!1};n=[new st.WebGLRenderTarget(f,d,y),new st.WebGLRenderTarget(f,d,y)],o.uFull.value.set(f,d)},get dither(){return r*.618034%1},restart(f=0){l=Math.min(l,f)},shift(f,d,y){let g=Ir[r%Hn];r++,o.uShift.value.set(g[0],g[1]),o.uSmall.value.set(d,y);let m=f.projectionMatrix.elements;return m[8]-=2*g[0]/d,m[9]-=2*g[1]/y,o.uShift.value},gather(f,d,y,g,m,w=null){return o.tNow.value=f,o.tDepth.value=w,o.uSky.value=w?1:0,o.uRange.value.set(y.near,y.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(l+1)>.06?1/(l+1):0,o.uTake.value.z=g&&l>0?1:0,i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),c(m),o.tBefore.value=d,o.uShiftBefore.value.z=g||l===0||!d?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(y.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,l++,n[a].texture},release(){for(let f of n)f.dispose();n=[],l=0},dispose(){this.release(),t.dispose()}}}var Wr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Or=`
precision highp float;
uniform sampler2D tSrc;
uniform float uThreshold;
uniform float uBloom; // strength of the bloom from very bright areas
uniform float uGlare; // share of all light that the lens scatters into a soft halo
varying vec2 vUv;
void main() {
  vec3 c = clamp(texture2D(tSrc, vUv).rgb, vec3(0.0), vec3(64.0));
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(uThreshold, uThreshold * 2.0, l);
  gl_FragColor = vec4(c * (k * uBloom + uGlare), 1.0);
}`,qr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Ur=`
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
}`,Kr=`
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
    vec3 most = max(c, max(max(n.rgb, s.rgb), max(e.rgb, w.rgb)));
    // The floor is black, or lower where a host's drawing holds light below zero (see veil() below).
    vec3 least = min(vec3(0.0), min(c, min(min(n.rgb, s.rgb), min(e.rgb, w.rgb))));
    // Less of it the stronger the contrast: a dark outline against the sky needs its in-between tones, and
    // sharpened as much as a faint texture it turns back into stairs.
    const vec3 toL = vec3(0.2126, 0.7152, 0.0722);
    float up = max(dot(c, toL), max(max(dot(n.rgb, toL), dot(s.rgb, toL)), max(dot(e.rgb, toL), dot(w.rgb, toL))));
    float dn = max(min(dot(c, toL), min(min(dot(n.rgb, toL), dot(s.rgb, toL)), min(dot(e.rgb, toL), dot(w.rgb, toL)))), 0.0);
    float amount = uSharp * (1.0 - 0.85 * smoothstep(0.3, 0.8, (up - dn) / max(up, 1e-4)));
    c = clamp(c + amount * (c - 0.25 * (n.rgb + s.rgb + e.rgb + w.rgb)), least, most * 1.05);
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
}`;function Nn(e,t,o={}){let n=new nt.Mesh(new nt.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new nt.Scene;a.add(n);let l=new nt.OrthographicCamera(-1,1,1,-1,0,1),r=(R,F)=>new nt.ShaderMaterial({vertexShader:Wr,fragmentShader:R,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Or,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(qr,{tSrc:{value:null},uTexel:{value:new nt.Vector2}}),h=r(Ur,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new nt.Vector2}}),c=r(Kr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uResolution:{value:new nt.Vector2(1,1)}}),f=null,d=null,y=null,g=[],m=[],w={w:0,h:0,msaa:-1,scale:1},T=null,A={w:0,h:0},k=null,v=5,x={value:.6};function L(R,F,I,P=null){if(y=null,w.w===R&&w.h===F&&w.msaa===I&&w.scale===P)return;w={w:R,h:F,msaa:I,scale:P},b(),A={w:Math.max(2,Math.round(R*(P??1))),h:Math.max(2,Math.round(F*(P??1)))},P!==null&&(k=In(S),k.setSize(R,F)),f=new nt.WebGLRenderTarget(A.w,A.h,{type:nt.HalfFloatType,samples:I,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask?new nt.DepthTexture(A.w,A.h):null}),f.texture.minFilter=nt.LinearFilter,f.texture.magFilter=nt.LinearFilter,d=k?f.clone():null,T=null;let B=Math.max(2,Math.floor(R/2)),_=Math.max(2,Math.floor(F/2));for(let W=0;W<v;W++){let q={type:nt.HalfFloatType,depthBuffer:!1,minFilter:nt.LinearFilter,magFilter:nt.LinearFilter};g.push(new nt.WebGLRenderTarget(B,_,q)),W<v-1&&m.push(new nt.WebGLRenderTarget(B,_,q)),B=Math.max(2,Math.floor(B/2)),_=Math.max(2,Math.floor(_/2))}c.uniforms.uResolution.value.set(R,F)}function p(R){if(k){A.w=Math.max(2,Math.round(f.width*R)),A.h=Math.max(2,Math.round(f.height*R));for(let F of[f,d])F.viewport.set(0,0,A.w,A.h),F.scissor.set(0,0,A.w,A.h),F.scissorTest=R<1;T=null}}function S(R,F){n.material=R,e.setRenderTarget(F),e.render(a,l)}function C(R,F,I={}){let P=c.uniforms;P.uExposure.value=t.get("light.exposure"),P.uContrast.value=t.get("light.contrast"),P.uSaturation.value=t.get("light.saturation"),P.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,P.uVignette.value=t.get("light.vignette"),P.uGrain.value=t.get("light.grain"),P.uGrainColor.value=t.get("light.grainColor"),P.uSeed.value=I.grainSeed??0;let B=t.get("light.glare"),_=I.bloom!==!1&&(t.get("light.bloom")>0||B>0);P.uGlare.value=_?B:0,P.uHalo.value=_?1:0,P.uSoft.value=t.get("light.softness")*w.w/2752,P.uSharp.value=k?x.value:0,P.uSmooth.value=t.get("light.smoothing")*w.w/2752,k&&I.restart!==void 0&&k.restart(I.restart),k&&([f,d]=[d,f],k.shift(F,A.w,A.h),I.gathering.value=1+k.dither),e.setRenderTarget(f),e.clear(),e.render(R,F);let W=f.texture;if(k&&(F.updateProjectionMatrix(),I.gathering.value=0,W=k.gather(f.texture,T,F,I.moved,I.rotors||[],f.depthTexture),T=f.texture),I.hold){D={picture:W,opts:I,bloomOn:_,glare:B},e.setRenderTarget(null);return}z(W,I,_,B,k&&f.depthTexture?1:0,0)}let D=null;function E(R){if(!D)return!1;let F=D;return D=null,z(R||F.picture,F.opts,F.bloomOn,F.glare,R?0:k&&f.depthTexture?1:0),!0}function N(R,F,I,P){if(I&&F.keepBloom&&y)return y;if(I){i.uniforms.tSrc.value=R,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=P,S(i,g[0]);for(let _=1;_<v;_++)s.uniforms.tSrc.value=g[_-1].texture,s.uniforms.uTexel.value.set(.5/g[_-1].width,.5/g[_-1].height),S(s,g[_]);let B=g[v-1];for(let _=v-2;_>=0;_--)h.uniforms.tSrc.value=B.texture,h.uniforms.tAdd.value=g[_].texture,h.uniforms.uTexel.value.set(1/B.width,1/B.height),S(h,m[_]),B=m[_];return y=B.texture,y}return y=null,g[0].texture}function H(){if(!D||!D.bloomOn)return null;let R=y||N(D.picture,D.opts,D.bloomOn,D.glare);return e.setRenderTarget(null),{texture:R,keep:1-D.glare*2.3}}function z(R,F,I,P,B){let _=c.uniforms;_.tBloom.value=N(R,F,I,P),_.tScene.value=R,_.uSky.value=B,S(c,F.output??null),e.setRenderTarget(null)}function b(){for(let R of[f,d])R&&(R.depthTexture&&R.depthTexture.dispose(),R.dispose());d=null,k&&k.dispose(),k=null;for(let R of g)R.dispose();for(let R of m)R.dispose();g=[],m=[]}return{sharp:x,passes:()=>[{root:a,camera:l,mesh:n,materials:[i,s,h,c,...k?[k.material]:[]]}],setSize:L,setShare:p,render:C,finish:E,veil:H,get held(){return D},dispose:b,get temporal(){return k},get small(){return A},get sceneTarget(){return f},get bloomTexture(){return y}}}var Ra=[.4,.52,1.75],jr=8,Vn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Da(e,t,o,n){let a=Ra.length,l=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let h=a;r[2]>=jr&&r[1]-r[0]<Math.PI&&(r[0]>0?h=a+Ra.filter(c=>r[0]>=c).length:r[1]<0&&(h=a-Ra.filter(c=>-r[1]>=c).length)),l[h].push(s)}for(let s of[-1,1])for(let h=a;h>=1;h--){let c=a+s*h;if(l[c].length&&l[c].length*o<n){for(let f of l[c])l[c-s].push(f);l[c]=[]}}let i=[a];for(let s=1;s<=a;s++)i.push(a-s,a+s);return i.filter(s=>l[s].length).map(s=>Uint32Array.from(l[s]).sort())}var sa=(e,t,o)=>[Vn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Aa(e,t,o,n){let a=0,l=0;if(t((T,A)=>{let k=Math.hypot(T-e.x,A-e.z)||1;a+=(T-e.x)/k,l+=(A-e.z)/k}),Math.hypot(a,l)<1e-6)return null;let r=Math.atan2(a,l),i=1/0,s=-1/0,h=1/0,c=0,f=!1;if(t((T,A,k=0)=>{let v=Math.hypot(T-e.x,A-e.z);if(v<=k*1.05+.5){f=!0;return}let x=Vn(Math.atan2(T-e.x,A-e.z)-r),L=Math.asin(k/v);i=Math.min(i,x-L),s=Math.max(s,x+L),h=Math.min(h,v-k),c=Math.max(c,v+k)}),f||!(s-i<2))return null;let d=(s-i)/2,y=r+(i+s)/2,g=c/Math.cos(d),m=new Float32Array(24),w=0;for(let[T,A]of[[h,y-d],[h,y+d],[g,y-d],[g,y+d]])for(let k of[o,n])m[w++]=e.x+Math.sin(A)*T,m[w++]=k,m[w++]=e.z+Math.cos(A)*T;return m}function Wn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),l=(r,i)=>{r.frustumCulled=!1;let s={mesh:r,block:i,inside:!0};return t.push(s),s};return{pieces:t,add:l,addSet(r,i){r.frustumCulled=!1;let s=i.map(h=>l(h.mesh,h.block));return o.push({whole:r,members:s}),s},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let h=i[s*4],c=i[s*4+1],f=i[s*4+2],d=i[s*4+3];a[s]=d+h,a[4+s]=d-h,a[8+s]=d+c,a[12+s]=d-c,a[16+s]=d+f}for(let s of t){let h=s.block,c=!0;if(h)for(let f=0;f<20&&c;f+=4){let d=!1;for(let y=0;y<24&&!d;y+=3)d=a[f]*h[y]+a[f+1]*h[y+1]+a[f+2]*h[y+2]+a[f+3]>0;c=d}s.inside=c,s.mesh.visible=c&&s.mesh.userData.on!==!1}for(let{whole:s,members:h}of o){let c=h.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=c&&s.userData.on!==!1,c)for(let f of h)f.mesh.visible=!1}}}}function Lo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function On(e,t,o,n,{grow:a=r=>r,reach:l=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,s=(i?i.length:r.count)/3,h=d=>i?i[d]:d;return Da(s,(d,y)=>{y[0]=1/0,y[1]=-1/0,y[2]=1/0;for(let g=0;g<3;g++){let m=h(d*3+g),[w,T]=sa(o,r.getX(m),r.getZ(m));y[0]=Math.min(y[0],w-l/Math.max(T,1)),y[1]=Math.max(y[1],w+l/Math.max(T,1)),y[2]=Math.min(y[2],T-l)}},1,n).map(d=>{let y=new e.BufferGeometry;for(let v in t.attributes)y.setAttribute(v,t.attributes[v]);let g=new Uint32Array(d.length*3);for(let v=0;v<d.length;v++)for(let x=0;x<3;x++)g[v*3+x]=h(d[v]*3+x);y.setIndex(new e.BufferAttribute(g,1));let m=1/0,w=-1/0,T=new e.Box3,A=new e.Vector3;for(let v=0;v<g.length;v++)T.expandByPoint(A.fromBufferAttribute(r,g[v])),m=Math.min(m,A.y,a(A.y)),w=Math.max(w,A.y,a(A.y));y.boundingSphere=T.getBoundingSphere(new e.Sphere);let k=Aa(o,v=>{for(let x=0;x<g.length;x++)v(r.getX(g[x]),r.getZ(g[x]),l)},m-l,w+l);return{geometry:y,block:k}})}function qn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,l=(a?a.length:n.count)/3,r=s=>a?a[s]:s,i=[[],[]];for(let s=0;s<l;s++){let h=r(s*3),c=r(s*3+1),f=r(s*3+2),d=o(n.getX(h),n.getY(h),n.getZ(h),n.getX(c),n.getY(c),n.getZ(c),n.getX(f),n.getY(f),n.getZ(f));i[d?0:1].push(h,c,f)}return i.map(s=>{if(!s.length)return null;let h=new e.BufferGeometry;for(let c in t.attributes)h.setAttribute(c,t.attributes[c]);return h.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),h})}function Un(e){return e-Math.floor(e)}function ra(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),n=e+o;return Un((n+(t+o))*n)}var ia=e=>Un(e*.1031);function Kn(){let e=NaN,t=NaN,o=0,n=0,a=0,l=0;return(r,i)=>{let s=Math.floor(r),h=Math.floor(i);if(s!==e||h!==t){let g=ia(s),m=ia(s+1),w=ia(h),T=ia(h+1);o=ra(g,w),n=ra(m,w),a=ra(g,T),l=ra(m,T),e=s,t=h}let c=r-s,f=i-h,d=c*c*(3-2*c),y=f*f*(3-2*f);return o+(n-o)*d+(a-o)*y+(o-n-a+l)*d*y}}var jn=Kn(),[$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,ni,si,ri,ii,li,ci,ui,hi,di,fi,pi,mi,gi,vi]=Array.from({length:24},Kn);function Ie(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var la=9e3,Rt=(()=>{let e=Bt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-la],e[e.length-1]=[-la,e[e.length-1][1]],e.push([-la,-la]),Float64Array.from(e.flatMap(([t,o],n)=>{let[a,l]=e[(n||e.length)-1];return[a,l,t,o,t-a,o-l]}))})(),Fo=Array.from({length:Rt.length/6},(e,t)=>t*6);function $n(e,t,o){let n=Rt[e+4],a=Rt[e+5],l=t-Rt[e],r=o-Rt[e+1],i=Math.min(1,Math.max(0,(l*n+r*a)/(n*n+a*a))),s=l-n*i,h=r-a*i;return s*s+h*h}var xo=8,Kt=128,La=new Array(Kt*Kt).fill(null);function wi(e,t){let o=(e-Kt/2+.5)*xo,n=(t-Kt/2+.5)*xo,a=xo*Math.SQRT1_2+.01,l=Fo.map(s=>Math.sqrt($n(s,o,n))),r=Math.min(...l)+2*a,i=xo/2+.01;return{near:Fo.filter((s,h)=>l[h]<=r),cross:Fo.filter(s=>Math.min(Rt[s+1],Rt[s+3])<=n+i&&Math.max(Rt[s+1],Rt[s+3])>=n-i)}}function Yn(e,t){var h;let o=Math.floor(e/xo)+Kt/2,n=Math.floor(t/xo)+Kt/2,a=Fo,l=Fo;if(o>=0&&o<Kt&&n>=0&&n<Kt){let c=La[h=n*Kt+o]||(La[h]=wi(o,n));a=c.near,l=c.cross}let r=1/0;for(let c=0;c<a.length;c++)r=Math.min(r,$n(a[c],e,t));let i=!1;for(let c=0;c<l.length;c++){let f=l[c],d=Rt[f+1],y=Rt[f+3];d>t!=y>t&&e<Rt[f+4]*(t-d)/(y-d)+Rt[f]&&(i=!i)}let s=Math.sqrt(r);return i?s:-s}function Po(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ie(0,1.2,n)+(-Ut.waterBed-.3)*Ie(2.5,7.5,n))}function yi(e,t){return(Jr(e*.2+51,t*.2+23)-.5)*4.6+(ei(e*.75+9,t*.75+64)-.5)*1.5+(ti(e*2.6+19,t*2.6+37)-.5)*.45}function Pa(e,t){return Xn(e,t,ca(e,t))}function Xn(e,t,o){let n=Yn(e,t)+o*.4;return Math.abs(n)>12?n:n+yi(e,t)*(1-Ie(6,12,Math.abs(n)))}function ca(e,t){let o=Ie(-9,-6,e)*(1-Ie(0,2,e));return(o>0?o*((oi(t*.075+2.6,13.4)-.5)*3.2+(ai(t*.21+40.2,5.1)-.5)*1.4):0)+(ni(e*.11+3.1,t*.11+7.7)-.5)*1.6+(si(e*.42+31,t*.42+17)-.5)*.5}var yo={z:NaN,near:0,far:0};function xi(e){if(e===yo.z)return yo;yo.z=e;let t=Bt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ie(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=l=>t[o-1][l]+(t[o][l]-t[o-1][l])*n;return yo.near=a(1)+($r(e*.17+4,21)-.5)*.5+(Yr(e*.6,27)-.5)*.4+(Xr(e*1.7,29)-.5)*.25,yo.far=a(2)+(Zr(e*.13+9,35)-.5)*.7+(Qr(e*.5,39)-.5)*.4,yo}function bi(e,t){return ri(e*.42+3,t*.27)*.75+ii(e*.95+11,t*.6+8)*.25}function ki(e,t,o,n){let a=Bt.dike,l=a.xWater+n*.35;if(e<=l)return Po(e-l,Ut.dikeTop);if(e>=o)return Po(o-e,Ut.dikeTop);let r=l+2.1+(li(t*.11+17,44)-.5)*.9,i=Ut.dikeTop,s;e<r?s=i*Ie(l-.3,r,e)-.06*(1-Ie(l,l+.5,e)):e<=a.xCrestR?s=i:s=Math.max(i*(1-Ie(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ie(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ie(2.4,3.3,e)*(1-Ie(3.7,5.2,e))*(.05+.17*ci(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ie(.45,.8,ui(e*1.1+31,t*.45+77))*Ie(o-1.6,o-.9,e)*(1-Ie(o-.6,o,e)));let h=(a.xCrestL+a.xCrestR)/2,c=(a.xCrestR-a.xCrestL)/2;s+=.14*Math.max(0,1-((e-h)/c)**2)*Ie(.8,1,s/i),s-=.18*(1-Ie(-1.5,.5,e))*Ie(.35,.8,s);let f=Zn(t),d=Math.abs(e-f.center)-f.half,y=(bi(e,t)-.5)*.32*(1-.6*Ie(3.5,5,e)),g=.05*Ie(0,.2,d)*(1-Ie(.35,.8,d));return s+=Ie(.2,.7,s)*(Ie(.2,1.1,d)*(y-.04)-g)-.03*ua(e,t),s}function Zn(e){return{center:Bt.path.xCenter-.18*Ie(24,42,-e)-.14*Ie(42,60,-e)-.25*Ie(75,145,-e),half:Bt.path.width*(.5-.09*Ie(24,40,-e))}}function Fa(e,t,o){return 1-Ie(.35*o,o,Math.abs(-e-t))}function ua(e,t){let o=Zn(t),n=e-o.center,a=(hi(e*.4+3,t*.21)-.5)*.16+(di(e*1.9+7,t*.4)-.5)*.18+(fi(e*3.7+2,t*.8+31)-.5)*.16,l=1-Ie(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*Fa(t,16.5,2.6),.6*Fa(t,26,3),Fa(t,35,4)),i=Ie(38,46,-t)*Ie(.3,.55,pi(t*.3+12,71))*.6,s=Math.max(r,i),h=1-Ie(.08,.26,Math.abs(n-.1)+a);return l*(1-h*s)*(1-Ie(140,165,-t))}function ha(e,t){let o=ca(e,t),n=Xn(e,t,o),a=Po(n,Ut.leftBank);n>0&&n<3.5&&(a+=.36*Ie(.35,.85,mi(e*.7+81,t*.7+12))*Ie(0,.45,n)*(1-Ie(1.2,3.5,n))),a=Math.max(a,Po(Math.min(t-Bt.basinSouthShoreZ,Bt.dike.xWater-e)+o*.6,Ut.leftBank));let{near:l,far:r}=xi(t),i=e-r,s=Po(i,Ut.field,1.1+4.9*Ie(98,116,-t));i>0&&i<6&&(s+=(.03+.13*gi(t*.21+15,57))*Ie(0,.7,i)*(1-Ie(1.2,6,i))*Ie(-112,-96,t)),a=Math.max(a,s);let h=ki(e,t,l,o),c=h>a;return a=Math.max(a,h),a>.15&&!c&&(a+=(vi(e*.06+5,t*.06+9)-.5)*.12*Ie(.15,.4,a)),a}function _a(e,t){if(ha(e,t)<=0)return"water";let n=Bt.dike;return e>n.xWater-1&&e<n.xDitch+1?ua(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Bt.ditchRight.xFar-1?"field":Pa(e,t)>0?"millLand":"southShore"}function Qn(e,t){return e>22||Yn(e,t)>9.5}var da=3,fa={side:2.2,up:.5},Mi=.05;function Jn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-fa.up,o,o+fa.up],l=new Map,r=[[0,0]];for(let h=0;h<8;h++)r.push([Math.cos(h*Math.PI/4)*da,Math.sin(h*Math.PI/4)*da],[Math.cos(h*Math.PI/4)*da*.5,Math.sin(h*Math.PI/4)*da*.5]);let i=(h,c)=>{let f=Math.round(h),d=Math.round(c),y=(f+32768)*65536+(d+32768),g=l.get(y);return g===void 0&&(g=!Qn(f,d)&&r.some(([m,w])=>e.groundHeight(f+m,d+w)<Mi),l.set(y,g)),g},s={lean:!0,point(h,c,f){let d=Math.max(c,0);for(let y of a){let g=y/(y+d);if(i(t+(h-t)*g,n+(f-n)*g))return!0}return!1},update(h,c){let f=h.position;return s.lean=c&&Math.hypot(f.x-t,f.z-n)<=fa.side&&Math.abs(f.y-o)<=fa.up,s.lean}};return s}var Ue=oo(qt());var Si=2800,es=6,ts=3,no=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(([e,t])=>[e/16*1.4,t/16*1.4]),Ba=ts*no.length,Ga=3;function os(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,l=null,r=null,i=null,s={w:0,h:0},h=0,c=0,f=!1,d=-1,y=new Ue.PerspectiveCamera,g={tColor:{value:null},tDepth:{value:null},uFine:{value:new Ue.Vector3},uShift:{value:null},uSmall:{value:null},uGather:e.uniforms.uGather},m=new Ue.ShaderMaterial({name:"still parts",uniforms:g,vertexShader:`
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
uniform float uGather;
${wo}
void main() {
  vec2 at = (gl_FragCoord.xy - uShift) / uSmall * uFine.xy;
  ivec2 p = clamp(ivec2(floor(at)), ivec2(0), ivec2(uFine.xy) - 1);
  if (float(p.y) >= uFine.z) discard;
  vec4 c = texelFetch(tColor, p, 0);
  if (c.a <= kdDither()) discard; // the sky, or this frame's turn for what is behind an edge
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
  gl_FragColor = vec4(c.rgb / c.a, 1.0);
}`,toneMapped:!1}),w=new Ue.Mesh(new Ue.PlaneGeometry(2,2),m);w.name="still parts",w.frustumCulled=!1,w.renderOrder=10,w.layers.set(n.MAIN_ONLY),w.visible=!1,t.add(w);let T=new Ue.ShaderMaterial({name:"still parts, painting",uniforms:{tColor:{value:null},tDepth:{value:null},uFrom:{value:0},uShare:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform float uFrom; // the column of the target the strip starts at
uniform float uShare;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) - ivec2(int(uFrom), 0);
  gl_FragColor = texelFetch(tColor, p, 0) * uShare;
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
}`,toneMapped:!1,transparent:!0,blending:Ue.CustomBlending,blendEquation:Ue.AddEquation,blendSrc:Ue.OneFactor,blendDst:Ue.OneFactor,depthFunc:Ue.AlwaysDepth,depthWrite:!1}),A=T.clone();A.name="still parts, depth",A.uniforms=T.uniforms,A.colorWrite=!1,A.depthFunc=Ue.LessDepth,A.depthWrite=!0;let k=new Ue.Mesh(w.geometry,T);k.frustumCulled=!1;let v=new Ue.Scene;v.add(k);let x=new Ue.Camera;o.domElement.addEventListener("webglcontextrestored",()=>h=0);function L(){a=[],e.modules.terrain?.group?.traverse(b=>b.isMesh&&a.push(b));let z=new Set;for(let b of e.modules.windmills?.rotors||[])b.traverse(M=>z.add(M));e.modules.windmills?.group?.traverse(b=>b.isMesh&&!z.has(b)&&!b.material.transparent&&a.push(b));for(let b of[e.sunLight,e.fillLight])b.layers.enable(Ga)}let p=new Ue.Vector3;function S(z){let b=0;z.getWorldDirection(p),p.y=0,p.normalize().multiplyScalar(5e3).add(z.position),p.y=0,b=p.project(z).y*.5+.6;for(let M of e.CONFIG.MILLS)p.set(M.x,M.ground*1.8+M.hub+7,M.z),p.clone().applyMatrix4(z.matrixWorldInverse).z<0&&(b=Math.max(b,p.project(z).y*.5+.5));return Math.min(1,Math.max(.05,b))}let C=(z,b)=>new Ue.WebGLRenderTarget(z,b,{type:Ue.HalfFloatType,depthTexture:new Ue.DepthTexture(z,b),minFilter:Ue.NearestFilter,magFilter:Ue.NearestFilter,generateMipmaps:!1});function D(z){let b=Math.min(1,Si/e.size.width),M=Math.round(e.size.width*b),R=Math.round(e.size.height*b),F=Math.min(R,Math.ceil(S(z)*R/32)*32);if(!l||l.width!==M||l.height!==F||s.h!==R){E(),l=C(M,F),l.scissorTest=!0;let I=Math.ceil(M/ts);r=C(I,F),i=C(I,F),s={w:M,h:R},g.tColor.value=l.texture,g.tDepth.value=l.depthTexture,g.uFine.value.set(M,R,F)}}function E(){for(let z of[l,r,i])z&&(z.depthTexture.dispose(),z.dispose());l=r=i=null,f=!1}function N(z,b,M,R){T.uniforms.tColor.value=z.texture,T.uniforms.tDepth.value=z.depthTexture,T.uniforms.uFrom.value=M,T.uniforms.uShare.value=R,o.setRenderTarget(b);for(let F of[T,A])k.material=F,o.render(v,x)}function H(z,b){let M=b%no.length,R=Math.floor(b/no.length)*r.width;y.copy(z,!1),y.layers.set(Ga),y.setViewOffset(s.w,s.h,R+no[M][0],s.h-l.height+no[M][1],r.width,r.height),y.updateMatrixWorld(!0);for(let P of a)P.layers.enable(Ga);let F=o.autoClear,I=o.getClearAlpha();o.autoClear=!1,o.setClearAlpha(0),o.setRenderTarget(r),o.clear(!0,!0,!1),e.uniforms.uGather.value=1+(M+.5)/no.length,o.render(t,y),e.uniforms.uGather.value=0,M===0&&(o.setRenderTarget(i),o.clear(!0,!0,!1)),N(r,i,0,1/no.length),M===no.length-1&&(l.scissor.set(R,0,Math.min(r.width,l.width-R),l.height),o.setRenderTarget(l),o.clear(!0,!0,!1),N(i,l,R,1)),o.setRenderTarget(null),o.setClearAlpha(I),o.autoClear=F}return{before(z,b,M){if(!b||!e.quality.still||e.isShot)return l&&E(),h=0,null;if(a||L(),h=M?h+1:0,h<es)return f=!1,c=0,null;if(h===es&&D(z),c>=Ba&&d!==e.envEpoch&&(c=0),c<Ba&&(c===0&&(d=e.envEpoch),H(z,c++),c===Ba&&(f=!0)),!f)return null;g.uShift.value=b.uniforms.uShift.value,g.uSmall.value=b.uniforms.uSmall.value;let R=a.filter(F=>F.visible);for(let F of R)F.visible=!1;return w.visible=!0,()=>{for(let F of R)F.visible=!0;w.visible=!1}},get active(){return f},get target(){return l}}}var as=`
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
`;var Ti=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,zi=`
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
}`;function ns(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:Ti,fragmentShader:zi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});l.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,l);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(s){l.uniforms.tFlock.value=s||null,i.visible=!!s},update(s){i.visible&&(l.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),l.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),l.dispose()}}}var Na={};co(Na,{create:()=>Gi});function Ci(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,l=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(l),o[n*3+1]=r*Math.sin(l),o[n*3+2]=a}return o}function Ha(e,t,o,n,a){let l=Ci(o,a),r=o/t,i=new Float32Array(t),s=new Int32Array(t),h=new Float32Array(t);for(let f=0;f<t;f++){let d=(f+.5)*r,y=Math.floor(d),g=d-y;s[f]=y%o,h[f]=g,i[f]=g*g*g*(g*(g*6-15)+10)}let c=0;for(let f=0;f<t;f++){let d=s[f],y=(d+1)%o,g=h[f],m=i[f];for(let w=0;w<t;w++){let T=s[w],A=(T+1)%o,k=h[w],v=i[w],x=(d*o+T)*o,L=(d*o+A)*o,p=(y*o+T)*o,S=(y*o+A)*o;for(let C=0;C<t;C++,c++){let D=s[C],E=(D+1)%o,N=h[C],H=i[C],z;z=(x+D)*3;let b=l[z]*N+l[z+1]*k+l[z+2]*g;z=(x+E)*3;let M=l[z]*(N-1)+l[z+1]*k+l[z+2]*g;z=(L+D)*3;let R=l[z]*N+l[z+1]*(k-1)+l[z+2]*g;z=(L+E)*3;let F=l[z]*(N-1)+l[z+1]*(k-1)+l[z+2]*g;z=(p+D)*3;let I=l[z]*N+l[z+1]*k+l[z+2]*(g-1);z=(p+E)*3;let P=l[z]*(N-1)+l[z+1]*k+l[z+2]*(g-1);z=(S+D)*3;let B=l[z]*N+l[z+1]*(k-1)+l[z+2]*(g-1);z=(S+E)*3;let _=l[z]*(N-1)+l[z+1]*(k-1)+l[z+2]*(g-1),W=b+(M-b)*H,q=R+(F-R)*H,U=I+(P-I)*H,Y=B+(_-B)*H,ee=W+(q-W)*v,re=U+(Y-U)*v;e[c]+=(ee+(re-ee)*m)*n*1.55}}}}var Ei=e=>e<0?0:e>1?1:e;function Ri(e,t,o){let n=o.length,a=0,l=0;for(let s=0;s<n;s++)a+=o[s],l+=o[s]*o[s];let r=a/n,i=.15/Math.sqrt(l/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Ei(.5+(o[s]-r)*i)*255)}function ss(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),l=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,s,h]=l[r];Ha(a,t,i,.5,e),Ha(a,t,s,.3,e),Ha(a,t,h,.2,e),Ri(n,r,a)}return{data:n,size:t}}var Ia=`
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
`;var rs=8,Di=32,Ai=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,is=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,cs=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Li=`
#include <kd_shared_pars>
${Ia}
${cs}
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
}`,Fi=`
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
}`,Pi=`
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
}`,_i=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Pi}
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
}`,Bi=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Ia:""}
${cs}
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
}`;function ls(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Gi(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:l}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,h=()=>{e.envDirty=!0},c=K=>l.define({tab:"Sky",group:"Clouds",...K});c({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:K=>(i.uCloudA.value.z=(K-.5)*2,h())}),c({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:K=>(i.uCloudA.value.w=s*K,h())}),c({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:K=>(i.uCloudB.value.x=1/K,h())}),c({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:K=>i.uCloudB.value.y=K}),c({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:K=>(i.uCloudB.value.z=K,h())}),c({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:K=>(i.uCloudA.value.x=K/1e3,h())}),c({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:K=>(i.uCloudA.value.y=K/1e3,h())}),c({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:K=>(i.uCloudG.value.x=1+5*K,i.uCloudG.value.y=1+Math.min(1,K/.15),h())}),c({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:K=>(i.uCloudG.value.z=K,h())}),c({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:K=>(i.uCloudG.value.w=K,h())}),c({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:K=>(i.uCloudC.value.w=K,h())}),c({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),c({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),c({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=K=>l.define({tab:"Quality",order:20,group:"Clouds",...K});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:K=>e.leveling()||(e.quality.cloudSteps=K)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:K=>e.leveling()||(e.quality.cloudScale=K,z())});let d={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:d[e.quality.cloudCell]||d[2],options:Object.values(d),onChange:K=>e.leveling()||(e.quality.cloudCell=K===d[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:K=>e.leveling()||(e.quality.cloudEvery=K)}),c({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:K=>(i.uCloudE.value.x=K,h())}),c({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:K=>(i.uCloudD.value.w=K,h())}),c({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:K=>(i.uCloudE.value.y=K,h())}),c({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:K=>(i.uCloudE.value.z=K,h())}),c({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:K=>(i.uCloudE.value.w=K,h())}),l.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:K=>(i.uCloudB.value.w=K,h())});let y=null;if(r){let K=ss(e.rng("cloud-noise"),64);y=new t.Data3DTexture(K.data,K.size,K.size,K.size),y.format=t.RGBAFormat,y.type=t.UnsignedByteType,y.minFilter=y.magFilter=t.LinearFilter,y.wrapS=y.wrapT=y.wrapR=t.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,i.tCloudNoise.value=y}let g=new t.PlaneGeometry(2,2),m=new t.Mesh(g,null);m.frustumCulled=!1;let w=new t.Scene;w.add(m);let T=new t.OrthographicCamera(-1,1,1,-1,0,1),A=(K,ke)=>new t.ShaderMaterial({vertexShader:Ai,fragmentShader:K,uniforms:ke,depthTest:!1,depthWrite:!1}),k={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},v=null,x=null;r&&(v=A(Li,{...a,...i,...k,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),x=A(Fi,{...k,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let L={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,S=0,C=null,D=null,E=[null,null],N=0,H=!1;function z(){let K=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),ke=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(K===p&&ke===S)){p=K,S=ke;for(let G of[C,D,E[0],E[1]])G&&G.dispose();C=null,D=null,E=[new t.WebGLRenderTarget(K,ke,L),new t.WebGLRenderTarget(K,ke,L)];for(let G of E)G.texture.wrapS=G.texture.wrapT=t.ClampToEdgeWrapping;H=!1,k.uBufRes.value.set(K,ke),b.uniforms.uCloudTex.value.set(K,ke,0)}}let b=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:is,fragmentShader:_i,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),M=new t.Mesh(g,b);M.frustumCulled=!1,M.renderOrder=1e3,M.name="sky",o.add(M);let R=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:is,fragmentShader:Bi(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),F=new t.Scene,I=new t.Mesh(g,R);I.frustumCulled=!1,F.add(I);let P=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),B=new t.CubeCamera(.1,10,P),_=new t.PMREMGenerator(n),W=null,q=new t.CubeTexture;q.isPMREMTexture=!0,q.mipmaps=[256,128,64,32,16,8].map(K=>({width:K,height:K})),o.environment=q;let U=-10,Y=null;function ee(){let K=e.pass;e.pass="environment",B.update(n,F),e.pass=K,W=_.fromCubemap(P.texture,W),o.environment=W.texture,e.envDirty=!1,e.envEpoch++,Y=a.uTime.value}let re=Math.PI/180,oe=new t.Matrix4,be=new t.Matrix4,He=new t.Matrix4,pe=new t.Matrix4,Te=new t.Vector3,ze=-1,Ne=null,Ye=0,Fe=0,Ve=0,me={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let K=0;K<16;K++){let[ke,G]=me[2][K%4],[Z,Me]=me[2][K>>2];me[4].push([2*ke+Z,2*G+Me])}function ie(K){let ke=a.uWindDir.value,G=a.uWindSpeed.value/3*K/1e3,Z=l.get("clouds.drift")*G,Me=l.get("clouds.lowDrift")*G;i.uCloudC.value.x=ke.x*Z,i.uCloudC.value.y=ke.y*Z,i.uCloudF.value.x=ke.x*Me,i.uCloudF.value.y=ke.y*Me,i.uCloudC.value.z=K*.001*l.get("clouds.evolve");let Be=a.uSunDir.value,We=Math.hypot(Be.x,Be.z)||1;i.uCloudD.value.x=Be.x/We,i.uCloudD.value.y=Be.z/We,i.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Ce(K){let ke=K.matrixWorld.elements;k.uCamBasis.value.set(ke[0],ke[4],ke[8],ke[1],ke[5],ke[9],ke[2],ke[6],ke[10]);let G=K.projectionMatrix.elements;k.uProjInv.value.set(1/G[0],1/G[5],G[8],G[9]),v.uniforms.uCamPosKm.value.setFromMatrixPosition(K.matrixWorld).multiplyScalar(.001)}function Ke(K,ke){m.material=K,n.setRenderTarget(ke),n.render(w,T)}function at(K,ke,G,Z,Me){let Be;if(K===1)C||(C=new t.WebGLRenderTarget(p,S,L)),Be=C;else{let Je=Math.ceil(p/K);D&&D.width!==Je&&(D.dispose(),D=null),D||(D=new t.WebGLRenderTarget(Je,Math.ceil(S/K),L)),Be=D}let We=K===1?[0,0]:me[K][ke%(K*K)],ft=ls(ke%64+1,2),Qe=ls(ke%64+1,3);v.uniforms.uPixel.value.set(K,We[0]+ft,We[1]+Qe),v.uniforms.uSeq.value=ke*.61803398875%1,v.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ke(v,Be);let ct=E[N],pt=E[1-N],ht=x.uniforms;ht.tMarch.value=Be.texture,ht.tHistory.value=ct.texture,ht.uMarchRes.value.set(Be.width,Be.height),ht.uPixel.value.set(K,We[0],We[1]),ht.uBlend.value.set(G,Z,Me?1:0),ht.uPrevVP.value.copy(be),Ke(x,pt),N=1-N,H=!0,b.uniforms.tClouds.value=pt.texture,b.uniforms.uCloudTex.value.z=1}function lt(){let K=e.camera,ke=a.uTime.value;z(),ie(ke);let G=Math.round(e.quality.cloudEvery||1);if(G>1&&!e.isShot&&H&&e.accumEpoch===ze&&Ne!==null&&ke!==Ne&&e.frame%G!==G-1)return;Ce(K),oe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),b.uniforms.uMainVP.value.copy(oe);let Z=e.accumEpoch!==ze||!H,Me=!He.equals(K.matrixWorld)||!pe.equals(K.projectionMatrix)||ke!==Ne,Be=Ne===null?0:ke-Ne,We=l.get("clouds.drift")*(a.uWindSpeed.value/3)*Be/1e3;x.uniforms.uTravel.value.set(a.uWindDir.value.x*We,a.uWindDir.value.y*We,i.uCloudA.value.x+.72*i.uCloudA.value.y),ze=e.accumEpoch,Ne=ke,He.copy(K.matrixWorld),pe.copy(K.projectionMatrix);let ft=n.getRenderTarget();if(e.isShot){if(Z||Me){for(let Qe=0;Qe<rs;Qe++)at(1,Qe,1/(Qe+1),1,!0);Ye=rs}}else if(!Z&&!Me)Ye<Di&&(at(1,Ye,1/(Ye+5),1,!0),Ye++);else{(Z||Math.abs(Be)>.5)&&(Fe=0);let Qe=[1,.5,.34,.25,.12,.06][Fe]??0,ct=e.quality.cloudCell===4?4:2,pt=Math.max(ct===4?.2:.1,1/(1+Math.floor(Fe/(ct*ct))));at(ct,Ve,pt,H?Qe:1,!1),Ve++,Fe++,Ye=0}be.copy(oe),n.setRenderTarget(ft)}e.passes?.push({root:w,camera:T,mesh:m,materials:r?[v,x]:[]},{root:F,camera:B.children[0],mesh:I,materials:[R]},{compile:()=>_.compileCubemapShader()}),z();for(let K of l.list())K.id.startsWith("clouds.")&&K.onChange&&K.onChange(K.value);return{framesToConverge:1,update(){},prerender(){r?lt():ie(a.uTime.value);let K=performance.now()/1e3,ke=a.uTime.value;if((Y===null||(e.isShot?ke!==Y:Math.abs(ke-Y)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||K-U>.4)){U=K;let G=n.getRenderTarget();ee(),n.setRenderTarget(G)}},resize(){z()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",d[e.quality.cloudCell]||d[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),z()},dispose(){o.remove(M),(o.environment===q||o.environment===W?.texture)&&(o.environment=null),g.dispose(),b.dispose(),R.dispose(),v&&v.dispose(),x&&x.dispose(),y&&y.dispose();for(let K of[C,D,E[0],E[1],W])K&&K.dispose();P.dispose(),_.dispose()}}}var qa={};co(qa,{create:()=>Xi});function pa(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),n=new Float64Array(t),a=0,l=i=>{let s=i%4294967296,h=Math.imul(s^Math.imul((i-s)/4294967296,2654435761),2246822507);h^=h>>>15;let c=Math.imul(h,3266489909)>>>7&t-1;for(;o[c]!==i&&o[c]!==-1;)c=c+1&t-1;return c};function r(){let i=o,s=n;t*=2,o=new Float64Array(t).fill(-1),n=new Float64Array(t);for(let h=0;h<i.length;h++){if(i[h]===-1)continue;let c=l(i[h]);o[c]=i[h],n[c]=s[h]}}return{get(i){let s=l(i);return o[s]===i?n[s]:void 0},set(i,s){let h=l(i);o[h]!==i&&(o[h]=i,a++),n[h]=s,a*2>t&&r()}}}var jt=16384,Hi=17,Va=2200,Wa=2700,us=.4;function hs(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,l=a.dike;function r(H,z){let b=Math.hypot(H,z);if(b>=Wa)return us;let M=n(H,z);if(b<=Va)return M;let R=(b-Va)/(Wa-Va);return M+(us-M)*R*R*(3-2*R)}let i=.125,s=2*jt/i+1,h=pa(1<<17),c=(H,z)=>{let b=z*s+H,M=h.get(b);return M===void 0&&h.set(b,M=r(H*i-jt,z*i-jt)),M},f=H=>2*jt/i/2**H;function d(H,z,b){if(H<3)return!0;let M=f(H),R=M*i,F=z*R-jt,I=b*R-jt,P=Math.max(F,0,-(F+R)),B=Math.max(I,0,-(I+R)),_=Math.hypot(P,B);if(_>=Wa)return R>Math.max(512,_*.5);if(R>Math.max(1,_*.2))return!0;let W=I>12;if(R<=Math.max(.25,_*(W?.02:.006)))return!1;if(_<130&&F<3.3&&F+R>-.4&&R>Math.max(.25,_*.03)||F<l.xDitch+1&&F+R>l.xWater-1&&R>Math.max(.5,_*.05))return!0;let q=z*M,U=b*M,Y=M/4,ee=c(q,U),re=c(q+M,U),oe=c(q,U+M),be=c(q+M,U+M),He=c(q+M/2,U+M/2),pe=0,Te=(Ce,Ke)=>pe=Math.max(pe,Math.abs(Ce-Ke)),ze=c(q+M/2,U),Ne=c(q+M/2,U+M),Ye=c(q,U+M/2),Fe=c(q+M,U+M/2);Te(ze,(ee+re)/2),Te(Ne,(oe+be)/2),Te(Ye,(ee+oe)/2),Te(Fe,(re+be)/2),Te(c(q+Y,U+Y),(ee+He)/2),Te(c(q+3*Y,U+Y),(re+He)/2),Te(c(q+Y,U+3*Y),(oe+He)/2),Te(c(q+3*Y,U+3*Y),(be+He)/2);let Ve=Math.max(.012,_*.001),me=Math.max(ee,re,oe,be,He,ze,Ne,Ye,Fe);return Math.min(ee,re,oe,be,He,ze,Ne,Ye,Fe)<.03&&me>-.03&&(Ve=Math.max(.0015,_*8e-4)),me<-.12&&(Ve=Math.max(.12,Ve*10)),W&&(Ve*=4),pe>Ve}let y=(H,z,b)=>(H*262144+z)*262144+b,g=1,m=0,w=pa(1<<17),T=[];(function H(z,b,M){if(z<Hi&&d(z,b,M)){w.set(y(z,b,M),m);for(let R=0;R<4;R++)H(z+1,b*2+(R&1),M*2+(R>>1))}else w.set(y(z,b,M),g),T.push([z,b,M])})(0,0,0);let A=[[-1,0],[1,0],[0,-1],[0,1]],k=T.slice();for(;k.length;){let[H,z,b]=k.pop();if(w.get(y(H,z,b))!==g)continue;let M=2**H;for(let[R,F]of A){let I=z+R,P=b+F;if(I<0||P<0||I>=M||P>=M)continue;let B=0;for(;H-B>=0&&w.get(y(H-B,I>>B,P>>B))===void 0;)B++;if(B<2)continue;let _=H-B,W=I>>B,q=P>>B;w.set(y(_,W,q),m);for(let U=0;U<4;U++){let Y=[_+1,W*2+(U&1),q*2+(U>>1)];w.set(y(...Y),g),T.push(Y),k.push(Y)}k.push([H,z,b])}}let v=[],x=[],L=pa(1<<17),p=(H,z,b)=>{let M=z*s+H,R=L.get(M);if(R!==void 0)return R;R=v.length/3,L.set(M,R);let F=H*i-jt,I=z*i-jt;v.push(F,c(H,z),I);let P=Math.max(.1,b*.35),B=(r(F+P,I)-r(F-P,I))/(2*P),_=(r(F,I+P)-r(F,I-P))/(2*P),W=Math.hypot(B,1,_);return x.push(-B/W,1/W,-_/W),R},S=e.mirrorNeed,C={mirrored:[],main:[],unmirrored:[]};T.sort((H,z)=>z[0]-H[0]);for(let[H,z,b]of T){if(w.get(y(H,z,b))!==g)continue;let M=f(H),R=M*i,F=z*M,I=b*M,P=2**H,B=(oe,be)=>{let He=z+oe,pe=b+be;return He>=0&&pe>=0&&He<P&&pe<P&&w.get(y(H,He,pe))===m},_=[p(F,I,R)];B(-1,0)&&_.push(p(F,I+M/2,R)),_.push(p(F,I+M,R)),B(0,1)&&_.push(p(F+M/2,I+M,R)),_.push(p(F+M,I+M,R)),B(1,0)&&_.push(p(F+M,I+M/2,R)),_.push(p(F+M,I,R)),B(0,-1)&&_.push(p(F+M/2,I,R));let W=p(F+M/2,I+M/2,R),q=-1/0;for(let oe of _)q=Math.max(q,v[oe*3+1]);let U=F*i-jt;if(q<-.3)continue;let Y=q<-.05||U>=l.xCrestL&&U+R<=l.xCrestR,ee=Y||R>6||S.point(v[W*3],v[W*3+1]*1+.5,v[W*3+2]);for(let oe=0;oe<_.length&&!ee;oe++)ee=S.point(v[_[oe]*3],v[_[oe]*3+1]+.5,v[_[oe]*3+2]);let re=C[Y?"main":ee?"mirrored":"unmirrored"];for(let oe=0;oe<_.length;oe++)re.push(W,_[oe],_[(oe+1)%_.length])}let D=new t.Float32BufferAttribute(v,3),E=new t.Float32BufferAttribute(x,3),N=[];for(let H in C){if(!C[H].length)continue;let z=new t.BufferGeometry;z.setAttribute("position",D),z.setAttribute("normal",E),z.setIndex(new t.Uint32BufferAttribute(C[H],1)),N.push({name:H,geometry:z,mainOnly:H!=="mirrored",triangles:C[H].length/3})}return N}var Nt={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Ii=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ni=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Vi=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Wi=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Oa=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function ds(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:l}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(L,p)=>new a.ShaderMaterial({vertexShader:Ii,fragmentShader:L,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=[],c=[],f=null,d="",y=(L,p)=>{r.material=L,l.setRenderTarget(p),l.render(r,i)},g=L=>{let p=l.getContext();return l.setRenderTarget(L),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let L of o)t[`tNR_${L}`]={value:null},t[`uMean_${L}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Nt.x,Nt.z,1/Nt.w,1/Nt.d)},t.uFieldEdge={value:new a.Vector2(1.5/Nt.cols,1.5/Nt.rows)};let m=s(Ni,{tN:{value:null},tR:{value:null}}),w=s(Vi,{tA:{value:null}}),T=s(Wi(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Nt.cols,Nt.rows)}});c.push(m,w,T),e.passes?.push({root:r,camera:i,mesh:r,materials:c});function A(){let L=m;for(let p of o){let S=t[`tNor_${p}`].value,C=t[`tRgh_${p}`].value,{width:D,height:E}=S.image;if(C.image.width!==D||C.image.height!==E)return!1;let N=new a.WebGLRenderTarget(D,E,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:S.anisotropy});if(h.push(N),L.uniforms.tN.value=S,L.uniforms.tR.value=C,y(L,N),!g(N))return!1;t[`tNR_${p}`].value=N.texture}return!0}function k(){let L=l.getContext(),p=w,S=l.extensions.has("EXT_color_buffer_float"),C=new a.WebGLRenderTarget(1,1,{type:S?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});h.push(C);let D=new Float32Array(4);for(let E=0;E<8&&L.getError()!==L.NO_ERROR;E++);for(let E of o){if(p.uniforms.tA.value=t[`tAlb_${E}`].value,y(p,C),!g(C)||(D.fill(-1),L.readPixels(0,0,1,1,L.RGBA,L.FLOAT,D),L.getError()!==L.NO_ERROR))return!1;for(let N=0;N<3;N++)if(!(D[N]>5e-4&&D[N]<=1.0001))return!1;t[`uMean_${E}`].value.set(Math.max(D[0],.01),Math.max(D[1],.01),Math.max(D[2],.01))}return!0}function v(){return f||(f=new a.WebGLRenderTarget(Nt.cols,Nt.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),h.push(f)),y(T,f),g(f)?(t.tGroundFields.value=f.texture,d=String(t.uTexScale.value),!0):!1}let x=L=>{let p=l.getRenderTarget(),S=!1;try{S=L()}catch(C){console.warn("ground: a prepared texture could not be made, keeping the plain way",C)}return l.setRenderTarget(p),S};return{get loaded(){return o.every(L=>Oa(t[`tAlb_${L}`].value)&&Oa(t[`tNor_${L}`].value)&&Oa(t[`tRgh_${L}`].value))},make(){for(let p of h)p.dispose();h.length=0,f=null,t.tGroundFields.value=null;let L=x(()=>A()&&k());for(let p of o)if(!L)t[`tNR_${p}`].value=null;else for(let S of["tNor","tRgh"])t[`${S}_${p}`].value.dispose();if(!L)for(let p of h.splice(0))p.dispose();return{packed:L,fields:x(v)}},refresh(){f&&t.tGroundFields.value&&d!==String(t.uTexScale.value)&&x(v)},dispose(){for(let L of h)L.dispose();for(let L of c)L.dispose();r.geometry.dispose()}}}var bo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function fs(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},l=[];for(let d in bo){let y=bo[d],g=(m,w)=>{let T=e.loadTexture(`${d}_${m}.webp`,{srgb:w});return l.push(T),{value:T}};a[`tAlb_${d}`]=g("albedo",!0),a[`tNor_${d}`]=g("normal",!1),a[`tRgh_${d}`]=g("rough",!1),a[`uGain_${d}`]={value:new t.Vector4(...y.target,y.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=d=>{Object.assign(d.uniforms,a),e.addSharedUniforms(d),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Oi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
        ${qi}`).replace("#include <map_fragment>",Ui).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=ds(e,{uniforms:a,names:Object.keys(bo),fieldsGlsl:ps}),s=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let h=!0,c=()=>{let d={};s?.packed&&h&&(d.KD_PACKED=1),s?.fields&&h&&(d.KD_FIELDS=1),JSON.stringify(d)!==JSON.stringify(r.defines||{})&&(r.defines=d,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:l,SETS:bo,prepare(){if(!s){if(!i.loaded)return c();s=i.make(),c()}i.refresh()},usePrepared(d){h=!!d,c()},get prepared(){return{packed:!!(s?.packed&&h),fields:!!(s?.fields&&h)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),i.dispose()}}}var Oi=`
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
`,ps=`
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
`,qi=`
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
${ps}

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
`,Ui=`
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
`;function ko(e){let{THREE:t}=e,o=[],n=[],a=[],l=[],r=[],i=new t.Vector3,s=new t.Vector3,h=new t.Matrix3;return{get triangles(){return o.length/9},add(c,f,d,y=0){let g=c.index?c.toNonIndexed():c,m=g.attributes.position,w=g.attributes.normal;h.getNormalMatrix(f);for(let T=0;T<m.count;T++){i.fromBufferAttribute(m,T);let A=typeof d=="function"?d(i.x,i.y,i.z):d;i.applyMatrix4(f),s.fromBufferAttribute(w,T).applyMatrix3(h).normalize(),o.push(i.x,i.y,i.z),n.push(s.x,s.y,s.z),a.push(A[0],A[1],A[2]),l.push(y),r.push(-1)}},vertex(c,f,d,y,g=0){o.push(c[0],c[1],c[2]),n.push(f[0],f[1],f[2]),a.push(d[0],d[1],d[2]),l.push(g),r.push(y)},build(){let c=new t.BufferGeometry;return c.setAttribute("position",new t.Float32BufferAttribute(o,3)),c.setAttribute("normal",new t.Float32BufferAttribute(n,3)),c.setAttribute("color",new t.Float32BufferAttribute(a,3)),c.setAttribute("aGround",new t.Float32BufferAttribute(l,1)),c.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),c}}}function ms(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:l}=t,r=l(),i=n.yawDeg*Math.PI/180,s=[Math.cos(i),0,-Math.sin(i)],h=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function d(g,m){let w=(g-a.width/2)/c,T=(a.height/2-m)/c;return[0,1,2].map(A=>r[A]+s[A]*w+h[A]*T)}let y=1249;return{atDistance(g,m){let w=d(g,y),T=Math.hypot(w[0],w[2]);return[f[0]+w[0]/T*m,f[2]+w[2]/T*m]},heightAt(g,m,w){let T=d(g,y-m);return f[1]+T[1]/Math.hypot(T[0],T[2])*w},onGround(g,m){let w=d(g,m);for(let T=5;T<900;T+=.05){let A=f[0]+w[0]*T,k=f[2]+w[2]*T,v=Math.max(0,o(A,k));if(f[1]+w[1]*T<=v)return[A,v,k]}return null},shoreAlong(g,m,w){let T=d(g,y),A=Math.hypot(T[0],T[2]);for(let k=w;k<400;k+=.05){let v=f[0]+T[0]/A*k,x=f[2]+T[2]/A*k;if(o(v,x)>=m)return[v,x,k]}return null}}}var Ki=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function gs(e,t,o){let{THREE:n,groundHeight:a,ground:l}=e,r=e.rng("terrain-landscape"),i=ko(e),s=ko(e),h=new n.Matrix4,c=[.056,.05,.03],f=(P,B=0)=>[c[0]*P*(1+B*.6),c[1]*P*(1+Math.max(-B,0)*1.2),c[2]*P*(1-B*(B>0?.6:1.4))];function d(P,B,_,W,q,U,Y,ee=0,re=i){let oe=[];for(let me=-W;me<P+W;me+=W*r.range(.35,.8))oe.push([me,W*r.range(.45,.95),r.range(1-q*1.7,1+q*.45)]);let be=Math.min(.5,q*1.5),He=Math.max(4,Math.ceil(P/B)),pe=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Te=[],ze=0;for(let me=0;me<=He;me++){let ie=me/He*P,Ce=U(ie);for(;ze<oe.length&&oe[ze][0]<ie-W;)ze++;let Ke=.92-be*1.1;for(let ke=ze;ke<oe.length&&oe[ke][0]<ie+W;ke++){let G=(ie-oe[ke][0])/oe[ke][1];G*G<1&&(Ke=Math.max(Ke,oe[ke][2]*(1-be+be*Math.sqrt(1-G*G))))}Ke*=.9+.13*l.noise2(ie*.9+Y,3.3)+.09*l.noise2(ie*.31+Y,9.3);let at=Math.max(0,Ce.top*Ke),lt=(l.noise2(ie*.13+Y,8.1)-.5)*_*.5,K=.45+1.1*l.noise2(ie*1.3/W+Y,1.7);Te.push({c:f(K*(1-.3*Math.max(ee,0)),ee+.35*l.noise2(ie*.05+Y,5.5)),pts:pe.map(([ke,G],Z)=>{let Me=(l.noise2(ie*.4+Z*7.3+Y,Z*3.1)-.5)*_*.16*(G>0?1:0),Be=ke*_+lt+Me;return[Ce.x+Ce.out[0]*Be,G===0?-.2:.3+at*G,Ce.z+Ce.out[1]*Be,G]})})}let Ne=new n.Vector3,Ye=new n.Vector3,Fe=(me,ie)=>{let Ce=Te[Math.max(0,me-1)].pts[ie],Ke=Te[Math.min(He,me+1)].pts[ie],at=Te[me].pts[Math.max(0,ie-1)],lt=Te[me].pts[Math.min(pe.length-1,ie+1)];return Ne.set(Ke[0]-Ce[0],Ke[1]-Ce[1],Ke[2]-Ce[2]),Ye.set(lt[0]-at[0],lt[1]-at[1],lt[2]-at[2]),Ne.cross(Ye).normalize(),Ne.toArray()},Ve=(me,ie)=>re.vertex(Te[me].pts[ie],Fe(me,ie),Te[me].c,Te[me].pts[ie][3]);for(let me=0;me<He;me++)for(let ie=0;ie<pe.length-1;ie++)Ve(me,ie),Ve(me+1,ie),Ve(me+1,ie+1),Ve(me,ie),Ve(me+1,ie+1),Ve(me,ie+1)}Ki.forEach((P,B)=>{let _=P.p,W=Math.hypot(...[0,1].map(ee=>t.atDistance(_[_.length-1][0],P.dist)[ee]-t.atDistance(_[0][0],P.dist)[ee])),q=_[0][0],U=_[_.length-1][0],Y=ee=>{let re=1;for(;re<_.length-1&&_[re][0]<ee;)re++;let oe=Math.min(1,Math.max(0,(ee-_[re-1][0])/(_[re][0]-_[re-1][0])));return _[re-1][1]+(_[re][1]-_[re-1][1])*oe};d(W,P.step||1.3,P.depth,P.crown,P.rough,ee=>{let re=q+(U-q)*ee/W,oe=.6*l.noise2(re*.021+B*9.1,4.4)+.4*l.noise2(re*.06+B*5.3,8.8),be=Y(re),He=be+(P.uneven||0)*(Math.max(be,0)*1.9+2)*(oe-.45),pe=P.dist*(1+.04*Math.sin(re*.011+B)),[Te,ze]=t.atDistance(re,pe),Ne=Math.hypot(Te,ze);return{x:Te,z:ze,top:be===0&&He<=0?0:Math.max(0,t.heightAt(re,He,pe)),out:[Te/Ne,ze/Ne]}},B*31.7+5,P.warm,B===0?s:i)});let y=62;for(;y<294;){let P=Math.min(r.range(9,26),297-y),B=r.range(650,1700),_=r.range(6,13),W=P*Math.PI*B/180,q=y,U=r.range(0,500);d(W,B*.008,26,r.range(9,18),.35,Y=>{let ee=Y/W,re=(q+P*ee)*Math.PI/180,oe=B*(1+.12*(l.noise2(ee*3+U,2.2)-.5)),be=Math.min(1,ee*9,(1-ee)*9);return{x:Math.sin(re)*oe,z:-Math.cos(re)*oe,top:_*be*(.55+.7*l.noise2(ee*9+U,6.6)),out:[Math.sin(re),-Math.cos(re)]}},U),y+=P*r.range(.7,1.15)}let g=[0,1,2,3].map(P=>{let B=new n.IcosahedronGeometry(1,1),_=B.attributes.position,W=new n.Vector3;for(let q=0;q<_.count;q++){W.fromBufferAttribute(_,q);let U=.78+.5*l.noise2(W.x*2.1+P*9+W.y*1.3,W.z*2.1+W.y*1.7+20);_.setXYZ(q,W.x*U,W.y*U,W.z*U),W.normalize(),B.attributes.normal.setXYZ(q,W.x,W.y,W.z)}return B});function m(P,B,_,W,q,U,Y=0){h.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(W,q,W*r.range(.8,1.2))),h.setPosition(P,B,_),i.add(g[r.int(0,3)],h,f(U*r.range(.8,1.25),Y+r.range(0,.4)))}function w(P,B,_,W,q){let U=Math.max(0,a(P,B)),Y=Math.sqrt(7/q);for(let ee=0;ee<q;ee++){let re=r.range(-.45,.45);m(P+re*W,U+_*r.range(.12,.5+.25*(1-Y))*(1.1-Math.abs(re)),B+r.range(-.35,.35)*W,W*r.range(.12,.28)*Y,_*r.range(.26,.5)*Y,1.15,-.5)}}{let[P,B]=t.atDistance(2240,640),_=t.heightAt(2240,26,640);m(P,_*.45,B,1.3,_*.5,.8);for(let W=0;W<13;W++){let q=r.range(.12,.95),U=1.7*Math.sin(Math.PI*(.12+.8*q));m(P+r.range(-.8,.8)*U,_*q,B,U*r.range(.35,.65),_*r.range(.05,.1),.8)}}for(let[P,B,_,W]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[q,U]=t.atDistance(P,_);w(q,U,t.heightAt(P,B,_)-a(q,U),W,26)}function T(P,B,_,W=0){let q=P/1965;for(let[U,Y,ee]of _){let[re,oe]=t.atDistance(U,P*r.range(.98,1.02)),be=t.heightAt(U,Y,P),He=ee*q;m(re,be*.42,oe,He*.85,be*.46,B,W);for(let pe=0;pe<9;pe++){let Te=r.range(-1,1);m(re+Te*He*.8,be*(.84-.42*Te*Te-r.range(0,.12)),oe,He*r.range(.2,.36),be*r.range(.12,.17),B,W)}}}T(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),T(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let A=1.9,k=new n.Vector3(0,1,0),v=new n.Vector3,x=new n.Vector3,L=new n.Vector3,p=new n.Quaternion;function S(P,B,_,W=640){let q=W/1965,[U,Y]=t.atDistance(P,W),ee=t.heightAt(P,B,W),re=_*q,oe=[-Y/W,U/W],be=Math.round(8+_*1.8);for(let He=0;He<be;He++){let pe=r.range(-1,1),Te=pe*re*.9,ze=(ee-.4)*Math.sqrt(1-.75*pe*pe)*r.range(.8,1),Ne=Math.hypot(Te,ze),Ye=r.range(.3,.72);v.set(oe[0]*Te,ze,oe[1]*Te).normalize(),h.compose(x.set(U+oe[0]*Te*Ye,.3+ze*Ye,Y+oe[1]*Te*Ye),p.setFromUnitVectors(k,v),L.set(.3+.045*Ne,Ne*.28,.3+.045*Ne)),i.add(g[r.int(0,3)],h,f(A*r.range(.85,1.2),1))}}S(1288,23,21),S(1183,6,11),S(1425,7,9),S(1887,23,8);for(let P of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[B,_]=t.atDistance(P,420),W=t.heightAt(P,r.range(19,25),420);for(let q=0;q<4;q++)m(B+r.range(-.12,.12),W*(.45+.15*q),_,.38-.05*q,W*.12,A,1)}T(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),T(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let C=e.CONFIG.MILLS,D=0;for(let P=0;P<900&&D<30;P++){let B=r()<.3,_=-r.range(B?190:420,1100),W=B?r.range(30,420):-r.range(36,140);if(a(W,_)<.3||C.some(U=>Math.hypot(W-U.x,_-U.z)<24))continue;let q=r.range(1.4,3);w(W,_,q,q*r.range(1.2,2.4),7),D++}let E=new n.BoxGeometry(1,1,1),N=(()=>{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),B=new n.ExtrudeGeometry(P,{depth:1,bevelEnabled:!1});return B.translate(0,0,-.5),B.rotateY(Math.PI/2),B})(),H=new n.ConeGeometry(.7071,1,4);H.rotateY(Math.PI/4),H.translate(0,.5,0);let z=(P,B,_,W,q,U,Y)=>h.makeRotationY(W).scale(new n.Vector3(q,U,Y)).setPosition(P,B,_),b=[.1,.066,.052],M=[.055,.062,.066];function R(P,B,_,W,q,U,Y=r.range(-.5,.5)){let[ee,re]=t.atDistance(P,B),oe=Math.max(.3,a(ee,re))-.1,be=Math.atan2(-ee,-re)+Y;o.add(E,z(ee,oe+q/2,re,be,_,q,W),b,oe),o.add(N,z(ee,oe+q,re,be,_+.8,U,W+1),M,oe),o.add(E,z(ee+Math.cos(be)*_*.3,oe+q+U,re-Math.sin(be)*_*.3,be,.9,1.6,.9),b,oe)}R(2768,330,11,5,1.5,1.3,.12),R(2840,330,8.4,5.6,1.6,1.6,.2),R(262,690,11,7,2.1,2.4,.5),R(352,660,8,6,2,1.9,-.2),R(60,640,12,7,2,2.2,-.3),R(-180,700,14,9,2.4,3.2,.3),R(3180,600,13,8,2.3,3,-.3);{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),B=new n.ExtrudeGeometry(P,{depth:1,steps:5,bevelEnabled:!1});B.translate(0,0,-.5);let _=B.attributes.position;for(let ee=0;ee<_.count;ee++)_.setY(ee,_.getY(ee)*(1-.16*(1-4*(_.getZ(ee)+.1)**2)));B.rotateY(Math.PI/2),B.computeVertexNormals();let[W,q]=t.atDistance(1834,166),U=a(W,q)-.1,Y=Math.atan2(-W,-q)+1.1;o.add(E,z(W,U+.55,q,Y,2.7,1.1,2.3),[.05,.036,.03],U),o.add(B,z(W,U+1,q,Y,3.1,1.45,3.1),[.04,.03,.026],U)}for(let[P,B,_]of[[2515,318,8],[2701,300,4.2]]){let[W,q]=t.atDistance(P,B),U=Math.max(.3,a(W,q)),Y=Math.atan2(-W,-q);o.add(E,z(W,U+.45,q,Y,_,.9,3.2),[.03,.04,.018],U),o.add(N,z(W,U+.9,q,Y,_,.4,3.4),[.3,.29,.3],U)}function F(P,B,_,W,q){let[U,Y]=t.atDistance(P,B),ee=t.heightAt(P,_,B),re=Math.atan2(-U,-Y)+.35;if(o.add(E,z(U,ee*.4,Y,re,W,ee*.8,W),q?b:[.05,.03,.03],.4),o.add(H,z(U,ee*.8,Y,re,W*1.04,ee*.2,W*1.04),M,.4),!q)return;let oe=W*2.6;o.add(E,z(U+Math.cos(re)*oe,ee*.1,Y-Math.sin(re)*oe,re,W*4.2,ee*.2,W*2),b,.4),o.add(N,z(U+Math.cos(re)*oe,ee*.2,Y-Math.sin(re)*oe,re,W*4.2,ee*.15,W*2.2),M,.4)}F(1487,700,27,1.3,!1),F(3420,1900,30,4,!0);let I=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return I.name="far trees",I.onBeforeCompile=P=>{e.addSharedUniforms(P),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
varying float vRim;
varying vec3 vTree;
`+wo).replace("#include <color_fragment>",`#include <color_fragment>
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
          if (diffuseColor.a < (uGather > 0.5 ? kdDither() : 0.1)) discard;
          if (uGather > 0.5) diffuseColor.a = 1.0; // frames are gathered (core/temporal.js): alpha holds motion there, and the dither softens the edge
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
reflectedLight.indirectSpecular *= 0.05;`)},I.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:s,treeMaterial:I}}var ji=[.74,.66,.62],$i=[.21,.185,.155],ma=[.06,.05,.042];function vs(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:l}=e,r=e.rng("terrain-props"),i=ko(e),s=ko(e),h=[],c=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),d=new o.Matrix4,y=new o.Matrix4,g=new o.Euler,m=new o.Quaternion,w=(p,S=.18)=>{let C=1+r.range(-S,S);return p.map(D=>D*C)},T=(p,S,C,D,E,N,H,z,b,M,R=0,F=0,I=0)=>{y.compose(new o.Vector3(E,N,H),m.setFromEuler(g.set(R,F,I)),new o.Vector3(z,b,M)).premultiply(d),p.add(S,y,C,D)},A=(p,S,C,D,E=0,N=0)=>d.compose(new o.Vector3(p,S,C),m.setFromEuler(g.set(E,D,N,"YXZ")),new o.Vector3(1,1,1)),k=(p,S)=>Math.atan2(-p,-S);g.order="XYZ";function v(p,S,C,D){let[E,N,H]=t.onGround(p,S);A(E,N-.1,H,k(E,H)+D),g.order="XYZ";let z=C,b=(...M)=>T(s,c,w(ji,.06),N,...M);for(let M of[-1,.45,1]){let R=M*(z/2-.12);b(R,.21,.2,.07,.46,.07),b(R,.42,-.25,.07,.9,.06,-.16),b(R,.41,0,.05,.06,.5)}for(let M=0;M<4;M++)b(0,.455,.2-M*.13,z,.03,.1);b(0,.41,.26,z,.09,.03),b(0,.84,-.31,z,.11,.03,-.16),h.push({what:"bench",x:E,z:H,radius:z/2+.4})}v(790,1289,2.4,.25),v(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[S,C]=t.atDistance(1313,p-.7);A(S,0,C,k(S,C)+.12,0,.02),g.order="XYZ";for(let D=0;D<4;D++)T(i,c,w($i),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-D*.24,2.5+r.range(-.15,.15),.045,.21);for(let D of[-1,.05,1])for(let E of[-.3,.32])T(i,f,w(ma),0,D,-.05,E,.05,.5,.05);h.push({what:"jetty",x:S,z:C,radius:1.25})}{let S=l.LAYOUT.path.xCenter-1.25,C=n(S,-188);A(S,C,-188,.05),g.order="XYZ";for(let D of[-1,1])T(s,c,w(ma),C,D*.6,.66,0,.13,1.35,.13);for(let D=0;D<6;D++)T(s,c,w(ma),C,0,.26+D*.19,0,1.15,.183,.05);T(s,c,w(ma),C,0,.72,.05,1.3,.11,.05,0,0,.7),h.push({what:"gate",x:S,z:-188,radius:1.2})}for(let[p,S,C,D]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let E=n(p,S);A(p,E,S,r.range(0,3)),g.order="XYZ",T(s,f,w([.075,.066,.055]),E,0,C/2-.12,0,.055,C,.055,D,0,D*.6),h.push({what:"post",x:p,z:S,radius:.15})}let x=[0,1,2].map(p=>{let S=new o.IcosahedronGeometry(1,0),C=S.attributes.position;for(let D=0;D<C.count;D++){let E=.75+.45*a.noise2(C.getX(D)*3+p*11,C.getZ(D)*3+C.getY(D)*5+9);C.setXYZ(D,C.getX(D)*E,C.getY(D)*E*.65,C.getZ(D)*E)}return S.computeVertexNormals(),S});for(let p=0,S=0;p<420&&S<12e3;S++){let C=6-62*Math.pow(r(),1.4),D=l.LAYOUT.path.xCenter+r.range(-1.35,1.35),E=a.pathMask(D,C);if(r()>.06+3.2*E*(1-E)+.35*E)continue;let N=.01+.045*Math.pow(r(),3.5),H=n(D,C);A(D,H+N*.1,C,r.range(0,6.28)),g.order="XYZ";let z=r.range(.75,1.15);T(s,x[p%3],[.27*z,.21*z,.18*z],H,0,0,0,N,N,N*r.range(.7,1.3)),p++}let L=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return L.name="terrain props",L.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},L.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:s,material:L,places:h}}var Yi=1500;async function Xi(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.Group;l.name="terrain";let r=(p,S,C,D,{order:E=0,parent:N=l,tall:H=1.8}={})=>{let z=R=>{let F=new t.Mesh(R,C);return F.name=p,F.renderOrder=E,D&&F.layers.set(a.MAIN_ONLY),N.add(F),F},b=On(t,S,e.eye,Yi,{grow:R=>R*H+.5}).map(R=>({mesh:z(R.geometry),block:R.block}));if(b.length===1)return e.culler.add(b[0].mesh,b[0].block),[b[0].mesh];S.boundingSphere||S.computeBoundingSphere();let M=z(S);return e.culler.addSet(M,b),[M,...b.map(R=>R.mesh)]},i=fs(e),s=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,s),s.dispose();let h=[],c=new t.Group;c.name="ground",l.add(c);for(let p of hs(e)){let S=r(`ground ${p.name}`,p.geometry,i.material,p.mainOnly,{order:10,parent:c});p.name==="unmirrored"&&h.push(...S)}let f=ms(e),d=vs(e,f),y=gs(e,f,d.dry),g=e.mirrorNeed,[m,w]=qn(t,y.trees.build(),(p,S,C,D,E,N,H,z,b)=>g.point(p,S,C)||g.point(D,E,N)||g.point(H,z,b)||g.point((p+D+H)/3,(S+E+z)/3,(C+N+b)/3)||g.point((p+D)/2,(S+E)/2,(C+N)/2)||g.point((D+H)/2,(E+z)/2,(N+b)/2)||g.point((H+p)/2,(z+S)/2,(b+C)/2)),T=[],A=[];if(m&&A.push(...r("far trees",m,y.treeMaterial,!1,{tall:3})),w){let p=r("far trees",w,y.treeMaterial,!0,{tall:3});A.push(...p),T.push(...p)}A.push(...r("right wood",y.wood.build(),y.treeMaterial,!0,{tall:3})),T.push(...h);let k=!0;r("waterside props",d.wet.build(),d.material,!1),r("props and farms",d.dry.build(),d.material,!0),o.add(l);let v=i.uniforms,x=(p,S,C)=>n.define({id:`terrain.${p}`,tab:"Terrain",label:S,...C});x("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:p=>v.uPathVis.value=p}),x("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:p=>v.uGroundTint.value.setRGB(...p)}),x("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:p=>v.uTexScale.value=p}),x("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:p=>v.uWetness.value=p});let L=(p,S,C,D)=>x(p,S,{min:0,max:1,step:.01,value:D,onChange:E=>C.value=E});return L("trackPatches","Track: grain gathered into damp and dry patches",v.uTrackPatches,0),L("trackRagged","Track: wandering edges and middle strip",v.uTrackRagged,0),L("bankLip","Far bank waterline: lighter, broken lip",v.uBankLip,0),L("ditchRim","Right ditch: rough near bank hides water",v.uDitchRim,1),x("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:p=>{for(let S of A)S.userData.on=p>.001,S.scale.y=Math.max(p,.001)}}),{group:l,ground:c,places:d.places,groundMaterial:i,update(){if(i.prepare(),g.lean!==k){k=g.lean;for(let p of T)p.layers.set(k?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(l),l.traverse(p=>p.geometry&&p.geometry.dispose()),i.material.dispose(),i.dispose(),y.treeMaterial.dispose(),d.material.dispose();for(let p of i.textures)p.dispose()}}}var Xa={};co(Xa,{TEXTURED:()=>wa,create:()=>ul});var ut=oo(qt()),$t=e=>e.isVector3?e:new ut.Vector3(e[0],e[1],e[2]),ga=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,l=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=l*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,l,r){let i=new ut.Vector3().subVectors(n,t).cross(new ut.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],h=[0,1,2,0,2,3];s.forEach((c,f)=>this.vert(c,i,l[h[f]][0],l[h[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let l=t.map($t),r=l.length,i=[],s=[],h=this.rnd()*3,c=this.rnd()*3,f=.86+.14*this.rnd();for(let d=0;d<r;d++){let y=new ut.Vector3().subVectors(l[Math.min(r-1,d+1)],l[Math.max(0,d-1)]).normalize(),g=$t(Array.isArray(n[0])||n[0]?.isVector3?n[d]:n),m=g.clone().addScaledVector(y,-g.dot(y)).normalize(),w=new ut.Vector3().crossVectors(y,m),[T,A]=typeof o=="function"?o(d/(r-1)):o,k=(v,x)=>l[d].clone().addScaledVector(m,v*T/2).addScaledVector(w,x*A/2);i.push([k(-1,-1),k(1,-1),k(1,1),k(-1,1)]),d&&(h+=l[d].distanceTo(l[d-1])),s.push([h/this.tile,T/this.tile,A/this.tile])}for(let d=0;d<r-1;d++)for(let y=0;y<4;y++){let g=(y+1)%4,m=s[d][1+y%2],w=c+y*.27;this.quad(i[d][y],i[d][g],i[d+1][g],i[d+1][y],[[w,s[d][0]],[w+m,s[d][0]],[w+m,s[d+1][0]],[w,s[d+1][0]]],f)}if(!a.open){let d=[[0,0],[.1,0],[.1,.1],[0,.1]],y=i[0],g=i[r-1];this.quad(y[3],y[2],y[1],y[0],d,f),this.quad(g[0],g[1],g[2],g[3],d,f)}}box(t,o,n,a,l){let r=$t(t),[i,s]=l?l.map($t):[new ut.Vector3(1,0,0),new ut.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],i)}pole(t,o,n,a,l=7,r={}){let i=$t(t),s=$t(o),h=new ut.Vector3().subVectors(s,i),c=h.length();h.normalize();let f=Math.abs(h.y)>.9?new ut.Vector3(1,0,0):new ut.Vector3(0,1,0);f.addScaledVector(h,-f.dot(h)).normalize();let d=new ut.Vector3().crossVectors(h,f),y=this.rnd()*3,g=this.rnd()*3,m=.86+.14*this.rnd(),w=r.segs??1,T=r.bend??0,A=(k,v)=>{let x=v/w,L=k/l*Math.PI*2,p=n+(a-n)*x,S=f.clone().multiplyScalar(Math.cos(L)).addScaledVector(d,Math.sin(L)),C=i.clone().addScaledVector(h,c*x).addScaledVector(S,p);return C.y-=T*4*x*(1-x),[C,S,y+k/l*6.28*n/this.tile,g+c*x/this.tile]};for(let k=0;k<w;k++)for(let v=0;v<l;v++){let x=[A(v,k),A(v+1,k),A(v+1,k+1),A(v,k+1)];for(let L of[0,1,2,0,2,3])this.vert(x[L][0],x[L][1],x[L][2],x[L][3],m)}for(let k=1;k<l-1;k++){for(let v of[0,k+1,k])this.vert(A(v,0)[0],h.clone().negate(),v*.03,0,m);for(let v of[0,k,k+1])this.vert(A(v,w)[0],h,v*.03,0,m)}}grid(t,o,n,{wrap:a=!1,flip:l=!1}={}){let r=[];for(let d=0;d<=o;d++)for(let y=0;y<=t;y++)r.push(n(y,d));let i=(d,y)=>r[y*(t+1)+d],s=r.map(()=>new ut.Vector3),h=[],c=new ut.Vector3,f=new ut.Vector3;for(let d=0;d<o;d++)for(let y=0;y<t;y++){let g=d*(t+1)+y,m=[g,g+1,g+t+2,g+t+1];for(let w of[[m[0],m[1],m[2]],[m[0],m[2],m[3]]]){let T=l?[w[0],w[2],w[1]]:w;c.subVectors(r[T[1]].p,r[T[0]].p),f.subVectors(r[T[2]].p,r[T[0]].p);let A=c.clone().cross(f);if(!(A.lengthSq()<1e-14)){for(let k of T)s[k].add(A);h.push(T)}}}if(a)for(let d=0;d<=o;d++){let y=s[d*(t+1)],g=s[d*(t+1)+t];y.add(g),g.copy(y)}for(let d of s)d.normalize();for(let d of h)for(let y of d)r[y].tint&&(this.tint=r[y].tint),this.sheltered=!!r[y].sheltered,this.vert(r[y].p,s[y],r[y].u,r[y].v,r[y].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,n,a=[0,0,1],l=[1,0,0],r=20,i=6){let s=$t(t),h=$t(a),c=$t(l),f=new ut.Vector3().crossVectors(h,c);this.grid(r,i,(d,y)=>{let g=d/r*Math.PI*2,m=y/i*Math.PI*2,w=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(f,Math.sin(g));return{p:s.clone().addScaledVector(w,o+n*Math.cos(m)).addScaledVector(h,n*Math.sin(m)),u:g,v:m}})}get triangles(){return this.pos.length/9}geometry(){let t=new ut.BufferGeometry;return t.setAttribute("position",new ut.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new ut.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new ut.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new ut.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new ut.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:ws,sin:ys,cos:Zi,min:bs,max:Yt,abs:_o,floor:xs,sqrt:Qi,pow:D0}=Math,Xt=(e,t,o)=>bs(o,Yt(t,e)),Bo=(e,t,o)=>e+(t-e)*o,so=(e,t,o)=>{let n=Xt((o-e)/(t-e),0,1);return n*n*(3-2*n)},Vt={from:-.05,past:.03,over:1.045};function ks({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:l=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),s=n*Vt.over,h=o+Vt.past-Vt.from,c=1/Vt.over,f=-Vt.from/h,d=1-Vt.past/h,y=64,g=Float32Array.from({length:y*y},()=>l()),m=(E,N)=>{let H=xs(E),z=xs(N),b=E-H,M=N-z,R=H&y-1,F=H+1&y-1,I=(z&y-1)*y,P=(z+1&y-1)*y,B=b*b*(3-2*b),_=M*M*(3-2*M);return Bo(Bo(g[I+R],g[I+F],B),Bo(g[P+R],g[P+F],B),_)},w=[1/3,2/3,1].map((E,N)=>({u:E*c,w:.07*(N===2?1.1:.9+.3*l())/s,bow:.012*r*(l()-.5),ph:l()*6})),T=Array.from({length:a},(E,N)=>{let H=N===0||N===a-1;return{v:Bo(f+.004,d-.003,N/(a-1))+(H?0:r*(l()-.5)*.12/h),w:.064*(.75+.5*l())/h,tilt:r*(l()-.5)*.09/h,over:c+(.02+l()*.05)/s}}),A=.905*c,k=o-.5,v=1.75,x=.62,L=2.45,p=E=>{let N=(1.1-Qi(Yt(0,1.21-.4*E)))/.2;return(1-N)*(1-N)*v+2*N*(1-N)*L+N*N*x},S=E=>k-.16*ys(ws*E),C=[.31,.62].map(E=>E*A),D=Array.from({length:e},(E,N)=>{let H=Xt((N+.5)/e/A,0,1);return{hub:p(H),tip:S(H)}});for(let E=0;E<t;E++){let N=(E+.5)/t,H=(N-f)*h,z=T.filter(M=>(_o(N-M.v)-_o(M.tilt)*.5)*t<M.w*t*.95+3),b=.006*c*(.5+.5*Zi(N*t*(2*ws)/(t/16)));for(let M=0;M<e;M++){let R=(M+.5)/e,F=0,I=0;if(N>=f-.002&&N<=d+.004){for(let me of w){let ie=_o(R-(me.u+me.bow*ys(N*9+me.ph)))*e,Ce=me.w*e/2;F=Yt(F,Xt(Ce-ie+.5,0,1)),I=Yt(I,1-so(Ce*.6,Ce*1.9+1.5,ie))}I=Yt(I,1-so(1.5,5,R*e))}for(let me of z){if(R>me.over)continue;let ie=_o(N-(me.v+me.tilt*(R-.5)))*t,Ce=me.w*t/2;F=Yt(F,Xt(Ce-ie+.5,0,1)),I=Yt(I,1-so(Ce*.6,Ce*1.9+2,ie))}let{hub:P,tip:B}=D[M],_=Xt((A-b-R)*e+.5,0,1),W=Xt((H-P)/h*t+.5,0,1),q=Xt((B-H)/h*t+.5,0,1),U=_*W*q,Y=bs((A-b-R)*s,R*s+.03,H-P,B-H),ee=1-so(.035,.06,Y),re=0;for(let me of C)re=Yt(re,1-so(.012,.028,_o(R-me)*s));let oe=.985+.03*(m(M*.9,E*.9)-.5)+.012*(((M>>1)+(E>>1))%2),be=.86+.14*so(.15,.75,m(R*5.5+3.1,N*14+1.7)*.6+m(R*1.9,N*46)*.4),He=1-.16*(1-so(0,.9,H-P))-.07*(1-so(0,.25,Y)),pe=1-.05*I,Te=oe*be*He*pe*(1-.07*re)*(1-.05*ee),ze=.8+.4*m(R*40+9,N*300+5),Ne=.78+.22*m(R*9+7,N*60+2),Ye=U*Ne*be*(1-.45*ee)*(1-.4*re)*(1-.72*I),Fe=(E*e+M)*4,Ve=Yt(U,F);i[Fe]=Xt(Bo(ze,Te,U),0,1)*255,i[Fe+1]=U*255,i[Fe+2]=Xt(Ye,0,1)*255,i[Fe+3]=Ve*255}}return{data:i,width:e,height:t}}var Ss=oo(qt());var{PI:it,sin:kt,cos:tt,min:ja,max:Vo,abs:No,pow:Mo,round:Ts}=Math,ro=(e,t,o)=>ja(o,Vo(t,e)),et=(e,t,o)=>e+(t-e)*o,Wt=(e,t,o)=>{let n=ro((o-e)/(t-e),0,1);return n*n*(3-2*n)},xe=(e,t,o)=>new Ss.Vector3(e,t,o);function $a(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,l]=e[n],[r,i]=e[n+1],s=r-a,h=n?(i-e[n-1][1])/(r-e[n-1][0]):(i-l)/s,c=n+2<o?(e[n+2][1]-l)/(e[n+2][0]-a):(i-l)/s,f=(t-a)/s,d=f*f,y=d*f;return(2*y-3*d+1)*l+(y-2*d+f)*s*h+(-2*y+3*d)*i+(y-d)*s*c}}var Mt=2.2,Ji=$a([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function zs(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:l=1,drop:r=0,droop:i=0}={}){let s=e.hub-2.24,h=f=>t*Ji(et(2.2,11.65,(f-Mt)/(s-Mt)));return{k:t,top:s,R:h,profile:f=>et(tl(f),.96*Mo(Vo(0,1-Mo(f,n)),.5),o*Wt(0,.2,f)),capW:t*a,capH:l,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:f=>h(f)*tt(it/8)}}function Cs(e,t,o){let n=e-Ts(e/(it/4))*(it/4),a=t*tt(it/8)/tt(n),l=t*(1-o),r=ro(.5+(l-a)/(2*.022*t),0,1);return et(l,a,r)-.022*t*r*(1-r)}function Es(e,t,o,{cols:n=12,rows:a=40,off:l=[0,0],tip:r=[0,0],relief:i=1}){let s=n*8,h=(g,m,w)=>{let T=ro((w-Mt)/(t.top-Mt),0,1);return xe(l[0]+r[0]*T+kt(g)*m,w,l[1]+r[1]*T+tt(g)*m)},{top:c,R:f}=t,d=[[.62,Mt+.3],[.5,Mt+.06],[.3,Mt-.03],[.12,Mt-.02],[.02,Mt+.06]],y=a+d.length;return e.grid(s,y,(g,m)=>{let w=g/s*it*2,T=g%s/s,A,k=0;if(m<d.length)k=d[m][0],A=d[m][1];else{let b=(m-d.length)/a;A=et(Mt+.16,c,b)}let v=T*8,x=o(v*2.2+3,A*.7)-.5,L=o(v*9,A*2.6+40)-.5,p=m<d.length?(o(v*14,90)-.5)*.18*i:0,S=Cs(w,f(Vo(A,Mt)),.012)-k+(x*.13+L*.05)*i,C=et(.55,1,Wt(0,1.5,c-A)),D=m<d.length-1?.55:et(.85,1,Wt(0,.5,A-Mt)),E=.78+.45*(o(v*6+7,A*.22)-.5)+.6*(o(v*1.3,A*.35+20)-.5),N=o(v*.9+60,A*.22+5)-.5,H=[1+.7*N,1,1+1.1*N],z=.5*(o(v*1.7+11,A*.45)-.5);return{p:h(w,S,A+p),u:g/s*14+z,v:A/2,k:ja(1.1,E)*C*D,tint:H,sheltered:m<d.length}},{wrap:!0}),h}function Rs(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,l=[-.6,0,.5,1.3,Mt+.32];e.grid(a,l.length-1,(r,i)=>{let s=r/a*it*2,h=l[i],c=s-Ts(s/(it/4))*(it/4),f=t.k*et(5.42,5.25,ro(h/Mt,0,1))*tt(it/8)/tt(c);return{p:xe(o[0]+kt(s)*f,h,o[1]+tt(s)*f),u:r/a*16,v:h/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function Ds(e,t,{off:o=[0,0],front:n=0}){let l=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,s)=>{let h=i/48*it*2,c=Cs(h,r[s]*t.k*1.01,.04);return{p:xe(o[0]+kt(h)*c,l[s],o[1]+tt(h)*c),u:i/48*14,v:l[s]/1.5,k:[.6,1,.9,.55][s]*et(1,.3,Wt(.9,.975,tt(h-n+.12))),sheltered:!0}},{wrap:!0})}function Go(e,t,o){let n=t*it/180,a=xe(kt(n),0,tt(n)),l=xe(tt(n),0,-kt(n));return{N:a,X:l,at(r,i,s=0,h=null){let c=(h??(i<Mt?e.k*et(5.42,5.25,i/Mt)*tt(it/8):e.apothem(i)))+s;return xe(o[0],i,o[1]).addScaledVector(a,c).addScaledVector(l,r)}}}var Ya=[.7,.68,.61],Ua=[.12,.09,.06],el=[.035,.034,.036];function Ho(e,t,o,n,a,l,r){let i=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),h=Vo(i.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,c=(y,g,m=0)=>o.at(y,g,m,h),f=xe(0,1,0);t.color=[.055,.044,.035],t.beam([c(n,a-r/2-.1,-.3),c(n,a+r/2+.1,-.3)],[l+.2,.62],o.X),e.color=el,e.beam([c(n,a-r/2,.012),c(n,a+r/2,.012)],[l,.03],o.X),e.color=Ua;let d=.065;for(let y of[-1,1])e.beam([c(n+y*l/2,a-r/2,.03),c(n+y*l/2,a+r/2,.03)],[d,.06],o.X);e.beam([c(n-l/2-.03,a+r/2,.03),c(n+l/2+.03,a+r/2,.03)],[d,.06],f),e.beam([c(n-l/2-.1,a-r/2-.03,.06),c(n+l/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([c(n,a-r/2,.03),c(n,a+r/2,.03)],[.035,.035],o.X),e.beam([c(n-l/2,a,.03),c(n+l/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([c(n,a-r*.4,.05),c(n,a-r*.05,.05)],[l*.42,.02],o.X),t.beam([c(n+l/2+.28,a-r/2,.03),c(n+l/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([c(n-l/2-.22,a+r/2+.17,.06),c(n+l/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function As(e,t,o,n,a,l){let r=xe(0,1,0);e.detail=t.detail=o.detail=.45;let i=(k,v,x,L)=>{let p=n.k*5.4*tt(it/8)+.03,S=(D,E,N=0)=>k.at(D,E,N,p);t.color=[.06,.047,.037];let C=5;for(let D=0;D<C;D++){let E=v-L/2+(D+.5)*L/C;t.beam([S(E,.28,0),S(E,.28+x,0)],[L/C-.015,.06+.012*(D%2)],k.X)}for(let D of[.65,.28+x-.4])t.beam([S(v-L/2,D,.05),S(v+L/2,D,.05)],[.13,.05],r);e.color=Ua;for(let D of[-1,1])e.beam([S(v+D*(L/2+.05),.1,.03),S(v+D*(L/2+.05),.33+x,.03)],[.1,.12],k.X);e.beam([S(v-L/2-.12,.35+x,.03),S(v+L/2+.12,.35+x,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let D=0;D<7;D++)o.beam([S(v-L/2-.45,.22,.14+D*.2),S(v+L/2+.45,.22,.14+D*.2)],[.18,.05],k.N);for(let D of[-1,0,1])o.beam([S(v+D*(L/2+.2),.1,.05),S(v+D*(L/2+.2),.1,1.4)],[.12,.16],k.X);o.beam([S(v-L/2-.2,.08,1.62),S(v+L/2+.2,.08,1.62)],[.3,.07],k.N)},s=Go(n,45,a);i(s,1.3,1.85,1),i(Go(n,225,a),0,1.85,1.1),Ho(e,t,s,.12,3.95,.62,.68),Ho(e,t,s,0,6.75,.55,.6),Ho(e,t,Go(n,180,a),.1,5.2,.55,.62),Ho(e,t,Go(n,270,a),0,4.4,.6,.66),Ho(e,t,Go(n,225,a),0,5.6,.6,.66),e.detail=.6;let h=.52,c=k=>[s.at(k,0,1,n.k*5.42*tt(it/8)),s.at(k,3.95,.12)],[f,d]=c(-.4),[y,g]=c(.4);for(let[k,v,x]of[[0,h,[.5,.48,.42]],[h,1,Ua]]){e.color=x;for(let[L,p]of[[f,d],[y,g]])e.beam([L.clone().lerp(p,k),L.clone().lerp(p,v)],[.06,.1],s.X);for(let L=1;L<14;L++){let p=L/14;p>k&&p<=v&&e.pole(f.clone().lerp(d,p),y.clone().lerp(g,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:m,r:w}=l,T=(k,v,x)=>xe(0,v,0).addScaledVector(w,k).addScaledVector(m,x);e.detail=.75,e.color=[.6,.57,.5],e.pole(T(-5.5,.2,3.5),T(-4.7,3.75,3.15),.075,.06,7),e.pole(T(-5.65,1.75,3.45),T(-5,1.1,3.4),.04,.04,6);let A=-4.35;for(let k of[4.9,5.5])e.beam([T(A,-.2,k),T(A,.5,k)],[.2,.14],w);e.beam([T(A-.35,.5,5.2),T(A+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([T(-4,.3,5.3),T(-3.2,1.45,5.2)],[.42,.3],m),e.color=Ya,e.beam([T(-3.2,1.45,5.2),T(-2.95,2,5.2)],[.3,.24],m)}function Ls(e,t,o,n,a){t.detail=e.detail=.7;let l=[];for(let r=0;r<9;r++){let i=it*.5+it*(r+.5)/9;l.push([tt(i-it/2+it/2)*9.6,-kt(i-it/2)*9.6])}l.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of l){let s=xe(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,i),h=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,h-.5,s.z],[s.x,h+.2,s.z],.13,.12,8),e.color=Ya,e.pole([s.x,h+.2,s.z],[s.x,h+.36,s.z],.128,.11,8)}}function Fs(e,t,o,n){let{n:a,r:l}=t,{rnd:r}=e,i=(d,y,g)=>{let m=xe(0,0,0).addScaledVector(l,d).addScaledVector(a,g);return m.y=o(m.x,m.z)+y,m},s=xe(0,1,0);e.detail=.4;let h=n*3.6,c=n*7.8;e.color=[.06,.045,.035],e.beam([i(h,1.1,2.6),i(c,.55,2.6)],d=>[et(3,1.7,d),2.4],s),e.color=[.075,.05,.036],e.beam([i(h-n*.3,2.75,2.6),i((h+c)/2,1.95,2.6),i(c+n*.35,1.35,2.7)],[2.9,.16],a);for(let d=0;d<6;d++){let y=-n*(5.1+d*.45);e.color=[.1,.07,.05].map(g=>g*r.range(.7,1.2)),e.beam([i(y,-.2,3.2),i(y+r.range(-.1,.1),r.range(.7,1.5)*(1-d*.09),3.2)],[.5,.9],l)}e.color=[.13,.1,.075];let f=null;for(let d=0;d<13;d++){let y=-11+d*1.85+r.range(-.3,.3),g=r.range(.95,1.35),m=6.6+r.range(-.25,.25);if(e.beam([i(y,-.3,m),i(y+r.range(-.12,.12),g,m)],[.14,.12],l),f&&r()<.8)for(let w of[.45,.85])e.beam([i(f[0],w,f[1]),i(y,w+r.range(-.12,.08),m)],[.09,.05],s);f=[y,m]}}var tl=$a([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),bt=3.05,Ms=(e,t)=>e-.62*t*t*Wt(0,bt,e),Ka=-5.45;function Io(e,t){let o=ro((-t-1)/4.45,0,1),n=Mo(1-Mo(o,6),.5),a=e.capW*et(3.42,3.16,Wt(-1,bt,t))*n,l=$a([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*l*Mo(1-Mo(o,7),.62)}}function Ps(e,t,o,n,a,{slices:l=40,across:r=40,dx:i=0,relief:s=1,hero:h=!0}){let c=n.eave,f=v=>c-n.droop*v,d=(v,x,L=0)=>{let{w:p,h:S}=Io(n,v),C=1-No(x),D=C<=0?0:.5-.5*tt(it*C),E=n.profile(D)*p*(x<0?-1:1);return xe(i+E*(1-L/3),f(v)+D*S*(1-L/4),Ms(v,D))},y=v=>{let x=1-v/l;return et(bt,Ka,x*(1.6-.6*x))};e.detail=0;let g=[];for(let v=0;v<=l;v++)g.push(y(v));g[0]=Ka+.001,e.grid(r,l,(v,x)=>{let L=v/r*2-1,p=d(g[x],L),S=g[x],C=ro((p.y-c)/3.9,0,1),D=(a(p.z*1.1+5,L*4+50)-.5)*.14+(a(p.z*4+9,L*11+70)-.5)*.05,E=xe(i,c+1.2,ro(p.z,-3,1.5)),N=p.clone().sub(E).normalize();p.addScaledVector(N,D*s),(v===0||v===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let H=.84+.3*(a(p.z*3+2,L*1.5+8)-.5)+.25*(a(p.z*.8,L*2+15)-.5),z=S>-3?S/2:-1.5-(it/2-Math.atan2(No(p.x-i)+1e-4,-(S+3)))*1.6;return{p,u:z,v:C*2.4,k:ja(1,H)*et(.8,1,Wt(0,.12,C))}},{flip:!0}),e.grid(r,2,(v,x)=>{let L=v/r*2-1,p=d(bt,L,x===0?0:.32);return p.z+=[0,.03,-.45][x],{p,u:L*3,v:x*.15,k:[.9,.7,.5][x],sheltered:!0}},{flip:!0}),e.grid(1,l,(v,x)=>{let{w:L}=Io(n,g[x]);return{p:xe(i+(v?1:-1)*L*.985,f(g[x])+.03,g[x]),u:v,v:g[x]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let m=h?13:5,w=Io(n,bt).w*.95,T=Io(n,bt).h,A=v=>{let x=0,L=1,p=No(v)/(Io(n,bt).w*.965);for(let S=0;S<18;S++){let C=(x+L)/2;n.profile(C)>p?x=C:L=C}return x*T*.985};for(let v=0;v<m;v++){let x=et(-w,w,v/m),L=et(-w,w,(v+1)/m),p=bt-.34+(h?.03*(v%2):0),S=.8+.2*a(v*3.3,4);t.color=[.066*S,.051*S,.039*S];let C=f(bt)-.12-.12*Wt(w,w*.6,No(x+L)/2),D=xe(i+x,C,p),E=xe(i+L,C,p),N=M=>Ms(bt,M/T)-bt,H=xe(i+L,f(bt)+A(L),p+N(A(L))),z=xe(i+x,f(bt)+A(x),p+N(A(x))),b=v*.37;if(t.quad(D,E,H,z,[[b,0],[b+.13,0],[b+.13,(H.y-C)/2],[b,(z.y-C)/2]]),h){let M=xe(0,0,-.04);t.quad(E,E.clone().add(M),H.clone().add(M),H,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(D.clone().add(M),D,z,z.clone().add(M),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let k=(v,x,L,p,S,C)=>{o.color=C;let D=14,E=xe(i+v,x,bt+.32),N=xe(0,0,1),H=z=>{let b=z/D*it*2,M=.62-.38*tt(b)*S;return xe(E.x+tt(b)*L,x+kt(b)*p*M+.12*tt(b)*S,E.z)};for(let z=0;z<D;z++)for(let b of[E,H(z),H(z+1)])o.vert(b,N,0,0)};t.color=[.05,.04,.032],t.detail=h?.3:.4,t.beam([xe(i-w*.72,c+.22,bt+.2),xe(i,c+.24,bt+.24),xe(i+w*.72,c+.22,bt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,h&&(k(-.62,c+.22,.72,.36,-1,[.6,.55,.52]),k(1.3,c+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([xe(i-w*.84,c+.02,bt+.3),xe(i+w*.84,c+.02,bt+.3)],[.06,.03],[0,1,0]))}function _s(e,t,o,{dx:n=0,layout:a={},hero:l=!0,sides:r=7,fat:i=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},h=o.eave,c=[.22,.18,.14],f=(k,v,x)=>k.clone().addScaledVector(v.clone().sub(k).normalize(),-x);e.color=c,e.detail=.15;let d=xe(n,.55,s.foot),y=o.hub-1.12;e.beam([xe(n-s.spruit,y,s.spruitZ),xe(n,y,s.spruitZ),xe(n+s.spruit,y,s.spruitZ)],k=>{let v=1-No(k-.5);return[.34*i*(.4+.6*v),.36*i*(.4+.6*v)]},[0,0,1]);let g=h+.3;e.beam([xe(n-s.short,g,s.shortZ),xe(n+s.short,g,s.shortZ)],[.28*i,.28*i],[0,0,1]);let m=xe(n,h+.75,Ka+1);e.shade=(k,v)=>et(.62,1,Wt(0,1.4,h+.2-v)),e.pole(d.clone().add(xe(0,-.1,-.12)),m,.24*i,.17*i,r+1,{segs:l?4:1}),e.shade=null;for(let k of[-1,1]){e.detail=.2;let v=xe(n+k*(s.spruit-.3),y,s.spruitZ-.2),x=d.clone().add(xe(k*.22,.05,.1));e.pole(x,f(v,x,.5),.135*i,.115*i,r,{segs:l?4:1,bend:.1}),e.detail=.35;let L=xe(n+k*(s.short-.25),g,s.shortZ-.18),p=d.clone().lerp(m,.09).add(xe(k*.2,0,0));e.pole(p,f(L,p,.45),.105*i,.09*i,r,{segs:l?3:1,bend:.05})}if(!l&&!a.wheel)return;e.detail=l?.55:.5;let w=xe(n,1.35,s.foot-.35),T=.42,A=l?16:8;e.pole(w.clone().add(xe(-.55,0,0)),w.clone().add(xe(.75,0,0)),.13,.11,8),e.ring(w.clone().add(xe(T,0,0)),.78,.055,[1,0,0],[0,1,0],A,l?6:4);for(let k=0;k<8;k++){let v=k*it/4+.2,x=xe(0,tt(v),kt(v));e.pole(w.clone().add(xe(T,0,0)),w.clone().add(xe(T,0,0)).addScaledVector(x,1.08),.035,.03,5)}for(let k of[-.42,.18])e.beam([xe(n+k,.05,s.foot+.1),xe(n+k,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([xe(n-.7,.12,s.foot-.1),xe(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Bs(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var ol=[.055,.043,.034],al=[.05,.04,.032],nl=[.19,.125,.09];function Gs(e,t,o,n,a){let{segs:l,r0:r=2.05,lead:i,board:s,slim:h=[1,1,1,1],edge:c,twist:f,hero:d,rnd:y}=a,g=T=>ro((T-r)/(n-r),0,1),m=T=>et(...s,g(T)),w=T=>et(...c,g(T));for(let T=0;T<4;T++){let A=z=>et(...i,g(z))*h[T],k=T*it/2,v=T%2?-.2:.2,x=(z,b,M)=>{let R=et(...f,g(b))*it/180,F=b<r?R*Wt(1,r,b):R,I=z*tt(F)+M*kt(F),P=-z*kt(F)+M*tt(F)+v;return xe(I*tt(k)-b*kt(k),I*kt(k)+b*tt(k),P)},L=z=>x(1,z,0).sub(x(0,z,0)),p=(z,b,M,R,F)=>Array.from({length:F+1},(I,P)=>x(z(et(M,R,P/F)),et(M,R,P/F),b)),S=(z,b,M)=>Array.from({length:M+1},(R,F)=>L(et(z,b,F/M))),C=xe(-kt(k),tt(k),0);e.detail=0,e.color=ol;let D=xe(tt(k),kt(k),0);e.beam([0,.5,1].map(z=>xe(-kt(k)*z*n,tt(k)*z*n,v)),z=>[et(.46,.24,z),et(.36,.17,z)],D);let E=d?3:1,N=1.85;for(let z=0;z<E;z++){let b=P=>et(A(P),m(P),(z+.5)/E),M=P=>(m(P)-A(P))/E+(d?.02:0),R=.8+.4*y();e.color=al.map(P=>P*R);let F=N+(d?y()*.12:0),I=n+(d?(y()-.5)*.12:0);e.beam(p(b,.215-.022*z,F,I,l),P=>[M(et(F,I,P)),.045],S(F,I,l))}o.detail=0,o.color=nl;let H=Vo(8,l*2);o.grid(1,H,(z,b)=>{let M=et(r+Vt.from,n+Vt.past,b/H);return{p:x(z?et(m(M),w(M),Vt.over):m(M),M,0),u:z,v:b/H}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([C.clone().multiplyScalar(1.72).setZ(v),C.clone().multiplyScalar(1.8).setZ(v)],[.465,.37],D))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([xe(0,0,-.55),xe(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,d?12:6),t){t.detail=.25,t.color=Ya,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let T=0;T<4;T++){let A=T*it/2+.6;t.pole([tt(A)*.02,kt(A)*.02,.49],[tt(A+.5)*.17,kt(A+.5)*.17,.49],.04,.03,5)}}}var va=Math.PI/180,Hs={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Is=[.195,.135,.107],sl=[.115,.078,.055],rl=[.2,.12,.085],il=[.76,.4,.12],Ns=[.15,.75,1],Vs=[1,.2,.05],ll=[.74,.7,.62],cl=.13;async function ul(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:l}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,s=[],h=dl(e),c=n.CAMERA.position,f=ks({rnd:e.rng("windmill-sailcloth")}),d=new t.DataTexture(f.data,f.width,f.height,t.RGBAFormat);d.wrapS=d.wrapT=t.ClampToEdgeWrapping,d.magFilter=t.LinearFilter,d.minFilter=t.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),d.needsUpdate=!0;let y={value:new t.Vector3(...ll)},g={value:.3},m={value:.5};for(let v of n.MILLS){let x=n.millFrame(v),L=e.rng(`windmill-${v.id}`),p=Hs[v.id]??Hs.mill3,S=v.detail==="hero",C=v.detail==="mid",D=zs(v,p.k,p.cap),E={value:1},N={value:new t.Vector2},H={},z={value:new t.Vector3(0,0,v.radius)},b={value:new t.Vector3(v.x,v.ground,v.z)},M={value:new t.Vector4(D.apothem(2.2)*1.04,D.apothem(D.top)*1.04,D.top,3.4*D.capH)},R={body:Ns.map(ie=>ie*(p.air??0)),cap:Ns.map((ie,Ce)=>.2*ie*(p.air??0)+.3*Vs[Ce]*(p.bleed??0)),yard:[0,0,0],sails:Vs.map(ie=>ie*(p.bleed??0))},F=(ie,Ce)=>{var Ke;return H[Ke=`${ie}-${Ce}`]??(H[Ke]=ml(e,ie,Ce,Ce==="sail"?{map:d}:S?h[Ce]:null,{uDetail:E,uHaze:N,uSag:z,uAir:{value:new t.Vector3(...R[ie])},uSailColor:y,uSailLight:g,uSailBright:m,uMill:b,uMillShape:M}))},I={body:{},yard:{},cap:{},sails:{}},P=(ie,Ce)=>{var at;let Ke=S||Ce==="sail"?Ce:"plain";return(at=I[ie])[Ke]??(at[Ke]=new ga(L))},B=(ie,Ce,Ke,at)=>{let lt=P(ie,Ce);return lt.detail=0,lt.shade=null,lt.tile=at??1.5,lt.color=Ke,lt},_=new t.Vector3(c[0]-v.x,0,c[2]-v.z).normalize(),W=new t.Vector3(_.z,0,-_.x),q=S?-.18:0,U=S?-.2:0,Y=[W.x*q,W.z*q],ee=[W.x*U,W.z*U],re=S?{cols:14,rows:44,relief:1}:C?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Es(B("body","thatch",Is,2),D,i,{...re,off:Y,tip:ee}),Rs(B("body","brick",rl,2),D,{off:Y,cols:S?4:2}),Ds(B("body","paint",il),D,{off:[Y[0]+ee[0],Y[1]+ee[1]],front:(v.yawDeg-p.turn)*va});let oe={n:_,r:W},be=(ie,Ce)=>e.groundHeight(v.x+ie,v.z+Ce)-v.ground;if(S){let ie=P("body","paint"),Ce=P("body","wood_weathered");As(ie,P("body","wood_tarred"),Ce,D,Y,oe),Ls(ie,Ce,D,oe,be)}else Fs(B("yard","wood_weathered"),oe,be,p.clutter);let He=S?{slices:44,across:44,relief:1}:C?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},pe=q+U;Ps(B("cap","thatch",S?sl:Is,2),P("cap","wood_tarred"),P("cap","paint"),D,i,{...He,dx:pe,hero:S}),_s(P("cap","wood_weathered"),P("cap","wood_tarred"),D,{dx:q,layout:p.tail,hero:S,sides:S?8:C?6:4,fat:S?1.15:C?1:1.15}),(S||C)&&Bs(P("cap","paint"),D,pe),Gs(P("sails","wood_weathered"),S||C?P("sails","paint"):null,P("sails","sail"),v.radius,{segs:S?10:C?5:3,...p.sail,hero:S,rnd:L});let Te=new t.Group;Te.name=v.id;let ze=new t.Group;ze.rotation.y=p.turn*va;let Ne=new t.Group,Ye=new t.Group;Ye.position.set(0,v.hub,n.MILL_HUB_OFFSET),Ye.rotation.x=-x.tilt;let Fe=new t.Group;Ye.add(Fe),Ne.add(Ye),Te.add(ze,Ne),r.add(Te);let Ve=0,me=0;for(let[ie,Ce]of[["body",ze],["yard",Te],["cap",Ne],["sails",Fe]])for(let Ke in I[ie]){let at=I[ie][Ke];if(!at.pos.length)continue;S&&h[Ke]&&(at.col=at.col.map((K,ke)=>K/hl[Ke][ke%3]));let lt=new t.Mesh(at.geometry(),F(ie,Ke));lt.name=`${v.id}-${ie}-${Ke}`,Ce.add(lt),Ve+=at.triangles,me++}s.push({m:v,f:x,root:Te,cap:Ne,sails:Fe,mats:H,uDetail:E,uHaze:N,uSag:z,uMill:b,uMillShape:M,haze:p.haze,triangles:Ve,calls:me,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let w=!1,T=()=>{let v=a.get("mills.select");return v==="All"?s:[s[Number(v.slice(5))-1]]},A=(v,x)=>L=>{if(!w)for(let p of T())p.set[v]=L,x?.(p,L)},k=(v,x,L,p,S)=>a.define({id:`mills.${v}`,tab:"Windmills",label:x,...p,onChange:A(L,S)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((v,x)=>`Mill ${x+1}`)],onChange(){let v=T()[0].set;w=!0;for(let[x,L]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${x}`)&&a.set(`mills.${x}`,v[L]);w=!1}}),k("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),k("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),k("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),k("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(v,x)=>{for(let L in v.mats)v.mats[L].color.setScalar(x*Ws)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:v=>m.value=v}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:v=>g.value=v}),k("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(v,x)=>{v.uDetail.value=x;for(let L in v.mats)v.mats[L].normalMap&&v.mats[L].normalScale.setScalar(x)}),{group:r,solids:()=>s.map(v=>{let x=v.uMillShape.value,L=v.sails.matrixWorld.elements;return{foot:v.root.position.toArray(),base:x.x,neck:x.y,top:x.z,cap:x.w,hub:[L[12],L[13],L[14]],axis:[L[8],L[9],L[10]],sails:v.m.radius}}),rotors:s.map(v=>v.sails),stats:s.map(({m:v,triangles:x,calls:L})=>({id:v.id,triangles:x,calls:L})),update(v,x){let L=l.uWindSpeed.value/n.WIND.speed,p=l.uGroundScale.value;for(let S of s){let C=l.uHaze.value.x,D=n.ATMOSPHERE.hazeDensity;S.uHaze.value.set(Math.min(C,D)*S.haze+Math.max(0,C-D),l.uHaze.value.y);let E=S.m.rpm*2*Math.PI/60*S.set.speed*L;S.spin=e.isShot?E*x:(S.spin+E*v)%(2*Math.PI),S.sails.rotation.z=(S.m.bladeDeg+S.set.angle)*va+S.spin;let N=4*cl/S.m.radius**2;S.uSag.value.x=-Math.sin(S.sails.rotation.z)*N,S.uSag.value.y=-Math.cos(S.sails.rotation.z)*N,S.cap.rotation.y=S.f.yaw+S.set.turn*va,S.root.position.set(S.m.x,S.m.ground*p,S.m.z),S.uMill.value.copy(S.root.position)}},dispose(){o.remove(r),r.traverse(v=>v.geometry?.dispose());for(let v of s)for(let x in v.mats)v.mats[x].dispose();for(let v in h)for(let x of Object.values(h[v]))x.dispose();d.dispose()}}}var wa=["thatch","brick","wood_tarred","wood_weathered"],hl={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function dl(e){let t={};for(let o of wa)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var fl=`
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
}`,pl=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Ws=.5;function ml(e,t,o,n,a){let l={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:l,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(Ws),i.name=`mill-${o}`;let s=o==="brick",h=(o==="thatch"||o==="plain"||s)&&t!=="sails";return i.onBeforeCompile=c=>{Object.assign(c.uniforms,a),e.addSharedUniforms(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let f=[];o.startsWith("wood")&&f.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),h&&f.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),f.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(f.push(pl),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?fl:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${f.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${h}-${s}-${o.startsWith("wood")}-${r}`,i}var un={};co(un,{create:()=>Sl});var To=oo(qt()),J=(e=0,t=0,o=0)=>new To.Vector3(e,t,o),qs=J(0,1,0),At=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,l=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),l,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let h=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-h:h),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],l=J();for(let r=0;r<t.length;r++){l.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(l.y)>.95?J(1,0,0):J().crossVectors(l,qs).normalize(),s=J().crossVectors(l,i).normalize();i.crossVectors(s,l);let h=[];for(let c=0;c<3;c++){let f=c/3*Math.PI*2,d=J().addScaledVector(i,Math.cos(f)).addScaledVector(s,Math.sin(f));h.push(this.vert(t[r],d.clone().multiplyScalar(o[r]),d,{...n,ref:Math.max(o[0],1e-4)}))}a.push(h)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let s=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][s]),this.tri(a[r][s],a[r+1][i],a[r+1][s])}}strip(t,o,n){let a=null;for(let l=0;l<t.length;l++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},i=n.fray?l/(t.length-1):0,s=[this.vert(t[l],J(-o[l],0,0),J(0,0,1),r,void 0,-1,i),this.vert(t[l],J(o[l],0,0),J(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,l,r){let i=[];for(let s=0;s<=n;s++){let h=r.low+(Math.PI/2-r.low)*s/n,c=[],f=s===n?1:o;for(let d=0;d<f;d++){let y=(d+s*.5)/o*Math.PI*2,[g,m]=a(y,h),w=J(t.x+Math.cos(y)*Math.cos(h)*g,t.y+Math.sin(h)*m,t.z+Math.sin(y)*Math.cos(h)*g),T=J(Math.cos(y)*Math.cos(h)/g,Math.max(0,Math.sin(h))/m,Math.sin(y)*Math.cos(h)/g).normalize();c.push(this.vert(w,J(),T,{...r,ref:1,color:l(w)},void 0,r.soft?1-s/n:0))}i.push(c)}for(let s=0;s<n;s++)for(let h=0;h<o;h++){let c=(h+1)%o,f=i[s+1];this.tri(i[s][h],f[h%f.length],i[s][c]),f.length>1&&this.tri(i[s][c],f[h],f[c])}}blade(t,o,n,a,l=gl){let r=t.length,i=null,s=J(),h=c=>a.fade?c<1-a.fade?Za*c/(1-a.fade):Za+(1-Za)*(c-1+a.fade)/a.fade:0;for(let c=0;c<r;c++){let f=c/(r-1);s.copy(t[Math.min(c+1,r-1)]).sub(t[Math.max(c-1,0)]).normalize();let d=J().copy(n).addScaledVector(s,-n.dot(s)).normalize(),y=a.normal||J().crossVectors(d,s).normalize(),g=(a.flutter||0)*f*f,m={...a,ref:o};if(c===r-1){let w=this.vert(t[c],J(),y,m,g,0,1);this.tri(i[0],i[1],w)}else{let w=o*l(f),T=[this.vert(t[c],d.clone().multiplyScalar(-w),y,m,g,-1,h(f)),this.vert(t[c],d.clone().multiplyScalar(w),y,m,g,1,h(f))];i&&(this.tri(i[0],i[1],T[0]),this.tri(T[0],i[1],T[1])),i=T}}}leaf(t,o,n,a,l,r){let i=J().copy(t).addScaledVector(o,a*.42),s=J().copy(t).addScaledVector(o,a);s.y-=a*.12;let h=J().copy(n).addScaledVector(o,-n.dot(o)).normalize(),c=r.normal||J().crossVectors(h,o).normalize(),f={...r,ref:l},d=this.vert(t,J(),c,f,0),y=this.vert(i,h.clone().multiplyScalar(l),c,f,(r.flutter||0)*.5),g=this.vert(i,h.clone().multiplyScalar(-l),c,f,(r.flutter||0)*.5),m=this.vert(s,J(),c,f,r.flutter||0);this.tri(d,y,g),this.tri(g,y,m)}build(){let t=new To.BufferGeometry,o=(n,a,l)=>t.setAttribute(n,new To.Float32BufferAttribute(a,l));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Za=.76;function gl(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var ot=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Qa=[.27,.185,.128],So=[.235,.175,.13],Zt=[.175,.1,.066],ya=[.225,.15,.1],Oo=[.21,.125,.085],vl=[.08,.155,.032],Ja=[.105,.165,.04],en=[.2,.145,.062],Wo=[.08,.118,.03],ho=[.2,.15,.056],Ot=[.27,.155,.078],tn=[.125,.16,.06],on=[.3,.135,.055];var wl=[.085,.066,.046],Os=[.056,.08,.024],fo=[.09,.158,.033],Us=[.2,.15,.04],Gt=e=>Math.min(1,Math.max(0,e)),qo=.55;function an(e,t,o,n,a,l,r=0,i=1){let s=t()*Math.PI*2,h=t(),c=(h<.6?t.range(0,.18):h<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);h>=.85&&(a*=t.range(.5,.75));let f=a*i*(h<.6?t.range(.05,.08):h<.85?t.range(.07,.1):t.range(.035,.06)),d=h<.6?[.35,.9,1,.3]:[.35,1,.85,.35],y=d.map((g,m)=>{let w=m/(d.length-1);return o.clone().addScaledVector(n,a*w*(1-.3*c*w)).add(J(Math.cos(s)*a*c*.6*w*w,-a*c*.55*w*w,Math.sin(s)*a*c*.6*w*w))});e.strip(y,d.map(g=>f*g),{...l,soft:.8,fray:i===1,refWidth:f})}function Ks(e,t,o,n,a,l){let r=t()*Math.PI*2,i=t.range(.3,1.9),s=t.range(.4,2.2),h=[0,.5,1].map(c=>J(o.x+Math.cos(r)*n*(.62*c+.1*c*c),o.y+n*.55*(i*c-s*c*c),o.z+Math.sin(r)*n*(.62*c+.1*c*c)));e.blade(h,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...l,soft:qo})}function yl(e,t,{x:o=0,z:n=0,H:a=1.8,detail:l=0,plume:r=!0,broken:i=0,leafy:s=1,plumeSize:h=1,open:c,radius:f=[.0032,.0085],glow:d=1,droop:y=0,blur:g=0,tone:m=null,foot:w=null,upright:T=!1,plumeWide:A=1,plumeGlow:k=d}){let v=t(),x=T?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),L=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,S=L+t.gauss()*.9,C=m?_e(m,Zt,t()*(w?.2:.5)):_e(_e(Qa,So,t()),Zt,Math.pow(t(),1.5)*.9),D=ot(C,t.range(.68,1.12)),E=w&&ot(w,t.range(.7,1.15)),N=w?B=>_e(E,D,Gt((B.y/a-.45)/.5)):D,H=B=>J(o+a*(x*B*Math.cos(L)+p*B*B*Math.cos(S)),a*B*(1-.5*(x+p)**2),n+a*(x*B*Math.sin(L)+p*B*B*Math.sin(S))),z=[4,3,2][l],b=[J(o,-.35,n)];for(let B=1;B<=z;B++)b.push(H(B/z));let M=t.range(...f),R=b[b.length-1].clone(),F=H(1).sub(H(.92)).normalize();if(i){let B=H(i),_=t.range(-Math.PI,Math.PI),W=t.range(-.9,.35),q=J(Math.cos(_),W,Math.sin(_)).normalize(),U=a*(1-i)*.95;b.length=0,b.push(J(o,-.35,n),H(i*.5),B,B.clone().addScaledVector(q,U*.55),B.clone().addScaledVector(q,U).add(J(0,-U*.1,0))),R=b[b.length-1].clone(),F=q}let I=b.map((B,_)=>M*(1-.25*(_/(b.length-1))));e.strip(b,I,{color:N,thin:.45*d,phase:v,open:c,soft:qo,blur:g});let P=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][l]*s);for(let B=0;B<P;B++){let _=.25+.68*(B+t())/Math.max(1,P);if(i&&_>i)break;Ks(e,t,H(_),t.range(.18,.45)*(1.1-.35*_),M*t.range(.9,1.6),{color:ot(_e(Qa,C,m?.9:.6),t.range(.65,1.1)),thin:.8*d,flutter:1,phase:v,open:c,blur:g})}r&&an(e,t,R,F,t.range(.09,.22)*(a/1.8)*h,{color:ot(_e(Oo,C,t.range(.2,.7)),t.range(.7,1)),thin:.5*k,flutter:.5,phase:v,open:c,blur:g},y,A)}var Uo=.18;function nn(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:l=.8,brokenChance:r=.06,leafy:i=1,plumeSize:s=1,vary:h=.16,open:c,radius:f,glow:d,droop:y,blur:g,tone:m,foot:w,upright:T,plumeWide:A,plumeGlow:k}){let v=new At(Uo,a);for(let x=0;x<t;x++){let L=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,S=a*(1+e.gauss()*h*.7-(e()<.2?e()*.25:0)),C=e()<r?e.range(.4,.82):0;yl(v,e,{x:Math.cos(L)*p,z:Math.sin(L)*p,H:Math.max(a*.45,Math.min(a*1.3,S)),detail:n,plume:e()<l,broken:C,leafy:i,plumeSize:s,open:c,radius:f,glow:d,droop:y,blur:g,tone:m,foot:w,upright:T,plumeWide:A,plumeGlow:k})}return v.build()}function Ko(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:l=.14,plumeChance:r=.8,plumeSize:i=1,leafy:s=1,tone:h=ya,glow:c=.7,uneven:f=1,radius:d=[.004,.0075],fill:y=3,blur:g=0}){let m=new At(Uo,n),w=_e(h,Oo,.5);for(let T=0;T<y;T++){let A=e()*Math.PI*2,k=Math.sqrt(e())*o,v=n*e.range(.6,1),x=e()*Math.PI*2,L=e.gauss()*l*1.5,p=ot(_e(w,So,e()*.3),.9+f*e.range(-.15,.15)),S=ot(_e(p,Zt,.6),.6),C=[0,.5,1].map(D=>J(Math.cos(A)*k+Math.cos(x)*L*v*D,D?v*D:-.35,Math.sin(A)*k+Math.sin(x)*L*v*D));m.blade(C,e.range(.03,.055),J(Math.cos(x+1.57),0,Math.sin(x+1.57)),{color:D=>_e(S,p,Gt(D.y/v)),thin:D=>.1+.5*c*Gt(D.y/v)**2,flutter:.3,phase:e(),normal:J(Math.cos(A)*.5,.7,Math.sin(A)*.5).normalize(),soft:.8},()=>1)}for(let T=0;T<t;T++){let A=e()*Math.PI*2,k=Math.sqrt(e())*o,v=Math.cos(A)*k,x=Math.sin(A)*k,L=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*l+(e()<.12?e.range(1,3)*l:0),S=e()*Math.PI*2,C=Math.pow(e(),3)*e.range(-.6,1.2)*l,D=S+e.gauss()*1.2,E=F=>J(v+L*(p*F*Math.cos(S)+C*F*F*Math.cos(D)),L*F*(1-.4*F*(p+Math.abs(C))**2),x+L*(p*F*Math.sin(S)+C*F*F*Math.sin(D))),N=ot(_e(h,e()<.25?Zt:So,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),H=ot(_e(N,Zt,.6),.55),z=F=>_e(H,N,Gt(F.y/L)),b=e(),M=e.range(...d);m.strip([J(v,-.35,x),E(.5),E(1)],[M,M*.85,M*.6],{color:z,thin:F=>.1+.4*c*Gt(F.y/L)**2,phase:b,soft:qo,blur:g});let R=Math.round(e.range(0,2.4)*s);for(let F=0;F<R;F++)Ks(m,e,E(e.range(.4,.92)),e.range(.2,.45),M*e.range(1.1,2),{color:ot(N,e.range(.7,1.05)),thin:.8*c,flutter:1,phase:b,blur:g});e()<r&&an(m,e,E(1),E(1).sub(E(.85)).normalize(),e.range(.1,.22)*i,{color:ot(_e(Oo,N,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*c,flutter:.6,phase:b,blur:g})}return m.build()}function zo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:l=3,vary:r=.2,fan:i=.13,tone:s=ya,glow:h=.7,uneven:c=1,foot:f=.8,tips:d=0,blur:y=0}){let g=new At(Uo,a),m=w=>w<.55?.65+w*.65:1-(w-.55)*1.5;for(let w=0;w<t;w++){let T=e()*Math.PI*2,A=Math.sqrt(e())*o,k=Math.cos(T)*A,v=Math.sin(T)*A,x=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),L=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),p=e()*Math.PI*2,S=F=>J(k+Math.cos(p)*L*x*F*(.5+.5*F),x*F,v+Math.sin(p)*L*x*F*(.5+.5*F)),C=[J(k,-.35,v)];for(let F=1;F<=l;F++)C.push(S(F/l));let D=ot(_e(s,e()<.25?Zt:So,e()*.7),1+c*e.range(-.15,.2)),E=ot(_e(D,Zt,.5),f),N=F=>_e(E,D,Gt(F.y/x)),H=F=>.12+h*Math.max(0,F.y/x)**2,z=e(),b=e()*Math.PI,M=J(Math.cos(b),0,Math.sin(b)),R=J(k/o,.7,v/o).normalize();g.blade(C,n*e.range(.45,1.3),M,{color:N,thin:H,flutter:.3,phase:z,normal:R,soft:.7,blur:y},m)}for(let w=0;w<d;w++){let T=e()*Math.PI*2,A=Math.sqrt(e())*o,k=a*e.range(.1,.2),v=J(Math.cos(T)*A,a*e.range(.78,1.04)-k*.4,Math.sin(T)*A);an(g,e,v,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),k,{color:ot(_e(s,Oo,.6),e.range(.75,1)),thin:.5*h,flutter:.5,phase:e(),blur:Math.max(y,.15)},.2)}return g.build()}function js(e,{strands:t,spread:o,width:n,H:a=1.8,fan:l=.2,tone:r=ya,glow:i=.3,foot:s=.65,fade:h=.45}){let c=new At(Uo,a),f=_e(r,_e(Zt,So,.75),.35),d=ot(_e(f,Zt,.5),s),y=J(0,.8,.6);for(let g=0;g<t;g++){let m=e()*Math.PI*2,w=Math.sqrt(e())*o,T=Math.cos(m)*w,A=Math.sin(m)*w,k=a*e.range(.5,1.1),v=e.gauss()*l,x=D=>J(T+v*k*D,k*D,A),L=e.range(.88,1.12),p=D=>ot(_e(d,f,Gt(D.y/a)),L),S=D=>.12+i*Gt(D.y/a)**2,C=e.gauss()*.35;c.blade([J(T,-.35,A),x(.4),x(.8),x(1)],n*e.range(.6,1.4),J(Math.cos(C),0,Math.sin(C)),{color:p,thin:S,flutter:.3,phase:e(),normal:y,blur:.3,fade:h},()=>1)}return c.build()}function sn(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:l=.75,size:r=1}){let i=new At(Uo,n);for(let s=0;s<t;s++){let h=e()*Math.PI*2,c=Math.sqrt(e())*o,f=J(Math.cos(h)*c,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(h)*c),d=e.range(.09,.2)*r,y=d*e.range(.22,.38),g=e()*Math.PI*2,m=e.range(.25,1.3),w=J(Math.cos(g)*Math.sin(m),Math.cos(m),Math.sin(g)*Math.sin(m)),T=[0,.5,1].map(k=>f.clone().addScaledVector(w,d*k).add(J(0,-d*.25*m*k*k,0))),A=ot(_e(Oo,e()<.5?ya:So,e.range(.1,.8)),e.range(.5,1.3));i.strip(T,[y*.6,y,y*.45],{color:A,thin:.5*l,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:y})}return i.build()}function jo(e,{blades:t,spread:o,H:n,halfWidth:a,segs:l=2,flex:r=.05,dry:i=.15,arch:s=.6,glow:h=.45,blur:c=0}){let f=new At(r,n);for(let d=0;d<t;d++){let y=e()*Math.PI*2,g=Math.sqrt(e())*o,m=y+e.gauss()*.7,w=n*e.range(.45,1.05),T=w*s*e.range(.15,1.1),A=[];for(let x=0;x<=l;x++){let L=x/l;A.push(J(Math.cos(y)*g+Math.cos(m)*T*L*L,w*(L*1.12-.12*L*L-T/w*.22*L*L)-(x===0?.06:0),Math.sin(y)*g+Math.sin(m)*T*L*L))}let k=e()<i?_e(en,Ja,e()*.7):_e(vl,Ja,e()*.7),v=J(-Math.sin(m),e.range(-.3,.3),Math.cos(m)).applyAxisAngle(qs,e.gauss()*.6);f.blade(A,a*e.range(.7,1.25),v,{color:ot(k,e.range(.75,1.2)),thin:h,flutter:.35,phase:e()*.35,soft:qo,blur:c})}return f.build()}function rn(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:l=.07,comb:r=.6,tall:i=.1,sides:s=6,flex:h=.09,tipGlow:c=1,floor:f=1,dry:d=0,blur:y=0,rim:g=0,green:m=1}){let w=new At(h,l+n),T=[fo[0]*.85,fo[1]*.85*m,fo[2]*.85],A=ot(T,f),k=[e()*6.283,e()*6.283],v=x=>[t*(1+.16*Math.sin(2*x+k[0])+.1*Math.sin(3*x+k[1])),l];w.dome(J(),s,1,v,()=>A,{low:-.5,thin:0,phase:0,open:-1,soft:g});for(let x=0;x<o;x++){let L=e()*Math.PI*2,p=Math.sqrt(e())*t,S=J(Math.cos(L)*p,l*.5*(1-(p/t)**2),Math.sin(L)*p),C=e()<i,D=n*(C?e.range(1.2,1.9):e.range(.5,1.15)),E=e.gauss()*1.2,N=C?e.range(.1,.4):r*e.range(.5,1.3),H=[0,.5,1].map(M=>J(S.x+Math.cos(E)*D*N*M,S.y+D*(M-.45*N*M*M),S.z+Math.sin(E)*D*N*M)),z=e()<d?ot(_e(en,fo,e.range(.4,.75)),.85):ot(T,e.range(.7,1.3)*(C?1.06:1)),b=_e(z,Us,e.range(.2,.6)*c);w.blade(H,a*e.range(.7,1.3),J(-Math.sin(E),e.range(-.3,.3),Math.cos(E)),{color:M=>_e(z,b,Gt((M.y-S.y)/(D*.8))**2),thin:C?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:y})}return w.build()}function $s(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:l,sides:r=6,dry:i=.08,flex:s=.12}){let h=o+a*.7,c=new At(s,h),f=g=>-(.3+.7*Gt(g.y/h)),d=[e()*6.283,e()*6.283],y=g=>[t*(1+.22*Math.sin(2*g+d[0])+.14*Math.sin(3*g+d[1])),o];c.dome(J(),r,2,y,()=>ot(fo,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let g=0;g<n;g++){let m=e()*Math.PI*2,w=Math.sqrt(e()),T=J(Math.cos(m)*w*t*.9,o*.7*(1-w*w),Math.sin(m)*w*t*.9),A=m+e.gauss()*.9,k=a*e.range(.4,1.25),v=.25+.75*w*e(),x=[0,.5,1].map(S=>J(T.x+Math.cos(A)*k*v*S,T.y+k*(S-.5*v*S*S),T.z+Math.sin(A)*k*v*S)),L=ot(e()<i?ot(_e(en,fo,e.range(.3,.7)),.8):_e(fo,Ja,e()*.3),e.range(.6,1.3)),p=_e(L,Us,e.range(.2,.6));c.blade(x,l*e.range(.7,1.4),J(-Math.sin(A),e.range(-.3,.3),Math.cos(A)),{color:S=>_e(L,p,Gt((S.y-T.y)/(k*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return c.build()}var xl={scrub:{core:Wo,blade:[Wo,_e(Wo,ho,.6)],dry:_e(ho,Ot,.5)},murky:{core:_e(Wo,Ot,.3),blade:[_e(Wo,Ot,.25),_e(ho,Ot,.45)],dry:_e(ho,Ot,.6)},withered:{core:ot(Ot,.55),blade:[_e(ho,Ot,.6),Ot],dry:Qa}},bl=.35;function $o(e,{R:t,H:o,blades:n,sides:a,rings:l,halfWidth:r,segs:i,bladeLength:s,dry:h=.06,flex:c=.05,upright:f=0,tones:d="scrub",glow:y=.5}){let g=xl[d],m=new At(c,o+s*(.6+.4*f)),w=[e()*6.283,e()*6.283],T=k=>[t*(1+.16*Math.sin(2*k+w[0])+.1*Math.sin(3*k+w[1])),o];m.dome(J(),a,l,T,k=>ot(g.core,(.5+.3*Math.max(0,k.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let A=.75*(1-.7*f);for(let k=0;k<n;k++){let v=e()*Math.PI*2,x=Math.asin(Math.pow(e(),.8)),L=J(Math.cos(v)*Math.cos(x),Math.sin(x)+bl,Math.sin(v)*Math.cos(x)).normalize(),p=J(Math.cos(v)*Math.cos(x)*t*.9,Math.sin(x)*o*.8,Math.sin(v)*Math.cos(x)*t*.9),S=v+e.gauss()*.8,C=s*e.range(.45,1.2),D=e.range(.35,.95)+.5*f,E=[];for(let H=0;H<=i;H++){let z=H/i;E.push(J(p.x+Math.cos(S)*C*A*z,p.y+C*(D*z-.55*(1-.7*f)*z*z),p.z+Math.sin(S)*C*A*z))}let N=e()<h?_e(g.dry,g.blade[1],e()*.6):_e(g.blade[0],g.blade[1],e());m.blade(E,r*e.range(.7,1.3),J(-Math.sin(S),e.range(-.3,.3),Math.cos(S)),{color:ot(N,e.range(.92,1.08)),thin:H=>.2+y*Math.max(0,H.y/m.height),flutter:.35,phase:e()*.3,normal:L,soft:qo})}return m.build()}function Ys(e,{H:t,R:o,body:n,stems:a,leaves:l,whips:r,leafSize:i=.12,detail:s=0,tree:h=!1,brown:c=0}){let f=new At(.08,t),d=[],y=(b,M,R,F)=>d.push({p:b,d:M,size:R,young:F}),g=b=>{let M=Math.min(1,Math.hypot(b.x,b.z)/o),R=Math.min(1,Math.max(0,b.y/(t*n)));return Math.min(1,.6+.3*R*R+.1*M+(b.y>t*n?.35:0))},m=[];for(let b=0;b<7;b++)m.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let w=b=>{let M=0,R=0,F=0;for(let[I,P,B]of m){let _=Math.exp(5*(Math.cos(b-I)-1));M+=P*_,R+=B*_,F+=_}return[M/F,R/F]},T=[0,1,2,3].map(()=>e()*6.283),A=b=>.5+.28*Math.sin(b.x*4.4/o+T[0])*Math.sin(b.y*6/t+T[1])+.22*Math.sin(b.z*7/o+T[2]+b.y*1.9);function k(b,M,R,F,I,P,B=.13){let _=I===0?5:I===1?3:2,W=[b.clone()],q=M.clone(),U=b.clone();for(let re=0;re<_;re++)q.add(J(e.gauss()*B,P*e.range(.4,1.2),e.gauss()*B)).normalize(),U.addScaledVector(q,R/_),W.push(U.clone());let Y=W.map((re,oe)=>F*(1-.72*(oe/_))),ee={color:ot(wl,e.range(.8,1.2)),thin:0,phase:.1,open:g};return I===0&&s===0?f.tube(W,Y,ee):f.strip(W,Y,ee),W}let v=(b,M)=>{let R=Math.min(.9999,M)*(b.length-1),F=Math.floor(R);return b[F].clone().lerp(b[F+1],R-F)},x=(b,M)=>{let R=Math.min(b.length-2,Math.floor(M*(b.length-1)));return b[R+1].clone().sub(b[R]).normalize()},L=(b,M,R,F,I)=>{for(let P=0;P<M;P++){let B=R+(1-R)*e(),_=x(b,B).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();y(v(b,B),_,F*e.range(.65,1.3),I)}},p=[];if(h){let b=k(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let M=0;M<a;M++){let R=.22+.76*((M+e()*.6)/a),F=M*2.4+e.gauss()*.3,I=(.5+.55*Math.sin(Math.PI*Math.min(1,R*1.05)))*(1+.4*Math.cos(F-2.6));p.push(k(v(b,R),J(Math.cos(F),.75,Math.sin(F)).normalize(),o*I*e.range(.85,1.2),.024,1,.13))}}else for(let b=0;b<a;b++){let M=b/a*6.283+e.gauss()*.4,R=e.range(.15,.85),[F,I]=w(M),P=J(Math.cos(M)*Math.sin(R),Math.cos(R),Math.sin(M)*Math.sin(R)),B=Math.min(t*n*I/Math.max(.35,Math.cos(R)),o*F/Math.max(.2,Math.sin(R)))*e.range(.85,1.05);p.push(k(J(Math.cos(M)*.2,-.2,Math.sin(M)*.2),P,B,e.range(.018,.034),0,.05))}let S=[];for(let b of p){let M=h?5:s===0?6:3;for(let R=0;R<M;R++){let F=.3+.7*((R+e())/M),I=e()*6.283,P=x(b,F).add(J(Math.cos(I),.35,Math.sin(I)).multiplyScalar(.8)).normalize(),B=k(v(b,F),P,(h?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);S.push(B)}}let C=[];for(let b=0;b<r;b++){let M=e()*6.283,[R,F]=w(M),I=Math.sqrt(e()),P=J(Math.cos(M)*I*o*R*.9,t*n*F*Math.sqrt(1-.8*I*I)*.8,Math.sin(M)*I*o*R*.9),B=(t-P.y)*(1-.45*I*I)*(.35+.65*F)*(.15+.85*Math.pow(e(),1.5)),_=.15+.45*I,W=k(P,J(Math.cos(M)*_+e.gauss()*.22,1,Math.sin(M)*_+e.gauss()*.22).normalize(),Math.max(.3,B),.007,1,.05,.3);C.push(W);let q=e.int(1,3);for(let U=0;U<q;U++){let Y=k(v(W,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),B*e.range(.22,.5),.004,2,.12,.3);C.push(Y),e()<.5&&C.push(k(v(Y,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),B*e.range(.1,.25),.003,2,.12,.3))}}let D=Math.round(l*(h?0:s===0?.5:.2)),E=Math.round(l*(h?.4:.1));for(let b=0;b<E/5;b++)L(e.pick(S),5,h?.4:.25,i,!1);if(C.length)for(let b=0;b<D;b++){let M=v(e.pick(C),Math.min(.99,.2+.8*Math.sqrt(e())));y(M.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(h)for(let b=0;b<l*.6;b++){let M=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));y(J(M.x*o*.95,t*.64+M.y*t*.34,M.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let N=h?J(0,t*.52,0):J(0,.1,0),H=l-d.length;for(let b=0;b<H&&!h;b++){let M=e()*6.283,[R,F]=w(M),I=Math.asin(Math.pow(e(),.8)),P=.78+.3*e()+.05*e.gauss(),B=t*n*F,_=J(N.x+Math.cos(M)*Math.cos(I)*o*R*P,N.y+Math.sin(I)*B*P,N.z+Math.sin(M)*Math.cos(I)*o*R*P);y(_,J(Math.cos(M)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(M)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!h){let b=M=>{let[R,F]=w(M),I=s===0?e.range(.76,.9):e.range(.62,.72);return[o*R*I,t*n*F*I]};f.dome(N,s===0?14:10,s===0?5:3,b,()=>ot(_e(Os,ho,c*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:M=>g(M)*.85})}let z=f.index.length;for(let b=d.length-1;b>0;b--){let M=Math.floor(e()*(b+1));[d[b],d[M]]=[d[M],d[b]]}for(let b of d){let M=g(b.p),F=J((b.p.x-N.x)/o,(b.p.y-N.y)/(t*n*(h?.4:1)),(b.p.z-N.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(h?.4:.2)).normalize(),I=A(b.p);f.leaf(b.p,b.d,J(e.gauss(),e.gauss(),e.gauss()),b.size,b.size*e.range(.26,.42),{normal:F,color:ot(_e(Os,ho,h?.3+.3*I:Math.min(1,c+I*I*.22)),e.range(.93,1.07)*(.9+.2*I)),thin:h?.6:.04+.22*Math.min(1,Math.max(0,(b.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:M})}return{geometry:f.build(),branchIndexCount:z}}var ln=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Xs(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),l=r(!0);return{material:a,sprite:l,uniforms:o,clumpUniforms:n};function r(i){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=i?"plant clumps":"plants",i&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=h=>{e.addSharedUniforms(h),Object.assign(h.uniforms,o),i&&Object.assign(h.uniforms,n);let c=(y,g,m)=>{if(!y.includes(g))throw new Error(`plant material: shader part not found: ${g}`);return y.replace(g,m)},f=h.vertexShader;f=c(f,"#include <common>",`#include <common>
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
}`),f=c(f,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),f=c(f,"#include <begin_vertex>",`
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
`),f=c(f,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),f=c(f,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),h.vertexShader=f;let d=h.fragmentShader;d=c(d,"#include <common>",`#include <common>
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
}`),d=c(d,"#include <logdepthbuf_pars_fragment>",`#include <logdepthbuf_pars_fragment>
`+wo),d=c(d,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${ln("vSoft")}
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
  // a pixel is drawn in as many of the frames as it is covered, and the gathering makes the edge soft.
  if (uGather > 0.5) kdCut = max(kdCut, kdDither());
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
  vec3 nonPerturbedNormal = normal;`),d=c(d,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),d=c(d,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),h.fragmentShader=d},s.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",s}}var Lt=128;function cn(e,t,o,n=0){let a=t.attributes.position,l=t.attributes.aSide,r=t.index.array,i=a.count,s=new Int32Array(i);for(let m=0;m<i;m++)s[m]=m;let h=m=>{for(;s[m]!==m;)s[m]=s[s[m]],m=s[m];return m};for(let m=0;m<r.length;m+=3){let w=h(r[m]);s[h(r[m+1])]=w,s[h(r[m+2])]=w}let c=new Float32Array(l.array),f=new Float32Array(a.array),d=new Uint8Array(i);for(let m=0;m<i;m++)Math.abs(c[m*3])+Math.abs(c[m*3+1])+Math.abs(c[m*3+2])>1e-9&&(d[h(m)]=1);let y=new Uint8Array(i);for(let m=n;m<r.length;m++)y[r[m]]=1;for(let m=0;m<i;m++)if(y[m])if(d[h(m)])for(let w=0;w<3;w++)f[m*3+w]+=(o-1)*c[m*3+w],c[m*3+w]*=o;else n||(f[m*3]*=o,f[m*3+2]*=o);let g=Lo(e,t);return g.setAttribute("position",new e.BufferAttribute(f,3)),g.setAttribute("aSide",new e.BufferAttribute(c,3)),g.computeBoundingSphere(),g.computeBoundingBox(),g}function Zs(e,t,o,n,a,l){let r=[],i=[Array.from(e)];for(;i.length;){let s=i.pop(),h=1/0,c=-1/0,f=1/0,d=-1/0;for(let w of s)h=Math.min(h,t[w]),c=Math.max(c,t[w]),f=Math.min(f,o[w]),d=Math.max(d,o[w]);let y=(f+d)/2,g=(c-h)/a(y),m=(d-f)/l(y);if(s.length>1&&(s.length>1.5*n(y)||g>1||m>1)){let w=g>=m?t:o;s.sort((A,k)=>w[A]-w[k]||A-k);let T=s.length>>1;i.push(s.slice(0,T),s.slice(T))}else r.push(s)}return r}function Qs(e,t,o,n){let{xs:a,ys:l,zs:r,sizes:i}=t,s=o.length,h=0,c=0,f=0,d=0,y=0;for(let R of o)h+=a[R]/s,c+=r[R]/s,f+=l[R]/s,d+=i[R*2]/s,y+=i[R*2+1]/s;let g=Math.hypot(h-e.x,c-e.z)||1,m=(h-e.x)/g,w=(c-e.z)/g,T=-w,A=m,k=1/0,v=-1/0,x=1/0,L=-1/0,p=0,S=0,C=0,D=0;for(let R of o){let F=(a[R]-h)*T+(r[R]-c)*A,I=(a[R]-e.x)*m+(r[R]-e.z)*w;k=Math.min(k,F),v=Math.max(v,F),x=Math.min(x,I),L=Math.max(L,I),p+=F*F,S+=F*(l[R]-f),C+=(I-g)*(I-g),D+=(I-g)*(l[R]-f)}let E=(R,F)=>Math.max(-F,Math.min(F,R)),N=E(S/(p+.3*s),.4),H=E(D/(C+.3*s),.4),z=f-H*(g-x),b=Math.atan2(e.y-z,x),M=(n.max.y-Math.min(0,n.min.y))*y;return{n:s,x:e.x+m*x,y:z,z:e.z+w*x,fx:m,fz:w,ax:T,az:A,front:x,spread:v-k,deep:L-x,sx:d,sy:y,pitch:b,lieAcross:N,rise:M+(L-x)*Math.max(0,Math.sin(b)+H)}}function Js(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,l=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${ln("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),h=null,c=null,f=0,d=new o.Matrix4,y=new o.Color;function g(w){if(h&&w<=f)return!1;for(let A of[h,c])A&&A.dispose();f=Math.max(8,Math.ceil(w/8)*8);let T={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};h=new o.WebGLArrayRenderTarget(Lt,Lt,f,{...T,type:o.HalfFloatType}),c=new o.WebGLArrayRenderTarget(Lt,Lt,f,{...T,type:o.UnsignedByteType});for(let A of[h,c])A.texture.wrapS=o.RepeatWrapping,A.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=h.texture,t.tClumpB.value=c.texture,!0}function m(w,T,A,k,v,x,L,p){h.texture.generateMipmaps=c.texture.generateMipmaps=p;let{xs:S,ys:C,zs:D,matrices:E,data:N}=A,H=k.length,z=Lo(o,T);z.setDrawRange(0,Math.min(T.index.count,L));let b=new o.InstancedMesh(z,s,H),M=new Float32Array(H*4),R=new Float32Array(H*3),F=0,I=v.pitch,P=[v.fx*Math.cos(I),-Math.sin(I),v.fz*Math.cos(I)],B=[v.fx*Math.sin(I),Math.cos(I),v.fz*Math.sin(I)],_=T.attributes.position.array,W=x*v.front,q=0,U=1/0,Y=-1/0,ee=0;k.forEach((pe,Te)=>{d.fromArray(E,pe*16),d.elements[12]=S[pe]-v.x,d.elements[13]=C[pe]-v.y,d.elements[14]=D[pe]-v.z,b.setMatrixAt(Te,d),M.set(N.subarray(pe*4,pe*4+4),Te*4),F+=N[pe*4+1]/H;let ze=a(S[pe],D[pe]),Ne=(a(S[pe]+.4,D[pe])-a(S[pe]-.4,D[pe]))/.8,Ye=(a(S[pe],D[pe]+.4)-a(S[pe],D[pe]-.4))/.8;R.set([ze-v.y-Ne*(S[pe]-v.x)-Ye*(D[pe]-v.z),Ne,Ye],Te*3);let Fe=d.elements;for(let Ve=0;Ve<_.length;Ve+=3){let me=Fe[0]*_[Ve]+Fe[4]*_[Ve+1]+Fe[8]*_[Ve+2]+Fe[12],ie=Fe[2]*_[Ve]+Fe[6]*_[Ve+1]+Fe[10]*_[Ve+2]+Fe[14],Ce=me*v.ax+ie*v.az,Ke=Fe[1]*_[Ve]+Fe[5]*_[Ve+1]+Fe[9]*_[Ve+2]+Fe[13]-v.lieAcross*Ce,at=me*B[0]+Ke*B[1]+ie*B[2];q=Math.max(q,Math.abs(Ce)),U=Math.min(U,at),Y=Math.max(Y,at),ee=Math.max(ee,Math.hypot(me,Ke,ie))}}),q+=W+.02,U-=W*.5+.01,Y+=W+.02,z.setAttribute("iPlant",new o.InstancedBufferAttribute(M,4)),z.setAttribute("iGround",new o.InstancedBufferAttribute(R,3)),b.frustumCulled=!1,l.add(b);let re=ee+10;r.left=-q,r.right=q,r.bottom=U,r.top=Y,r.near=.01,r.far=2*re,r.position.set(-P[0]*re,-P[1]*re,-P[2]*re),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-P[0],-P[1],-P[2]),i.uBakeWidth.value=W,i.uBakeTone.value=F,i.uBakeLie.value.set(v.ax,v.az,v.lieAcross);let oe=n.getRenderTarget(),be=n.getClearAlpha();n.getClearColor(y),n.setClearColor(0,0);for(let pe of[0,1])i.uBakeMode.value=pe,n.setRenderTarget(pe?c:h,w),n.clear(),n.render(l,r);n.setRenderTarget(oe),n.setClearColor(y,be),l.remove(b);for(let pe of Object.keys(z.attributes))pe!=="iPlant"&&pe!=="iGround"&&z.deleteAttribute(pe);z.setIndex(null),z.dispose(),b.dispose();let He=Math.cos(I);return{w:2*q,h:(Y-U)/He,y0:U/He}}return{reserve:g,bake:m,read(w){let T=new Uint8Array(Lt*Lt*4),A=n.getRenderTarget();n.setRenderTarget(c,w),n.readRenderTargetPixels(c,0,0,Lt,Lt,T);let k=new Uint16Array(Lt*Lt*4);return n.setRenderTarget(h,w),n.readRenderTargetPixels(h,0,0,Lt,Lt,k),n.setRenderTarget(A),{aux:T,color:k}},get layers(){return f},dispose(){for(let w of[h,c])w&&w.dispose();h=c=null,f=0,s.dispose()}}}function er(e){let o=[],n=[],a=[],l=[],r=[],i=[],s=[],h=[];for(let d=0;d<3;d++){let y=d/2;for(let g of[-1,1])o.push(g*.5,y,0),n.push(0,0,1),a.push(1,1,1),l.push(g*.5,0,0),r.push(y,0,0,0),i.push(0,-.5,1),s.push(g,0,0);if(d){let g=(d-1)*2;h.push(g,g+1,g+2,g+2,g+1,g+3)}}let c=new e.BufferGeometry,f=(d,y,g)=>c.setAttribute(d,new e.Float32BufferAttribute(y,g));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",l,3),f("aBend",r,4),f("aMisc",i,3),f("aSoft",s,3),c.setIndex(h),c.computeBoundingSphere(),c.computeBoundingBox(),c}var Dt=Math.PI/180,Ct=1.8,kl=4.5,Ml=3e3;async function Sl(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:l,MILLS:r,CAMERA:i}=n,{noise2:s,millLandDistance:h,shoreWobble:c,pathMask:f}=e.ground,d=e.groundHeight,{material:y,sprite:g,uniforms:m,clumpUniforms:w}=Xs(e);e.applyHaze(y),e.applyHaze(g);let T=new t.Group;T.name="vegetation";let A=[],k=[],v={leftMass:0,bedPlumes:0},x=(u,V,O)=>{let ae=Math.min(1,Math.max(0,(O-u)/(V-u)));return ae*ae*(3-2*ae)},L=(u,V)=>Math.atan2(-u,-V)/Dt,p=(u,V,O=7)=>r.every(ae=>Math.hypot(u-ae.x,V-ae.z)>O),S=new t.Matrix4,C=new t.Quaternion,D=new t.Quaternion,E=new t.Euler,N=new t.Vector3,H=new t.Vector3,z=[];function b(u,V,O,{density:ae,layer:ge=e.LAYERS.BOTH,rnd:$,keepOrder:ce=!1,over:he=Ct,leaves:de=null,share:Ae=null}){if(!O.length)return;if(!ce)for(let te=O.length-1;te>0;te--){let le=Math.floor($()*(te+1));[O[te],O[le]]=[O[le],O[te]]}let Le=new Float32Array(O.length*16),ne=new Float32Array(O.length*4),fe=new Float32Array(O.length),j=new Float32Array(O.length),X=new Float32Array(O.length),we=new Float32Array(O.length*2);O.forEach((te,le)=>{E.set(te.tz||0,0,-(te.tx||0)),C.setFromEuler(E),D.setFromAxisAngle(t.Object3D.DEFAULT_UP,te.yaw),C.multiply(D),S.compose(N.set(te.x,te.y??d(te.x,te.z),te.z),C,H.set(te.s,te.s*(te.sy||1),te.s)),S.toArray(Le,le*16),fe[le]=N.x,j[le]=N.y,X[le]=N.z,we[le*2]=H.x,we[le*2+1]=H.y,ne[le*4]=$(),ne[le*4+1]=te.c??$.range(-1,1),ne[le*4+2]=te.g??$.range(-.4,.4),ne[le*4+3]=te.open??1}),V.boundingSphere||V.computeBoundingSphere(),V.boundingBox||V.computeBoundingBox(),z.push({name:u,geometry:V,inst:{n:O.length,matrices:Le,data:ne,xs:fe,ys:j,zs:X,sizes:we},density:ae,layer:ge,over:he,leaves:de,share:Ae,id:z.length})}let M=new Set(["iPlant","iClump","iLie"]),R=[];function F(u,V,O,ae,ge,$,ce,he=null){let{matrices:de,data:Ae,xs:Le,ys:ne,zs:fe,sizes:j}=ae,X=V.boundingSphere,we=V.index.count/3/ce.over,te=(Pe,ve,ye)=>(Math.hypot(X.center.x,X.center.z)+X.radius)*Math.max(j[Pe*2],j[Pe*2+1]*.35*ve)*(1+ye)+.3,le=(Pe,ve)=>{let ye=ge[Pe],[$e,Oe]=sa(e.eye,Le[ye],fe[ye]),wt=te(ye,1,.3),dt=wt<Oe?Math.asin(wt/Oe):Math.PI;ve[0]=$e-dt,ve[1]=$e+dt,ve[2]=Oe-wt},Ge=Pe=>{let ve=Lo(t,V),ye=new t.InstancedMesh(ve,O,Pe.length),$e=new Float32Array(Pe.length*4);Pe.forEach((Oe,wt)=>{ye.setMatrixAt(wt,S.fromArray(de,Oe*16)),$e.set(Ae.subarray(Oe*4,Oe*4+4),wt*4)}),ve.setAttribute("iPlant",new t.InstancedBufferAttribute($e,4));for(let[Oe,wt,dt]of he||[]){let yt=new Float32Array(Pe.length*dt);Pe.forEach((Q,se)=>yt.set(wt.subarray(Q*dt,Q*dt+dt),se*dt)),ve.setAttribute(Oe,new t.InstancedBufferAttribute(yt,dt))}return ye.name=u,ye.layers.set($),ye.computeBoundingSphere(),ye.userData.ranks=Pe,T.add(ye),R.push(ye),ye},De=(Pe,ve)=>{Pe.bound=(ye,$e,Oe)=>{let wt=1/0,dt=-1/0;for(let yt of ve){let Q=(X.center.y+X.radius)*j[yt*2+1]*ye;wt=Math.min(wt,ne[yt]-X.radius*j[yt*2+1]),dt=Math.max(dt,Math.max(ne[yt],0)*Oe+Q*(1+$e))}Pe.block=Aa(e.eye,yt=>{for(let Q of ve)yt(Le[Q],fe[Q],te(Q,ye,$e))},wt-.3,dt+.3)},k.push(Pe)},Ee=Da(ge.length,le,we,Ml).map(Pe=>Pe.map(ve=>ge[ve])),Ze=Ee.map(Ge);if(Ee.length===1)De(e.culler.add(Ze[0],null),Ee[0]);else{let Pe=Ge(ge);e.culler.addSet(Pe,Ze.map(ve=>({mesh:ve,block:null}))).forEach((ve,ye)=>De(ve,Ee[ye])),Ze.unshift(Pe)}return A.push({...ce,name:u,meshes:Ze}),Ze}let I=(u,V,O)=>{let ae=Array.from({length:V},()=>[]);for(let ge of u)ae[Math.floor(O()*V)].push(ge);return ae};function P(u,V,O=.1,ae=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*O+V.gauss()*ae,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*O+V.gauss()*ae,u}let B=(u,V)=>l.dike.xWater+c(u,V)*.35;function _(u,V){let O=B(u,V)-u,ae=s(u*.33+12,V*.21+5),ge=s(u*.9+60,V*.75+33),$=(x(.4,.7,s(u*.3+31,V*.5+77))*2.1+.35*ge+.9*s(u*1.7+19,V*.9+4)-.3)*x(-24,-42,V)-.3*x(-34,-20,V),ce=x(-12,-17,V),he=-.35-$+ce*((s(V*.35+5,3.3)-.5)*.9+(s(V*1.1+1,7.7)-.5)*.5-1.2*x(.55,.8,s(V*.23+3,9.5))),de=1.25+(ae-.5)*1+(ge-.5)*.6,Ae=.3+.7*x(.2,.45,ge),Le=1-x(he-.2,he+.5,O),ne=x(he-.35,he+.2,O)*(1-.8*x(de*.4,de+.5,O))*(1-x(de+.6,de+1.8,O))*Ae*(1-.75*Le*x(.4,.62,s(u*1.2+13,V*1.1+8))),fe=Math.hypot(u-i.position[0],V-i.position[2]),j=O-de,X=2.2+6.8*(1-x(18,26,fe)),we=.6+.6*s(u*.17+40,V*.13+8)+.4*(ae-.5),te=1+(1-x(13,21,fe))*Math.exp(-Math.max(0,j)/1.5),le=25*Math.exp(-Math.max(0,j)/1.9)*te*x(0,.8,j)*(1-x(X-1.2,X,j))*we*(1-x(30,37,L(u,V)))*(.85+.15*x(34,27,L(u,V))),Ge=ce*(1-x(he-1.3,he-.1,O)**2)*x(he-1.5,he-1.2,O)*x(.35,.7,s(u*.8+3,V*.45+91));return{d:O,D:fe,out:j,dense:ne,loose:le,stray:Ge,over:Le,land:he}}let W=(u,V)=>(1.3+.4*s(u*.4+7,V*.3+21)+.3*s(u*1.5+41,V*1.2+2)**2)*(.88+.24*s(u*2.1+3,V*.9+57))*(.74+.32*s(V*.3+3,5.5)+.2*s(V*.08+11,2.5))*(1-.5*x(-50,-120,V));function q(){let u=e.rng("reed-belt"),V=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],O={};for(let j of V){let X=[],we=[],te=[],De=(j.z1-j.z0)*11.8,Ee=Math.max(j.dense,j.loose*30),Ze=Math.round(De*Ee*Ct);for(let Pe=0;Pe<Ze;Pe++){let ve=u.range(-13,-1.2),ye=u.range(j.z0,j.z1),$e=u()*Ee,Oe=_(ve,ye),wt=.85*Math.max(0,-d(ve,ye)),dt=1-.16*x(-22,-12,ye);if($e<j.dense*Oe.dense){let yt=(Math.min(2,dt*W(ve,ye))*(1-.3*x(.2,1.2,-Oe.d)-.15*x(-.3,1.2,Oe.out))+wt)/2.1,Q=s(ve*1.3+90,ye*.9+14),se=u()<.1?u.range(1.08,1.2):1,Se=(2.05+wt+1.5*x(12,18,Oe.D))/2.4,ue=P({x:ve,z:ye,s:Math.min(Se,yt*u.range(.8,1.1)*se),yaw:u()*6.283,thin:Oe.out>-.45,open:.5+.2*x(-.6,.6,Oe.out),c:u.gauss()*.25+(Q-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Oe.over*u.range(.05,.4),X.push(ue)}else if($e<j.dense*Oe.dense+j.loose*Oe.loose/kl){let yt=Math.min(2.2,2.6-.052*Oe.D)+.5*(1-x(.8,2.5,Oe.out))*x(18,26,Oe.D);if(yt<.9)continue;let Q=u()<.25?u.int(1,2):u.int(3,8),se=u.range(.15,.6),Se=1-.6*u()**1.3;for(let ue=0;ue<Q;ue++){let Re=u()*6.283,rt=se*Math.sqrt(u()),xt=yt*Math.max(.33,Math.min(1.08,Se*u.range(.6,1.12)))+wt,Et=P({x:ve+Math.cos(Re)*rt,z:ye+Math.sin(Re)*rt,s:xt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Et.tx+=u.range(.2,.35)*(u()<.5?-1:1),Et.tz+=u.range(-.15,.15)),we.push(Et)}}else $e<j.dense*.4*Oe.stray&&te.push(P({x:ve,z:ye,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}O[j.name]={tufts:X,loose:we,strays:te}}let ae=j=>nn(u,j),ge={density:"reed",rnd:u},$={...ge,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...$,share:()=>1-.25*Math.min(1,v.bedPlumes)},de=O.near.tufts.filter(j=>!j.thin),Ae=O.near.tufts.filter(j=>j.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((j,X,we)=>b(`reed bed near ${X}`,Ko(u,{...ce,fill:7,...j}),de.filter((te,le)=>le%we.length===X),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((j,X,we)=>b(`reed bed edge ${X}`,Ko(u,{...ce,fill:3,...j}),Ae.filter((te,le)=>le%we.length===X),$)),b("reed bed near mirror",ae({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),O.near.tufts.map(j=>({...j})),{...ge,layer:e.LAYERS.REFLECTION_ONLY});let Le={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:on,blur:.5,upright:!0},ne=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];I(O.near.loose.concat(O.side.loose),ne.length,u).forEach((j,X)=>b(`reed stalk ${X}`,ae({...Le,...ne[X]}),j,ge)),b("reed stray",ae({...Le,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),O.near.strays.concat(O.mid.strays,O.far.strays),$);let fe=j=>j.z<-60;I(O.mid.tufts.filter(j=>!fe(j)),2,u).forEach((j,X)=>b(`reed bed mid ${X}`,Ko(u,{reeds:6,spread:.4,vary:.2+.06*X,fan:.08+.05*X,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),j,ge)),b("reed loose mid",ae({...Le,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),O.mid.loose,ge),b("reed mass far",zo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),O.far.tufts.concat(O.far.loose,O.mid.tufts.filter(fe)),ge),b("reed tuft side",ae({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),O.side.tufts,ge),U(O.near.tufts,O.mid.tufts.filter(j=>!fe(j)))}function U(u,V){let O=e.rng("reed-bed-plumes"),ae=()=>v.bedPlumes,ge=(ne,fe)=>O.gauss()*.2+(s(ne*1.3+90,fe*.9+14)-.5)*.9,$=ne=>({x:ne.x+O.gauss()*.12,z:ne.z+O.gauss()*.12,s:ne.s*(.78+.24*s(ne.z*.8+31,6.6)),yaw:O()*6.283,tx:ne.tx,tz:ne.tz,c:ge(ne.x,ne.z)+1.05,g:O.range(.1,.6),open:ne.open}),ce=ne=>_(ne.x,ne.z).over<.4,he={density:"reed",rnd:O,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:ae};I(u.filter(ce).map($),2,O).forEach((ne,fe)=>b(`reed bed plumes ${fe}`,sn(O,{tufts:20,spread:.4,size:1.2,from:.25}),ne,he)),b("reed bed plumes mid",sn(O,{tufts:9,spread:.45,size:1.4,from:.3}),V.filter(ce).map($),he);let de=[],Ae=[],Le=Math.round(2520*1.5);for(let ne=0;ne<Le;ne++){let fe=O.range(-70,-11),j=B(l.dike.xWater,fe)+O.range(-.9,2.1),X=d(j,fe);if(X<-.1)continue;let we=_(j,fe),te=we.land-we.d;te>.5&&te<1.7&&O()<.25*x(.62,.75,s(j*1.1+51,fe*.7+17))?de.push(P({x:j,z:fe,y:X,s:O.range(.35,.6),yaw:O()*6.283,c:ge(j,fe)+.8,g:O.range(.1,.6),open:.6},O,.12,.1)):te>-.9&&te<.4&&O()<x(.45,.6,s(fe*.45+29,3.1))*(.4+.6*x(.3,.6,s(j*1.4+7,fe*1.2+29)))&&Ae.push({x:j,z:fe,y:X,s:O.range(1.5,2.9),sy:O.range(.8,1.15),yaw:O()*6.283,c:O.gauss()*.3-1,g:O.range(0,.5),open:.4})}b("reed clumps in grass",Ko(O,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),de,he),b("grass among reeds",jo(O,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Ae,{...he,density:"grass"})}function Y(){let u=e.rng("mill-land"),V=i.position,O=l.millShore.map(Q=>[...Q]);O[0]=[-11.5,-760],O[O.length-1]=[-150,-6];let ae=[],ge=[],$=[],ce=[],he=[],de=[],Ae=[],Le=[],ne=(Q,se)=>{let Se=L(Q,se);return x(43,48,Se)*(1-x(61,64,Se))},fe=(Q,se)=>{let Se=L(Q,se);return x(53,55.5,Se)*(1-x(60,61.5,Se))},j=(Q,se,Se)=>{let ue=L(Q,se),Re=x(17,19,ue)*(1-x(42,46,ue))*x(-106,-92,se);return .13+.045*Math.max(0,Se-2)+4*(1-Re)},X=(Q,se)=>1-x(31,36,L(Q,se)),we=(Q,se,Se)=>{let ue=L(Q,se),Re=Math.hypot(Q-V[0],se-V[2]);return ue<30.7||ue>33.8||Re>170?!0:d(Q,se)+Se<V[1]-.0128*Re-.3},te=(Q,se,Se,ue)=>{let Re=Math.hypot(Q-V[0],se-V[2]);we(Q,se,.8*Se)&&(Re<95?ae:ge).push({x:Q,z:se,s:Se,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Q=0;Q+1<O.length;Q++){let[se,Se]=O[Q],[ue,Re]=O[Q+1],rt=Math.hypot(ue-se,Re-Se),xt=-(Re-Se)/rt,Et=(ue-se)/rt,_t=Math.round(rt*34*Ct);for(let eo=0;eo<_t;eo++){let Xo=u(),Ro=u.range(-7,7),mt=se+(ue-se)*Xo+xt*Ro,gt=Se+(Re-Se)*Xo+Et*Ro,Ta=Math.hypot(mt-V[0],gt-V[2]);if(u()>Math.min(1,(42/Ta)**1.5))continue;let to=h(mt,gt);if(to<-.5||!p(mt,gt,6.5))continue;let go=s(mt*.13+80,gt*.13+14),io=s(mt*.5+8,gt*.5+54),lo=x(-31,-37,mt)*x(-55,-40,gt),Zo=ne(mt,gt),dr=x(.55,.72,s(mt*.21+5,gt*.21+61)+.1*lo+.4*lo*Zo);if(j(mt,gt,to)<.5){u()<.05?Ae.push(P({x:mt,z:gt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):to<1.5&&u()<.7*(.3+io)&&de.push({x:mt,z:gt,s:u.range(.4,.9)*(.5+go),sy:u.range(.6,1.4)*(1-.4*x(.5,1.5,to)),yaw:u()*6.283,c:-.5+1*X(mt,gt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let gn=s(mt*.3+50,gt*.3+7),vn=1+6*go+4*lo;if(u()<(.6+.4*Zo)*dr*(1-x(vn,vn+2+3*io,to))*(.25+.75*x(.4,1,to))){let mr=fe(mt,gt)*lo,wn=(.2+.3*io+.3*go+.2*lo+.15*lo*Zo+.16*mr*x(0,2,to))*u.range(.6,1.15);if(!we(mt,gt,2*wn))continue;(Ta<95?$:ce).push(P({x:mt,z:gt,s:wn,yaw:u()*6.283,c:u.gauss()*.2+(gn-.5)*.6-.7-.5*Zo+.1*X(mt,gt),g:u.range(-.3,.2)-.6*(1-X(mt,gt)),open:.8},u,.14,.09));continue}let fr=x(-.5,1.4,to),pr=(.45+1.5*go*go+.5*io*go+.35*lo)*(.55+.45*fr)*(1+.5*x(90,300,Ta));u()<.55+.6*io&&te(mt,gt,pr,{g:(io-.65)*1.2+u.gauss()*.15+.8*X(mt,gt),c:(gn-.5)*2+(io-.5)*.8+1.5+.4*X(mt,gt)+u.gauss()*.2})}}for(let Q=0;Q<3e3*Ct;Q++){let se=u.range(16,46)*Dt,Se=44*Math.pow(2.6,u()),ue=-Math.sin(se)*Se,Re=-Math.cos(se)*Se,rt=h(ue,Re),xt=j(ue,Re,rt);if(rt<.1||xt>.85||!p(ue,Re,6.5))continue;let Et=s(ue*.22+41,Re*.16+8),_t=s(ue*.7+8,Re*.5+54);u()>.45+_t||he.push({x:ue,z:Re,s:u.range(.8,1.5),sy:Math.min(2.4,xt/.17*(.35+.9*_t)),yaw:u()*6.283,c:(Et-.5)*1.2+(_t-.5)*.5+u.gauss()*.1+1.1+.8*X(ue,Re),g:(Et-.5)*.8,open:.8})}r.forEach((Q,se)=>{let Se=Math.round((se===0?90:60)*Ct);for(let ue=0;ue<Se;ue++){let Re=u()*6.283,rt=u.range(5.4,9.5),xt=s(Math.cos(Re)*2.2+20+se*9,Math.sin(Re)*2.2+20);te(Q.x+Math.cos(Re)*rt,Q.z+Math.sin(Re)*rt,(.35+.5*xt*xt)*(se===0?.6:1.1),{c:(xt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let le=Math.round(1500*Ct);for(let Q=0;Q<le;Q++){let se=u.range(2,100)*Dt,Se=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(se)*Se,Re=-Math.cos(se)*Se;if(h(ue,Re)<5||!p(ue,Re))continue;let rt=s(ue*.055+2,Re*.055+90);u()>.15+1.1*x(.3,.65,rt)||te(ue,Re,Math.min(j(ue,Re,12)*1.6,.5+.9*rt)*u.range(.7,1.3)*(1+.5*x(90,300,Se)),{g:u.range(.4,1),c:(s(ue*.12+33,Re*.12)-.5)*1+.8+u.gauss()*.2})}let Ge=Math.round(3e3*Ct);for(let Q=0;Q<Ge;Q++){let se=u.range(11,58)*Dt,Se=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(se)*Se,Re=-Math.cos(se)*Se;if(h(ue,Re)<3||!p(ue,Re,9))continue;let rt=s(ue*.045+12,Re*.045+40),xt=s(ue*.16+2,Re*.16+81),Et=104+44*(rt-.5)+16*(xt-.5);if(u()>x(Et-9,Et+12,Se)*(.2+.9*x(.25,.6,.6*xt+.4*s(ue*.09+5,Re*.09+70))))continue;let _t=x(.2,.8,s(ue*.09+12,Re*.05+40)),eo=(.12+.34*_t*(.4+rt)+.3*xt)*u.range(.6,1.2);we(ue,Re,2*eo)&&Le.push(P({x:ue,z:Re,s:eo,yaw:u()*6.283,c:(xt-.5)*.9+(rt-.5)*.9+u.gauss()*.12+.75+.35*x(130,210,Se)-.6*x(36,46,se/Dt),g:u.range(.2,.9)-.9*x(.7,1,_t),open:.8},u,.1,.06))}let De=[],Ee=Math.round(3400*Ct);for(let Q=0;Q<Ee;Q++){let se=u.range(38,78),Se=38+34*Math.sqrt(u()),ue=-Math.sin(se*Dt)*Se,Re=-Math.cos(se*Dt)*Se,rt=h(ue,Re);if(rt>3.4||rt<-6.5)continue;let xt=s(ue*.28+14,Re*.28+66),Et=x(38,41,se)*(1-x(72,78,se))*x(-6.5+2.5*xt,-3.5+2*xt,rt)*(1-.6*x(1.5,3.4,rt));if(u()>Et)continue;let _t=x(44.5,46.5,se)*(1-x(53.5,55.5,se)),eo=s(ue*1.1+3,Re*1.1+47),Xo=(1.5+.55*x(42,47,se))*(.94+.24*xt)*(.84+.34*eo)*(1-.32*_t)*u.range(.85,1.08),Ro=Math.max(d(ue,Re),-.1);De.push(P({x:ue,z:Re,y:Ro,s:(Xo-Ro)/2,yaw:u()*6.283,c:u.gauss()*.3+(xt-.5)*.8+(eo-.5)*.7-.2+.3*x(47,41,se)+.7*x(51,56,se)-.4*_t,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ze=e.rng("left-reed-mass"),Pe=De.map(Q=>{let se=L(Q.x,Q.z),Se=1-.38*x(.4,.7,s(Q.x*.17+90,Q.z*.17+12))-.16*s(Q.x*.6+7,Q.z*.6+33),ue=s(Q.x*.28+14,Q.z*.28+66),Re=s(Q.x*1.1+3,Q.z*1.1+47),rt=x(44.5,46.5,se)*(1-x(53.5,55.5,se));return{x:Q.x,z:Q.z,y:Q.y,s:Q.s*Se*1.1,yaw:se*Dt,tx:Q.tx,tz:Q.tz,c:Ze.gauss()*.06+(ue-.5)*1.1+(Re-.5)*.7-.3+.3*x(47,41,se)+.7*x(51,56,se)-.8*rt,g:Ze.range(.2,.5),open:.45}}),ve={density:"grass",rnd:u},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},$e=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];I(ae,3,u).forEach((Q,se)=>b(`bank growth ${se}`,$o(u,{...ye,...$e[se],sides:7,rings:2,segs:2}),Q,ve));let Oe=he.map(Q=>u()<X(Q.x,Q.z));["scrub","withered"].forEach((Q,se)=>b(`yard turf ${Q}`,$o(u,{...ye,tones:Q,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((Se,ue)=>Oe[ue]===(se===1)),ve)),b("bank growth far",$o(u,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ge,ve);let wt=de.map(Q=>u()<X(Q.x,Q.z));["scrub","withered"].forEach((Q,se)=>b(`yard fringe ${Q}`,$o(u,{...ye,tones:Q,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),de.filter((Se,ue)=>wt[ue]===(se===1)),ve));let dt={density:"reed",rnd:u},yt={segs:2,tone:Ot};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Q,se)=>b(`bank reed ${se}`,zo(u,{...yt,glow:.18,...Q}),$.filter((Se,ue)=>ue%2===se),dt)),b("bank reed stems",nn(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Ae,dt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Q,se)=>b(`reed stand left ${se}`,zo(u,{segs:2,tone:tn,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Q}),De.filter((Se,ue)=>ue%2===se),{...dt,share:()=>1-v.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Q,se)=>b(`reed mass left ${se}`,js(Ze,{tone:tn,glow:.3,foot:.5,...Q}),Pe.filter((Se,ue)=>ue%2===se),{density:"reed",rnd:Ze,share:()=>v.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Q,se)=>b(`reed field ${se}`,zo(u,{...yt,tone:on,glow:.05,uneven:.1,foot:1,...Q}),Le.filter((Se,ue)=>ue%2===se),{...dt,layer:e.LAYERS.MAIN_ONLY})),b("bank reed far",zo(u,{...yt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,dt)}function ee(){let u=e.rng("dike-grass"),V={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},O=[],ae=[],ge=[],$=[],ce=(te,le)=>.5*te-.85*le-.6,he=(te,le)=>1-x(-2.2,0,te+.7-(s(le*.3+14,2.7)-.5)*1.2-(s(le*1.1+5,8.1)-.5)*.5),de=te=>x(-19,-13,te),Ae=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Le=(te,le,Ge,De,Ee)=>{let Ze=Math.round((le-te)*12.2*Ge*Ct);for(let Pe=0;Pe<Ze;Pe++){let ve=u.range(-3.9,8.3),ye=u.range(te,le),$e=d(ve,ye);if($e<(ve<0?-.24:.02))continue;let Oe=f(ve,ye);if(Oe>.12&&!(Oe<.55&&u()<.25))continue;let wt=s(ve*.8+17,ye*.45+70),dt=Math.max(1-x(-2.9,-1.3,ve),x(5,7.4,ve)*.85),yt=he(ve,ye),Q=ve>-.3&&ve<2.7,se=x(-1.6,-.2,ve)*(1-x(3.4,4.6,ve)),Se={x:ve,z:ye,y:$e+.01-.04*Math.min(1,4*Math.max(Oe,f(ve-.45,ye),f(ve+.45,ye))),yaw:Ae+(s(ve*.5+9,ye*.3+41)-.5)*2.4+u.gauss()*.8,c:ce(se,yt)+.2-.3*de(ye),g:.3*se+.1-.6*de(ye),open:.6+.4*se};Se.tx=Math.atan((d(ve-.2,ye)-d(ve+.2,ye))/.4),Se.tz=Math.atan((d(ve,ye-.2)-d(ve,ye+.2))/.4);let ue=(.75+.5*wt+dt*.4)*(Q||Oe>.12?.6:1)*u.range(.8,1.2);Se.s=De?ue*1.15:ue,Se.sy=1-.55*x(5.4,7,ve),Ee.push(Se)}};Le(-34,-9.5,4.6,!1,O),Le(-160,-34,2.3,!0,ge),Le(-9.5,14,1.6,!0,$);let ne=Math.round(50.5*12.2*7.5*Ct);for(let te=0;te<ne;te++){let le=u.range(-3.9,8.3),Ge=u.range(-60,-9.5),De=d(le,Ge);if(De<(le<0?-.1:.05)||Math.max(f(le,Ge),f(le-.15,Ge),f(le+.15,Ge))>.1)continue;let Ee=le>-.3&&le<2.7,Ze=x(.25,.7,s(le*.9+44,Ge*.6+3))*(.4+.6*x(.3,.6,s(le*2.6+7,Ge*1.9+60)));if(u()>(Ee?.3:.15+.85*Ze)*x(-62,-30,Ge))continue;let Pe=Math.max(1-x(-2.9,-1.3,le),x(5,7.4,le)*.85),ve=he(le,Ge),ye=x(-1.6,-.2,le)*(1-x(3.4,4.6,le)),$e=u()<.3;ae.push({x:le,z:Ge,y:De-.01,s:(.55+1*u()**2.2)*(Ee?.55:.8+.45*Pe)*(1+.5*x(-30,-60,Ge))*($e?.7:1),sy:u.range(.7,1.3)*(1-.4*x(5.4,7,le))*($e?1.5:1),yaw:u()*6.283,c:ce(ye,ve)+($e?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*de(Ge),g:u.range(.2,.8)-.8*de(Ge),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((te,le,Ge)=>b(`turf ${le}`,rn(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...te}),O.filter((De,Ee)=>Ee%Ge.length===le),V)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((te,le,Ge)=>b(`tussock ${le}`,$s(u,te),ae.filter((De,Ee)=>Ee%Ge.length===le),V));let fe=[],j=Math.round(85*2.6*7*Ct);for(let te=0;te<j;te++){let le=u.range(-95,-10),Ge=B(l.dike.xWater,le)+u.range(-.9,1.7),De=d(Ge,le);if(De<-.12)continue;let Ee=s(Ge*.7+23,le*.38+51);u()>x(.3,.65,Ee)*(1-x(.9,1.7,Ge-B(Ge,le)))||fe.push({x:Ge,z:le,y:De,s:u.range(.9,1.8)*(.6+.8*Ee),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}b("verge tufts",jo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),fe,V),b("turf mid",rn(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ge,V),b("grass side",jo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,V);let X=[],we=Math.round(1500*Ct);for(let te=0;te<we;te++){let le=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Ge=u.range(-75,-1.5)*Dt,De=u()<.3,Ee=-Math.cos(Ge)*le,Ze=De?l.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Ge)*le,Pe=d(Ze,Ee);if(Ze<16||Pe<.02)continue;let ve=s(Ze*.05+9,Ee*.05+3);X.push({x:Ze,z:Ee,y:Pe,s:(De?.8:.4+.6*ve)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}b("field grass",jo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),X,V)}function re(){let u=e.rng("shrubs"),V=(j,X)=>{let we=i.yawDeg*Dt+Math.atan((1376-j)/2023);return{x:-Math.sin(we)*X,z:-Math.cos(we)*X}},O=(j,X,we,te=1)=>({...V(j,X),s:we,sy:te,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),ae=[O(385,51.5,1.12),O(470,53.5,.95),O(590,51.5,.98),O(655,53,.72),O(8,57,1),O(530,52,.85),O(430,50.5,.8,1.1),O(560,50.5,.78),O(626,50.5,.8,1.1),O(-50,56,.95),O(500,50.5,.72),O(352,52.5,.7),O(410,54.5,.98),O(545,55,.92),O(-160,56,1),O(605,54.5,.85),O(450,50.6,.6,.8),O(610,50,.5,.8),O(480,50.4,.6,.8),O(345,52,.5,.8)],ge=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(j=>fe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...j})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};ge.forEach((j,X)=>b(`shrub ${X}`,j.geometry,ae.filter((we,te)=>te%4===X),{...$,leaves:j}));let ce=fe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});b("small tree",ce.geometry,[O(832,109,1),O(812,113,.7)].map(j=>({...j,c:1.1,g:.8})),{...$,leaves:ce,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(j=>({...O(...j),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(j=>fe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...j})).forEach((j,X)=>b(`thicket ${X}`,j.geometry,he.filter((we,te)=>te%2===X),{...$,leaves:j}));let Ae=[],Le=(j,X,we)=>Ae.push({x:j,z:X,s:we,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((j,X)=>{if(X!==0)for(let we=0;we<8;we++){let te=u.range(-.4,Math.PI+.6),le=u.range(7,14);Le(j.x+Math.cos(te)*le,j.z+Math.sin(te)*le,(.3+.55*u()**1.5)*(1+X*.15))}});for(let j=0;j<46;j++){let X=-118*Math.pow(6,u()),we=-30.5-24*u()**1.7;p(we,X,9)&&Le(we,X,(.22+.85*u()**2.2)*(1-X/1100))}for(let j of[1110,1190,1300,1330,1445,1500]){let X=V(j+u.range(-15,15),u.range(118,170));Le(X.x,X.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(j=>fe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...j})).forEach((j,X)=>b(`bush ${X}`,j.geometry,Ae.filter((we,te)=>te%3===X),{...$,leaves:j}));function fe(j){let X=Ys(u,{...j,leaves:Math.round(j.leaves*1.6)});return X.leafIndexCount=X.geometry.index.count-X.branchIndexCount,X.over=1.6,X}}q(),Y(),ee(),re(),o.add(T);let oe=e.quality,be={reed:1,grass:oe.plants?.grass??1,shrub:oe.plants?.shrub??1},He=(u,V=1)=>{let O=.45+.55*oe.vegetation,ae=Math.min(1,Math.min(1.6,be.shrub)/u.over*O)*V;return u.branchIndexCount+Math.floor(u.leafIndexCount*ae/6)*6},pe=u=>{let V=be[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,V*1.6)*(V>1?V:1))):Math.min(u.total,Math.round(u.total/u.over*V*oe.vegetation*(u.share?u.share():1)))},Te=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ze=Te(e.quality.lod),Ne=Js(e,w),Ye=er(t),Fe={x:e.eye.x,y:i.position[1],z:e.eye.z},Ve=3,me=8,ie=(u,V)=>{let O=Math.imul(V+1,2654435761)^Math.imul(u+7,40503);return O=Math.imul(O^O>>>15,2246822507),O^=O>>>13,(O>>>0)/4294967296},Ce=()=>{let u=2*Math.tan(e.camera.fov*Dt/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ke(u,V){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[V]){let{xs:O,zs:ae,sizes:ge}=u.inst,$=u.geometry.boundingBox,ce=2*Math.max($.max.x,-$.min.x)*ge[V*2]+.2,he=!1;for(let de=-1;de<=1&&!he;de+=.25)he=f(O[V]+de*ce,ae[V])>.1||at(O[V]+de*ce,ae[V]);u.tight[V]=he?1:-1}return u.tight[V]>0}let at=(u,V)=>u>l.path.xCenter&&d(u,V)<.03;function lt(u,V){let{xs:O,zs:ae,n:ge}=u.inst,[$,ce]=ze.on?ze[u.density]:[1/0,1/0],he=[],de=[],Ae=[];for(let j=0;j<ge;j++){let X=Math.hypot(O[j]-Fe.x,ae[j]-Fe.z)*V*(u.leaves?1:.85+.3*ie(u.id,j));(X<$||X<ce&&Ke(u,j)?he:X<ce?de:Ae).push(j)}let Le=u.geometry.index.count/3,ne=(j,X)=>j.concat(X).sort((we,te)=>we-te),fe=j=>j.length*Le/u.over;return Ae.length&&fe(Ae)<3e3&&!u.leaves&&([de,Ae]=[ne(de,Ae),[]]),de.length&&fe(de)<600&&([he,de]=[ne(he,de),[]]),{whole:he,fewer:de,clumps:Ae,far:V}}let K=(u,V)=>u.whole.length===V.whole.length&&u.fewer.length===V.fewer.length;function ke(u){if(u.model)return u.model;let V=u.geometry.attributes.aMisc,O=u.geometry.attributes.aBend,ae=0,ge=0;for(let ne=0;ne<V.count;ne++)V.getZ(ne)<0&&ae++,ge=Math.max(ge,O.getX(ne));let{xs:$,zs:ce,n:he}=u.inst,de=new Float32Array(he),Ae=new Float32Array(he);for(let ne=0;ne<he;ne++){let[fe,j]=sa(e.eye,$[ne],ce[ne]);de[ne]=fe*j,Ae[ne]=j}let Le=0;for(let ne=0;ne<he;ne++)Le+=u.geometry.boundingBox.max.y*u.inst.sizes[ne*2+1]/he;return u.model={flex:V.getX(0),turf:ae>V.count/2,top:Math.max(.2,ge),tall:Le,across:de,depth:Ae}}function G(u,V,O){if(u.front>170)return[V,O];let ae=Math.atan(V/2/u.front)/Dt,ge=L(u.x-Fe.x,u.z-Fe.z);if(ge+ae<30.7||ge-ae>33.8)return[V,O];let $=Math.max(30.7-ge,ge-33.8),ce=2*u.front*Math.tan($*Dt);return ce>.4*V?[ce,O]:[V,Math.min(O,Math.max(.15,Fe.y-.0128*u.front-.3-u.y))]}let Z=(u,V)=>Math.max(f(u,V),f(u-.3,V),f(u+.3,V))>.1;function Me(u,V){let O=$=>{let ce=0;for(;ce<V/2&&f(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az)<.1&&!at(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az);)ce+=.1;return Math.min(ce,V/2)},[ae,ge]=[O(-1),O(1)];return ae+ge>V-.01?[V,0]:[Math.max(.1,ae+ge),(ge-ae)/2]}let Be=0;function We(){let u=new Set(R);for(let $ of R){T.remove($);let ce=$.geometry;for(let he of Object.keys(ce.attributes))M.has(he)||ce.deleteAttribute(he);ce.setIndex(null),ce.dispose(),$.dispose()}e.culler.drop(u),R.length=0,k.length=0,A.length=0;let V=ze.on?1/ze.mirror:1,O=[],ae=[];for(let $ of z){let ce={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},he;if($.layer===e.LAYERS.BOTH){let de=lt($,1),Ae=V===1?de:lt($,V);he=K(de,Ae)?[[e.LAYERS.BOTH,de]]:[[e.LAYERS.MAIN_ONLY,de],[e.LAYERS.REFLECTION_ONLY,Ae]]}else he=[[$.layer,lt($,$.layer===e.LAYERS.REFLECTION_ONLY?V:1)]];$.pictures=null;for(let[de,Ae]of he){if(Ae.whole.length&&F($.name,$.geometry,y,$.inst,Uint32Array.from(Ae.whole),de,ce),Ae.fewer.length){$.wide||($.wide=$.leaves?cn(t,$.geometry,1.5,$.leaves.branchIndexCount):cn(t,$.geometry,2));let Le=$.leaves?Ae.fewer:Ae.fewer.filter(ne=>ne%2===0);Le.length&&F(`${$.name} (fewer)`,$.wide,y,$.inst,Uint32Array.from(Le),de,{...ce,leafShare:.5})}if(Ae.clumps.length){let Le=ke($),ne=ze[$.density][1],fe=[[],[]],j=pe(ce),X=Ae.clumps.filter(De=>De<j);for(let De of X)Z($.inst.xs[De],$.inst.zs[De])||fe[$.inst.xs[De]<l.path.xCenter?0:1].push(De);let we=$.leaves?X.map(De=>[De]):fe.flatMap(De=>De.length?Zs(De,Le.across,Le.depth,Ee=>ze.clump*Math.min(6,Math.max(1,Ee*Ae.far/ne)),Ee=>Math.max(1,.05*Ee),Ee=>Math.max(.8,Math.min(.15*Ee,.7*Le.tall/(Fe.y/Ee+.05)))):[]);if(!we.length)continue;let te=we.map(De=>Qs(Fe,$.inst,De,$.geometry.boundingBox)),le=De=>{let Ee={kind:$,group:we[De],place:te[De],layer:ae.length};return ae.push(Ee),Ee},Ge;if($.leaves&&$.inst.n<=me)$.pictures||($.pictures=[]),Ge=we.map((De,Ee)=>$.pictures[De[0]]||($.pictures[De[0]]=le(Ee)));else{let De=te.map(Ee=>Ee.front/Ee.sy);if(!$.pictures){let Ee=we.map(($e,Oe)=>Oe).sort(($e,Oe)=>De[$e]-De[Oe]),Ze=we.map($e=>$e.length).sort(($e,Oe)=>$e-Oe)[we.length>>1],Pe=Ee.filter($e=>we[$e].length===Ze),ve=Pe.length>=Ve?Pe:Ee,ye=new Set(Array.from({length:Ve},($e,Oe)=>ve[Math.floor((Oe+.5)/Ve*ve.length)]));$.pictures=[...ye].map($e=>Object.assign(le($e),{away:De[$e]}))}Ge=De.map(Ee=>$.pictures.reduce((Ze,Pe)=>Math.abs(Math.log(Pe.away/Ee))<Math.abs(Math.log(Ze.away/Ee))?Pe:Ze))}O.push({kind:$,layer:de,groups:we,places:te,pick:Ge})}}}if(ae.length){Ne.reserve(ae.length),Be=Ce();let $=ae[ae.length-1];for(let ce of ae)Object.assign(ce,Ne.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,Be,ce.kind.leaves?He(ce.kind.leaves):1/0,ce===$))}let ge=new Map;for(let{kind:$,layer:ce,groups:he,places:de,pick:Ae}of O){let Le=ke($);ge.has(ce)||ge.set(ce,[]);let{data:ne}=$.inst;he.forEach((fe,j)=>{let X=de[j],we=Ae[j],te=we.place,[le,Ge]=G(X,Math.max(.05,X.spread+(we.w-te.spread)*(X.sx/te.sx)),we.h*(X.rise/te.rise)),[De,Ee]=$.leaves?[le,0]:Me(X,le),Ze=[0,0,0];for(let ve of fe)for(let ye=0;ye<3;ye++)Ze[ye]+=ne[ve*4+1+ye]/fe.length;let Pe=X.n/te.n*(De/le);ge.get(ce).push({front:X.front,x:X.x+Ee*X.ax,y:X.y+Ee*X.lieAcross+we.y0*(Ge/we.h),z:X.z+Ee*X.az,w:De,h:Ge,plant:[ie($.id+2e3,fe[0]),Ze[0],Ze[1],Ze[2]],clump:[we.layer,(Pe<.75?Pe:Math.max(1,Math.round(Pe)))*($.leaves||ie($.id+3e3,fe[0])<.5?1:-1),Le.flex,(Le.turf?-1:1)*Le.top],lie:X.lieAcross})})}for(let[$,ce]of ge){ce.sort((ne,fe)=>ne.front-fe.front);let he=ce.length,de={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},Ae=new Float32Array(he*4),Le=new Float32Array(he*4);ce.forEach((ne,fe)=>{S.compose(N.set(ne.x,ne.y,ne.z),C.identity(),H.set(ne.w,ne.h,ne.w)),S.toArray(de.matrices,fe*16),de.data.set(ne.plant,fe*4),de.xs[fe]=ne.x,de.ys[fe]=ne.y,de.zs[fe]=ne.z,de.sizes[fe*2]=ne.w,de.sizes[fe*2+1]=ne.h,Ae.set(ne.clump,fe*4),Le[fe*4]=ne.lie}),F("clumps",Ye,g,de,Uint32Array.from(de.xs.keys()),$,{clumps:!0,total:he,over:1,leaves:null},[["iClump",Ae,4],["iLie",Le,4]])}}We();let ft=(u,V)=>{let O=0,ae=u.length;for(;O<ae;){let ge=O+ae>>1;u[ge]<V?O=ge+1:ae=ge}return O};function Qe(){for(let u of A){let V=u.clumps?u.total:pe(u),O=u.leaves?He(u.leaves,u.leafShare):null;u.count=V;for(let ae of u.meshes)ae.count=ft(ae.userData.ranks,V),O!==null&&ae.geometry.setDrawRange(0,O),ae.userData.on=ae.count>0,ae.visible=ae.userData.on}}let ct=0,pt=()=>ze.on&&(ct=performance.now()),ht=u=>a.define({tab:"Foliage",step:.01,...u});ht({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:Ct,value:1,onChange:u=>(be.reed=u,Qe(),pt())}),ht({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:Ct,value:be.grass,onChange:u=>(be.grass=u,Qe(),pt())}),ht({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:be.shrub,onChange:u=>(be.shrub=u,Qe(),pt())}),ht({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>m.uVegHeight.value=u}),ht({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>m.uVegVariation.value=u}),ht({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>m.uVegThrough.value=u}),ht({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>m.uVegBend.value=u}),ht({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(v.leftMass=u,Qe(),pt())}),ht({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(v.bedPlumes=u,Qe(),pt())}),ht({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>m.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:oe.vegetation,onChange:u=>e.leveling()||(oe.vegetation=u,Qe(),pt())});let Tt=(u,V,O,ae,ge)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:V,value:O(ze),...ge,onChange:$=>{e.leveling()||(ae(ze,$),ct=performance.now())}}),zt={unit:"m",min:5,max:400,step:5},pn=[["lod","Simpler plants with distance",u=>u.on,(u,V)=>u.on=!!V,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,V)=>u.reed[0]=V,zt],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,V)=>u.reed[1]=V,zt],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,V)=>u.grass[0]=V,zt],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,V)=>u.grass[1]=V,zt],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,V)=>u.shrub[0]=V,zt],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,V)=>u.shrub[1]=V,zt],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,V)=>u.mirror=V,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,V)=>u.clump=V,{min:2,max:12,step:1}]];for(let u of pn)Tt(...u);Qe();let Ma="";function Sa(){let u=Math.max(1,m.uVegHeight.value),V=.3*m.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),O=Math.max(1,e.uniforms.uGroundScale.value),ae=`${u.toFixed(2)} ${V.toFixed(2)} ${O.toFixed(2)}`;if(ae!==Ma){Ma=ae;for(let ge of k)ge.bound(u,V,O)}}Sa();function Eo(){ct=0,We(),Qe(),Ma="",Sa(),e.invalidate()}let mn=()=>pt();return e.renderer.domElement.addEventListener("webglcontextrestored",mn),{group:T,update(){let u=Ce();ze.on&&!ct&&Math.abs(Math.log2(u/Be))>.4&&(ct=performance.now()),ct&&(e.isShot||performance.now()-ct>250)&&Eo(),Sa(),m.uVegPixel.value=u,w.uClumpLook.value.y=oe.msaa?.15:.4},setQuality(u){oe=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ze=Te(u.lod);for(let[V,,O]of pn)e.showQuality(`quality.${V}`,O(ze));Eo()},useLevels(u){return ze.on===u?!1:(ze.on=u,Eo(),!0)},tryLevels(u){let V=ze,O=Te(u);return JSON.stringify(O)===JSON.stringify(V)?null:(ze=O,Eo(),()=>{ze=V,Eo()})},levels:()=>({lod:ze,bakedAngle:Be,layers:Ne.layers,kinds:z.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(V=>({layer:V.layer,n:V.group.length,w:V.w,h:V.h,y0:V.y0,front:V.place.front,spread:V.place.spread,deep:V.place.deep,rise:V.place.rise}))})),entries:A.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>Ne.read(u)}),describe(){return A.map(u=>{let V=u.meshes[0],O=V.geometry,ae=Math.min(O.index.count,O.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:ae,tris:ae*u.count,pieces:u.meshes.length,reflected:V.layers.mask!==2,main:V.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",mn),o.remove(T);for(let u of A)for(let V of u.meshes)V.geometry.dispose(),V.dispose();for(let u of z)u.wide?.dispose();Ne.dispose(),Ye.dispose(),g.dispose(),y.dispose()}}}var dn={};co(dn,{create:()=>Fl});var tr={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},xa=.3,or=-1.6,Qt=8;async function ar(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:l,z0:r,w:i,h:s}=t,h=(t.x1-l)/i,c=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,d=new Uint16Array(i*s),y=Math.ceil(i/Qt),g=Math.ceil(s/Qt),m=new Float32Array((y+1)*(g+1));for(let k=0;k<=g;k++){let v=r+Math.min(k*Qt,s)*c;for(let x=0;x<=y;x++)m[k*(y+1)+x]=a(l+Math.min(x*Qt,i)*h,v)}let w=f(xa);for(let k=0;k<g;k++){for(let v=0;v<y;v++){let x=k*(y+1)+v,L=m[x],p=m[x+1],S=m[x+y+1],C=m[x+y+2],D=Math.min(L,p,S,C),E=Math.max(L,p,S,C),N=Math.min(i,(v+1)*Qt),H=Math.min(s,(k+1)*Qt),z=D>=xa?w:E-D<1e-4&&E<-1?f(D):-1;for(let b=k*Qt;b<H;b++){let M=b*i;if(z>=0){d.fill(z,M+v*Qt,M+N);continue}let R=r+(b+.5)*c;for(let F=v*Qt;F<N;F++){let I=a(l+(F+.5)*h,R);d[M+F]=f(I>xa?xa:I<or?or:I)}}}o&&await o()}let T=new n.DataTexture(d,i,s,n.RedFormat,n.HalfFloatType);T.minFilter=T.magFilter=n.LinearFilter,T.wrapS=T.wrapT=n.ClampToEdgeWrapping,T.generateMipmaps=!1,T.colorSpace=n.NoColorSpace,T.needsUpdate=!0;let A=new n.Vector4(l,r,1/(t.x1-l),1/(t.z1-r));return{texture:T,map:A}}async function nr(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(l=>setTimeout(l,0)),t=performance.now())},n=await ar(e,tr.near,o),a=await ar(e,tr.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var hn={kMin:7,kMax:44};function sr(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),l=new Float32Array(224),r=0;for(let m=0;m<56;m++){let w=7*Math.pow(6.285714285714286,(m+a())/56),T=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),A=Math.round(w*Math.cos(T)),k=Math.round(w*Math.sin(T));A===0&&k===0&&(A=1);let v=.7+.6*a();l.set([A,k,v,a()*Math.PI*2],m*4),r+=.5*v*v}for(let m=0;m<56;m++)l[m*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:l}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new o.Mesh(new o.PlaneGeometry(2,2),s);h.frustumCulled=!1;let c=new o.Scene;c.add(h);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),d=n.getRenderTarget(),y=n.getActiveCubeFace(),g=n.getActiveMipmapLevel();return n.setRenderTarget(i),n.render(c,f),n.setRenderTarget(d,y,g),h.geometry.dispose(),s.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function rr(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var Tl=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,zl=`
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
}`;function ir(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},l=new t.BufferGeometry;l.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:Tl,fragmentShader:zl,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),s=r({}),h=new t.Mesh(l,s);h.frustumCulled=!1;let c=new t.Scene;c.add(h);let f=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:c,camera:f,mesh:h,materials:[i,s]});let d=null,y=null,g=null,m=[],w={w:0,h:0,samples:-1};function T(){for(let p of[d,y,g])p&&p.dispose();d&&d.depthTexture&&d.depthTexture.dispose(),d=y=g=null}function A(p,S,C){if(p=Math.max(8,Math.round(p)),S=Math.max(8,Math.round(S)),C=Math.max(0,Math.min(C|0,o.capabilities.maxSamples||0)),d&&w.w===p&&w.h===S&&w.samples===C)return;T(),w={w:p,h:S,samples:C};let D=new t.DepthTexture(p,S);d=new t.WebGLRenderTarget(p,S,{type:t.HalfFloatType,samples:C,depthBuffer:!0,stencilBuffer:!1,depthTexture:D,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),d.texture.name="water reflection",m=[{atlas:null,y:0,h:S}];let E=[0,0],N=S;for(let z=1;z<=6;z++){N=Math.max(1,Math.ceil(N/2));let b=z&1;m.push({atlas:b,y:E[b],h:N}),E[b]+=N+2}let H={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};y=new t.WebGLRenderTarget(p,Math.max(1,E[1]),H),g=new t.WebGLRenderTarget(p,Math.max(1,E[0]),H),y.scissorTest=g.scissorTest=!0,a.tRefl.value=d.texture,a.tPyrA.value=y.texture,a.tPyrB.value=g.texture,a.uLvl.value[0].set(1,0,.5/S,1-.5/S);for(let z=1;z<=6;z++){let b=m[z],M=(b.atlas?y:g).height;a.uLvl.value[z].set(b.h/M,b.y/M,(b.y+.5)/M,(b.y+b.h-.5)/M)}}function k(p,S){let C=p.matrixWorld.elements;n.matrix.set(-C[0],C[4],C[8],C[12],C[1],-C[5],-C[9],2*S-C[13],-C[2],C[6],C[10],C[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let D=n.projectionMatrix.copy(p.projectionMatrix),E=D.elements;for(let B of[0,4,8,12,1,5,9,13])E[B]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(D).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*w.h*Math.abs(E[5]),w.h);let N=n.matrixWorld.elements,H=N[1],z=N[5],b=N[9],M=N[13]-S+.003,R=(Math.sign(H)+E[8])/E[0],F=(Math.sign(z)+E[9])/E[5],I=(1+E[10])/E[14],P=2/(H*R+z*F-b+M*I);E[2]=H*P,E[6]=z*P,E[10]=b*P+1,E[14]=M*P,n.projectionMatrixInverse.copy(D).invert(),i.uniforms.uProjXY.value.set(E[0],E[5],E[8],E[9]),i.uniforms.uProjZ.value.set(E[2],E[6],E[10],E[14])}let v=new t.Color;function x(p,S,C){if(!d)return!1;S.updateMatrixWorld();let D=S.matrixWorld.elements;if(D[13]<=C+.02)return!1;let E=S.projectionMatrix.elements,N=-Math.abs(D[1])*((1+Math.abs(E[8]))/E[0])-Math.abs(D[5])*((1+Math.abs(E[9]))/E[5])-D[9];if(S.isPerspectiveCamera&&N>=0)return!1;k(S,C);let H=o.getRenderTarget(),z=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),M=o.xr.enabled,R=o.shadowMap.autoUpdate,F=o.autoClear;o.getClearColor(v);let I=o.getClearAlpha(),P=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(d),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=P;for(let B=1;B<=6;B++){let _=m[B-1],W=m[B],q=B===1?d:_.atlas?y:g,U=W.atlas?y:g,Y=B===1?i:s;Y.uniforms.tSrc.value=q.texture,Y.uniforms.uSrc.value.copy(a.uLvl.value[B-1]),B===1&&(Y.uniforms.uSrc.value.set(1,0,0,1),Y.uniforms.tDepth.value=d.depthTexture),Y.uniforms.uTexel.value=1/q.height,Y.uniforms.uSide.value=B>=4?(B&1?1:-1)*.1*2**B/w.w:0,h.material=Y,U.viewport.set(0,W.y,w.w,W.h),U.scissor.set(0,W.y,w.w,W.h),o.setRenderTarget(U),o.render(c,f)}}finally{e.pass=P,o.setRenderTarget(H,z,b),o.xr.enabled=M,o.shadowMap.autoUpdate=R,o.autoClear=F,o.setClearColor(v,I)}return!0}function L(){T(),l.dispose(),s.dispose(),i.dispose()}return{uniforms:a,mirror:n,setSize:A,render:x,dispose:L,levels:6,overscan:1.08,get target(){return d},get atlases(){return[y,g]}}}var lr=`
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
`,Cl=`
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
}`,El=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${lr}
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
}`,Rl=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${lr}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,Dl=`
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
}`,po={VERT:Cl,WATER_FRAG:El,LAND_FRAG:Rl,BED_FRAG:Dl};var mo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],cr=680,Al=.22,Xe={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function Ll(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let s of t)n.set([s,0,i],3*a++);let l=[];for(let i=0;i<o.length-1;i++)for(let s=0;s<t.length-1;s++){let h=i*t.length+s,c=h+t.length;l.push(h,c,h+1,h+1,c,c+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(l),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function Fl(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:l}=e,r=e.CONFIG.LEVELS.water,i=await nr(e),s=sr(e),h=ir(e),c={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...c,...h.uniforms,tRipple:{value:s.texture},uLayerMat:{value:mo.map(()=>new t.Vector4)},uLayerOff:{value:mo.map(()=>new t.Vector2)},uLayerAxis:{value:mo.map(()=>new t.Vector4)},uLayerAmp:{value:mo.map(C=>C.amp)},uLayerSwell:{value:mo.map(C=>C.swell)},uLayerLane:{value:mo.map(C=>C.lane)},uReflection:{value:Xe.reflection},uDistortion:{value:Xe.distortion},uRoughness:{value:Xe.roughness},uBrightness:{value:Xe.brightness},uDepthDarkening:{value:Xe.depthDarkening},uPatches:{value:Xe.patches},uLanes:{value:Xe.lanes},uWavelets:{value:Xe.wavelets},uStreaks:{value:Xe.streaks},uFarGold:{value:Xe.farGold},uNearRed:{value:Xe.nearRed},uFarPale:{value:Xe.farPale},uLineThin:{value:Xe.lineThin},uMillMirror:{value:Xe.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Xe.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(cr,0)},uDebug:{value:+(e.options?.wdebug||0)}},d=Ll(t),y=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:po.VERT,fragmentShader:po.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),g=new t.Mesh(d,y);g.name="water",g.position.y=r,g.frustumCulled=!1,g.renderOrder=-500,g.layers.set(l.MAIN_ONLY);let m=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...c},vertexShader:po.VERT,fragmentShader:po.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),w=new t.Mesh(d,m);w.name="water land mask",w.position.y=r+.02,w.frustumCulled=!1,w.layers.set(l.REFLECTION_ONLY);let T=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:c.uGroundColor},vertexShader:po.VERT,fragmentShader:po.BED_FRAG,toneMapped:!1}),A=new t.Mesh(d,T);A.name="water bed",A.position.y=r-.12,A.frustumCulled=!1,A.renderOrder=11,A.layers.set(l.MAIN_ONLY),o.add(A,g,w);let k=(C,D,E)=>n.define({id:`water.${C}`,tab:"Water",label:D,...E});k("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Xe.reflection,onChange:C=>f.uReflection.value=C}),k("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Xe.brightness,onChange:C=>f.uBrightness.value=C}),k("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Xe.roughness,onChange:C=>f.uRoughness.value=C}),k("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Xe.distortion,onChange:C=>f.uDistortion.value=C}),k("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Xe.rippleSize}),k("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Xe.rippleSpeed}),k("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Xe.patches,onChange:C=>f.uPatches.value=C}),k("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Xe.lanes,onChange:C=>f.uLanes.value=C}),k("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Xe.wavelets,onChange:C=>f.uWavelets.value=C}),k("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Xe.streaks,onChange:C=>f.uStreaks.value=C}),k("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Xe.lineThin,onChange:C=>f.uLineThin.value=C}),k("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Xe.farGold,onChange:C=>f.uFarGold.value=C}),k("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Xe.nearRed,onChange:C=>f.uNearRed.value=C}),k("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Xe.farPale,onChange:C=>f.uFarPale.value=C}),k("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Xe.millMirror,onChange:C=>f.uMillMirror.value=C}),k("tint","Water color",{group:"Depth",type:"color",value:[...Xe.tint],scale:.25,onChange:C=>f.uTint.value.setRGB(C[0],C[1],C[2])}),k("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Xe.depthDarkening,onChange:C=>f.uDepthDarkening.value=C});let v=C=>C-Math.floor(C),x=Math.sqrt(hn.kMin*hn.kMax);function L(C){let D=a.uWindDir.value,E=Math.atan2(D.y,D.x),N=n.get("water.rippleSize"),H=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));mo.forEach((b,M)=>{let R=E+b.rot,F=Math.cos(R),I=Math.sin(R),P=b.tile*N;f.uLayerAxis.value[M].set(F,I,-I,F),f.uLayerMat.value[M].set(F/P,I/P,-I/P,F/P);let B=rr(P/x)*H*b.pace;f.uLayerOff.value[M].set(v(b.u0-B*C/P),b.v0)});let z=C*a.uWindSpeed.value*.1;f.uPatchMap.value.set(D.x*z,D.y*z,Math.max(.5,Math.sqrt(N))),f.uFray.value.set(cr/Math.sqrt(N),C*Al*H)}function p(){let C=e.quality;h.setSize(e.size.width*C.reflectionScale,e.size.height*C.reflectionScale,Math.min(4,Math.max(2,C.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:C=>e.leveling()||(e.quality.reflectionScale=C,p(),S=!1)}),L(0);let S=!1;return{mesh:g,reflection:h,framesToConverge:1,update(C,D){L(D)},prerender(){let C=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(C[0],C[5]),!(e.skipMirror&&S)){g.visible=!1,A.visible=!1;try{S=h.render(o,e.camera,r)}finally{g.visible=!0,A.visible=!0}}},resize(){p(),S=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),S=!1},dispose(){o.remove(A,g,w),d.dispose(),y.dispose(),m.dispose(),T.dispose(),h.dispose(),s.dispose(),i.dispose()}}}var{FRAME:Yo,CAMERA:Pt,SUN:ba,WIND:ka,ATMOSPHERE:Ht,LIGHT:ur,POST:Ft,QUALITY:Co}=Jo,St=Math.PI/180,Jt=["sky","terrain","windmills","vegetation","water"],Pl={sky:Na,terrain:qa,windmills:Xa,vegetation:un,water:dn},_l=qe.REVISION,fn=["low","medium","high"];function hr(e,t){let o=Co[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}function Bl(e){let t=[...Object.keys(bo),...wa].flatMap(o=>["albedo","normal","rough"].map(n=>`${o}_${n}.webp`));return Promise.all(t.map(o=>new Promise(n=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>n(a),a.src=e+o})))}async function Gl(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(G=>setTimeout(G,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),l=Co[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(E.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,h=null;En(as);let c=Tn(),f=c.uniforms,d=Fn();for(let G of e.settings||[])d.define(G);let y={taken:!1,color:new qe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:qe.NoToneMapping,target:null};function g(){y.taken||(y.taken=!0,y.autoClear=t.autoClear,t.getClearColor(y.color),y.alpha=t.getClearAlpha(),y.autoReset=t.info.autoReset,y.toneMapping=t.toneMapping,y.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=qe.NoToneMapping)}function m(){y.taken&&(y.taken=!1,t.autoClear=y.autoClear,t.setClearColor(y.color,y.alpha),t.info.autoReset=y.autoReset,t.toneMapping=y.toneMapping,t.setRenderTarget(y.target))}g();let w=new qe.Scene,T=null,A=G=>{let Z=Me=>{if(Me!==T){G(Me);for(let Be of Me.children)Z(Be)}};Z(w)},k=new qe.PerspectiveCamera(Pt.fovY,Yo.aspect,Pt.near,Pt.far);k.rotation.order="YXZ";let v={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};k.layers.enable(v.MAIN_ONLY);let x=new qe.DirectionalLight(16777215,0);w.add(x,x.target);let L=new qe.HemisphereLight(16777215,7829367,0);w.add(L);let p=Nn(t,d,{skyMask:!0}),S=new qe.TextureLoader;S.setCrossOrigin("anonymous");let C=[],D=[],E={THREE:qe,CONFIG:Jo,renderer:t,scene:w,camera:k,params:d,shared:c,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:v,pass:"main",culler:Wn(qe),eye:{x:Pt.position[0],z:Pt.position[2],facing:Pt.yawDeg*St},quality:{...Co[l]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:x,fillLight:L,rng:Ln,applyHaze:G=>oa(G,c),addSharedUniforms:G=>Dn(G,c),windStrengthAt:(G,Z)=>An(c,G,Z),groundHeight:ha,groundKind:_a,ground:{height:ha,kind:_a,pathMask:ua,millLandDistance:Pa,shoreWobble:ca,noise2:jn},loadTexture(G,Z={}){let Me,Be=new Promise(ft=>Me=ft),We=S.load(e.textureBase+G,Me,void 0,()=>{console.warn(`Kinderdijk scene: texture ${G} did not load`),Me()});return C.push(Be),D.push(We),We.colorSpace=Z.srgb?qe.SRGBColorSpace:qe.NoColorSpace,We.wrapS=We.wrapT=qe.RepeatWrapping,Z.repeat&&We.repeat.set(Z.repeat[0],Z.repeat[1]),We.anisotropy=Z.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),We},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){E.accumEpoch++,E.accumFrame=0},refreshMaterials(){A(G=>{if(G.material)for(let Z of Array.isArray(G.material)?G.material:[G.material])Z&&!Z.userData.noHaze&&oa(Z,c)})}};i(),Hl(E);let N=!1;E.leveling=()=>N,E.showQuality=(G,Z)=>{d.setDefault(G,Z);let Me=N;N=!0,d.set(G,Z),N=Me};let H=e.view||{},z=G=>Math.min(1,Math.max(.25,G>0?G:1)),b=G=>G&&G.width>0&&G.height>0?{w:Math.round(G.width),h:Math.round(G.height)}:null,M={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,soft:z(H.soft),out:b(H.out)},R={w:0,h:0},F=null;function I(G){let Z=hr(l,{width:M.cssW,height:M.cssH,dpr:M.dpr,coarse:e.coarse}),Me=Math.min(Z,M.most),Be=E.quality.drawScale===null?Me*M.soft:Me,We=Math.max(2,Math.round(M.cssW*Be)),ft=Math.max(2,Math.round(M.cssH*Be)),Qe=Math.max(2,Math.round(M.cssW*Me*M.soft)),ct=Math.max(2,Math.round(M.cssH*Me*M.soft)),pt=M.out?Math.max(We,M.out.w):We,ht=M.out?Math.max(ft,M.out.h):ft;if(!G&&We===R.w&&ft===R.h&&Qe===E.size.width&&ct===E.size.height&&p.sceneTarget){p.setShare(M.share),F&&(F.width!==pt||F.height!==ht)&&F.setSize(pt,ht);return}R.w=We,R.h=ft,E.size.width=Qe,E.size.height=ct,p.setSize(We,ft,E.quality.msaa,E.quality.drawScale===null?null:E.quality.drawScale*M.soft),p.setShare(M.share),F?F.setSize(pt,ht):(F=new qe.WebGLRenderTarget(pt,ht,{type:qe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,generateMipmaps:!1}),F.texture.name="kinderdijk output"),k.aspect=M.cssW/M.cssH;for(let Je of Jt)E.modules[Je]?.resize?.(Qe,ct);E.invalidate()}let P=G=>k.aspect>Yo.aspect?2*Math.atan(Math.tan(G*St/2)*Yo.aspect/k.aspect)/St:G;function B(){k.position.set(d.get("cam.x"),d.get("cam.y"),d.get("cam.z")),k.rotation.set(d.get("cam.pitch")*St,d.get("cam.yaw")*St,0);let G=d.get("cam.fov"),Z=G;k.aspect>Yo.aspect&&(Z=2*Math.atan(Math.tan(G*St/2)*Yo.aspect/k.aspect)/St),k.fov!==Z&&(k.fov=Z),k.updateProjectionMatrix(),k.updateMatrixWorld(!0)}let _=null,W=null,q=!1;function U(){if(!q){q=!0,h&&(h.textContent="",h.classList.remove("kd-root"),s=h=null),g();for(let G of Jt)E.modules[G]?.dispose?.();_&&_.dispose(),W&&W.before(k,null,!1),T&&w.remove(T),T=null,A(G=>{if(G.geometry&&G.geometry.dispose(),G.material)for(let Z of Array.isArray(G.material)?G.material:[G.material])Z&&Z.dispose()});for(let G of D)G.dispose();p.dispose(),F&&F.dispose(),g(),m()}}e.onTeardown&&e.onTeardown(U);let Y=async()=>{if(m(),await o(),q||a())throw new Error("Kinderdijk scene: the build was called off");g()},ee=new Set;function re(){try{E.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let G of t.compile(w,k))ee.add(G);for(let{root:G,camera:Z,mesh:Me,materials:Be,compile:We}of[...E.passes.splice(0),...p.passes()]){if(We){We();continue}let ft=Me.material;for(let Qe of Be)ee.has(Qe)||(Me.material=Qe,t.compile(G,Z),ee.add(Qe));Me.material=ft}}catch(G){console.warn("Kinderdijk scene: shaders are built by the first frame instead",G)}t.setRenderTarget(null)}E.buildShader=(G,Z)=>{try{oa(G,c),t.setRenderTarget(p.sceneTarget),t.compile(new qe.Mesh(Z,G),k,w),ee.add(G)}catch(Me){console.warn("Kinderdijk scene: a shader is built later instead",Me)}t.setRenderTarget(null)};async function oe(){let G=new Set(ee);for(;;){for(let Z of G)(t.properties.get(Z).currentProgram?.isReady()??!0)&&G.delete(Z);if(!G.size)return;await Y()}}let be=Jt.length+3;E.mirrorNeed=Jn(E);try{I(!0),B();let G=0;n(G,be),re();for(let Z of Jt)await Y(),E.modules[Z]=await Pl[Z].create(E)||{},re(),n(++G,be);_=ns(E),W=os(E),re()}catch(G){throw U(),G}let He=()=>{N||(E.quality.drawScale=d.get("quality.temporal")?d.get("quality.drawScale"):null,g(),I(!0),m())};d.on("quality.temporal",He),d.on("quality.drawScale",He),d.on("quality.still",G=>N||(E.quality.still=G)),d.onAny(G=>{G.startsWith("birds.")||G.startsWith("tools.")&&G!=="tools.quality"||(E.invalidate(),G.startsWith("cam.")||E.lookEpoch++,(G.startsWith("light.sun")||G.startsWith("sky.")||G==="light.ambient")&&(E.envDirty=!0))});let pe={0:"off",2:"2x",4:"4x"};function Te(G,Z){if(!Co[G])return!1;Z&&Z.samples!==void 0&&(r=Z.samples),l=G,Object.assign(E.quality,Co[G]),i(),E.showQuality("quality.pixelRatio",E.quality.pixelRatio),E.showQuality("quality.msaa",pe[E.quality.msaa]||"off"),E.showQuality("quality.temporal",E.quality.drawScale!==null),E.showQuality("quality.still",!!E.quality.still),E.quality.drawScale!==null&&E.showQuality("quality.drawScale",E.quality.drawScale),g();for(let Me of Jt)E.modules[Me]?.setQuality?.(E.quality);return I(!0),!0}let ze=new qe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Ne=new qe.Matrix4,Ye=-1,Fe=-1,Ve=0,me=0,ie={calls:0,triangles:0};function Ce(G,Z,Me=!1){E.time=Z,f.uTime.value=Z,B(),k.updateMatrixWorld();let Be=!ze.equals(k.matrixWorld)||!Ne.equals(k.projectionMatrix),We=Ye===E.accumEpoch&&!Be,ft=Math.abs(Z-Ve)>.5?0:Fe!==E.lookEpoch?3:void 0;Fe=E.lookEpoch,f.uMoved.value.set(Ve,R.w),Ve=Z,ze.copy(k.matrixWorld),Ne.copy(k.projectionMatrix),Ye=E.accumEpoch,E.skipMirror=We&&(E.frame&1)===1&&!_.active,t.info.reset(),E.mirrorNeed.update(k,f.uGroundScale.value===1&&(!d.has("terrain.treeLine")||d.get("terrain.treeLine")===1)),_.update(k);for(let ct of Jt)E.modules[ct]?.update?.(G,Z);for(let ct of Jt)E.modules[ct]?.prerender?.(E);E.culler.run(k);let Qe=W.before(k,p.temporal,!Be&&ft===void 0);p.render(w,k,{grainSeed:E.frame%97,bloom:E.quality.bloom,keepBloom:We&&(E.frame&1)===0,moved:Be,restart:ft,gathering:f.uGather,rotors:E.modules.windmills?.rotors,output:F,hold:Me}),Qe&&Qe(),ie.calls=t.info.render.calls,ie.triangles=t.info.render.triangles,E.frame++,E.accumFrame++}try{if(m(),await Promise.all(C),q||a())throw new Error("Kinderdijk scene: the build was called off");g(),await oe(),n(Jt.length+1,be);for(let G=0;G<D.length;G++)await Y(),D[G].image&&t.initTexture(D[G]),n(Jt.length+1+(G+1)/D.length,be);await Y(),Ce(0,0),n(be,be),m()}catch(G){throw U(),G}let Ke=()=>{let G=f.uSunDir.value,Z=G.clone().transformDirection(k.matrixWorldInverse);return{sunDir:[G.x,G.y,G.z],sunView:[Z.x,Z.y,Z.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:d.has("light.glare")?d.get("light.glare"):Ft.glare}};B(),k.updateMatrixWorld();let at=Ke(),lt={fov:uo.fovY,matrixWorld:k.matrixWorld.clone()},K=new qe.Matrix4;return{ctx:E,params:d,get quality(){return l},setQuality(G,Z){if(q)return!1;let Me=Te(G,Z);return m(),Me},resize(G,Z,Me,Be,We,ft){q||!(G>0&&Z>0)||(M.cssW=G,M.cssH=Z,M.dpr=Me||1,M.most=Be>0?Be:1/0,M.out=b(We),M.soft=z(ft),g(),I(!1),m())},setShare(G){G=Math.round(Math.min(1,Math.max(.5,G))*100)/100,G!==M.share&&(M.share=G,p.setShare(G))},get share(){return M.share},setFlock(G){_.setTexture(G)},world(G){if(q)return;let Z=Math.min(.1,Math.max(0,G||0));me+=Z,g(),Ce(Z,me,!0),m()},veil(){if(q||!p.held)return null;g();let G=p.veil();return m(),G},finish(G){q||!p.held||(g(),t.info.reset(),p.finish(G||null),ie.calls+=t.info.render.calls,ie.triangles+=t.info.render.triangles,m())},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return R.w},get height(){return R.h}},depth:{get texture(){let G=p.sceneTarget&&p.sceneTarget.depthTexture;return G||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:uo.near,far:uo.far},get light(){return{...Ke(),was:at}},get solids(){return E.modules.windmills?E.modules.windmills.solids():[]},adopt(G){q||(T&&T!==G&&w.remove(T),T=G||null,T&&w.add(T))},get built(){return{camera:lt.matrixWorld.elements.slice()}},get lens(){let G=1/Math.tan(P(lt.fov)*St/2);return{x:G/k.aspect,y:G}},get cameraMoved(){k.updateMatrixWorld();let G=Math.tan(lt.fov*St/2)/Math.tan(d.get("cam.fov")*St/2);K.copy(k.matrixWorldInverse).multiply(lt.matrixWorld);let Z=Math.abs(G-1)<1e-6;for(let Me=0;Z&&Me<16;Me++)Z=Math.abs(K.elements[Me]-(Me%5===0?1:0))<1e-6;return Z?null:{view:K.elements.slice(),zoom:G}},frame(G){if(q)return;let Z=Math.min(.1,Math.max(0,G||0));me+=Z,g(),Ce(Z,me),m()},output:{get texture(){return F.texture},get width(){return F.width},get height(){return F.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-d.get("light.glare")*2.3},get exposure(){return d.get("light.exposure")}},get grade(){return{exposure:d.get("light.exposure"),contrast:d.get("light.contrast"),saturation:d.get("light.saturation")}},setting(G,Z){return Z!==void 0&&d.set(G,Z),d.get(G)},panel(G){if(q||!G)return null;if(!s){if(!document.getElementById("kd-panel-css")){let Z=document.createElement("style");Z.id="kd-panel-css",Z.textContent=Bn,document.head.appendChild(Z)}G.classList.add("kd-root"),h=G,s=_n(G,d,{open:!1})}return s},stats(){return{time:me,calls:ie.calls,triangles:ie.triangles,size:{...E.size},quality:l,share:M.share,programs:t.info.programs?.length??0}},speedSteps(){if(q)return[];let G=E.modules,Z=()=>{E.lookEpoch++,E.invalidate()},Me=Je=>!Je||!Je.visible?null:(Je.visible=!1,()=>Je.visible=!0),Be=(Je,Tt)=>{if(!Je||!Je[Tt])return null;let zt=Je[Tt];return Je[Tt]=()=>{},()=>Je[Tt]=zt},We=(Je,Tt)=>{let zt=E.quality[Je];return zt===Tt?null:(E.quality[Je]=Tt,()=>E.quality[Je]=zt)},ft=(...Je)=>Je.some(Boolean)?()=>Je.forEach(Tt=>Tt&&Tt()):null,Qe=Je=>Je?(g(),I(!0),m(),()=>{Je(),g(),I(!0),m()}):null,ct=Je=>()=>E.quality.drawScale===null||M.share!==1?null:(p.setShare(Je),()=>p.setShare(M.share)),pt=fn[fn.indexOf(l)-1];return[["without plants",()=>Me(G.vegetation?.group)],["every plant whole",()=>G.vegetation?.useLevels?.(!1)?()=>G.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${pt})`,()=>pt&&G.vegetation?.tryLevels?G.vegetation.tryLevels(Co[pt].lod):null],["without mills",()=>Me(G.windmills?.group)],["without ground",()=>Me(G.terrain?.ground)],["without water",()=>ft(Me(G.water?.mesh),Be(G.water,"prerender"))],["water mirror image held",()=>Be(G.water,"prerender")],["still parts drawn every frame",()=>We("still",!1)],["clouds held",()=>Be(G.sky,"prerender")],["clouds worked out every second frame",()=>(E.quality.cloudEvery||1)===1?We("cloudEvery",2):null],["without glare",()=>We("bloom",!1)],["scene without edge smoothing",()=>Qe(E.quality.msaa?We("msaa",0):null)],["scene drawn at 70% size",ct(.7)],["scene drawn at 50% size",ct(.5)]].map(([Je,Tt])=>({name:Je,apply(){let zt=Tt();return zt?(Z(),()=>{zt(),Z()}):null}}))},dispose:U}}function Hl(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),l=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:l(Ht.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:l(Ht.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:l(Ht.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:l(Ht.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Ht.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*St}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Ht.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*St)});let r=()=>zn(o,Ht.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Ht.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Ht.haze,show:c=>Cn(Ht.hazeDensity*c),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Ht.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)}),r();let i=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...Do(t.get("light.sunDirection"),c));let f=t.get("light.sunColor");o.uSunColor.value.setRGB(f[0],f[1],f[2]).multiplyScalar(t.get("light.sunIntensity"));let d=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=d*d*(3-2*d)*t.get("light.sunIntensity")*3,n.color.setRGB(f[0],f[1],f[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:ba.elevationDeg,onChange:i}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:ba.azimuthDeg,onChange:i}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:l(ba.color),onChange:i}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:ba.intensity,onChange:i}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let s=()=>{let c=t.get("light.fillColor"),f=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=f*Math.PI,o.uFillLight.value.setRGB(c[0]*f,c[1]*f,c[2]*f)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:ur.fill,onChange:s}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:l(ur.fillColor),onChange:s}),s(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Ft.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Ft.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Ft.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Ft.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Ft.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Ft.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Ft.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Ft.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Ft.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Ft.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Ft.grainColor}),i();let h=Math.atan2(ka.dir[0],ka.dir[1])/St;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ka.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(h),onChange:c=>o.uWindDir.value.set(Math.sin(c*St),Math.cos(c*St))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ka.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Pt.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Pt.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Pt.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Pt.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Pt.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Pt.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return kr(Il);})();
