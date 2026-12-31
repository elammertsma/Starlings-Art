var KinderdijkScene=(()=>{var pr=Object.create;var Zo=Object.defineProperty;var mr=Object.getOwnPropertyDescriptor;var gr=Object.getOwnPropertyNames;var vr=Object.getPrototypeOf,wr=Object.prototype.hasOwnProperty;var yr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},io=(e,t)=>{for(var o in t)Zo(e,o,{get:t[o],enumerable:!0})},vn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of gr(t))!wr.call(e,a)&&a!==o&&Zo(e,a,{get:()=>t[a],enumerable:!(n=mr(t,a))||n.enumerable});return e};var to=(e,t,o)=>(o=e!=null?pr(vr(e)):{},vn(t||!e||!e.__esModule?Zo(o,"default",{value:e,enumerable:!0}):o,e)),xr=e=>vn(Zo({},"__esModule",{value:!0}),e);var Ot=yr((Vl,wn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");wn.exports=THREE});var Hl={};io(Hl,{QUALITY_NAMES:()=>hn,REVISION:()=>Pl,create:()=>Bl,pictureScale:()=>cr,preload:()=>_l});var Oe=to(Ot());var Qo={};io(Qo,{ATMOSPHERE:()=>Gt,CAMERA:()=>lo,FRAME:()=>br,LANDMARKS:()=>Cr,LAYOUT:()=>Pt,LEVELS:()=>qt,LIGHT:()=>Sr,MILLS:()=>Mr,MILL_HUB_OFFSET:()=>Ta,MILL_SHAFT_TILT_DEG:()=>yn,POST:()=>Tr,QUALITY:()=>zr,SEED:()=>za,SUN:()=>go,WIND:()=>oo,cameraForward:()=>kr,millFrame:()=>Rr,sunDirection:()=>Ro});var br={width:2752,height:1536,aspect:1.7916666666666667},lo={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function kr(e=lo.yawDeg,t=lo.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var go={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Ro(e=go.azimuthDeg,t=go.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var oo={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},qt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Pt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},yn=13,Ta=3.6,Mr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Gt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},Sr={fill:.18,fillColor:[.8,.9,1]},Tr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},zr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},za=20261222,Cr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Rr(e){let t=e.yawDeg*Math.PI/180,o=yn*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*Ta,e.ground+e.hub,e.z+n[2]*Ta]}}var dt=to(Ot());var xn=Math.PI/180;function Mn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new dt.Vector2(0,1)},uWindDir:{value:new dt.Vector2(oo.dir[0],oo.dir[1])},uWindSpeed:{value:oo.speed},uWindGust:{value:new dt.Vector3(oo.gust,oo.gustScale,oo.gustSpeed)},uSunDir:{value:new dt.Vector3(...Ro())},uSunColor:{value:new dt.Color(...go.color).multiplyScalar(go.intensity)},uAmbient:{value:1},uFillLight:{value:new dt.Color(0,0,0)},uSkyZenith:{value:new dt.Color(...Gt.zenith)},uSkyMid:{value:new dt.Color(...Gt.mid)},uSkyHorizon:{value:new dt.Color(...Gt.horizon)},uGlowColor:{value:new dt.Color(...Gt.glow)},uGlowShape:{value:new dt.Vector2(Gt.glowWidthDeg*xn,Math.sin(Gt.glowHeightDeg*xn))},uHaze:{value:new dt.Vector2(Gt.hazeDensity,Gt.hazeHeight)},uHazeTint:{value:new dt.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function Sn(e,t,o,n){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-n)*o}function Tn(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Er=`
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
`,Ar=`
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
`,Dr=`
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
`,bn=!1;function zn(e){bn||(bn=!0,dt.ShaderChunk.kd_shared_pars=Er,dt.ShaderChunk.kd_wind=Ar,dt.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,dt.ShaderChunk.kd_haze=Dr)}function ta(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,i){o&&o.call(this,a,i),Object.assign(a.uniforms,Cn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function Cn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function Rn(e,t){Object.assign(e.uniforms,Cn(t.uniforms,e.uniforms))}function Jo(e){return e-Math.floor(e)}function ea(e,t){let o=Jo(e*.1031),n=Jo(t*.1031),a=Jo(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,Jo((o+n)*a)}function kn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=ea(o,n),d=ea(o+1,n),c=ea(o,n+1),f=ea(o+1,n+1);return s+(d-s)*r+(c-s)*l+(s-d-c+f)*r*l}function En(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,i=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*i)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*i)/a.uWindGust.value.y,s=kn(r,l)*.65+kn(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function An(e=""){let t=za>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,i)=>a+(i-a)*n(),n.int=(a,i)=>Math.floor(n.range(a,i+1)),n.gauss=()=>{let a=0,i=0;for(;a===0;)a=n();for(;i===0;)i=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*i)},n.pick=a=>a[Math.floor(n()*a.length)],n}var Eo=["Birds","Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function Dn(){let e=new Map,t=new Map,o=new Set;function n(g){if(e.has(g.id))throw new Error(`Parameter defined twice: ${g.id}`);if(!Eo.includes(g.tab))throw new Error(`Unknown tab "${g.tab}" for ${g.id}`);let v={type:"range",...g};return v.default=Ca(g.default!==void 0?g.default:v.value),e.set(v.id,v),v.onChange&&l(v.id,v.onChange),v}function a(g){let v=e.get(g);if(!v)throw new Error(`Unknown parameter: ${g}`);return v.value}function i(g,v,T={}){let D=e.get(g);if(!D)return!1;if(D.type==="range"){if(v=Number(v),!Number.isFinite(v))return!1;T.unclamped||(v=Math.min(D.max,Math.max(D.min,v)))}return D.value=v,T.silent||r(g,v),!0}function r(g,v){let T=t.get(g);if(T)for(let D of T)D(v,g);for(let D of o)D(g,v)}function l(g,v){return t.has(g)||t.set(g,new Set),t.get(g).add(v),()=>t.get(g).delete(v)}function s(g){return o.add(g),()=>o.delete(g)}function d(g){let v=e.get(g);v&&v.type==="button"&&r(g,!0)}function c(g){for(let v of e.values())g&&v.tab!==g||v.type==="button"||v.type==="readout"||v.noReset||i(v.id,Ca(v.default))}function f(g=!1){let v={};for(let T of e.values())T.type==="button"||T.type==="readout"||T.noExport||g&&JSON.stringify(T.value)===JSON.stringify(T.default)||(v[T.id]=T.value);return v}function u(g){for(let v in g)e.has(v)&&i(v,g[v])}function x(g){let v=[...e.values()].filter(T=>!g||T.tab===g);return g?v.sort((T,D)=>(T.order||0)-(D.order||0)):v}function m(g,v){let T=e.get(g);T&&(T.default=Ca(v))}return{define:n,get:a,set:i,on:l,onAny:s,press:d,reset:c,exportValues:f,importValues:u,list:x,setDefault:m,has:g=>e.has(g)}}function Ca(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Ln="kinderdijk.panel.v1";function Lr(){try{return JSON.parse(localStorage.getItem(Ln))||{}}catch{return{}}}function Fr(e){try{localStorage.setItem(Ln,JSON.stringify(e))}catch{}}function Ue(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function Pr(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function oa(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function _r(e,t=[0,0,0]){let o=Math.max(e[0],e[1],e[2]),n=o-Math.min(e[0],e[1],e[2]);if(o<=0)return[t[0],t[1],0];if(n<=1e-9)return[t[0],0,o];let a=o===e[0]?(e[1]-e[2])/n%6:o===e[1]?(e[2]-e[0])/n+2:(e[0]-e[1])/n+4;return a*=60,[a<0?a+360:a,n/o,o]}function aa(e,t,o){let n=a=>{let i=(a+e/60)%6;return o*(1-t*Math.max(0,Math.min(i,4-i,1)))};return[n(5),n(3),n(1)]}function Fn(e,t,o={}){let n=Lr(),a=o.open??!1,i=Eo.includes(n.tab)?n.tab:Eo[0],r=new Map,l=Ue("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[Ue("span",{class:"kd-toggle-dot"}),Ue("span",{text:"Debug"})]),s=Ue("div",{class:"kd-tabs",role:"tablist"}),d=Ue("div",{class:"kd-body",role:"tabpanel"}),c=Ue("span",{class:"kd-status","aria-live":"polite"}),f=Ue("button",{type:"button",class:"kd-btn",text:"Reset tab"}),u=Ue("button",{type:"button",class:"kd-btn",text:"Reset all"}),x=Ue("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),m=Ue("div",{class:"kd-footer"},[f,u,x,c]),g=Ue("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});g.hidden=!0;let v=Ue("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,d,g,m]);v.hidden=!0,e.append(l,v);let T=new Map;for(let p of Eo){let M=Ue("button",{type:"button",class:"kd-tab",role:"tab",text:p});M.addEventListener("click",()=>k(p)),T.set(p,M),s.append(M)}function D(p){a=p,v.hidden=!a,l.setAttribute("aria-expanded",String(a)),l.classList.toggle("is-open",a),a&&(w(),T.get(i).scrollIntoView({block:"nearest",inline:"center"}))}l.addEventListener("click",()=>D(!a));function k(p){i=p,n.tab=p,Fr(n),w(),T.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function w(){for(let[S,E]of T)E.classList.toggle("is-active",S===i),E.setAttribute("aria-selected",String(S===i));r.clear(),d.textContent="",g.hidden=!0;let p=t.list(i).filter(S=>!S.hidden);if(!p.length){d.append(Ue("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let M=null;for(let S of p)S.group&&S.group!==M&&(M=S.group,d.append(Ue("h3",{class:"kd-group",text:M}))),d.append(y(S)),S.note&&d.append(Ue("p",{class:"kd-note",text:S.note}))}function y(p){let M=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let R=Ue("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return R.addEventListener("click",()=>t.press(p.id)),Ue("div",{class:"kd-row kd-row-button"},[R])}let S=Ue("label",{class:"kd-label",for:M,text:p.label});if(p.type==="readout"){let R=Ue("output",{class:"kd-readout",id:M});return r.set(p.id,()=>R.textContent=String(t.get(p.id))),r.get(p.id)(),Ue("div",{class:"kd-row"},[S,R])}if(p.type==="toggle"){let R=Ue("input",{type:"checkbox",id:M,class:"kd-check"});return R.addEventListener("change",()=>t.set(p.id,R.checked)),r.set(p.id,()=>R.checked=!!t.get(p.id)),r.get(p.id)(),Ue("div",{class:"kd-row kd-row-toggle"},[S,R])}if(p.type==="select"){let R=Ue("select",{id:M,class:"kd-select"});for(let b of p.options){let A=typeof b=="object"?b.value:b,L=typeof b=="object"?b.label:b;R.append(Ue("option",{value:A,text:L}))}return R.addEventListener("change",()=>t.set(p.id,R.value)),r.set(p.id,()=>R.value=String(t.get(p.id))),r.get(p.id)(),Ue("div",{class:"kd-row"},[S,R])}if(p.type==="color"){let R=p.scale??1,b=Ue("span",{class:"kd-color-chip"}),A=Ue("button",{type:"button",id:M,class:"kd-color","aria-expanded":"false","aria-controls":`${M}-hsb`},[b]),L=Ue("div",{class:"kd-hsb",id:`${M}-hsb`});L.hidden=!0;let B=[{name:"Hue",max:360,step:1,unit:"\xB0"},{name:"Saturation",max:1,step:.005,unit:"%"},{name:"Brightness",max:1,step:.005,unit:"%"}],V=[0,0,0],F=!1,G=()=>t.get(p.id).map(P=>Math.min(1,Math.max(0,P/R)));return B.forEach((P,W)=>{let q=`${M}-${P.name.toLowerCase()}`;P.input=Ue("input",{type:"range",id:q,class:"kd-range",min:0,max:P.max,step:P.step}),P.out=Ue("output",{class:"kd-value",for:q}),P.input.addEventListener("input",()=>{V[W]=parseFloat(P.input.value),F=!0,t.set(p.id,aa(...V).map(U=>U*R)),F=!1}),L.append(Ue("label",{class:"kd-label",for:q,text:P.name}),P.input,P.out)}),A.addEventListener("click",()=>{L.hidden=!L.hidden,A.setAttribute("aria-expanded",String(!L.hidden))}),r.set(p.id,()=>{let P=G();b.style.background=oa(P),F||(V=_r(P,V));let[W,q,U]=V;B.forEach((X,ae)=>{F||(X.input.value=V[ae]),X.out.textContent=ae===0?`${Math.round(W)}${X.unit}`:`${Math.round(V[ae]*100)}${X.unit}`}),B[0].input.style.setProperty("--kd-track","linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"),B[1].input.style.setProperty("--kd-track",`linear-gradient(to right, ${oa(aa(W,0,U))}, ${oa(aa(W,1,U))})`),B[2].input.style.setProperty("--kd-track",`linear-gradient(to right, #000, ${oa(aa(W,q,1))})`)}),r.get(p.id)(),Ue("div",{class:"kd-row kd-row-color"},[S,A,L])}let E=p.curve||0,z=Ue("input",{type:"range",id:M,class:"kd-range",...E?{min:0,max:1,step:.002}:{min:p.min,max:p.max,step:p.step??.01}}),I=Ue("output",{class:"kd-value",for:M}),H=p.step??.01;return z.addEventListener("input",()=>{let R=parseFloat(z.value);t.set(p.id,E?Math.round((p.min+(p.max-p.min)*R**E)/H)*H:R)}),r.set(p.id,()=>{let R=t.get(p.id);(!E||document.activeElement!==z)&&(z.value=E?((R-p.min)/(p.max-p.min))**(1/E):R),I.textContent=p.show?p.show(R):Pr(R,H)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),Ue("div",{class:"kd-row kd-row-range"},[S,z,I])}t.onAny(p=>{let M=r.get(p);M&&M()});function C(p){c.textContent=p,clearTimeout(C.t),C.t=setTimeout(()=>c.textContent="",1800)}return f.addEventListener("click",()=>{t.reset(i),C(`${i} reset`)}),u.addEventListener("click",()=>{t.reset(),C("All reset")}),x.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),C("Copied")}catch{g.hidden=!1,g.value=p,g.focus(),g.select(),C("Select and copy")}}),D(a),{setOpen:D,selectTab:k,refresh:w,get isOpen(){return a},get activeTab(){return i},setVisible(p){e.style.display=p?"":"none"}}}var Pn=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var tt=to(Ot());var at=to(Ot()),Bn=16;function _n(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var Gr=Array.from({length:Bn},(e,t)=>[_n(t+1,2)-.5,_n(t+1,3)-.5]),Hr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ir=`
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
}`;function Gn(e){let t=new at.ShaderMaterial({vertexShader:Hr,fragmentShader:Ir,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new at.Vector3},uHub:{value:Array.from({length:5},()=>new at.Vector2)},uTurn:{value:Array.from({length:5},()=>new at.Vector4)},uFull:{value:new at.Vector2(1,1)},uSmall:{value:new at.Vector2(1,1)},uShift:{value:new at.Vector2},uTake:{value:new at.Vector4(.2,1,0,1.25)},uUnproject:{value:new at.Matrix4},uPastVP:{value:new at.Matrix4},uEye:{value:new at.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new at.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,i=0,r=0,l=new at.Matrix4,s=new at.Matrix4,d=[];function c(f){let{x:u,y:x}=o.uFull.value;f.forEach((m,g)=>{if(g>=o.uHub.value.length)return;let v=m.rotation.z,T=Math.atan2(Math.sin((d[g]??v)-v),Math.cos((d[g]??v)-v));d[g]=v;let D=s.multiplyMatrices(l,m.parent.matrixWorld).elements,k=(P,W)=>{let q=D[3]*P+D[7]*W+D[15];return[((D[0]*P+D[4]*W+D[12])/q*.5+.5)*u,((D[1]*P+D[5]*W+D[13])/q*.5+.5)*x]},w=k(0,0),y=k(1,0),C=k(0,1),p=y[0]-w[0],M=C[0]-w[0],S=y[1]-w[1],E=C[1]-w[1],z=p*E-M*S||1e-9,I=Math.cos(T)-1,H=Math.sin(T),R=E/z,b=-M/z,A=-S/z,L=p/z,B=I*R-H*A,V=I*b-H*L,F=H*R+I*A,G=H*b+I*L;o.uHub.value[g].set(w[0],w[1]),o.uTurn.value[g].set(p*B+M*F,p*V+M*G,S*B+E*F,S*V+E*G)})}return{material:t,uniforms:o,setSize(f,u){this.release();let x={type:at.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:at.LinearFilter,magFilter:at.LinearFilter,generateMipmaps:!1};n=[new at.WebGLRenderTarget(f,u,x),new at.WebGLRenderTarget(f,u,x)],o.uFull.value.set(f,u)},restart(f=0){i=Math.min(i,f)},shift(f,u,x){let m=Gr[r%Bn];r++,o.uShift.value.set(m[0],m[1]),o.uSmall.value.set(u,x);let g=f.projectionMatrix.elements;return g[8]-=2*m[0]/u,g[9]-=2*m[1]/x,o.uShift.value},gather(f,u,x,m,g,v=null){return o.tNow.value=f,o.tDepth.value=v,o.uSky.value=v?1:0,o.uRange.value.set(x.near,x.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(i+1)>.06?1/(i+1):0,o.uTake.value.z=m&&i>0?1:0,l.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),c(g),o.tBefore.value=u,o.uShiftBefore.value.z=m||i===0||!u?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(x.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,i++,n[a].texture},release(){for(let f of n)f.dispose();n=[],i=0},dispose(){this.release(),t.dispose()}}}var Nr=`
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
}`;function Hn(e,t,o={}){let n=new tt.Mesh(new tt.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new tt.Scene;a.add(n);let i=new tt.OrthographicCamera(-1,1,1,-1,0,1),r=(L,B)=>new tt.ShaderMaterial({vertexShader:Nr,fragmentShader:L,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(Vr,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(Wr,{tSrc:{value:null},uTexel:{value:new tt.Vector2}}),d=r(Or,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new tt.Vector2}}),c=r(qr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new tt.Vector2(1,1)}}),f=null,u=null,x=null,m=[],g=[],v={w:0,h:0,msaa:-1,scale:1},T=null,D={w:0,h:0},k=null,w=5,y={value:.6};function C(L,B,V,F=null){if(x=null,v.w===L&&v.h===B&&v.msaa===V&&v.scale===F)return;v={w:L,h:B,msaa:V,scale:F},b(),D={w:Math.max(2,Math.round(L*(F??1))),h:Math.max(2,Math.round(B*(F??1)))},F!==null&&(k=Gn(M),k.setSize(L,B)),f=new tt.WebGLRenderTarget(D.w,D.h,{type:tt.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&k?new tt.DepthTexture(D.w,D.h):null}),f.texture.minFilter=tt.LinearFilter,f.texture.magFilter=tt.LinearFilter,u=k?f.clone():null,T=null;let G=Math.max(2,Math.floor(L/2)),P=Math.max(2,Math.floor(B/2));for(let W=0;W<w;W++){let q={type:tt.HalfFloatType,depthBuffer:!1,minFilter:tt.LinearFilter,magFilter:tt.LinearFilter};m.push(new tt.WebGLRenderTarget(G,P,q)),W<w-1&&g.push(new tt.WebGLRenderTarget(G,P,q)),G=Math.max(2,Math.floor(G/2)),P=Math.max(2,Math.floor(P/2))}c.uniforms.uResolution.value.set(L,B)}function p(L){if(k){D.w=Math.max(2,Math.round(f.width*L)),D.h=Math.max(2,Math.round(f.height*L));for(let B of[f,u])B.viewport.set(0,0,D.w,D.h),B.scissor.set(0,0,D.w,D.h),B.scissorTest=L<1;T=null}}function M(L,B){n.material=L,e.setRenderTarget(B),e.render(a,i)}function S(L,B,V={}){let F=c.uniforms;F.uExposure.value=t.get("light.exposure"),F.uContrast.value=t.get("light.contrast"),F.uSaturation.value=t.get("light.saturation"),F.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,F.uVignette.value=t.get("light.vignette"),F.uGrain.value=t.get("light.grain"),F.uGrainColor.value=t.get("light.grainColor"),F.uSeed.value=V.grainSeed??0;let G=t.get("light.glare"),P=V.bloom!==!1&&(t.get("light.bloom")>0||G>0);F.uGlare.value=P?G:0,F.uHalo.value=P?1:0,F.uSoft.value=t.get("light.softness")*v.w/2752,F.uSharp.value=k?y.value:0,F.uSmooth.value=t.get("light.smoothing")*v.w/2752,k&&V.restart!==void 0&&k.restart(V.restart),k&&([f,u]=[u,f],k.shift(B,D.w,D.h),V.gathering.value=1),e.setRenderTarget(f),e.clear(),e.render(L,B);let W=f.texture;if(k&&(B.updateProjectionMatrix(),V.gathering.value=0,W=k.gather(f.texture,T,B,V.moved,V.rotors||[],f.depthTexture),T=f.texture),V.hold){E={picture:W,opts:V,bloomOn:P,glare:G},e.setRenderTarget(null);return}R(W,V,P,G,k&&f.depthTexture?1:0,0)}let E=null;function z(L){if(!E)return!1;let B=E;return E=null,R(L||B.picture,B.opts,B.bloomOn,B.glare,L?0:k&&f.depthTexture?1:0,L?1:0,B.picture,B.veil),!0}function I(L,B,V,F){if(V&&B.keepBloom&&x)return x;if(V){l.uniforms.tSrc.value=L,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=F,M(l,m[0]);for(let P=1;P<w;P++)s.uniforms.tSrc.value=m[P-1].texture,s.uniforms.uTexel.value.set(.5/m[P-1].width,.5/m[P-1].height),M(s,m[P]);let G=m[w-1];for(let P=w-2;P>=0;P--)d.uniforms.tSrc.value=G.texture,d.uniforms.tAdd.value=m[P].texture,d.uniforms.uTexel.value.set(1/G.width,1/G.height),M(d,g[P]),G=g[P];return x=G.texture,x}return x=null,m[0].texture}function H(){return E?(E.veil||(E.veil=I(E.picture,E.opts,E.bloomOn,E.glare)),e.setRenderTarget(null),E.bloomOn?{texture:E.veil,keep:1-E.glare*2.3}:null):null}function R(L,B,V,F,G,P,W=L,q=null){let U=c.uniforms;U.tBloom.value=q||I(W,B,V,F),U.tScene.value=L,U.uSky.value=G,U.uHost.value=P,M(c,B.output??null),e.setRenderTarget(null)}function b(){for(let L of[f,u])L&&(L.depthTexture&&L.depthTexture.dispose(),L.dispose());u=null,k&&k.dispose(),k=null;for(let L of m)L.dispose();for(let L of g)L.dispose();m=[],g=[]}return{sharp:y,passes:()=>[{root:a,camera:i,mesh:n,materials:[l,s,d,c,...k?[k.material]:[]]}],setSize:C,setShare:p,render:S,finish:z,veil:H,get held(){return E},dispose:b,get temporal(){return k},get small(){return D},get sceneTarget(){return f},get bloomTexture(){return x}}}function In(e){let{THREE:t,scene:o,renderer:n,LAYERS:a}=e,i=new t.PerspectiveCamera;a&&i.layers.enable(a.MAIN_ONLY);let r=new t.Vector3,l={calls:0,triangles:0},s=new Map;function d(m,g){if(m.isInstancedMesh||m.geometry.isInstancedBufferGeometry||m.name==="sky"||m.name==="still parts")return!1;let v=s.get(m.geometry);return v===void 0&&(m.geometry.boundingBox||m.geometry.computeBoundingBox(),v=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).max.y,s.set(m.geometry,v)),Math.max(v,0)*(e.uniforms.uGroundScale?.value??1)+.2<g}let c=[],f=new t.Vector3;function u(){for(let m of[-1,1]){let g=Math.tan(i.fov*Math.PI/360);if(f.set(m*g*i.aspect,-g,-1).transformDirection(i.matrixWorld).y<0)return}o.traverseVisible(m=>{m.isMesh&&m.geometry.attributes.position&&d(m,i.position.y)&&c.push(m)});for(let m of c)m.visible=!1}function x(m,g,v){i.position.setFromMatrixPosition(m.matrixWorld),i.up.set(0,1,0),i.lookAt(r.fromArray(v.at)),i.fov=v.fov,i.aspect=v.aspect,i.near=Math.max(m.near,v.near||0),i.far=m.far,i.updateProjectionMatrix(),i.updateMatrixWorld(!0);let{calls:T,triangles:D}=n.info.render,k=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,e.culler&&e.culler.run(i),u();try{n.setRenderTarget(g),n.clear(),n.render(o,i)}finally{for(let w of c.splice(0))w.visible=!0;e.culler&&e.culler.run(m),n.shadowMap.autoUpdate=k}return l.calls=n.info.render.calls-T,l.triangles=n.info.render.triangles-D,l}return{draw:x}}var Ra=[.4,.52,1.75],Ur=8,Nn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Ea(e,t,o,n){let a=Ra.length,i=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let d=a;r[2]>=Ur&&r[1]-r[0]<Math.PI&&(r[0]>0?d=a+Ra.filter(c=>r[0]>=c).length:r[1]<0&&(d=a-Ra.filter(c=>-r[1]>=c).length)),i[d].push(s)}for(let s of[-1,1])for(let d=a;d>=1;d--){let c=a+s*d;if(i[c].length&&i[c].length*o<n){for(let f of i[c])i[c-s].push(f);i[c]=[]}}let l=[a];for(let s=1;s<=a;s++)l.push(a-s,a+s);return l.filter(s=>i[s].length).map(s=>Uint32Array.from(i[s]).sort())}var na=(e,t,o)=>[Nn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Aa(e,t,o,n){let a=0,i=0;if(t((T,D)=>{let k=Math.hypot(T-e.x,D-e.z)||1;a+=(T-e.x)/k,i+=(D-e.z)/k}),Math.hypot(a,i)<1e-6)return null;let r=Math.atan2(a,i),l=1/0,s=-1/0,d=1/0,c=0,f=!1;if(t((T,D,k=0)=>{let w=Math.hypot(T-e.x,D-e.z);if(w<=k*1.05+.5){f=!0;return}let y=Nn(Math.atan2(T-e.x,D-e.z)-r),C=Math.asin(k/w);l=Math.min(l,y-C),s=Math.max(s,y+C),d=Math.min(d,w-k),c=Math.max(c,w+k)}),f||!(s-l<2))return null;let u=(s-l)/2,x=r+(l+s)/2,m=c/Math.cos(u),g=new Float32Array(24),v=0;for(let[T,D]of[[d,x-u],[d,x+u],[m,x-u],[m,x+u]])for(let k of[o,n])g[v++]=e.x+Math.sin(D)*T,g[v++]=k,g[v++]=e.z+Math.cos(D)*T;return g}function Vn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),i=(r,l)=>{r.frustumCulled=!1;let s={mesh:r,block:l,inside:!0};return t.push(s),s};return{pieces:t,add:i,addSet(r,l){r.frustumCulled=!1;let s=l.map(d=>i(d.mesh,d.block));return o.push({whole:r,members:s}),s},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let d=l[s*4],c=l[s*4+1],f=l[s*4+2],u=l[s*4+3];a[s]=u+d,a[4+s]=u-d,a[8+s]=u+c,a[12+s]=u-c,a[16+s]=u+f}for(let s of t){let d=s.block,c=!0;if(d)for(let f=0;f<20&&c;f+=4){let u=!1;for(let x=0;x<24&&!u;x+=3)u=a[f]*d[x]+a[f+1]*d[x+1]+a[f+2]*d[x+2]+a[f+3]>0;c=u}s.inside=c,s.mesh.visible=c&&s.mesh.userData.on!==!1}for(let{whole:s,members:d}of o){let c=d.every(f=>f.inside||f.mesh.userData.on===!1);if(s.visible=c&&s.userData.on!==!1,c)for(let f of d)f.mesh.visible=!1}}}}function Ao(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Wn(e,t,o,n,{grow:a=r=>r,reach:i=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,s=(l?l.length:r.count)/3,d=u=>l?l[u]:u;return Ea(s,(u,x)=>{x[0]=1/0,x[1]=-1/0,x[2]=1/0;for(let m=0;m<3;m++){let g=d(u*3+m),[v,T]=na(o,r.getX(g),r.getZ(g));x[0]=Math.min(x[0],v-i/Math.max(T,1)),x[1]=Math.max(x[1],v+i/Math.max(T,1)),x[2]=Math.min(x[2],T-i)}},1,n).map(u=>{let x=new e.BufferGeometry;for(let w in t.attributes)x.setAttribute(w,t.attributes[w]);let m=new Uint32Array(u.length*3);for(let w=0;w<u.length;w++)for(let y=0;y<3;y++)m[w*3+y]=d(u[w]*3+y);x.setIndex(new e.BufferAttribute(m,1));let g=1/0,v=-1/0,T=new e.Box3,D=new e.Vector3;for(let w=0;w<m.length;w++)T.expandByPoint(D.fromBufferAttribute(r,m[w])),g=Math.min(g,D.y,a(D.y)),v=Math.max(v,D.y,a(D.y));x.boundingSphere=T.getBoundingSphere(new e.Sphere);let k=Aa(o,w=>{for(let y=0;y<m.length;y++)w(r.getX(m[y]),r.getZ(m[y]),i)},g-i,v+i);return{geometry:x,block:k}})}function On(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,i=(a?a.length:n.count)/3,r=s=>a?a[s]:s,l=[[],[]];for(let s=0;s<i;s++){let d=r(s*3),c=r(s*3+1),f=r(s*3+2),u=o(n.getX(d),n.getY(d),n.getZ(d),n.getX(c),n.getY(c),n.getZ(c),n.getX(f),n.getY(f),n.getZ(f));l[u?0:1].push(d,c,f)}return l.map(s=>{if(!s.length)return null;let d=new e.BufferGeometry;for(let c in t.attributes)d.setAttribute(c,t.attributes[c]);return d.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),d})}function qn(e){return e-Math.floor(e)}function sa(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),n=e+o;return qn((n+(t+o))*n)}var ra=e=>qn(e*.1031);function Un(){let e=NaN,t=NaN,o=0,n=0,a=0,i=0;return(r,l)=>{let s=Math.floor(r),d=Math.floor(l);if(s!==e||d!==t){let m=ra(s),g=ra(s+1),v=ra(d),T=ra(d+1);o=sa(m,v),n=sa(g,v),a=sa(m,T),i=sa(g,T),e=s,t=d}let c=r-s,f=l-d,u=c*c*(3-2*c),x=f*f*(3-2*f);return o+(n-o)*u+(a-o)*x+(o-n-a+i)*u*x}}var Kn=Un(),[Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,ni,si,ri,ii,li,ci,ui,hi,di,fi,pi,mi]=Array.from({length:24},Un);function Ie(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var ia=9e3,Ct=(()=>{let e=Pt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-ia],e[e.length-1]=[-ia,e[e.length-1][1]],e.push([-ia,-ia]),Float64Array.from(e.flatMap(([t,o],n)=>{let[a,i]=e[(n||e.length)-1];return[a,i,t,o,t-a,o-i]}))})(),Do=Array.from({length:Ct.length/6},(e,t)=>t*6);function jn(e,t,o){let n=Ct[e+4],a=Ct[e+5],i=t-Ct[e],r=o-Ct[e+1],l=Math.min(1,Math.max(0,(i*n+r*a)/(n*n+a*a))),s=i-n*l,d=r-a*l;return s*s+d*d}var wo=8,Ut=128,Da=new Array(Ut*Ut).fill(null);function gi(e,t){let o=(e-Ut/2+.5)*wo,n=(t-Ut/2+.5)*wo,a=wo*Math.SQRT1_2+.01,i=Do.map(s=>Math.sqrt(jn(s,o,n))),r=Math.min(...i)+2*a,l=wo/2+.01;return{near:Do.filter((s,d)=>i[d]<=r),cross:Do.filter(s=>Math.min(Ct[s+1],Ct[s+3])<=n+l&&Math.max(Ct[s+1],Ct[s+3])>=n-l)}}function $n(e,t){var d;let o=Math.floor(e/wo)+Ut/2,n=Math.floor(t/wo)+Ut/2,a=Do,i=Do;if(o>=0&&o<Ut&&n>=0&&n<Ut){let c=Da[d=n*Ut+o]||(Da[d]=gi(o,n));a=c.near,i=c.cross}let r=1/0;for(let c=0;c<a.length;c++)r=Math.min(r,jn(a[c],e,t));let l=!1;for(let c=0;c<i.length;c++){let f=i[c],u=Ct[f+1],x=Ct[f+3];u>t!=x>t&&e<Ct[f+4]*(t-u)/(x-u)+Ct[f]&&(l=!l)}let s=Math.sqrt(r);return l?s:-s}function Lo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ie(0,1.2,n)+(-qt.waterBed-.3)*Ie(2.5,7.5,n))}function vi(e,t){return(Zr(e*.2+51,t*.2+23)-.5)*4.6+(Qr(e*.75+9,t*.75+64)-.5)*1.5+(Jr(e*2.6+19,t*2.6+37)-.5)*.45}function Fa(e,t){return Yn(e,t,la(e,t))}function Yn(e,t,o){let n=$n(e,t)+o*.4;return Math.abs(n)>12?n:n+vi(e,t)*(1-Ie(6,12,Math.abs(n)))}function la(e,t){let o=Ie(-9,-6,e)*(1-Ie(0,2,e));return(o>0?o*((ei(t*.075+2.6,13.4)-.5)*3.2+(ti(t*.21+40.2,5.1)-.5)*1.4):0)+(oi(e*.11+3.1,t*.11+7.7)-.5)*1.6+(ai(e*.42+31,t*.42+17)-.5)*.5}var vo={z:NaN,near:0,far:0};function wi(e){if(e===vo.z)return vo;vo.z=e;let t=Pt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ie(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=i=>t[o-1][i]+(t[o][i]-t[o-1][i])*n;return vo.near=a(1)+(Kr(e*.17+4,21)-.5)*.5+(jr(e*.6,27)-.5)*.4+($r(e*1.7,29)-.5)*.25,vo.far=a(2)+(Yr(e*.13+9,35)-.5)*.7+(Xr(e*.5,39)-.5)*.4,vo}function yi(e,t){return ni(e*.42+3,t*.27)*.75+si(e*.95+11,t*.6+8)*.25}function xi(e,t,o,n){let a=Pt.dike,i=a.xWater+n*.35;if(e<=i)return Lo(e-i,qt.dikeTop);if(e>=o)return Lo(o-e,qt.dikeTop);let r=i+2.1+(ri(t*.11+17,44)-.5)*.9,l=qt.dikeTop,s;e<r?s=l*Ie(i-.3,r,e)-.06*(1-Ie(i,i+.5,e)):e<=a.xCrestR?s=l:s=Math.max(l*(1-Ie(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ie(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ie(2.4,3.3,e)*(1-Ie(3.7,5.2,e))*(.05+.17*ii(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ie(.45,.8,li(e*1.1+31,t*.45+77))*Ie(o-1.6,o-.9,e)*(1-Ie(o-.6,o,e)));let d=(a.xCrestL+a.xCrestR)/2,c=(a.xCrestR-a.xCrestL)/2;s+=.14*Math.max(0,1-((e-d)/c)**2)*Ie(.8,1,s/l),s-=.18*(1-Ie(-1.5,.5,e))*Ie(.35,.8,s);let f=Xn(t),u=Math.abs(e-f.center)-f.half,x=(yi(e,t)-.5)*.32*(1-.6*Ie(3.5,5,e)),m=.05*Ie(0,.2,u)*(1-Ie(.35,.8,u));return s+=Ie(.2,.7,s)*(Ie(.2,1.1,u)*(x-.04)-m)-.03*ca(e,t),s}function Xn(e){return{center:Pt.path.xCenter-.18*Ie(24,42,-e)-.14*Ie(42,60,-e)-.25*Ie(75,145,-e),half:Pt.path.width*(.5-.09*Ie(24,40,-e))}}function La(e,t,o){return 1-Ie(.35*o,o,Math.abs(-e-t))}function ca(e,t){let o=Xn(t),n=e-o.center,a=(ci(e*.4+3,t*.21)-.5)*.16+(ui(e*1.9+7,t*.4)-.5)*.18+(hi(e*3.7+2,t*.8+31)-.5)*.16,i=1-Ie(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*La(t,16.5,2.6),.6*La(t,26,3),La(t,35,4)),l=Ie(38,46,-t)*Ie(.3,.55,di(t*.3+12,71))*.6,s=Math.max(r,l),d=1-Ie(.08,.26,Math.abs(n-.1)+a);return i*(1-d*s)*(1-Ie(140,165,-t))}function ua(e,t){let o=la(e,t),n=Yn(e,t,o),a=Lo(n,qt.leftBank);n>0&&n<3.5&&(a+=.36*Ie(.35,.85,fi(e*.7+81,t*.7+12))*Ie(0,.45,n)*(1-Ie(1.2,3.5,n))),a=Math.max(a,Lo(Math.min(t-Pt.basinSouthShoreZ,Pt.dike.xWater-e)+o*.6,qt.leftBank));let{near:i,far:r}=wi(t),l=e-r,s=Lo(l,qt.field,1.1+4.9*Ie(98,116,-t));l>0&&l<6&&(s+=(.03+.13*pi(t*.21+15,57))*Ie(0,.7,l)*(1-Ie(1.2,6,l))*Ie(-112,-96,t)),a=Math.max(a,s);let d=xi(e,t,i,o),c=d>a;return a=Math.max(a,d),a>.15&&!c&&(a+=(mi(e*.06+5,t*.06+9)-.5)*.12*Ie(.15,.4,a)),a}function Pa(e,t){if(ua(e,t)<=0)return"water";let n=Pt.dike;return e>n.xWater-1&&e<n.xDitch+1?ca(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Pt.ditchRight.xFar-1?"field":Fa(e,t)>0?"millLand":"southShore"}function Zn(e,t){return e>22||$n(e,t)>9.5}var ha=3,da={side:2.2,up:.5},bi=.05;function Qn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-da.up,o,o+da.up],i=new Map,r=[[0,0]];for(let d=0;d<8;d++)r.push([Math.cos(d*Math.PI/4)*ha,Math.sin(d*Math.PI/4)*ha],[Math.cos(d*Math.PI/4)*ha*.5,Math.sin(d*Math.PI/4)*ha*.5]);let l=(d,c)=>{let f=Math.round(d),u=Math.round(c),x=(f+32768)*65536+(u+32768),m=i.get(x);return m===void 0&&(m=!Zn(f,u)&&r.some(([g,v])=>e.groundHeight(f+g,u+v)<bi),i.set(x,m)),m},s={lean:!0,point(d,c,f){let u=Math.max(c,0);for(let x of a){let m=x/(x+u);if(l(t+(d-t)*m,n+(f-n)*m))return!0}return!1},update(d,c){let f=d.position;return s.lean=c&&Math.hypot(f.x-t,f.z-n)<=da.side&&Math.abs(f.y-o)<=da.up,s.lean}};return s}var gt=to(Ot()),ki=1.5,Mi=2800,Jn=6,Fo=6,_a=3;function es(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,i=null,r={w:0,h:0},l=0,s=0,d=!1,c=-1,f=new gt.PerspectiveCamera,u={tColor:{value:null},tDepth:{value:null},uFine:{value:new gt.Vector3},uShift:{value:null},uSmall:{value:null}},x=new gt.ShaderMaterial({name:"still parts",uniforms:u,vertexShader:`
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
}`,toneMapped:!1}),m=new gt.Mesh(new gt.PlaneGeometry(2,2),x);m.name="still parts",m.frustumCulled=!1,m.renderOrder=10,m.layers.set(n.MAIN_ONLY),m.visible=!1,t.add(m),o.domElement.addEventListener("webglcontextrestored",()=>l=0);function g(){a=[],e.modules.terrain?.group?.traverse(C=>C.isMesh&&a.push(C));let y=new Set;for(let C of e.modules.windmills?.rotors||[])C.traverse(p=>y.add(p));e.modules.windmills?.group?.traverse(C=>C.isMesh&&!y.has(C)&&!C.material.transparent&&a.push(C));for(let C of[e.sunLight,e.fillLight])C.layers.enable(_a)}let v=new gt.Vector3;function T(y){let C=0;y.getWorldDirection(v),v.y=0,v.normalize().multiplyScalar(5e3).add(y.position),v.y=0,C=v.project(y).y*.5+.6;for(let p of e.CONFIG.MILLS)v.set(p.x,p.ground*1.8+p.hub+7,p.z),v.clone().applyMatrix4(y.matrixWorldInverse).z<0&&(C=Math.max(C,v.project(y).y*.5+.5));return Math.min(1,Math.max(.05,C))}function D(y){let C=Math.min(ki,Mi/e.size.width),p=Math.round(e.size.width*C),M=Math.round(e.size.height*C),S=Math.min(M,Math.ceil(T(y)*M/32)*32);if(!i||i.width!==p||i.height!==S||r.h!==M){k();let E=new gt.DepthTexture(p,S);i=new gt.WebGLRenderTarget(p,S,{type:gt.HalfFloatType,depthTexture:E,minFilter:gt.NearestFilter,magFilter:gt.NearestFilter,generateMipmaps:!1}),i.scissorTest=!0,r={w:p,h:M},u.tColor.value=i.texture,u.tDepth.value=E,u.uFine.value.set(p,M,S)}}function k(){i&&(i.depthTexture.dispose(),i.dispose()),i=null,d=!1}function w(y,C){f.copy(y,!1),f.layers.set(_a),f.setViewOffset(r.w,r.h,0,r.h-i.height,i.width,i.height),f.updateMatrixWorld(!0);let p=Math.floor(i.width*C/Fo),M=Math.floor(i.width*(C+1)/Fo);i.scissor.set(p,0,M-p,i.height);for(let E of a)E.layers.enable(_a);let S=o.autoClear;o.autoClear=!1,o.setRenderTarget(i),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,f),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=S}return{before(y,C,p){if(!C||!e.quality.still||e.isShot)return i&&k(),l=0,null;if(a||g(),l=p?l+1:0,l<Jn)return d=!1,s=0,null;if(l===Jn&&D(y),s>=Fo&&c!==e.envEpoch&&(s=0),s<Fo&&(s===0&&(c=e.envEpoch),w(y,s++),s===Fo&&(d=!0)),!d)return null;u.uShift.value=C.uniforms.uShift.value,u.uSmall.value=C.uniforms.uSmall.value;let M=a.filter(S=>S.visible);for(let S of M)S.visible=!1;return m.visible=!0,()=>{for(let S of M)S.visible=!0;m.visible=!1}},get active(){return d},get target(){return i}}}var ts=`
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
}`;function os(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:Si,fragmentShader:Ti,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});i.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,i);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(s){i.uniforms.tFlock.value=s||null,l.visible=!!s},update(s){l.visible&&(i.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),i.dispose()}}}var Ha={};io(Ha,{create:()=>Bi});function zi(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,i=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(i),o[n*3+1]=r*Math.sin(i),o[n*3+2]=a}return o}function Ba(e,t,o,n,a){let i=zi(o,a),r=o/t,l=new Float32Array(t),s=new Int32Array(t),d=new Float32Array(t);for(let f=0;f<t;f++){let u=(f+.5)*r,x=Math.floor(u),m=u-x;s[f]=x%o,d[f]=m,l[f]=m*m*m*(m*(m*6-15)+10)}let c=0;for(let f=0;f<t;f++){let u=s[f],x=(u+1)%o,m=d[f],g=l[f];for(let v=0;v<t;v++){let T=s[v],D=(T+1)%o,k=d[v],w=l[v],y=(u*o+T)*o,C=(u*o+D)*o,p=(x*o+T)*o,M=(x*o+D)*o;for(let S=0;S<t;S++,c++){let E=s[S],z=(E+1)%o,I=d[S],H=l[S],R;R=(y+E)*3;let b=i[R]*I+i[R+1]*k+i[R+2]*m;R=(y+z)*3;let A=i[R]*(I-1)+i[R+1]*k+i[R+2]*m;R=(C+E)*3;let L=i[R]*I+i[R+1]*(k-1)+i[R+2]*m;R=(C+z)*3;let B=i[R]*(I-1)+i[R+1]*(k-1)+i[R+2]*m;R=(p+E)*3;let V=i[R]*I+i[R+1]*k+i[R+2]*(m-1);R=(p+z)*3;let F=i[R]*(I-1)+i[R+1]*k+i[R+2]*(m-1);R=(M+E)*3;let G=i[R]*I+i[R+1]*(k-1)+i[R+2]*(m-1);R=(M+z)*3;let P=i[R]*(I-1)+i[R+1]*(k-1)+i[R+2]*(m-1),W=b+(A-b)*H,q=L+(B-L)*H,U=V+(F-V)*H,X=G+(P-G)*H,ae=W+(q-W)*w,te=U+(X-U)*w;e[c]+=(ae+(te-ae)*g)*n*1.55}}}}var Ci=e=>e<0?0:e>1?1:e;function Ri(e,t,o){let n=o.length,a=0,i=0;for(let s=0;s<n;s++)a+=o[s],i+=o[s]*o[s];let r=a/n,l=.15/Math.sqrt(i/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Ci(.5+(o[s]-r)*l)*255)}function as(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,s,d]=i[r];Ba(a,t,l,.5,e),Ba(a,t,s,.3,e),Ba(a,t,d,.2,e),Ri(n,r,a)}return{data:n,size:t}}var Ga=`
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
`;var ns=8,Ei=32,Ai=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ss=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,is=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Di=`
#include <kd_shared_pars>
${Ga}
${is}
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
${is}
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
}`;function rs(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Bi(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:i}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,d=()=>{e.envDirty=!0},c=j=>i.define({tab:"Sky",group:"Clouds",...j});c({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:j=>(l.uCloudA.value.z=(j-.5)*2,d())}),c({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:j=>(l.uCloudA.value.w=s*j,d())}),c({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:j=>(l.uCloudB.value.x=1/j,d())}),c({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:j=>l.uCloudB.value.y=j}),c({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:j=>(l.uCloudB.value.z=j,d())}),c({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:j=>(l.uCloudA.value.x=j/1e3,d())}),c({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:j=>(l.uCloudA.value.y=j/1e3,d())}),c({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:j=>(l.uCloudG.value.x=1+5*j,l.uCloudG.value.y=1+Math.min(1,j/.15),d())}),c({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:j=>(l.uCloudG.value.z=j,d())}),c({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:j=>(l.uCloudG.value.w=j,d())}),c({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:j=>(l.uCloudC.value.w=j,d())}),c({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),c({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),c({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let f=j=>i.define({tab:"Quality",order:20,group:"Clouds",...j});f({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:j=>e.leveling()||(e.quality.cloudSteps=j)}),f({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:j=>e.leveling()||(e.quality.cloudScale=j,R())});let u={2:"a quarter",4:"a sixteenth"};f({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:u[e.quality.cloudCell]||u[2],options:Object.values(u),onChange:j=>e.leveling()||(e.quality.cloudCell=j===u[4]?4:2)}),f({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:j=>e.leveling()||(e.quality.cloudEvery=j)}),c({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:j=>(l.uCloudE.value.x=j,d())}),c({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:j=>(l.uCloudD.value.w=j,d())}),c({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:j=>(l.uCloudE.value.y=j,d())}),c({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:j=>(l.uCloudE.value.z=j,d())}),c({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:j=>(l.uCloudE.value.w=j,d())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:j=>(l.uCloudB.value.w=j,d())});let x=null;if(r){let j=as(e.rng("cloud-noise"),64);x=new t.Data3DTexture(j.data,j.size,j.size,j.size),x.format=t.RGBAFormat,x.type=t.UnsignedByteType,x.minFilter=x.magFilter=t.LinearFilter,x.wrapS=x.wrapT=x.wrapR=t.RepeatWrapping,x.unpackAlignment=1,x.needsUpdate=!0,l.tCloudNoise.value=x}let m=new t.PlaneGeometry(2,2),g=new t.Mesh(m,null);g.frustumCulled=!1;let v=new t.Scene;v.add(g);let T=new t.OrthographicCamera(-1,1,1,-1,0,1),D=(j,_)=>new t.ShaderMaterial({vertexShader:Ai,fragmentShader:j,uniforms:_,depthTest:!1,depthWrite:!1}),k={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},w=null,y=null;r&&(w=D(Di,{...a,...l,...k,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),y=D(Li,{...k,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let C={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,M=0,S=null,E=null,z=[null,null],I=0,H=!1;function R(){let j=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),_=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(j===p&&_===M)){p=j,M=_;for(let $ of[S,E,z[0],z[1]])$&&$.dispose();S=null,E=null,z=[new t.WebGLRenderTarget(j,_,C),new t.WebGLRenderTarget(j,_,C)];for(let $ of z)$.texture.wrapS=$.texture.wrapT=t.ClampToEdgeWrapping;H=!1,k.uBufRes.value.set(j,_),b.uniforms.uCloudTex.value.set(j,_,0)}}let b=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:ss,fragmentShader:Pi,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),A=new t.Mesh(m,b);A.frustumCulled=!1,A.renderOrder=1e3,A.name="sky",o.add(A);let L=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:ss,fragmentShader:_i(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),B=new t.Scene,V=new t.Mesh(m,L);V.frustumCulled=!1,B.add(V);let F=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),G=new t.CubeCamera(.1,10,F),P=new t.PMREMGenerator(n),W=null,q=new t.CubeTexture;q.isPMREMTexture=!0,q.mipmaps=[256,128,64,32,16,8].map(j=>({width:j,height:j})),o.environment=q;let U=-10,X=null;function ae(){let j=e.pass;e.pass="environment",G.update(n,B),e.pass=j,W=P.fromCubemap(F.texture,W),o.environment=W.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let te=Math.PI/180,oe=new t.Matrix4,ke=new t.Matrix4,Ne=new t.Matrix4,me=new t.Matrix4,Me=new t.Vector3,Se=-1,Ve=null,$e=0,Le=0,Be=0,de={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let j=0;j<16;j++){let[_,$]=de[2][j%4],[Te,qe]=de[2][j>>2];de[4].push([2*_+Te,2*$+qe])}function ie(j){let _=a.uWindDir.value,$=a.uWindSpeed.value/3*j/1e3,Te=i.get("clouds.drift")*$,qe=i.get("clouds.lowDrift")*$;l.uCloudC.value.x=_.x*Te,l.uCloudC.value.y=_.y*Te,l.uCloudF.value.x=_.x*qe,l.uCloudF.value.y=_.y*qe,l.uCloudC.value.z=j*.001*i.get("clouds.evolve");let ze=a.uSunDir.value,ot=Math.hypot(ze.x,ze.z)||1;l.uCloudD.value.x=ze.x/ot,l.uCloudD.value.y=ze.z/ot,l.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Ee(j){let _=j.matrixWorld.elements;k.uCamBasis.value.set(_[0],_[4],_[8],_[1],_[5],_[9],_[2],_[6],_[10]);let $=j.projectionMatrix.elements;k.uProjInv.value.set(1/$[0],1/$[5],$[8],$[9]),w.uniforms.uCamPosKm.value.setFromMatrixPosition(j.matrixWorld).multiplyScalar(.001)}function Ke(j,_){g.material=j,n.setRenderTarget(_),n.render(v,T)}function Xe(j,_,$,Te,qe){let ze;if(j===1)S||(S=new t.WebGLRenderTarget(p,M,C)),ze=S;else{let bt=Math.ceil(p/j);E&&E.width!==bt&&(E.dispose(),E=null),E||(E=new t.WebGLRenderTarget(bt,Math.ceil(M/j),C)),ze=E}let ot=j===1?[0,0]:de[j][_%(j*j)],vt=rs(_%64+1,2),nt=rs(_%64+1,3);w.uniforms.uPixel.value.set(j,ot[0]+vt,ot[1]+nt),w.uniforms.uSeq.value=_*.61803398875%1,w.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ke(w,ze);let yt=z[I],Tt=z[1-I],Ge=y.uniforms;Ge.tMarch.value=ze.texture,Ge.tHistory.value=yt.texture,Ge.uMarchRes.value.set(ze.width,ze.height),Ge.uPixel.value.set(j,ot[0],ot[1]),Ge.uBlend.value.set($,Te,qe?1:0),Ge.uPrevVP.value.copy(ke),Ke(y,Tt),I=1-I,H=!0,b.uniforms.tClouds.value=Tt.texture,b.uniforms.uCloudTex.value.z=1}function it(){let j=e.camera,_=a.uTime.value;R(),ie(_);let $=Math.round(e.quality.cloudEvery||1);if($>1&&!e.isShot&&H&&e.accumEpoch===Se&&Ve!==null&&_!==Ve&&e.frame%$!==$-1)return;Ee(j),oe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),b.uniforms.uMainVP.value.copy(oe);let Te=e.accumEpoch!==Se||!H,qe=!Ne.equals(j.matrixWorld)||!me.equals(j.projectionMatrix)||_!==Ve,ze=Ve===null?0:_-Ve,ot=i.get("clouds.drift")*(a.uWindSpeed.value/3)*ze/1e3;y.uniforms.uTravel.value.set(a.uWindDir.value.x*ot,a.uWindDir.value.y*ot,l.uCloudA.value.x+.72*l.uCloudA.value.y),Se=e.accumEpoch,Ve=_,Ne.copy(j.matrixWorld),me.copy(j.projectionMatrix);let vt=n.getRenderTarget();if(e.isShot){if(Te||qe){for(let nt=0;nt<ns;nt++)Xe(1,nt,1/(nt+1),1,!0);$e=ns}}else if(!Te&&!qe)$e<Ei&&(Xe(1,$e,1/($e+5),1,!0),$e++);else{(Te||Math.abs(ze)>.5)&&(Le=0);let nt=[1,.5,.34,.25,.12,.06][Le]??0,yt=e.quality.cloudCell===4?4:2,Tt=Math.max(yt===4?.2:.1,1/(1+Math.floor(Le/(yt*yt))));Xe(yt,Be,Tt,H?nt:1,!1),Be++,Le++,$e=0}ke.copy(oe),n.setRenderTarget(vt)}e.passes?.push({root:v,camera:T,mesh:g,materials:r?[w,y]:[]},{root:B,camera:G.children[0],mesh:V,materials:[L]},{compile:()=>P.compileCubemapShader()}),R();for(let j of i.list())j.id.startsWith("clouds.")&&j.onChange&&j.onChange(j.value);return{framesToConverge:1,update(){},prerender(){r?it():ie(a.uTime.value);let j=performance.now()/1e3,_=a.uTime.value;if((X===null||(e.isShot?_!==X:Math.abs(_-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||j-U>.4)){U=j;let $=n.getRenderTarget();ae(),n.setRenderTarget($)}},resize(){R()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",u[e.quality.cloudCell]||u[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),R()},dispose(){o.remove(A),(o.environment===q||o.environment===W?.texture)&&(o.environment=null),m.dispose(),b.dispose(),L.dispose(),w&&w.dispose(),y&&y.dispose(),x&&x.dispose();for(let j of[S,E,z[0],z[1],W])j&&j.dispose();F.dispose(),P.dispose()}}}var Wa={};io(Wa,{create:()=>Yi});function fa(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),n=new Float64Array(t),a=0,i=l=>{let s=l%4294967296,d=Math.imul(s^Math.imul((l-s)/4294967296,2654435761),2246822507);d^=d>>>15;let c=Math.imul(d,3266489909)>>>7&t-1;for(;o[c]!==l&&o[c]!==-1;)c=c+1&t-1;return c};function r(){let l=o,s=n;t*=2,o=new Float64Array(t).fill(-1),n=new Float64Array(t);for(let d=0;d<l.length;d++){if(l[d]===-1)continue;let c=i(l[d]);o[c]=l[d],n[c]=s[d]}}return{get(l){let s=i(l);return o[s]===l?n[s]:void 0},set(l,s){let d=i(l);o[d]!==l&&(o[d]=l,a++),n[d]=s,a*2>t&&r()}}}var Kt=16384,Gi=17,Ia=2200,Na=2700,ls=.4;function cs(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,i=a.dike;function r(H,R){let b=Math.hypot(H,R);if(b>=Na)return ls;let A=n(H,R);if(b<=Ia)return A;let L=(b-Ia)/(Na-Ia);return A+(ls-A)*L*L*(3-2*L)}let l=.125,s=2*Kt/l+1,d=fa(1<<17),c=(H,R)=>{let b=R*s+H,A=d.get(b);return A===void 0&&d.set(b,A=r(H*l-Kt,R*l-Kt)),A},f=H=>2*Kt/l/2**H;function u(H,R,b){if(H<3)return!0;let A=f(H),L=A*l,B=R*L-Kt,V=b*L-Kt,F=Math.max(B,0,-(B+L)),G=Math.max(V,0,-(V+L)),P=Math.hypot(F,G);if(P>=Na)return L>Math.max(512,P*.5);if(L>Math.max(1,P*.2))return!0;let W=V>12;if(L<=Math.max(.25,P*(W?.02:.006)))return!1;if(P<130&&B<3.3&&B+L>-.4&&L>Math.max(.25,P*.03)||B<i.xDitch+1&&B+L>i.xWater-1&&L>Math.max(.5,P*.05))return!0;let q=R*A,U=b*A,X=A/4,ae=c(q,U),te=c(q+A,U),oe=c(q,U+A),ke=c(q+A,U+A),Ne=c(q+A/2,U+A/2),me=0,Me=(Ee,Ke)=>me=Math.max(me,Math.abs(Ee-Ke)),Se=c(q+A/2,U),Ve=c(q+A/2,U+A),$e=c(q,U+A/2),Le=c(q+A,U+A/2);Me(Se,(ae+te)/2),Me(Ve,(oe+ke)/2),Me($e,(ae+oe)/2),Me(Le,(te+ke)/2),Me(c(q+X,U+X),(ae+Ne)/2),Me(c(q+3*X,U+X),(te+Ne)/2),Me(c(q+X,U+3*X),(oe+Ne)/2),Me(c(q+3*X,U+3*X),(ke+Ne)/2);let Be=Math.max(.012,P*.001),de=Math.max(ae,te,oe,ke,Ne,Se,Ve,$e,Le);return Math.min(ae,te,oe,ke,Ne,Se,Ve,$e,Le)<.03&&de>-.03&&(Be=Math.max(.0015,P*8e-4)),de<-.12&&(Be=Math.max(.12,Be*10)),W&&(Be*=4),me>Be}let x=(H,R,b)=>(H*262144+R)*262144+b,m=1,g=0,v=fa(1<<17),T=[];(function H(R,b,A){if(R<Gi&&u(R,b,A)){v.set(x(R,b,A),g);for(let L=0;L<4;L++)H(R+1,b*2+(L&1),A*2+(L>>1))}else v.set(x(R,b,A),m),T.push([R,b,A])})(0,0,0);let D=[[-1,0],[1,0],[0,-1],[0,1]],k=T.slice();for(;k.length;){let[H,R,b]=k.pop();if(v.get(x(H,R,b))!==m)continue;let A=2**H;for(let[L,B]of D){let V=R+L,F=b+B;if(V<0||F<0||V>=A||F>=A)continue;let G=0;for(;H-G>=0&&v.get(x(H-G,V>>G,F>>G))===void 0;)G++;if(G<2)continue;let P=H-G,W=V>>G,q=F>>G;v.set(x(P,W,q),g);for(let U=0;U<4;U++){let X=[P+1,W*2+(U&1),q*2+(U>>1)];v.set(x(...X),m),T.push(X),k.push(X)}k.push([H,R,b])}}let w=[],y=[],C=fa(1<<17),p=(H,R,b)=>{let A=R*s+H,L=C.get(A);if(L!==void 0)return L;L=w.length/3,C.set(A,L);let B=H*l-Kt,V=R*l-Kt;w.push(B,c(H,R),V);let F=Math.max(.1,b*.35),G=(r(B+F,V)-r(B-F,V))/(2*F),P=(r(B,V+F)-r(B,V-F))/(2*F),W=Math.hypot(G,1,P);return y.push(-G/W,1/W,-P/W),L},M=e.mirrorNeed,S={mirrored:[],main:[],unmirrored:[]};T.sort((H,R)=>R[0]-H[0]);for(let[H,R,b]of T){if(v.get(x(H,R,b))!==m)continue;let A=f(H),L=A*l,B=R*A,V=b*A,F=2**H,G=(oe,ke)=>{let Ne=R+oe,me=b+ke;return Ne>=0&&me>=0&&Ne<F&&me<F&&v.get(x(H,Ne,me))===g},P=[p(B,V,L)];G(-1,0)&&P.push(p(B,V+A/2,L)),P.push(p(B,V+A,L)),G(0,1)&&P.push(p(B+A/2,V+A,L)),P.push(p(B+A,V+A,L)),G(1,0)&&P.push(p(B+A,V+A/2,L)),P.push(p(B+A,V,L)),G(0,-1)&&P.push(p(B+A/2,V,L));let W=p(B+A/2,V+A/2,L),q=-1/0;for(let oe of P)q=Math.max(q,w[oe*3+1]);let U=B*l-Kt;if(q<-.3)continue;let X=q<-.05||U>=i.xCrestL&&U+L<=i.xCrestR,ae=X||L>6||M.point(w[W*3],w[W*3+1]*1+.5,w[W*3+2]);for(let oe=0;oe<P.length&&!ae;oe++)ae=M.point(w[P[oe]*3],w[P[oe]*3+1]+.5,w[P[oe]*3+2]);let te=S[X?"main":ae?"mirrored":"unmirrored"];for(let oe=0;oe<P.length;oe++)te.push(W,P[oe],P[(oe+1)%P.length])}let E=new t.Float32BufferAttribute(w,3),z=new t.Float32BufferAttribute(y,3),I=[];for(let H in S){if(!S[H].length)continue;let R=new t.BufferGeometry;R.setAttribute("position",E),R.setAttribute("normal",z),R.setIndex(new t.Uint32BufferAttribute(S[H],1)),I.push({name:H,geometry:R,mainOnly:H!=="mirrored",triangles:S[H].length/3})}return I}var Ht={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Hi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ii=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Ni=`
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
}`,Va=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function us(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:i}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(C,p)=>new a.ShaderMaterial({vertexShader:Hi,fragmentShader:C,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=[],c=[],f=null,u="",x=(C,p)=>{r.material=C,i.setRenderTarget(p),i.render(r,l)},m=C=>{let p=i.getContext();return i.setRenderTarget(C),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let C of o)t[`tNR_${C}`]={value:null},t[`uMean_${C}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Ht.x,Ht.z,1/Ht.w,1/Ht.d)},t.uFieldEdge={value:new a.Vector2(1.5/Ht.cols,1.5/Ht.rows)};let g=s(Ii,{tN:{value:null},tR:{value:null}}),v=s(Ni,{tA:{value:null}}),T=s(Vi(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Ht.cols,Ht.rows)}});c.push(g,v,T),e.passes?.push({root:r,camera:l,mesh:r,materials:c});function D(){let C=g;for(let p of o){let M=t[`tNor_${p}`].value,S=t[`tRgh_${p}`].value,{width:E,height:z}=M.image;if(S.image.width!==E||S.image.height!==z)return!1;let I=new a.WebGLRenderTarget(E,z,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:M.anisotropy});if(d.push(I),C.uniforms.tN.value=M,C.uniforms.tR.value=S,x(C,I),!m(I))return!1;t[`tNR_${p}`].value=I.texture}return!0}function k(){let C=i.getContext(),p=v,M=i.extensions.has("EXT_color_buffer_float"),S=new a.WebGLRenderTarget(1,1,{type:M?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});d.push(S);let E=new Float32Array(4);for(let z=0;z<8&&C.getError()!==C.NO_ERROR;z++);for(let z of o){if(p.uniforms.tA.value=t[`tAlb_${z}`].value,x(p,S),!m(S)||(E.fill(-1),C.readPixels(0,0,1,1,C.RGBA,C.FLOAT,E),C.getError()!==C.NO_ERROR))return!1;for(let I=0;I<3;I++)if(!(E[I]>5e-4&&E[I]<=1.0001))return!1;t[`uMean_${z}`].value.set(Math.max(E[0],.01),Math.max(E[1],.01),Math.max(E[2],.01))}return!0}function w(){return f||(f=new a.WebGLRenderTarget(Ht.cols,Ht.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),d.push(f)),x(T,f),m(f)?(t.tGroundFields.value=f.texture,u=String(t.uTexScale.value),!0):!1}let y=C=>{let p=i.getRenderTarget(),M=!1;try{M=C()}catch(S){console.warn("ground: a prepared texture could not be made, keeping the plain way",S)}return i.setRenderTarget(p),M};return{get loaded(){return o.every(C=>Va(t[`tAlb_${C}`].value)&&Va(t[`tNor_${C}`].value)&&Va(t[`tRgh_${C}`].value))},make(){for(let p of d)p.dispose();d.length=0,f=null,t.tGroundFields.value=null;let C=y(()=>D()&&k());for(let p of o)if(!C)t[`tNR_${p}`].value=null;else for(let M of["tNor","tRgh"])t[`${M}_${p}`].value.dispose();if(!C)for(let p of d.splice(0))p.dispose();return{packed:C,fields:y(w)}},refresh(){f&&t.tGroundFields.value&&u!==String(t.uTexScale.value)&&y(w)},dispose(){for(let C of d)C.dispose();for(let C of c)C.dispose();r.geometry.dispose()}}}var yo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function hs(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},i=[];for(let u in yo){let x=yo[u],m=(g,v)=>{let T=e.loadTexture(`${u}_${g}.webp`,{srgb:v});return i.push(T),{value:T}};a[`tAlb_${u}`]=m("albedo",!0),a[`tNor_${u}`]=m("normal",!1),a[`tRgh_${u}`]=m("rough",!1),a[`uGain_${u}`]={value:new t.Vector4(...x.target,x.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=u=>{Object.assign(u.uniforms,a),e.addSharedUniforms(u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Wi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        ${Oi}`).replace("#include <map_fragment>",qi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let l=us(e,{uniforms:a,names:Object.keys(yo),fieldsGlsl:ds}),s=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let d=!0,c=()=>{let u={};s?.packed&&d&&(u.KD_PACKED=1),s?.fields&&d&&(u.KD_FIELDS=1),JSON.stringify(u)!==JSON.stringify(r.defines||{})&&(r.defines=u,r.needsUpdate=!0)},f=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",f),{material:r,uniforms:a,textures:i,SETS:yo,prepare(){if(!s){if(!l.loaded)return c();s=l.make(),c()}l.refresh()},usePrepared(u){d=!!u,c()},get prepared(){return{packed:!!(s?.packed&&d),fields:!!(s?.fields&&d)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",f),l.dispose()}}}var Wi=`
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
`,ds=`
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
${ds}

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
`;function xo(e){let{THREE:t}=e,o=[],n=[],a=[],i=[],r=[],l=new t.Vector3,s=new t.Vector3,d=new t.Matrix3;return{get triangles(){return o.length/9},add(c,f,u,x=0){let m=c.index?c.toNonIndexed():c,g=m.attributes.position,v=m.attributes.normal;d.getNormalMatrix(f);for(let T=0;T<g.count;T++){l.fromBufferAttribute(g,T);let D=typeof u=="function"?u(l.x,l.y,l.z):u;l.applyMatrix4(f),s.fromBufferAttribute(v,T).applyMatrix3(d).normalize(),o.push(l.x,l.y,l.z),n.push(s.x,s.y,s.z),a.push(D[0],D[1],D[2]),i.push(x),r.push(-1)}},vertex(c,f,u,x,m=0){o.push(c[0],c[1],c[2]),n.push(f[0],f[1],f[2]),a.push(u[0],u[1],u[2]),i.push(m),r.push(x)},build(){let c=new t.BufferGeometry;return c.setAttribute("position",new t.Float32BufferAttribute(o,3)),c.setAttribute("normal",new t.Float32BufferAttribute(n,3)),c.setAttribute("color",new t.Float32BufferAttribute(a,3)),c.setAttribute("aGround",new t.Float32BufferAttribute(i,1)),c.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),c}}}function fs(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:i}=t,r=i(),l=n.yawDeg*Math.PI/180,s=[Math.cos(l),0,-Math.sin(l)],d=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=a.height/2/Math.tan(n.fovY*Math.PI/360),f=n.position;function u(m,g){let v=(m-a.width/2)/c,T=(a.height/2-g)/c;return[0,1,2].map(D=>r[D]+s[D]*v+d[D]*T)}let x=1249;return{atDistance(m,g){let v=u(m,x),T=Math.hypot(v[0],v[2]);return[f[0]+v[0]/T*g,f[2]+v[2]/T*g]},heightAt(m,g,v){let T=u(m,x-g);return f[1]+T[1]/Math.hypot(T[0],T[2])*v},onGround(m,g){let v=u(m,g);for(let T=5;T<900;T+=.05){let D=f[0]+v[0]*T,k=f[2]+v[2]*T,w=Math.max(0,o(D,k));if(f[1]+v[1]*T<=w)return[D,w,k]}return null},shoreAlong(m,g,v){let T=u(m,x),D=Math.hypot(T[0],T[2]);for(let k=v;k<400;k+=.05){let w=f[0]+T[0]/D*k,y=f[2]+T[2]/D*k;if(o(w,y)>=g)return[w,y,k]}return null}}}var Ui=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function ps(e,t,o){let{THREE:n,groundHeight:a,ground:i}=e,r=e.rng("terrain-landscape"),l=xo(e),s=xo(e),d=new n.Matrix4,c=[.056,.05,.03],f=(F,G=0)=>[c[0]*F*(1+G*.6),c[1]*F*(1+Math.max(-G,0)*1.2),c[2]*F*(1-G*(G>0?.6:1.4))];function u(F,G,P,W,q,U,X,ae=0,te=l){let oe=[];for(let de=-W;de<F+W;de+=W*r.range(.35,.8))oe.push([de,W*r.range(.45,.95),r.range(1-q*1.7,1+q*.45)]);let ke=Math.min(.5,q*1.5),Ne=Math.max(4,Math.ceil(F/G)),me=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Me=[],Se=0;for(let de=0;de<=Ne;de++){let ie=de/Ne*F,Ee=U(ie);for(;Se<oe.length&&oe[Se][0]<ie-W;)Se++;let Ke=.92-ke*1.1;for(let _=Se;_<oe.length&&oe[_][0]<ie+W;_++){let $=(ie-oe[_][0])/oe[_][1];$*$<1&&(Ke=Math.max(Ke,oe[_][2]*(1-ke+ke*Math.sqrt(1-$*$))))}Ke*=.9+.13*i.noise2(ie*.9+X,3.3)+.09*i.noise2(ie*.31+X,9.3);let Xe=Math.max(0,Ee.top*Ke),it=(i.noise2(ie*.13+X,8.1)-.5)*P*.5,j=.45+1.1*i.noise2(ie*1.3/W+X,1.7);Me.push({c:f(j*(1-.3*Math.max(ae,0)),ae+.35*i.noise2(ie*.05+X,5.5)),pts:me.map(([_,$],Te)=>{let qe=(i.noise2(ie*.4+Te*7.3+X,Te*3.1)-.5)*P*.16*($>0?1:0),ze=_*P+it+qe;return[Ee.x+Ee.out[0]*ze,$===0?-.2:.3+Xe*$,Ee.z+Ee.out[1]*ze,$]})})}let Ve=new n.Vector3,$e=new n.Vector3,Le=(de,ie)=>{let Ee=Me[Math.max(0,de-1)].pts[ie],Ke=Me[Math.min(Ne,de+1)].pts[ie],Xe=Me[de].pts[Math.max(0,ie-1)],it=Me[de].pts[Math.min(me.length-1,ie+1)];return Ve.set(Ke[0]-Ee[0],Ke[1]-Ee[1],Ke[2]-Ee[2]),$e.set(it[0]-Xe[0],it[1]-Xe[1],it[2]-Xe[2]),Ve.cross($e).normalize(),Ve.toArray()},Be=(de,ie)=>te.vertex(Me[de].pts[ie],Le(de,ie),Me[de].c,Me[de].pts[ie][3]);for(let de=0;de<Ne;de++)for(let ie=0;ie<me.length-1;ie++)Be(de,ie),Be(de+1,ie),Be(de+1,ie+1),Be(de,ie),Be(de+1,ie+1),Be(de,ie+1)}Ui.forEach((F,G)=>{let P=F.p,W=Math.hypot(...[0,1].map(ae=>t.atDistance(P[P.length-1][0],F.dist)[ae]-t.atDistance(P[0][0],F.dist)[ae])),q=P[0][0],U=P[P.length-1][0],X=ae=>{let te=1;for(;te<P.length-1&&P[te][0]<ae;)te++;let oe=Math.min(1,Math.max(0,(ae-P[te-1][0])/(P[te][0]-P[te-1][0])));return P[te-1][1]+(P[te][1]-P[te-1][1])*oe};u(W,F.step||1.3,F.depth,F.crown,F.rough,ae=>{let te=q+(U-q)*ae/W,oe=.6*i.noise2(te*.021+G*9.1,4.4)+.4*i.noise2(te*.06+G*5.3,8.8),ke=X(te),Ne=ke+(F.uneven||0)*(Math.max(ke,0)*1.9+2)*(oe-.45),me=F.dist*(1+.04*Math.sin(te*.011+G)),[Me,Se]=t.atDistance(te,me),Ve=Math.hypot(Me,Se);return{x:Me,z:Se,top:ke===0&&Ne<=0?0:Math.max(0,t.heightAt(te,Ne,me)),out:[Me/Ve,Se/Ve]}},G*31.7+5,F.warm,G===0?s:l)});let x=62;for(;x<294;){let F=Math.min(r.range(9,26),297-x),G=r.range(650,1700),P=r.range(6,13),W=F*Math.PI*G/180,q=x,U=r.range(0,500);u(W,G*.008,26,r.range(9,18),.35,X=>{let ae=X/W,te=(q+F*ae)*Math.PI/180,oe=G*(1+.12*(i.noise2(ae*3+U,2.2)-.5)),ke=Math.min(1,ae*9,(1-ae)*9);return{x:Math.sin(te)*oe,z:-Math.cos(te)*oe,top:P*ke*(.55+.7*i.noise2(ae*9+U,6.6)),out:[Math.sin(te),-Math.cos(te)]}},U),x+=F*r.range(.7,1.15)}let m=[0,1,2,3].map(F=>{let G=new n.IcosahedronGeometry(1,1),P=G.attributes.position,W=new n.Vector3;for(let q=0;q<P.count;q++){W.fromBufferAttribute(P,q);let U=.78+.5*i.noise2(W.x*2.1+F*9+W.y*1.3,W.z*2.1+W.y*1.7+20);P.setXYZ(q,W.x*U,W.y*U,W.z*U),W.normalize(),G.attributes.normal.setXYZ(q,W.x,W.y,W.z)}return G});function g(F,G,P,W,q,U,X=0){d.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(W,q,W*r.range(.8,1.2))),d.setPosition(F,G,P),l.add(m[r.int(0,3)],d,f(U*r.range(.8,1.25),X+r.range(0,.4)))}function v(F,G,P,W,q){let U=Math.max(0,a(F,G)),X=Math.sqrt(7/q);for(let ae=0;ae<q;ae++){let te=r.range(-.45,.45);g(F+te*W,U+P*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(te)),G+r.range(-.35,.35)*W,W*r.range(.12,.28)*X,P*r.range(.26,.5)*X,1.15,-.5)}}{let[F,G]=t.atDistance(2240,640),P=t.heightAt(2240,26,640);g(F,P*.45,G,1.3,P*.5,.8);for(let W=0;W<13;W++){let q=r.range(.12,.95),U=1.7*Math.sin(Math.PI*(.12+.8*q));g(F+r.range(-.8,.8)*U,P*q,G,U*r.range(.35,.65),P*r.range(.05,.1),.8)}}for(let[F,G,P,W]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[q,U]=t.atDistance(F,P);v(q,U,t.heightAt(F,G,P)-a(q,U),W,26)}function T(F,G,P,W=0){let q=F/1965;for(let[U,X,ae]of P){let[te,oe]=t.atDistance(U,F*r.range(.98,1.02)),ke=t.heightAt(U,X,F),Ne=ae*q;g(te,ke*.42,oe,Ne*.85,ke*.46,G,W);for(let me=0;me<9;me++){let Me=r.range(-1,1);g(te+Me*Ne*.8,ke*(.84-.42*Me*Me-r.range(0,.12)),oe,Ne*r.range(.2,.36),ke*r.range(.12,.17),G,W)}}}T(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),T(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let D=1.9,k=new n.Vector3(0,1,0),w=new n.Vector3,y=new n.Vector3,C=new n.Vector3,p=new n.Quaternion;function M(F,G,P,W=640){let q=W/1965,[U,X]=t.atDistance(F,W),ae=t.heightAt(F,G,W),te=P*q,oe=[-X/W,U/W],ke=Math.round(8+P*1.8);for(let Ne=0;Ne<ke;Ne++){let me=r.range(-1,1),Me=me*te*.9,Se=(ae-.4)*Math.sqrt(1-.75*me*me)*r.range(.8,1),Ve=Math.hypot(Me,Se),$e=r.range(.3,.72);w.set(oe[0]*Me,Se,oe[1]*Me).normalize(),d.compose(y.set(U+oe[0]*Me*$e,.3+Se*$e,X+oe[1]*Me*$e),p.setFromUnitVectors(k,w),C.set(.3+.045*Ve,Ve*.28,.3+.045*Ve)),l.add(m[r.int(0,3)],d,f(D*r.range(.85,1.2),1))}}M(1288,23,21),M(1183,6,11),M(1425,7,9),M(1887,23,8);for(let F of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[G,P]=t.atDistance(F,420),W=t.heightAt(F,r.range(19,25),420);for(let q=0;q<4;q++)g(G+r.range(-.12,.12),W*(.45+.15*q),P,.38-.05*q,W*.12,D,1)}T(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),T(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let S=e.CONFIG.MILLS,E=0;for(let F=0;F<900&&E<30;F++){let G=r()<.3,P=-r.range(G?190:420,1100),W=G?r.range(30,420):-r.range(36,140);if(a(W,P)<.3||S.some(U=>Math.hypot(W-U.x,P-U.z)<24))continue;let q=r.range(1.4,3);v(W,P,q,q*r.range(1.2,2.4),7),E++}let z=new n.BoxGeometry(1,1,1),I=(()=>{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),G=new n.ExtrudeGeometry(F,{depth:1,bevelEnabled:!1});return G.translate(0,0,-.5),G.rotateY(Math.PI/2),G})(),H=new n.ConeGeometry(.7071,1,4);H.rotateY(Math.PI/4),H.translate(0,.5,0);let R=(F,G,P,W,q,U,X)=>d.makeRotationY(W).scale(new n.Vector3(q,U,X)).setPosition(F,G,P),b=[.1,.066,.052],A=[.055,.062,.066];function L(F,G,P,W,q,U,X=r.range(-.5,.5)){let[ae,te]=t.atDistance(F,G),oe=Math.max(.3,a(ae,te))-.1,ke=Math.atan2(-ae,-te)+X;o.add(z,R(ae,oe+q/2,te,ke,P,q,W),b,oe),o.add(I,R(ae,oe+q,te,ke,P+.8,U,W+1),A,oe),o.add(z,R(ae+Math.cos(ke)*P*.3,oe+q+U,te-Math.sin(ke)*P*.3,ke,.9,1.6,.9),b,oe)}L(2768,330,11,5,1.5,1.3,.12),L(2840,330,8.4,5.6,1.6,1.6,.2),L(262,690,11,7,2.1,2.4,.5),L(352,660,8,6,2,1.9,-.2),L(60,640,12,7,2,2.2,-.3),L(-180,700,14,9,2.4,3.2,.3),L(3180,600,13,8,2.3,3,-.3);{let F=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),G=new n.ExtrudeGeometry(F,{depth:1,steps:5,bevelEnabled:!1});G.translate(0,0,-.5);let P=G.attributes.position;for(let ae=0;ae<P.count;ae++)P.setY(ae,P.getY(ae)*(1-.16*(1-4*(P.getZ(ae)+.1)**2)));G.rotateY(Math.PI/2),G.computeVertexNormals();let[W,q]=t.atDistance(1834,166),U=a(W,q)-.1,X=Math.atan2(-W,-q)+1.1;o.add(z,R(W,U+.55,q,X,2.7,1.1,2.3),[.05,.036,.03],U),o.add(G,R(W,U+1,q,X,3.1,1.45,3.1),[.04,.03,.026],U)}for(let[F,G,P]of[[2515,318,8],[2701,300,4.2]]){let[W,q]=t.atDistance(F,G),U=Math.max(.3,a(W,q)),X=Math.atan2(-W,-q);o.add(z,R(W,U+.45,q,X,P,.9,3.2),[.03,.04,.018],U),o.add(I,R(W,U+.9,q,X,P,.4,3.4),[.3,.29,.3],U)}function B(F,G,P,W,q){let[U,X]=t.atDistance(F,G),ae=t.heightAt(F,P,G),te=Math.atan2(-U,-X)+.35;if(o.add(z,R(U,ae*.4,X,te,W,ae*.8,W),q?b:[.05,.03,.03],.4),o.add(H,R(U,ae*.8,X,te,W*1.04,ae*.2,W*1.04),A,.4),!q)return;let oe=W*2.6;o.add(z,R(U+Math.cos(te)*oe,ae*.1,X-Math.sin(te)*oe,te,W*4.2,ae*.2,W*2),b,.4),o.add(I,R(U+Math.cos(te)*oe,ae*.2,X-Math.sin(te)*oe,te,W*4.2,ae*.15,W*2.2),A,.4)}B(1487,700,27,1.3,!1),B(3420,1900,30,4,!0);let V=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=F=>{e.addSharedUniforms(F),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:s,treeMaterial:V}}var Ki=[.74,.66,.62],ji=[.21,.185,.155],pa=[.06,.05,.042];function ms(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:i}=e,r=e.rng("terrain-props"),l=xo(e),s=xo(e),d=[],c=new o.BoxGeometry(1,1,1),f=new o.CylinderGeometry(.85,1,1,7),u=new o.Matrix4,x=new o.Matrix4,m=new o.Euler,g=new o.Quaternion,v=(p,M=.18)=>{let S=1+r.range(-M,M);return p.map(E=>E*S)},T=(p,M,S,E,z,I,H,R,b,A,L=0,B=0,V=0)=>{x.compose(new o.Vector3(z,I,H),g.setFromEuler(m.set(L,B,V)),new o.Vector3(R,b,A)).premultiply(u),p.add(M,x,S,E)},D=(p,M,S,E,z=0,I=0)=>u.compose(new o.Vector3(p,M,S),g.setFromEuler(m.set(z,E,I,"YXZ")),new o.Vector3(1,1,1)),k=(p,M)=>Math.atan2(-p,-M);m.order="XYZ";function w(p,M,S,E){let[z,I,H]=t.onGround(p,M);D(z,I-.1,H,k(z,H)+E),m.order="XYZ";let R=S,b=(...A)=>T(s,c,v(Ki,.06),I,...A);for(let A of[-1,.45,1]){let L=A*(R/2-.12);b(L,.21,.2,.07,.46,.07),b(L,.42,-.25,.07,.9,.06,-.16),b(L,.41,0,.05,.06,.5)}for(let A=0;A<4;A++)b(0,.455,.2-A*.13,R,.03,.1);b(0,.41,.26,R,.09,.03),b(0,.84,-.31,R,.11,.03,-.16),d.push({what:"bench",x:z,z:H,radius:R/2+.4})}w(790,1289,2.4,.25),w(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[M,S]=t.atDistance(1313,p-.7);D(M,0,S,k(M,S)+.12,0,.02),m.order="XYZ";for(let E=0;E<4;E++)T(l,c,v(ji),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-E*.24,2.5+r.range(-.15,.15),.045,.21);for(let E of[-1,.05,1])for(let z of[-.3,.32])T(l,f,v(pa),0,E,-.05,z,.05,.5,.05);d.push({what:"jetty",x:M,z:S,radius:1.25})}{let M=i.LAYOUT.path.xCenter-1.25,S=n(M,-188);D(M,S,-188,.05),m.order="XYZ";for(let E of[-1,1])T(s,c,v(pa),S,E*.6,.66,0,.13,1.35,.13);for(let E=0;E<6;E++)T(s,c,v(pa),S,0,.26+E*.19,0,1.15,.183,.05);T(s,c,v(pa),S,0,.72,.05,1.3,.11,.05,0,0,.7),d.push({what:"gate",x:M,z:-188,radius:1.2})}for(let[p,M,S,E]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let z=n(p,M);D(p,z,M,r.range(0,3)),m.order="XYZ",T(s,f,v([.075,.066,.055]),z,0,S/2-.12,0,.055,S,.055,E,0,E*.6),d.push({what:"post",x:p,z:M,radius:.15})}let y=[0,1,2].map(p=>{let M=new o.IcosahedronGeometry(1,0),S=M.attributes.position;for(let E=0;E<S.count;E++){let z=.75+.45*a.noise2(S.getX(E)*3+p*11,S.getZ(E)*3+S.getY(E)*5+9);S.setXYZ(E,S.getX(E)*z,S.getY(E)*z*.65,S.getZ(E)*z)}return M.computeVertexNormals(),M});for(let p=0,M=0;p<420&&M<12e3;M++){let S=6-62*Math.pow(r(),1.4),E=i.LAYOUT.path.xCenter+r.range(-1.35,1.35),z=a.pathMask(E,S);if(r()>.06+3.2*z*(1-z)+.35*z)continue;let I=.01+.045*Math.pow(r(),3.5),H=n(E,S);D(E,H+I*.1,S,r.range(0,6.28)),m.order="XYZ";let R=r.range(.75,1.15);T(s,y[p%3],[.27*R,.21*R,.18*R],H,0,0,0,I,I,I*r.range(.7,1.3)),p++}let C=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return C.name="terrain props",C.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},C.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:s,material:C,places:d}}var $i=1500;async function Yi(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.Group;i.name="terrain";let r=(p,M,S,E,{order:z=0,parent:I=i,tall:H=1.8}={})=>{let R=L=>{let B=new t.Mesh(L,S);return B.name=p,B.renderOrder=z,E&&B.layers.set(a.MAIN_ONLY),I.add(B),B},b=Wn(t,M,e.eye,$i,{grow:L=>L*H+.5}).map(L=>({mesh:R(L.geometry),block:L.block}));if(b.length===1)return e.culler.add(b[0].mesh,b[0].block),[b[0].mesh];M.boundingSphere||M.computeBoundingSphere();let A=R(M);return e.culler.addSet(A,b),[A,...b.map(L=>L.mesh)]},l=hs(e),s=new t.PlaneGeometry(1,1);e.buildShader?.(l.material,s),s.dispose();let d=[],c=new t.Group;c.name="ground",i.add(c);for(let p of cs(e)){let M=r(`ground ${p.name}`,p.geometry,l.material,p.mainOnly,{order:10,parent:c});p.name==="unmirrored"&&d.push(...M)}let f=fs(e),u=ms(e,f),x=ps(e,f,u.dry),m=e.mirrorNeed,[g,v]=On(t,x.trees.build(),(p,M,S,E,z,I,H,R,b)=>m.point(p,M,S)||m.point(E,z,I)||m.point(H,R,b)||m.point((p+E+H)/3,(M+z+R)/3,(S+I+b)/3)||m.point((p+E)/2,(M+z)/2,(S+I)/2)||m.point((E+H)/2,(z+R)/2,(I+b)/2)||m.point((H+p)/2,(R+M)/2,(b+S)/2)),T=[],D=[];if(g&&D.push(...r("far trees",g,x.treeMaterial,!1,{tall:3})),v){let p=r("far trees",v,x.treeMaterial,!0,{tall:3});D.push(...p),T.push(...p)}D.push(...r("right wood",x.wood.build(),x.treeMaterial,!0,{tall:3})),T.push(...d);let k=!0;r("waterside props",u.wet.build(),u.material,!1),r("props and farms",u.dry.build(),u.material,!0),o.add(i);let w=l.uniforms,y=(p,M,S)=>n.define({id:`terrain.${p}`,tab:"Terrain",label:M,...S});y("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:p=>w.uPathVis.value=p}),y("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:p=>w.uGroundTint.value.setRGB(...p)}),y("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:p=>w.uTexScale.value=p}),y("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:p=>w.uWetness.value=p});let C=(p,M,S,E)=>y(p,M,{min:0,max:1,step:.01,value:E,onChange:z=>S.value=z});return C("trackPatches","Track: grain gathered into damp and dry patches",w.uTrackPatches,0),C("trackRagged","Track: wandering edges and middle strip",w.uTrackRagged,0),C("bankLip","Far bank waterline: lighter, broken lip",w.uBankLip,0),C("ditchRim","Right ditch: rough near bank hides water",w.uDitchRim,1),y("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:p=>{for(let M of D)M.userData.on=p>.001,M.scale.y=Math.max(p,.001)}}),{group:i,ground:c,places:u.places,groundMaterial:l,update(){if(l.prepare(),m.lean!==k){k=m.lean;for(let p of T)p.layers.set(k?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(i),i.traverse(p=>p.geometry&&p.geometry.dispose()),l.material.dispose(),l.dispose(),x.treeMaterial.dispose(),u.material.dispose();for(let p of l.textures)p.dispose()}}}var $a={};io($a,{TEXTURED:()=>va,create:()=>cl});var lt=to(Ot()),jt=e=>e.isVector3?e:new lt.Vector3(e[0],e[1],e[2]),ma=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,i=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=i*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,i,r){let l=new lt.Vector3().subVectors(n,t).cross(new lt.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],d=[0,1,2,0,2,3];s.forEach((c,f)=>this.vert(c,l,i[d[f]][0],i[d[f]][1],r))}beam(t,o,n=[1,0,0],a={}){let i=t.map(jt),r=i.length,l=[],s=[],d=this.rnd()*3,c=this.rnd()*3,f=.86+.14*this.rnd();for(let u=0;u<r;u++){let x=new lt.Vector3().subVectors(i[Math.min(r-1,u+1)],i[Math.max(0,u-1)]).normalize(),m=jt(Array.isArray(n[0])||n[0]?.isVector3?n[u]:n),g=m.clone().addScaledVector(x,-m.dot(x)).normalize(),v=new lt.Vector3().crossVectors(x,g),[T,D]=typeof o=="function"?o(u/(r-1)):o,k=(w,y)=>i[u].clone().addScaledVector(g,w*T/2).addScaledVector(v,y*D/2);l.push([k(-1,-1),k(1,-1),k(1,1),k(-1,1)]),u&&(d+=i[u].distanceTo(i[u-1])),s.push([d/this.tile,T/this.tile,D/this.tile])}for(let u=0;u<r-1;u++)for(let x=0;x<4;x++){let m=(x+1)%4,g=s[u][1+x%2],v=c+x*.27;this.quad(l[u][x],l[u][m],l[u+1][m],l[u+1][x],[[v,s[u][0]],[v+g,s[u][0]],[v+g,s[u+1][0]],[v,s[u+1][0]]],f)}if(!a.open){let u=[[0,0],[.1,0],[.1,.1],[0,.1]],x=l[0],m=l[r-1];this.quad(x[3],x[2],x[1],x[0],u,f),this.quad(m[0],m[1],m[2],m[3],u,f)}}box(t,o,n,a,i){let r=jt(t),[l,s]=i?i.map(jt):[new lt.Vector3(1,0,0),new lt.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],l)}pole(t,o,n,a,i=7,r={}){let l=jt(t),s=jt(o),d=new lt.Vector3().subVectors(s,l),c=d.length();d.normalize();let f=Math.abs(d.y)>.9?new lt.Vector3(1,0,0):new lt.Vector3(0,1,0);f.addScaledVector(d,-f.dot(d)).normalize();let u=new lt.Vector3().crossVectors(d,f),x=this.rnd()*3,m=this.rnd()*3,g=.86+.14*this.rnd(),v=r.segs??1,T=r.bend??0,D=(k,w)=>{let y=w/v,C=k/i*Math.PI*2,p=n+(a-n)*y,M=f.clone().multiplyScalar(Math.cos(C)).addScaledVector(u,Math.sin(C)),S=l.clone().addScaledVector(d,c*y).addScaledVector(M,p);return S.y-=T*4*y*(1-y),[S,M,x+k/i*6.28*n/this.tile,m+c*y/this.tile]};for(let k=0;k<v;k++)for(let w=0;w<i;w++){let y=[D(w,k),D(w+1,k),D(w+1,k+1),D(w,k+1)];for(let C of[0,1,2,0,2,3])this.vert(y[C][0],y[C][1],y[C][2],y[C][3],g)}for(let k=1;k<i-1;k++){for(let w of[0,k+1,k])this.vert(D(w,0)[0],d.clone().negate(),w*.03,0,g);for(let w of[0,k,k+1])this.vert(D(w,v)[0],d,w*.03,0,g)}}grid(t,o,n,{wrap:a=!1,flip:i=!1}={}){let r=[];for(let u=0;u<=o;u++)for(let x=0;x<=t;x++)r.push(n(x,u));let l=(u,x)=>r[x*(t+1)+u],s=r.map(()=>new lt.Vector3),d=[],c=new lt.Vector3,f=new lt.Vector3;for(let u=0;u<o;u++)for(let x=0;x<t;x++){let m=u*(t+1)+x,g=[m,m+1,m+t+2,m+t+1];for(let v of[[g[0],g[1],g[2]],[g[0],g[2],g[3]]]){let T=i?[v[0],v[2],v[1]]:v;c.subVectors(r[T[1]].p,r[T[0]].p),f.subVectors(r[T[2]].p,r[T[0]].p);let D=c.clone().cross(f);if(!(D.lengthSq()<1e-14)){for(let k of T)s[k].add(D);d.push(T)}}}if(a)for(let u=0;u<=o;u++){let x=s[u*(t+1)],m=s[u*(t+1)+t];x.add(m),m.copy(x)}for(let u of s)u.normalize();for(let u of d)for(let x of u)r[x].tint&&(this.tint=r[x].tint),this.sheltered=!!r[x].sheltered,this.vert(r[x].p,s[x],r[x].u,r[x].v,r[x].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,n,a=[0,0,1],i=[1,0,0],r=20,l=6){let s=jt(t),d=jt(a),c=jt(i),f=new lt.Vector3().crossVectors(d,c);this.grid(r,l,(u,x)=>{let m=u/r*Math.PI*2,g=x/l*Math.PI*2,v=c.clone().multiplyScalar(Math.cos(m)).addScaledVector(f,Math.sin(m));return{p:s.clone().addScaledVector(v,o+n*Math.cos(g)).addScaledVector(d,n*Math.sin(g)),u:m,v:g}})}get triangles(){return this.pos.length/9}geometry(){let t=new lt.BufferGeometry;return t.setAttribute("position",new lt.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new lt.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new lt.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new lt.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new lt.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:gs,sin:vs,cos:Xi,min:ys,max:$t,abs:Po,floor:ws,sqrt:Zi,pow:R0}=Math,Yt=(e,t,o)=>ys(o,$t(t,e)),_o=(e,t,o)=>e+(t-e)*o,ao=(e,t,o)=>{let n=Yt((o-e)/(t-e),0,1);return n*n*(3-2*n)},It={from:-.05,past:.03,over:1.045};function xs({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:i=Math.random,worn:r=1}={}){let l=new Uint8Array(e*t*4),s=n*It.over,d=o+It.past-It.from,c=1/It.over,f=-It.from/d,u=1-It.past/d,x=64,m=Float32Array.from({length:x*x},()=>i()),g=(z,I)=>{let H=ws(z),R=ws(I),b=z-H,A=I-R,L=H&x-1,B=H+1&x-1,V=(R&x-1)*x,F=(R+1&x-1)*x,G=b*b*(3-2*b),P=A*A*(3-2*A);return _o(_o(m[V+L],m[V+B],G),_o(m[F+L],m[F+B],G),P)},v=[1/3,2/3,1].map((z,I)=>({u:z*c,w:.07*(I===2?1.1:.9+.3*i())/s,bow:.012*r*(i()-.5),ph:i()*6})),T=Array.from({length:a},(z,I)=>{let H=I===0||I===a-1;return{v:_o(f+.004,u-.003,I/(a-1))+(H?0:r*(i()-.5)*.12/d),w:.064*(.75+.5*i())/d,tilt:r*(i()-.5)*.09/d,over:c+(.02+i()*.05)/s}}),D=.905*c,k=o-.5,w=1.75,y=.62,C=2.45,p=z=>{let I=(1.1-Zi($t(0,1.21-.4*z)))/.2;return(1-I)*(1-I)*w+2*I*(1-I)*C+I*I*y},M=z=>k-.16*vs(gs*z),S=[.31,.62].map(z=>z*D),E=Array.from({length:e},(z,I)=>{let H=Yt((I+.5)/e/D,0,1);return{hub:p(H),tip:M(H)}});for(let z=0;z<t;z++){let I=(z+.5)/t,H=(I-f)*d,R=T.filter(A=>(Po(I-A.v)-Po(A.tilt)*.5)*t<A.w*t*.95+3),b=.006*c*(.5+.5*Xi(I*t*(2*gs)/(t/16)));for(let A=0;A<e;A++){let L=(A+.5)/e,B=0,V=0;if(I>=f-.002&&I<=u+.004){for(let de of v){let ie=Po(L-(de.u+de.bow*vs(I*9+de.ph)))*e,Ee=de.w*e/2;B=$t(B,Yt(Ee-ie+.5,0,1)),V=$t(V,1-ao(Ee*.6,Ee*1.9+1.5,ie))}V=$t(V,1-ao(1.5,5,L*e))}for(let de of R){if(L>de.over)continue;let ie=Po(I-(de.v+de.tilt*(L-.5)))*t,Ee=de.w*t/2;B=$t(B,Yt(Ee-ie+.5,0,1)),V=$t(V,1-ao(Ee*.6,Ee*1.9+2,ie))}let{hub:F,tip:G}=E[A],P=Yt((D-b-L)*e+.5,0,1),W=Yt((H-F)/d*t+.5,0,1),q=Yt((G-H)/d*t+.5,0,1),U=P*W*q,X=ys((D-b-L)*s,L*s+.03,H-F,G-H),ae=1-ao(.035,.06,X),te=0;for(let de of S)te=$t(te,1-ao(.012,.028,Po(L-de)*s));let oe=.985+.03*(g(A*.9,z*.9)-.5)+.012*(((A>>1)+(z>>1))%2),ke=.86+.14*ao(.15,.75,g(L*5.5+3.1,I*14+1.7)*.6+g(L*1.9,I*46)*.4),Ne=1-.16*(1-ao(0,.9,H-F))-.07*(1-ao(0,.25,X)),me=1-.05*V,Me=oe*ke*Ne*me*(1-.07*te)*(1-.05*ae),Se=.8+.4*g(L*40+9,I*300+5),Ve=.78+.22*g(L*9+7,I*60+2),$e=U*Ve*ke*(1-.45*ae)*(1-.4*te)*(1-.72*V),Le=(z*e+A)*4,Be=$t(U,B);l[Le]=Yt(_o(Se,Me,U),0,1)*255,l[Le+1]=U*255,l[Le+2]=Yt($e,0,1)*255,l[Le+3]=Be*255}}return{data:l,width:e,height:t}}var ks=to(Ot());var{PI:rt,sin:xt,cos:Je,min:Ua,max:No,abs:Io,pow:bo,round:Ms}=Math,no=(e,t,o)=>Ua(o,No(t,e)),Qe=(e,t,o)=>e+(t-e)*o,Nt=(e,t,o)=>{let n=no((o-e)/(t-e),0,1);return n*n*(3-2*n)},xe=(e,t,o)=>new ks.Vector3(e,t,o);function Ka(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,i]=e[n],[r,l]=e[n+1],s=r-a,d=n?(l-e[n-1][1])/(r-e[n-1][0]):(l-i)/s,c=n+2<o?(e[n+2][1]-i)/(e[n+2][0]-a):(l-i)/s,f=(t-a)/s,u=f*f,x=u*f;return(2*x-3*u+1)*i+(x-2*u+f)*s*d+(-2*x+3*u)*l+(x-u)*s*c}}var kt=2.2,Qi=Ka([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function Ss(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:i=1,drop:r=0,droop:l=0}={}){let s=e.hub-2.24,d=f=>t*Qi(Qe(2.2,11.65,(f-kt)/(s-kt)));return{k:t,top:s,R:d,profile:f=>Qe(el(f),.96*bo(No(0,1-bo(f,n)),.5),o*Nt(0,.2,f)),capW:t*a,capH:i,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:f=>d(f)*Je(rt/8)}}function Ts(e,t,o){let n=e-Ms(e/(rt/4))*(rt/4),a=t*Je(rt/8)/Je(n),i=t*(1-o),r=no(.5+(i-a)/(2*.022*t),0,1);return Qe(i,a,r)-.022*t*r*(1-r)}function zs(e,t,o,{cols:n=12,rows:a=40,off:i=[0,0],tip:r=[0,0],relief:l=1}){let s=n*8,d=(m,g,v)=>{let T=no((v-kt)/(t.top-kt),0,1);return xe(i[0]+r[0]*T+xt(m)*g,v,i[1]+r[1]*T+Je(m)*g)},{top:c,R:f}=t,u=[[.62,kt+.3],[.5,kt+.06],[.3,kt-.03],[.12,kt-.02],[.02,kt+.06]],x=a+u.length;return e.grid(s,x,(m,g)=>{let v=m/s*rt*2,T=m%s/s,D,k=0;if(g<u.length)k=u[g][0],D=u[g][1];else{let b=(g-u.length)/a;D=Qe(kt+.16,c,b)}let w=T*8,y=o(w*2.2+3,D*.7)-.5,C=o(w*9,D*2.6+40)-.5,p=g<u.length?(o(w*14,90)-.5)*.18*l:0,M=Ts(v,f(No(D,kt)),.012)-k+(y*.13+C*.05)*l,S=Qe(.55,1,Nt(0,1.5,c-D)),E=g<u.length-1?.55:Qe(.85,1,Nt(0,.5,D-kt)),z=.78+.45*(o(w*6+7,D*.22)-.5)+.6*(o(w*1.3,D*.35+20)-.5),I=o(w*.9+60,D*.22+5)-.5,H=[1+.7*I,1,1+1.1*I],R=.5*(o(w*1.7+11,D*.45)-.5);return{p:d(v,M,D+p),u:m/s*14+R,v:D/2,k:Ua(1.1,z)*S*E,tint:H,sheltered:g<u.length}},{wrap:!0}),d}function Cs(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,i=[-.6,0,.5,1.3,kt+.32];e.grid(a,i.length-1,(r,l)=>{let s=r/a*rt*2,d=i[l],c=s-Ms(s/(rt/4))*(rt/4),f=t.k*Qe(5.42,5.25,no(d/kt,0,1))*Je(rt/8)/Je(c);return{p:xe(o[0]+xt(s)*f,d,o[1]+Je(s)*f),u:r/a*16,v:d/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function Rs(e,t,{off:o=[0,0],front:n=0}){let i=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,s)=>{let d=l/48*rt*2,c=Ts(d,r[s]*t.k*1.01,.04);return{p:xe(o[0]+xt(d)*c,i[s],o[1]+Je(d)*c),u:l/48*14,v:i[s]/1.5,k:[.6,1,.9,.55][s]*Qe(1,.3,Nt(.9,.975,Je(d-n+.12))),sheltered:!0}},{wrap:!0})}function Bo(e,t,o){let n=t*rt/180,a=xe(xt(n),0,Je(n)),i=xe(Je(n),0,-xt(n));return{N:a,X:i,at(r,l,s=0,d=null){let c=(d??(l<kt?e.k*Qe(5.42,5.25,l/kt)*Je(rt/8):e.apothem(l)))+s;return xe(o[0],l,o[1]).addScaledVector(a,c).addScaledVector(i,r)}}}var ja=[.7,.68,.61],Oa=[.12,.09,.06],Ji=[.035,.034,.036];function Go(e,t,o,n,a,i,r){let l=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),d=No(l.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,c=(x,m,g=0)=>o.at(x,m,g,d),f=xe(0,1,0);t.color=[.055,.044,.035],t.beam([c(n,a-r/2-.1,-.3),c(n,a+r/2+.1,-.3)],[i+.2,.62],o.X),e.color=Ji,e.beam([c(n,a-r/2,.012),c(n,a+r/2,.012)],[i,.03],o.X),e.color=Oa;let u=.065;for(let x of[-1,1])e.beam([c(n+x*i/2,a-r/2,.03),c(n+x*i/2,a+r/2,.03)],[u,.06],o.X);e.beam([c(n-i/2-.03,a+r/2,.03),c(n+i/2+.03,a+r/2,.03)],[u,.06],f),e.beam([c(n-i/2-.1,a-r/2-.03,.06),c(n+i/2+.1,a-r/2-.03,.06)],[.09,.14],f),e.beam([c(n,a-r/2,.03),c(n,a+r/2,.03)],[.035,.035],o.X),e.beam([c(n-i/2,a,.03),c(n+i/2,a,.03)],[.035,.035],f),e.color=[.78,.58,.32],e.beam([c(n,a-r*.4,.05),c(n,a-r*.05,.05)],[i*.42,.02],o.X),t.beam([c(n+i/2+.28,a-r/2,.03),c(n+i/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([c(n-i/2-.22,a+r/2+.17,.06),c(n+i/2+.22,a+r/2+.17,.06)],[.08,.34],f)}function Es(e,t,o,n,a,i){let r=xe(0,1,0);e.detail=t.detail=o.detail=.45;let l=(k,w,y,C)=>{let p=n.k*5.4*Je(rt/8)+.03,M=(E,z,I=0)=>k.at(E,z,I,p);t.color=[.06,.047,.037];let S=5;for(let E=0;E<S;E++){let z=w-C/2+(E+.5)*C/S;t.beam([M(z,.28,0),M(z,.28+y,0)],[C/S-.015,.06+.012*(E%2)],k.X)}for(let E of[.65,.28+y-.4])t.beam([M(w-C/2,E,.05),M(w+C/2,E,.05)],[.13,.05],r);e.color=Oa;for(let E of[-1,1])e.beam([M(w+E*(C/2+.05),.1,.03),M(w+E*(C/2+.05),.33+y,.03)],[.1,.12],k.X);e.beam([M(w-C/2-.12,.35+y,.03),M(w+C/2+.12,.35+y,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let E=0;E<7;E++)o.beam([M(w-C/2-.45,.22,.14+E*.2),M(w+C/2+.45,.22,.14+E*.2)],[.18,.05],k.N);for(let E of[-1,0,1])o.beam([M(w+E*(C/2+.2),.1,.05),M(w+E*(C/2+.2),.1,1.4)],[.12,.16],k.X);o.beam([M(w-C/2-.2,.08,1.62),M(w+C/2+.2,.08,1.62)],[.3,.07],k.N)},s=Bo(n,45,a);l(s,1.3,1.85,1),l(Bo(n,225,a),0,1.85,1.1),Go(e,t,s,.12,3.95,.62,.68),Go(e,t,s,0,6.75,.55,.6),Go(e,t,Bo(n,180,a),.1,5.2,.55,.62),Go(e,t,Bo(n,270,a),0,4.4,.6,.66),Go(e,t,Bo(n,225,a),0,5.6,.6,.66),e.detail=.6;let d=.52,c=k=>[s.at(k,0,1,n.k*5.42*Je(rt/8)),s.at(k,3.95,.12)],[f,u]=c(-.4),[x,m]=c(.4);for(let[k,w,y]of[[0,d,[.5,.48,.42]],[d,1,Oa]]){e.color=y;for(let[C,p]of[[f,u],[x,m]])e.beam([C.clone().lerp(p,k),C.clone().lerp(p,w)],[.06,.1],s.X);for(let C=1;C<14;C++){let p=C/14;p>k&&p<=w&&e.pole(f.clone().lerp(u,p),x.clone().lerp(m,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:g,r:v}=i,T=(k,w,y)=>xe(0,w,0).addScaledVector(v,k).addScaledVector(g,y);e.detail=.75,e.color=[.6,.57,.5],e.pole(T(-5.5,.2,3.5),T(-4.7,3.75,3.15),.075,.06,7),e.pole(T(-5.65,1.75,3.45),T(-5,1.1,3.4),.04,.04,6);let D=-4.35;for(let k of[4.9,5.5])e.beam([T(D,-.2,k),T(D,.5,k)],[.2,.14],v);e.beam([T(D-.35,.5,5.2),T(D+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([T(-4,.3,5.3),T(-3.2,1.45,5.2)],[.42,.3],g),e.color=ja,e.beam([T(-3.2,1.45,5.2),T(-2.95,2,5.2)],[.3,.24],g)}function As(e,t,o,n,a){t.detail=e.detail=.7;let i=[];for(let r=0;r<9;r++){let l=rt*.5+rt*(r+.5)/9;i.push([Je(l-rt/2+rt/2)*9.6,-xt(l-rt/2)*9.6])}i.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of i){let s=xe(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,l),d=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,d-.5,s.z],[s.x,d+.2,s.z],.13,.12,8),e.color=ja,e.pole([s.x,d+.2,s.z],[s.x,d+.36,s.z],.128,.11,8)}}function Ds(e,t,o,n){let{n:a,r:i}=t,{rnd:r}=e,l=(u,x,m)=>{let g=xe(0,0,0).addScaledVector(i,u).addScaledVector(a,m);return g.y=o(g.x,g.z)+x,g},s=xe(0,1,0);e.detail=.4;let d=n*3.6,c=n*7.8;e.color=[.06,.045,.035],e.beam([l(d,1.1,2.6),l(c,.55,2.6)],u=>[Qe(3,1.7,u),2.4],s),e.color=[.075,.05,.036],e.beam([l(d-n*.3,2.75,2.6),l((d+c)/2,1.95,2.6),l(c+n*.35,1.35,2.7)],[2.9,.16],a);for(let u=0;u<6;u++){let x=-n*(5.1+u*.45);e.color=[.1,.07,.05].map(m=>m*r.range(.7,1.2)),e.beam([l(x,-.2,3.2),l(x+r.range(-.1,.1),r.range(.7,1.5)*(1-u*.09),3.2)],[.5,.9],i)}e.color=[.13,.1,.075];let f=null;for(let u=0;u<13;u++){let x=-11+u*1.85+r.range(-.3,.3),m=r.range(.95,1.35),g=6.6+r.range(-.25,.25);if(e.beam([l(x,-.3,g),l(x+r.range(-.12,.12),m,g)],[.14,.12],i),f&&r()<.8)for(let v of[.45,.85])e.beam([l(f[0],v,f[1]),l(x,v+r.range(-.12,.08),g)],[.09,.05],s);f=[x,g]}}var el=Ka([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),wt=3.05,bs=(e,t)=>e-.62*t*t*Nt(0,wt,e),qa=-5.45;function Ho(e,t){let o=no((-t-1)/4.45,0,1),n=bo(1-bo(o,6),.5),a=e.capW*Qe(3.42,3.16,Nt(-1,wt,t))*n,i=Ka([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*i*bo(1-bo(o,7),.62)}}function Ls(e,t,o,n,a,{slices:i=40,across:r=40,dx:l=0,relief:s=1,hero:d=!0}){let c=n.eave,f=w=>c-n.droop*w,u=(w,y,C=0)=>{let{w:p,h:M}=Ho(n,w),S=1-Io(y),E=S<=0?0:.5-.5*Je(rt*S),z=n.profile(E)*p*(y<0?-1:1);return xe(l+z*(1-C/3),f(w)+E*M*(1-C/4),bs(w,E))},x=w=>{let y=1-w/i;return Qe(wt,qa,y*(1.6-.6*y))};e.detail=0;let m=[];for(let w=0;w<=i;w++)m.push(x(w));m[0]=qa+.001,e.grid(r,i,(w,y)=>{let C=w/r*2-1,p=u(m[y],C),M=m[y],S=no((p.y-c)/3.9,0,1),E=(a(p.z*1.1+5,C*4+50)-.5)*.14+(a(p.z*4+9,C*11+70)-.5)*.05,z=xe(l,c+1.2,no(p.z,-3,1.5)),I=p.clone().sub(z).normalize();p.addScaledVector(I,E*s),(w===0||w===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let H=.84+.3*(a(p.z*3+2,C*1.5+8)-.5)+.25*(a(p.z*.8,C*2+15)-.5),R=M>-3?M/2:-1.5-(rt/2-Math.atan2(Io(p.x-l)+1e-4,-(M+3)))*1.6;return{p,u:R,v:S*2.4,k:Ua(1,H)*Qe(.8,1,Nt(0,.12,S))}},{flip:!0}),e.grid(r,2,(w,y)=>{let C=w/r*2-1,p=u(wt,C,y===0?0:.32);return p.z+=[0,.03,-.45][y],{p,u:C*3,v:y*.15,k:[.9,.7,.5][y],sheltered:!0}},{flip:!0}),e.grid(1,i,(w,y)=>{let{w:C}=Ho(n,m[y]);return{p:xe(l+(w?1:-1)*C*.985,f(m[y])+.03,m[y]),u:w,v:m[y]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let g=d?13:5,v=Ho(n,wt).w*.95,T=Ho(n,wt).h,D=w=>{let y=0,C=1,p=Io(w)/(Ho(n,wt).w*.965);for(let M=0;M<18;M++){let S=(y+C)/2;n.profile(S)>p?y=S:C=S}return y*T*.985};for(let w=0;w<g;w++){let y=Qe(-v,v,w/g),C=Qe(-v,v,(w+1)/g),p=wt-.34+(d?.03*(w%2):0),M=.8+.2*a(w*3.3,4);t.color=[.066*M,.051*M,.039*M];let S=f(wt)-.12-.12*Nt(v,v*.6,Io(y+C)/2),E=xe(l+y,S,p),z=xe(l+C,S,p),I=A=>bs(wt,A/T)-wt,H=xe(l+C,f(wt)+D(C),p+I(D(C))),R=xe(l+y,f(wt)+D(y),p+I(D(y))),b=w*.37;if(t.quad(E,z,H,R,[[b,0],[b+.13,0],[b+.13,(H.y-S)/2],[b,(R.y-S)/2]]),d){let A=xe(0,0,-.04);t.quad(z,z.clone().add(A),H.clone().add(A),H,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(E.clone().add(A),E,R,R.clone().add(A),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let k=(w,y,C,p,M,S)=>{o.color=S;let E=14,z=xe(l+w,y,wt+.32),I=xe(0,0,1),H=R=>{let b=R/E*rt*2,A=.62-.38*Je(b)*M;return xe(z.x+Je(b)*C,y+xt(b)*p*A+.12*Je(b)*M,z.z)};for(let R=0;R<E;R++)for(let b of[z,H(R),H(R+1)])o.vert(b,I,0,0)};t.color=[.05,.04,.032],t.detail=d?.3:.4,t.beam([xe(l-v*.72,c+.22,wt+.2),xe(l,c+.24,wt+.24),xe(l+v*.72,c+.22,wt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,d&&(k(-.62,c+.22,.72,.36,-1,[.6,.55,.52]),k(1.3,c+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([xe(l-v*.84,c+.02,wt+.3),xe(l+v*.84,c+.02,wt+.3)],[.06,.03],[0,1,0]))}function Fs(e,t,o,{dx:n=0,layout:a={},hero:i=!0,sides:r=7,fat:l=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},d=o.eave,c=[.22,.18,.14],f=(k,w,y)=>k.clone().addScaledVector(w.clone().sub(k).normalize(),-y);e.color=c,e.detail=.15;let u=xe(n,.55,s.foot),x=o.hub-1.12;e.beam([xe(n-s.spruit,x,s.spruitZ),xe(n,x,s.spruitZ),xe(n+s.spruit,x,s.spruitZ)],k=>{let w=1-Io(k-.5);return[.34*l*(.4+.6*w),.36*l*(.4+.6*w)]},[0,0,1]);let m=d+.3;e.beam([xe(n-s.short,m,s.shortZ),xe(n+s.short,m,s.shortZ)],[.28*l,.28*l],[0,0,1]);let g=xe(n,d+.75,qa+1);e.shade=(k,w)=>Qe(.62,1,Nt(0,1.4,d+.2-w)),e.pole(u.clone().add(xe(0,-.1,-.12)),g,.24*l,.17*l,r+1,{segs:i?4:1}),e.shade=null;for(let k of[-1,1]){e.detail=.2;let w=xe(n+k*(s.spruit-.3),x,s.spruitZ-.2),y=u.clone().add(xe(k*.22,.05,.1));e.pole(y,f(w,y,.5),.135*l,.115*l,r,{segs:i?4:1,bend:.1}),e.detail=.35;let C=xe(n+k*(s.short-.25),m,s.shortZ-.18),p=u.clone().lerp(g,.09).add(xe(k*.2,0,0));e.pole(p,f(C,p,.45),.105*l,.09*l,r,{segs:i?3:1,bend:.05})}if(!i&&!a.wheel)return;e.detail=i?.55:.5;let v=xe(n,1.35,s.foot-.35),T=.42,D=i?16:8;e.pole(v.clone().add(xe(-.55,0,0)),v.clone().add(xe(.75,0,0)),.13,.11,8),e.ring(v.clone().add(xe(T,0,0)),.78,.055,[1,0,0],[0,1,0],D,i?6:4);for(let k=0;k<8;k++){let w=k*rt/4+.2,y=xe(0,Je(w),xt(w));e.pole(v.clone().add(xe(T,0,0)),v.clone().add(xe(T,0,0)).addScaledVector(y,1.08),.035,.03,5)}for(let k of[-.42,.18])e.beam([xe(n+k,.05,s.foot+.1),xe(n+k,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([xe(n-.7,.12,s.foot-.1),xe(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function Ps(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var tl=[.055,.043,.034],ol=[.05,.04,.032],al=[.19,.125,.09];function _s(e,t,o,n,a){let{segs:i,r0:r=2.05,lead:l,board:s,slim:d=[1,1,1,1],edge:c,twist:f,hero:u,rnd:x}=a,m=T=>no((T-r)/(n-r),0,1),g=T=>Qe(...s,m(T)),v=T=>Qe(...c,m(T));for(let T=0;T<4;T++){let D=R=>Qe(...l,m(R))*d[T],k=T*rt/2,w=T%2?-.2:.2,y=(R,b,A)=>{let L=Qe(...f,m(b))*rt/180,B=b<r?L*Nt(1,r,b):L,V=R*Je(B)+A*xt(B),F=-R*xt(B)+A*Je(B)+w;return xe(V*Je(k)-b*xt(k),V*xt(k)+b*Je(k),F)},C=R=>y(1,R,0).sub(y(0,R,0)),p=(R,b,A,L,B)=>Array.from({length:B+1},(V,F)=>y(R(Qe(A,L,F/B)),Qe(A,L,F/B),b)),M=(R,b,A)=>Array.from({length:A+1},(L,B)=>C(Qe(R,b,B/A))),S=xe(-xt(k),Je(k),0);e.detail=0,e.color=tl;let E=xe(Je(k),xt(k),0);e.beam([0,.5,1].map(R=>xe(-xt(k)*R*n,Je(k)*R*n,w)),R=>[Qe(.46,.24,R),Qe(.36,.17,R)],E);let z=u?3:1,I=1.85;for(let R=0;R<z;R++){let b=F=>Qe(D(F),g(F),(R+.5)/z),A=F=>(g(F)-D(F))/z+(u?.02:0),L=.8+.4*x();e.color=ol.map(F=>F*L);let B=I+(u?x()*.12:0),V=n+(u?(x()-.5)*.12:0);e.beam(p(b,.215-.022*R,B,V,i),F=>[A(Qe(B,V,F)),.045],M(B,V,i))}o.detail=0,o.color=al;let H=No(8,i*2);o.grid(1,H,(R,b)=>{let A=Qe(r+It.from,n+It.past,b/H);return{p:y(R?Qe(g(A),v(A),It.over):g(A),A,0),u:R,v:b/H}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([S.clone().multiplyScalar(1.72).setZ(w),S.clone().multiplyScalar(1.8).setZ(w)],[.465,.37],E))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([xe(0,0,-.55),xe(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,u?12:6),t){t.detail=.25,t.color=ja,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let T=0;T<4;T++){let D=T*rt/2+.6;t.pole([Je(D)*.02,xt(D)*.02,.49],[Je(D+.5)*.17,xt(D+.5)*.17,.49],.04,.03,5)}}}var ga=Math.PI/180,Bs={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Gs=[.195,.135,.107],nl=[.115,.078,.055],sl=[.2,.12,.085],rl=[.76,.4,.12],Hs=[.15,.75,1],Is=[1,.2,.05],il=[.74,.7,.62],ll=.13;async function cl(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:i}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,s=[],d=hl(e),c=n.CAMERA.position,f=xs({rnd:e.rng("windmill-sailcloth")}),u=new t.DataTexture(f.data,f.width,f.height,t.RGBAFormat);u.wrapS=u.wrapT=t.ClampToEdgeWrapping,u.magFilter=t.LinearFilter,u.minFilter=t.LinearMipmapLinearFilter,u.generateMipmaps=!0,u.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),u.needsUpdate=!0;let x={value:new t.Vector3(...il)},m={value:.3},g={value:.5};for(let w of n.MILLS){let y=n.millFrame(w),C=e.rng(`windmill-${w.id}`),p=Bs[w.id]??Bs.mill3,M=w.detail==="hero",S=w.detail==="mid",E=Ss(w,p.k,p.cap),z={value:1},I={value:new t.Vector2},H={},R={value:new t.Vector3(0,0,w.radius)},b={value:new t.Vector3(w.x,w.ground,w.z)},A={value:new t.Vector4(E.apothem(2.2)*1.04,E.apothem(E.top)*1.04,E.top,3.4*E.capH)},L={body:Hs.map(ie=>ie*(p.air??0)),cap:Hs.map((ie,Ee)=>.2*ie*(p.air??0)+.3*Is[Ee]*(p.bleed??0)),yard:[0,0,0],sails:Is.map(ie=>ie*(p.bleed??0))},B=(ie,Ee)=>{var Ke;return H[Ke=`${ie}-${Ee}`]??(H[Ke]=pl(e,ie,Ee,Ee==="sail"?{map:u}:M?d[Ee]:null,{uDetail:z,uHaze:I,uSag:R,uAir:{value:new t.Vector3(...L[ie])},uSailColor:x,uSailLight:m,uSailBright:g,uMill:b,uMillShape:A}))},V={body:{},yard:{},cap:{},sails:{}},F=(ie,Ee)=>{var Xe;let Ke=M||Ee==="sail"?Ee:"plain";return(Xe=V[ie])[Ke]??(Xe[Ke]=new ma(C))},G=(ie,Ee,Ke,Xe)=>{let it=F(ie,Ee);return it.detail=0,it.shade=null,it.tile=Xe??1.5,it.color=Ke,it},P=new t.Vector3(c[0]-w.x,0,c[2]-w.z).normalize(),W=new t.Vector3(P.z,0,-P.x),q=M?-.18:0,U=M?-.2:0,X=[W.x*q,W.z*q],ae=[W.x*U,W.z*U],te=M?{cols:14,rows:44,relief:1}:S?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};zs(G("body","thatch",Gs,2),E,l,{...te,off:X,tip:ae}),Cs(G("body","brick",sl,2),E,{off:X,cols:M?4:2}),Rs(G("body","paint",rl),E,{off:[X[0]+ae[0],X[1]+ae[1]],front:(w.yawDeg-p.turn)*ga});let oe={n:P,r:W},ke=(ie,Ee)=>e.groundHeight(w.x+ie,w.z+Ee)-w.ground;if(M){let ie=F("body","paint"),Ee=F("body","wood_weathered");Es(ie,F("body","wood_tarred"),Ee,E,X,oe),As(ie,Ee,E,oe,ke)}else Ds(G("yard","wood_weathered"),oe,ke,p.clutter);let Ne=M?{slices:44,across:44,relief:1}:S?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},me=q+U;Ls(G("cap","thatch",M?nl:Gs,2),F("cap","wood_tarred"),F("cap","paint"),E,l,{...Ne,dx:me,hero:M}),Fs(F("cap","wood_weathered"),F("cap","wood_tarred"),E,{dx:q,layout:p.tail,hero:M,sides:M?8:S?6:4,fat:M?1.15:S?1:1.15}),(M||S)&&Ps(F("cap","paint"),E,me),_s(F("sails","wood_weathered"),M||S?F("sails","paint"):null,F("sails","sail"),w.radius,{segs:M?10:S?5:3,...p.sail,hero:M,rnd:C});let Me=new t.Group;Me.name=w.id;let Se=new t.Group;Se.rotation.y=p.turn*ga;let Ve=new t.Group,$e=new t.Group;$e.position.set(0,w.hub,n.MILL_HUB_OFFSET),$e.rotation.x=-y.tilt;let Le=new t.Group;$e.add(Le),Ve.add($e),Me.add(Se,Ve),r.add(Me);let Be=0,de=0;for(let[ie,Ee]of[["body",Se],["yard",Me],["cap",Ve],["sails",Le]])for(let Ke in V[ie]){let Xe=V[ie][Ke];if(!Xe.pos.length)continue;M&&d[Ke]&&(Xe.col=Xe.col.map((j,_)=>j/ul[Ke][_%3]));let it=new t.Mesh(Xe.geometry(),B(ie,Ke));it.name=`${w.id}-${ie}-${Ke}`,Ee.add(it),Be+=Xe.triangles,de++}s.push({m:w,f:y,root:Me,cap:Ve,sails:Le,mats:H,uDetail:z,uHaze:I,uSag:R,uMill:b,uMillShape:A,haze:p.haze,triangles:Be,calls:de,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let v=!1,T=()=>{let w=a.get("mills.select");return w==="All"?s:[s[Number(w.slice(5))-1]]},D=(w,y)=>C=>{if(!v)for(let p of T())p.set[w]=C,y?.(p,C)},k=(w,y,C,p,M)=>a.define({id:`mills.${w}`,tab:"Windmills",label:y,...p,onChange:D(C,M)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((w,y)=>`Mill ${y+1}`)],onChange(){let w=T()[0].set;v=!0;for(let[y,C]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${y}`)&&a.set(`mills.${y}`,w[C]);v=!1}}),k("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),k("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),k("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),k("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(w,y)=>{for(let C in w.mats)w.mats[C].color.setScalar(y*Ns)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:w=>g.value=w}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:w=>m.value=w}),k("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(w,y)=>{w.uDetail.value=y;for(let C in w.mats)w.mats[C].normalMap&&w.mats[C].normalScale.setScalar(y)}),{group:r,solids:()=>s.map(w=>{let y=w.uMillShape.value,C=w.sails.matrixWorld.elements;return{foot:w.root.position.toArray(),base:y.x,neck:y.y,top:y.z,cap:y.w,hub:[C[12],C[13],C[14]],axis:[C[8],C[9],C[10]],sails:w.m.radius}}),rotors:s.map(w=>w.sails),stats:s.map(({m:w,triangles:y,calls:C})=>({id:w.id,triangles:y,calls:C})),update(w,y){let C=i.uWindSpeed.value/n.WIND.speed,p=i.uGroundScale.value;for(let M of s){let S=i.uHaze.value.x,E=n.ATMOSPHERE.hazeDensity;M.uHaze.value.set(Math.min(S,E)*M.haze+Math.max(0,S-E),i.uHaze.value.y);let z=M.m.rpm*2*Math.PI/60*M.set.speed*C;M.spin=e.isShot?z*y:(M.spin+z*w)%(2*Math.PI),M.sails.rotation.z=(M.m.bladeDeg+M.set.angle)*ga+M.spin;let I=4*ll/M.m.radius**2;M.uSag.value.x=-Math.sin(M.sails.rotation.z)*I,M.uSag.value.y=-Math.cos(M.sails.rotation.z)*I,M.cap.rotation.y=M.f.yaw+M.set.turn*ga,M.root.position.set(M.m.x,M.m.ground*p,M.m.z),M.uMill.value.copy(M.root.position)}},dispose(){o.remove(r),r.traverse(w=>w.geometry?.dispose());for(let w of s)for(let y in w.mats)w.mats[y].dispose();for(let w in d)for(let y of Object.values(d[w]))y.dispose();u.dispose()}}}var va=["thatch","brick","wood_tarred","wood_weathered"],ul={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function hl(e){let t={};for(let o of va)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var dl=`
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
}`,Ns=.5;function pl(e,t,o,n,a){let i={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:i,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(l.side=e.THREE.DoubleSide),r&&(l.alphaTest=.5),l.color.setScalar(Ns),l.name=`mill-${o}`;let s=o==="brick",d=(o==="thatch"||o==="plain"||s)&&t!=="sails";return l.onBeforeCompile=c=>{Object.assign(c.uniforms,a),e.addSharedUniforms(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${d}-${s}-${o.startsWith("wood")}-${r}`,l}var ln={};io(ln,{create:()=>Ml});var Mo=to(Ot()),J=(e=0,t=0,o=0)=>new Mo.Vector3(e,t,o),Ws=J(0,1,0),Et=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,i=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),i,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let d=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-d:d),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],i=J();for(let r=0;r<t.length;r++){i.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(i.y)>.95?J(1,0,0):J().crossVectors(i,Ws).normalize(),s=J().crossVectors(i,l).normalize();l.crossVectors(s,i);let d=[];for(let c=0;c<3;c++){let f=c/3*Math.PI*2,u=J().addScaledVector(l,Math.cos(f)).addScaledVector(s,Math.sin(f));d.push(this.vert(t[r],u.clone().multiplyScalar(o[r]),u,{...n,ref:Math.max(o[0],1e-4)}))}a.push(d)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let s=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][s]),this.tri(a[r][s],a[r+1][l],a[r+1][s])}}strip(t,o,n){let a=null;for(let i=0;i<t.length;i++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},l=n.fray?i/(t.length-1):0,s=[this.vert(t[i],J(-o[i],0,0),J(0,0,1),r,void 0,-1,l),this.vert(t[i],J(o[i],0,0),J(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,i,r){let l=[];for(let s=0;s<=n;s++){let d=r.low+(Math.PI/2-r.low)*s/n,c=[],f=s===n?1:o;for(let u=0;u<f;u++){let x=(u+s*.5)/o*Math.PI*2,[m,g]=a(x,d),v=J(t.x+Math.cos(x)*Math.cos(d)*m,t.y+Math.sin(d)*g,t.z+Math.sin(x)*Math.cos(d)*m),T=J(Math.cos(x)*Math.cos(d)/m,Math.max(0,Math.sin(d))/g,Math.sin(x)*Math.cos(d)/m).normalize();c.push(this.vert(v,J(),T,{...r,ref:1,color:i(v)},void 0,r.soft?1-s/n:0))}l.push(c)}for(let s=0;s<n;s++)for(let d=0;d<o;d++){let c=(d+1)%o,f=l[s+1];this.tri(l[s][d],f[d%f.length],l[s][c]),f.length>1&&this.tri(l[s][c],f[d],f[c])}}blade(t,o,n,a,i=ml){let r=t.length,l=null,s=J(),d=c=>a.fade?c<1-a.fade?Ya*c/(1-a.fade):Ya+(1-Ya)*(c-1+a.fade)/a.fade:0;for(let c=0;c<r;c++){let f=c/(r-1);s.copy(t[Math.min(c+1,r-1)]).sub(t[Math.max(c-1,0)]).normalize();let u=J().copy(n).addScaledVector(s,-n.dot(s)).normalize(),x=a.normal||J().crossVectors(u,s).normalize(),m=(a.flutter||0)*f*f,g={...a,ref:o};if(c===r-1){let v=this.vert(t[c],J(),x,g,m,0,1);this.tri(l[0],l[1],v)}else{let v=o*i(f),T=[this.vert(t[c],u.clone().multiplyScalar(-v),x,g,m,-1,d(f)),this.vert(t[c],u.clone().multiplyScalar(v),x,g,m,1,d(f))];l&&(this.tri(l[0],l[1],T[0]),this.tri(T[0],l[1],T[1])),l=T}}}leaf(t,o,n,a,i,r){let l=J().copy(t).addScaledVector(o,a*.42),s=J().copy(t).addScaledVector(o,a);s.y-=a*.12;let d=J().copy(n).addScaledVector(o,-n.dot(o)).normalize(),c=r.normal||J().crossVectors(d,o).normalize(),f={...r,ref:i},u=this.vert(t,J(),c,f,0),x=this.vert(l,d.clone().multiplyScalar(i),c,f,(r.flutter||0)*.5),m=this.vert(l,d.clone().multiplyScalar(-i),c,f,(r.flutter||0)*.5),g=this.vert(s,J(),c,f,r.flutter||0);this.tri(u,x,m),this.tri(m,x,g)}build(){let t=new Mo.BufferGeometry,o=(n,a,i)=>t.setAttribute(n,new Mo.Float32BufferAttribute(a,i));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Ya=.76;function ml(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var et=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Xa=[.27,.185,.128],ko=[.235,.175,.13],Xt=[.175,.1,.066],wa=[.225,.15,.1],Wo=[.21,.125,.085],gl=[.08,.155,.032],Za=[.105,.165,.04],Qa=[.2,.145,.062],Vo=[.08,.118,.03],co=[.2,.15,.056],Vt=[.27,.155,.078],Ja=[.125,.16,.06],en=[.3,.135,.055];var vl=[.085,.066,.046],Vs=[.056,.08,.024],uo=[.09,.158,.033],Os=[.2,.15,.04],_t=e=>Math.min(1,Math.max(0,e)),Oo=.55;function tn(e,t,o,n,a,i,r=0,l=1){let s=t()*Math.PI*2,d=t(),c=(d<.6?t.range(0,.18):d<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);d>=.85&&(a*=t.range(.5,.75));let f=a*l*(d<.6?t.range(.05,.08):d<.85?t.range(.07,.1):t.range(.035,.06)),u=d<.6?[.35,.9,1,.3]:[.35,1,.85,.35],x=u.map((m,g)=>{let v=g/(u.length-1);return o.clone().addScaledVector(n,a*v*(1-.3*c*v)).add(J(Math.cos(s)*a*c*.6*v*v,-a*c*.55*v*v,Math.sin(s)*a*c*.6*v*v))});e.strip(x,u.map(m=>f*m),{...i,soft:.8,fray:l===1,refWidth:f})}function qs(e,t,o,n,a,i){let r=t()*Math.PI*2,l=t.range(.3,1.9),s=t.range(.4,2.2),d=[0,.5,1].map(c=>J(o.x+Math.cos(r)*n*(.62*c+.1*c*c),o.y+n*.55*(l*c-s*c*c),o.z+Math.sin(r)*n*(.62*c+.1*c*c)));e.blade(d,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...i,soft:Oo})}function wl(e,t,{x:o=0,z:n=0,H:a=1.8,detail:i=0,plume:r=!0,broken:l=0,leafy:s=1,plumeSize:d=1,open:c,radius:f=[.0032,.0085],glow:u=1,droop:x=0,blur:m=0,tone:g=null,foot:v=null,upright:T=!1,plumeWide:D=1,plumeGlow:k=u}){let w=t(),y=T?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),C=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,M=C+t.gauss()*.9,S=g?_e(g,Xt,t()*(v?.2:.5)):_e(_e(Xa,ko,t()),Xt,Math.pow(t(),1.5)*.9),E=et(S,t.range(.68,1.12)),z=v&&et(v,t.range(.7,1.15)),I=v?G=>_e(z,E,_t((G.y/a-.45)/.5)):E,H=G=>J(o+a*(y*G*Math.cos(C)+p*G*G*Math.cos(M)),a*G*(1-.5*(y+p)**2),n+a*(y*G*Math.sin(C)+p*G*G*Math.sin(M))),R=[4,3,2][i],b=[J(o,-.35,n)];for(let G=1;G<=R;G++)b.push(H(G/R));let A=t.range(...f),L=b[b.length-1].clone(),B=H(1).sub(H(.92)).normalize();if(l){let G=H(l),P=t.range(-Math.PI,Math.PI),W=t.range(-.9,.35),q=J(Math.cos(P),W,Math.sin(P)).normalize(),U=a*(1-l)*.95;b.length=0,b.push(J(o,-.35,n),H(l*.5),G,G.clone().addScaledVector(q,U*.55),G.clone().addScaledVector(q,U).add(J(0,-U*.1,0))),L=b[b.length-1].clone(),B=q}let V=b.map((G,P)=>A*(1-.25*(P/(b.length-1))));e.strip(b,V,{color:I,thin:.45*u,phase:w,open:c,soft:Oo,blur:m});let F=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][i]*s);for(let G=0;G<F;G++){let P=.25+.68*(G+t())/Math.max(1,F);if(l&&P>l)break;qs(e,t,H(P),t.range(.18,.45)*(1.1-.35*P),A*t.range(.9,1.6),{color:et(_e(Xa,S,g?.9:.6),t.range(.65,1.1)),thin:.8*u,flutter:1,phase:w,open:c,blur:m})}r&&tn(e,t,L,B,t.range(.09,.22)*(a/1.8)*d,{color:et(_e(Wo,S,t.range(.2,.7)),t.range(.7,1)),thin:.5*k,flutter:.5,phase:w,open:c,blur:m},x,D)}var qo=.18;function on(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:i=.8,brokenChance:r=.06,leafy:l=1,plumeSize:s=1,vary:d=.16,open:c,radius:f,glow:u,droop:x,blur:m,tone:g,foot:v,upright:T,plumeWide:D,plumeGlow:k}){let w=new Et(qo,a);for(let y=0;y<t;y++){let C=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,M=a*(1+e.gauss()*d*.7-(e()<.2?e()*.25:0)),S=e()<r?e.range(.4,.82):0;wl(w,e,{x:Math.cos(C)*p,z:Math.sin(C)*p,H:Math.max(a*.45,Math.min(a*1.3,M)),detail:n,plume:e()<i,broken:S,leafy:l,plumeSize:s,open:c,radius:f,glow:u,droop:x,blur:m,tone:g,foot:v,upright:T,plumeWide:D,plumeGlow:k})}return w.build()}function Uo(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:i=.14,plumeChance:r=.8,plumeSize:l=1,leafy:s=1,tone:d=wa,glow:c=.7,uneven:f=1,radius:u=[.004,.0075],fill:x=3,blur:m=0}){let g=new Et(qo,n),v=_e(d,Wo,.5);for(let T=0;T<x;T++){let D=e()*Math.PI*2,k=Math.sqrt(e())*o,w=n*e.range(.6,1),y=e()*Math.PI*2,C=e.gauss()*i*1.5,p=et(_e(v,ko,e()*.3),.9+f*e.range(-.15,.15)),M=et(_e(p,Xt,.6),.6),S=[0,.5,1].map(E=>J(Math.cos(D)*k+Math.cos(y)*C*w*E,E?w*E:-.35,Math.sin(D)*k+Math.sin(y)*C*w*E));g.blade(S,e.range(.03,.055),J(Math.cos(y+1.57),0,Math.sin(y+1.57)),{color:E=>_e(M,p,_t(E.y/w)),thin:E=>.1+.5*c*_t(E.y/w)**2,flutter:.3,phase:e(),normal:J(Math.cos(D)*.5,.7,Math.sin(D)*.5).normalize(),soft:.8},()=>1)}for(let T=0;T<t;T++){let D=e()*Math.PI*2,k=Math.sqrt(e())*o,w=Math.cos(D)*k,y=Math.sin(D)*k,C=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*i+(e()<.12?e.range(1,3)*i:0),M=e()*Math.PI*2,S=Math.pow(e(),3)*e.range(-.6,1.2)*i,E=M+e.gauss()*1.2,z=B=>J(w+C*(p*B*Math.cos(M)+S*B*B*Math.cos(E)),C*B*(1-.4*B*(p+Math.abs(S))**2),y+C*(p*B*Math.sin(M)+S*B*B*Math.sin(E))),I=et(_e(d,e()<.25?Xt:ko,e()*(.3+.8*f)),1+f*e.range(-.2,.2)),H=et(_e(I,Xt,.6),.55),R=B=>_e(H,I,_t(B.y/C)),b=e(),A=e.range(...u);g.strip([J(w,-.35,y),z(.5),z(1)],[A,A*.85,A*.6],{color:R,thin:B=>.1+.4*c*_t(B.y/C)**2,phase:b,soft:Oo,blur:m});let L=Math.round(e.range(0,2.4)*s);for(let B=0;B<L;B++)qs(g,e,z(e.range(.4,.92)),e.range(.2,.45),A*e.range(1.1,2),{color:et(I,e.range(.7,1.05)),thin:.8*c,flutter:1,phase:b,blur:m});e()<r&&tn(g,e,z(1),z(1).sub(z(.85)).normalize(),e.range(.1,.22)*l,{color:et(_e(Wo,I,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*c,flutter:.6,phase:b,blur:m})}return g.build()}function So(e,{strands:t,spread:o,width:n,H:a=1.8,segs:i=3,vary:r=.2,fan:l=.13,tone:s=wa,glow:d=.7,uneven:c=1,foot:f=.8,tips:u=0,blur:x=0}){let m=new Et(qo,a),g=v=>v<.55?.65+v*.65:1-(v-.55)*1.5;for(let v=0;v<t;v++){let T=e()*Math.PI*2,D=Math.sqrt(e())*o,k=Math.cos(T)*D,w=Math.sin(T)*D,y=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),C=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),p=e()*Math.PI*2,M=B=>J(k+Math.cos(p)*C*y*B*(.5+.5*B),y*B,w+Math.sin(p)*C*y*B*(.5+.5*B)),S=[J(k,-.35,w)];for(let B=1;B<=i;B++)S.push(M(B/i));let E=et(_e(s,e()<.25?Xt:ko,e()*.7),1+c*e.range(-.15,.2)),z=et(_e(E,Xt,.5),f),I=B=>_e(z,E,_t(B.y/y)),H=B=>.12+d*Math.max(0,B.y/y)**2,R=e(),b=e()*Math.PI,A=J(Math.cos(b),0,Math.sin(b)),L=J(k/o,.7,w/o).normalize();m.blade(S,n*e.range(.45,1.3),A,{color:I,thin:H,flutter:.3,phase:R,normal:L,soft:.7,blur:x},g)}for(let v=0;v<u;v++){let T=e()*Math.PI*2,D=Math.sqrt(e())*o,k=a*e.range(.1,.2),w=J(Math.cos(T)*D,a*e.range(.78,1.04)-k*.4,Math.sin(T)*D);tn(m,e,w,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),k,{color:et(_e(s,Wo,.6),e.range(.75,1)),thin:.5*d,flutter:.5,phase:e(),blur:Math.max(x,.15)},.2)}return m.build()}function Us(e,{strands:t,spread:o,width:n,H:a=1.8,fan:i=.2,tone:r=wa,glow:l=.3,foot:s=.65,fade:d=.45}){let c=new Et(qo,a),f=_e(r,_e(Xt,ko,.75),.35),u=et(_e(f,Xt,.5),s),x=J(0,.8,.6);for(let m=0;m<t;m++){let g=e()*Math.PI*2,v=Math.sqrt(e())*o,T=Math.cos(g)*v,D=Math.sin(g)*v,k=a*e.range(.5,1.1),w=e.gauss()*i,y=E=>J(T+w*k*E,k*E,D),C=e.range(.88,1.12),p=E=>et(_e(u,f,_t(E.y/a)),C),M=E=>.12+l*_t(E.y/a)**2,S=e.gauss()*.35;c.blade([J(T,-.35,D),y(.4),y(.8),y(1)],n*e.range(.6,1.4),J(Math.cos(S),0,Math.sin(S)),{color:p,thin:M,flutter:.3,phase:e(),normal:x,blur:.3,fade:d},()=>1)}return c.build()}function an(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:i=.75,size:r=1}){let l=new Et(qo,n);for(let s=0;s<t;s++){let d=e()*Math.PI*2,c=Math.sqrt(e())*o,f=J(Math.cos(d)*c,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(d)*c),u=e.range(.09,.2)*r,x=u*e.range(.22,.38),m=e()*Math.PI*2,g=e.range(.25,1.3),v=J(Math.cos(m)*Math.sin(g),Math.cos(g),Math.sin(m)*Math.sin(g)),T=[0,.5,1].map(k=>f.clone().addScaledVector(v,u*k).add(J(0,-u*.25*g*k*k,0))),D=et(_e(Wo,e()<.5?wa:ko,e.range(.1,.8)),e.range(.5,1.3));l.strip(T,[x*.6,x,x*.45],{color:D,thin:.5*i,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:x})}return l.build()}function Ko(e,{blades:t,spread:o,H:n,halfWidth:a,segs:i=2,flex:r=.05,dry:l=.15,arch:s=.6,glow:d=.45,blur:c=0}){let f=new Et(r,n);for(let u=0;u<t;u++){let x=e()*Math.PI*2,m=Math.sqrt(e())*o,g=x+e.gauss()*.7,v=n*e.range(.45,1.05),T=v*s*e.range(.15,1.1),D=[];for(let y=0;y<=i;y++){let C=y/i;D.push(J(Math.cos(x)*m+Math.cos(g)*T*C*C,v*(C*1.12-.12*C*C-T/v*.22*C*C)-(y===0?.06:0),Math.sin(x)*m+Math.sin(g)*T*C*C))}let k=e()<l?_e(Qa,Za,e()*.7):_e(gl,Za,e()*.7),w=J(-Math.sin(g),e.range(-.3,.3),Math.cos(g)).applyAxisAngle(Ws,e.gauss()*.6);f.blade(D,a*e.range(.7,1.25),w,{color:et(k,e.range(.75,1.2)),thin:d,flutter:.35,phase:e()*.35,soft:Oo,blur:c})}return f.build()}function nn(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:i=.07,comb:r=.6,tall:l=.1,sides:s=6,flex:d=.09,tipGlow:c=1,floor:f=1,dry:u=0,blur:x=0,rim:m=0,green:g=1}){let v=new Et(d,i+n),T=[uo[0]*.85,uo[1]*.85*g,uo[2]*.85],D=et(T,f),k=[e()*6.283,e()*6.283],w=y=>[t*(1+.16*Math.sin(2*y+k[0])+.1*Math.sin(3*y+k[1])),i];v.dome(J(),s,1,w,()=>D,{low:-.5,thin:0,phase:0,open:-1,soft:m});for(let y=0;y<o;y++){let C=e()*Math.PI*2,p=Math.sqrt(e())*t,M=J(Math.cos(C)*p,i*.5*(1-(p/t)**2),Math.sin(C)*p),S=e()<l,E=n*(S?e.range(1.2,1.9):e.range(.5,1.15)),z=e.gauss()*1.2,I=S?e.range(.1,.4):r*e.range(.5,1.3),H=[0,.5,1].map(A=>J(M.x+Math.cos(z)*E*I*A,M.y+E*(A-.45*I*A*A),M.z+Math.sin(z)*E*I*A)),R=e()<u?et(_e(Qa,uo,e.range(.4,.75)),.85):et(T,e.range(.7,1.3)*(S?1.06:1)),b=_e(R,Os,e.range(.2,.6)*c);v.blade(H,a*e.range(.7,1.3),J(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:A=>_e(R,b,_t((A.y-M.y)/(E*.8))**2),thin:S?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:x})}return v.build()}function Ks(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:i,sides:r=6,dry:l=.08,flex:s=.12}){let d=o+a*.7,c=new Et(s,d),f=m=>-(.3+.7*_t(m.y/d)),u=[e()*6.283,e()*6.283],x=m=>[t*(1+.22*Math.sin(2*m+u[0])+.14*Math.sin(3*m+u[1])),o];c.dome(J(),r,2,x,()=>et(uo,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:f,soft:.8});for(let m=0;m<n;m++){let g=e()*Math.PI*2,v=Math.sqrt(e()),T=J(Math.cos(g)*v*t*.9,o*.7*(1-v*v),Math.sin(g)*v*t*.9),D=g+e.gauss()*.9,k=a*e.range(.4,1.25),w=.25+.75*v*e(),y=[0,.5,1].map(M=>J(T.x+Math.cos(D)*k*w*M,T.y+k*(M-.5*w*M*M),T.z+Math.sin(D)*k*w*M)),C=et(e()<l?et(_e(Qa,uo,e.range(.3,.7)),.8):_e(uo,Za,e()*.3),e.range(.6,1.3)),p=_e(C,Os,e.range(.2,.6));c.blade(y,i*e.range(.7,1.4),J(-Math.sin(D),e.range(-.3,.3),Math.cos(D)),{color:M=>_e(C,p,_t((M.y-T.y)/(k*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:f,soft:.5})}return c.build()}var yl={scrub:{core:Vo,blade:[Vo,_e(Vo,co,.6)],dry:_e(co,Vt,.5)},murky:{core:_e(Vo,Vt,.3),blade:[_e(Vo,Vt,.25),_e(co,Vt,.45)],dry:_e(co,Vt,.6)},withered:{core:et(Vt,.55),blade:[_e(co,Vt,.6),Vt],dry:Xa}},xl=.35;function jo(e,{R:t,H:o,blades:n,sides:a,rings:i,halfWidth:r,segs:l,bladeLength:s,dry:d=.06,flex:c=.05,upright:f=0,tones:u="scrub",glow:x=.5}){let m=yl[u],g=new Et(c,o+s*(.6+.4*f)),v=[e()*6.283,e()*6.283],T=k=>[t*(1+.16*Math.sin(2*k+v[0])+.1*Math.sin(3*k+v[1])),o];g.dome(J(),a,i,T,k=>et(m.core,(.5+.3*Math.max(0,k.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let D=.75*(1-.7*f);for(let k=0;k<n;k++){let w=e()*Math.PI*2,y=Math.asin(Math.pow(e(),.8)),C=J(Math.cos(w)*Math.cos(y),Math.sin(y)+xl,Math.sin(w)*Math.cos(y)).normalize(),p=J(Math.cos(w)*Math.cos(y)*t*.9,Math.sin(y)*o*.8,Math.sin(w)*Math.cos(y)*t*.9),M=w+e.gauss()*.8,S=s*e.range(.45,1.2),E=e.range(.35,.95)+.5*f,z=[];for(let H=0;H<=l;H++){let R=H/l;z.push(J(p.x+Math.cos(M)*S*D*R,p.y+S*(E*R-.55*(1-.7*f)*R*R),p.z+Math.sin(M)*S*D*R))}let I=e()<d?_e(m.dry,m.blade[1],e()*.6):_e(m.blade[0],m.blade[1],e());g.blade(z,r*e.range(.7,1.3),J(-Math.sin(M),e.range(-.3,.3),Math.cos(M)),{color:et(I,e.range(.92,1.08)),thin:H=>.2+x*Math.max(0,H.y/g.height),flutter:.35,phase:e()*.3,normal:C,soft:Oo})}return g.build()}function js(e,{H:t,R:o,body:n,stems:a,leaves:i,whips:r,leafSize:l=.12,detail:s=0,tree:d=!1,brown:c=0}){let f=new Et(.08,t),u=[],x=(b,A,L,B)=>u.push({p:b,d:A,size:L,young:B}),m=b=>{let A=Math.min(1,Math.hypot(b.x,b.z)/o),L=Math.min(1,Math.max(0,b.y/(t*n)));return Math.min(1,.6+.3*L*L+.1*A+(b.y>t*n?.35:0))},g=[];for(let b=0;b<7;b++)g.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let v=b=>{let A=0,L=0,B=0;for(let[V,F,G]of g){let P=Math.exp(5*(Math.cos(b-V)-1));A+=F*P,L+=G*P,B+=P}return[A/B,L/B]},T=[0,1,2,3].map(()=>e()*6.283),D=b=>.5+.28*Math.sin(b.x*4.4/o+T[0])*Math.sin(b.y*6/t+T[1])+.22*Math.sin(b.z*7/o+T[2]+b.y*1.9);function k(b,A,L,B,V,F,G=.13){let P=V===0?5:V===1?3:2,W=[b.clone()],q=A.clone(),U=b.clone();for(let te=0;te<P;te++)q.add(J(e.gauss()*G,F*e.range(.4,1.2),e.gauss()*G)).normalize(),U.addScaledVector(q,L/P),W.push(U.clone());let X=W.map((te,oe)=>B*(1-.72*(oe/P))),ae={color:et(vl,e.range(.8,1.2)),thin:0,phase:.1,open:m};return V===0&&s===0?f.tube(W,X,ae):f.strip(W,X,ae),W}let w=(b,A)=>{let L=Math.min(.9999,A)*(b.length-1),B=Math.floor(L);return b[B].clone().lerp(b[B+1],L-B)},y=(b,A)=>{let L=Math.min(b.length-2,Math.floor(A*(b.length-1)));return b[L+1].clone().sub(b[L]).normalize()},C=(b,A,L,B,V)=>{for(let F=0;F<A;F++){let G=L+(1-L)*e(),P=y(b,G).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();x(w(b,G),P,B*e.range(.65,1.3),V)}},p=[];if(d){let b=k(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let A=0;A<a;A++){let L=.22+.76*((A+e()*.6)/a),B=A*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,L*1.05)))*(1+.4*Math.cos(B-2.6));p.push(k(w(b,L),J(Math.cos(B),.75,Math.sin(B)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let b=0;b<a;b++){let A=b/a*6.283+e.gauss()*.4,L=e.range(.15,.85),[B,V]=v(A),F=J(Math.cos(A)*Math.sin(L),Math.cos(L),Math.sin(A)*Math.sin(L)),G=Math.min(t*n*V/Math.max(.35,Math.cos(L)),o*B/Math.max(.2,Math.sin(L)))*e.range(.85,1.05);p.push(k(J(Math.cos(A)*.2,-.2,Math.sin(A)*.2),F,G,e.range(.018,.034),0,.05))}let M=[];for(let b of p){let A=d?5:s===0?6:3;for(let L=0;L<A;L++){let B=.3+.7*((L+e())/A),V=e()*6.283,F=y(b,B).add(J(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),G=k(w(b,B),F,(d?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);M.push(G)}}let S=[];for(let b=0;b<r;b++){let A=e()*6.283,[L,B]=v(A),V=Math.sqrt(e()),F=J(Math.cos(A)*V*o*L*.9,t*n*B*Math.sqrt(1-.8*V*V)*.8,Math.sin(A)*V*o*L*.9),G=(t-F.y)*(1-.45*V*V)*(.35+.65*B)*(.15+.85*Math.pow(e(),1.5)),P=.15+.45*V,W=k(F,J(Math.cos(A)*P+e.gauss()*.22,1,Math.sin(A)*P+e.gauss()*.22).normalize(),Math.max(.3,G),.007,1,.05,.3);S.push(W);let q=e.int(1,3);for(let U=0;U<q;U++){let X=k(w(W,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),G*e.range(.22,.5),.004,2,.12,.3);S.push(X),e()<.5&&S.push(k(w(X,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),G*e.range(.1,.25),.003,2,.12,.3))}}let E=Math.round(i*(d?0:s===0?.5:.2)),z=Math.round(i*(d?.4:.1));for(let b=0;b<z/5;b++)C(e.pick(M),5,d?.4:.25,l,!1);if(S.length)for(let b=0;b<E;b++){let A=w(e.pick(S),Math.min(.99,.2+.8*Math.sqrt(e())));x(A.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(d)for(let b=0;b<i*.6;b++){let A=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));x(J(A.x*o*.95,t*.64+A.y*t*.34,A.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let I=d?J(0,t*.52,0):J(0,.1,0),H=i-u.length;for(let b=0;b<H&&!d;b++){let A=e()*6.283,[L,B]=v(A),V=Math.asin(Math.pow(e(),.8)),F=.78+.3*e()+.05*e.gauss(),G=t*n*B,P=J(I.x+Math.cos(A)*Math.cos(V)*o*L*F,I.y+Math.sin(V)*G*F,I.z+Math.sin(A)*Math.cos(V)*o*L*F);x(P,J(Math.cos(A)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(A)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!d){let b=A=>{let[L,B]=v(A),V=s===0?e.range(.76,.9):e.range(.62,.72);return[o*L*V,t*n*B*V]};f.dome(I,s===0?14:10,s===0?5:3,b,()=>et(_e(Vs,co,c*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:A=>m(A)*.85})}let R=f.index.length;for(let b=u.length-1;b>0;b--){let A=Math.floor(e()*(b+1));[u[b],u[A]]=[u[A],u[b]]}for(let b of u){let A=m(b.p),B=J((b.p.x-I.x)/o,(b.p.y-I.y)/(t*n*(d?.4:1)),(b.p.z-I.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(d?.4:.2)).normalize(),V=D(b.p);f.leaf(b.p,b.d,J(e.gauss(),e.gauss(),e.gauss()),b.size,b.size*e.range(.26,.42),{normal:B,color:et(_e(Vs,co,d?.3+.3*V:Math.min(1,c+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:d?.6:.04+.22*Math.min(1,Math.max(0,(b.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:A})}return{geometry:f.build(),branchIndexCount:R}}var sn=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function $s(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),i=r(!0);return{material:a,sprite:i,uniforms:o,clumpUniforms:n};function r(l){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=l?"plant clumps":"plants",l&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=d=>{e.addSharedUniforms(d),Object.assign(d.uniforms,o),l&&Object.assign(d.uniforms,n);let c=(x,m,g)=>{if(!x.includes(m))throw new Error(`plant material: shader part not found: ${m}`);return x.replace(m,g)},f=d.vertexShader;f=c(f,"#include <common>",`#include <common>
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
  }`),f=c(f,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),d.vertexShader=f;let u=d.fragmentShader;u=c(u,"#include <common>",`#include <common>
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
}`),u=c(u,"#include <normal_fragment_begin>",`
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
  vec3 nonPerturbedNormal = normal;`),u=c(u,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),u=c(u,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),d.fragmentShader=u},s.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",s}}var At=128;function rn(e,t,o,n=0){let a=t.attributes.position,i=t.attributes.aSide,r=t.index.array,l=a.count,s=new Int32Array(l);for(let g=0;g<l;g++)s[g]=g;let d=g=>{for(;s[g]!==g;)s[g]=s[s[g]],g=s[g];return g};for(let g=0;g<r.length;g+=3){let v=d(r[g]);s[d(r[g+1])]=v,s[d(r[g+2])]=v}let c=new Float32Array(i.array),f=new Float32Array(a.array),u=new Uint8Array(l);for(let g=0;g<l;g++)Math.abs(c[g*3])+Math.abs(c[g*3+1])+Math.abs(c[g*3+2])>1e-9&&(u[d(g)]=1);let x=new Uint8Array(l);for(let g=n;g<r.length;g++)x[r[g]]=1;for(let g=0;g<l;g++)if(x[g])if(u[d(g)])for(let v=0;v<3;v++)f[g*3+v]+=(o-1)*c[g*3+v],c[g*3+v]*=o;else n||(f[g*3]*=o,f[g*3+2]*=o);let m=Ao(e,t);return m.setAttribute("position",new e.BufferAttribute(f,3)),m.setAttribute("aSide",new e.BufferAttribute(c,3)),m.computeBoundingSphere(),m.computeBoundingBox(),m}function Ys(e,t,o,n,a,i){let r=[],l=[Array.from(e)];for(;l.length;){let s=l.pop(),d=1/0,c=-1/0,f=1/0,u=-1/0;for(let v of s)d=Math.min(d,t[v]),c=Math.max(c,t[v]),f=Math.min(f,o[v]),u=Math.max(u,o[v]);let x=(f+u)/2,m=(c-d)/a(x),g=(u-f)/i(x);if(s.length>1&&(s.length>1.5*n(x)||m>1||g>1)){let v=m>=g?t:o;s.sort((D,k)=>v[D]-v[k]||D-k);let T=s.length>>1;l.push(s.slice(0,T),s.slice(T))}else r.push(s)}return r}function Xs(e,t,o,n){let{xs:a,ys:i,zs:r,sizes:l}=t,s=o.length,d=0,c=0,f=0,u=0,x=0;for(let L of o)d+=a[L]/s,c+=r[L]/s,f+=i[L]/s,u+=l[L*2]/s,x+=l[L*2+1]/s;let m=Math.hypot(d-e.x,c-e.z)||1,g=(d-e.x)/m,v=(c-e.z)/m,T=-v,D=g,k=1/0,w=-1/0,y=1/0,C=-1/0,p=0,M=0,S=0,E=0;for(let L of o){let B=(a[L]-d)*T+(r[L]-c)*D,V=(a[L]-e.x)*g+(r[L]-e.z)*v;k=Math.min(k,B),w=Math.max(w,B),y=Math.min(y,V),C=Math.max(C,V),p+=B*B,M+=B*(i[L]-f),S+=(V-m)*(V-m),E+=(V-m)*(i[L]-f)}let z=(L,B)=>Math.max(-B,Math.min(B,L)),I=z(M/(p+.3*s),.4),H=z(E/(S+.3*s),.4),R=f-H*(m-y),b=Math.atan2(e.y-R,y),A=(n.max.y-Math.min(0,n.min.y))*x;return{n:s,x:e.x+g*y,y:R,z:e.z+v*y,fx:g,fz:v,ax:T,az:D,front:y,spread:w-k,deep:C-y,sx:u,sy:x,pitch:b,lieAcross:I,rise:A+(C-y)*Math.max(0,Math.sin(b)+H)}}function Zs(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,i=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${sn("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),d=null,c=null,f=0,u=new o.Matrix4,x=new o.Color;function m(v){if(d&&v<=f)return!1;for(let D of[d,c])D&&D.dispose();f=Math.max(8,Math.ceil(v/8)*8);let T={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};d=new o.WebGLArrayRenderTarget(At,At,f,{...T,type:o.HalfFloatType}),c=new o.WebGLArrayRenderTarget(At,At,f,{...T,type:o.UnsignedByteType});for(let D of[d,c])D.texture.wrapS=o.RepeatWrapping,D.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=d.texture,t.tClumpB.value=c.texture,!0}function g(v,T,D,k,w,y,C,p){d.texture.generateMipmaps=c.texture.generateMipmaps=p;let{xs:M,ys:S,zs:E,matrices:z,data:I}=D,H=k.length,R=Ao(o,T);R.setDrawRange(0,Math.min(T.index.count,C));let b=new o.InstancedMesh(R,s,H),A=new Float32Array(H*4),L=new Float32Array(H*3),B=0,V=w.pitch,F=[w.fx*Math.cos(V),-Math.sin(V),w.fz*Math.cos(V)],G=[w.fx*Math.sin(V),Math.cos(V),w.fz*Math.sin(V)],P=T.attributes.position.array,W=y*w.front,q=0,U=1/0,X=-1/0,ae=0;k.forEach((me,Me)=>{u.fromArray(z,me*16),u.elements[12]=M[me]-w.x,u.elements[13]=S[me]-w.y,u.elements[14]=E[me]-w.z,b.setMatrixAt(Me,u),A.set(I.subarray(me*4,me*4+4),Me*4),B+=I[me*4+1]/H;let Se=a(M[me],E[me]),Ve=(a(M[me]+.4,E[me])-a(M[me]-.4,E[me]))/.8,$e=(a(M[me],E[me]+.4)-a(M[me],E[me]-.4))/.8;L.set([Se-w.y-Ve*(M[me]-w.x)-$e*(E[me]-w.z),Ve,$e],Me*3);let Le=u.elements;for(let Be=0;Be<P.length;Be+=3){let de=Le[0]*P[Be]+Le[4]*P[Be+1]+Le[8]*P[Be+2]+Le[12],ie=Le[2]*P[Be]+Le[6]*P[Be+1]+Le[10]*P[Be+2]+Le[14],Ee=de*w.ax+ie*w.az,Ke=Le[1]*P[Be]+Le[5]*P[Be+1]+Le[9]*P[Be+2]+Le[13]-w.lieAcross*Ee,Xe=de*G[0]+Ke*G[1]+ie*G[2];q=Math.max(q,Math.abs(Ee)),U=Math.min(U,Xe),X=Math.max(X,Xe),ae=Math.max(ae,Math.hypot(de,Ke,ie))}}),q+=W+.02,U-=W*.5+.01,X+=W+.02,R.setAttribute("iPlant",new o.InstancedBufferAttribute(A,4)),R.setAttribute("iGround",new o.InstancedBufferAttribute(L,3)),b.frustumCulled=!1,i.add(b);let te=ae+10;r.left=-q,r.right=q,r.bottom=U,r.top=X,r.near=.01,r.far=2*te,r.position.set(-F[0]*te,-F[1]*te,-F[2]*te),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-F[0],-F[1],-F[2]),l.uBakeWidth.value=W,l.uBakeTone.value=B,l.uBakeLie.value.set(w.ax,w.az,w.lieAcross);let oe=n.getRenderTarget(),ke=n.getClearAlpha();n.getClearColor(x),n.setClearColor(0,0);for(let me of[0,1])l.uBakeMode.value=me,n.setRenderTarget(me?c:d,v),n.clear(),n.render(i,r);n.setRenderTarget(oe),n.setClearColor(x,ke),i.remove(b);for(let me of Object.keys(R.attributes))me!=="iPlant"&&me!=="iGround"&&R.deleteAttribute(me);R.setIndex(null),R.dispose(),b.dispose();let Ne=Math.cos(V);return{w:2*q,h:(X-U)/Ne,y0:U/Ne}}return{reserve:m,bake:g,read(v){let T=new Uint8Array(At*At*4),D=n.getRenderTarget();n.setRenderTarget(c,v),n.readRenderTargetPixels(c,0,0,At,At,T);let k=new Uint16Array(At*At*4);return n.setRenderTarget(d,v),n.readRenderTargetPixels(d,0,0,At,At,k),n.setRenderTarget(D),{aux:T,color:k}},get layers(){return f},dispose(){for(let v of[d,c])v&&v.dispose();d=c=null,f=0,s.dispose()}}}function Qs(e){let o=[],n=[],a=[],i=[],r=[],l=[],s=[],d=[];for(let u=0;u<3;u++){let x=u/2;for(let m of[-1,1])o.push(m*.5,x,0),n.push(0,0,1),a.push(1,1,1),i.push(m*.5,0,0),r.push(x,0,0,0),l.push(0,-.5,1),s.push(m,0,0);if(u){let m=(u-1)*2;d.push(m,m+1,m+2,m+2,m+1,m+3)}}let c=new e.BufferGeometry,f=(u,x,m)=>c.setAttribute(u,new e.Float32BufferAttribute(x,m));return f("position",o,3),f("normal",n,3),f("color",a,3),f("aSide",i,3),f("aBend",r,4),f("aMisc",l,3),f("aSoft",s,3),c.setIndex(d),c.computeBoundingSphere(),c.computeBoundingBox(),c}var Rt=Math.PI/180,St=1.8,bl=4.5,kl=3e3;async function Ml(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:i,MILLS:r,CAMERA:l}=n,{noise2:s,millLandDistance:d,shoreWobble:c,pathMask:f}=e.ground,u=e.groundHeight,{material:x,sprite:m,uniforms:g,clumpUniforms:v}=$s(e);e.applyHaze(x),e.applyHaze(m);let T=new t.Group;T.name="vegetation";let D=[],k=[],w={leftMass:0,bedPlumes:0},y=(h,N,O)=>{let ne=Math.min(1,Math.max(0,(O-h)/(N-h)));return ne*ne*(3-2*ne)},C=(h,N)=>Math.atan2(-h,-N)/Rt,p=(h,N,O=7)=>r.every(ne=>Math.hypot(h-ne.x,N-ne.z)>O),M=new t.Matrix4,S=new t.Quaternion,E=new t.Quaternion,z=new t.Euler,I=new t.Vector3,H=new t.Vector3,R=[];function b(h,N,O,{density:ne,layer:ge=e.LAYERS.BOTH,rnd:Y,keepOrder:ce=!1,over:he=St,leaves:fe=null,share:De=null}){if(!O.length)return;if(!ce)for(let ee=O.length-1;ee>0;ee--){let le=Math.floor(Y()*(ee+1));[O[ee],O[le]]=[O[le],O[ee]]}let Fe=new Float32Array(O.length*16),se=new Float32Array(O.length*4),pe=new Float32Array(O.length),K=new Float32Array(O.length),Z=new Float32Array(O.length),we=new Float32Array(O.length*2);O.forEach((ee,le)=>{z.set(ee.tz||0,0,-(ee.tx||0)),S.setFromEuler(z),E.setFromAxisAngle(t.Object3D.DEFAULT_UP,ee.yaw),S.multiply(E),M.compose(I.set(ee.x,ee.y??u(ee.x,ee.z),ee.z),S,H.set(ee.s,ee.s*(ee.sy||1),ee.s)),M.toArray(Fe,le*16),pe[le]=I.x,K[le]=I.y,Z[le]=I.z,we[le*2]=H.x,we[le*2+1]=H.y,se[le*4]=Y(),se[le*4+1]=ee.c??Y.range(-1,1),se[le*4+2]=ee.g??Y.range(-.4,.4),se[le*4+3]=ee.open??1}),N.boundingSphere||N.computeBoundingSphere(),N.boundingBox||N.computeBoundingBox(),R.push({name:h,geometry:N,inst:{n:O.length,matrices:Fe,data:se,xs:pe,ys:K,zs:Z,sizes:we},density:ne,layer:ge,over:he,leaves:fe,share:De,id:R.length})}let A=new Set(["iPlant","iClump","iLie"]),L=[];function B(h,N,O,ne,ge,Y,ce,he=null){let{matrices:fe,data:De,xs:Fe,ys:se,zs:pe,sizes:K}=ne,Z=N.boundingSphere,we=N.index.count/3/ce.over,ee=(Pe,ve,ye)=>(Math.hypot(Z.center.x,Z.center.z)+Z.radius)*Math.max(K[Pe*2],K[Pe*2+1]*.35*ve)*(1+ye)+.3,le=(Pe,ve)=>{let ye=ge[Pe],[je,We]=na(e.eye,Fe[ye],pe[ye]),ft=ee(ye,1,.3),ct=ft<We?Math.asin(ft/We):Math.PI;ve[0]=je-ct,ve[1]=je+ct,ve[2]=We-ft},He=Pe=>{let ve=Ao(t,N),ye=new t.InstancedMesh(ve,O,Pe.length),je=new Float32Array(Pe.length*4);Pe.forEach((We,ft)=>{ye.setMatrixAt(ft,M.fromArray(fe,We*16)),je.set(De.subarray(We*4,We*4+4),ft*4)}),ve.setAttribute("iPlant",new t.InstancedBufferAttribute(je,4));for(let[We,ft,ct]of he||[]){let pt=new Float32Array(Pe.length*ct);Pe.forEach((Q,re)=>pt.set(ft.subarray(Q*ct,Q*ct+ct),re*ct)),ve.setAttribute(We,new t.InstancedBufferAttribute(pt,ct))}return ye.name=h,ye.layers.set(Y),ye.computeBoundingSphere(),ye.userData.ranks=Pe,T.add(ye),L.push(ye),ye},Ae=(Pe,ve)=>{Pe.bound=(ye,je,We)=>{let ft=1/0,ct=-1/0;for(let pt of ve){let Q=(Z.center.y+Z.radius)*K[pt*2+1]*ye;ft=Math.min(ft,se[pt]-Z.radius*K[pt*2+1]),ct=Math.max(ct,Math.max(se[pt],0)*We+Q*(1+je))}Pe.block=Aa(e.eye,pt=>{for(let Q of ve)pt(Fe[Q],pe[Q],ee(Q,ye,je))},ft-.3,ct+.3)},k.push(Pe)},Ce=Ea(ge.length,le,we,kl).map(Pe=>Pe.map(ve=>ge[ve])),Ze=Ce.map(He);if(Ce.length===1)Ae(e.culler.add(Ze[0],null),Ce[0]);else{let Pe=He(ge);e.culler.addSet(Pe,Ze.map(ve=>({mesh:ve,block:null}))).forEach((ve,ye)=>Ae(ve,Ce[ye])),Ze.unshift(Pe)}return D.push({...ce,name:h,meshes:Ze}),Ze}let V=(h,N,O)=>{let ne=Array.from({length:N},()=>[]);for(let ge of h)ne[Math.floor(O()*N)].push(ge);return ne};function F(h,N,O=.1,ne=.05){return h.tx=(s(h.x*.55+3,h.z*.55+40)-.5)*2*O+N.gauss()*ne,h.tz=(s(h.x*.55+71,h.z*.55+9)-.5)*2*O+N.gauss()*ne,h}let G=(h,N)=>i.dike.xWater+c(h,N)*.35;function P(h,N){let O=G(h,N)-h,ne=s(h*.33+12,N*.21+5),ge=s(h*.9+60,N*.75+33),Y=(y(.4,.7,s(h*.3+31,N*.5+77))*2.1+.35*ge+.9*s(h*1.7+19,N*.9+4)-.3)*y(-24,-42,N)-.3*y(-34,-20,N),ce=y(-12,-17,N),he=-.35-Y+ce*((s(N*.35+5,3.3)-.5)*.9+(s(N*1.1+1,7.7)-.5)*.5-1.2*y(.55,.8,s(N*.23+3,9.5))),fe=1.25+(ne-.5)*1+(ge-.5)*.6,De=.3+.7*y(.2,.45,ge),Fe=1-y(he-.2,he+.5,O),se=y(he-.35,he+.2,O)*(1-.8*y(fe*.4,fe+.5,O))*(1-y(fe+.6,fe+1.8,O))*De*(1-.75*Fe*y(.4,.62,s(h*1.2+13,N*1.1+8))),pe=Math.hypot(h-l.position[0],N-l.position[2]),K=O-fe,Z=2.2+6.8*(1-y(18,26,pe)),we=.6+.6*s(h*.17+40,N*.13+8)+.4*(ne-.5),ee=1+(1-y(13,21,pe))*Math.exp(-Math.max(0,K)/1.5),le=25*Math.exp(-Math.max(0,K)/1.9)*ee*y(0,.8,K)*(1-y(Z-1.2,Z,K))*we*(1-y(30,37,C(h,N)))*(.85+.15*y(34,27,C(h,N))),He=ce*(1-y(he-1.3,he-.1,O)**2)*y(he-1.5,he-1.2,O)*y(.35,.7,s(h*.8+3,N*.45+91));return{d:O,D:pe,out:K,dense:se,loose:le,stray:He,over:Fe,land:he}}let W=(h,N)=>(1.3+.4*s(h*.4+7,N*.3+21)+.3*s(h*1.5+41,N*1.2+2)**2)*(.88+.24*s(h*2.1+3,N*.9+57))*(.74+.32*s(N*.3+3,5.5)+.2*s(N*.08+11,2.5))*(1-.5*y(-50,-120,N));function q(){let h=e.rng("reed-belt"),N=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],O={};for(let K of N){let Z=[],we=[],ee=[],Ae=(K.z1-K.z0)*11.8,Ce=Math.max(K.dense,K.loose*30),Ze=Math.round(Ae*Ce*St);for(let Pe=0;Pe<Ze;Pe++){let ve=h.range(-13,-1.2),ye=h.range(K.z0,K.z1),je=h()*Ce,We=P(ve,ye),ft=.85*Math.max(0,-u(ve,ye)),ct=1-.16*y(-22,-12,ye);if(je<K.dense*We.dense){let pt=(Math.min(2,ct*W(ve,ye))*(1-.3*y(.2,1.2,-We.d)-.15*y(-.3,1.2,We.out))+ft)/2.1,Q=s(ve*1.3+90,ye*.9+14),re=h()<.1?h.range(1.08,1.2):1,be=(2.05+ft+1.5*y(12,18,We.D))/2.4,ue=F({x:ve,z:ye,s:Math.min(be,pt*h.range(.8,1.1)*re),yaw:h()*6.283,thin:We.out>-.45,open:.5+.2*y(-.6,.6,We.out),c:h.gauss()*.25+(Q-.5)*.9+1.2,g:h.range(.1,.6)},h,.1,.06);ue.tx+=We.over*h.range(.05,.4),Z.push(ue)}else if(je<K.dense*We.dense+K.loose*We.loose/bl){let pt=Math.min(2.2,2.6-.052*We.D)+.5*(1-y(.8,2.5,We.out))*y(18,26,We.D);if(pt<.9)continue;let Q=h()<.25?h.int(1,2):h.int(3,8),re=h.range(.15,.6),be=1-.6*h()**1.3;for(let ue=0;ue<Q;ue++){let Re=h()*6.283,st=re*Math.sqrt(h()),mt=pt*Math.max(.33,Math.min(1.08,be*h.range(.6,1.12)))+ft,zt=F({x:ve+Math.cos(Re)*st,z:ye+Math.sin(Re)*st,s:mt/1.9,yaw:h()*6.283,open:.6,c:h.gauss()*.3-.6,g:h.range(.4,.9)},h,.04,.07);h()<.2&&(zt.tx+=h.range(.2,.35)*(h()<.5?-1:1),zt.tz+=h.range(-.15,.15)),we.push(zt)}}else je<K.dense*.4*We.stray&&ee.push(F({x:ve,z:ye,s:h.range(.5,.9),yaw:h()*6.283,open:.6,c:h.gauss()*.3-.5,g:h.range(0,.5)},h,.1,.1))}O[K.name]={tufts:Z,loose:we,strays:ee}}let ne=K=>on(h,K),ge={density:"reed",rnd:h},Y={...ge,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...Y,share:()=>1-.25*Math.min(1,w.bedPlumes)},fe=O.near.tufts.filter(K=>!K.thin),De=O.near.tufts.filter(K=>K.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((K,Z,we)=>b(`reed bed near ${Z}`,Uo(h,{...ce,fill:7,...K}),fe.filter((ee,le)=>le%we.length===Z),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((K,Z,we)=>b(`reed bed edge ${Z}`,Uo(h,{...ce,fill:3,...K}),De.filter((ee,le)=>le%we.length===Z),Y)),b("reed bed near mirror",ne({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),O.near.tufts.map(K=>({...K})),{...ge,layer:e.LAYERS.REFLECTION_ONLY});let Fe={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:en,blur:.5,upright:!0},se=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(O.near.loose.concat(O.side.loose),se.length,h).forEach((K,Z)=>b(`reed stalk ${Z}`,ne({...Fe,...se[Z]}),K,ge)),b("reed stray",ne({...Fe,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),O.near.strays.concat(O.mid.strays,O.far.strays),Y);let pe=K=>K.z<-60;V(O.mid.tufts.filter(K=>!pe(K)),2,h).forEach((K,Z)=>b(`reed bed mid ${Z}`,Uo(h,{reeds:6,spread:.4,vary:.2+.06*Z,fan:.08+.05*Z,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),K,ge)),b("reed loose mid",ne({...Fe,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),O.mid.loose,ge),b("reed mass far",So(h,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),O.far.tufts.concat(O.far.loose,O.mid.tufts.filter(pe)),ge),b("reed tuft side",ne({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),O.side.tufts,ge),U(O.near.tufts,O.mid.tufts.filter(K=>!pe(K)))}function U(h,N){let O=e.rng("reed-bed-plumes"),ne=()=>w.bedPlumes,ge=(se,pe)=>O.gauss()*.2+(s(se*1.3+90,pe*.9+14)-.5)*.9,Y=se=>({x:se.x+O.gauss()*.12,z:se.z+O.gauss()*.12,s:se.s*(.78+.24*s(se.z*.8+31,6.6)),yaw:O()*6.283,tx:se.tx,tz:se.tz,c:ge(se.x,se.z)+1.05,g:O.range(.1,.6),open:se.open}),ce=se=>P(se.x,se.z).over<.4,he={density:"reed",rnd:O,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:ne};V(h.filter(ce).map(Y),2,O).forEach((se,pe)=>b(`reed bed plumes ${pe}`,an(O,{tufts:20,spread:.4,size:1.2,from:.25}),se,he)),b("reed bed plumes mid",an(O,{tufts:9,spread:.45,size:1.4,from:.3}),N.filter(ce).map(Y),he);let fe=[],De=[],Fe=Math.round(2520*1.5);for(let se=0;se<Fe;se++){let pe=O.range(-70,-11),K=G(i.dike.xWater,pe)+O.range(-.9,2.1),Z=u(K,pe);if(Z<-.1)continue;let we=P(K,pe),ee=we.land-we.d;ee>.5&&ee<1.7&&O()<.25*y(.62,.75,s(K*1.1+51,pe*.7+17))?fe.push(F({x:K,z:pe,y:Z,s:O.range(.35,.6),yaw:O()*6.283,c:ge(K,pe)+.8,g:O.range(.1,.6),open:.6},O,.12,.1)):ee>-.9&&ee<.4&&O()<y(.45,.6,s(pe*.45+29,3.1))*(.4+.6*y(.3,.6,s(K*1.4+7,pe*1.2+29)))&&De.push({x:K,z:pe,y:Z,s:O.range(1.5,2.9),sy:O.range(.8,1.15),yaw:O()*6.283,c:O.gauss()*.3-1,g:O.range(0,.5),open:.4})}b("reed clumps in grass",Uo(O,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,he),b("grass among reeds",Ko(O,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),De,{...he,density:"grass"})}function X(){let h=e.rng("mill-land"),N=l.position,O=i.millShore.map(Q=>[...Q]);O[0]=[-11.5,-760],O[O.length-1]=[-150,-6];let ne=[],ge=[],Y=[],ce=[],he=[],fe=[],De=[],Fe=[],se=(Q,re)=>{let be=C(Q,re);return y(43,48,be)*(1-y(61,64,be))},pe=(Q,re)=>{let be=C(Q,re);return y(53,55.5,be)*(1-y(60,61.5,be))},K=(Q,re,be)=>{let ue=C(Q,re),Re=y(17,19,ue)*(1-y(42,46,ue))*y(-106,-92,re);return .13+.045*Math.max(0,be-2)+4*(1-Re)},Z=(Q,re)=>1-y(31,36,C(Q,re)),we=(Q,re,be)=>{let ue=C(Q,re),Re=Math.hypot(Q-N[0],re-N[2]);return ue<30.7||ue>33.8||Re>170?!0:u(Q,re)+be<N[1]-.0128*Re-.3},ee=(Q,re,be,ue)=>{let Re=Math.hypot(Q-N[0],re-N[2]);we(Q,re,.8*be)&&(Re<95?ne:ge).push({x:Q,z:re,s:be,sy:h.range(.7,1.35),yaw:h()*6.283,c:.4+h.gauss()*.4,g:h.range(-.4,.8),open:.8,...ue})};for(let Q=0;Q+1<O.length;Q++){let[re,be]=O[Q],[ue,Re]=O[Q+1],st=Math.hypot(ue-re,Re-be),mt=-(Re-be)/st,zt=(ue-re)/st,Ft=Math.round(st*34*St);for(let Jt=0;Jt<Ft;Jt++){let Yo=h(),Co=h.range(-7,7),ut=re+(ue-re)*Yo+mt*Co,ht=be+(Re-be)*Yo+zt*Co,Sa=Math.hypot(ut-N[0],ht-N[2]);if(h()>Math.min(1,(42/Sa)**1.5))continue;let eo=d(ut,ht);if(eo<-.5||!p(ut,ht,6.5))continue;let mo=s(ut*.13+80,ht*.13+14),so=s(ut*.5+8,ht*.5+54),ro=y(-31,-37,ut)*y(-55,-40,ht),Xo=se(ut,ht),ur=y(.55,.72,s(ut*.21+5,ht*.21+61)+.1*ro+.4*ro*Xo);if(K(ut,ht,eo)<.5){h()<.05?De.push(F({x:ut,z:ht,s:h.range(.12,.45),yaw:h()*6.283,open:.7,c:-1.2},h,.1,.1)):eo<1.5&&h()<.7*(.3+so)&&fe.push({x:ut,z:ht,s:h.range(.4,.9)*(.5+mo),sy:h.range(.6,1.4)*(1-.4*y(.5,1.5,eo)),yaw:h()*6.283,c:-.5+1*Z(ut,ht)+h.gauss()*.3,g:h.range(-.5,.1),open:.7});continue}let pn=s(ut*.3+50,ht*.3+7),mn=1+6*mo+4*ro;if(h()<(.6+.4*Xo)*ur*(1-y(mn,mn+2+3*so,eo))*(.25+.75*y(.4,1,eo))){let fr=pe(ut,ht)*ro,gn=(.2+.3*so+.3*mo+.2*ro+.15*ro*Xo+.16*fr*y(0,2,eo))*h.range(.6,1.15);if(!we(ut,ht,2*gn))continue;(Sa<95?Y:ce).push(F({x:ut,z:ht,s:gn,yaw:h()*6.283,c:h.gauss()*.2+(pn-.5)*.6-.7-.5*Xo+.1*Z(ut,ht),g:h.range(-.3,.2)-.6*(1-Z(ut,ht)),open:.8},h,.14,.09));continue}let hr=y(-.5,1.4,eo),dr=(.45+1.5*mo*mo+.5*so*mo+.35*ro)*(.55+.45*hr)*(1+.5*y(90,300,Sa));h()<.55+.6*so&&ee(ut,ht,dr,{g:(so-.65)*1.2+h.gauss()*.15+.8*Z(ut,ht),c:(pn-.5)*2+(so-.5)*.8+1.5+.4*Z(ut,ht)+h.gauss()*.2})}}for(let Q=0;Q<3e3*St;Q++){let re=h.range(16,46)*Rt,be=44*Math.pow(2.6,h()),ue=-Math.sin(re)*be,Re=-Math.cos(re)*be,st=d(ue,Re),mt=K(ue,Re,st);if(st<.1||mt>.85||!p(ue,Re,6.5))continue;let zt=s(ue*.22+41,Re*.16+8),Ft=s(ue*.7+8,Re*.5+54);h()>.45+Ft||he.push({x:ue,z:Re,s:h.range(.8,1.5),sy:Math.min(2.4,mt/.17*(.35+.9*Ft)),yaw:h()*6.283,c:(zt-.5)*1.2+(Ft-.5)*.5+h.gauss()*.1+1.1+.8*Z(ue,Re),g:(zt-.5)*.8,open:.8})}r.forEach((Q,re)=>{let be=Math.round((re===0?90:60)*St);for(let ue=0;ue<be;ue++){let Re=h()*6.283,st=h.range(5.4,9.5),mt=s(Math.cos(Re)*2.2+20+re*9,Math.sin(Re)*2.2+20);ee(Q.x+Math.cos(Re)*st,Q.z+Math.sin(Re)*st,(.35+.5*mt*mt)*(re===0?.6:1.1),{c:(mt-.5)*1.2-.4+h.gauss()*.2,g:h.range(-.4,.2)})}});let le=Math.round(1500*St);for(let Q=0;Q<le;Q++){let re=h.range(2,100)*Rt,be=34*Math.pow(500/34,Math.pow(h(),1.15)),ue=-Math.sin(re)*be,Re=-Math.cos(re)*be;if(d(ue,Re)<5||!p(ue,Re))continue;let st=s(ue*.055+2,Re*.055+90);h()>.15+1.1*y(.3,.65,st)||ee(ue,Re,Math.min(K(ue,Re,12)*1.6,.5+.9*st)*h.range(.7,1.3)*(1+.5*y(90,300,be)),{g:h.range(.4,1),c:(s(ue*.12+33,Re*.12)-.5)*1+.8+h.gauss()*.2})}let He=Math.round(3e3*St);for(let Q=0;Q<He;Q++){let re=h.range(11,58)*Rt,be=80*Math.pow(3.3,Math.pow(h(),1.25)),ue=-Math.sin(re)*be,Re=-Math.cos(re)*be;if(d(ue,Re)<3||!p(ue,Re,9))continue;let st=s(ue*.045+12,Re*.045+40),mt=s(ue*.16+2,Re*.16+81),zt=104+44*(st-.5)+16*(mt-.5);if(h()>y(zt-9,zt+12,be)*(.2+.9*y(.25,.6,.6*mt+.4*s(ue*.09+5,Re*.09+70))))continue;let Ft=y(.2,.8,s(ue*.09+12,Re*.05+40)),Jt=(.12+.34*Ft*(.4+st)+.3*mt)*h.range(.6,1.2);we(ue,Re,2*Jt)&&Fe.push(F({x:ue,z:Re,s:Jt,yaw:h()*6.283,c:(mt-.5)*.9+(st-.5)*.9+h.gauss()*.12+.75+.35*y(130,210,be)-.6*y(36,46,re/Rt),g:h.range(.2,.9)-.9*y(.7,1,Ft),open:.8},h,.1,.06))}let Ae=[],Ce=Math.round(3400*St);for(let Q=0;Q<Ce;Q++){let re=h.range(38,78),be=38+34*Math.sqrt(h()),ue=-Math.sin(re*Rt)*be,Re=-Math.cos(re*Rt)*be,st=d(ue,Re);if(st>3.4||st<-6.5)continue;let mt=s(ue*.28+14,Re*.28+66),zt=y(38,41,re)*(1-y(72,78,re))*y(-6.5+2.5*mt,-3.5+2*mt,st)*(1-.6*y(1.5,3.4,st));if(h()>zt)continue;let Ft=y(44.5,46.5,re)*(1-y(53.5,55.5,re)),Jt=s(ue*1.1+3,Re*1.1+47),Yo=(1.5+.55*y(42,47,re))*(.94+.24*mt)*(.84+.34*Jt)*(1-.32*Ft)*h.range(.85,1.08),Co=Math.max(u(ue,Re),-.1);Ae.push(F({x:ue,z:Re,y:Co,s:(Yo-Co)/2,yaw:h()*6.283,c:h.gauss()*.3+(mt-.5)*.8+(Jt-.5)*.7-.2+.3*y(47,41,re)+.7*y(51,56,re)-.4*Ft,g:h.range(-.5,.1),open:.45},h,.1,.06))}let Ze=e.rng("left-reed-mass"),Pe=Ae.map(Q=>{let re=C(Q.x,Q.z),be=1-.38*y(.4,.7,s(Q.x*.17+90,Q.z*.17+12))-.16*s(Q.x*.6+7,Q.z*.6+33),ue=s(Q.x*.28+14,Q.z*.28+66),Re=s(Q.x*1.1+3,Q.z*1.1+47),st=y(44.5,46.5,re)*(1-y(53.5,55.5,re));return{x:Q.x,z:Q.z,y:Q.y,s:Q.s*be*1.1,yaw:re*Rt,tx:Q.tx,tz:Q.tz,c:Ze.gauss()*.06+(ue-.5)*1.1+(Re-.5)*.7-.3+.3*y(47,41,re)+.7*y(51,56,re)-.8*st,g:Ze.range(.2,.5),open:.45}}),ve={density:"grass",rnd:h},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},je=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(ne,3,h).forEach((Q,re)=>b(`bank growth ${re}`,jo(h,{...ye,...je[re],sides:7,rings:2,segs:2}),Q,ve));let We=he.map(Q=>h()<Z(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>b(`yard turf ${Q}`,jo(h,{...ye,tones:Q,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((be,ue)=>We[ue]===(re===1)),ve)),b("bank growth far",jo(h,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ge,ve);let ft=fe.map(Q=>h()<Z(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>b(`yard fringe ${Q}`,jo(h,{...ye,tones:Q,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((be,ue)=>ft[ue]===(re===1)),ve));let ct={density:"reed",rnd:h},pt={segs:2,tone:Vt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Q,re)=>b(`bank reed ${re}`,So(h,{...pt,glow:.18,...Q}),Y.filter((be,ue)=>ue%2===re),ct)),b("bank reed stems",on(h,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),De,ct),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Q,re)=>b(`reed stand left ${re}`,So(h,{segs:2,tone:Ja,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Q}),Ae.filter((be,ue)=>ue%2===re),{...ct,share:()=>1-w.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Q,re)=>b(`reed mass left ${re}`,Us(Ze,{tone:Ja,glow:.3,foot:.5,...Q}),Pe.filter((be,ue)=>ue%2===re),{density:"reed",rnd:Ze,share:()=>w.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Q,re)=>b(`reed field ${re}`,So(h,{...pt,tone:en,glow:.05,uneven:.1,foot:1,...Q}),Fe.filter((be,ue)=>ue%2===re),{...ct,layer:e.LAYERS.MAIN_ONLY})),b("bank reed far",So(h,{...pt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,ct)}function ae(){let h=e.rng("dike-grass"),N={density:"grass",rnd:h,layer:e.LAYERS.MAIN_ONLY},O=[],ne=[],ge=[],Y=[],ce=(ee,le)=>.5*ee-.85*le-.6,he=(ee,le)=>1-y(-2.2,0,ee+.7-(s(le*.3+14,2.7)-.5)*1.2-(s(le*1.1+5,8.1)-.5)*.5),fe=ee=>y(-19,-13,ee),De=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Fe=(ee,le,He,Ae,Ce)=>{let Ze=Math.round((le-ee)*12.2*He*St);for(let Pe=0;Pe<Ze;Pe++){let ve=h.range(-3.9,8.3),ye=h.range(ee,le),je=u(ve,ye);if(je<(ve<0?-.24:.02))continue;let We=f(ve,ye);if(We>.12&&!(We<.55&&h()<.25))continue;let ft=s(ve*.8+17,ye*.45+70),ct=Math.max(1-y(-2.9,-1.3,ve),y(5,7.4,ve)*.85),pt=he(ve,ye),Q=ve>-.3&&ve<2.7,re=y(-1.6,-.2,ve)*(1-y(3.4,4.6,ve)),be={x:ve,z:ye,y:je+.01-.04*Math.min(1,4*Math.max(We,f(ve-.45,ye),f(ve+.45,ye))),yaw:De+(s(ve*.5+9,ye*.3+41)-.5)*2.4+h.gauss()*.8,c:ce(re,pt)+.2-.3*fe(ye),g:.3*re+.1-.6*fe(ye),open:.6+.4*re};be.tx=Math.atan((u(ve-.2,ye)-u(ve+.2,ye))/.4),be.tz=Math.atan((u(ve,ye-.2)-u(ve,ye+.2))/.4);let ue=(.75+.5*ft+ct*.4)*(Q||We>.12?.6:1)*h.range(.8,1.2);be.s=Ae?ue*1.15:ue,be.sy=1-.55*y(5.4,7,ve),Ce.push(be)}};Fe(-34,-9.5,4.6,!1,O),Fe(-160,-34,2.3,!0,ge),Fe(-9.5,14,1.6,!0,Y);let se=Math.round(50.5*12.2*7.5*St);for(let ee=0;ee<se;ee++){let le=h.range(-3.9,8.3),He=h.range(-60,-9.5),Ae=u(le,He);if(Ae<(le<0?-.1:.05)||Math.max(f(le,He),f(le-.15,He),f(le+.15,He))>.1)continue;let Ce=le>-.3&&le<2.7,Ze=y(.25,.7,s(le*.9+44,He*.6+3))*(.4+.6*y(.3,.6,s(le*2.6+7,He*1.9+60)));if(h()>(Ce?.3:.15+.85*Ze)*y(-62,-30,He))continue;let Pe=Math.max(1-y(-2.9,-1.3,le),y(5,7.4,le)*.85),ve=he(le,He),ye=y(-1.6,-.2,le)*(1-y(3.4,4.6,le)),je=h()<.3;ne.push({x:le,z:He,y:Ae-.01,s:(.55+1*h()**2.2)*(Ce?.55:.8+.45*Pe)*(1+.5*y(-30,-60,He))*(je?.7:1),sy:h.range(.7,1.3)*(1-.4*y(5.4,7,le))*(je?1.5:1),yaw:h()*6.283,c:ce(ye,ve)+(je?-.7+h.gauss()*.3:1.35+h.gauss()*.8)-.3*fe(He),g:h.range(.2,.8)-.8*fe(He),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((ee,le,He)=>b(`turf ${le}`,nn(h,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...ee}),O.filter((Ae,Ce)=>Ce%He.length===le),N)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((ee,le,He)=>b(`tussock ${le}`,Ks(h,ee),ne.filter((Ae,Ce)=>Ce%He.length===le),N));let pe=[],K=Math.round(85*2.6*7*St);for(let ee=0;ee<K;ee++){let le=h.range(-95,-10),He=G(i.dike.xWater,le)+h.range(-.9,1.7),Ae=u(He,le);if(Ae<-.12)continue;let Ce=s(He*.7+23,le*.38+51);h()>y(.3,.65,Ce)*(1-y(.9,1.7,He-G(He,le)))||pe.push({x:He,z:le,y:Ae,s:h.range(.9,1.8)*(.6+.8*Ce),sy:h.range(.7,1.2),yaw:h()*6.283,c:h.gauss()*.4-.7,g:h.range(0,.6),open:.5})}b("verge tufts",Ko(h,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,N),b("turf mid",nn(h,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ge,N),b("grass side",Ko(h,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),Y,N);let Z=[],we=Math.round(1500*St);for(let ee=0;ee<we;ee++){let le=18*Math.pow(23.333333333333332,Math.pow(h(),1.2)),He=h.range(-75,-1.5)*Rt,Ae=h()<.3,Ce=-Math.cos(He)*le,Ze=Ae?i.ditchRight.xFar+h.range(-.3,1.2):-Math.sin(He)*le,Pe=u(Ze,Ce);if(Ze<16||Pe<.02)continue;let ve=s(Ze*.05+9,Ce*.05+3);Z.push({x:Ze,z:Ce,y:Pe,s:(Ae?.8:.4+.6*ve)*h.range(.7,1.3),yaw:h()*6.283,c:h.gauss()*.4,open:.7})}b("field grass",Ko(h,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Z,N)}function te(){let h=e.rng("shrubs"),N=(K,Z)=>{let we=l.yawDeg*Rt+Math.atan((1376-K)/2023);return{x:-Math.sin(we)*Z,z:-Math.cos(we)*Z}},O=(K,Z,we,ee=1)=>({...N(K,Z),s:we,sy:ee,yaw:h()*6.283,c:h.range(.6,1.4),g:h.range(-.4,.2),open:.9}),ne=[O(385,51.5,1.12),O(470,53.5,.95),O(590,51.5,.98),O(655,53,.72),O(8,57,1),O(530,52,.85),O(430,50.5,.8,1.1),O(560,50.5,.78),O(626,50.5,.8,1.1),O(-50,56,.95),O(500,50.5,.72),O(352,52.5,.7),O(410,54.5,.98),O(545,55,.92),O(-160,56,1),O(605,54.5,.85),O(450,50.6,.6,.8),O(610,50,.5,.8),O(480,50.4,.6,.8),O(345,52,.5,.8)],ge=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(K=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...K})),Y={density:"shrub",rnd:h,keepOrder:!0,over:1.2};ge.forEach((K,Z)=>b(`shrub ${Z}`,K.geometry,ne.filter((we,ee)=>ee%4===Z),{...Y,leaves:K}));let ce=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});b("small tree",ce.geometry,[O(832,109,1),O(812,113,.7)].map(K=>({...K,c:1.1,g:.8})),{...Y,leaves:ce,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(K=>({...O(...K),c:h.range(1.1,1.7),g:h.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(K=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...K})).forEach((K,Z)=>b(`thicket ${Z}`,K.geometry,he.filter((we,ee)=>ee%2===Z),{...Y,leaves:K}));let De=[],Fe=(K,Z,we)=>De.push({x:K,z:Z,s:we,sy:h.range(.6,1.1),yaw:h()*6.283,c:h.range(-.1,1.1),g:h.range(.2,.9),open:.85});r.forEach((K,Z)=>{if(Z!==0)for(let we=0;we<8;we++){let ee=h.range(-.4,Math.PI+.6),le=h.range(7,14);Fe(K.x+Math.cos(ee)*le,K.z+Math.sin(ee)*le,(.3+.55*h()**1.5)*(1+Z*.15))}});for(let K=0;K<46;K++){let Z=-118*Math.pow(6,h()),we=-30.5-24*h()**1.7;p(we,Z,9)&&Fe(we,Z,(.22+.85*h()**2.2)*(1-Z/1100))}for(let K of[1110,1190,1300,1330,1445,1500]){let Z=N(K+h.range(-15,15),h.range(118,170));Fe(Z.x,Z.z,h.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(K=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...K})).forEach((K,Z)=>b(`bush ${Z}`,K.geometry,De.filter((we,ee)=>ee%3===Z),{...Y,leaves:K}));function pe(K){let Z=js(h,{...K,leaves:Math.round(K.leaves*1.6)});return Z.leafIndexCount=Z.geometry.index.count-Z.branchIndexCount,Z.over=1.6,Z}}q(),X(),ae(),te(),o.add(T);let oe=e.quality,ke={reed:1,grass:oe.plants?.grass??1,shrub:oe.plants?.shrub??1},Ne=(h,N=1)=>{let O=.45+.55*oe.vegetation,ne=Math.min(1,Math.min(1.6,ke.shrub)/h.over*O)*N;return h.branchIndexCount+Math.floor(h.leafIndexCount*ne/6)*6},me=h=>{let N=ke[h.density];return h.leaves?Math.min(h.total,Math.ceil(h.total/h.over*Math.min(1,N*1.6)*(N>1?N:1))):Math.min(h.total,Math.round(h.total/h.over*N*oe.vegetation*(h.share?h.share():1)))},Me=h=>({on:!!h?.on,reed:[...h?.reed||[40,70]],grass:[...h?.grass||[25,50]],shrub:[...h?.shrub||[40,120]],mirror:h?.mirror||1,clump:h?.clump||5}),Se=Me(e.quality.lod),Ve=Zs(e,v),$e=Qs(t),Le={x:e.eye.x,y:l.position[1],z:e.eye.z},Be=3,de=8,ie=(h,N)=>{let O=Math.imul(N+1,2654435761)^Math.imul(h+7,40503);return O=Math.imul(O^O>>>15,2246822507),O^=O>>>13,(O>>>0)/4294967296},Ee=()=>{let h=2*Math.tan(e.camera.fov*Rt/2)/Math.max(1,e.size.height);return Math.max(2/1965,h*.9)};function Ke(h,N){if(h.density!=="grass")return!1;if(h.tight||(h.tight=new Int8Array(h.inst.n)),!h.tight[N]){let{xs:O,zs:ne,sizes:ge}=h.inst,Y=h.geometry.boundingBox,ce=2*Math.max(Y.max.x,-Y.min.x)*ge[N*2]+.2,he=!1;for(let fe=-1;fe<=1&&!he;fe+=.25)he=f(O[N]+fe*ce,ne[N])>.1||Xe(O[N]+fe*ce,ne[N]);h.tight[N]=he?1:-1}return h.tight[N]>0}let Xe=(h,N)=>h>i.path.xCenter&&u(h,N)<.03;function it(h,N){let{xs:O,zs:ne,n:ge}=h.inst,[Y,ce]=Se.on?Se[h.density]:[1/0,1/0],he=[],fe=[],De=[];for(let K=0;K<ge;K++){let Z=Math.hypot(O[K]-Le.x,ne[K]-Le.z)*N*(h.leaves?1:.85+.3*ie(h.id,K));(Z<Y||Z<ce&&Ke(h,K)?he:Z<ce?fe:De).push(K)}let Fe=h.geometry.index.count/3,se=(K,Z)=>K.concat(Z).sort((we,ee)=>we-ee),pe=K=>K.length*Fe/h.over;return De.length&&pe(De)<3e3&&!h.leaves&&([fe,De]=[se(fe,De),[]]),fe.length&&pe(fe)<600&&([he,fe]=[se(he,fe),[]]),{whole:he,fewer:fe,clumps:De,far:N}}let j=(h,N)=>h.whole.length===N.whole.length&&h.fewer.length===N.fewer.length;function _(h){if(h.model)return h.model;let N=h.geometry.attributes.aMisc,O=h.geometry.attributes.aBend,ne=0,ge=0;for(let se=0;se<N.count;se++)N.getZ(se)<0&&ne++,ge=Math.max(ge,O.getX(se));let{xs:Y,zs:ce,n:he}=h.inst,fe=new Float32Array(he),De=new Float32Array(he);for(let se=0;se<he;se++){let[pe,K]=na(e.eye,Y[se],ce[se]);fe[se]=pe*K,De[se]=K}let Fe=0;for(let se=0;se<he;se++)Fe+=h.geometry.boundingBox.max.y*h.inst.sizes[se*2+1]/he;return h.model={flex:N.getX(0),turf:ne>N.count/2,top:Math.max(.2,ge),tall:Fe,across:fe,depth:De}}function $(h,N,O){if(h.front>170)return[N,O];let ne=Math.atan(N/2/h.front)/Rt,ge=C(h.x-Le.x,h.z-Le.z);if(ge+ne<30.7||ge-ne>33.8)return[N,O];let Y=Math.max(30.7-ge,ge-33.8),ce=2*h.front*Math.tan(Y*Rt);return ce>.4*N?[ce,O]:[N,Math.min(O,Math.max(.15,Le.y-.0128*h.front-.3-h.y))]}let Te=(h,N)=>Math.max(f(h,N),f(h-.3,N),f(h+.3,N))>.1;function qe(h,N){let O=Y=>{let ce=0;for(;ce<N/2&&f(h.x+Y*(ce+.1)*h.ax,h.z+Y*(ce+.1)*h.az)<.1&&!Xe(h.x+Y*(ce+.1)*h.ax,h.z+Y*(ce+.1)*h.az);)ce+=.1;return Math.min(ce,N/2)},[ne,ge]=[O(-1),O(1)];return ne+ge>N-.01?[N,0]:[Math.max(.1,ne+ge),(ge-ne)/2]}let ze=0;function ot(){let h=new Set(L);for(let Y of L){T.remove(Y);let ce=Y.geometry;for(let he of Object.keys(ce.attributes))A.has(he)||ce.deleteAttribute(he);ce.setIndex(null),ce.dispose(),Y.dispose()}e.culler.drop(h),L.length=0,k.length=0,D.length=0;let N=Se.on?1/Se.mirror:1,O=[],ne=[];for(let Y of R){let ce={density:Y.density,total:Y.inst.n,over:Y.over,leaves:Y.leaves,share:Y.share},he;if(Y.layer===e.LAYERS.BOTH){let fe=it(Y,1),De=N===1?fe:it(Y,N);he=j(fe,De)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,De]]}else he=[[Y.layer,it(Y,Y.layer===e.LAYERS.REFLECTION_ONLY?N:1)]];Y.pictures=null;for(let[fe,De]of he){if(De.whole.length&&B(Y.name,Y.geometry,x,Y.inst,Uint32Array.from(De.whole),fe,ce),De.fewer.length){Y.wide||(Y.wide=Y.leaves?rn(t,Y.geometry,1.5,Y.leaves.branchIndexCount):rn(t,Y.geometry,2));let Fe=Y.leaves?De.fewer:De.fewer.filter(se=>se%2===0);Fe.length&&B(`${Y.name} (fewer)`,Y.wide,x,Y.inst,Uint32Array.from(Fe),fe,{...ce,leafShare:.5})}if(De.clumps.length){let Fe=_(Y),se=Se[Y.density][1],pe=[[],[]],K=me(ce),Z=De.clumps.filter(Ae=>Ae<K);for(let Ae of Z)Te(Y.inst.xs[Ae],Y.inst.zs[Ae])||pe[Y.inst.xs[Ae]<i.path.xCenter?0:1].push(Ae);let we=Y.leaves?Z.map(Ae=>[Ae]):pe.flatMap(Ae=>Ae.length?Ys(Ae,Fe.across,Fe.depth,Ce=>Se.clump*Math.min(6,Math.max(1,Ce*De.far/se)),Ce=>Math.max(1,.05*Ce),Ce=>Math.max(.8,Math.min(.15*Ce,.7*Fe.tall/(Le.y/Ce+.05)))):[]);if(!we.length)continue;let ee=we.map(Ae=>Xs(Le,Y.inst,Ae,Y.geometry.boundingBox)),le=Ae=>{let Ce={kind:Y,group:we[Ae],place:ee[Ae],layer:ne.length};return ne.push(Ce),Ce},He;if(Y.leaves&&Y.inst.n<=de)Y.pictures||(Y.pictures=[]),He=we.map((Ae,Ce)=>Y.pictures[Ae[0]]||(Y.pictures[Ae[0]]=le(Ce)));else{let Ae=ee.map(Ce=>Ce.front/Ce.sy);if(!Y.pictures){let Ce=we.map((je,We)=>We).sort((je,We)=>Ae[je]-Ae[We]),Ze=we.map(je=>je.length).sort((je,We)=>je-We)[we.length>>1],Pe=Ce.filter(je=>we[je].length===Ze),ve=Pe.length>=Be?Pe:Ce,ye=new Set(Array.from({length:Be},(je,We)=>ve[Math.floor((We+.5)/Be*ve.length)]));Y.pictures=[...ye].map(je=>Object.assign(le(je),{away:Ae[je]}))}He=Ae.map(Ce=>Y.pictures.reduce((Ze,Pe)=>Math.abs(Math.log(Pe.away/Ce))<Math.abs(Math.log(Ze.away/Ce))?Pe:Ze))}O.push({kind:Y,layer:fe,groups:we,places:ee,pick:He})}}}if(ne.length){Ve.reserve(ne.length),ze=Ee();let Y=ne[ne.length-1];for(let ce of ne)Object.assign(ce,Ve.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,ze,ce.kind.leaves?Ne(ce.kind.leaves):1/0,ce===Y))}let ge=new Map;for(let{kind:Y,layer:ce,groups:he,places:fe,pick:De}of O){let Fe=_(Y);ge.has(ce)||ge.set(ce,[]);let{data:se}=Y.inst;he.forEach((pe,K)=>{let Z=fe[K],we=De[K],ee=we.place,[le,He]=$(Z,Math.max(.05,Z.spread+(we.w-ee.spread)*(Z.sx/ee.sx)),we.h*(Z.rise/ee.rise)),[Ae,Ce]=Y.leaves?[le,0]:qe(Z,le),Ze=[0,0,0];for(let ve of pe)for(let ye=0;ye<3;ye++)Ze[ye]+=se[ve*4+1+ye]/pe.length;let Pe=Z.n/ee.n*(Ae/le);ge.get(ce).push({front:Z.front,x:Z.x+Ce*Z.ax,y:Z.y+Ce*Z.lieAcross+we.y0*(He/we.h),z:Z.z+Ce*Z.az,w:Ae,h:He,plant:[ie(Y.id+2e3,pe[0]),Ze[0],Ze[1],Ze[2]],clump:[we.layer,(Pe<.75?Pe:Math.max(1,Math.round(Pe)))*(Y.leaves||ie(Y.id+3e3,pe[0])<.5?1:-1),Fe.flex,(Fe.turf?-1:1)*Fe.top],lie:Z.lieAcross})})}for(let[Y,ce]of ge){ce.sort((se,pe)=>se.front-pe.front);let he=ce.length,fe={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},De=new Float32Array(he*4),Fe=new Float32Array(he*4);ce.forEach((se,pe)=>{M.compose(I.set(se.x,se.y,se.z),S.identity(),H.set(se.w,se.h,se.w)),M.toArray(fe.matrices,pe*16),fe.data.set(se.plant,pe*4),fe.xs[pe]=se.x,fe.ys[pe]=se.y,fe.zs[pe]=se.z,fe.sizes[pe*2]=se.w,fe.sizes[pe*2+1]=se.h,De.set(se.clump,pe*4),Fe[pe*4]=se.lie}),B("clumps",$e,m,fe,Uint32Array.from(fe.xs.keys()),Y,{clumps:!0,total:he,over:1,leaves:null},[["iClump",De,4],["iLie",Fe,4]])}}ot();let vt=(h,N)=>{let O=0,ne=h.length;for(;O<ne;){let ge=O+ne>>1;h[ge]<N?O=ge+1:ne=ge}return O};function nt(){for(let h of D){let N=h.clumps?h.total:me(h),O=h.leaves?Ne(h.leaves,h.leafShare):null;h.count=N;for(let ne of h.meshes)ne.count=vt(ne.userData.ranks,N),O!==null&&ne.geometry.setDrawRange(0,O),ne.userData.on=ne.count>0,ne.visible=ne.userData.on}}let yt=0,Tt=()=>Se.on&&(yt=performance.now()),Ge=h=>a.define({tab:"Foliage",step:.01,...h});Ge({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:St,value:1,onChange:h=>(ke.reed=h,nt(),Tt())}),Ge({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:St,value:ke.grass,onChange:h=>(ke.grass=h,nt(),Tt())}),Ge({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:ke.shrub,onChange:h=>(ke.shrub=h,nt(),Tt())}),Ge({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:h=>g.uVegHeight.value=h}),Ge({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:h=>g.uVegVariation.value=h}),Ge({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:h=>g.uVegThrough.value=h}),Ge({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:h=>g.uVegBend.value=h}),Ge({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:h=>(w.leftMass=h,nt(),Tt())}),Ge({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:h=>(w.bedPlumes=h,nt(),Tt())}),Ge({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:h=>g.uVegClump.value=h}),(h=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...h}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:oe.vegetation,onChange:h=>e.leveling()||(oe.vegetation=h,nt(),Tt())});let Wt=(h,N,O,ne,ge)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${h}`,label:N,value:O(Se),...ge,onChange:Y=>{e.leveling()||(ne(Se,Y),yt=performance.now())}}),po={unit:"m",min:5,max:400,step:5},dn=[["lod","Simpler plants with distance",h=>h.on,(h,N)=>h.on=!!N,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",h=>h.reed[0],(h,N)=>h.reed[0]=N,po],["lodReedClump","Reeds: clumps as flat pictures beyond",h=>h.reed[1],(h,N)=>h.reed[1]=N,po],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",h=>h.grass[0],(h,N)=>h.grass[0]=N,po],["lodGrassClump","Grass: clumps as flat pictures beyond",h=>h.grass[1],(h,N)=>h.grass[1]=N,po],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",h=>h.shrub[0],(h,N)=>h.shrub[0]=N,po],["lodBushClump","Bushes: flat pictures beyond",h=>h.shrub[1],(h,N)=>h.shrub[1]=N,po],["lodMirror","In the mirror image: at this share of those distances",h=>h.mirror,(h,N)=>h.mirror=N,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",h=>h.clump,(h,N)=>h.clump=N,{min:2,max:12,step:1}]];for(let h of dn)Wt(...h);nt();let ka="";function Ma(){let h=Math.max(1,g.uVegHeight.value),N=.3*g.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),O=Math.max(1,e.uniforms.uGroundScale.value),ne=`${h.toFixed(2)} ${N.toFixed(2)} ${O.toFixed(2)}`;if(ne!==ka){ka=ne;for(let ge of k)ge.bound(h,N,O)}}Ma();function zo(){yt=0,ot(),nt(),ka="",Ma(),e.invalidate()}let fn=()=>Tt();return e.renderer.domElement.addEventListener("webglcontextrestored",fn),{group:T,update(){let h=Ee();Se.on&&!yt&&Math.abs(Math.log2(h/ze))>.4&&(yt=performance.now()),yt&&(e.isShot||performance.now()-yt>250)&&zo(),Ma(),g.uVegPixel.value=h,v.uClumpLook.value.y=oe.msaa?.15:.4},setQuality(h){oe=h,e.showQuality("quality.vegetation",h.vegetation),e.showQuality("foliage.grassDensity",h.plants?.grass??1),e.showQuality("foliage.shrubDensity",h.plants?.shrub??1),Se=Me(h.lod);for(let[N,,O]of dn)e.showQuality(`quality.${N}`,O(Se));zo()},useLevels(h){return Se.on===h?!1:(Se.on=h,zo(),!0)},tryLevels(h){let N=Se,O=Me(h);return JSON.stringify(O)===JSON.stringify(N)?null:(Se=O,zo(),()=>{Se=N,zo()})},levels:()=>({lod:Se,bakedAngle:ze,layers:Ve.layers,kinds:R.map(h=>({name:h.name,n:h.inst.n,pictures:Object.values(h.pictures||[]).map(N=>({layer:N.layer,n:N.group.length,w:N.w,h:N.h,y0:N.y0,front:N.place.front,spread:N.place.spread,deep:N.place.deep,rise:N.place.rise}))})),entries:D.map(h=>({name:h.name,total:h.total,count:h.count,meshes:h.meshes.length,layer:h.meshes[0].layers.mask,tris:h.meshes[0].geometry.index.count/3})),read:h=>Ve.read(h)}),describe(){return D.map(h=>{let N=h.meshes[0],O=N.geometry,ne=Math.min(O.index.count,O.drawRange.count)/3;return{name:h.name,instances:h.count,trisEach:ne,tris:ne*h.count,pieces:h.meshes.length,reflected:N.layers.mask!==2,main:N.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",fn),o.remove(T);for(let h of D)for(let N of h.meshes)N.geometry.dispose(),N.dispose();for(let h of R)h.wide?.dispose();Ve.dispose(),$e.dispose(),m.dispose(),x.dispose()}}}var un={};io(un,{create:()=>Ll});var Js={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ya=.3,er=-1.6,Zt=8;async function tr(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:i,z0:r,w:l,h:s}=t,d=(t.x1-i)/l,c=(t.z1-r)/s,f=n.DataUtils.toHalfFloat,u=new Uint16Array(l*s),x=Math.ceil(l/Zt),m=Math.ceil(s/Zt),g=new Float32Array((x+1)*(m+1));for(let k=0;k<=m;k++){let w=r+Math.min(k*Zt,s)*c;for(let y=0;y<=x;y++)g[k*(x+1)+y]=a(i+Math.min(y*Zt,l)*d,w)}let v=f(ya);for(let k=0;k<m;k++){for(let w=0;w<x;w++){let y=k*(x+1)+w,C=g[y],p=g[y+1],M=g[y+x+1],S=g[y+x+2],E=Math.min(C,p,M,S),z=Math.max(C,p,M,S),I=Math.min(l,(w+1)*Zt),H=Math.min(s,(k+1)*Zt),R=E>=ya?v:z-E<1e-4&&z<-1?f(E):-1;for(let b=k*Zt;b<H;b++){let A=b*l;if(R>=0){u.fill(R,A+w*Zt,A+I);continue}let L=r+(b+.5)*c;for(let B=w*Zt;B<I;B++){let V=a(i+(B+.5)*d,L);u[A+B]=f(V>ya?ya:V<er?er:V)}}}o&&await o()}let T=new n.DataTexture(u,l,s,n.RedFormat,n.HalfFloatType);T.minFilter=T.magFilter=n.LinearFilter,T.wrapS=T.wrapT=n.ClampToEdgeWrapping,T.generateMipmaps=!1,T.colorSpace=n.NoColorSpace,T.needsUpdate=!0;let D=new n.Vector4(i,r,1/(t.x1-i),1/(t.z1-r));return{texture:T,map:D}}async function or(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(i=>setTimeout(i,0)),t=performance.now())},n=await tr(e,Js.near,o),a=await tr(e,Js.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var cn={kMin:7,kMax:44};function ar(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),i=new Float32Array(224),r=0;for(let g=0;g<56;g++){let v=7*Math.pow(6.285714285714286,(g+a())/56),T=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),D=Math.round(v*Math.cos(T)),k=Math.round(v*Math.sin(T));D===0&&k===0&&(D=1);let w=.7+.6*a();i.set([D,k,w,a()*Math.PI*2],g*4),r+=.5*w*w}for(let g=0;g<56;g++)i[g*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:i}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=new o.Mesh(new o.PlaneGeometry(2,2),s);d.frustumCulled=!1;let c=new o.Scene;c.add(d);let f=new o.OrthographicCamera(-1,1,1,-1,0,1),u=n.getRenderTarget(),x=n.getActiveCubeFace(),m=n.getActiveMipmapLevel();return n.setRenderTarget(l),n.render(c,f),n.setRenderTarget(u,x,m),d.geometry.dispose(),s.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function nr(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var Sl=`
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
}`;function sr(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},i=new t.BufferGeometry;i.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:Sl,fragmentShader:Tl,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),s=r({}),d=new t.Mesh(i,s);d.frustumCulled=!1;let c=new t.Scene;c.add(d);let f=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:c,camera:f,mesh:d,materials:[l,s]});let u=null,x=null,m=null,g=[],v={w:0,h:0,samples:-1};function T(){for(let p of[u,x,m])p&&p.dispose();u&&u.depthTexture&&u.depthTexture.dispose(),u=x=m=null}function D(p,M,S){if(p=Math.max(8,Math.round(p)),M=Math.max(8,Math.round(M)),S=Math.max(0,Math.min(S|0,o.capabilities.maxSamples||0)),u&&v.w===p&&v.h===M&&v.samples===S)return;T(),v={w:p,h:M,samples:S};let E=new t.DepthTexture(p,M);u=new t.WebGLRenderTarget(p,M,{type:t.HalfFloatType,samples:S,depthBuffer:!0,stencilBuffer:!1,depthTexture:E,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),u.texture.name="water reflection",g=[{atlas:null,y:0,h:M}];let z=[0,0],I=M;for(let R=1;R<=6;R++){I=Math.max(1,Math.ceil(I/2));let b=R&1;g.push({atlas:b,y:z[b],h:I}),z[b]+=I+2}let H={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};x=new t.WebGLRenderTarget(p,Math.max(1,z[1]),H),m=new t.WebGLRenderTarget(p,Math.max(1,z[0]),H),x.scissorTest=m.scissorTest=!0,a.tRefl.value=u.texture,a.tPyrA.value=x.texture,a.tPyrB.value=m.texture,a.uLvl.value[0].set(1,0,.5/M,1-.5/M);for(let R=1;R<=6;R++){let b=g[R],A=(b.atlas?x:m).height;a.uLvl.value[R].set(b.h/A,b.y/A,(b.y+.5)/A,(b.y+b.h-.5)/A)}}function k(p,M){let S=p.matrixWorld.elements;n.matrix.set(-S[0],S[4],S[8],S[12],S[1],-S[5],-S[9],2*M-S[13],-S[2],S[6],S[10],S[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let E=n.projectionMatrix.copy(p.projectionMatrix),z=E.elements;for(let G of[0,4,8,12,1,5,9,13])z[G]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*v.h*Math.abs(z[5]),v.h);let I=n.matrixWorld.elements,H=I[1],R=I[5],b=I[9],A=I[13]-M+.003,L=(Math.sign(H)+z[8])/z[0],B=(Math.sign(R)+z[9])/z[5],V=(1+z[10])/z[14],F=2/(H*L+R*B-b+A*V);z[2]=H*F,z[6]=R*F,z[10]=b*F+1,z[14]=A*F,n.projectionMatrixInverse.copy(E).invert(),l.uniforms.uProjXY.value.set(z[0],z[5],z[8],z[9]),l.uniforms.uProjZ.value.set(z[2],z[6],z[10],z[14])}let w=new t.Color;function y(p,M,S){if(!u)return!1;M.updateMatrixWorld();let E=M.matrixWorld.elements;if(E[13]<=S+.02)return!1;let z=M.projectionMatrix.elements,I=-Math.abs(E[1])*((1+Math.abs(z[8]))/z[0])-Math.abs(E[5])*((1+Math.abs(z[9]))/z[5])-E[9];if(M.isPerspectiveCamera&&I>=0)return!1;k(M,S);let H=o.getRenderTarget(),R=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),A=o.xr.enabled,L=o.shadowMap.autoUpdate,B=o.autoClear;o.getClearColor(w);let V=o.getClearAlpha(),F=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(u),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=F;for(let G=1;G<=6;G++){let P=g[G-1],W=g[G],q=G===1?u:P.atlas?x:m,U=W.atlas?x:m,X=G===1?l:s;X.uniforms.tSrc.value=q.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[G-1]),G===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=u.depthTexture),X.uniforms.uTexel.value=1/q.height,X.uniforms.uSide.value=G>=4?(G&1?1:-1)*.1*2**G/v.w:0,d.material=X,U.viewport.set(0,W.y,v.w,W.h),U.scissor.set(0,W.y,v.w,W.h),o.setRenderTarget(U),o.render(c,f)}}finally{e.pass=F,o.setRenderTarget(H,R,b),o.xr.enabled=A,o.shadowMap.autoUpdate=L,o.autoClear=B,o.setClearColor(w,V)}return!0}function C(){T(),i.dispose(),s.dispose(),l.dispose()}return{uniforms:a,mirror:n,setSize:D,render:y,dispose:C,levels:6,overscan:1.08,get target(){return u},get atlases(){return[x,m]}}}var rr=`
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
${rr}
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
${rr}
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
}`,ho={VERT:zl,WATER_FRAG:Cl,LAND_FRAG:Rl,BED_FRAG:El};var fo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],ir=680,Al=.22,Ye={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function Dl(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let s of t)n.set([s,0,l],3*a++);let i=[];for(let l=0;l<o.length-1;l++)for(let s=0;s<t.length-1;s++){let d=l*t.length+s,c=d+t.length;i.push(d,c,d+1,d+1,c,c+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(i),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function Ll(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:i}=e,r=e.CONFIG.LEVELS.water,l=await or(e),s=ar(e),d=sr(e),c={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},f={...a,...c,...d.uniforms,tRipple:{value:s.texture},uLayerMat:{value:fo.map(()=>new t.Vector4)},uLayerOff:{value:fo.map(()=>new t.Vector2)},uLayerAxis:{value:fo.map(()=>new t.Vector4)},uLayerAmp:{value:fo.map(S=>S.amp)},uLayerSwell:{value:fo.map(S=>S.swell)},uLayerLane:{value:fo.map(S=>S.lane)},uReflection:{value:Ye.reflection},uDistortion:{value:Ye.distortion},uRoughness:{value:Ye.roughness},uBrightness:{value:Ye.brightness},uDepthDarkening:{value:Ye.depthDarkening},uPatches:{value:Ye.patches},uLanes:{value:Ye.lanes},uWavelets:{value:Ye.wavelets},uStreaks:{value:Ye.streaks},uFarGold:{value:Ye.farGold},uNearRed:{value:Ye.nearRed},uFarPale:{value:Ye.farPale},uLineThin:{value:Ye.lineThin},uMillMirror:{value:Ye.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ye.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(ir,0)},uDebug:{value:+(e.options?.wdebug||0)}},u=Dl(t),x=new t.ShaderMaterial({name:"water",uniforms:f,vertexShader:ho.VERT,fragmentShader:ho.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),m=new t.Mesh(u,x);m.name="water",m.position.y=r,m.frustumCulled=!1,m.renderOrder=-500,m.layers.set(i.MAIN_ONLY);let g=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...c},vertexShader:ho.VERT,fragmentShader:ho.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),v=new t.Mesh(u,g);v.name="water land mask",v.position.y=r+.02,v.frustumCulled=!1,v.layers.set(i.REFLECTION_ONLY);let T=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:c.uGroundColor},vertexShader:ho.VERT,fragmentShader:ho.BED_FRAG,toneMapped:!1}),D=new t.Mesh(u,T);D.name="water bed",D.position.y=r-.12,D.frustumCulled=!1,D.renderOrder=11,D.layers.set(i.MAIN_ONLY),o.add(D,m,v);let k=(S,E,z)=>n.define({id:`water.${S}`,tab:"Water",label:E,...z});k("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ye.reflection,onChange:S=>f.uReflection.value=S}),k("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ye.brightness,onChange:S=>f.uBrightness.value=S}),k("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ye.roughness,onChange:S=>f.uRoughness.value=S}),k("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ye.distortion,onChange:S=>f.uDistortion.value=S}),k("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ye.rippleSize}),k("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ye.rippleSpeed}),k("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ye.patches,onChange:S=>f.uPatches.value=S}),k("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ye.lanes,onChange:S=>f.uLanes.value=S}),k("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ye.wavelets,onChange:S=>f.uWavelets.value=S}),k("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ye.streaks,onChange:S=>f.uStreaks.value=S}),k("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ye.lineThin,onChange:S=>f.uLineThin.value=S}),k("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ye.farGold,onChange:S=>f.uFarGold.value=S}),k("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ye.nearRed,onChange:S=>f.uNearRed.value=S}),k("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ye.farPale,onChange:S=>f.uFarPale.value=S}),k("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ye.millMirror,onChange:S=>f.uMillMirror.value=S}),k("tint","Water color",{group:"Depth",type:"color",value:[...Ye.tint],scale:.25,onChange:S=>f.uTint.value.setRGB(S[0],S[1],S[2])}),k("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ye.depthDarkening,onChange:S=>f.uDepthDarkening.value=S});let w=S=>S-Math.floor(S),y=Math.sqrt(cn.kMin*cn.kMax);function C(S){let E=a.uWindDir.value,z=Math.atan2(E.y,E.x),I=n.get("water.rippleSize"),H=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));fo.forEach((b,A)=>{let L=z+b.rot,B=Math.cos(L),V=Math.sin(L),F=b.tile*I;f.uLayerAxis.value[A].set(B,V,-V,B),f.uLayerMat.value[A].set(B/F,V/F,-V/F,B/F);let G=nr(F/y)*H*b.pace;f.uLayerOff.value[A].set(w(b.u0-G*S/F),b.v0)});let R=S*a.uWindSpeed.value*.1;f.uPatchMap.value.set(E.x*R,E.y*R,Math.max(.5,Math.sqrt(I))),f.uFray.value.set(ir/Math.sqrt(I),S*Al*H)}function p(){let S=e.quality;d.setSize(e.size.width*S.reflectionScale,e.size.height*S.reflectionScale,Math.min(4,Math.max(2,S.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:S=>e.leveling()||(e.quality.reflectionScale=S,p(),M=!1)}),C(0);let M=!1;return{mesh:m,reflection:d,framesToConverge:1,update(S,E){C(E)},prerender(){let S=e.camera.projectionMatrix.elements;if(f.uMainProj.value.set(S[0],S[5]),!(e.skipMirror&&M)){m.visible=!1,D.visible=!1;try{M=d.render(o,e.camera,r)}finally{m.visible=!0,D.visible=!0}}},resize(){p(),M=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),M=!1},dispose(){o.remove(D,m,v),u.dispose(),x.dispose(),g.dispose(),T.dispose(),d.dispose(),s.dispose(),l.dispose()}}}var{FRAME:$o,CAMERA:Lt,SUN:xa,WIND:ba,ATMOSPHERE:Bt,LIGHT:lr,POST:Dt,QUALITY:To}=Qo,Mt=Math.PI/180,Qt=["sky","terrain","windmills","vegetation","water"],Fl={sky:Ha,terrain:Wa,windmills:$a,vegetation:ln,water:un},Pl=Oe.REVISION,hn=["low","medium","high"];function cr(e,t){let o=To[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}function _l(e){let t=[...Object.keys(yo),...va].flatMap(o=>["albedo","normal","rough"].map(n=>`${o}_${n}.webp`));return Promise.all(t.map(o=>new Promise(n=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>n(a),a.src=e+o})))}async function Bl(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(_=>setTimeout(_,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),i=To[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(z.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,d=null;zn(ts);let c=Mn(),f=c.uniforms,u=Dn();for(let _ of e.settings||[])u.define(_);let x={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function m(){x.taken||(x.taken=!0,x.autoClear=t.autoClear,t.getClearColor(x.color),x.alpha=t.getClearAlpha(),x.autoReset=t.info.autoReset,x.toneMapping=t.toneMapping,x.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function g(){x.taken&&(x.taken=!1,t.autoClear=x.autoClear,t.setClearColor(x.color,x.alpha),t.info.autoReset=x.autoReset,t.toneMapping=x.toneMapping,t.setRenderTarget(x.target))}m();let v=new Oe.Scene,T=null,D=_=>{let $=Te=>{if(Te!==T){_(Te);for(let qe of Te.children)$(qe)}};$(v)},k=new Oe.PerspectiveCamera(Lt.fovY,$o.aspect,Lt.near,Lt.far);k.rotation.order="YXZ";let w={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};k.layers.enable(w.MAIN_ONLY);let y=new Oe.DirectionalLight(16777215,0);v.add(y,y.target);let C=new Oe.HemisphereLight(16777215,7829367,0);v.add(C);let p=Hn(t,u,{skyMask:!0}),M=new Oe.TextureLoader;M.setCrossOrigin("anonymous");let S=[],E=[],z={THREE:Oe,CONFIG:Qo,renderer:t,scene:v,camera:k,params:u,shared:c,uniforms:f,options:{},isShot:!1,embedded:!0,LAYERS:w,pass:"main",culler:Vn(Oe),eye:{x:Lt.position[0],z:Lt.position[2],facing:Lt.yawDeg*Mt},quality:{...To[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:y,fillLight:C,rng:An,applyHaze:_=>ta(_,c),addSharedUniforms:_=>Rn(_,c),windStrengthAt:(_,$)=>En(c,_,$),groundHeight:ua,groundKind:Pa,ground:{height:ua,kind:Pa,pathMask:ca,millLandDistance:Fa,shoreWobble:la,noise2:Kn},loadTexture(_,$={}){let Te,qe=new Promise(ot=>Te=ot),ze=M.load(e.textureBase+_,Te,void 0,()=>{console.warn(`Kinderdijk scene: texture ${_} did not load`),Te()});return S.push(qe),E.push(ze),ze.colorSpace=$.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,ze.wrapS=ze.wrapT=Oe.RepeatWrapping,$.repeat&&ze.repeat.set($.repeat[0],$.repeat[1]),ze.anisotropy=$.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),ze},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){z.accumEpoch++,z.accumFrame=0},refreshMaterials(){D(_=>{if(_.material)for(let $ of Array.isArray(_.material)?_.material:[_.material])$&&!$.userData.noHaze&&ta($,c)})}};l(),Gl(z);let I=!1;z.leveling=()=>I,z.showQuality=(_,$)=>{u.setDefault(_,$);let Te=I;I=!0,u.set(_,$),I=Te};let H=e.view||{},R=_=>_&&_.width>0&&_.height>0?{w:Math.round(_.width),h:Math.round(_.height)}:null,b={cssW:H.width>0?H.width:2,cssH:H.height>0?H.height:2,dpr:H.dpr||1,most:H.most>0?H.most:1/0,share:1,out:R(H.out)},A=null;function L(_){let $=cr(i,{width:b.cssW,height:b.cssH,dpr:b.dpr,coarse:e.coarse}),Te=Math.min($,b.most),qe=Math.max(2,Math.round(b.cssW*Te)),ze=Math.max(2,Math.round(b.cssH*Te)),ot=b.out?Math.max(qe,b.out.w):qe,vt=b.out?Math.max(ze,b.out.h):ze;if(!_&&qe===z.size.width&&ze===z.size.height&&p.sceneTarget){p.setShare(b.share),A&&(A.width!==ot||A.height!==vt)&&A.setSize(ot,vt);return}z.size.width=qe,z.size.height=ze,p.setSize(qe,ze,z.quality.msaa,z.quality.drawScale),p.setShare(b.share),A?A.setSize(ot,vt):(A=new Oe.WebGLRenderTarget(ot,vt,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),A.texture.name="kinderdijk output"),k.aspect=b.cssW/b.cssH;for(let nt of Qt)z.modules[nt]?.resize?.(qe,ze);z.invalidate()}let B=_=>k.aspect>$o.aspect?2*Math.atan(Math.tan(_*Mt/2)*$o.aspect/k.aspect)/Mt:_;function V(){k.position.set(u.get("cam.x"),u.get("cam.y"),u.get("cam.z")),k.rotation.set(u.get("cam.pitch")*Mt,u.get("cam.yaw")*Mt,0);let _=u.get("cam.fov"),$=_;k.aspect>$o.aspect&&($=2*Math.atan(Math.tan(_*Mt/2)*$o.aspect/k.aspect)/Mt),k.fov!==$&&(k.fov=$),k.updateProjectionMatrix(),k.updateMatrixWorld(!0)}let F=null,G=null,P=!1;function W(){if(!P){P=!0,d&&(d.textContent="",d.classList.remove("kd-root"),s=d=null),m();for(let _ of Qt)z.modules[_]?.dispose?.();F&&F.dispose(),G&&G.before(k,null,!1),T&&v.remove(T),T=null,D(_=>{if(_.geometry&&_.geometry.dispose(),_.material)for(let $ of Array.isArray(_.material)?_.material:[_.material])$&&$.dispose()});for(let _ of E)_.dispose();p.dispose(),A&&A.dispose(),m(),g()}}e.onTeardown&&e.onTeardown(W);let q=async()=>{if(g(),await o(),P||a())throw new Error("Kinderdijk scene: the build was called off");m()},U=new Set;function X(){try{z.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let _ of t.compile(v,k))U.add(_);for(let{root:_,camera:$,mesh:Te,materials:qe,compile:ze}of[...z.passes.splice(0),...p.passes()]){if(ze){ze();continue}let ot=Te.material;for(let vt of qe)U.has(vt)||(Te.material=vt,t.compile(_,$),U.add(vt));Te.material=ot}}catch(_){console.warn("Kinderdijk scene: shaders are built by the first frame instead",_)}t.setRenderTarget(null)}z.buildShader=(_,$)=>{try{ta(_,c),t.setRenderTarget(p.sceneTarget),t.compile(new Oe.Mesh($,_),k,v),U.add(_)}catch(Te){console.warn("Kinderdijk scene: a shader is built later instead",Te)}t.setRenderTarget(null)};async function ae(){let _=new Set(U);for(;;){for(let $ of _)(t.properties.get($).currentProgram?.isReady()??!0)&&_.delete($);if(!_.size)return;await q()}}let te=Qt.length+3;z.mirrorNeed=Qn(z);try{L(!0),V();let _=0;n(_,te),X();for(let $ of Qt)await q(),z.modules[$]=await Fl[$].create(z)||{},X(),n(++_,te);F=os(z),G=es(z),X()}catch(_){throw W(),_}let oe=()=>{I||(z.quality.drawScale=u.get("quality.temporal")?u.get("quality.drawScale"):null,m(),L(!0),g())};u.on("quality.temporal",oe),u.on("quality.drawScale",oe),u.on("quality.still",_=>I||(z.quality.still=_)),u.onAny(_=>{_.startsWith("birds.")||_.startsWith("tools.")&&_!=="tools.quality"||(z.invalidate(),_.startsWith("cam.")||z.lookEpoch++,(_.startsWith("light.sun")||_.startsWith("sky.")||_==="light.ambient")&&(z.envDirty=!0))});let ke={0:"off",2:"2x",4:"4x"};function Ne(_,$){if(!To[_])return!1;$&&$.samples!==void 0&&(r=$.samples),i=_,Object.assign(z.quality,To[_]),l(),z.showQuality("quality.pixelRatio",z.quality.pixelRatio),z.showQuality("quality.msaa",ke[z.quality.msaa]||"off"),z.showQuality("quality.temporal",z.quality.drawScale!==null),z.showQuality("quality.still",!!z.quality.still),z.quality.drawScale!==null&&z.showQuality("quality.drawScale",z.quality.drawScale),m();for(let Te of Qt)z.modules[Te]?.setQuality?.(z.quality);return L(!0),!0}let me=In(z),Me=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Se=new Oe.Matrix4,Ve=-1,$e=-1,Le=0,Be=0,de={calls:0,triangles:0};function ie(_,$,Te=!1){z.time=$,f.uTime.value=$,V(),k.updateMatrixWorld();let qe=!Me.equals(k.matrixWorld)||!Se.equals(k.projectionMatrix),ze=Ve===z.accumEpoch&&!qe,ot=Math.abs($-Le)>.5?0:$e!==z.lookEpoch?3:void 0;$e=z.lookEpoch,f.uMoved.value.set(Le,z.size.width),Le=$,Me.copy(k.matrixWorld),Se.copy(k.projectionMatrix),Ve=z.accumEpoch,z.skipMirror=ze&&(z.frame&1)===1&&!F.active,t.info.reset(),z.mirrorNeed.update(k,f.uGroundScale.value===1&&(!u.has("terrain.treeLine")||u.get("terrain.treeLine")===1)),F.update(k);for(let nt of Qt)z.modules[nt]?.update?.(_,$);for(let nt of Qt)z.modules[nt]?.prerender?.(z);z.culler.run(k);let vt=G.before(k,p.temporal,!qe&&ot===void 0);p.render(v,k,{grainSeed:z.frame%97,bloom:z.quality.bloom,keepBloom:ze&&(z.frame&1)===0,moved:qe,restart:ot,gathering:f.uGather,rotors:z.modules.windmills?.rotors,output:A,hold:Te}),vt&&vt(),de.calls=t.info.render.calls,de.triangles=t.info.render.triangles,z.frame++,z.accumFrame++}try{if(g(),await Promise.all(S),P||a())throw new Error("Kinderdijk scene: the build was called off");m(),await ae(),n(Qt.length+1,te);for(let _=0;_<E.length;_++)await q(),E[_].image&&t.initTexture(E[_]),n(Qt.length+1+(_+1)/E.length,te);await q(),ie(0,0),n(te,te),g()}catch(_){throw W(),_}let Ee=()=>{let _=f.uSunDir.value,$=_.clone().transformDirection(k.matrixWorldInverse);return{sunDir:[_.x,_.y,_.z],sunView:[$.x,$.y,$.z],sun:[f.uSunColor.value.r,f.uSunColor.value.g,f.uSunColor.value.b],ambient:f.uAmbient.value,haze:f.uHaze.value.x,glare:u.has("light.glare")?u.get("light.glare"):Dt.glare}};V(),k.updateMatrixWorld();let Ke=Ee(),Xe={fov:lo.fovY,matrixWorld:k.matrixWorld.clone()},it=new Oe.Matrix4;return{ctx:z,params:u,get quality(){return i},setQuality(_){if(P)return!1;let $=Ne(_);return g(),$},resize(_,$,Te,qe,ze){P||!(_>0&&$>0)||(b.cssW=_,b.cssH=$,b.dpr=Te||1,b.most=qe>0?qe:1/0,b.out=R(ze),m(),L(!1),g())},setShare(_){_=Math.round(Math.min(1,Math.max(.5,_))*100)/100,_!==b.share&&(b.share=_,p.setShare(_))},get share(){return b.share},setFlock(_){F.setTexture(_)},world(_){if(P)return;let $=Math.min(.1,Math.max(0,_||0));Be+=$,m(),ie($,Be,!0),g()},veil(){if(P||!p.held)return null;m();let _=p.veil();return g(),_},finish(_){P||!p.held||(m(),t.info.reset(),p.finish(_||null),de.calls+=t.info.render.calls,de.triangles+=t.info.render.triangles,g())},closeUp(_,$){if(P)return null;m();try{return me.draw(k,_,$)}finally{g()}},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return z.size.width},get height(){return z.size.height}},depth:{get texture(){let _=p.sceneTarget&&p.sceneTarget.depthTexture;return _||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:lo.near,far:lo.far},get light(){return{...Ee(),was:Ke}},get solids(){return z.modules.windmills?z.modules.windmills.solids():[]},adopt(_){P||(T&&T!==_&&v.remove(T),T=_||null,T&&v.add(T))},get built(){return{camera:Xe.matrixWorld.elements.slice()}},get lens(){let _=1/Math.tan(B(Xe.fov)*Mt/2);return{x:_/k.aspect,y:_}},get cameraMoved(){k.updateMatrixWorld();let _=Math.tan(Xe.fov*Mt/2)/Math.tan(u.get("cam.fov")*Mt/2);it.copy(k.matrixWorldInverse).multiply(Xe.matrixWorld);let $=Math.abs(_-1)<1e-6;for(let Te=0;$&&Te<16;Te++)$=Math.abs(it.elements[Te]-(Te%5===0?1:0))<1e-6;return $?null:{view:it.elements.slice(),zoom:_}},frame(_){if(P)return;let $=Math.min(.1,Math.max(0,_||0));Be+=$,m(),ie($,Be),g()},output:{get texture(){return A.texture},get width(){return A.width},get height(){return A.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-u.get("light.glare")*2.3},get exposure(){return u.get("light.exposure")}},get grade(){return{exposure:u.get("light.exposure"),contrast:u.get("light.contrast"),saturation:u.get("light.saturation")}},setting(_,$){return $!==void 0&&u.set(_,$),u.get(_)},panel(_){if(P||!_)return null;if(!s){if(!document.getElementById("kd-panel-css")){let $=document.createElement("style");$.id="kd-panel-css",$.textContent=Pn,document.head.appendChild($)}_.classList.add("kd-root"),d=_,s=Fn(_,u,{open:!1})}return s},stats(){return{time:Be,calls:de.calls,triangles:de.triangles,size:{...z.size},quality:i,share:b.share,programs:t.info.programs?.length??0}},speedSteps(){if(P)return[];let _=z.modules,$=()=>{z.lookEpoch++,z.invalidate()},Te=Ge=>!Ge||!Ge.visible?null:(Ge.visible=!1,()=>Ge.visible=!0),qe=(Ge,bt)=>{if(!Ge||!Ge[bt])return null;let Wt=Ge[bt];return Ge[bt]=()=>{},()=>Ge[bt]=Wt},ze=(Ge,bt)=>{let Wt=z.quality[Ge];return Wt===bt?null:(z.quality[Ge]=bt,()=>z.quality[Ge]=Wt)},ot=(...Ge)=>Ge.some(Boolean)?()=>Ge.forEach(bt=>bt&&bt()):null,vt=Ge=>Ge?(m(),L(!0),g(),()=>{Ge(),m(),L(!0),g()}):null,nt=Ge=>()=>z.quality.drawScale===null||b.share!==1?null:(p.setShare(Ge),()=>p.setShare(b.share)),yt=hn[hn.indexOf(i)-1];return[["without plants",()=>Te(_.vegetation?.group)],["every plant whole",()=>_.vegetation?.useLevels?.(!1)?()=>_.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${yt})`,()=>yt&&_.vegetation?.tryLevels?_.vegetation.tryLevels(To[yt].lod):null],["without mills",()=>Te(_.windmills?.group)],["without ground",()=>Te(_.terrain?.ground)],["without water",()=>ot(Te(_.water?.mesh),qe(_.water,"prerender"))],["water mirror image held",()=>qe(_.water,"prerender")],["still parts drawn every frame",()=>ze("still",!1)],["clouds held",()=>qe(_.sky,"prerender")],["clouds worked out every second frame",()=>(z.quality.cloudEvery||1)===1?ze("cloudEvery",2):null],["without glare",()=>ze("bloom",!1)],["scene without edge smoothing",()=>vt(z.quality.msaa?ze("msaa",0):null)],["scene drawn at 70% size",nt(.7)],["scene drawn at 50% size",nt(.5)]].map(([Ge,bt])=>({name:Ge,apply(){let Wt=bt();return Wt?($(),()=>{Wt(),$()}):null}}))},dispose:W}}function Gl(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),i=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:i(Bt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:i(Bt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:i(Bt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:i(Bt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Bt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*Mt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Bt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*Mt)});let r=()=>Sn(o,Bt.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Bt.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Bt.haze,show:c=>Tn(Bt.hazeDensity*c),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Bt.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)}),r();let l=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...Ro(t.get("light.sunDirection"),c));let f=t.get("light.sunColor");o.uSunColor.value.setRGB(f[0],f[1],f[2]).multiplyScalar(t.get("light.sunIntensity"));let u=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=u*u*(3-2*u)*t.get("light.sunIntensity")*3,n.color.setRGB(f[0],f[1],f[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:xa.elevationDeg,onChange:l}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:xa.azimuthDeg,onChange:l}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:i(xa.color),onChange:l}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:xa.intensity,onChange:l}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let s=()=>{let c=t.get("light.fillColor"),f=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=f*Math.PI,o.uFillLight.value.setRGB(c[0]*f,c[1]*f,c[2]*f)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:lr.fill,onChange:s}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:i(lr.fillColor),onChange:s}),s(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Dt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Dt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Dt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Dt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Dt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Dt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Dt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Dt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Dt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Dt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Dt.grainColor}),l();let d=Math.atan2(ba.dir[0],ba.dir[1])/Mt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ba.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(d),onChange:c=>o.uWindDir.value.set(Math.sin(c*Mt),Math.cos(c*Mt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ba.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Lt.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Lt.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Lt.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Lt.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Lt.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Lt.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return xr(Hl);})();
