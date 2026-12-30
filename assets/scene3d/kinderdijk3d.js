var KinderdijkScene=(()=>{var fr=Object.create;var Xo=Object.defineProperty;var pr=Object.getOwnPropertyDescriptor;var mr=Object.getOwnPropertyNames;var gr=Object.getPrototypeOf,vr=Object.prototype.hasOwnProperty;var wr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},ro=(e,t)=>{for(var o in t)Xo(e,o,{get:t[o],enumerable:!0})},gn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of mr(t))!vr.call(e,a)&&a!==o&&Xo(e,a,{get:()=>t[a],enumerable:!(n=pr(t,a))||n.enumerable});return e};var eo=(e,t,o)=>(o=e!=null?fr(gr(e)):{},gn(t||!e||!e.__esModule?Xo(o,"default",{value:e,enumerable:!0}):o,e)),yr=e=>gn(Xo({},"__esModule",{value:!0}),e);var Wt=wr((I0,vn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");vn.exports=THREE});var G0={};ro(G0,{QUALITY_NAMES:()=>un,REVISION:()=>F0,create:()=>_0,pictureScale:()=>ir,preload:()=>P0});var Oe=eo(Wt());var Zo={};ro(Zo,{ATMOSPHERE:()=>Gt,CAMERA:()=>io,FRAME:()=>xr,LANDMARKS:()=>zr,LAYOUT:()=>Pt,LEVELS:()=>Ot,LIGHT:()=>Mr,MILLS:()=>kr,MILL_HUB_OFFSET:()=>Sa,MILL_SHAFT_TILT_DEG:()=>wn,POST:()=>Sr,QUALITY:()=>Tr,SEED:()=>Ta,SUN:()=>mo,WIND:()=>to,cameraForward:()=>br,millFrame:()=>Cr,sunDirection:()=>Co});var xr={width:2752,height:1536,aspect:1.7916666666666667},io={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function br(e=io.yawDeg,t=io.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var mo={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Co(e=mo.azimuthDeg,t=mo.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var to={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Ot={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Pt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},wn=13,Sa=3.6,kr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Gt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},Mr={fill:.18,fillColor:[.8,.9,1]},Sr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Tr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},Ta=20261222,zr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Cr(e){let t=e.yawDeg*Math.PI/180,o=wn*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*Sa,e.ground+e.hub,e.z+n[2]*Sa]}}var ft=eo(Wt());var yn=Math.PI/180;function kn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new ft.Vector2(0,1)},uWindDir:{value:new ft.Vector2(to.dir[0],to.dir[1])},uWindSpeed:{value:to.speed},uWindGust:{value:new ft.Vector3(to.gust,to.gustScale,to.gustSpeed)},uSunDir:{value:new ft.Vector3(...Co())},uSunColor:{value:new ft.Color(...mo.color).multiplyScalar(mo.intensity)},uAmbient:{value:1},uFillLight:{value:new ft.Color(0,0,0)},uSkyZenith:{value:new ft.Color(...Gt.zenith)},uSkyMid:{value:new ft.Color(...Gt.mid)},uSkyHorizon:{value:new ft.Color(...Gt.horizon)},uGlowColor:{value:new ft.Color(...Gt.glow)},uGlowShape:{value:new ft.Vector2(Gt.glowWidthDeg*yn,Math.sin(Gt.glowHeightDeg*yn))},uHaze:{value:new ft.Vector2(Gt.hazeDensity,Gt.hazeHeight)},uHazeTint:{value:new ft.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function Mn(e,t,o,n){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-n)*o}function Sn(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Rr=`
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
`,Er=`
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
`,Ar=`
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
`,xn=!1;function Tn(e){xn||(xn=!0,ft.ShaderChunk.kd_shared_pars=Rr,ft.ShaderChunk.kd_wind=Er,ft.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,ft.ShaderChunk.kd_haze=Ar)}function ea(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,l){o&&o.call(this,a,l),Object.assign(a.uniforms,zn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function zn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function Cn(e,t){Object.assign(e.uniforms,zn(t.uniforms,e.uniforms))}function Qo(e){return e-Math.floor(e)}function Jo(e,t){let o=Qo(e*.1031),n=Qo(t*.1031),a=Qo(e*.1031),l=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=l,n+=l,a+=l,Qo((o+n)*a)}function bn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,l=t-n,r=a*a*(3-2*a),i=l*l*(3-2*l),s=Jo(o,n),d=Jo(o+1,n),c=Jo(o,n+1),f=Jo(o+1,n+1);return s+(d-s)*r+(c-s)*i+(s-d-c+f)*r*i}function Rn(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,l=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*l)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*l)/a.uWindGust.value.y,s=bn(r,i)*.65+bn(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function En(e=""){let t=Ta>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,l)=>a+(l-a)*n(),n.int=(a,l)=>Math.floor(n.range(a,l+1)),n.gauss=()=>{let a=0,l=0;for(;a===0;)a=n();for(;l===0;)l=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*l)},n.pick=a=>a[Math.floor(n()*a.length)],n}var Ro=["Birds","Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function An(){let e=new Map,t=new Map,o=new Set;function n(m){if(e.has(m.id))throw new Error(`Parameter defined twice: ${m.id}`);if(!Ro.includes(m.tab))throw new Error(`Unknown tab "${m.tab}" for ${m.id}`);let y={type:"range",...m};return y.default=za(m.default!==void 0?m.default:y.value),e.set(y.id,y),y.onChange&&i(y.id,y.onChange),y}function a(m){let y=e.get(m);if(!y)throw new Error(`Unknown parameter: ${m}`);return y.value}function l(m,y,T={}){let L=e.get(m);if(!L)return!1;if(L.type==="range"){if(y=Number(y),!Number.isFinite(y))return!1;T.unclamped||(y=Math.min(L.max,Math.max(L.min,y)))}return L.value=y,T.silent||r(m,y),!0}function r(m,y){let T=t.get(m);if(T)for(let L of T)L(y,m);for(let L of o)L(m,y)}function i(m,y){return t.has(m)||t.set(m,new Set),t.get(m).add(y),()=>t.get(m).delete(y)}function s(m){return o.add(m),()=>o.delete(m)}function d(m){let y=e.get(m);y&&y.type==="button"&&r(m,!0)}function c(m){for(let y of e.values())m&&y.tab!==m||y.type==="button"||y.type==="readout"||y.noReset||l(y.id,za(y.default))}function f(m=!1){let y={};for(let T of e.values())T.type==="button"||T.type==="readout"||T.noExport||m&&JSON.stringify(T.value)===JSON.stringify(T.default)||(y[T.id]=T.value);return y}function h(m){for(let y in m)e.has(y)&&l(y,m[y])}function x(m){let y=[...e.values()].filter(T=>!m||T.tab===m);return m?y.sort((T,L)=>(T.order||0)-(L.order||0)):y}function g(m,y){let T=e.get(m);T&&(T.default=za(y))}return{define:n,get:a,set:l,on:i,onAny:s,press:d,reset:c,exportValues:f,importValues:h,list:x,setDefault:g,has:m=>e.has(m)}}function za(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Dn="kinderdijk.panel.v1";function Dr(){try{return JSON.parse(localStorage.getItem(Dn))||{}}catch{return{}}}function Lr(e){try{localStorage.setItem(Dn,JSON.stringify(e))}catch{}}function Ke(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Fr(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function ta(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function Pr(e,t=[0,0,0]){let o=Math.max(e[0],e[1],e[2]),n=o-Math.min(e[0],e[1],e[2]);if(o<=0)return[t[0],t[1],0];if(n<=1e-9)return[t[0],0,o];let a=o===e[0]?(e[1]-e[2])/n%6:o===e[1]?(e[2]-e[0])/n+2:(e[0]-e[1])/n+4;return a*=60,[a<0?a+360:a,n/o,o]}function oa(e,t,o){let n=a=>{let l=(a+e/60)%6;return o*(1-t*Math.max(0,Math.min(l,4-l,1)))};return[n(5),n(3),n(1)]}function Ln(e,t,o={}){let n=Dr(),a=o.open??!1,l=Ro.includes(n.tab)?n.tab:Ro[0],r=new Map,i=Ke("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[Ke("span",{class:"kd-toggle-dot"}),Ke("span",{text:"Debug"})]),s=Ke("div",{class:"kd-tabs",role:"tablist"}),d=Ke("div",{class:"kd-body",role:"tabpanel"}),c=Ke("span",{class:"kd-status","aria-live":"polite"}),f=Ke("button",{type:"button",class:"kd-btn",text:"Reset tab"}),h=Ke("button",{type:"button",class:"kd-btn",text:"Reset all"}),x=Ke("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),g=Ke("div",{class:"kd-footer"},[f,h,x,c]),m=Ke("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});m.hidden=!0;let y=Ke("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,d,m,g]);y.hidden=!0,e.append(i,y);let T=new Map;for(let p of Ro){let M=Ke("button",{type:"button",class:"kd-tab",role:"tab",text:p});M.addEventListener("click",()=>k(p)),T.set(p,M),s.append(M)}function L(p){a=p,y.hidden=!a,i.setAttribute("aria-expanded",String(a)),i.classList.toggle("is-open",a),a&&(v(),T.get(l).scrollIntoView({block:"nearest",inline:"center"}))}i.addEventListener("click",()=>L(!a));function k(p){l=p,n.tab=p,Lr(n),v(),T.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function v(){for(let[S,A]of T)A.classList.toggle("is-active",S===l),A.setAttribute("aria-selected",String(S===l));r.clear(),d.textContent="",m.hidden=!0;let p=t.list(l).filter(S=>!S.hidden);if(!p.length){d.append(Ke("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let M=null;for(let S of p)S.group&&S.group!==M&&(M=S.group,d.append(Ke("h3",{class:"kd-group",text:M}))),d.append(w(S)),S.note&&d.append(Ke("p",{class:"kd-note",text:S.note}))}function w(p){let M=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let E=Ke("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return E.addEventListener("click",()=>t.press(p.id)),Ke("div",{class:"kd-row kd-row-button"},[E])}let S=Ke("label",{class:"kd-label",for:M,text:p.label});if(p.type==="readout"){let E=Ke("output",{class:"kd-readout",id:M});return r.set(p.id,()=>E.textContent=String(t.get(p.id))),r.get(p.id)(),Ke("div",{class:"kd-row"},[S,E])}if(p.type==="toggle"){let E=Ke("input",{type:"checkbox",id:M,class:"kd-check"});return E.addEventListener("change",()=>t.set(p.id,E.checked)),r.set(p.id,()=>E.checked=!!t.get(p.id)),r.get(p.id)(),Ke("div",{class:"kd-row kd-row-toggle"},[S,E])}if(p.type==="select"){let E=Ke("select",{id:M,class:"kd-select"});for(let b of p.options){let D=typeof b=="object"?b.value:b,F=typeof b=="object"?b.label:b;E.append(Ke("option",{value:D,text:F}))}return E.addEventListener("change",()=>t.set(p.id,E.value)),r.set(p.id,()=>E.value=String(t.get(p.id))),r.get(p.id)(),Ke("div",{class:"kd-row"},[S,E])}if(p.type==="color"){let E=p.scale??1,b=Ke("span",{class:"kd-color-chip"}),D=Ke("button",{type:"button",id:M,class:"kd-color","aria-expanded":"false","aria-controls":`${M}-hsb`},[b]),F=Ke("div",{class:"kd-hsb",id:`${M}-hsb`});F.hidden=!0;let B=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],V=[0,0,0],P=!1,G=()=>t.get(p.id).map(_=>Math.min(1,Math.max(0,_/E)));return B.forEach((_,W)=>{let q=`${M}-${_.name.toLowerCase()}`;_.input=Ke("input",{type:"range",id:q,class:"kd-range",min:0,max:_.max,step:_.step}),_.out=Ke("output",{class:"kd-value",for:q}),_.input.addEventListener("input",()=>{V[W]=parseFloat(_.input.value),P=!0,t.set(p.id,oa(...V).map(K=>K*E)),P=!1}),F.append(Ke("label",{class:"kd-label",for:q,text:_.name}),_.input,_.out)}),D.addEventListener("click",()=>{F.hidden=!F.hidden,D.setAttribute("aria-expanded",String(!F.hidden))}),r.set(p.id,()=>{let _=G();b.style.background=ta(_),P||(V=Pr(_,V));let[W,q,K]=V;B.forEach((Y,oe)=>{P||(Y.input.value=V[oe]),Y.out.textContent=oe===0?`${Math.round(W)}${Y.unit}`:`${Math.round(V[oe]*100)}${Y.unit}`}),B[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),B[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${ta(oa(W,0,K))}, ${ta(oa(W,1,K))})`),B[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${ta(oa(W,q,1))})`)}),r.get(p.id)(),Ke("div",{class:"kd-row kd-row-color"},[S,D,F])}let A=p.curve||0,z=Ke("input",{type:"range",id:M,class:"kd-range",...A?{min:0,max:1,step:.002}:{min:p.min,max:p.max,step:p.step??.01}}),N=Ke("output",{class:"kd-value",for:M}),H=p.step??.01;return z.addEventListener("input",()=>{let E=parseFloat(z.value);t.set(p.id,A?Math.round((p.min+(p.max-p.min)*E**A)/H)*H:E)}),r.set(p.id,()=>{let E=t.get(p.id);(!A||document.activeElement!==z)&&(z.value=A?((E-p.min)/(p.max-p.min))**(1/A):E),N.textContent=p.show?p.show(E):Fr(E,H)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),Ke("div",{class:"kd-row kd-row-range"},[S,z,N])}t.onAny(p=>{let M=r.get(p);M&&M()});function R(p){c.textContent=p,clearTimeout(R.t),R.t=setTimeout(()=>c.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(l),R(`${l} reset`)}),h.addEventListener("click",()=>{t.reset(),R("All reset")}),x.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),R("Copied")}catch{m.hidden=!1,m.value=p,m.focus(),m.select(),R("Select and copy")}}),L(a),{setOpen:L,selectTab:k,refresh:v,get isOpen(){return a},get activeTab(){return l},setVisible(p){e.style.display=p?"":"none"}}}var Fn=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var ot=eo(Wt());var nt=eo(Wt()),_n=16;function Pn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var Br=Array.from({length:_n},(e,t)=>[Pn(t+1,2)-.5,Pn(t+1,3)-.5]),Gr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Hr=`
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
}`;function Bn(e){let t=new nt.ShaderMaterial({vertexShader:Gr,fragmentShader:Hr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new nt.Vector3},uHub:{value:Array.from({length:5},()=>new nt.Vector2)},uTurn:{value:Array.from({length:5},()=>new nt.Vector4)},uFull:{value:new nt.Vector2(1,1)},uSmall:{value:new nt.Vector2(1,1)},uShift:{value:new nt.Vector2},uTake:{value:new nt.Vector4(.2,1,0,1.25)},uUnproject:{value:new nt.Matrix4},uPastVP:{value:new nt.Matrix4},uEye:{value:new nt.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new nt.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,l=0,r=0,i=new nt.Matrix4,s=new nt.Matrix4,d=[];function c(f){let{x:h,y:x}=o.uFull.value;f.forEach((g,m)=>{if(m>=o.uHub.value.length)return;let y=g.rotation.z,T=Math.atan2(Math.sin((d[m]??y)-y),Math.cos((d[m]??y)-y));d[m]=y;let L=s.multiplyMatrices(i,g.parent.matrixWorld).elements,k=(_,W)=>{let q=L[3]*_+L[7]*W+L[15];return[((L[0]*_+L[4]*W+L[12])/q*.5+.5)*h,((L[1]*_+L[5]*W+L[13])/q*.5+.5)*x]},v=k(0,0),w=k(1,0),R=k(0,1),p=w[0]-v[0],M=R[0]-v[0],S=w[1]-v[1],A=R[1]-v[1],z=p*A-M*S||1e-9,N=Math.cos(T)-1,H=Math.sin(T),E=A/z,b=-M/z,D=-S/z,F=p/z,B=N*E-H*D,V=N*b-H*F,P=H*E+N*D,G=H*b+N*F;o.uHub.value[m].set(v[0],v[1]),o.uTurn.value[m].set(p*B+M*P,p*V+M*G,S*B+A*P,S*V+A*G)})}return{material:t,uniforms:o,setSize(f,h){this.release();let x={type:nt.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:nt.LinearFilter,magFilter:nt.LinearFilter,generateMipmaps:!1};n=[new nt.WebGLRenderTarget(f,h,x),new nt.WebGLRenderTarget(f,h,x)],o.uFull.value.set(f,h)},restart(f=0){l=Math.min(l,f)},shift(f,h,x){let g=Br[r%_n];r++,o.uShift.value.set(g[0],g[1]),o.uSmall.value.set(h,x);let m=f.projectionMatrix.elements;return m[8]-=2*g[0]/h,m[9]-=2*g[1]/x,o.uShift.value},gather(f,h,x,g,m,y=null){return o.tNow.value=f,o.tDepth.value=y,o.uSky.value=y?1:0,o.uRange.value.set(x.near,x.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(l+1)>.06?1/(l+1):0,o.uTake.value.z=g&&l>0?1:0,i.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),c(m),o.tBefore.value=h,o.uShiftBefore.value.z=g||l===0||!h?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(x.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,l++,n[a].texture},release(){for(let f of n)f.dispose();n=[],l=0},dispose(){this.release(),t.dispose()}}}var Nr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ir=`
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
}`,Vr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Wr=`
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
}`,Or=`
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
}`;function Gn(e,t,o={}){let n=new ot.Mesh(new ot.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new ot.Scene;a.add(n);let l=new ot.OrthographicCamera(-1,1,1,-1,0,1),r=(F,B)=>new ot.ShaderMaterial({vertexShader:Nr,fragmentShader:F,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Ir,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(Vr,{tSrc:{value:null},uTexel:{value:new ot.Vector2}}),d=r(Wr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ot.Vector2}}),c=r(Or,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new ot.Vector2(1,1)}}),f=null,h=null,x=null,g=[],m=[],y={w:0,h:0,msaa:-1,scale:1},T=null,L={w:0,h:0},k=null,v=5,w={value:.6};function R(F,B,V,P=null){if(x=null,y.w===F&&y.h===B&&y.msaa===V&&y.scale===P)return;y={w:F,h:B,msaa:V,scale:P},b(),L={w:Math.max(2,Math.round(F*(P??1))),h:Math.max(2,Math.round(B*(P??1)))},P!==null&&(k=Bn(M),k.setSize(F,B)),f=new ot.WebGLRenderTarget(L.w,L.h,{type:ot.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&k?new ot.DepthTexture(L.w,L.h):null}),f.texture.minFilter=ot.LinearFilter,f.texture.magFilter=ot.LinearFilter,h=k?f.clone():null,T=null;let G=Math.max(2,Math.floor(F/2)),_=Math.max(2,Math.floor(B/2));for(let W=0;W<v;W++){let q={type:ot.HalfFloatType,depthBuffer:!1,minFilter:ot.LinearFilter,magFilter:ot.LinearFilter};g.push(new ot.WebGLRenderTarget(G,_,q)),W<v-1&&m.push(new ot.WebGLRenderTarget(G,_,q)),G=Math.max(2,Math.floor(G/2)),_=Math.max(2,Math.floor(_/2))}c.uniforms.uResolution.value.set(F,B)}function p(F){if(k){L.w=Math.max(2,Math.round(f.width*F)),L.h=Math.max(2,Math.round(f.height*F));for(let B of[f,h])B.viewport.set(0,0,L.w,L.h),B.scissor.set(0,0,L.w,L.h),B.scissorTest=F<1;T=null}}function M(F,B){n.material=F,e.setRenderTarget(B),e.render(a,l)}function S(F,B,V={}){let P=c.uniforms;P.uExposure.value=t.get("light.exposure"),P.uContrast.value=t.get("light.contrast"),P.uSaturation.value=t.get("light.saturation"),P.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,P.uVignette.value=t.get("light.vignette"),P.uGrain.value=t.get("light.grain"),P.uGrainColor.value=t.get("light.grainColor"),P.uSeed.value=V.grainSeed??0;let G=t.get("light.glare"),_=V.bloom!==!1&&(t.get("light.bloom")>0||G>0);P.uGlare.value=_?G:0,P.uHalo.value=_?1:0,P.uSoft.value=t.get("light.softness")*y.w/2752,P.uSharp.value=k?w.value:0,P.uSmooth.value=t.get("light.smoothing")*y.w/2752,k&&V.restart!==void 0&&k.restart(V.restart),k&&([f,h]=[h,f],k.shift(B,L.w,L.h),V.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(F,B);let W=f.texture;if(k&&(B.updateProjectionMatrix(),V.gathering.value=0,W=k.gather(f.texture,T,B,V.moved,V.rotors||[],f.depthTexture),T=f.texture),V.hold){A={picture:W,opts:V,bloomOn:_,glare:G},e.setRenderTarget(null);return}E(W,V,_,G,k&&f.depthTexture?1:0,0)}let A=null;function z(F){if(!A)return!1;let B=A;return A=null,E(F||B.picture,B.opts,B.bloomOn,B.glare,F?0:k&&f.depthTexture?1:0,F?1:0,B.picture,B.veil),!0}function N(F,B,V,P){if(V&&B.keepBloom&&x)return x;if(V){i.uniforms.tSrc.value=F,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=P,M(i,g[0]);for(let _=1;_<v;_++)s.uniforms.tSrc.value=g[_-1].texture,s.uniforms.uTexel.value.set(.5/g[_-1].width,.5/g[_-1].height),M(s,g[_]);let G=g[v-1];for(let _=v-2;_>=0;_--)d.uniforms.tSrc.value=G.texture,d.uniforms.tAdd.value=g[_].texture,d.uniforms.uTexel.value.set(1/G.width,1/G.height),M(d,m[_]),G=m[_];return x=G.texture,x}return x=null,g[0].texture}function H(){return A?(A.veil||(A.veil=N(A.picture,A.opts,A.bloomOn,A.glare)),e.setRenderTarget(null),A.bloomOn?{texture:A.veil,keep:1-A.glare*2.3}:null):null}function E(F,B,V,P,G,_,W=F,q=null){let K=c.uniforms;K.tBloom.value=q||N(W,B,V,P),K.tScene.value=F,K.uSky.value=G,K.uHost.value=_,M(c,B.output??null),e.setRenderTarget(null)}function b(){for(let F of[f,h])F&&(F.depthTexture&&F.depthTexture.dispose(),F.dispose());h=null,k&&k.dispose(),k=null;for(let F of g)F.dispose();for(let F of m)F.dispose();g=[],m=[]}return{sharp:w,passes:()=>[{root:a,camera:l,mesh:n,materials:[i,s,d,c,...k?[k.material]:[]]}],setSize:R,setShare:p,render:S,finish:z,veil:H,get held(){return A},dispose:b,get temporal(){return k},get small(){return L},get sceneTarget(){return f},get bloomTexture(){return x}}}var Ca=[.4,.52,1.75],qr=8,Hn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Ra(e,t,o,n){let a=Ca.length,l=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let d=a;r[2]>=qr&&r[1]-r[0]<Math.PI&&(r[0]>0?d=a+Ca.filter(c=>r[0]>=c).length:r[1]<0&&(d=a-Ca.filter(c=>-r[1]>=c).length)),l[d].push(s)}for(let s of[-1,1])for(let d=a;d>=1;d--){let c=a+s*d;if(l[c].length&&l[c].length*o<n){for(let f of l[c])l[c-s].push(f);l[c]=[]}}let i=[a];for(let s=1;s<=a;s++)i.push(a-s,a+s);return i.filter(s=>l[s].length).map(s=>Uint32Array.from(l[s]).sort())}var aa=(e,t,o)=>[Hn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Ea(e,t,o,n){let a=0,l=0;if(t((T,L)=>{let k=Math.hypot(T-e.x,L-e.z)||1;a+=(T-e.x)/k,l+=(L-e.z)/k}),Math.hypot(a,l)<1e-6)return null;let r=Math.atan2(a,l),i=1/0,s=-1/0,d=1/0,c=0,f=!1;if(t((T,L,k=0)=>{let v=Math.hypot(T-e.x,L-e.z);if(v<=k*1.05+.5){f=!0;return}let w=Hn(Math.atan2(T-e.x,L-e.z)-r),R=Math.asin(k/v);i=Math.min(i,w-R),s=Math.max(s,w+R),d=Math.min(d,v-k),c=Math.max(c,v+k)}),f||!(s-i<2))return null;let h=(s-i)/2,x=r+(i+s)/2,g=c/Math.cos(h),m=new Float32Array(24),y=0;for(let[T,L]of[[d,x-h],[d,x+h],[g,x-h],[g,x+h]])for(let k of[o,n])m[y++]=e.x+Math.sin(L)*T,m[y++]=k,m[y++]=e.z+Math.cos(L)*T;return m}function Nn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),l=(r,i)=>{r.frustumCulled=!1;let s={mesh:r,block:i,inside:!0};return t.push(s),s};return{pieces:t,add:l,addSet(r,i){r.frustumCulled=!1;let s=i.map(d=>l(d.mesh,d.block));return o.push({whole:r,members:s}),s},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let d=i[s*4],c=i[s*4+1],f=i[s*4+2],h=i[s*4+3];a[s]=h+d,a[4+s]=h-d,a[8+s]=h+c,a[12+s]=h-c,a[16+s]=h+f}for(let s of t){let d=s.block,c=!0;if(d)for(let f=0;f<20&&c;f+=4){let h=!1;for(let x=0;x<24&&!h;x+=3)h=a[f]*d[x]+a[f+1]*d[x+1]+a[f+2]*d[x+2]+a[f+3]>0;c=h}s.inside=c,s.mesh.visible=c&&s.mesh.userData.on!==!1}for(let{whole:s,members:d}of o){let c=d.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=c&&s.userData.on!==!1,c)for(let f of d)f.mesh.visible=!1}}}}function Eo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function In(e,t,o,n,{grow:a=r=>r,reach:l=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,s=(i?i.length:r.count)/3,d=h=>i?i[h]:h;return Ra(s,(h,x)=>{x[0]=1/0,x[1]=-1/0,x[2]=1/0;for(let g=0;g<3;g++){let m=d(h*3+g),[y,T]=aa(o,r.getX(m),r.getZ(m));x[0]=Math.min(x[0],y-l/Math.max(T,1)),x[1]=Math.max(x[1],y+l/Math.max(T,1)),x[2]=Math.min(x[2],T-l)}},1,n).map(h=>{let x=new e.BufferGeometry;for(let v in t.attributes)x.setAttribute(v,t.attributes[v]);let g=new Uint32Array(h.length*3);for(let v=0;v<h.length;v++)for(let w=0;w<3;w++)g[v*3+w]=d(h[v]*3+w);x.setIndex(new e.BufferAttribute(g,1));let m=1/0,y=-1/0,T=new e.Box3,L=new e.Vector3;for(let v=0;v<g.length;v++)T.expandByPoint(L.fromBufferAttribute(r,g[v])),m=Math.min(m,L.y,a(L.y)),y=Math.max(y,L.y,a(L.y));x.boundingSphere=T.getBoundingSphere(new e.Sphere);let k=Ea(o,v=>{for(let w=0;w<g.length;w++)v(r.getX(g[w]),r.getZ(g[w]),l)},m-l,y+l);return{geometry:x,block:k}})}function Vn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,l=(a?a.length:n.count)/3,r=s=>a?a[s]:s,i=[[],[]];for(let s=0;s<l;s++){let d=r(s*3),c=r(s*3+1),f=r(s*3+2),h=o(n.getX(d),n.getY(d),n.getZ(d),n.getX(c),n.getY(c),n.getZ(c),n.getX(f),n.getY(f),n.getZ(f));i[h?0:1].push(d,c,f)}return i.map(s=>{if(!s.length)return null;let d=new e.BufferGeometry;for(let c in t.attributes)d.setAttribute(c,t.attributes[c]);return d.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),d})}function Wn(e){return e-Math.floor(e)}function na(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),n=e+o;return Wn((n+(t+o))*n)}var sa=e=>Wn(e*.1031);function On(){let e=NaN,t=NaN,o=0,n=0,a=0,l=0;return(r,i)=>{let s=Math.floor(r),d=Math.floor(i);if(s!==e||d!==t){let g=sa(s),m=sa(s+1),y=sa(d),T=sa(d+1);o=na(g,y),n=na(m,y),a=na(g,T),l=na(m,T),e=s,t=d}let c=r-s,f=i-d,h=c*c*(3-2*c),x=f*f*(3-2*f);return o+(n-o)*h+(a-o)*x+(o-n-a+l)*h*x}}var qn=On(),[Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,ni,si,ri,ii,li,ci,ui,hi,di,fi,pi]=Array.from({length:24},On);function Ge(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var ra=9e3,zt=(()=>{let e=Pt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-ra],e[e.length-1]=[-ra,e[e.length-1][1]],e.push([-ra,-ra]),Float64Array.from(e.flatMap(([t,o],n)=>{let[a,l]=e[(n||e.length)-1];return[a,l,t,o,t-a,o-l]}))})(),Ao=Array.from({length:zt.length/6},(e,t)=>t*6);function Un(e,t,o){let n=zt[e+4],a=zt[e+5],l=t-zt[e],r=o-zt[e+1],i=Math.min(1,Math.max(0,(l*n+r*a)/(n*n+a*a))),s=l-n*i,d=r-a*i;return s*s+d*d}var vo=8,qt=128,Aa=new Array(qt*qt).fill(null);function mi(e,t){let o=(e-qt/2+.5)*vo,n=(t-qt/2+.5)*vo,a=vo*Math.SQRT1_2+.01,l=Ao.map(s=>Math.sqrt(Un(s,o,n))),r=Math.min(...l)+2*a,i=vo/2+.01;return{near:Ao.filter((s,d)=>l[d]<=r),cross:Ao.filter(s=>Math.min(zt[s+1],zt[s+3])<=n+i&&Math.max(zt[s+1],zt[s+3])>=n-i)}}function Kn(e,t){var d;let o=Math.floor(e/vo)+qt/2,n=Math.floor(t/vo)+qt/2,a=Ao,l=Ao;if(o>=0&&o<qt&&n>=0&&n<qt){let c=Aa[d=n*qt+o]||(Aa[d]=mi(o,n));a=c.near,l=c.cross}let r=1/0;for(let c=0;c<a.length;c++)r=Math.min(r,Un(a[c],e,t));let i=!1;for(let c=0;c<l.length;c++){let f=l[c],h=zt[f+1],x=zt[f+3];h>t!=x>t&&e<zt[f+4]*(t-h)/(x-h)+zt[f]&&(i=!i)}let s=Math.sqrt(r);return i?s:-s}function Do(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ge(0,1.2,n)+(-Ot.waterBed-.3)*Ge(2.5,7.5,n))}function gi(e,t){return(Xr(e*.2+51,t*.2+23)-.5)*4.6+(Zr(e*.75+9,t*.75+64)-.5)*1.5+(Qr(e*2.6+19,t*2.6+37)-.5)*.45}function La(e,t){return jn(e,t,ia(e,t))}function jn(e,t,o){let n=Kn(e,t)+o*.4;return Math.abs(n)>12?n:n+gi(e,t)*(1-Ge(6,12,Math.abs(n)))}function ia(e,t){let o=Ge(-9,-6,e)*(1-Ge(0,2,e));return(o>0?o*((Jr(t*.075+2.6,13.4)-.5)*3.2+(ei(t*.21+40.2,5.1)-.5)*1.4):0)+(ti(e*.11+3.1,t*.11+7.7)-.5)*1.6+(oi(e*.42+31,t*.42+17)-.5)*.5}var go={z:NaN,near:0,far:0};function vi(e){if(e===go.z)return go;go.z=e;let t=Pt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ge(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=l=>t[o-1][l]+(t[o][l]-t[o-1][l])*n;return go.near=a(1)+(Ur(e*.17+4,21)-.5)*.5+(Kr(e*.6,27)-.5)*.4+(jr(e*1.7,29)-.5)*.25,go.far=a(2)+($r(e*.13+9,35)-.5)*.7+(Yr(e*.5,39)-.5)*.4,go}function wi(e,t){return ai(e*.42+3,t*.27)*.75+ni(e*.95+11,t*.6+8)*.25}function yi(e,t,o,n){let a=Pt.dike,l=a.xWater+n*.35;if(e<=l)return Do(e-l,Ot.dikeTop);if(e>=o)return Do(o-e,Ot.dikeTop);let r=l+2.1+(si(t*.11+17,44)-.5)*.9,i=Ot.dikeTop,s;e<r?s=i*Ge(l-.3,r,e)-.06*(1-Ge(l,l+.5,e)):e<=a.xCrestR?s=i:s=Math.max(i*(1-Ge(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ge(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ge(2.4,3.3,e)*(1-Ge(3.7,5.2,e))*(.05+.17*ri(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ge(.45,.8,ii(e*1.1+31,t*.45+77))*Ge(o-1.6,o-.9,e)*(1-Ge(o-.6,o,e)));let d=(a.xCrestL+a.xCrestR)/2,c=(a.xCrestR-a.xCrestL)/2;s+=.14*Math.max(0,1-((e-d)/c)**2)*Ge(.8,1,s/i),s-=.18*(1-Ge(-1.5,.5,e))*Ge(.35,.8,s);let f=$n(t),h=Math.abs(e-f.center)-f.half,x=(wi(e,t)-.5)*.32*(1-.6*Ge(3.5,5,e)),g=.05*Ge(0,.2,h)*(1-Ge(.35,.8,h));return s+=Ge(.2,.7,s)*(Ge(.2,1.1,h)*(x-.04)-g)-.03*la(e,t),s}function $n(e){return{center:Pt.path.xCenter-.18*Ge(24,42,-e)-.14*Ge(42,60,-e)-.25*Ge(75,145,-e),half:Pt.path.width*(.5-.09*Ge(24,40,-e))}}function Da(e,t,o){return 1-Ge(.35*o,o,Math.abs(-e-t))}function la(e,t){let o=$n(t),n=e-o.center,a=(li(e*.4+3,t*.21)-.5)*.16+(ci(e*1.9+7,t*.4)-.5)*.18+(ui(e*3.7+2,t*.8+31)-.5)*.16,l=1-Ge(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*Da(t,16.5,2.6),.6*Da(t,26,3),Da(t,35,4)),i=Ge(38,46,-t)*Ge(.3,.55,hi(t*.3+12,71))*.6,s=Math.max(r,i),d=1-Ge(.08,.26,Math.abs(n-.1)+a);return l*(1-d*s)*(1-Ge(140,165,-t))}function ca(e,t){let o=ia(e,t),n=jn(e,t,o),a=Do(n,Ot.leftBank);n>0&&n<3.5&&(a+=.36*Ge(.35,.85,di(e*.7+81,t*.7+12))*Ge(0,.45,n)*(1-Ge(1.2,3.5,n))),a=Math.max(a,Do(Math.min(t-Pt.basinSouthShoreZ,Pt.dike.xWater-e)+o*.6,Ot.leftBank));let{near:l,far:r}=vi(t),i=e-r,s=Do(i,Ot.field,1.1+4.9*Ge(98,116,-t));i>0&&i<6&&(s+=(.03+.13*fi(t*.21+15,57))*Ge(0,.7,i)*(1-Ge(1.2,6,i))*Ge(-112,-96,t)),a=Math.max(a,s);let d=yi(e,t,l,o),c=d>a;return a=Math.max(a,d),a>.15&&!c&&(a+=(pi(e*.06+5,t*.06+9)-.5)*.12*Ge(.15,.4,a)),a}function Fa(e,t){if(ca(e,t)<=0)return"water";let n=Pt.dike;return e>n.xWater-1&&e<n.xDitch+1?la(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Pt.ditchRight.xFar-1?"field":La(e,t)>0?"millLand":"southShore"}function Yn(e,t){return e>22||Kn(e,t)>9.5}var ua=3,ha={side:2.2,up:.5},xi=.05;function Xn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-ha.up,o,o+ha.up],l=new Map,r=[[0,0]];for(let d=0;d<8;d++)r.push([Math.cos(d*Math.PI/4)*ua,Math.sin(d*Math.PI/4)*ua],[Math.cos(d*Math.PI/4)*ua*.5,Math.sin(d*Math.PI/4)*ua*.5]);let i=(d,c)=>{let f=Math.round(d),h=Math.round(c),x=(f+32768)*65536+(h+32768),g=l.get(x);return g===void 0&&(g=!Yn(f,h)&&r.some(([m,y])=>e.groundHeight(f+m,h+y)<xi),l.set(x,g)),g},s={lean:!0,point(d,c,f){let h=Math.max(c,0);for(let x of a){let g=x/(x+h);if(i(t+(d-t)*g,n+(f-n)*g))return!0}return!1},update(d,c){let f=d.position;return s.lean=c&&Math.hypot(f.x-t,f.z-n)<=ha.side&&Math.abs(f.y-o)<=ha.up,s.lean}};return s}var vt=eo(Wt()),bi=1.5,ki=2800,Zn=6,Lo=6,Pa=3;function Qn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,l=null,r={w:0,h:0},i=0,s=0,d=!1,c=-1,f=new vt.PerspectiveCamera,h={tColor:{value:null},tDepth:{value:null},uFine:{value:new vt.Vector3},uShift:{value:null},uSmall:{value:null}},x=new vt.ShaderMaterial({name:"still parts",uniforms:h,vertexShader:`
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
}`,toneMapped:!1}),g=new vt.Mesh(new vt.PlaneGeometry(2,2),x);g.name="still parts",g.frustumCulled=!1,g.renderOrder=10,g.layers.set(n.MAIN_ONLY),g.visible=!1,t.add(g),o.domElement.addEventListener("webglcontextrestored",()=>i=0);function m(){a=[],e.modules.terrain?.group?.traverse(R=>R.isMesh&&a.push(R));let w=new Set;for(let R of e.modules.windmills?.rotors||[])R.traverse(p=>w.add(p));e.modules.windmills?.group?.traverse(R=>R.isMesh&&!w.has(R)&&!R.material.transparent&&a.push(R));for(let R of[e.sunLight,e.fillLight])R.layers.enable(Pa)}let y=new vt.Vector3;function T(w){let R=0;w.getWorldDirection(y),y.y=0,y.normalize().multiplyScalar(5e3).add(w.position),y.y=0,R=y.project(w).y*.5+.6;for(let p of e.CONFIG.MILLS)y.set(p.x,p.ground*1.8+p.hub+7,p.z),y.clone().applyMatrix4(w.matrixWorldInverse).z<0&&(R=Math.max(R,y.project(w).y*.5+.5));return Math.min(1,Math.max(.05,R))}function L(w){let R=Math.min(bi,ki/e.size.width),p=Math.round(e.size.width*R),M=Math.round(e.size.height*R),S=Math.min(M,Math.ceil(T(w)*M/32)*32);if(!l||l.width!==p||l.height!==S||r.h!==M){k();let A=new vt.DepthTexture(p,S);l=new vt.WebGLRenderTarget(p,S,{type:vt.HalfFloatType,depthTexture:A,minFilter:vt.NearestFilter,magFilter:vt.NearestFilter,generateMipmaps:!1}),l.scissorTest=!0,r={w:p,h:M},h.tColor.value=l.texture,h.tDepth.value=A,h.uFine.value.set(p,M,S)}}function k(){l&&(l.depthTexture.dispose(),l.dispose()),l=null,d=!1}function v(w,R){f.copy(w,!1),f.layers.set(Pa),f.setViewOffset(r.w,r.h,0,r.h-l.height,l.width,l.height),f.updateMatrixWorld(!0);let p=Math.floor(l.width*R/Lo),M=Math.floor(l.width*(R+1)/Lo);l.scissor.set(p,0,M-p,l.height);for(let A of a)A.layers.enable(Pa);let S=o.autoClear;o.autoClear=!1,o.setRenderTarget(l),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=S}return{before(w,R,p){if(!R||!e.quality.still||e.isShot)return l&&k(),i=0,null;if(a||m(),i=p?i+1:0,i<Zn)return d=!1,s=0,null;if(i===Zn&&L(w),s>=Lo&&c!==e.envEpoch&&(s=0),s<Lo&&(s===0&&(c=e.envEpoch),v(w,s++),s===Lo&&(d=!0)),!d)return null;h.uShift.value=R.uniforms.uShift.value,h.uSmall.value=R.uniforms.uSmall.value;let M=a.filter(S=>S.visible);for(let S of M)S.visible=!1;return g.visible=!0,()=>{for(let S of M)S.visible=!0;g.visible=!1}},get active(){return d},get target(){return l}}}var Jn=`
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
`;var Mi=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Si=`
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
}`;function es(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:Mi,fragmentShader:Si,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});l.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,l);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(s){l.uniforms.tFlock.value=s||null,i.visible=!!s},update(s){i.visible&&(l.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),l.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),l.dispose()}}}var Ga={};ro(Ga,{create:()=>_i});function Ti(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,l=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(l),o[n*3+1]=r*Math.sin(l),o[n*3+2]=a}return o}function _a(e,t,o,n,a){let l=Ti(o,a),r=o/t,i=new Float32Array(t),s=new Int32Array(t),d=new Float32Array(t);for(let f=0;f<t;f++){let h=(f+.5)*r,x=Math.floor(h),g=h-x;s[f]=x%o,d[f]=g,i[f]=g*g*g*(g*(g*6-15)+10)}let c=0;for(let f=0;f<t;f++){let h=s[f],x=(h+1)%o,g=d[f],m=i[f];for(let y=0;y<t;y++){let T=s[y],L=(T+1)%o,k=d[y],v=i[y],w=(h*o+T)*o,R=(h*o+L)*o,p=(x*o+T)*o,M=(x*o+L)*o;for(let S=0;S<t;S++,c++){let A=s[S],z=(A+1)%o,N=d[S],H=i[S],E;E=(w+A)*3;let b=l[E]*N+l[E+1]*k+l[E+2]*g;E=(w+z)*3;let D=l[E]*(N-1)+l[E+1]*k+l[E+2]*g;E=(R+A)*3;let F=l[E]*N+l[E+1]*(k-1)+l[E+2]*g;E=(R+z)*3;let B=l[E]*(N-1)+l[E+1]*(k-1)+l[E+2]*g;E=(p+A)*3;let V=l[E]*N+l[E+1]*k+l[E+2]*(g-1);E=(p+z)*3;let P=l[E]*(N-1)+l[E+1]*k+l[E+2]*(g-1);E=(M+A)*3;let G=l[E]*N+l[E+1]*(k-1)+l[E+2]*(g-1);E=(M+z)*3;let _=l[E]*(N-1)+l[E+1]*(k-1)+l[E+2]*(g-1),W=b+(D-b)*H,q=F+(B-F)*H,K=V+(P-V)*H,Y=G+(_-G)*H,oe=W+(q-W)*v,ee=K+(Y-K)*v;e[c]+=(oe+(ee-oe)*m)*n*1.55}}}}var zi=e=>e<0?0:e>1?1:e;function Ci(e,t,o){let n=o.length,a=0,l=0;for(let s=0;s<n;s++)a+=o[s],l+=o[s]*o[s];let r=a/n,i=.15/Math.sqrt(l/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(zi(.5+(o[s]-r)*i)*255)}function ts(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),l=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,s,d]=l[r];_a(a,t,i,.5,e),_a(a,t,s,.3,e),_a(a,t,d,.2,e),Ci(n,r,a)}return{data:n,size:t}}var Ba=`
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
`;var os=8,Ri=32,Ei=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,as=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,ss=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Ai=`
#include <kd_shared_pars>
${Ba}
${ss}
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
}`,Di=`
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
}`,Li=`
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
}`,Fi=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Li}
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
}`,Pi=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Ba:""}
${ss}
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
}`;function ns(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function _i(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:l}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,d=()=>{e.envDirty=!0},c=C=>l.define({tab:"Sky",group:"Clouds",...C});c({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:C=>(i.uCloudA.value.z=(C-.5)*2,d())}),c({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:C=>(i.uCloudA.value.w=s*C,d())}),c({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:C=>(i.uCloudB.value.x=1/C,d())}),c({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:C=>i.uCloudB.value.y=C}),c({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:C=>(i.uCloudB.value.z=C,d())}),c({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:C=>(i.uCloudA.value.x=C/1e3,d())}),c({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:C=>(i.uCloudA.value.y=C/1e3,d())}),c({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:C=>(i.uCloudG.value.x=1+5*C,i.uCloudG.value.y=1+Math.min(1,C/.15),d())}),c({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudG.value.z=C,d())}),c({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudG.value.w=C,d())}),c({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:C=>(i.uCloudC.value.w=C,d())}),c({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),c({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),c({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=C=>l.define({tab:"Quality",order:20,group:"Clouds",...C});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:C=>e.leveling()||(e.quality.cloudSteps=C)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:C=>e.leveling()||(e.quality.cloudScale=C,E())});let h={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:h[e.quality.cloudCell]||h[2],options:Object.values(h),onChange:C=>e.leveling()||(e.quality.cloudCell=C===h[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:C=>e.leveling()||(e.quality.cloudEvery=C)}),c({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:C=>(i.uCloudE.value.x=C,d())}),c({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:C=>(i.uCloudD.value.w=C,d())}),c({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudE.value.y=C,d())}),c({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudE.value.z=C,d())}),c({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:C=>(i.uCloudE.value.w=C,d())}),l.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:C=>(i.uCloudB.value.w=C,d())});let x=null;if(r){let C=ts(e.rng("cloud-noise"),64);x=new t.Data3DTexture(C.data,C.size,C.size,C.size),x.format=t.RGBAFormat,x.type=t.UnsignedByteType,x.minFilter=x.magFilter=t.LinearFilter,x.wrapS=x.wrapT=x.wrapR=t.RepeatWrapping,x.unpackAlignment=1,x.needsUpdate=!0,i.tCloudNoise.value=x}let g=new t.PlaneGeometry(2,2),m=new t.Mesh(g,null);m.frustumCulled=!1;let y=new t.Scene;y.add(m);let T=new t.OrthographicCamera(-1,1,1,-1,0,1),L=(C,U)=>new t.ShaderMaterial({vertexShader:Ei,fragmentShader:C,uniforms:U,depthTest:!1,depthWrite:!1}),k={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},v=null,w=null;r&&(v=L(Ai,{...a,...i,...k,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),w=L(Di,{...k,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let R={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,M=0,S=null,A=null,z=[null,null],N=0,H=!1;function E(){let C=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),U=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(C===p&&U===M)){p=C,M=U;for(let le of[S,A,z[0],z[1]])le&&le.dispose();S=null,A=null,z=[new t.WebGLRenderTarget(C,U,R),new t.WebGLRenderTarget(C,U,R)];for(let le of z)le.texture.wrapS=le.texture.wrapT=t.ClampToEdgeWrapping;H=!1,k.uBufRes.value.set(C,U),b.uniforms.uCloudTex.value.set(C,U,0)}}let b=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:as,fragmentShader:Fi,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),D=new t.Mesh(g,b);D.frustumCulled=!1,D.renderOrder=1e3,D.name="sky",o.add(D);let F=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:as,fragmentShader:Pi(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),B=new t.Scene,V=new t.Mesh(g,F);V.frustumCulled=!1,B.add(V);let P=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),G=new t.CubeCamera(.1,10,P),_=new t.PMREMGenerator(n),W=null,q=new t.CubeTexture;q.isPMREMTexture=!0,q.mipmaps=[256,128,64,32,16,8].map(C=>({width:C,height:C})),o.environment=q;let K=-10,Y=null;function oe(){let C=e.pass;e.pass="environment",G.update(n,B),e.pass=C,W=_.fromCubemap(P.texture,W),o.environment=W.texture,e.envDirty=!1,e.envEpoch++,Y=a.uTime.value}let ee=Math.PI/180,te=new t.Matrix4,ke=new t.Matrix4,He=new t.Matrix4,de=new t.Matrix4,Me=new t.Vector3,Se=-1,Ne=null,je=0,Ee=0,Le=0,ve={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let C=0;C<16;C++){let[U,le]=ve[2][C%4],[Ve,Be]=ve[2][C>>2];ve[4].push([2*U+Ve,2*le+Be])}function ie(C){let U=a.uWindDir.value,le=a.uWindSpeed.value/3*C/1e3,Ve=l.get("clouds.drift")*le,Be=l.get("clouds.lowDrift")*le;i.uCloudC.value.x=U.x*Ve,i.uCloudC.value.y=U.y*Ve,i.uCloudF.value.x=U.x*Be,i.uCloudF.value.y=U.y*Be,i.uCloudC.value.z=C*.001*l.get("clouds.evolve");let Ue=a.uSunDir.value,at=Math.hypot(Ue.x,Ue.z)||1;i.uCloudD.value.x=Ue.x/at,i.uCloudD.value.y=Ue.z/at,i.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Re(C){let U=C.matrixWorld.elements;k.uCamBasis.value.set(U[0],U[4],U[8],U[1],U[5],U[9],U[2],U[6],U[10]);let le=C.projectionMatrix.elements;k.uProjInv.value.set(1/le[0],1/le[5],le[8],le[9]),v.uniforms.uCamPosKm.value.setFromMatrixPosition(C.matrixWorld).multiplyScalar(.001)}function We(C,U){m.material=C,n.setRenderTarget(U),n.render(y,T)}function Ze(C,U,le,Ve,Be){let Ue;if(C===1)S||(S=new t.WebGLRenderTarget(p,M,R)),Ue=S;else{let Lt=Math.ceil(p/C);A&&A.width!==Lt&&(A.dispose(),A=null),A||(A=new t.WebGLRenderTarget(Lt,Math.ceil(M/C),R)),Ue=A}let at=C===1?[0,0]:ve[C][U%(C*C)],Mt=ns(U%64+1,2),ut=ns(U%64+1,3);v.uniforms.uPixel.value.set(C,at[0]+Mt,at[1]+ut),v.uniforms.uSeq.value=U*.61803398875%1,v.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),We(v,Ue);let bt=z[N],qe=z[1-N],Qe=w.uniforms;Qe.tMarch.value=Ue.texture,Qe.tHistory.value=bt.texture,Qe.uMarchRes.value.set(Ue.width,Ue.height),Qe.uPixel.value.set(C,at[0],at[1]),Qe.uBlend.value.set(le,Ve,Be?1:0),Qe.uPrevVP.value.copy(ke),We(w,qe),N=1-N,H=!0,b.uniforms.tClouds.value=qe.texture,b.uniforms.uCloudTex.value.z=1}function ct(){let C=e.camera,U=a.uTime.value;E(),ie(U);let le=Math.round(e.quality.cloudEvery||1);if(le>1&&!e.isShot&&H&&e.accumEpoch===Se&&Ne!==null&&U!==Ne&&e.frame%le!==le-1)return;Re(C),te.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),b.uniforms.uMainVP.value.copy(te);let Ve=e.accumEpoch!==Se||!H,Be=!He.equals(C.matrixWorld)||!de.equals(C.projectionMatrix)||U!==Ne,Ue=Ne===null?0:U-Ne,at=l.get("clouds.drift")*(a.uWindSpeed.value/3)*Ue/1e3;w.uniforms.uTravel.value.set(a.uWindDir.value.x*at,a.uWindDir.value.y*at,i.uCloudA.value.x+.72*i.uCloudA.value.y),Se=e.accumEpoch,Ne=U,He.copy(C.matrixWorld),de.copy(C.projectionMatrix);let Mt=n.getRenderTarget();if(e.isShot){if(Ve||Be){for(let ut=0;ut<os;ut++)Ze(1,ut,1/(ut+1),1,!0);je=os}}else if(!Ve&&!Be)je<Ri&&(Ze(1,je,1/(je+5),1,!0),je++);else{(Ve||Math.abs(Ue)>.5)&&(Ee=0);let ut=[1,.5,.34,.25,.12,.06][Ee]??0,bt=e.quality.cloudCell===4?4:2,qe=Math.max(bt===4?.2:.1,1/(1+Math.floor(Ee/(bt*bt))));Ze(bt,Le,qe,H?ut:1,!1),Le++,Ee++,je=0}ke.copy(te),n.setRenderTarget(Mt)}e.passes?.push({root:y,camera:T,mesh:m,materials:r?[v,w]:[]},{root:B,camera:G.children[0],mesh:V,materials:[F]},{compile:()=>_.compileCubemapShader()}),E();for(let C of l.list())C.id.startsWith("clouds.")&&C.onChange&&C.onChange(C.value);return{framesToConverge:1,update(){},prerender(){r?ct():ie(a.uTime.value);let C=performance.now()/1e3,U=a.uTime.value;if((Y===null||(e.isShot?U!==Y:Math.abs(U-Y)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||C-K>.4)){K=C;let le=n.getRenderTarget();oe(),n.setRenderTarget(le)}},resize(){E()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",h[e.quality.cloudCell]||h[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),E()},dispose(){o.remove(D),(o.environment===q||o.environment===W?.texture)&&(o.environment=null),g.dispose(),b.dispose(),F.dispose(),v&&v.dispose(),w&&w.dispose(),x&&x.dispose();for(let C of[S,A,z[0],z[1],W])C&&C.dispose();P.dispose(),_.dispose()}}}var Va={};ro(Va,{create:()=>$i});function da(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),n=new Float64Array(t),a=0,l=i=>{let s=i%4294967296,d=Math.imul(s^Math.imul((i-s)/4294967296,2654435761),2246822507);d^=d>>>15;let c=Math.imul(d,3266489909)>>>7&t-1;for(;o[c]!==i&&o[c]!==-1;)c=c+1&t-1;return c};function r(){let i=o,s=n;t*=2,o=new Float64Array(t).fill(-1),n=new Float64Array(t);for(let d=0;d<i.length;d++){if(i[d]===-1)continue;let c=l(i[d]);o[c]=i[d],n[c]=s[d]}}return{get(i){let s=l(i);return o[s]===i?n[s]:void 0},set(i,s){let d=l(i);o[d]!==i&&(o[d]=i,a++),n[d]=s,a*2>t&&r()}}}var Ut=16384,Bi=17,Ha=2200,Na=2700,rs=.4;function is(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,l=a.dike;function r(H,E){let b=Math.hypot(H,E);if(b>=Na)return rs;let D=n(H,E);if(b<=Ha)return D;let F=(b-Ha)/(Na-Ha);return D+(rs-D)*F*F*(3-2*F)}let i=.125,s=2*Ut/i+1,d=da(1<<17),c=(H,E)=>{let b=E*s+H,D=d.get(b);return D===void 0&&d.set(b,D=r(H*i-Ut,E*i-Ut)),D},f=H=>2*Ut/i/2**H;function h(H,E,b){if(H<3)return!0;let D=f(H),F=D*i,B=E*F-Ut,V=b*F-Ut,P=Math.max(B,0,-(B+F)),G=Math.max(V,0,-(V+F)),_=Math.hypot(P,G);if(_>=Na)return F>Math.max(512,_*.5);if(F>Math.max(1,_*.2))return!0;let W=V>12;if(F<=Math.max(.25,_*(W?.02:.006)))return!1;if(_<130&&B<3.3&&B+F>-.4&&F>Math.max(.25,_*.03)||B<l.xDitch+1&&B+F>l.xWater-1&&F>Math.max(.5,_*.05))return!0;let q=E*D,K=b*D,Y=D/4,oe=c(q,K),ee=c(q+D,K),te=c(q,K+D),ke=c(q+D,K+D),He=c(q+D/2,K+D/2),de=0,Me=(Re,We)=>de=Math.max(de,Math.abs(Re-We)),Se=c(q+D/2,K),Ne=c(q+D/2,K+D),je=c(q,K+D/2),Ee=c(q+D,K+D/2);Me(Se,(oe+ee)/2),Me(Ne,(te+ke)/2),Me(je,(oe+te)/2),Me(Ee,(ee+ke)/2),Me(c(q+Y,K+Y),(oe+He)/2),Me(c(q+3*Y,K+Y),(ee+He)/2),Me(c(q+Y,K+3*Y),(te+He)/2),Me(c(q+3*Y,K+3*Y),(ke+He)/2);let Le=Math.max(.012,_*.001),ve=Math.max(oe,ee,te,ke,He,Se,Ne,je,Ee);return Math.min(oe,ee,te,ke,He,Se,Ne,je,Ee)<.03&&ve>-.03&&(Le=Math.max(.0015,_*8e-4)),ve<-.12&&(Le=Math.max(.12,Le*10)),W&&(Le*=4),de>Le}let x=(H,E,b)=>(H*262144+E)*262144+b,g=1,m=0,y=da(1<<17),T=[];(function H(E,b,D){if(E<Bi&&h(E,b,D)){y.set(x(E,b,D),m);for(let F=0;F<4;F++)H(E+1,b*2+(F&1),D*2+(F>>1))}else y.set(x(E,b,D),g),T.push([E,b,D])})(0,0,0);let L=[[-1,0],[1,0],[0,-1],[0,1]],k=T.slice();for(;k.length;){let[H,E,b]=k.pop();if(y.get(x(H,E,b))!==g)continue;let D=2**H;for(let[F,B]of L){let V=E+F,P=b+B;if(V<0||P<0||V>=D||P>=D)continue;let G=0;for(;H-G>=0&&y.get(x(H-G,V>>G,P>>G))===void 0;)G++;if(G<2)continue;let _=H-G,W=V>>G,q=P>>G;y.set(x(_,W,q),m);for(let K=0;K<4;K++){let Y=[_+1,W*2+(K&1),q*2+(K>>1)];y.set(x(...Y),g),T.push(Y),k.push(Y)}k.push([H,E,b])}}let v=[],w=[],R=da(1<<17),p=(H,E,b)=>{let D=E*s+H,F=R.get(D);if(F!==void 0)return F;F=v.length/3,R.set(D,F);let B=H*i-Ut,V=E*i-Ut;v.push(B,c(H,E),V);let P=Math.max(.1,b*.35),G=(r(B+P,V)-r(B-P,V))/(2*P),_=(r(B,V+P)-r(B,V-P))/(2*P),W=Math.hypot(G,1,_);return w.push(-G/W,1/W,-_/W),F},M=e.mirrorNeed,S={mirrored:[],main:[],unmirrored:[]};T.sort((H,E)=>E[0]-H[0]);for(let[H,E,b]of T){if(y.get(x(H,E,b))!==g)continue;let D=f(H),F=D*i,B=E*D,V=b*D,P=2**H,G=(te,ke)=>{let He=E+te,de=b+ke;return He>=0&&de>=0&&He<P&&de<P&&y.get(x(H,He,de))===m},_=[p(B,V,F)];G(-1,0)&&_.push(p(B,V+D/2,F)),_.push(p(B,V+D,F)),G(0,1)&&_.push(p(B+D/2,V+D,F)),_.push(p(B+D,V+D,F)),G(1,0)&&_.push(p(B+D,V+D/2,F)),_.push(p(B+D,V,F)),G(0,-1)&&_.push(p(B+D/2,V,F));let W=p(B+D/2,V+D/2,F),q=-1/0;for(let te of _)q=Math.max(q,v[te*3+1]);let K=B*i-Ut;if(q<-.3)continue;let Y=q<-.05||K>=l.xCrestL&&K+F<=l.xCrestR,oe=Y||F>6||M.point(v[W*3],v[W*3+1]*1+.5,v[W*3+2]);for(let te=0;te<_.length&&!oe;te++)oe=M.point(v[_[te]*3],v[_[te]*3+1]+.5,v[_[te]*3+2]);let ee=S[Y?"main":oe?"mirrored":"unmirrored"];for(let te=0;te<_.length;te++)ee.push(W,_[te],_[(te+1)%_.length])}let A=new t.Float32BufferAttribute(v,3),z=new t.Float32BufferAttribute(w,3),N=[];for(let H in S){if(!S[H].length)continue;let E=new t.BufferGeometry;E.setAttribute("position",A),E.setAttribute("normal",z),E.setIndex(new t.Uint32BufferAttribute(S[H],1)),N.push({name:H,geometry:E,mainOnly:H!=="mirrored",triangles:S[H].length/3})}return N}var Ht={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Gi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Hi=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Ni=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Ii=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Ia=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function ls(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:l}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(R,p)=>new a.ShaderMaterial({vertexShader:Gi,fragmentShader:R,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=[],c=[],f=null,h="",x=(R,p)=>{r.material=R,l.setRenderTarget(p),l.render(r,i)},g=R=>{let p=l.getContext();return l.setRenderTarget(R),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let R of o)t[`tNR_${R}`]={value:null},t[`uMean_${R}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Ht.x,Ht.z,1/Ht.w,1/Ht.d)},t.uFieldEdge={value:new a.Vector2(1.5/Ht.cols,1.5/Ht.rows)};let m=s(Hi,{tN:{value:null},tR:{value:null}}),y=s(Ni,{tA:{value:null}}),T=s(Ii(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Ht.cols,Ht.rows)}});c.push(m,y,T),e.passes?.push({root:r,camera:i,mesh:r,materials:c});function L(){let R=m;for(let p of o){let M=t[`tNor_${p}`].value,S=t[`tRgh_${p}`].value,{width:A,height:z}=M.image;if(S.image.width!==A||S.image.height!==z)return!1;let N=new a.WebGLRenderTarget(A,z,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:M.anisotropy});if(d.push(N),R.uniforms.tN.value=M,R.uniforms.tR.value=S,x(R,N),!g(N))return!1;t[`tNR_${p}`].value=N.texture}return!0}function k(){let R=l.getContext(),p=y,M=l.extensions.has("EXT_color_buffer_float"),S=new a.WebGLRenderTarget(1,1,{type:M?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});d.push(S);let A=new Float32Array(4);for(let z=0;z<8&&R.getError()!==R.NO_ERROR;z++);for(let z of o){if(p.uniforms.tA.value=t[`tAlb_${z}`].value,x(p,S),!g(S)||(A.fill(-1),R.readPixels(0,0,1,1,R.RGBA,R.FLOAT,A),R.getError()!==R.NO_ERROR))return!1;for(let N=0;N<3;N++)if(!(A[N]>5e-4&&A[N]<=1.0001))return!1;t[`uMean_${z}`].value.set(Math.max(A[0],.01),Math.max(A[1],.01),Math.max(A[2],.01))}return!0}function v(){return f||(f=new a.WebGLRenderTarget(Ht.cols,Ht.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),d.push(f)),x(T,f),g(f)?(t.tGroundFields.value=f.texture,h=String(t.uTexScale.value),!0):!1}let w=R=>{let p=l.getRenderTarget(),M=!1;try{M=R()}catch(S){console.warn("ground: a prepared texture could not be made, keeping the plain way",S)}return l.setRenderTarget(p),M};return{get loaded(){return o.every(R=>Ia(t[`tAlb_${R}`].value)&&Ia(t[`tNor_${R}`].value)&&Ia(t[`tRgh_${R}`].value))},make(){for(let p of d)p.dispose();d.length=0,f=null,t.tGroundFields.value=null;let R=w(()=>L()&&k());for(let p of o)if(!R)t[`tNR_${p}`].value=null;else for(let M of["tNor","tRgh"])t[`${M}_${p}`].value.dispose();if(!R)for(let p of d.splice(0))p.dispose();return{packed:R,fields:w(v)}},refresh(){f&&t.tGroundFields.value&&h!==String(t.uTexScale.value)&&w(v)},dispose(){for(let R of d)R.dispose();for(let R of c)R.dispose();r.geometry.dispose()}}}var wo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function cs(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},l=[];for(let h in wo){let x=wo[h],g=(m,y)=>{let T=e.loadTexture(`${h}_${m}.webp`,{srgb:y});return l.push(T),{value:T}};a[`tAlb_${h}`]=g("albedo",!0),a[`tNor_${h}`]=g("normal",!1),a[`tRgh_${h}`]=g("rough",!1),a[`uGain_${h}`]={value:new t.Vector4(...x.target,x.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=h=>{Object.assign(h.uniforms,a),e.addSharedUniforms(h),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Vi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        ${Wi}`).replace("#include <map_fragment>",Oi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=ls(e,{uniforms:a,names:Object.keys(wo),fieldsGlsl:us}),s=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let d=!0,c=()=>{let h={};s?.packed&&d&&(h.KD_PACKED=1),s?.fields&&d&&(h.KD_FIELDS=1),JSON.stringify(h)!==JSON.stringify(r.defines||{})&&(r.defines=h,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:l,SETS:wo,prepare(){if(!s){if(!i.loaded)return c();s=i.make(),c()}i.refresh()},usePrepared(h){d=!!h,c()},get prepared(){return{packed:!!(s?.packed&&d),fields:!!(s?.fields&&d)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),i.dispose()}}}var Vi=`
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
`,us=`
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
`,Wi=`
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
${us}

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
`,Oi=`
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
`;function yo(e){let{THREE:t}=e,o=[],n=[],a=[],l=[],r=[],i=new t.Vector3,s=new t.Vector3,d=new t.Matrix3;return{get triangles(){return o.length/9},add(c,f,h,x=0){let g=c.index?c.toNonIndexed():c,m=g.attributes.position,y=g.attributes.normal;d.getNormalMatrix(f);for(let T=0;T<m.count;T++){i.fromBufferAttribute(m,T);let L=typeof h=="function"?h(i.x,i.y,i.z):h;i.applyMatrix4(f),s.fromBufferAttribute(y,T).applyMatrix3(d).normalize(),o.push(i.x,i.y,i.z),n.push(s.x,s.y,s.z),a.push(L[0],L[1],L[2]),l.push(x),r.push(-1)}},vertex(c,f,h,x,g=0){o.push(c[0],c[1],c[2]),n.push(f[0],f[1],f[2]),a.push(h[0],h[1],h[2]),l.push(g),r.push(x)},build(){let c=new t.BufferGeometry;return c.setAttribute("position",new t.Float32BufferAttribute(o,3)),c.setAttribute("normal",new t.Float32BufferAttribute(n,3)),c.setAttribute("color",new t.Float32BufferAttribute(a,3)),c.setAttribute("aGround",new t.Float32BufferAttribute(l,1)),c.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),c}}}function hs(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:l}=t,r=l(),i=n.yawDeg*Math.PI/180,s=[Math.cos(i),0,-Math.sin(i)],d=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function h(g,m){let y=(g-a.width/2)/c,T=(a.height/2-m)/c;return[0,1,2].map(L=>r[L]+s[L]*y+d[L]*T)}let x=1249;return{atDistance(g,m){let y=h(g,x),T=Math.hypot(y[0],y[2]);return[f[0]+y[0]/T*m,f[2]+y[2]/T*m]},heightAt(g,m,y){let T=h(g,x-m);return f[1]+T[1]/Math.hypot(T[0],T[2])*y},onGround(g,m){let y=h(g,m);for(let T=5;T<900;T+=.05){let L=f[0]+y[0]*T,k=f[2]+y[2]*T,v=Math.max(0,o(L,k));if(f[1]+y[1]*T<=v)return[L,v,k]}return null},shoreAlong(g,m,y){let T=h(g,x),L=Math.hypot(T[0],T[2]);for(let k=y;k<400;k+=.05){let v=f[0]+T[0]/L*k,w=f[2]+T[2]/L*k;if(o(v,w)>=m)return[v,w,k]}return null}}}var qi=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function ds(e,t,o){let{THREE:n,groundHeight:a,ground:l}=e,r=e.rng("terrain-landscape"),i=yo(e),s=yo(e),d=new n.Matrix4,c=[.056,.05,.03],f=(P,G=0)=>[c[0]*P*(1+G*.6),c[1]*P*(1+Math.max(-G,0)*1.2),c[2]*P*(1-G*(G>0?.6:1.4))];function h(P,G,_,W,q,K,Y,oe=0,ee=i){let te=[];for(let ve=-W;ve<P+W;ve+=W*r.range(.35,.8))te.push([ve,W*r.range(.45,.95),r.range(1-q*1.7,1+q*.45)]);let ke=Math.min(.5,q*1.5),He=Math.max(4,Math.ceil(P/G)),de=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Me=[],Se=0;for(let ve=0;ve<=He;ve++){let ie=ve/He*P,Re=K(ie);for(;Se<te.length&&te[Se][0]<ie-W;)Se++;let We=.92-ke*1.1;for(let U=Se;U<te.length&&te[U][0]<ie+W;U++){let le=(ie-te[U][0])/te[U][1];le*le<1&&(We=Math.max(We,te[U][2]*(1-ke+ke*Math.sqrt(1-le*le))))}We*=.9+.13*l.noise2(ie*.9+Y,3.3)+.09*l.noise2(ie*.31+Y,9.3);let Ze=Math.max(0,Re.top*We),ct=(l.noise2(ie*.13+Y,8.1)-.5)*_*.5,C=.45+1.1*l.noise2(ie*1.3/W+Y,1.7);Me.push({c:f(C*(1-.3*Math.max(oe,0)),oe+.35*l.noise2(ie*.05+Y,5.5)),pts:de.map(([U,le],Ve)=>{let Be=(l.noise2(ie*.4+Ve*7.3+Y,Ve*3.1)-.5)*_*.16*(le>0?1:0),Ue=U*_+ct+Be;return[Re.x+Re.out[0]*Ue,le===0?-.2:.3+Ze*le,Re.z+Re.out[1]*Ue,le]})})}let Ne=new n.Vector3,je=new n.Vector3,Ee=(ve,ie)=>{let Re=Me[Math.max(0,ve-1)].pts[ie],We=Me[Math.min(He,ve+1)].pts[ie],Ze=Me[ve].pts[Math.max(0,ie-1)],ct=Me[ve].pts[Math.min(de.length-1,ie+1)];return Ne.set(We[0]-Re[0],We[1]-Re[1],We[2]-Re[2]),je.set(ct[0]-Ze[0],ct[1]-Ze[1],ct[2]-Ze[2]),Ne.cross(je).normalize(),Ne.toArray()},Le=(ve,ie)=>ee.vertex(Me[ve].pts[ie],Ee(ve,ie),Me[ve].c,Me[ve].pts[ie][3]);for(let ve=0;ve<He;ve++)for(let ie=0;ie<de.length-1;ie++)Le(ve,ie),Le(ve+1,ie),Le(ve+1,ie+1),Le(ve,ie),Le(ve+1,ie+1),Le(ve,ie+1)}qi.forEach((P,G)=>{let _=P.p,W=Math.hypot(...[0,1].map(oe=>t.atDistance(_[_.length-1][0],P.dist)[oe]-t.atDistance(_[0][0],P.dist)[oe])),q=_[0][0],K=_[_.length-1][0],Y=oe=>{let ee=1;for(;ee<_.length-1&&_[ee][0]<oe;)ee++;let te=Math.min(1,Math.max(0,(oe-_[ee-1][0])/(_[ee][0]-_[ee-1][0])));return _[ee-1][1]+(_[ee][1]-_[ee-1][1])*te};h(W,P.step||1.3,P.depth,P.crown,P.rough,oe=>{let ee=q+(K-q)*oe/W,te=.6*l.noise2(ee*.021+G*9.1,4.4)+.4*l.noise2(ee*.06+G*5.3,8.8),ke=Y(ee),He=ke+(P.uneven||0)*(Math.max(ke,0)*1.9+2)*(te-.45),de=P.dist*(1+.04*Math.sin(ee*.011+G)),[Me,Se]=t.atDistance(ee,de),Ne=Math.hypot(Me,Se);return{x:Me,z:Se,top:ke===0&&He<=0?0:Math.max(0,t.heightAt(ee,He,de)),out:[Me/Ne,Se/Ne]}},G*31.7+5,P.warm,G===0?s:i)});let x=62;for(;x<294;){let P=Math.min(r.range(9,26),297-x),G=r.range(650,1700),_=r.range(6,13),W=P*Math.PI*G/180,q=x,K=r.range(0,500);h(W,G*.008,26,r.range(9,18),.35,Y=>{let oe=Y/W,ee=(q+P*oe)*Math.PI/180,te=G*(1+.12*(l.noise2(oe*3+K,2.2)-.5)),ke=Math.min(1,oe*9,(1-oe)*9);return{x:Math.sin(ee)*te,z:-Math.cos(ee)*te,top:_*ke*(.55+.7*l.noise2(oe*9+K,6.6)),out:[Math.sin(ee),-Math.cos(ee)]}},K),x+=P*r.range(.7,1.15)}let g=[0,1,2,3].map(P=>{let G=new n.IcosahedronGeometry(1,1),_=G.attributes.position,W=new n.Vector3;for(let q=0;q<_.count;q++){W.fromBufferAttribute(_,q);let K=.78+.5*l.noise2(W.x*2.1+P*9+W.y*1.3,W.z*2.1+W.y*1.7+20);_.setXYZ(q,W.x*K,W.y*K,W.z*K),W.normalize(),G.attributes.normal.setXYZ(q,W.x,W.y,W.z)}return G});function m(P,G,_,W,q,K,Y=0){d.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(W,q,W*r.range(.8,1.2))),d.setPosition(P,G,_),i.add(g[r.int(0,3)],d,f(K*r.range(.8,1.25),Y+r.range(0,.4)))}function y(P,G,_,W,q){let K=Math.max(0,a(P,G)),Y=Math.sqrt(7/q);for(let oe=0;oe<q;oe++){let ee=r.range(-.45,.45);m(P+ee*W,K+_*r.range(.12,.5+.25*(1-Y))*(1.1-Math.abs(ee)),G+r.range(-.35,.35)*W,W*r.range(.12,.28)*Y,_*r.range(.26,.5)*Y,1.15,-.5)}}{let[P,G]=t.atDistance(2240,640),_=t.heightAt(2240,26,640);m(P,_*.45,G,1.3,_*.5,.8);for(let W=0;W<13;W++){let q=r.range(.12,.95),K=1.7*Math.sin(Math.PI*(.12+.8*q));m(P+r.range(-.8,.8)*K,_*q,G,K*r.range(.35,.65),_*r.range(.05,.1),.8)}}for(let[P,G,_,W]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[q,K]=t.atDistance(P,_);y(q,K,t.heightAt(P,G,_)-a(q,K),W,26)}function T(P,G,_,W=0){let q=P/1965;for(let[K,Y,oe]of _){let[ee,te]=t.atDistance(K,P*r.range(.98,1.02)),ke=t.heightAt(K,Y,P),He=oe*q;m(ee,ke*.42,te,He*.85,ke*.46,G,W);for(let de=0;de<9;de++){let Me=r.range(-1,1);m(ee+Me*He*.8,ke*(.84-.42*Me*Me-r.range(0,.12)),te,He*r.range(.2,.36),ke*r.range(.12,.17),G,W)}}}T(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),T(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let L=1.9,k=new n.Vector3(0,1,0),v=new n.Vector3,w=new n.Vector3,R=new n.Vector3,p=new n.Quaternion;function M(P,G,_,W=640){let q=W/1965,[K,Y]=t.atDistance(P,W),oe=t.heightAt(P,G,W),ee=_*q,te=[-Y/W,K/W],ke=Math.round(8+_*1.8);for(let He=0;He<ke;He++){let de=r.range(-1,1),Me=de*ee*.9,Se=(oe-.4)*Math.sqrt(1-.75*de*de)*r.range(.8,1),Ne=Math.hypot(Me,Se),je=r.range(.3,.72);v.set(te[0]*Me,Se,te[1]*Me).normalize(),d.compose(w.set(K+te[0]*Me*je,.3+Se*je,Y+te[1]*Me*je),p.setFromUnitVectors(k,v),R.set(.3+.045*Ne,Ne*.28,.3+.045*Ne)),i.add(g[r.int(0,3)],d,f(L*r.range(.85,1.2),1))}}M(1288,23,21),M(1183,6,11),M(1425,7,9),M(1887,23,8);for(let P of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[G,_]=t.atDistance(P,420),W=t.heightAt(P,r.range(19,25),420);for(let q=0;q<4;q++)m(G+r.range(-.12,.12),W*(.45+.15*q),_,.38-.05*q,W*.12,L,1)}T(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),T(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let S=e.CONFIG.MILLS,A=0;for(let P=0;P<900&&A<30;P++){let G=r()<.3,_=-r.range(G?190:420,1100),W=G?r.range(30,420):-r.range(36,140);if(a(W,_)<.3||S.some(K=>Math.hypot(W-K.x,_-K.z)<24))continue;let q=r.range(1.4,3);y(W,_,q,q*r.range(1.2,2.4),7),A++}let z=new n.BoxGeometry(1,1,1),N=(()=>{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),G=new n.ExtrudeGeometry(P,{depth:1,bevelEnabled:!1});return G.translate(0,0,-.5),G.rotateY(Math.PI/2),G})(),H=new n.ConeGeometry(.7071,1,4);H.rotateY(Math.PI/4),H.translate(0,.5,0);let E=(P,G,_,W,q,K,Y)=>d.makeRotationY(W).scale(new n.Vector3(q,K,Y)).setPosition(P,G,_),b=[.1,.066,.052],D=[.055,.062,.066];function F(P,G,_,W,q,K,Y=r.range(-.5,.5)){let[oe,ee]=t.atDistance(P,G),te=Math.max(.3,a(oe,ee))-.1,ke=Math.atan2(-oe,-ee)+Y;o.add(z,E(oe,te+q/2,ee,ke,_,q,W),b,te),o.add(N,E(oe,te+q,ee,ke,_+.8,K,W+1),D,te),o.add(z,E(oe+Math.cos(ke)*_*.3,te+q+K,ee-Math.sin(ke)*_*.3,ke,.9,1.6,.9),b,te)}F(2768,330,11,5,1.5,1.3,.12),F(2840,330,8.4,5.6,1.6,1.6,.2),F(262,690,11,7,2.1,2.4,.5),F(352,660,8,6,2,1.9,-.2),F(60,640,12,7,2,2.2,-.3),F(-180,700,14,9,2.4,3.2,.3),F(3180,600,13,8,2.3,3,-.3);{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),G=new n.ExtrudeGeometry(P,{depth:1,steps:5,bevelEnabled:!1});G.translate(0,0,-.5);let _=G.attributes.position;for(let oe=0;oe<_.count;oe++)_.setY(oe,_.getY(oe)*(1-.16*(1-4*(_.getZ(oe)+.1)**2)));G.rotateY(Math.PI/2),G.computeVertexNormals();let[W,q]=t.atDistance(1834,166),K=a(W,q)-.1,Y=Math.atan2(-W,-q)+1.1;o.add(z,E(W,K+.55,q,Y,2.7,1.1,2.3),[.05,.036,.03],K),o.add(G,E(W,K+1,q,Y,3.1,1.45,3.1),[.04,.03,.026],K)}for(let[P,G,_]of[[2515,318,8],[2701,300,4.2]]){let[W,q]=t.atDistance(P,G),K=Math.max(.3,a(W,q)),Y=Math.atan2(-W,-q);o.add(z,E(W,K+.45,q,Y,_,.9,3.2),[.03,.04,.018],K),o.add(N,E(W,K+.9,q,Y,_,.4,3.4),[.3,.29,.3],K)}function B(P,G,_,W,q){let[K,Y]=t.atDistance(P,G),oe=t.heightAt(P,_,G),ee=Math.atan2(-K,-Y)+.35;if(o.add(z,E(K,oe*.4,Y,ee,W,oe*.8,W),q?b:[.05,.03,.03],.4),o.add(H,E(K,oe*.8,Y,ee,W*1.04,oe*.2,W*1.04),D,.4),!q)return;let te=W*2.6;o.add(z,E(K+Math.cos(ee)*te,oe*.1,Y-Math.sin(ee)*te,ee,W*4.2,oe*.2,W*2),b,.4),o.add(N,E(K+Math.cos(ee)*te,oe*.2,Y-Math.sin(ee)*te,ee,W*4.2,oe*.15,W*2.2),D,.4)}B(1487,700,27,1.3,!1),B(3420,1900,30,4,!0);let V=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=P=>{e.addSharedUniforms(P),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:s,treeMaterial:V}}var Ui=[.74,.66,.62],Ki=[.21,.185,.155],fa=[.06,.05,.042];function fs(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:l}=e,r=e.rng("terrain-props"),i=yo(e),s=yo(e),d=[],c=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),h=new o.Matrix4,x=new o.Matrix4,g=new o.Euler,m=new o.Quaternion,y=(p,M=.18)=>{let S=1+r.range(-M,M);return p.map(A=>A*S)},T=(p,M,S,A,z,N,H,E,b,D,F=0,B=0,V=0)=>{x.compose(new o.Vector3(z,N,H),m.setFromEuler(g.set(F,B,V)),new o.Vector3(E,b,D)).premultiply(h),p.add(M,x,S,A)},L=(p,M,S,A,z=0,N=0)=>h.compose(new o.Vector3(p,M,S),m.setFromEuler(g.set(z,A,N,"YXZ")),new o.Vector3(1,1,1)),k=(p,M)=>Math.atan2(-p,-M);g.order="XYZ";function v(p,M,S,A){let[z,N,H]=t.onGround(p,M);L(z,N-.1,H,k(z,H)+A),g.order="XYZ";let E=S,b=(...D)=>T(s,c,y(Ui,.06),N,...D);for(let D of[-1,.45,1]){let F=D*(E/2-.12);b(F,.21,.2,.07,.46,.07),b(F,.42,-.25,.07,.9,.06,-.16),b(F,.41,0,.05,.06,.5)}for(let D=0;D<4;D++)b(0,.455,.2-D*.13,E,.03,.1);b(0,.41,.26,E,.09,.03),b(0,.84,-.31,E,.11,.03,-.16),d.push({what:"bench",x:z,z:H,radius:E/2+.4})}v(790,1289,2.4,.25),v(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[M,S]=t.atDistance(1313,p-.7);L(M,0,S,k(M,S)+.12,0,.02),g.order="XYZ";for(let A=0;A<4;A++)T(i,c,y(Ki),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-A*.24,2.5+r.range(-.15,.15),.045,.21);for(let A of[-1,.05,1])for(let z of[-.3,.32])T(i,f,y(fa),0,A,-.05,z,.05,.5,.05);d.push({what:"jetty",x:M,z:S,radius:1.25})}{let M=l.LAYOUT.path.xCenter-1.25,S=n(M,-188);L(M,S,-188,.05),g.order="XYZ";for(let A of[-1,1])T(s,c,y(fa),S,A*.6,.66,0,.13,1.35,.13);for(let A=0;A<6;A++)T(s,c,y(fa),S,0,.26+A*.19,0,1.15,.183,.05);T(s,c,y(fa),S,0,.72,.05,1.3,.11,.05,0,0,.7),d.push({what:"gate",x:M,z:-188,radius:1.2})}for(let[p,M,S,A]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let z=n(p,M);L(p,z,M,r.range(0,3)),g.order="XYZ",T(s,f,y([.075,.066,.055]),z,0,S/2-.12,0,.055,S,.055,A,0,A*.6),d.push({what:"post",x:p,z:M,radius:.15})}let w=[0,1,2].map(p=>{let M=new o.IcosahedronGeometry(1,0),S=M.attributes.position;for(let A=0;A<S.count;A++){let z=.75+.45*a.noise2(S.getX(A)*3+p*11,S.getZ(A)*3+S.getY(A)*5+9);S.setXYZ(A,S.getX(A)*z,S.getY(A)*z*.65,S.getZ(A)*z)}return M.computeVertexNormals(),M});for(let p=0,M=0;p<420&&M<12e3;M++){let S=6-62*Math.pow(r(),1.4),A=l.LAYOUT.path.xCenter+r.range(-1.35,1.35),z=a.pathMask(A,S);if(r()>.06+3.2*z*(1-z)+.35*z)continue;let N=.01+.045*Math.pow(r(),3.5),H=n(A,S);L(A,H+N*.1,S,r.range(0,6.28)),g.order="XYZ";let E=r.range(.75,1.15);T(s,w[p%3],[.27*E,.21*E,.18*E],H,0,0,0,N,N,N*r.range(.7,1.3)),p++}let R=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return R.name="terrain props",R.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},R.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:s,material:R,places:d}}var ji=1500;async function $i(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.Group;l.name="terrain";let r=(p,M,S,A,{order:z=0,parent:N=l,tall:H=1.8}={})=>{let E=F=>{let B=new t.Mesh(F,S);return B.name=p,B.renderOrder=z,A&&B.layers.set(a.MAIN_ONLY),N.add(B),B},b=In(t,M,e.eye,ji,{grow:F=>F*H+.5}).map(F=>({mesh:E(F.geometry),block:F.block}));if(b.length===1)return e.culler.add(b[0].mesh,b[0].block),[b[0].mesh];M.boundingSphere||M.computeBoundingSphere();let D=E(M);return e.culler.addSet(D,b),[D,...b.map(F=>F.mesh)]},i=cs(e),s=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,s),s.dispose();let d=[],c=new t.Group;c.name="ground",l.add(c);for(let p of is(e)){let M=r(`ground ${p.name}`,p.geometry,i.material,p.mainOnly,{order:10,parent:c});p.name==="unmirrored"&&d.push(...M)}let f=hs(e),h=fs(e,f),x=ds(e,f,h.dry),g=e.mirrorNeed,[m,y]=Vn(t,x.trees.build(),(p,M,S,A,z,N,H,E,b)=>g.point(p,M,S)||g.point(A,z,N)||g.point(H,E,b)||g.point((p+A+H)/3,(M+z+E)/3,(S+N+b)/3)||g.point((p+A)/2,(M+z)/2,(S+N)/2)||g.point((A+H)/2,(z+E)/2,(N+b)/2)||g.point((H+p)/2,(E+M)/2,(b+S)/2)),T=[],L=[];if(m&&L.push(...r("far trees",m,x.treeMaterial,!1,{tall:3})),y){let p=r("far trees",y,x.treeMaterial,!0,{tall:3});L.push(...p),T.push(...p)}L.push(...r("right wood",x.wood.build(),x.treeMaterial,!0,{tall:3})),T.push(...d);let k=!0;r("waterside props",h.wet.build(),h.material,!1),r("props and farms",h.dry.build(),h.material,!0),o.add(l);let v=i.uniforms,w=(p,M,S)=>n.define({id:`terrain.${p}`,tab:"Terrain",label:M,...S});w("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:p=>v.uPathVis.value=p}),w("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:p=>v.uGroundTint.value.setRGB(...p)}),w("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:p=>v.uTexScale.value=p}),w("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:p=>v.uWetness.value=p});let R=(p,M,S,A)=>w(p,M,{min:0,max:1,step:.01,value:A,onChange:z=>S.value=z});return R("trackPatches","Track: grain gathered into damp and dry patches",v.uTrackPatches,0),R("trackRagged","Track: wandering edges and middle strip",v.uTrackRagged,0),R("bankLip","Far bank waterline: lighter, broken lip",v.uBankLip,0),R("ditchRim","Right ditch: rough near bank hides water",v.uDitchRim,1),w("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:p=>{for(let M of L)M.userData.on=p>.001,M.scale.y=Math.max(p,.001)}}),{group:l,ground:c,places:h.places,groundMaterial:i,update(){if(i.prepare(),g.lean!==k){k=g.lean;for(let p of T)p.layers.set(k?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(l),l.traverse(p=>p.geometry&&p.geometry.dispose()),i.material.dispose(),i.dispose(),x.treeMaterial.dispose(),h.material.dispose();for(let p of i.textures)p.dispose()}}}var ja={};ro(ja,{TEXTURED:()=>ga,create:()=>l0});var it=eo(Wt()),Kt=e=>e.isVector3?e:new it.Vector3(e[0],e[1],e[2]),pa=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,l=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=l*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,l,r){let i=new it.Vector3().subVectors(n,t).cross(new it.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],d=[0,1,2,0,2,3];s.forEach((c,f)=>this.vert(c,i,l[d[f]][0],l[d[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let l=t.map(Kt),r=l.length,i=[],s=[],d=this.rnd()*3,c=this.rnd()*3,f=.86+.14*this.rnd();for(let h=0;h<r;h++){let x=new it.Vector3().subVectors(l[Math.min(r-1,h+1)],l[Math.max(0,h-1)]).normalize(),g=Kt(Array.isArray(n[0])||n[0]?.isVector3?n[h]:n),m=g.clone().addScaledVector(x,-g.dot(x)).normalize(),y=new it.Vector3().crossVectors(x,m),[T,L]=typeof o=="function"?o(h/(r-1)):o,k=(v,w)=>l[h].clone().addScaledVector(m,v*T/2).addScaledVector(y,w*L/2);i.push([k(-1,-1),k(1,-1),k(1,1),k(-1,1)]),h&&(d+=l[h].distanceTo(l[h-1])),s.push([d/this.tile,T/this.tile,L/this.tile])}for(let h=0;h<r-1;h++)for(let x=0;x<4;x++){let g=(x+1)%4,m=s[h][1+x%2],y=c+x*.27;this.quad(i[h][x],i[h][g],i[h+1][g],i[h+1][x],[[y,s[h][0]],[y+m,s[h][0]],[y+m,s[h+1][0]],[y,s[h+1][0]]],f)}if(!a.open){let h=[[0,0],[.1,0],[.1,.1],[0,.1]],x=i[0],g=i[r-1];this.quad(x[3],x[2],x[1],x[0],h,f),this.quad(g[0],g[1],g[2],g[3],h,f)}}box(t,o,n,a,l){let r=Kt(t),[i,s]=l?l.map(Kt):[new it.Vector3(1,0,0),new it.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],i)}pole(t,o,n,a,l=7,r={}){let i=Kt(t),s=Kt(o),d=new it.Vector3().subVectors(s,i),c=d.length();d.normalize();let f=Math.abs(d.y)>.9?new it.Vector3(1,0,0):new it.Vector3(0,1,0);f.addScaledVector(d,-f.dot(d)).normalize();let h=new it.Vector3().crossVectors(d,f),x=this.rnd()*3,g=this.rnd()*3,m=.86+.14*this.rnd(),y=r.segs??1,T=r.bend??0,L=(k,v)=>{let w=v/y,R=k/l*Math.PI*2,p=n+(a-n)*w,M=f.clone().multiplyScalar(Math.cos(R)).addScaledVector(h,Math.sin(R)),S=i.clone().addScaledVector(d,c*w).addScaledVector(M,p);return S.y-=T*4*w*(1-w),[S,M,x+k/l*6.28*n/this.tile,g+c*w/this.tile]};for(let k=0;k<y;k++)for(let v=0;v<l;v++){let w=[L(v,k),L(v+1,k),L(v+1,k+1),L(v,k+1)];for(let R of[0,1,2,0,2,3])this.vert(w[R][0],w[R][1],w[R][2],w[R][3],m)}for(let k=1;k<l-1;k++){for(let v of[0,k+1,k])this.vert(L(v,0)[0],d.clone().negate(),v*.03,0,m);for(let v of[0,k,k+1])this.vert(L(v,y)[0],d,v*.03,0,m)}}grid(t,o,n,{wrap:a=!1,flip:l=!1}={}){let r=[];for(let h=0;h<=o;h++)for(let x=0;x<=t;x++)r.push(n(x,h));let i=(h,x)=>r[x*(t+1)+h],s=r.map(()=>new it.Vector3),d=[],c=new it.Vector3,f=new it.Vector3;for(let h=0;h<o;h++)for(let x=0;x<t;x++){let g=h*(t+1)+x,m=[g,g+1,g+t+2,g+t+1];for(let y of[[m[0],m[1],m[2]],[m[0],m[2],m[3]]]){let T=l?[y[0],y[2],y[1]]:y;c.subVectors(r[T[1]].p,r[T[0]].p),f.subVectors(r[T[2]].p,r[T[0]].p);let L=c.clone().cross(f);if(!(L.lengthSq()<1e-14)){for(let k of T)s[k].add(L);d.push(T)}}}if(a)for(let h=0;h<=o;h++){let x=s[h*(t+1)],g=s[h*(t+1)+t];x.add(g),g.copy(x)}for(let h of s)h.normalize();for(let h of d)for(let x of h)r[x].tint&&(this.tint=r[x].tint),this.sheltered=!!r[x].sheltered,this.vert(r[x].p,s[x],r[x].u,r[x].v,r[x].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,n,a=[0,0,1],l=[1,0,0],r=20,i=6){let s=Kt(t),d=Kt(a),c=Kt(l),f=new it.Vector3().crossVectors(d,c);this.grid(r,i,(h,x)=>{let g=h/r*Math.PI*2,m=x/i*Math.PI*2,y=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(f,Math.sin(g));return{p:s.clone().addScaledVector(y,o+n*Math.cos(m)).addScaledVector(d,n*Math.sin(m)),u:g,v:m}})}get triangles(){return this.pos.length/9}geometry(){let t=new it.BufferGeometry;return t.setAttribute("position",new it.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new it.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new it.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new it.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new it.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:ps,sin:ms,cos:Yi,min:vs,max:jt,abs:Fo,floor:gs,sqrt:Xi,pow:zl}=Math,$t=(e,t,o)=>vs(o,jt(t,e)),Po=(e,t,o)=>e+(t-e)*o,oo=(e,t,o)=>{let n=$t((o-e)/(t-e),0,1);return n*n*(3-2*n)},Nt={from:-.05,past:.03,over:1.045};function ws({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:l=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),s=n*Nt.over,d=o+Nt.past-Nt.from,c=1/Nt.over,f=-Nt.from/d,h=1-Nt.past/d,x=64,g=Float32Array.from({length:x*x},()=>l()),m=(z,N)=>{let H=gs(z),E=gs(N),b=z-H,D=N-E,F=H&x-1,B=H+1&x-1,V=(E&x-1)*x,P=(E+1&x-1)*x,G=b*b*(3-2*b),_=D*D*(3-2*D);return Po(Po(g[V+F],g[V+B],G),Po(g[P+F],g[P+B],G),_)},y=[1/3,2/3,1].map((z,N)=>({u:z*c,w:.07*(N===2?1.1:.9+.3*l())/s,bow:.012*r*(l()-.5),ph:l()*6})),T=Array.from({length:a},(z,N)=>{let H=N===0||N===a-1;return{v:Po(f+.004,h-.003,N/(a-1))+(H?0:r*(l()-.5)*.12/d),w:.064*(.75+.5*l())/d,tilt:r*(l()-.5)*.09/d,over:c+(.02+l()*.05)/s}}),L=.905*c,k=o-.5,v=1.75,w=.62,R=2.45,p=z=>{let N=(1.1-Xi(jt(0,1.21-.4*z)))/.2;return(1-N)*(1-N)*v+2*N*(1-N)*R+N*N*w},M=z=>k-.16*ms(ps*z),S=[.31,.62].map(z=>z*L),A=Array.from({length:e},(z,N)=>{let H=$t((N+.5)/e/L,0,1);return{hub:p(H),tip:M(H)}});for(let z=0;z<t;z++){let N=(z+.5)/t,H=(N-f)*d,E=T.filter(D=>(Fo(N-D.v)-Fo(D.tilt)*.5)*t<D.w*t*.95+3),b=.006*c*(.5+.5*Yi(N*t*(2*ps)/(t/16)));for(let D=0;D<e;D++){let F=(D+.5)/e,B=0,V=0;if(N>=f-.002&&N<=h+.004){for(let ve of y){let ie=Fo(F-(ve.u+ve.bow*ms(N*9+ve.ph)))*e,Re=ve.w*e/2;B=jt(B,$t(Re-ie+.5,0,1)),V=jt(V,1-oo(Re*.6,Re*1.9+1.5,ie))}V=jt(V,1-oo(1.5,5,F*e))}for(let ve of E){if(F>ve.over)continue;let ie=Fo(N-(ve.v+ve.tilt*(F-.5)))*t,Re=ve.w*t/2;B=jt(B,$t(Re-ie+.5,0,1)),V=jt(V,1-oo(Re*.6,Re*1.9+2,ie))}let{hub:P,tip:G}=A[D],_=$t((L-b-F)*e+.5,0,1),W=$t((H-P)/d*t+.5,0,1),q=$t((G-H)/d*t+.5,0,1),K=_*W*q,Y=vs((L-b-F)*s,F*s+.03,H-P,G-H),oe=1-oo(.035,.06,Y),ee=0;for(let ve of S)ee=jt(ee,1-oo(.012,.028,Fo(F-ve)*s));let te=.985+.03*(m(D*.9,z*.9)-.5)+.012*(((D>>1)+(z>>1))%2),ke=.86+.14*oo(.15,.75,m(F*5.5+3.1,N*14+1.7)*.6+m(F*1.9,N*46)*.4),He=1-.16*(1-oo(0,.9,H-P))-.07*(1-oo(0,.25,Y)),de=1-.05*V,Me=te*ke*He*de*(1-.07*ee)*(1-.05*oe),Se=.8+.4*m(F*40+9,N*300+5),Ne=.78+.22*m(F*9+7,N*60+2),je=K*Ne*ke*(1-.45*oe)*(1-.4*ee)*(1-.72*V),Ee=(z*e+D)*4,Le=jt(K,B);i[Ee]=$t(Po(Se,Me,K),0,1)*255,i[Ee+1]=K*255,i[Ee+2]=$t(je,0,1)*255,i[Ee+3]=Le*255}}return{data:i,width:e,height:t}}var xs=eo(Wt());var{PI:rt,sin:yt,cos:et,min:qa,max:No,abs:Ho,pow:xo,round:bs}=Math,ao=(e,t,o)=>qa(o,No(t,e)),Je=(e,t,o)=>e+(t-e)*o,It=(e,t,o)=>{let n=ao((o-e)/(t-e),0,1);return n*n*(3-2*n)},xe=(e,t,o)=>new xs.Vector3(e,t,o);function Ua(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,l]=e[n],[r,i]=e[n+1],s=r-a,d=n?(i-e[n-1][1])/(r-e[n-1][0]):(i-l)/s,c=n+2<o?(e[n+2][1]-l)/(e[n+2][0]-a):(i-l)/s,f=(t-a)/s,h=f*f,x=h*f;return(2*x-3*h+1)*l+(x-2*h+f)*s*d+(-2*x+3*h)*i+(x-h)*s*c}}var xt=2.2,Zi=Ua([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function ks(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:l=1,drop:r=0,droop:i=0}={}){let s=e.hub-2.24,d=f=>t*Zi(Je(2.2,11.65,(f-xt)/(s-xt)));return{k:t,top:s,R:d,profile:f=>Je(Ji(f),.96*xo(No(0,1-xo(f,n)),.5),o*It(0,.2,f)),capW:t*a,capH:l,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:f=>d(f)*et(rt/8)}}function Ms(e,t,o){let n=e-bs(e/(rt/4))*(rt/4),a=t*et(rt/8)/et(n),l=t*(1-o),r=ao(.5+(l-a)/(2*.022*t),0,1);return Je(l,a,r)-.022*t*r*(1-r)}function Ss(e,t,o,{cols:n=12,rows:a=40,off:l=[0,0],tip:r=[0,0],relief:i=1}){let s=n*8,d=(g,m,y)=>{let T=ao((y-xt)/(t.top-xt),0,1);return xe(l[0]+r[0]*T+yt(g)*m,y,l[1]+r[1]*T+et(g)*m)},{top:c,R:f}=t,h=[[.62,xt+.3],[.5,xt+.06],[.3,xt-.03],[.12,xt-.02],[.02,xt+.06]],x=a+h.length;return e.grid(s,x,(g,m)=>{let y=g/s*rt*2,T=g%s/s,L,k=0;if(m<h.length)k=h[m][0],L=h[m][1];else{let b=(m-h.length)/a;L=Je(xt+.16,c,b)}let v=T*8,w=o(v*2.2+3,L*.7)-.5,R=o(v*9,L*2.6+40)-.5,p=m<h.length?(o(v*14,90)-.5)*.18*i:0,M=Ms(y,f(No(L,xt)),.012)-k+(w*.13+R*.05)*i,S=Je(.55,1,It(0,1.5,c-L)),A=m<h.length-1?.55:Je(.85,1,It(0,.5,L-xt)),z=.78+.45*(o(v*6+7,L*.22)-.5)+.6*(o(v*1.3,L*.35+20)-.5),N=o(v*.9+60,L*.22+5)-.5,H=[1+.7*N,1,1+1.1*N],E=.5*(o(v*1.7+11,L*.45)-.5);return{p:d(y,M,L+p),u:g/s*14+E,v:L/2,k:qa(1.1,z)*S*A,tint:H,sheltered:m<h.length}},{wrap:!0}),d}function Ts(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,l=[-.6,0,.5,1.3,xt+.32];e.grid(a,l.length-1,(r,i)=>{let s=r/a*rt*2,d=l[i],c=s-bs(s/(rt/4))*(rt/4),f=t.k*Je(5.42,5.25,ao(d/xt,0,1))*et(rt/8)/et(c);return{p:xe(o[0]+yt(s)*f,d,o[1]+et(s)*f),u:r/a*16,v:d/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function zs(e,t,{off:o=[0,0],front:n=0}){let l=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,s)=>{let d=i/48*rt*2,c=Ms(d,r[s]*t.k*1.01,.04);return{p:xe(o[0]+yt(d)*c,l[s],o[1]+et(d)*c),u:i/48*14,v:l[s]/1.5,k:[.6,1,.9,.55][s]*Je(1,.3,It(.9,.975,et(d-n+.12))),sheltered:!0}},{wrap:!0})}function _o(e,t,o){let n=t*rt/180,a=xe(yt(n),0,et(n)),l=xe(et(n),0,-yt(n));return{N:a,X:l,at(r,i,s=0,d=null){let c=(d??(i<xt?e.k*Je(5.42,5.25,i/xt)*et(rt/8):e.apothem(i)))+s;return xe(o[0],i,o[1]).addScaledVector(a,c).addScaledVector(l,r)}}}var Ka=[.7,.68,.61],Wa=[.12,.09,.06],Qi=[.035,.034,.036];function Bo(e,t,o,n,a,l,r){let i=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),d=No(i.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,c=(x,g,m=0)=>o.at(x,g,m,d),f=xe(0,1,0);t.color=[.055,.044,.035],t.beam([c(n,a-r/2-.1,-.3),c(n,a+r/2+.1,-.3)],[l+.2,.62],o.X),e.color=Qi,e.beam([c(n,a-r/2,.012),c(n,a+r/2,.012)],[l,.03],o.X),e.color=Wa;let h=.065;for(let x of[-1,1])e.beam([c(n+x*l/2,a-r/2,.03),c(n+x*l/2,a+r/2,.03)],[h,.06],o.X);e.beam([c(n-l/2-.03,a+r/2,.03),c(n+l/2+.03,a+r/2,.03)],[h,.06],f),e.beam([c(n-l/2-.1,a-r/2-.03,.06),c(n+l/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([c(n,a-r/2,.03),c(n,a+r/2,.03)],[.035,.035],o.X),e.beam([c(n-l/2,a,.03),c(n+l/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([c(n,a-r*.4,.05),c(n,a-r*.05,.05)],[l*.42,.02],o.X),t.beam([c(n+l/2+.28,a-r/2,.03),c(n+l/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([c(n-l/2-.22,a+r/2+.17,.06),c(n+l/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function Cs(e,t,o,n,a,l){let r=xe(0,1,0);e.detail=t.detail=o.detail=.45;let i=(k,v,w,R)=>{let p=n.k*5.4*et(rt/8)+.03,M=(A,z,N=0)=>k.at(A,z,N,p);t.color=[.06,.047,.037];let S=5;for(let A=0;A<S;A++){let z=v-R/2+(A+.5)*R/S;t.beam([M(z,.28,0),M(z,.28+w,0)],[R/S-.015,.06+.012*(A%2)],k.X)}for(let A of[.65,.28+w-.4])t.beam([M(v-R/2,A,.05),M(v+R/2,A,.05)],[.13,.05],r);e.color=Wa;for(let A of[-1,1])e.beam([M(v+A*(R/2+.05),.1,.03),M(v+A*(R/2+.05),.33+w,.03)],[.1,.12],k.X);e.beam([M(v-R/2-.12,.35+w,.03),M(v+R/2+.12,.35+w,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let A=0;A<7;A++)o.beam([M(v-R/2-.45,.22,.14+A*.2),M(v+R/2+.45,.22,.14+A*.2)],[.18,.05],k.N);for(let A of[-1,0,1])o.beam([M(v+A*(R/2+.2),.1,.05),M(v+A*(R/2+.2),.1,1.4)],[.12,.16],k.X);o.beam([M(v-R/2-.2,.08,1.62),M(v+R/2+.2,.08,1.62)],[.3,.07],k.N)},s=_o(n,45,a);i(s,1.3,1.85,1),i(_o(n,225,a),0,1.85,1.1),Bo(e,t,s,.12,3.95,.62,.68),Bo(e,t,s,0,6.75,.55,.6),Bo(e,t,_o(n,180,a),.1,5.2,.55,.62),Bo(e,t,_o(n,270,a),0,4.4,.6,.66),Bo(e,t,_o(n,225,a),0,5.6,.6,.66),e.detail=.6;let d=.52,c=k=>[s.at(k,0,1,n.k*5.42*et(rt/8)),s.at(k,3.95,.12)],[f,h]=c(-.4),[x,g]=c(.4);for(let[k,v,w]of[[0,d,[.5,.48,.42]],[d,1,Wa]]){e.color=w;for(let[R,p]of[[f,h],[x,g]])e.beam([R.clone().lerp(p,k),R.clone().lerp(p,v)],[.06,.1],s.X);for(let R=1;R<14;R++){let p=R/14;p>k&&p<=v&&e.pole(f.clone().lerp(h,p),x.clone().lerp(g,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:m,r:y}=l,T=(k,v,w)=>xe(0,v,0).addScaledVector(y,k).addScaledVector(m,w);e.detail=.75,e.color=[.6,.57,.5],e.pole(T(-5.5,.2,3.5),T(-4.7,3.75,3.15),.075,.06,7),e.pole(T(-5.65,1.75,3.45),T(-5,1.1,3.4),.04,.04,6);let L=-4.35;for(let k of[4.9,5.5])e.beam([T(L,-.2,k),T(L,.5,k)],[.2,.14],y);e.beam([T(L-.35,.5,5.2),T(L+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([T(-4,.3,5.3),T(-3.2,1.45,5.2)],[.42,.3],m),e.color=Ka,e.beam([T(-3.2,1.45,5.2),T(-2.95,2,5.2)],[.3,.24],m)}function Rs(e,t,o,n,a){t.detail=e.detail=.7;let l=[];for(let r=0;r<9;r++){let i=rt*.5+rt*(r+.5)/9;l.push([et(i-rt/2+rt/2)*9.6,-yt(i-rt/2)*9.6])}l.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of l){let s=xe(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,i),d=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,d-.5,s.z],[s.x,d+.2,s.z],.13,.12,8),e.color=Ka,e.pole([s.x,d+.2,s.z],[s.x,d+.36,s.z],.128,.11,8)}}function Es(e,t,o,n){let{n:a,r:l}=t,{rnd:r}=e,i=(h,x,g)=>{let m=xe(0,0,0).addScaledVector(l,h).addScaledVector(a,g);return m.y=o(m.x,m.z)+x,m},s=xe(0,1,0);e.detail=.4;let d=n*3.6,c=n*7.8;e.color=[.06,.045,.035],e.beam([i(d,1.1,2.6),i(c,.55,2.6)],h=>[Je(3,1.7,h),2.4],s),e.color=[.075,.05,.036],e.beam([i(d-n*.3,2.75,2.6),i((d+c)/2,1.95,2.6),i(c+n*.35,1.35,2.7)],[2.9,.16],a);for(let h=0;h<6;h++){let x=-n*(5.1+h*.45);e.color=[.1,.07,.05].map(g=>g*r.range(.7,1.2)),e.beam([i(x,-.2,3.2),i(x+r.range(-.1,.1),r.range(.7,1.5)*(1-h*.09),3.2)],[.5,.9],l)}e.color=[.13,.1,.075];let f=null;for(let h=0;h<13;h++){let x=-11+h*1.85+r.range(-.3,.3),g=r.range(.95,1.35),m=6.6+r.range(-.25,.25);if(e.beam([i(x,-.3,m),i(x+r.range(-.12,.12),g,m)],[.14,.12],l),f&&r()<.8)for(let y of[.45,.85])e.beam([i(f[0],y,f[1]),i(x,y+r.range(-.12,.08),m)],[.09,.05],s);f=[x,m]}}var Ji=Ua([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),wt=3.05,ys=(e,t)=>e-.62*t*t*It(0,wt,e),Oa=-5.45;function Go(e,t){let o=ao((-t-1)/4.45,0,1),n=xo(1-xo(o,6),.5),a=e.capW*Je(3.42,3.16,It(-1,wt,t))*n,l=Ua([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*l*xo(1-xo(o,7),.62)}}function As(e,t,o,n,a,{slices:l=40,across:r=40,dx:i=0,relief:s=1,hero:d=!0}){let c=n.eave,f=v=>c-n.droop*v,h=(v,w,R=0)=>{let{w:p,h:M}=Go(n,v),S=1-Ho(w),A=S<=0?0:.5-.5*et(rt*S),z=n.profile(A)*p*(w<0?-1:1);return xe(i+z*(1-R/3),f(v)+A*M*(1-R/4),ys(v,A))},x=v=>{let w=1-v/l;return Je(wt,Oa,w*(1.6-.6*w))};e.detail=0;let g=[];for(let v=0;v<=l;v++)g.push(x(v));g[0]=Oa+.001,e.grid(r,l,(v,w)=>{let R=v/r*2-1,p=h(g[w],R),M=g[w],S=ao((p.y-c)/3.9,0,1),A=(a(p.z*1.1+5,R*4+50)-.5)*.14+(a(p.z*4+9,R*11+70)-.5)*.05,z=xe(i,c+1.2,ao(p.z,-3,1.5)),N=p.clone().sub(z).normalize();p.addScaledVector(N,A*s),(v===0||v===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let H=.84+.3*(a(p.z*3+2,R*1.5+8)-.5)+.25*(a(p.z*.8,R*2+15)-.5),E=M>-3?M/2:-1.5-(rt/2-Math.atan2(Ho(p.x-i)+1e-4,-(M+3)))*1.6;return{p,u:E,v:S*2.4,k:qa(1,H)*Je(.8,1,It(0,.12,S))}},{flip:!0}),e.grid(r,2,(v,w)=>{let R=v/r*2-1,p=h(wt,R,w===0?0:.32);return p.z+=[0,.03,-.45][w],{p,u:R*3,v:w*.15,k:[.9,.7,.5][w],sheltered:!0}},{flip:!0}),e.grid(1,l,(v,w)=>{let{w:R}=Go(n,g[w]);return{p:xe(i+(v?1:-1)*R*.985,f(g[w])+.03,g[w]),u:v,v:g[w]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let m=d?13:5,y=Go(n,wt).w*.95,T=Go(n,wt).h,L=v=>{let w=0,R=1,p=Ho(v)/(Go(n,wt).w*.965);for(let M=0;M<18;M++){let S=(w+R)/2;n.profile(S)>p?w=S:R=S}return w*T*.985};for(let v=0;v<m;v++){let w=Je(-y,y,v/m),R=Je(-y,y,(v+1)/m),p=wt-.34+(d?.03*(v%2):0),M=.8+.2*a(v*3.3,4);t.color=[.066*M,.051*M,.039*M];let S=f(wt)-.12-.12*It(y,y*.6,Ho(w+R)/2),A=xe(i+w,S,p),z=xe(i+R,S,p),N=D=>ys(wt,D/T)-wt,H=xe(i+R,f(wt)+L(R),p+N(L(R))),E=xe(i+w,f(wt)+L(w),p+N(L(w))),b=v*.37;if(t.quad(A,z,H,E,[[b,0],[b+.13,0],[b+.13,(H.y-S)/2],[b,(E.y-S)/2]]),d){let D=xe(0,0,-.04);t.quad(z,z.clone().add(D),H.clone().add(D),H,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(A.clone().add(D),A,E,E.clone().add(D),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let k=(v,w,R,p,M,S)=>{o.color=S;let A=14,z=xe(i+v,w,wt+.32),N=xe(0,0,1),H=E=>{let b=E/A*rt*2,D=.62-.38*et(b)*M;return xe(z.x+et(b)*R,w+yt(b)*p*D+.12*et(b)*M,z.z)};for(let E=0;E<A;E++)for(let b of[z,H(E),H(E+1)])o.vert(b,N,0,0)};t.color=[.05,.04,.032],t.detail=d?.3:.4,t.beam([xe(i-y*.72,c+.22,wt+.2),xe(i,c+.24,wt+.24),xe(i+y*.72,c+.22,wt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,d&&(k(-.62,c+.22,.72,.36,-1,[.6,.55,.52]),k(1.3,c+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([xe(i-y*.84,c+.02,wt+.3),xe(i+y*.84,c+.02,wt+.3)],[.06,.03],[0,1,0]))}function Ds(e,t,o,{dx:n=0,layout:a={},hero:l=!0,sides:r=7,fat:i=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},d=o.eave,c=[.22,.18,.14],f=(k,v,w)=>k.clone().addScaledVector(v.clone().sub(k).normalize(),-w);e.color=c,e.detail=.15;let h=xe(n,.55,s.foot),x=o.hub-1.12;e.beam([xe(n-s.spruit,x,s.spruitZ),xe(n,x,s.spruitZ),xe(n+s.spruit,x,s.spruitZ)],k=>{let v=1-Ho(k-.5);return[.34*i*(.4+.6*v),.36*i*(.4+.6*v)]},[0,0,1]);let g=d+.3;e.beam([xe(n-s.short,g,s.shortZ),xe(n+s.short,g,s.shortZ)],[.28*i,.28*i],[0,0,1]);let m=xe(n,d+.75,Oa+1);e.shade=(k,v)=>Je(.62,1,It(0,1.4,d+.2-v)),e.pole(h.clone().add(xe(0,-.1,-.12)),m,.24*i,.17*i,r+1,{segs:l?4:1}),e.shade=null;for(let k of[-1,1]){e.detail=.2;let v=xe(n+k*(s.spruit-.3),x,s.spruitZ-.2),w=h.clone().add(xe(k*.22,.05,.1));e.pole(w,f(v,w,.5),.135*i,.115*i,r,{segs:l?4:1,bend:.1}),e.detail=.35;let R=xe(n+k*(s.short-.25),g,s.shortZ-.18),p=h.clone().lerp(m,.09).add(xe(k*.2,0,0));e.pole(p,f(R,p,.45),.105*i,.09*i,r,{segs:l?3:1,bend:.05})}if(!l&&!a.wheel)return;e.detail=l?.55:.5;let y=xe(n,1.35,s.foot-.35),T=.42,L=l?16:8;e.pole(y.clone().add(xe(-.55,0,0)),y.clone().add(xe(.75,0,0)),.13,.11,8),e.ring(y.clone().add(xe(T,0,0)),.78,.055,[1,0,0],[0,1,0],L,l?6:4);for(let k=0;k<8;k++){let v=k*rt/4+.2,w=xe(0,et(v),yt(v));e.pole(y.clone().add(xe(T,0,0)),y.clone().add(xe(T,0,0)).addScaledVector(w,1.08),.035,.03,5)}for(let k of[-.42,.18])e.beam([xe(n+k,.05,s.foot+.1),xe(n+k,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([xe(n-.7,.12,s.foot-.1),xe(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Ls(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var e0=[.055,.043,.034],t0=[.05,.04,.032],o0=[.19,.125,.09];function Fs(e,t,o,n,a){let{segs:l,r0:r=2.05,lead:i,board:s,slim:d=[1,1,1,1],edge:c,twist:f,hero:h,rnd:x}=a,g=T=>ao((T-r)/(n-r),0,1),m=T=>Je(...s,g(T)),y=T=>Je(...c,g(T));for(let T=0;T<4;T++){let L=E=>Je(...i,g(E))*d[T],k=T*rt/2,v=T%2?-.2:.2,w=(E,b,D)=>{let F=Je(...f,g(b))*rt/180,B=b<r?F*It(1,r,b):F,V=E*et(B)+D*yt(B),P=-E*yt(B)+D*et(B)+v;return xe(V*et(k)-b*yt(k),V*yt(k)+b*et(k),P)},R=E=>w(1,E,0).sub(w(0,E,0)),p=(E,b,D,F,B)=>Array.from({length:B+1},(V,P)=>w(E(Je(D,F,P/B)),Je(D,F,P/B),b)),M=(E,b,D)=>Array.from({length:D+1},(F,B)=>R(Je(E,b,B/D))),S=xe(-yt(k),et(k),0);e.detail=0,e.color=e0;let A=xe(et(k),yt(k),0);e.beam([0,.5,1].map(E=>xe(-yt(k)*E*n,et(k)*E*n,v)),E=>[Je(.46,.24,E),Je(.36,.17,E)],A);let z=h?3:1,N=1.85;for(let E=0;E<z;E++){let b=P=>Je(L(P),m(P),(E+.5)/z),D=P=>(m(P)-L(P))/z+(h?.02:0),F=.8+.4*x();e.color=t0.map(P=>P*F);let B=N+(h?x()*.12:0),V=n+(h?(x()-.5)*.12:0);e.beam(p(b,.215-.022*E,B,V,l),P=>[D(Je(B,V,P)),.045],M(B,V,l))}o.detail=0,o.color=o0;let H=No(8,l*2);o.grid(1,H,(E,b)=>{let D=Je(r+Nt.from,n+Nt.past,b/H);return{p:w(E?Je(m(D),y(D),Nt.over):m(D),D,0),u:E,v:b/H}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([S.clone().multiplyScalar(1.72).setZ(v),S.clone().multiplyScalar(1.8).setZ(v)],[.465,.37],A))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([xe(0,0,-.55),xe(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,h?12:6),t){t.detail=.25,t.color=Ka,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let T=0;T<4;T++){let L=T*rt/2+.6;t.pole([et(L)*.02,yt(L)*.02,.49],[et(L+.5)*.17,yt(L+.5)*.17,.49],.04,.03,5)}}}var ma=Math.PI/180,Ps={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},_s=[.195,.135,.107],a0=[.115,.078,.055],n0=[.2,.12,.085],s0=[.76,.4,.12],Bs=[.15,.75,1],Gs=[1,.2,.05],r0=[.74,.7,.62],i0=.13;async function l0(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:l}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,s=[],d=u0(e),c=n.CAMERA.position,f=ws({rnd:e.rng("windmill-sailcloth")}),h=new t.DataTexture(f.data,f.width,f.height,t.RGBAFormat);h.wrapS=h.wrapT=t.ClampToEdgeWrapping,h.magFilter=t.LinearFilter,h.minFilter=t.LinearMipmapLinearFilter,h.generateMipmaps=!0,h.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0;let x={value:new t.Vector3(...r0)},g={value:.3},m={value:.5};for(let v of n.MILLS){let w=n.millFrame(v),R=e.rng(`windmill-${v.id}`),p=Ps[v.id]??Ps.mill3,M=v.detail==="hero",S=v.detail==="mid",A=ks(v,p.k,p.cap),z={value:1},N={value:new t.Vector2},H={},E={value:new t.Vector3(0,0,v.radius)},b={value:new t.Vector3(v.x,v.ground,v.z)},D={value:new t.Vector4(A.apothem(2.2)*1.04,A.apothem(A.top)*1.04,A.top,3.4*A.capH)},F={body:Bs.map(ie=>ie*(p.air??0)),cap:Bs.map((ie,Re)=>.2*ie*(p.air??0)+.3*Gs[Re]*(p.bleed??0)),yard:[0,0,0],sails:Gs.map(ie=>ie*(p.bleed??0))},B=(ie,Re)=>{var We;return H[We=`${ie}-${Re}`]??(H[We]=f0(e,ie,Re,Re==="sail"?{map:h}:M?d[Re]:null,{uDetail:z,uHaze:N,uSag:E,uAir:{value:new t.Vector3(...F[ie])},uSailColor:x,uSailLight:g,uSailBright:m,uMill:b,uMillShape:D}))},V={body:{},yard:{},cap:{},sails:{}},P=(ie,Re)=>{var Ze;let We=M||Re==="sail"?Re:"plain";return(Ze=V[ie])[We]??(Ze[We]=new pa(R))},G=(ie,Re,We,Ze)=>{let ct=P(ie,Re);return ct.detail=0,ct.shade=null,ct.tile=Ze??1.5,ct.color=We,ct},_=new t.Vector3(c[0]-v.x,0,c[2]-v.z).normalize(),W=new t.Vector3(_.z,0,-_.x),q=M?-.18:0,K=M?-.2:0,Y=[W.x*q,W.z*q],oe=[W.x*K,W.z*K],ee=M?{cols:14,rows:44,relief:1}:S?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Ss(G("body","thatch",_s,2),A,i,{...ee,off:Y,tip:oe}),Ts(G("body","brick",n0,2),A,{off:Y,cols:M?4:2}),zs(G("body","paint",s0),A,{off:[Y[0]+oe[0],Y[1]+oe[1]],front:(v.yawDeg-p.turn)*ma});let te={n:_,r:W},ke=(ie,Re)=>e.groundHeight(v.x+ie,v.z+Re)-v.ground;if(M){let ie=P("body","paint"),Re=P("body","wood_weathered");Cs(ie,P("body","wood_tarred"),Re,A,Y,te),Rs(ie,Re,A,te,ke)}else Es(G("yard","wood_weathered"),te,ke,p.clutter);let He=M?{slices:44,across:44,relief:1}:S?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},de=q+K;As(G("cap","thatch",M?a0:_s,2),P("cap","wood_tarred"),P("cap","paint"),A,i,{...He,dx:de,hero:M}),Ds(P("cap","wood_weathered"),P("cap","wood_tarred"),A,{dx:q,layout:p.tail,hero:M,sides:M?8:S?6:4,fat:M?1.15:S?1:1.15}),(M||S)&&Ls(P("cap","paint"),A,de),Fs(P("sails","wood_weathered"),M||S?P("sails","paint"):null,P("sails","sail"),v.radius,{segs:M?10:S?5:3,...p.sail,hero:M,rnd:R});let Me=new t.Group;Me.name=v.id;let Se=new t.Group;Se.rotation.y=p.turn*ma;let Ne=new t.Group,je=new t.Group;je.position.set(0,v.hub,n.MILL_HUB_OFFSET),je.rotation.x=-w.tilt;let Ee=new t.Group;je.add(Ee),Ne.add(je),Me.add(Se,Ne),r.add(Me);let Le=0,ve=0;for(let[ie,Re]of[["body",Se],["yard",Me],["cap",Ne],["sails",Ee]])for(let We in V[ie]){let Ze=V[ie][We];if(!Ze.pos.length)continue;M&&d[We]&&(Ze.col=Ze.col.map((C,U)=>C/c0[We][U%3]));let ct=new t.Mesh(Ze.geometry(),B(ie,We));ct.name=`${v.id}-${ie}-${We}`,Re.add(ct),Le+=Ze.triangles,ve++}s.push({m:v,f:w,root:Me,cap:Ne,sails:Ee,mats:H,uDetail:z,uHaze:N,uSag:E,uMill:b,uMillShape:D,haze:p.haze,triangles:Le,calls:ve,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let y=!1,T=()=>{let v=a.get("mills.select");return v==="All"?s:[s[Number(v.slice(5))-1]]},L=(v,w)=>R=>{if(!y)for(let p of T())p.set[v]=R,w?.(p,R)},k=(v,w,R,p,M)=>a.define({id:`mills.${v}`,tab:"Windmills",label:w,...p,onChange:L(R,M)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((v,w)=>`Mill ${w+1}`)],onChange(){let v=T()[0].set;y=!0;for(let[w,R]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${w}`)&&a.set(`mills.${w}`,v[R]);y=!1}}),k("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),k("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),k("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),k("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(v,w)=>{for(let R in v.mats)v.mats[R].color.setScalar(w*Hs)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:v=>m.value=v}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:v=>g.value=v}),k("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(v,w)=>{v.uDetail.value=w;for(let R in v.mats)v.mats[R].normalMap&&v.mats[R].normalScale.setScalar(w)}),{group:r,solids:()=>s.map(v=>{let w=v.uMillShape.value,R=v.sails.matrixWorld.elements;return{foot:v.root.position.toArray(),base:w.x,neck:w.y,top:w.z,cap:w.w,hub:[R[12],R[13],R[14]],axis:[R[8],R[9],R[10]],sails:v.m.radius}}),rotors:s.map(v=>v.sails),stats:s.map(({m:v,triangles:w,calls:R})=>({id:v.id,triangles:w,calls:R})),update(v,w){let R=l.uWindSpeed.value/n.WIND.speed,p=l.uGroundScale.value;for(let M of s){let S=l.uHaze.value.x,A=n.ATMOSPHERE.hazeDensity;M.uHaze.value.set(Math.min(S,A)*M.haze+Math.max(0,S-A),l.uHaze.value.y);let z=M.m.rpm*2*Math.PI/60*M.set.speed*R;M.spin=e.isShot?z*w:(M.spin+z*v)%(2*Math.PI),M.sails.rotation.z=(M.m.bladeDeg+M.set.angle)*ma+M.spin;let N=4*i0/M.m.radius**2;M.uSag.value.x=-Math.sin(M.sails.rotation.z)*N,M.uSag.value.y=-Math.cos(M.sails.rotation.z)*N,M.cap.rotation.y=M.f.yaw+M.set.turn*ma,M.root.position.set(M.m.x,M.m.ground*p,M.m.z),M.uMill.value.copy(M.root.position)}},dispose(){o.remove(r),r.traverse(v=>v.geometry?.dispose());for(let v of s)for(let w in v.mats)v.mats[w].dispose();for(let v in d)for(let w of Object.values(d[v]))w.dispose();h.dispose()}}}var ga=["thatch","brick","wood_tarred","wood_weathered"],c0={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function u0(e){let t={};for(let o of ga)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var h0=`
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
}`,d0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Hs=.5;function f0(e,t,o,n,a){let l={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:l,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(Hs),i.name=`mill-${o}`;let s=o==="brick",d=(o==="thatch"||o==="plain"||s)&&t!=="sails";return i.onBeforeCompile=c=>{Object.assign(c.uniforms,a),e.addSharedUniforms(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let f=[];o.startsWith("wood")&&f.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),d&&f.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),f.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(f.push(d0),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?h0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${f.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${d}-${s}-${o.startsWith("wood")}-${r}`,i}var rn={};ro(rn,{create:()=>k0});var ko=eo(Wt()),Q=(e=0,t=0,o=0)=>new ko.Vector3(e,t,o),Is=Q(0,1,0),Rt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,l=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),l,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let d=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-d:d),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],l=Q();for(let r=0;r<t.length;r++){l.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(l.y)>.95?Q(1,0,0):Q().crossVectors(l,Is).normalize(),s=Q().crossVectors(l,i).normalize();i.crossVectors(s,l);let d=[];for(let c=0;c<3;c++){let f=c/3*Math.PI*2,h=Q().addScaledVector(i,Math.cos(f)).addScaledVector(s,Math.sin(f));d.push(this.vert(t[r],h.clone().multiplyScalar(o[r]),h,{...n,ref:Math.max(o[0],1e-4)}))}a.push(d)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let s=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][s]),this.tri(a[r][s],a[r+1][i],a[r+1][s])}}strip(t,o,n){let a=null;for(let l=0;l<t.length;l++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},i=n.fray?l/(t.length-1):0,s=[this.vert(t[l],Q(-o[l],0,0),Q(0,0,1),r,void 0,-1,i),this.vert(t[l],Q(o[l],0,0),Q(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,l,r){let i=[];for(let s=0;s<=n;s++){let d=r.low+(Math.PI/2-r.low)*s/n,c=[],f=s===n?1:o;for(let h=0;h<f;h++){let x=(h+s*.5)/o*Math.PI*2,[g,m]=a(x,d),y=Q(t.x+Math.cos(x)*Math.cos(d)*g,t.y+Math.sin(d)*m,t.z+Math.sin(x)*Math.cos(d)*g),T=Q(Math.cos(x)*Math.cos(d)/g,Math.max(0,Math.sin(d))/m,Math.sin(x)*Math.cos(d)/g).normalize();c.push(this.vert(y,Q(),T,{...r,ref:1,color:l(y)},void 0,r.soft?1-s/n:0))}i.push(c)}for(let s=0;s<n;s++)for(let d=0;d<o;d++){let c=(d+1)%o,f=i[s+1];this.tri(i[s][d],f[d%f.length],i[s][c]),f.length>1&&this.tri(i[s][c],f[d],f[c])}}blade(t,o,n,a,l=p0){let r=t.length,i=null,s=Q(),d=c=>a.fade?c<1-a.fade?$a*c/(1-a.fade):$a+(1-$a)*(c-1+a.fade)/a.fade:0;for(let c=0;c<r;c++){let f=c/(r-1);s.copy(t[Math.min(c+1,r-1)]).sub(t[Math.max(c-1,0)]).normalize();let h=Q().copy(n).addScaledVector(s,-n.dot(s)).normalize(),x=a.normal||Q().crossVectors(h,s).normalize(),g=(a.flutter||0)*f*f,m={...a,ref:o};if(c===r-1){let y=this.vert(t[c],Q(),x,m,g,0,1);this.tri(i[0],i[1],y)}else{let y=o*l(f),T=[this.vert(t[c],h.clone().multiplyScalar(-y),x,m,g,-1,d(f)),this.vert(t[c],h.clone().multiplyScalar(y),x,m,g,1,d(f))];i&&(this.tri(i[0],i[1],T[0]),this.tri(T[0],i[1],T[1])),i=T}}}leaf(t,o,n,a,l,r){let i=Q().copy(t).addScaledVector(o,a*.42),s=Q().copy(t).addScaledVector(o,a);s.y-=a*.12;let d=Q().copy(n).addScaledVector(o,-n.dot(o)).normalize(),c=r.normal||Q().crossVectors(d,o).normalize(),f={...r,ref:l},h=this.vert(t,Q(),c,f,0),x=this.vert(i,d.clone().multiplyScalar(l),c,f,(r.flutter||0)*.5),g=this.vert(i,d.clone().multiplyScalar(-l),c,f,(r.flutter||0)*.5),m=this.vert(s,Q(),c,f,r.flutter||0);this.tri(h,x,g),this.tri(g,x,m)}build(){let t=new ko.BufferGeometry,o=(n,a,l)=>t.setAttribute(n,new ko.Float32BufferAttribute(a,l));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},$a=.76;function p0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var tt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Pe=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ya=[.27,.185,.128],bo=[.235,.175,.13],Yt=[.175,.1,.066],va=[.225,.15,.1],Vo=[.21,.125,.085],m0=[.08,.155,.032],Xa=[.105,.165,.04],Za=[.2,.145,.062],Io=[.08,.118,.03],lo=[.2,.15,.056],Vt=[.27,.155,.078],Qa=[.125,.16,.06],Ja=[.3,.135,.055];var g0=[.085,.066,.046],Ns=[.056,.08,.024],co=[.09,.158,.033],Vs=[.2,.15,.04],_t=e=>Math.min(1,Math.max(0,e)),Wo=.55;function en(e,t,o,n,a,l,r=0,i=1){let s=t()*Math.PI*2,d=t(),c=(d<.6?t.range(0,.18):d<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);d>=.85&&(a*=t.range(.5,.75));let f=a*i*(d<.6?t.range(.05,.08):d<.85?t.range(.07,.1):t.range(.035,.06)),h=d<.6?[.35,.9,1,.3]:[.35,1,.85,.35],x=h.map((g,m)=>{let y=m/(h.length-1);return o.clone().addScaledVector(n,a*y*(1-.3*c*y)).add(Q(Math.cos(s)*a*c*.6*y*y,-a*c*.55*y*y,Math.sin(s)*a*c*.6*y*y))});e.strip(x,h.map(g=>f*g),{...l,soft:.8,fray:i===1,refWidth:f})}function Ws(e,t,o,n,a,l){let r=t()*Math.PI*2,i=t.range(.3,1.9),s=t.range(.4,2.2),d=[0,.5,1].map(c=>Q(o.x+Math.cos(r)*n*(.62*c+.1*c*c),o.y+n*.55*(i*c-s*c*c),o.z+Math.sin(r)*n*(.62*c+.1*c*c)));e.blade(d,a,Q(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...l,soft:Wo})}function v0(e,t,{x:o=0,z:n=0,H:a=1.8,detail:l=0,plume:r=!0,broken:i=0,leafy:s=1,plumeSize:d=1,open:c,radius:f=[.0032,.0085],glow:h=1,droop:x=0,blur:g=0,tone:m=null,foot:y=null,upright:T=!1,plumeWide:L=1,plumeGlow:k=h}){let v=t(),w=T?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),R=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,M=R+t.gauss()*.9,S=m?Pe(m,Yt,t()*(y?.2:.5)):Pe(Pe(Ya,bo,t()),Yt,Math.pow(t(),1.5)*.9),A=tt(S,t.range(.68,1.12)),z=y&&tt(y,t.range(.7,1.15)),N=y?G=>Pe(z,A,_t((G.y/a-.45)/.5)):A,H=G=>Q(o+a*(w*G*Math.cos(R)+p*G*G*Math.cos(M)),a*G*(1-.5*(w+p)**2),n+a*(w*G*Math.sin(R)+p*G*G*Math.sin(M))),E=[4,3,2][l],b=[Q(o,-.35,n)];for(let G=1;G<=E;G++)b.push(H(G/E));let D=t.range(...f),F=b[b.length-1].clone(),B=H(1).sub(H(.92)).normalize();if(i){let G=H(i),_=t.range(-Math.PI,Math.PI),W=t.range(-.9,.35),q=Q(Math.cos(_),W,Math.sin(_)).normalize(),K=a*(1-i)*.95;b.length=0,b.push(Q(o,-.35,n),H(i*.5),G,G.clone().addScaledVector(q,K*.55),G.clone().addScaledVector(q,K).add(Q(0,-K*.1,0))),F=b[b.length-1].clone(),B=q}let V=b.map((G,_)=>D*(1-.25*(_/(b.length-1))));e.strip(b,V,{color:N,thin:.45*h,phase:v,open:c,soft:Wo,blur:g});let P=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][l]*s);for(let G=0;G<P;G++){let _=.25+.68*(G+t())/Math.max(1,P);if(i&&_>i)break;Ws(e,t,H(_),t.range(.18,.45)*(1.1-.35*_),D*t.range(.9,1.6),{color:tt(Pe(Ya,S,m?.9:.6),t.range(.65,1.1)),thin:.8*h,flutter:1,phase:v,open:c,blur:g})}r&&en(e,t,F,B,t.range(.09,.22)*(a/1.8)*d,{color:tt(Pe(Vo,S,t.range(.2,.7)),t.range(.7,1)),thin:.5*k,flutter:.5,phase:v,open:c,blur:g},x,L)}var Oo=.18;function tn(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:l=.8,brokenChance:r=.06,leafy:i=1,plumeSize:s=1,vary:d=.16,open:c,radius:f,glow:h,droop:x,blur:g,tone:m,foot:y,upright:T,plumeWide:L,plumeGlow:k}){let v=new Rt(Oo,a);for(let w=0;w<t;w++){let R=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,M=a*(1+e.gauss()*d*.7-(e()<.2?e()*.25:0)),S=e()<r?e.range(.4,.82):0;v0(v,e,{x:Math.cos(R)*p,z:Math.sin(R)*p,H:Math.max(a*.45,Math.min(a*1.3,M)),detail:n,plume:e()<l,broken:S,leafy:i,plumeSize:s,open:c,radius:f,glow:h,droop:x,blur:g,tone:m,foot:y,upright:T,plumeWide:L,plumeGlow:k})}return v.build()}function qo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:l=.14,plumeChance:r=.8,plumeSize:i=1,leafy:s=1,tone:d=va,glow:c=.7,uneven:f=1,radius:h=[.004,.0075],fill:x=3,blur:g=0}){let m=new Rt(Oo,n),y=Pe(d,Vo,.5);for(let T=0;T<x;T++){let L=e()*Math.PI*2,k=Math.sqrt(e())*o,v=n*e.range(.6,1),w=e()*Math.PI*2,R=e.gauss()*l*1.5,p=tt(Pe(y,bo,e()*.3),.9+f*e.range(-.15,.15)),M=tt(Pe(p,Yt,.6),.6),S=[0,.5,1].map(A=>Q(Math.cos(L)*k+Math.cos(w)*R*v*A,A?v*A:-.35,Math.sin(L)*k+Math.sin(w)*R*v*A));m.blade(S,e.range(.03,.055),Q(Math.cos(w+1.57),0,Math.sin(w+1.57)),{color:A=>Pe(M,p,_t(A.y/v)),thin:A=>.1+.5*c*_t(A.y/v)**2,flutter:.3,phase:e(),normal:Q(Math.cos(L)*.5,.7,Math.sin(L)*.5).normalize(),soft:.8},()=>1)}for(let T=0;T<t;T++){let L=e()*Math.PI*2,k=Math.sqrt(e())*o,v=Math.cos(L)*k,w=Math.sin(L)*k,R=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*l+(e()<.12?e.range(1,3)*l:0),M=e()*Math.PI*2,S=Math.pow(e(),3)*e.range(-.6,1.2)*l,A=M+e.gauss()*1.2,z=B=>Q(v+R*(p*B*Math.cos(M)+S*B*B*Math.cos(A)),R*B*(1-.4*B*(p+Math.abs(S))**2),w+R*(p*B*Math.sin(M)+S*B*B*Math.sin(A))),N=tt(Pe(d,e()<.25?Yt:bo,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),H=tt(Pe(N,Yt,.6),.55),E=B=>Pe(H,N,_t(B.y/R)),b=e(),D=e.range(...h);m.strip([Q(v,-.35,w),z(.5),z(1)],[D,D*.85,D*.6],{color:E,thin:B=>.1+.4*c*_t(B.y/R)**2,phase:b,soft:Wo,blur:g});let F=Math.round(e.range(0,2.4)*s);for(let B=0;B<F;B++)Ws(m,e,z(e.range(.4,.92)),e.range(.2,.45),D*e.range(1.1,2),{color:tt(N,e.range(.7,1.05)),thin:.8*c,flutter:1,phase:b,blur:g});e()<r&&en(m,e,z(1),z(1).sub(z(.85)).normalize(),e.range(.1,.22)*i,{color:tt(Pe(Vo,N,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*c,flutter:.6,phase:b,blur:g})}return m.build()}function Mo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:l=3,vary:r=.2,fan:i=.13,tone:s=va,glow:d=.7,uneven:c=1,foot:f=.8,tips:h=0,blur:x=0}){let g=new Rt(Oo,a),m=y=>y<.55?.65+y*.65:1-(y-.55)*1.5;for(let y=0;y<t;y++){let T=e()*Math.PI*2,L=Math.sqrt(e())*o,k=Math.cos(T)*L,v=Math.sin(T)*L,w=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),R=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),p=e()*Math.PI*2,M=B=>Q(k+Math.cos(p)*R*w*B*(.5+.5*B),w*B,v+Math.sin(p)*R*w*B*(.5+.5*B)),S=[Q(k,-.35,v)];for(let B=1;B<=l;B++)S.push(M(B/l));let A=tt(Pe(s,e()<.25?Yt:bo,e()*.7),1+c*e.range(-.15,.2)),z=tt(Pe(A,Yt,.5),f),N=B=>Pe(z,A,_t(B.y/w)),H=B=>.12+d*Math.max(0,B.y/w)**2,E=e(),b=e()*Math.PI,D=Q(Math.cos(b),0,Math.sin(b)),F=Q(k/o,.7,v/o).normalize();g.blade(S,n*e.range(.45,1.3),D,{color:N,thin:H,flutter:.3,phase:E,normal:F,soft:.7,blur:x},m)}for(let y=0;y<h;y++){let T=e()*Math.PI*2,L=Math.sqrt(e())*o,k=a*e.range(.1,.2),v=Q(Math.cos(T)*L,a*e.range(.78,1.04)-k*.4,Math.sin(T)*L);en(g,e,v,Q(e.gauss()*.12,1,e.gauss()*.12).normalize(),k,{color:tt(Pe(s,Vo,.6),e.range(.75,1)),thin:.5*d,flutter:.5,phase:e(),blur:Math.max(x,.15)},.2)}return g.build()}function Os(e,{strands:t,spread:o,width:n,H:a=1.8,fan:l=.2,tone:r=va,glow:i=.3,foot:s=.65,fade:d=.45}){let c=new Rt(Oo,a),f=Pe(r,Pe(Yt,bo,.75),.35),h=tt(Pe(f,Yt,.5),s),x=Q(0,.8,.6);for(let g=0;g<t;g++){let m=e()*Math.PI*2,y=Math.sqrt(e())*o,T=Math.cos(m)*y,L=Math.sin(m)*y,k=a*e.range(.5,1.1),v=e.gauss()*l,w=A=>Q(T+v*k*A,k*A,L),R=e.range(.88,1.12),p=A=>tt(Pe(h,f,_t(A.y/a)),R),M=A=>.12+i*_t(A.y/a)**2,S=e.gauss()*.35;c.blade([Q(T,-.35,L),w(.4),w(.8),w(1)],n*e.range(.6,1.4),Q(Math.cos(S),0,Math.sin(S)),{color:p,thin:M,flutter:.3,phase:e(),normal:x,blur:.3,fade:d},()=>1)}return c.build()}function on(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:l=.75,size:r=1}){let i=new Rt(Oo,n);for(let s=0;s<t;s++){let d=e()*Math.PI*2,c=Math.sqrt(e())*o,f=Q(Math.cos(d)*c,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(d)*c),h=e.range(.09,.2)*r,x=h*e.range(.22,.38),g=e()*Math.PI*2,m=e.range(.25,1.3),y=Q(Math.cos(g)*Math.sin(m),Math.cos(m),Math.sin(g)*Math.sin(m)),T=[0,.5,1].map(k=>f.clone().addScaledVector(y,h*k).add(Q(0,-h*.25*m*k*k,0))),L=tt(Pe(Vo,e()<.5?va:bo,e.range(.1,.8)),e.range(.5,1.3));i.strip(T,[x*.6,x,x*.45],{color:L,thin:.5*l,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:x})}return i.build()}function Uo(e,{blades:t,spread:o,H:n,halfWidth:a,segs:l=2,flex:r=.05,dry:i=.15,arch:s=.6,glow:d=.45,blur:c=0}){let f=new Rt(r,n);for(let h=0;h<t;h++){let x=e()*Math.PI*2,g=Math.sqrt(e())*o,m=x+e.gauss()*.7,y=n*e.range(.45,1.05),T=y*s*e.range(.15,1.1),L=[];for(let w=0;w<=l;w++){let R=w/l;L.push(Q(Math.cos(x)*g+Math.cos(m)*T*R*R,y*(R*1.12-.12*R*R-T/y*.22*R*R)-(w===0?.06:0),Math.sin(x)*g+Math.sin(m)*T*R*R))}let k=e()<i?Pe(Za,Xa,e()*.7):Pe(m0,Xa,e()*.7),v=Q(-Math.sin(m),e.range(-.3,.3),Math.cos(m)).applyAxisAngle(Is,e.gauss()*.6);f.blade(L,a*e.range(.7,1.25),v,{color:tt(k,e.range(.75,1.2)),thin:d,flutter:.35,phase:e()*.35,soft:Wo,blur:c})}return f.build()}function an(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:l=.07,comb:r=.6,tall:i=.1,sides:s=6,flex:d=.09,tipGlow:c=1,floor:f=1,dry:h=0,blur:x=0,rim:g=0,green:m=1}){let y=new Rt(d,l+n),T=[co[0]*.85,co[1]*.85*m,co[2]*.85],L=tt(T,f),k=[e()*6.283,e()*6.283],v=w=>[t*(1+.16*Math.sin(2*w+k[0])+.1*Math.sin(3*w+k[1])),l];y.dome(Q(),s,1,v,()=>L,{low:-.5,thin:0,phase:0,open:-1,soft:g});for(let w=0;w<o;w++){let R=e()*Math.PI*2,p=Math.sqrt(e())*t,M=Q(Math.cos(R)*p,l*.5*(1-(p/t)**2),Math.sin(R)*p),S=e()<i,A=n*(S?e.range(1.2,1.9):e.range(.5,1.15)),z=e.gauss()*1.2,N=S?e.range(.1,.4):r*e.range(.5,1.3),H=[0,.5,1].map(D=>Q(M.x+Math.cos(z)*A*N*D,M.y+A*(D-.45*N*D*D),M.z+Math.sin(z)*A*N*D)),E=e()<h?tt(Pe(Za,co,e.range(.4,.75)),.85):tt(T,e.range(.7,1.3)*(S?1.06:1)),b=Pe(E,Vs,e.range(.2,.6)*c);y.blade(H,a*e.range(.7,1.3),Q(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:D=>Pe(E,b,_t((D.y-M.y)/(A*.8))**2),thin:S?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:x})}return y.build()}function qs(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:l,sides:r=6,dry:i=.08,flex:s=.12}){let d=o+a*.7,c=new Rt(s,d),f=g=>-(.3+.7*_t(g.y/d)),h=[e()*6.283,e()*6.283],x=g=>[t*(1+.22*Math.sin(2*g+h[0])+.14*Math.sin(3*g+h[1])),o];c.dome(Q(),r,2,x,()=>tt(co,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let g=0;g<n;g++){let m=e()*Math.PI*2,y=Math.sqrt(e()),T=Q(Math.cos(m)*y*t*.9,o*.7*(1-y*y),Math.sin(m)*y*t*.9),L=m+e.gauss()*.9,k=a*e.range(.4,1.25),v=.25+.75*y*e(),w=[0,.5,1].map(M=>Q(T.x+Math.cos(L)*k*v*M,T.y+k*(M-.5*v*M*M),T.z+Math.sin(L)*k*v*M)),R=tt(e()<i?tt(Pe(Za,co,e.range(.3,.7)),.8):Pe(co,Xa,e()*.3),e.range(.6,1.3)),p=Pe(R,Vs,e.range(.2,.6));c.blade(w,l*e.range(.7,1.4),Q(-Math.sin(L),e.range(-.3,.3),Math.cos(L)),{color:M=>Pe(R,p,_t((M.y-T.y)/(k*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return c.build()}var w0={scrub:{core:Io,blade:[Io,Pe(Io,lo,.6)],dry:Pe(lo,Vt,.5)},murky:{core:Pe(Io,Vt,.3),blade:[Pe(Io,Vt,.25),Pe(lo,Vt,.45)],dry:Pe(lo,Vt,.6)},withered:{core:tt(Vt,.55),blade:[Pe(lo,Vt,.6),Vt],dry:Ya}},y0=.35;function Ko(e,{R:t,H:o,blades:n,sides:a,rings:l,halfWidth:r,segs:i,bladeLength:s,dry:d=.06,flex:c=.05,upright:f=0,tones:h="scrub",glow:x=.5}){let g=w0[h],m=new Rt(c,o+s*(.6+.4*f)),y=[e()*6.283,e()*6.283],T=k=>[t*(1+.16*Math.sin(2*k+y[0])+.1*Math.sin(3*k+y[1])),o];m.dome(Q(),a,l,T,k=>tt(g.core,(.5+.3*Math.max(0,k.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let L=.75*(1-.7*f);for(let k=0;k<n;k++){let v=e()*Math.PI*2,w=Math.asin(Math.pow(e(),.8)),R=Q(Math.cos(v)*Math.cos(w),Math.sin(w)+y0,Math.sin(v)*Math.cos(w)).normalize(),p=Q(Math.cos(v)*Math.cos(w)*t*.9,Math.sin(w)*o*.8,Math.sin(v)*Math.cos(w)*t*.9),M=v+e.gauss()*.8,S=s*e.range(.45,1.2),A=e.range(.35,.95)+.5*f,z=[];for(let H=0;H<=i;H++){let E=H/i;z.push(Q(p.x+Math.cos(M)*S*L*E,p.y+S*(A*E-.55*(1-.7*f)*E*E),p.z+Math.sin(M)*S*L*E))}let N=e()<d?Pe(g.dry,g.blade[1],e()*.6):Pe(g.blade[0],g.blade[1],e());m.blade(z,r*e.range(.7,1.3),Q(-Math.sin(M),e.range(-.3,.3),Math.cos(M)),{color:tt(N,e.range(.92,1.08)),thin:H=>.2+x*Math.max(0,H.y/m.height),flutter:.35,phase:e()*.3,normal:R,soft:Wo})}return m.build()}function Us(e,{H:t,R:o,body:n,stems:a,leaves:l,whips:r,leafSize:i=.12,detail:s=0,tree:d=!1,brown:c=0}){let f=new Rt(.08,t),h=[],x=(b,D,F,B)=>h.push({p:b,d:D,size:F,young:B}),g=b=>{let D=Math.min(1,Math.hypot(b.x,b.z)/o),F=Math.min(1,Math.max(0,b.y/(t*n)));return Math.min(1,.6+.3*F*F+.1*D+(b.y>t*n?.35:0))},m=[];for(let b=0;b<7;b++)m.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let y=b=>{let D=0,F=0,B=0;for(let[V,P,G]of m){let _=Math.exp(5*(Math.cos(b-V)-1));D+=P*_,F+=G*_,B+=_}return[D/B,F/B]},T=[0,1,2,3].map(()=>e()*6.283),L=b=>.5+.28*Math.sin(b.x*4.4/o+T[0])*Math.sin(b.y*6/t+T[1])+.22*Math.sin(b.z*7/o+T[2]+b.y*1.9);function k(b,D,F,B,V,P,G=.13){let _=V===0?5:V===1?3:2,W=[b.clone()],q=D.clone(),K=b.clone();for(let ee=0;ee<_;ee++)q.add(Q(e.gauss()*G,P*e.range(.4,1.2),e.gauss()*G)).normalize(),K.addScaledVector(q,F/_),W.push(K.clone());let Y=W.map((ee,te)=>B*(1-.72*(te/_))),oe={color:tt(g0,e.range(.8,1.2)),thin:0,phase:.1,open:g};return V===0&&s===0?f.tube(W,Y,oe):f.strip(W,Y,oe),W}let v=(b,D)=>{let F=Math.min(.9999,D)*(b.length-1),B=Math.floor(F);return b[B].clone().lerp(b[B+1],F-B)},w=(b,D)=>{let F=Math.min(b.length-2,Math.floor(D*(b.length-1)));return b[F+1].clone().sub(b[F]).normalize()},R=(b,D,F,B,V)=>{for(let P=0;P<D;P++){let G=F+(1-F)*e(),_=w(b,G).multiplyScalar(.6).add(Q(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();x(v(b,G),_,B*e.range(.65,1.3),V)}},p=[];if(d){let b=k(Q(0,-.2,0),Q(.05,1,.03),t*.8,.075,0,.1);for(let D=0;D<a;D++){let F=.22+.76*((D+e()*.6)/a),B=D*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,F*1.05)))*(1+.4*Math.cos(B-2.6));p.push(k(v(b,F),Q(Math.cos(B),.75,Math.sin(B)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let b=0;b<a;b++){let D=b/a*6.283+e.gauss()*.4,F=e.range(.15,.85),[B,V]=y(D),P=Q(Math.cos(D)*Math.sin(F),Math.cos(F),Math.sin(D)*Math.sin(F)),G=Math.min(t*n*V/Math.max(.35,Math.cos(F)),o*B/Math.max(.2,Math.sin(F)))*e.range(.85,1.05);p.push(k(Q(Math.cos(D)*.2,-.2,Math.sin(D)*.2),P,G,e.range(.018,.034),0,.05))}let M=[];for(let b of p){let D=d?5:s===0?6:3;for(let F=0;F<D;F++){let B=.3+.7*((F+e())/D),V=e()*6.283,P=w(b,B).add(Q(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),G=k(v(b,B),P,(d?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);M.push(G)}}let S=[];for(let b=0;b<r;b++){let D=e()*6.283,[F,B]=y(D),V=Math.sqrt(e()),P=Q(Math.cos(D)*V*o*F*.9,t*n*B*Math.sqrt(1-.8*V*V)*.8,Math.sin(D)*V*o*F*.9),G=(t-P.y)*(1-.45*V*V)*(.35+.65*B)*(.15+.85*Math.pow(e(),1.5)),_=.15+.45*V,W=k(P,Q(Math.cos(D)*_+e.gauss()*.22,1,Math.sin(D)*_+e.gauss()*.22).normalize(),Math.max(.3,G),.007,1,.05,.3);S.push(W);let q=e.int(1,3);for(let K=0;K<q;K++){let Y=k(v(W,e.range(.2,.8)),Q(e.gauss()*.8,.8,e.gauss()*.8).normalize(),G*e.range(.22,.5),.004,2,.12,.3);S.push(Y),e()<.5&&S.push(k(v(Y,e.range(.3,.8)),Q(e.gauss()*.8,.7,e.gauss()*.8).normalize(),G*e.range(.1,.25),.003,2,.12,.3))}}let A=Math.round(l*(d?0:s===0?.5:.2)),z=Math.round(l*(d?.4:.1));for(let b=0;b<z/5;b++)R(e.pick(M),5,d?.4:.25,i,!1);if(S.length)for(let b=0;b<A;b++){let D=v(e.pick(S),Math.min(.99,.2+.8*Math.sqrt(e())));x(D.add(Q(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),Q(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(d)for(let b=0;b<l*.6;b++){let D=Q(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));x(Q(D.x*o*.95,t*.64+D.y*t*.34,D.z*o*.95),Q(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let N=d?Q(0,t*.52,0):Q(0,.1,0),H=l-h.length;for(let b=0;b<H&&!d;b++){let D=e()*6.283,[F,B]=y(D),V=Math.asin(Math.pow(e(),.8)),P=.78+.3*e()+.05*e.gauss(),G=t*n*B,_=Q(N.x+Math.cos(D)*Math.cos(V)*o*F*P,N.y+Math.sin(V)*G*P,N.z+Math.sin(D)*Math.cos(V)*o*F*P);x(_,Q(Math.cos(D)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(D)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!d){let b=D=>{let[F,B]=y(D),V=s===0?e.range(.76,.9):e.range(.62,.72);return[o*F*V,t*n*B*V]};f.dome(N,s===0?14:10,s===0?5:3,b,()=>tt(Pe(Ns,lo,c*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:D=>g(D)*.85})}let E=f.index.length;for(let b=h.length-1;b>0;b--){let D=Math.floor(e()*(b+1));[h[b],h[D]]=[h[D],h[b]]}for(let b of h){let D=g(b.p),B=Q((b.p.x-N.x)/o,(b.p.y-N.y)/(t*n*(d?.4:1)),(b.p.z-N.z)/o).normalize().add(Q(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(d?.4:.2)).normalize(),V=L(b.p);f.leaf(b.p,b.d,Q(e.gauss(),e.gauss(),e.gauss()),b.size,b.size*e.range(.26,.42),{normal:B,color:tt(Pe(Ns,lo,d?.3+.3*V:Math.min(1,c+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:d?.6:.04+.22*Math.min(1,Math.max(0,(b.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:D})}return{geometry:f.build(),branchIndexCount:E}}var nn=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Ks(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),l=r(!0);return{material:a,sprite:l,uniforms:o,clumpUniforms:n};function r(i){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=i?"plant clumps":"plants",i&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=d=>{e.addSharedUniforms(d),Object.assign(d.uniforms,o),i&&Object.assign(d.uniforms,n);let c=(x,g,m)=>{if(!x.includes(g))throw new Error(`plant material: shader part not found: ${g}`);return x.replace(g,m)},f=d.vertexShader;f=c(f,"#include <common>",`#include <common>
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
  }`),f=c(f,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),d.vertexShader=f;let h=d.fragmentShader;h=c(h,"#include <common>",`#include <common>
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
}`),h=c(h,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${nn("vSoft")}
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
  vec3 nonPerturbedNormal = normal;`),h=c(h,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),h=c(h,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),d.fragmentShader=h},s.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",s}}var Et=128;function sn(e,t,o,n=0){let a=t.attributes.position,l=t.attributes.aSide,r=t.index.array,i=a.count,s=new Int32Array(i);for(let m=0;m<i;m++)s[m]=m;let d=m=>{for(;s[m]!==m;)s[m]=s[s[m]],m=s[m];return m};for(let m=0;m<r.length;m+=3){let y=d(r[m]);s[d(r[m+1])]=y,s[d(r[m+2])]=y}let c=new Float32Array(l.array),f=new Float32Array(a.array),h=new Uint8Array(i);for(let m=0;m<i;m++)Math.abs(c[m*3])+Math.abs(c[m*3+1])+Math.abs(c[m*3+2])>1e-9&&(h[d(m)]=1);let x=new Uint8Array(i);for(let m=n;m<r.length;m++)x[r[m]]=1;for(let m=0;m<i;m++)if(x[m])if(h[d(m)])for(let y=0;y<3;y++)f[m*3+y]+=(o-1)*c[m*3+y],c[m*3+y]*=o;else n||(f[m*3]*=o,f[m*3+2]*=o);let g=Eo(e,t);return g.setAttribute("position",new e.BufferAttribute(f,3)),g.setAttribute("aSide",new e.BufferAttribute(c,3)),g.computeBoundingSphere(),g.computeBoundingBox(),g}function js(e,t,o,n,a,l){let r=[],i=[Array.from(e)];for(;i.length;){let s=i.pop(),d=1/0,c=-1/0,f=1/0,h=-1/0;for(let y of s)d=Math.min(d,t[y]),c=Math.max(c,t[y]),f=Math.min(f,o[y]),h=Math.max(h,o[y]);let x=(f+h)/2,g=(c-d)/a(x),m=(h-f)/l(x);if(s.length>1&&(s.length>1.5*n(x)||g>1||m>1)){let y=g>=m?t:o;s.sort((L,k)=>y[L]-y[k]||L-k);let T=s.length>>1;i.push(s.slice(0,T),s.slice(T))}else r.push(s)}return r}function $s(e,t,o,n){let{xs:a,ys:l,zs:r,sizes:i}=t,s=o.length,d=0,c=0,f=0,h=0,x=0;for(let F of o)d+=a[F]/s,c+=r[F]/s,f+=l[F]/s,h+=i[F*2]/s,x+=i[F*2+1]/s;let g=Math.hypot(d-e.x,c-e.z)||1,m=(d-e.x)/g,y=(c-e.z)/g,T=-y,L=m,k=1/0,v=-1/0,w=1/0,R=-1/0,p=0,M=0,S=0,A=0;for(let F of o){let B=(a[F]-d)*T+(r[F]-c)*L,V=(a[F]-e.x)*m+(r[F]-e.z)*y;k=Math.min(k,B),v=Math.max(v,B),w=Math.min(w,V),R=Math.max(R,V),p+=B*B,M+=B*(l[F]-f),S+=(V-g)*(V-g),A+=(V-g)*(l[F]-f)}let z=(F,B)=>Math.max(-B,Math.min(B,F)),N=z(M/(p+.3*s),.4),H=z(A/(S+.3*s),.4),E=f-H*(g-w),b=Math.atan2(e.y-E,w),D=(n.max.y-Math.min(0,n.min.y))*x;return{n:s,x:e.x+m*w,y:E,z:e.z+y*w,fx:m,fz:y,ax:T,az:L,front:w,spread:v-k,deep:R-w,sx:h,sy:x,pitch:b,lieAcross:N,rise:D+(R-w)*Math.max(0,Math.sin(b)+H)}}function Ys(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,l=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${nn("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),d=null,c=null,f=0,h=new o.Matrix4,x=new o.Color;function g(y){if(d&&y<=f)return!1;for(let L of[d,c])L&&L.dispose();f=Math.max(8,Math.ceil(y/8)*8);let T={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};d=new o.WebGLArrayRenderTarget(Et,Et,f,{...T,type:o.HalfFloatType}),c=new o.WebGLArrayRenderTarget(Et,Et,f,{...T,type:o.UnsignedByteType});for(let L of[d,c])L.texture.wrapS=o.RepeatWrapping,L.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=d.texture,t.tClumpB.value=c.texture,!0}function m(y,T,L,k,v,w,R,p){d.texture.generateMipmaps=c.texture.generateMipmaps=p;let{xs:M,ys:S,zs:A,matrices:z,data:N}=L,H=k.length,E=Eo(o,T);E.setDrawRange(0,Math.min(T.index.count,R));let b=new o.InstancedMesh(E,s,H),D=new Float32Array(H*4),F=new Float32Array(H*3),B=0,V=v.pitch,P=[v.fx*Math.cos(V),-Math.sin(V),v.fz*Math.cos(V)],G=[v.fx*Math.sin(V),Math.cos(V),v.fz*Math.sin(V)],_=T.attributes.position.array,W=w*v.front,q=0,K=1/0,Y=-1/0,oe=0;k.forEach((de,Me)=>{h.fromArray(z,de*16),h.elements[12]=M[de]-v.x,h.elements[13]=S[de]-v.y,h.elements[14]=A[de]-v.z,b.setMatrixAt(Me,h),D.set(N.subarray(de*4,de*4+4),Me*4),B+=N[de*4+1]/H;let Se=a(M[de],A[de]),Ne=(a(M[de]+.4,A[de])-a(M[de]-.4,A[de]))/.8,je=(a(M[de],A[de]+.4)-a(M[de],A[de]-.4))/.8;F.set([Se-v.y-Ne*(M[de]-v.x)-je*(A[de]-v.z),Ne,je],Me*3);let Ee=h.elements;for(let Le=0;Le<_.length;Le+=3){let ve=Ee[0]*_[Le]+Ee[4]*_[Le+1]+Ee[8]*_[Le+2]+Ee[12],ie=Ee[2]*_[Le]+Ee[6]*_[Le+1]+Ee[10]*_[Le+2]+Ee[14],Re=ve*v.ax+ie*v.az,We=Ee[1]*_[Le]+Ee[5]*_[Le+1]+Ee[9]*_[Le+2]+Ee[13]-v.lieAcross*Re,Ze=ve*G[0]+We*G[1]+ie*G[2];q=Math.max(q,Math.abs(Re)),K=Math.min(K,Ze),Y=Math.max(Y,Ze),oe=Math.max(oe,Math.hypot(ve,We,ie))}}),q+=W+.02,K-=W*.5+.01,Y+=W+.02,E.setAttribute("iPlant",new o.InstancedBufferAttribute(D,4)),E.setAttribute("iGround",new o.InstancedBufferAttribute(F,3)),b.frustumCulled=!1,l.add(b);let ee=oe+10;r.left=-q,r.right=q,r.bottom=K,r.top=Y,r.near=.01,r.far=2*ee,r.position.set(-P[0]*ee,-P[1]*ee,-P[2]*ee),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-P[0],-P[1],-P[2]),i.uBakeWidth.value=W,i.uBakeTone.value=B,i.uBakeLie.value.set(v.ax,v.az,v.lieAcross);let te=n.getRenderTarget(),ke=n.getClearAlpha();n.getClearColor(x),n.setClearColor(0,0);for(let de of[0,1])i.uBakeMode.value=de,n.setRenderTarget(de?c:d,y),n.clear(),n.render(l,r);n.setRenderTarget(te),n.setClearColor(x,ke),l.remove(b);for(let de of Object.keys(E.attributes))de!=="iPlant"&&de!=="iGround"&&E.deleteAttribute(de);E.setIndex(null),E.dispose(),b.dispose();let He=Math.cos(V);return{w:2*q,h:(Y-K)/He,y0:K/He}}return{reserve:g,bake:m,read(y){let T=new Uint8Array(Et*Et*4),L=n.getRenderTarget();n.setRenderTarget(c,y),n.readRenderTargetPixels(c,0,0,Et,Et,T);let k=new Uint16Array(Et*Et*4);return n.setRenderTarget(d,y),n.readRenderTargetPixels(d,0,0,Et,Et,k),n.setRenderTarget(L),{aux:T,color:k}},get layers(){return f},dispose(){for(let y of[d,c])y&&y.dispose();d=c=null,f=0,s.dispose()}}}function Xs(e){let o=[],n=[],a=[],l=[],r=[],i=[],s=[],d=[];for(let h=0;h<3;h++){let x=h/2;for(let g of[-1,1])o.push(g*.5,x,0),n.push(0,0,1),a.push(1,1,1),l.push(g*.5,0,0),r.push(x,0,0,0),i.push(0,-.5,1),s.push(g,0,0);if(h){let g=(h-1)*2;d.push(g,g+1,g+2,g+2,g+1,g+3)}}let c=new e.BufferGeometry,f=(h,x,g)=>c.setAttribute(h,new e.Float32BufferAttribute(x,g));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",l,3),f("aBend",r,4),f("aMisc",i,3),f("aSoft",s,3),c.setIndex(d),c.computeBoundingSphere(),c.computeBoundingBox(),c}var Ct=Math.PI/180,St=1.8,x0=4.5,b0=3e3;async function k0(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:l,MILLS:r,CAMERA:i}=n,{noise2:s,millLandDistance:d,shoreWobble:c,pathMask:f}=e.ground,h=e.groundHeight,{material:x,sprite:g,uniforms:m,clumpUniforms:y}=Ks(e);e.applyHaze(x),e.applyHaze(g);let T=new t.Group;T.name="vegetation";let L=[],k=[],v={leftMass:0,bedPlumes:0},w=(u,I,O)=>{let ae=Math.min(1,Math.max(0,(O-u)/(I-u)));return ae*ae*(3-2*ae)},R=(u,I)=>Math.atan2(-u,-I)/Ct,p=(u,I,O=7)=>r.every(ae=>Math.hypot(u-ae.x,I-ae.z)>O),M=new t.Matrix4,S=new t.Quaternion,A=new t.Quaternion,z=new t.Euler,N=new t.Vector3,H=new t.Vector3,E=[];function b(u,I,O,{density:ae,layer:me=e.LAYERS.BOTH,rnd:$,keepOrder:ce=!1,over:he=St,leaves:fe=null,share:Ae=null}){if(!O.length)return;if(!ce)for(let J=O.length-1;J>0;J--){let re=Math.floor($()*(J+1));[O[J],O[re]]=[O[re],O[J]]}let De=new Float32Array(O.length*16),ne=new Float32Array(O.length*4),pe=new Float32Array(O.length),j=new Float32Array(O.length),X=new Float32Array(O.length),we=new Float32Array(O.length*2);O.forEach((J,re)=>{z.set(J.tz||0,0,-(J.tx||0)),S.setFromEuler(z),A.setFromAxisAngle(t.Object3D.DEFAULT_UP,J.yaw),S.multiply(A),M.compose(N.set(J.x,J.y??h(J.x,J.z),J.z),S,H.set(J.s,J.s*(J.sy||1),J.s)),M.toArray(De,re*16),pe[re]=N.x,j[re]=N.y,X[re]=N.z,we[re*2]=H.x,we[re*2+1]=H.y,ne[re*4]=$(),ne[re*4+1]=J.c??$.range(-1,1),ne[re*4+2]=J.g??$.range(-.4,.4),ne[re*4+3]=J.open??1}),I.boundingSphere||I.computeBoundingSphere(),I.boundingBox||I.computeBoundingBox(),E.push({name:u,geometry:I,inst:{n:O.length,matrices:De,data:ne,xs:pe,ys:j,zs:X,sizes:we},density:ae,layer:me,over:he,leaves:fe,share:Ae,id:E.length})}let D=new Set(["iPlant","iClump","iLie"]),F=[];function B(u,I,O,ae,me,$,ce,he=null){let{matrices:fe,data:Ae,xs:De,ys:ne,zs:pe,sizes:j}=ae,X=I.boundingSphere,we=I.index.count/3/ce.over,J=(Fe,ge,ye)=>(Math.hypot(X.center.x,X.center.z)+X.radius)*Math.max(j[Fe*2],j[Fe*2+1]*.35*ge)*(1+ye)+.3,re=(Fe,ge)=>{let ye=me[Fe],[$e,Ie]=aa(e.eye,De[ye],pe[ye]),pt=J(ye,1,.3),lt=pt<Ie?Math.asin(pt/Ie):Math.PI;ge[0]=$e-lt,ge[1]=$e+lt,ge[2]=Ie-pt},_e=Fe=>{let ge=Eo(t,I),ye=new t.InstancedMesh(ge,O,Fe.length),$e=new Float32Array(Fe.length*4);Fe.forEach((Ie,pt)=>{ye.setMatrixAt(pt,M.fromArray(fe,Ie*16)),$e.set(Ae.subarray(Ie*4,Ie*4+4),pt*4)}),ge.setAttribute("iPlant",new t.InstancedBufferAttribute($e,4));for(let[Ie,pt,lt]of he||[]){let mt=new Float32Array(Fe.length*lt);Fe.forEach((Z,se)=>mt.set(pt.subarray(Z*lt,Z*lt+lt),se*lt)),ge.setAttribute(Ie,new t.InstancedBufferAttribute(mt,lt))}return ye.name=u,ye.layers.set($),ye.computeBoundingSphere(),ye.userData.ranks=Fe,T.add(ye),F.push(ye),ye},Ce=(Fe,ge)=>{Fe.bound=(ye,$e,Ie)=>{let pt=1/0,lt=-1/0;for(let mt of ge){let Z=(X.center.y+X.radius)*j[mt*2+1]*ye;pt=Math.min(pt,ne[mt]-X.radius*j[mt*2+1]),lt=Math.max(lt,Math.max(ne[mt],0)*Ie+Z*(1+$e))}Fe.block=Ea(e.eye,mt=>{for(let Z of ge)mt(De[Z],pe[Z],J(Z,ye,$e))},pt-.3,lt+.3)},k.push(Fe)},Te=Ra(me.length,re,we,b0).map(Fe=>Fe.map(ge=>me[ge])),Xe=Te.map(_e);if(Te.length===1)Ce(e.culler.add(Xe[0],null),Te[0]);else{let Fe=_e(me);e.culler.addSet(Fe,Xe.map(ge=>({mesh:ge,block:null}))).forEach((ge,ye)=>Ce(ge,Te[ye])),Xe.unshift(Fe)}return L.push({...ce,name:u,meshes:Xe}),Xe}let V=(u,I,O)=>{let ae=Array.from({length:I},()=>[]);for(let me of u)ae[Math.floor(O()*I)].push(me);return ae};function P(u,I,O=.1,ae=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*O+I.gauss()*ae,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*O+I.gauss()*ae,u}let G=(u,I)=>l.dike.xWater+c(u,I)*.35;function _(u,I){let O=G(u,I)-u,ae=s(u*.33+12,I*.21+5),me=s(u*.9+60,I*.75+33),$=(w(.4,.7,s(u*.3+31,I*.5+77))*2.1+.35*me+.9*s(u*1.7+19,I*.9+4)-.3)*w(-24,-42,I)-.3*w(-34,-20,I),ce=w(-12,-17,I),he=-.35-$+ce*((s(I*.35+5,3.3)-.5)*.9+(s(I*1.1+1,7.7)-.5)*.5-1.2*w(.55,.8,s(I*.23+3,9.5))),fe=1.25+(ae-.5)*1+(me-.5)*.6,Ae=.3+.7*w(.2,.45,me),De=1-w(he-.2,he+.5,O),ne=w(he-.35,he+.2,O)*(1-.8*w(fe*.4,fe+.5,O))*(1-w(fe+.6,fe+1.8,O))*Ae*(1-.75*De*w(.4,.62,s(u*1.2+13,I*1.1+8))),pe=Math.hypot(u-i.position[0],I-i.position[2]),j=O-fe,X=2.2+6.8*(1-w(18,26,pe)),we=.6+.6*s(u*.17+40,I*.13+8)+.4*(ae-.5),J=1+(1-w(13,21,pe))*Math.exp(-Math.max(0,j)/1.5),re=25*Math.exp(-Math.max(0,j)/1.9)*J*w(0,.8,j)*(1-w(X-1.2,X,j))*we*(1-w(30,37,R(u,I)))*(.85+.15*w(34,27,R(u,I))),_e=ce*(1-w(he-1.3,he-.1,O)**2)*w(he-1.5,he-1.2,O)*w(.35,.7,s(u*.8+3,I*.45+91));return{d:O,D:pe,out:j,dense:ne,loose:re,stray:_e,over:De,land:he}}let W=(u,I)=>(1.3+.4*s(u*.4+7,I*.3+21)+.3*s(u*1.5+41,I*1.2+2)**2)*(.88+.24*s(u*2.1+3,I*.9+57))*(.74+.32*s(I*.3+3,5.5)+.2*s(I*.08+11,2.5))*(1-.5*w(-50,-120,I));function q(){let u=e.rng("reed-belt"),I=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],O={};for(let j of I){let X=[],we=[],J=[],Ce=(j.z1-j.z0)*11.8,Te=Math.max(j.dense,j.loose*30),Xe=Math.round(Ce*Te*St);for(let Fe=0;Fe<Xe;Fe++){let ge=u.range(-13,-1.2),ye=u.range(j.z0,j.z1),$e=u()*Te,Ie=_(ge,ye),pt=.85*Math.max(0,-h(ge,ye)),lt=1-.16*w(-22,-12,ye);if($e<j.dense*Ie.dense){let mt=(Math.min(2,lt*W(ge,ye))*(1-.3*w(.2,1.2,-Ie.d)-.15*w(-.3,1.2,Ie.out))+pt)/2.1,Z=s(ge*1.3+90,ye*.9+14),se=u()<.1?u.range(1.08,1.2):1,be=(2.05+pt+1.5*w(12,18,Ie.D))/2.4,ue=P({x:ge,z:ye,s:Math.min(be,mt*u.range(.8,1.1)*se),yaw:u()*6.283,thin:Ie.out>-.45,open:.5+.2*w(-.6,.6,Ie.out),c:u.gauss()*.25+(Z-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Ie.over*u.range(.05,.4),X.push(ue)}else if($e<j.dense*Ie.dense+j.loose*Ie.loose/x0){let mt=Math.min(2.2,2.6-.052*Ie.D)+.5*(1-w(.8,2.5,Ie.out))*w(18,26,Ie.D);if(mt<.9)continue;let Z=u()<.25?u.int(1,2):u.int(3,8),se=u.range(.15,.6),be=1-.6*u()**1.3;for(let ue=0;ue<Z;ue++){let ze=u()*6.283,st=se*Math.sqrt(u()),gt=mt*Math.max(.33,Math.min(1.08,be*u.range(.6,1.12)))+pt,Tt=P({x:ge+Math.cos(ze)*st,z:ye+Math.sin(ze)*st,s:gt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Tt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Tt.tz+=u.range(-.15,.15)),we.push(Tt)}}else $e<j.dense*.4*Ie.stray&&J.push(P({x:ge,z:ye,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}O[j.name]={tufts:X,loose:we,strays:J}}let ae=j=>tn(u,j),me={density:"reed",rnd:u},$={...me,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...$,share:()=>1-.25*Math.min(1,v.bedPlumes)},fe=O.near.tufts.filter(j=>!j.thin),Ae=O.near.tufts.filter(j=>j.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((j,X,we)=>b(`reed bed near ${X}`,qo(u,{...ce,fill:7,...j}),fe.filter((J,re)=>re%we.length===X),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((j,X,we)=>b(`reed bed edge ${X}`,qo(u,{...ce,fill:3,...j}),Ae.filter((J,re)=>re%we.length===X),$)),b("reed bed near mirror",ae({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),O.near.tufts.map(j=>({...j})),{...me,layer:e.LAYERS.REFLECTION_ONLY});let De={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Ja,blur:.5,upright:!0},ne=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(O.near.loose.concat(O.side.loose),ne.length,u).forEach((j,X)=>b(`reed stalk ${X}`,ae({...De,...ne[X]}),j,me)),b("reed stray",ae({...De,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),O.near.strays.concat(O.mid.strays,O.far.strays),$);let pe=j=>j.z<-60;V(O.mid.tufts.filter(j=>!pe(j)),2,u).forEach((j,X)=>b(`reed bed mid ${X}`,qo(u,{reeds:6,spread:.4,vary:.2+.06*X,fan:.08+.05*X,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),j,me)),b("reed loose mid",ae({...De,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),O.mid.loose,me),b("reed mass far",Mo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),O.far.tufts.concat(O.far.loose,O.mid.tufts.filter(pe)),me),b("reed tuft side",ae({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),O.side.tufts,me),K(O.near.tufts,O.mid.tufts.filter(j=>!pe(j)))}function K(u,I){let O=e.rng("reed-bed-plumes"),ae=()=>v.bedPlumes,me=(ne,pe)=>O.gauss()*.2+(s(ne*1.3+90,pe*.9+14)-.5)*.9,$=ne=>({x:ne.x+O.gauss()*.12,z:ne.z+O.gauss()*.12,s:ne.s*(.78+.24*s(ne.z*.8+31,6.6)),yaw:O()*6.283,tx:ne.tx,tz:ne.tz,c:me(ne.x,ne.z)+1.05,g:O.range(.1,.6),open:ne.open}),ce=ne=>_(ne.x,ne.z).over<.4,he={density:"reed",rnd:O,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:ae};V(u.filter(ce).map($),2,O).forEach((ne,pe)=>b(`reed bed plumes ${pe}`,on(O,{tufts:20,spread:.4,size:1.2,from:.25}),ne,he)),b("reed bed plumes mid",on(O,{tufts:9,spread:.45,size:1.4,from:.3}),I.filter(ce).map($),he);let fe=[],Ae=[],De=Math.round(2520*1.5);for(let ne=0;ne<De;ne++){let pe=O.range(-70,-11),j=G(l.dike.xWater,pe)+O.range(-.9,2.1),X=h(j,pe);if(X<-.1)continue;let we=_(j,pe),J=we.land-we.d;J>.5&&J<1.7&&O()<.25*w(.62,.75,s(j*1.1+51,pe*.7+17))?fe.push(P({x:j,z:pe,y:X,s:O.range(.35,.6),yaw:O()*6.283,c:me(j,pe)+.8,g:O.range(.1,.6),open:.6},O,.12,.1)):J>-.9&&J<.4&&O()<w(.45,.6,s(pe*.45+29,3.1))*(.4+.6*w(.3,.6,s(j*1.4+7,pe*1.2+29)))&&Ae.push({x:j,z:pe,y:X,s:O.range(1.5,2.9),sy:O.range(.8,1.15),yaw:O()*6.283,c:O.gauss()*.3-1,g:O.range(0,.5),open:.4})}b("reed clumps in grass",qo(O,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,he),b("grass among reeds",Uo(O,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Ae,{...he,density:"grass"})}function Y(){let u=e.rng("mill-land"),I=i.position,O=l.millShore.map(Z=>[...Z]);O[0]=[-11.5,-760],O[O.length-1]=[-150,-6];let ae=[],me=[],$=[],ce=[],he=[],fe=[],Ae=[],De=[],ne=(Z,se)=>{let be=R(Z,se);return w(43,48,be)*(1-w(61,64,be))},pe=(Z,se)=>{let be=R(Z,se);return w(53,55.5,be)*(1-w(60,61.5,be))},j=(Z,se,be)=>{let ue=R(Z,se),ze=w(17,19,ue)*(1-w(42,46,ue))*w(-106,-92,se);return .13+.045*Math.max(0,be-2)+4*(1-ze)},X=(Z,se)=>1-w(31,36,R(Z,se)),we=(Z,se,be)=>{let ue=R(Z,se),ze=Math.hypot(Z-I[0],se-I[2]);return ue<30.7||ue>33.8||ze>170?!0:h(Z,se)+be<I[1]-.0128*ze-.3},J=(Z,se,be,ue)=>{let ze=Math.hypot(Z-I[0],se-I[2]);we(Z,se,.8*be)&&(ze<95?ae:me).push({x:Z,z:se,s:be,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Z=0;Z+1<O.length;Z++){let[se,be]=O[Z],[ue,ze]=O[Z+1],st=Math.hypot(ue-se,ze-be),gt=-(ze-be)/st,Tt=(ue-se)/st,Ft=Math.round(st*34*St);for(let Qt=0;Qt<Ft;Qt++){let $o=u(),zo=u.range(-7,7),ht=se+(ue-se)*$o+gt*zo,dt=be+(ze-be)*$o+Tt*zo,Ma=Math.hypot(ht-I[0],dt-I[2]);if(u()>Math.min(1,(42/Ma)**1.5))continue;let Jt=d(ht,dt);if(Jt<-.5||!p(ht,dt,6.5))continue;let po=s(ht*.13+80,dt*.13+14),no=s(ht*.5+8,dt*.5+54),so=w(-31,-37,ht)*w(-55,-40,dt),Yo=ne(ht,dt),cr=w(.55,.72,s(ht*.21+5,dt*.21+61)+.1*so+.4*so*Yo);if(j(ht,dt,Jt)<.5){u()<.05?Ae.push(P({x:ht,z:dt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Jt<1.5&&u()<.7*(.3+no)&&fe.push({x:ht,z:dt,s:u.range(.4,.9)*(.5+po),sy:u.range(.6,1.4)*(1-.4*w(.5,1.5,Jt)),yaw:u()*6.283,c:-.5+1*X(ht,dt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let fn=s(ht*.3+50,dt*.3+7),pn=1+6*po+4*so;if(u()<(.6+.4*Yo)*cr*(1-w(pn,pn+2+3*no,Jt))*(.25+.75*w(.4,1,Jt))){let dr=pe(ht,dt)*so,mn=(.2+.3*no+.3*po+.2*so+.15*so*Yo+.16*dr*w(0,2,Jt))*u.range(.6,1.15);if(!we(ht,dt,2*mn))continue;(Ma<95?$:ce).push(P({x:ht,z:dt,s:mn,yaw:u()*6.283,c:u.gauss()*.2+(fn-.5)*.6-.7-.5*Yo+.1*X(ht,dt),g:u.range(-.3,.2)-.6*(1-X(ht,dt)),open:.8},u,.14,.09));continue}let ur=w(-.5,1.4,Jt),hr=(.45+1.5*po*po+.5*no*po+.35*so)*(.55+.45*ur)*(1+.5*w(90,300,Ma));u()<.55+.6*no&&J(ht,dt,hr,{g:(no-.65)*1.2+u.gauss()*.15+.8*X(ht,dt),c:(fn-.5)*2+(no-.5)*.8+1.5+.4*X(ht,dt)+u.gauss()*.2})}}for(let Z=0;Z<3e3*St;Z++){let se=u.range(16,46)*Ct,be=44*Math.pow(2.6,u()),ue=-Math.sin(se)*be,ze=-Math.cos(se)*be,st=d(ue,ze),gt=j(ue,ze,st);if(st<.1||gt>.85||!p(ue,ze,6.5))continue;let Tt=s(ue*.22+41,ze*.16+8),Ft=s(ue*.7+8,ze*.5+54);u()>.45+Ft||he.push({x:ue,z:ze,s:u.range(.8,1.5),sy:Math.min(2.4,gt/.17*(.35+.9*Ft)),yaw:u()*6.283,c:(Tt-.5)*1.2+(Ft-.5)*.5+u.gauss()*.1+1.1+.8*X(ue,ze),g:(Tt-.5)*.8,open:.8})}r.forEach((Z,se)=>{let be=Math.round((se===0?90:60)*St);for(let ue=0;ue<be;ue++){let ze=u()*6.283,st=u.range(5.4,9.5),gt=s(Math.cos(ze)*2.2+20+se*9,Math.sin(ze)*2.2+20);J(Z.x+Math.cos(ze)*st,Z.z+Math.sin(ze)*st,(.35+.5*gt*gt)*(se===0?.6:1.1),{c:(gt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let re=Math.round(1500*St);for(let Z=0;Z<re;Z++){let se=u.range(2,100)*Ct,be=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(se)*be,ze=-Math.cos(se)*be;if(d(ue,ze)<5||!p(ue,ze))continue;let st=s(ue*.055+2,ze*.055+90);u()>.15+1.1*w(.3,.65,st)||J(ue,ze,Math.min(j(ue,ze,12)*1.6,.5+.9*st)*u.range(.7,1.3)*(1+.5*w(90,300,be)),{g:u.range(.4,1),c:(s(ue*.12+33,ze*.12)-.5)*1+.8+u.gauss()*.2})}let _e=Math.round(3e3*St);for(let Z=0;Z<_e;Z++){let se=u.range(11,58)*Ct,be=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(se)*be,ze=-Math.cos(se)*be;if(d(ue,ze)<3||!p(ue,ze,9))continue;let st=s(ue*.045+12,ze*.045+40),gt=s(ue*.16+2,ze*.16+81),Tt=104+44*(st-.5)+16*(gt-.5);if(u()>w(Tt-9,Tt+12,be)*(.2+.9*w(.25,.6,.6*gt+.4*s(ue*.09+5,ze*.09+70))))continue;let Ft=w(.2,.8,s(ue*.09+12,ze*.05+40)),Qt=(.12+.34*Ft*(.4+st)+.3*gt)*u.range(.6,1.2);we(ue,ze,2*Qt)&&De.push(P({x:ue,z:ze,s:Qt,yaw:u()*6.283,c:(gt-.5)*.9+(st-.5)*.9+u.gauss()*.12+.75+.35*w(130,210,be)-.6*w(36,46,se/Ct),g:u.range(.2,.9)-.9*w(.7,1,Ft),open:.8},u,.1,.06))}let Ce=[],Te=Math.round(3400*St);for(let Z=0;Z<Te;Z++){let se=u.range(38,78),be=38+34*Math.sqrt(u()),ue=-Math.sin(se*Ct)*be,ze=-Math.cos(se*Ct)*be,st=d(ue,ze);if(st>3.4||st<-6.5)continue;let gt=s(ue*.28+14,ze*.28+66),Tt=w(38,41,se)*(1-w(72,78,se))*w(-6.5+2.5*gt,-3.5+2*gt,st)*(1-.6*w(1.5,3.4,st));if(u()>Tt)continue;let Ft=w(44.5,46.5,se)*(1-w(53.5,55.5,se)),Qt=s(ue*1.1+3,ze*1.1+47),$o=(1.5+.55*w(42,47,se))*(.94+.24*gt)*(.84+.34*Qt)*(1-.32*Ft)*u.range(.85,1.08),zo=Math.max(h(ue,ze),-.1);Ce.push(P({x:ue,z:ze,y:zo,s:($o-zo)/2,yaw:u()*6.283,c:u.gauss()*.3+(gt-.5)*.8+(Qt-.5)*.7-.2+.3*w(47,41,se)+.7*w(51,56,se)-.4*Ft,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Xe=e.rng("left-reed-mass"),Fe=Ce.map(Z=>{let se=R(Z.x,Z.z),be=1-.38*w(.4,.7,s(Z.x*.17+90,Z.z*.17+12))-.16*s(Z.x*.6+7,Z.z*.6+33),ue=s(Z.x*.28+14,Z.z*.28+66),ze=s(Z.x*1.1+3,Z.z*1.1+47),st=w(44.5,46.5,se)*(1-w(53.5,55.5,se));return{x:Z.x,z:Z.z,y:Z.y,s:Z.s*be*1.1,yaw:se*Ct,tx:Z.tx,tz:Z.tz,c:Xe.gauss()*.06+(ue-.5)*1.1+(ze-.5)*.7-.3+.3*w(47,41,se)+.7*w(51,56,se)-.8*st,g:Xe.range(.2,.5),open:.45}}),ge={density:"grass",rnd:u},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},$e=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(ae,3,u).forEach((Z,se)=>b(`bank growth ${se}`,Ko(u,{...ye,...$e[se],sides:7,rings:2,segs:2}),Z,ge));let Ie=he.map(Z=>u()<X(Z.x,Z.z));["scrub","withered"].forEach((Z,se)=>b(`yard turf ${Z}`,Ko(u,{...ye,tones:Z,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((be,ue)=>Ie[ue]===(se===1)),ge)),b("bank growth far",Ko(u,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),me,ge);let pt=fe.map(Z=>u()<X(Z.x,Z.z));["scrub","withered"].forEach((Z,se)=>b(`yard fringe ${Z}`,Ko(u,{...ye,tones:Z,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((be,ue)=>pt[ue]===(se===1)),ge));let lt={density:"reed",rnd:u},mt={segs:2,tone:Vt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Z,se)=>b(`bank reed ${se}`,Mo(u,{...mt,glow:.18,...Z}),$.filter((be,ue)=>ue%2===se),lt)),b("bank reed stems",tn(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Ae,lt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Z,se)=>b(`reed stand left ${se}`,Mo(u,{segs:2,tone:Qa,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Z}),Ce.filter((be,ue)=>ue%2===se),{...lt,share:()=>1-v.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Z,se)=>b(`reed mass left ${se}`,Os(Xe,{tone:Qa,glow:.3,foot:.5,...Z}),Fe.filter((be,ue)=>ue%2===se),{density:"reed",rnd:Xe,share:()=>v.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Z,se)=>b(`reed field ${se}`,Mo(u,{...mt,tone:Ja,glow:.05,uneven:.1,foot:1,...Z}),De.filter((be,ue)=>ue%2===se),{...lt,layer:e.LAYERS.MAIN_ONLY})),b("bank reed far",Mo(u,{...mt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,lt)}function oe(){let u=e.rng("dike-grass"),I={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},O=[],ae=[],me=[],$=[],ce=(J,re)=>.5*J-.85*re-.6,he=(J,re)=>1-w(-2.2,0,J+.7-(s(re*.3+14,2.7)-.5)*1.2-(s(re*1.1+5,8.1)-.5)*.5),fe=J=>w(-19,-13,J),Ae=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),De=(J,re,_e,Ce,Te)=>{let Xe=Math.round((re-J)*12.2*_e*St);for(let Fe=0;Fe<Xe;Fe++){let ge=u.range(-3.9,8.3),ye=u.range(J,re),$e=h(ge,ye);if($e<(ge<0?-.24:.02))continue;let Ie=f(ge,ye);if(Ie>.12&&!(Ie<.55&&u()<.25))continue;let pt=s(ge*.8+17,ye*.45+70),lt=Math.max(1-w(-2.9,-1.3,ge),w(5,7.4,ge)*.85),mt=he(ge,ye),Z=ge>-.3&&ge<2.7,se=w(-1.6,-.2,ge)*(1-w(3.4,4.6,ge)),be={x:ge,z:ye,y:$e+.01-.04*Math.min(1,4*Math.max(Ie,f(ge-.45,ye),f(ge+.45,ye))),yaw:Ae+(s(ge*.5+9,ye*.3+41)-.5)*2.4+u.gauss()*.8,c:ce(se,mt)+.2-.3*fe(ye),g:.3*se+.1-.6*fe(ye),open:.6+.4*se};be.tx=Math.atan((h(ge-.2,ye)-h(ge+.2,ye))/.4),be.tz=Math.atan((h(ge,ye-.2)-h(ge,ye+.2))/.4);let ue=(.75+.5*pt+lt*.4)*(Z||Ie>.12?.6:1)*u.range(.8,1.2);be.s=Ce?ue*1.15:ue,be.sy=1-.55*w(5.4,7,ge),Te.push(be)}};De(-34,-9.5,4.6,!1,O),De(-160,-34,2.3,!0,me),De(-9.5,14,1.6,!0,$);let ne=Math.round(50.5*12.2*7.5*St);for(let J=0;J<ne;J++){let re=u.range(-3.9,8.3),_e=u.range(-60,-9.5),Ce=h(re,_e);if(Ce<(re<0?-.1:.05)||Math.max(f(re,_e),f(re-.15,_e),f(re+.15,_e))>.1)continue;let Te=re>-.3&&re<2.7,Xe=w(.25,.7,s(re*.9+44,_e*.6+3))*(.4+.6*w(.3,.6,s(re*2.6+7,_e*1.9+60)));if(u()>(Te?.3:.15+.85*Xe)*w(-62,-30,_e))continue;let Fe=Math.max(1-w(-2.9,-1.3,re),w(5,7.4,re)*.85),ge=he(re,_e),ye=w(-1.6,-.2,re)*(1-w(3.4,4.6,re)),$e=u()<.3;ae.push({x:re,z:_e,y:Ce-.01,s:(.55+1*u()**2.2)*(Te?.55:.8+.45*Fe)*(1+.5*w(-30,-60,_e))*($e?.7:1),sy:u.range(.7,1.3)*(1-.4*w(5.4,7,re))*($e?1.5:1),yaw:u()*6.283,c:ce(ye,ge)+($e?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(_e),g:u.range(.2,.8)-.8*fe(_e),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((J,re,_e)=>b(`turf ${re}`,an(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...J}),O.filter((Ce,Te)=>Te%_e.length===re),I)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((J,re,_e)=>b(`tussock ${re}`,qs(u,J),ae.filter((Ce,Te)=>Te%_e.length===re),I));let pe=[],j=Math.round(85*2.6*7*St);for(let J=0;J<j;J++){let re=u.range(-95,-10),_e=G(l.dike.xWater,re)+u.range(-.9,1.7),Ce=h(_e,re);if(Ce<-.12)continue;let Te=s(_e*.7+23,re*.38+51);u()>w(.3,.65,Te)*(1-w(.9,1.7,_e-G(_e,re)))||pe.push({x:_e,z:re,y:Ce,s:u.range(.9,1.8)*(.6+.8*Te),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}b("verge tufts",Uo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,I),b("turf mid",an(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),me,I),b("grass side",Uo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,I);let X=[],we=Math.round(1500*St);for(let J=0;J<we;J++){let re=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),_e=u.range(-75,-1.5)*Ct,Ce=u()<.3,Te=-Math.cos(_e)*re,Xe=Ce?l.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(_e)*re,Fe=h(Xe,Te);if(Xe<16||Fe<.02)continue;let ge=s(Xe*.05+9,Te*.05+3);X.push({x:Xe,z:Te,y:Fe,s:(Ce?.8:.4+.6*ge)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}b("field grass",Uo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),X,I)}function ee(){let u=e.rng("shrubs"),I=(j,X)=>{let we=i.yawDeg*Ct+Math.atan((1376-j)/2023);return{x:-Math.sin(we)*X,z:-Math.cos(we)*X}},O=(j,X,we,J=1)=>({...I(j,X),s:we,sy:J,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),ae=[O(385,51.5,1.12),O(470,53.5,.95),O(590,51.5,.98),O(655,53,.72),O(8,57,1),O(530,52,.85),O(430,50.5,.8,1.1),O(560,50.5,.78),O(626,50.5,.8,1.1),O(-50,56,.95),O(500,50.5,.72),O(352,52.5,.7),O(410,54.5,.98),O(545,55,.92),O(-160,56,1),O(605,54.5,.85),O(450,50.6,.6,.8),O(610,50,.5,.8),O(480,50.4,.6,.8),O(345,52,.5,.8)],me=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(j=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...j})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};me.forEach((j,X)=>b(`shrub ${X}`,j.geometry,ae.filter((we,J)=>J%4===X),{...$,leaves:j}));let ce=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});b("small tree",ce.geometry,[O(832,109,1),O(812,113,.7)].map(j=>({...j,c:1.1,g:.8})),{...$,leaves:ce,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(j=>({...O(...j),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(j=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...j})).forEach((j,X)=>b(`thicket ${X}`,j.geometry,he.filter((we,J)=>J%2===X),{...$,leaves:j}));let Ae=[],De=(j,X,we)=>Ae.push({x:j,z:X,s:we,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((j,X)=>{if(X!==0)for(let we=0;we<8;we++){let J=u.range(-.4,Math.PI+.6),re=u.range(7,14);De(j.x+Math.cos(J)*re,j.z+Math.sin(J)*re,(.3+.55*u()**1.5)*(1+X*.15))}});for(let j=0;j<46;j++){let X=-118*Math.pow(6,u()),we=-30.5-24*u()**1.7;p(we,X,9)&&De(we,X,(.22+.85*u()**2.2)*(1-X/1100))}for(let j of[1110,1190,1300,1330,1445,1500]){let X=I(j+u.range(-15,15),u.range(118,170));De(X.x,X.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(j=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...j})).forEach((j,X)=>b(`bush ${X}`,j.geometry,Ae.filter((we,J)=>J%3===X),{...$,leaves:j}));function pe(j){let X=Us(u,{...j,leaves:Math.round(j.leaves*1.6)});return X.leafIndexCount=X.geometry.index.count-X.branchIndexCount,X.over=1.6,X}}q(),Y(),oe(),ee(),o.add(T);let te=e.quality,ke={reed:1,grass:te.plants?.grass??1,shrub:te.plants?.shrub??1},He=(u,I=1)=>{let O=.45+.55*te.vegetation,ae=Math.min(1,Math.min(1.6,ke.shrub)/u.over*O)*I;return u.branchIndexCount+Math.floor(u.leafIndexCount*ae/6)*6},de=u=>{let I=ke[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,I*1.6)*(I>1?I:1))):Math.min(u.total,Math.round(u.total/u.over*I*te.vegetation*(u.share?u.share():1)))},Me=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),Se=Me(e.quality.lod),Ne=Ys(e,y),je=Xs(t),Ee={x:e.eye.x,y:i.position[1],z:e.eye.z},Le=3,ve=8,ie=(u,I)=>{let O=Math.imul(I+1,2654435761)^Math.imul(u+7,40503);return O=Math.imul(O^O>>>15,2246822507),O^=O>>>13,(O>>>0)/4294967296},Re=()=>{let u=2*Math.tan(e.camera.fov*Ct/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function We(u,I){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[I]){let{xs:O,zs:ae,sizes:me}=u.inst,$=u.geometry.boundingBox,ce=2*Math.max($.max.x,-$.min.x)*me[I*2]+.2,he=!1;for(let fe=-1;fe<=1&&!he;fe+=.25)he=f(O[I]+fe*ce,ae[I])>.1||Ze(O[I]+fe*ce,ae[I]);u.tight[I]=he?1:-1}return u.tight[I]>0}let Ze=(u,I)=>u>l.path.xCenter&&h(u,I)<.03;function ct(u,I){let{xs:O,zs:ae,n:me}=u.inst,[$,ce]=Se.on?Se[u.density]:[1/0,1/0],he=[],fe=[],Ae=[];for(let j=0;j<me;j++){let X=Math.hypot(O[j]-Ee.x,ae[j]-Ee.z)*I*(u.leaves?1:.85+.3*ie(u.id,j));(X<$||X<ce&&We(u,j)?he:X<ce?fe:Ae).push(j)}let De=u.geometry.index.count/3,ne=(j,X)=>j.concat(X).sort((we,J)=>we-J),pe=j=>j.length*De/u.over;return Ae.length&&pe(Ae)<3e3&&!u.leaves&&([fe,Ae]=[ne(fe,Ae),[]]),fe.length&&pe(fe)<600&&([he,fe]=[ne(he,fe),[]]),{whole:he,fewer:fe,clumps:Ae,far:I}}let C=(u,I)=>u.whole.length===I.whole.length&&u.fewer.length===I.fewer.length;function U(u){if(u.model)return u.model;let I=u.geometry.attributes.aMisc,O=u.geometry.attributes.aBend,ae=0,me=0;for(let ne=0;ne<I.count;ne++)I.getZ(ne)<0&&ae++,me=Math.max(me,O.getX(ne));let{xs:$,zs:ce,n:he}=u.inst,fe=new Float32Array(he),Ae=new Float32Array(he);for(let ne=0;ne<he;ne++){let[pe,j]=aa(e.eye,$[ne],ce[ne]);fe[ne]=pe*j,Ae[ne]=j}let De=0;for(let ne=0;ne<he;ne++)De+=u.geometry.boundingBox.max.y*u.inst.sizes[ne*2+1]/he;return u.model={flex:I.getX(0),turf:ae>I.count/2,top:Math.max(.2,me),tall:De,across:fe,depth:Ae}}function le(u,I,O){if(u.front>170)return[I,O];let ae=Math.atan(I/2/u.front)/Ct,me=R(u.x-Ee.x,u.z-Ee.z);if(me+ae<30.7||me-ae>33.8)return[I,O];let $=Math.max(30.7-me,me-33.8),ce=2*u.front*Math.tan($*Ct);return ce>.4*I?[ce,O]:[I,Math.min(O,Math.max(.15,Ee.y-.0128*u.front-.3-u.y))]}let Ve=(u,I)=>Math.max(f(u,I),f(u-.3,I),f(u+.3,I))>.1;function Be(u,I){let O=$=>{let ce=0;for(;ce<I/2&&f(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az)<.1&&!Ze(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az);)ce+=.1;return Math.min(ce,I/2)},[ae,me]=[O(-1),O(1)];return ae+me>I-.01?[I,0]:[Math.max(.1,ae+me),(me-ae)/2]}let Ue=0;function at(){let u=new Set(F);for(let $ of F){T.remove($);let ce=$.geometry;for(let he of Object.keys(ce.attributes))D.has(he)||ce.deleteAttribute(he);ce.setIndex(null),ce.dispose(),$.dispose()}e.culler.drop(u),F.length=0,k.length=0,L.length=0;let I=Se.on?1/Se.mirror:1,O=[],ae=[];for(let $ of E){let ce={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},he;if($.layer===e.LAYERS.BOTH){let fe=ct($,1),Ae=I===1?fe:ct($,I);he=C(fe,Ae)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,Ae]]}else he=[[$.layer,ct($,$.layer===e.LAYERS.REFLECTION_ONLY?I:1)]];$.pictures=null;for(let[fe,Ae]of he){if(Ae.whole.length&&B($.name,$.geometry,x,$.inst,Uint32Array.from(Ae.whole),fe,ce),Ae.fewer.length){$.wide||($.wide=$.leaves?sn(t,$.geometry,1.5,$.leaves.branchIndexCount):sn(t,$.geometry,2));let De=$.leaves?Ae.fewer:Ae.fewer.filter(ne=>ne%2===0);De.length&&B(`${$.name} (fewer)`,$.wide,x,$.inst,Uint32Array.from(De),fe,{...ce,leafShare:.5})}if(Ae.clumps.length){let De=U($),ne=Se[$.density][1],pe=[[],[]],j=de(ce),X=Ae.clumps.filter(Ce=>Ce<j);for(let Ce of X)Ve($.inst.xs[Ce],$.inst.zs[Ce])||pe[$.inst.xs[Ce]<l.path.xCenter?0:1].push(Ce);let we=$.leaves?X.map(Ce=>[Ce]):pe.flatMap(Ce=>Ce.length?js(Ce,De.across,De.depth,Te=>Se.clump*Math.min(6,Math.max(1,Te*Ae.far/ne)),Te=>Math.max(1,.05*Te),Te=>Math.max(.8,Math.min(.15*Te,.7*De.tall/(Ee.y/Te+.05)))):[]);if(!we.length)continue;let J=we.map(Ce=>$s(Ee,$.inst,Ce,$.geometry.boundingBox)),re=Ce=>{let Te={kind:$,group:we[Ce],place:J[Ce],layer:ae.length};return ae.push(Te),Te},_e;if($.leaves&&$.inst.n<=ve)$.pictures||($.pictures=[]),_e=we.map((Ce,Te)=>$.pictures[Ce[0]]||($.pictures[Ce[0]]=re(Te)));else{let Ce=J.map(Te=>Te.front/Te.sy);if(!$.pictures){let Te=we.map(($e,Ie)=>Ie).sort(($e,Ie)=>Ce[$e]-Ce[Ie]),Xe=we.map($e=>$e.length).sort(($e,Ie)=>$e-Ie)[we.length>>1],Fe=Te.filter($e=>we[$e].length===Xe),ge=Fe.length>=Le?Fe:Te,ye=new Set(Array.from({length:Le},($e,Ie)=>ge[Math.floor((Ie+.5)/Le*ge.length)]));$.pictures=[...ye].map($e=>Object.assign(re($e),{away:Ce[$e]}))}_e=Ce.map(Te=>$.pictures.reduce((Xe,Fe)=>Math.abs(Math.log(Fe.away/Te))<Math.abs(Math.log(Xe.away/Te))?Fe:Xe))}O.push({kind:$,layer:fe,groups:we,places:J,pick:_e})}}}if(ae.length){Ne.reserve(ae.length),Ue=Re();let $=ae[ae.length-1];for(let ce of ae)Object.assign(ce,Ne.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,Ue,ce.kind.leaves?He(ce.kind.leaves):1/0,ce===$))}let me=new Map;for(let{kind:$,layer:ce,groups:he,places:fe,pick:Ae}of O){let De=U($);me.has(ce)||me.set(ce,[]);let{data:ne}=$.inst;he.forEach((pe,j)=>{let X=fe[j],we=Ae[j],J=we.place,[re,_e]=le(X,Math.max(.05,X.spread+(we.w-J.spread)*(X.sx/J.sx)),we.h*(X.rise/J.rise)),[Ce,Te]=$.leaves?[re,0]:Be(X,re),Xe=[0,0,0];for(let ge of pe)for(let ye=0;ye<3;ye++)Xe[ye]+=ne[ge*4+1+ye]/pe.length;let Fe=X.n/J.n*(Ce/re);me.get(ce).push({front:X.front,x:X.x+Te*X.ax,y:X.y+Te*X.lieAcross+we.y0*(_e/we.h),z:X.z+Te*X.az,w:Ce,h:_e,plant:[ie($.id+2e3,pe[0]),Xe[0],Xe[1],Xe[2]],clump:[we.layer,(Fe<.75?Fe:Math.max(1,Math.round(Fe)))*($.leaves||ie($.id+3e3,pe[0])<.5?1:-1),De.flex,(De.turf?-1:1)*De.top],lie:X.lieAcross})})}for(let[$,ce]of me){ce.sort((ne,pe)=>ne.front-pe.front);let he=ce.length,fe={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},Ae=new Float32Array(he*4),De=new Float32Array(he*4);ce.forEach((ne,pe)=>{M.compose(N.set(ne.x,ne.y,ne.z),S.identity(),H.set(ne.w,ne.h,ne.w)),M.toArray(fe.matrices,pe*16),fe.data.set(ne.plant,pe*4),fe.xs[pe]=ne.x,fe.ys[pe]=ne.y,fe.zs[pe]=ne.z,fe.sizes[pe*2]=ne.w,fe.sizes[pe*2+1]=ne.h,Ae.set(ne.clump,pe*4),De[pe*4]=ne.lie}),B("clumps",je,g,fe,Uint32Array.from(fe.xs.keys()),$,{clumps:!0,total:he,over:1,leaves:null},[["iClump",Ae,4],["iLie",De,4]])}}at();let Mt=(u,I)=>{let O=0,ae=u.length;for(;O<ae;){let me=O+ae>>1;u[me]<I?O=me+1:ae=me}return O};function ut(){for(let u of L){let I=u.clumps?u.total:de(u),O=u.leaves?He(u.leaves,u.leafShare):null;u.count=I;for(let ae of u.meshes)ae.count=Mt(ae.userData.ranks,I),O!==null&&ae.geometry.setDrawRange(0,O),ae.userData.on=ae.count>0,ae.visible=ae.userData.on}}let bt=0,qe=()=>Se.on&&(bt=performance.now()),Qe=u=>a.define({tab:"Foliage",step:.01,...u});Qe({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:St,value:1,onChange:u=>(ke.reed=u,ut(),qe())}),Qe({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:St,value:ke.grass,onChange:u=>(ke.grass=u,ut(),qe())}),Qe({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:ke.shrub,onChange:u=>(ke.shrub=u,ut(),qe())}),Qe({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>m.uVegHeight.value=u}),Qe({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>m.uVegVariation.value=u}),Qe({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>m.uVegThrough.value=u}),Qe({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>m.uVegBend.value=u}),Qe({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(v.leftMass=u,ut(),qe())}),Qe({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(v.bedPlumes=u,ut(),qe())}),Qe({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>m.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:te.vegetation,onChange:u=>e.leveling()||(te.vegetation=u,ut(),qe())});let lr=(u,I,O,ae,me)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:I,value:O(Se),...me,onChange:$=>{e.leveling()||(ae(Se,$),bt=performance.now())}}),fo={unit:"m",min:5,max:400,step:5},hn=[["lod","Simpler plants with distance",u=>u.on,(u,I)=>u.on=!!I,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,I)=>u.reed[0]=I,fo],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,I)=>u.reed[1]=I,fo],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,I)=>u.grass[0]=I,fo],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,I)=>u.grass[1]=I,fo],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,I)=>u.shrub[0]=I,fo],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,I)=>u.shrub[1]=I,fo],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,I)=>u.mirror=I,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,I)=>u.clump=I,{min:2,max:12,step:1}]];for(let u of hn)lr(...u);ut();let ba="";function ka(){let u=Math.max(1,m.uVegHeight.value),I=.3*m.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),O=Math.max(1,e.uniforms.uGroundScale.value),ae=`${u.toFixed(2)} ${I.toFixed(2)} ${O.toFixed(2)}`;if(ae!==ba){ba=ae;for(let me of k)me.bound(u,I,O)}}ka();function To(){bt=0,at(),ut(),ba="",ka(),e.invalidate()}let dn=()=>qe();return e.renderer.domElement.addEventListener("webglcontextrestored",dn),{group:T,update(){let u=Re();Se.on&&!bt&&Math.abs(Math.log2(u/Ue))>.4&&(bt=performance.now()),bt&&(e.isShot||performance.now()-bt>250)&&To(),ka(),m.uVegPixel.value=u,y.uClumpLook.value.y=te.msaa?.15:.4},setQuality(u){te=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),Se=Me(u.lod);for(let[I,,O]of hn)e.showQuality(`quality.${I}`,O(Se));To()},useLevels(u){return Se.on===u?!1:(Se.on=u,To(),!0)},tryLevels(u){let I=Se,O=Me(u);return JSON.stringify(O)===JSON.stringify(I)?null:(Se=O,To(),()=>{Se=I,To()})},levels:()=>({lod:Se,bakedAngle:Ue,layers:Ne.layers,kinds:E.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(I=>({layer:I.layer,n:I.group.length,w:I.w,h:I.h,y0:I.y0,front:I.place.front,spread:I.place.spread,deep:I.place.deep,rise:I.place.rise}))})),entries:L.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>Ne.read(u)}),describe(){return L.map(u=>{let I=u.meshes[0],O=I.geometry,ae=Math.min(O.index.count,O.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:ae,tris:ae*u.count,pieces:u.meshes.length,reflected:I.layers.mask!==2,main:I.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",dn),o.remove(T);for(let u of L)for(let I of u.meshes)I.geometry.dispose(),I.dispose();for(let u of E)u.wide?.dispose();Ne.dispose(),je.dispose(),g.dispose(),x.dispose()}}}var cn={};ro(cn,{create:()=>D0});var Zs={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},wa=.3,Qs=-1.6,Xt=8;async function Js(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:l,z0:r,w:i,h:s}=t,d=(t.x1-l)/i,c=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,h=new Uint16Array(i*s),x=Math.ceil(i/Xt),g=Math.ceil(s/Xt),m=new Float32Array((x+1)*(g+1));for(let k=0;k<=g;k++){let v=r+Math.min(k*Xt,s)*c;for(let w=0;w<=x;w++)m[k*(x+1)+w]=a(l+Math.min(w*Xt,i)*d,v)}let y=f(wa);for(let k=0;k<g;k++){for(let v=0;v<x;v++){let w=k*(x+1)+v,R=m[w],p=m[w+1],M=m[w+x+1],S=m[w+x+2],A=Math.min(R,p,M,S),z=Math.max(R,p,M,S),N=Math.min(i,(v+1)*Xt),H=Math.min(s,(k+1)*Xt),E=A>=wa?y:z-A<1e-4&&z<-1?f(A):-1;for(let b=k*Xt;b<H;b++){let D=b*i;if(E>=0){h.fill(E,D+v*Xt,D+N);continue}let F=r+(b+.5)*c;for(let B=v*Xt;B<N;B++){let V=a(l+(B+.5)*d,F);h[D+B]=f(V>wa?wa:V<Qs?Qs:V)}}}o&&await o()}let T=new n.DataTexture(h,i,s,n.RedFormat,n.HalfFloatType);T.minFilter=T.magFilter=n.LinearFilter,T.wrapS=T.wrapT=n.ClampToEdgeWrapping,T.generateMipmaps=!1,T.colorSpace=n.NoColorSpace,T.needsUpdate=!0;let L=new n.Vector4(l,r,1/(t.x1-l),1/(t.z1-r));return{texture:T,map:L}}async function er(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(l=>setTimeout(l,0)),t=performance.now())},n=await Js(e,Zs.near,o),a=await Js(e,Zs.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var ln={kMin:7,kMax:44};function tr(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),l=new Float32Array(224),r=0;for(let m=0;m<56;m++){let y=7*Math.pow(6.285714285714286,(m+a())/56),T=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),L=Math.round(y*Math.cos(T)),k=Math.round(y*Math.sin(T));L===0&&k===0&&(L=1);let v=.7+.6*a();l.set([L,k,v,a()*Math.PI*2],m*4),r+=.5*v*v}for(let m=0;m<56;m++)l[m*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:l}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=new o.Mesh(new o.PlaneGeometry(2,2),s);d.frustumCulled=!1;let c=new o.Scene;c.add(d);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),h=n.getRenderTarget(),x=n.getActiveCubeFace(),g=n.getActiveMipmapLevel();return n.setRenderTarget(i),n.render(c,f),n.setRenderTarget(h,x,g),d.geometry.dispose(),s.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function or(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var M0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,S0=`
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
}`;function ar(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},l=new t.BufferGeometry;l.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:M0,fragmentShader:S0,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),s=r({}),d=new t.Mesh(l,s);d.frustumCulled=!1;let c=new t.Scene;c.add(d);let f=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:c,camera:f,mesh:d,materials:[i,s]});let h=null,x=null,g=null,m=[],y={w:0,h:0,samples:-1};function T(){for(let p of[h,x,g])p&&p.dispose();h&&h.depthTexture&&h.depthTexture.dispose(),h=x=g=null}function L(p,M,S){if(p=Math.max(8,Math.round(p)),M=Math.max(8,Math.round(M)),S=Math.max(0,Math.min(S|0,o.capabilities.maxSamples||0)),h&&y.w===p&&y.h===M&&y.samples===S)return;T(),y={w:p,h:M,samples:S};let A=new t.DepthTexture(p,M);h=new t.WebGLRenderTarget(p,M,{type:t.HalfFloatType,samples:S,depthBuffer:!0,stencilBuffer:!1,depthTexture:A,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),h.texture.name="water reflection",m=[{atlas:null,y:0,h:M}];let z=[0,0],N=M;for(let E=1;E<=6;E++){N=Math.max(1,Math.ceil(N/2));let b=E&1;m.push({atlas:b,y:z[b],h:N}),z[b]+=N+2}let H={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};x=new t.WebGLRenderTarget(p,Math.max(1,z[1]),H),g=new t.WebGLRenderTarget(p,Math.max(1,z[0]),H),x.scissorTest=g.scissorTest=!0,a.tRefl.value=h.texture,a.tPyrA.value=x.texture,a.tPyrB.value=g.texture,a.uLvl.value[0].set(1,0,.5/M,1-.5/M);for(let E=1;E<=6;E++){let b=m[E],D=(b.atlas?x:g).height;a.uLvl.value[E].set(b.h/D,b.y/D,(b.y+.5)/D,(b.y+b.h-.5)/D)}}function k(p,M){let S=p.matrixWorld.elements;n.matrix.set(-S[0],S[4],S[8],S[12],S[1],-S[5],-S[9],2*M-S[13],-S[2],S[6],S[10],S[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let A=n.projectionMatrix.copy(p.projectionMatrix),z=A.elements;for(let G of[0,4,8,12,1,5,9,13])z[G]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(A).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*y.h*Math.abs(z[5]),y.h);let N=n.matrixWorld.elements,H=N[1],E=N[5],b=N[9],D=N[13]-M+.003,F=(Math.sign(H)+z[8])/z[0],B=(Math.sign(E)+z[9])/z[5],V=(1+z[10])/z[14],P=2/(H*F+E*B-b+D*V);z[2]=H*P,z[6]=E*P,z[10]=b*P+1,z[14]=D*P,n.projectionMatrixInverse.copy(A).invert(),i.uniforms.uProjXY.value.set(z[0],z[5],z[8],z[9]),i.uniforms.uProjZ.value.set(z[2],z[6],z[10],z[14])}let v=new t.Color;function w(p,M,S){if(!h)return!1;M.updateMatrixWorld();let A=M.matrixWorld.elements;if(A[13]<=S+.02)return!1;let z=M.projectionMatrix.elements,N=-Math.abs(A[1])*((1+Math.abs(z[8]))/z[0])-Math.abs(A[5])*((1+Math.abs(z[9]))/z[5])-A[9];if(M.isPerspectiveCamera&&N>=0)return!1;k(M,S);let H=o.getRenderTarget(),E=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),D=o.xr.enabled,F=o.shadowMap.autoUpdate,B=o.autoClear;o.getClearColor(v);let V=o.getClearAlpha(),P=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(h),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=P;for(let G=1;G<=6;G++){let _=m[G-1],W=m[G],q=G===1?h:_.atlas?x:g,K=W.atlas?x:g,Y=G===1?i:s;Y.uniforms.tSrc.value=q.texture,Y.uniforms.uSrc.value.copy(a.uLvl.value[G-1]),G===1&&(Y.uniforms.uSrc.value.set(1,0,0,1),Y.uniforms.tDepth.value=h.depthTexture),Y.uniforms.uTexel.value=1/q.height,Y.uniforms.uSide.value=G>=4?(G&1?1:-1)*.1*2**G/y.w:0,d.material=Y,K.viewport.set(0,W.y,y.w,W.h),K.scissor.set(0,W.y,y.w,W.h),o.setRenderTarget(K),o.render(c,f)}}finally{e.pass=P,o.setRenderTarget(H,E,b),o.xr.enabled=D,o.shadowMap.autoUpdate=F,o.autoClear=B,o.setClearColor(v,V)}return!0}function R(){T(),l.dispose(),s.dispose(),i.dispose()}return{uniforms:a,mirror:n,setSize:L,render:w,dispose:R,levels:6,overscan:1.08,get target(){return h},get atlases(){return[x,g]}}}var nr=`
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
`,T0=`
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
}`,z0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${nr}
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
}`,C0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${nr}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,R0=`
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
}`,uo={VERT:T0,WATER_FRAG:z0,LAND_FRAG:C0,BED_FRAG:R0};var ho=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],sr=680,E0=.22,Ye={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function A0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let s of t)n.set([s,0,i],3*a++);let l=[];for(let i=0;i<o.length-1;i++)for(let s=0;s<t.length-1;s++){let d=i*t.length+s,c=d+t.length;l.push(d,c,d+1,d+1,c,c+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(l),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function D0(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:l}=e,r=e.CONFIG.LEVELS.water,i=await er(e),s=tr(e),d=ar(e),c={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...c,...d.uniforms,tRipple:{value:s.texture},uLayerMat:{value:ho.map(()=>new t.Vector4)},uLayerOff:{value:ho.map(()=>new t.Vector2)},uLayerAxis:{value:ho.map(()=>new t.Vector4)},uLayerAmp:{value:ho.map(S=>S.amp)},uLayerSwell:{value:ho.map(S=>S.swell)},uLayerLane:{value:ho.map(S=>S.lane)},uReflection:{value:Ye.reflection},uDistortion:{value:Ye.distortion},uRoughness:{value:Ye.roughness},uBrightness:{value:Ye.brightness},uDepthDarkening:{value:Ye.depthDarkening},uPatches:{value:Ye.patches},uLanes:{value:Ye.lanes},uWavelets:{value:Ye.wavelets},uStreaks:{value:Ye.streaks},uFarGold:{value:Ye.farGold},uNearRed:{value:Ye.nearRed},uFarPale:{value:Ye.farPale},uLineThin:{value:Ye.lineThin},uMillMirror:{value:Ye.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ye.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(sr,0)},uDebug:{value:+(e.options?.wdebug||0)}},h=A0(t),x=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:uo.VERT,fragmentShader:uo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),g=new t.Mesh(h,x);g.name="water",g.position.y=r,g.frustumCulled=!1,g.renderOrder=-500,g.layers.set(l.MAIN_ONLY);let m=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...c},vertexShader:uo.VERT,fragmentShader:uo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),y=new t.Mesh(h,m);y.name="water land mask",y.position.y=r+.02,y.frustumCulled=!1,y.layers.set(l.REFLECTION_ONLY);let T=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:c.uGroundColor},vertexShader:uo.VERT,fragmentShader:uo.BED_FRAG,toneMapped:!1}),L=new t.Mesh(h,T);L.name="water bed",L.position.y=r-.12,L.frustumCulled=!1,L.renderOrder=11,L.layers.set(l.MAIN_ONLY),o.add(L,g,y);let k=(S,A,z)=>n.define({id:`water.${S}`,tab:"Water",label:A,...z});k("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ye.reflection,onChange:S=>f.uReflection.value=S}),k("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ye.brightness,onChange:S=>f.uBrightness.value=S}),k("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ye.roughness,onChange:S=>f.uRoughness.value=S}),k("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ye.distortion,onChange:S=>f.uDistortion.value=S}),k("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ye.rippleSize}),k("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ye.rippleSpeed}),k("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ye.patches,onChange:S=>f.uPatches.value=S}),k("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ye.lanes,onChange:S=>f.uLanes.value=S}),k("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ye.wavelets,onChange:S=>f.uWavelets.value=S}),k("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ye.streaks,onChange:S=>f.uStreaks.value=S}),k("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ye.lineThin,onChange:S=>f.uLineThin.value=S}),k("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ye.farGold,onChange:S=>f.uFarGold.value=S}),k("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ye.nearRed,onChange:S=>f.uNearRed.value=S}),k("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ye.farPale,onChange:S=>f.uFarPale.value=S}),k("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ye.millMirror,onChange:S=>f.uMillMirror.value=S}),k("tint","Water color",{group:"Depth",type:"color",value:[...Ye.tint],scale:.25,onChange:S=>f.uTint.value.setRGB(S[0],S[1],S[2])}),k("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ye.depthDarkening,onChange:S=>f.uDepthDarkening.value=S});let v=S=>S-Math.floor(S),w=Math.sqrt(ln.kMin*ln.kMax);function R(S){let A=a.uWindDir.value,z=Math.atan2(A.y,A.x),N=n.get("water.rippleSize"),H=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));ho.forEach((b,D)=>{let F=z+b.rot,B=Math.cos(F),V=Math.sin(F),P=b.tile*N;f.uLayerAxis.value[D].set(B,V,-V,B),f.uLayerMat.value[D].set(B/P,V/P,-V/P,B/P);let G=or(P/w)*H*b.pace;f.uLayerOff.value[D].set(v(b.u0-G*S/P),b.v0)});let E=S*a.uWindSpeed.value*.1;f.uPatchMap.value.set(A.x*E,A.y*E,Math.max(.5,Math.sqrt(N))),f.uFray.value.set(sr/Math.sqrt(N),S*E0*H)}function p(){let S=e.quality;d.setSize(e.size.width*S.reflectionScale,e.size.height*S.reflectionScale,Math.min(4,Math.max(2,S.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:S=>e.leveling()||(e.quality.reflectionScale=S,p(),M=!1)}),R(0);let M=!1;return{mesh:g,reflection:d,framesToConverge:1,update(S,A){R(A)},prerender(){let S=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(S[0],S[5]),!(e.skipMirror&&M)){g.visible=!1,L.visible=!1;try{M=d.render(o,e.camera,r)}finally{g.visible=!0,L.visible=!0}}},resize(){p(),M=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),M=!1},dispose(){o.remove(L,g,y),h.dispose(),x.dispose(),m.dispose(),T.dispose(),d.dispose(),s.dispose(),i.dispose()}}}var{FRAME:jo,CAMERA:Dt,SUN:ya,WIND:xa,ATMOSPHERE:Bt,LIGHT:rr,POST:At,QUALITY:So}=Zo,kt=Math.PI/180,Zt=["sky","terrain","windmills","vegetation","water"],L0={sky:Ga,terrain:Va,windmills:ja,vegetation:rn,water:cn},F0=Oe.REVISION,un=["low","medium","high"];function ir(e,t){let o=So[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}function P0(e){let t=[...Object.keys(wo),...ga].flatMap(o=>["albedo","normal","rough"].map(n=>`${o}_${n}.webp`));return Promise.all(t.map(o=>new Promise(n=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>n(a),a.src=e+o})))}async function _0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(C=>setTimeout(C,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),l=So[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(z.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,d=null;Tn(Jn);let c=kn(),f=c.uniforms,h=An();for(let C of e.settings||[])h.define(C);let x={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function g(){x.taken||(x.taken=!0,x.autoClear=t.autoClear,t.getClearColor(x.color),x.alpha=t.getClearAlpha(),x.autoReset=t.info.autoReset,x.toneMapping=t.toneMapping,x.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function m(){x.taken&&(x.taken=!1,t.autoClear=x.autoClear,t.setClearColor(x.color,x.alpha),t.info.autoReset=x.autoReset,t.toneMapping=x.toneMapping,t.setRenderTarget(x.target))}g();let y=new Oe.Scene,T=null,L=C=>{let U=le=>{if(le!==T){C(le);for(let Ve of le.children)U(Ve)}};U(y)},k=new Oe.PerspectiveCamera(Dt.fovY,jo.aspect,Dt.near,Dt.far);k.rotation.order="YXZ";let v={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};k.layers.enable(v.MAIN_ONLY);let w=new Oe.DirectionalLight(16777215,0);y.add(w,w.target);let R=new Oe.HemisphereLight(16777215,7829367,0);y.add(R);let p=Gn(t,h,{skyMask:!0}),M=new Oe.TextureLoader;M.setCrossOrigin("anonymous");let S=[],A=[],z={THREE:Oe,CONFIG:Zo,renderer:t,scene:y,camera:k,params:h,shared:c,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:v,pass:"main",culler:Nn(Oe),eye:{x:Dt.position[0],z:Dt.position[2],facing:Dt.yawDeg*kt},quality:{...So[l]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:w,fillLight:R,rng:En,applyHaze:C=>ea(C,c),addSharedUniforms:C=>Cn(C,c),windStrengthAt:(C,U)=>Rn(c,C,U),groundHeight:ca,groundKind:Fa,ground:{height:ca,kind:Fa,pathMask:la,millLandDistance:La,shoreWobble:ia,noise2:qn},loadTexture(C,U={}){let le,Ve=new Promise(Ue=>le=Ue),Be=M.load(e.textureBase+C,le,void 0,()=>{console.warn(`Kinderdijk scene: texture ${C} did not load`),le()});return S.push(Ve),A.push(Be),Be.colorSpace=U.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,Be.wrapS=Be.wrapT=Oe.RepeatWrapping,U.repeat&&Be.repeat.set(U.repeat[0],U.repeat[1]),Be.anisotropy=U.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Be},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){z.accumEpoch++,z.accumFrame=0},refreshMaterials(){L(C=>{if(C.material)for(let U of Array.isArray(C.material)?C.material:[C.material])U&&!U.userData.noHaze&&ea(U,c)})}};i(),B0(z);let N=!1;z.leveling=()=>N,z.showQuality=(C,U)=>{h.setDefault(C,U);let le=N;N=!0,h.set(C,U),N=le};let H=e.view||{},E=C=>C&&C.width>0&&C.height>0?{w:Math.round(C.width),h:Math.round(C.height)}:null,b={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:E(H.out)},D=null;function F(C){let U=ir(l,{width:b.cssW,height:b.cssH,dpr:b.dpr,coarse:e.coarse}),le=Math.min(U,b.most),Ve=Math.max(2,Math.round(b.cssW*le)),Be=Math.max(2,Math.round(b.cssH*le)),Ue=b.out?Math.max(Ve,b.out.w):Ve,at=b.out?Math.max(Be,b.out.h):Be;if(!C&&Ve===z.size.width&&Be===z.size.height&&p.sceneTarget){p.setShare(b.share),D&&(D.width!==Ue||D.height!==at)&&D.setSize(Ue,at);return}z.size.width=Ve,z.size.height=Be,p.setSize(Ve,Be,z.quality.msaa,z.quality.drawScale),p.setShare(b.share),D?D.setSize(Ue,at):(D=new Oe.WebGLRenderTarget(Ue,at,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),D.texture.name="kinderdijk output"),k.aspect=b.cssW/b.cssH;for(let Mt of Zt)z.modules[Mt]?.resize?.(Ve,Be);z.invalidate()}let B=C=>k.aspect>jo.aspect?2*Math.atan(Math.tan(C*kt/2)*jo.aspect/k.aspect)/kt:C;function V(){k.position.set(h.get("cam.x"),h.get("cam.y"),h.get("cam.z")),k.rotation.set(h.get("cam.pitch")*kt,h.get("cam.yaw")*kt,0);let C=h.get("cam.fov"),U=C;k.aspect>jo.aspect&&(U=2*Math.atan(Math.tan(C*kt/2)*jo.aspect/k.aspect)/kt),k.fov!==U&&(k.fov=U),k.updateProjectionMatrix(),k.updateMatrixWorld(!0)}let P=null,G=null,_=!1;function W(){if(!_){_=!0,d&&(d.textContent="",d.classList.remove("kd-root"),s=d=null),g();for(let C of Zt)z.modules[C]?.dispose?.();P&&P.dispose(),G&&G.before(k,null,!1),T&&y.remove(T),T=null,L(C=>{if(C.geometry&&C.geometry.dispose(),C.material)for(let U of Array.isArray(C.material)?C.material:[C.material])U&&U.dispose()});for(let C of A)C.dispose();p.dispose(),D&&D.dispose(),g(),m()}}e.onTeardown&&e.onTeardown(W);let q=async()=>{if(m(),await o(),_||a())throw new Error("Kinderdijk scene: the build was called off");g()},K=new Set;function Y(){try{z.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let C of t.compile(y,k))K.add(C);for(let{root:C,camera:U,mesh:le,materials:Ve,compile:Be}of[...z.passes.splice(0),...p.passes()]){if(Be){Be();continue}let Ue=le.material;for(let at of Ve)K.has(at)||(le.material=at,t.compile(C,U),K.add(at));le.material=Ue}}catch(C){console.warn("Kinderdijk scene: shaders are built by the first frame instead",C)}t.setRenderTarget(null)}z.buildShader=(C,U)=>{try{ea(C,c),t.setRenderTarget(p.sceneTarget),t.compile(new Oe.Mesh(U,C),k,y),K.add(C)}catch(le){console.warn("Kinderdijk scene: a shader is built later instead",le)}t.setRenderTarget(null)};async function oe(){let C=new Set(K);for(;;){for(let U of C)(t.properties.get(U).currentProgram?.isReady()??!0)&&C.delete(U);if(!C.size)return;await q()}}let ee=Zt.length+3;z.mirrorNeed=Xn(z);try{F(!0),V();let C=0;n(C,ee),Y();for(let U of Zt)await q(),z.modules[U]=await L0[U].create(z)||{},Y(),n(++C,ee);P=es(z),G=Qn(z),Y()}catch(C){throw W(),C}let te=()=>{N||(z.quality.drawScale=h.get("quality.temporal")?h.get("quality.drawScale"):null,g(),F(!0),m())};h.on("quality.temporal",te),h.on("quality.drawScale",te),h.on("quality.still",C=>N||(z.quality.still=C)),h.onAny(C=>{C.startsWith("birds.")||C.startsWith("tools.")&&C!=="tools.quality"||(z.invalidate(),C.startsWith("cam.")||z.lookEpoch++,(C.startsWith("light.sun")||C.startsWith("sky.")||C==="light.ambient")&&(z.envDirty=!0))});let ke={0:"off",2:"2x",4:"4x"};function He(C,U){if(!So[C])return!1;U&&U.samples!==void 0&&(r=U.samples),l=C,Object.assign(z.quality,So[C]),i(),z.showQuality("quality.pixelRatio",z.quality.pixelRatio),z.showQuality("quality.msaa",ke[z.quality.msaa]||"off"),z.showQuality("quality.temporal",z.quality.drawScale!==null),z.showQuality("quality.still",!!z.quality.still),z.quality.drawScale!==null&&z.showQuality("quality.drawScale",z.quality.drawScale),g();for(let le of Zt)z.modules[le]?.setQuality?.(z.quality);return F(!0),!0}let de=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Me=new Oe.Matrix4,Se=-1,Ne=-1,je=0,Ee=0,Le={calls:0,triangles:0};function ve(C,U,le=!1){z.time=U,f.uTime.value=U,V(),k.updateMatrixWorld();let Ve=!de.equals(k.matrixWorld)||!Me.equals(k.projectionMatrix),Be=Se===z.accumEpoch&&!Ve,Ue=Math.abs(U-je)>.5?0:Ne!==z.lookEpoch?3:void 0;Ne=z.lookEpoch,f.uMoved.value.set(je,z.size.width),je=U,de.copy(k.matrixWorld),Me.copy(k.projectionMatrix),Se=z.accumEpoch,z.skipMirror=Be&&(z.frame&1)===1&&!P.active,t.info.reset(),z.mirrorNeed.update(k,f.uGroundScale.value===1&&(!h.has("terrain.treeLine")||h.get("terrain.treeLine")===1)),P.update(k);for(let Mt of Zt)z.modules[Mt]?.update?.(C,U);for(let Mt of Zt)z.modules[Mt]?.prerender?.(z);z.culler.run(k);let at=G.before(k,p.temporal,!Ve&&Ue===void 0);p.render(y,k,{grainSeed:z.frame%97,bloom:z.quality.bloom,keepBloom:Be&&(z.frame&1)===0,moved:Ve,restart:Ue,gathering:f.uGather,rotors:z.modules.windmills?.rotors,output:D,hold:le}),at&&at(),Le.calls=t.info.render.calls,Le.triangles=t.info.render.triangles,z.frame++,z.accumFrame++}try{if(m(),await Promise.all(S),_||a())throw new Error("Kinderdijk scene: the build was called off");g(),await oe(),n(Zt.length+1,ee);for(let C=0;C<A.length;C++)await q(),A[C].image&&t.initTexture(A[C]),n(Zt.length+1+(C+1)/A.length,ee);await q(),ve(0,0),n(ee,ee),m()}catch(C){throw W(),C}let ie=()=>{let C=f.uSunDir.value,U=C.clone().transformDirection(k.matrixWorldInverse);return{sunDir:[C.x,C.y,C.z],sunView:[U.x,U.y,U.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:h.has("light.glare")?h.get("light.glare"):At.glare}};V(),k.updateMatrixWorld();let Re=ie(),We={fov:io.fovY,matrixWorld:k.matrixWorld.clone()},Ze=new Oe.Matrix4;return{ctx:z,params:h,get quality(){return l},setQuality(C){if(_)return!1;let U=He(C);return m(),U},resize(C,U,le,Ve,Be){_||!(C>0&&U>0)||(b.cssW=C,b.cssH=U,b.dpr=le||1,b.most=Ve>0?Ve:1/0,b.out=E(Be),g(),F(!1),m())},setShare(C){C=Math.round(Math.min(1,Math.max(.5,C))*100)/100,C!==b.share&&(b.share=C,p.setShare(C))},get share(){return b.share},setFlock(C){P.setTexture(C)},world(C){if(_)return;let U=Math.min(.1,Math.max(0,C||0));Ee+=U,g(),ve(U,Ee,!0),m()},veil(){if(_||!p.held)return null;g();let C=p.veil();return m(),C},finish(C){_||!p.held||(g(),t.info.reset(),p.finish(C||null),Le.calls+=t.info.render.calls,Le.triangles+=t.info.render.triangles,m())},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return z.size.width},get height(){return z.size.height}},depth:{get texture(){let C=p.sceneTarget&&p.sceneTarget.depthTexture;return C||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:io.near,far:io.far},get light(){return{...ie(),was:Re}},get solids(){return z.modules.windmills?z.modules.windmills.solids():[]},adopt(C){_||(T&&T!==C&&y.remove(T),T=C||null,T&&y.add(T))},get built(){return{camera:We.matrixWorld.elements.slice()}},get lens(){let C=1/Math.tan(B(We.fov)*kt/2);return{x:C/k.aspect,y:C}},get cameraMoved(){k.updateMatrixWorld();let C=Math.tan(We.fov*kt/2)/Math.tan(h.get("cam.fov")*kt/2);Ze.copy(k.matrixWorldInverse).multiply(We.matrixWorld);let U=Math.abs(C-1)<1e-6;for(let le=0;U&&le<16;le++)U=Math.abs(Ze.elements[le]-(le%5===0?1:0))<1e-6;return U?null:{view:Ze.elements.slice(),zoom:C}},frame(C){if(_)return;let U=Math.min(.1,Math.max(0,C||0));Ee+=U,g(),ve(U,Ee),m()},output:{get texture(){return D.texture},get width(){return D.width},get height(){return D.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-h.get("light.glare")*2.3},get exposure(){return h.get("light.exposure")}},get grade(){return{exposure:h.get("light.exposure"),contrast:h.get("light.contrast"),saturation:h.get("light.saturation")}},setting(C,U){return U!==void 0&&h.set(C,U),h.get(C)},panel(C){if(_||!C)return null;if(!s){if(!document.getElementById("kd-panel-css")){let U=document.createElement("style");U.id="kd-panel-css",U.textContent=Fn,document.head.appendChild(U)}C.classList.add("kd-root"),d=C,s=Ln(C,h,{open:!1})}return s},stats(){return{time:Ee,calls:Le.calls,triangles:Le.triangles,size:{...z.size},quality:l,share:b.share,programs:t.info.programs?.length??0}},speedSteps(){if(_)return[];let C=z.modules,U=()=>{z.lookEpoch++,z.invalidate()},le=qe=>!qe||!qe.visible?null:(qe.visible=!1,()=>qe.visible=!0),Ve=(qe,Qe)=>{if(!qe||!qe[Qe])return null;let Lt=qe[Qe];return qe[Qe]=()=>{},()=>qe[Qe]=Lt},Be=(qe,Qe)=>{let Lt=z.quality[qe];return Lt===Qe?null:(z.quality[qe]=Qe,()=>z.quality[qe]=Lt)},Ue=(...qe)=>qe.some(Boolean)?()=>qe.forEach(Qe=>Qe&&Qe()):null,at=qe=>qe?(g(),F(!0),m(),()=>{qe(),g(),F(!0),m()}):null,Mt=qe=>()=>z.quality.drawScale===null||b.share!==1?null:(p.setShare(qe),()=>p.setShare(b.share)),ut=un[un.indexOf(l)-1];return[["without plants",()=>le(C.vegetation?.group)],["every plant whole",()=>C.vegetation?.useLevels?.(!1)?()=>C.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${ut})`,()=>ut&&C.vegetation?.tryLevels?C.vegetation.tryLevels(So[ut].lod):null],["without mills",()=>le(C.windmills?.group)],["without ground",()=>le(C.terrain?.ground)],["without water",()=>Ue(le(C.water?.mesh),Ve(C.water,"prerender"))],["water mirror image held",()=>Ve(C.water,"prerender")],["still parts drawn every frame",()=>Be("still",!1)],["clouds held",()=>Ve(C.sky,"prerender")],["clouds worked out every second frame",()=>(z.quality.cloudEvery||1)===1?Be("cloudEvery",2):null],["without glare",()=>Be("bloom",!1)],["scene without edge smoothing",()=>at(z.quality.msaa?Be("msaa",0):null)],["scene drawn at 70% size",Mt(.7)],["scene drawn at 50% size",Mt(.5)]].map(([qe,Qe])=>({name:qe,apply(){let Lt=Qe();return Lt?(U(),()=>{Lt(),U()}):null}}))},dispose:W}}function B0(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),l=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:l(Bt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:l(Bt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:l(Bt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:l(Bt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Bt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*kt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Bt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*kt)});let r=()=>Mn(o,Bt.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Bt.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Bt.haze,show:c=>Sn(Bt.hazeDensity*c),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Bt.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)}),r();let i=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...Co(t.get("light.sunDirection"),c));let f=t.get("light.sunColor");o.uSunColor.value.setRGB(f[0],f[1],f[2]).multiplyScalar(t.get("light.sunIntensity"));let h=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=h*h*(3-2*h)*t.get("light.sunIntensity")*3,n.color.setRGB(f[0],f[1],f[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:ya.elevationDeg,onChange:i}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:ya.azimuthDeg,onChange:i}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:l(ya.color),onChange:i}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:ya.intensity,onChange:i}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let s=()=>{let c=t.get("light.fillColor"),f=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=f*Math.PI,o.uFillLight.value.setRGB(c[0]*f,c[1]*f,c[2]*f)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:rr.fill,onChange:s}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:l(rr.fillColor),onChange:s}),s(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:At.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:At.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:At.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:At.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:At.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:At.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:At.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:At.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:At.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:At.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:At.grainColor}),i();let d=Math.atan2(xa.dir[0],xa.dir[1])/kt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:xa.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(d),onChange:c=>o.uWindDir.value.set(Math.sin(c*kt),Math.cos(c*kt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:xa.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Dt.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Dt.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Dt.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Dt.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Dt.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Dt.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return yr(G0);})();
