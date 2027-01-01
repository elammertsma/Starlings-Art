var KinderdijkScene=(()=>{var dr=Object.create;var Xo=Object.defineProperty;var fr=Object.getOwnPropertyDescriptor;var mr=Object.getOwnPropertyNames;var pr=Object.getPrototypeOf,gr=Object.prototype.hasOwnProperty;var vr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},lo=(e,t)=>{for(var o in t)Xo(e,o,{get:t[o],enumerable:!0})},ms=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of mr(t))!gr.call(e,a)&&a!==o&&Xo(e,a,{get:()=>t[a],enumerable:!(s=fr(t,a))||s.enumerable});return e};var to=(e,t,o)=>(o=e!=null?dr(pr(e)):{},ms(t||!e||!e.__esModule?Xo(o,"default",{value:e,enumerable:!0}):o,e)),wr=e=>ms(Xo({},"__esModule",{value:!0}),e);var Ot=vr((P0,ps)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ps.exports=THREE});var A0={};lo(A0,{QUALITY_NAMES:()=>ls,REVISION:()=>C0,create:()=>E0,pictureScale:()=>ir,preload:()=>R0});var qe=to(Ot());var Zo={};lo(Zo,{ATMOSPHERE:()=>Ht,CAMERA:()=>co,FRAME:()=>yr,LANDMARKS:()=>Tr,LAYOUT:()=>_t,LEVELS:()=>qt,LIGHT:()=>kr,MILLS:()=>br,MILL_HUB_OFFSET:()=>ka,MILL_SHAFT_TILT_DEG:()=>gs,POST:()=>Mr,QUALITY:()=>Sr,SEED:()=>Ma,SUN:()=>go,WIND:()=>oo,cameraForward:()=>xr,millFrame:()=>zr,sunDirection:()=>Eo});var yr={width:2752,height:1536,aspect:1.7916666666666667},co={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function xr(e=co.yawDeg,t=co.pitchDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var go={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Eo(e=go.azimuthDeg,t=go.elevationDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var oo={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},qt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},_t={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},gs=13,ka=3.6,br=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Ht={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},kr={fill:.18,fillColor:[.8,.9,1]},Mr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Sr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},Ma=20261222,Tr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function zr(e){let t=e.yawDeg*Math.PI/180,o=gs*Math.PI/180,s=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:s,base:[e.x,e.ground,e.z],hub:[e.x+s[0]*ka,e.ground+e.hub,e.z+s[2]*ka]}}var gt=to(Ot());var vs=Math.PI/180,vo=`
float kdDither() {
  return 0.04 + 0.92 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + fract(uGather));
}`;function xs(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new gt.Vector2(0,1)},uWindDir:{value:new gt.Vector2(oo.dir[0],oo.dir[1])},uWindSpeed:{value:oo.speed},uWindGust:{value:new gt.Vector3(oo.gust,oo.gustScale,oo.gustSpeed)},uSunDir:{value:new gt.Vector3(...Eo())},uSunColor:{value:new gt.Color(...go.color).multiplyScalar(go.intensity)},uAmbient:{value:1},uFillLight:{value:new gt.Color(0,0,0)},uSkyZenith:{value:new gt.Color(...Ht.zenith)},uSkyMid:{value:new gt.Color(...Ht.mid)},uSkyHorizon:{value:new gt.Color(...Ht.horizon)},uGlowColor:{value:new gt.Color(...Ht.glow)},uGlowShape:{value:new gt.Vector2(Ht.glowWidthDeg*vs,Math.sin(Ht.glowHeightDeg*vs))},uHaze:{value:new gt.Vector2(Ht.hazeDensity,Ht.hazeHeight)},uHazeTint:{value:new gt.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function bs(e,t,o,s){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-s)*o}function ks(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Cr=`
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
`,Rr=`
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
`,Er=`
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
`,ws=!1;function Ms(e){ws||(ws=!0,gt.ShaderChunk.kd_shared_pars=Cr,gt.ShaderChunk.kd_wind=Rr,gt.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,gt.ShaderChunk.kd_haze=Er)}function ea(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,s=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,c){o&&o.call(this,a,c),Object.assign(a.uniforms,Ss(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(s?s():"")+"|kdHaze"},e.needsUpdate=!0,e}function Ss(e,t){let o={};for(let s in e)s in t||(o[s]=e[s]);return o}function Ts(e,t){Object.assign(e.uniforms,Ss(t.uniforms,e.uniforms))}function Qo(e){return e-Math.floor(e)}function Jo(e,t){let o=Qo(e*.1031),s=Qo(t*.1031),a=Qo(e*.1031),c=o*(s+33.33)+s*(a+33.33)+a*(o+33.33);return o+=c,s+=c,a+=c,Qo((o+s)*a)}function ys(e,t){let o=Math.floor(e),s=Math.floor(t),a=e-o,c=t-s,r=a*a*(3-2*a),l=c*c*(3-2*c),n=Jo(o,s),h=Jo(o+1,s),i=Jo(o,s+1),d=Jo(o+1,s+1);return n+(h-n)*r+(i-n)*l+(n-h-i+d)*r*l}function zs(e,t,o,s=e.uniforms.uTime.value){let a=e.uniforms,c=s*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*c)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*c)/a.uWindGust.value.y,n=ys(r,l)*.65+ys(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*n)}function Cs(e=""){let t=Ma>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,s=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return s.range=(a,c)=>a+(c-a)*s(),s.int=(a,c)=>Math.floor(s.range(a,c+1)),s.gauss=()=>{let a=0,c=0;for(;a===0;)a=s();for(;c===0;)c=s();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*c)},s.pick=a=>a[Math.floor(s()*a.length)],s}var Dr=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality"];function Rs(){let e=new Map,t=new Map,o=new Set;function s(p){if(e.has(p.id))throw new Error(`Parameter defined twice: ${p.id}`);if(!Dr.includes(p.tab))throw new Error(`Unknown tab "${p.tab}" for ${p.id}`);let x={type:"range",...p};return x.default=Sa(p.default!==void 0?p.default:x.value),e.set(x.id,x),x.onChange&&l(x.id,x.onChange),x}function a(p){let x=e.get(p);if(!x)throw new Error(`Unknown parameter: ${p}`);return x.value}function c(p,x,k={}){let E=e.get(p);if(!E)return!1;if(E.type==="range"){if(x=Number(x),!Number.isFinite(x))return!1;k.unclamped||(x=Math.min(E.max,Math.max(E.min,x)))}return E.value=x,k.silent||r(p,x),!0}function r(p,x){let k=t.get(p);if(k)for(let E of k)E(x,p);for(let E of o)E(p,x)}function l(p,x){return t.has(p)||t.set(p,new Set),t.get(p).add(x),()=>t.get(p).delete(x)}function n(p){return o.add(p),()=>o.delete(p)}function h(p){let x=e.get(p);x&&x.type==="button"&&r(p,!0)}function i(p){for(let x of e.values())p&&x.tab!==p||x.type==="button"||x.type==="readout"||x.noReset||c(x.id,Sa(x.default))}function d(p=!1){let x={};for(let k of e.values())k.type==="button"||k.type==="readout"||k.noExport||p&&JSON.stringify(k.value)===JSON.stringify(k.default)||(x[k.id]=k.value);return x}function f(p){for(let x in p)e.has(x)&&c(x,p[x])}function b(p){let x=[...e.values()].filter(k=>!p||k.tab===p);return p?x.sort((k,E)=>(k.order||0)-(E.order||0)):x}function m(p,x){let k=e.get(p);k&&(k.default=Sa(x))}return{define:s,get:a,set:c,on:l,onAny:n,press:h,reset:i,exportValues:d,importValues:f,list:b,setDefault:m,has:p=>e.has(p)}}function Sa(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var at=to(Ot());var st=to(Ot()),As=16,Es=.2;function Ds(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}var Ar=Array.from({length:As},(e,t)=>[Ds(t+1,2)-.5,Ds(t+1,3)-.5]),Lr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Fr=`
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
}`;function Ls(e){let t=new st.ShaderMaterial({vertexShader:Lr,fragmentShader:Fr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new st.Vector3},uHub:{value:Array.from({length:5},()=>new st.Vector2)},uTurn:{value:Array.from({length:5},()=>new st.Vector4)},uFull:{value:new st.Vector2(1,1)},uSmall:{value:new st.Vector2(1,1)},uShift:{value:new st.Vector2},uTake:{value:new st.Vector4(Es,1,0,1.25)},uUnproject:{value:new st.Matrix4},uPastVP:{value:new st.Matrix4},uEye:{value:new st.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new st.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,s=[],a=0,c=0,r=0,l=new st.Matrix4,n=new st.Matrix4,h=[];function i(d){let{x:f,y:b}=o.uFull.value;d.forEach((m,p)=>{if(p>=o.uHub.value.length)return;let x=m.rotation.z,k=Math.atan2(Math.sin((h[p]??x)-x),Math.cos((h[p]??x)-x));h[p]=x;let E=n.multiplyMatrices(l,m.parent.matrixWorld).elements,S=(B,O)=>{let q=E[3]*B+E[7]*O+E[15];return[((E[0]*B+E[4]*O+E[12])/q*.5+.5)*f,((E[1]*B+E[5]*O+E[13])/q*.5+.5)*b]},w=S(0,0),g=S(1,0),D=S(0,1),T=g[0]-w[0],z=D[0]-w[0],v=g[1]-w[1],A=D[1]-w[1],_=T*A-z*v||1e-9,N=Math.cos(k)-1,I=Math.sin(k),C=A/_,y=-z/_,M=-v/_,R=T/_,L=N*C-I*M,V=N*y-I*R,F=I*C+N*M,P=I*y+N*R;o.uHub.value[p].set(w[0],w[1]),o.uTurn.value[p].set(T*L+z*F,T*V+z*P,v*L+A*F,v*V+A*P)})}return{material:t,uniforms:o,setSize(d,f){this.release();let b={type:st.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:st.LinearFilter,magFilter:st.LinearFilter,generateMipmaps:!1};s=[new st.WebGLRenderTarget(d,f,b),new st.WebGLRenderTarget(d,f,b)],o.uFull.value.set(d,f)},get dither(){return r*.618034%1},set smoothing(d){o.uTake.value.x=Math.min(1,Es/d)},restart(d=0){c=Math.min(c,d)},shift(d,f,b){let m=Ar[r%As];r++,o.uShift.value.set(m[0],m[1]),o.uSmall.value.set(f,b);let p=d.projectionMatrix.elements;return p[8]-=2*m[0]/f,p[9]-=2*m[1]/b,o.uShift.value},gather(d,f,b,m,p,x=null){return o.tNow.value=d,o.tDepth.value=x,o.uSky.value=x?1:0,o.uRange.value.set(b.near,b.far),o.tPast.value=s[a].texture,o.uTake.value.y=1/(c+1)>.06?1/(c+1):0,o.uTake.value.z=m&&c>0?1:0,l.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),i(p),o.tBefore.value=f,o.uShiftBefore.value.z=m||c===0||!f?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(b.matrixWorld),e(t,s[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,c++,s[a].texture},release(){for(let d of s)d.dispose();s=[],c=0},dispose(){this.release(),t.dispose()}}}var Pr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,_r=`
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
}`,Gr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Br=`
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
}`,Hr=`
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
}`;function Fs({params:e,quality:t}){let o=s=>e.define({tab:"Quality",order:10,group:"3D scene",...s});o({id:"quality.pixelRatio",label:"Picture size",min:.5,max:2,step:.05,value:t.pixelRatio,hidden:!0,noExport:!0}),o({id:"quality.msaa",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[t.msaa]||"off",options:["off","2x","4x"],hidden:!0,noExport:!0}),o({id:"quality.temporal",label:"Draw small, gather frames to full size",type:"toggle",value:t.drawScale!==null}),o({id:"quality.drawScale",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:t.drawScale??.7}),o({id:"quality.gather",label:"Anti-aliasing over frames (TAA)",min:.2,max:3,step:.05,value:1,note:"Of the scene and the birds. Higher gathers more frames: smoother edges, and slower to follow what moves."}),o({id:"quality.sharpen",label:"Sharpening",min:0,max:2,step:.01,value:.6,note:"Puts back the detail that gathering frames softens. At 0 the Lighting tab's lens softness shows instead."})}function Ps(e,t,o={}){let s=new at.Mesh(new at.PlaneGeometry(2,2),null);s.frustumCulled=!1;let a=new at.Scene;a.add(s);let c=new at.OrthographicCamera(-1,1,1,-1,0,1),r=(M,R)=>new at.ShaderMaterial({vertexShader:Pr,fragmentShader:M,uniforms:R,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(_r,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),n=r(Gr,{tSrc:{value:null},uTexel:{value:new at.Vector2}}),h=r(Br,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new at.Vector2}}),i=r(Hr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uResolution:{value:new at.Vector2(1,1)}}),d=null,f=null,b=null,m=[],p=[],x={w:0,h:0,msaa:-1,scale:1},k=null,E={w:0,h:0},S=null,w=5;function g(M,R,L,V=null){if(b=null,x.w===M&&x.h===R&&x.msaa===L&&x.scale===V)return;x={w:M,h:R,msaa:L,scale:V},C(),E={w:Math.max(2,Math.round(M*(V??1))),h:Math.max(2,Math.round(R*(V??1)))},V!==null&&(S=Ls(T),S.setSize(M,R)),d=new at.WebGLRenderTarget(E.w,E.h,{type:at.HalfFloatType,samples:L,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask?new at.DepthTexture(E.w,E.h):null}),d.texture.minFilter=at.LinearFilter,d.texture.magFilter=at.LinearFilter,f=S?d.clone():null,k=null;let F=Math.max(2,Math.floor(M/2)),P=Math.max(2,Math.floor(R/2));for(let B=0;B<w;B++){let O={type:at.HalfFloatType,depthBuffer:!1,minFilter:at.LinearFilter,magFilter:at.LinearFilter};m.push(new at.WebGLRenderTarget(F,P,O)),B<w-1&&p.push(new at.WebGLRenderTarget(F,P,O)),F=Math.max(2,Math.floor(F/2)),P=Math.max(2,Math.floor(P/2))}i.uniforms.uResolution.value.set(M,R)}function D(M){if(S){E.w=Math.max(2,Math.round(d.width*M)),E.h=Math.max(2,Math.round(d.height*M));for(let R of[d,f])R.viewport.set(0,0,E.w,E.h),R.scissor.set(0,0,E.w,E.h),R.scissorTest=M<1;k=null}}function T(M,R){s.material=M,e.setRenderTarget(R),e.render(a,c)}function z(M,R,L={}){let V=i.uniforms;V.uExposure.value=t.get("light.exposure"),V.uContrast.value=t.get("light.contrast"),V.uSaturation.value=t.get("light.saturation"),V.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,V.uVignette.value=t.get("light.vignette"),V.uGrain.value=t.get("light.grain"),V.uGrainColor.value=t.get("light.grainColor"),V.uSeed.value=L.grainSeed??0;let F=t.get("light.glare"),P=L.bloom!==!1&&(t.get("light.bloom")>0||F>0);V.uGlare.value=P?F:0,V.uHalo.value=P?1:0,V.uSoft.value=t.get("light.softness")*x.w/2752,V.uSharp.value=S?t.get("quality.sharpen"):0,V.uSmooth.value=t.get("light.smoothing")*x.w/2752,S&&L.restart!==void 0&&S.restart(L.restart),S&&(S.smoothing=t.get("quality.gather"),[d,f]=[f,d],S.shift(R,E.w,E.h),L.gathering.value=1+S.dither),e.setRenderTarget(d),e.clear(),e.render(M,R);let B=d.texture;if(S&&(R.updateProjectionMatrix(),L.gathering.value=0,B=S.gather(d.texture,k,R,L.moved,L.rotors||[],d.depthTexture),k=d.texture),L.hold){v={picture:B,opts:L,bloomOn:P,glare:F},e.setRenderTarget(null);return}I(B,L,P,F,S&&d.depthTexture?1:0,0)}let v=null;function A(M){if(!v)return!1;let R=v;return v=null,I(M||R.picture,R.opts,R.bloomOn,R.glare,M?0:S&&d.depthTexture?1:0),!0}function _(M,R,L,V){if(L&&R.keepBloom&&b)return b;if(L){l.uniforms.tSrc.value=M,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=V,T(l,m[0]);for(let P=1;P<w;P++)n.uniforms.tSrc.value=m[P-1].texture,n.uniforms.uTexel.value.set(.5/m[P-1].width,.5/m[P-1].height),T(n,m[P]);let F=m[w-1];for(let P=w-2;P>=0;P--)h.uniforms.tSrc.value=F.texture,h.uniforms.tAdd.value=m[P].texture,h.uniforms.uTexel.value.set(1/F.width,1/F.height),T(h,p[P]),F=p[P];return b=F.texture,b}return b=null,m[0].texture}function N(){if(!v||!v.bloomOn)return null;let M=b||_(v.picture,v.opts,v.bloomOn,v.glare);return e.setRenderTarget(null),{texture:M,keep:1-v.glare*2.3}}function I(M,R,L,V,F){let P=i.uniforms;P.tBloom.value=_(M,R,L,V),P.tScene.value=M,P.uSky.value=F,T(i,R.output??null),e.setRenderTarget(null)}function C(){for(let M of[d,f])M&&(M.depthTexture&&M.depthTexture.dispose(),M.dispose());f=null,S&&S.dispose(),S=null;for(let M of m)M.dispose();for(let M of p)M.dispose();m=[],p=[]}return{passes:()=>[{root:a,camera:c,mesh:s,materials:[l,n,h,i,...S?[S.material]:[]]}],setSize:g,setShare:D,render:z,finish:A,veil:N,get held(){return v},dispose:C,get temporal(){return S},get small(){return E},get sceneTarget(){return d},get bloomTexture(){return b}}}function _s(e){let{THREE:t,scene:o,renderer:s,LAYERS:a}=e,c=new t.PerspectiveCamera;a&&c.layers.enable(a.MAIN_ONLY);let r=new t.Vector3,l={calls:0,triangles:0},n=new Map;function h(m,p){if(m.isInstancedMesh||m.geometry.isInstancedBufferGeometry||m.name==="sky"||m.name==="still parts")return!1;let x=n.get(m.geometry);return x===void 0&&(m.geometry.boundingBox||m.geometry.computeBoundingBox(),x=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).max.y,n.set(m.geometry,x)),Math.max(x,0)*(e.uniforms.uGroundScale?.value??1)+.2<p}let i=[],d=new t.Vector3;function f(){for(let m of[-1,1]){let p=Math.tan(c.fov*Math.PI/360);if(d.set(m*p*c.aspect,-p,-1).transformDirection(c.matrixWorld).y<0)return}o.traverseVisible(m=>{m.isMesh&&m.geometry.attributes.position&&h(m,c.position.y)&&i.push(m)});for(let m of i)m.visible=!1}function b(m,p,x){c.position.setFromMatrixPosition(m.matrixWorld),c.up.set(0,1,0),c.lookAt(r.fromArray(x.at)),c.fov=x.fov,c.aspect=x.aspect,c.near=Math.max(m.near,x.near||0),c.far=m.far,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let{calls:k,triangles:E}=s.info.render,S=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,e.culler&&e.culler.run(c),f();try{s.setRenderTarget(p),s.clear(),s.render(o,c)}finally{for(let w of i.splice(0))w.visible=!0;e.culler&&e.culler.run(m),s.shadowMap.autoUpdate=S}return l.calls=s.info.render.calls-k,l.triangles=s.info.render.triangles-E,l}return{draw:b}}var Ta=[.4,.52,1.75],Ir=8,Gs=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function za(e,t,o,s){let a=Ta.length,c=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let n=0;n<e;n++){t(n,r);let h=a;r[2]>=Ir&&r[1]-r[0]<Math.PI&&(r[0]>0?h=a+Ta.filter(i=>r[0]>=i).length:r[1]<0&&(h=a-Ta.filter(i=>-r[1]>=i).length)),c[h].push(n)}for(let n of[-1,1])for(let h=a;h>=1;h--){let i=a+n*h;if(c[i].length&&c[i].length*o<s){for(let d of c[i])c[i-n].push(d);c[i]=[]}}let l=[a];for(let n=1;n<=a;n++)l.push(a-n,a+n);return l.filter(n=>c[n].length).map(n=>Uint32Array.from(c[n]).sort())}var ta=(e,t,o)=>[Gs(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Ca(e,t,o,s){let a=0,c=0;if(t((k,E)=>{let S=Math.hypot(k-e.x,E-e.z)||1;a+=(k-e.x)/S,c+=(E-e.z)/S}),Math.hypot(a,c)<1e-6)return null;let r=Math.atan2(a,c),l=1/0,n=-1/0,h=1/0,i=0,d=!1;if(t((k,E,S=0)=>{let w=Math.hypot(k-e.x,E-e.z);if(w<=S*1.05+.5){d=!0;return}let g=Gs(Math.atan2(k-e.x,E-e.z)-r),D=Math.asin(S/w);l=Math.min(l,g-D),n=Math.max(n,g+D),h=Math.min(h,w-S),i=Math.max(i,w+S)}),d||!(n-l<2))return null;let f=(n-l)/2,b=r+(l+n)/2,m=i/Math.cos(f),p=new Float32Array(24),x=0;for(let[k,E]of[[h,b-f],[h,b+f],[m,b-f],[m,b+f]])for(let S of[o,s])p[x++]=e.x+Math.sin(E)*k,p[x++]=S,p[x++]=e.z+Math.cos(E)*k;return p}function Bs(e){let t=[],o=[],s=new e.Matrix4,a=new Float32Array(20),c=(r,l)=>{r.frustumCulled=!1;let n={mesh:r,block:l,inside:!0};return t.push(n),n};return{pieces:t,add:c,addSet(r,l){r.frustumCulled=!1;let n=l.map(h=>c(h.mesh,h.block));return o.push({whole:r,members:n}),n},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=s.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let n=0;n<4;n++){let h=l[n*4],i=l[n*4+1],d=l[n*4+2],f=l[n*4+3];a[n]=f+h,a[4+n]=f-h,a[8+n]=f+i,a[12+n]=f-i,a[16+n]=f+d}for(let n of t){let h=n.block,i=!0;if(h)for(let d=0;d<20&&i;d+=4){let f=!1;for(let b=0;b<24&&!f;b+=3)f=a[d]*h[b]+a[d+1]*h[b+1]+a[d+2]*h[b+2]+a[d+3]>0;i=f}n.inside=i,n.mesh.visible=i&&n.mesh.userData.on!==!1}for(let{whole:n,members:h}of o){let i=h.every(d=>d.inside||d.mesh.userData.on===!1);if(n.visible=i&&n.userData.on!==!1,i)for(let d of h)d.mesh.visible=!1}}}}function Do(e,t){let o=new e.BufferGeometry;for(let s in t.attributes)o.setAttribute(s,t.attributes[s]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Hs(e,t,o,s,{grow:a=r=>r,reach:c=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,n=(l?l.length:r.count)/3,h=f=>l?l[f]:f;return za(n,(f,b)=>{b[0]=1/0,b[1]=-1/0,b[2]=1/0;for(let m=0;m<3;m++){let p=h(f*3+m),[x,k]=ta(o,r.getX(p),r.getZ(p));b[0]=Math.min(b[0],x-c/Math.max(k,1)),b[1]=Math.max(b[1],x+c/Math.max(k,1)),b[2]=Math.min(b[2],k-c)}},1,s).map(f=>{let b=new e.BufferGeometry;for(let w in t.attributes)b.setAttribute(w,t.attributes[w]);let m=new Uint32Array(f.length*3);for(let w=0;w<f.length;w++)for(let g=0;g<3;g++)m[w*3+g]=h(f[w]*3+g);b.setIndex(new e.BufferAttribute(m,1));let p=1/0,x=-1/0,k=new e.Box3,E=new e.Vector3;for(let w=0;w<m.length;w++)k.expandByPoint(E.fromBufferAttribute(r,m[w])),p=Math.min(p,E.y,a(E.y)),x=Math.max(x,E.y,a(E.y));b.boundingSphere=k.getBoundingSphere(new e.Sphere);let S=Ca(o,w=>{for(let g=0;g<m.length;g++)w(r.getX(m[g]),r.getZ(m[g]),c)},p-c,x+c);return{geometry:b,block:S}})}function Is(e,t,o){let s=t.attributes.position,a=t.index?t.index.array:null,c=(a?a.length:s.count)/3,r=n=>a?a[n]:n,l=[[],[]];for(let n=0;n<c;n++){let h=r(n*3),i=r(n*3+1),d=r(n*3+2),f=o(s.getX(h),s.getY(h),s.getZ(h),s.getX(i),s.getY(i),s.getZ(i),s.getX(d),s.getY(d),s.getZ(d));l[f?0:1].push(h,i,d)}return l.map(n=>{if(!n.length)return null;let h=new e.BufferGeometry;for(let i in t.attributes)h.setAttribute(i,t.attributes[i]);return h.setIndex(new e.BufferAttribute(Uint32Array.from(n),1)),h})}function Ns(e){return e-Math.floor(e)}function oa(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),s=e+o;return Ns((s+(t+o))*s)}var aa=e=>Ns(e*.1031);function Vs(){let e=NaN,t=NaN,o=0,s=0,a=0,c=0;return(r,l)=>{let n=Math.floor(r),h=Math.floor(l);if(n!==e||h!==t){let m=aa(n),p=aa(n+1),x=aa(h),k=aa(h+1);o=oa(m,x),s=oa(p,x),a=oa(m,k),c=oa(p,k),e=n,t=h}let i=r-n,d=l-h,f=i*i*(3-2*i),b=d*d*(3-2*d);return o+(s-o)*f+(a-o)*b+(o-s-a+c)*f*b}}var Ws=Vs(),[Nr,Vr,Wr,Or,qr,Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,si,ni,ri,ii,li,ci]=Array.from({length:24},Vs);function Ie(e,t,o){let s=Math.min(1,Math.max(0,(o-e)/(t-e)));return s*s*(3-2*s)}var sa=9e3,Rt=(()=>{let e=_t.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-sa],e[e.length-1]=[-sa,e[e.length-1][1]],e.push([-sa,-sa]),Float64Array.from(e.flatMap(([t,o],s)=>{let[a,c]=e[(s||e.length)-1];return[a,c,t,o,t-a,o-c]}))})(),Ao=Array.from({length:Rt.length/6},(e,t)=>t*6);function Os(e,t,o){let s=Rt[e+4],a=Rt[e+5],c=t-Rt[e],r=o-Rt[e+1],l=Math.min(1,Math.max(0,(c*s+r*a)/(s*s+a*a))),n=c-s*l,h=r-a*l;return n*n+h*h}var yo=8,Ut=128,Ra=new Array(Ut*Ut).fill(null);function ui(e,t){let o=(e-Ut/2+.5)*yo,s=(t-Ut/2+.5)*yo,a=yo*Math.SQRT1_2+.01,c=Ao.map(n=>Math.sqrt(Os(n,o,s))),r=Math.min(...c)+2*a,l=yo/2+.01;return{near:Ao.filter((n,h)=>c[h]<=r),cross:Ao.filter(n=>Math.min(Rt[n+1],Rt[n+3])<=s+l&&Math.max(Rt[n+1],Rt[n+3])>=s-l)}}function qs(e,t){var h;let o=Math.floor(e/yo)+Ut/2,s=Math.floor(t/yo)+Ut/2,a=Ao,c=Ao;if(o>=0&&o<Ut&&s>=0&&s<Ut){let i=Ra[h=s*Ut+o]||(Ra[h]=ui(o,s));a=i.near,c=i.cross}let r=1/0;for(let i=0;i<a.length;i++)r=Math.min(r,Os(a[i],e,t));let l=!1;for(let i=0;i<c.length;i++){let d=c[i],f=Rt[d+1],b=Rt[d+3];f>t!=b>t&&e<Rt[d+4]*(t-f)/(b-f)+Rt[d]&&(l=!l)}let n=Math.sqrt(r);return l?n:-n}function Lo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let s=-e;return-(.3*Ie(0,1.2,s)+(-qt.waterBed-.3)*Ie(2.5,7.5,s))}function hi(e,t){return(Ur(e*.2+51,t*.2+23)-.5)*4.6+(Kr(e*.75+9,t*.75+64)-.5)*1.5+(jr(e*2.6+19,t*2.6+37)-.5)*.45}function Da(e,t){return Us(e,t,na(e,t))}function Us(e,t,o){let s=qs(e,t)+o*.4;return Math.abs(s)>12?s:s+hi(e,t)*(1-Ie(6,12,Math.abs(s)))}function na(e,t){let o=Ie(-9,-6,e)*(1-Ie(0,2,e));return(o>0?o*(($r(t*.075+2.6,13.4)-.5)*3.2+(Yr(t*.21+40.2,5.1)-.5)*1.4):0)+(Xr(e*.11+3.1,t*.11+7.7)-.5)*1.6+(Zr(e*.42+31,t*.42+17)-.5)*.5}var wo={z:NaN,near:0,far:0};function di(e){if(e===wo.z)return wo;wo.z=e;let t=_t.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let s=Ie(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=c=>t[o-1][c]+(t[o][c]-t[o-1][c])*s;return wo.near=a(1)+(Nr(e*.17+4,21)-.5)*.5+(Vr(e*.6,27)-.5)*.4+(Wr(e*1.7,29)-.5)*.25,wo.far=a(2)+(Or(e*.13+9,35)-.5)*.7+(qr(e*.5,39)-.5)*.4,wo}function fi(e,t){return Qr(e*.42+3,t*.27)*.75+Jr(e*.95+11,t*.6+8)*.25}function mi(e,t,o,s){let a=_t.dike,c=a.xWater+s*.35;if(e<=c)return Lo(e-c,qt.dikeTop);if(e>=o)return Lo(o-e,qt.dikeTop);let r=c+2.1+(ei(t*.11+17,44)-.5)*.9,l=qt.dikeTop,n;e<r?n=l*Ie(c-.3,r,e)-.06*(1-Ie(c,c+.5,e)):e<=a.xCrestR?n=l:n=Math.max(l*(1-Ie(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ie(o-.5,o,e))),e>2.4&&e<5.2&&(n+=Ie(2.4,3.3,e)*(1-Ie(3.7,5.2,e))*(.05+.17*ti(e*.5+3,t*.19+61))),e>o-1.6&&(n+=.12*Ie(.45,.8,oi(e*1.1+31,t*.45+77))*Ie(o-1.6,o-.9,e)*(1-Ie(o-.6,o,e)));let h=(a.xCrestL+a.xCrestR)/2,i=(a.xCrestR-a.xCrestL)/2;n+=.14*Math.max(0,1-((e-h)/i)**2)*Ie(.8,1,n/l),n-=.18*(1-Ie(-1.5,.5,e))*Ie(.35,.8,n);let d=Ks(t),f=Math.abs(e-d.center)-d.half,b=(fi(e,t)-.5)*.32*(1-.6*Ie(3.5,5,e)),m=.05*Ie(0,.2,f)*(1-Ie(.35,.8,f));return n+=Ie(.2,.7,n)*(Ie(.2,1.1,f)*(b-.04)-m)-.03*ra(e,t),n}function Ks(e){return{center:_t.path.xCenter-.18*Ie(24,42,-e)-.14*Ie(42,60,-e)-.25*Ie(75,145,-e),half:_t.path.width*(.5-.09*Ie(24,40,-e))}}function Ea(e,t,o){return 1-Ie(.35*o,o,Math.abs(-e-t))}function ra(e,t){let o=Ks(t),s=e-o.center,a=(ai(e*.4+3,t*.21)-.5)*.16+(si(e*1.9+7,t*.4)-.5)*.18+(ni(e*3.7+2,t*.8+31)-.5)*.16,c=1-Ie(o.half+a-.05,o.half+a+.05,Math.abs(s)),r=Math.max(.5*Ea(t,16.5,2.6),.6*Ea(t,26,3),Ea(t,35,4)),l=Ie(38,46,-t)*Ie(.3,.55,ri(t*.3+12,71))*.6,n=Math.max(r,l),h=1-Ie(.08,.26,Math.abs(s-.1)+a);return c*(1-h*n)*(1-Ie(140,165,-t))}function ia(e,t){let o=na(e,t),s=Us(e,t,o),a=Lo(s,qt.leftBank);s>0&&s<3.5&&(a+=.36*Ie(.35,.85,ii(e*.7+81,t*.7+12))*Ie(0,.45,s)*(1-Ie(1.2,3.5,s))),a=Math.max(a,Lo(Math.min(t-_t.basinSouthShoreZ,_t.dike.xWater-e)+o*.6,qt.leftBank));let{near:c,far:r}=di(t),l=e-r,n=Lo(l,qt.field,1.1+4.9*Ie(98,116,-t));l>0&&l<6&&(n+=(.03+.13*li(t*.21+15,57))*Ie(0,.7,l)*(1-Ie(1.2,6,l))*Ie(-112,-96,t)),a=Math.max(a,n);let h=mi(e,t,c,o),i=h>a;return a=Math.max(a,h),a>.15&&!i&&(a+=(ci(e*.06+5,t*.06+9)-.5)*.12*Ie(.15,.4,a)),a}function Aa(e,t){if(ia(e,t)<=0)return"water";let s=_t.dike;return e>s.xWater-1&&e<s.xDitch+1?ra(e,t)>.5&&e>s.xCrestL&&e<s.xCrestR?"path":"dike":e>=_t.ditchRight.xFar-1?"field":Da(e,t)>0?"millLand":"southShore"}function js(e,t){return e>22||qs(e,t)>9.5}var la=3,ca={side:2.2,up:.5},pi=.05;function $s(e){let[t,o,s]=e.CONFIG.CAMERA.position,a=[o-ca.up,o,o+ca.up],c=new Map,r=[[0,0]];for(let h=0;h<8;h++)r.push([Math.cos(h*Math.PI/4)*la,Math.sin(h*Math.PI/4)*la],[Math.cos(h*Math.PI/4)*la*.5,Math.sin(h*Math.PI/4)*la*.5]);let l=(h,i)=>{let d=Math.round(h),f=Math.round(i),b=(d+32768)*65536+(f+32768),m=c.get(b);return m===void 0&&(m=!js(d,f)&&r.some(([p,x])=>e.groundHeight(d+p,f+x)<pi),c.set(b,m)),m},n={lean:!0,point(h,i,d){let f=Math.max(i,0);for(let b of a){let m=b/(b+f);if(l(t+(h-t)*m,s+(d-s)*m))return!0}return!1},update(h,i){let d=h.position;return n.lean=i&&Math.hypot(d.x-t,d.z-s)<=ca.side&&Math.abs(d.y-o)<=ca.up,n.lean}};return n}var Ue=to(Ot());var gi=2800,Ys=6,Xs=3,ao=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(([e,t])=>[e/16*1.4,t/16*1.4]),La=Xs*ao.length,Fa=3;function Zs(e){let{scene:t,renderer:o,LAYERS:s}=e,a=null,c=null,r=null,l=null,n={w:0,h:0},h=0,i=0,d=!1,f=-1,b=new Ue.PerspectiveCamera,m={tColor:{value:null},tDepth:{value:null},uFine:{value:new Ue.Vector3},uShift:{value:null},uSmall:{value:null},uGather:e.uniforms.uGather},p=new Ue.ShaderMaterial({name:"still parts",uniforms:m,vertexShader:`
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
${vo}
void main() {
  vec2 at = (gl_FragCoord.xy - uShift) / uSmall * uFine.xy;
  ivec2 p = clamp(ivec2(floor(at)), ivec2(0), ivec2(uFine.xy) - 1);
  if (float(p.y) >= uFine.z) discard;
  vec4 c = texelFetch(tColor, p, 0);
  if (c.a <= kdDither()) discard; // the sky, or this frame's turn for what is behind an edge
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
  gl_FragColor = vec4(c.rgb / c.a, 1.0);
}`,toneMapped:!1}),x=new Ue.Mesh(new Ue.PlaneGeometry(2,2),p);x.name="still parts",x.frustumCulled=!1,x.renderOrder=10,x.layers.set(s.MAIN_ONLY),x.visible=!1,t.add(x);let k=new Ue.ShaderMaterial({name:"still parts, painting",uniforms:{tColor:{value:null},tDepth:{value:null},uFrom:{value:0},uShare:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform float uFrom; // the column of the target the strip starts at
uniform float uShare;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) - ivec2(int(uFrom), 0);
  gl_FragColor = texelFetch(tColor, p, 0) * uShare;
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
}`,toneMapped:!1,transparent:!0,blending:Ue.CustomBlending,blendEquation:Ue.AddEquation,blendSrc:Ue.OneFactor,blendDst:Ue.OneFactor,depthFunc:Ue.AlwaysDepth,depthWrite:!1}),E=k.clone();E.name="still parts, depth",E.uniforms=k.uniforms,E.colorWrite=!1,E.depthFunc=Ue.LessDepth,E.depthWrite=!0;let S=new Ue.Mesh(x.geometry,k);S.frustumCulled=!1;let w=new Ue.Scene;w.add(S);let g=new Ue.Camera;o.domElement.addEventListener("webglcontextrestored",()=>h=0);function D(){a=[],e.modules.terrain?.group?.traverse(y=>y.isMesh&&a.push(y));let C=new Set;for(let y of e.modules.windmills?.rotors||[])y.traverse(M=>C.add(M));e.modules.windmills?.group?.traverse(y=>y.isMesh&&!C.has(y)&&!y.material.transparent&&a.push(y));for(let y of[e.sunLight,e.fillLight])y.layers.enable(Fa)}let T=new Ue.Vector3;function z(C){let y=0;C.getWorldDirection(T),T.y=0,T.normalize().multiplyScalar(5e3).add(C.position),T.y=0,y=T.project(C).y*.5+.6;for(let M of e.CONFIG.MILLS)T.set(M.x,M.ground*1.8+M.hub+7,M.z),T.clone().applyMatrix4(C.matrixWorldInverse).z<0&&(y=Math.max(y,T.project(C).y*.5+.5));return Math.min(1,Math.max(.05,y))}let v=(C,y)=>new Ue.WebGLRenderTarget(C,y,{type:Ue.HalfFloatType,depthTexture:new Ue.DepthTexture(C,y),minFilter:Ue.NearestFilter,magFilter:Ue.NearestFilter,generateMipmaps:!1});function A(C){let y=Math.min(1,gi/e.size.width),M=Math.round(e.size.width*y),R=Math.round(e.size.height*y),L=Math.min(R,Math.ceil(z(C)*R/32)*32);if(!c||c.width!==M||c.height!==L||n.h!==R){_(),c=v(M,L),c.scissorTest=!0;let V=Math.ceil(M/Xs);r=v(V,L),l=v(V,L),n={w:M,h:R},m.tColor.value=c.texture,m.tDepth.value=c.depthTexture,m.uFine.value.set(M,R,L)}}function _(){for(let C of[c,r,l])C&&(C.depthTexture.dispose(),C.dispose());c=r=l=null,d=!1}function N(C,y,M,R){k.uniforms.tColor.value=C.texture,k.uniforms.tDepth.value=C.depthTexture,k.uniforms.uFrom.value=M,k.uniforms.uShare.value=R,o.setRenderTarget(y);for(let L of[k,E])S.material=L,o.render(w,g)}function I(C,y){let M=y%ao.length,R=Math.floor(y/ao.length)*r.width;b.copy(C,!1),b.layers.set(Fa),b.setViewOffset(n.w,n.h,R+ao[M][0],n.h-c.height+ao[M][1],r.width,r.height),b.updateMatrixWorld(!0);for(let F of a)F.layers.enable(Fa);let L=o.autoClear,V=o.getClearAlpha();o.autoClear=!1,o.setClearAlpha(0),o.setRenderTarget(r),o.clear(!0,!0,!1),e.uniforms.uGather.value=1+(M+.5)/ao.length,o.render(t,b),e.uniforms.uGather.value=0,M===0&&(o.setRenderTarget(l),o.clear(!0,!0,!1)),N(r,l,0,1/ao.length),M===ao.length-1&&(c.scissor.set(R,0,Math.min(r.width,c.width-R),c.height),o.setRenderTarget(c),o.clear(!0,!0,!1),N(l,c,R,1)),o.setRenderTarget(null),o.setClearAlpha(V),o.autoClear=L}return{before(C,y,M){if(!y||!e.quality.still||e.isShot)return c&&_(),h=0,null;if(a||D(),h=M?h+1:0,h<Ys)return d=!1,i=0,null;if(h===Ys&&A(C),i>=La&&f!==e.envEpoch&&(i=0),i<La&&(i===0&&(f=e.envEpoch),I(C,i++),i===La&&(d=!0)),!d)return null;m.uShift.value=y.uniforms.uShift.value,m.uSmall.value=y.uniforms.uSmall.value;let R=a.filter(L=>L.visible);for(let L of R)L.visible=!1;return x.visible=!0,()=>{for(let L of R)L.visible=!0;x.visible=!1}},get active(){return d},get target(){return c}}}var Qs=`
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
`;var vi=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,wi=`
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
}`;function Js(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:vi,fragmentShader:wi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});c.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,c);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(n){c.uniforms.tFlock.value=n||null,l.visible=!!n},update(n){l.visible&&(c.uniforms.uMainVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),c.uniforms.uExposure.value=s.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),c.dispose()}}}var Ga={};lo(Ga,{create:()=>Ei});function yi(e,t){let o=new Float32Array(e*e*e*3);for(let s=0;s<e*e*e;s++){let a=t()*2-1,c=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[s*3]=r*Math.cos(c),o[s*3+1]=r*Math.sin(c),o[s*3+2]=a}return o}function Pa(e,t,o,s,a){let c=yi(o,a),r=o/t,l=new Float32Array(t),n=new Int32Array(t),h=new Float32Array(t);for(let d=0;d<t;d++){let f=(d+.5)*r,b=Math.floor(f),m=f-b;n[d]=b%o,h[d]=m,l[d]=m*m*m*(m*(m*6-15)+10)}let i=0;for(let d=0;d<t;d++){let f=n[d],b=(f+1)%o,m=h[d],p=l[d];for(let x=0;x<t;x++){let k=n[x],E=(k+1)%o,S=h[x],w=l[x],g=(f*o+k)*o,D=(f*o+E)*o,T=(b*o+k)*o,z=(b*o+E)*o;for(let v=0;v<t;v++,i++){let A=n[v],_=(A+1)%o,N=h[v],I=l[v],C;C=(g+A)*3;let y=c[C]*N+c[C+1]*S+c[C+2]*m;C=(g+_)*3;let M=c[C]*(N-1)+c[C+1]*S+c[C+2]*m;C=(D+A)*3;let R=c[C]*N+c[C+1]*(S-1)+c[C+2]*m;C=(D+_)*3;let L=c[C]*(N-1)+c[C+1]*(S-1)+c[C+2]*m;C=(T+A)*3;let V=c[C]*N+c[C+1]*S+c[C+2]*(m-1);C=(T+_)*3;let F=c[C]*(N-1)+c[C+1]*S+c[C+2]*(m-1);C=(z+A)*3;let P=c[C]*N+c[C+1]*(S-1)+c[C+2]*(m-1);C=(z+_)*3;let B=c[C]*(N-1)+c[C+1]*(S-1)+c[C+2]*(m-1),O=y+(M-y)*I,q=R+(L-R)*I,j=V+(F-V)*I,X=P+(B-P)*I,ne=O+(q-O)*w,re=j+(X-j)*w;e[i]+=(ne+(re-ne)*p)*s*1.55}}}}var xi=e=>e<0?0:e>1?1:e;function bi(e,t,o){let s=o.length,a=0,c=0;for(let n=0;n<s;n++)a+=o[n],c+=o[n]*o[n];let r=a/s,l=.15/Math.sqrt(c/s-r*r);for(let n=0;n<s;n++)e[n*4+t]=Math.round(xi(.5+(o[n]-r)*l)*255)}function en(e,t=64){let o=t*t*t,s=new Uint8Array(o*4),a=new Float32Array(o),c=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,n,h]=c[r];Pa(a,t,l,.5,e),Pa(a,t,n,.3,e),Pa(a,t,h,.2,e),bi(s,r,a)}return{data:s,size:t}}var _a=`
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
`;var tn=8,ki=32,Mi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,on=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,sn=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Si=`
#include <kd_shared_pars>
${_a}
${sn}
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
}`,Ti=`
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
}`,zi=`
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
}`,Ci=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${zi}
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
}`,Ri=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?_a:""}
${sn}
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
}`;function an(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}async function Ei(e){let{THREE:t,scene:o,renderer:s,uniforms:a,params:c}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},n=5,h=()=>{e.envDirty=!0},i=U=>c.define({tab:"Sky",group:"Clouds",...U});i({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:U=>(l.uCloudA.value.z=(U-.5)*2,h())}),i({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:U=>(l.uCloudA.value.w=n*U,h())}),i({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:U=>(l.uCloudB.value.x=1/U,h())}),i({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:U=>l.uCloudB.value.y=U}),i({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:U=>(l.uCloudB.value.z=U,h())}),i({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:U=>(l.uCloudA.value.x=U/1e3,h())}),i({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:U=>(l.uCloudA.value.y=U/1e3,h())}),i({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:U=>(l.uCloudG.value.x=1+5*U,l.uCloudG.value.y=1+Math.min(1,U/.15),h())}),i({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudG.value.z=U,h())}),i({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudG.value.w=U,h())}),i({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:U=>(l.uCloudC.value.w=U,h())}),i({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),i({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),i({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let d=U=>c.define({tab:"Quality",order:20,group:"Clouds",...U});d({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:U=>e.leveling()||(e.quality.cloudSteps=U)}),d({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:U=>e.leveling()||(e.quality.cloudScale=U,C())});let f={2:"a quarter",4:"a sixteenth"};d({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:f[e.quality.cloudCell]||f[2],options:Object.values(f),onChange:U=>e.leveling()||(e.quality.cloudCell=U===f[4]?4:2)}),d({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:U=>e.leveling()||(e.quality.cloudEvery=U)}),i({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:U=>(l.uCloudE.value.x=U,h())}),i({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:U=>(l.uCloudD.value.w=U,h())}),i({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudE.value.y=U,h())}),i({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:U=>(l.uCloudE.value.z=U,h())}),i({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:U=>(l.uCloudE.value.w=U,h())}),c.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:U=>(l.uCloudB.value.w=U,h())});let b=null;if(r){let U=en(e.rng("cloud-noise"),64);b=new t.Data3DTexture(U.data,U.size,U.size,U.size),b.format=t.RGBAFormat,b.type=t.UnsignedByteType,b.minFilter=b.magFilter=t.LinearFilter,b.wrapS=b.wrapT=b.wrapR=t.RepeatWrapping,b.unpackAlignment=1,b.needsUpdate=!0,l.tCloudNoise.value=b}let m=new t.PlaneGeometry(2,2),p=new t.Mesh(m,null);p.frustumCulled=!1;let x=new t.Scene;x.add(p);let k=new t.OrthographicCamera(-1,1,1,-1,0,1),E=(U,be)=>new t.ShaderMaterial({vertexShader:Mi,fragmentShader:U,uniforms:be,depthTest:!1,depthWrite:!1}),S={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},w=null,g=null;r&&(w=E(Si,{...a,...l,...S,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),g=E(Ti,{...S,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let D={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},T=0,z=0,v=null,A=null,_=[null,null],N=0,I=!1;function C(){let U=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),be=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(U===T&&be===z)){T=U,z=be;for(let G of[v,A,_[0],_[1]])G&&G.dispose();v=null,A=null,_=[new t.WebGLRenderTarget(U,be,D),new t.WebGLRenderTarget(U,be,D)];for(let G of _)G.texture.wrapS=G.texture.wrapT=t.ClampToEdgeWrapping;I=!1,S.uBufRes.value.set(U,be),y.uniforms.uCloudTex.value.set(U,be,0)}}let y=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:on,fragmentShader:Ci,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),M=new t.Mesh(m,y);M.frustumCulled=!1,M.renderOrder=1e3,M.name="sky",o.add(M);let R=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:on,fragmentShader:Ri(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),L=new t.Scene,V=new t.Mesh(m,R);V.frustumCulled=!1,L.add(V);let F=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),P=new t.CubeCamera(.1,10,F),B=new t.PMREMGenerator(s),O=null,q=new t.CubeTexture;q.isPMREMTexture=!0,q.mipmaps=[256,128,64,32,16,8].map(U=>({width:U,height:U})),o.environment=q;let j=-10,X=null;function ne(){let U=e.pass;e.pass="environment",P.update(s,L),e.pass=U,O=B.fromCubemap(F.texture,O),o.environment=O.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let re=Math.PI/180,ee=new t.Matrix4,ke=new t.Matrix4,He=new t.Matrix4,me=new t.Matrix4,Te=new t.Vector3,ze=-1,Ne=null,$e=0,Fe=0,Ve=0,pe={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let U=0;U<16;U++){let[be,G]=pe[2][U%4],[Q,Me]=pe[2][U>>2];pe[4].push([2*be+Q,2*G+Me])}function ie(U){let be=a.uWindDir.value,G=a.uWindSpeed.value/3*U/1e3,Q=c.get("clouds.drift")*G,Me=c.get("clouds.lowDrift")*G;l.uCloudC.value.x=be.x*Q,l.uCloudC.value.y=be.y*Q,l.uCloudF.value.x=be.x*Me,l.uCloudF.value.y=be.y*Me,l.uCloudC.value.z=U*.001*c.get("clouds.evolve");let Ge=a.uSunDir.value,We=Math.hypot(Ge.x,Ge.z)||1;l.uCloudD.value.x=Ge.x/We,l.uCloudD.value.y=Ge.z/We,l.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Ce(U){let be=U.matrixWorld.elements;S.uCamBasis.value.set(be[0],be[4],be[8],be[1],be[5],be[9],be[2],be[6],be[10]);let G=U.projectionMatrix.elements;S.uProjInv.value.set(1/G[0],1/G[5],G[8],G[9]),w.uniforms.uCamPosKm.value.setFromMatrixPosition(U.matrixWorld).multiplyScalar(.001)}function Ke(U,be){p.material=U,s.setRenderTarget(be),s.render(x,k)}function ot(U,be,G,Q,Me){let Ge;if(U===1)v||(v=new t.WebGLRenderTarget(T,z,D)),Ge=v;else{let Qe=Math.ceil(T/U);A&&A.width!==Qe&&(A.dispose(),A=null),A||(A=new t.WebGLRenderTarget(Qe,Math.ceil(z/U),D)),Ge=A}let We=U===1?[0,0]:pe[U][be%(U*U)],dt=an(be%64+1,2),Ye=an(be%64+1,3);w.uniforms.uPixel.value.set(U,We[0]+dt,We[1]+Ye),w.uniforms.uSeq.value=be*.61803398875%1,w.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ke(w,Ge);let lt=_[N],ft=_[1-N],ut=g.uniforms;ut.tMarch.value=Ge.texture,ut.tHistory.value=lt.texture,ut.uMarchRes.value.set(Ge.width,Ge.height),ut.uPixel.value.set(U,We[0],We[1]),ut.uBlend.value.set(G,Q,Me?1:0),ut.uPrevVP.value.copy(ke),Ke(g,ft),N=1-N,I=!0,y.uniforms.tClouds.value=ft.texture,y.uniforms.uCloudTex.value.z=1}function it(){let U=e.camera,be=a.uTime.value;C(),ie(be);let G=Math.round(e.quality.cloudEvery||1);if(G>1&&!e.isShot&&I&&e.accumEpoch===ze&&Ne!==null&&be!==Ne&&e.frame%G!==G-1)return;Ce(U),ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),y.uniforms.uMainVP.value.copy(ee);let Q=e.accumEpoch!==ze||!I,Me=!He.equals(U.matrixWorld)||!me.equals(U.projectionMatrix)||be!==Ne,Ge=Ne===null?0:be-Ne,We=c.get("clouds.drift")*(a.uWindSpeed.value/3)*Ge/1e3;g.uniforms.uTravel.value.set(a.uWindDir.value.x*We,a.uWindDir.value.y*We,l.uCloudA.value.x+.72*l.uCloudA.value.y),ze=e.accumEpoch,Ne=be,He.copy(U.matrixWorld),me.copy(U.projectionMatrix);let dt=s.getRenderTarget();if(e.isShot){if(Q||Me){for(let Ye=0;Ye<tn;Ye++)ot(1,Ye,1/(Ye+1),1,!0);$e=tn}}else if(!Q&&!Me)$e<ki&&(ot(1,$e,1/($e+5),1,!0),$e++);else{(Q||Math.abs(Ge)>.5)&&(Fe=0);let Ye=[1,.5,.34,.25,.12,.06][Fe]??0,lt=e.quality.cloudCell===4?4:2,ft=Math.max(lt===4?.2:.1,1/(1+Math.floor(Fe/(lt*lt))));ot(lt,Ve,ft,I?Ye:1,!1),Ve++,Fe++,$e=0}ke.copy(ee),s.setRenderTarget(dt)}e.passes?.push({root:x,camera:k,mesh:p,materials:r?[w,g]:[]},{root:L,camera:P.children[0],mesh:V,materials:[R]},{compile:()=>B.compileCubemapShader()}),C();for(let U of c.list())U.id.startsWith("clouds.")&&U.onChange&&U.onChange(U.value);return{framesToConverge:1,update(){},prerender(){r?it():ie(a.uTime.value);let U=performance.now()/1e3,be=a.uTime.value;if((X===null||(e.isShot?be!==X:Math.abs(be-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||U-j>.4)){j=U;let G=s.getRenderTarget();ne(),s.setRenderTarget(G)}},resize(){C()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",f[e.quality.cloudCell]||f[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),C()},dispose(){o.remove(M),(o.environment===q||o.environment===O?.texture)&&(o.environment=null),m.dispose(),y.dispose(),R.dispose(),w&&w.dispose(),g&&g.dispose(),b&&b.dispose();for(let U of[v,A,_[0],_[1],O])U&&U.dispose();F.dispose(),B.dispose()}}}var Na={};lo(Na,{create:()=>Wi});function ua(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),s=new Float64Array(t),a=0,c=l=>{let n=l%4294967296,h=Math.imul(n^Math.imul((l-n)/4294967296,2654435761),2246822507);h^=h>>>15;let i=Math.imul(h,3266489909)>>>7&t-1;for(;o[i]!==l&&o[i]!==-1;)i=i+1&t-1;return i};function r(){let l=o,n=s;t*=2,o=new Float64Array(t).fill(-1),s=new Float64Array(t);for(let h=0;h<l.length;h++){if(l[h]===-1)continue;let i=c(l[h]);o[i]=l[h],s[i]=n[h]}}return{get(l){let n=c(l);return o[n]===l?s[n]:void 0},set(l,n){let h=c(l);o[h]!==l&&(o[h]=l,a++),s[h]=n,a*2>t&&r()}}}var Kt=16384,Di=17,Ba=2200,Ha=2700,nn=.4;function rn(e){let{THREE:t,CONFIG:o,groundHeight:s}=e,{LAYOUT:a}=o,c=a.dike;function r(I,C){let y=Math.hypot(I,C);if(y>=Ha)return nn;let M=s(I,C);if(y<=Ba)return M;let R=(y-Ba)/(Ha-Ba);return M+(nn-M)*R*R*(3-2*R)}let l=.125,n=2*Kt/l+1,h=ua(1<<17),i=(I,C)=>{let y=C*n+I,M=h.get(y);return M===void 0&&h.set(y,M=r(I*l-Kt,C*l-Kt)),M},d=I=>2*Kt/l/2**I;function f(I,C,y){if(I<3)return!0;let M=d(I),R=M*l,L=C*R-Kt,V=y*R-Kt,F=Math.max(L,0,-(L+R)),P=Math.max(V,0,-(V+R)),B=Math.hypot(F,P);if(B>=Ha)return R>Math.max(512,B*.5);if(R>Math.max(1,B*.2))return!0;let O=V>12;if(R<=Math.max(.25,B*(O?.02:.006)))return!1;if(B<130&&L<3.3&&L+R>-.4&&R>Math.max(.25,B*.03)||L<c.xDitch+1&&L+R>c.xWater-1&&R>Math.max(.5,B*.05))return!0;let q=C*M,j=y*M,X=M/4,ne=i(q,j),re=i(q+M,j),ee=i(q,j+M),ke=i(q+M,j+M),He=i(q+M/2,j+M/2),me=0,Te=(Ce,Ke)=>me=Math.max(me,Math.abs(Ce-Ke)),ze=i(q+M/2,j),Ne=i(q+M/2,j+M),$e=i(q,j+M/2),Fe=i(q+M,j+M/2);Te(ze,(ne+re)/2),Te(Ne,(ee+ke)/2),Te($e,(ne+ee)/2),Te(Fe,(re+ke)/2),Te(i(q+X,j+X),(ne+He)/2),Te(i(q+3*X,j+X),(re+He)/2),Te(i(q+X,j+3*X),(ee+He)/2),Te(i(q+3*X,j+3*X),(ke+He)/2);let Ve=Math.max(.012,B*.001),pe=Math.max(ne,re,ee,ke,He,ze,Ne,$e,Fe);return Math.min(ne,re,ee,ke,He,ze,Ne,$e,Fe)<.03&&pe>-.03&&(Ve=Math.max(.0015,B*8e-4)),pe<-.12&&(Ve=Math.max(.12,Ve*10)),O&&(Ve*=4),me>Ve}let b=(I,C,y)=>(I*262144+C)*262144+y,m=1,p=0,x=ua(1<<17),k=[];(function I(C,y,M){if(C<Di&&f(C,y,M)){x.set(b(C,y,M),p);for(let R=0;R<4;R++)I(C+1,y*2+(R&1),M*2+(R>>1))}else x.set(b(C,y,M),m),k.push([C,y,M])})(0,0,0);let E=[[-1,0],[1,0],[0,-1],[0,1]],S=k.slice();for(;S.length;){let[I,C,y]=S.pop();if(x.get(b(I,C,y))!==m)continue;let M=2**I;for(let[R,L]of E){let V=C+R,F=y+L;if(V<0||F<0||V>=M||F>=M)continue;let P=0;for(;I-P>=0&&x.get(b(I-P,V>>P,F>>P))===void 0;)P++;if(P<2)continue;let B=I-P,O=V>>P,q=F>>P;x.set(b(B,O,q),p);for(let j=0;j<4;j++){let X=[B+1,O*2+(j&1),q*2+(j>>1)];x.set(b(...X),m),k.push(X),S.push(X)}S.push([I,C,y])}}let w=[],g=[],D=ua(1<<17),T=(I,C,y)=>{let M=C*n+I,R=D.get(M);if(R!==void 0)return R;R=w.length/3,D.set(M,R);let L=I*l-Kt,V=C*l-Kt;w.push(L,i(I,C),V);let F=Math.max(.1,y*.35),P=(r(L+F,V)-r(L-F,V))/(2*F),B=(r(L,V+F)-r(L,V-F))/(2*F),O=Math.hypot(P,1,B);return g.push(-P/O,1/O,-B/O),R},z=e.mirrorNeed,v={mirrored:[],main:[],unmirrored:[]};k.sort((I,C)=>C[0]-I[0]);for(let[I,C,y]of k){if(x.get(b(I,C,y))!==m)continue;let M=d(I),R=M*l,L=C*M,V=y*M,F=2**I,P=(ee,ke)=>{let He=C+ee,me=y+ke;return He>=0&&me>=0&&He<F&&me<F&&x.get(b(I,He,me))===p},B=[T(L,V,R)];P(-1,0)&&B.push(T(L,V+M/2,R)),B.push(T(L,V+M,R)),P(0,1)&&B.push(T(L+M/2,V+M,R)),B.push(T(L+M,V+M,R)),P(1,0)&&B.push(T(L+M,V+M/2,R)),B.push(T(L+M,V,R)),P(0,-1)&&B.push(T(L+M/2,V,R));let O=T(L+M/2,V+M/2,R),q=-1/0;for(let ee of B)q=Math.max(q,w[ee*3+1]);let j=L*l-Kt;if(q<-.3)continue;let X=q<-.05||j>=c.xCrestL&&j+R<=c.xCrestR,ne=X||R>6||z.point(w[O*3],w[O*3+1]*1+.5,w[O*3+2]);for(let ee=0;ee<B.length&&!ne;ee++)ne=z.point(w[B[ee]*3],w[B[ee]*3+1]+.5,w[B[ee]*3+2]);let re=v[X?"main":ne?"mirrored":"unmirrored"];for(let ee=0;ee<B.length;ee++)re.push(O,B[ee],B[(ee+1)%B.length])}let A=new t.Float32BufferAttribute(w,3),_=new t.Float32BufferAttribute(g,3),N=[];for(let I in v){if(!v[I].length)continue;let C=new t.BufferGeometry;C.setAttribute("position",A),C.setAttribute("normal",_),C.setIndex(new t.Uint32BufferAttribute(v[I],1)),N.push({name:I,geometry:C,mainOnly:I!=="mirrored",triangles:v[I].length/3})}return N}var It={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Ai=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Li=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Fi=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Pi=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Ia=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function ln(e,{uniforms:t,names:o,fieldsGlsl:s}){let{THREE:a,renderer:c}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),n=(D,T)=>new a.ShaderMaterial({vertexShader:Ai,fragmentShader:D,uniforms:T,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=[],i=[],d=null,f="",b=(D,T)=>{r.material=D,c.setRenderTarget(T),c.render(r,l)},m=D=>{let T=c.getContext();return c.setRenderTarget(D),T.checkFramebufferStatus(T.FRAMEBUFFER)===T.FRAMEBUFFER_COMPLETE};for(let D of o)t[`tNR_${D}`]={value:null},t[`uMean_${D}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(It.x,It.z,1/It.w,1/It.d)},t.uFieldEdge={value:new a.Vector2(1.5/It.cols,1.5/It.rows)};let p=n(Li,{tN:{value:null},tR:{value:null}}),x=n(Fi,{tA:{value:null}}),k=n(Pi(s),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(It.cols,It.rows)}});i.push(p,x,k),e.passes?.push({root:r,camera:l,mesh:r,materials:i});function E(){let D=p;for(let T of o){let z=t[`tNor_${T}`].value,v=t[`tRgh_${T}`].value,{width:A,height:_}=z.image;if(v.image.width!==A||v.image.height!==_)return!1;let N=new a.WebGLRenderTarget(A,_,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:z.anisotropy});if(h.push(N),D.uniforms.tN.value=z,D.uniforms.tR.value=v,b(D,N),!m(N))return!1;t[`tNR_${T}`].value=N.texture}return!0}function S(){let D=c.getContext(),T=x,z=c.extensions.has("EXT_color_buffer_float"),v=new a.WebGLRenderTarget(1,1,{type:z?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});h.push(v);let A=new Float32Array(4);for(let _=0;_<8&&D.getError()!==D.NO_ERROR;_++);for(let _ of o){if(T.uniforms.tA.value=t[`tAlb_${_}`].value,b(T,v),!m(v)||(A.fill(-1),D.readPixels(0,0,1,1,D.RGBA,D.FLOAT,A),D.getError()!==D.NO_ERROR))return!1;for(let N=0;N<3;N++)if(!(A[N]>5e-4&&A[N]<=1.0001))return!1;t[`uMean_${_}`].value.set(Math.max(A[0],.01),Math.max(A[1],.01),Math.max(A[2],.01))}return!0}function w(){return d||(d=new a.WebGLRenderTarget(It.cols,It.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),h.push(d)),b(k,d),m(d)?(t.tGroundFields.value=d.texture,f=String(t.uTexScale.value),!0):!1}let g=D=>{let T=c.getRenderTarget(),z=!1;try{z=D()}catch(v){console.warn("ground: a prepared texture could not be made, keeping the plain way",v)}return c.setRenderTarget(T),z};return{get loaded(){return o.every(D=>Ia(t[`tAlb_${D}`].value)&&Ia(t[`tNor_${D}`].value)&&Ia(t[`tRgh_${D}`].value))},make(){for(let T of h)T.dispose();h.length=0,d=null,t.tGroundFields.value=null;let D=g(()=>E()&&S());for(let T of o)if(!D)t[`tNR_${T}`].value=null;else for(let z of["tNor","tRgh"])t[`${z}_${T}`].value.dispose();if(!D)for(let T of h.splice(0))T.dispose();return{packed:D,fields:g(w)}},refresh(){d&&t.tGroundFields.value&&f!==String(t.uTexScale.value)&&g(w)},dispose(){for(let D of h)D.dispose();for(let D of i)D.dispose();r.geometry.dispose()}}}var xo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function cn(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:s}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(s.path.xCenter,s.path.width,s.path.width/2-s.path.trackWidth/2)},uDikeX:{value:new t.Vector4(s.dike.xWater,s.dike.xCrestL,s.dike.xCrestR,s.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},c=[];for(let f in xo){let b=xo[f],m=(p,x)=>{let k=e.loadTexture(`${f}_${p}.webp`,{srgb:x});return c.push(k),{value:k}};a[`tAlb_${f}`]=m("albedo",!0),a[`tNor_${f}`]=m("normal",!1),a[`tRgh_${f}`]=m("rough",!1),a[`uGain_${f}`]={value:new t.Vector4(...b.target,b.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=f=>{Object.assign(f.uniforms,a),e.addSharedUniforms(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${_i}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        ${Gi}`).replace("#include <map_fragment>",Bi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let l=ln(e,{uniforms:a,names:Object.keys(xo),fieldsGlsl:un}),n=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let h=!0,i=()=>{let f={};n?.packed&&h&&(f.KD_PACKED=1),n?.fields&&h&&(f.KD_FIELDS=1),JSON.stringify(f)!==JSON.stringify(r.defines||{})&&(r.defines=f,r.needsUpdate=!0)},d=()=>n=null;return e.renderer.domElement.addEventListener("webglcontextrestored",d),{material:r,uniforms:a,textures:c,SETS:xo,prepare(){if(!n){if(!l.loaded)return i();n=l.make(),i()}l.refresh()},usePrepared(f){h=!!f,i()},get prepared(){return{packed:!!(n?.packed&&h),fields:!!(n?.fields&&h)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",d),l.dispose()}}}var _i=`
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
`,un=`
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
`,Gi=`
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
${un}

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
`,Bi=`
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
`;function bo(e){let{THREE:t}=e,o=[],s=[],a=[],c=[],r=[],l=new t.Vector3,n=new t.Vector3,h=new t.Matrix3;return{get triangles(){return o.length/9},add(i,d,f,b=0){let m=i.index?i.toNonIndexed():i,p=m.attributes.position,x=m.attributes.normal;h.getNormalMatrix(d);for(let k=0;k<p.count;k++){l.fromBufferAttribute(p,k);let E=typeof f=="function"?f(l.x,l.y,l.z):f;l.applyMatrix4(d),n.fromBufferAttribute(x,k).applyMatrix3(h).normalize(),o.push(l.x,l.y,l.z),s.push(n.x,n.y,n.z),a.push(E[0],E[1],E[2]),c.push(b),r.push(-1)}},vertex(i,d,f,b,m=0){o.push(i[0],i[1],i[2]),s.push(d[0],d[1],d[2]),a.push(f[0],f[1],f[2]),c.push(m),r.push(b)},build(){let i=new t.BufferGeometry;return i.setAttribute("position",new t.Float32BufferAttribute(o,3)),i.setAttribute("normal",new t.Float32BufferAttribute(s,3)),i.setAttribute("color",new t.Float32BufferAttribute(a,3)),i.setAttribute("aGround",new t.Float32BufferAttribute(c,1)),i.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),i}}}function hn(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:s,FRAME:a,cameraForward:c}=t,r=c(),l=s.yawDeg*Math.PI/180,n=[Math.cos(l),0,-Math.sin(l)],h=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],i=a.height/2/Math.tan(s.fovY*Math.PI/360),d=s.position;function f(m,p){let x=(m-a.width/2)/i,k=(a.height/2-p)/i;return[0,1,2].map(E=>r[E]+n[E]*x+h[E]*k)}let b=1249;return{atDistance(m,p){let x=f(m,b),k=Math.hypot(x[0],x[2]);return[d[0]+x[0]/k*p,d[2]+x[2]/k*p]},heightAt(m,p,x){let k=f(m,b-p);return d[1]+k[1]/Math.hypot(k[0],k[2])*x},onGround(m,p){let x=f(m,p);for(let k=5;k<900;k+=.05){let E=d[0]+x[0]*k,S=d[2]+x[2]*k,w=Math.max(0,o(E,S));if(d[1]+x[1]*k<=w)return[E,w,S]}return null},shoreAlong(m,p,x){let k=f(m,b),E=Math.hypot(k[0],k[2]);for(let S=x;S<400;S+=.05){let w=d[0]+k[0]/E*S,g=d[2]+k[2]/E*S;if(o(w,g)>=p)return[w,g,S]}return null}}}var Hi=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function dn(e,t,o){let{THREE:s,groundHeight:a,ground:c}=e,r=e.rng("terrain-landscape"),l=bo(e),n=bo(e),h=new s.Matrix4,i=[.056,.05,.03],d=(F,P=0)=>[i[0]*F*(1+P*.6),i[1]*F*(1+Math.max(-P,0)*1.2),i[2]*F*(1-P*(P>0?.6:1.4))];function f(F,P,B,O,q,j,X,ne=0,re=l){let ee=[];for(let pe=-O;pe<F+O;pe+=O*r.range(.35,.8))ee.push([pe,O*r.range(.45,.95),r.range(1-q*1.7,1+q*.45)]);let ke=Math.min(.5,q*1.5),He=Math.max(4,Math.ceil(F/P)),me=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Te=[],ze=0;for(let pe=0;pe<=He;pe++){let ie=pe/He*F,Ce=j(ie);for(;ze<ee.length&&ee[ze][0]<ie-O;)ze++;let Ke=.92-ke*1.1;for(let be=ze;be<ee.length&&ee[be][0]<ie+O;be++){let G=(ie-ee[be][0])/ee[be][1];G*G<1&&(Ke=Math.max(Ke,ee[be][2]*(1-ke+ke*Math.sqrt(1-G*G))))}Ke*=.9+.13*c.noise2(ie*.9+X,3.3)+.09*c.noise2(ie*.31+X,9.3);let ot=Math.max(0,Ce.top*Ke),it=(c.noise2(ie*.13+X,8.1)-.5)*B*.5,U=.45+1.1*c.noise2(ie*1.3/O+X,1.7);Te.push({c:d(U*(1-.3*Math.max(ne,0)),ne+.35*c.noise2(ie*.05+X,5.5)),pts:me.map(([be,G],Q)=>{let Me=(c.noise2(ie*.4+Q*7.3+X,Q*3.1)-.5)*B*.16*(G>0?1:0),Ge=be*B+it+Me;return[Ce.x+Ce.out[0]*Ge,G===0?-.2:.3+ot*G,Ce.z+Ce.out[1]*Ge,G]})})}let Ne=new s.Vector3,$e=new s.Vector3,Fe=(pe,ie)=>{let Ce=Te[Math.max(0,pe-1)].pts[ie],Ke=Te[Math.min(He,pe+1)].pts[ie],ot=Te[pe].pts[Math.max(0,ie-1)],it=Te[pe].pts[Math.min(me.length-1,ie+1)];return Ne.set(Ke[0]-Ce[0],Ke[1]-Ce[1],Ke[2]-Ce[2]),$e.set(it[0]-ot[0],it[1]-ot[1],it[2]-ot[2]),Ne.cross($e).normalize(),Ne.toArray()},Ve=(pe,ie)=>re.vertex(Te[pe].pts[ie],Fe(pe,ie),Te[pe].c,Te[pe].pts[ie][3]);for(let pe=0;pe<He;pe++)for(let ie=0;ie<me.length-1;ie++)Ve(pe,ie),Ve(pe+1,ie),Ve(pe+1,ie+1),Ve(pe,ie),Ve(pe+1,ie+1),Ve(pe,ie+1)}Hi.forEach((F,P)=>{let B=F.p,O=Math.hypot(...[0,1].map(ne=>t.atDistance(B[B.length-1][0],F.dist)[ne]-t.atDistance(B[0][0],F.dist)[ne])),q=B[0][0],j=B[B.length-1][0],X=ne=>{let re=1;for(;re<B.length-1&&B[re][0]<ne;)re++;let ee=Math.min(1,Math.max(0,(ne-B[re-1][0])/(B[re][0]-B[re-1][0])));return B[re-1][1]+(B[re][1]-B[re-1][1])*ee};f(O,F.step||1.3,F.depth,F.crown,F.rough,ne=>{let re=q+(j-q)*ne/O,ee=.6*c.noise2(re*.021+P*9.1,4.4)+.4*c.noise2(re*.06+P*5.3,8.8),ke=X(re),He=ke+(F.uneven||0)*(Math.max(ke,0)*1.9+2)*(ee-.45),me=F.dist*(1+.04*Math.sin(re*.011+P)),[Te,ze]=t.atDistance(re,me),Ne=Math.hypot(Te,ze);return{x:Te,z:ze,top:ke===0&&He<=0?0:Math.max(0,t.heightAt(re,He,me)),out:[Te/Ne,ze/Ne]}},P*31.7+5,F.warm,P===0?n:l)});let b=62;for(;b<294;){let F=Math.min(r.range(9,26),297-b),P=r.range(650,1700),B=r.range(6,13),O=F*Math.PI*P/180,q=b,j=r.range(0,500);f(O,P*.008,26,r.range(9,18),.35,X=>{let ne=X/O,re=(q+F*ne)*Math.PI/180,ee=P*(1+.12*(c.noise2(ne*3+j,2.2)-.5)),ke=Math.min(1,ne*9,(1-ne)*9);return{x:Math.sin(re)*ee,z:-Math.cos(re)*ee,top:B*ke*(.55+.7*c.noise2(ne*9+j,6.6)),out:[Math.sin(re),-Math.cos(re)]}},j),b+=F*r.range(.7,1.15)}let m=[0,1,2,3].map(F=>{let P=new s.IcosahedronGeometry(1,1),B=P.attributes.position,O=new s.Vector3;for(let q=0;q<B.count;q++){O.fromBufferAttribute(B,q);let j=.78+.5*c.noise2(O.x*2.1+F*9+O.y*1.3,O.z*2.1+O.y*1.7+20);B.setXYZ(q,O.x*j,O.y*j,O.z*j),O.normalize(),P.attributes.normal.setXYZ(q,O.x,O.y,O.z)}return P});function p(F,P,B,O,q,j,X=0){h.makeRotationY(r.range(0,6.28)).scale(new s.Vector3(O,q,O*r.range(.8,1.2))),h.setPosition(F,P,B),l.add(m[r.int(0,3)],h,d(j*r.range(.8,1.25),X+r.range(0,.4)))}function x(F,P,B,O,q){let j=Math.max(0,a(F,P)),X=Math.sqrt(7/q);for(let ne=0;ne<q;ne++){let re=r.range(-.45,.45);p(F+re*O,j+B*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(re)),P+r.range(-.35,.35)*O,O*r.range(.12,.28)*X,B*r.range(.26,.5)*X,1.15,-.5)}}{let[F,P]=t.atDistance(2240,640),B=t.heightAt(2240,26,640);p(F,B*.45,P,1.3,B*.5,.8);for(let O=0;O<13;O++){let q=r.range(.12,.95),j=1.7*Math.sin(Math.PI*(.12+.8*q));p(F+r.range(-.8,.8)*j,B*q,P,j*r.range(.35,.65),B*r.range(.05,.1),.8)}}for(let[F,P,B,O]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[q,j]=t.atDistance(F,B);x(q,j,t.heightAt(F,P,B)-a(q,j),O,26)}function k(F,P,B,O=0){let q=F/1965;for(let[j,X,ne]of B){let[re,ee]=t.atDistance(j,F*r.range(.98,1.02)),ke=t.heightAt(j,X,F),He=ne*q;p(re,ke*.42,ee,He*.85,ke*.46,P,O);for(let me=0;me<9;me++){let Te=r.range(-1,1);p(re+Te*He*.8,ke*(.84-.42*Te*Te-r.range(0,.12)),ee,He*r.range(.2,.36),ke*r.range(.12,.17),P,O)}}}k(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),k(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let E=1.9,S=new s.Vector3(0,1,0),w=new s.Vector3,g=new s.Vector3,D=new s.Vector3,T=new s.Quaternion;function z(F,P,B,O=640){let q=O/1965,[j,X]=t.atDistance(F,O),ne=t.heightAt(F,P,O),re=B*q,ee=[-X/O,j/O],ke=Math.round(8+B*1.8);for(let He=0;He<ke;He++){let me=r.range(-1,1),Te=me*re*.9,ze=(ne-.4)*Math.sqrt(1-.75*me*me)*r.range(.8,1),Ne=Math.hypot(Te,ze),$e=r.range(.3,.72);w.set(ee[0]*Te,ze,ee[1]*Te).normalize(),h.compose(g.set(j+ee[0]*Te*$e,.3+ze*$e,X+ee[1]*Te*$e),T.setFromUnitVectors(S,w),D.set(.3+.045*Ne,Ne*.28,.3+.045*Ne)),l.add(m[r.int(0,3)],h,d(E*r.range(.85,1.2),1))}}z(1288,23,21),z(1183,6,11),z(1425,7,9),z(1887,23,8);for(let F of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[P,B]=t.atDistance(F,420),O=t.heightAt(F,r.range(19,25),420);for(let q=0;q<4;q++)p(P+r.range(-.12,.12),O*(.45+.15*q),B,.38-.05*q,O*.12,E,1)}k(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),k(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let v=e.CONFIG.MILLS,A=0;for(let F=0;F<900&&A<30;F++){let P=r()<.3,B=-r.range(P?190:420,1100),O=P?r.range(30,420):-r.range(36,140);if(a(O,B)<.3||v.some(j=>Math.hypot(O-j.x,B-j.z)<24))continue;let q=r.range(1.4,3);x(O,B,q,q*r.range(1.2,2.4),7),A++}let _=new s.BoxGeometry(1,1,1),N=(()=>{let F=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(0,1)]),P=new s.ExtrudeGeometry(F,{depth:1,bevelEnabled:!1});return P.translate(0,0,-.5),P.rotateY(Math.PI/2),P})(),I=new s.ConeGeometry(.7071,1,4);I.rotateY(Math.PI/4),I.translate(0,.5,0);let C=(F,P,B,O,q,j,X)=>h.makeRotationY(O).scale(new s.Vector3(q,j,X)).setPosition(F,P,B),y=[.1,.066,.052],M=[.055,.062,.066];function R(F,P,B,O,q,j,X=r.range(-.5,.5)){let[ne,re]=t.atDistance(F,P),ee=Math.max(.3,a(ne,re))-.1,ke=Math.atan2(-ne,-re)+X;o.add(_,C(ne,ee+q/2,re,ke,B,q,O),y,ee),o.add(N,C(ne,ee+q,re,ke,B+.8,j,O+1),M,ee),o.add(_,C(ne+Math.cos(ke)*B*.3,ee+q+j,re-Math.sin(ke)*B*.3,ke,.9,1.6,.9),y,ee)}R(2768,330,11,5,1.5,1.3,.12),R(2840,330,8.4,5.6,1.6,1.6,.2),R(262,690,11,7,2.1,2.4,.5),R(352,660,8,6,2,1.9,-.2),R(60,640,12,7,2,2.2,-.3),R(-180,700,14,9,2.4,3.2,.3),R(3180,600,13,8,2.3,3,-.3);{let F=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(.03,1)]),P=new s.ExtrudeGeometry(F,{depth:1,steps:5,bevelEnabled:!1});P.translate(0,0,-.5);let B=P.attributes.position;for(let ne=0;ne<B.count;ne++)B.setY(ne,B.getY(ne)*(1-.16*(1-4*(B.getZ(ne)+.1)**2)));P.rotateY(Math.PI/2),P.computeVertexNormals();let[O,q]=t.atDistance(1834,166),j=a(O,q)-.1,X=Math.atan2(-O,-q)+1.1;o.add(_,C(O,j+.55,q,X,2.7,1.1,2.3),[.05,.036,.03],j),o.add(P,C(O,j+1,q,X,3.1,1.45,3.1),[.04,.03,.026],j)}for(let[F,P,B]of[[2515,318,8],[2701,300,4.2]]){let[O,q]=t.atDistance(F,P),j=Math.max(.3,a(O,q)),X=Math.atan2(-O,-q);o.add(_,C(O,j+.45,q,X,B,.9,3.2),[.03,.04,.018],j),o.add(N,C(O,j+.9,q,X,B,.4,3.4),[.3,.29,.3],j)}function L(F,P,B,O,q){let[j,X]=t.atDistance(F,P),ne=t.heightAt(F,B,P),re=Math.atan2(-j,-X)+.35;if(o.add(_,C(j,ne*.4,X,re,O,ne*.8,O),q?y:[.05,.03,.03],.4),o.add(I,C(j,ne*.8,X,re,O*1.04,ne*.2,O*1.04),M,.4),!q)return;let ee=O*2.6;o.add(_,C(j+Math.cos(re)*ee,ne*.1,X-Math.sin(re)*ee,re,O*4.2,ne*.2,O*2),y,.4),o.add(N,C(j+Math.cos(re)*ee,ne*.2,X-Math.sin(re)*ee,re,O*4.2,ne*.15,O*2.2),M,.4)}L(1487,700,27,1.3,!1),L(3420,1900,30,4,!0);let V=new s.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:s.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=F=>{e.addSharedUniforms(F),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
varying float vRim;
varying vec3 vTree;
`+vo).replace("#include <color_fragment>",`#include <color_fragment>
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
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:n,treeMaterial:V}}var Ii=[.74,.66,.62],Ni=[.21,.185,.155],ha=[.06,.05,.042];function fn(e,t){let{THREE:o,groundHeight:s,ground:a,CONFIG:c}=e,r=e.rng("terrain-props"),l=bo(e),n=bo(e),h=[],i=new o.BoxGeometry(1,1,1),d=new o.CylinderGeometry(.85,1,1,7),f=new o.Matrix4,b=new o.Matrix4,m=new o.Euler,p=new o.Quaternion,x=(T,z=.18)=>{let v=1+r.range(-z,z);return T.map(A=>A*v)},k=(T,z,v,A,_,N,I,C,y,M,R=0,L=0,V=0)=>{b.compose(new o.Vector3(_,N,I),p.setFromEuler(m.set(R,L,V)),new o.Vector3(C,y,M)).premultiply(f),T.add(z,b,v,A)},E=(T,z,v,A,_=0,N=0)=>f.compose(new o.Vector3(T,z,v),p.setFromEuler(m.set(_,A,N,"YXZ")),new o.Vector3(1,1,1)),S=(T,z)=>Math.atan2(-T,-z);m.order="XYZ";function w(T,z,v,A){let[_,N,I]=t.onGround(T,z);E(_,N-.1,I,S(_,I)+A),m.order="XYZ";let C=v,y=(...M)=>k(n,i,x(Ii,.06),N,...M);for(let M of[-1,.45,1]){let R=M*(C/2-.12);y(R,.21,.2,.07,.46,.07),y(R,.42,-.25,.07,.9,.06,-.16),y(R,.41,0,.05,.06,.5)}for(let M=0;M<4;M++)y(0,.455,.2-M*.13,C,.03,.1);y(0,.41,.26,C,.09,.03),y(0,.84,-.31,C,.11,.03,-.16),h.push({what:"bench",x:_,z:I,radius:C/2+.4})}w(790,1289,2.4,.25),w(1171,1291,3,-.05);{let[,,T]=t.shoreAlong(1313,0,40),[z,v]=t.atDistance(1313,T-.7);E(z,0,v,S(z,v)+.12,0,.02),m.order="XYZ";for(let A=0;A<4;A++)k(l,i,x(Ni),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-A*.24,2.5+r.range(-.15,.15),.045,.21);for(let A of[-1,.05,1])for(let _ of[-.3,.32])k(l,d,x(ha),0,A,-.05,_,.05,.5,.05);h.push({what:"jetty",x:z,z:v,radius:1.25})}{let z=c.LAYOUT.path.xCenter-1.25,v=s(z,-188);E(z,v,-188,.05),m.order="XYZ";for(let A of[-1,1])k(n,i,x(ha),v,A*.6,.66,0,.13,1.35,.13);for(let A=0;A<6;A++)k(n,i,x(ha),v,0,.26+A*.19,0,1.15,.183,.05);k(n,i,x(ha),v,0,.72,.05,1.3,.11,.05,0,0,.7),h.push({what:"gate",x:z,z:-188,radius:1.2})}for(let[T,z,v,A]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let _=s(T,z);E(T,_,z,r.range(0,3)),m.order="XYZ",k(n,d,x([.075,.066,.055]),_,0,v/2-.12,0,.055,v,.055,A,0,A*.6),h.push({what:"post",x:T,z,radius:.15})}let g=[0,1,2].map(T=>{let z=new o.IcosahedronGeometry(1,0),v=z.attributes.position;for(let A=0;A<v.count;A++){let _=.75+.45*a.noise2(v.getX(A)*3+T*11,v.getZ(A)*3+v.getY(A)*5+9);v.setXYZ(A,v.getX(A)*_,v.getY(A)*_*.65,v.getZ(A)*_)}return z.computeVertexNormals(),z});for(let T=0,z=0;T<420&&z<12e3;z++){let v=6-62*Math.pow(r(),1.4),A=c.LAYOUT.path.xCenter+r.range(-1.35,1.35),_=a.pathMask(A,v);if(r()>.06+3.2*_*(1-_)+.35*_)continue;let N=.01+.045*Math.pow(r(),3.5),I=s(A,v);E(A,I+N*.1,v,r.range(0,6.28)),m.order="XYZ";let C=r.range(.75,1.15);k(n,g[T%3],[.27*C,.21*C,.18*C],I,0,0,0,N,N,N*r.range(.7,1.3)),T++}let D=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return D.name="terrain props",D.onBeforeCompile=T=>{e.addSharedUniforms(T),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},D.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:n,material:D,places:h}}var Vi=1500;async function Wi(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.Group;c.name="terrain";let r=(T,z,v,A,{order:_=0,parent:N=c,tall:I=1.8}={})=>{let C=R=>{let L=new t.Mesh(R,v);return L.name=T,L.renderOrder=_,A&&L.layers.set(a.MAIN_ONLY),N.add(L),L},y=Hs(t,z,e.eye,Vi,{grow:R=>R*I+.5}).map(R=>({mesh:C(R.geometry),block:R.block}));if(y.length===1)return e.culler.add(y[0].mesh,y[0].block),[y[0].mesh];z.boundingSphere||z.computeBoundingSphere();let M=C(z);return e.culler.addSet(M,y),[M,...y.map(R=>R.mesh)]},l=cn(e),n=new t.PlaneGeometry(1,1);e.buildShader?.(l.material,n),n.dispose();let h=[],i=new t.Group;i.name="ground",c.add(i);for(let T of rn(e)){let z=r(`ground ${T.name}`,T.geometry,l.material,T.mainOnly,{order:10,parent:i});T.name==="unmirrored"&&h.push(...z)}let d=hn(e),f=fn(e,d),b=dn(e,d,f.dry),m=e.mirrorNeed,[p,x]=Is(t,b.trees.build(),(T,z,v,A,_,N,I,C,y)=>m.point(T,z,v)||m.point(A,_,N)||m.point(I,C,y)||m.point((T+A+I)/3,(z+_+C)/3,(v+N+y)/3)||m.point((T+A)/2,(z+_)/2,(v+N)/2)||m.point((A+I)/2,(_+C)/2,(N+y)/2)||m.point((I+T)/2,(C+z)/2,(y+v)/2)),k=[],E=[];if(p&&E.push(...r("far trees",p,b.treeMaterial,!1,{tall:3})),x){let T=r("far trees",x,b.treeMaterial,!0,{tall:3});E.push(...T),k.push(...T)}E.push(...r("right wood",b.wood.build(),b.treeMaterial,!0,{tall:3})),k.push(...h);let S=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(c);let w=l.uniforms,g=(T,z,v)=>s.define({id:`terrain.${T}`,tab:"Terrain",label:z,...v});g("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:T=>w.uPathVis.value=T}),g("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:T=>w.uGroundTint.value.setRGB(...T)}),g("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:T=>w.uTexScale.value=T}),g("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:T=>w.uWetness.value=T});let D=(T,z,v,A)=>g(T,z,{min:0,max:1,step:.01,value:A,onChange:_=>v.value=_});return D("trackPatches","Track: grain gathered into damp and dry patches",w.uTrackPatches,0),D("trackRagged","Track: wandering edges and middle strip",w.uTrackRagged,0),D("bankLip","Far bank waterline: lighter, broken lip",w.uBankLip,0),D("ditchRim","Right ditch: rough near bank hides water",w.uDitchRim,1),g("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:T=>{for(let z of E)z.userData.on=T>.001,z.scale.y=Math.max(T,.001)}}),{group:c,ground:i,places:f.places,groundMaterial:l,update(){if(l.prepare(),m.lean!==S){S=m.lean;for(let T of k)T.layers.set(S?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(c),c.traverse(T=>T.geometry&&T.geometry.dispose()),l.material.dispose(),l.dispose(),b.treeMaterial.dispose(),f.material.dispose();for(let T of l.textures)T.dispose()}}}var Ka={};lo(Ka,{TEXTURED:()=>ma,create:()=>o0});var ct=to(Ot()),jt=e=>e.isVector3?e:new ct.Vector3(e[0],e[1],e[2]),da=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,s,a,c=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(s,a);let r=c*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,s,a,c,r){let l=new ct.Vector3().subVectors(s,t).cross(new ct.Vector3().subVectors(a,o)).normalize(),n=[t,o,s,t,s,a],h=[0,1,2,0,2,3];n.forEach((i,d)=>this.vert(i,l,c[h[d]][0],c[h[d]][1],r))}beam(t,o,s=[1,0,0],a={}){let c=t.map(jt),r=c.length,l=[],n=[],h=this.rnd()*3,i=this.rnd()*3,d=.86+.14*this.rnd();for(let f=0;f<r;f++){let b=new ct.Vector3().subVectors(c[Math.min(r-1,f+1)],c[Math.max(0,f-1)]).normalize(),m=jt(Array.isArray(s[0])||s[0]?.isVector3?s[f]:s),p=m.clone().addScaledVector(b,-m.dot(b)).normalize(),x=new ct.Vector3().crossVectors(b,p),[k,E]=typeof o=="function"?o(f/(r-1)):o,S=(w,g)=>c[f].clone().addScaledVector(p,w*k/2).addScaledVector(x,g*E/2);l.push([S(-1,-1),S(1,-1),S(1,1),S(-1,1)]),f&&(h+=c[f].distanceTo(c[f-1])),n.push([h/this.tile,k/this.tile,E/this.tile])}for(let f=0;f<r-1;f++)for(let b=0;b<4;b++){let m=(b+1)%4,p=n[f][1+b%2],x=i+b*.27;this.quad(l[f][b],l[f][m],l[f+1][m],l[f+1][b],[[x,n[f][0]],[x+p,n[f][0]],[x+p,n[f+1][0]],[x,n[f+1][0]]],d)}if(!a.open){let f=[[0,0],[.1,0],[.1,.1],[0,.1]],b=l[0],m=l[r-1];this.quad(b[3],b[2],b[1],b[0],f,d),this.quad(m[0],m[1],m[2],m[3],f,d)}}box(t,o,s,a,c){let r=jt(t),[l,n]=c?c.map(jt):[new ct.Vector3(1,0,0),new ct.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(n,-s/2),r.clone().addScaledVector(n,s/2)],[o,a],l)}pole(t,o,s,a,c=7,r={}){let l=jt(t),n=jt(o),h=new ct.Vector3().subVectors(n,l),i=h.length();h.normalize();let d=Math.abs(h.y)>.9?new ct.Vector3(1,0,0):new ct.Vector3(0,1,0);d.addScaledVector(h,-d.dot(h)).normalize();let f=new ct.Vector3().crossVectors(h,d),b=this.rnd()*3,m=this.rnd()*3,p=.86+.14*this.rnd(),x=r.segs??1,k=r.bend??0,E=(S,w)=>{let g=w/x,D=S/c*Math.PI*2,T=s+(a-s)*g,z=d.clone().multiplyScalar(Math.cos(D)).addScaledVector(f,Math.sin(D)),v=l.clone().addScaledVector(h,i*g).addScaledVector(z,T);return v.y-=k*4*g*(1-g),[v,z,b+S/c*6.28*s/this.tile,m+i*g/this.tile]};for(let S=0;S<x;S++)for(let w=0;w<c;w++){let g=[E(w,S),E(w+1,S),E(w+1,S+1),E(w,S+1)];for(let D of[0,1,2,0,2,3])this.vert(g[D][0],g[D][1],g[D][2],g[D][3],p)}for(let S=1;S<c-1;S++){for(let w of[0,S+1,S])this.vert(E(w,0)[0],h.clone().negate(),w*.03,0,p);for(let w of[0,S,S+1])this.vert(E(w,x)[0],h,w*.03,0,p)}}grid(t,o,s,{wrap:a=!1,flip:c=!1}={}){let r=[];for(let f=0;f<=o;f++)for(let b=0;b<=t;b++)r.push(s(b,f));let l=(f,b)=>r[b*(t+1)+f],n=r.map(()=>new ct.Vector3),h=[],i=new ct.Vector3,d=new ct.Vector3;for(let f=0;f<o;f++)for(let b=0;b<t;b++){let m=f*(t+1)+b,p=[m,m+1,m+t+2,m+t+1];for(let x of[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]){let k=c?[x[0],x[2],x[1]]:x;i.subVectors(r[k[1]].p,r[k[0]].p),d.subVectors(r[k[2]].p,r[k[0]].p);let E=i.clone().cross(d);if(!(E.lengthSq()<1e-14)){for(let S of k)n[S].add(E);h.push(k)}}}if(a)for(let f=0;f<=o;f++){let b=n[f*(t+1)],m=n[f*(t+1)+t];b.add(m),m.copy(b)}for(let f of n)f.normalize();for(let f of h)for(let b of f)r[b].tint&&(this.tint=r[b].tint),this.sheltered=!!r[b].sheltered,this.vert(r[b].p,n[b],r[b].u,r[b].v,r[b].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,s,a=[0,0,1],c=[1,0,0],r=20,l=6){let n=jt(t),h=jt(a),i=jt(c),d=new ct.Vector3().crossVectors(h,i);this.grid(r,l,(f,b)=>{let m=f/r*Math.PI*2,p=b/l*Math.PI*2,x=i.clone().multiplyScalar(Math.cos(m)).addScaledVector(d,Math.sin(m));return{p:n.clone().addScaledVector(x,o+s*Math.cos(p)).addScaledVector(h,s*Math.sin(p)),u:m,v:p}})}get triangles(){return this.pos.length/9}geometry(){let t=new ct.BufferGeometry;return t.setAttribute("position",new ct.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new ct.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new ct.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new ct.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new ct.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:mn,sin:pn,cos:Oi,min:vn,max:$t,abs:Fo,floor:gn,sqrt:qi,pow:xl}=Math,Yt=(e,t,o)=>vn(o,$t(t,e)),Po=(e,t,o)=>e+(t-e)*o,so=(e,t,o)=>{let s=Yt((o-e)/(t-e),0,1);return s*s*(3-2*s)},Nt={from:-.05,past:.03,over:1.045};function wn({width:e=256,height:t=2048,length:o=11.9,wide:s=2.1,bars:a=32,rnd:c=Math.random,worn:r=1}={}){let l=new Uint8Array(e*t*4),n=s*Nt.over,h=o+Nt.past-Nt.from,i=1/Nt.over,d=-Nt.from/h,f=1-Nt.past/h,b=64,m=Float32Array.from({length:b*b},()=>c()),p=(_,N)=>{let I=gn(_),C=gn(N),y=_-I,M=N-C,R=I&b-1,L=I+1&b-1,V=(C&b-1)*b,F=(C+1&b-1)*b,P=y*y*(3-2*y),B=M*M*(3-2*M);return Po(Po(m[V+R],m[V+L],P),Po(m[F+R],m[F+L],P),B)},x=[1/3,2/3,1].map((_,N)=>({u:_*i,w:.07*(N===2?1.1:.9+.3*c())/n,bow:.012*r*(c()-.5),ph:c()*6})),k=Array.from({length:a},(_,N)=>{let I=N===0||N===a-1;return{v:Po(d+.004,f-.003,N/(a-1))+(I?0:r*(c()-.5)*.12/h),w:.064*(.75+.5*c())/h,tilt:r*(c()-.5)*.09/h,over:i+(.02+c()*.05)/n}}),E=.905*i,S=o-.5,w=1.75,g=.62,D=2.45,T=_=>{let N=(1.1-qi($t(0,1.21-.4*_)))/.2;return(1-N)*(1-N)*w+2*N*(1-N)*D+N*N*g},z=_=>S-.16*pn(mn*_),v=[.31,.62].map(_=>_*E),A=Array.from({length:e},(_,N)=>{let I=Yt((N+.5)/e/E,0,1);return{hub:T(I),tip:z(I)}});for(let _=0;_<t;_++){let N=(_+.5)/t,I=(N-d)*h,C=k.filter(M=>(Fo(N-M.v)-Fo(M.tilt)*.5)*t<M.w*t*.95+3),y=.006*i*(.5+.5*Oi(N*t*(2*mn)/(t/16)));for(let M=0;M<e;M++){let R=(M+.5)/e,L=0,V=0;if(N>=d-.002&&N<=f+.004){for(let pe of x){let ie=Fo(R-(pe.u+pe.bow*pn(N*9+pe.ph)))*e,Ce=pe.w*e/2;L=$t(L,Yt(Ce-ie+.5,0,1)),V=$t(V,1-so(Ce*.6,Ce*1.9+1.5,ie))}V=$t(V,1-so(1.5,5,R*e))}for(let pe of C){if(R>pe.over)continue;let ie=Fo(N-(pe.v+pe.tilt*(R-.5)))*t,Ce=pe.w*t/2;L=$t(L,Yt(Ce-ie+.5,0,1)),V=$t(V,1-so(Ce*.6,Ce*1.9+2,ie))}let{hub:F,tip:P}=A[M],B=Yt((E-y-R)*e+.5,0,1),O=Yt((I-F)/h*t+.5,0,1),q=Yt((P-I)/h*t+.5,0,1),j=B*O*q,X=vn((E-y-R)*n,R*n+.03,I-F,P-I),ne=1-so(.035,.06,X),re=0;for(let pe of v)re=$t(re,1-so(.012,.028,Fo(R-pe)*n));let ee=.985+.03*(p(M*.9,_*.9)-.5)+.012*(((M>>1)+(_>>1))%2),ke=.86+.14*so(.15,.75,p(R*5.5+3.1,N*14+1.7)*.6+p(R*1.9,N*46)*.4),He=1-.16*(1-so(0,.9,I-F))-.07*(1-so(0,.25,X)),me=1-.05*V,Te=ee*ke*He*me*(1-.07*re)*(1-.05*ne),ze=.8+.4*p(R*40+9,N*300+5),Ne=.78+.22*p(R*9+7,N*60+2),$e=j*Ne*ke*(1-.45*ne)*(1-.4*re)*(1-.72*V),Fe=(_*e+M)*4,Ve=$t(j,L);l[Fe]=Yt(Po(ze,Te,j),0,1)*255,l[Fe+1]=j*255,l[Fe+2]=Yt($e,0,1)*255,l[Fe+3]=Ve*255}}return{data:l,width:e,height:t}}var xn=to(Ot());var{PI:rt,sin:bt,cos:et,min:Oa,max:Io,abs:Ho,pow:ko,round:bn}=Math,no=(e,t,o)=>Oa(o,Io(t,e)),Je=(e,t,o)=>e+(t-e)*o,Vt=(e,t,o)=>{let s=no((o-e)/(t-e),0,1);return s*s*(3-2*s)},xe=(e,t,o)=>new xn.Vector3(e,t,o);function qa(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let s=0;for(;e[s+1][0]<t;)s++;let[a,c]=e[s],[r,l]=e[s+1],n=r-a,h=s?(l-e[s-1][1])/(r-e[s-1][0]):(l-c)/n,i=s+2<o?(e[s+2][1]-c)/(e[s+2][0]-a):(l-c)/n,d=(t-a)/n,f=d*d,b=f*d;return(2*b-3*f+1)*c+(b-2*f+d)*n*h+(-2*b+3*f)*l+(b-f)*n*i}}var kt=2.2,Ui=qa([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function kn(e,t,{dome:o=0,flat:s=2.4,w:a=1,h:c=1,drop:r=0,droop:l=0}={}){let n=e.hub-2.24,h=d=>t*Ui(Je(2.2,11.65,(d-kt)/(n-kt)));return{k:t,top:n,R:h,profile:d=>Je(ji(d),.96*ko(Io(0,1-ko(d,s)),.5),o*Vt(0,.2,d)),capW:t*a,capH:c,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:d=>h(d)*et(rt/8)}}function Mn(e,t,o){let s=e-bn(e/(rt/4))*(rt/4),a=t*et(rt/8)/et(s),c=t*(1-o),r=no(.5+(c-a)/(2*.022*t),0,1);return Je(c,a,r)-.022*t*r*(1-r)}function Sn(e,t,o,{cols:s=12,rows:a=40,off:c=[0,0],tip:r=[0,0],relief:l=1}){let n=s*8,h=(m,p,x)=>{let k=no((x-kt)/(t.top-kt),0,1);return xe(c[0]+r[0]*k+bt(m)*p,x,c[1]+r[1]*k+et(m)*p)},{top:i,R:d}=t,f=[[.62,kt+.3],[.5,kt+.06],[.3,kt-.03],[.12,kt-.02],[.02,kt+.06]],b=a+f.length;return e.grid(n,b,(m,p)=>{let x=m/n*rt*2,k=m%n/n,E,S=0;if(p<f.length)S=f[p][0],E=f[p][1];else{let y=(p-f.length)/a;E=Je(kt+.16,i,y)}let w=k*8,g=o(w*2.2+3,E*.7)-.5,D=o(w*9,E*2.6+40)-.5,T=p<f.length?(o(w*14,90)-.5)*.18*l:0,z=Mn(x,d(Io(E,kt)),.012)-S+(g*.13+D*.05)*l,v=Je(.55,1,Vt(0,1.5,i-E)),A=p<f.length-1?.55:Je(.85,1,Vt(0,.5,E-kt)),_=.78+.45*(o(w*6+7,E*.22)-.5)+.6*(o(w*1.3,E*.35+20)-.5),N=o(w*.9+60,E*.22+5)-.5,I=[1+.7*N,1,1+1.1*N],C=.5*(o(w*1.7+11,E*.45)-.5);return{p:h(x,z,E+T),u:m/n*14+C,v:E/2,k:Oa(1.1,_)*v*A,tint:I,sheltered:p<f.length}},{wrap:!0}),h}function Tn(e,t,{off:o=[0,0],cols:s=4}){let a=s*8,c=[-.6,0,.5,1.3,kt+.32];e.grid(a,c.length-1,(r,l)=>{let n=r/a*rt*2,h=c[l],i=n-bn(n/(rt/4))*(rt/4),d=t.k*Je(5.42,5.25,no(h/kt,0,1))*et(rt/8)/et(i);return{p:xe(o[0]+bt(n)*d,h,o[1]+et(n)*d),u:r/a*16,v:h/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function zn(e,t,{off:o=[0,0],front:s=0}){let c=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,n)=>{let h=l/48*rt*2,i=Mn(h,r[n]*t.k*1.01,.04);return{p:xe(o[0]+bt(h)*i,c[n],o[1]+et(h)*i),u:l/48*14,v:c[n]/1.5,k:[.6,1,.9,.55][n]*Je(1,.3,Vt(.9,.975,et(h-s+.12))),sheltered:!0}},{wrap:!0})}function _o(e,t,o){let s=t*rt/180,a=xe(bt(s),0,et(s)),c=xe(et(s),0,-bt(s));return{N:a,X:c,at(r,l,n=0,h=null){let i=(h??(l<kt?e.k*Je(5.42,5.25,l/kt)*et(rt/8):e.apothem(l)))+n;return xe(o[0],l,o[1]).addScaledVector(a,i).addScaledVector(c,r)}}}var Ua=[.7,.68,.61],Va=[.12,.09,.06],Ki=[.035,.034,.036];function Go(e,t,o,s,a,c,r){let l=o.at(s,a-r/2,0),n=o.at(s,a+r/2,0),h=Io(l.clone().sub(o.at(0,a,0,0)).dot(o.N),n.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,i=(b,m,p=0)=>o.at(b,m,p,h),d=xe(0,1,0);t.color=[.055,.044,.035],t.beam([i(s,a-r/2-.1,-.3),i(s,a+r/2+.1,-.3)],[c+.2,.62],o.X),e.color=Ki,e.beam([i(s,a-r/2,.012),i(s,a+r/2,.012)],[c,.03],o.X),e.color=Va;let f=.065;for(let b of[-1,1])e.beam([i(s+b*c/2,a-r/2,.03),i(s+b*c/2,a+r/2,.03)],[f,.06],o.X);e.beam([i(s-c/2-.03,a+r/2,.03),i(s+c/2+.03,a+r/2,.03)],[f,.06],d),e.beam([i(s-c/2-.1,a-r/2-.03,.06),i(s+c/2+.1,a-r/2-.03,.06)],[.09,.14],d),e.beam([i(s,a-r/2,.03),i(s,a+r/2,.03)],[.035,.035],o.X),e.beam([i(s-c/2,a,.03),i(s+c/2,a,.03)],[.035,.035],d),e.color=[.78,.58,.32],e.beam([i(s,a-r*.4,.05),i(s,a-r*.05,.05)],[c*.42,.02],o.X),t.beam([i(s+c/2+.28,a-r/2,.03),i(s+c/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([i(s-c/2-.22,a+r/2+.17,.06),i(s+c/2+.22,a+r/2+.17,.06)],[.08,.34],d)}function Cn(e,t,o,s,a,c){let r=xe(0,1,0);e.detail=t.detail=o.detail=.45;let l=(S,w,g,D)=>{let T=s.k*5.4*et(rt/8)+.03,z=(A,_,N=0)=>S.at(A,_,N,T);t.color=[.06,.047,.037];let v=5;for(let A=0;A<v;A++){let _=w-D/2+(A+.5)*D/v;t.beam([z(_,.28,0),z(_,.28+g,0)],[D/v-.015,.06+.012*(A%2)],S.X)}for(let A of[.65,.28+g-.4])t.beam([z(w-D/2,A,.05),z(w+D/2,A,.05)],[.13,.05],r);e.color=Va;for(let A of[-1,1])e.beam([z(w+A*(D/2+.05),.1,.03),z(w+A*(D/2+.05),.33+g,.03)],[.1,.12],S.X);e.beam([z(w-D/2-.12,.35+g,.03),z(w+D/2+.12,.35+g,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let A=0;A<7;A++)o.beam([z(w-D/2-.45,.22,.14+A*.2),z(w+D/2+.45,.22,.14+A*.2)],[.18,.05],S.N);for(let A of[-1,0,1])o.beam([z(w+A*(D/2+.2),.1,.05),z(w+A*(D/2+.2),.1,1.4)],[.12,.16],S.X);o.beam([z(w-D/2-.2,.08,1.62),z(w+D/2+.2,.08,1.62)],[.3,.07],S.N)},n=_o(s,45,a);l(n,1.3,1.85,1),l(_o(s,225,a),0,1.85,1.1),Go(e,t,n,.12,3.95,.62,.68),Go(e,t,n,0,6.75,.55,.6),Go(e,t,_o(s,180,a),.1,5.2,.55,.62),Go(e,t,_o(s,270,a),0,4.4,.6,.66),Go(e,t,_o(s,225,a),0,5.6,.6,.66),e.detail=.6;let h=.52,i=S=>[n.at(S,0,1,s.k*5.42*et(rt/8)),n.at(S,3.95,.12)],[d,f]=i(-.4),[b,m]=i(.4);for(let[S,w,g]of[[0,h,[.5,.48,.42]],[h,1,Va]]){e.color=g;for(let[D,T]of[[d,f],[b,m]])e.beam([D.clone().lerp(T,S),D.clone().lerp(T,w)],[.06,.1],n.X);for(let D=1;D<14;D++){let T=D/14;T>S&&T<=w&&e.pole(d.clone().lerp(f,T),b.clone().lerp(m,T),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(n.at(-1.15,1.35,.75,s.k*5),n.at(-.85,4.75,.14),.028,.022,5);let{n:p,r:x}=c,k=(S,w,g)=>xe(0,w,0).addScaledVector(x,S).addScaledVector(p,g);e.detail=.75,e.color=[.6,.57,.5],e.pole(k(-5.5,.2,3.5),k(-4.7,3.75,3.15),.075,.06,7),e.pole(k(-5.65,1.75,3.45),k(-5,1.1,3.4),.04,.04,6);let E=-4.35;for(let S of[4.9,5.5])e.beam([k(E,-.2,S),k(E,.5,S)],[.2,.14],x);e.beam([k(E-.35,.5,5.2),k(E+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([k(-4,.3,5.3),k(-3.2,1.45,5.2)],[.42,.3],p),e.color=Ua,e.beam([k(-3.2,1.45,5.2),k(-2.95,2,5.2)],[.3,.24],p)}function Rn(e,t,o,s,a){t.detail=e.detail=.7;let c=[];for(let r=0;r<9;r++){let l=rt*.5+rt*(r+.5)/9;c.push([et(l-rt/2+rt/2)*9.6,-bt(l-rt/2)*9.6])}c.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of c){let n=xe(0,0,0).addScaledVector(s.r,r).addScaledVector(s.n,l),h=a(n.x,n.z);t.color=[.2,.165,.13],t.pole([n.x,h-.5,n.z],[n.x,h+.2,n.z],.13,.12,8),e.color=Ua,e.pole([n.x,h+.2,n.z],[n.x,h+.36,n.z],.128,.11,8)}}function En(e,t,o,s){let{n:a,r:c}=t,{rnd:r}=e,l=(f,b,m)=>{let p=xe(0,0,0).addScaledVector(c,f).addScaledVector(a,m);return p.y=o(p.x,p.z)+b,p},n=xe(0,1,0);e.detail=.4;let h=s*3.6,i=s*7.8;e.color=[.06,.045,.035],e.beam([l(h,1.1,2.6),l(i,.55,2.6)],f=>[Je(3,1.7,f),2.4],n),e.color=[.075,.05,.036],e.beam([l(h-s*.3,2.75,2.6),l((h+i)/2,1.95,2.6),l(i+s*.35,1.35,2.7)],[2.9,.16],a);for(let f=0;f<6;f++){let b=-s*(5.1+f*.45);e.color=[.1,.07,.05].map(m=>m*r.range(.7,1.2)),e.beam([l(b,-.2,3.2),l(b+r.range(-.1,.1),r.range(.7,1.5)*(1-f*.09),3.2)],[.5,.9],c)}e.color=[.13,.1,.075];let d=null;for(let f=0;f<13;f++){let b=-11+f*1.85+r.range(-.3,.3),m=r.range(.95,1.35),p=6.6+r.range(-.25,.25);if(e.beam([l(b,-.3,p),l(b+r.range(-.12,.12),m,p)],[.14,.12],c),d&&r()<.8)for(let x of[.45,.85])e.beam([l(d[0],x,d[1]),l(b,x+r.range(-.12,.08),p)],[.09,.05],n);d=[b,p]}}var ji=qa([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),xt=3.05,yn=(e,t)=>e-.62*t*t*Vt(0,xt,e),Wa=-5.45;function Bo(e,t){let o=no((-t-1)/4.45,0,1),s=ko(1-ko(o,6),.5),a=e.capW*Je(3.42,3.16,Vt(-1,xt,t))*s,c=qa([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*c*ko(1-ko(o,7),.62)}}function Dn(e,t,o,s,a,{slices:c=40,across:r=40,dx:l=0,relief:n=1,hero:h=!0}){let i=s.eave,d=w=>i-s.droop*w,f=(w,g,D=0)=>{let{w:T,h:z}=Bo(s,w),v=1-Ho(g),A=v<=0?0:.5-.5*et(rt*v),_=s.profile(A)*T*(g<0?-1:1);return xe(l+_*(1-D/3),d(w)+A*z*(1-D/4),yn(w,A))},b=w=>{let g=1-w/c;return Je(xt,Wa,g*(1.6-.6*g))};e.detail=0;let m=[];for(let w=0;w<=c;w++)m.push(b(w));m[0]=Wa+.001,e.grid(r,c,(w,g)=>{let D=w/r*2-1,T=f(m[g],D),z=m[g],v=no((T.y-i)/3.9,0,1),A=(a(T.z*1.1+5,D*4+50)-.5)*.14+(a(T.z*4+9,D*11+70)-.5)*.05,_=xe(l,i+1.2,no(T.z,-3,1.5)),N=T.clone().sub(_).normalize();T.addScaledVector(N,A*n),(w===0||w===r)&&(T.y+=(a(T.z*5,33)-.5)*.12*n);let I=.84+.3*(a(T.z*3+2,D*1.5+8)-.5)+.25*(a(T.z*.8,D*2+15)-.5),C=z>-3?z/2:-1.5-(rt/2-Math.atan2(Ho(T.x-l)+1e-4,-(z+3)))*1.6;return{p:T,u:C,v:v*2.4,k:Oa(1,I)*Je(.8,1,Vt(0,.12,v))}},{flip:!0}),e.grid(r,2,(w,g)=>{let D=w/r*2-1,T=f(xt,D,g===0?0:.32);return T.z+=[0,.03,-.45][g],{p:T,u:D*3,v:g*.15,k:[.9,.7,.5][g],sheltered:!0}},{flip:!0}),e.grid(1,c,(w,g)=>{let{w:D}=Bo(s,m[g]);return{p:xe(l+(w?1:-1)*D*.985,d(m[g])+.03,m[g]),u:w,v:m[g]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let p=h?13:5,x=Bo(s,xt).w*.95,k=Bo(s,xt).h,E=w=>{let g=0,D=1,T=Ho(w)/(Bo(s,xt).w*.965);for(let z=0;z<18;z++){let v=(g+D)/2;s.profile(v)>T?g=v:D=v}return g*k*.985};for(let w=0;w<p;w++){let g=Je(-x,x,w/p),D=Je(-x,x,(w+1)/p),T=xt-.34+(h?.03*(w%2):0),z=.8+.2*a(w*3.3,4);t.color=[.066*z,.051*z,.039*z];let v=d(xt)-.12-.12*Vt(x,x*.6,Ho(g+D)/2),A=xe(l+g,v,T),_=xe(l+D,v,T),N=M=>yn(xt,M/k)-xt,I=xe(l+D,d(xt)+E(D),T+N(E(D))),C=xe(l+g,d(xt)+E(g),T+N(E(g))),y=w*.37;if(t.quad(A,_,I,C,[[y,0],[y+.13,0],[y+.13,(I.y-v)/2],[y,(C.y-v)/2]]),h){let M=xe(0,0,-.04);t.quad(_,_.clone().add(M),I.clone().add(M),I,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(A.clone().add(M),A,C,C.clone().add(M),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let S=(w,g,D,T,z,v)=>{o.color=v;let A=14,_=xe(l+w,g,xt+.32),N=xe(0,0,1),I=C=>{let y=C/A*rt*2,M=.62-.38*et(y)*z;return xe(_.x+et(y)*D,g+bt(y)*T*M+.12*et(y)*z,_.z)};for(let C=0;C<A;C++)for(let y of[_,I(C),I(C+1)])o.vert(y,N,0,0)};t.color=[.05,.04,.032],t.detail=h?.3:.4,t.beam([xe(l-x*.72,i+.22,xt+.2),xe(l,i+.24,xt+.24),xe(l+x*.72,i+.22,xt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,h&&(S(-.62,i+.22,.72,.36,-1,[.6,.55,.52]),S(1.3,i+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([xe(l-x*.84,i+.02,xt+.3),xe(l+x*.84,i+.02,xt+.3)],[.06,.03],[0,1,0]))}function An(e,t,o,{dx:s=0,layout:a={},hero:c=!0,sides:r=7,fat:l=1}){let n={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},h=o.eave,i=[.22,.18,.14],d=(S,w,g)=>S.clone().addScaledVector(w.clone().sub(S).normalize(),-g);e.color=i,e.detail=.15;let f=xe(s,.55,n.foot),b=o.hub-1.12;e.beam([xe(s-n.spruit,b,n.spruitZ),xe(s,b,n.spruitZ),xe(s+n.spruit,b,n.spruitZ)],S=>{let w=1-Ho(S-.5);return[.34*l*(.4+.6*w),.36*l*(.4+.6*w)]},[0,0,1]);let m=h+.3;e.beam([xe(s-n.short,m,n.shortZ),xe(s+n.short,m,n.shortZ)],[.28*l,.28*l],[0,0,1]);let p=xe(s,h+.75,Wa+1);e.shade=(S,w)=>Je(.62,1,Vt(0,1.4,h+.2-w)),e.pole(f.clone().add(xe(0,-.1,-.12)),p,.24*l,.17*l,r+1,{segs:c?4:1}),e.shade=null;for(let S of[-1,1]){e.detail=.2;let w=xe(s+S*(n.spruit-.3),b,n.spruitZ-.2),g=f.clone().add(xe(S*.22,.05,.1));e.pole(g,d(w,g,.5),.135*l,.115*l,r,{segs:c?4:1,bend:.1}),e.detail=.35;let D=xe(s+S*(n.short-.25),m,n.shortZ-.18),T=f.clone().lerp(p,.09).add(xe(S*.2,0,0));e.pole(T,d(D,T,.45),.105*l,.09*l,r,{segs:c?3:1,bend:.05})}if(!c&&!a.wheel)return;e.detail=c?.55:.5;let x=xe(s,1.35,n.foot-.35),k=.42,E=c?16:8;e.pole(x.clone().add(xe(-.55,0,0)),x.clone().add(xe(.75,0,0)),.13,.11,8),e.ring(x.clone().add(xe(k,0,0)),.78,.055,[1,0,0],[0,1,0],E,c?6:4);for(let S=0;S<8;S++){let w=S*rt/4+.2,g=xe(0,et(w),bt(w));e.pole(x.clone().add(xe(k,0,0)),x.clone().add(xe(k,0,0)).addScaledVector(g,1.08),.035,.03,5)}for(let S of[-.42,.18])e.beam([xe(s+S,.05,n.foot+.1),xe(s+S,1.6,n.foot-.4)],[.12,.18],[1,0,0]);e.beam([xe(s-.7,.12,n.foot-.1),xe(s+.7,.12,n.foot-.1)],[.22,.24],[0,0,1])}function Ln(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var $i=[.055,.043,.034],Yi=[.05,.04,.032],Xi=[.19,.125,.09];function Fn(e,t,o,s,a){let{segs:c,r0:r=2.05,lead:l,board:n,slim:h=[1,1,1,1],edge:i,twist:d,hero:f,rnd:b}=a,m=k=>no((k-r)/(s-r),0,1),p=k=>Je(...n,m(k)),x=k=>Je(...i,m(k));for(let k=0;k<4;k++){let E=C=>Je(...l,m(C))*h[k],S=k*rt/2,w=k%2?-.2:.2,g=(C,y,M)=>{let R=Je(...d,m(y))*rt/180,L=y<r?R*Vt(1,r,y):R,V=C*et(L)+M*bt(L),F=-C*bt(L)+M*et(L)+w;return xe(V*et(S)-y*bt(S),V*bt(S)+y*et(S),F)},D=C=>g(1,C,0).sub(g(0,C,0)),T=(C,y,M,R,L)=>Array.from({length:L+1},(V,F)=>g(C(Je(M,R,F/L)),Je(M,R,F/L),y)),z=(C,y,M)=>Array.from({length:M+1},(R,L)=>D(Je(C,y,L/M))),v=xe(-bt(S),et(S),0);e.detail=0,e.color=$i;let A=xe(et(S),bt(S),0);e.beam([0,.5,1].map(C=>xe(-bt(S)*C*s,et(S)*C*s,w)),C=>[Je(.46,.24,C),Je(.36,.17,C)],A);let _=f?3:1,N=1.85;for(let C=0;C<_;C++){let y=F=>Je(E(F),p(F),(C+.5)/_),M=F=>(p(F)-E(F))/_+(f?.02:0),R=.8+.4*b();e.color=Yi.map(F=>F*R);let L=N+(f?b()*.12:0),V=s+(f?(b()-.5)*.12:0);e.beam(T(y,.215-.022*C,L,V,c),F=>[M(Je(L,V,F)),.045],z(L,V,c))}o.detail=0,o.color=Xi;let I=Io(8,c*2);o.grid(1,I,(C,y)=>{let M=Je(r+Nt.from,s+Nt.past,y/I);return{p:g(C?Je(p(M),x(M),Nt.over):p(M),M,0),u:C,v:y/I}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([v.clone().multiplyScalar(1.72).setZ(w),v.clone().multiplyScalar(1.8).setZ(w)],[.465,.37],A))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([xe(0,0,-.55),xe(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,f?12:6),t){t.detail=.25,t.color=Ua,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let k=0;k<4;k++){let E=k*rt/2+.6;t.pole([et(E)*.02,bt(E)*.02,.49],[et(E+.5)*.17,bt(E+.5)*.17,.49],.04,.03,5)}}}var fa=Math.PI/180,Pn={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},_n=[.195,.135,.107],Zi=[.115,.078,.055],Qi=[.2,.12,.085],Ji=[.76,.4,.12],Gn=[.15,.75,1],Bn=[1,.2,.05],e0=[.74,.7,.62],t0=.13;async function o0(e){let{THREE:t,scene:o,CONFIG:s,params:a,uniforms:c}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,n=[],h=s0(e),i=s.CAMERA.position,d=wn({rnd:e.rng("windmill-sailcloth")}),f=new t.DataTexture(d.data,d.width,d.height,t.RGBAFormat);f.wrapS=f.wrapT=t.ClampToEdgeWrapping,f.magFilter=t.LinearFilter,f.minFilter=t.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),f.needsUpdate=!0;let b={value:new t.Vector3(...e0)},m={value:.3},p={value:.5};for(let w of s.MILLS){let g=s.millFrame(w),D=e.rng(`windmill-${w.id}`),T=Pn[w.id]??Pn.mill3,z=w.detail==="hero",v=w.detail==="mid",A=kn(w,T.k,T.cap),_={value:1},N={value:new t.Vector2},I={},C={value:new t.Vector3(0,0,w.radius)},y={value:new t.Vector3(w.x,w.ground,w.z)},M={value:new t.Vector4(A.apothem(2.2)*1.04,A.apothem(A.top)*1.04,A.top,3.4*A.capH)},R={body:Gn.map(ie=>ie*(T.air??0)),cap:Gn.map((ie,Ce)=>.2*ie*(T.air??0)+.3*Bn[Ce]*(T.bleed??0)),yard:[0,0,0],sails:Bn.map(ie=>ie*(T.bleed??0))},L=(ie,Ce)=>{var Ke;return I[Ke=`${ie}-${Ce}`]??(I[Ke]=i0(e,ie,Ce,Ce==="sail"?{map:f}:z?h[Ce]:null,{uDetail:_,uHaze:N,uSag:C,uAir:{value:new t.Vector3(...R[ie])},uSailColor:b,uSailLight:m,uSailBright:p,uMill:y,uMillShape:M}))},V={body:{},yard:{},cap:{},sails:{}},F=(ie,Ce)=>{var ot;let Ke=z||Ce==="sail"?Ce:"plain";return(ot=V[ie])[Ke]??(ot[Ke]=new da(D))},P=(ie,Ce,Ke,ot)=>{let it=F(ie,Ce);return it.detail=0,it.shade=null,it.tile=ot??1.5,it.color=Ke,it},B=new t.Vector3(i[0]-w.x,0,i[2]-w.z).normalize(),O=new t.Vector3(B.z,0,-B.x),q=z?-.18:0,j=z?-.2:0,X=[O.x*q,O.z*q],ne=[O.x*j,O.z*j],re=z?{cols:14,rows:44,relief:1}:v?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Sn(P("body","thatch",_n,2),A,l,{...re,off:X,tip:ne}),Tn(P("body","brick",Qi,2),A,{off:X,cols:z?4:2}),zn(P("body","paint",Ji),A,{off:[X[0]+ne[0],X[1]+ne[1]],front:(w.yawDeg-T.turn)*fa});let ee={n:B,r:O},ke=(ie,Ce)=>e.groundHeight(w.x+ie,w.z+Ce)-w.ground;if(z){let ie=F("body","paint"),Ce=F("body","wood_weathered");Cn(ie,F("body","wood_tarred"),Ce,A,X,ee),Rn(ie,Ce,A,ee,ke)}else En(P("yard","wood_weathered"),ee,ke,T.clutter);let He=z?{slices:44,across:44,relief:1}:v?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},me=q+j;Dn(P("cap","thatch",z?Zi:_n,2),F("cap","wood_tarred"),F("cap","paint"),A,l,{...He,dx:me,hero:z}),An(F("cap","wood_weathered"),F("cap","wood_tarred"),A,{dx:q,layout:T.tail,hero:z,sides:z?8:v?6:4,fat:z?1.15:v?1:1.15}),(z||v)&&Ln(F("cap","paint"),A,me),Fn(F("sails","wood_weathered"),z||v?F("sails","paint"):null,F("sails","sail"),w.radius,{segs:z?10:v?5:3,...T.sail,hero:z,rnd:D});let Te=new t.Group;Te.name=w.id;let ze=new t.Group;ze.rotation.y=T.turn*fa;let Ne=new t.Group,$e=new t.Group;$e.position.set(0,w.hub,s.MILL_HUB_OFFSET),$e.rotation.x=-g.tilt;let Fe=new t.Group;$e.add(Fe),Ne.add($e),Te.add(ze,Ne),r.add(Te);let Ve=0,pe=0;for(let[ie,Ce]of[["body",ze],["yard",Te],["cap",Ne],["sails",Fe]])for(let Ke in V[ie]){let ot=V[ie][Ke];if(!ot.pos.length)continue;z&&h[Ke]&&(ot.col=ot.col.map((U,be)=>U/a0[Ke][be%3]));let it=new t.Mesh(ot.geometry(),L(ie,Ke));it.name=`${w.id}-${ie}-${Ke}`,Ce.add(it),Ve+=ot.triangles,pe++}n.push({m:w,f:g,root:Te,cap:Ne,sails:Fe,mats:I,uDetail:_,uHaze:N,uSag:C,uMill:y,uMillShape:M,haze:T.haze,triangles:Ve,calls:pe,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let x=!1,k=()=>{let w=a.get("mills.select");return w==="All"?n:[n[Number(w.slice(5))-1]]},E=(w,g)=>D=>{if(!x)for(let T of k())T.set[w]=D,g?.(T,D)},S=(w,g,D,T,z)=>a.define({id:`mills.${w}`,tab:"Windmills",label:g,...T,onChange:E(D,z)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...n.map((w,g)=>`Mill ${g+1}`)],onChange(){let w=k()[0].set;x=!0;for(let[g,D]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${g}`)&&a.set(`mills.${g}`,w[D]);x=!1}}),S("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),S("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),S("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),S("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(w,g)=>{for(let D in w.mats)w.mats[D].color.setScalar(g*Hn)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:w=>p.value=w}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:w=>m.value=w}),S("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(w,g)=>{w.uDetail.value=g;for(let D in w.mats)w.mats[D].normalMap&&w.mats[D].normalScale.setScalar(g)}),{group:r,solids:()=>n.map(w=>{let g=w.uMillShape.value,D=w.sails.matrixWorld.elements;return{foot:w.root.position.toArray(),base:g.x,neck:g.y,top:g.z,cap:g.w,hub:[D[12],D[13],D[14]],axis:[D[8],D[9],D[10]],sails:w.m.radius}}),rotors:n.map(w=>w.sails),stats:n.map(({m:w,triangles:g,calls:D})=>({id:w.id,triangles:g,calls:D})),update(w,g){let D=c.uWindSpeed.value/s.WIND.speed,T=c.uGroundScale.value;for(let z of n){let v=c.uHaze.value.x,A=s.ATMOSPHERE.hazeDensity;z.uHaze.value.set(Math.min(v,A)*z.haze+Math.max(0,v-A),c.uHaze.value.y);let _=z.m.rpm*2*Math.PI/60*z.set.speed*D;z.spin=e.isShot?_*g:(z.spin+_*w)%(2*Math.PI),z.sails.rotation.z=(z.m.bladeDeg+z.set.angle)*fa+z.spin;let N=4*t0/z.m.radius**2;z.uSag.value.x=-Math.sin(z.sails.rotation.z)*N,z.uSag.value.y=-Math.cos(z.sails.rotation.z)*N,z.cap.rotation.y=z.f.yaw+z.set.turn*fa,z.root.position.set(z.m.x,z.m.ground*T,z.m.z),z.uMill.value.copy(z.root.position)}},dispose(){o.remove(r),r.traverse(w=>w.geometry?.dispose());for(let w of n)for(let g in w.mats)w.mats[g].dispose();for(let w in h)for(let g of Object.values(h[w]))g.dispose();f.dispose()}}}var ma=["thatch","brick","wood_tarred","wood_weathered"],a0={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function s0(e){let t={};for(let o of ma)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var n0=`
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
}`,r0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Hn=.5;function i0(e,t,o,s,a){let c={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:s&&!r?1:c,metalness:0,...s??{}});(o==="thatch"||o==="plain"||r)&&(l.side=e.THREE.DoubleSide),r&&(l.alphaTest=.5),l.color.setScalar(Hn),l.name=`mill-${o}`;let n=o==="brick",h=(o==="thatch"||o==="plain"||n)&&t!=="sails";return l.onBeforeCompile=i=>{Object.assign(i.uniforms,a),e.addSharedUniforms(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let d=[];o.startsWith("wood")&&d.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),h&&d.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${n?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),d.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(d.push(r0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?n0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${d.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${h}-${n}-${o.startsWith("wood")}-${r}`,l}var ns={};lo(ns,{create:()=>g0});var So=to(Ot()),J=(e=0,t=0,o=0)=>new So.Vector3(e,t,o),Nn=J(0,1,0),Dt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,s,a,c=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(s.x,s.y,s.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),c,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let n=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,n);let h=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-h:h),this.pos.length/3-1}tri(t,o,s){this.index.push(t,o,s)}tube(t,o,s){let a=[],c=J();for(let r=0;r<t.length;r++){c.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(c.y)>.95?J(1,0,0):J().crossVectors(c,Nn).normalize(),n=J().crossVectors(c,l).normalize();l.crossVectors(n,c);let h=[];for(let i=0;i<3;i++){let d=i/3*Math.PI*2,f=J().addScaledVector(l,Math.cos(d)).addScaledVector(n,Math.sin(d));h.push(this.vert(t[r],f.clone().multiplyScalar(o[r]),f,{...s,ref:Math.max(o[0],1e-4)}))}a.push(h)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let n=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][n]),this.tri(a[r][n],a[r+1][l],a[r+1][n])}}strip(t,o,s){let a=null;for(let c=0;c<t.length;c++){let r={...s,ref:-(s.refWidth??Math.max(o[0],1e-4))},l=s.fray?c/(t.length-1):0,n=[this.vert(t[c],J(-o[c],0,0),J(0,0,1),r,void 0,-1,l),this.vert(t[c],J(o[c],0,0),J(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],n[0]),this.tri(n[0],a[1],n[1])),a=n}}dome(t,o,s,a,c,r){let l=[];for(let n=0;n<=s;n++){let h=r.low+(Math.PI/2-r.low)*n/s,i=[],d=n===s?1:o;for(let f=0;f<d;f++){let b=(f+n*.5)/o*Math.PI*2,[m,p]=a(b,h),x=J(t.x+Math.cos(b)*Math.cos(h)*m,t.y+Math.sin(h)*p,t.z+Math.sin(b)*Math.cos(h)*m),k=J(Math.cos(b)*Math.cos(h)/m,Math.max(0,Math.sin(h))/p,Math.sin(b)*Math.cos(h)/m).normalize();i.push(this.vert(x,J(),k,{...r,ref:1,color:c(x)},void 0,r.soft?1-n/s:0))}l.push(i)}for(let n=0;n<s;n++)for(let h=0;h<o;h++){let i=(h+1)%o,d=l[n+1];this.tri(l[n][h],d[h%d.length],l[n][i]),d.length>1&&this.tri(l[n][i],d[h],d[i])}}blade(t,o,s,a,c=l0){let r=t.length,l=null,n=J(),h=i=>a.fade?i<1-a.fade?ja*i/(1-a.fade):ja+(1-ja)*(i-1+a.fade)/a.fade:0;for(let i=0;i<r;i++){let d=i/(r-1);n.copy(t[Math.min(i+1,r-1)]).sub(t[Math.max(i-1,0)]).normalize();let f=J().copy(s).addScaledVector(n,-s.dot(n)).normalize(),b=a.normal||J().crossVectors(f,n).normalize(),m=(a.flutter||0)*d*d,p={...a,ref:o};if(i===r-1){let x=this.vert(t[i],J(),b,p,m,0,1);this.tri(l[0],l[1],x)}else{let x=o*c(d),k=[this.vert(t[i],f.clone().multiplyScalar(-x),b,p,m,-1,h(d)),this.vert(t[i],f.clone().multiplyScalar(x),b,p,m,1,h(d))];l&&(this.tri(l[0],l[1],k[0]),this.tri(k[0],l[1],k[1])),l=k}}}leaf(t,o,s,a,c,r){let l=J().copy(t).addScaledVector(o,a*.42),n=J().copy(t).addScaledVector(o,a);n.y-=a*.12;let h=J().copy(s).addScaledVector(o,-s.dot(o)).normalize(),i=r.normal||J().crossVectors(h,o).normalize(),d={...r,ref:c},f=this.vert(t,J(),i,d,0),b=this.vert(l,h.clone().multiplyScalar(c),i,d,(r.flutter||0)*.5),m=this.vert(l,h.clone().multiplyScalar(-c),i,d,(r.flutter||0)*.5),p=this.vert(n,J(),i,d,r.flutter||0);this.tri(f,b,m),this.tri(m,b,p)}build(){let t=new So.BufferGeometry,o=(s,a,c)=>t.setAttribute(s,new So.Float32BufferAttribute(a,c));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},ja=.76;function l0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var tt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],$a=[.27,.185,.128],Mo=[.235,.175,.13],Xt=[.175,.1,.066],pa=[.225,.15,.1],Vo=[.21,.125,.085],c0=[.08,.155,.032],Ya=[.105,.165,.04],Xa=[.2,.145,.062],No=[.08,.118,.03],uo=[.2,.15,.056],Wt=[.27,.155,.078],Za=[.125,.16,.06],Qa=[.3,.135,.055];var u0=[.085,.066,.046],In=[.056,.08,.024],ho=[.09,.158,.033],Vn=[.2,.15,.04],Gt=e=>Math.min(1,Math.max(0,e)),Wo=.55;function Ja(e,t,o,s,a,c,r=0,l=1){let n=t()*Math.PI*2,h=t(),i=(h<.6?t.range(0,.18):h<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);h>=.85&&(a*=t.range(.5,.75));let d=a*l*(h<.6?t.range(.05,.08):h<.85?t.range(.07,.1):t.range(.035,.06)),f=h<.6?[.35,.9,1,.3]:[.35,1,.85,.35],b=f.map((m,p)=>{let x=p/(f.length-1);return o.clone().addScaledVector(s,a*x*(1-.3*i*x)).add(J(Math.cos(n)*a*i*.6*x*x,-a*i*.55*x*x,Math.sin(n)*a*i*.6*x*x))});e.strip(b,f.map(m=>d*m),{...c,soft:.8,fray:l===1,refWidth:d})}function Wn(e,t,o,s,a,c){let r=t()*Math.PI*2,l=t.range(.3,1.9),n=t.range(.4,2.2),h=[0,.5,1].map(i=>J(o.x+Math.cos(r)*s*(.62*i+.1*i*i),o.y+s*.55*(l*i-n*i*i),o.z+Math.sin(r)*s*(.62*i+.1*i*i)));e.blade(h,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...c,soft:Wo})}function h0(e,t,{x:o=0,z:s=0,H:a=1.8,detail:c=0,plume:r=!0,broken:l=0,leafy:n=1,plumeSize:h=1,open:i,radius:d=[.0032,.0085],glow:f=1,droop:b=0,blur:m=0,tone:p=null,foot:x=null,upright:k=!1,plumeWide:E=1,plumeGlow:S=f}){let w=t(),g=k?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),D=t.range(-Math.PI,Math.PI),T=Math.pow(t(),4)*.2,z=D+t.gauss()*.9,v=p?_e(p,Xt,t()*(x?.2:.5)):_e(_e($a,Mo,t()),Xt,Math.pow(t(),1.5)*.9),A=tt(v,t.range(.68,1.12)),_=x&&tt(x,t.range(.7,1.15)),N=x?P=>_e(_,A,Gt((P.y/a-.45)/.5)):A,I=P=>J(o+a*(g*P*Math.cos(D)+T*P*P*Math.cos(z)),a*P*(1-.5*(g+T)**2),s+a*(g*P*Math.sin(D)+T*P*P*Math.sin(z))),C=[4,3,2][c],y=[J(o,-.35,s)];for(let P=1;P<=C;P++)y.push(I(P/C));let M=t.range(...d),R=y[y.length-1].clone(),L=I(1).sub(I(.92)).normalize();if(l){let P=I(l),B=t.range(-Math.PI,Math.PI),O=t.range(-.9,.35),q=J(Math.cos(B),O,Math.sin(B)).normalize(),j=a*(1-l)*.95;y.length=0,y.push(J(o,-.35,s),I(l*.5),P,P.clone().addScaledVector(q,j*.55),P.clone().addScaledVector(q,j).add(J(0,-j*.1,0))),R=y[y.length-1].clone(),L=q}let V=y.map((P,B)=>M*(1-.25*(B/(y.length-1))));e.strip(y,V,{color:N,thin:.45*f,phase:w,open:i,soft:Wo,blur:m});let F=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][c]*n);for(let P=0;P<F;P++){let B=.25+.68*(P+t())/Math.max(1,F);if(l&&B>l)break;Wn(e,t,I(B),t.range(.18,.45)*(1.1-.35*B),M*t.range(.9,1.6),{color:tt(_e($a,v,p?.9:.6),t.range(.65,1.1)),thin:.8*f,flutter:1,phase:w,open:i,blur:m})}r&&Ja(e,t,R,L,t.range(.09,.22)*(a/1.8)*h,{color:tt(_e(Vo,v,t.range(.2,.7)),t.range(.7,1)),thin:.5*S,flutter:.5,phase:w,open:i,blur:m},b,E)}var Oo=.18;function es(e,{stems:t,spread:o,detail:s,H:a=1.8,plumeChance:c=.8,brokenChance:r=.06,leafy:l=1,plumeSize:n=1,vary:h=.16,open:i,radius:d,glow:f,droop:b,blur:m,tone:p,foot:x,upright:k,plumeWide:E,plumeGlow:S}){let w=new Dt(Oo,a);for(let g=0;g<t;g++){let D=e()*Math.PI*2,T=t===1?0:Math.sqrt(e())*o,z=a*(1+e.gauss()*h*.7-(e()<.2?e()*.25:0)),v=e()<r?e.range(.4,.82):0;h0(w,e,{x:Math.cos(D)*T,z:Math.sin(D)*T,H:Math.max(a*.45,Math.min(a*1.3,z)),detail:s,plume:e()<c,broken:v,leafy:l,plumeSize:n,open:i,radius:d,glow:f,droop:b,blur:m,tone:p,foot:x,upright:k,plumeWide:E,plumeGlow:S})}return w.build()}function qo(e,{reeds:t,spread:o,H:s=1.8,vary:a=.25,fan:c=.14,plumeChance:r=.8,plumeSize:l=1,leafy:n=1,tone:h=pa,glow:i=.7,uneven:d=1,radius:f=[.004,.0075],fill:b=3,blur:m=0}){let p=new Dt(Oo,s),x=_e(h,Vo,.5);for(let k=0;k<b;k++){let E=e()*Math.PI*2,S=Math.sqrt(e())*o,w=s*e.range(.6,1),g=e()*Math.PI*2,D=e.gauss()*c*1.5,T=tt(_e(x,Mo,e()*.3),.9+d*e.range(-.15,.15)),z=tt(_e(T,Xt,.6),.6),v=[0,.5,1].map(A=>J(Math.cos(E)*S+Math.cos(g)*D*w*A,A?w*A:-.35,Math.sin(E)*S+Math.sin(g)*D*w*A));p.blade(v,e.range(.03,.055),J(Math.cos(g+1.57),0,Math.sin(g+1.57)),{color:A=>_e(z,T,Gt(A.y/w)),thin:A=>.1+.5*i*Gt(A.y/w)**2,flutter:.3,phase:e(),normal:J(Math.cos(E)*.5,.7,Math.sin(E)*.5).normalize(),soft:.8},()=>1)}for(let k=0;k<t;k++){let E=e()*Math.PI*2,S=Math.sqrt(e())*o,w=Math.cos(E)*S,g=Math.sin(E)*S,D=s*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),T=Math.abs(e.gauss())*c+(e()<.12?e.range(1,3)*c:0),z=e()*Math.PI*2,v=Math.pow(e(),3)*e.range(-.6,1.2)*c,A=z+e.gauss()*1.2,_=L=>J(w+D*(T*L*Math.cos(z)+v*L*L*Math.cos(A)),D*L*(1-.4*L*(T+Math.abs(v))**2),g+D*(T*L*Math.sin(z)+v*L*L*Math.sin(A))),N=tt(_e(h,e()<.25?Xt:Mo,e()*(.3+.8*d)),1+d*e.range(-.2,.2)),I=tt(_e(N,Xt,.6),.55),C=L=>_e(I,N,Gt(L.y/D)),y=e(),M=e.range(...f);p.strip([J(w,-.35,g),_(.5),_(1)],[M,M*.85,M*.6],{color:C,thin:L=>.1+.4*i*Gt(L.y/D)**2,phase:y,soft:Wo,blur:m});let R=Math.round(e.range(0,2.4)*n);for(let L=0;L<R;L++)Wn(p,e,_(e.range(.4,.92)),e.range(.2,.45),M*e.range(1.1,2),{color:tt(N,e.range(.7,1.05)),thin:.8*i,flutter:1,phase:y,blur:m});e()<r&&Ja(p,e,_(1),_(1).sub(_(.85)).normalize(),e.range(.1,.22)*l,{color:tt(_e(Vo,N,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*i,flutter:.6,phase:y,blur:m})}return p.build()}function To(e,{strands:t,spread:o,width:s,H:a=1.8,segs:c=3,vary:r=.2,fan:l=.13,tone:n=pa,glow:h=.7,uneven:i=1,foot:d=.8,tips:f=0,blur:b=0}){let m=new Dt(Oo,a),p=x=>x<.55?.65+x*.65:1-(x-.55)*1.5;for(let x=0;x<t;x++){let k=e()*Math.PI*2,E=Math.sqrt(e())*o,S=Math.cos(k)*E,w=Math.sin(k)*E,g=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),D=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),T=e()*Math.PI*2,z=L=>J(S+Math.cos(T)*D*g*L*(.5+.5*L),g*L,w+Math.sin(T)*D*g*L*(.5+.5*L)),v=[J(S,-.35,w)];for(let L=1;L<=c;L++)v.push(z(L/c));let A=tt(_e(n,e()<.25?Xt:Mo,e()*.7),1+i*e.range(-.15,.2)),_=tt(_e(A,Xt,.5),d),N=L=>_e(_,A,Gt(L.y/g)),I=L=>.12+h*Math.max(0,L.y/g)**2,C=e(),y=e()*Math.PI,M=J(Math.cos(y),0,Math.sin(y)),R=J(S/o,.7,w/o).normalize();m.blade(v,s*e.range(.45,1.3),M,{color:N,thin:I,flutter:.3,phase:C,normal:R,soft:.7,blur:b},p)}for(let x=0;x<f;x++){let k=e()*Math.PI*2,E=Math.sqrt(e())*o,S=a*e.range(.1,.2),w=J(Math.cos(k)*E,a*e.range(.78,1.04)-S*.4,Math.sin(k)*E);Ja(m,e,w,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),S,{color:tt(_e(n,Vo,.6),e.range(.75,1)),thin:.5*h,flutter:.5,phase:e(),blur:Math.max(b,.15)},.2)}return m.build()}function On(e,{strands:t,spread:o,width:s,H:a=1.8,fan:c=.2,tone:r=pa,glow:l=.3,foot:n=.65,fade:h=.45}){let i=new Dt(Oo,a),d=_e(r,_e(Xt,Mo,.75),.35),f=tt(_e(d,Xt,.5),n),b=J(0,.8,.6);for(let m=0;m<t;m++){let p=e()*Math.PI*2,x=Math.sqrt(e())*o,k=Math.cos(p)*x,E=Math.sin(p)*x,S=a*e.range(.5,1.1),w=e.gauss()*c,g=A=>J(k+w*S*A,S*A,E),D=e.range(.88,1.12),T=A=>tt(_e(f,d,Gt(A.y/a)),D),z=A=>.12+l*Gt(A.y/a)**2,v=e.gauss()*.35;i.blade([J(k,-.35,E),g(.4),g(.8),g(1)],s*e.range(.6,1.4),J(Math.cos(v),0,Math.sin(v)),{color:T,thin:z,flutter:.3,phase:e(),normal:b,blur:.3,fade:h},()=>1)}return i.build()}function ts(e,{tufts:t,spread:o,H:s=1.8,from:a=.45,glow:c=.75,size:r=1}){let l=new Dt(Oo,s);for(let n=0;n<t;n++){let h=e()*Math.PI*2,i=Math.sqrt(e())*o,d=J(Math.cos(h)*i,s*(a+(1.02-a)*Math.sqrt(e())),Math.sin(h)*i),f=e.range(.09,.2)*r,b=f*e.range(.22,.38),m=e()*Math.PI*2,p=e.range(.25,1.3),x=J(Math.cos(m)*Math.sin(p),Math.cos(p),Math.sin(m)*Math.sin(p)),k=[0,.5,1].map(S=>d.clone().addScaledVector(x,f*S).add(J(0,-f*.25*p*S*S,0))),E=tt(_e(Vo,e()<.5?pa:Mo,e.range(.1,.8)),e.range(.5,1.3));l.strip(k,[b*.6,b,b*.45],{color:E,thin:.5*c,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:b})}return l.build()}function Uo(e,{blades:t,spread:o,H:s,halfWidth:a,segs:c=2,flex:r=.05,dry:l=.15,arch:n=.6,glow:h=.45,blur:i=0}){let d=new Dt(r,s);for(let f=0;f<t;f++){let b=e()*Math.PI*2,m=Math.sqrt(e())*o,p=b+e.gauss()*.7,x=s*e.range(.45,1.05),k=x*n*e.range(.15,1.1),E=[];for(let g=0;g<=c;g++){let D=g/c;E.push(J(Math.cos(b)*m+Math.cos(p)*k*D*D,x*(D*1.12-.12*D*D-k/x*.22*D*D)-(g===0?.06:0),Math.sin(b)*m+Math.sin(p)*k*D*D))}let S=e()<l?_e(Xa,Ya,e()*.7):_e(c0,Ya,e()*.7),w=J(-Math.sin(p),e.range(-.3,.3),Math.cos(p)).applyAxisAngle(Nn,e.gauss()*.6);d.blade(E,a*e.range(.7,1.25),w,{color:tt(S,e.range(.75,1.2)),thin:h,flutter:.35,phase:e()*.35,soft:Wo,blur:i})}return d.build()}function os(e,{R:t,blades:o,bladeLength:s,halfWidth:a,H:c=.07,comb:r=.6,tall:l=.1,sides:n=6,flex:h=.09,tipGlow:i=1,floor:d=1,dry:f=0,blur:b=0,rim:m=0,green:p=1}){let x=new Dt(h,c+s),k=[ho[0]*.85,ho[1]*.85*p,ho[2]*.85],E=tt(k,d),S=[e()*6.283,e()*6.283],w=g=>[t*(1+.16*Math.sin(2*g+S[0])+.1*Math.sin(3*g+S[1])),c];x.dome(J(),n,1,w,()=>E,{low:-.5,thin:0,phase:0,open:-1,soft:m});for(let g=0;g<o;g++){let D=e()*Math.PI*2,T=Math.sqrt(e())*t,z=J(Math.cos(D)*T,c*.5*(1-(T/t)**2),Math.sin(D)*T),v=e()<l,A=s*(v?e.range(1.2,1.9):e.range(.5,1.15)),_=e.gauss()*1.2,N=v?e.range(.1,.4):r*e.range(.5,1.3),I=[0,.5,1].map(M=>J(z.x+Math.cos(_)*A*N*M,z.y+A*(M-.45*N*M*M),z.z+Math.sin(_)*A*N*M)),C=e()<f?tt(_e(Xa,ho,e.range(.4,.75)),.85):tt(k,e.range(.7,1.3)*(v?1.06:1)),y=_e(C,Vn,e.range(.2,.6)*i);x.blade(I,a*e.range(.7,1.3),J(-Math.sin(_),e.range(-.3,.3),Math.cos(_)),{color:M=>_e(C,y,Gt((M.y-z.y)/(A*.8))**2),thin:v?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:b})}return x.build()}function qn(e,{R:t,H:o,blades:s,bladeLength:a,halfWidth:c,sides:r=6,dry:l=.08,flex:n=.12}){let h=o+a*.7,i=new Dt(n,h),d=m=>-(.3+.7*Gt(m.y/h)),f=[e()*6.283,e()*6.283],b=m=>[t*(1+.22*Math.sin(2*m+f[0])+.14*Math.sin(3*m+f[1])),o];i.dome(J(),r,2,b,()=>tt(ho,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:d,soft:.8});for(let m=0;m<s;m++){let p=e()*Math.PI*2,x=Math.sqrt(e()),k=J(Math.cos(p)*x*t*.9,o*.7*(1-x*x),Math.sin(p)*x*t*.9),E=p+e.gauss()*.9,S=a*e.range(.4,1.25),w=.25+.75*x*e(),g=[0,.5,1].map(z=>J(k.x+Math.cos(E)*S*w*z,k.y+S*(z-.5*w*z*z),k.z+Math.sin(E)*S*w*z)),D=tt(e()<l?tt(_e(Xa,ho,e.range(.3,.7)),.8):_e(ho,Ya,e()*.3),e.range(.6,1.3)),T=_e(D,Vn,e.range(.2,.6));i.blade(g,c*e.range(.7,1.4),J(-Math.sin(E),e.range(-.3,.3),Math.cos(E)),{color:z=>_e(D,T,Gt((z.y-k.y)/(S*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:d,soft:.5})}return i.build()}var d0={scrub:{core:No,blade:[No,_e(No,uo,.6)],dry:_e(uo,Wt,.5)},murky:{core:_e(No,Wt,.3),blade:[_e(No,Wt,.25),_e(uo,Wt,.45)],dry:_e(uo,Wt,.6)},withered:{core:tt(Wt,.55),blade:[_e(uo,Wt,.6),Wt],dry:$a}},f0=.35;function Ko(e,{R:t,H:o,blades:s,sides:a,rings:c,halfWidth:r,segs:l,bladeLength:n,dry:h=.06,flex:i=.05,upright:d=0,tones:f="scrub",glow:b=.5}){let m=d0[f],p=new Dt(i,o+n*(.6+.4*d)),x=[e()*6.283,e()*6.283],k=S=>[t*(1+.16*Math.sin(2*S+x[0])+.1*Math.sin(3*S+x[1])),o];p.dome(J(),a,c,k,S=>tt(m.core,(.5+.3*Math.max(0,S.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let E=.75*(1-.7*d);for(let S=0;S<s;S++){let w=e()*Math.PI*2,g=Math.asin(Math.pow(e(),.8)),D=J(Math.cos(w)*Math.cos(g),Math.sin(g)+f0,Math.sin(w)*Math.cos(g)).normalize(),T=J(Math.cos(w)*Math.cos(g)*t*.9,Math.sin(g)*o*.8,Math.sin(w)*Math.cos(g)*t*.9),z=w+e.gauss()*.8,v=n*e.range(.45,1.2),A=e.range(.35,.95)+.5*d,_=[];for(let I=0;I<=l;I++){let C=I/l;_.push(J(T.x+Math.cos(z)*v*E*C,T.y+v*(A*C-.55*(1-.7*d)*C*C),T.z+Math.sin(z)*v*E*C))}let N=e()<h?_e(m.dry,m.blade[1],e()*.6):_e(m.blade[0],m.blade[1],e());p.blade(_,r*e.range(.7,1.3),J(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:tt(N,e.range(.92,1.08)),thin:I=>.2+b*Math.max(0,I.y/p.height),flutter:.35,phase:e()*.3,normal:D,soft:Wo})}return p.build()}function Un(e,{H:t,R:o,body:s,stems:a,leaves:c,whips:r,leafSize:l=.12,detail:n=0,tree:h=!1,brown:i=0}){let d=new Dt(.08,t),f=[],b=(y,M,R,L)=>f.push({p:y,d:M,size:R,young:L}),m=y=>{let M=Math.min(1,Math.hypot(y.x,y.z)/o),R=Math.min(1,Math.max(0,y.y/(t*s)));return Math.min(1,.6+.3*R*R+.1*M+(y.y>t*s?.35:0))},p=[];for(let y=0;y<7;y++)p.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let x=y=>{let M=0,R=0,L=0;for(let[V,F,P]of p){let B=Math.exp(5*(Math.cos(y-V)-1));M+=F*B,R+=P*B,L+=B}return[M/L,R/L]},k=[0,1,2,3].map(()=>e()*6.283),E=y=>.5+.28*Math.sin(y.x*4.4/o+k[0])*Math.sin(y.y*6/t+k[1])+.22*Math.sin(y.z*7/o+k[2]+y.y*1.9);function S(y,M,R,L,V,F,P=.13){let B=V===0?5:V===1?3:2,O=[y.clone()],q=M.clone(),j=y.clone();for(let re=0;re<B;re++)q.add(J(e.gauss()*P,F*e.range(.4,1.2),e.gauss()*P)).normalize(),j.addScaledVector(q,R/B),O.push(j.clone());let X=O.map((re,ee)=>L*(1-.72*(ee/B))),ne={color:tt(u0,e.range(.8,1.2)),thin:0,phase:.1,open:m};return V===0&&n===0?d.tube(O,X,ne):d.strip(O,X,ne),O}let w=(y,M)=>{let R=Math.min(.9999,M)*(y.length-1),L=Math.floor(R);return y[L].clone().lerp(y[L+1],R-L)},g=(y,M)=>{let R=Math.min(y.length-2,Math.floor(M*(y.length-1)));return y[R+1].clone().sub(y[R]).normalize()},D=(y,M,R,L,V)=>{for(let F=0;F<M;F++){let P=R+(1-R)*e(),B=g(y,P).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();b(w(y,P),B,L*e.range(.65,1.3),V)}},T=[];if(h){let y=S(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let M=0;M<a;M++){let R=.22+.76*((M+e()*.6)/a),L=M*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,R*1.05)))*(1+.4*Math.cos(L-2.6));T.push(S(w(y,R),J(Math.cos(L),.75,Math.sin(L)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let y=0;y<a;y++){let M=y/a*6.283+e.gauss()*.4,R=e.range(.15,.85),[L,V]=x(M),F=J(Math.cos(M)*Math.sin(R),Math.cos(R),Math.sin(M)*Math.sin(R)),P=Math.min(t*s*V/Math.max(.35,Math.cos(R)),o*L/Math.max(.2,Math.sin(R)))*e.range(.85,1.05);T.push(S(J(Math.cos(M)*.2,-.2,Math.sin(M)*.2),F,P,e.range(.018,.034),0,.05))}let z=[];for(let y of T){let M=h?5:n===0?6:3;for(let R=0;R<M;R++){let L=.3+.7*((R+e())/M),V=e()*6.283,F=g(y,L).add(J(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),P=S(w(y,L),F,(h?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);z.push(P)}}let v=[];for(let y=0;y<r;y++){let M=e()*6.283,[R,L]=x(M),V=Math.sqrt(e()),F=J(Math.cos(M)*V*o*R*.9,t*s*L*Math.sqrt(1-.8*V*V)*.8,Math.sin(M)*V*o*R*.9),P=(t-F.y)*(1-.45*V*V)*(.35+.65*L)*(.15+.85*Math.pow(e(),1.5)),B=.15+.45*V,O=S(F,J(Math.cos(M)*B+e.gauss()*.22,1,Math.sin(M)*B+e.gauss()*.22).normalize(),Math.max(.3,P),.007,1,.05,.3);v.push(O);let q=e.int(1,3);for(let j=0;j<q;j++){let X=S(w(O,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),P*e.range(.22,.5),.004,2,.12,.3);v.push(X),e()<.5&&v.push(S(w(X,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),P*e.range(.1,.25),.003,2,.12,.3))}}let A=Math.round(c*(h?0:n===0?.5:.2)),_=Math.round(c*(h?.4:.1));for(let y=0;y<_/5;y++)D(e.pick(z),5,h?.4:.25,l,!1);if(v.length)for(let y=0;y<A;y++){let M=w(e.pick(v),Math.min(.99,.2+.8*Math.sqrt(e())));b(M.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(h)for(let y=0;y<c*.6;y++){let M=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));b(J(M.x*o*.95,t*.64+M.y*t*.34,M.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let N=h?J(0,t*.52,0):J(0,.1,0),I=c-f.length;for(let y=0;y<I&&!h;y++){let M=e()*6.283,[R,L]=x(M),V=Math.asin(Math.pow(e(),.8)),F=.78+.3*e()+.05*e.gauss(),P=t*s*L,B=J(N.x+Math.cos(M)*Math.cos(V)*o*R*F,N.y+Math.sin(V)*P*F,N.z+Math.sin(M)*Math.cos(V)*o*R*F);b(B,J(Math.cos(M)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(M)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!h){let y=M=>{let[R,L]=x(M),V=n===0?e.range(.76,.9):e.range(.62,.72);return[o*R*V,t*s*L*V]};d.dome(N,n===0?14:10,n===0?5:3,y,()=>tt(_e(In,uo,i*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:M=>m(M)*.85})}let C=d.index.length;for(let y=f.length-1;y>0;y--){let M=Math.floor(e()*(y+1));[f[y],f[M]]=[f[M],f[y]]}for(let y of f){let M=m(y.p),L=J((y.p.x-N.x)/o,(y.p.y-N.y)/(t*s*(h?.4:1)),(y.p.z-N.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(h?.4:.2)).normalize(),V=E(y.p);d.leaf(y.p,y.d,J(e.gauss(),e.gauss(),e.gauss()),y.size,y.size*e.range(.26,.42),{normal:L,color:tt(_e(In,uo,h?.3+.3*V:Math.min(1,i+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:h?.6:.04+.22*Math.min(1,Math.max(0,(y.p.y/t-s)*4)),flutter:.6,phase:e()*.5,open:M})}return{geometry:d.build(),branchIndexCount:C}}var as=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Kn(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},s={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),c=r(!0);return{material:a,sprite:c,uniforms:o,clumpUniforms:s};function r(l){let n=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return n.name=l?"plant clumps":"plants",l&&(n.defines={...n.defines,KD_SPRITE:1}),n.onBeforeCompile=h=>{e.addSharedUniforms(h),Object.assign(h.uniforms,o),l&&Object.assign(h.uniforms,s);let i=(b,m,p)=>{if(!b.includes(m))throw new Error(`plant material: shader part not found: ${m}`);return b.replace(m,p)},d=h.vertexShader;d=i(d,"#include <common>",`#include <common>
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
}`),d=i(d,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),d=i(d,"#include <begin_vertex>",`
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
`),d=i(d,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),d=i(d,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),h.vertexShader=d;let f=h.fragmentShader;f=i(f,"#include <common>",`#include <common>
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
}`),f=i(f,"#include <logdepthbuf_pars_fragment>",`#include <logdepthbuf_pars_fragment>
`+vo),f=i(f,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${as("vSoft")}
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
  vec3 nonPerturbedNormal = normal;`),f=i(f,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),f=i(f,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),h.fragmentShader=f},n.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",n}}var At=128;function ss(e,t,o,s=0){let a=t.attributes.position,c=t.attributes.aSide,r=t.index.array,l=a.count,n=new Int32Array(l);for(let p=0;p<l;p++)n[p]=p;let h=p=>{for(;n[p]!==p;)n[p]=n[n[p]],p=n[p];return p};for(let p=0;p<r.length;p+=3){let x=h(r[p]);n[h(r[p+1])]=x,n[h(r[p+2])]=x}let i=new Float32Array(c.array),d=new Float32Array(a.array),f=new Uint8Array(l);for(let p=0;p<l;p++)Math.abs(i[p*3])+Math.abs(i[p*3+1])+Math.abs(i[p*3+2])>1e-9&&(f[h(p)]=1);let b=new Uint8Array(l);for(let p=s;p<r.length;p++)b[r[p]]=1;for(let p=0;p<l;p++)if(b[p])if(f[h(p)])for(let x=0;x<3;x++)d[p*3+x]+=(o-1)*i[p*3+x],i[p*3+x]*=o;else s||(d[p*3]*=o,d[p*3+2]*=o);let m=Do(e,t);return m.setAttribute("position",new e.BufferAttribute(d,3)),m.setAttribute("aSide",new e.BufferAttribute(i,3)),m.computeBoundingSphere(),m.computeBoundingBox(),m}function jn(e,t,o,s,a,c){let r=[],l=[Array.from(e)];for(;l.length;){let n=l.pop(),h=1/0,i=-1/0,d=1/0,f=-1/0;for(let x of n)h=Math.min(h,t[x]),i=Math.max(i,t[x]),d=Math.min(d,o[x]),f=Math.max(f,o[x]);let b=(d+f)/2,m=(i-h)/a(b),p=(f-d)/c(b);if(n.length>1&&(n.length>1.5*s(b)||m>1||p>1)){let x=m>=p?t:o;n.sort((E,S)=>x[E]-x[S]||E-S);let k=n.length>>1;l.push(n.slice(0,k),n.slice(k))}else r.push(n)}return r}function $n(e,t,o,s){let{xs:a,ys:c,zs:r,sizes:l}=t,n=o.length,h=0,i=0,d=0,f=0,b=0;for(let R of o)h+=a[R]/n,i+=r[R]/n,d+=c[R]/n,f+=l[R*2]/n,b+=l[R*2+1]/n;let m=Math.hypot(h-e.x,i-e.z)||1,p=(h-e.x)/m,x=(i-e.z)/m,k=-x,E=p,S=1/0,w=-1/0,g=1/0,D=-1/0,T=0,z=0,v=0,A=0;for(let R of o){let L=(a[R]-h)*k+(r[R]-i)*E,V=(a[R]-e.x)*p+(r[R]-e.z)*x;S=Math.min(S,L),w=Math.max(w,L),g=Math.min(g,V),D=Math.max(D,V),T+=L*L,z+=L*(c[R]-d),v+=(V-m)*(V-m),A+=(V-m)*(c[R]-d)}let _=(R,L)=>Math.max(-L,Math.min(L,R)),N=_(z/(T+.3*n),.4),I=_(A/(v+.3*n),.4),C=d-I*(m-g),y=Math.atan2(e.y-C,g),M=(s.max.y-Math.min(0,s.min.y))*b;return{n,x:e.x+p*g,y:C,z:e.z+x*g,fx:p,fz:x,ax:k,az:E,front:g,spread:w-S,deep:D-g,sx:f,sy:b,pitch:y,lieAcross:N,rise:M+(D-g)*Math.max(0,Math.sin(y)+I)}}function Yn(e,t){let{THREE:o,renderer:s,groundHeight:a}=e,c=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},n=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${as("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),h=null,i=null,d=0,f=new o.Matrix4,b=new o.Color;function m(x){if(h&&x<=d)return!1;for(let E of[h,i])E&&E.dispose();d=Math.max(8,Math.ceil(x/8)*8);let k={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};h=new o.WebGLArrayRenderTarget(At,At,d,{...k,type:o.HalfFloatType}),i=new o.WebGLArrayRenderTarget(At,At,d,{...k,type:o.UnsignedByteType});for(let E of[h,i])E.texture.wrapS=o.RepeatWrapping,E.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=h.texture,t.tClumpB.value=i.texture,!0}function p(x,k,E,S,w,g,D,T){h.texture.generateMipmaps=i.texture.generateMipmaps=T;let{xs:z,ys:v,zs:A,matrices:_,data:N}=E,I=S.length,C=Do(o,k);C.setDrawRange(0,Math.min(k.index.count,D));let y=new o.InstancedMesh(C,n,I),M=new Float32Array(I*4),R=new Float32Array(I*3),L=0,V=w.pitch,F=[w.fx*Math.cos(V),-Math.sin(V),w.fz*Math.cos(V)],P=[w.fx*Math.sin(V),Math.cos(V),w.fz*Math.sin(V)],B=k.attributes.position.array,O=g*w.front,q=0,j=1/0,X=-1/0,ne=0;S.forEach((me,Te)=>{f.fromArray(_,me*16),f.elements[12]=z[me]-w.x,f.elements[13]=v[me]-w.y,f.elements[14]=A[me]-w.z,y.setMatrixAt(Te,f),M.set(N.subarray(me*4,me*4+4),Te*4),L+=N[me*4+1]/I;let ze=a(z[me],A[me]),Ne=(a(z[me]+.4,A[me])-a(z[me]-.4,A[me]))/.8,$e=(a(z[me],A[me]+.4)-a(z[me],A[me]-.4))/.8;R.set([ze-w.y-Ne*(z[me]-w.x)-$e*(A[me]-w.z),Ne,$e],Te*3);let Fe=f.elements;for(let Ve=0;Ve<B.length;Ve+=3){let pe=Fe[0]*B[Ve]+Fe[4]*B[Ve+1]+Fe[8]*B[Ve+2]+Fe[12],ie=Fe[2]*B[Ve]+Fe[6]*B[Ve+1]+Fe[10]*B[Ve+2]+Fe[14],Ce=pe*w.ax+ie*w.az,Ke=Fe[1]*B[Ve]+Fe[5]*B[Ve+1]+Fe[9]*B[Ve+2]+Fe[13]-w.lieAcross*Ce,ot=pe*P[0]+Ke*P[1]+ie*P[2];q=Math.max(q,Math.abs(Ce)),j=Math.min(j,ot),X=Math.max(X,ot),ne=Math.max(ne,Math.hypot(pe,Ke,ie))}}),q+=O+.02,j-=O*.5+.01,X+=O+.02,C.setAttribute("iPlant",new o.InstancedBufferAttribute(M,4)),C.setAttribute("iGround",new o.InstancedBufferAttribute(R,3)),y.frustumCulled=!1,c.add(y);let re=ne+10;r.left=-q,r.right=q,r.bottom=j,r.top=X,r.near=.01,r.far=2*re,r.position.set(-F[0]*re,-F[1]*re,-F[2]*re),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-F[0],-F[1],-F[2]),l.uBakeWidth.value=O,l.uBakeTone.value=L,l.uBakeLie.value.set(w.ax,w.az,w.lieAcross);let ee=s.getRenderTarget(),ke=s.getClearAlpha();s.getClearColor(b),s.setClearColor(0,0);for(let me of[0,1])l.uBakeMode.value=me,s.setRenderTarget(me?i:h,x),s.clear(),s.render(c,r);s.setRenderTarget(ee),s.setClearColor(b,ke),c.remove(y);for(let me of Object.keys(C.attributes))me!=="iPlant"&&me!=="iGround"&&C.deleteAttribute(me);C.setIndex(null),C.dispose(),y.dispose();let He=Math.cos(V);return{w:2*q,h:(X-j)/He,y0:j/He}}return{reserve:m,bake:p,read(x){let k=new Uint8Array(At*At*4),E=s.getRenderTarget();s.setRenderTarget(i,x),s.readRenderTargetPixels(i,0,0,At,At,k);let S=new Uint16Array(At*At*4);return s.setRenderTarget(h,x),s.readRenderTargetPixels(h,0,0,At,At,S),s.setRenderTarget(E),{aux:k,color:S}},get layers(){return d},dispose(){for(let x of[h,i])x&&x.dispose();h=i=null,d=0,n.dispose()}}}function Xn(e){let o=[],s=[],a=[],c=[],r=[],l=[],n=[],h=[];for(let f=0;f<3;f++){let b=f/2;for(let m of[-1,1])o.push(m*.5,b,0),s.push(0,0,1),a.push(1,1,1),c.push(m*.5,0,0),r.push(b,0,0,0),l.push(0,-.5,1),n.push(m,0,0);if(f){let m=(f-1)*2;h.push(m,m+1,m+2,m+2,m+1,m+3)}}let i=new e.BufferGeometry,d=(f,b,m)=>i.setAttribute(f,new e.Float32BufferAttribute(b,m));return d("position",o,3),d("normal",s,3),d("color",a,3),d("aSide",c,3),d("aBend",r,4),d("aMisc",l,3),d("aSoft",n,3),i.setIndex(h),i.computeBoundingSphere(),i.computeBoundingBox(),i}var Et=Math.PI/180,zt=1.8,m0=4.5,p0=3e3;async function g0(e){let{THREE:t,scene:o,CONFIG:s,params:a}=e,{LAYOUT:c,MILLS:r,CAMERA:l}=s,{noise2:n,millLandDistance:h,shoreWobble:i,pathMask:d}=e.ground,f=e.groundHeight,{material:b,sprite:m,uniforms:p,clumpUniforms:x}=Kn(e);e.applyHaze(b),e.applyHaze(m);let k=new t.Group;k.name="vegetation";let E=[],S=[],w={leftMass:0,bedPlumes:0},g=(u,H,W)=>{let oe=Math.min(1,Math.max(0,(W-u)/(H-u)));return oe*oe*(3-2*oe)},D=(u,H)=>Math.atan2(-u,-H)/Et,T=(u,H,W=7)=>r.every(oe=>Math.hypot(u-oe.x,H-oe.z)>W),z=new t.Matrix4,v=new t.Quaternion,A=new t.Quaternion,_=new t.Euler,N=new t.Vector3,I=new t.Vector3,C=[];function y(u,H,W,{density:oe,layer:ge=e.LAYERS.BOTH,rnd:$,keepOrder:ce=!1,over:he=zt,leaves:de=null,share:Ae=null}){if(!W.length)return;if(!ce)for(let te=W.length-1;te>0;te--){let le=Math.floor($()*(te+1));[W[te],W[le]]=[W[le],W[te]]}let Le=new Float32Array(W.length*16),ae=new Float32Array(W.length*4),fe=new Float32Array(W.length),K=new Float32Array(W.length),Y=new Float32Array(W.length),we=new Float32Array(W.length*2);W.forEach((te,le)=>{_.set(te.tz||0,0,-(te.tx||0)),v.setFromEuler(_),A.setFromAxisAngle(t.Object3D.DEFAULT_UP,te.yaw),v.multiply(A),z.compose(N.set(te.x,te.y??f(te.x,te.z),te.z),v,I.set(te.s,te.s*(te.sy||1),te.s)),z.toArray(Le,le*16),fe[le]=N.x,K[le]=N.y,Y[le]=N.z,we[le*2]=I.x,we[le*2+1]=I.y,ae[le*4]=$(),ae[le*4+1]=te.c??$.range(-1,1),ae[le*4+2]=te.g??$.range(-.4,.4),ae[le*4+3]=te.open??1}),H.boundingSphere||H.computeBoundingSphere(),H.boundingBox||H.computeBoundingBox(),C.push({name:u,geometry:H,inst:{n:W.length,matrices:Le,data:ae,xs:fe,ys:K,zs:Y,sizes:we},density:oe,layer:ge,over:he,leaves:de,share:Ae,id:C.length})}let M=new Set(["iPlant","iClump","iLie"]),R=[];function L(u,H,W,oe,ge,$,ce,he=null){let{matrices:de,data:Ae,xs:Le,ys:ae,zs:fe,sizes:K}=oe,Y=H.boundingSphere,we=H.index.count/3/ce.over,te=(Pe,ve,ye)=>(Math.hypot(Y.center.x,Y.center.z)+Y.radius)*Math.max(K[Pe*2],K[Pe*2+1]*.35*ve)*(1+ye)+.3,le=(Pe,ve)=>{let ye=ge[Pe],[je,Oe]=ta(e.eye,Le[ye],fe[ye]),vt=te(ye,1,.3),ht=vt<Oe?Math.asin(vt/Oe):Math.PI;ve[0]=je-ht,ve[1]=je+ht,ve[2]=Oe-vt},Be=Pe=>{let ve=Do(t,H),ye=new t.InstancedMesh(ve,W,Pe.length),je=new Float32Array(Pe.length*4);Pe.forEach((Oe,vt)=>{ye.setMatrixAt(vt,z.fromArray(de,Oe*16)),je.set(Ae.subarray(Oe*4,Oe*4+4),vt*4)}),ve.setAttribute("iPlant",new t.InstancedBufferAttribute(je,4));for(let[Oe,vt,ht]of he||[]){let wt=new Float32Array(Pe.length*ht);Pe.forEach((Z,se)=>wt.set(vt.subarray(Z*ht,Z*ht+ht),se*ht)),ve.setAttribute(Oe,new t.InstancedBufferAttribute(wt,ht))}return ye.name=u,ye.layers.set($),ye.computeBoundingSphere(),ye.userData.ranks=Pe,k.add(ye),R.push(ye),ye},De=(Pe,ve)=>{Pe.bound=(ye,je,Oe)=>{let vt=1/0,ht=-1/0;for(let wt of ve){let Z=(Y.center.y+Y.radius)*K[wt*2+1]*ye;vt=Math.min(vt,ae[wt]-Y.radius*K[wt*2+1]),ht=Math.max(ht,Math.max(ae[wt],0)*Oe+Z*(1+je))}Pe.block=Ca(e.eye,wt=>{for(let Z of ve)wt(Le[Z],fe[Z],te(Z,ye,je))},vt-.3,ht+.3)},S.push(Pe)},Re=za(ge.length,le,we,p0).map(Pe=>Pe.map(ve=>ge[ve])),Ze=Re.map(Be);if(Re.length===1)De(e.culler.add(Ze[0],null),Re[0]);else{let Pe=Be(ge);e.culler.addSet(Pe,Ze.map(ve=>({mesh:ve,block:null}))).forEach((ve,ye)=>De(ve,Re[ye])),Ze.unshift(Pe)}return E.push({...ce,name:u,meshes:Ze}),Ze}let V=(u,H,W)=>{let oe=Array.from({length:H},()=>[]);for(let ge of u)oe[Math.floor(W()*H)].push(ge);return oe};function F(u,H,W=.1,oe=.05){return u.tx=(n(u.x*.55+3,u.z*.55+40)-.5)*2*W+H.gauss()*oe,u.tz=(n(u.x*.55+71,u.z*.55+9)-.5)*2*W+H.gauss()*oe,u}let P=(u,H)=>c.dike.xWater+i(u,H)*.35;function B(u,H){let W=P(u,H)-u,oe=n(u*.33+12,H*.21+5),ge=n(u*.9+60,H*.75+33),$=(g(.4,.7,n(u*.3+31,H*.5+77))*2.1+.35*ge+.9*n(u*1.7+19,H*.9+4)-.3)*g(-24,-42,H)-.3*g(-34,-20,H),ce=g(-12,-17,H),he=-.35-$+ce*((n(H*.35+5,3.3)-.5)*.9+(n(H*1.1+1,7.7)-.5)*.5-1.2*g(.55,.8,n(H*.23+3,9.5))),de=1.25+(oe-.5)*1+(ge-.5)*.6,Ae=.3+.7*g(.2,.45,ge),Le=1-g(he-.2,he+.5,W),ae=g(he-.35,he+.2,W)*(1-.8*g(de*.4,de+.5,W))*(1-g(de+.6,de+1.8,W))*Ae*(1-.75*Le*g(.4,.62,n(u*1.2+13,H*1.1+8))),fe=Math.hypot(u-l.position[0],H-l.position[2]),K=W-de,Y=2.2+6.8*(1-g(18,26,fe)),we=.6+.6*n(u*.17+40,H*.13+8)+.4*(oe-.5),te=1+(1-g(13,21,fe))*Math.exp(-Math.max(0,K)/1.5),le=25*Math.exp(-Math.max(0,K)/1.9)*te*g(0,.8,K)*(1-g(Y-1.2,Y,K))*we*(1-g(30,37,D(u,H)))*(.85+.15*g(34,27,D(u,H))),Be=ce*(1-g(he-1.3,he-.1,W)**2)*g(he-1.5,he-1.2,W)*g(.35,.7,n(u*.8+3,H*.45+91));return{d:W,D:fe,out:K,dense:ae,loose:le,stray:Be,over:Le,land:he}}let O=(u,H)=>(1.3+.4*n(u*.4+7,H*.3+21)+.3*n(u*1.5+41,H*1.2+2)**2)*(.88+.24*n(u*2.1+3,H*.9+57))*(.74+.32*n(H*.3+3,5.5)+.2*n(H*.08+11,2.5))*(1-.5*g(-50,-120,H));function q(){let u=e.rng("reed-belt"),H=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],W={};for(let K of H){let Y=[],we=[],te=[],De=(K.z1-K.z0)*11.8,Re=Math.max(K.dense,K.loose*30),Ze=Math.round(De*Re*zt);for(let Pe=0;Pe<Ze;Pe++){let ve=u.range(-13,-1.2),ye=u.range(K.z0,K.z1),je=u()*Re,Oe=B(ve,ye),vt=.85*Math.max(0,-f(ve,ye)),ht=1-.16*g(-22,-12,ye);if(je<K.dense*Oe.dense){let wt=(Math.min(2,ht*O(ve,ye))*(1-.3*g(.2,1.2,-Oe.d)-.15*g(-.3,1.2,Oe.out))+vt)/2.1,Z=n(ve*1.3+90,ye*.9+14),se=u()<.1?u.range(1.08,1.2):1,Se=(2.05+vt+1.5*g(12,18,Oe.D))/2.4,ue=F({x:ve,z:ye,s:Math.min(Se,wt*u.range(.8,1.1)*se),yaw:u()*6.283,thin:Oe.out>-.45,open:.5+.2*g(-.6,.6,Oe.out),c:u.gauss()*.25+(Z-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Oe.over*u.range(.05,.4),Y.push(ue)}else if(je<K.dense*Oe.dense+K.loose*Oe.loose/m0){let wt=Math.min(2.2,2.6-.052*Oe.D)+.5*(1-g(.8,2.5,Oe.out))*g(18,26,Oe.D);if(wt<.9)continue;let Z=u()<.25?u.int(1,2):u.int(3,8),se=u.range(.15,.6),Se=1-.6*u()**1.3;for(let ue=0;ue<Z;ue++){let Ee=u()*6.283,nt=se*Math.sqrt(u()),yt=wt*Math.max(.33,Math.min(1.08,Se*u.range(.6,1.12)))+vt,Ct=F({x:ve+Math.cos(Ee)*nt,z:ye+Math.sin(Ee)*nt,s:yt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Ct.tx+=u.range(.2,.35)*(u()<.5?-1:1),Ct.tz+=u.range(-.15,.15)),we.push(Ct)}}else je<K.dense*.4*Oe.stray&&te.push(F({x:ve,z:ye,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}W[K.name]={tufts:Y,loose:we,strays:te}}let oe=K=>es(u,K),ge={density:"reed",rnd:u},$={...ge,layer:e.LAYERS.MAIN_ONLY},ce={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},he={...$,share:()=>1-.25*Math.min(1,w.bedPlumes)},de=W.near.tufts.filter(K=>!K.thin),Ae=W.near.tufts.filter(K=>K.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((K,Y,we)=>y(`reed bed near ${Y}`,qo(u,{...ce,fill:7,...K}),de.filter((te,le)=>le%we.length===Y),he)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((K,Y,we)=>y(`reed bed edge ${Y}`,qo(u,{...ce,fill:3,...K}),Ae.filter((te,le)=>le%we.length===Y),$)),y("reed bed near mirror",oe({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),W.near.tufts.map(K=>({...K})),{...ge,layer:e.LAYERS.REFLECTION_ONLY});let Le={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Qa,blur:.5,upright:!0},ae=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(W.near.loose.concat(W.side.loose),ae.length,u).forEach((K,Y)=>y(`reed stalk ${Y}`,oe({...Le,...ae[Y]}),K,ge)),y("reed stray",oe({...Le,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),W.near.strays.concat(W.mid.strays,W.far.strays),$);let fe=K=>K.z<-60;V(W.mid.tufts.filter(K=>!fe(K)),2,u).forEach((K,Y)=>y(`reed bed mid ${Y}`,qo(u,{reeds:6,spread:.4,vary:.2+.06*Y,fan:.08+.05*Y,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),K,ge)),y("reed loose mid",oe({...Le,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),W.mid.loose,ge),y("reed mass far",To(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),W.far.tufts.concat(W.far.loose,W.mid.tufts.filter(fe)),ge),y("reed tuft side",oe({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),W.side.tufts,ge),j(W.near.tufts,W.mid.tufts.filter(K=>!fe(K)))}function j(u,H){let W=e.rng("reed-bed-plumes"),oe=()=>w.bedPlumes,ge=(ae,fe)=>W.gauss()*.2+(n(ae*1.3+90,fe*.9+14)-.5)*.9,$=ae=>({x:ae.x+W.gauss()*.12,z:ae.z+W.gauss()*.12,s:ae.s*(.78+.24*n(ae.z*.8+31,6.6)),yaw:W()*6.283,tx:ae.tx,tz:ae.tz,c:ge(ae.x,ae.z)+1.05,g:W.range(.1,.6),open:ae.open}),ce=ae=>B(ae.x,ae.z).over<.4,he={density:"reed",rnd:W,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:oe};V(u.filter(ce).map($),2,W).forEach((ae,fe)=>y(`reed bed plumes ${fe}`,ts(W,{tufts:20,spread:.4,size:1.2,from:.25}),ae,he)),y("reed bed plumes mid",ts(W,{tufts:9,spread:.45,size:1.4,from:.3}),H.filter(ce).map($),he);let de=[],Ae=[],Le=Math.round(2520*1.5);for(let ae=0;ae<Le;ae++){let fe=W.range(-70,-11),K=P(c.dike.xWater,fe)+W.range(-.9,2.1),Y=f(K,fe);if(Y<-.1)continue;let we=B(K,fe),te=we.land-we.d;te>.5&&te<1.7&&W()<.25*g(.62,.75,n(K*1.1+51,fe*.7+17))?de.push(F({x:K,z:fe,y:Y,s:W.range(.35,.6),yaw:W()*6.283,c:ge(K,fe)+.8,g:W.range(.1,.6),open:.6},W,.12,.1)):te>-.9&&te<.4&&W()<g(.45,.6,n(fe*.45+29,3.1))*(.4+.6*g(.3,.6,n(K*1.4+7,fe*1.2+29)))&&Ae.push({x:K,z:fe,y:Y,s:W.range(1.5,2.9),sy:W.range(.8,1.15),yaw:W()*6.283,c:W.gauss()*.3-1,g:W.range(0,.5),open:.4})}y("reed clumps in grass",qo(W,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),de,he),y("grass among reeds",Uo(W,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Ae,{...he,density:"grass"})}function X(){let u=e.rng("mill-land"),H=l.position,W=c.millShore.map(Z=>[...Z]);W[0]=[-11.5,-760],W[W.length-1]=[-150,-6];let oe=[],ge=[],$=[],ce=[],he=[],de=[],Ae=[],Le=[],ae=(Z,se)=>{let Se=D(Z,se);return g(43,48,Se)*(1-g(61,64,Se))},fe=(Z,se)=>{let Se=D(Z,se);return g(53,55.5,Se)*(1-g(60,61.5,Se))},K=(Z,se,Se)=>{let ue=D(Z,se),Ee=g(17,19,ue)*(1-g(42,46,ue))*g(-106,-92,se);return .13+.045*Math.max(0,Se-2)+4*(1-Ee)},Y=(Z,se)=>1-g(31,36,D(Z,se)),we=(Z,se,Se)=>{let ue=D(Z,se),Ee=Math.hypot(Z-H[0],se-H[2]);return ue<30.7||ue>33.8||Ee>170?!0:f(Z,se)+Se<H[1]-.0128*Ee-.3},te=(Z,se,Se,ue)=>{let Ee=Math.hypot(Z-H[0],se-H[2]);we(Z,se,.8*Se)&&(Ee<95?oe:ge).push({x:Z,z:se,s:Se,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Z=0;Z+1<W.length;Z++){let[se,Se]=W[Z],[ue,Ee]=W[Z+1],nt=Math.hypot(ue-se,Ee-Se),yt=-(Ee-Se)/nt,Ct=(ue-se)/nt,Pt=Math.round(nt*34*zt);for(let Jt=0;Jt<Pt;Jt++){let $o=u(),Ro=u.range(-7,7),mt=se+(ue-se)*$o+yt*Ro,pt=Se+(Ee-Se)*$o+Ct*Ro,ba=Math.hypot(mt-H[0],pt-H[2]);if(u()>Math.min(1,(42/ba)**1.5))continue;let eo=h(mt,pt);if(eo<-.5||!T(mt,pt,6.5))continue;let po=n(mt*.13+80,pt*.13+14),ro=n(mt*.5+8,pt*.5+54),io=g(-31,-37,mt)*g(-55,-40,pt),Yo=ae(mt,pt),lr=g(.55,.72,n(mt*.21+5,pt*.21+61)+.1*io+.4*io*Yo);if(K(mt,pt,eo)<.5){u()<.05?Ae.push(F({x:mt,z:pt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):eo<1.5&&u()<.7*(.3+ro)&&de.push({x:mt,z:pt,s:u.range(.4,.9)*(.5+po),sy:u.range(.6,1.4)*(1-.4*g(.5,1.5,eo)),yaw:u()*6.283,c:-.5+1*Y(mt,pt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let hs=n(mt*.3+50,pt*.3+7),ds=1+6*po+4*io;if(u()<(.6+.4*Yo)*lr*(1-g(ds,ds+2+3*ro,eo))*(.25+.75*g(.4,1,eo))){let hr=fe(mt,pt)*io,fs=(.2+.3*ro+.3*po+.2*io+.15*io*Yo+.16*hr*g(0,2,eo))*u.range(.6,1.15);if(!we(mt,pt,2*fs))continue;(ba<95?$:ce).push(F({x:mt,z:pt,s:fs,yaw:u()*6.283,c:u.gauss()*.2+(hs-.5)*.6-.7-.5*Yo+.1*Y(mt,pt),g:u.range(-.3,.2)-.6*(1-Y(mt,pt)),open:.8},u,.14,.09));continue}let cr=g(-.5,1.4,eo),ur=(.45+1.5*po*po+.5*ro*po+.35*io)*(.55+.45*cr)*(1+.5*g(90,300,ba));u()<.55+.6*ro&&te(mt,pt,ur,{g:(ro-.65)*1.2+u.gauss()*.15+.8*Y(mt,pt),c:(hs-.5)*2+(ro-.5)*.8+1.5+.4*Y(mt,pt)+u.gauss()*.2})}}for(let Z=0;Z<3e3*zt;Z++){let se=u.range(16,46)*Et,Se=44*Math.pow(2.6,u()),ue=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se,nt=h(ue,Ee),yt=K(ue,Ee,nt);if(nt<.1||yt>.85||!T(ue,Ee,6.5))continue;let Ct=n(ue*.22+41,Ee*.16+8),Pt=n(ue*.7+8,Ee*.5+54);u()>.45+Pt||he.push({x:ue,z:Ee,s:u.range(.8,1.5),sy:Math.min(2.4,yt/.17*(.35+.9*Pt)),yaw:u()*6.283,c:(Ct-.5)*1.2+(Pt-.5)*.5+u.gauss()*.1+1.1+.8*Y(ue,Ee),g:(Ct-.5)*.8,open:.8})}r.forEach((Z,se)=>{let Se=Math.round((se===0?90:60)*zt);for(let ue=0;ue<Se;ue++){let Ee=u()*6.283,nt=u.range(5.4,9.5),yt=n(Math.cos(Ee)*2.2+20+se*9,Math.sin(Ee)*2.2+20);te(Z.x+Math.cos(Ee)*nt,Z.z+Math.sin(Ee)*nt,(.35+.5*yt*yt)*(se===0?.6:1.1),{c:(yt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let le=Math.round(1500*zt);for(let Z=0;Z<le;Z++){let se=u.range(2,100)*Et,Se=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se;if(h(ue,Ee)<5||!T(ue,Ee))continue;let nt=n(ue*.055+2,Ee*.055+90);u()>.15+1.1*g(.3,.65,nt)||te(ue,Ee,Math.min(K(ue,Ee,12)*1.6,.5+.9*nt)*u.range(.7,1.3)*(1+.5*g(90,300,Se)),{g:u.range(.4,1),c:(n(ue*.12+33,Ee*.12)-.5)*1+.8+u.gauss()*.2})}let Be=Math.round(3e3*zt);for(let Z=0;Z<Be;Z++){let se=u.range(11,58)*Et,Se=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se;if(h(ue,Ee)<3||!T(ue,Ee,9))continue;let nt=n(ue*.045+12,Ee*.045+40),yt=n(ue*.16+2,Ee*.16+81),Ct=104+44*(nt-.5)+16*(yt-.5);if(u()>g(Ct-9,Ct+12,Se)*(.2+.9*g(.25,.6,.6*yt+.4*n(ue*.09+5,Ee*.09+70))))continue;let Pt=g(.2,.8,n(ue*.09+12,Ee*.05+40)),Jt=(.12+.34*Pt*(.4+nt)+.3*yt)*u.range(.6,1.2);we(ue,Ee,2*Jt)&&Le.push(F({x:ue,z:Ee,s:Jt,yaw:u()*6.283,c:(yt-.5)*.9+(nt-.5)*.9+u.gauss()*.12+.75+.35*g(130,210,Se)-.6*g(36,46,se/Et),g:u.range(.2,.9)-.9*g(.7,1,Pt),open:.8},u,.1,.06))}let De=[],Re=Math.round(3400*zt);for(let Z=0;Z<Re;Z++){let se=u.range(38,78),Se=38+34*Math.sqrt(u()),ue=-Math.sin(se*Et)*Se,Ee=-Math.cos(se*Et)*Se,nt=h(ue,Ee);if(nt>3.4||nt<-6.5)continue;let yt=n(ue*.28+14,Ee*.28+66),Ct=g(38,41,se)*(1-g(72,78,se))*g(-6.5+2.5*yt,-3.5+2*yt,nt)*(1-.6*g(1.5,3.4,nt));if(u()>Ct)continue;let Pt=g(44.5,46.5,se)*(1-g(53.5,55.5,se)),Jt=n(ue*1.1+3,Ee*1.1+47),$o=(1.5+.55*g(42,47,se))*(.94+.24*yt)*(.84+.34*Jt)*(1-.32*Pt)*u.range(.85,1.08),Ro=Math.max(f(ue,Ee),-.1);De.push(F({x:ue,z:Ee,y:Ro,s:($o-Ro)/2,yaw:u()*6.283,c:u.gauss()*.3+(yt-.5)*.8+(Jt-.5)*.7-.2+.3*g(47,41,se)+.7*g(51,56,se)-.4*Pt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ze=e.rng("left-reed-mass"),Pe=De.map(Z=>{let se=D(Z.x,Z.z),Se=1-.38*g(.4,.7,n(Z.x*.17+90,Z.z*.17+12))-.16*n(Z.x*.6+7,Z.z*.6+33),ue=n(Z.x*.28+14,Z.z*.28+66),Ee=n(Z.x*1.1+3,Z.z*1.1+47),nt=g(44.5,46.5,se)*(1-g(53.5,55.5,se));return{x:Z.x,z:Z.z,y:Z.y,s:Z.s*Se*1.1,yaw:se*Et,tx:Z.tx,tz:Z.tz,c:Ze.gauss()*.06+(ue-.5)*1.1+(Ee-.5)*.7-.3+.3*g(47,41,se)+.7*g(51,56,se)-.8*nt,g:Ze.range(.2,.5),open:.45}}),ve={density:"grass",rnd:u},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},je=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(oe,3,u).forEach((Z,se)=>y(`bank growth ${se}`,Ko(u,{...ye,...je[se],sides:7,rings:2,segs:2}),Z,ve));let Oe=he.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,se)=>y(`yard turf ${Z}`,Ko(u,{...ye,tones:Z,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),he.filter((Se,ue)=>Oe[ue]===(se===1)),ve)),y("bank growth far",Ko(u,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ge,ve);let vt=de.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,se)=>y(`yard fringe ${Z}`,Ko(u,{...ye,tones:Z,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),de.filter((Se,ue)=>vt[ue]===(se===1)),ve));let ht={density:"reed",rnd:u},wt={segs:2,tone:Wt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Z,se)=>y(`bank reed ${se}`,To(u,{...wt,glow:.18,...Z}),$.filter((Se,ue)=>ue%2===se),ht)),y("bank reed stems",es(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Ae,ht),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Z,se)=>y(`reed stand left ${se}`,To(u,{segs:2,tone:Za,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Z}),De.filter((Se,ue)=>ue%2===se),{...ht,share:()=>1-w.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Z,se)=>y(`reed mass left ${se}`,On(Ze,{tone:Za,glow:.3,foot:.5,...Z}),Pe.filter((Se,ue)=>ue%2===se),{density:"reed",rnd:Ze,share:()=>w.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Z,se)=>y(`reed field ${se}`,To(u,{...wt,tone:Qa,glow:.05,uneven:.1,foot:1,...Z}),Le.filter((Se,ue)=>ue%2===se),{...ht,layer:e.LAYERS.MAIN_ONLY})),y("bank reed far",To(u,{...wt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ce,ht)}function ne(){let u=e.rng("dike-grass"),H={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},W=[],oe=[],ge=[],$=[],ce=(te,le)=>.5*te-.85*le-.6,he=(te,le)=>1-g(-2.2,0,te+.7-(n(le*.3+14,2.7)-.5)*1.2-(n(le*1.1+5,8.1)-.5)*.5),de=te=>g(-19,-13,te),Ae=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Le=(te,le,Be,De,Re)=>{let Ze=Math.round((le-te)*12.2*Be*zt);for(let Pe=0;Pe<Ze;Pe++){let ve=u.range(-3.9,8.3),ye=u.range(te,le),je=f(ve,ye);if(je<(ve<0?-.24:.02))continue;let Oe=d(ve,ye);if(Oe>.12&&!(Oe<.55&&u()<.25))continue;let vt=n(ve*.8+17,ye*.45+70),ht=Math.max(1-g(-2.9,-1.3,ve),g(5,7.4,ve)*.85),wt=he(ve,ye),Z=ve>-.3&&ve<2.7,se=g(-1.6,-.2,ve)*(1-g(3.4,4.6,ve)),Se={x:ve,z:ye,y:je+.01-.04*Math.min(1,4*Math.max(Oe,d(ve-.45,ye),d(ve+.45,ye))),yaw:Ae+(n(ve*.5+9,ye*.3+41)-.5)*2.4+u.gauss()*.8,c:ce(se,wt)+.2-.3*de(ye),g:.3*se+.1-.6*de(ye),open:.6+.4*se};Se.tx=Math.atan((f(ve-.2,ye)-f(ve+.2,ye))/.4),Se.tz=Math.atan((f(ve,ye-.2)-f(ve,ye+.2))/.4);let ue=(.75+.5*vt+ht*.4)*(Z||Oe>.12?.6:1)*u.range(.8,1.2);Se.s=De?ue*1.15:ue,Se.sy=1-.55*g(5.4,7,ve),Re.push(Se)}};Le(-34,-9.5,4.6,!1,W),Le(-160,-34,2.3,!0,ge),Le(-9.5,14,1.6,!0,$);let ae=Math.round(50.5*12.2*7.5*zt);for(let te=0;te<ae;te++){let le=u.range(-3.9,8.3),Be=u.range(-60,-9.5),De=f(le,Be);if(De<(le<0?-.1:.05)||Math.max(d(le,Be),d(le-.15,Be),d(le+.15,Be))>.1)continue;let Re=le>-.3&&le<2.7,Ze=g(.25,.7,n(le*.9+44,Be*.6+3))*(.4+.6*g(.3,.6,n(le*2.6+7,Be*1.9+60)));if(u()>(Re?.3:.15+.85*Ze)*g(-62,-30,Be))continue;let Pe=Math.max(1-g(-2.9,-1.3,le),g(5,7.4,le)*.85),ve=he(le,Be),ye=g(-1.6,-.2,le)*(1-g(3.4,4.6,le)),je=u()<.3;oe.push({x:le,z:Be,y:De-.01,s:(.55+1*u()**2.2)*(Re?.55:.8+.45*Pe)*(1+.5*g(-30,-60,Be))*(je?.7:1),sy:u.range(.7,1.3)*(1-.4*g(5.4,7,le))*(je?1.5:1),yaw:u()*6.283,c:ce(ye,ve)+(je?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*de(Be),g:u.range(.2,.8)-.8*de(Be),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((te,le,Be)=>y(`turf ${le}`,os(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...te}),W.filter((De,Re)=>Re%Be.length===le),H)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((te,le,Be)=>y(`tussock ${le}`,qn(u,te),oe.filter((De,Re)=>Re%Be.length===le),H));let fe=[],K=Math.round(85*2.6*7*zt);for(let te=0;te<K;te++){let le=u.range(-95,-10),Be=P(c.dike.xWater,le)+u.range(-.9,1.7),De=f(Be,le);if(De<-.12)continue;let Re=n(Be*.7+23,le*.38+51);u()>g(.3,.65,Re)*(1-g(.9,1.7,Be-P(Be,le)))||fe.push({x:Be,z:le,y:De,s:u.range(.9,1.8)*(.6+.8*Re),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}y("verge tufts",Uo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),fe,H),y("turf mid",os(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ge,H),y("grass side",Uo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,H);let Y=[],we=Math.round(1500*zt);for(let te=0;te<we;te++){let le=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Be=u.range(-75,-1.5)*Et,De=u()<.3,Re=-Math.cos(Be)*le,Ze=De?c.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Be)*le,Pe=f(Ze,Re);if(Ze<16||Pe<.02)continue;let ve=n(Ze*.05+9,Re*.05+3);Y.push({x:Ze,z:Re,y:Pe,s:(De?.8:.4+.6*ve)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}y("field grass",Uo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Y,H)}function re(){let u=e.rng("shrubs"),H=(K,Y)=>{let we=l.yawDeg*Et+Math.atan((1376-K)/2023);return{x:-Math.sin(we)*Y,z:-Math.cos(we)*Y}},W=(K,Y,we,te=1)=>({...H(K,Y),s:we,sy:te,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),oe=[W(385,51.5,1.12),W(470,53.5,.95),W(590,51.5,.98),W(655,53,.72),W(8,57,1),W(530,52,.85),W(430,50.5,.8,1.1),W(560,50.5,.78),W(626,50.5,.8,1.1),W(-50,56,.95),W(500,50.5,.72),W(352,52.5,.7),W(410,54.5,.98),W(545,55,.92),W(-160,56,1),W(605,54.5,.85),W(450,50.6,.6,.8),W(610,50,.5,.8),W(480,50.4,.6,.8),W(345,52,.5,.8)],ge=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(K=>fe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...K})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};ge.forEach((K,Y)=>y(`shrub ${Y}`,K.geometry,oe.filter((we,te)=>te%4===Y),{...$,leaves:K}));let ce=fe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});y("small tree",ce.geometry,[W(832,109,1),W(812,113,.7)].map(K=>({...K,c:1.1,g:.8})),{...$,leaves:ce,over:1});let he=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(K=>({...W(...K),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(K=>fe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...K})).forEach((K,Y)=>y(`thicket ${Y}`,K.geometry,he.filter((we,te)=>te%2===Y),{...$,leaves:K}));let Ae=[],Le=(K,Y,we)=>Ae.push({x:K,z:Y,s:we,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((K,Y)=>{if(Y!==0)for(let we=0;we<8;we++){let te=u.range(-.4,Math.PI+.6),le=u.range(7,14);Le(K.x+Math.cos(te)*le,K.z+Math.sin(te)*le,(.3+.55*u()**1.5)*(1+Y*.15))}});for(let K=0;K<46;K++){let Y=-118*Math.pow(6,u()),we=-30.5-24*u()**1.7;T(we,Y,9)&&Le(we,Y,(.22+.85*u()**2.2)*(1-Y/1100))}for(let K of[1110,1190,1300,1330,1445,1500]){let Y=H(K+u.range(-15,15),u.range(118,170));Le(Y.x,Y.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(K=>fe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...K})).forEach((K,Y)=>y(`bush ${Y}`,K.geometry,Ae.filter((we,te)=>te%3===Y),{...$,leaves:K}));function fe(K){let Y=Un(u,{...K,leaves:Math.round(K.leaves*1.6)});return Y.leafIndexCount=Y.geometry.index.count-Y.branchIndexCount,Y.over=1.6,Y}}q(),X(),ne(),re(),o.add(k);let ee=e.quality,ke={reed:1,grass:ee.plants?.grass??1,shrub:ee.plants?.shrub??1},He=(u,H=1)=>{let W=.45+.55*ee.vegetation,oe=Math.min(1,Math.min(1.6,ke.shrub)/u.over*W)*H;return u.branchIndexCount+Math.floor(u.leafIndexCount*oe/6)*6},me=u=>{let H=ke[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,H*1.6)*(H>1?H:1))):Math.min(u.total,Math.round(u.total/u.over*H*ee.vegetation*(u.share?u.share():1)))},Te=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ze=Te(e.quality.lod),Ne=Yn(e,x),$e=Xn(t),Fe={x:e.eye.x,y:l.position[1],z:e.eye.z},Ve=3,pe=8,ie=(u,H)=>{let W=Math.imul(H+1,2654435761)^Math.imul(u+7,40503);return W=Math.imul(W^W>>>15,2246822507),W^=W>>>13,(W>>>0)/4294967296},Ce=()=>{let u=2*Math.tan(e.camera.fov*Et/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ke(u,H){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[H]){let{xs:W,zs:oe,sizes:ge}=u.inst,$=u.geometry.boundingBox,ce=2*Math.max($.max.x,-$.min.x)*ge[H*2]+.2,he=!1;for(let de=-1;de<=1&&!he;de+=.25)he=d(W[H]+de*ce,oe[H])>.1||ot(W[H]+de*ce,oe[H]);u.tight[H]=he?1:-1}return u.tight[H]>0}let ot=(u,H)=>u>c.path.xCenter&&f(u,H)<.03;function it(u,H){let{xs:W,zs:oe,n:ge}=u.inst,[$,ce]=ze.on?ze[u.density]:[1/0,1/0],he=[],de=[],Ae=[];for(let K=0;K<ge;K++){let Y=Math.hypot(W[K]-Fe.x,oe[K]-Fe.z)*H*(u.leaves?1:.85+.3*ie(u.id,K));(Y<$||Y<ce&&Ke(u,K)?he:Y<ce?de:Ae).push(K)}let Le=u.geometry.index.count/3,ae=(K,Y)=>K.concat(Y).sort((we,te)=>we-te),fe=K=>K.length*Le/u.over;return Ae.length&&fe(Ae)<3e3&&!u.leaves&&([de,Ae]=[ae(de,Ae),[]]),de.length&&fe(de)<600&&([he,de]=[ae(he,de),[]]),{whole:he,fewer:de,clumps:Ae,far:H}}let U=(u,H)=>u.whole.length===H.whole.length&&u.fewer.length===H.fewer.length;function be(u){if(u.model)return u.model;let H=u.geometry.attributes.aMisc,W=u.geometry.attributes.aBend,oe=0,ge=0;for(let ae=0;ae<H.count;ae++)H.getZ(ae)<0&&oe++,ge=Math.max(ge,W.getX(ae));let{xs:$,zs:ce,n:he}=u.inst,de=new Float32Array(he),Ae=new Float32Array(he);for(let ae=0;ae<he;ae++){let[fe,K]=ta(e.eye,$[ae],ce[ae]);de[ae]=fe*K,Ae[ae]=K}let Le=0;for(let ae=0;ae<he;ae++)Le+=u.geometry.boundingBox.max.y*u.inst.sizes[ae*2+1]/he;return u.model={flex:H.getX(0),turf:oe>H.count/2,top:Math.max(.2,ge),tall:Le,across:de,depth:Ae}}function G(u,H,W){if(u.front>170)return[H,W];let oe=Math.atan(H/2/u.front)/Et,ge=D(u.x-Fe.x,u.z-Fe.z);if(ge+oe<30.7||ge-oe>33.8)return[H,W];let $=Math.max(30.7-ge,ge-33.8),ce=2*u.front*Math.tan($*Et);return ce>.4*H?[ce,W]:[H,Math.min(W,Math.max(.15,Fe.y-.0128*u.front-.3-u.y))]}let Q=(u,H)=>Math.max(d(u,H),d(u-.3,H),d(u+.3,H))>.1;function Me(u,H){let W=$=>{let ce=0;for(;ce<H/2&&d(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az)<.1&&!ot(u.x+$*(ce+.1)*u.ax,u.z+$*(ce+.1)*u.az);)ce+=.1;return Math.min(ce,H/2)},[oe,ge]=[W(-1),W(1)];return oe+ge>H-.01?[H,0]:[Math.max(.1,oe+ge),(ge-oe)/2]}let Ge=0;function We(){let u=new Set(R);for(let $ of R){k.remove($);let ce=$.geometry;for(let he of Object.keys(ce.attributes))M.has(he)||ce.deleteAttribute(he);ce.setIndex(null),ce.dispose(),$.dispose()}e.culler.drop(u),R.length=0,S.length=0,E.length=0;let H=ze.on?1/ze.mirror:1,W=[],oe=[];for(let $ of C){let ce={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},he;if($.layer===e.LAYERS.BOTH){let de=it($,1),Ae=H===1?de:it($,H);he=U(de,Ae)?[[e.LAYERS.BOTH,de]]:[[e.LAYERS.MAIN_ONLY,de],[e.LAYERS.REFLECTION_ONLY,Ae]]}else he=[[$.layer,it($,$.layer===e.LAYERS.REFLECTION_ONLY?H:1)]];$.pictures=null;for(let[de,Ae]of he){if(Ae.whole.length&&L($.name,$.geometry,b,$.inst,Uint32Array.from(Ae.whole),de,ce),Ae.fewer.length){$.wide||($.wide=$.leaves?ss(t,$.geometry,1.5,$.leaves.branchIndexCount):ss(t,$.geometry,2));let Le=$.leaves?Ae.fewer:Ae.fewer.filter(ae=>ae%2===0);Le.length&&L(`${$.name} (fewer)`,$.wide,b,$.inst,Uint32Array.from(Le),de,{...ce,leafShare:.5})}if(Ae.clumps.length){let Le=be($),ae=ze[$.density][1],fe=[[],[]],K=me(ce),Y=Ae.clumps.filter(De=>De<K);for(let De of Y)Q($.inst.xs[De],$.inst.zs[De])||fe[$.inst.xs[De]<c.path.xCenter?0:1].push(De);let we=$.leaves?Y.map(De=>[De]):fe.flatMap(De=>De.length?jn(De,Le.across,Le.depth,Re=>ze.clump*Math.min(6,Math.max(1,Re*Ae.far/ae)),Re=>Math.max(1,.05*Re),Re=>Math.max(.8,Math.min(.15*Re,.7*Le.tall/(Fe.y/Re+.05)))):[]);if(!we.length)continue;let te=we.map(De=>$n(Fe,$.inst,De,$.geometry.boundingBox)),le=De=>{let Re={kind:$,group:we[De],place:te[De],layer:oe.length};return oe.push(Re),Re},Be;if($.leaves&&$.inst.n<=pe)$.pictures||($.pictures=[]),Be=we.map((De,Re)=>$.pictures[De[0]]||($.pictures[De[0]]=le(Re)));else{let De=te.map(Re=>Re.front/Re.sy);if(!$.pictures){let Re=we.map((je,Oe)=>Oe).sort((je,Oe)=>De[je]-De[Oe]),Ze=we.map(je=>je.length).sort((je,Oe)=>je-Oe)[we.length>>1],Pe=Re.filter(je=>we[je].length===Ze),ve=Pe.length>=Ve?Pe:Re,ye=new Set(Array.from({length:Ve},(je,Oe)=>ve[Math.floor((Oe+.5)/Ve*ve.length)]));$.pictures=[...ye].map(je=>Object.assign(le(je),{away:De[je]}))}Be=De.map(Re=>$.pictures.reduce((Ze,Pe)=>Math.abs(Math.log(Pe.away/Re))<Math.abs(Math.log(Ze.away/Re))?Pe:Ze))}W.push({kind:$,layer:de,groups:we,places:te,pick:Be})}}}if(oe.length){Ne.reserve(oe.length),Ge=Ce();let $=oe[oe.length-1];for(let ce of oe)Object.assign(ce,Ne.bake(ce.layer,ce.kind.geometry,ce.kind.inst,ce.group,ce.place,Ge,ce.kind.leaves?He(ce.kind.leaves):1/0,ce===$))}let ge=new Map;for(let{kind:$,layer:ce,groups:he,places:de,pick:Ae}of W){let Le=be($);ge.has(ce)||ge.set(ce,[]);let{data:ae}=$.inst;he.forEach((fe,K)=>{let Y=de[K],we=Ae[K],te=we.place,[le,Be]=G(Y,Math.max(.05,Y.spread+(we.w-te.spread)*(Y.sx/te.sx)),we.h*(Y.rise/te.rise)),[De,Re]=$.leaves?[le,0]:Me(Y,le),Ze=[0,0,0];for(let ve of fe)for(let ye=0;ye<3;ye++)Ze[ye]+=ae[ve*4+1+ye]/fe.length;let Pe=Y.n/te.n*(De/le);ge.get(ce).push({front:Y.front,x:Y.x+Re*Y.ax,y:Y.y+Re*Y.lieAcross+we.y0*(Be/we.h),z:Y.z+Re*Y.az,w:De,h:Be,plant:[ie($.id+2e3,fe[0]),Ze[0],Ze[1],Ze[2]],clump:[we.layer,(Pe<.75?Pe:Math.max(1,Math.round(Pe)))*($.leaves||ie($.id+3e3,fe[0])<.5?1:-1),Le.flex,(Le.turf?-1:1)*Le.top],lie:Y.lieAcross})})}for(let[$,ce]of ge){ce.sort((ae,fe)=>ae.front-fe.front);let he=ce.length,de={n:he,matrices:new Float32Array(he*16),data:new Float32Array(he*4),xs:new Float32Array(he),ys:new Float32Array(he),zs:new Float32Array(he),sizes:new Float32Array(he*2)},Ae=new Float32Array(he*4),Le=new Float32Array(he*4);ce.forEach((ae,fe)=>{z.compose(N.set(ae.x,ae.y,ae.z),v.identity(),I.set(ae.w,ae.h,ae.w)),z.toArray(de.matrices,fe*16),de.data.set(ae.plant,fe*4),de.xs[fe]=ae.x,de.ys[fe]=ae.y,de.zs[fe]=ae.z,de.sizes[fe*2]=ae.w,de.sizes[fe*2+1]=ae.h,Ae.set(ae.clump,fe*4),Le[fe*4]=ae.lie}),L("clumps",$e,m,de,Uint32Array.from(de.xs.keys()),$,{clumps:!0,total:he,over:1,leaves:null},[["iClump",Ae,4],["iLie",Le,4]])}}We();let dt=(u,H)=>{let W=0,oe=u.length;for(;W<oe;){let ge=W+oe>>1;u[ge]<H?W=ge+1:oe=ge}return W};function Ye(){for(let u of E){let H=u.clumps?u.total:me(u),W=u.leaves?He(u.leaves,u.leafShare):null;u.count=H;for(let oe of u.meshes)oe.count=dt(oe.userData.ranks,H),W!==null&&oe.geometry.setDrawRange(0,W),oe.userData.on=oe.count>0,oe.visible=oe.userData.on}}let lt=0,ft=()=>ze.on&&(lt=performance.now()),ut=u=>a.define({tab:"Foliage",step:.01,...u});ut({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:zt,value:1,onChange:u=>(ke.reed=u,Ye(),ft())}),ut({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:zt,value:ke.grass,onChange:u=>(ke.grass=u,Ye(),ft())}),ut({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:ke.shrub,onChange:u=>(ke.shrub=u,Ye(),ft())}),ut({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>p.uVegHeight.value=u}),ut({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>p.uVegVariation.value=u}),ut({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>p.uVegThrough.value=u}),ut({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>p.uVegBend.value=u}),ut({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(w.leftMass=u,Ye(),ft())}),ut({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(w.bedPlumes=u,Ye(),ft())}),ut({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>p.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:ee.vegetation,onChange:u=>e.leveling()||(ee.vegetation=u,Ye(),ft())});let St=(u,H,W,oe,ge)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:H,value:W(ze),...ge,onChange:$=>{e.leveling()||(oe(ze,$),lt=performance.now())}}),Tt={unit:"m",min:5,max:400,step:5},cs=[["lod","Simpler plants with distance",u=>u.on,(u,H)=>u.on=!!H,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,H)=>u.reed[0]=H,Tt],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,H)=>u.reed[1]=H,Tt],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,H)=>u.grass[0]=H,Tt],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,H)=>u.grass[1]=H,Tt],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,H)=>u.shrub[0]=H,Tt],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,H)=>u.shrub[1]=H,Tt],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,H)=>u.mirror=H,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,H)=>u.clump=H,{min:2,max:12,step:1}]];for(let u of cs)St(...u);Ye();let ya="";function xa(){let u=Math.max(1,p.uVegHeight.value),H=.3*p.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/s.WIND.speed),W=Math.max(1,e.uniforms.uGroundScale.value),oe=`${u.toFixed(2)} ${H.toFixed(2)} ${W.toFixed(2)}`;if(oe!==ya){ya=oe;for(let ge of S)ge.bound(u,H,W)}}xa();function Co(){lt=0,We(),Ye(),ya="",xa(),e.invalidate()}let us=()=>ft();return e.renderer.domElement.addEventListener("webglcontextrestored",us),{group:k,update(){let u=Ce();ze.on&&!lt&&Math.abs(Math.log2(u/Ge))>.4&&(lt=performance.now()),lt&&(e.isShot||performance.now()-lt>250)&&Co(),xa(),p.uVegPixel.value=u,x.uClumpLook.value.y=ee.msaa?.15:.4},setQuality(u){ee=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ze=Te(u.lod);for(let[H,,W]of cs)e.showQuality(`quality.${H}`,W(ze));Co()},useLevels(u){return ze.on===u?!1:(ze.on=u,Co(),!0)},tryLevels(u){let H=ze,W=Te(u);return JSON.stringify(W)===JSON.stringify(H)?null:(ze=W,Co(),()=>{ze=H,Co()})},levels:()=>({lod:ze,bakedAngle:Ge,layers:Ne.layers,kinds:C.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(H=>({layer:H.layer,n:H.group.length,w:H.w,h:H.h,y0:H.y0,front:H.place.front,spread:H.place.spread,deep:H.place.deep,rise:H.place.rise}))})),entries:E.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>Ne.read(u)}),describe(){return E.map(u=>{let H=u.meshes[0],W=H.geometry,oe=Math.min(W.index.count,W.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:oe,tris:oe*u.count,pieces:u.meshes.length,reflected:H.layers.mask!==2,main:H.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",us),o.remove(k);for(let u of E)for(let H of u.meshes)H.geometry.dispose(),H.dispose();for(let u of C)u.wide?.dispose();Ne.dispose(),$e.dispose(),m.dispose(),b.dispose()}}}var is={};lo(is,{create:()=>T0});var Zn={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ga=.3,Qn=-1.6,Zt=8;async function Jn(e,t,o){let{THREE:s,groundHeight:a}=e,{x0:c,z0:r,w:l,h:n}=t,h=(t.x1-c)/l,i=(t.z1-r)/n,d=s.DataUtils.toHalfFloat,f=new Uint16Array(l*n),b=Math.ceil(l/Zt),m=Math.ceil(n/Zt),p=new Float32Array((b+1)*(m+1));for(let S=0;S<=m;S++){let w=r+Math.min(S*Zt,n)*i;for(let g=0;g<=b;g++)p[S*(b+1)+g]=a(c+Math.min(g*Zt,l)*h,w)}let x=d(ga);for(let S=0;S<m;S++){for(let w=0;w<b;w++){let g=S*(b+1)+w,D=p[g],T=p[g+1],z=p[g+b+1],v=p[g+b+2],A=Math.min(D,T,z,v),_=Math.max(D,T,z,v),N=Math.min(l,(w+1)*Zt),I=Math.min(n,(S+1)*Zt),C=A>=ga?x:_-A<1e-4&&_<-1?d(A):-1;for(let y=S*Zt;y<I;y++){let M=y*l;if(C>=0){f.fill(C,M+w*Zt,M+N);continue}let R=r+(y+.5)*i;for(let L=w*Zt;L<N;L++){let V=a(c+(L+.5)*h,R);f[M+L]=d(V>ga?ga:V<Qn?Qn:V)}}}o&&await o()}let k=new s.DataTexture(f,l,n,s.RedFormat,s.HalfFloatType);k.minFilter=k.magFilter=s.LinearFilter,k.wrapS=k.wrapT=s.ClampToEdgeWrapping,k.generateMipmaps=!1,k.colorSpace=s.NoColorSpace,k.needsUpdate=!0;let E=new s.Vector4(c,r,1/(t.x1-c),1/(t.z1-r));return{texture:k,map:E}}async function er(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(c=>setTimeout(c,0)),t=performance.now())},s=await Jn(e,Zn.near,o),a=await Jn(e,Zn.far,o);return{near:s,far:a,dispose(){s.texture.dispose(),a.texture.dispose()}}}var rs={kMin:7,kMax:44};function tr(e,t=512){let{THREE:o,renderer:s}=e,a=e.rng("water-ripples"),c=new Float32Array(224),r=0;for(let p=0;p<56;p++){let x=7*Math.pow(6.285714285714286,(p+a())/56),k=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),E=Math.round(x*Math.cos(k)),S=Math.round(x*Math.sin(k));E===0&&S===0&&(E=1);let w=.7+.6*a();c.set([E,S,w,a()*Math.PI*2],p*4),r+=.5*w*w}for(let p=0;p<56;p++)c[p*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let n=new o.ShaderMaterial({uniforms:{uWaves:{value:c}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new o.Mesh(new o.PlaneGeometry(2,2),n);h.frustumCulled=!1;let i=new o.Scene;i.add(h);let d=new o.OrthographicCamera(-1,1,1,-1,0,1),f=s.getRenderTarget(),b=s.getActiveCubeFace(),m=s.getActiveMipmapLevel();return s.setRenderTarget(l),s.render(i,d),s.setRenderTarget(f,b,m),h.geometry.dispose(),n.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function or(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var v0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,w0=`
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
}`;function ar(e){let{THREE:t,renderer:o}=e,s=new t.PerspectiveCamera;s.name="water mirror camera",s.matrixAutoUpdate=!1,s.layers.set(e.LAYERS.BOTH),s.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},c=new t.BufferGeometry;c.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=T=>new t.ShaderMaterial({defines:T,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:v0,fragmentShader:w0,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),n=r({}),h=new t.Mesh(c,n);h.frustumCulled=!1;let i=new t.Scene;i.add(h);let d=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:i,camera:d,mesh:h,materials:[l,n]});let f=null,b=null,m=null,p=[],x={w:0,h:0,samples:-1};function k(){for(let T of[f,b,m])T&&T.dispose();f&&f.depthTexture&&f.depthTexture.dispose(),f=b=m=null}function E(T,z,v){if(T=Math.max(8,Math.round(T)),z=Math.max(8,Math.round(z)),v=Math.max(0,Math.min(v|0,o.capabilities.maxSamples||0)),f&&x.w===T&&x.h===z&&x.samples===v)return;k(),x={w:T,h:z,samples:v};let A=new t.DepthTexture(T,z);f=new t.WebGLRenderTarget(T,z,{type:t.HalfFloatType,samples:v,depthBuffer:!0,stencilBuffer:!1,depthTexture:A,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),f.texture.name="water reflection",p=[{atlas:null,y:0,h:z}];let _=[0,0],N=z;for(let C=1;C<=6;C++){N=Math.max(1,Math.ceil(N/2));let y=C&1;p.push({atlas:y,y:_[y],h:N}),_[y]+=N+2}let I={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};b=new t.WebGLRenderTarget(T,Math.max(1,_[1]),I),m=new t.WebGLRenderTarget(T,Math.max(1,_[0]),I),b.scissorTest=m.scissorTest=!0,a.tRefl.value=f.texture,a.tPyrA.value=b.texture,a.tPyrB.value=m.texture,a.uLvl.value[0].set(1,0,.5/z,1-.5/z);for(let C=1;C<=6;C++){let y=p[C],M=(y.atlas?b:m).height;a.uLvl.value[C].set(y.h/M,y.y/M,(y.y+.5)/M,(y.y+y.h-.5)/M)}}function S(T,z){let v=T.matrixWorld.elements;s.matrix.set(-v[0],v[4],v[8],v[12],v[1],-v[5],-v[9],2*z-v[13],-v[2],v[6],v[10],v[14],0,0,0,1),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorld.copy(s.matrix),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.near=T.near,s.far=T.far,s.fov=T.fov,s.aspect=T.aspect;let A=s.projectionMatrix.copy(T.projectionMatrix),_=A.elements;for(let P of[0,4,8,12,1,5,9,13])_[P]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(A).multiply(s.matrixWorldInverse),a.uReflInfo.value.set(.5*x.h*Math.abs(_[5]),x.h);let N=s.matrixWorld.elements,I=N[1],C=N[5],y=N[9],M=N[13]-z+.003,R=(Math.sign(I)+_[8])/_[0],L=(Math.sign(C)+_[9])/_[5],V=(1+_[10])/_[14],F=2/(I*R+C*L-y+M*V);_[2]=I*F,_[6]=C*F,_[10]=y*F+1,_[14]=M*F,s.projectionMatrixInverse.copy(A).invert(),l.uniforms.uProjXY.value.set(_[0],_[5],_[8],_[9]),l.uniforms.uProjZ.value.set(_[2],_[6],_[10],_[14])}let w=new t.Color;function g(T,z,v){if(!f)return!1;z.updateMatrixWorld();let A=z.matrixWorld.elements;if(A[13]<=v+.02)return!1;let _=z.projectionMatrix.elements,N=-Math.abs(A[1])*((1+Math.abs(_[8]))/_[0])-Math.abs(A[5])*((1+Math.abs(_[9]))/_[5])-A[9];if(z.isPerspectiveCamera&&N>=0)return!1;S(z,v);let I=o.getRenderTarget(),C=o.getActiveCubeFace(),y=o.getActiveMipmapLevel(),M=o.xr.enabled,R=o.shadowMap.autoUpdate,L=o.autoClear;o.getClearColor(w);let V=o.getClearAlpha(),F=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(f),o.clear(!0,!0,!1),e.culler.run(s),o.render(T,s),e.pass=F;for(let P=1;P<=6;P++){let B=p[P-1],O=p[P],q=P===1?f:B.atlas?b:m,j=O.atlas?b:m,X=P===1?l:n;X.uniforms.tSrc.value=q.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[P-1]),P===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=f.depthTexture),X.uniforms.uTexel.value=1/q.height,X.uniforms.uSide.value=P>=4?(P&1?1:-1)*.1*2**P/x.w:0,h.material=X,j.viewport.set(0,O.y,x.w,O.h),j.scissor.set(0,O.y,x.w,O.h),o.setRenderTarget(j),o.render(i,d)}}finally{e.pass=F,o.setRenderTarget(I,C,y),o.xr.enabled=M,o.shadowMap.autoUpdate=R,o.autoClear=L,o.setClearColor(w,V)}return!0}function D(){k(),c.dispose(),n.dispose(),l.dispose()}return{uniforms:a,mirror:s,setSize:E,render:g,dispose:D,levels:6,overscan:1.08,get target(){return f},get atlases(){return[b,m]}}}var sr=`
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
`,y0=`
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
}`,x0=`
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
}`,b0=`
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
}`,k0=`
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
}`,fo={VERT:y0,WATER_FRAG:x0,LAND_FRAG:b0,BED_FRAG:k0};var mo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],nr=680,M0=.22,Xe={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function S0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],s=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let n of t)s.set([n,0,l],3*a++);let c=[];for(let l=0;l<o.length-1;l++)for(let n=0;n<t.length-1;n++){let h=l*t.length+n,i=h+t.length;c.push(h,i,h+1,h+1,i,i+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(s,3)),r.setIndex(c),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function T0(e){let{THREE:t,scene:o,params:s,uniforms:a,LAYERS:c}=e,r=e.CONFIG.LEVELS.water,l=await er(e),n=tr(e),h=ar(e),i={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},d={...a,...i,...h.uniforms,tRipple:{value:n.texture},uLayerMat:{value:mo.map(()=>new t.Vector4)},uLayerOff:{value:mo.map(()=>new t.Vector2)},uLayerAxis:{value:mo.map(()=>new t.Vector4)},uLayerAmp:{value:mo.map(v=>v.amp)},uLayerSwell:{value:mo.map(v=>v.swell)},uLayerLane:{value:mo.map(v=>v.lane)},uReflection:{value:Xe.reflection},uDistortion:{value:Xe.distortion},uRoughness:{value:Xe.roughness},uBrightness:{value:Xe.brightness},uDepthDarkening:{value:Xe.depthDarkening},uPatches:{value:Xe.patches},uLanes:{value:Xe.lanes},uWavelets:{value:Xe.wavelets},uStreaks:{value:Xe.streaks},uFarGold:{value:Xe.farGold},uNearRed:{value:Xe.nearRed},uFarPale:{value:Xe.farPale},uLineThin:{value:Xe.lineThin},uMillMirror:{value:Xe.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Xe.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(nr,0)},uDebug:{value:+(e.options?.wdebug||0)}},f=S0(t),b=new t.ShaderMaterial({name:"water",uniforms:d,vertexShader:fo.VERT,fragmentShader:fo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),m=new t.Mesh(f,b);m.name="water",m.position.y=r,m.frustumCulled=!1,m.renderOrder=-500,m.layers.set(c.MAIN_ONLY);let p=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...i},vertexShader:fo.VERT,fragmentShader:fo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),x=new t.Mesh(f,p);x.name="water land mask",x.position.y=r+.02,x.frustumCulled=!1,x.layers.set(c.REFLECTION_ONLY);let k=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:i.uGroundColor},vertexShader:fo.VERT,fragmentShader:fo.BED_FRAG,toneMapped:!1}),E=new t.Mesh(f,k);E.name="water bed",E.position.y=r-.12,E.frustumCulled=!1,E.renderOrder=11,E.layers.set(c.MAIN_ONLY),o.add(E,m,x);let S=(v,A,_)=>s.define({id:`water.${v}`,tab:"Water",label:A,..._});S("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Xe.reflection,onChange:v=>d.uReflection.value=v}),S("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Xe.brightness,onChange:v=>d.uBrightness.value=v}),S("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Xe.roughness,onChange:v=>d.uRoughness.value=v}),S("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Xe.distortion,onChange:v=>d.uDistortion.value=v}),S("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Xe.rippleSize}),S("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Xe.rippleSpeed}),S("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Xe.patches,onChange:v=>d.uPatches.value=v}),S("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Xe.lanes,onChange:v=>d.uLanes.value=v}),S("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Xe.wavelets,onChange:v=>d.uWavelets.value=v}),S("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Xe.streaks,onChange:v=>d.uStreaks.value=v}),S("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Xe.lineThin,onChange:v=>d.uLineThin.value=v}),S("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Xe.farGold,onChange:v=>d.uFarGold.value=v}),S("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Xe.nearRed,onChange:v=>d.uNearRed.value=v}),S("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Xe.farPale,onChange:v=>d.uFarPale.value=v}),S("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Xe.millMirror,onChange:v=>d.uMillMirror.value=v}),S("tint","Water color",{group:"Depth",type:"color",value:[...Xe.tint],scale:.25,onChange:v=>d.uTint.value.setRGB(v[0],v[1],v[2])}),S("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Xe.depthDarkening,onChange:v=>d.uDepthDarkening.value=v});let w=v=>v-Math.floor(v),g=Math.sqrt(rs.kMin*rs.kMax);function D(v){let A=a.uWindDir.value,_=Math.atan2(A.y,A.x),N=s.get("water.rippleSize"),I=s.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));mo.forEach((y,M)=>{let R=_+y.rot,L=Math.cos(R),V=Math.sin(R),F=y.tile*N;d.uLayerAxis.value[M].set(L,V,-V,L),d.uLayerMat.value[M].set(L/F,V/F,-V/F,L/F);let P=or(F/g)*I*y.pace;d.uLayerOff.value[M].set(w(y.u0-P*v/F),y.v0)});let C=v*a.uWindSpeed.value*.1;d.uPatchMap.value.set(A.x*C,A.y*C,Math.max(.5,Math.sqrt(N))),d.uFray.value.set(nr/Math.sqrt(N),v*M0*I)}function T(){let v=e.quality;h.setSize(e.size.width*v.reflectionScale,e.size.height*v.reflectionScale,Math.min(4,Math.max(2,v.msaa)))}T(),s.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:v=>e.leveling()||(e.quality.reflectionScale=v,T(),z=!1)}),D(0);let z=!1;return{mesh:m,reflection:h,framesToConverge:1,update(v,A){D(A)},prerender(){let v=e.camera.projectionMatrix.elements;if(d.uMainProj.value.set(v[0],v[5]),!(e.skipMirror&&z)){m.visible=!1,E.visible=!1;try{z=h.render(o,e.camera,r)}finally{m.visible=!0,E.visible=!0}}},resize(){T(),z=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),T(),z=!1},dispose(){o.remove(E,m,x),f.dispose(),b.dispose(),p.dispose(),k.dispose(),h.dispose(),n.dispose(),l.dispose()}}}var{FRAME:jo,CAMERA:Ft,SUN:va,WIND:wa,ATMOSPHERE:Bt,LIGHT:rr,POST:Lt,QUALITY:zo}=Zo,Mt=Math.PI/180,Qt=["sky","terrain","windmills","vegetation","water"],z0={sky:Ga,terrain:Na,windmills:Ka,vegetation:ns,water:is},C0=qe.REVISION,ls=["low","medium","high"];function ir(e,t){let o=zo[e];if(!o||!t)return null;let s=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(s,2560/Math.max(t.width||1,t.height||1,1),4)}function R0(e){let t=[...Object.keys(xo),...ma].flatMap(o=>["albedo","normal","rough"].map(s=>`${o}_${s}.webp`));return Promise.all(t.map(o=>new Promise(s=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>s(a),a.src=e+o})))}async function E0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(G=>setTimeout(G,0))),s=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),c=zo[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(v.quality.msaa=r>1?Math.min(4,Math.round(r)):0)};Ms(Qs);let n=xs(),h=n.uniforms,i=Rs(),d={taken:!1,color:new qe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:qe.NoToneMapping,target:null};function f(){d.taken||(d.taken=!0,d.autoClear=t.autoClear,t.getClearColor(d.color),d.alpha=t.getClearAlpha(),d.autoReset=t.info.autoReset,d.toneMapping=t.toneMapping,d.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=qe.NoToneMapping)}function b(){d.taken&&(d.taken=!1,t.autoClear=d.autoClear,t.setClearColor(d.color,d.alpha),t.info.autoReset=d.autoReset,t.toneMapping=d.toneMapping,t.setRenderTarget(d.target))}f();let m=new qe.Scene,p=null,x=G=>{let Q=Me=>{if(Me!==p){G(Me);for(let Ge of Me.children)Q(Ge)}};Q(m)},k=new qe.PerspectiveCamera(Ft.fovY,jo.aspect,Ft.near,Ft.far);k.rotation.order="YXZ";let E={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};k.layers.enable(E.MAIN_ONLY);let S=new qe.DirectionalLight(16777215,0);m.add(S,S.target);let w=new qe.HemisphereLight(16777215,7829367,0);m.add(w);let g=Ps(t,i,{skyMask:!0}),D=new qe.TextureLoader;D.setCrossOrigin("anonymous");let T=[],z=[],v={THREE:qe,CONFIG:Zo,renderer:t,scene:m,camera:k,params:i,shared:n,uniforms:h,options:{},isShot:!1,embedded:!0,LAYERS:E,pass:"main",culler:Bs(qe),eye:{x:Ft.position[0],z:Ft.position[2],facing:Ft.yawDeg*Mt},quality:{...zo[c]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:S,fillLight:w,rng:Cs,applyHaze:G=>ea(G,n),addSharedUniforms:G=>Ts(G,n),windStrengthAt:(G,Q)=>zs(n,G,Q),groundHeight:ia,groundKind:Aa,ground:{height:ia,kind:Aa,pathMask:ra,millLandDistance:Da,shoreWobble:na,noise2:Ws},loadTexture(G,Q={}){let Me,Ge=new Promise(dt=>Me=dt),We=D.load(e.textureBase+G,Me,void 0,()=>{console.warn(`Kinderdijk scene: texture ${G} did not load`),Me()});return T.push(Ge),z.push(We),We.colorSpace=Q.srgb?qe.SRGBColorSpace:qe.NoColorSpace,We.wrapS=We.wrapT=qe.RepeatWrapping,Q.repeat&&We.repeat.set(Q.repeat[0],Q.repeat[1]),We.anisotropy=Q.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),We},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){v.accumEpoch++,v.accumFrame=0},refreshMaterials(){x(G=>{if(G.material)for(let Q of Array.isArray(G.material)?G.material:[G.material])Q&&!Q.userData.noHaze&&ea(Q,n)})}};l(),D0(v);let A=!1;v.leveling=()=>A,v.showQuality=(G,Q)=>{i.setDefault(G,Q);let Me=A;A=!0,i.set(G,Q),A=Me};let _=e.view||{},N=G=>G>0?G:null,I=G=>Math.min(1,Math.max(.25,G>0?G:1)),C=G=>G&&G.width>0&&G.height>0?{w:Math.round(G.width),h:Math.round(G.height)}:null,y={cssW:_.width>0?_.width:2,cssH:_.height>0?_.height:2,dpr:_.dpr||1,most:_.most>0?_.most:1/0,share:1,soft:I(_.soft),out:C(_.out),ratio:N(_.ratio)},M={w:0,h:0},R=null;function L(G){let Q=ir(c,{width:y.cssW,height:y.cssH,dpr:y.dpr,coarse:e.coarse}),Me=y.ratio||Math.min(Q,y.most),Ge=v.quality.drawScale===null?Me*y.soft:Me,We=Math.max(2,Math.round(y.cssW*Ge)),dt=Math.max(2,Math.round(y.cssH*Ge)),Ye=Math.max(2,Math.round(y.cssW*Me*y.soft)),lt=Math.max(2,Math.round(y.cssH*Me*y.soft)),ft=y.out?Math.max(We,y.out.w):We,ut=y.out?Math.max(dt,y.out.h):dt;if(!G&&We===M.w&&dt===M.h&&Ye===v.size.width&&lt===v.size.height&&g.sceneTarget){g.setShare(y.share),R&&(R.width!==ft||R.height!==ut)&&R.setSize(ft,ut);return}M.w=We,M.h=dt,v.size.width=Ye,v.size.height=lt,g.setSize(We,dt,v.quality.msaa,v.quality.drawScale===null?null:v.quality.drawScale*y.soft),g.setShare(y.share),R?R.setSize(ft,ut):(R=new qe.WebGLRenderTarget(ft,ut,{type:qe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,generateMipmaps:!1}),R.texture.name="kinderdijk output"),k.aspect=y.cssW/y.cssH;for(let Qe of Qt)v.modules[Qe]?.resize?.(Ye,lt);v.invalidate()}let V=G=>k.aspect>jo.aspect?2*Math.atan(Math.tan(G*Mt/2)*jo.aspect/k.aspect)/Mt:G;function F(){k.position.set(i.get("cam.x"),i.get("cam.y"),i.get("cam.z")),k.rotation.set(i.get("cam.pitch")*Mt,i.get("cam.yaw")*Mt,0);let G=i.get("cam.fov"),Q=G;k.aspect>jo.aspect&&(Q=2*Math.atan(Math.tan(G*Mt/2)*jo.aspect/k.aspect)/Mt),k.fov!==Q&&(k.fov=Q),k.updateProjectionMatrix(),k.updateMatrixWorld(!0)}let P=null,B=null,O=!1;function q(){if(!O){O=!0,f();for(let G of Qt)v.modules[G]?.dispose?.();P&&P.dispose(),B&&B.before(k,null,!1),p&&m.remove(p),p=null,x(G=>{if(G.geometry&&G.geometry.dispose(),G.material)for(let Q of Array.isArray(G.material)?G.material:[G.material])Q&&Q.dispose()});for(let G of z)G.dispose();g.dispose(),R&&R.dispose(),f(),b()}}e.onTeardown&&e.onTeardown(q);let j=async()=>{if(b(),await o(),O||a())throw new Error("Kinderdijk scene: the build was called off");f()},X=new Set;function ne(){try{v.refreshMaterials(),t.setRenderTarget(g.sceneTarget);for(let G of t.compile(m,k))X.add(G);for(let{root:G,camera:Q,mesh:Me,materials:Ge,compile:We}of[...v.passes.splice(0),...g.passes()]){if(We){We();continue}let dt=Me.material;for(let Ye of Ge)X.has(Ye)||(Me.material=Ye,t.compile(G,Q),X.add(Ye));Me.material=dt}}catch(G){console.warn("Kinderdijk scene: shaders are built by the first frame instead",G)}t.setRenderTarget(null)}v.buildShader=(G,Q)=>{try{ea(G,n),t.setRenderTarget(g.sceneTarget),t.compile(new qe.Mesh(Q,G),k,m),X.add(G)}catch(Me){console.warn("Kinderdijk scene: a shader is built later instead",Me)}t.setRenderTarget(null)};async function re(){let G=new Set(X);for(;;){for(let Q of G)(t.properties.get(Q).currentProgram?.isReady()??!0)&&G.delete(Q);if(!G.size)return;await j()}}let ee=Qt.length+3;v.mirrorNeed=$s(v);try{L(!0),F();let G=0;s(G,ee),ne();for(let Q of Qt)await j(),v.modules[Q]=await z0[Q].create(v)||{},ne(),s(++G,ee);P=Js(v),B=Zs(v),ne()}catch(G){throw q(),G}let ke=()=>{A||(v.quality.drawScale=i.get("quality.temporal")?i.get("quality.drawScale"):null,f(),L(!0),b())};i.on("quality.temporal",ke),i.on("quality.drawScale",ke),i.on("quality.still",G=>A||(v.quality.still=G)),i.onAny(G=>{G.startsWith("tools.")&&G!=="tools.quality"||(v.invalidate(),G.startsWith("cam.")||v.lookEpoch++,(G.startsWith("light.sun")||G.startsWith("sky.")||G==="light.ambient")&&(v.envDirty=!0))});let He={0:"off",2:"2x",4:"4x"};function me(G,Q){if(!zo[G])return!1;Q&&Q.samples!==void 0&&(r=Q.samples),c=G,Object.assign(v.quality,zo[G]),l(),v.showQuality("quality.pixelRatio",v.quality.pixelRatio),v.showQuality("quality.msaa",He[v.quality.msaa]||"off"),v.showQuality("quality.temporal",v.quality.drawScale!==null),v.showQuality("quality.still",!!v.quality.still),v.quality.drawScale!==null&&v.showQuality("quality.drawScale",v.quality.drawScale),f();for(let Me of Qt)v.modules[Me]?.setQuality?.(v.quality);return L(!0),!0}let Te=_s(v),ze=new qe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Ne=new qe.Matrix4,$e=-1,Fe=-1,Ve=0,pe=0,ie={calls:0,triangles:0};function Ce(G,Q,Me=!1){v.time=Q,h.uTime.value=Q,F(),k.updateMatrixWorld();let Ge=!ze.equals(k.matrixWorld)||!Ne.equals(k.projectionMatrix),We=$e===v.accumEpoch&&!Ge,dt=Math.abs(Q-Ve)>.5?0:Fe!==v.lookEpoch?3:void 0;Fe=v.lookEpoch,h.uMoved.value.set(Ve,M.w),Ve=Q,ze.copy(k.matrixWorld),Ne.copy(k.projectionMatrix),$e=v.accumEpoch,v.skipMirror=We&&(v.frame&1)===1&&!P.active,t.info.reset(),v.mirrorNeed.update(k,h.uGroundScale.value===1&&(!i.has("terrain.treeLine")||i.get("terrain.treeLine")===1)),P.update(k);for(let lt of Qt)v.modules[lt]?.update?.(G,Q);for(let lt of Qt)v.modules[lt]?.prerender?.(v);v.culler.run(k);let Ye=B.before(k,g.temporal,!Ge&&dt===void 0);g.render(m,k,{grainSeed:v.frame%97,bloom:v.quality.bloom,keepBloom:We&&(v.frame&1)===0,moved:Ge,restart:dt,gathering:h.uGather,rotors:v.modules.windmills?.rotors,output:R,hold:Me}),Ye&&Ye(),ie.calls=t.info.render.calls,ie.triangles=t.info.render.triangles,v.frame++,v.accumFrame++}try{if(b(),await Promise.all(T),O||a())throw new Error("Kinderdijk scene: the build was called off");f(),await re(),s(Qt.length+1,ee);for(let G=0;G<z.length;G++)await j(),z[G].image&&t.initTexture(z[G]),s(Qt.length+1+(G+1)/z.length,ee);await j(),Ce(0,0),s(ee,ee),b()}catch(G){throw q(),G}let Ke=()=>{let G=h.uSunDir.value,Q=G.clone().transformDirection(k.matrixWorldInverse);return{sunDir:[G.x,G.y,G.z],sunView:[Q.x,Q.y,Q.z],sun:[h.uSunColor.value.r,h.uSunColor.value.g,h.uSunColor.value.b],ambient:h.uAmbient.value,haze:h.uHaze.value.x,glare:i.has("light.glare")?i.get("light.glare"):Lt.glare}};F(),k.updateMatrixWorld();let ot=Ke(),it={fov:co.fovY,matrixWorld:k.matrixWorld.clone()},U=new qe.Matrix4;return{ctx:v,params:i,get quality(){return c},setQuality(G,Q){if(O)return!1;let Me=me(G,Q);return b(),Me},setSamples(G){O||(r=G,l(),v.showQuality("quality.msaa",He[v.quality.msaa]||"off"),f(),L(!0),b())},resize(G,Q,Me,Ge,We,dt,Ye){O||!(G>0&&Q>0)||(y.cssW=G,y.cssH=Q,y.dpr=Me||1,y.most=Ge>0?Ge:1/0,y.out=C(We),y.soft=I(dt),y.ratio=N(Ye),f(),L(!1),b())},setShare(G){G=Math.round(Math.min(1,Math.max(.5,G))*100)/100,G!==y.share&&(y.share=G,g.setShare(G))},get share(){return y.share},setFlock(G){P.setTexture(G)},world(G){if(O)return;let Q=Math.min(.1,Math.max(0,G||0));pe+=Q,f(),Ce(Q,pe,!0),b()},veil(){if(O||!g.held)return null;f();let G=g.veil();return b(),G},finish(G){O||!g.held||(f(),t.info.reset(),g.finish(G||null),ie.calls+=t.info.render.calls,ie.triangles+=t.info.render.triangles,b())},closeUp(G,Q){if(O)return null;f();try{return Te.draw(k,G,Q)}finally{b()}},hdr:{get texture(){return g.held?g.held.picture:null},get width(){return M.w},get height(){return M.h}},depth:{get texture(){let G=g.sceneTarget&&g.sceneTarget.depthTexture;return G||null},get width(){return g.sceneTarget?g.sceneTarget.width:0},get height(){return g.sceneTarget?g.sceneTarget.height:0},near:co.near,far:co.far},get light(){return{...Ke(),was:ot}},get solids(){return v.modules.windmills?v.modules.windmills.solids():[]},adopt(G){O||(p&&p!==G&&m.remove(p),p=G||null,p&&m.add(p))},get built(){return{camera:it.matrixWorld.elements.slice()}},get lens(){let G=1/Math.tan(V(it.fov)*Mt/2);return{x:G/k.aspect,y:G}},get cameraMoved(){k.updateMatrixWorld();let G=Math.tan(it.fov*Mt/2)/Math.tan(i.get("cam.fov")*Mt/2);U.copy(k.matrixWorldInverse).multiply(it.matrixWorld);let Q=Math.abs(G-1)<1e-6;for(let Me=0;Q&&Me<16;Me++)Q=Math.abs(U.elements[Me]-(Me%5===0?1:0))<1e-6;return Q?null:{view:U.elements.slice(),zoom:G}},frame(G){if(O)return;let Q=Math.min(.1,Math.max(0,G||0));pe+=Q,f(),Ce(Q,pe),b()},output:{get texture(){return R.texture},get width(){return R.width},get height(){return R.height}},glare:{get texture(){return g.bloomTexture?g.bloomTexture:null},get keep(){return 1-i.get("light.glare")*2.3},get exposure(){return i.get("light.exposure")}},get grade(){return{exposure:i.get("light.exposure"),contrast:i.get("light.contrast"),saturation:i.get("light.saturation")}},setting(G,Q){return Q!==void 0&&i.set(G,Q),i.get(G)},stats(){return{time:pe,calls:ie.calls,triangles:ie.triangles,size:{...v.size},quality:c,share:y.share,programs:t.info.programs?.length??0}},speedSteps(){if(O)return[];let G=v.modules,Q=()=>{v.lookEpoch++,v.invalidate()},Me=Qe=>!Qe||!Qe.visible?null:(Qe.visible=!1,()=>Qe.visible=!0),Ge=(Qe,St)=>{if(!Qe||!Qe[St])return null;let Tt=Qe[St];return Qe[St]=()=>{},()=>Qe[St]=Tt},We=(Qe,St)=>{let Tt=v.quality[Qe];return Tt===St?null:(v.quality[Qe]=St,()=>v.quality[Qe]=Tt)},dt=(...Qe)=>Qe.some(Boolean)?()=>Qe.forEach(St=>St&&St()):null,Ye=Qe=>Qe?(f(),L(!0),b(),()=>{Qe(),f(),L(!0),b()}):null,lt=Qe=>()=>v.quality.drawScale===null||y.share!==1?null:(g.setShare(Qe),()=>g.setShare(y.share)),ft=ls[ls.indexOf(c)-1];return[["without plants",()=>Me(G.vegetation?.group)],["every plant whole",()=>G.vegetation?.useLevels?.(!1)?()=>G.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${ft})`,()=>ft&&G.vegetation?.tryLevels?G.vegetation.tryLevels(zo[ft].lod):null],["without mills",()=>Me(G.windmills?.group)],["without ground",()=>Me(G.terrain?.ground)],["without water",()=>dt(Me(G.water?.mesh),Ge(G.water,"prerender"))],["water mirror image held",()=>Ge(G.water,"prerender")],["still parts drawn every frame",()=>We("still",!1)],["clouds held",()=>Ge(G.sky,"prerender")],["clouds worked out every second frame",()=>(v.quality.cloudEvery||1)===1?We("cloudEvery",2):null],["without glare",()=>We("bloom",!1)],["scene without edge smoothing",()=>Ye(v.quality.msaa?We("msaa",0):null)],["scene drawn at 70% size",lt(.7)],["scene drawn at 50% size",lt(.5)]].map(([Qe,St])=>({name:Qe,apply(){let Tt=St();return Tt?(Q(),()=>{Tt(),Q()}):null}}))},dispose:q}}function D0(e){let{params:t,uniforms:o,sunLight:s}=e,a=i=>t.define(i),c=i=>[i[0],i[1],i[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:c(Bt.zenith),scale:.5,onChange:i=>o.uSkyZenith.value.setRGB(...i)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:c(Bt.mid),scale:1.5,onChange:i=>o.uSkyMid.value.setRGB(...i)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:c(Bt.horizon),scale:3,onChange:i=>o.uSkyHorizon.value.setRGB(...i)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:c(Bt.glow),scale:4,onChange:i=>o.uGlowColor.value.setRGB(...i).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:i=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(i)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Bt.glowWidthDeg,onChange:i=>o.uGlowShape.value.x=i*Mt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Bt.glowHeightDeg,onChange:i=>o.uGlowShape.value.y=Math.sin(i*Mt)});let r=()=>bs(o,Bt.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Bt.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Bt.haze,show:i=>ks(Bt.hazeDensity*i),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Bt.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:i=>o.uHazeTint.value.setRGB(...i)}),r();let l=()=>{let i=t.get("light.sunHeight");o.uSunDir.value.set(...Eo(t.get("light.sunDirection"),i));let d=t.get("light.sunColor");o.uSunColor.value.setRGB(d[0],d[1],d[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(i+.5)/4));s.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,s.color.setRGB(d[0],d[1],d[2]),s.position.copy(o.uSunDir.value).multiplyScalar(500),s.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:va.elevationDeg,onChange:l}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:va.azimuthDeg,onChange:l}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:c(va.color),onChange:l}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:va.intensity,onChange:l}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:i=>(o.uAmbient.value=i,e.scene.environmentIntensity=i)});let n=()=>{let i=t.get("light.fillColor"),d=t.get("light.fill");e.fillLight.color.setRGB(i[0],i[1],i[2]),e.fillLight.groundColor.setRGB(i[0]*.42,i[1]*.4,i[2]*.32),e.fillLight.intensity=d*Math.PI,o.uFillLight.value.setRGB(i[0]*d,i[1]*d,i[2]*d)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:rr.fill,onChange:n}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:c(rr.fillColor),onChange:n}),n(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Lt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Lt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Lt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Lt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Lt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Lt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Lt.softness,note:"While frames are gathered it shows only with Sharpening at 0 (Quality tab)."}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Lt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Lt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Lt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Lt.grainColor}),l();let h=Math.atan2(wa.dir[0],wa.dir[1])/Mt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:wa.speed,onChange:i=>o.uWindSpeed.value=i}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(h),onChange:i=>o.uWindDir.value.set(Math.sin(i*Mt),Math.cos(i*Mt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:wa.gust,onChange:i=>o.uWindGust.value.x=i}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:i=>o.uGroundScale.value=i}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Ft.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Ft.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Ft.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Ft.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Ft.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Ft.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),Fs(e),a({id:"quality.still",tab:"Quality",order:10,group:"3D scene",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return wr(A0);})();
