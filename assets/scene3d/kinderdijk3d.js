var KinderdijkScene=(()=>{var pr=Object.create;var Zo=Object.defineProperty;var mr=Object.getOwnPropertyDescriptor;var gr=Object.getOwnPropertyNames;var vr=Object.getPrototypeOf,wr=Object.prototype.hasOwnProperty;var yr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},ro=(e,t)=>{for(var o in t)Zo(e,o,{get:t[o],enumerable:!0})},vn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of gr(t))!wr.call(e,a)&&a!==o&&Zo(e,a,{get:()=>t[a],enumerable:!(n=mr(t,a))||n.enumerable});return e};var eo=(e,t,o)=>(o=e!=null?pr(vr(e)):{},vn(t||!e||!e.__esModule?Zo(o,"default",{value:e,enumerable:!0}):o,e)),xr=e=>vn(Zo({},"__esModule",{value:!0}),e);var Wt=yr((Vl,wn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");wn.exports=THREE});var Hl={};ro(Hl,{QUALITY_NAMES:()=>hn,REVISION:()=>Pl,create:()=>Bl,pictureScale:()=>lr,preload:()=>_l});var qe=eo(Wt());var Qo={};ro(Qo,{ATMOSPHERE:()=>Gt,CAMERA:()=>io,FRAME:()=>br,LANDMARKS:()=>Cr,LAYOUT:()=>Pt,LEVELS:()=>Ot,LIGHT:()=>Sr,MILLS:()=>Mr,MILL_HUB_OFFSET:()=>Ta,MILL_SHAFT_TILT_DEG:()=>yn,POST:()=>Tr,QUALITY:()=>zr,SEED:()=>za,SUN:()=>mo,WIND:()=>to,cameraForward:()=>kr,millFrame:()=>Rr,sunDirection:()=>Ro});var br={width:2752,height:1536,aspect:1.7916666666666667},io={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function kr(e=io.yawDeg,t=io.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var mo={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Ro(e=mo.azimuthDeg,t=mo.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var to={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Ot={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Pt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},yn=13,Ta=3.6,Mr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Gt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},Sr={fill:.18,fillColor:[.8,.9,1]},Tr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},zr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:1.5},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:1.5},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1.5},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},za=20261222,Cr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Rr(e){let t=e.yawDeg*Math.PI/180,o=yn*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*Ta,e.ground+e.hub,e.z+n[2]*Ta]}}var ft=eo(Wt());var xn=Math.PI/180;function Mn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new ft.Vector2(0,1)},uWindDir:{value:new ft.Vector2(to.dir[0],to.dir[1])},uWindSpeed:{value:to.speed},uWindGust:{value:new ft.Vector3(to.gust,to.gustScale,to.gustSpeed)},uSunDir:{value:new ft.Vector3(...Ro())},uSunColor:{value:new ft.Color(...mo.color).multiplyScalar(mo.intensity)},uAmbient:{value:1},uFillLight:{value:new ft.Color(0,0,0)},uSkyZenith:{value:new ft.Color(...Gt.zenith)},uSkyMid:{value:new ft.Color(...Gt.mid)},uSkyHorizon:{value:new ft.Color(...Gt.horizon)},uGlowColor:{value:new ft.Color(...Gt.glow)},uGlowShape:{value:new ft.Vector2(Gt.glowWidthDeg*xn,Math.sin(Gt.glowHeightDeg*xn))},uHaze:{value:new ft.Vector2(Gt.hazeDensity,Gt.hazeHeight)},uHazeTint:{value:new ft.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function Sn(e,t,o,n){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-n)*o}function Tn(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Er=`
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
`,Dr=`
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
`,bn=!1;function zn(e){bn||(bn=!0,ft.ShaderChunk.kd_shared_pars=Er,ft.ShaderChunk.kd_wind=Dr,ft.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,ft.ShaderChunk.kd_haze=Ar)}function ta(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,l){o&&o.call(this,a,l),Object.assign(a.uniforms,Cn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function Cn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function Rn(e,t){Object.assign(e.uniforms,Cn(t.uniforms,e.uniforms))}function Jo(e){return e-Math.floor(e)}function ea(e,t){let o=Jo(e*.1031),n=Jo(t*.1031),a=Jo(e*.1031),l=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=l,n+=l,a+=l,Jo((o+n)*a)}function kn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,l=t-n,r=a*a*(3-2*a),i=l*l*(3-2*l),s=ea(o,n),d=ea(o+1,n),c=ea(o,n+1),f=ea(o+1,n+1);return s+(d-s)*r+(c-s)*i+(s-d-c+f)*r*i}function En(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,l=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*l)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*l)/a.uWindGust.value.y,s=kn(r,i)*.65+kn(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function Dn(e=""){let t=za>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,l)=>a+(l-a)*n(),n.int=(a,l)=>Math.floor(n.range(a,l+1)),n.gauss=()=>{let a=0,l=0;for(;a===0;)a=n();for(;l===0;)l=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*l)},n.pick=a=>a[Math.floor(n()*a.length)],n}var Eo=["Birds","Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function An(){let e=new Map,t=new Map,o=new Set;function n(m){if(e.has(m.id))throw new Error(`Parameter defined twice: ${m.id}`);if(!Eo.includes(m.tab))throw new Error(`Unknown tab "${m.tab}" for ${m.id}`);let x={type:"range",...m};return x.default=Ca(m.default!==void 0?m.default:x.value),e.set(x.id,x),x.onChange&&i(x.id,x.onChange),x}function a(m){let x=e.get(m);if(!x)throw new Error(`Unknown parameter: ${m}`);return x.value}function l(m,x,S={}){let F=e.get(m);if(!F)return!1;if(F.type==="range"){if(x=Number(x),!Number.isFinite(x))return!1;S.unclamped||(x=Math.min(F.max,Math.max(F.min,x)))}return F.value=x,S.silent||r(m,x),!0}function r(m,x){let S=t.get(m);if(S)for(let F of S)F(x,m);for(let F of o)F(m,x)}function i(m,x){return t.has(m)||t.set(m,new Set),t.get(m).add(x),()=>t.get(m).delete(x)}function s(m){return o.add(m),()=>o.delete(m)}function d(m){let x=e.get(m);x&&x.type==="button"&&r(m,!0)}function c(m){for(let x of e.values())m&&x.tab!==m||x.type==="button"||x.type==="readout"||x.noReset||l(x.id,Ca(x.default))}function f(m=!1){let x={};for(let S of e.values())S.type==="button"||S.type==="readout"||S.noExport||m&&JSON.stringify(S.value)===JSON.stringify(S.default)||(x[S.id]=S.value);return x}function h(m){for(let x in m)e.has(x)&&l(x,m[x])}function y(m){let x=[...e.values()].filter(S=>!m||S.tab===m);return m?x.sort((S,F)=>(S.order||0)-(F.order||0)):x}function g(m,x){let S=e.get(m);S&&(S.default=Ca(x))}return{define:n,get:a,set:l,on:i,onAny:s,press:d,reset:c,exportValues:f,importValues:h,list:y,setDefault:g,has:m=>e.has(m)}}function Ca(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Ln="kinderdijk.panel.v1";function Lr(){try{return JSON.parse(localStorage.getItem(Ln))||{}}catch{return{}}}function Fr(e){try{localStorage.setItem(Ln,JSON.stringify(e))}catch{}}function je(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Pr(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function oa(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function _r(e,t=[0,0,0]){let o=Math.max(e[0],e[1],e[2]),n=o-Math.min(e[0],e[1],e[2]);if(o<=0)return[t[0],t[1],0];if(n<=1e-9)return[t[0],0,o];let a=o===e[0]?(e[1]-e[2])/n%6:o===e[1]?(e[2]-e[0])/n+2:(e[0]-e[1])/n+4;return a*=60,[a<0?a+360:a,n/o,o]}function aa(e,t,o){let n=a=>{let l=(a+e/60)%6;return o*(1-t*Math.max(0,Math.min(l,4-l,1)))};return[n(5),n(3),n(1)]}function Fn(e,t,o={}){let n=Lr(),a=o.open??!1,l=Eo.includes(n.tab)?n.tab:Eo[0],r=new Map,i=je("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[je("span",{class:"kd-toggle-dot"}),je("span",{text:"Debug"})]),s=je("div",{class:"kd-tabs",role:"tablist"}),d=je("div",{class:"kd-body",role:"tabpanel"}),c=je("span",{class:"kd-status","aria-live":"polite"}),f=je("button",{type:"button",class:"kd-btn",text:"Reset tab"}),h=je("button",{type:"button",class:"kd-btn",text:"Reset all"}),y=je("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),g=je("div",{class:"kd-footer"},[f,h,y,c]),m=je("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});m.hidden=!0;let x=je("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,d,m,g]);x.hidden=!0,e.append(i,x);let S=new Map;for(let p of Eo){let k=je("button",{type:"button",class:"kd-tab",role:"tab",text:p});k.addEventListener("click",()=>b(p)),S.set(p,k),s.append(k)}function F(p){a=p,x.hidden=!a,i.setAttribute("aria-expanded",String(a)),i.classList.toggle("is-open",a),a&&(v(),S.get(l).scrollIntoView({block:"nearest",inline:"center"}))}i.addEventListener("click",()=>F(!a));function b(p){l=p,n.tab=p,Fr(n),v(),S.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function v(){for(let[M,E]of S)E.classList.toggle("is-active",M===l),E.setAttribute("aria-selected",String(M===l));r.clear(),d.textContent="",m.hidden=!0;let p=t.list(l).filter(M=>!M.hidden);if(!p.length){d.append(je("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let k=null;for(let M of p)M.group&&M.group!==k&&(k=M.group,d.append(je("h3",{class:"kd-group",text:k}))),d.append(w(M)),M.note&&d.append(je("p",{class:"kd-note",text:M.note}))}function w(p){let k=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let D=je("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return D.addEventListener("click",()=>t.press(p.id)),je("div",{class:"kd-row kd-row-button"},[D])}let M=je("label",{class:"kd-label",for:k,text:p.label});if(p.type==="readout"){let D=je("output",{class:"kd-readout",id:k});return r.set(p.id,()=>D.textContent=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[M,D])}if(p.type==="toggle"){let D=je("input",{type:"checkbox",id:k,class:"kd-check"});return D.addEventListener("change",()=>t.set(p.id,D.checked)),r.set(p.id,()=>D.checked=!!t.get(p.id)),r.get(p.id)(),je("div",{class:"kd-row kd-row-toggle"},[M,D])}if(p.type==="select"){let D=je("select",{id:k,class:"kd-select"});for(let L of p.options){let G=typeof L=="object"?L.value:L,T=typeof L=="object"?L.label:L;D.append(je("option",{value:G,text:T}))}return D.addEventListener("change",()=>t.set(p.id,D.value)),r.set(p.id,()=>D.value=String(t.get(p.id))),r.get(p.id)(),je("div",{class:"kd-row"},[M,D])}if(p.type==="color"){let D=p.scale??1,L=je("span",{class:"kd-color-chip"}),G=je("button",{type:"button",id:k,class:"kd-color","aria-expanded":"false","aria-controls":`${k}-hsb`},[L]),T=je("div",{class:"kd-hsb",id:`${k}-hsb`});T.hidden=!0;let A=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],N=[0,0,0],P=!1,B=()=>t.get(p.id).map(_=>Math.min(1,Math.max(0,_/D)));return A.forEach((_,V)=>{let O=`${k}-${_.name.toLowerCase()}`;_.input=je("input",{type:"range",id:O,class:"kd-range",min:0,max:_.max,step:_.step}),_.out=je("output",{class:"kd-value",for:O}),_.input.addEventListener("input",()=>{N[V]=parseFloat(_.input.value),P=!0,t.set(p.id,aa(...N).map(K=>K*D)),P=!1}),T.append(je("label",{class:"kd-label",for:O,text:_.name}),_.input,_.out)}),G.addEventListener("click",()=>{T.hidden=!T.hidden,G.setAttribute("aria-expanded",String(!T.hidden))}),r.set(p.id,()=>{let _=B();L.style.background=oa(_),P||(N=_r(_,N));let[V,O,K]=N;A.forEach((X,ee)=>{P||(X.input.value=N[ee]),X.out.textContent=ee===0?`${Math.round(V)}${X.unit}`:`${Math.round(N[ee]*100)}${X.unit}`}),A[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),A[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${oa(aa(V,0,K))}, ${oa(aa(V,1,K))})`),A[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${oa(aa(V,O,1))})`)}),r.get(p.id)(),je("div",{class:"kd-row kd-row-color"},[M,G,T])}let E=p.curve||0,z=je("input",{type:"range",id:k,class:"kd-range",...E?{min:0,max:1,step:.002}:{min:p.min,max:p.max,step:p.step??.01}}),W=je("output",{class:"kd-value",for:k}),H=p.step??.01;return z.addEventListener("input",()=>{let D=parseFloat(z.value);t.set(p.id,E?Math.round((p.min+(p.max-p.min)*D**E)/H)*H:D)}),r.set(p.id,()=>{let D=t.get(p.id);(!E||document.activeElement!==z)&&(z.value=E?((D-p.min)/(p.max-p.min))**(1/E):D),W.textContent=p.show?p.show(D):Pr(D,H)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),je("div",{class:"kd-row kd-row-range"},[M,z,W])}t.onAny(p=>{let k=r.get(p);k&&k()});function R(p){c.textContent=p,clearTimeout(R.t),R.t=setTimeout(()=>c.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(l),R(`${l} reset`)}),h.addEventListener("click",()=>{t.reset(),R("All reset")}),y.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),R("Copied")}catch{m.hidden=!1,m.value=p,m.focus(),m.select(),R("Select and copy")}}),F(a),{setOpen:F,selectTab:b,refresh:v,get isOpen(){return a},get activeTab(){return l},setVisible(p){e.style.display=p?"":"none"}}}var Pn=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var ot=eo(Wt());var nt=eo(Wt()),Bn=16;function _n(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var Gr=Array.from({length:Bn},(e,t)=>[_n(t+1,2)-.5,_n(t+1,3)-.5]),Hr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Nr=`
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
}`;function Gn(e){let t=new nt.ShaderMaterial({vertexShader:Hr,fragmentShader:Nr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new nt.Vector3},uHub:{value:Array.from({length:5},()=>new nt.Vector2)},uTurn:{value:Array.from({length:5},()=>new nt.Vector4)},uFull:{value:new nt.Vector2(1,1)},uSmall:{value:new nt.Vector2(1,1)},uShift:{value:new nt.Vector2},uTake:{value:new nt.Vector4(.2,1,0,1.25)},uUnproject:{value:new nt.Matrix4},uPastVP:{value:new nt.Matrix4},uEye:{value:new nt.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new nt.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,l=0,r=0,i=new nt.Matrix4,s=new nt.Matrix4,d=[];function c(f){let{x:h,y}=o.uFull.value;f.forEach((g,m)=>{if(m>=o.uHub.value.length)return;let x=g.rotation.z,S=Math.atan2(Math.sin((d[m]??x)-x),Math.cos((d[m]??x)-x));d[m]=x;let F=s.multiplyMatrices(i,g.parent.matrixWorld).elements,b=(_,V)=>{let O=F[3]*_+F[7]*V+F[15];return[((F[0]*_+F[4]*V+F[12])/O*.5+.5)*h,((F[1]*_+F[5]*V+F[13])/O*.5+.5)*y]},v=b(0,0),w=b(1,0),R=b(0,1),p=w[0]-v[0],k=R[0]-v[0],M=w[1]-v[1],E=R[1]-v[1],z=p*E-k*M||1e-9,W=Math.cos(S)-1,H=Math.sin(S),D=E/z,L=-k/z,G=-M/z,T=p/z,A=W*D-H*G,N=W*L-H*T,P=H*D+W*G,B=H*L+W*T;o.uHub.value[m].set(v[0],v[1]),o.uTurn.value[m].set(p*A+k*P,p*N+k*B,M*A+E*P,M*N+E*B)})}return{material:t,uniforms:o,setSize(f,h){this.release();let y={type:nt.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:nt.LinearFilter,magFilter:nt.LinearFilter,generateMipmaps:!1};n=[new nt.WebGLRenderTarget(f,h,y),new nt.WebGLRenderTarget(f,h,y)],o.uFull.value.set(f,h)},restart(f=0){l=Math.min(l,f)},shift(f,h,y){let g=Gr[r%Bn];r++,o.uShift.value.set(g[0],g[1]),o.uSmall.value.set(h,y);let m=f.projectionMatrix.elements;return m[8]-=2*g[0]/h,m[9]-=2*g[1]/y,o.uShift.value},gather(f,h,y,g,m,x=null){return o.tNow.value=f,o.tDepth.value=x,o.uSky.value=x?1:0,o.uRange.value.set(y.near,y.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(l+1)>.06?1/(l+1):0,o.uTake.value.z=g&&l>0?1:0,i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),c(m),o.tBefore.value=h,o.uShiftBefore.value.z=g||l===0||!h?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(y.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,l++,n[a].texture},release(){for(let f of n)f.dispose();n=[],l=0},dispose(){this.release(),t.dispose()}}}var Ir=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Vr=`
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
}`,Wr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Or=`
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
}`,qr=`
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
}`;function Hn(e,t,o={}){let n=new ot.Mesh(new ot.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new ot.Scene;a.add(n);let l=new ot.OrthographicCamera(-1,1,1,-1,0,1),r=(T,A)=>new ot.ShaderMaterial({vertexShader:Ir,fragmentShader:T,uniforms:A,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Vr,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(Wr,{tSrc:{value:null},uTexel:{value:new ot.Vector2}}),d=r(Or,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ot.Vector2}}),c=r(qr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new ot.Vector2(1,1)}}),f=null,h=null,y=null,g=[],m=[],x={w:0,h:0,msaa:-1,scale:1},S=null,F={w:0,h:0},b=null,v=5,w={value:.6};function R(T,A,N,P=null){if(y=null,x.w===T&&x.h===A&&x.msaa===N&&x.scale===P)return;x={w:T,h:A,msaa:N,scale:P},L(),F={w:Math.max(2,Math.round(T*(P??1))),h:Math.max(2,Math.round(A*(P??1)))},P!==null&&(b=Gn(k),b.setSize(T,A)),f=new ot.WebGLRenderTarget(F.w,F.h,{type:ot.HalfFloatType,samples:N,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&b?new ot.DepthTexture(F.w,F.h):null}),f.texture.minFilter=ot.LinearFilter,f.texture.magFilter=ot.LinearFilter,h=b?f.clone():null,S=null;let B=Math.max(2,Math.floor(T/2)),_=Math.max(2,Math.floor(A/2));for(let V=0;V<v;V++){let O={type:ot.HalfFloatType,depthBuffer:!1,minFilter:ot.LinearFilter,magFilter:ot.LinearFilter};g.push(new ot.WebGLRenderTarget(B,_,O)),V<v-1&&m.push(new ot.WebGLRenderTarget(B,_,O)),B=Math.max(2,Math.floor(B/2)),_=Math.max(2,Math.floor(_/2))}c.uniforms.uResolution.value.set(T,A)}function p(T){if(b){F.w=Math.max(2,Math.round(f.width*T)),F.h=Math.max(2,Math.round(f.height*T));for(let A of[f,h])A.viewport.set(0,0,F.w,F.h),A.scissor.set(0,0,F.w,F.h),A.scissorTest=T<1;S=null}}function k(T,A){n.material=T,e.setRenderTarget(A),e.render(a,l)}function M(T,A,N={}){let P=c.uniforms;P.uExposure.value=t.get("light.exposure"),P.uContrast.value=t.get("light.contrast"),P.uSaturation.value=t.get("light.saturation"),P.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,P.uVignette.value=t.get("light.vignette"),P.uGrain.value=t.get("light.grain"),P.uGrainColor.value=t.get("light.grainColor"),P.uSeed.value=N.grainSeed??0;let B=t.get("light.glare"),_=N.bloom!==!1&&(t.get("light.bloom")>0||B>0);P.uGlare.value=_?B:0,P.uHalo.value=_?1:0,P.uSoft.value=t.get("light.softness")*x.w/2752,P.uSharp.value=b?w.value:0,P.uSmooth.value=t.get("light.smoothing")*x.w/2752,b&&N.restart!==void 0&&b.restart(N.restart),b&&([f,h]=[h,f],b.shift(A,F.w,F.h),N.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(T,A);let V=f.texture;if(b&&(A.updateProjectionMatrix(),N.gathering.value=0,V=b.gather(f.texture,S,A,N.moved,N.rotors||[],f.depthTexture),S=f.texture),N.hold){E={picture:V,opts:N,bloomOn:_,glare:B},e.setRenderTarget(null);return}D(V,N,_,B,b&&f.depthTexture?1:0,0)}let E=null;function z(T){if(!E)return!1;let A=E;return E=null,D(T||A.picture,A.opts,A.bloomOn,A.glare,T?0:b&&f.depthTexture?1:0,T?1:0,A.picture,A.veil),!0}function W(T,A,N,P){if(N&&A.keepBloom&&y)return y;if(N){i.uniforms.tSrc.value=T,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=P,k(i,g[0]);for(let _=1;_<v;_++)s.uniforms.tSrc.value=g[_-1].texture,s.uniforms.uTexel.value.set(.5/g[_-1].width,.5/g[_-1].height),k(s,g[_]);let B=g[v-1];for(let _=v-2;_>=0;_--)d.uniforms.tSrc.value=B.texture,d.uniforms.tAdd.value=g[_].texture,d.uniforms.uTexel.value.set(1/B.width,1/B.height),k(d,m[_]),B=m[_];return y=B.texture,y}return y=null,g[0].texture}function H(){return E?(E.veil||(E.veil=W(E.picture,E.opts,E.bloomOn,E.glare)),e.setRenderTarget(null),E.bloomOn?{texture:E.veil,keep:1-E.glare*2.3}:null):null}function D(T,A,N,P,B,_,V=T,O=null){let K=c.uniforms;K.tBloom.value=O||W(V,A,N,P),K.tScene.value=T,K.uSky.value=B,K.uHost.value=_,k(c,A.output??null),e.setRenderTarget(null)}function L(){for(let T of[f,h])T&&(T.depthTexture&&T.depthTexture.dispose(),T.dispose());h=null,b&&b.dispose(),b=null;for(let T of g)T.dispose();for(let T of m)T.dispose();g=[],m=[]}return{sharp:w,passes:()=>[{root:a,camera:l,mesh:n,materials:[i,s,d,c,...b?[b.material]:[]]}],setSize:R,setShare:p,render:M,finish:z,veil:H,get held(){return E},dispose:L,get temporal(){return b},get small(){return F},get sceneTarget(){return f},get bloomTexture(){return y}}}var Ra=[.4,.52,1.75],Ur=8,Nn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Ea(e,t,o,n){let a=Ra.length,l=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let d=a;r[2]>=Ur&&r[1]-r[0]<Math.PI&&(r[0]>0?d=a+Ra.filter(c=>r[0]>=c).length:r[1]<0&&(d=a-Ra.filter(c=>-r[1]>=c).length)),l[d].push(s)}for(let s of[-1,1])for(let d=a;d>=1;d--){let c=a+s*d;if(l[c].length&&l[c].length*o<n){for(let f of l[c])l[c-s].push(f);l[c]=[]}}let i=[a];for(let s=1;s<=a;s++)i.push(a-s,a+s);return i.filter(s=>l[s].length).map(s=>Uint32Array.from(l[s]).sort())}var na=(e,t,o)=>[Nn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Da(e,t,o,n){let a=0,l=0;if(t((S,F)=>{let b=Math.hypot(S-e.x,F-e.z)||1;a+=(S-e.x)/b,l+=(F-e.z)/b}),Math.hypot(a,l)<1e-6)return null;let r=Math.atan2(a,l),i=1/0,s=-1/0,d=1/0,c=0,f=!1;if(t((S,F,b=0)=>{let v=Math.hypot(S-e.x,F-e.z);if(v<=b*1.05+.5){f=!0;return}let w=Nn(Math.atan2(S-e.x,F-e.z)-r),R=Math.asin(b/v);i=Math.min(i,w-R),s=Math.max(s,w+R),d=Math.min(d,v-b),c=Math.max(c,v+b)}),f||!(s-i<2))return null;let h=(s-i)/2,y=r+(i+s)/2,g=c/Math.cos(h),m=new Float32Array(24),x=0;for(let[S,F]of[[d,y-h],[d,y+h],[g,y-h],[g,y+h]])for(let b of[o,n])m[x++]=e.x+Math.sin(F)*S,m[x++]=b,m[x++]=e.z+Math.cos(F)*S;return m}function In(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),l=(r,i)=>{r.frustumCulled=!1;let s={mesh:r,block:i,inside:!0};return t.push(s),s};return{pieces:t,add:l,addSet(r,i){r.frustumCulled=!1;let s=i.map(d=>l(d.mesh,d.block));return o.push({whole:r,members:s}),s},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let d=i[s*4],c=i[s*4+1],f=i[s*4+2],h=i[s*4+3];a[s]=h+d,a[4+s]=h-d,a[8+s]=h+c,a[12+s]=h-c,a[16+s]=h+f}for(let s of t){let d=s.block,c=!0;if(d)for(let f=0;f<20&&c;f+=4){let h=!1;for(let y=0;y<24&&!h;y+=3)h=a[f]*d[y]+a[f+1]*d[y+1]+a[f+2]*d[y+2]+a[f+3]>0;c=h}s.inside=c,s.mesh.visible=c&&s.mesh.userData.on!==!1}for(let{whole:s,members:d}of o){let c=d.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=c&&s.userData.on!==!1,c)for(let f of d)f.mesh.visible=!1}}}}function Do(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Vn(e,t,o,n,{grow:a=r=>r,reach:l=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,s=(i?i.length:r.count)/3,d=h=>i?i[h]:h;return Ea(s,(h,y)=>{y[0]=1/0,y[1]=-1/0,y[2]=1/0;for(let g=0;g<3;g++){let m=d(h*3+g),[x,S]=na(o,r.getX(m),r.getZ(m));y[0]=Math.min(y[0],x-l/Math.max(S,1)),y[1]=Math.max(y[1],x+l/Math.max(S,1)),y[2]=Math.min(y[2],S-l)}},1,n).map(h=>{let y=new e.BufferGeometry;for(let v in t.attributes)y.setAttribute(v,t.attributes[v]);let g=new Uint32Array(h.length*3);for(let v=0;v<h.length;v++)for(let w=0;w<3;w++)g[v*3+w]=d(h[v]*3+w);y.setIndex(new e.BufferAttribute(g,1));let m=1/0,x=-1/0,S=new e.Box3,F=new e.Vector3;for(let v=0;v<g.length;v++)S.expandByPoint(F.fromBufferAttribute(r,g[v])),m=Math.min(m,F.y,a(F.y)),x=Math.max(x,F.y,a(F.y));y.boundingSphere=S.getBoundingSphere(new e.Sphere);let b=Da(o,v=>{for(let w=0;w<g.length;w++)v(r.getX(g[w]),r.getZ(g[w]),l)},m-l,x+l);return{geometry:y,block:b}})}function Wn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,l=(a?a.length:n.count)/3,r=s=>a?a[s]:s,i=[[],[]];for(let s=0;s<l;s++){let d=r(s*3),c=r(s*3+1),f=r(s*3+2),h=o(n.getX(d),n.getY(d),n.getZ(d),n.getX(c),n.getY(c),n.getZ(c),n.getX(f),n.getY(f),n.getZ(f));i[h?0:1].push(d,c,f)}return i.map(s=>{if(!s.length)return null;let d=new e.BufferGeometry;for(let c in t.attributes)d.setAttribute(c,t.attributes[c]);return d.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),d})}function On(e){return e-Math.floor(e)}function sa(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),n=e+o;return On((n+(t+o))*n)}var ra=e=>On(e*.1031);function qn(){let e=NaN,t=NaN,o=0,n=0,a=0,l=0;return(r,i)=>{let s=Math.floor(r),d=Math.floor(i);if(s!==e||d!==t){let g=ra(s),m=ra(s+1),x=ra(d),S=ra(d+1);o=sa(g,x),n=sa(m,x),a=sa(g,S),l=sa(m,S),e=s,t=d}let c=r-s,f=i-d,h=c*c*(3-2*c),y=f*f*(3-2*f);return o+(n-o)*h+(a-o)*y+(o-n-a+l)*h*y}}var Un=qn(),[Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,ni,si,ri,ii,li,ci,ui,hi,di,fi,pi,mi]=Array.from({length:24},qn);function Ne(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var ia=9e3,zt=(()=>{let e=Pt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-ia],e[e.length-1]=[-ia,e[e.length-1][1]],e.push([-ia,-ia]),Float64Array.from(e.flatMap(([t,o],n)=>{let[a,l]=e[(n||e.length)-1];return[a,l,t,o,t-a,o-l]}))})(),Ao=Array.from({length:zt.length/6},(e,t)=>t*6);function Kn(e,t,o){let n=zt[e+4],a=zt[e+5],l=t-zt[e],r=o-zt[e+1],i=Math.min(1,Math.max(0,(l*n+r*a)/(n*n+a*a))),s=l-n*i,d=r-a*i;return s*s+d*d}var vo=8,qt=128,Aa=new Array(qt*qt).fill(null);function gi(e,t){let o=(e-qt/2+.5)*vo,n=(t-qt/2+.5)*vo,a=vo*Math.SQRT1_2+.01,l=Ao.map(s=>Math.sqrt(Kn(s,o,n))),r=Math.min(...l)+2*a,i=vo/2+.01;return{near:Ao.filter((s,d)=>l[d]<=r),cross:Ao.filter(s=>Math.min(zt[s+1],zt[s+3])<=n+i&&Math.max(zt[s+1],zt[s+3])>=n-i)}}function jn(e,t){var d;let o=Math.floor(e/vo)+qt/2,n=Math.floor(t/vo)+qt/2,a=Ao,l=Ao;if(o>=0&&o<qt&&n>=0&&n<qt){let c=Aa[d=n*qt+o]||(Aa[d]=gi(o,n));a=c.near,l=c.cross}let r=1/0;for(let c=0;c<a.length;c++)r=Math.min(r,Kn(a[c],e,t));let i=!1;for(let c=0;c<l.length;c++){let f=l[c],h=zt[f+1],y=zt[f+3];h>t!=y>t&&e<zt[f+4]*(t-h)/(y-h)+zt[f]&&(i=!i)}let s=Math.sqrt(r);return i?s:-s}function Lo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ne(0,1.2,n)+(-Ot.waterBed-.3)*Ne(2.5,7.5,n))}function vi(e,t){return(Zr(e*.2+51,t*.2+23)-.5)*4.6+(Qr(e*.75+9,t*.75+64)-.5)*1.5+(Jr(e*2.6+19,t*2.6+37)-.5)*.45}function Fa(e,t){return $n(e,t,la(e,t))}function $n(e,t,o){let n=jn(e,t)+o*.4;return Math.abs(n)>12?n:n+vi(e,t)*(1-Ne(6,12,Math.abs(n)))}function la(e,t){let o=Ne(-9,-6,e)*(1-Ne(0,2,e));return(o>0?o*((ei(t*.075+2.6,13.4)-.5)*3.2+(ti(t*.21+40.2,5.1)-.5)*1.4):0)+(oi(e*.11+3.1,t*.11+7.7)-.5)*1.6+(ai(e*.42+31,t*.42+17)-.5)*.5}var go={z:NaN,near:0,far:0};function wi(e){if(e===go.z)return go;go.z=e;let t=Pt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ne(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=l=>t[o-1][l]+(t[o][l]-t[o-1][l])*n;return go.near=a(1)+(Kr(e*.17+4,21)-.5)*.5+(jr(e*.6,27)-.5)*.4+($r(e*1.7,29)-.5)*.25,go.far=a(2)+(Yr(e*.13+9,35)-.5)*.7+(Xr(e*.5,39)-.5)*.4,go}function yi(e,t){return ni(e*.42+3,t*.27)*.75+si(e*.95+11,t*.6+8)*.25}function xi(e,t,o,n){let a=Pt.dike,l=a.xWater+n*.35;if(e<=l)return Lo(e-l,Ot.dikeTop);if(e>=o)return Lo(o-e,Ot.dikeTop);let r=l+2.1+(ri(t*.11+17,44)-.5)*.9,i=Ot.dikeTop,s;e<r?s=i*Ne(l-.3,r,e)-.06*(1-Ne(l,l+.5,e)):e<=a.xCrestR?s=i:s=Math.max(i*(1-Ne(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ne(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ne(2.4,3.3,e)*(1-Ne(3.7,5.2,e))*(.05+.17*ii(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ne(.45,.8,li(e*1.1+31,t*.45+77))*Ne(o-1.6,o-.9,e)*(1-Ne(o-.6,o,e)));let d=(a.xCrestL+a.xCrestR)/2,c=(a.xCrestR-a.xCrestL)/2;s+=.14*Math.max(0,1-((e-d)/c)**2)*Ne(.8,1,s/i),s-=.18*(1-Ne(-1.5,.5,e))*Ne(.35,.8,s);let f=Yn(t),h=Math.abs(e-f.center)-f.half,y=(yi(e,t)-.5)*.32*(1-.6*Ne(3.5,5,e)),g=.05*Ne(0,.2,h)*(1-Ne(.35,.8,h));return s+=Ne(.2,.7,s)*(Ne(.2,1.1,h)*(y-.04)-g)-.03*ca(e,t),s}function Yn(e){return{center:Pt.path.xCenter-.18*Ne(24,42,-e)-.14*Ne(42,60,-e)-.25*Ne(75,145,-e),half:Pt.path.width*(.5-.09*Ne(24,40,-e))}}function La(e,t,o){return 1-Ne(.35*o,o,Math.abs(-e-t))}function ca(e,t){let o=Yn(t),n=e-o.center,a=(ci(e*.4+3,t*.21)-.5)*.16+(ui(e*1.9+7,t*.4)-.5)*.18+(hi(e*3.7+2,t*.8+31)-.5)*.16,l=1-Ne(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*La(t,16.5,2.6),.6*La(t,26,3),La(t,35,4)),i=Ne(38,46,-t)*Ne(.3,.55,di(t*.3+12,71))*.6,s=Math.max(r,i),d=1-Ne(.08,.26,Math.abs(n-.1)+a);return l*(1-d*s)*(1-Ne(140,165,-t))}function ua(e,t){let o=la(e,t),n=$n(e,t,o),a=Lo(n,Ot.leftBank);n>0&&n<3.5&&(a+=.36*Ne(.35,.85,fi(e*.7+81,t*.7+12))*Ne(0,.45,n)*(1-Ne(1.2,3.5,n))),a=Math.max(a,Lo(Math.min(t-Pt.basinSouthShoreZ,Pt.dike.xWater-e)+o*.6,Ot.leftBank));let{near:l,far:r}=wi(t),i=e-r,s=Lo(i,Ot.field,1.1+4.9*Ne(98,116,-t));i>0&&i<6&&(s+=(.03+.13*pi(t*.21+15,57))*Ne(0,.7,i)*(1-Ne(1.2,6,i))*Ne(-112,-96,t)),a=Math.max(a,s);let d=xi(e,t,l,o),c=d>a;return a=Math.max(a,d),a>.15&&!c&&(a+=(mi(e*.06+5,t*.06+9)-.5)*.12*Ne(.15,.4,a)),a}function Pa(e,t){if(ua(e,t)<=0)return"water";let n=Pt.dike;return e>n.xWater-1&&e<n.xDitch+1?ca(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Pt.ditchRight.xFar-1?"field":Fa(e,t)>0?"millLand":"southShore"}function Xn(e,t){return e>22||jn(e,t)>9.5}var ha=3,da={side:2.2,up:.5},bi=.05;function Zn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-da.up,o,o+da.up],l=new Map,r=[[0,0]];for(let d=0;d<8;d++)r.push([Math.cos(d*Math.PI/4)*ha,Math.sin(d*Math.PI/4)*ha],[Math.cos(d*Math.PI/4)*ha*.5,Math.sin(d*Math.PI/4)*ha*.5]);let i=(d,c)=>{let f=Math.round(d),h=Math.round(c),y=(f+32768)*65536+(h+32768),g=l.get(y);return g===void 0&&(g=!Xn(f,h)&&r.some(([m,x])=>e.groundHeight(f+m,h+x)<bi),l.set(y,g)),g},s={lean:!0,point(d,c,f){let h=Math.max(c,0);for(let y of a){let g=y/(y+h);if(i(t+(d-t)*g,n+(f-n)*g))return!0}return!1},update(d,c){let f=d.position;return s.lean=c&&Math.hypot(f.x-t,f.z-n)<=da.side&&Math.abs(f.y-o)<=da.up,s.lean}};return s}var vt=eo(Wt()),ki=1.5,Mi=2800,Qn=6,Fo=6,_a=3;function Jn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,l=null,r={w:0,h:0},i=0,s=0,d=!1,c=-1,f=new vt.PerspectiveCamera,h={tColor:{value:null},tDepth:{value:null},uFine:{value:new vt.Vector3},uShift:{value:null},uSmall:{value:null}},y=new vt.ShaderMaterial({name:"still parts",uniforms:h,vertexShader:`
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
}`,toneMapped:!1}),g=new vt.Mesh(new vt.PlaneGeometry(2,2),y);g.name="still parts",g.frustumCulled=!1,g.renderOrder=10,g.layers.set(n.MAIN_ONLY),g.visible=!1,t.add(g),o.domElement.addEventListener("webglcontextrestored",()=>i=0);function m(){a=[],e.modules.terrain?.group?.traverse(R=>R.isMesh&&a.push(R));let w=new Set;for(let R of e.modules.windmills?.rotors||[])R.traverse(p=>w.add(p));e.modules.windmills?.group?.traverse(R=>R.isMesh&&!w.has(R)&&!R.material.transparent&&a.push(R));for(let R of[e.sunLight,e.fillLight])R.layers.enable(_a)}let x=new vt.Vector3;function S(w){let R=0;w.getWorldDirection(x),x.y=0,x.normalize().multiplyScalar(5e3).add(w.position),x.y=0,R=x.project(w).y*.5+.6;for(let p of e.CONFIG.MILLS)x.set(p.x,p.ground*1.8+p.hub+7,p.z),x.clone().applyMatrix4(w.matrixWorldInverse).z<0&&(R=Math.max(R,x.project(w).y*.5+.5));return Math.min(1,Math.max(.05,R))}function F(w){let R=Math.min(ki,Mi/e.size.width),p=Math.round(e.size.width*R),k=Math.round(e.size.height*R),M=Math.min(k,Math.ceil(S(w)*k/32)*32);if(!l||l.width!==p||l.height!==M||r.h!==k){b();let E=new vt.DepthTexture(p,M);l=new vt.WebGLRenderTarget(p,M,{type:vt.HalfFloatType,depthTexture:E,minFilter:vt.NearestFilter,magFilter:vt.NearestFilter,generateMipmaps:!1}),l.scissorTest=!0,r={w:p,h:k},h.tColor.value=l.texture,h.tDepth.value=E,h.uFine.value.set(p,k,M)}}function b(){l&&(l.depthTexture.dispose(),l.dispose()),l=null,d=!1}function v(w,R){f.copy(w,!1),f.layers.set(_a),f.setViewOffset(r.w,r.h,0,r.h-l.height,l.width,l.height),f.updateMatrixWorld(!0);let p=Math.floor(l.width*R/Fo),k=Math.floor(l.width*(R+1)/Fo);l.scissor.set(p,0,k-p,l.height);for(let E of a)E.layers.enable(_a);let M=o.autoClear;o.autoClear=!1,o.setRenderTarget(l),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=M}return{before(w,R,p){if(!R||!e.quality.still||e.isShot)return l&&b(),i=0,null;if(a||m(),i=p?i+1:0,i<Qn)return d=!1,s=0,null;if(i===Qn&&F(w),s>=Fo&&c!==e.envEpoch&&(s=0),s<Fo&&(s===0&&(c=e.envEpoch),v(w,s++),s===Fo&&(d=!0)),!d)return null;h.uShift.value=R.uniforms.uShift.value,h.uSmall.value=R.uniforms.uSmall.value;let k=a.filter(M=>M.visible);for(let M of k)M.visible=!1;return g.visible=!0,()=>{for(let M of k)M.visible=!0;g.visible=!1}},get active(){return d},get target(){return l}}}var es=`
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
`;var Si=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Ti=`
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
}`;function ts(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:Si,fragmentShader:Ti,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});l.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,l);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(s){l.uniforms.tFlock.value=s||null,i.visible=!!s},update(s){i.visible&&(l.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),l.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),l.dispose()}}}var Ha={};ro(Ha,{create:()=>Bi});function zi(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,l=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(l),o[n*3+1]=r*Math.sin(l),o[n*3+2]=a}return o}function Ba(e,t,o,n,a){let l=zi(o,a),r=o/t,i=new Float32Array(t),s=new Int32Array(t),d=new Float32Array(t);for(let f=0;f<t;f++){let h=(f+.5)*r,y=Math.floor(h),g=h-y;s[f]=y%o,d[f]=g,i[f]=g*g*g*(g*(g*6-15)+10)}let c=0;for(let f=0;f<t;f++){let h=s[f],y=(h+1)%o,g=d[f],m=i[f];for(let x=0;x<t;x++){let S=s[x],F=(S+1)%o,b=d[x],v=i[x],w=(h*o+S)*o,R=(h*o+F)*o,p=(y*o+S)*o,k=(y*o+F)*o;for(let M=0;M<t;M++,c++){let E=s[M],z=(E+1)%o,W=d[M],H=i[M],D;D=(w+E)*3;let L=l[D]*W+l[D+1]*b+l[D+2]*g;D=(w+z)*3;let G=l[D]*(W-1)+l[D+1]*b+l[D+2]*g;D=(R+E)*3;let T=l[D]*W+l[D+1]*(b-1)+l[D+2]*g;D=(R+z)*3;let A=l[D]*(W-1)+l[D+1]*(b-1)+l[D+2]*g;D=(p+E)*3;let N=l[D]*W+l[D+1]*b+l[D+2]*(g-1);D=(p+z)*3;let P=l[D]*(W-1)+l[D+1]*b+l[D+2]*(g-1);D=(k+E)*3;let B=l[D]*W+l[D+1]*(b-1)+l[D+2]*(g-1);D=(k+z)*3;let _=l[D]*(W-1)+l[D+1]*(b-1)+l[D+2]*(g-1),V=L+(G-L)*H,O=T+(A-T)*H,K=N+(P-N)*H,X=B+(_-B)*H,ee=V+(O-V)*v,te=K+(X-K)*v;e[c]+=(ee+(te-ee)*m)*n*1.55}}}}var Ci=e=>e<0?0:e>1?1:e;function Ri(e,t,o){let n=o.length,a=0,l=0;for(let s=0;s<n;s++)a+=o[s],l+=o[s]*o[s];let r=a/n,i=.15/Math.sqrt(l/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Ci(.5+(o[s]-r)*i)*255)}function os(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),l=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,s,d]=l[r];Ba(a,t,i,.5,e),Ba(a,t,s,.3,e),Ba(a,t,d,.2,e),Ri(n,r,a)}return{data:n,size:t}}var Ga=`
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
`;var as=8,Ei=32,Di=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ns=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,rs=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Ai=`
#include <kd_shared_pars>
${Ga}
${rs}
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
}`,Li=`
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
}`,Fi=`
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
}`,Pi=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Fi}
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
}`,_i=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Ga:""}
${rs}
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
}`;function ss(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Bi(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:l}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,d=()=>{e.envDirty=!0},c=C=>l.define({tab:"Sky",group:"Clouds",...C});c({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:C=>(i.uCloudA.value.z=(C-.5)*2,d())}),c({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:C=>(i.uCloudA.value.w=s*C,d())}),c({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:C=>(i.uCloudB.value.x=1/C,d())}),c({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:C=>i.uCloudB.value.y=C}),c({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:C=>(i.uCloudB.value.z=C,d())}),c({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:C=>(i.uCloudA.value.x=C/1e3,d())}),c({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:C=>(i.uCloudA.value.y=C/1e3,d())}),c({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:C=>(i.uCloudG.value.x=1+5*C,i.uCloudG.value.y=1+Math.min(1,C/.15),d())}),c({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudG.value.z=C,d())}),c({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudG.value.w=C,d())}),c({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:C=>(i.uCloudC.value.w=C,d())}),c({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),c({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),c({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=C=>l.define({tab:"Quality",order:20,group:"Clouds",...C});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:C=>e.leveling()||(e.quality.cloudSteps=C)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:C=>e.leveling()||(e.quality.cloudScale=C,D())});let h={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:h[e.quality.cloudCell]||h[2],options:Object.values(h),onChange:C=>e.leveling()||(e.quality.cloudCell=C===h[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:C=>e.leveling()||(e.quality.cloudEvery=C)}),c({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:C=>(i.uCloudE.value.x=C,d())}),c({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:C=>(i.uCloudD.value.w=C,d())}),c({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudE.value.y=C,d())}),c({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:C=>(i.uCloudE.value.z=C,d())}),c({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:C=>(i.uCloudE.value.w=C,d())}),l.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:C=>(i.uCloudB.value.w=C,d())});let y=null;if(r){let C=os(e.rng("cloud-noise"),64);y=new t.Data3DTexture(C.data,C.size,C.size,C.size),y.format=t.RGBAFormat,y.type=t.UnsignedByteType,y.minFilter=y.magFilter=t.LinearFilter,y.wrapS=y.wrapT=y.wrapR=t.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,i.tCloudNoise.value=y}let g=new t.PlaneGeometry(2,2),m=new t.Mesh(g,null);m.frustumCulled=!1;let x=new t.Scene;x.add(m);let S=new t.OrthographicCamera(-1,1,1,-1,0,1),F=(C,U)=>new t.ShaderMaterial({vertexShader:Di,fragmentShader:C,uniforms:U,depthTest:!1,depthWrite:!1}),b={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},v=null,w=null;r&&(v=F(Ai,{...a,...i,...b,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),w=F(Li,{...b,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let R={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,k=0,M=null,E=null,z=[null,null],W=0,H=!1;function D(){let C=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),U=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(C===p&&U===k)){p=C,k=U;for(let ce of[M,E,z[0],z[1]])ce&&ce.dispose();M=null,E=null,z=[new t.WebGLRenderTarget(C,U,R),new t.WebGLRenderTarget(C,U,R)];for(let ce of z)ce.texture.wrapS=ce.texture.wrapT=t.ClampToEdgeWrapping;H=!1,b.uBufRes.value.set(C,U),L.uniforms.uCloudTex.value.set(C,U,0)}}let L=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:ns,fragmentShader:Pi,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),G=new t.Mesh(g,L);G.frustumCulled=!1,G.renderOrder=1e3,G.name="sky",o.add(G);let T=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:ns,fragmentShader:_i(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),A=new t.Scene,N=new t.Mesh(g,T);N.frustumCulled=!1,A.add(N);let P=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),B=new t.CubeCamera(.1,10,P),_=new t.PMREMGenerator(n),V=null,O=new t.CubeTexture;O.isPMREMTexture=!0,O.mipmaps=[256,128,64,32,16,8].map(C=>({width:C,height:C})),o.environment=O;let K=-10,X=null;function ee(){let C=e.pass;e.pass="environment",B.update(n,A),e.pass=C,V=_.fromCubemap(P.texture,V),o.environment=V.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let te=Math.PI/180,ae=new t.Matrix4,Me=new t.Matrix4,Be=new t.Matrix4,ge=new t.Matrix4,ze=new t.Vector3,Ce=-1,Ie=null,$e=0,De=0,Pe=0,xe={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let C=0;C<16;C++){let[U,ce]=xe[2][C%4],[Ve,Ge]=xe[2][C>>2];xe[4].push([2*U+Ve,2*ce+Ge])}function ie(C){let U=a.uWindDir.value,ce=a.uWindSpeed.value/3*C/1e3,Ve=l.get("clouds.drift")*ce,Ge=l.get("clouds.lowDrift")*ce;i.uCloudC.value.x=U.x*Ve,i.uCloudC.value.y=U.y*Ve,i.uCloudF.value.x=U.x*Ge,i.uCloudF.value.y=U.y*Ge,i.uCloudC.value.z=C*.001*l.get("clouds.evolve");let Ke=a.uSunDir.value,at=Math.hypot(Ke.x,Ke.z)||1;i.uCloudD.value.x=Ke.x/at,i.uCloudD.value.y=Ke.z/at,i.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Ee(C){let U=C.matrixWorld.elements;b.uCamBasis.value.set(U[0],U[4],U[8],U[1],U[5],U[9],U[2],U[6],U[10]);let ce=C.projectionMatrix.elements;b.uProjInv.value.set(1/ce[0],1/ce[5],ce[8],ce[9]),v.uniforms.uCamPosKm.value.setFromMatrixPosition(C.matrixWorld).multiplyScalar(.001)}function We(C,U){m.material=C,n.setRenderTarget(U),n.render(x,S)}function Qe(C,U,ce,Ve,Ge){let Ke;if(C===1)M||(M=new t.WebGLRenderTarget(p,k,R)),Ke=M;else{let Lt=Math.ceil(p/C);E&&E.width!==Lt&&(E.dispose(),E=null),E||(E=new t.WebGLRenderTarget(Lt,Math.ceil(k/C),R)),Ke=E}let at=C===1?[0,0]:xe[C][U%(C*C)],Mt=ss(U%64+1,2),ut=ss(U%64+1,3);v.uniforms.uPixel.value.set(C,at[0]+Mt,at[1]+ut),v.uniforms.uSeq.value=U*.61803398875%1,v.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),We(v,Ke);let bt=z[W],Ue=z[1-W],Ze=w.uniforms;Ze.tMarch.value=Ke.texture,Ze.tHistory.value=bt.texture,Ze.uMarchRes.value.set(Ke.width,Ke.height),Ze.uPixel.value.set(C,at[0],at[1]),Ze.uBlend.value.set(ce,Ve,Ge?1:0),Ze.uPrevVP.value.copy(Me),We(w,Ue),W=1-W,H=!0,L.uniforms.tClouds.value=Ue.texture,L.uniforms.uCloudTex.value.z=1}function ct(){let C=e.camera,U=a.uTime.value;D(),ie(U);let ce=Math.round(e.quality.cloudEvery||1);if(ce>1&&!e.isShot&&H&&e.accumEpoch===Ce&&Ie!==null&&U!==Ie&&e.frame%ce!==ce-1)return;Ee(C),ae.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),L.uniforms.uMainVP.value.copy(ae);let Ve=e.accumEpoch!==Ce||!H,Ge=!Be.equals(C.matrixWorld)||!ge.equals(C.projectionMatrix)||U!==Ie,Ke=Ie===null?0:U-Ie,at=l.get("clouds.drift")*(a.uWindSpeed.value/3)*Ke/1e3;w.uniforms.uTravel.value.set(a.uWindDir.value.x*at,a.uWindDir.value.y*at,i.uCloudA.value.x+.72*i.uCloudA.value.y),Ce=e.accumEpoch,Ie=U,Be.copy(C.matrixWorld),ge.copy(C.projectionMatrix);let Mt=n.getRenderTarget();if(e.isShot){if(Ve||Ge){for(let ut=0;ut<as;ut++)Qe(1,ut,1/(ut+1),1,!0);$e=as}}else if(!Ve&&!Ge)$e<Ei&&(Qe(1,$e,1/($e+5),1,!0),$e++);else{(Ve||Math.abs(Ke)>.5)&&(De=0);let ut=[1,.5,.34,.25,.12,.06][De]??0,bt=e.quality.cloudCell===4?4:2,Ue=Math.max(bt===4?.2:.1,1/(1+Math.floor(De/(bt*bt))));Qe(bt,Pe,Ue,H?ut:1,!1),Pe++,De++,$e=0}Me.copy(ae),n.setRenderTarget(Mt)}e.passes?.push({root:x,camera:S,mesh:m,materials:r?[v,w]:[]},{root:A,camera:B.children[0],mesh:N,materials:[T]},{compile:()=>_.compileCubemapShader()}),D();for(let C of l.list())C.id.startsWith("clouds.")&&C.onChange&&C.onChange(C.value);return{framesToConverge:1,update(){},prerender(){r?ct():ie(a.uTime.value);let C=performance.now()/1e3,U=a.uTime.value;if((X===null||(e.isShot?U!==X:Math.abs(U-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||C-K>.4)){K=C;let ce=n.getRenderTarget();ee(),n.setRenderTarget(ce)}},resize(){D()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",h[e.quality.cloudCell]||h[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),D()},dispose(){o.remove(G),(o.environment===O||o.environment===V?.texture)&&(o.environment=null),g.dispose(),L.dispose(),T.dispose(),v&&v.dispose(),w&&w.dispose(),y&&y.dispose();for(let C of[M,E,z[0],z[1],V])C&&C.dispose();P.dispose(),_.dispose()}}}var Wa={};ro(Wa,{create:()=>Yi});function fa(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),n=new Float64Array(t),a=0,l=i=>{let s=i%4294967296,d=Math.imul(s^Math.imul((i-s)/4294967296,2654435761),2246822507);d^=d>>>15;let c=Math.imul(d,3266489909)>>>7&t-1;for(;o[c]!==i&&o[c]!==-1;)c=c+1&t-1;return c};function r(){let i=o,s=n;t*=2,o=new Float64Array(t).fill(-1),n=new Float64Array(t);for(let d=0;d<i.length;d++){if(i[d]===-1)continue;let c=l(i[d]);o[c]=i[d],n[c]=s[d]}}return{get(i){let s=l(i);return o[s]===i?n[s]:void 0},set(i,s){let d=l(i);o[d]!==i&&(o[d]=i,a++),n[d]=s,a*2>t&&r()}}}var Ut=16384,Gi=17,Na=2200,Ia=2700,is=.4;function ls(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,l=a.dike;function r(H,D){let L=Math.hypot(H,D);if(L>=Ia)return is;let G=n(H,D);if(L<=Na)return G;let T=(L-Na)/(Ia-Na);return G+(is-G)*T*T*(3-2*T)}let i=.125,s=2*Ut/i+1,d=fa(1<<17),c=(H,D)=>{let L=D*s+H,G=d.get(L);return G===void 0&&d.set(L,G=r(H*i-Ut,D*i-Ut)),G},f=H=>2*Ut/i/2**H;function h(H,D,L){if(H<3)return!0;let G=f(H),T=G*i,A=D*T-Ut,N=L*T-Ut,P=Math.max(A,0,-(A+T)),B=Math.max(N,0,-(N+T)),_=Math.hypot(P,B);if(_>=Ia)return T>Math.max(512,_*.5);if(T>Math.max(1,_*.2))return!0;let V=N>12;if(T<=Math.max(.25,_*(V?.02:.006)))return!1;if(_<130&&A<3.3&&A+T>-.4&&T>Math.max(.25,_*.03)||A<l.xDitch+1&&A+T>l.xWater-1&&T>Math.max(.5,_*.05))return!0;let O=D*G,K=L*G,X=G/4,ee=c(O,K),te=c(O+G,K),ae=c(O,K+G),Me=c(O+G,K+G),Be=c(O+G/2,K+G/2),ge=0,ze=(Ee,We)=>ge=Math.max(ge,Math.abs(Ee-We)),Ce=c(O+G/2,K),Ie=c(O+G/2,K+G),$e=c(O,K+G/2),De=c(O+G,K+G/2);ze(Ce,(ee+te)/2),ze(Ie,(ae+Me)/2),ze($e,(ee+ae)/2),ze(De,(te+Me)/2),ze(c(O+X,K+X),(ee+Be)/2),ze(c(O+3*X,K+X),(te+Be)/2),ze(c(O+X,K+3*X),(ae+Be)/2),ze(c(O+3*X,K+3*X),(Me+Be)/2);let Pe=Math.max(.012,_*.001),xe=Math.max(ee,te,ae,Me,Be,Ce,Ie,$e,De);return Math.min(ee,te,ae,Me,Be,Ce,Ie,$e,De)<.03&&xe>-.03&&(Pe=Math.max(.0015,_*8e-4)),xe<-.12&&(Pe=Math.max(.12,Pe*10)),V&&(Pe*=4),ge>Pe}let y=(H,D,L)=>(H*262144+D)*262144+L,g=1,m=0,x=fa(1<<17),S=[];(function H(D,L,G){if(D<Gi&&h(D,L,G)){x.set(y(D,L,G),m);for(let T=0;T<4;T++)H(D+1,L*2+(T&1),G*2+(T>>1))}else x.set(y(D,L,G),g),S.push([D,L,G])})(0,0,0);let F=[[-1,0],[1,0],[0,-1],[0,1]],b=S.slice();for(;b.length;){let[H,D,L]=b.pop();if(x.get(y(H,D,L))!==g)continue;let G=2**H;for(let[T,A]of F){let N=D+T,P=L+A;if(N<0||P<0||N>=G||P>=G)continue;let B=0;for(;H-B>=0&&x.get(y(H-B,N>>B,P>>B))===void 0;)B++;if(B<2)continue;let _=H-B,V=N>>B,O=P>>B;x.set(y(_,V,O),m);for(let K=0;K<4;K++){let X=[_+1,V*2+(K&1),O*2+(K>>1)];x.set(y(...X),g),S.push(X),b.push(X)}b.push([H,D,L])}}let v=[],w=[],R=fa(1<<17),p=(H,D,L)=>{let G=D*s+H,T=R.get(G);if(T!==void 0)return T;T=v.length/3,R.set(G,T);let A=H*i-Ut,N=D*i-Ut;v.push(A,c(H,D),N);let P=Math.max(.1,L*.35),B=(r(A+P,N)-r(A-P,N))/(2*P),_=(r(A,N+P)-r(A,N-P))/(2*P),V=Math.hypot(B,1,_);return w.push(-B/V,1/V,-_/V),T},k=e.mirrorNeed,M={mirrored:[],main:[],unmirrored:[]};S.sort((H,D)=>D[0]-H[0]);for(let[H,D,L]of S){if(x.get(y(H,D,L))!==g)continue;let G=f(H),T=G*i,A=D*G,N=L*G,P=2**H,B=(ae,Me)=>{let Be=D+ae,ge=L+Me;return Be>=0&&ge>=0&&Be<P&&ge<P&&x.get(y(H,Be,ge))===m},_=[p(A,N,T)];B(-1,0)&&_.push(p(A,N+G/2,T)),_.push(p(A,N+G,T)),B(0,1)&&_.push(p(A+G/2,N+G,T)),_.push(p(A+G,N+G,T)),B(1,0)&&_.push(p(A+G,N+G/2,T)),_.push(p(A+G,N,T)),B(0,-1)&&_.push(p(A+G/2,N,T));let V=p(A+G/2,N+G/2,T),O=-1/0;for(let ae of _)O=Math.max(O,v[ae*3+1]);let K=A*i-Ut;if(O<-.3)continue;let X=O<-.05||K>=l.xCrestL&&K+T<=l.xCrestR,ee=X||T>6||k.point(v[V*3],v[V*3+1]*1+.5,v[V*3+2]);for(let ae=0;ae<_.length&&!ee;ae++)ee=k.point(v[_[ae]*3],v[_[ae]*3+1]+.5,v[_[ae]*3+2]);let te=M[X?"main":ee?"mirrored":"unmirrored"];for(let ae=0;ae<_.length;ae++)te.push(V,_[ae],_[(ae+1)%_.length])}let E=new t.Float32BufferAttribute(v,3),z=new t.Float32BufferAttribute(w,3),W=[];for(let H in M){if(!M[H].length)continue;let D=new t.BufferGeometry;D.setAttribute("position",E),D.setAttribute("normal",z),D.setIndex(new t.Uint32BufferAttribute(M[H],1)),W.push({name:H,geometry:D,mainOnly:H!=="mirrored",triangles:M[H].length/3})}return W}var Ht={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Hi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ni=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Ii=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Vi=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Va=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function cs(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:l}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(R,p)=>new a.ShaderMaterial({vertexShader:Hi,fragmentShader:R,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=[],c=[],f=null,h="",y=(R,p)=>{r.material=R,l.setRenderTarget(p),l.render(r,i)},g=R=>{let p=l.getContext();return l.setRenderTarget(R),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let R of o)t[`tNR_${R}`]={value:null},t[`uMean_${R}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Ht.x,Ht.z,1/Ht.w,1/Ht.d)},t.uFieldEdge={value:new a.Vector2(1.5/Ht.cols,1.5/Ht.rows)};let m=s(Ni,{tN:{value:null},tR:{value:null}}),x=s(Ii,{tA:{value:null}}),S=s(Vi(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Ht.cols,Ht.rows)}});c.push(m,x,S),e.passes?.push({root:r,camera:i,mesh:r,materials:c});function F(){let R=m;for(let p of o){let k=t[`tNor_${p}`].value,M=t[`tRgh_${p}`].value,{width:E,height:z}=k.image;if(M.image.width!==E||M.image.height!==z)return!1;let W=new a.WebGLRenderTarget(E,z,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:k.anisotropy});if(d.push(W),R.uniforms.tN.value=k,R.uniforms.tR.value=M,y(R,W),!g(W))return!1;t[`tNR_${p}`].value=W.texture}return!0}function b(){let R=l.getContext(),p=x,k=l.extensions.has("EXT_color_buffer_float"),M=new a.WebGLRenderTarget(1,1,{type:k?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});d.push(M);let E=new Float32Array(4);for(let z=0;z<8&&R.getError()!==R.NO_ERROR;z++);for(let z of o){if(p.uniforms.tA.value=t[`tAlb_${z}`].value,y(p,M),!g(M)||(E.fill(-1),R.readPixels(0,0,1,1,R.RGBA,R.FLOAT,E),R.getError()!==R.NO_ERROR))return!1;for(let W=0;W<3;W++)if(!(E[W]>5e-4&&E[W]<=1.0001))return!1;t[`uMean_${z}`].value.set(Math.max(E[0],.01),Math.max(E[1],.01),Math.max(E[2],.01))}return!0}function v(){return f||(f=new a.WebGLRenderTarget(Ht.cols,Ht.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),d.push(f)),y(S,f),g(f)?(t.tGroundFields.value=f.texture,h=String(t.uTexScale.value),!0):!1}let w=R=>{let p=l.getRenderTarget(),k=!1;try{k=R()}catch(M){console.warn("ground: a prepared texture could not be made, keeping the plain way",M)}return l.setRenderTarget(p),k};return{get loaded(){return o.every(R=>Va(t[`tAlb_${R}`].value)&&Va(t[`tNor_${R}`].value)&&Va(t[`tRgh_${R}`].value))},make(){for(let p of d)p.dispose();d.length=0,f=null,t.tGroundFields.value=null;let R=w(()=>F()&&b());for(let p of o)if(!R)t[`tNR_${p}`].value=null;else for(let k of["tNor","tRgh"])t[`${k}_${p}`].value.dispose();if(!R)for(let p of d.splice(0))p.dispose();return{packed:R,fields:w(v)}},refresh(){f&&t.tGroundFields.value&&h!==String(t.uTexScale.value)&&w(v)},dispose(){for(let R of d)R.dispose();for(let R of c)R.dispose();r.geometry.dispose()}}}var wo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function us(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},l=[];for(let h in wo){let y=wo[h],g=(m,x)=>{let S=e.loadTexture(`${h}_${m}.webp`,{srgb:x});return l.push(S),{value:S}};a[`tAlb_${h}`]=g("albedo",!0),a[`tNor_${h}`]=g("normal",!1),a[`tRgh_${h}`]=g("rough",!1),a[`uGain_${h}`]={value:new t.Vector4(...y.target,y.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=h=>{Object.assign(h.uniforms,a),e.addSharedUniforms(h),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Wi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        ${Oi}`).replace("#include <map_fragment>",qi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=cs(e,{uniforms:a,names:Object.keys(wo),fieldsGlsl:hs}),s=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let d=!0,c=()=>{let h={};s?.packed&&d&&(h.KD_PACKED=1),s?.fields&&d&&(h.KD_FIELDS=1),JSON.stringify(h)!==JSON.stringify(r.defines||{})&&(r.defines=h,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:l,SETS:wo,prepare(){if(!s){if(!i.loaded)return c();s=i.make(),c()}i.refresh()},usePrepared(h){d=!!h,c()},get prepared(){return{packed:!!(s?.packed&&d),fields:!!(s?.fields&&d)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),i.dispose()}}}var Wi=`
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
`,hs=`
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
`,Oi=`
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
${hs}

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
`,qi=`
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
`;function yo(e){let{THREE:t}=e,o=[],n=[],a=[],l=[],r=[],i=new t.Vector3,s=new t.Vector3,d=new t.Matrix3;return{get triangles(){return o.length/9},add(c,f,h,y=0){let g=c.index?c.toNonIndexed():c,m=g.attributes.position,x=g.attributes.normal;d.getNormalMatrix(f);for(let S=0;S<m.count;S++){i.fromBufferAttribute(m,S);let F=typeof h=="function"?h(i.x,i.y,i.z):h;i.applyMatrix4(f),s.fromBufferAttribute(x,S).applyMatrix3(d).normalize(),o.push(i.x,i.y,i.z),n.push(s.x,s.y,s.z),a.push(F[0],F[1],F[2]),l.push(y),r.push(-1)}},vertex(c,f,h,y,g=0){o.push(c[0],c[1],c[2]),n.push(f[0],f[1],f[2]),a.push(h[0],h[1],h[2]),l.push(g),r.push(y)},build(){let c=new t.BufferGeometry;return c.setAttribute("position",new t.Float32BufferAttribute(o,3)),c.setAttribute("normal",new t.Float32BufferAttribute(n,3)),c.setAttribute("color",new t.Float32BufferAttribute(a,3)),c.setAttribute("aGround",new t.Float32BufferAttribute(l,1)),c.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),c}}}function ds(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:l}=t,r=l(),i=n.yawDeg*Math.PI/180,s=[Math.cos(i),0,-Math.sin(i)],d=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function h(g,m){let x=(g-a.width/2)/c,S=(a.height/2-m)/c;return[0,1,2].map(F=>r[F]+s[F]*x+d[F]*S)}let y=1249;return{atDistance(g,m){let x=h(g,y),S=Math.hypot(x[0],x[2]);return[f[0]+x[0]/S*m,f[2]+x[2]/S*m]},heightAt(g,m,x){let S=h(g,y-m);return f[1]+S[1]/Math.hypot(S[0],S[2])*x},onGround(g,m){let x=h(g,m);for(let S=5;S<900;S+=.05){let F=f[0]+x[0]*S,b=f[2]+x[2]*S,v=Math.max(0,o(F,b));if(f[1]+x[1]*S<=v)return[F,v,b]}return null},shoreAlong(g,m,x){let S=h(g,y),F=Math.hypot(S[0],S[2]);for(let b=x;b<400;b+=.05){let v=f[0]+S[0]/F*b,w=f[2]+S[2]/F*b;if(o(v,w)>=m)return[v,w,b]}return null}}}var Ui=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function fs(e,t,o){let{THREE:n,groundHeight:a,ground:l}=e,r=e.rng("terrain-landscape"),i=yo(e),s=yo(e),d=new n.Matrix4,c=[.056,.05,.03],f=(P,B=0)=>[c[0]*P*(1+B*.6),c[1]*P*(1+Math.max(-B,0)*1.2),c[2]*P*(1-B*(B>0?.6:1.4))];function h(P,B,_,V,O,K,X,ee=0,te=i){let ae=[];for(let xe=-V;xe<P+V;xe+=V*r.range(.35,.8))ae.push([xe,V*r.range(.45,.95),r.range(1-O*1.7,1+O*.45)]);let Me=Math.min(.5,O*1.5),Be=Math.max(4,Math.ceil(P/B)),ge=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],ze=[],Ce=0;for(let xe=0;xe<=Be;xe++){let ie=xe/Be*P,Ee=K(ie);for(;Ce<ae.length&&ae[Ce][0]<ie-V;)Ce++;let We=.92-Me*1.1;for(let U=Ce;U<ae.length&&ae[U][0]<ie+V;U++){let ce=(ie-ae[U][0])/ae[U][1];ce*ce<1&&(We=Math.max(We,ae[U][2]*(1-Me+Me*Math.sqrt(1-ce*ce))))}We*=.9+.13*l.noise2(ie*.9+X,3.3)+.09*l.noise2(ie*.31+X,9.3);let Qe=Math.max(0,Ee.top*We),ct=(l.noise2(ie*.13+X,8.1)-.5)*_*.5,C=.45+1.1*l.noise2(ie*1.3/V+X,1.7);ze.push({c:f(C*(1-.3*Math.max(ee,0)),ee+.35*l.noise2(ie*.05+X,5.5)),pts:ge.map(([U,ce],Ve)=>{let Ge=(l.noise2(ie*.4+Ve*7.3+X,Ve*3.1)-.5)*_*.16*(ce>0?1:0),Ke=U*_+ct+Ge;return[Ee.x+Ee.out[0]*Ke,ce===0?-.2:.3+Qe*ce,Ee.z+Ee.out[1]*Ke,ce]})})}let Ie=new n.Vector3,$e=new n.Vector3,De=(xe,ie)=>{let Ee=ze[Math.max(0,xe-1)].pts[ie],We=ze[Math.min(Be,xe+1)].pts[ie],Qe=ze[xe].pts[Math.max(0,ie-1)],ct=ze[xe].pts[Math.min(ge.length-1,ie+1)];return Ie.set(We[0]-Ee[0],We[1]-Ee[1],We[2]-Ee[2]),$e.set(ct[0]-Qe[0],ct[1]-Qe[1],ct[2]-Qe[2]),Ie.cross($e).normalize(),Ie.toArray()},Pe=(xe,ie)=>te.vertex(ze[xe].pts[ie],De(xe,ie),ze[xe].c,ze[xe].pts[ie][3]);for(let xe=0;xe<Be;xe++)for(let ie=0;ie<ge.length-1;ie++)Pe(xe,ie),Pe(xe+1,ie),Pe(xe+1,ie+1),Pe(xe,ie),Pe(xe+1,ie+1),Pe(xe,ie+1)}Ui.forEach((P,B)=>{let _=P.p,V=Math.hypot(...[0,1].map(ee=>t.atDistance(_[_.length-1][0],P.dist)[ee]-t.atDistance(_[0][0],P.dist)[ee])),O=_[0][0],K=_[_.length-1][0],X=ee=>{let te=1;for(;te<_.length-1&&_[te][0]<ee;)te++;let ae=Math.min(1,Math.max(0,(ee-_[te-1][0])/(_[te][0]-_[te-1][0])));return _[te-1][1]+(_[te][1]-_[te-1][1])*ae};h(V,P.step||1.3,P.depth,P.crown,P.rough,ee=>{let te=O+(K-O)*ee/V,ae=.6*l.noise2(te*.021+B*9.1,4.4)+.4*l.noise2(te*.06+B*5.3,8.8),Me=X(te),Be=Me+(P.uneven||0)*(Math.max(Me,0)*1.9+2)*(ae-.45),ge=P.dist*(1+.04*Math.sin(te*.011+B)),[ze,Ce]=t.atDistance(te,ge),Ie=Math.hypot(ze,Ce);return{x:ze,z:Ce,top:Me===0&&Be<=0?0:Math.max(0,t.heightAt(te,Be,ge)),out:[ze/Ie,Ce/Ie]}},B*31.7+5,P.warm,B===0?s:i)});let y=62;for(;y<294;){let P=Math.min(r.range(9,26),297-y),B=r.range(650,1700),_=r.range(6,13),V=P*Math.PI*B/180,O=y,K=r.range(0,500);h(V,B*.008,26,r.range(9,18),.35,X=>{let ee=X/V,te=(O+P*ee)*Math.PI/180,ae=B*(1+.12*(l.noise2(ee*3+K,2.2)-.5)),Me=Math.min(1,ee*9,(1-ee)*9);return{x:Math.sin(te)*ae,z:-Math.cos(te)*ae,top:_*Me*(.55+.7*l.noise2(ee*9+K,6.6)),out:[Math.sin(te),-Math.cos(te)]}},K),y+=P*r.range(.7,1.15)}let g=[0,1,2,3].map(P=>{let B=new n.IcosahedronGeometry(1,1),_=B.attributes.position,V=new n.Vector3;for(let O=0;O<_.count;O++){V.fromBufferAttribute(_,O);let K=.78+.5*l.noise2(V.x*2.1+P*9+V.y*1.3,V.z*2.1+V.y*1.7+20);_.setXYZ(O,V.x*K,V.y*K,V.z*K),V.normalize(),B.attributes.normal.setXYZ(O,V.x,V.y,V.z)}return B});function m(P,B,_,V,O,K,X=0){d.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(V,O,V*r.range(.8,1.2))),d.setPosition(P,B,_),i.add(g[r.int(0,3)],d,f(K*r.range(.8,1.25),X+r.range(0,.4)))}function x(P,B,_,V,O){let K=Math.max(0,a(P,B)),X=Math.sqrt(7/O);for(let ee=0;ee<O;ee++){let te=r.range(-.45,.45);m(P+te*V,K+_*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(te)),B+r.range(-.35,.35)*V,V*r.range(.12,.28)*X,_*r.range(.26,.5)*X,1.15,-.5)}}{let[P,B]=t.atDistance(2240,640),_=t.heightAt(2240,26,640);m(P,_*.45,B,1.3,_*.5,.8);for(let V=0;V<13;V++){let O=r.range(.12,.95),K=1.7*Math.sin(Math.PI*(.12+.8*O));m(P+r.range(-.8,.8)*K,_*O,B,K*r.range(.35,.65),_*r.range(.05,.1),.8)}}for(let[P,B,_,V]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[O,K]=t.atDistance(P,_);x(O,K,t.heightAt(P,B,_)-a(O,K),V,26)}function S(P,B,_,V=0){let O=P/1965;for(let[K,X,ee]of _){let[te,ae]=t.atDistance(K,P*r.range(.98,1.02)),Me=t.heightAt(K,X,P),Be=ee*O;m(te,Me*.42,ae,Be*.85,Me*.46,B,V);for(let ge=0;ge<9;ge++){let ze=r.range(-1,1);m(te+ze*Be*.8,Me*(.84-.42*ze*ze-r.range(0,.12)),ae,Be*r.range(.2,.36),Me*r.range(.12,.17),B,V)}}}S(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),S(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let F=1.9,b=new n.Vector3(0,1,0),v=new n.Vector3,w=new n.Vector3,R=new n.Vector3,p=new n.Quaternion;function k(P,B,_,V=640){let O=V/1965,[K,X]=t.atDistance(P,V),ee=t.heightAt(P,B,V),te=_*O,ae=[-X/V,K/V],Me=Math.round(8+_*1.8);for(let Be=0;Be<Me;Be++){let ge=r.range(-1,1),ze=ge*te*.9,Ce=(ee-.4)*Math.sqrt(1-.75*ge*ge)*r.range(.8,1),Ie=Math.hypot(ze,Ce),$e=r.range(.3,.72);v.set(ae[0]*ze,Ce,ae[1]*ze).normalize(),d.compose(w.set(K+ae[0]*ze*$e,.3+Ce*$e,X+ae[1]*ze*$e),p.setFromUnitVectors(b,v),R.set(.3+.045*Ie,Ie*.28,.3+.045*Ie)),i.add(g[r.int(0,3)],d,f(F*r.range(.85,1.2),1))}}k(1288,23,21),k(1183,6,11),k(1425,7,9),k(1887,23,8);for(let P of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[B,_]=t.atDistance(P,420),V=t.heightAt(P,r.range(19,25),420);for(let O=0;O<4;O++)m(B+r.range(-.12,.12),V*(.45+.15*O),_,.38-.05*O,V*.12,F,1)}S(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),S(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let M=e.CONFIG.MILLS,E=0;for(let P=0;P<900&&E<30;P++){let B=r()<.3,_=-r.range(B?190:420,1100),V=B?r.range(30,420):-r.range(36,140);if(a(V,_)<.3||M.some(K=>Math.hypot(V-K.x,_-K.z)<24))continue;let O=r.range(1.4,3);x(V,_,O,O*r.range(1.2,2.4),7),E++}let z=new n.BoxGeometry(1,1,1),W=(()=>{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),B=new n.ExtrudeGeometry(P,{depth:1,bevelEnabled:!1});return B.translate(0,0,-.5),B.rotateY(Math.PI/2),B})(),H=new n.ConeGeometry(.7071,1,4);H.rotateY(Math.PI/4),H.translate(0,.5,0);let D=(P,B,_,V,O,K,X)=>d.makeRotationY(V).scale(new n.Vector3(O,K,X)).setPosition(P,B,_),L=[.1,.066,.052],G=[.055,.062,.066];function T(P,B,_,V,O,K,X=r.range(-.5,.5)){let[ee,te]=t.atDistance(P,B),ae=Math.max(.3,a(ee,te))-.1,Me=Math.atan2(-ee,-te)+X;o.add(z,D(ee,ae+O/2,te,Me,_,O,V),L,ae),o.add(W,D(ee,ae+O,te,Me,_+.8,K,V+1),G,ae),o.add(z,D(ee+Math.cos(Me)*_*.3,ae+O+K,te-Math.sin(Me)*_*.3,Me,.9,1.6,.9),L,ae)}T(2768,330,11,5,1.5,1.3,.12),T(2840,330,8.4,5.6,1.6,1.6,.2),T(262,690,11,7,2.1,2.4,.5),T(352,660,8,6,2,1.9,-.2),T(60,640,12,7,2,2.2,-.3),T(-180,700,14,9,2.4,3.2,.3),T(3180,600,13,8,2.3,3,-.3);{let P=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),B=new n.ExtrudeGeometry(P,{depth:1,steps:5,bevelEnabled:!1});B.translate(0,0,-.5);let _=B.attributes.position;for(let ee=0;ee<_.count;ee++)_.setY(ee,_.getY(ee)*(1-.16*(1-4*(_.getZ(ee)+.1)**2)));B.rotateY(Math.PI/2),B.computeVertexNormals();let[V,O]=t.atDistance(1834,166),K=a(V,O)-.1,X=Math.atan2(-V,-O)+1.1;o.add(z,D(V,K+.55,O,X,2.7,1.1,2.3),[.05,.036,.03],K),o.add(B,D(V,K+1,O,X,3.1,1.45,3.1),[.04,.03,.026],K)}for(let[P,B,_]of[[2515,318,8],[2701,300,4.2]]){let[V,O]=t.atDistance(P,B),K=Math.max(.3,a(V,O)),X=Math.atan2(-V,-O);o.add(z,D(V,K+.45,O,X,_,.9,3.2),[.03,.04,.018],K),o.add(W,D(V,K+.9,O,X,_,.4,3.4),[.3,.29,.3],K)}function A(P,B,_,V,O){let[K,X]=t.atDistance(P,B),ee=t.heightAt(P,_,B),te=Math.atan2(-K,-X)+.35;if(o.add(z,D(K,ee*.4,X,te,V,ee*.8,V),O?L:[.05,.03,.03],.4),o.add(H,D(K,ee*.8,X,te,V*1.04,ee*.2,V*1.04),G,.4),!O)return;let ae=V*2.6;o.add(z,D(K+Math.cos(te)*ae,ee*.1,X-Math.sin(te)*ae,te,V*4.2,ee*.2,V*2),L,.4),o.add(W,D(K+Math.cos(te)*ae,ee*.2,X-Math.sin(te)*ae,te,V*4.2,ee*.15,V*2.2),G,.4)}A(1487,700,27,1.3,!1),A(3420,1900,30,4,!0);let N=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return N.name="far trees",N.onBeforeCompile=P=>{e.addSharedUniforms(P),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},N.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:s,treeMaterial:N}}var Ki=[.74,.66,.62],ji=[.21,.185,.155],pa=[.06,.05,.042];function ps(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:l}=e,r=e.rng("terrain-props"),i=yo(e),s=yo(e),d=[],c=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),h=new o.Matrix4,y=new o.Matrix4,g=new o.Euler,m=new o.Quaternion,x=(p,k=.18)=>{let M=1+r.range(-k,k);return p.map(E=>E*M)},S=(p,k,M,E,z,W,H,D,L,G,T=0,A=0,N=0)=>{y.compose(new o.Vector3(z,W,H),m.setFromEuler(g.set(T,A,N)),new o.Vector3(D,L,G)).premultiply(h),p.add(k,y,M,E)},F=(p,k,M,E,z=0,W=0)=>h.compose(new o.Vector3(p,k,M),m.setFromEuler(g.set(z,E,W,"YXZ")),new o.Vector3(1,1,1)),b=(p,k)=>Math.atan2(-p,-k);g.order="XYZ";function v(p,k,M,E){let[z,W,H]=t.onGround(p,k);F(z,W-.1,H,b(z,H)+E),g.order="XYZ";let D=M,L=(...G)=>S(s,c,x(Ki,.06),W,...G);for(let G of[-1,.45,1]){let T=G*(D/2-.12);L(T,.21,.2,.07,.46,.07),L(T,.42,-.25,.07,.9,.06,-.16),L(T,.41,0,.05,.06,.5)}for(let G=0;G<4;G++)L(0,.455,.2-G*.13,D,.03,.1);L(0,.41,.26,D,.09,.03),L(0,.84,-.31,D,.11,.03,-.16),d.push({what:"bench",x:z,z:H,radius:D/2+.4})}v(790,1289,2.4,.25),v(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[k,M]=t.atDistance(1313,p-.7);F(k,0,M,b(k,M)+.12,0,.02),g.order="XYZ";for(let E=0;E<4;E++)S(i,c,x(ji),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-E*.24,2.5+r.range(-.15,.15),.045,.21);for(let E of[-1,.05,1])for(let z of[-.3,.32])S(i,f,x(pa),0,E,-.05,z,.05,.5,.05);d.push({what:"jetty",x:k,z:M,radius:1.25})}{let k=l.LAYOUT.path.xCenter-1.25,M=n(k,-188);F(k,M,-188,.05),g.order="XYZ";for(let E of[-1,1])S(s,c,x(pa),M,E*.6,.66,0,.13,1.35,.13);for(let E=0;E<6;E++)S(s,c,x(pa),M,0,.26+E*.19,0,1.15,.183,.05);S(s,c,x(pa),M,0,.72,.05,1.3,.11,.05,0,0,.7),d.push({what:"gate",x:k,z:-188,radius:1.2})}for(let[p,k,M,E]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let z=n(p,k);F(p,z,k,r.range(0,3)),g.order="XYZ",S(s,f,x([.075,.066,.055]),z,0,M/2-.12,0,.055,M,.055,E,0,E*.6),d.push({what:"post",x:p,z:k,radius:.15})}let w=[0,1,2].map(p=>{let k=new o.IcosahedronGeometry(1,0),M=k.attributes.position;for(let E=0;E<M.count;E++){let z=.75+.45*a.noise2(M.getX(E)*3+p*11,M.getZ(E)*3+M.getY(E)*5+9);M.setXYZ(E,M.getX(E)*z,M.getY(E)*z*.65,M.getZ(E)*z)}return k.computeVertexNormals(),k});for(let p=0,k=0;p<420&&k<12e3;k++){let M=6-62*Math.pow(r(),1.4),E=l.LAYOUT.path.xCenter+r.range(-1.35,1.35),z=a.pathMask(E,M);if(r()>.06+3.2*z*(1-z)+.35*z)continue;let W=.01+.045*Math.pow(r(),3.5),H=n(E,M);F(E,H+W*.1,M,r.range(0,6.28)),g.order="XYZ";let D=r.range(.75,1.15);S(s,w[p%3],[.27*D,.21*D,.18*D],H,0,0,0,W,W,W*r.range(.7,1.3)),p++}let R=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return R.name="terrain props",R.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},R.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:s,material:R,places:d}}var $i=1500;async function Yi(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,l=new t.Group;l.name="terrain";let r=(p,k,M,E,{order:z=0,parent:W=l,tall:H=1.8}={})=>{let D=T=>{let A=new t.Mesh(T,M);return A.name=p,A.renderOrder=z,E&&A.layers.set(a.MAIN_ONLY),W.add(A),A},L=Vn(t,k,e.eye,$i,{grow:T=>T*H+.5}).map(T=>({mesh:D(T.geometry),block:T.block}));if(L.length===1)return e.culler.add(L[0].mesh,L[0].block),[L[0].mesh];k.boundingSphere||k.computeBoundingSphere();let G=D(k);return e.culler.addSet(G,L),[G,...L.map(T=>T.mesh)]},i=us(e),s=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,s),s.dispose();let d=[],c=new t.Group;c.name="ground",l.add(c);for(let p of ls(e)){let k=r(`ground ${p.name}`,p.geometry,i.material,p.mainOnly,{order:10,parent:c});p.name==="unmirrored"&&d.push(...k)}let f=ds(e),h=ps(e,f),y=fs(e,f,h.dry),g=e.mirrorNeed,[m,x]=Wn(t,y.trees.build(),(p,k,M,E,z,W,H,D,L)=>g.point(p,k,M)||g.point(E,z,W)||g.point(H,D,L)||g.point((p+E+H)/3,(k+z+D)/3,(M+W+L)/3)||g.point((p+E)/2,(k+z)/2,(M+W)/2)||g.point((E+H)/2,(z+D)/2,(W+L)/2)||g.point((H+p)/2,(D+k)/2,(L+M)/2)),S=[],F=[];if(m&&F.push(...r("far trees",m,y.treeMaterial,!1,{tall:3})),x){let p=r("far trees",x,y.treeMaterial,!0,{tall:3});F.push(...p),S.push(...p)}F.push(...r("right wood",y.wood.build(),y.treeMaterial,!0,{tall:3})),S.push(...d);let b=!0;r("waterside props",h.wet.build(),h.material,!1),r("props and farms",h.dry.build(),h.material,!0),o.add(l);let v=i.uniforms,w=(p,k,M)=>n.define({id:`terrain.${p}`,tab:"Terrain",label:k,...M});w("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:p=>v.uPathVis.value=p}),w("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:p=>v.uGroundTint.value.setRGB(...p)}),w("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:p=>v.uTexScale.value=p}),w("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:p=>v.uWetness.value=p});let R=(p,k,M,E)=>w(p,k,{min:0,max:1,step:.01,value:E,onChange:z=>M.value=z});return R("trackPatches","Track: grain gathered into damp and dry patches",v.uTrackPatches,0),R("trackRagged","Track: wandering edges and middle strip",v.uTrackRagged,0),R("bankLip","Far bank waterline: lighter, broken lip",v.uBankLip,0),R("ditchRim","Right ditch: rough near bank hides water",v.uDitchRim,1),w("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:p=>{for(let k of F)k.userData.on=p>.001,k.scale.y=Math.max(p,.001)}}),{group:l,ground:c,places:h.places,groundMaterial:i,update(){if(i.prepare(),g.lean!==b){b=g.lean;for(let p of S)p.layers.set(b?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(l),l.traverse(p=>p.geometry&&p.geometry.dispose()),i.material.dispose(),i.dispose(),y.treeMaterial.dispose(),h.material.dispose();for(let p of i.textures)p.dispose()}}}var $a={};ro($a,{TEXTURED:()=>va,create:()=>cl});var it=eo(Wt()),Kt=e=>e.isVector3?e:new it.Vector3(e[0],e[1],e[2]),ma=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,l=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=l*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,l,r){let i=new it.Vector3().subVectors(n,t).cross(new it.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],d=[0,1,2,0,2,3];s.forEach((c,f)=>this.vert(c,i,l[d[f]][0],l[d[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let l=t.map(Kt),r=l.length,i=[],s=[],d=this.rnd()*3,c=this.rnd()*3,f=.86+.14*this.rnd();for(let h=0;h<r;h++){let y=new it.Vector3().subVectors(l[Math.min(r-1,h+1)],l[Math.max(0,h-1)]).normalize(),g=Kt(Array.isArray(n[0])||n[0]?.isVector3?n[h]:n),m=g.clone().addScaledVector(y,-g.dot(y)).normalize(),x=new it.Vector3().crossVectors(y,m),[S,F]=typeof o=="function"?o(h/(r-1)):o,b=(v,w)=>l[h].clone().addScaledVector(m,v*S/2).addScaledVector(x,w*F/2);i.push([b(-1,-1),b(1,-1),b(1,1),b(-1,1)]),h&&(d+=l[h].distanceTo(l[h-1])),s.push([d/this.tile,S/this.tile,F/this.tile])}for(let h=0;h<r-1;h++)for(let y=0;y<4;y++){let g=(y+1)%4,m=s[h][1+y%2],x=c+y*.27;this.quad(i[h][y],i[h][g],i[h+1][g],i[h+1][y],[[x,s[h][0]],[x+m,s[h][0]],[x+m,s[h+1][0]],[x,s[h+1][0]]],f)}if(!a.open){let h=[[0,0],[.1,0],[.1,.1],[0,.1]],y=i[0],g=i[r-1];this.quad(y[3],y[2],y[1],y[0],h,f),this.quad(g[0],g[1],g[2],g[3],h,f)}}box(t,o,n,a,l){let r=Kt(t),[i,s]=l?l.map(Kt):[new it.Vector3(1,0,0),new it.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],i)}pole(t,o,n,a,l=7,r={}){let i=Kt(t),s=Kt(o),d=new it.Vector3().subVectors(s,i),c=d.length();d.normalize();let f=Math.abs(d.y)>.9?new it.Vector3(1,0,0):new it.Vector3(0,1,0);f.addScaledVector(d,-f.dot(d)).normalize();let h=new it.Vector3().crossVectors(d,f),y=this.rnd()*3,g=this.rnd()*3,m=.86+.14*this.rnd(),x=r.segs??1,S=r.bend??0,F=(b,v)=>{let w=v/x,R=b/l*Math.PI*2,p=n+(a-n)*w,k=f.clone().multiplyScalar(Math.cos(R)).addScaledVector(h,Math.sin(R)),M=i.clone().addScaledVector(d,c*w).addScaledVector(k,p);return M.y-=S*4*w*(1-w),[M,k,y+b/l*6.28*n/this.tile,g+c*w/this.tile]};for(let b=0;b<x;b++)for(let v=0;v<l;v++){let w=[F(v,b),F(v+1,b),F(v+1,b+1),F(v,b+1)];for(let R of[0,1,2,0,2,3])this.vert(w[R][0],w[R][1],w[R][2],w[R][3],m)}for(let b=1;b<l-1;b++){for(let v of[0,b+1,b])this.vert(F(v,0)[0],d.clone().negate(),v*.03,0,m);for(let v of[0,b,b+1])this.vert(F(v,x)[0],d,v*.03,0,m)}}grid(t,o,n,{wrap:a=!1,flip:l=!1}={}){let r=[];for(let h=0;h<=o;h++)for(let y=0;y<=t;y++)r.push(n(y,h));let i=(h,y)=>r[y*(t+1)+h],s=r.map(()=>new it.Vector3),d=[],c=new it.Vector3,f=new it.Vector3;for(let h=0;h<o;h++)for(let y=0;y<t;y++){let g=h*(t+1)+y,m=[g,g+1,g+t+2,g+t+1];for(let x of[[m[0],m[1],m[2]],[m[0],m[2],m[3]]]){let S=l?[x[0],x[2],x[1]]:x;c.subVectors(r[S[1]].p,r[S[0]].p),f.subVectors(r[S[2]].p,r[S[0]].p);let F=c.clone().cross(f);if(!(F.lengthSq()<1e-14)){for(let b of S)s[b].add(F);d.push(S)}}}if(a)for(let h=0;h<=o;h++){let y=s[h*(t+1)],g=s[h*(t+1)+t];y.add(g),g.copy(y)}for(let h of s)h.normalize();for(let h of d)for(let y of h)r[y].tint&&(this.tint=r[y].tint),this.sheltered=!!r[y].sheltered,this.vert(r[y].p,s[y],r[y].u,r[y].v,r[y].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,n,a=[0,0,1],l=[1,0,0],r=20,i=6){let s=Kt(t),d=Kt(a),c=Kt(l),f=new it.Vector3().crossVectors(d,c);this.grid(r,i,(h,y)=>{let g=h/r*Math.PI*2,m=y/i*Math.PI*2,x=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(f,Math.sin(g));return{p:s.clone().addScaledVector(x,o+n*Math.cos(m)).addScaledVector(d,n*Math.sin(m)),u:g,v:m}})}get triangles(){return this.pos.length/9}geometry(){let t=new it.BufferGeometry;return t.setAttribute("position",new it.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new it.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new it.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new it.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new it.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:ms,sin:gs,cos:Xi,min:ws,max:jt,abs:Po,floor:vs,sqrt:Zi,pow:C0}=Math,$t=(e,t,o)=>ws(o,jt(t,e)),_o=(e,t,o)=>e+(t-e)*o,oo=(e,t,o)=>{let n=$t((o-e)/(t-e),0,1);return n*n*(3-2*n)},Nt={from:-.05,past:.03,over:1.045};function ys({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:l=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),s=n*Nt.over,d=o+Nt.past-Nt.from,c=1/Nt.over,f=-Nt.from/d,h=1-Nt.past/d,y=64,g=Float32Array.from({length:y*y},()=>l()),m=(z,W)=>{let H=vs(z),D=vs(W),L=z-H,G=W-D,T=H&y-1,A=H+1&y-1,N=(D&y-1)*y,P=(D+1&y-1)*y,B=L*L*(3-2*L),_=G*G*(3-2*G);return _o(_o(g[N+T],g[N+A],B),_o(g[P+T],g[P+A],B),_)},x=[1/3,2/3,1].map((z,W)=>({u:z*c,w:.07*(W===2?1.1:.9+.3*l())/s,bow:.012*r*(l()-.5),ph:l()*6})),S=Array.from({length:a},(z,W)=>{let H=W===0||W===a-1;return{v:_o(f+.004,h-.003,W/(a-1))+(H?0:r*(l()-.5)*.12/d),w:.064*(.75+.5*l())/d,tilt:r*(l()-.5)*.09/d,over:c+(.02+l()*.05)/s}}),F=.905*c,b=o-.5,v=1.75,w=.62,R=2.45,p=z=>{let W=(1.1-Zi(jt(0,1.21-.4*z)))/.2;return(1-W)*(1-W)*v+2*W*(1-W)*R+W*W*w},k=z=>b-.16*gs(ms*z),M=[.31,.62].map(z=>z*F),E=Array.from({length:e},(z,W)=>{let H=$t((W+.5)/e/F,0,1);return{hub:p(H),tip:k(H)}});for(let z=0;z<t;z++){let W=(z+.5)/t,H=(W-f)*d,D=S.filter(G=>(Po(W-G.v)-Po(G.tilt)*.5)*t<G.w*t*.95+3),L=.006*c*(.5+.5*Xi(W*t*(2*ms)/(t/16)));for(let G=0;G<e;G++){let T=(G+.5)/e,A=0,N=0;if(W>=f-.002&&W<=h+.004){for(let xe of x){let ie=Po(T-(xe.u+xe.bow*gs(W*9+xe.ph)))*e,Ee=xe.w*e/2;A=jt(A,$t(Ee-ie+.5,0,1)),N=jt(N,1-oo(Ee*.6,Ee*1.9+1.5,ie))}N=jt(N,1-oo(1.5,5,T*e))}for(let xe of D){if(T>xe.over)continue;let ie=Po(W-(xe.v+xe.tilt*(T-.5)))*t,Ee=xe.w*t/2;A=jt(A,$t(Ee-ie+.5,0,1)),N=jt(N,1-oo(Ee*.6,Ee*1.9+2,ie))}let{hub:P,tip:B}=E[G],_=$t((F-L-T)*e+.5,0,1),V=$t((H-P)/d*t+.5,0,1),O=$t((B-H)/d*t+.5,0,1),K=_*V*O,X=ws((F-L-T)*s,T*s+.03,H-P,B-H),ee=1-oo(.035,.06,X),te=0;for(let xe of M)te=jt(te,1-oo(.012,.028,Po(T-xe)*s));let ae=.985+.03*(m(G*.9,z*.9)-.5)+.012*(((G>>1)+(z>>1))%2),Me=.86+.14*oo(.15,.75,m(T*5.5+3.1,W*14+1.7)*.6+m(T*1.9,W*46)*.4),Be=1-.16*(1-oo(0,.9,H-P))-.07*(1-oo(0,.25,X)),ge=1-.05*N,ze=ae*Me*Be*ge*(1-.07*te)*(1-.05*ee),Ce=.8+.4*m(T*40+9,W*300+5),Ie=.78+.22*m(T*9+7,W*60+2),$e=K*Ie*Me*(1-.45*ee)*(1-.4*te)*(1-.72*N),De=(z*e+G)*4,Pe=jt(K,A);i[De]=$t(_o(Ce,ze,K),0,1)*255,i[De+1]=K*255,i[De+2]=$t($e,0,1)*255,i[De+3]=Pe*255}}return{data:i,width:e,height:t}}var bs=eo(Wt());var{PI:rt,sin:yt,cos:et,min:Ua,max:Io,abs:No,pow:xo,round:ks}=Math,ao=(e,t,o)=>Ua(o,Io(t,e)),Je=(e,t,o)=>e+(t-e)*o,It=(e,t,o)=>{let n=ao((o-e)/(t-e),0,1);return n*n*(3-2*n)},be=(e,t,o)=>new bs.Vector3(e,t,o);function Ka(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,l]=e[n],[r,i]=e[n+1],s=r-a,d=n?(i-e[n-1][1])/(r-e[n-1][0]):(i-l)/s,c=n+2<o?(e[n+2][1]-l)/(e[n+2][0]-a):(i-l)/s,f=(t-a)/s,h=f*f,y=h*f;return(2*y-3*h+1)*l+(y-2*h+f)*s*d+(-2*y+3*h)*i+(y-h)*s*c}}var xt=2.2,Qi=Ka([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function Ms(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:l=1,drop:r=0,droop:i=0}={}){let s=e.hub-2.24,d=f=>t*Qi(Je(2.2,11.65,(f-xt)/(s-xt)));return{k:t,top:s,R:d,profile:f=>Je(el(f),.96*xo(Io(0,1-xo(f,n)),.5),o*It(0,.2,f)),capW:t*a,capH:l,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:f=>d(f)*et(rt/8)}}function Ss(e,t,o){let n=e-ks(e/(rt/4))*(rt/4),a=t*et(rt/8)/et(n),l=t*(1-o),r=ao(.5+(l-a)/(2*.022*t),0,1);return Je(l,a,r)-.022*t*r*(1-r)}function Ts(e,t,o,{cols:n=12,rows:a=40,off:l=[0,0],tip:r=[0,0],relief:i=1}){let s=n*8,d=(g,m,x)=>{let S=ao((x-xt)/(t.top-xt),0,1);return be(l[0]+r[0]*S+yt(g)*m,x,l[1]+r[1]*S+et(g)*m)},{top:c,R:f}=t,h=[[.62,xt+.3],[.5,xt+.06],[.3,xt-.03],[.12,xt-.02],[.02,xt+.06]],y=a+h.length;return e.grid(s,y,(g,m)=>{let x=g/s*rt*2,S=g%s/s,F,b=0;if(m<h.length)b=h[m][0],F=h[m][1];else{let L=(m-h.length)/a;F=Je(xt+.16,c,L)}let v=S*8,w=o(v*2.2+3,F*.7)-.5,R=o(v*9,F*2.6+40)-.5,p=m<h.length?(o(v*14,90)-.5)*.18*i:0,k=Ss(x,f(Io(F,xt)),.012)-b+(w*.13+R*.05)*i,M=Je(.55,1,It(0,1.5,c-F)),E=m<h.length-1?.55:Je(.85,1,It(0,.5,F-xt)),z=.78+.45*(o(v*6+7,F*.22)-.5)+.6*(o(v*1.3,F*.35+20)-.5),W=o(v*.9+60,F*.22+5)-.5,H=[1+.7*W,1,1+1.1*W],D=.5*(o(v*1.7+11,F*.45)-.5);return{p:d(x,k,F+p),u:g/s*14+D,v:F/2,k:Ua(1.1,z)*M*E,tint:H,sheltered:m<h.length}},{wrap:!0}),d}function zs(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,l=[-.6,0,.5,1.3,xt+.32];e.grid(a,l.length-1,(r,i)=>{let s=r/a*rt*2,d=l[i],c=s-ks(s/(rt/4))*(rt/4),f=t.k*Je(5.42,5.25,ao(d/xt,0,1))*et(rt/8)/et(c);return{p:be(o[0]+yt(s)*f,d,o[1]+et(s)*f),u:r/a*16,v:d/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function Cs(e,t,{off:o=[0,0],front:n=0}){let l=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,s)=>{let d=i/48*rt*2,c=Ss(d,r[s]*t.k*1.01,.04);return{p:be(o[0]+yt(d)*c,l[s],o[1]+et(d)*c),u:i/48*14,v:l[s]/1.5,k:[.6,1,.9,.55][s]*Je(1,.3,It(.9,.975,et(d-n+.12))),sheltered:!0}},{wrap:!0})}function Bo(e,t,o){let n=t*rt/180,a=be(yt(n),0,et(n)),l=be(et(n),0,-yt(n));return{N:a,X:l,at(r,i,s=0,d=null){let c=(d??(i<xt?e.k*Je(5.42,5.25,i/xt)*et(rt/8):e.apothem(i)))+s;return be(o[0],i,o[1]).addScaledVector(a,c).addScaledVector(l,r)}}}var ja=[.7,.68,.61],Oa=[.12,.09,.06],Ji=[.035,.034,.036];function Go(e,t,o,n,a,l,r){let i=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),d=Io(i.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,c=(y,g,m=0)=>o.at(y,g,m,d),f=be(0,1,0);t.color=[.055,.044,.035],t.beam([c(n,a-r/2-.1,-.3),c(n,a+r/2+.1,-.3)],[l+.2,.62],o.X),e.color=Ji,e.beam([c(n,a-r/2,.012),c(n,a+r/2,.012)],[l,.03],o.X),e.color=Oa;let h=.065;for(let y of[-1,1])e.beam([c(n+y*l/2,a-r/2,.03),c(n+y*l/2,a+r/2,.03)],[h,.06],o.X);e.beam([c(n-l/2-.03,a+r/2,.03),c(n+l/2+.03,a+r/2,.03)],[h,.06],f),e.beam([c(n-l/2-.1,a-r/2-.03,.06),c(n+l/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([c(n,a-r/2,.03),c(n,a+r/2,.03)],[.035,.035],o.X),e.beam([c(n-l/2,a,.03),c(n+l/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([c(n,a-r*.4,.05),c(n,a-r*.05,.05)],[l*.42,.02],o.X),t.beam([c(n+l/2+.28,a-r/2,.03),c(n+l/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([c(n-l/2-.22,a+r/2+.17,.06),c(n+l/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function Rs(e,t,o,n,a,l){let r=be(0,1,0);e.detail=t.detail=o.detail=.45;let i=(b,v,w,R)=>{let p=n.k*5.4*et(rt/8)+.03,k=(E,z,W=0)=>b.at(E,z,W,p);t.color=[.06,.047,.037];let M=5;for(let E=0;E<M;E++){let z=v-R/2+(E+.5)*R/M;t.beam([k(z,.28,0),k(z,.28+w,0)],[R/M-.015,.06+.012*(E%2)],b.X)}for(let E of[.65,.28+w-.4])t.beam([k(v-R/2,E,.05),k(v+R/2,E,.05)],[.13,.05],r);e.color=Oa;for(let E of[-1,1])e.beam([k(v+E*(R/2+.05),.1,.03),k(v+E*(R/2+.05),.33+w,.03)],[.1,.12],b.X);e.beam([k(v-R/2-.12,.35+w,.03),k(v+R/2+.12,.35+w,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let E=0;E<7;E++)o.beam([k(v-R/2-.45,.22,.14+E*.2),k(v+R/2+.45,.22,.14+E*.2)],[.18,.05],b.N);for(let E of[-1,0,1])o.beam([k(v+E*(R/2+.2),.1,.05),k(v+E*(R/2+.2),.1,1.4)],[.12,.16],b.X);o.beam([k(v-R/2-.2,.08,1.62),k(v+R/2+.2,.08,1.62)],[.3,.07],b.N)},s=Bo(n,45,a);i(s,1.3,1.85,1),i(Bo(n,225,a),0,1.85,1.1),Go(e,t,s,.12,3.95,.62,.68),Go(e,t,s,0,6.75,.55,.6),Go(e,t,Bo(n,180,a),.1,5.2,.55,.62),Go(e,t,Bo(n,270,a),0,4.4,.6,.66),Go(e,t,Bo(n,225,a),0,5.6,.6,.66),e.detail=.6;let d=.52,c=b=>[s.at(b,0,1,n.k*5.42*et(rt/8)),s.at(b,3.95,.12)],[f,h]=c(-.4),[y,g]=c(.4);for(let[b,v,w]of[[0,d,[.5,.48,.42]],[d,1,Oa]]){e.color=w;for(let[R,p]of[[f,h],[y,g]])e.beam([R.clone().lerp(p,b),R.clone().lerp(p,v)],[.06,.1],s.X);for(let R=1;R<14;R++){let p=R/14;p>b&&p<=v&&e.pole(f.clone().lerp(h,p),y.clone().lerp(g,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:m,r:x}=l,S=(b,v,w)=>be(0,v,0).addScaledVector(x,b).addScaledVector(m,w);e.detail=.75,e.color=[.6,.57,.5],e.pole(S(-5.5,.2,3.5),S(-4.7,3.75,3.15),.075,.06,7),e.pole(S(-5.65,1.75,3.45),S(-5,1.1,3.4),.04,.04,6);let F=-4.35;for(let b of[4.9,5.5])e.beam([S(F,-.2,b),S(F,.5,b)],[.2,.14],x);e.beam([S(F-.35,.5,5.2),S(F+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([S(-4,.3,5.3),S(-3.2,1.45,5.2)],[.42,.3],m),e.color=ja,e.beam([S(-3.2,1.45,5.2),S(-2.95,2,5.2)],[.3,.24],m)}function Es(e,t,o,n,a){t.detail=e.detail=.7;let l=[];for(let r=0;r<9;r++){let i=rt*.5+rt*(r+.5)/9;l.push([et(i-rt/2+rt/2)*9.6,-yt(i-rt/2)*9.6])}l.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of l){let s=be(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,i),d=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,d-.5,s.z],[s.x,d+.2,s.z],.13,.12,8),e.color=ja,e.pole([s.x,d+.2,s.z],[s.x,d+.36,s.z],.128,.11,8)}}function Ds(e,t,o,n){let{n:a,r:l}=t,{rnd:r}=e,i=(h,y,g)=>{let m=be(0,0,0).addScaledVector(l,h).addScaledVector(a,g);return m.y=o(m.x,m.z)+y,m},s=be(0,1,0);e.detail=.4;let d=n*3.6,c=n*7.8;e.color=[.06,.045,.035],e.beam([i(d,1.1,2.6),i(c,.55,2.6)],h=>[Je(3,1.7,h),2.4],s),e.color=[.075,.05,.036],e.beam([i(d-n*.3,2.75,2.6),i((d+c)/2,1.95,2.6),i(c+n*.35,1.35,2.7)],[2.9,.16],a);for(let h=0;h<6;h++){let y=-n*(5.1+h*.45);e.color=[.1,.07,.05].map(g=>g*r.range(.7,1.2)),e.beam([i(y,-.2,3.2),i(y+r.range(-.1,.1),r.range(.7,1.5)*(1-h*.09),3.2)],[.5,.9],l)}e.color=[.13,.1,.075];let f=null;for(let h=0;h<13;h++){let y=-11+h*1.85+r.range(-.3,.3),g=r.range(.95,1.35),m=6.6+r.range(-.25,.25);if(e.beam([i(y,-.3,m),i(y+r.range(-.12,.12),g,m)],[.14,.12],l),f&&r()<.8)for(let x of[.45,.85])e.beam([i(f[0],x,f[1]),i(y,x+r.range(-.12,.08),m)],[.09,.05],s);f=[y,m]}}var el=Ka([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),wt=3.05,xs=(e,t)=>e-.62*t*t*It(0,wt,e),qa=-5.45;function Ho(e,t){let o=ao((-t-1)/4.45,0,1),n=xo(1-xo(o,6),.5),a=e.capW*Je(3.42,3.16,It(-1,wt,t))*n,l=Ka([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*l*xo(1-xo(o,7),.62)}}function As(e,t,o,n,a,{slices:l=40,across:r=40,dx:i=0,relief:s=1,hero:d=!0}){let c=n.eave,f=v=>c-n.droop*v,h=(v,w,R=0)=>{let{w:p,h:k}=Ho(n,v),M=1-No(w),E=M<=0?0:.5-.5*et(rt*M),z=n.profile(E)*p*(w<0?-1:1);return be(i+z*(1-R/3),f(v)+E*k*(1-R/4),xs(v,E))},y=v=>{let w=1-v/l;return Je(wt,qa,w*(1.6-.6*w))};e.detail=0;let g=[];for(let v=0;v<=l;v++)g.push(y(v));g[0]=qa+.001,e.grid(r,l,(v,w)=>{let R=v/r*2-1,p=h(g[w],R),k=g[w],M=ao((p.y-c)/3.9,0,1),E=(a(p.z*1.1+5,R*4+50)-.5)*.14+(a(p.z*4+9,R*11+70)-.5)*.05,z=be(i,c+1.2,ao(p.z,-3,1.5)),W=p.clone().sub(z).normalize();p.addScaledVector(W,E*s),(v===0||v===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let H=.84+.3*(a(p.z*3+2,R*1.5+8)-.5)+.25*(a(p.z*.8,R*2+15)-.5),D=k>-3?k/2:-1.5-(rt/2-Math.atan2(No(p.x-i)+1e-4,-(k+3)))*1.6;return{p,u:D,v:M*2.4,k:Ua(1,H)*Je(.8,1,It(0,.12,M))}},{flip:!0}),e.grid(r,2,(v,w)=>{let R=v/r*2-1,p=h(wt,R,w===0?0:.32);return p.z+=[0,.03,-.45][w],{p,u:R*3,v:w*.15,k:[.9,.7,.5][w],sheltered:!0}},{flip:!0}),e.grid(1,l,(v,w)=>{let{w:R}=Ho(n,g[w]);return{p:be(i+(v?1:-1)*R*.985,f(g[w])+.03,g[w]),u:v,v:g[w]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let m=d?13:5,x=Ho(n,wt).w*.95,S=Ho(n,wt).h,F=v=>{let w=0,R=1,p=No(v)/(Ho(n,wt).w*.965);for(let k=0;k<18;k++){let M=(w+R)/2;n.profile(M)>p?w=M:R=M}return w*S*.985};for(let v=0;v<m;v++){let w=Je(-x,x,v/m),R=Je(-x,x,(v+1)/m),p=wt-.34+(d?.03*(v%2):0),k=.8+.2*a(v*3.3,4);t.color=[.066*k,.051*k,.039*k];let M=f(wt)-.12-.12*It(x,x*.6,No(w+R)/2),E=be(i+w,M,p),z=be(i+R,M,p),W=G=>xs(wt,G/S)-wt,H=be(i+R,f(wt)+F(R),p+W(F(R))),D=be(i+w,f(wt)+F(w),p+W(F(w))),L=v*.37;if(t.quad(E,z,H,D,[[L,0],[L+.13,0],[L+.13,(H.y-M)/2],[L,(D.y-M)/2]]),d){let G=be(0,0,-.04);t.quad(z,z.clone().add(G),H.clone().add(G),H,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(E.clone().add(G),E,D,D.clone().add(G),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let b=(v,w,R,p,k,M)=>{o.color=M;let E=14,z=be(i+v,w,wt+.32),W=be(0,0,1),H=D=>{let L=D/E*rt*2,G=.62-.38*et(L)*k;return be(z.x+et(L)*R,w+yt(L)*p*G+.12*et(L)*k,z.z)};for(let D=0;D<E;D++)for(let L of[z,H(D),H(D+1)])o.vert(L,W,0,0)};t.color=[.05,.04,.032],t.detail=d?.3:.4,t.beam([be(i-x*.72,c+.22,wt+.2),be(i,c+.24,wt+.24),be(i+x*.72,c+.22,wt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,d&&(b(-.62,c+.22,.72,.36,-1,[.6,.55,.52]),b(1.3,c+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([be(i-x*.84,c+.02,wt+.3),be(i+x*.84,c+.02,wt+.3)],[.06,.03],[0,1,0]))}function Ls(e,t,o,{dx:n=0,layout:a={},hero:l=!0,sides:r=7,fat:i=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},d=o.eave,c=[.22,.18,.14],f=(b,v,w)=>b.clone().addScaledVector(v.clone().sub(b).normalize(),-w);e.color=c,e.detail=.15;let h=be(n,.55,s.foot),y=o.hub-1.12;e.beam([be(n-s.spruit,y,s.spruitZ),be(n,y,s.spruitZ),be(n+s.spruit,y,s.spruitZ)],b=>{let v=1-No(b-.5);return[.34*i*(.4+.6*v),.36*i*(.4+.6*v)]},[0,0,1]);let g=d+.3;e.beam([be(n-s.short,g,s.shortZ),be(n+s.short,g,s.shortZ)],[.28*i,.28*i],[0,0,1]);let m=be(n,d+.75,qa+1);e.shade=(b,v)=>Je(.62,1,It(0,1.4,d+.2-v)),e.pole(h.clone().add(be(0,-.1,-.12)),m,.24*i,.17*i,r+1,{segs:l?4:1}),e.shade=null;for(let b of[-1,1]){e.detail=.2;let v=be(n+b*(s.spruit-.3),y,s.spruitZ-.2),w=h.clone().add(be(b*.22,.05,.1));e.pole(w,f(v,w,.5),.135*i,.115*i,r,{segs:l?4:1,bend:.1}),e.detail=.35;let R=be(n+b*(s.short-.25),g,s.shortZ-.18),p=h.clone().lerp(m,.09).add(be(b*.2,0,0));e.pole(p,f(R,p,.45),.105*i,.09*i,r,{segs:l?3:1,bend:.05})}if(!l&&!a.wheel)return;e.detail=l?.55:.5;let x=be(n,1.35,s.foot-.35),S=.42,F=l?16:8;e.pole(x.clone().add(be(-.55,0,0)),x.clone().add(be(.75,0,0)),.13,.11,8),e.ring(x.clone().add(be(S,0,0)),.78,.055,[1,0,0],[0,1,0],F,l?6:4);for(let b=0;b<8;b++){let v=b*rt/4+.2,w=be(0,et(v),yt(v));e.pole(x.clone().add(be(S,0,0)),x.clone().add(be(S,0,0)).addScaledVector(w,1.08),.035,.03,5)}for(let b of[-.42,.18])e.beam([be(n+b,.05,s.foot+.1),be(n+b,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([be(n-.7,.12,s.foot-.1),be(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Fs(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var tl=[.055,.043,.034],ol=[.05,.04,.032],al=[.19,.125,.09];function Ps(e,t,o,n,a){let{segs:l,r0:r=2.05,lead:i,board:s,slim:d=[1,1,1,1],edge:c,twist:f,hero:h,rnd:y}=a,g=S=>ao((S-r)/(n-r),0,1),m=S=>Je(...s,g(S)),x=S=>Je(...c,g(S));for(let S=0;S<4;S++){let F=D=>Je(...i,g(D))*d[S],b=S*rt/2,v=S%2?-.2:.2,w=(D,L,G)=>{let T=Je(...f,g(L))*rt/180,A=L<r?T*It(1,r,L):T,N=D*et(A)+G*yt(A),P=-D*yt(A)+G*et(A)+v;return be(N*et(b)-L*yt(b),N*yt(b)+L*et(b),P)},R=D=>w(1,D,0).sub(w(0,D,0)),p=(D,L,G,T,A)=>Array.from({length:A+1},(N,P)=>w(D(Je(G,T,P/A)),Je(G,T,P/A),L)),k=(D,L,G)=>Array.from({length:G+1},(T,A)=>R(Je(D,L,A/G))),M=be(-yt(b),et(b),0);e.detail=0,e.color=tl;let E=be(et(b),yt(b),0);e.beam([0,.5,1].map(D=>be(-yt(b)*D*n,et(b)*D*n,v)),D=>[Je(.46,.24,D),Je(.36,.17,D)],E);let z=h?3:1,W=1.85;for(let D=0;D<z;D++){let L=P=>Je(F(P),m(P),(D+.5)/z),G=P=>(m(P)-F(P))/z+(h?.02:0),T=.8+.4*y();e.color=ol.map(P=>P*T);let A=W+(h?y()*.12:0),N=n+(h?(y()-.5)*.12:0);e.beam(p(L,.215-.022*D,A,N,l),P=>[G(Je(A,N,P)),.045],k(A,N,l))}o.detail=0,o.color=al;let H=Io(8,l*2);o.grid(1,H,(D,L)=>{let G=Je(r+Nt.from,n+Nt.past,L/H);return{p:w(D?Je(m(G),x(G),Nt.over):m(G),G,0),u:D,v:L/H}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([M.clone().multiplyScalar(1.72).setZ(v),M.clone().multiplyScalar(1.8).setZ(v)],[.465,.37],E))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([be(0,0,-.55),be(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,h?12:6),t){t.detail=.25,t.color=ja,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let S=0;S<4;S++){let F=S*rt/2+.6;t.pole([et(F)*.02,yt(F)*.02,.49],[et(F+.5)*.17,yt(F+.5)*.17,.49],.04,.03,5)}}}var ga=Math.PI/180,_s={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Bs=[.195,.135,.107],nl=[.115,.078,.055],sl=[.2,.12,.085],rl=[.76,.4,.12],Gs=[.15,.75,1],Hs=[1,.2,.05],il=[.74,.7,.62],ll=.13;async function cl(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:l}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,s=[],d=hl(e),c=n.CAMERA.position,f=ys({rnd:e.rng("windmill-sailcloth")}),h=new t.DataTexture(f.data,f.width,f.height,t.RGBAFormat);h.wrapS=h.wrapT=t.ClampToEdgeWrapping,h.magFilter=t.LinearFilter,h.minFilter=t.LinearMipmapLinearFilter,h.generateMipmaps=!0,h.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0;let y={value:new t.Vector3(...il)},g={value:.3},m={value:.5};for(let v of n.MILLS){let w=n.millFrame(v),R=e.rng(`windmill-${v.id}`),p=_s[v.id]??_s.mill3,k=v.detail==="hero",M=v.detail==="mid",E=Ms(v,p.k,p.cap),z={value:1},W={value:new t.Vector2},H={},D={value:new t.Vector3(0,0,v.radius)},L={value:new t.Vector3(v.x,v.ground,v.z)},G={value:new t.Vector4(E.apothem(2.2)*1.04,E.apothem(E.top)*1.04,E.top,3.4*E.capH)},T={body:Gs.map(ie=>ie*(p.air??0)),cap:Gs.map((ie,Ee)=>.2*ie*(p.air??0)+.3*Hs[Ee]*(p.bleed??0)),yard:[0,0,0],sails:Hs.map(ie=>ie*(p.bleed??0))},A=(ie,Ee)=>{var We;return H[We=`${ie}-${Ee}`]??(H[We]=pl(e,ie,Ee,Ee==="sail"?{map:h}:k?d[Ee]:null,{uDetail:z,uHaze:W,uSag:D,uAir:{value:new t.Vector3(...T[ie])},uSailColor:y,uSailLight:g,uSailBright:m,uMill:L,uMillShape:G}))},N={body:{},yard:{},cap:{},sails:{}},P=(ie,Ee)=>{var Qe;let We=k||Ee==="sail"?Ee:"plain";return(Qe=N[ie])[We]??(Qe[We]=new ma(R))},B=(ie,Ee,We,Qe)=>{let ct=P(ie,Ee);return ct.detail=0,ct.shade=null,ct.tile=Qe??1.5,ct.color=We,ct},_=new t.Vector3(c[0]-v.x,0,c[2]-v.z).normalize(),V=new t.Vector3(_.z,0,-_.x),O=k?-.18:0,K=k?-.2:0,X=[V.x*O,V.z*O],ee=[V.x*K,V.z*K],te=k?{cols:14,rows:44,relief:1}:M?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Ts(B("body","thatch",Bs,2),E,i,{...te,off:X,tip:ee}),zs(B("body","brick",sl,2),E,{off:X,cols:k?4:2}),Cs(B("body","paint",rl),E,{off:[X[0]+ee[0],X[1]+ee[1]],front:(v.yawDeg-p.turn)*ga});let ae={n:_,r:V},Me=(ie,Ee)=>e.groundHeight(v.x+ie,v.z+Ee)-v.ground;if(k){let ie=P("body","paint"),Ee=P("body","wood_weathered");Rs(ie,P("body","wood_tarred"),Ee,E,X,ae),Es(ie,Ee,E,ae,Me)}else Ds(B("yard","wood_weathered"),ae,Me,p.clutter);let Be=k?{slices:44,across:44,relief:1}:M?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},ge=O+K;As(B("cap","thatch",k?nl:Bs,2),P("cap","wood_tarred"),P("cap","paint"),E,i,{...Be,dx:ge,hero:k}),Ls(P("cap","wood_weathered"),P("cap","wood_tarred"),E,{dx:O,layout:p.tail,hero:k,sides:k?8:M?6:4,fat:k?1.15:M?1:1.15}),(k||M)&&Fs(P("cap","paint"),E,ge),Ps(P("sails","wood_weathered"),k||M?P("sails","paint"):null,P("sails","sail"),v.radius,{segs:k?10:M?5:3,...p.sail,hero:k,rnd:R});let ze=new t.Group;ze.name=v.id;let Ce=new t.Group;Ce.rotation.y=p.turn*ga;let Ie=new t.Group,$e=new t.Group;$e.position.set(0,v.hub,n.MILL_HUB_OFFSET),$e.rotation.x=-w.tilt;let De=new t.Group;$e.add(De),Ie.add($e),ze.add(Ce,Ie),r.add(ze);let Pe=0,xe=0;for(let[ie,Ee]of[["body",Ce],["yard",ze],["cap",Ie],["sails",De]])for(let We in N[ie]){let Qe=N[ie][We];if(!Qe.pos.length)continue;k&&d[We]&&(Qe.col=Qe.col.map((C,U)=>C/ul[We][U%3]));let ct=new t.Mesh(Qe.geometry(),A(ie,We));ct.name=`${v.id}-${ie}-${We}`,Ee.add(ct),Pe+=Qe.triangles,xe++}s.push({m:v,f:w,root:ze,cap:Ie,sails:De,mats:H,uDetail:z,uHaze:W,uSag:D,uMill:L,uMillShape:G,haze:p.haze,triangles:Pe,calls:xe,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let x=!1,S=()=>{let v=a.get("mills.select");return v==="All"?s:[s[Number(v.slice(5))-1]]},F=(v,w)=>R=>{if(!x)for(let p of S())p.set[v]=R,w?.(p,R)},b=(v,w,R,p,k)=>a.define({id:`mills.${v}`,tab:"Windmills",label:w,...p,onChange:F(R,k)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((v,w)=>`Mill ${w+1}`)],onChange(){let v=S()[0].set;x=!0;for(let[w,R]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${w}`)&&a.set(`mills.${w}`,v[R]);x=!1}}),b("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),b("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),b("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),b("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(v,w)=>{for(let R in v.mats)v.mats[R].color.setScalar(w*Ns)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:v=>m.value=v}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:v=>g.value=v}),b("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(v,w)=>{v.uDetail.value=w;for(let R in v.mats)v.mats[R].normalMap&&v.mats[R].normalScale.setScalar(w)}),{group:r,solids:()=>s.map(v=>{let w=v.uMillShape.value,R=v.sails.matrixWorld.elements;return{foot:v.root.position.toArray(),base:w.x,neck:w.y,top:w.z,cap:w.w,hub:[R[12],R[13],R[14]],axis:[R[8],R[9],R[10]],sails:v.m.radius}}),rotors:s.map(v=>v.sails),stats:s.map(({m:v,triangles:w,calls:R})=>({id:v.id,triangles:w,calls:R})),update(v,w){let R=l.uWindSpeed.value/n.WIND.speed,p=l.uGroundScale.value;for(let k of s){let M=l.uHaze.value.x,E=n.ATMOSPHERE.hazeDensity;k.uHaze.value.set(Math.min(M,E)*k.haze+Math.max(0,M-E),l.uHaze.value.y);let z=k.m.rpm*2*Math.PI/60*k.set.speed*R;k.spin=e.isShot?z*w:(k.spin+z*v)%(2*Math.PI),k.sails.rotation.z=(k.m.bladeDeg+k.set.angle)*ga+k.spin;let W=4*ll/k.m.radius**2;k.uSag.value.x=-Math.sin(k.sails.rotation.z)*W,k.uSag.value.y=-Math.cos(k.sails.rotation.z)*W,k.cap.rotation.y=k.f.yaw+k.set.turn*ga,k.root.position.set(k.m.x,k.m.ground*p,k.m.z),k.uMill.value.copy(k.root.position)}},dispose(){o.remove(r),r.traverse(v=>v.geometry?.dispose());for(let v of s)for(let w in v.mats)v.mats[w].dispose();for(let v in d)for(let w of Object.values(d[v]))w.dispose();h.dispose()}}}var va=["thatch","brick","wood_tarred","wood_weathered"],ul={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function hl(e){let t={};for(let o of va)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var dl=`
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
}`,fl=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Ns=.5;function pl(e,t,o,n,a){let l={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:l,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(Ns),i.name=`mill-${o}`;let s=o==="brick",d=(o==="thatch"||o==="plain"||s)&&t!=="sails";return i.onBeforeCompile=c=>{Object.assign(c.uniforms,a),e.addSharedUniforms(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),f.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(f.push(fl),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?dl:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${f.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${d}-${s}-${o.startsWith("wood")}-${r}`,i}var ln={};ro(ln,{create:()=>Ml});var ko=eo(Wt()),J=(e=0,t=0,o=0)=>new ko.Vector3(e,t,o),Vs=J(0,1,0),Rt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,l=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),l,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let d=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-d:d),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],l=J();for(let r=0;r<t.length;r++){l.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(l.y)>.95?J(1,0,0):J().crossVectors(l,Vs).normalize(),s=J().crossVectors(l,i).normalize();i.crossVectors(s,l);let d=[];for(let c=0;c<3;c++){let f=c/3*Math.PI*2,h=J().addScaledVector(i,Math.cos(f)).addScaledVector(s,Math.sin(f));d.push(this.vert(t[r],h.clone().multiplyScalar(o[r]),h,{...n,ref:Math.max(o[0],1e-4)}))}a.push(d)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let s=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][s]),this.tri(a[r][s],a[r+1][i],a[r+1][s])}}strip(t,o,n){let a=null;for(let l=0;l<t.length;l++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},i=n.fray?l/(t.length-1):0,s=[this.vert(t[l],J(-o[l],0,0),J(0,0,1),r,void 0,-1,i),this.vert(t[l],J(o[l],0,0),J(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,l,r){let i=[];for(let s=0;s<=n;s++){let d=r.low+(Math.PI/2-r.low)*s/n,c=[],f=s===n?1:o;for(let h=0;h<f;h++){let y=(h+s*.5)/o*Math.PI*2,[g,m]=a(y,d),x=J(t.x+Math.cos(y)*Math.cos(d)*g,t.y+Math.sin(d)*m,t.z+Math.sin(y)*Math.cos(d)*g),S=J(Math.cos(y)*Math.cos(d)/g,Math.max(0,Math.sin(d))/m,Math.sin(y)*Math.cos(d)/g).normalize();c.push(this.vert(x,J(),S,{...r,ref:1,color:l(x)},void 0,r.soft?1-s/n:0))}i.push(c)}for(let s=0;s<n;s++)for(let d=0;d<o;d++){let c=(d+1)%o,f=i[s+1];this.tri(i[s][d],f[d%f.length],i[s][c]),f.length>1&&this.tri(i[s][c],f[d],f[c])}}blade(t,o,n,a,l=ml){let r=t.length,i=null,s=J(),d=c=>a.fade?c<1-a.fade?Ya*c/(1-a.fade):Ya+(1-Ya)*(c-1+a.fade)/a.fade:0;for(let c=0;c<r;c++){let f=c/(r-1);s.copy(t[Math.min(c+1,r-1)]).sub(t[Math.max(c-1,0)]).normalize();let h=J().copy(n).addScaledVector(s,-n.dot(s)).normalize(),y=a.normal||J().crossVectors(h,s).normalize(),g=(a.flutter||0)*f*f,m={...a,ref:o};if(c===r-1){let x=this.vert(t[c],J(),y,m,g,0,1);this.tri(i[0],i[1],x)}else{let x=o*l(f),S=[this.vert(t[c],h.clone().multiplyScalar(-x),y,m,g,-1,d(f)),this.vert(t[c],h.clone().multiplyScalar(x),y,m,g,1,d(f))];i&&(this.tri(i[0],i[1],S[0]),this.tri(S[0],i[1],S[1])),i=S}}}leaf(t,o,n,a,l,r){let i=J().copy(t).addScaledVector(o,a*.42),s=J().copy(t).addScaledVector(o,a);s.y-=a*.12;let d=J().copy(n).addScaledVector(o,-n.dot(o)).normalize(),c=r.normal||J().crossVectors(d,o).normalize(),f={...r,ref:l},h=this.vert(t,J(),c,f,0),y=this.vert(i,d.clone().multiplyScalar(l),c,f,(r.flutter||0)*.5),g=this.vert(i,d.clone().multiplyScalar(-l),c,f,(r.flutter||0)*.5),m=this.vert(s,J(),c,f,r.flutter||0);this.tri(h,y,g),this.tri(g,y,m)}build(){let t=new ko.BufferGeometry,o=(n,a,l)=>t.setAttribute(n,new ko.Float32BufferAttribute(a,l));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Ya=.76;function ml(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var tt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Xa=[.27,.185,.128],bo=[.235,.175,.13],Yt=[.175,.1,.066],wa=[.225,.15,.1],Wo=[.21,.125,.085],gl=[.08,.155,.032],Za=[.105,.165,.04],Qa=[.2,.145,.062],Vo=[.08,.118,.03],lo=[.2,.15,.056],Vt=[.27,.155,.078],Ja=[.125,.16,.06],en=[.3,.135,.055];var vl=[.085,.066,.046],Is=[.056,.08,.024],co=[.09,.158,.033],Ws=[.2,.15,.04],_t=e=>Math.min(1,Math.max(0,e)),Oo=.55;function tn(e,t,o,n,a,l,r=0,i=1){let s=t()*Math.PI*2,d=t(),c=(d<.6?t.range(0,.18):d<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);d>=.85&&(a*=t.range(.5,.75));let f=a*i*(d<.6?t.range(.05,.08):d<.85?t.range(.07,.1):t.range(.035,.06)),h=d<.6?[.35,.9,1,.3]:[.35,1,.85,.35],y=h.map((g,m)=>{let x=m/(h.length-1);return o.clone().addScaledVector(n,a*x*(1-.3*c*x)).add(J(Math.cos(s)*a*c*.6*x*x,-a*c*.55*x*x,Math.sin(s)*a*c*.6*x*x))});e.strip(y,h.map(g=>f*g),{...l,soft:.8,fray:i===1,refWidth:f})}function Os(e,t,o,n,a,l){let r=t()*Math.PI*2,i=t.range(.3,1.9),s=t.range(.4,2.2),d=[0,.5,1].map(c=>J(o.x+Math.cos(r)*n*(.62*c+.1*c*c),o.y+n*.55*(i*c-s*c*c),o.z+Math.sin(r)*n*(.62*c+.1*c*c)));e.blade(d,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...l,soft:Oo})}function wl(e,t,{x:o=0,z:n=0,H:a=1.8,detail:l=0,plume:r=!0,broken:i=0,leafy:s=1,plumeSize:d=1,open:c,radius:f=[.0032,.0085],glow:h=1,droop:y=0,blur:g=0,tone:m=null,foot:x=null,upright:S=!1,plumeWide:F=1,plumeGlow:b=h}){let v=t(),w=S?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),R=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,k=R+t.gauss()*.9,M=m?_e(m,Yt,t()*(x?.2:.5)):_e(_e(Xa,bo,t()),Yt,Math.pow(t(),1.5)*.9),E=tt(M,t.range(.68,1.12)),z=x&&tt(x,t.range(.7,1.15)),W=x?B=>_e(z,E,_t((B.y/a-.45)/.5)):E,H=B=>J(o+a*(w*B*Math.cos(R)+p*B*B*Math.cos(k)),a*B*(1-.5*(w+p)**2),n+a*(w*B*Math.sin(R)+p*B*B*Math.sin(k))),D=[4,3,2][l],L=[J(o,-.35,n)];for(let B=1;B<=D;B++)L.push(H(B/D));let G=t.range(...f),T=L[L.length-1].clone(),A=H(1).sub(H(.92)).normalize();if(i){let B=H(i),_=t.range(-Math.PI,Math.PI),V=t.range(-.9,.35),O=J(Math.cos(_),V,Math.sin(_)).normalize(),K=a*(1-i)*.95;L.length=0,L.push(J(o,-.35,n),H(i*.5),B,B.clone().addScaledVector(O,K*.55),B.clone().addScaledVector(O,K).add(J(0,-K*.1,0))),T=L[L.length-1].clone(),A=O}let N=L.map((B,_)=>G*(1-.25*(_/(L.length-1))));e.strip(L,N,{color:W,thin:.45*h,phase:v,open:c,soft:Oo,blur:g});let P=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][l]*s);for(let B=0;B<P;B++){let _=.25+.68*(B+t())/Math.max(1,P);if(i&&_>i)break;Os(e,t,H(_),t.range(.18,.45)*(1.1-.35*_),G*t.range(.9,1.6),{color:tt(_e(Xa,M,m?.9:.6),t.range(.65,1.1)),thin:.8*h,flutter:1,phase:v,open:c,blur:g})}r&&tn(e,t,T,A,t.range(.09,.22)*(a/1.8)*d,{color:tt(_e(Wo,M,t.range(.2,.7)),t.range(.7,1)),thin:.5*b,flutter:.5,phase:v,open:c,blur:g},y,F)}var qo=.18;function on(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:l=.8,brokenChance:r=.06,leafy:i=1,plumeSize:s=1,vary:d=.16,open:c,radius:f,glow:h,droop:y,blur:g,tone:m,foot:x,upright:S,plumeWide:F,plumeGlow:b}){let v=new Rt(qo,a);for(let w=0;w<t;w++){let R=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,k=a*(1+e.gauss()*d*.7-(e()<.2?e()*.25:0)),M=e()<r?e.range(.4,.82):0;wl(v,e,{x:Math.cos(R)*p,z:Math.sin(R)*p,H:Math.max(a*.45,Math.min(a*1.3,k)),detail:n,plume:e()<l,broken:M,leafy:i,plumeSize:s,open:c,radius:f,glow:h,droop:y,blur:g,tone:m,foot:x,upright:S,plumeWide:F,plumeGlow:b})}return v.build()}function Uo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:l=.14,plumeChance:r=.8,plumeSize:i=1,leafy:s=1,tone:d=wa,glow:c=.7,uneven:f=1,radius:h=[.004,.0075],fill:y=3,blur:g=0}){let m=new Rt(qo,n),x=_e(d,Wo,.5);for(let S=0;S<y;S++){let F=e()*Math.PI*2,b=Math.sqrt(e())*o,v=n*e.range(.6,1),w=e()*Math.PI*2,R=e.gauss()*l*1.5,p=tt(_e(x,bo,e()*.3),.9+f*e.range(-.15,.15)),k=tt(_e(p,Yt,.6),.6),M=[0,.5,1].map(E=>J(Math.cos(F)*b+Math.cos(w)*R*v*E,E?v*E:-.35,Math.sin(F)*b+Math.sin(w)*R*v*E));m.blade(M,e.range(.03,.055),J(Math.cos(w+1.57),0,Math.sin(w+1.57)),{color:E=>_e(k,p,_t(E.y/v)),thin:E=>.1+.5*c*_t(E.y/v)**2,flutter:.3,phase:e(),normal:J(Math.cos(F)*.5,.7,Math.sin(F)*.5).normalize(),soft:.8},()=>1)}for(let S=0;S<t;S++){let F=e()*Math.PI*2,b=Math.sqrt(e())*o,v=Math.cos(F)*b,w=Math.sin(F)*b,R=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*l+(e()<.12?e.range(1,3)*l:0),k=e()*Math.PI*2,M=Math.pow(e(),3)*e.range(-.6,1.2)*l,E=k+e.gauss()*1.2,z=A=>J(v+R*(p*A*Math.cos(k)+M*A*A*Math.cos(E)),R*A*(1-.4*A*(p+Math.abs(M))**2),w+R*(p*A*Math.sin(k)+M*A*A*Math.sin(E))),W=tt(_e(d,e()<.25?Yt:bo,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),H=tt(_e(W,Yt,.6),.55),D=A=>_e(H,W,_t(A.y/R)),L=e(),G=e.range(...h);m.strip([J(v,-.35,w),z(.5),z(1)],[G,G*.85,G*.6],{color:D,thin:A=>.1+.4*c*_t(A.y/R)**2,phase:L,soft:Oo,blur:g});let T=Math.round(e.range(0,2.4)*s);for(let A=0;A<T;A++)Os(m,e,z(e.range(.4,.92)),e.range(.2,.45),G*e.range(1.1,2),{color:tt(W,e.range(.7,1.05)),thin:.8*c,flutter:1,phase:L,blur:g});e()<r&&tn(m,e,z(1),z(1).sub(z(.85)).normalize(),e.range(.1,.22)*i,{color:tt(_e(Wo,W,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*c,flutter:.6,phase:L,blur:g})}return m.build()}function Mo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:l=3,vary:r=.2,fan:i=.13,tone:s=wa,glow:d=.7,uneven:c=1,foot:f=.8,tips:h=0,blur:y=0}){let g=new Rt(qo,a),m=x=>x<.55?.65+x*.65:1-(x-.55)*1.5;for(let x=0;x<t;x++){let S=e()*Math.PI*2,F=Math.sqrt(e())*o,b=Math.cos(S)*F,v=Math.sin(S)*F,w=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),R=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),p=e()*Math.PI*2,k=A=>J(b+Math.cos(p)*R*w*A*(.5+.5*A),w*A,v+Math.sin(p)*R*w*A*(.5+.5*A)),M=[J(b,-.35,v)];for(let A=1;A<=l;A++)M.push(k(A/l));let E=tt(_e(s,e()<.25?Yt:bo,e()*.7),1+c*e.range(-.15,.2)),z=tt(_e(E,Yt,.5),f),W=A=>_e(z,E,_t(A.y/w)),H=A=>.12+d*Math.max(0,A.y/w)**2,D=e(),L=e()*Math.PI,G=J(Math.cos(L),0,Math.sin(L)),T=J(b/o,.7,v/o).normalize();g.blade(M,n*e.range(.45,1.3),G,{color:W,thin:H,flutter:.3,phase:D,normal:T,soft:.7,blur:y},m)}for(let x=0;x<h;x++){let S=e()*Math.PI*2,F=Math.sqrt(e())*o,b=a*e.range(.1,.2),v=J(Math.cos(S)*F,a*e.range(.78,1.04)-b*.4,Math.sin(S)*F);tn(g,e,v,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),b,{color:tt(_e(s,Wo,.6),e.range(.75,1)),thin:.5*d,flutter:.5,phase:e(),blur:Math.max(y,.15)},.2)}return g.build()}function qs(e,{strands:t,spread:o,width:n,H:a=1.8,fan:l=.2,tone:r=wa,glow:i=.3,foot:s=.65,fade:d=.45}){let c=new Rt(qo,a),f=_e(r,_e(Yt,bo,.75),.35),h=tt(_e(f,Yt,.5),s),y=J(0,.8,.6);for(let g=0;g<t;g++){let m=e()*Math.PI*2,x=Math.sqrt(e())*o,S=Math.cos(m)*x,F=Math.sin(m)*x,b=a*e.range(.5,1.1),v=e.gauss()*l,w=E=>J(S+v*b*E,b*E,F),R=e.range(.88,1.12),p=E=>tt(_e(h,f,_t(E.y/a)),R),k=E=>.12+i*_t(E.y/a)**2,M=e.gauss()*.35;c.blade([J(S,-.35,F),w(.4),w(.8),w(1)],n*e.range(.6,1.4),J(Math.cos(M),0,Math.sin(M)),{color:p,thin:k,flutter:.3,phase:e(),normal:y,blur:.3,fade:d},()=>1)}return c.build()}function an(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:l=.75,size:r=1}){let i=new Rt(qo,n);for(let s=0;s<t;s++){let d=e()*Math.PI*2,c=Math.sqrt(e())*o,f=J(Math.cos(d)*c,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(d)*c),h=e.range(.09,.2)*r,y=h*e.range(.22,.38),g=e()*Math.PI*2,m=e.range(.25,1.3),x=J(Math.cos(g)*Math.sin(m),Math.cos(m),Math.sin(g)*Math.sin(m)),S=[0,.5,1].map(b=>f.clone().addScaledVector(x,h*b).add(J(0,-h*.25*m*b*b,0))),F=tt(_e(Wo,e()<.5?wa:bo,e.range(.1,.8)),e.range(.5,1.3));i.strip(S,[y*.6,y,y*.45],{color:F,thin:.5*l,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:y})}return i.build()}function Ko(e,{blades:t,spread:o,H:n,halfWidth:a,segs:l=2,flex:r=.05,dry:i=.15,arch:s=.6,glow:d=.45,blur:c=0}){let f=new Rt(r,n);for(let h=0;h<t;h++){let y=e()*Math.PI*2,g=Math.sqrt(e())*o,m=y+e.gauss()*.7,x=n*e.range(.45,1.05),S=x*s*e.range(.15,1.1),F=[];for(let w=0;w<=l;w++){let R=w/l;F.push(J(Math.cos(y)*g+Math.cos(m)*S*R*R,x*(R*1.12-.12*R*R-S/x*.22*R*R)-(w===0?.06:0),Math.sin(y)*g+Math.sin(m)*S*R*R))}let b=e()<i?_e(Qa,Za,e()*.7):_e(gl,Za,e()*.7),v=J(-Math.sin(m),e.range(-.3,.3),Math.cos(m)).applyAxisAngle(Vs,e.gauss()*.6);f.blade(F,a*e.range(.7,1.25),v,{color:tt(b,e.range(.75,1.2)),thin:d,flutter:.35,phase:e()*.35,soft:Oo,blur:c})}return f.build()}function nn(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:l=.07,comb:r=.6,tall:i=.1,sides:s=6,flex:d=.09,tipGlow:c=1,floor:f=1,dry:h=0,blur:y=0,rim:g=0,green:m=1}){let x=new Rt(d,l+n),S=[co[0]*.85,co[1]*.85*m,co[2]*.85],F=tt(S,f),b=[e()*6.283,e()*6.283],v=w=>[t*(1+.16*Math.sin(2*w+b[0])+.1*Math.sin(3*w+b[1])),l];x.dome(J(),s,1,v,()=>F,{low:-.5,thin:0,phase:0,open:-1,soft:g});for(let w=0;w<o;w++){let R=e()*Math.PI*2,p=Math.sqrt(e())*t,k=J(Math.cos(R)*p,l*.5*(1-(p/t)**2),Math.sin(R)*p),M=e()<i,E=n*(M?e.range(1.2,1.9):e.range(.5,1.15)),z=e.gauss()*1.2,W=M?e.range(.1,.4):r*e.range(.5,1.3),H=[0,.5,1].map(G=>J(k.x+Math.cos(z)*E*W*G,k.y+E*(G-.45*W*G*G),k.z+Math.sin(z)*E*W*G)),D=e()<h?tt(_e(Qa,co,e.range(.4,.75)),.85):tt(S,e.range(.7,1.3)*(M?1.06:1)),L=_e(D,Ws,e.range(.2,.6)*c);x.blade(H,a*e.range(.7,1.3),J(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:G=>_e(D,L,_t((G.y-k.y)/(E*.8))**2),thin:M?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:y})}return x.build()}function Us(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:l,sides:r=6,dry:i=.08,flex:s=.12}){let d=o+a*.7,c=new Rt(s,d),f=g=>-(.3+.7*_t(g.y/d)),h=[e()*6.283,e()*6.283],y=g=>[t*(1+.22*Math.sin(2*g+h[0])+.14*Math.sin(3*g+h[1])),o];c.dome(J(),r,2,y,()=>tt(co,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let g=0;g<n;g++){let m=e()*Math.PI*2,x=Math.sqrt(e()),S=J(Math.cos(m)*x*t*.9,o*.7*(1-x*x),Math.sin(m)*x*t*.9),F=m+e.gauss()*.9,b=a*e.range(.4,1.25),v=.25+.75*x*e(),w=[0,.5,1].map(k=>J(S.x+Math.cos(F)*b*v*k,S.y+b*(k-.5*v*k*k),S.z+Math.sin(F)*b*v*k)),R=tt(e()<i?tt(_e(Qa,co,e.range(.3,.7)),.8):_e(co,Za,e()*.3),e.range(.6,1.3)),p=_e(R,Ws,e.range(.2,.6));c.blade(w,l*e.range(.7,1.4),J(-Math.sin(F),e.range(-.3,.3),Math.cos(F)),{color:k=>_e(R,p,_t((k.y-S.y)/(b*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return c.build()}var yl={scrub:{core:Vo,blade:[Vo,_e(Vo,lo,.6)],dry:_e(lo,Vt,.5)},murky:{core:_e(Vo,Vt,.3),blade:[_e(Vo,Vt,.25),_e(lo,Vt,.45)],dry:_e(lo,Vt,.6)},withered:{core:tt(Vt,.55),blade:[_e(lo,Vt,.6),Vt],dry:Xa}},xl=.35;function jo(e,{R:t,H:o,blades:n,sides:a,rings:l,halfWidth:r,segs:i,bladeLength:s,dry:d=.06,flex:c=.05,upright:f=0,tones:h="scrub",glow:y=.5}){let g=yl[h],m=new Rt(c,o+s*(.6+.4*f)),x=[e()*6.283,e()*6.283],S=b=>[t*(1+.16*Math.sin(2*b+x[0])+.1*Math.sin(3*b+x[1])),o];m.dome(J(),a,l,S,b=>tt(g.core,(.5+.3*Math.max(0,b.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let F=.75*(1-.7*f);for(let b=0;b<n;b++){let v=e()*Math.PI*2,w=Math.asin(Math.pow(e(),.8)),R=J(Math.cos(v)*Math.cos(w),Math.sin(w)+xl,Math.sin(v)*Math.cos(w)).normalize(),p=J(Math.cos(v)*Math.cos(w)*t*.9,Math.sin(w)*o*.8,Math.sin(v)*Math.cos(w)*t*.9),k=v+e.gauss()*.8,M=s*e.range(.45,1.2),E=e.range(.35,.95)+.5*f,z=[];for(let H=0;H<=i;H++){let D=H/i;z.push(J(p.x+Math.cos(k)*M*F*D,p.y+M*(E*D-.55*(1-.7*f)*D*D),p.z+Math.sin(k)*M*F*D))}let W=e()<d?_e(g.dry,g.blade[1],e()*.6):_e(g.blade[0],g.blade[1],e());m.blade(z,r*e.range(.7,1.3),J(-Math.sin(k),e.range(-.3,.3),Math.cos(k)),{color:tt(W,e.range(.92,1.08)),thin:H=>.2+y*Math.max(0,H.y/m.height),flutter:.35,phase:e()*.3,normal:R,soft:Oo})}return m.build()}function Ks(e,{H:t,R:o,body:n,stems:a,leaves:l,whips:r,leafSize:i=.12,detail:s=0,tree:d=!1,brown:c=0,extra:f=null}){let h=new Rt(-t,t),y=[],g=(T,A,N,P)=>y.push({p:T,d:A,size:N,young:P}),m=T=>{let A=Math.min(1,Math.hypot(T.x,T.z)/o),N=Math.min(1,Math.max(0,T.y/(t*n)));return Math.min(1,.6+.3*N*N+.1*A+(T.y>t*n?.35:0))},x=[];for(let T=0;T<7;T++)x.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let S=T=>{let A=0,N=0,P=0;for(let[B,_,V]of x){let O=Math.exp(5*(Math.cos(T-B)-1));A+=_*O,N+=V*O,P+=O}return[A/P,N/P]},F=[0,1,2,3].map(()=>e()*6.283),b=T=>.5+.28*Math.sin(T.x*4.4/o+F[0])*Math.sin(T.y*6/t+F[1])+.22*Math.sin(T.z*7/o+F[2]+T.y*1.9);function v(T,A,N,P,B,_,V=.13){let O=B===0?5:B===1?3:2,K=[T.clone()],X=A.clone(),ee=T.clone();for(let Me=0;Me<O;Me++)X.add(J(e.gauss()*V,_*e.range(.4,1.2),e.gauss()*V)).normalize(),ee.addScaledVector(X,N/O),K.push(ee.clone());let te=K.map((Me,Be)=>P*(1-.72*(Be/O))),ae={color:tt(vl,e.range(.8,1.2)),thin:0,phase:.1,open:m};return B===0&&s===0?h.tube(K,te,ae):h.strip(K,te,ae),K}let w=(T,A)=>{let N=Math.min(.9999,A)*(T.length-1),P=Math.floor(N);return T[P].clone().lerp(T[P+1],N-P)},R=(T,A)=>{let N=Math.min(T.length-2,Math.floor(A*(T.length-1)));return T[N+1].clone().sub(T[N]).normalize()},p=(T,A,N,P,B)=>{for(let _=0;_<A;_++){let V=N+(1-N)*e(),O=R(T,V).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();g(w(T,V),O,P*e.range(.65,1.3),B)}},k=[];if(d){let T=v(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let A=0;A<a;A++){let N=.22+.76*((A+e()*.6)/a),P=A*2.4+e.gauss()*.3,B=(.5+.55*Math.sin(Math.PI*Math.min(1,N*1.05)))*(1+.4*Math.cos(P-2.6));k.push(v(w(T,N),J(Math.cos(P),.75,Math.sin(P)).normalize(),o*B*e.range(.85,1.2),.024,1,.13))}}else for(let T=0;T<a;T++){let A=T/a*6.283+e.gauss()*.4,N=e.range(.15,.85),[P,B]=S(A),_=J(Math.cos(A)*Math.sin(N),Math.cos(N),Math.sin(A)*Math.sin(N)),V=Math.min(t*n*B/Math.max(.35,Math.cos(N)),o*P/Math.max(.2,Math.sin(N)))*e.range(.85,1.05);k.push(v(J(Math.cos(A)*.2,-.2,Math.sin(A)*.2),_,V,e.range(.018,.034),0,.05))}let M=[];for(let T of k){let A=d?5:s===0?6:3;for(let N=0;N<A;N++){let P=.3+.7*((N+e())/A),B=e()*6.283,_=R(T,P).add(J(Math.cos(B),.35,Math.sin(B)).multiplyScalar(.8)).normalize(),V=v(w(T,P),_,(d?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);M.push(V)}}let E=[];for(let T=0;T<r;T++){let A=e()*6.283,[N,P]=S(A),B=Math.sqrt(e()),_=J(Math.cos(A)*B*o*N*.9,t*n*P*Math.sqrt(1-.8*B*B)*.8,Math.sin(A)*B*o*N*.9),V=(t-_.y)*(1-.45*B*B)*(.35+.65*P)*(.15+.85*Math.pow(e(),1.5)),O=.15+.45*B,K=v(_,J(Math.cos(A)*O+e.gauss()*.22,1,Math.sin(A)*O+e.gauss()*.22).normalize(),Math.max(.3,V),.007,1,.05,.3);E.push(K);let X=e.int(1,3);for(let ee=0;ee<X;ee++){let te=v(w(K,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),V*e.range(.22,.5),.004,2,.12,.3);E.push(te),e()<.5&&E.push(v(w(te,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),V*e.range(.1,.25),.003,2,.12,.3))}}let z=Math.round(l*(d?0:s===0?.5:.2)),W=Math.round(l*(d?.4:.1));for(let T=0;T<W/5;T++)p(e.pick(M),5,d?.4:.25,i,!1);if(E.length)for(let T=0;T<z;T++){let A=w(e.pick(E),Math.min(.99,.2+.8*Math.sqrt(e())));g(A.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(d)for(let T=0;T<l*.6;T++){let A=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));g(J(A.x*o*.95,t*.64+A.y*t*.34,A.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let H=d?J(0,t*.52,0):J(0,.1,0),D=l-y.length;for(let T=0;T<D&&!d;T++){let A=e()*6.283,[N,P]=S(A),B=Math.asin(Math.pow(e(),.8)),_=.78+.3*e()+.05*e.gauss(),V=t*n*P,O=J(H.x+Math.cos(A)*Math.cos(B)*o*N*_,H.y+Math.sin(B)*V*_,H.z+Math.sin(A)*Math.cos(B)*o*N*_);g(O,J(Math.cos(A)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(A)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!d){let T=A=>{let[N,P]=S(A),B=s===0?e.range(.76,.9):e.range(.62,.72);return[o*N*B,t*n*P*B]};h.dome(H,s===0?14:10,s===0?5:3,T,()=>tt(_e(Is,lo,c*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:A=>m(A)*.85})}let L=h.index.length;for(let T=y.length-1;T>0;T--){let A=Math.floor(e()*(T+1));[y[T],y[A]]=[y[A],y[T]]}let G=(T,A)=>{let N=m(T.p),B=J((T.p.x-H.x)/o,(T.p.y-H.y)/(t*n*(d?.4:1)),(T.p.z-H.z)/o).normalize().add(J(A.gauss(),A.gauss(),A.gauss()).multiplyScalar(d?.4:.2)).normalize(),_=b(T.p);h.leaf(T.p,T.d,J(A.gauss(),A.gauss(),A.gauss()),T.size,T.size*A.range(.26,.42),{normal:B,color:tt(_e(Is,lo,d?.3+.3*_:Math.min(1,c+_*_*.22)),A.range(.93,1.07)*(.9+.2*_)),thin:d?.6:.04+.22*Math.min(1,Math.max(0,(T.p.y/t-n)*4)),flutter:.6,phase:A()*.5,open:N})};for(let T of y)G(T,e);if(f){let T=o*.09;for(let A=0;A<f.leaves;A++){let N=f.rnd.pick(y),P=N.p.clone().add(J(f.rnd.gauss()*T,f.rnd.gauss()*T,f.rnd.gauss()*T));G({...N,p:P,d:N.d.clone().add(J(f.rnd.gauss(),f.rnd.gauss(),f.rnd.gauss()).multiplyScalar(.5)).normalize()},f.rnd)}}return{geometry:h.build(),branchIndexCount:L}}var sn=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function js(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegBendTall:{value:.25},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),l=r(!0);return{material:a,sprite:l,uniforms:o,clumpUniforms:n};function r(i){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=i?"plant clumps":"plants",i&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=d=>{e.addSharedUniforms(d),Object.assign(d.uniforms,o),i&&Object.assign(d.uniforms,n);let c=(y,g,m)=>{if(!y.includes(g))throw new Error(`plant material: shader part not found: ${g}`);return y.replace(g,m)},f=d.vertexShader;f=c(f,"#include <common>",`#include <common>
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
uniform float uVegBendTall;
uniform float uVegVariation;
uniform float uVegThrough;
uniform float uVegClump;
varying float vOpen;
varying vec3 vThrough;
varying vec4 vSoft;
varying vec3 vTurf; // place on the ground (x, z) and, for turf only, the strength of the grass clumps
varying float vMove; // sideways motion on screen since the frame before, in pixels of the full picture
#ifdef KD_SPRITE
attribute vec4 iClump; // which picture, how often it repeats across, wind travel of the top in meters (a bush: -1), height along the plant at the top (negative: turf)
attribute vec4 iLie;   // x: how much the ground rises across the clump, meters per meter
varying vec3 vClumpUv;
varying vec3 vToneAdd;
#define KD_TURF (iClump.w < 0.0)
#define KD_FLEX iClump.z
#else
#define KD_TURF (aMisc.z < 0.0)
#define KD_FLEX aMisc.x
#endif
// A bush (its flex is below 0: minus its model's height) bends with its height as it stands there: its top
// travels uVegBendTall meters at 5 m tall, and with the square of the height otherwise, so a bush twice as
// tall also leans over twice as steeply, up to half its height. KD_SET is what stays the same whatever the wind does to it: how
// far each plant's own curve and the flutter of its leaves go.
#define KD_SET (KD_FLEX < 0.0 ? 0.08 : KD_FLEX)
float kdFlexOf(float up) {
  if (KD_FLEX >= 0.0) return KD_FLEX;
  float tall = -KD_FLEX * up * uVegHeight;
  return min(uVegBendTall * tall * tall * 0.04, 0.5 * tall);
}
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
  float kdTravel = kdFlexOf(length(kdInst[1])) * uVegBend * mix(0.8, 1.25, iPlant.x);
  vec3 kdOff = kdWindBendAt(kdRoot, kdH, kdTravel, kdPhase, kdGust);
  vec3 kdFar = kdOff;
  float kdFl = aBend.y * uVegBend * min(KD_SET * 0.13, 0.03) * kdGust;
  float kdT = uTime * (4.2 + 2.6 * kdPhase) + kdPhase * 40.0 + position.y * 9.0 + position.x * 7.0;
  // Every plant has a curve of its own, so copies of one model never lean alike.
  float kdOwn = 6.2832 * fract(iPlant.x * 7.31);
  kdWorldAxis.xz += vec2(cos(kdOwn), sin(kdOwn)) * (KD_SET * 0.8 * fract(iPlant.x * 31.7) * kdH * kdH * length(kdInst[1]));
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
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, kdTravel, kdPhase, kdGust, uMoved.x);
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
${sn("vSoft")}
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
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),d.fragmentShader=h},s.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",s}}var Et=128;function rn(e,t,o,n=0){let a=t.attributes.position,l=t.attributes.aSide,r=t.index.array,i=a.count,s=new Int32Array(i);for(let m=0;m<i;m++)s[m]=m;let d=m=>{for(;s[m]!==m;)s[m]=s[s[m]],m=s[m];return m};for(let m=0;m<r.length;m+=3){let x=d(r[m]);s[d(r[m+1])]=x,s[d(r[m+2])]=x}let c=new Float32Array(l.array),f=new Float32Array(a.array),h=new Uint8Array(i);for(let m=0;m<i;m++)Math.abs(c[m*3])+Math.abs(c[m*3+1])+Math.abs(c[m*3+2])>1e-9&&(h[d(m)]=1);let y=new Uint8Array(i);for(let m=n;m<r.length;m++)y[r[m]]=1;for(let m=0;m<i;m++)if(y[m])if(h[d(m)])for(let x=0;x<3;x++)f[m*3+x]+=(o-1)*c[m*3+x],c[m*3+x]*=o;else n||(f[m*3]*=o,f[m*3+2]*=o);let g=Do(e,t);return g.setAttribute("position",new e.BufferAttribute(f,3)),g.setAttribute("aSide",new e.BufferAttribute(c,3)),g.computeBoundingSphere(),g.computeBoundingBox(),g}function $s(e,t,o,n,a,l){let r=[],i=[Array.from(e)];for(;i.length;){let s=i.pop(),d=1/0,c=-1/0,f=1/0,h=-1/0;for(let x of s)d=Math.min(d,t[x]),c=Math.max(c,t[x]),f=Math.min(f,o[x]),h=Math.max(h,o[x]);let y=(f+h)/2,g=(c-d)/a(y),m=(h-f)/l(y);if(s.length>1&&(s.length>1.5*n(y)||g>1||m>1)){let x=g>=m?t:o;s.sort((F,b)=>x[F]-x[b]||F-b);let S=s.length>>1;i.push(s.slice(0,S),s.slice(S))}else r.push(s)}return r}function Ys(e,t,o,n){let{xs:a,ys:l,zs:r,sizes:i}=t,s=o.length,d=0,c=0,f=0,h=0,y=0;for(let T of o)d+=a[T]/s,c+=r[T]/s,f+=l[T]/s,h+=i[T*2]/s,y+=i[T*2+1]/s;let g=Math.hypot(d-e.x,c-e.z)||1,m=(d-e.x)/g,x=(c-e.z)/g,S=-x,F=m,b=1/0,v=-1/0,w=1/0,R=-1/0,p=0,k=0,M=0,E=0;for(let T of o){let A=(a[T]-d)*S+(r[T]-c)*F,N=(a[T]-e.x)*m+(r[T]-e.z)*x;b=Math.min(b,A),v=Math.max(v,A),w=Math.min(w,N),R=Math.max(R,N),p+=A*A,k+=A*(l[T]-f),M+=(N-g)*(N-g),E+=(N-g)*(l[T]-f)}let z=(T,A)=>Math.max(-A,Math.min(A,T)),W=z(k/(p+.3*s),.4),H=z(E/(M+.3*s),.4),D=f-H*(g-w),L=Math.atan2(e.y-D,w),G=(n.max.y-Math.min(0,n.min.y))*y;return{n:s,x:e.x+m*w,y:D,z:e.z+x*w,fx:m,fz:x,ax:S,az:F,front:w,spread:v-b,deep:R-w,sx:h,sy:y,pitch:L,lieAcross:W,rise:G+(R-w)*Math.max(0,Math.sin(L)+H)}}function Xs(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,l=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
  kdWorldAxis.xz += vec2(cos(kdOwn), sin(kdOwn)) * ((aMisc.x < 0.0 ? 0.08 : aMisc.x) * 0.8 * fract(iPlant.x * 31.7) * kdH * kdH * length(kdInst[1]));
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
${sn("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),d=null,c=null,f=0,h=new o.Matrix4,y=new o.Color;function g(x){if(d&&x<=f)return!1;for(let F of[d,c])F&&F.dispose();f=Math.max(8,Math.ceil(x/8)*8);let S={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};d=new o.WebGLArrayRenderTarget(Et,Et,f,{...S,type:o.HalfFloatType}),c=new o.WebGLArrayRenderTarget(Et,Et,f,{...S,type:o.UnsignedByteType});for(let F of[d,c])F.texture.wrapS=o.RepeatWrapping,F.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=d.texture,t.tClumpB.value=c.texture,!0}function m(x,S,F,b,v,w,R,p){d.texture.generateMipmaps=c.texture.generateMipmaps=p;let{xs:k,ys:M,zs:E,matrices:z,data:W}=F,H=b.length,D=Do(o,S);D.setDrawRange(0,Math.min(S.index.count,R));let L=new o.InstancedMesh(D,s,H),G=new Float32Array(H*4),T=new Float32Array(H*3),A=0,N=v.pitch,P=[v.fx*Math.cos(N),-Math.sin(N),v.fz*Math.cos(N)],B=[v.fx*Math.sin(N),Math.cos(N),v.fz*Math.sin(N)],_=S.attributes.position.array,V=w*v.front,O=0,K=1/0,X=-1/0,ee=0;b.forEach((ge,ze)=>{h.fromArray(z,ge*16),h.elements[12]=k[ge]-v.x,h.elements[13]=M[ge]-v.y,h.elements[14]=E[ge]-v.z,L.setMatrixAt(ze,h),G.set(W.subarray(ge*4,ge*4+4),ze*4),A+=W[ge*4+1]/H;let Ce=a(k[ge],E[ge]),Ie=(a(k[ge]+.4,E[ge])-a(k[ge]-.4,E[ge]))/.8,$e=(a(k[ge],E[ge]+.4)-a(k[ge],E[ge]-.4))/.8;T.set([Ce-v.y-Ie*(k[ge]-v.x)-$e*(E[ge]-v.z),Ie,$e],ze*3);let De=h.elements;for(let Pe=0;Pe<_.length;Pe+=3){let xe=De[0]*_[Pe]+De[4]*_[Pe+1]+De[8]*_[Pe+2]+De[12],ie=De[2]*_[Pe]+De[6]*_[Pe+1]+De[10]*_[Pe+2]+De[14],Ee=xe*v.ax+ie*v.az,We=De[1]*_[Pe]+De[5]*_[Pe+1]+De[9]*_[Pe+2]+De[13]-v.lieAcross*Ee,Qe=xe*B[0]+We*B[1]+ie*B[2];O=Math.max(O,Math.abs(Ee)),K=Math.min(K,Qe),X=Math.max(X,Qe),ee=Math.max(ee,Math.hypot(xe,We,ie))}}),O+=V+.02,K-=V*.5+.01,X+=V+.02,D.setAttribute("iPlant",new o.InstancedBufferAttribute(G,4)),D.setAttribute("iGround",new o.InstancedBufferAttribute(T,3)),L.frustumCulled=!1,l.add(L);let te=ee+10;r.left=-O,r.right=O,r.bottom=K,r.top=X,r.near=.01,r.far=2*te,r.position.set(-P[0]*te,-P[1]*te,-P[2]*te),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-P[0],-P[1],-P[2]),i.uBakeWidth.value=V,i.uBakeTone.value=A,i.uBakeLie.value.set(v.ax,v.az,v.lieAcross);let ae=n.getRenderTarget(),Me=n.getClearAlpha();n.getClearColor(y),n.setClearColor(0,0);for(let ge of[0,1])i.uBakeMode.value=ge,n.setRenderTarget(ge?c:d,x),n.clear(),n.render(l,r);n.setRenderTarget(ae),n.setClearColor(y,Me),l.remove(L);for(let ge of Object.keys(D.attributes))ge!=="iPlant"&&ge!=="iGround"&&D.deleteAttribute(ge);D.setIndex(null),D.dispose(),L.dispose();let Be=Math.cos(N);return{w:2*O,h:(X-K)/Be,y0:K/Be}}return{reserve:g,bake:m,read(x){let S=new Uint8Array(Et*Et*4),F=n.getRenderTarget();n.setRenderTarget(c,x),n.readRenderTargetPixels(c,0,0,Et,Et,S);let b=new Uint16Array(Et*Et*4);return n.setRenderTarget(d,x),n.readRenderTargetPixels(d,0,0,Et,Et,b),n.setRenderTarget(F),{aux:S,color:b}},get layers(){return f},dispose(){for(let x of[d,c])x&&x.dispose();d=c=null,f=0,s.dispose()}}}function Zs(e){let o=[],n=[],a=[],l=[],r=[],i=[],s=[],d=[];for(let h=0;h<3;h++){let y=h/2;for(let g of[-1,1])o.push(g*.5,y,0),n.push(0,0,1),a.push(1,1,1),l.push(g*.5,0,0),r.push(y,0,0,0),i.push(0,-.5,1),s.push(g,0,0);if(h){let g=(h-1)*2;d.push(g,g+1,g+2,g+2,g+1,g+3)}}let c=new e.BufferGeometry,f=(h,y,g)=>c.setAttribute(h,new e.Float32BufferAttribute(y,g));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",l,3),f("aBend",r,4),f("aMisc",i,3),f("aSoft",s,3),c.setIndex(d),c.computeBoundingSphere(),c.computeBoundingBox(),c}var Ct=Math.PI/180,St=1.8,So=3,bl=4.5,kl=3e3;async function Ml(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:l,MILLS:r,CAMERA:i}=n,{noise2:s,millLandDistance:d,shoreWobble:c,pathMask:f}=e.ground,h=e.groundHeight,{material:y,sprite:g,uniforms:m,clumpUniforms:x}=js(e);e.applyHaze(y),e.applyHaze(g);let S=new t.Group;S.name="vegetation";let F=[],b=[],v={leftMass:0,bedPlumes:0},w=(u,I,q)=>{let Y=Math.min(1,Math.max(0,(q-u)/(I-u)));return Y*Y*(3-2*Y)},R=(u,I)=>Math.atan2(-u,-I)/Ct,p=(u,I,q=7)=>r.every(Y=>Math.hypot(u-Y.x,I-Y.z)>q),k=new t.Matrix4,M=new t.Quaternion,E=new t.Quaternion,z=new t.Euler,W=new t.Vector3,H=new t.Vector3,D=[];function L(u,I,q,{density:Y,layer:ve=e.LAYERS.BOTH,rnd:$,keepOrder:ue=!1,over:de=St,leaves:fe=null,share:Le=null}){if(!q.length)return;if(!ue)for(let j=q.length-1;j>0;j--){let Z=Math.floor($()*(j+1));[q[j],q[Z]]=[q[Z],q[j]]}let He=new Float32Array(q.length*16),ne=new Float32Array(q.length*4),we=new Float32Array(q.length),se=new Float32Array(q.length),le=new Float32Array(q.length),oe=new Float32Array(q.length*2);q.forEach((j,Z)=>{z.set(j.tz||0,0,-(j.tx||0)),M.setFromEuler(z),E.setFromAxisAngle(t.Object3D.DEFAULT_UP,j.yaw),M.multiply(E),k.compose(W.set(j.x,j.y??h(j.x,j.z),j.z),M,H.set(j.s,j.s*(j.sy||1),j.s)),k.toArray(He,Z*16),we[Z]=W.x,se[Z]=W.y,le[Z]=W.z,oe[Z*2]=H.x,oe[Z*2+1]=H.y,ne[Z*4]=$(),ne[Z*4+1]=j.c??$.range(-1,1),ne[Z*4+2]=j.g??$.range(-.4,.4),ne[Z*4+3]=j.open??1}),I.boundingSphere||I.computeBoundingSphere(),I.boundingBox||I.computeBoundingBox(),D.push({name:u,geometry:I,inst:{n:q.length,matrices:He,data:ne,xs:we,ys:se,zs:le,sizes:oe},density:Y,layer:ve,over:de,leaves:fe,share:Le,id:D.length})}let G=new Set(["iPlant","iClump","iLie"]),T=[];function A(u,I,q,Y,ve,$,ue,de=null){let{matrices:fe,data:Le,xs:He,ys:ne,zs:we,sizes:se}=Y,le=I.boundingSphere,oe=I.index.count/3/ue.over,j=(Ae,pe,ye)=>(Math.hypot(le.center.x,le.center.z)+le.radius)*Math.max(se[Ae*2],se[Ae*2+1]*.35*pe)*(1+ye)+.3,Z=(Ae,pe)=>{let ye=ve[Ae],[Oe,Fe]=na(e.eye,He[ye],we[ye]),pt=j(ye,1,.3),lt=pt<Fe?Math.asin(pt/Fe):Math.PI;pe[0]=Oe-lt,pe[1]=Oe+lt,pe[2]=Fe-pt},ke=Ae=>{let pe=Do(t,I),ye=new t.InstancedMesh(pe,q,Ae.length),Oe=new Float32Array(Ae.length*4);Ae.forEach((Fe,pt)=>{ye.setMatrixAt(pt,k.fromArray(fe,Fe*16)),Oe.set(Le.subarray(Fe*4,Fe*4+4),pt*4)}),pe.setAttribute("iPlant",new t.InstancedBufferAttribute(Oe,4));for(let[Fe,pt,lt]of de||[]){let mt=new Float32Array(Ae.length*lt);Ae.forEach((Q,re)=>mt.set(pt.subarray(Q*lt,Q*lt+lt),re*lt)),pe.setAttribute(Fe,new t.InstancedBufferAttribute(mt,lt))}return ye.name=u,ye.layers.set($),ye.computeBoundingSphere(),ye.userData.ranks=Ae,S.add(ye),T.push(ye),ye},me=(Ae,pe)=>{Ae.bound=(ye,Oe,Fe)=>{let pt=1/0,lt=-1/0;for(let mt of pe){let Q=(le.center.y+le.radius)*se[mt*2+1]*ye;pt=Math.min(pt,ne[mt]-le.radius*se[mt*2+1]),lt=Math.max(lt,Math.max(ne[mt],0)*Fe+Q*(1+Oe))}Ae.block=Da(e.eye,mt=>{for(let Q of pe)mt(He[Q],we[Q],j(Q,ye,Oe))},pt-.3,lt+.3)},b.push(Ae)},Se=Ea(ve.length,Z,oe,kl).map(Ae=>Ae.map(pe=>ve[pe])),Ye=Se.map(ke);if(Se.length===1)me(e.culler.add(Ye[0],null),Se[0]);else{let Ae=ke(ve);e.culler.addSet(Ae,Ye.map(pe=>({mesh:pe,block:null}))).forEach((pe,ye)=>me(pe,Se[ye])),Ye.unshift(Ae)}return F.push({...ue,name:u,meshes:Ye}),Ye}let N=(u,I,q)=>{let Y=Array.from({length:I},()=>[]);for(let ve of u)Y[Math.floor(q()*I)].push(ve);return Y};function P(u,I,q=.1,Y=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*q+I.gauss()*Y,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*q+I.gauss()*Y,u}let B=(u,I)=>l.dike.xWater+c(u,I)*.35;function _(u,I){let q=B(u,I)-u,Y=s(u*.33+12,I*.21+5),ve=s(u*.9+60,I*.75+33),$=(w(.4,.7,s(u*.3+31,I*.5+77))*2.1+.35*ve+.9*s(u*1.7+19,I*.9+4)-.3)*w(-24,-42,I)-.3*w(-34,-20,I),ue=w(-12,-17,I),de=-.35-$+ue*((s(I*.35+5,3.3)-.5)*.9+(s(I*1.1+1,7.7)-.5)*.5-1.2*w(.55,.8,s(I*.23+3,9.5))),fe=1.25+(Y-.5)*1+(ve-.5)*.6,Le=.3+.7*w(.2,.45,ve),He=1-w(de-.2,de+.5,q),ne=w(de-.35,de+.2,q)*(1-.8*w(fe*.4,fe+.5,q))*(1-w(fe+.6,fe+1.8,q))*Le*(1-.75*He*w(.4,.62,s(u*1.2+13,I*1.1+8))),we=Math.hypot(u-i.position[0],I-i.position[2]),se=q-fe,le=2.2+6.8*(1-w(18,26,we)),oe=.6+.6*s(u*.17+40,I*.13+8)+.4*(Y-.5),j=1+(1-w(13,21,we))*Math.exp(-Math.max(0,se)/1.5),Z=25*Math.exp(-Math.max(0,se)/1.9)*j*w(0,.8,se)*(1-w(le-1.2,le,se))*oe*(1-w(30,37,R(u,I)))*(.85+.15*w(34,27,R(u,I))),ke=ue*(1-w(de-1.3,de-.1,q)**2)*w(de-1.5,de-1.2,q)*w(.35,.7,s(u*.8+3,I*.45+91));return{d:q,D:we,out:se,dense:ne,loose:Z,stray:ke,over:He,land:de}}let V=(u,I)=>(1.3+.4*s(u*.4+7,I*.3+21)+.3*s(u*1.5+41,I*1.2+2)**2)*(.88+.24*s(u*2.1+3,I*.9+57))*(.74+.32*s(I*.3+3,5.5)+.2*s(I*.08+11,2.5))*(1-.5*w(-50,-120,I));function O(){let u=e.rng("reed-belt"),I=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],q={};for(let se of I){let le=[],oe=[],j=[],me=(se.z1-se.z0)*11.8,Se=Math.max(se.dense,se.loose*30),Ye=Math.round(me*Se*St);for(let Ae=0;Ae<Ye;Ae++){let pe=u.range(-13,-1.2),ye=u.range(se.z0,se.z1),Oe=u()*Se,Fe=_(pe,ye),pt=.85*Math.max(0,-h(pe,ye)),lt=1-.16*w(-22,-12,ye);if(Oe<se.dense*Fe.dense){let mt=(Math.min(2,lt*V(pe,ye))*(1-.3*w(.2,1.2,-Fe.d)-.15*w(-.3,1.2,Fe.out))+pt)/2.1,Q=s(pe*1.3+90,ye*.9+14),re=u()<.1?u.range(1.08,1.2):1,Te=(2.05+pt+1.5*w(12,18,Fe.D))/2.4,he=P({x:pe,z:ye,s:Math.min(Te,mt*u.range(.8,1.1)*re),yaw:u()*6.283,thin:Fe.out>-.45,open:.5+.2*w(-.6,.6,Fe.out),c:u.gauss()*.25+(Q-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);he.tx+=Fe.over*u.range(.05,.4),le.push(he)}else if(Oe<se.dense*Fe.dense+se.loose*Fe.loose/bl){let mt=Math.min(2.2,2.6-.052*Fe.D)+.5*(1-w(.8,2.5,Fe.out))*w(18,26,Fe.D);if(mt<.9)continue;let Q=u()<.25?u.int(1,2):u.int(3,8),re=u.range(.15,.6),Te=1-.6*u()**1.3;for(let he=0;he<Q;he++){let Re=u()*6.283,st=re*Math.sqrt(u()),gt=mt*Math.max(.33,Math.min(1.08,Te*u.range(.6,1.12)))+pt,Tt=P({x:pe+Math.cos(Re)*st,z:ye+Math.sin(Re)*st,s:gt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Tt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Tt.tz+=u.range(-.15,.15)),oe.push(Tt)}}else Oe<se.dense*.4*Fe.stray&&j.push(P({x:pe,z:ye,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}q[se.name]={tufts:le,loose:oe,strays:j}}let Y=se=>on(u,se),ve={density:"reed",rnd:u},$={...ve,layer:e.LAYERS.MAIN_ONLY},ue={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...$,share:()=>1-.25*Math.min(1,v.bedPlumes)},fe=q.near.tufts.filter(se=>!se.thin),Le=q.near.tufts.filter(se=>se.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((se,le,oe)=>L(`reed bed near ${le}`,Uo(u,{...ue,fill:7,...se}),fe.filter((j,Z)=>Z%oe.length===le),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((se,le,oe)=>L(`reed bed edge ${le}`,Uo(u,{...ue,fill:3,...se}),Le.filter((j,Z)=>Z%oe.length===le),$)),L("reed bed near mirror",Y({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),q.near.tufts.map(se=>({...se})),{...ve,layer:e.LAYERS.REFLECTION_ONLY});let He={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:en,blur:.5,upright:!0},ne=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];N(q.near.loose.concat(q.side.loose),ne.length,u).forEach((se,le)=>L(`reed stalk ${le}`,Y({...He,...ne[le]}),se,ve)),L("reed stray",Y({...He,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),q.near.strays.concat(q.mid.strays,q.far.strays),$);let we=se=>se.z<-60;N(q.mid.tufts.filter(se=>!we(se)),2,u).forEach((se,le)=>L(`reed bed mid ${le}`,Uo(u,{reeds:6,spread:.4,vary:.2+.06*le,fan:.08+.05*le,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),se,ve)),L("reed loose mid",Y({...He,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),q.mid.loose,ve),L("reed mass far",Mo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),q.far.tufts.concat(q.far.loose,q.mid.tufts.filter(we)),ve),L("reed tuft side",Y({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),q.side.tufts,ve),K(q.near.tufts,q.mid.tufts.filter(se=>!we(se)))}function K(u,I){let q=e.rng("reed-bed-plumes"),Y=()=>v.bedPlumes,ve=(ne,we)=>q.gauss()*.2+(s(ne*1.3+90,we*.9+14)-.5)*.9,$=ne=>({x:ne.x+q.gauss()*.12,z:ne.z+q.gauss()*.12,s:ne.s*(.78+.24*s(ne.z*.8+31,6.6)),yaw:q()*6.283,tx:ne.tx,tz:ne.tz,c:ve(ne.x,ne.z)+1.05,g:q.range(.1,.6),open:ne.open}),ue=ne=>_(ne.x,ne.z).over<.4,de={density:"reed",rnd:q,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:Y};N(u.filter(ue).map($),2,q).forEach((ne,we)=>L(`reed bed plumes ${we}`,an(q,{tufts:20,spread:.4,size:1.2,from:.25}),ne,de)),L("reed bed plumes mid",an(q,{tufts:9,spread:.45,size:1.4,from:.3}),I.filter(ue).map($),de);let fe=[],Le=[],He=Math.round(2520*1.5);for(let ne=0;ne<He;ne++){let we=q.range(-70,-11),se=B(l.dike.xWater,we)+q.range(-.9,2.1),le=h(se,we);if(le<-.1)continue;let oe=_(se,we),j=oe.land-oe.d;j>.5&&j<1.7&&q()<.25*w(.62,.75,s(se*1.1+51,we*.7+17))?fe.push(P({x:se,z:we,y:le,s:q.range(.35,.6),yaw:q()*6.283,c:ve(se,we)+.8,g:q.range(.1,.6),open:.6},q,.12,.1)):j>-.9&&j<.4&&q()<w(.45,.6,s(we*.45+29,3.1))*(.4+.6*w(.3,.6,s(se*1.4+7,we*1.2+29)))&&Le.push({x:se,z:we,y:le,s:q.range(1.5,2.9),sy:q.range(.8,1.15),yaw:q()*6.283,c:q.gauss()*.3-1,g:q.range(0,.5),open:.4})}L("reed clumps in grass",Uo(q,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,de),L("grass among reeds",Ko(q,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Le,{...de,density:"grass"})}function X(){let u=e.rng("mill-land"),I=i.position,q=l.millShore.map(Q=>[...Q]);q[0]=[-11.5,-760],q[q.length-1]=[-150,-6];let Y=[],ve=[],$=[],ue=[],de=[],fe=[],Le=[],He=[],ne=(Q,re)=>{let Te=R(Q,re);return w(43,48,Te)*(1-w(61,64,Te))},we=(Q,re)=>{let Te=R(Q,re);return w(53,55.5,Te)*(1-w(60,61.5,Te))},se=(Q,re,Te)=>{let he=R(Q,re),Re=w(17,19,he)*(1-w(42,46,he))*w(-106,-92,re);return .13+.045*Math.max(0,Te-2)+4*(1-Re)},le=(Q,re)=>1-w(31,36,R(Q,re)),oe=(Q,re,Te)=>{let he=R(Q,re),Re=Math.hypot(Q-I[0],re-I[2]);return he<30.7||he>33.8||Re>170?!0:h(Q,re)+Te<I[1]-.0128*Re-.3},j=(Q,re,Te,he)=>{let Re=Math.hypot(Q-I[0],re-I[2]);oe(Q,re,.8*Te)&&(Re<95?Y:ve).push({x:Q,z:re,s:Te,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...he})};for(let Q=0;Q+1<q.length;Q++){let[re,Te]=q[Q],[he,Re]=q[Q+1],st=Math.hypot(he-re,Re-Te),gt=-(Re-Te)/st,Tt=(he-re)/st,Ft=Math.round(st*34*St);for(let Qt=0;Qt<Ft;Qt++){let Yo=u(),Co=u.range(-7,7),ht=re+(he-re)*Yo+gt*Co,dt=Te+(Re-Te)*Yo+Tt*Co,Sa=Math.hypot(ht-I[0],dt-I[2]);if(u()>Math.min(1,(42/Sa)**1.5))continue;let Jt=d(ht,dt);if(Jt<-.5||!p(ht,dt,6.5))continue;let po=s(ht*.13+80,dt*.13+14),no=s(ht*.5+8,dt*.5+54),so=w(-31,-37,ht)*w(-55,-40,dt),Xo=ne(ht,dt),ur=w(.55,.72,s(ht*.21+5,dt*.21+61)+.1*so+.4*so*Xo);if(se(ht,dt,Jt)<.5){u()<.05?Le.push(P({x:ht,z:dt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Jt<1.5&&u()<.7*(.3+no)&&fe.push({x:ht,z:dt,s:u.range(.4,.9)*(.5+po),sy:u.range(.6,1.4)*(1-.4*w(.5,1.5,Jt)),yaw:u()*6.283,c:-.5+1*le(ht,dt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let pn=s(ht*.3+50,dt*.3+7),mn=1+6*po+4*so;if(u()<(.6+.4*Xo)*ur*(1-w(mn,mn+2+3*no,Jt))*(.25+.75*w(.4,1,Jt))){let fr=we(ht,dt)*so,gn=(.2+.3*no+.3*po+.2*so+.15*so*Xo+.16*fr*w(0,2,Jt))*u.range(.6,1.15);if(!oe(ht,dt,2*gn))continue;(Sa<95?$:ue).push(P({x:ht,z:dt,s:gn,yaw:u()*6.283,c:u.gauss()*.2+(pn-.5)*.6-.7-.5*Xo+.1*le(ht,dt),g:u.range(-.3,.2)-.6*(1-le(ht,dt)),open:.8},u,.14,.09));continue}let hr=w(-.5,1.4,Jt),dr=(.45+1.5*po*po+.5*no*po+.35*so)*(.55+.45*hr)*(1+.5*w(90,300,Sa));u()<.55+.6*no&&j(ht,dt,dr,{g:(no-.65)*1.2+u.gauss()*.15+.8*le(ht,dt),c:(pn-.5)*2+(no-.5)*.8+1.5+.4*le(ht,dt)+u.gauss()*.2})}}for(let Q=0;Q<3e3*St;Q++){let re=u.range(16,46)*Ct,Te=44*Math.pow(2.6,u()),he=-Math.sin(re)*Te,Re=-Math.cos(re)*Te,st=d(he,Re),gt=se(he,Re,st);if(st<.1||gt>.85||!p(he,Re,6.5))continue;let Tt=s(he*.22+41,Re*.16+8),Ft=s(he*.7+8,Re*.5+54);u()>.45+Ft||de.push({x:he,z:Re,s:u.range(.8,1.5),sy:Math.min(2.4,gt/.17*(.35+.9*Ft)),yaw:u()*6.283,c:(Tt-.5)*1.2+(Ft-.5)*.5+u.gauss()*.1+1.1+.8*le(he,Re),g:(Tt-.5)*.8,open:.8})}r.forEach((Q,re)=>{let Te=Math.round((re===0?90:60)*St);for(let he=0;he<Te;he++){let Re=u()*6.283,st=u.range(5.4,9.5),gt=s(Math.cos(Re)*2.2+20+re*9,Math.sin(Re)*2.2+20);j(Q.x+Math.cos(Re)*st,Q.z+Math.sin(Re)*st,(.35+.5*gt*gt)*(re===0?.6:1.1),{c:(gt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let Z=Math.round(1500*St);for(let Q=0;Q<Z;Q++){let re=u.range(2,100)*Ct,Te=34*Math.pow(500/34,Math.pow(u(),1.15)),he=-Math.sin(re)*Te,Re=-Math.cos(re)*Te;if(d(he,Re)<5||!p(he,Re))continue;let st=s(he*.055+2,Re*.055+90);u()>.15+1.1*w(.3,.65,st)||j(he,Re,Math.min(se(he,Re,12)*1.6,.5+.9*st)*u.range(.7,1.3)*(1+.5*w(90,300,Te)),{g:u.range(.4,1),c:(s(he*.12+33,Re*.12)-.5)*1+.8+u.gauss()*.2})}let ke=Math.round(3e3*St);for(let Q=0;Q<ke;Q++){let re=u.range(11,58)*Ct,Te=80*Math.pow(3.3,Math.pow(u(),1.25)),he=-Math.sin(re)*Te,Re=-Math.cos(re)*Te;if(d(he,Re)<3||!p(he,Re,9))continue;let st=s(he*.045+12,Re*.045+40),gt=s(he*.16+2,Re*.16+81),Tt=104+44*(st-.5)+16*(gt-.5);if(u()>w(Tt-9,Tt+12,Te)*(.2+.9*w(.25,.6,.6*gt+.4*s(he*.09+5,Re*.09+70))))continue;let Ft=w(.2,.8,s(he*.09+12,Re*.05+40)),Qt=(.12+.34*Ft*(.4+st)+.3*gt)*u.range(.6,1.2);oe(he,Re,2*Qt)&&He.push(P({x:he,z:Re,s:Qt,yaw:u()*6.283,c:(gt-.5)*.9+(st-.5)*.9+u.gauss()*.12+.75+.35*w(130,210,Te)-.6*w(36,46,re/Ct),g:u.range(.2,.9)-.9*w(.7,1,Ft),open:.8},u,.1,.06))}let me=[],Se=Math.round(3400*St);for(let Q=0;Q<Se;Q++){let re=u.range(38,78),Te=38+34*Math.sqrt(u()),he=-Math.sin(re*Ct)*Te,Re=-Math.cos(re*Ct)*Te,st=d(he,Re);if(st>3.4||st<-6.5)continue;let gt=s(he*.28+14,Re*.28+66),Tt=w(38,41,re)*(1-w(72,78,re))*w(-6.5+2.5*gt,-3.5+2*gt,st)*(1-.6*w(1.5,3.4,st));if(u()>Tt)continue;let Ft=w(44.5,46.5,re)*(1-w(53.5,55.5,re)),Qt=s(he*1.1+3,Re*1.1+47),Yo=(1.5+.55*w(42,47,re))*(.94+.24*gt)*(.84+.34*Qt)*(1-.32*Ft)*u.range(.85,1.08),Co=Math.max(h(he,Re),-.1);me.push(P({x:he,z:Re,y:Co,s:(Yo-Co)/2,yaw:u()*6.283,c:u.gauss()*.3+(gt-.5)*.8+(Qt-.5)*.7-.2+.3*w(47,41,re)+.7*w(51,56,re)-.4*Ft,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ye=e.rng("left-reed-mass"),Ae=me.map(Q=>{let re=R(Q.x,Q.z),Te=1-.38*w(.4,.7,s(Q.x*.17+90,Q.z*.17+12))-.16*s(Q.x*.6+7,Q.z*.6+33),he=s(Q.x*.28+14,Q.z*.28+66),Re=s(Q.x*1.1+3,Q.z*1.1+47),st=w(44.5,46.5,re)*(1-w(53.5,55.5,re));return{x:Q.x,z:Q.z,y:Q.y,s:Q.s*Te*1.1,yaw:re*Ct,tx:Q.tx,tz:Q.tz,c:Ye.gauss()*.06+(he-.5)*1.1+(Re-.5)*.7-.3+.3*w(47,41,re)+.7*w(51,56,re)-.8*st,g:Ye.range(.2,.5),open:.45}}),pe={density:"grass",rnd:u},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},Oe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];N(Y,3,u).forEach((Q,re)=>L(`bank growth ${re}`,jo(u,{...ye,...Oe[re],sides:7,rings:2,segs:2}),Q,pe));let Fe=de.map(Q=>u()<le(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>L(`yard turf ${Q}`,jo(u,{...ye,tones:Q,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((Te,he)=>Fe[he]===(re===1)),pe)),L("bank growth far",jo(u,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ve,pe);let pt=fe.map(Q=>u()<le(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>L(`yard fringe ${Q}`,jo(u,{...ye,tones:Q,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((Te,he)=>pt[he]===(re===1)),pe));let lt={density:"reed",rnd:u},mt={segs:2,tone:Vt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Q,re)=>L(`bank reed ${re}`,Mo(u,{...mt,glow:.18,...Q}),$.filter((Te,he)=>he%2===re),lt)),L("bank reed stems",on(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Le,lt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Q,re)=>L(`reed stand left ${re}`,Mo(u,{segs:2,tone:Ja,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Q}),me.filter((Te,he)=>he%2===re),{...lt,share:()=>1-v.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Q,re)=>L(`reed mass left ${re}`,qs(Ye,{tone:Ja,glow:.3,foot:.5,...Q}),Ae.filter((Te,he)=>he%2===re),{density:"reed",rnd:Ye,share:()=>v.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Q,re)=>L(`reed field ${re}`,Mo(u,{...mt,tone:en,glow:.05,uneven:.1,foot:1,...Q}),He.filter((Te,he)=>he%2===re),{...lt,layer:e.LAYERS.MAIN_ONLY})),L("bank reed far",Mo(u,{...mt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ue,lt)}function ee(){let u=e.rng("dike-grass"),I={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},q=[],Y=[],ve=[],$=[],ue=(j,Z)=>.5*j-.85*Z-.6,de=(j,Z)=>1-w(-2.2,0,j+.7-(s(Z*.3+14,2.7)-.5)*1.2-(s(Z*1.1+5,8.1)-.5)*.5),fe=j=>w(-19,-13,j),Le=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),He=(j,Z,ke,me,Se)=>{let Ye=Math.round((Z-j)*12.2*ke*St);for(let Ae=0;Ae<Ye;Ae++){let pe=u.range(-3.9,8.3),ye=u.range(j,Z),Oe=h(pe,ye);if(Oe<(pe<0?-.24:.02))continue;let Fe=f(pe,ye);if(Fe>.12&&!(Fe<.55&&u()<.25))continue;let pt=s(pe*.8+17,ye*.45+70),lt=Math.max(1-w(-2.9,-1.3,pe),w(5,7.4,pe)*.85),mt=de(pe,ye),Q=pe>-.3&&pe<2.7,re=w(-1.6,-.2,pe)*(1-w(3.4,4.6,pe)),Te={x:pe,z:ye,y:Oe+.01-.04*Math.min(1,4*Math.max(Fe,f(pe-.45,ye),f(pe+.45,ye))),yaw:Le+(s(pe*.5+9,ye*.3+41)-.5)*2.4+u.gauss()*.8,c:ue(re,mt)+.2-.3*fe(ye),g:.3*re+.1-.6*fe(ye),open:.6+.4*re};Te.tx=Math.atan((h(pe-.2,ye)-h(pe+.2,ye))/.4),Te.tz=Math.atan((h(pe,ye-.2)-h(pe,ye+.2))/.4);let he=(.75+.5*pt+lt*.4)*(Q||Fe>.12?.6:1)*u.range(.8,1.2);Te.s=me?he*1.15:he,Te.sy=1-.55*w(5.4,7,pe),Se.push(Te)}};He(-34,-9.5,4.6,!1,q),He(-160,-34,2.3,!0,ve),He(-9.5,14,1.6,!0,$);let ne=Math.round(50.5*12.2*7.5*St);for(let j=0;j<ne;j++){let Z=u.range(-3.9,8.3),ke=u.range(-60,-9.5),me=h(Z,ke);if(me<(Z<0?-.1:.05)||Math.max(f(Z,ke),f(Z-.15,ke),f(Z+.15,ke))>.1)continue;let Se=Z>-.3&&Z<2.7,Ye=w(.25,.7,s(Z*.9+44,ke*.6+3))*(.4+.6*w(.3,.6,s(Z*2.6+7,ke*1.9+60)));if(u()>(Se?.3:.15+.85*Ye)*w(-62,-30,ke))continue;let Ae=Math.max(1-w(-2.9,-1.3,Z),w(5,7.4,Z)*.85),pe=de(Z,ke),ye=w(-1.6,-.2,Z)*(1-w(3.4,4.6,Z)),Oe=u()<.3;Y.push({x:Z,z:ke,y:me-.01,s:(.55+1*u()**2.2)*(Se?.55:.8+.45*Ae)*(1+.5*w(-30,-60,ke))*(Oe?.7:1),sy:u.range(.7,1.3)*(1-.4*w(5.4,7,Z))*(Oe?1.5:1),yaw:u()*6.283,c:ue(ye,pe)+(Oe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(ke),g:u.range(.2,.8)-.8*fe(ke),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((j,Z,ke)=>L(`turf ${Z}`,nn(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...j}),q.filter((me,Se)=>Se%ke.length===Z),I)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((j,Z,ke)=>L(`tussock ${Z}`,Us(u,j),Y.filter((me,Se)=>Se%ke.length===Z),I));let we=[],se=Math.round(85*2.6*7*St);for(let j=0;j<se;j++){let Z=u.range(-95,-10),ke=B(l.dike.xWater,Z)+u.range(-.9,1.7),me=h(ke,Z);if(me<-.12)continue;let Se=s(ke*.7+23,Z*.38+51);u()>w(.3,.65,Se)*(1-w(.9,1.7,ke-B(ke,Z)))||we.push({x:ke,z:Z,y:me,s:u.range(.9,1.8)*(.6+.8*Se),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}L("verge tufts",Ko(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),we,I),L("turf mid",nn(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ve,I),L("grass side",Ko(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,I);let le=[],oe=Math.round(1500*St);for(let j=0;j<oe;j++){let Z=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),ke=u.range(-75,-1.5)*Ct,me=u()<.3,Se=-Math.cos(ke)*Z,Ye=me?l.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(ke)*Z,Ae=h(Ye,Se);if(Ye<16||Ae<.02)continue;let pe=s(Ye*.05+9,Se*.05+3);le.push({x:Ye,z:Se,y:Ae,s:(me?.8:.4+.6*pe)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}L("field grass",Ko(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),le,I)}function te(){let u=e.rng("shrubs"),I=e.rng("more shrubs"),q=(oe,j)=>{let Z=i.yawDeg*Ct+Math.atan((1376-oe)/2023);return{x:-Math.sin(Z)*j,z:-Math.cos(Z)*j}},Y=(oe,j,Z,ke=1)=>({...q(oe,j),s:Z,sy:ke,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),ve=[Y(385,51.5,1.12),Y(470,53.5,.95),Y(590,51.5,.98),Y(655,53,.72),Y(8,57,1),Y(530,52,.85),Y(430,50.5,.8,1.1),Y(560,50.5,.78),Y(626,50.5,.8,1.1),Y(-50,56,.95),Y(500,50.5,.72),Y(352,52.5,.7),Y(410,54.5,.98),Y(545,55,.92),Y(-160,56,1),Y(605,54.5,.85),Y(450,50.6,.6,.8),Y(610,50,.5,.8),Y(480,50.4,.6,.8),Y(345,52,.5,.8)],$=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(oe=>le({H:4.6,leaves:1250,leafSize:.1,brown:.15,...oe})),ue={density:"shrub",rnd:u,keepOrder:!0,over:So},de=(oe,j)=>{let Z=[...oe];for(let ke=0;Z.length<Math.round(oe.length*So/1.2);ke++){let me=oe[ke%oe.length],{x:Se,z:Ye}=me;for(let Ae=0;Ae<12;Ae++){let pe=I()*6.283,ye=j*me.s*I.range(.5,1.3),[Oe,Fe]=[me.x+Math.cos(pe)*ye,me.z+Math.sin(pe)*ye];if(!(!p(Oe,Fe,7)||h(Oe,Fe)<Math.max(.15,h(me.x,me.z)-.5))){[Se,Ye]=[Oe,Fe];break}}Z.push({...me,x:Se,z:Ye,s:me.s*I.range(.55,.9),yaw:I()*6.283,c:me.c+I.range(-.3,.3),g:me.g+I.range(-.1,.1)})}return Z};$.forEach((oe,j)=>L(`shrub ${j}`,oe.geometry,de(ve.filter((Z,ke)=>ke%4===j),2.4),{...ue,leaves:oe}));let fe=le({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});L("small tree",fe.geometry,[Y(832,109,1),Y(812,113,.7)].map(oe=>({...oe,c:1.1,g:.8})),{...ue,leaves:fe,over:1});let Le=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(oe=>({...Y(...oe),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(oe=>le({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...oe})).forEach((oe,j)=>L(`thicket ${j}`,oe.geometry,de(Le.filter((Z,ke)=>ke%2===j),2.4),{...ue,leaves:oe}));let ne=[],we=(oe,j,Z)=>ne.push({x:oe,z:j,s:Z,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((oe,j)=>{if(j!==0)for(let Z=0;Z<8;Z++){let ke=u.range(-.4,Math.PI+.6),me=u.range(7,14);we(oe.x+Math.cos(ke)*me,oe.z+Math.sin(ke)*me,(.3+.55*u()**1.5)*(1+j*.15))}});for(let oe=0;oe<46;oe++){let j=-118*Math.pow(6,u()),Z=-30.5-24*u()**1.7;p(Z,j,9)&&we(Z,j,(.22+.85*u()**2.2)*(1-j/1100))}for(let oe of[1110,1190,1300,1330,1445,1500]){let j=q(oe+u.range(-15,15),u.range(118,170));we(j.x,j.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(oe=>le({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...oe})).forEach((oe,j)=>L(`bush ${j}`,oe.geometry,de(ne.filter((Z,ke)=>ke%3===j),3.5),{...ue,leaves:oe}));function le(oe){let j=Ks(u,{...oe,leaves:Math.round(oe.leaves*1.6),extra:{leaves:Math.round(oe.leaves*(So-1.6)),rnd:I}});return j.leafIndexCount=j.geometry.index.count-j.branchIndexCount,j.over=So,j}}O(),X(),ee(),te(),o.add(S);let ae=e.quality,Me={reed:1,grass:ae.plants?.grass??1,shrub:ae.plants?.shrub??1},Be=(u,I=1)=>{let q=.45+.55*ae.vegetation,Y=Math.min(1,Math.min(So,Me.shrub)/u.over*q)*I;return u.branchIndexCount+Math.floor(u.leafIndexCount*Y/6)*6},ge=u=>{let I=Me[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,I*1.6)*(I>1?I:1))):Math.min(u.total,Math.round(u.total/u.over*I*ae.vegetation*(u.share?u.share():1)))},ze=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),Ce=ze(e.quality.lod),Ie=Xs(e,x),$e=Zs(t),De={x:e.eye.x,y:i.position[1],z:e.eye.z},Pe=3,xe=8,ie=(u,I)=>{let q=Math.imul(I+1,2654435761)^Math.imul(u+7,40503);return q=Math.imul(q^q>>>15,2246822507),q^=q>>>13,(q>>>0)/4294967296},Ee=()=>{let u=2*Math.tan(e.camera.fov*Ct/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function We(u,I){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[I]){let{xs:q,zs:Y,sizes:ve}=u.inst,$=u.geometry.boundingBox,ue=2*Math.max($.max.x,-$.min.x)*ve[I*2]+.2,de=!1;for(let fe=-1;fe<=1&&!de;fe+=.25)de=f(q[I]+fe*ue,Y[I])>.1||Qe(q[I]+fe*ue,Y[I]);u.tight[I]=de?1:-1}return u.tight[I]>0}let Qe=(u,I)=>u>l.path.xCenter&&h(u,I)<.03;function ct(u,I){let{xs:q,zs:Y,n:ve}=u.inst,[$,ue]=Ce.on?Ce[u.density]:[1/0,1/0],de=[],fe=[],Le=[];for(let se=0;se<ve;se++){let le=Math.hypot(q[se]-De.x,Y[se]-De.z)*I*(u.leaves?1:.85+.3*ie(u.id,se));(le<$||le<ue&&We(u,se)?de:le<ue?fe:Le).push(se)}let He=u.geometry.index.count/3,ne=(se,le)=>se.concat(le).sort((oe,j)=>oe-j),we=se=>se.length*He/u.over;return Le.length&&we(Le)<3e3&&!u.leaves&&([fe,Le]=[ne(fe,Le),[]]),fe.length&&we(fe)<600&&([de,fe]=[ne(de,fe),[]]),{whole:de,fewer:fe,clumps:Le,far:I}}let C=(u,I)=>u.whole.length===I.whole.length&&u.fewer.length===I.fewer.length;function U(u){if(u.model)return u.model;let I=u.geometry.attributes.aMisc,q=u.geometry.attributes.aBend,Y=0,ve=0;for(let ne=0;ne<I.count;ne++)I.getZ(ne)<0&&Y++,ve=Math.max(ve,q.getX(ne));let{xs:$,zs:ue,n:de}=u.inst,fe=new Float32Array(de),Le=new Float32Array(de);for(let ne=0;ne<de;ne++){let[we,se]=na(e.eye,$[ne],ue[ne]);fe[ne]=we*se,Le[ne]=se}let He=0;for(let ne=0;ne<de;ne++)He+=u.geometry.boundingBox.max.y*u.inst.sizes[ne*2+1]/de;return u.model={flex:I.getX(0),turf:Y>I.count/2,top:Math.max(.2,ve),tall:He,across:fe,depth:Le}}function ce(u,I,q){if(u.front>170)return[I,q];let Y=Math.atan(I/2/u.front)/Ct,ve=R(u.x-De.x,u.z-De.z);if(ve+Y<30.7||ve-Y>33.8)return[I,q];let $=Math.max(30.7-ve,ve-33.8),ue=2*u.front*Math.tan($*Ct);return ue>.4*I?[ue,q]:[I,Math.min(q,Math.max(.15,De.y-.0128*u.front-.3-u.y))]}let Ve=(u,I)=>Math.max(f(u,I),f(u-.3,I),f(u+.3,I))>.1;function Ge(u,I){let q=$=>{let ue=0;for(;ue<I/2&&f(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az)<.1&&!Qe(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az);)ue+=.1;return Math.min(ue,I/2)},[Y,ve]=[q(-1),q(1)];return Y+ve>I-.01?[I,0]:[Math.max(.1,Y+ve),(ve-Y)/2]}let Ke=0;function at(){let u=new Set(T);for(let $ of T){S.remove($);let ue=$.geometry;for(let de of Object.keys(ue.attributes))G.has(de)||ue.deleteAttribute(de);ue.setIndex(null),ue.dispose(),$.dispose()}e.culler.drop(u),T.length=0,b.length=0,F.length=0;let I=Ce.on?1/Ce.mirror:1,q=[],Y=[];for(let $ of D){let ue={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},de;if($.layer===e.LAYERS.BOTH){let fe=ct($,1),Le=I===1?fe:ct($,I);de=C(fe,Le)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,Le]]}else de=[[$.layer,ct($,$.layer===e.LAYERS.REFLECTION_ONLY?I:1)]];$.pictures=null;for(let[fe,Le]of de){if(Le.whole.length&&A($.name,$.geometry,y,$.inst,Uint32Array.from(Le.whole),fe,ue),Le.fewer.length){$.wide||($.wide=$.leaves?rn(t,$.geometry,1.5,$.leaves.branchIndexCount):rn(t,$.geometry,2));let He=$.leaves?Le.fewer:Le.fewer.filter(ne=>ne%2===0);He.length&&A(`${$.name} (fewer)`,$.wide,y,$.inst,Uint32Array.from(He),fe,{...ue,leafShare:.5})}if(Le.clumps.length){let He=U($),ne=Ce[$.density][1],we=[[],[]],se=ge(ue),le=Le.clumps.filter(me=>me<se);for(let me of le)Ve($.inst.xs[me],$.inst.zs[me])||we[$.inst.xs[me]<l.path.xCenter?0:1].push(me);let oe=$.leaves?le.map(me=>[me]):we.flatMap(me=>me.length?$s(me,He.across,He.depth,Se=>Ce.clump*Math.min(6,Math.max(1,Se*Le.far/ne)),Se=>Math.max(1,.05*Se),Se=>Math.max(.8,Math.min(.15*Se,.7*He.tall/(De.y/Se+.05)))):[]);if(!oe.length)continue;let j=oe.map(me=>Ys(De,$.inst,me,$.geometry.boundingBox)),Z=me=>{let Se={kind:$,group:oe[me],place:j[me],layer:Y.length};return Y.push(Se),Se},ke;if($.leaves&&$.inst.n<=xe)$.pictures||($.pictures=[]),ke=oe.map((me,Se)=>$.pictures[me[0]]||($.pictures[me[0]]=Z(Se)));else{let me=j.map(Se=>Se.front/Se.sy);if(!$.pictures){let Se=oe.map((Oe,Fe)=>Fe).sort((Oe,Fe)=>me[Oe]-me[Fe]),Ye=oe.map(Oe=>Oe.length).sort((Oe,Fe)=>Oe-Fe)[oe.length>>1],Ae=Se.filter(Oe=>oe[Oe].length===Ye),pe=Ae.length>=Pe?Ae:Se,ye=new Set(Array.from({length:Pe},(Oe,Fe)=>pe[Math.floor((Fe+.5)/Pe*pe.length)]));$.pictures=[...ye].map(Oe=>Object.assign(Z(Oe),{away:me[Oe]}))}ke=me.map(Se=>$.pictures.reduce((Ye,Ae)=>Math.abs(Math.log(Ae.away/Se))<Math.abs(Math.log(Ye.away/Se))?Ae:Ye))}q.push({kind:$,layer:fe,groups:oe,places:j,pick:ke})}}}if(Y.length){Ie.reserve(Y.length),Ke=Ee();let $=Y[Y.length-1];for(let ue of Y)Object.assign(ue,Ie.bake(ue.layer,ue.kind.geometry,ue.kind.inst,ue.group,ue.place,Ke,ue.kind.leaves?Be(ue.kind.leaves):1/0,ue===$))}let ve=new Map;for(let{kind:$,layer:ue,groups:de,places:fe,pick:Le}of q){let He=U($);ve.has(ue)||ve.set(ue,[]);let{data:ne}=$.inst;de.forEach((we,se)=>{let le=fe[se],oe=Le[se],j=oe.place,[Z,ke]=ce(le,Math.max(.05,le.spread+(oe.w-j.spread)*(le.sx/j.sx)),oe.h*(le.rise/j.rise)),[me,Se]=$.leaves?[Z,0]:Ge(le,Z),Ye=[0,0,0];for(let pe of we)for(let ye=0;ye<3;ye++)Ye[ye]+=ne[pe*4+1+ye]/we.length;let Ae=le.n/j.n*(me/Z);ve.get(ue).push({front:le.front,x:le.x+Se*le.ax,y:le.y+Se*le.lieAcross+oe.y0*(ke/oe.h),z:le.z+Se*le.az,w:me,h:ke,plant:[ie($.id+2e3,we[0]),Ye[0],Ye[1],Ye[2]],clump:[oe.layer,(Ae<.75?Ae:Math.max(1,Math.round(Ae)))*($.leaves||ie($.id+3e3,we[0])<.5?1:-1),Math.max(-1,He.flex),(He.turf?-1:1)*He.top],lie:le.lieAcross})})}for(let[$,ue]of ve){ue.sort((ne,we)=>ne.front-we.front);let de=ue.length,fe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},Le=new Float32Array(de*4),He=new Float32Array(de*4);ue.forEach((ne,we)=>{k.compose(W.set(ne.x,ne.y,ne.z),M.identity(),H.set(ne.w,ne.h,ne.w)),k.toArray(fe.matrices,we*16),fe.data.set(ne.plant,we*4),fe.xs[we]=ne.x,fe.ys[we]=ne.y,fe.zs[we]=ne.z,fe.sizes[we*2]=ne.w,fe.sizes[we*2+1]=ne.h,Le.set(ne.clump,we*4),He[we*4]=ne.lie}),A("clumps",$e,g,fe,Uint32Array.from(fe.xs.keys()),$,{clumps:!0,total:de,over:1,leaves:null},[["iClump",Le,4],["iLie",He,4]])}}at();let Mt=(u,I)=>{let q=0,Y=u.length;for(;q<Y;){let ve=q+Y>>1;u[ve]<I?q=ve+1:Y=ve}return q};function ut(){for(let u of F){let I=u.clumps?u.total:ge(u),q=u.leaves?Be(u.leaves,u.leafShare):null;u.count=I;for(let Y of u.meshes)Y.count=Mt(Y.userData.ranks,I),q!==null&&Y.geometry.setDrawRange(0,q),Y.userData.on=Y.count>0,Y.visible=Y.userData.on}}let bt=0,Ue=()=>Ce.on&&(bt=performance.now()),Ze=u=>a.define({tab:"Foliage",step:.01,...u});Ze({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:St,value:1,onChange:u=>(Me.reed=u,ut(),Ue())}),Ze({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:St,value:Me.grass,onChange:u=>(Me.grass=u,ut(),Ue())}),Ze({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:So,value:Me.shrub,onChange:u=>(Me.shrub=u,ut(),Ue())}),Ze({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>m.uVegHeight.value=u}),Ze({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>m.uVegVariation.value=u}),Ze({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>m.uVegThrough.value=u}),Ze({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>m.uVegBend.value=u}),Ze({id:"foliage.bendTall",group:"Wind",label:"Bushes: bending with height",unit:"m",min:0,max:1.5,value:m.uVegBendTall.value,onChange:u=>m.uVegBendTall.value=u,note:"How far the wind moves the top of a 5 m bush. One twice as tall bends four times as far. Bending and Wind strength act on top of this."}),Ze({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(v.leftMass=u,ut(),Ue())}),Ze({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(v.bedPlumes=u,ut(),Ue())}),Ze({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>m.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:ae.vegetation,onChange:u=>e.leveling()||(ae.vegetation=u,ut(),Ue())});let cr=(u,I,q,Y,ve)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:I,value:q(Ce),...ve,onChange:$=>{e.leveling()||(Y(Ce,$),bt=performance.now())}}),fo={unit:"m",min:5,max:400,step:5},dn=[["lod","Simpler plants with distance",u=>u.on,(u,I)=>u.on=!!I,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,I)=>u.reed[0]=I,fo],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,I)=>u.reed[1]=I,fo],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,I)=>u.grass[0]=I,fo],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,I)=>u.grass[1]=I,fo],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,I)=>u.shrub[0]=I,fo],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,I)=>u.shrub[1]=I,fo],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,I)=>u.mirror=I,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,I)=>u.clump=I,{min:2,max:12,step:1}]];for(let u of dn)cr(...u);ut();let ka="";function Ma(){let u=Math.max(1,m.uVegHeight.value),I=m.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),q=Math.max(.3,2.3*m.uVegBendTall.value*u)*I,Y=Math.max(1,e.uniforms.uGroundScale.value),ve=`${u.toFixed(2)} ${q.toFixed(2)} ${Y.toFixed(2)}`;if(ve!==ka){ka=ve;for(let $ of b)$.bound(u,q,Y)}}Ma();function zo(){bt=0,at(),ut(),ka="",Ma(),e.invalidate()}let fn=()=>Ue();return e.renderer.domElement.addEventListener("webglcontextrestored",fn),{group:S,update(){let u=Ee();Ce.on&&!bt&&Math.abs(Math.log2(u/Ke))>.4&&(bt=performance.now()),bt&&(e.isShot||performance.now()-bt>250)&&zo(),Ma(),m.uVegPixel.value=u,x.uClumpLook.value.y=ae.msaa?.15:.4},setQuality(u){ae=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),Ce=ze(u.lod);for(let[I,,q]of dn)e.showQuality(`quality.${I}`,q(Ce));zo()},useLevels(u){return Ce.on===u?!1:(Ce.on=u,zo(),!0)},tryLevels(u){let I=Ce,q=ze(u);return JSON.stringify(q)===JSON.stringify(I)?null:(Ce=q,zo(),()=>{Ce=I,zo()})},levels:()=>({lod:Ce,bakedAngle:Ke,layers:Ie.layers,kinds:D.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(I=>({layer:I.layer,n:I.group.length,w:I.w,h:I.h,y0:I.y0,front:I.place.front,spread:I.place.spread,deep:I.place.deep,rise:I.place.rise}))})),entries:F.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>Ie.read(u)}),describe(){return F.map(u=>{let I=u.meshes[0],q=I.geometry,Y=Math.min(q.index.count,q.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:Y,tris:Y*u.count,pieces:u.meshes.length,reflected:I.layers.mask!==2,main:I.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",fn),o.remove(S);for(let u of F)for(let I of u.meshes)I.geometry.dispose(),I.dispose();for(let u of D)u.wide?.dispose();Ie.dispose(),$e.dispose(),g.dispose(),y.dispose()}}}var un={};ro(un,{create:()=>Ll});var Qs={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ya=.3,Js=-1.6,Xt=8;async function er(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:l,z0:r,w:i,h:s}=t,d=(t.x1-l)/i,c=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,h=new Uint16Array(i*s),y=Math.ceil(i/Xt),g=Math.ceil(s/Xt),m=new Float32Array((y+1)*(g+1));for(let b=0;b<=g;b++){let v=r+Math.min(b*Xt,s)*c;for(let w=0;w<=y;w++)m[b*(y+1)+w]=a(l+Math.min(w*Xt,i)*d,v)}let x=f(ya);for(let b=0;b<g;b++){for(let v=0;v<y;v++){let w=b*(y+1)+v,R=m[w],p=m[w+1],k=m[w+y+1],M=m[w+y+2],E=Math.min(R,p,k,M),z=Math.max(R,p,k,M),W=Math.min(i,(v+1)*Xt),H=Math.min(s,(b+1)*Xt),D=E>=ya?x:z-E<1e-4&&z<-1?f(E):-1;for(let L=b*Xt;L<H;L++){let G=L*i;if(D>=0){h.fill(D,G+v*Xt,G+W);continue}let T=r+(L+.5)*c;for(let A=v*Xt;A<W;A++){let N=a(l+(A+.5)*d,T);h[G+A]=f(N>ya?ya:N<Js?Js:N)}}}o&&await o()}let S=new n.DataTexture(h,i,s,n.RedFormat,n.HalfFloatType);S.minFilter=S.magFilter=n.LinearFilter,S.wrapS=S.wrapT=n.ClampToEdgeWrapping,S.generateMipmaps=!1,S.colorSpace=n.NoColorSpace,S.needsUpdate=!0;let F=new n.Vector4(l,r,1/(t.x1-l),1/(t.z1-r));return{texture:S,map:F}}async function tr(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(l=>setTimeout(l,0)),t=performance.now())},n=await er(e,Qs.near,o),a=await er(e,Qs.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var cn={kMin:7,kMax:44};function or(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),l=new Float32Array(224),r=0;for(let m=0;m<56;m++){let x=7*Math.pow(6.285714285714286,(m+a())/56),S=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),F=Math.round(x*Math.cos(S)),b=Math.round(x*Math.sin(S));F===0&&b===0&&(F=1);let v=.7+.6*a();l.set([F,b,v,a()*Math.PI*2],m*4),r+=.5*v*v}for(let m=0;m<56;m++)l[m*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:l}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=new o.Mesh(new o.PlaneGeometry(2,2),s);d.frustumCulled=!1;let c=new o.Scene;c.add(d);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),h=n.getRenderTarget(),y=n.getActiveCubeFace(),g=n.getActiveMipmapLevel();return n.setRenderTarget(i),n.render(c,f),n.setRenderTarget(h,y,g),d.geometry.dispose(),s.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function ar(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var Sl=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Tl=`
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
}`;function nr(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},l=new t.BufferGeometry;l.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:Sl,fragmentShader:Tl,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),s=r({}),d=new t.Mesh(l,s);d.frustumCulled=!1;let c=new t.Scene;c.add(d);let f=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:c,camera:f,mesh:d,materials:[i,s]});let h=null,y=null,g=null,m=[],x={w:0,h:0,samples:-1};function S(){for(let p of[h,y,g])p&&p.dispose();h&&h.depthTexture&&h.depthTexture.dispose(),h=y=g=null}function F(p,k,M){if(p=Math.max(8,Math.round(p)),k=Math.max(8,Math.round(k)),M=Math.max(0,Math.min(M|0,o.capabilities.maxSamples||0)),h&&x.w===p&&x.h===k&&x.samples===M)return;S(),x={w:p,h:k,samples:M};let E=new t.DepthTexture(p,k);h=new t.WebGLRenderTarget(p,k,{type:t.HalfFloatType,samples:M,depthBuffer:!0,stencilBuffer:!1,depthTexture:E,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),h.texture.name="water reflection",m=[{atlas:null,y:0,h:k}];let z=[0,0],W=k;for(let D=1;D<=6;D++){W=Math.max(1,Math.ceil(W/2));let L=D&1;m.push({atlas:L,y:z[L],h:W}),z[L]+=W+2}let H={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};y=new t.WebGLRenderTarget(p,Math.max(1,z[1]),H),g=new t.WebGLRenderTarget(p,Math.max(1,z[0]),H),y.scissorTest=g.scissorTest=!0,a.tRefl.value=h.texture,a.tPyrA.value=y.texture,a.tPyrB.value=g.texture,a.uLvl.value[0].set(1,0,.5/k,1-.5/k);for(let D=1;D<=6;D++){let L=m[D],G=(L.atlas?y:g).height;a.uLvl.value[D].set(L.h/G,L.y/G,(L.y+.5)/G,(L.y+L.h-.5)/G)}}function b(p,k){let M=p.matrixWorld.elements;n.matrix.set(-M[0],M[4],M[8],M[12],M[1],-M[5],-M[9],2*k-M[13],-M[2],M[6],M[10],M[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let E=n.projectionMatrix.copy(p.projectionMatrix),z=E.elements;for(let B of[0,4,8,12,1,5,9,13])z[B]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*x.h*Math.abs(z[5]),x.h);let W=n.matrixWorld.elements,H=W[1],D=W[5],L=W[9],G=W[13]-k+.003,T=(Math.sign(H)+z[8])/z[0],A=(Math.sign(D)+z[9])/z[5],N=(1+z[10])/z[14],P=2/(H*T+D*A-L+G*N);z[2]=H*P,z[6]=D*P,z[10]=L*P+1,z[14]=G*P,n.projectionMatrixInverse.copy(E).invert(),i.uniforms.uProjXY.value.set(z[0],z[5],z[8],z[9]),i.uniforms.uProjZ.value.set(z[2],z[6],z[10],z[14])}let v=new t.Color;function w(p,k,M){if(!h)return!1;k.updateMatrixWorld();let E=k.matrixWorld.elements;if(E[13]<=M+.02)return!1;let z=k.projectionMatrix.elements,W=-Math.abs(E[1])*((1+Math.abs(z[8]))/z[0])-Math.abs(E[5])*((1+Math.abs(z[9]))/z[5])-E[9];if(k.isPerspectiveCamera&&W>=0)return!1;b(k,M);let H=o.getRenderTarget(),D=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),G=o.xr.enabled,T=o.shadowMap.autoUpdate,A=o.autoClear;o.getClearColor(v);let N=o.getClearAlpha(),P=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(h),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=P;for(let B=1;B<=6;B++){let _=m[B-1],V=m[B],O=B===1?h:_.atlas?y:g,K=V.atlas?y:g,X=B===1?i:s;X.uniforms.tSrc.value=O.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[B-1]),B===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=h.depthTexture),X.uniforms.uTexel.value=1/O.height,X.uniforms.uSide.value=B>=4?(B&1?1:-1)*.1*2**B/x.w:0,d.material=X,K.viewport.set(0,V.y,x.w,V.h),K.scissor.set(0,V.y,x.w,V.h),o.setRenderTarget(K),o.render(c,f)}}finally{e.pass=P,o.setRenderTarget(H,D,L),o.xr.enabled=G,o.shadowMap.autoUpdate=T,o.autoClear=A,o.setClearColor(v,N)}return!0}function R(){S(),l.dispose(),s.dispose(),i.dispose()}return{uniforms:a,mirror:n,setSize:F,render:w,dispose:R,levels:6,overscan:1.08,get target(){return h},get atlases(){return[y,g]}}}var sr=`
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
`,zl=`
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
}`,Cl=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${sr}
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
${sr}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,El=`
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
}`,uo={VERT:zl,WATER_FRAG:Cl,LAND_FRAG:Rl,BED_FRAG:El};var ho=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],rr=680,Dl=.22,Xe={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function Al(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let s of t)n.set([s,0,i],3*a++);let l=[];for(let i=0;i<o.length-1;i++)for(let s=0;s<t.length-1;s++){let d=i*t.length+s,c=d+t.length;l.push(d,c,d+1,d+1,c,c+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(l),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function Ll(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:l}=e,r=e.CONFIG.LEVELS.water,i=await tr(e),s=or(e),d=nr(e),c={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...c,...d.uniforms,tRipple:{value:s.texture},uLayerMat:{value:ho.map(()=>new t.Vector4)},uLayerOff:{value:ho.map(()=>new t.Vector2)},uLayerAxis:{value:ho.map(()=>new t.Vector4)},uLayerAmp:{value:ho.map(M=>M.amp)},uLayerSwell:{value:ho.map(M=>M.swell)},uLayerLane:{value:ho.map(M=>M.lane)},uReflection:{value:Xe.reflection},uDistortion:{value:Xe.distortion},uRoughness:{value:Xe.roughness},uBrightness:{value:Xe.brightness},uDepthDarkening:{value:Xe.depthDarkening},uPatches:{value:Xe.patches},uLanes:{value:Xe.lanes},uWavelets:{value:Xe.wavelets},uStreaks:{value:Xe.streaks},uFarGold:{value:Xe.farGold},uNearRed:{value:Xe.nearRed},uFarPale:{value:Xe.farPale},uLineThin:{value:Xe.lineThin},uMillMirror:{value:Xe.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Xe.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(rr,0)},uDebug:{value:+(e.options?.wdebug||0)}},h=Al(t),y=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:uo.VERT,fragmentShader:uo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),g=new t.Mesh(h,y);g.name="water",g.position.y=r,g.frustumCulled=!1,g.renderOrder=-500,g.layers.set(l.MAIN_ONLY);let m=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...c},vertexShader:uo.VERT,fragmentShader:uo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),x=new t.Mesh(h,m);x.name="water land mask",x.position.y=r+.02,x.frustumCulled=!1,x.layers.set(l.REFLECTION_ONLY);let S=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:c.uGroundColor},vertexShader:uo.VERT,fragmentShader:uo.BED_FRAG,toneMapped:!1}),F=new t.Mesh(h,S);F.name="water bed",F.position.y=r-.12,F.frustumCulled=!1,F.renderOrder=11,F.layers.set(l.MAIN_ONLY),o.add(F,g,x);let b=(M,E,z)=>n.define({id:`water.${M}`,tab:"Water",label:E,...z});b("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Xe.reflection,onChange:M=>f.uReflection.value=M}),b("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Xe.brightness,onChange:M=>f.uBrightness.value=M}),b("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Xe.roughness,onChange:M=>f.uRoughness.value=M}),b("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Xe.distortion,onChange:M=>f.uDistortion.value=M}),b("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Xe.rippleSize}),b("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Xe.rippleSpeed}),b("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Xe.patches,onChange:M=>f.uPatches.value=M}),b("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Xe.lanes,onChange:M=>f.uLanes.value=M}),b("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Xe.wavelets,onChange:M=>f.uWavelets.value=M}),b("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Xe.streaks,onChange:M=>f.uStreaks.value=M}),b("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Xe.lineThin,onChange:M=>f.uLineThin.value=M}),b("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Xe.farGold,onChange:M=>f.uFarGold.value=M}),b("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Xe.nearRed,onChange:M=>f.uNearRed.value=M}),b("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Xe.farPale,onChange:M=>f.uFarPale.value=M}),b("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Xe.millMirror,onChange:M=>f.uMillMirror.value=M}),b("tint","Water color",{group:"Depth",type:"color",value:[...Xe.tint],scale:.25,onChange:M=>f.uTint.value.setRGB(M[0],M[1],M[2])}),b("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Xe.depthDarkening,onChange:M=>f.uDepthDarkening.value=M});let v=M=>M-Math.floor(M),w=Math.sqrt(cn.kMin*cn.kMax);function R(M){let E=a.uWindDir.value,z=Math.atan2(E.y,E.x),W=n.get("water.rippleSize"),H=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));ho.forEach((L,G)=>{let T=z+L.rot,A=Math.cos(T),N=Math.sin(T),P=L.tile*W;f.uLayerAxis.value[G].set(A,N,-N,A),f.uLayerMat.value[G].set(A/P,N/P,-N/P,A/P);let B=ar(P/w)*H*L.pace;f.uLayerOff.value[G].set(v(L.u0-B*M/P),L.v0)});let D=M*a.uWindSpeed.value*.1;f.uPatchMap.value.set(E.x*D,E.y*D,Math.max(.5,Math.sqrt(W))),f.uFray.value.set(rr/Math.sqrt(W),M*Dl*H)}function p(){let M=e.quality;d.setSize(e.size.width*M.reflectionScale,e.size.height*M.reflectionScale,Math.min(4,Math.max(2,M.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:M=>e.leveling()||(e.quality.reflectionScale=M,p(),k=!1)}),R(0);let k=!1;return{mesh:g,reflection:d,framesToConverge:1,update(M,E){R(E)},prerender(){let M=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(M[0],M[5]),!(e.skipMirror&&k)){g.visible=!1,F.visible=!1;try{k=d.render(o,e.camera,r)}finally{g.visible=!0,F.visible=!0}}},resize(){p(),k=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),k=!1},dispose(){o.remove(F,g,x),h.dispose(),y.dispose(),m.dispose(),S.dispose(),d.dispose(),s.dispose(),i.dispose()}}}var{FRAME:$o,CAMERA:At,SUN:xa,WIND:ba,ATMOSPHERE:Bt,LIGHT:ir,POST:Dt,QUALITY:To}=Qo,kt=Math.PI/180,Zt=["sky","terrain","windmills","vegetation","water"],Fl={sky:Ha,terrain:Wa,windmills:$a,vegetation:ln,water:un},Pl=qe.REVISION,hn=["low","medium","high"];function lr(e,t){let o=To[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}function _l(e){let t=[...Object.keys(wo),...va].flatMap(o=>["albedo","normal","rough"].map(n=>`${o}_${n}.webp`));return Promise.all(t.map(o=>new Promise(n=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>n(a),a.src=e+o})))}async function Bl(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(C=>setTimeout(C,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),l=To[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(z.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,d=null;zn(es);let c=Mn(),f=c.uniforms,h=An();for(let C of e.settings||[])h.define(C);let y={taken:!1,color:new qe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:qe.NoToneMapping,target:null};function g(){y.taken||(y.taken=!0,y.autoClear=t.autoClear,t.getClearColor(y.color),y.alpha=t.getClearAlpha(),y.autoReset=t.info.autoReset,y.toneMapping=t.toneMapping,y.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=qe.NoToneMapping)}function m(){y.taken&&(y.taken=!1,t.autoClear=y.autoClear,t.setClearColor(y.color,y.alpha),t.info.autoReset=y.autoReset,t.toneMapping=y.toneMapping,t.setRenderTarget(y.target))}g();let x=new qe.Scene,S=null,F=C=>{let U=ce=>{if(ce!==S){C(ce);for(let Ve of ce.children)U(Ve)}};U(x)},b=new qe.PerspectiveCamera(At.fovY,$o.aspect,At.near,At.far);b.rotation.order="YXZ";let v={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};b.layers.enable(v.MAIN_ONLY);let w=new qe.DirectionalLight(16777215,0);x.add(w,w.target);let R=new qe.HemisphereLight(16777215,7829367,0);x.add(R);let p=Hn(t,h,{skyMask:!0}),k=new qe.TextureLoader;k.setCrossOrigin("anonymous");let M=[],E=[],z={THREE:qe,CONFIG:Qo,renderer:t,scene:x,camera:b,params:h,shared:c,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:v,pass:"main",culler:In(qe),eye:{x:At.position[0],z:At.position[2],facing:At.yawDeg*kt},quality:{...To[l]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:w,fillLight:R,rng:Dn,applyHaze:C=>ta(C,c),addSharedUniforms:C=>Rn(C,c),windStrengthAt:(C,U)=>En(c,C,U),groundHeight:ua,groundKind:Pa,ground:{height:ua,kind:Pa,pathMask:ca,millLandDistance:Fa,shoreWobble:la,noise2:Un},loadTexture(C,U={}){let ce,Ve=new Promise(Ke=>ce=Ke),Ge=k.load(e.textureBase+C,ce,void 0,()=>{console.warn(`Kinderdijk scene: texture ${C} did not load`),ce()});return M.push(Ve),E.push(Ge),Ge.colorSpace=U.srgb?qe.SRGBColorSpace:qe.NoColorSpace,Ge.wrapS=Ge.wrapT=qe.RepeatWrapping,U.repeat&&Ge.repeat.set(U.repeat[0],U.repeat[1]),Ge.anisotropy=U.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Ge},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){z.accumEpoch++,z.accumFrame=0},refreshMaterials(){F(C=>{if(C.material)for(let U of Array.isArray(C.material)?C.material:[C.material])U&&!U.userData.noHaze&&ta(U,c)})}};i(),Gl(z);let W=!1;z.leveling=()=>W,z.showQuality=(C,U)=>{h.setDefault(C,U);let ce=W;W=!0,h.set(C,U),W=ce};let H=e.view||{},D=C=>C&&C.width>0&&C.height>0?{w:Math.round(C.width),h:Math.round(C.height)}:null,L={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:D(H.out)},G=null;function T(C){let U=lr(l,{width:L.cssW,height:L.cssH,dpr:L.dpr,coarse:e.coarse}),ce=Math.min(U,L.most),Ve=Math.max(2,Math.round(L.cssW*ce)),Ge=Math.max(2,Math.round(L.cssH*ce)),Ke=L.out?Math.max(Ve,L.out.w):Ve,at=L.out?Math.max(Ge,L.out.h):Ge;if(!C&&Ve===z.size.width&&Ge===z.size.height&&p.sceneTarget){p.setShare(L.share),G&&(G.width!==Ke||G.height!==at)&&G.setSize(Ke,at);return}z.size.width=Ve,z.size.height=Ge,p.setSize(Ve,Ge,z.quality.msaa,z.quality.drawScale),p.setShare(L.share),G?G.setSize(Ke,at):(G=new qe.WebGLRenderTarget(Ke,at,{type:qe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,generateMipmaps:!1}),G.texture.name="kinderdijk output"),b.aspect=L.cssW/L.cssH;for(let Mt of Zt)z.modules[Mt]?.resize?.(Ve,Ge);z.invalidate()}let A=C=>b.aspect>$o.aspect?2*Math.atan(Math.tan(C*kt/2)*$o.aspect/b.aspect)/kt:C;function N(){b.position.set(h.get("cam.x"),h.get("cam.y"),h.get("cam.z")),b.rotation.set(h.get("cam.pitch")*kt,h.get("cam.yaw")*kt,0);let C=h.get("cam.fov"),U=C;b.aspect>$o.aspect&&(U=2*Math.atan(Math.tan(C*kt/2)*$o.aspect/b.aspect)/kt),b.fov!==U&&(b.fov=U),b.updateProjectionMatrix(),b.updateMatrixWorld(!0)}let P=null,B=null,_=!1;function V(){if(!_){_=!0,d&&(d.textContent="",d.classList.remove("kd-root"),s=d=null),g();for(let C of Zt)z.modules[C]?.dispose?.();P&&P.dispose(),B&&B.before(b,null,!1),S&&x.remove(S),S=null,F(C=>{if(C.geometry&&C.geometry.dispose(),C.material)for(let U of Array.isArray(C.material)?C.material:[C.material])U&&U.dispose()});for(let C of E)C.dispose();p.dispose(),G&&G.dispose(),g(),m()}}e.onTeardown&&e.onTeardown(V);let O=async()=>{if(m(),await o(),_||a())throw new Error("Kinderdijk scene: the build was called off");g()},K=new Set;function X(){try{z.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let C of t.compile(x,b))K.add(C);for(let{root:C,camera:U,mesh:ce,materials:Ve,compile:Ge}of[...z.passes.splice(0),...p.passes()]){if(Ge){Ge();continue}let Ke=ce.material;for(let at of Ve)K.has(at)||(ce.material=at,t.compile(C,U),K.add(at));ce.material=Ke}}catch(C){console.warn("Kinderdijk scene: shaders are built by the first frame instead",C)}t.setRenderTarget(null)}z.buildShader=(C,U)=>{try{ta(C,c),t.setRenderTarget(p.sceneTarget),t.compile(new qe.Mesh(U,C),b,x),K.add(C)}catch(ce){console.warn("Kinderdijk scene: a shader is built later instead",ce)}t.setRenderTarget(null)};async function ee(){let C=new Set(K);for(;;){for(let U of C)(t.properties.get(U).currentProgram?.isReady()??!0)&&C.delete(U);if(!C.size)return;await O()}}let te=Zt.length+3;z.mirrorNeed=Zn(z);try{T(!0),N();let C=0;n(C,te),X();for(let U of Zt)await O(),z.modules[U]=await Fl[U].create(z)||{},X(),n(++C,te);P=ts(z),B=Jn(z),X()}catch(C){throw V(),C}let ae=()=>{W||(z.quality.drawScale=h.get("quality.temporal")?h.get("quality.drawScale"):null,g(),T(!0),m())};h.on("quality.temporal",ae),h.on("quality.drawScale",ae),h.on("quality.still",C=>W||(z.quality.still=C)),h.onAny(C=>{C.startsWith("birds.")||C.startsWith("tools.")&&C!=="tools.quality"||(z.invalidate(),C.startsWith("cam.")||z.lookEpoch++,(C.startsWith("light.sun")||C.startsWith("sky.")||C==="light.ambient")&&(z.envDirty=!0))});let Me={0:"off",2:"2x",4:"4x"};function Be(C,U){if(!To[C])return!1;U&&U.samples!==void 0&&(r=U.samples),l=C,Object.assign(z.quality,To[C]),i(),z.showQuality("quality.pixelRatio",z.quality.pixelRatio),z.showQuality("quality.msaa",Me[z.quality.msaa]||"off"),z.showQuality("quality.temporal",z.quality.drawScale!==null),z.showQuality("quality.still",!!z.quality.still),z.quality.drawScale!==null&&z.showQuality("quality.drawScale",z.quality.drawScale),g();for(let ce of Zt)z.modules[ce]?.setQuality?.(z.quality);return T(!0),!0}let ge=new qe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ze=new qe.Matrix4,Ce=-1,Ie=-1,$e=0,De=0,Pe={calls:0,triangles:0};function xe(C,U,ce=!1){z.time=U,f.uTime.value=U,N(),b.updateMatrixWorld();let Ve=!ge.equals(b.matrixWorld)||!ze.equals(b.projectionMatrix),Ge=Ce===z.accumEpoch&&!Ve,Ke=Math.abs(U-$e)>.5?0:Ie!==z.lookEpoch?3:void 0;Ie=z.lookEpoch,f.uMoved.value.set($e,z.size.width),$e=U,ge.copy(b.matrixWorld),ze.copy(b.projectionMatrix),Ce=z.accumEpoch,z.skipMirror=Ge&&(z.frame&1)===1&&!P.active,t.info.reset(),z.mirrorNeed.update(b,f.uGroundScale.value===1&&(!h.has("terrain.treeLine")||h.get("terrain.treeLine")===1)),P.update(b);for(let Mt of Zt)z.modules[Mt]?.update?.(C,U);for(let Mt of Zt)z.modules[Mt]?.prerender?.(z);z.culler.run(b);let at=B.before(b,p.temporal,!Ve&&Ke===void 0);p.render(x,b,{grainSeed:z.frame%97,bloom:z.quality.bloom,keepBloom:Ge&&(z.frame&1)===0,moved:Ve,restart:Ke,gathering:f.uGather,rotors:z.modules.windmills?.rotors,output:G,hold:ce}),at&&at(),Pe.calls=t.info.render.calls,Pe.triangles=t.info.render.triangles,z.frame++,z.accumFrame++}try{if(m(),await Promise.all(M),_||a())throw new Error("Kinderdijk scene: the build was called off");g(),await ee(),n(Zt.length+1,te);for(let C=0;C<E.length;C++)await O(),E[C].image&&t.initTexture(E[C]),n(Zt.length+1+(C+1)/E.length,te);await O(),xe(0,0),n(te,te),m()}catch(C){throw V(),C}let ie=()=>{let C=f.uSunDir.value,U=C.clone().transformDirection(b.matrixWorldInverse);return{sunDir:[C.x,C.y,C.z],sunView:[U.x,U.y,U.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:h.has("light.glare")?h.get("light.glare"):Dt.glare}};N(),b.updateMatrixWorld();let Ee=ie(),We={fov:io.fovY,matrixWorld:b.matrixWorld.clone()},Qe=new qe.Matrix4;return{ctx:z,params:h,get quality(){return l},setQuality(C){if(_)return!1;let U=Be(C);return m(),U},resize(C,U,ce,Ve,Ge){_||!(C>0&&U>0)||(L.cssW=C,L.cssH=U,L.dpr=ce||1,L.most=Ve>0?Ve:1/0,L.out=D(Ge),g(),T(!1),m())},setShare(C){C=Math.round(Math.min(1,Math.max(.5,C))*100)/100,C!==L.share&&(L.share=C,p.setShare(C))},get share(){return L.share},setFlock(C){P.setTexture(C)},world(C){if(_)return;let U=Math.min(.1,Math.max(0,C||0));De+=U,g(),xe(U,De,!0),m()},veil(){if(_||!p.held)return null;g();let C=p.veil();return m(),C},finish(C){_||!p.held||(g(),t.info.reset(),p.finish(C||null),Pe.calls+=t.info.render.calls,Pe.triangles+=t.info.render.triangles,m())},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return z.size.width},get height(){return z.size.height}},depth:{get texture(){let C=p.sceneTarget&&p.sceneTarget.depthTexture;return C||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:io.near,far:io.far},get light(){return{...ie(),was:Ee}},get solids(){return z.modules.windmills?z.modules.windmills.solids():[]},adopt(C){_||(S&&S!==C&&x.remove(S),S=C||null,S&&x.add(S))},get built(){return{camera:We.matrixWorld.elements.slice()}},get lens(){let C=1/Math.tan(A(We.fov)*kt/2);return{x:C/b.aspect,y:C}},get cameraMoved(){b.updateMatrixWorld();let C=Math.tan(We.fov*kt/2)/Math.tan(h.get("cam.fov")*kt/2);Qe.copy(b.matrixWorldInverse).multiply(We.matrixWorld);let U=Math.abs(C-1)<1e-6;for(let ce=0;U&&ce<16;ce++)U=Math.abs(Qe.elements[ce]-(ce%5===0?1:0))<1e-6;return U?null:{view:Qe.elements.slice(),zoom:C}},frame(C){if(_)return;let U=Math.min(.1,Math.max(0,C||0));De+=U,g(),xe(U,De),m()},output:{get texture(){return G.texture},get width(){return G.width},get height(){return G.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-h.get("light.glare")*2.3},get exposure(){return h.get("light.exposure")}},get grade(){return{exposure:h.get("light.exposure"),contrast:h.get("light.contrast"),saturation:h.get("light.saturation")}},setting(C,U){return U!==void 0&&h.set(C,U),h.get(C)},panel(C){if(_||!C)return null;if(!s){if(!document.getElementById("kd-panel-css")){let U=document.createElement("style");U.id="kd-panel-css",U.textContent=Pn,document.head.appendChild(U)}C.classList.add("kd-root"),d=C,s=Fn(C,h,{open:!1})}return s},stats(){return{time:De,calls:Pe.calls,triangles:Pe.triangles,size:{...z.size},quality:l,share:L.share,programs:t.info.programs?.length??0}},speedSteps(){if(_)return[];let C=z.modules,U=()=>{z.lookEpoch++,z.invalidate()},ce=Ue=>!Ue||!Ue.visible?null:(Ue.visible=!1,()=>Ue.visible=!0),Ve=(Ue,Ze)=>{if(!Ue||!Ue[Ze])return null;let Lt=Ue[Ze];return Ue[Ze]=()=>{},()=>Ue[Ze]=Lt},Ge=(Ue,Ze)=>{let Lt=z.quality[Ue];return Lt===Ze?null:(z.quality[Ue]=Ze,()=>z.quality[Ue]=Lt)},Ke=(...Ue)=>Ue.some(Boolean)?()=>Ue.forEach(Ze=>Ze&&Ze()):null,at=Ue=>Ue?(g(),T(!0),m(),()=>{Ue(),g(),T(!0),m()}):null,Mt=Ue=>()=>z.quality.drawScale===null||L.share!==1?null:(p.setShare(Ue),()=>p.setShare(L.share)),ut=hn[hn.indexOf(l)-1];return[["without plants",()=>ce(C.vegetation?.group)],["every plant whole",()=>C.vegetation?.useLevels?.(!1)?()=>C.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${ut})`,()=>ut&&C.vegetation?.tryLevels?C.vegetation.tryLevels(To[ut].lod):null],["without mills",()=>ce(C.windmills?.group)],["without ground",()=>ce(C.terrain?.ground)],["without water",()=>Ke(ce(C.water?.mesh),Ve(C.water,"prerender"))],["water mirror image held",()=>Ve(C.water,"prerender")],["still parts drawn every frame",()=>Ge("still",!1)],["clouds held",()=>Ve(C.sky,"prerender")],["clouds worked out every second frame",()=>(z.quality.cloudEvery||1)===1?Ge("cloudEvery",2):null],["without glare",()=>Ge("bloom",!1)],["scene without edge smoothing",()=>at(z.quality.msaa?Ge("msaa",0):null)],["scene drawn at 70% size",Mt(.7)],["scene drawn at 50% size",Mt(.5)]].map(([Ue,Ze])=>({name:Ue,apply(){let Lt=Ze();return Lt?(U(),()=>{Lt(),U()}):null}}))},dispose:V}}function Gl(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),l=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:l(Bt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:l(Bt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:l(Bt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:l(Bt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Bt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*kt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Bt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*kt)});let r=()=>Sn(o,Bt.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Bt.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Bt.haze,show:c=>Tn(Bt.hazeDensity*c),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Bt.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)}),r();let i=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...Ro(t.get("light.sunDirection"),c));let f=t.get("light.sunColor");o.uSunColor.value.setRGB(f[0],f[1],f[2]).multiplyScalar(t.get("light.sunIntensity"));let h=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=h*h*(3-2*h)*t.get("light.sunIntensity")*3,n.color.setRGB(f[0],f[1],f[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:xa.elevationDeg,onChange:i}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:xa.azimuthDeg,onChange:i}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:l(xa.color),onChange:i}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:xa.intensity,onChange:i}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let s=()=>{let c=t.get("light.fillColor"),f=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=f*Math.PI,o.uFillLight.value.setRGB(c[0]*f,c[1]*f,c[2]*f)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:ir.fill,onChange:s}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:l(ir.fillColor),onChange:s}),s(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Dt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Dt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Dt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Dt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Dt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Dt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Dt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Dt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Dt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Dt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Dt.grainColor}),i();let d=Math.atan2(ba.dir[0],ba.dir[1])/kt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ba.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(d),onChange:c=>o.uWindDir.value.set(Math.sin(c*kt),Math.cos(c*kt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ba.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:At.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:At.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:At.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:At.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:At.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:At.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return xr(Hl);})();
