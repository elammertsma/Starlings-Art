var KinderdijkScene=(()=>{var rr=Object.create;var jo=Object.defineProperty;var ir=Object.getOwnPropertyDescriptor;var lr=Object.getOwnPropertyNames;var cr=Object.getPrototypeOf,ur=Object.prototype.hasOwnProperty;var hr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},ao=(e,t)=>{for(var o in t)jo(e,o,{get:t[o],enumerable:!0})},hs=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of lr(t))!ur.call(e,a)&&a!==o&&jo(e,a,{get:()=>t[a],enumerable:!(s=ir(t,a))||s.enumerable});return e};var Zt=(e,t,o)=>(o=e!=null?rr(cr(e)):{},hs(t||!e||!e.__esModule?jo(o,"default",{value:e,enumerable:!0}):o,e)),dr=e=>hs(jo({},"__esModule",{value:!0}),e);var It=hr((E0,ds)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");ds.exports=THREE});var z0={};ao(z0,{QUALITY_NAMES:()=>ns,REVISION:()=>k0,create:()=>S0,pictureScale:()=>er,preload:()=>M0});var Oe=Zt(It());var $o={};ao($o,{ATMOSPHERE:()=>Pt,CAMERA:()=>so,FRAME:()=>fr,LANDMARKS:()=>yr,LAYOUT:()=>At,LEVELS:()=>Nt,LIGHT:()=>gr,MILLS:()=>pr,MILL_HUB_OFFSET:()=>xa,MILL_SHAFT_TILT_DEG:()=>fs,POST:()=>vr,QUALITY:()=>wr,SEED:()=>ba,SUN:()=>fo,WIND:()=>Qt,cameraForward:()=>mr,millFrame:()=>xr,sunDirection:()=>To});var fr={width:2752,height:1536,aspect:1.7916666666666667},so={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function mr(e=so.yawDeg,t=so.pitchDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var fo={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function To(e=fo.azimuthDeg,t=fo.elevationDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var Qt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Nt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},At={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},fs=13,xa=3.6,pr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Pt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},gr={fill:.18,fillColor:[.8,.9,1]},vr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},wr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},ba=20261222,yr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function xr(e){let t=e.yawDeg*Math.PI/180,o=fs*Math.PI/180,s=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:s,base:[e.x,e.ground,e.z],hub:[e.x+s[0]*xa,e.ground+e.hub,e.z+s[2]*xa]}}var ut=Zt(It());var ms=Math.PI/180;function vs(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new ut.Vector2(0,1)},uWindDir:{value:new ut.Vector2(Qt.dir[0],Qt.dir[1])},uWindSpeed:{value:Qt.speed},uWindGust:{value:new ut.Vector3(Qt.gust,Qt.gustScale,Qt.gustSpeed)},uSunDir:{value:new ut.Vector3(...To())},uSunColor:{value:new ut.Color(...fo.color).multiplyScalar(fo.intensity)},uAmbient:{value:1},uFillLight:{value:new ut.Color(0,0,0)},uSkyZenith:{value:new ut.Color(...Pt.zenith)},uSkyMid:{value:new ut.Color(...Pt.mid)},uSkyHorizon:{value:new ut.Color(...Pt.horizon)},uGlowColor:{value:new ut.Color(...Pt.glow)},uGlowShape:{value:new ut.Vector2(Pt.glowWidthDeg*ms,Math.sin(Pt.glowHeightDeg*ms))},uHaze:{value:new ut.Vector2(Pt.hazeDensity,Pt.hazeHeight)},uHazeTint:{value:new ut.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function ws(e,t,o,s){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-s)*o}function ys(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var br=`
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
`,kr=`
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
`,Mr=`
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
`,ps=!1;function xs(e){ps||(ps=!0,ut.ShaderChunk.kd_shared_pars=br,ut.ShaderChunk.kd_wind=kr,ut.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,ut.ShaderChunk.kd_haze=Mr)}function Zo(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,s=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,c){o&&o.call(this,a,c),Object.assign(a.uniforms,bs(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(s?s():"")+"|kdHaze"},e.needsUpdate=!0,e}function bs(e,t){let o={};for(let s in e)s in t||(o[s]=e[s]);return o}function ks(e,t){Object.assign(e.uniforms,bs(t.uniforms,e.uniforms))}function Yo(e){return e-Math.floor(e)}function Xo(e,t){let o=Yo(e*.1031),s=Yo(t*.1031),a=Yo(e*.1031),c=o*(s+33.33)+s*(a+33.33)+a*(o+33.33);return o+=c,s+=c,a+=c,Yo((o+s)*a)}function gs(e,t){let o=Math.floor(e),s=Math.floor(t),a=e-o,c=t-s,r=a*a*(3-2*a),i=c*c*(3-2*c),n=Xo(o,s),h=Xo(o+1,s),l=Xo(o,s+1),d=Xo(o+1,s+1);return n+(h-n)*r+(l-n)*i+(n-h-l+d)*r*i}function Ms(e,t,o,s=e.uniforms.uTime.value){let a=e.uniforms,c=s*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*c)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*c)/a.uWindGust.value.y,n=gs(r,i)*.65+gs(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*n)}function Ss(e=""){let t=ba>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,s=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return s.range=(a,c)=>a+(c-a)*s(),s.int=(a,c)=>Math.floor(s.range(a,c+1)),s.gauss=()=>{let a=0,c=0;for(;a===0;)a=s();for(;c===0;)c=s();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*c)},s.pick=a=>a[Math.floor(s()*a.length)],s}var Sr=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality"];function Ts(){let e=new Map,t=new Map,o=new Set;function s(p){if(e.has(p.id))throw new Error(`Parameter defined twice: ${p.id}`);if(!Sr.includes(p.tab))throw new Error(`Unknown tab "${p.tab}" for ${p.id}`);let x={type:"range",...p};return x.default=ka(p.default!==void 0?p.default:x.value),e.set(x.id,x),x.onChange&&i(x.id,x.onChange),x}function a(p){let x=e.get(p);if(!x)throw new Error(`Unknown parameter: ${p}`);return x.value}function c(p,x,b={}){let E=e.get(p);if(!E)return!1;if(E.type==="range"){if(x=Number(x),!Number.isFinite(x))return!1;b.unclamped||(x=Math.min(E.max,Math.max(E.min,x)))}return E.value=x,b.silent||r(p,x),!0}function r(p,x){let b=t.get(p);if(b)for(let E of b)E(x,p);for(let E of o)E(p,x)}function i(p,x){return t.has(p)||t.set(p,new Set),t.get(p).add(x),()=>t.get(p).delete(x)}function n(p){return o.add(p),()=>o.delete(p)}function h(p){let x=e.get(p);x&&x.type==="button"&&r(p,!0)}function l(p){for(let x of e.values())p&&x.tab!==p||x.type==="button"||x.type==="readout"||x.noReset||c(x.id,ka(x.default))}function d(p=!1){let x={};for(let b of e.values())b.type==="button"||b.type==="readout"||b.noExport||p&&JSON.stringify(b.value)===JSON.stringify(b.default)||(x[b.id]=b.value);return x}function f(p){for(let x in p)e.has(x)&&c(x,p[x])}function y(p){let x=[...e.values()].filter(b=>!p||b.tab===p);return p?x.sort((b,E)=>(b.order||0)-(E.order||0)):x}function v(p,x){let b=e.get(p);b&&(b.default=ka(x))}return{define:s,get:a,set:c,on:i,onAny:n,press:h,reset:l,exportValues:d,importValues:f,list:y,setDefault:v,has:p=>e.has(p)}}function ka(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var et=Zt(It());var at=Zt(It()),Cs=16;function zs(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}var Tr=Array.from({length:Cs},(e,t)=>[zs(t+1,2)-.5,zs(t+1,3)-.5]),zr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Cr=`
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
}`;function Rs(e){let t=new at.ShaderMaterial({vertexShader:zr,fragmentShader:Cr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new at.Vector3},uHub:{value:Array.from({length:5},()=>new at.Vector2)},uTurn:{value:Array.from({length:5},()=>new at.Vector4)},uFull:{value:new at.Vector2(1,1)},uSmall:{value:new at.Vector2(1,1)},uShift:{value:new at.Vector2},uTake:{value:new at.Vector4(.2,1,0,1.25)},uUnproject:{value:new at.Matrix4},uPastVP:{value:new at.Matrix4},uEye:{value:new at.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new at.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,s=[],a=0,c=0,r=0,i=new at.Matrix4,n=new at.Matrix4,h=[];function l(d){let{x:f,y}=o.uFull.value;d.forEach((v,p)=>{if(p>=o.uHub.value.length)return;let x=v.rotation.z,b=Math.atan2(Math.sin((h[p]??x)-x),Math.cos((h[p]??x)-x));h[p]=x;let E=n.multiplyMatrices(i,v.parent.matrixWorld).elements,T=(G,O)=>{let U=E[3]*G+E[7]*O+E[15];return[((E[0]*G+E[4]*O+E[12])/U*.5+.5)*f,((E[1]*G+E[5]*O+E[13])/U*.5+.5)*y]},w=T(0,0),m=T(1,0),z=T(0,1),M=m[0]-w[0],S=z[0]-w[0],g=m[1]-w[1],C=z[1]-w[1],P=M*C-S*g||1e-9,N=Math.cos(b)-1,B=Math.sin(b),R=C/P,k=-S/P,D=-g/P,A=M/P,F=N*R-B*D,V=N*k-B*A,L=B*R+N*D,_=B*k+N*A;o.uHub.value[p].set(w[0],w[1]),o.uTurn.value[p].set(M*F+S*L,M*V+S*_,g*F+C*L,g*V+C*_)})}return{material:t,uniforms:o,setSize(d,f){this.release();let y={type:at.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:at.LinearFilter,magFilter:at.LinearFilter,generateMipmaps:!1};s=[new at.WebGLRenderTarget(d,f,y),new at.WebGLRenderTarget(d,f,y)],o.uFull.value.set(d,f)},restart(d=0){c=Math.min(c,d)},shift(d,f,y){let v=Tr[r%Cs];r++,o.uShift.value.set(v[0],v[1]),o.uSmall.value.set(f,y);let p=d.projectionMatrix.elements;return p[8]-=2*v[0]/f,p[9]-=2*v[1]/y,o.uShift.value},gather(d,f,y,v,p,x=null){return o.tNow.value=d,o.tDepth.value=x,o.uSky.value=x?1:0,o.uRange.value.set(y.near,y.far),o.tPast.value=s[a].texture,o.uTake.value.y=1/(c+1)>.06?1/(c+1):0,o.uTake.value.z=v&&c>0?1:0,i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),l(p),o.tBefore.value=f,o.uShiftBefore.value.z=v||c===0||!f?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(y.matrixWorld),e(t,s[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,c++,s[a].texture},release(){for(let d of s)d.dispose();s=[],c=0},dispose(){this.release(),t.dispose()}}}var Rr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Er=`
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
}`,Dr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Ar=`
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
}`,Lr=`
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
}`;function Es(e,t,o={}){let s=new et.Mesh(new et.PlaneGeometry(2,2),null);s.frustumCulled=!1;let a=new et.Scene;a.add(s);let c=new et.OrthographicCamera(-1,1,1,-1,0,1),r=(A,F)=>new et.ShaderMaterial({vertexShader:Rr,fragmentShader:A,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Er,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),n=r(Dr,{tSrc:{value:null},uTexel:{value:new et.Vector2}}),h=r(Ar,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new et.Vector2}}),l=r(Lr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new et.Vector2(1,1)}}),d=null,f=null,y=null,v=[],p=[],x={w:0,h:0,msaa:-1,scale:1},b=null,E={w:0,h:0},T=null,w=5,m={value:.6};function z(A,F,V,L=null){if(y=null,x.w===A&&x.h===F&&x.msaa===V&&x.scale===L)return;x={w:A,h:F,msaa:V,scale:L},k(),E={w:Math.max(2,Math.round(A*(L??1))),h:Math.max(2,Math.round(F*(L??1)))},L!==null&&(T=Rs(S),T.setSize(A,F)),d=new et.WebGLRenderTarget(E.w,E.h,{type:et.HalfFloatType,samples:V,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&T?new et.DepthTexture(E.w,E.h):null}),d.texture.minFilter=et.LinearFilter,d.texture.magFilter=et.LinearFilter,f=T?d.clone():null,b=null;let _=Math.max(2,Math.floor(A/2)),G=Math.max(2,Math.floor(F/2));for(let O=0;O<w;O++){let U={type:et.HalfFloatType,depthBuffer:!1,minFilter:et.LinearFilter,magFilter:et.LinearFilter};v.push(new et.WebGLRenderTarget(_,G,U)),O<w-1&&p.push(new et.WebGLRenderTarget(_,G,U)),_=Math.max(2,Math.floor(_/2)),G=Math.max(2,Math.floor(G/2))}l.uniforms.uResolution.value.set(A,F)}function M(A){if(T){E.w=Math.max(2,Math.round(d.width*A)),E.h=Math.max(2,Math.round(d.height*A));for(let F of[d,f])F.viewport.set(0,0,E.w,E.h),F.scissor.set(0,0,E.w,E.h),F.scissorTest=A<1;b=null}}function S(A,F){s.material=A,e.setRenderTarget(F),e.render(a,c)}function g(A,F,V={}){let L=l.uniforms;L.uExposure.value=t.get("light.exposure"),L.uContrast.value=t.get("light.contrast"),L.uSaturation.value=t.get("light.saturation"),L.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,L.uVignette.value=t.get("light.vignette"),L.uGrain.value=t.get("light.grain"),L.uGrainColor.value=t.get("light.grainColor"),L.uSeed.value=V.grainSeed??0;let _=t.get("light.glare"),G=V.bloom!==!1&&(t.get("light.bloom")>0||_>0);L.uGlare.value=G?_:0,L.uHalo.value=G?1:0,L.uSoft.value=t.get("light.softness")*x.w/2752,L.uSharp.value=T?m.value:0,L.uSmooth.value=t.get("light.smoothing")*x.w/2752,T&&V.restart!==void 0&&T.restart(V.restart),T&&([d,f]=[f,d],T.shift(F,E.w,E.h),V.gathering.value=1),e.setRenderTarget(d),e.clear(),e.render(A,F);let O=d.texture;if(T&&(F.updateProjectionMatrix(),V.gathering.value=0,O=T.gather(d.texture,b,F,V.moved,V.rotors||[],d.depthTexture),b=d.texture),V.hold){C={picture:O,opts:V,bloomOn:G,glare:_},e.setRenderTarget(null);return}R(O,V,G,_,T&&d.depthTexture?1:0,0)}let C=null;function P(A){if(!C)return!1;let F=C;return C=null,R(A||F.picture,F.opts,F.bloomOn,F.glare,A?0:T&&d.depthTexture?1:0,A?1:0,F.picture,F.veil),!0}function N(A,F,V,L){if(V&&F.keepBloom&&y)return y;if(V){i.uniforms.tSrc.value=A,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=L,S(i,v[0]);for(let G=1;G<w;G++)n.uniforms.tSrc.value=v[G-1].texture,n.uniforms.uTexel.value.set(.5/v[G-1].width,.5/v[G-1].height),S(n,v[G]);let _=v[w-1];for(let G=w-2;G>=0;G--)h.uniforms.tSrc.value=_.texture,h.uniforms.tAdd.value=v[G].texture,h.uniforms.uTexel.value.set(1/_.width,1/_.height),S(h,p[G]),_=p[G];return y=_.texture,y}return y=null,v[0].texture}function B(){return C?(C.veil||(C.veil=N(C.picture,C.opts,C.bloomOn,C.glare)),e.setRenderTarget(null),C.bloomOn?{texture:C.veil,keep:1-C.glare*2.3}:null):null}function R(A,F,V,L,_,G,O=A,U=null){let K=l.uniforms;K.tBloom.value=U||N(O,F,V,L),K.tScene.value=A,K.uSky.value=_,K.uHost.value=G,S(l,F.output??null),e.setRenderTarget(null)}function k(){for(let A of[d,f])A&&(A.depthTexture&&A.depthTexture.dispose(),A.dispose());f=null,T&&T.dispose(),T=null;for(let A of v)A.dispose();for(let A of p)A.dispose();v=[],p=[]}return{sharp:m,passes:()=>[{root:a,camera:c,mesh:s,materials:[i,n,h,l,...T?[T.material]:[]]}],setSize:z,setShare:M,render:g,finish:P,veil:B,get held(){return C},dispose:k,get temporal(){return T},get small(){return E},get sceneTarget(){return d},get bloomTexture(){return y}}}var Ma=[.4,.52,1.75],Fr=8,Ds=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Sa(e,t,o,s){let a=Ma.length,c=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let n=0;n<e;n++){t(n,r);let h=a;r[2]>=Fr&&r[1]-r[0]<Math.PI&&(r[0]>0?h=a+Ma.filter(l=>r[0]>=l).length:r[1]<0&&(h=a-Ma.filter(l=>-r[1]>=l).length)),c[h].push(n)}for(let n of[-1,1])for(let h=a;h>=1;h--){let l=a+n*h;if(c[l].length&&c[l].length*o<s){for(let d of c[l])c[l-n].push(d);c[l]=[]}}let i=[a];for(let n=1;n<=a;n++)i.push(a-n,a+n);return i.filter(n=>c[n].length).map(n=>Uint32Array.from(c[n]).sort())}var Qo=(e,t,o)=>[Ds(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Ta(e,t,o,s){let a=0,c=0;if(t((b,E)=>{let T=Math.hypot(b-e.x,E-e.z)||1;a+=(b-e.x)/T,c+=(E-e.z)/T}),Math.hypot(a,c)<1e-6)return null;let r=Math.atan2(a,c),i=1/0,n=-1/0,h=1/0,l=0,d=!1;if(t((b,E,T=0)=>{let w=Math.hypot(b-e.x,E-e.z);if(w<=T*1.05+.5){d=!0;return}let m=Ds(Math.atan2(b-e.x,E-e.z)-r),z=Math.asin(T/w);i=Math.min(i,m-z),n=Math.max(n,m+z),h=Math.min(h,w-T),l=Math.max(l,w+T)}),d||!(n-i<2))return null;let f=(n-i)/2,y=r+(i+n)/2,v=l/Math.cos(f),p=new Float32Array(24),x=0;for(let[b,E]of[[h,y-f],[h,y+f],[v,y-f],[v,y+f]])for(let T of[o,s])p[x++]=e.x+Math.sin(E)*b,p[x++]=T,p[x++]=e.z+Math.cos(E)*b;return p}function As(e){let t=[],o=[],s=new e.Matrix4,a=new Float32Array(20),c=(r,i)=>{r.frustumCulled=!1;let n={mesh:r,block:i,inside:!0};return t.push(n),n};return{pieces:t,add:c,addSet(r,i){r.frustumCulled=!1;let n=i.map(h=>c(h.mesh,h.block));return o.push({whole:r,members:n}),n},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=s.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let n=0;n<4;n++){let h=i[n*4],l=i[n*4+1],d=i[n*4+2],f=i[n*4+3];a[n]=f+h,a[4+n]=f-h,a[8+n]=f+l,a[12+n]=f-l,a[16+n]=f+d}for(let n of t){let h=n.block,l=!0;if(h)for(let d=0;d<20&&l;d+=4){let f=!1;for(let y=0;y<24&&!f;y+=3)f=a[d]*h[y]+a[d+1]*h[y+1]+a[d+2]*h[y+2]+a[d+3]>0;l=f}n.inside=l,n.mesh.visible=l&&n.mesh.userData.on!==!1}for(let{whole:n,members:h}of o){let l=h.every(d=>d.inside||d.mesh.userData.on===!1);if(n.visible=l&&n.userData.on!==!1,l)for(let d of h)d.mesh.visible=!1}}}}function zo(e,t){let o=new e.BufferGeometry;for(let s in t.attributes)o.setAttribute(s,t.attributes[s]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Ls(e,t,o,s,{grow:a=r=>r,reach:c=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,n=(i?i.length:r.count)/3,h=f=>i?i[f]:f;return Sa(n,(f,y)=>{y[0]=1/0,y[1]=-1/0,y[2]=1/0;for(let v=0;v<3;v++){let p=h(f*3+v),[x,b]=Qo(o,r.getX(p),r.getZ(p));y[0]=Math.min(y[0],x-c/Math.max(b,1)),y[1]=Math.max(y[1],x+c/Math.max(b,1)),y[2]=Math.min(y[2],b-c)}},1,s).map(f=>{let y=new e.BufferGeometry;for(let w in t.attributes)y.setAttribute(w,t.attributes[w]);let v=new Uint32Array(f.length*3);for(let w=0;w<f.length;w++)for(let m=0;m<3;m++)v[w*3+m]=h(f[w]*3+m);y.setIndex(new e.BufferAttribute(v,1));let p=1/0,x=-1/0,b=new e.Box3,E=new e.Vector3;for(let w=0;w<v.length;w++)b.expandByPoint(E.fromBufferAttribute(r,v[w])),p=Math.min(p,E.y,a(E.y)),x=Math.max(x,E.y,a(E.y));y.boundingSphere=b.getBoundingSphere(new e.Sphere);let T=Ta(o,w=>{for(let m=0;m<v.length;m++)w(r.getX(v[m]),r.getZ(v[m]),c)},p-c,x+c);return{geometry:y,block:T}})}function Fs(e,t,o){let s=t.attributes.position,a=t.index?t.index.array:null,c=(a?a.length:s.count)/3,r=n=>a?a[n]:n,i=[[],[]];for(let n=0;n<c;n++){let h=r(n*3),l=r(n*3+1),d=r(n*3+2),f=o(s.getX(h),s.getY(h),s.getZ(h),s.getX(l),s.getY(l),s.getZ(l),s.getX(d),s.getY(d),s.getZ(d));i[f?0:1].push(h,l,d)}return i.map(n=>{if(!n.length)return null;let h=new e.BufferGeometry;for(let l in t.attributes)h.setAttribute(l,t.attributes[l]);return h.setIndex(new e.BufferAttribute(Uint32Array.from(n),1)),h})}function Ps(e){return e-Math.floor(e)}function Jo(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),s=e+o;return Ps((s+(t+o))*s)}var ea=e=>Ps(e*.1031);function _s(){let e=NaN,t=NaN,o=0,s=0,a=0,c=0;return(r,i)=>{let n=Math.floor(r),h=Math.floor(i);if(n!==e||h!==t){let v=ea(n),p=ea(n+1),x=ea(h),b=ea(h+1);o=Jo(v,x),s=Jo(p,x),a=Jo(v,b),c=Jo(p,b),e=n,t=h}let l=r-n,d=i-h,f=l*l*(3-2*l),y=d*d*(3-2*d);return o+(s-o)*f+(a-o)*y+(o-s-a+c)*f*y}}var Gs=_s(),[Pr,_r,Gr,Br,Hr,Ir,Nr,Vr,Wr,Or,qr,Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai]=Array.from({length:24},_s);function Ne(e,t,o){let s=Math.min(1,Math.max(0,(o-e)/(t-e)));return s*s*(3-2*s)}var ta=9e3,St=(()=>{let e=At.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-ta],e[e.length-1]=[-ta,e[e.length-1][1]],e.push([-ta,-ta]),Float64Array.from(e.flatMap(([t,o],s)=>{let[a,c]=e[(s||e.length)-1];return[a,c,t,o,t-a,o-c]}))})(),Co=Array.from({length:St.length/6},(e,t)=>t*6);function Bs(e,t,o){let s=St[e+4],a=St[e+5],c=t-St[e],r=o-St[e+1],i=Math.min(1,Math.max(0,(c*s+r*a)/(s*s+a*a))),n=c-s*i,h=r-a*i;return n*n+h*h}var po=8,Vt=128,za=new Array(Vt*Vt).fill(null);function si(e,t){let o=(e-Vt/2+.5)*po,s=(t-Vt/2+.5)*po,a=po*Math.SQRT1_2+.01,c=Co.map(n=>Math.sqrt(Bs(n,o,s))),r=Math.min(...c)+2*a,i=po/2+.01;return{near:Co.filter((n,h)=>c[h]<=r),cross:Co.filter(n=>Math.min(St[n+1],St[n+3])<=s+i&&Math.max(St[n+1],St[n+3])>=s-i)}}function Hs(e,t){var h;let o=Math.floor(e/po)+Vt/2,s=Math.floor(t/po)+Vt/2,a=Co,c=Co;if(o>=0&&o<Vt&&s>=0&&s<Vt){let l=za[h=s*Vt+o]||(za[h]=si(o,s));a=l.near,c=l.cross}let r=1/0;for(let l=0;l<a.length;l++)r=Math.min(r,Bs(a[l],e,t));let i=!1;for(let l=0;l<c.length;l++){let d=c[l],f=St[d+1],y=St[d+3];f>t!=y>t&&e<St[d+4]*(t-f)/(y-f)+St[d]&&(i=!i)}let n=Math.sqrt(r);return i?n:-n}function Ro(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let s=-e;return-(.3*Ne(0,1.2,s)+(-Nt.waterBed-.3)*Ne(2.5,7.5,s))}function ni(e,t){return(Ir(e*.2+51,t*.2+23)-.5)*4.6+(Nr(e*.75+9,t*.75+64)-.5)*1.5+(Vr(e*2.6+19,t*2.6+37)-.5)*.45}function Ra(e,t){return Is(e,t,oa(e,t))}function Is(e,t,o){let s=Hs(e,t)+o*.4;return Math.abs(s)>12?s:s+ni(e,t)*(1-Ne(6,12,Math.abs(s)))}function oa(e,t){let o=Ne(-9,-6,e)*(1-Ne(0,2,e));return(o>0?o*((Wr(t*.075+2.6,13.4)-.5)*3.2+(Or(t*.21+40.2,5.1)-.5)*1.4):0)+(qr(e*.11+3.1,t*.11+7.7)-.5)*1.6+(Ur(e*.42+31,t*.42+17)-.5)*.5}var mo={z:NaN,near:0,far:0};function ri(e){if(e===mo.z)return mo;mo.z=e;let t=At.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let s=Ne(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=c=>t[o-1][c]+(t[o][c]-t[o-1][c])*s;return mo.near=a(1)+(Pr(e*.17+4,21)-.5)*.5+(_r(e*.6,27)-.5)*.4+(Gr(e*1.7,29)-.5)*.25,mo.far=a(2)+(Br(e*.13+9,35)-.5)*.7+(Hr(e*.5,39)-.5)*.4,mo}function ii(e,t){return Kr(e*.42+3,t*.27)*.75+jr(e*.95+11,t*.6+8)*.25}function li(e,t,o,s){let a=At.dike,c=a.xWater+s*.35;if(e<=c)return Ro(e-c,Nt.dikeTop);if(e>=o)return Ro(o-e,Nt.dikeTop);let r=c+2.1+($r(t*.11+17,44)-.5)*.9,i=Nt.dikeTop,n;e<r?n=i*Ne(c-.3,r,e)-.06*(1-Ne(c,c+.5,e)):e<=a.xCrestR?n=i:n=Math.max(i*(1-Ne(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ne(o-.5,o,e))),e>2.4&&e<5.2&&(n+=Ne(2.4,3.3,e)*(1-Ne(3.7,5.2,e))*(.05+.17*Yr(e*.5+3,t*.19+61))),e>o-1.6&&(n+=.12*Ne(.45,.8,Xr(e*1.1+31,t*.45+77))*Ne(o-1.6,o-.9,e)*(1-Ne(o-.6,o,e)));let h=(a.xCrestL+a.xCrestR)/2,l=(a.xCrestR-a.xCrestL)/2;n+=.14*Math.max(0,1-((e-h)/l)**2)*Ne(.8,1,n/i),n-=.18*(1-Ne(-1.5,.5,e))*Ne(.35,.8,n);let d=Ns(t),f=Math.abs(e-d.center)-d.half,y=(ii(e,t)-.5)*.32*(1-.6*Ne(3.5,5,e)),v=.05*Ne(0,.2,f)*(1-Ne(.35,.8,f));return n+=Ne(.2,.7,n)*(Ne(.2,1.1,f)*(y-.04)-v)-.03*aa(e,t),n}function Ns(e){return{center:At.path.xCenter-.18*Ne(24,42,-e)-.14*Ne(42,60,-e)-.25*Ne(75,145,-e),half:At.path.width*(.5-.09*Ne(24,40,-e))}}function Ca(e,t,o){return 1-Ne(.35*o,o,Math.abs(-e-t))}function aa(e,t){let o=Ns(t),s=e-o.center,a=(Zr(e*.4+3,t*.21)-.5)*.16+(Qr(e*1.9+7,t*.4)-.5)*.18+(Jr(e*3.7+2,t*.8+31)-.5)*.16,c=1-Ne(o.half+a-.05,o.half+a+.05,Math.abs(s)),r=Math.max(.5*Ca(t,16.5,2.6),.6*Ca(t,26,3),Ca(t,35,4)),i=Ne(38,46,-t)*Ne(.3,.55,ei(t*.3+12,71))*.6,n=Math.max(r,i),h=1-Ne(.08,.26,Math.abs(s-.1)+a);return c*(1-h*n)*(1-Ne(140,165,-t))}function sa(e,t){let o=oa(e,t),s=Is(e,t,o),a=Ro(s,Nt.leftBank);s>0&&s<3.5&&(a+=.36*Ne(.35,.85,ti(e*.7+81,t*.7+12))*Ne(0,.45,s)*(1-Ne(1.2,3.5,s))),a=Math.max(a,Ro(Math.min(t-At.basinSouthShoreZ,At.dike.xWater-e)+o*.6,Nt.leftBank));let{near:c,far:r}=ri(t),i=e-r,n=Ro(i,Nt.field,1.1+4.9*Ne(98,116,-t));i>0&&i<6&&(n+=(.03+.13*oi(t*.21+15,57))*Ne(0,.7,i)*(1-Ne(1.2,6,i))*Ne(-112,-96,t)),a=Math.max(a,n);let h=li(e,t,c,o),l=h>a;return a=Math.max(a,h),a>.15&&!l&&(a+=(ai(e*.06+5,t*.06+9)-.5)*.12*Ne(.15,.4,a)),a}function Ea(e,t){if(sa(e,t)<=0)return"water";let s=At.dike;return e>s.xWater-1&&e<s.xDitch+1?aa(e,t)>.5&&e>s.xCrestL&&e<s.xCrestR?"path":"dike":e>=At.ditchRight.xFar-1?"field":Ra(e,t)>0?"millLand":"southShore"}function Vs(e,t){return e>22||Hs(e,t)>9.5}var na=3,ra={side:2.2,up:.5},ci=.05;function Ws(e){let[t,o,s]=e.CONFIG.CAMERA.position,a=[o-ra.up,o,o+ra.up],c=new Map,r=[[0,0]];for(let h=0;h<8;h++)r.push([Math.cos(h*Math.PI/4)*na,Math.sin(h*Math.PI/4)*na],[Math.cos(h*Math.PI/4)*na*.5,Math.sin(h*Math.PI/4)*na*.5]);let i=(h,l)=>{let d=Math.round(h),f=Math.round(l),y=(d+32768)*65536+(f+32768),v=c.get(y);return v===void 0&&(v=!Vs(d,f)&&r.some(([p,x])=>e.groundHeight(d+p,f+x)<ci),c.set(y,v)),v},n={lean:!0,point(h,l,d){let f=Math.max(l,0);for(let y of a){let v=y/(y+f);if(i(t+(h-t)*v,s+(d-s)*v))return!0}return!1},update(h,l){let d=h.position;return n.lean=l&&Math.hypot(d.x-t,d.z-s)<=ra.side&&Math.abs(d.y-o)<=ra.up,n.lean}};return n}var pt=Zt(It()),ui=1.5,hi=2800,Os=6,Eo=6,Da=3;function qs(e){let{scene:t,renderer:o,LAYERS:s}=e,a=null,c=null,r={w:0,h:0},i=0,n=0,h=!1,l=-1,d=new pt.PerspectiveCamera,f={tColor:{value:null},tDepth:{value:null},uFine:{value:new pt.Vector3},uShift:{value:null},uSmall:{value:null}},y=new pt.ShaderMaterial({name:"still parts",uniforms:f,vertexShader:`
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
}`,toneMapped:!1}),v=new pt.Mesh(new pt.PlaneGeometry(2,2),y);v.name="still parts",v.frustumCulled=!1,v.renderOrder=10,v.layers.set(s.MAIN_ONLY),v.visible=!1,t.add(v),o.domElement.addEventListener("webglcontextrestored",()=>i=0);function p(){a=[],e.modules.terrain?.group?.traverse(z=>z.isMesh&&a.push(z));let m=new Set;for(let z of e.modules.windmills?.rotors||[])z.traverse(M=>m.add(M));e.modules.windmills?.group?.traverse(z=>z.isMesh&&!m.has(z)&&!z.material.transparent&&a.push(z));for(let z of[e.sunLight,e.fillLight])z.layers.enable(Da)}let x=new pt.Vector3;function b(m){let z=0;m.getWorldDirection(x),x.y=0,x.normalize().multiplyScalar(5e3).add(m.position),x.y=0,z=x.project(m).y*.5+.6;for(let M of e.CONFIG.MILLS)x.set(M.x,M.ground*1.8+M.hub+7,M.z),x.clone().applyMatrix4(m.matrixWorldInverse).z<0&&(z=Math.max(z,x.project(m).y*.5+.5));return Math.min(1,Math.max(.05,z))}function E(m){let z=Math.min(ui,hi/e.size.width),M=Math.round(e.size.width*z),S=Math.round(e.size.height*z),g=Math.min(S,Math.ceil(b(m)*S/32)*32);if(!c||c.width!==M||c.height!==g||r.h!==S){T();let C=new pt.DepthTexture(M,g);c=new pt.WebGLRenderTarget(M,g,{type:pt.HalfFloatType,depthTexture:C,minFilter:pt.NearestFilter,magFilter:pt.NearestFilter,generateMipmaps:!1}),c.scissorTest=!0,r={w:M,h:S},f.tColor.value=c.texture,f.tDepth.value=C,f.uFine.value.set(M,S,g)}}function T(){c&&(c.depthTexture.dispose(),c.dispose()),c=null,h=!1}function w(m,z){d.copy(m,!1),d.layers.set(Da),d.setViewOffset(r.w,r.h,0,r.h-c.height,c.width,c.height),d.updateMatrixWorld(!0);let M=Math.floor(c.width*z/Eo),S=Math.floor(c.width*(z+1)/Eo);c.scissor.set(M,0,S-M,c.height);for(let C of a)C.layers.enable(Da);let g=o.autoClear;o.autoClear=!1,o.setRenderTarget(c),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,d),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=g}return{before(m,z,M){if(!z||!e.quality.still||e.isShot)return c&&T(),i=0,null;if(a||p(),i=M?i+1:0,i<Os)return h=!1,n=0,null;if(i===Os&&E(m),n>=Eo&&l!==e.envEpoch&&(n=0),n<Eo&&(n===0&&(l=e.envEpoch),w(m,n++),n===Eo&&(h=!0)),!h)return null;f.uShift.value=z.uniforms.uShift.value,f.uSmall.value=z.uniforms.uSmall.value;let S=a.filter(g=>g.visible);for(let g of S)g.visible=!1;return v.visible=!0,()=>{for(let g of S)g.visible=!0;v.visible=!1}},get active(){return h},get target(){return c}}}var Us=`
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
`;var di=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,fi=`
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
}`;function Ks(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:di,fragmentShader:fi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});c.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,c);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(n){c.uniforms.tFlock.value=n||null,i.visible=!!n},update(n){i.visible&&(c.uniforms.uMainVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),c.uniforms.uExposure.value=s.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),c.dispose()}}}var Fa={};ao(Fa,{create:()=>Si});function mi(e,t){let o=new Float32Array(e*e*e*3);for(let s=0;s<e*e*e;s++){let a=t()*2-1,c=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[s*3]=r*Math.cos(c),o[s*3+1]=r*Math.sin(c),o[s*3+2]=a}return o}function Aa(e,t,o,s,a){let c=mi(o,a),r=o/t,i=new Float32Array(t),n=new Int32Array(t),h=new Float32Array(t);for(let d=0;d<t;d++){let f=(d+.5)*r,y=Math.floor(f),v=f-y;n[d]=y%o,h[d]=v,i[d]=v*v*v*(v*(v*6-15)+10)}let l=0;for(let d=0;d<t;d++){let f=n[d],y=(f+1)%o,v=h[d],p=i[d];for(let x=0;x<t;x++){let b=n[x],E=(b+1)%o,T=h[x],w=i[x],m=(f*o+b)*o,z=(f*o+E)*o,M=(y*o+b)*o,S=(y*o+E)*o;for(let g=0;g<t;g++,l++){let C=n[g],P=(C+1)%o,N=h[g],B=i[g],R;R=(m+C)*3;let k=c[R]*N+c[R+1]*T+c[R+2]*v;R=(m+P)*3;let D=c[R]*(N-1)+c[R+1]*T+c[R+2]*v;R=(z+C)*3;let A=c[R]*N+c[R+1]*(T-1)+c[R+2]*v;R=(z+P)*3;let F=c[R]*(N-1)+c[R+1]*(T-1)+c[R+2]*v;R=(M+C)*3;let V=c[R]*N+c[R+1]*T+c[R+2]*(v-1);R=(M+P)*3;let L=c[R]*(N-1)+c[R+1]*T+c[R+2]*(v-1);R=(S+C)*3;let _=c[R]*N+c[R+1]*(T-1)+c[R+2]*(v-1);R=(S+P)*3;let G=c[R]*(N-1)+c[R+1]*(T-1)+c[R+2]*(v-1),O=k+(D-k)*B,U=A+(F-A)*B,K=V+(L-V)*B,X=_+(G-_)*B,re=O+(U-O)*w,ie=K+(X-K)*w;e[l]+=(re+(ie-re)*p)*s*1.55}}}}var pi=e=>e<0?0:e>1?1:e;function gi(e,t,o){let s=o.length,a=0,c=0;for(let n=0;n<s;n++)a+=o[n],c+=o[n]*o[n];let r=a/s,i=.15/Math.sqrt(c/s-r*r);for(let n=0;n<s;n++)e[n*4+t]=Math.round(pi(.5+(o[n]-r)*i)*255)}function js(e,t=64){let o=t*t*t,s=new Uint8Array(o*4),a=new Float32Array(o),c=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,n,h]=c[r];Aa(a,t,i,.5,e),Aa(a,t,n,.3,e),Aa(a,t,h,.2,e),gi(s,r,a)}return{data:s,size:t}}var La=`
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
`;var $s=8,vi=32,wi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ys=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Zs=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,yi=`
#include <kd_shared_pars>
${La}
${Zs}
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
}`,xi=`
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
}`,bi=`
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
}`,ki=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${bi}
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
}`,Mi=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?La:""}
${Zs}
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
}`;function Xs(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}async function Si(e){let{THREE:t,scene:o,renderer:s,uniforms:a,params:c}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},n=5,h=()=>{e.envDirty=!0},l=q=>c.define({tab:"Sky",group:"Clouds",...q});l({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:q=>(i.uCloudA.value.z=(q-.5)*2,h())}),l({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:q=>(i.uCloudA.value.w=n*q,h())}),l({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:q=>(i.uCloudB.value.x=1/q,h())}),l({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:q=>i.uCloudB.value.y=q}),l({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:q=>(i.uCloudB.value.z=q,h())}),l({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:q=>(i.uCloudA.value.x=q/1e3,h())}),l({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:q=>(i.uCloudA.value.y=q/1e3,h())}),l({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:q=>(i.uCloudG.value.x=1+5*q,i.uCloudG.value.y=1+Math.min(1,q/.15),h())}),l({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:q=>(i.uCloudG.value.z=q,h())}),l({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:q=>(i.uCloudG.value.w=q,h())}),l({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:q=>(i.uCloudC.value.w=q,h())}),l({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),l({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),l({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let d=q=>c.define({tab:"Quality",order:20,group:"Clouds",...q});d({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:q=>e.leveling()||(e.quality.cloudSteps=q)}),d({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:q=>e.leveling()||(e.quality.cloudScale=q,R())});let f={2:"a quarter",4:"a sixteenth"};d({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:f[e.quality.cloudCell]||f[2],options:Object.values(f),onChange:q=>e.leveling()||(e.quality.cloudCell=q===f[4]?4:2)}),d({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:q=>e.leveling()||(e.quality.cloudEvery=q)}),l({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:q=>(i.uCloudE.value.x=q,h())}),l({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:q=>(i.uCloudD.value.w=q,h())}),l({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:q=>(i.uCloudE.value.y=q,h())}),l({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:q=>(i.uCloudE.value.z=q,h())}),l({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:q=>(i.uCloudE.value.w=q,h())}),c.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:q=>(i.uCloudB.value.w=q,h())});let y=null;if(r){let q=js(e.rng("cloud-noise"),64);y=new t.Data3DTexture(q.data,q.size,q.size,q.size),y.format=t.RGBAFormat,y.type=t.UnsignedByteType,y.minFilter=y.magFilter=t.LinearFilter,y.wrapS=y.wrapT=y.wrapR=t.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,i.tCloudNoise.value=y}let v=new t.PlaneGeometry(2,2),p=new t.Mesh(v,null);p.frustumCulled=!1;let x=new t.Scene;x.add(p);let b=new t.OrthographicCamera(-1,1,1,-1,0,1),E=(q,ne)=>new t.ShaderMaterial({vertexShader:wi,fragmentShader:q,uniforms:ne,depthTest:!1,depthWrite:!1}),T={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},w=null,m=null;r&&(w=E(yi,{...a,...i,...T,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),m=E(xi,{...T,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let z={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},M=0,S=0,g=null,C=null,P=[null,null],N=0,B=!1;function R(){let q=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),ne=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(q===M&&ne===S)){M=q,S=ne;for(let fe of[g,C,P[0],P[1]])fe&&fe.dispose();g=null,C=null,P=[new t.WebGLRenderTarget(q,ne,z),new t.WebGLRenderTarget(q,ne,z)];for(let fe of P)fe.texture.wrapS=fe.texture.wrapT=t.ClampToEdgeWrapping;B=!1,T.uBufRes.value.set(q,ne),k.uniforms.uCloudTex.value.set(q,ne,0)}}let k=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:Ys,fragmentShader:ki,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),D=new t.Mesh(v,k);D.frustumCulled=!1,D.renderOrder=1e3,D.name="sky",o.add(D);let A=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:Ys,fragmentShader:Mi(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),F=new t.Scene,V=new t.Mesh(v,A);V.frustumCulled=!1,F.add(V);let L=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),_=new t.CubeCamera(.1,10,L),G=new t.PMREMGenerator(s),O=null,U=new t.CubeTexture;U.isPMREMTexture=!0,U.mipmaps=[256,128,64,32,16,8].map(q=>({width:q,height:q})),o.environment=U;let K=-10,X=null;function re(){let q=e.pass;e.pass="environment",_.update(s,F),e.pass=q,O=G.fromCubemap(L.texture,O),o.environment=O.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let ie=Math.PI/180,te=new t.Matrix4,Me=new t.Matrix4,Ie=new t.Matrix4,me=new t.Matrix4,Te=new t.Vector3,ze=-1,Pe=null,qe=0,Le=0,We=0,be={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let q=0;q<16;q++){let[ne,fe]=be[2][q%4],[Xe,tt]=be[2][q>>2];be[4].push([2*ne+Xe,2*fe+tt])}function le(q){let ne=a.uWindDir.value,fe=a.uWindSpeed.value/3*q/1e3,Xe=c.get("clouds.drift")*fe,tt=c.get("clouds.lowDrift")*fe;i.uCloudC.value.x=ne.x*Xe,i.uCloudC.value.y=ne.y*Xe,i.uCloudF.value.x=ne.x*tt,i.uCloudF.value.y=ne.y*tt,i.uCloudC.value.z=q*.001*c.get("clouds.evolve");let $e=a.uSunDir.value,vt=Math.hypot($e.x,$e.z)||1;i.uCloudD.value.x=$e.x/vt,i.uCloudD.value.y=$e.z/vt,i.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Ce(q){let ne=q.matrixWorld.elements;T.uCamBasis.value.set(ne[0],ne[4],ne[8],ne[1],ne[5],ne[9],ne[2],ne[6],ne[10]);let fe=q.projectionMatrix.elements;T.uProjInv.value.set(1/fe[0],1/fe[5],fe[8],fe[9]),w.uniforms.uCamPosKm.value.setFromMatrixPosition(q.matrixWorld).multiplyScalar(.001)}function Ue(q,ne){p.material=q,s.setRenderTarget(ne),s.render(x,b)}function I(q,ne,fe,Xe,tt){let $e;if(q===1)g||(g=new t.WebGLRenderTarget(M,S,z)),$e=g;else{let ga=Math.ceil(M/q);C&&C.width!==ga&&(C.dispose(),C=null),C||(C=new t.WebGLRenderTarget(ga,Math.ceil(S/q),z)),$e=C}let vt=q===1?[0,0]:be[q][ne%(q*q)],co=Xs(ne%64+1,2),Be=Xs(ne%64+1,3);w.uniforms.uPixel.value.set(q,vt[0]+co,vt[1]+Be),w.uniforms.uSeq.value=ne*.61803398875%1,w.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ue(w,$e);let ot=P[N],ht=P[1-N],wt=m.uniforms;wt.tMarch.value=$e.texture,wt.tHistory.value=ot.texture,wt.uMarchRes.value.set($e.width,$e.height),wt.uPixel.value.set(q,vt[0],vt[1]),wt.uBlend.value.set(fe,Xe,tt?1:0),wt.uPrevVP.value.copy(Me),Ue(m,ht),N=1-N,B=!0,k.uniforms.tClouds.value=ht.texture,k.uniforms.uCloudTex.value.z=1}function Z(){let q=e.camera,ne=a.uTime.value;R(),le(ne);let fe=Math.round(e.quality.cloudEvery||1);if(fe>1&&!e.isShot&&B&&e.accumEpoch===ze&&Pe!==null&&ne!==Pe&&e.frame%fe!==fe-1)return;Ce(q),te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k.uniforms.uMainVP.value.copy(te);let Xe=e.accumEpoch!==ze||!B,tt=!Ie.equals(q.matrixWorld)||!me.equals(q.projectionMatrix)||ne!==Pe,$e=Pe===null?0:ne-Pe,vt=c.get("clouds.drift")*(a.uWindSpeed.value/3)*$e/1e3;m.uniforms.uTravel.value.set(a.uWindDir.value.x*vt,a.uWindDir.value.y*vt,i.uCloudA.value.x+.72*i.uCloudA.value.y),ze=e.accumEpoch,Pe=ne,Ie.copy(q.matrixWorld),me.copy(q.projectionMatrix);let co=s.getRenderTarget();if(e.isShot){if(Xe||tt){for(let Be=0;Be<$s;Be++)I(1,Be,1/(Be+1),1,!0);qe=$s}}else if(!Xe&&!tt)qe<vi&&(I(1,qe,1/(qe+5),1,!0),qe++);else{(Xe||Math.abs($e)>.5)&&(Le=0);let Be=[1,.5,.34,.25,.12,.06][Le]??0,ot=e.quality.cloudCell===4?4:2,ht=Math.max(ot===4?.2:.1,1/(1+Math.floor(Le/(ot*ot))));I(ot,We,ht,B?Be:1,!1),We++,Le++,qe=0}Me.copy(te),s.setRenderTarget(co)}e.passes?.push({root:x,camera:b,mesh:p,materials:r?[w,m]:[]},{root:F,camera:_.children[0],mesh:V,materials:[A]},{compile:()=>G.compileCubemapShader()}),R();for(let q of c.list())q.id.startsWith("clouds.")&&q.onChange&&q.onChange(q.value);return{framesToConverge:1,update(){},prerender(){r?Z():le(a.uTime.value);let q=performance.now()/1e3,ne=a.uTime.value;if((X===null||(e.isShot?ne!==X:Math.abs(ne-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||q-K>.4)){K=q;let fe=s.getRenderTarget();re(),s.setRenderTarget(fe)}},resize(){R()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",f[e.quality.cloudCell]||f[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),R()},dispose(){o.remove(D),(o.environment===U||o.environment===O?.texture)&&(o.environment=null),v.dispose(),k.dispose(),A.dispose(),w&&w.dispose(),m&&m.dispose(),y&&y.dispose();for(let q of[g,C,P[0],P[1],O])q&&q.dispose();L.dispose(),G.dispose()}}}var Ba={};ao(Ba,{create:()=>Bi});function ia(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),s=new Float64Array(t),a=0,c=i=>{let n=i%4294967296,h=Math.imul(n^Math.imul((i-n)/4294967296,2654435761),2246822507);h^=h>>>15;let l=Math.imul(h,3266489909)>>>7&t-1;for(;o[l]!==i&&o[l]!==-1;)l=l+1&t-1;return l};function r(){let i=o,n=s;t*=2,o=new Float64Array(t).fill(-1),s=new Float64Array(t);for(let h=0;h<i.length;h++){if(i[h]===-1)continue;let l=c(i[h]);o[l]=i[h],s[l]=n[h]}}return{get(i){let n=c(i);return o[n]===i?s[n]:void 0},set(i,n){let h=c(i);o[h]!==i&&(o[h]=i,a++),s[h]=n,a*2>t&&r()}}}var Wt=16384,Ti=17,Pa=2200,_a=2700,Qs=.4;function Js(e){let{THREE:t,CONFIG:o,groundHeight:s}=e,{LAYOUT:a}=o,c=a.dike;function r(B,R){let k=Math.hypot(B,R);if(k>=_a)return Qs;let D=s(B,R);if(k<=Pa)return D;let A=(k-Pa)/(_a-Pa);return D+(Qs-D)*A*A*(3-2*A)}let i=.125,n=2*Wt/i+1,h=ia(1<<17),l=(B,R)=>{let k=R*n+B,D=h.get(k);return D===void 0&&h.set(k,D=r(B*i-Wt,R*i-Wt)),D},d=B=>2*Wt/i/2**B;function f(B,R,k){if(B<3)return!0;let D=d(B),A=D*i,F=R*A-Wt,V=k*A-Wt,L=Math.max(F,0,-(F+A)),_=Math.max(V,0,-(V+A)),G=Math.hypot(L,_);if(G>=_a)return A>Math.max(512,G*.5);if(A>Math.max(1,G*.2))return!0;let O=V>12;if(A<=Math.max(.25,G*(O?.02:.006)))return!1;if(G<130&&F<3.3&&F+A>-.4&&A>Math.max(.25,G*.03)||F<c.xDitch+1&&F+A>c.xWater-1&&A>Math.max(.5,G*.05))return!0;let U=R*D,K=k*D,X=D/4,re=l(U,K),ie=l(U+D,K),te=l(U,K+D),Me=l(U+D,K+D),Ie=l(U+D/2,K+D/2),me=0,Te=(Ce,Ue)=>me=Math.max(me,Math.abs(Ce-Ue)),ze=l(U+D/2,K),Pe=l(U+D/2,K+D),qe=l(U,K+D/2),Le=l(U+D,K+D/2);Te(ze,(re+ie)/2),Te(Pe,(te+Me)/2),Te(qe,(re+te)/2),Te(Le,(ie+Me)/2),Te(l(U+X,K+X),(re+Ie)/2),Te(l(U+3*X,K+X),(ie+Ie)/2),Te(l(U+X,K+3*X),(te+Ie)/2),Te(l(U+3*X,K+3*X),(Me+Ie)/2);let We=Math.max(.012,G*.001),be=Math.max(re,ie,te,Me,Ie,ze,Pe,qe,Le);return Math.min(re,ie,te,Me,Ie,ze,Pe,qe,Le)<.03&&be>-.03&&(We=Math.max(.0015,G*8e-4)),be<-.12&&(We=Math.max(.12,We*10)),O&&(We*=4),me>We}let y=(B,R,k)=>(B*262144+R)*262144+k,v=1,p=0,x=ia(1<<17),b=[];(function B(R,k,D){if(R<Ti&&f(R,k,D)){x.set(y(R,k,D),p);for(let A=0;A<4;A++)B(R+1,k*2+(A&1),D*2+(A>>1))}else x.set(y(R,k,D),v),b.push([R,k,D])})(0,0,0);let E=[[-1,0],[1,0],[0,-1],[0,1]],T=b.slice();for(;T.length;){let[B,R,k]=T.pop();if(x.get(y(B,R,k))!==v)continue;let D=2**B;for(let[A,F]of E){let V=R+A,L=k+F;if(V<0||L<0||V>=D||L>=D)continue;let _=0;for(;B-_>=0&&x.get(y(B-_,V>>_,L>>_))===void 0;)_++;if(_<2)continue;let G=B-_,O=V>>_,U=L>>_;x.set(y(G,O,U),p);for(let K=0;K<4;K++){let X=[G+1,O*2+(K&1),U*2+(K>>1)];x.set(y(...X),v),b.push(X),T.push(X)}T.push([B,R,k])}}let w=[],m=[],z=ia(1<<17),M=(B,R,k)=>{let D=R*n+B,A=z.get(D);if(A!==void 0)return A;A=w.length/3,z.set(D,A);let F=B*i-Wt,V=R*i-Wt;w.push(F,l(B,R),V);let L=Math.max(.1,k*.35),_=(r(F+L,V)-r(F-L,V))/(2*L),G=(r(F,V+L)-r(F,V-L))/(2*L),O=Math.hypot(_,1,G);return m.push(-_/O,1/O,-G/O),A},S=e.mirrorNeed,g={mirrored:[],main:[],unmirrored:[]};b.sort((B,R)=>R[0]-B[0]);for(let[B,R,k]of b){if(x.get(y(B,R,k))!==v)continue;let D=d(B),A=D*i,F=R*D,V=k*D,L=2**B,_=(te,Me)=>{let Ie=R+te,me=k+Me;return Ie>=0&&me>=0&&Ie<L&&me<L&&x.get(y(B,Ie,me))===p},G=[M(F,V,A)];_(-1,0)&&G.push(M(F,V+D/2,A)),G.push(M(F,V+D,A)),_(0,1)&&G.push(M(F+D/2,V+D,A)),G.push(M(F+D,V+D,A)),_(1,0)&&G.push(M(F+D,V+D/2,A)),G.push(M(F+D,V,A)),_(0,-1)&&G.push(M(F+D/2,V,A));let O=M(F+D/2,V+D/2,A),U=-1/0;for(let te of G)U=Math.max(U,w[te*3+1]);let K=F*i-Wt;if(U<-.3)continue;let X=U<-.05||K>=c.xCrestL&&K+A<=c.xCrestR,re=X||A>6||S.point(w[O*3],w[O*3+1]*1+.5,w[O*3+2]);for(let te=0;te<G.length&&!re;te++)re=S.point(w[G[te]*3],w[G[te]*3+1]+.5,w[G[te]*3+2]);let ie=g[X?"main":re?"mirrored":"unmirrored"];for(let te=0;te<G.length;te++)ie.push(O,G[te],G[(te+1)%G.length])}let C=new t.Float32BufferAttribute(w,3),P=new t.Float32BufferAttribute(m,3),N=[];for(let B in g){if(!g[B].length)continue;let R=new t.BufferGeometry;R.setAttribute("position",C),R.setAttribute("normal",P),R.setIndex(new t.Uint32BufferAttribute(g[B],1)),N.push({name:B,geometry:R,mainOnly:B!=="mirrored",triangles:g[B].length/3})}return N}var _t={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},zi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ci=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Ri=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Ei=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Ga=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function en(e,{uniforms:t,names:o,fieldsGlsl:s}){let{THREE:a,renderer:c}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),n=(z,M)=>new a.ShaderMaterial({vertexShader:zi,fragmentShader:z,uniforms:M,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=[],l=[],d=null,f="",y=(z,M)=>{r.material=z,c.setRenderTarget(M),c.render(r,i)},v=z=>{let M=c.getContext();return c.setRenderTarget(z),M.checkFramebufferStatus(M.FRAMEBUFFER)===M.FRAMEBUFFER_COMPLETE};for(let z of o)t[`tNR_${z}`]={value:null},t[`uMean_${z}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(_t.x,_t.z,1/_t.w,1/_t.d)},t.uFieldEdge={value:new a.Vector2(1.5/_t.cols,1.5/_t.rows)};let p=n(Ci,{tN:{value:null},tR:{value:null}}),x=n(Ri,{tA:{value:null}}),b=n(Ei(s),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(_t.cols,_t.rows)}});l.push(p,x,b),e.passes?.push({root:r,camera:i,mesh:r,materials:l});function E(){let z=p;for(let M of o){let S=t[`tNor_${M}`].value,g=t[`tRgh_${M}`].value,{width:C,height:P}=S.image;if(g.image.width!==C||g.image.height!==P)return!1;let N=new a.WebGLRenderTarget(C,P,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:S.anisotropy});if(h.push(N),z.uniforms.tN.value=S,z.uniforms.tR.value=g,y(z,N),!v(N))return!1;t[`tNR_${M}`].value=N.texture}return!0}function T(){let z=c.getContext(),M=x,S=c.extensions.has("EXT_color_buffer_float"),g=new a.WebGLRenderTarget(1,1,{type:S?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});h.push(g);let C=new Float32Array(4);for(let P=0;P<8&&z.getError()!==z.NO_ERROR;P++);for(let P of o){if(M.uniforms.tA.value=t[`tAlb_${P}`].value,y(M,g),!v(g)||(C.fill(-1),z.readPixels(0,0,1,1,z.RGBA,z.FLOAT,C),z.getError()!==z.NO_ERROR))return!1;for(let N=0;N<3;N++)if(!(C[N]>5e-4&&C[N]<=1.0001))return!1;t[`uMean_${P}`].value.set(Math.max(C[0],.01),Math.max(C[1],.01),Math.max(C[2],.01))}return!0}function w(){return d||(d=new a.WebGLRenderTarget(_t.cols,_t.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),h.push(d)),y(b,d),v(d)?(t.tGroundFields.value=d.texture,f=String(t.uTexScale.value),!0):!1}let m=z=>{let M=c.getRenderTarget(),S=!1;try{S=z()}catch(g){console.warn("ground: a prepared texture could not be made, keeping the plain way",g)}return c.setRenderTarget(M),S};return{get loaded(){return o.every(z=>Ga(t[`tAlb_${z}`].value)&&Ga(t[`tNor_${z}`].value)&&Ga(t[`tRgh_${z}`].value))},make(){for(let M of h)M.dispose();h.length=0,d=null,t.tGroundFields.value=null;let z=m(()=>E()&&T());for(let M of o)if(!z)t[`tNR_${M}`].value=null;else for(let S of["tNor","tRgh"])t[`${S}_${M}`].value.dispose();if(!z)for(let M of h.splice(0))M.dispose();return{packed:z,fields:m(w)}},refresh(){d&&t.tGroundFields.value&&f!==String(t.uTexScale.value)&&m(w)},dispose(){for(let z of h)z.dispose();for(let z of l)z.dispose();r.geometry.dispose()}}}var go={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function tn(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:s}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(s.path.xCenter,s.path.width,s.path.width/2-s.path.trackWidth/2)},uDikeX:{value:new t.Vector4(s.dike.xWater,s.dike.xCrestL,s.dike.xCrestR,s.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},c=[];for(let f in go){let y=go[f],v=(p,x)=>{let b=e.loadTexture(`${f}_${p}.webp`,{srgb:x});return c.push(b),{value:b}};a[`tAlb_${f}`]=v("albedo",!0),a[`tNor_${f}`]=v("normal",!1),a[`tRgh_${f}`]=v("rough",!1),a[`uGain_${f}`]={value:new t.Vector4(...y.target,y.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=f=>{Object.assign(f.uniforms,a),e.addSharedUniforms(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Di}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        ${Ai}`).replace("#include <map_fragment>",Li).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=en(e,{uniforms:a,names:Object.keys(go),fieldsGlsl:on}),n=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let h=!0,l=()=>{let f={};n?.packed&&h&&(f.KD_PACKED=1),n?.fields&&h&&(f.KD_FIELDS=1),JSON.stringify(f)!==JSON.stringify(r.defines||{})&&(r.defines=f,r.needsUpdate=!0)},d=()=>n=null;return e.renderer.domElement.addEventListener("webglcontextrestored",d),{material:r,uniforms:a,textures:c,SETS:go,prepare(){if(!n){if(!i.loaded)return l();n=i.make(),l()}i.refresh()},usePrepared(f){h=!!f,l()},get prepared(){return{packed:!!(n?.packed&&h),fields:!!(n?.fields&&h)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",d),i.dispose()}}}var Di=`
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
`,on=`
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
`,Ai=`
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
${on}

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
`,Li=`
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
`;function vo(e){let{THREE:t}=e,o=[],s=[],a=[],c=[],r=[],i=new t.Vector3,n=new t.Vector3,h=new t.Matrix3;return{get triangles(){return o.length/9},add(l,d,f,y=0){let v=l.index?l.toNonIndexed():l,p=v.attributes.position,x=v.attributes.normal;h.getNormalMatrix(d);for(let b=0;b<p.count;b++){i.fromBufferAttribute(p,b);let E=typeof f=="function"?f(i.x,i.y,i.z):f;i.applyMatrix4(d),n.fromBufferAttribute(x,b).applyMatrix3(h).normalize(),o.push(i.x,i.y,i.z),s.push(n.x,n.y,n.z),a.push(E[0],E[1],E[2]),c.push(y),r.push(-1)}},vertex(l,d,f,y,v=0){o.push(l[0],l[1],l[2]),s.push(d[0],d[1],d[2]),a.push(f[0],f[1],f[2]),c.push(v),r.push(y)},build(){let l=new t.BufferGeometry;return l.setAttribute("position",new t.Float32BufferAttribute(o,3)),l.setAttribute("normal",new t.Float32BufferAttribute(s,3)),l.setAttribute("color",new t.Float32BufferAttribute(a,3)),l.setAttribute("aGround",new t.Float32BufferAttribute(c,1)),l.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),l}}}function an(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:s,FRAME:a,cameraForward:c}=t,r=c(),i=s.yawDeg*Math.PI/180,n=[Math.cos(i),0,-Math.sin(i)],h=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],l=a.height/2/Math.tan(s.fovY*Math.PI/360),d=s.position;function f(v,p){let x=(v-a.width/2)/l,b=(a.height/2-p)/l;return[0,1,2].map(E=>r[E]+n[E]*x+h[E]*b)}let y=1249;return{atDistance(v,p){let x=f(v,y),b=Math.hypot(x[0],x[2]);return[d[0]+x[0]/b*p,d[2]+x[2]/b*p]},heightAt(v,p,x){let b=f(v,y-p);return d[1]+b[1]/Math.hypot(b[0],b[2])*x},onGround(v,p){let x=f(v,p);for(let b=5;b<900;b+=.05){let E=d[0]+x[0]*b,T=d[2]+x[2]*b,w=Math.max(0,o(E,T));if(d[1]+x[1]*b<=w)return[E,w,T]}return null},shoreAlong(v,p,x){let b=f(v,y),E=Math.hypot(b[0],b[2]);for(let T=x;T<400;T+=.05){let w=d[0]+b[0]/E*T,m=d[2]+b[2]/E*T;if(o(w,m)>=p)return[w,m,T]}return null}}}var Fi=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function sn(e,t,o){let{THREE:s,groundHeight:a,ground:c}=e,r=e.rng("terrain-landscape"),i=vo(e),n=vo(e),h=new s.Matrix4,l=[.056,.05,.03],d=(L,_=0)=>[l[0]*L*(1+_*.6),l[1]*L*(1+Math.max(-_,0)*1.2),l[2]*L*(1-_*(_>0?.6:1.4))];function f(L,_,G,O,U,K,X,re=0,ie=i){let te=[];for(let be=-O;be<L+O;be+=O*r.range(.35,.8))te.push([be,O*r.range(.45,.95),r.range(1-U*1.7,1+U*.45)]);let Me=Math.min(.5,U*1.5),Ie=Math.max(4,Math.ceil(L/_)),me=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Te=[],ze=0;for(let be=0;be<=Ie;be++){let le=be/Ie*L,Ce=K(le);for(;ze<te.length&&te[ze][0]<le-O;)ze++;let Ue=.92-Me*1.1;for(let ne=ze;ne<te.length&&te[ne][0]<le+O;ne++){let fe=(le-te[ne][0])/te[ne][1];fe*fe<1&&(Ue=Math.max(Ue,te[ne][2]*(1-Me+Me*Math.sqrt(1-fe*fe))))}Ue*=.9+.13*c.noise2(le*.9+X,3.3)+.09*c.noise2(le*.31+X,9.3);let I=Math.max(0,Ce.top*Ue),Z=(c.noise2(le*.13+X,8.1)-.5)*G*.5,q=.45+1.1*c.noise2(le*1.3/O+X,1.7);Te.push({c:d(q*(1-.3*Math.max(re,0)),re+.35*c.noise2(le*.05+X,5.5)),pts:me.map(([ne,fe],Xe)=>{let tt=(c.noise2(le*.4+Xe*7.3+X,Xe*3.1)-.5)*G*.16*(fe>0?1:0),$e=ne*G+Z+tt;return[Ce.x+Ce.out[0]*$e,fe===0?-.2:.3+I*fe,Ce.z+Ce.out[1]*$e,fe]})})}let Pe=new s.Vector3,qe=new s.Vector3,Le=(be,le)=>{let Ce=Te[Math.max(0,be-1)].pts[le],Ue=Te[Math.min(Ie,be+1)].pts[le],I=Te[be].pts[Math.max(0,le-1)],Z=Te[be].pts[Math.min(me.length-1,le+1)];return Pe.set(Ue[0]-Ce[0],Ue[1]-Ce[1],Ue[2]-Ce[2]),qe.set(Z[0]-I[0],Z[1]-I[1],Z[2]-I[2]),Pe.cross(qe).normalize(),Pe.toArray()},We=(be,le)=>ie.vertex(Te[be].pts[le],Le(be,le),Te[be].c,Te[be].pts[le][3]);for(let be=0;be<Ie;be++)for(let le=0;le<me.length-1;le++)We(be,le),We(be+1,le),We(be+1,le+1),We(be,le),We(be+1,le+1),We(be,le+1)}Fi.forEach((L,_)=>{let G=L.p,O=Math.hypot(...[0,1].map(re=>t.atDistance(G[G.length-1][0],L.dist)[re]-t.atDistance(G[0][0],L.dist)[re])),U=G[0][0],K=G[G.length-1][0],X=re=>{let ie=1;for(;ie<G.length-1&&G[ie][0]<re;)ie++;let te=Math.min(1,Math.max(0,(re-G[ie-1][0])/(G[ie][0]-G[ie-1][0])));return G[ie-1][1]+(G[ie][1]-G[ie-1][1])*te};f(O,L.step||1.3,L.depth,L.crown,L.rough,re=>{let ie=U+(K-U)*re/O,te=.6*c.noise2(ie*.021+_*9.1,4.4)+.4*c.noise2(ie*.06+_*5.3,8.8),Me=X(ie),Ie=Me+(L.uneven||0)*(Math.max(Me,0)*1.9+2)*(te-.45),me=L.dist*(1+.04*Math.sin(ie*.011+_)),[Te,ze]=t.atDistance(ie,me),Pe=Math.hypot(Te,ze);return{x:Te,z:ze,top:Me===0&&Ie<=0?0:Math.max(0,t.heightAt(ie,Ie,me)),out:[Te/Pe,ze/Pe]}},_*31.7+5,L.warm,_===0?n:i)});let y=62;for(;y<294;){let L=Math.min(r.range(9,26),297-y),_=r.range(650,1700),G=r.range(6,13),O=L*Math.PI*_/180,U=y,K=r.range(0,500);f(O,_*.008,26,r.range(9,18),.35,X=>{let re=X/O,ie=(U+L*re)*Math.PI/180,te=_*(1+.12*(c.noise2(re*3+K,2.2)-.5)),Me=Math.min(1,re*9,(1-re)*9);return{x:Math.sin(ie)*te,z:-Math.cos(ie)*te,top:G*Me*(.55+.7*c.noise2(re*9+K,6.6)),out:[Math.sin(ie),-Math.cos(ie)]}},K),y+=L*r.range(.7,1.15)}let v=[0,1,2,3].map(L=>{let _=new s.IcosahedronGeometry(1,1),G=_.attributes.position,O=new s.Vector3;for(let U=0;U<G.count;U++){O.fromBufferAttribute(G,U);let K=.78+.5*c.noise2(O.x*2.1+L*9+O.y*1.3,O.z*2.1+O.y*1.7+20);G.setXYZ(U,O.x*K,O.y*K,O.z*K),O.normalize(),_.attributes.normal.setXYZ(U,O.x,O.y,O.z)}return _});function p(L,_,G,O,U,K,X=0){h.makeRotationY(r.range(0,6.28)).scale(new s.Vector3(O,U,O*r.range(.8,1.2))),h.setPosition(L,_,G),i.add(v[r.int(0,3)],h,d(K*r.range(.8,1.25),X+r.range(0,.4)))}function x(L,_,G,O,U){let K=Math.max(0,a(L,_)),X=Math.sqrt(7/U);for(let re=0;re<U;re++){let ie=r.range(-.45,.45);p(L+ie*O,K+G*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(ie)),_+r.range(-.35,.35)*O,O*r.range(.12,.28)*X,G*r.range(.26,.5)*X,1.15,-.5)}}{let[L,_]=t.atDistance(2240,640),G=t.heightAt(2240,26,640);p(L,G*.45,_,1.3,G*.5,.8);for(let O=0;O<13;O++){let U=r.range(.12,.95),K=1.7*Math.sin(Math.PI*(.12+.8*U));p(L+r.range(-.8,.8)*K,G*U,_,K*r.range(.35,.65),G*r.range(.05,.1),.8)}}for(let[L,_,G,O]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[U,K]=t.atDistance(L,G);x(U,K,t.heightAt(L,_,G)-a(U,K),O,26)}function b(L,_,G,O=0){let U=L/1965;for(let[K,X,re]of G){let[ie,te]=t.atDistance(K,L*r.range(.98,1.02)),Me=t.heightAt(K,X,L),Ie=re*U;p(ie,Me*.42,te,Ie*.85,Me*.46,_,O);for(let me=0;me<9;me++){let Te=r.range(-1,1);p(ie+Te*Ie*.8,Me*(.84-.42*Te*Te-r.range(0,.12)),te,Ie*r.range(.2,.36),Me*r.range(.12,.17),_,O)}}}b(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),b(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let E=1.9,T=new s.Vector3(0,1,0),w=new s.Vector3,m=new s.Vector3,z=new s.Vector3,M=new s.Quaternion;function S(L,_,G,O=640){let U=O/1965,[K,X]=t.atDistance(L,O),re=t.heightAt(L,_,O),ie=G*U,te=[-X/O,K/O],Me=Math.round(8+G*1.8);for(let Ie=0;Ie<Me;Ie++){let me=r.range(-1,1),Te=me*ie*.9,ze=(re-.4)*Math.sqrt(1-.75*me*me)*r.range(.8,1),Pe=Math.hypot(Te,ze),qe=r.range(.3,.72);w.set(te[0]*Te,ze,te[1]*Te).normalize(),h.compose(m.set(K+te[0]*Te*qe,.3+ze*qe,X+te[1]*Te*qe),M.setFromUnitVectors(T,w),z.set(.3+.045*Pe,Pe*.28,.3+.045*Pe)),i.add(v[r.int(0,3)],h,d(E*r.range(.85,1.2),1))}}S(1288,23,21),S(1183,6,11),S(1425,7,9),S(1887,23,8);for(let L of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[_,G]=t.atDistance(L,420),O=t.heightAt(L,r.range(19,25),420);for(let U=0;U<4;U++)p(_+r.range(-.12,.12),O*(.45+.15*U),G,.38-.05*U,O*.12,E,1)}b(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),b(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let g=e.CONFIG.MILLS,C=0;for(let L=0;L<900&&C<30;L++){let _=r()<.3,G=-r.range(_?190:420,1100),O=_?r.range(30,420):-r.range(36,140);if(a(O,G)<.3||g.some(K=>Math.hypot(O-K.x,G-K.z)<24))continue;let U=r.range(1.4,3);x(O,G,U,U*r.range(1.2,2.4),7),C++}let P=new s.BoxGeometry(1,1,1),N=(()=>{let L=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(0,1)]),_=new s.ExtrudeGeometry(L,{depth:1,bevelEnabled:!1});return _.translate(0,0,-.5),_.rotateY(Math.PI/2),_})(),B=new s.ConeGeometry(.7071,1,4);B.rotateY(Math.PI/4),B.translate(0,.5,0);let R=(L,_,G,O,U,K,X)=>h.makeRotationY(O).scale(new s.Vector3(U,K,X)).setPosition(L,_,G),k=[.1,.066,.052],D=[.055,.062,.066];function A(L,_,G,O,U,K,X=r.range(-.5,.5)){let[re,ie]=t.atDistance(L,_),te=Math.max(.3,a(re,ie))-.1,Me=Math.atan2(-re,-ie)+X;o.add(P,R(re,te+U/2,ie,Me,G,U,O),k,te),o.add(N,R(re,te+U,ie,Me,G+.8,K,O+1),D,te),o.add(P,R(re+Math.cos(Me)*G*.3,te+U+K,ie-Math.sin(Me)*G*.3,Me,.9,1.6,.9),k,te)}A(2768,330,11,5,1.5,1.3,.12),A(2840,330,8.4,5.6,1.6,1.6,.2),A(262,690,11,7,2.1,2.4,.5),A(352,660,8,6,2,1.9,-.2),A(60,640,12,7,2,2.2,-.3),A(-180,700,14,9,2.4,3.2,.3),A(3180,600,13,8,2.3,3,-.3);{let L=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(.03,1)]),_=new s.ExtrudeGeometry(L,{depth:1,steps:5,bevelEnabled:!1});_.translate(0,0,-.5);let G=_.attributes.position;for(let re=0;re<G.count;re++)G.setY(re,G.getY(re)*(1-.16*(1-4*(G.getZ(re)+.1)**2)));_.rotateY(Math.PI/2),_.computeVertexNormals();let[O,U]=t.atDistance(1834,166),K=a(O,U)-.1,X=Math.atan2(-O,-U)+1.1;o.add(P,R(O,K+.55,U,X,2.7,1.1,2.3),[.05,.036,.03],K),o.add(_,R(O,K+1,U,X,3.1,1.45,3.1),[.04,.03,.026],K)}for(let[L,_,G]of[[2515,318,8],[2701,300,4.2]]){let[O,U]=t.atDistance(L,_),K=Math.max(.3,a(O,U)),X=Math.atan2(-O,-U);o.add(P,R(O,K+.45,U,X,G,.9,3.2),[.03,.04,.018],K),o.add(N,R(O,K+.9,U,X,G,.4,3.4),[.3,.29,.3],K)}function F(L,_,G,O,U){let[K,X]=t.atDistance(L,_),re=t.heightAt(L,G,_),ie=Math.atan2(-K,-X)+.35;if(o.add(P,R(K,re*.4,X,ie,O,re*.8,O),U?k:[.05,.03,.03],.4),o.add(B,R(K,re*.8,X,ie,O*1.04,re*.2,O*1.04),D,.4),!U)return;let te=O*2.6;o.add(P,R(K+Math.cos(ie)*te,re*.1,X-Math.sin(ie)*te,ie,O*4.2,re*.2,O*2),k,.4),o.add(N,R(K+Math.cos(ie)*te,re*.2,X-Math.sin(ie)*te,ie,O*4.2,re*.15,O*2.2),D,.4)}F(1487,700,27,1.3,!1),F(3420,1900,30,4,!0);let V=new s.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:s.DoubleSide,alphaToCoverage:!0});return V.name="far trees",V.onBeforeCompile=L=>{e.addSharedUniforms(L),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},V.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:n,treeMaterial:V}}var Pi=[.74,.66,.62],_i=[.21,.185,.155],la=[.06,.05,.042];function nn(e,t){let{THREE:o,groundHeight:s,ground:a,CONFIG:c}=e,r=e.rng("terrain-props"),i=vo(e),n=vo(e),h=[],l=new o.BoxGeometry(1,1,1),d=new o.CylinderGeometry(.85,1,1,7),f=new o.Matrix4,y=new o.Matrix4,v=new o.Euler,p=new o.Quaternion,x=(M,S=.18)=>{let g=1+r.range(-S,S);return M.map(C=>C*g)},b=(M,S,g,C,P,N,B,R,k,D,A=0,F=0,V=0)=>{y.compose(new o.Vector3(P,N,B),p.setFromEuler(v.set(A,F,V)),new o.Vector3(R,k,D)).premultiply(f),M.add(S,y,g,C)},E=(M,S,g,C,P=0,N=0)=>f.compose(new o.Vector3(M,S,g),p.setFromEuler(v.set(P,C,N,"YXZ")),new o.Vector3(1,1,1)),T=(M,S)=>Math.atan2(-M,-S);v.order="XYZ";function w(M,S,g,C){let[P,N,B]=t.onGround(M,S);E(P,N-.1,B,T(P,B)+C),v.order="XYZ";let R=g,k=(...D)=>b(n,l,x(Pi,.06),N,...D);for(let D of[-1,.45,1]){let A=D*(R/2-.12);k(A,.21,.2,.07,.46,.07),k(A,.42,-.25,.07,.9,.06,-.16),k(A,.41,0,.05,.06,.5)}for(let D=0;D<4;D++)k(0,.455,.2-D*.13,R,.03,.1);k(0,.41,.26,R,.09,.03),k(0,.84,-.31,R,.11,.03,-.16),h.push({what:"bench",x:P,z:B,radius:R/2+.4})}w(790,1289,2.4,.25),w(1171,1291,3,-.05);{let[,,M]=t.shoreAlong(1313,0,40),[S,g]=t.atDistance(1313,M-.7);E(S,0,g,T(S,g)+.12,0,.02),v.order="XYZ";for(let C=0;C<4;C++)b(i,l,x(_i),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-C*.24,2.5+r.range(-.15,.15),.045,.21);for(let C of[-1,.05,1])for(let P of[-.3,.32])b(i,d,x(la),0,C,-.05,P,.05,.5,.05);h.push({what:"jetty",x:S,z:g,radius:1.25})}{let S=c.LAYOUT.path.xCenter-1.25,g=s(S,-188);E(S,g,-188,.05),v.order="XYZ";for(let C of[-1,1])b(n,l,x(la),g,C*.6,.66,0,.13,1.35,.13);for(let C=0;C<6;C++)b(n,l,x(la),g,0,.26+C*.19,0,1.15,.183,.05);b(n,l,x(la),g,0,.72,.05,1.3,.11,.05,0,0,.7),h.push({what:"gate",x:S,z:-188,radius:1.2})}for(let[M,S,g,C]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let P=s(M,S);E(M,P,S,r.range(0,3)),v.order="XYZ",b(n,d,x([.075,.066,.055]),P,0,g/2-.12,0,.055,g,.055,C,0,C*.6),h.push({what:"post",x:M,z:S,radius:.15})}let m=[0,1,2].map(M=>{let S=new o.IcosahedronGeometry(1,0),g=S.attributes.position;for(let C=0;C<g.count;C++){let P=.75+.45*a.noise2(g.getX(C)*3+M*11,g.getZ(C)*3+g.getY(C)*5+9);g.setXYZ(C,g.getX(C)*P,g.getY(C)*P*.65,g.getZ(C)*P)}return S.computeVertexNormals(),S});for(let M=0,S=0;M<420&&S<12e3;S++){let g=6-62*Math.pow(r(),1.4),C=c.LAYOUT.path.xCenter+r.range(-1.35,1.35),P=a.pathMask(C,g);if(r()>.06+3.2*P*(1-P)+.35*P)continue;let N=.01+.045*Math.pow(r(),3.5),B=s(C,g);E(C,B+N*.1,g,r.range(0,6.28)),v.order="XYZ";let R=r.range(.75,1.15);b(n,m[M%3],[.27*R,.21*R,.18*R],B,0,0,0,N,N,N*r.range(.7,1.3)),M++}let z=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return z.name="terrain props",z.onBeforeCompile=M=>{e.addSharedUniforms(M),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},z.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:n,material:z,places:h}}var Gi=1500;async function Bi(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.Group;c.name="terrain";let r=(M,S,g,C,{order:P=0,parent:N=c,tall:B=1.8}={})=>{let R=A=>{let F=new t.Mesh(A,g);return F.name=M,F.renderOrder=P,C&&F.layers.set(a.MAIN_ONLY),N.add(F),F},k=Ls(t,S,e.eye,Gi,{grow:A=>A*B+.5}).map(A=>({mesh:R(A.geometry),block:A.block}));if(k.length===1)return e.culler.add(k[0].mesh,k[0].block),[k[0].mesh];S.boundingSphere||S.computeBoundingSphere();let D=R(S);return e.culler.addSet(D,k),[D,...k.map(A=>A.mesh)]},i=tn(e),n=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,n),n.dispose();let h=[],l=new t.Group;l.name="ground",c.add(l);for(let M of Js(e)){let S=r(`ground ${M.name}`,M.geometry,i.material,M.mainOnly,{order:10,parent:l});M.name==="unmirrored"&&h.push(...S)}let d=an(e),f=nn(e,d),y=sn(e,d,f.dry),v=e.mirrorNeed,[p,x]=Fs(t,y.trees.build(),(M,S,g,C,P,N,B,R,k)=>v.point(M,S,g)||v.point(C,P,N)||v.point(B,R,k)||v.point((M+C+B)/3,(S+P+R)/3,(g+N+k)/3)||v.point((M+C)/2,(S+P)/2,(g+N)/2)||v.point((C+B)/2,(P+R)/2,(N+k)/2)||v.point((B+M)/2,(R+S)/2,(k+g)/2)),b=[],E=[];if(p&&E.push(...r("far trees",p,y.treeMaterial,!1,{tall:3})),x){let M=r("far trees",x,y.treeMaterial,!0,{tall:3});E.push(...M),b.push(...M)}E.push(...r("right wood",y.wood.build(),y.treeMaterial,!0,{tall:3})),b.push(...h);let T=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(c);let w=i.uniforms,m=(M,S,g)=>s.define({id:`terrain.${M}`,tab:"Terrain",label:S,...g});m("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:M=>w.uPathVis.value=M}),m("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:M=>w.uGroundTint.value.setRGB(...M)}),m("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:M=>w.uTexScale.value=M}),m("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:M=>w.uWetness.value=M});let z=(M,S,g,C)=>m(M,S,{min:0,max:1,step:.01,value:C,onChange:P=>g.value=P});return z("trackPatches","Track: grain gathered into damp and dry patches",w.uTrackPatches,0),z("trackRagged","Track: wandering edges and middle strip",w.uTrackRagged,0),z("bankLip","Far bank waterline: lighter, broken lip",w.uBankLip,0),z("ditchRim","Right ditch: rough near bank hides water",w.uDitchRim,1),m("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:M=>{for(let S of E)S.userData.on=M>.001,S.scale.y=Math.max(M,.001)}}),{group:c,ground:l,places:f.places,groundMaterial:i,update(){if(i.prepare(),v.lean!==T){T=v.lean;for(let M of b)M.layers.set(T?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(c),c.traverse(M=>M.geometry&&M.geometry.dispose()),i.material.dispose(),i.dispose(),y.treeMaterial.dispose(),f.material.dispose();for(let M of i.textures)M.dispose()}}}var Oa={};ao(Oa,{TEXTURED:()=>ha,create:()=>Zi});var rt=Zt(It()),Ot=e=>e.isVector3?e:new rt.Vector3(e[0],e[1],e[2]),ca=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,s,a,c=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(s,a);let r=c*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,s,a,c,r){let i=new rt.Vector3().subVectors(s,t).cross(new rt.Vector3().subVectors(a,o)).normalize(),n=[t,o,s,t,s,a],h=[0,1,2,0,2,3];n.forEach((l,d)=>this.vert(l,i,c[h[d]][0],c[h[d]][1],r))}beam(t,o,s=[1,0,0],a={}){let c=t.map(Ot),r=c.length,i=[],n=[],h=this.rnd()*3,l=this.rnd()*3,d=.86+.14*this.rnd();for(let f=0;f<r;f++){let y=new rt.Vector3().subVectors(c[Math.min(r-1,f+1)],c[Math.max(0,f-1)]).normalize(),v=Ot(Array.isArray(s[0])||s[0]?.isVector3?s[f]:s),p=v.clone().addScaledVector(y,-v.dot(y)).normalize(),x=new rt.Vector3().crossVectors(y,p),[b,E]=typeof o=="function"?o(f/(r-1)):o,T=(w,m)=>c[f].clone().addScaledVector(p,w*b/2).addScaledVector(x,m*E/2);i.push([T(-1,-1),T(1,-1),T(1,1),T(-1,1)]),f&&(h+=c[f].distanceTo(c[f-1])),n.push([h/this.tile,b/this.tile,E/this.tile])}for(let f=0;f<r-1;f++)for(let y=0;y<4;y++){let v=(y+1)%4,p=n[f][1+y%2],x=l+y*.27;this.quad(i[f][y],i[f][v],i[f+1][v],i[f+1][y],[[x,n[f][0]],[x+p,n[f][0]],[x+p,n[f+1][0]],[x,n[f+1][0]]],d)}if(!a.open){let f=[[0,0],[.1,0],[.1,.1],[0,.1]],y=i[0],v=i[r-1];this.quad(y[3],y[2],y[1],y[0],f,d),this.quad(v[0],v[1],v[2],v[3],f,d)}}box(t,o,s,a,c){let r=Ot(t),[i,n]=c?c.map(Ot):[new rt.Vector3(1,0,0),new rt.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(n,-s/2),r.clone().addScaledVector(n,s/2)],[o,a],i)}pole(t,o,s,a,c=7,r={}){let i=Ot(t),n=Ot(o),h=new rt.Vector3().subVectors(n,i),l=h.length();h.normalize();let d=Math.abs(h.y)>.9?new rt.Vector3(1,0,0):new rt.Vector3(0,1,0);d.addScaledVector(h,-d.dot(h)).normalize();let f=new rt.Vector3().crossVectors(h,d),y=this.rnd()*3,v=this.rnd()*3,p=.86+.14*this.rnd(),x=r.segs??1,b=r.bend??0,E=(T,w)=>{let m=w/x,z=T/c*Math.PI*2,M=s+(a-s)*m,S=d.clone().multiplyScalar(Math.cos(z)).addScaledVector(f,Math.sin(z)),g=i.clone().addScaledVector(h,l*m).addScaledVector(S,M);return g.y-=b*4*m*(1-m),[g,S,y+T/c*6.28*s/this.tile,v+l*m/this.tile]};for(let T=0;T<x;T++)for(let w=0;w<c;w++){let m=[E(w,T),E(w+1,T),E(w+1,T+1),E(w,T+1)];for(let z of[0,1,2,0,2,3])this.vert(m[z][0],m[z][1],m[z][2],m[z][3],p)}for(let T=1;T<c-1;T++){for(let w of[0,T+1,T])this.vert(E(w,0)[0],h.clone().negate(),w*.03,0,p);for(let w of[0,T,T+1])this.vert(E(w,x)[0],h,w*.03,0,p)}}grid(t,o,s,{wrap:a=!1,flip:c=!1}={}){let r=[];for(let f=0;f<=o;f++)for(let y=0;y<=t;y++)r.push(s(y,f));let i=(f,y)=>r[y*(t+1)+f],n=r.map(()=>new rt.Vector3),h=[],l=new rt.Vector3,d=new rt.Vector3;for(let f=0;f<o;f++)for(let y=0;y<t;y++){let v=f*(t+1)+y,p=[v,v+1,v+t+2,v+t+1];for(let x of[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]){let b=c?[x[0],x[2],x[1]]:x;l.subVectors(r[b[1]].p,r[b[0]].p),d.subVectors(r[b[2]].p,r[b[0]].p);let E=l.clone().cross(d);if(!(E.lengthSq()<1e-14)){for(let T of b)n[T].add(E);h.push(b)}}}if(a)for(let f=0;f<=o;f++){let y=n[f*(t+1)],v=n[f*(t+1)+t];y.add(v),v.copy(y)}for(let f of n)f.normalize();for(let f of h)for(let y of f)r[y].tint&&(this.tint=r[y].tint),this.sheltered=!!r[y].sheltered,this.vert(r[y].p,n[y],r[y].u,r[y].v,r[y].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,s,a=[0,0,1],c=[1,0,0],r=20,i=6){let n=Ot(t),h=Ot(a),l=Ot(c),d=new rt.Vector3().crossVectors(h,l);this.grid(r,i,(f,y)=>{let v=f/r*Math.PI*2,p=y/i*Math.PI*2,x=l.clone().multiplyScalar(Math.cos(v)).addScaledVector(d,Math.sin(v));return{p:n.clone().addScaledVector(x,o+s*Math.cos(p)).addScaledVector(h,s*Math.sin(p)),u:v,v:p}})}get triangles(){return this.pos.length/9}geometry(){let t=new rt.BufferGeometry;return t.setAttribute("position",new rt.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new rt.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new rt.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new rt.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new rt.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:rn,sin:ln,cos:Hi,min:un,max:qt,abs:Do,floor:cn,sqrt:Ii,pow:dl}=Math,Ut=(e,t,o)=>un(o,qt(t,e)),Ao=(e,t,o)=>e+(t-e)*o,Jt=(e,t,o)=>{let s=Ut((o-e)/(t-e),0,1);return s*s*(3-2*s)},Gt={from:-.05,past:.03,over:1.045};function hn({width:e=256,height:t=2048,length:o=11.9,wide:s=2.1,bars:a=32,rnd:c=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),n=s*Gt.over,h=o+Gt.past-Gt.from,l=1/Gt.over,d=-Gt.from/h,f=1-Gt.past/h,y=64,v=Float32Array.from({length:y*y},()=>c()),p=(P,N)=>{let B=cn(P),R=cn(N),k=P-B,D=N-R,A=B&y-1,F=B+1&y-1,V=(R&y-1)*y,L=(R+1&y-1)*y,_=k*k*(3-2*k),G=D*D*(3-2*D);return Ao(Ao(v[V+A],v[V+F],_),Ao(v[L+A],v[L+F],_),G)},x=[1/3,2/3,1].map((P,N)=>({u:P*l,w:.07*(N===2?1.1:.9+.3*c())/n,bow:.012*r*(c()-.5),ph:c()*6})),b=Array.from({length:a},(P,N)=>{let B=N===0||N===a-1;return{v:Ao(d+.004,f-.003,N/(a-1))+(B?0:r*(c()-.5)*.12/h),w:.064*(.75+.5*c())/h,tilt:r*(c()-.5)*.09/h,over:l+(.02+c()*.05)/n}}),E=.905*l,T=o-.5,w=1.75,m=.62,z=2.45,M=P=>{let N=(1.1-Ii(qt(0,1.21-.4*P)))/.2;return(1-N)*(1-N)*w+2*N*(1-N)*z+N*N*m},S=P=>T-.16*ln(rn*P),g=[.31,.62].map(P=>P*E),C=Array.from({length:e},(P,N)=>{let B=Ut((N+.5)/e/E,0,1);return{hub:M(B),tip:S(B)}});for(let P=0;P<t;P++){let N=(P+.5)/t,B=(N-d)*h,R=b.filter(D=>(Do(N-D.v)-Do(D.tilt)*.5)*t<D.w*t*.95+3),k=.006*l*(.5+.5*Hi(N*t*(2*rn)/(t/16)));for(let D=0;D<e;D++){let A=(D+.5)/e,F=0,V=0;if(N>=d-.002&&N<=f+.004){for(let be of x){let le=Do(A-(be.u+be.bow*ln(N*9+be.ph)))*e,Ce=be.w*e/2;F=qt(F,Ut(Ce-le+.5,0,1)),V=qt(V,1-Jt(Ce*.6,Ce*1.9+1.5,le))}V=qt(V,1-Jt(1.5,5,A*e))}for(let be of R){if(A>be.over)continue;let le=Do(N-(be.v+be.tilt*(A-.5)))*t,Ce=be.w*t/2;F=qt(F,Ut(Ce-le+.5,0,1)),V=qt(V,1-Jt(Ce*.6,Ce*1.9+2,le))}let{hub:L,tip:_}=C[D],G=Ut((E-k-A)*e+.5,0,1),O=Ut((B-L)/h*t+.5,0,1),U=Ut((_-B)/h*t+.5,0,1),K=G*O*U,X=un((E-k-A)*n,A*n+.03,B-L,_-B),re=1-Jt(.035,.06,X),ie=0;for(let be of g)ie=qt(ie,1-Jt(.012,.028,Do(A-be)*n));let te=.985+.03*(p(D*.9,P*.9)-.5)+.012*(((D>>1)+(P>>1))%2),Me=.86+.14*Jt(.15,.75,p(A*5.5+3.1,N*14+1.7)*.6+p(A*1.9,N*46)*.4),Ie=1-.16*(1-Jt(0,.9,B-L))-.07*(1-Jt(0,.25,X)),me=1-.05*V,Te=te*Me*Ie*me*(1-.07*ie)*(1-.05*re),ze=.8+.4*p(A*40+9,N*300+5),Pe=.78+.22*p(A*9+7,N*60+2),qe=K*Pe*Me*(1-.45*re)*(1-.4*ie)*(1-.72*V),Le=(P*e+D)*4,We=qt(K,F);i[Le]=Ut(Ao(ze,Te,K),0,1)*255,i[Le+1]=K*255,i[Le+2]=Ut(qe,0,1)*255,i[Le+3]=We*255}}return{data:i,width:e,height:t}}var fn=Zt(It());var{PI:nt,sin:yt,cos:Qe,min:Na,max:Go,abs:_o,pow:wo,round:mn}=Math,eo=(e,t,o)=>Na(o,Go(t,e)),Ze=(e,t,o)=>e+(t-e)*o,Bt=(e,t,o)=>{let s=eo((o-e)/(t-e),0,1);return s*s*(3-2*s)},ke=(e,t,o)=>new fn.Vector3(e,t,o);function Va(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let s=0;for(;e[s+1][0]<t;)s++;let[a,c]=e[s],[r,i]=e[s+1],n=r-a,h=s?(i-e[s-1][1])/(r-e[s-1][0]):(i-c)/n,l=s+2<o?(e[s+2][1]-c)/(e[s+2][0]-a):(i-c)/n,d=(t-a)/n,f=d*d,y=f*d;return(2*y-3*f+1)*c+(y-2*f+d)*n*h+(-2*y+3*f)*i+(y-f)*n*l}}var xt=2.2,Ni=Va([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function pn(e,t,{dome:o=0,flat:s=2.4,w:a=1,h:c=1,drop:r=0,droop:i=0}={}){let n=e.hub-2.24,h=d=>t*Ni(Ze(2.2,11.65,(d-xt)/(n-xt)));return{k:t,top:n,R:h,profile:d=>Ze(Wi(d),.96*wo(Go(0,1-wo(d,s)),.5),o*Bt(0,.2,d)),capW:t*a,capH:c,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:d=>h(d)*Qe(nt/8)}}function gn(e,t,o){let s=e-mn(e/(nt/4))*(nt/4),a=t*Qe(nt/8)/Qe(s),c=t*(1-o),r=eo(.5+(c-a)/(2*.022*t),0,1);return Ze(c,a,r)-.022*t*r*(1-r)}function vn(e,t,o,{cols:s=12,rows:a=40,off:c=[0,0],tip:r=[0,0],relief:i=1}){let n=s*8,h=(v,p,x)=>{let b=eo((x-xt)/(t.top-xt),0,1);return ke(c[0]+r[0]*b+yt(v)*p,x,c[1]+r[1]*b+Qe(v)*p)},{top:l,R:d}=t,f=[[.62,xt+.3],[.5,xt+.06],[.3,xt-.03],[.12,xt-.02],[.02,xt+.06]],y=a+f.length;return e.grid(n,y,(v,p)=>{let x=v/n*nt*2,b=v%n/n,E,T=0;if(p<f.length)T=f[p][0],E=f[p][1];else{let k=(p-f.length)/a;E=Ze(xt+.16,l,k)}let w=b*8,m=o(w*2.2+3,E*.7)-.5,z=o(w*9,E*2.6+40)-.5,M=p<f.length?(o(w*14,90)-.5)*.18*i:0,S=gn(x,d(Go(E,xt)),.012)-T+(m*.13+z*.05)*i,g=Ze(.55,1,Bt(0,1.5,l-E)),C=p<f.length-1?.55:Ze(.85,1,Bt(0,.5,E-xt)),P=.78+.45*(o(w*6+7,E*.22)-.5)+.6*(o(w*1.3,E*.35+20)-.5),N=o(w*.9+60,E*.22+5)-.5,B=[1+.7*N,1,1+1.1*N],R=.5*(o(w*1.7+11,E*.45)-.5);return{p:h(x,S,E+M),u:v/n*14+R,v:E/2,k:Na(1.1,P)*g*C,tint:B,sheltered:p<f.length}},{wrap:!0}),h}function wn(e,t,{off:o=[0,0],cols:s=4}){let a=s*8,c=[-.6,0,.5,1.3,xt+.32];e.grid(a,c.length-1,(r,i)=>{let n=r/a*nt*2,h=c[i],l=n-mn(n/(nt/4))*(nt/4),d=t.k*Ze(5.42,5.25,eo(h/xt,0,1))*Qe(nt/8)/Qe(l);return{p:ke(o[0]+yt(n)*d,h,o[1]+Qe(n)*d),u:r/a*16,v:h/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function yn(e,t,{off:o=[0,0],front:s=0}){let c=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,n)=>{let h=i/48*nt*2,l=gn(h,r[n]*t.k*1.01,.04);return{p:ke(o[0]+yt(h)*l,c[n],o[1]+Qe(h)*l),u:i/48*14,v:c[n]/1.5,k:[.6,1,.9,.55][n]*Ze(1,.3,Bt(.9,.975,Qe(h-s+.12))),sheltered:!0}},{wrap:!0})}function Lo(e,t,o){let s=t*nt/180,a=ke(yt(s),0,Qe(s)),c=ke(Qe(s),0,-yt(s));return{N:a,X:c,at(r,i,n=0,h=null){let l=(h??(i<xt?e.k*Ze(5.42,5.25,i/xt)*Qe(nt/8):e.apothem(i)))+n;return ke(o[0],i,o[1]).addScaledVector(a,l).addScaledVector(c,r)}}}var Wa=[.7,.68,.61],Ha=[.12,.09,.06],Vi=[.035,.034,.036];function Fo(e,t,o,s,a,c,r){let i=o.at(s,a-r/2,0),n=o.at(s,a+r/2,0),h=Go(i.clone().sub(o.at(0,a,0,0)).dot(o.N),n.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,l=(y,v,p=0)=>o.at(y,v,p,h),d=ke(0,1,0);t.color=[.055,.044,.035],t.beam([l(s,a-r/2-.1,-.3),l(s,a+r/2+.1,-.3)],[c+.2,.62],o.X),e.color=Vi,e.beam([l(s,a-r/2,.012),l(s,a+r/2,.012)],[c,.03],o.X),e.color=Ha;let f=.065;for(let y of[-1,1])e.beam([l(s+y*c/2,a-r/2,.03),l(s+y*c/2,a+r/2,.03)],[f,.06],o.X);e.beam([l(s-c/2-.03,a+r/2,.03),l(s+c/2+.03,a+r/2,.03)],[f,.06],d),e.beam([l(s-c/2-.1,a-r/2-.03,.06),l(s+c/2+.1,a-r/2-.03,.06)],[.09,.14],d),e.beam([l(s,a-r/2,.03),l(s,a+r/2,.03)],[.035,.035],o.X),e.beam([l(s-c/2,a,.03),l(s+c/2,a,.03)],[.035,.035],d),e.color=[.78,.58,.32],e.beam([l(s,a-r*.4,.05),l(s,a-r*.05,.05)],[c*.42,.02],o.X),t.beam([l(s+c/2+.28,a-r/2,.03),l(s+c/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([l(s-c/2-.22,a+r/2+.17,.06),l(s+c/2+.22,a+r/2+.17,.06)],[.08,.34],d)}function xn(e,t,o,s,a,c){let r=ke(0,1,0);e.detail=t.detail=o.detail=.45;let i=(T,w,m,z)=>{let M=s.k*5.4*Qe(nt/8)+.03,S=(C,P,N=0)=>T.at(C,P,N,M);t.color=[.06,.047,.037];let g=5;for(let C=0;C<g;C++){let P=w-z/2+(C+.5)*z/g;t.beam([S(P,.28,0),S(P,.28+m,0)],[z/g-.015,.06+.012*(C%2)],T.X)}for(let C of[.65,.28+m-.4])t.beam([S(w-z/2,C,.05),S(w+z/2,C,.05)],[.13,.05],r);e.color=Ha;for(let C of[-1,1])e.beam([S(w+C*(z/2+.05),.1,.03),S(w+C*(z/2+.05),.33+m,.03)],[.1,.12],T.X);e.beam([S(w-z/2-.12,.35+m,.03),S(w+z/2+.12,.35+m,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let C=0;C<7;C++)o.beam([S(w-z/2-.45,.22,.14+C*.2),S(w+z/2+.45,.22,.14+C*.2)],[.18,.05],T.N);for(let C of[-1,0,1])o.beam([S(w+C*(z/2+.2),.1,.05),S(w+C*(z/2+.2),.1,1.4)],[.12,.16],T.X);o.beam([S(w-z/2-.2,.08,1.62),S(w+z/2+.2,.08,1.62)],[.3,.07],T.N)},n=Lo(s,45,a);i(n,1.3,1.85,1),i(Lo(s,225,a),0,1.85,1.1),Fo(e,t,n,.12,3.95,.62,.68),Fo(e,t,n,0,6.75,.55,.6),Fo(e,t,Lo(s,180,a),.1,5.2,.55,.62),Fo(e,t,Lo(s,270,a),0,4.4,.6,.66),Fo(e,t,Lo(s,225,a),0,5.6,.6,.66),e.detail=.6;let h=.52,l=T=>[n.at(T,0,1,s.k*5.42*Qe(nt/8)),n.at(T,3.95,.12)],[d,f]=l(-.4),[y,v]=l(.4);for(let[T,w,m]of[[0,h,[.5,.48,.42]],[h,1,Ha]]){e.color=m;for(let[z,M]of[[d,f],[y,v]])e.beam([z.clone().lerp(M,T),z.clone().lerp(M,w)],[.06,.1],n.X);for(let z=1;z<14;z++){let M=z/14;M>T&&M<=w&&e.pole(d.clone().lerp(f,M),y.clone().lerp(v,M),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(n.at(-1.15,1.35,.75,s.k*5),n.at(-.85,4.75,.14),.028,.022,5);let{n:p,r:x}=c,b=(T,w,m)=>ke(0,w,0).addScaledVector(x,T).addScaledVector(p,m);e.detail=.75,e.color=[.6,.57,.5],e.pole(b(-5.5,.2,3.5),b(-4.7,3.75,3.15),.075,.06,7),e.pole(b(-5.65,1.75,3.45),b(-5,1.1,3.4),.04,.04,6);let E=-4.35;for(let T of[4.9,5.5])e.beam([b(E,-.2,T),b(E,.5,T)],[.2,.14],x);e.beam([b(E-.35,.5,5.2),b(E+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([b(-4,.3,5.3),b(-3.2,1.45,5.2)],[.42,.3],p),e.color=Wa,e.beam([b(-3.2,1.45,5.2),b(-2.95,2,5.2)],[.3,.24],p)}function bn(e,t,o,s,a){t.detail=e.detail=.7;let c=[];for(let r=0;r<9;r++){let i=nt*.5+nt*(r+.5)/9;c.push([Qe(i-nt/2+nt/2)*9.6,-yt(i-nt/2)*9.6])}c.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of c){let n=ke(0,0,0).addScaledVector(s.r,r).addScaledVector(s.n,i),h=a(n.x,n.z);t.color=[.2,.165,.13],t.pole([n.x,h-.5,n.z],[n.x,h+.2,n.z],.13,.12,8),e.color=Wa,e.pole([n.x,h+.2,n.z],[n.x,h+.36,n.z],.128,.11,8)}}function kn(e,t,o,s){let{n:a,r:c}=t,{rnd:r}=e,i=(f,y,v)=>{let p=ke(0,0,0).addScaledVector(c,f).addScaledVector(a,v);return p.y=o(p.x,p.z)+y,p},n=ke(0,1,0);e.detail=.4;let h=s*3.6,l=s*7.8;e.color=[.06,.045,.035],e.beam([i(h,1.1,2.6),i(l,.55,2.6)],f=>[Ze(3,1.7,f),2.4],n),e.color=[.075,.05,.036],e.beam([i(h-s*.3,2.75,2.6),i((h+l)/2,1.95,2.6),i(l+s*.35,1.35,2.7)],[2.9,.16],a);for(let f=0;f<6;f++){let y=-s*(5.1+f*.45);e.color=[.1,.07,.05].map(v=>v*r.range(.7,1.2)),e.beam([i(y,-.2,3.2),i(y+r.range(-.1,.1),r.range(.7,1.5)*(1-f*.09),3.2)],[.5,.9],c)}e.color=[.13,.1,.075];let d=null;for(let f=0;f<13;f++){let y=-11+f*1.85+r.range(-.3,.3),v=r.range(.95,1.35),p=6.6+r.range(-.25,.25);if(e.beam([i(y,-.3,p),i(y+r.range(-.12,.12),v,p)],[.14,.12],c),d&&r()<.8)for(let x of[.45,.85])e.beam([i(d[0],x,d[1]),i(y,x+r.range(-.12,.08),p)],[.09,.05],n);d=[y,p]}}var Wi=Va([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),gt=3.05,dn=(e,t)=>e-.62*t*t*Bt(0,gt,e),Ia=-5.45;function Po(e,t){let o=eo((-t-1)/4.45,0,1),s=wo(1-wo(o,6),.5),a=e.capW*Ze(3.42,3.16,Bt(-1,gt,t))*s,c=Va([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*c*wo(1-wo(o,7),.62)}}function Mn(e,t,o,s,a,{slices:c=40,across:r=40,dx:i=0,relief:n=1,hero:h=!0}){let l=s.eave,d=w=>l-s.droop*w,f=(w,m,z=0)=>{let{w:M,h:S}=Po(s,w),g=1-_o(m),C=g<=0?0:.5-.5*Qe(nt*g),P=s.profile(C)*M*(m<0?-1:1);return ke(i+P*(1-z/3),d(w)+C*S*(1-z/4),dn(w,C))},y=w=>{let m=1-w/c;return Ze(gt,Ia,m*(1.6-.6*m))};e.detail=0;let v=[];for(let w=0;w<=c;w++)v.push(y(w));v[0]=Ia+.001,e.grid(r,c,(w,m)=>{let z=w/r*2-1,M=f(v[m],z),S=v[m],g=eo((M.y-l)/3.9,0,1),C=(a(M.z*1.1+5,z*4+50)-.5)*.14+(a(M.z*4+9,z*11+70)-.5)*.05,P=ke(i,l+1.2,eo(M.z,-3,1.5)),N=M.clone().sub(P).normalize();M.addScaledVector(N,C*n),(w===0||w===r)&&(M.y+=(a(M.z*5,33)-.5)*.12*n);let B=.84+.3*(a(M.z*3+2,z*1.5+8)-.5)+.25*(a(M.z*.8,z*2+15)-.5),R=S>-3?S/2:-1.5-(nt/2-Math.atan2(_o(M.x-i)+1e-4,-(S+3)))*1.6;return{p:M,u:R,v:g*2.4,k:Na(1,B)*Ze(.8,1,Bt(0,.12,g))}},{flip:!0}),e.grid(r,2,(w,m)=>{let z=w/r*2-1,M=f(gt,z,m===0?0:.32);return M.z+=[0,.03,-.45][m],{p:M,u:z*3,v:m*.15,k:[.9,.7,.5][m],sheltered:!0}},{flip:!0}),e.grid(1,c,(w,m)=>{let{w:z}=Po(s,v[m]);return{p:ke(i+(w?1:-1)*z*.985,d(v[m])+.03,v[m]),u:w,v:v[m]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let p=h?13:5,x=Po(s,gt).w*.95,b=Po(s,gt).h,E=w=>{let m=0,z=1,M=_o(w)/(Po(s,gt).w*.965);for(let S=0;S<18;S++){let g=(m+z)/2;s.profile(g)>M?m=g:z=g}return m*b*.985};for(let w=0;w<p;w++){let m=Ze(-x,x,w/p),z=Ze(-x,x,(w+1)/p),M=gt-.34+(h?.03*(w%2):0),S=.8+.2*a(w*3.3,4);t.color=[.066*S,.051*S,.039*S];let g=d(gt)-.12-.12*Bt(x,x*.6,_o(m+z)/2),C=ke(i+m,g,M),P=ke(i+z,g,M),N=D=>dn(gt,D/b)-gt,B=ke(i+z,d(gt)+E(z),M+N(E(z))),R=ke(i+m,d(gt)+E(m),M+N(E(m))),k=w*.37;if(t.quad(C,P,B,R,[[k,0],[k+.13,0],[k+.13,(B.y-g)/2],[k,(R.y-g)/2]]),h){let D=ke(0,0,-.04);t.quad(P,P.clone().add(D),B.clone().add(D),B,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(C.clone().add(D),C,R,R.clone().add(D),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let T=(w,m,z,M,S,g)=>{o.color=g;let C=14,P=ke(i+w,m,gt+.32),N=ke(0,0,1),B=R=>{let k=R/C*nt*2,D=.62-.38*Qe(k)*S;return ke(P.x+Qe(k)*z,m+yt(k)*M*D+.12*Qe(k)*S,P.z)};for(let R=0;R<C;R++)for(let k of[P,B(R),B(R+1)])o.vert(k,N,0,0)};t.color=[.05,.04,.032],t.detail=h?.3:.4,t.beam([ke(i-x*.72,l+.22,gt+.2),ke(i,l+.24,gt+.24),ke(i+x*.72,l+.22,gt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,h&&(T(-.62,l+.22,.72,.36,-1,[.6,.55,.52]),T(1.3,l+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([ke(i-x*.84,l+.02,gt+.3),ke(i+x*.84,l+.02,gt+.3)],[.06,.03],[0,1,0]))}function Sn(e,t,o,{dx:s=0,layout:a={},hero:c=!0,sides:r=7,fat:i=1}){let n={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},h=o.eave,l=[.22,.18,.14],d=(T,w,m)=>T.clone().addScaledVector(w.clone().sub(T).normalize(),-m);e.color=l,e.detail=.15;let f=ke(s,.55,n.foot),y=o.hub-1.12;e.beam([ke(s-n.spruit,y,n.spruitZ),ke(s,y,n.spruitZ),ke(s+n.spruit,y,n.spruitZ)],T=>{let w=1-_o(T-.5);return[.34*i*(.4+.6*w),.36*i*(.4+.6*w)]},[0,0,1]);let v=h+.3;e.beam([ke(s-n.short,v,n.shortZ),ke(s+n.short,v,n.shortZ)],[.28*i,.28*i],[0,0,1]);let p=ke(s,h+.75,Ia+1);e.shade=(T,w)=>Ze(.62,1,Bt(0,1.4,h+.2-w)),e.pole(f.clone().add(ke(0,-.1,-.12)),p,.24*i,.17*i,r+1,{segs:c?4:1}),e.shade=null;for(let T of[-1,1]){e.detail=.2;let w=ke(s+T*(n.spruit-.3),y,n.spruitZ-.2),m=f.clone().add(ke(T*.22,.05,.1));e.pole(m,d(w,m,.5),.135*i,.115*i,r,{segs:c?4:1,bend:.1}),e.detail=.35;let z=ke(s+T*(n.short-.25),v,n.shortZ-.18),M=f.clone().lerp(p,.09).add(ke(T*.2,0,0));e.pole(M,d(z,M,.45),.105*i,.09*i,r,{segs:c?3:1,bend:.05})}if(!c&&!a.wheel)return;e.detail=c?.55:.5;let x=ke(s,1.35,n.foot-.35),b=.42,E=c?16:8;e.pole(x.clone().add(ke(-.55,0,0)),x.clone().add(ke(.75,0,0)),.13,.11,8),e.ring(x.clone().add(ke(b,0,0)),.78,.055,[1,0,0],[0,1,0],E,c?6:4);for(let T=0;T<8;T++){let w=T*nt/4+.2,m=ke(0,Qe(w),yt(w));e.pole(x.clone().add(ke(b,0,0)),x.clone().add(ke(b,0,0)).addScaledVector(m,1.08),.035,.03,5)}for(let T of[-.42,.18])e.beam([ke(s+T,.05,n.foot+.1),ke(s+T,1.6,n.foot-.4)],[.12,.18],[1,0,0]);e.beam([ke(s-.7,.12,n.foot-.1),ke(s+.7,.12,n.foot-.1)],[.22,.24],[0,0,1])}function Tn(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var Oi=[.055,.043,.034],qi=[.05,.04,.032],Ui=[.19,.125,.09];function zn(e,t,o,s,a){let{segs:c,r0:r=2.05,lead:i,board:n,slim:h=[1,1,1,1],edge:l,twist:d,hero:f,rnd:y}=a,v=b=>eo((b-r)/(s-r),0,1),p=b=>Ze(...n,v(b)),x=b=>Ze(...l,v(b));for(let b=0;b<4;b++){let E=R=>Ze(...i,v(R))*h[b],T=b*nt/2,w=b%2?-.2:.2,m=(R,k,D)=>{let A=Ze(...d,v(k))*nt/180,F=k<r?A*Bt(1,r,k):A,V=R*Qe(F)+D*yt(F),L=-R*yt(F)+D*Qe(F)+w;return ke(V*Qe(T)-k*yt(T),V*yt(T)+k*Qe(T),L)},z=R=>m(1,R,0).sub(m(0,R,0)),M=(R,k,D,A,F)=>Array.from({length:F+1},(V,L)=>m(R(Ze(D,A,L/F)),Ze(D,A,L/F),k)),S=(R,k,D)=>Array.from({length:D+1},(A,F)=>z(Ze(R,k,F/D))),g=ke(-yt(T),Qe(T),0);e.detail=0,e.color=Oi;let C=ke(Qe(T),yt(T),0);e.beam([0,.5,1].map(R=>ke(-yt(T)*R*s,Qe(T)*R*s,w)),R=>[Ze(.46,.24,R),Ze(.36,.17,R)],C);let P=f?3:1,N=1.85;for(let R=0;R<P;R++){let k=L=>Ze(E(L),p(L),(R+.5)/P),D=L=>(p(L)-E(L))/P+(f?.02:0),A=.8+.4*y();e.color=qi.map(L=>L*A);let F=N+(f?y()*.12:0),V=s+(f?(y()-.5)*.12:0);e.beam(M(k,.215-.022*R,F,V,c),L=>[D(Ze(F,V,L)),.045],S(F,V,c))}o.detail=0,o.color=Ui;let B=Go(8,c*2);o.grid(1,B,(R,k)=>{let D=Ze(r+Gt.from,s+Gt.past,k/B);return{p:m(R?Ze(p(D),x(D),Gt.over):p(D),D,0),u:R,v:k/B}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([g.clone().multiplyScalar(1.72).setZ(w),g.clone().multiplyScalar(1.8).setZ(w)],[.465,.37],C))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([ke(0,0,-.55),ke(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,f?12:6),t){t.detail=.25,t.color=Wa,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let b=0;b<4;b++){let E=b*nt/2+.6;t.pole([Qe(E)*.02,yt(E)*.02,.49],[Qe(E+.5)*.17,yt(E+.5)*.17,.49],.04,.03,5)}}}var ua=Math.PI/180,Cn={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Rn=[.195,.135,.107],Ki=[.115,.078,.055],ji=[.2,.12,.085],$i=[.76,.4,.12],En=[.15,.75,1],Dn=[1,.2,.05],Yi=[.74,.7,.62],Xi=.13;async function Zi(e){let{THREE:t,scene:o,CONFIG:s,params:a,uniforms:c}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,n=[],h=Ji(e),l=s.CAMERA.position,d=hn({rnd:e.rng("windmill-sailcloth")}),f=new t.DataTexture(d.data,d.width,d.height,t.RGBAFormat);f.wrapS=f.wrapT=t.ClampToEdgeWrapping,f.magFilter=t.LinearFilter,f.minFilter=t.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),f.needsUpdate=!0;let y={value:new t.Vector3(...Yi)},v={value:.3},p={value:.5};for(let w of s.MILLS){let m=s.millFrame(w),z=e.rng(`windmill-${w.id}`),M=Cn[w.id]??Cn.mill3,S=w.detail==="hero",g=w.detail==="mid",C=pn(w,M.k,M.cap),P={value:1},N={value:new t.Vector2},B={},R={value:new t.Vector3(0,0,w.radius)},k={value:new t.Vector3(w.x,w.ground,w.z)},D={value:new t.Vector4(C.apothem(2.2)*1.04,C.apothem(C.top)*1.04,C.top,3.4*C.capH)},A={body:En.map(le=>le*(M.air??0)),cap:En.map((le,Ce)=>.2*le*(M.air??0)+.3*Dn[Ce]*(M.bleed??0)),yard:[0,0,0],sails:Dn.map(le=>le*(M.bleed??0))},F=(le,Ce)=>{var Ue;return B[Ue=`${le}-${Ce}`]??(B[Ue]=o0(e,le,Ce,Ce==="sail"?{map:f}:S?h[Ce]:null,{uDetail:P,uHaze:N,uSag:R,uAir:{value:new t.Vector3(...A[le])},uSailColor:y,uSailLight:v,uSailBright:p,uMill:k,uMillShape:D}))},V={body:{},yard:{},cap:{},sails:{}},L=(le,Ce)=>{var I;let Ue=S||Ce==="sail"?Ce:"plain";return(I=V[le])[Ue]??(I[Ue]=new ca(z))},_=(le,Ce,Ue,I)=>{let Z=L(le,Ce);return Z.detail=0,Z.shade=null,Z.tile=I??1.5,Z.color=Ue,Z},G=new t.Vector3(l[0]-w.x,0,l[2]-w.z).normalize(),O=new t.Vector3(G.z,0,-G.x),U=S?-.18:0,K=S?-.2:0,X=[O.x*U,O.z*U],re=[O.x*K,O.z*K],ie=S?{cols:14,rows:44,relief:1}:g?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};vn(_("body","thatch",Rn,2),C,i,{...ie,off:X,tip:re}),wn(_("body","brick",ji,2),C,{off:X,cols:S?4:2}),yn(_("body","paint",$i),C,{off:[X[0]+re[0],X[1]+re[1]],front:(w.yawDeg-M.turn)*ua});let te={n:G,r:O},Me=(le,Ce)=>e.groundHeight(w.x+le,w.z+Ce)-w.ground;if(S){let le=L("body","paint"),Ce=L("body","wood_weathered");xn(le,L("body","wood_tarred"),Ce,C,X,te),bn(le,Ce,C,te,Me)}else kn(_("yard","wood_weathered"),te,Me,M.clutter);let Ie=S?{slices:44,across:44,relief:1}:g?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},me=U+K;Mn(_("cap","thatch",S?Ki:Rn,2),L("cap","wood_tarred"),L("cap","paint"),C,i,{...Ie,dx:me,hero:S}),Sn(L("cap","wood_weathered"),L("cap","wood_tarred"),C,{dx:U,layout:M.tail,hero:S,sides:S?8:g?6:4,fat:S?1.15:g?1:1.15}),(S||g)&&Tn(L("cap","paint"),C,me),zn(L("sails","wood_weathered"),S||g?L("sails","paint"):null,L("sails","sail"),w.radius,{segs:S?10:g?5:3,...M.sail,hero:S,rnd:z});let Te=new t.Group;Te.name=w.id;let ze=new t.Group;ze.rotation.y=M.turn*ua;let Pe=new t.Group,qe=new t.Group;qe.position.set(0,w.hub,s.MILL_HUB_OFFSET),qe.rotation.x=-m.tilt;let Le=new t.Group;qe.add(Le),Pe.add(qe),Te.add(ze,Pe),r.add(Te);let We=0,be=0;for(let[le,Ce]of[["body",ze],["yard",Te],["cap",Pe],["sails",Le]])for(let Ue in V[le]){let I=V[le][Ue];if(!I.pos.length)continue;S&&h[Ue]&&(I.col=I.col.map((q,ne)=>q/Qi[Ue][ne%3]));let Z=new t.Mesh(I.geometry(),F(le,Ue));Z.name=`${w.id}-${le}-${Ue}`,Ce.add(Z),We+=I.triangles,be++}n.push({m:w,f:m,root:Te,cap:Pe,sails:Le,mats:B,uDetail:P,uHaze:N,uSag:R,uMill:k,uMillShape:D,haze:M.haze,triangles:We,calls:be,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let x=!1,b=()=>{let w=a.get("mills.select");return w==="All"?n:[n[Number(w.slice(5))-1]]},E=(w,m)=>z=>{if(!x)for(let M of b())M.set[w]=z,m?.(M,z)},T=(w,m,z,M,S)=>a.define({id:`mills.${w}`,tab:"Windmills",label:m,...M,onChange:E(z,S)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...n.map((w,m)=>`Mill ${m+1}`)],onChange(){let w=b()[0].set;x=!0;for(let[m,z]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${m}`)&&a.set(`mills.${m}`,w[z]);x=!1}}),T("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),T("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),T("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),T("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(w,m)=>{for(let z in w.mats)w.mats[z].color.setScalar(m*An)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:w=>p.value=w}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:w=>v.value=w}),T("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(w,m)=>{w.uDetail.value=m;for(let z in w.mats)w.mats[z].normalMap&&w.mats[z].normalScale.setScalar(m)}),{group:r,solids:()=>n.map(w=>{let m=w.uMillShape.value,z=w.sails.matrixWorld.elements;return{foot:w.root.position.toArray(),base:m.x,neck:m.y,top:m.z,cap:m.w,hub:[z[12],z[13],z[14]],axis:[z[8],z[9],z[10]],sails:w.m.radius}}),rotors:n.map(w=>w.sails),stats:n.map(({m:w,triangles:m,calls:z})=>({id:w.id,triangles:m,calls:z})),update(w,m){let z=c.uWindSpeed.value/s.WIND.speed,M=c.uGroundScale.value;for(let S of n){let g=c.uHaze.value.x,C=s.ATMOSPHERE.hazeDensity;S.uHaze.value.set(Math.min(g,C)*S.haze+Math.max(0,g-C),c.uHaze.value.y);let P=S.m.rpm*2*Math.PI/60*S.set.speed*z;S.spin=e.isShot?P*m:(S.spin+P*w)%(2*Math.PI),S.sails.rotation.z=(S.m.bladeDeg+S.set.angle)*ua+S.spin;let N=4*Xi/S.m.radius**2;S.uSag.value.x=-Math.sin(S.sails.rotation.z)*N,S.uSag.value.y=-Math.cos(S.sails.rotation.z)*N,S.cap.rotation.y=S.f.yaw+S.set.turn*ua,S.root.position.set(S.m.x,S.m.ground*M,S.m.z),S.uMill.value.copy(S.root.position)}},dispose(){o.remove(r),r.traverse(w=>w.geometry?.dispose());for(let w of n)for(let m in w.mats)w.mats[m].dispose();for(let w in h)for(let m of Object.values(h[w]))m.dispose();f.dispose()}}}var ha=["thatch","brick","wood_tarred","wood_weathered"],Qi={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function Ji(e){let t={};for(let o of ha)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var e0=`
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
}`,t0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,An=.5;function o0(e,t,o,s,a){let c={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:s&&!r?1:c,metalness:0,...s??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(An),i.name=`mill-${o}`;let n=o==="brick",h=(o==="thatch"||o==="plain"||n)&&t!=="sails";return i.onBeforeCompile=l=>{Object.assign(l.uniforms,a),e.addSharedUniforms(l),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${n?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),d.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(d.push(t0),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?e0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${d.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${h}-${n}-${o.startsWith("wood")}-${r}`,i}var os={};ao(os,{create:()=>h0});var xo=Zt(It()),J=(e=0,t=0,o=0)=>new xo.Vector3(e,t,o),Fn=J(0,1,0),zt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,s,a,c=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(s.x,s.y,s.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),c,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let n=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,n);let h=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-h:h),this.pos.length/3-1}tri(t,o,s){this.index.push(t,o,s)}tube(t,o,s){let a=[],c=J();for(let r=0;r<t.length;r++){c.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(c.y)>.95?J(1,0,0):J().crossVectors(c,Fn).normalize(),n=J().crossVectors(c,i).normalize();i.crossVectors(n,c);let h=[];for(let l=0;l<3;l++){let d=l/3*Math.PI*2,f=J().addScaledVector(i,Math.cos(d)).addScaledVector(n,Math.sin(d));h.push(this.vert(t[r],f.clone().multiplyScalar(o[r]),f,{...s,ref:Math.max(o[0],1e-4)}))}a.push(h)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let n=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][n]),this.tri(a[r][n],a[r+1][i],a[r+1][n])}}strip(t,o,s){let a=null;for(let c=0;c<t.length;c++){let r={...s,ref:-(s.refWidth??Math.max(o[0],1e-4))},i=s.fray?c/(t.length-1):0,n=[this.vert(t[c],J(-o[c],0,0),J(0,0,1),r,void 0,-1,i),this.vert(t[c],J(o[c],0,0),J(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],n[0]),this.tri(n[0],a[1],n[1])),a=n}}dome(t,o,s,a,c,r){let i=[];for(let n=0;n<=s;n++){let h=r.low+(Math.PI/2-r.low)*n/s,l=[],d=n===s?1:o;for(let f=0;f<d;f++){let y=(f+n*.5)/o*Math.PI*2,[v,p]=a(y,h),x=J(t.x+Math.cos(y)*Math.cos(h)*v,t.y+Math.sin(h)*p,t.z+Math.sin(y)*Math.cos(h)*v),b=J(Math.cos(y)*Math.cos(h)/v,Math.max(0,Math.sin(h))/p,Math.sin(y)*Math.cos(h)/v).normalize();l.push(this.vert(x,J(),b,{...r,ref:1,color:c(x)},void 0,r.soft?1-n/s:0))}i.push(l)}for(let n=0;n<s;n++)for(let h=0;h<o;h++){let l=(h+1)%o,d=i[n+1];this.tri(i[n][h],d[h%d.length],i[n][l]),d.length>1&&this.tri(i[n][l],d[h],d[l])}}blade(t,o,s,a,c=a0){let r=t.length,i=null,n=J(),h=l=>a.fade?l<1-a.fade?qa*l/(1-a.fade):qa+(1-qa)*(l-1+a.fade)/a.fade:0;for(let l=0;l<r;l++){let d=l/(r-1);n.copy(t[Math.min(l+1,r-1)]).sub(t[Math.max(l-1,0)]).normalize();let f=J().copy(s).addScaledVector(n,-s.dot(n)).normalize(),y=a.normal||J().crossVectors(f,n).normalize(),v=(a.flutter||0)*d*d,p={...a,ref:o};if(l===r-1){let x=this.vert(t[l],J(),y,p,v,0,1);this.tri(i[0],i[1],x)}else{let x=o*c(d),b=[this.vert(t[l],f.clone().multiplyScalar(-x),y,p,v,-1,h(d)),this.vert(t[l],f.clone().multiplyScalar(x),y,p,v,1,h(d))];i&&(this.tri(i[0],i[1],b[0]),this.tri(b[0],i[1],b[1])),i=b}}}leaf(t,o,s,a,c,r){let i=J().copy(t).addScaledVector(o,a*.42),n=J().copy(t).addScaledVector(o,a);n.y-=a*.12;let h=J().copy(s).addScaledVector(o,-s.dot(o)).normalize(),l=r.normal||J().crossVectors(h,o).normalize(),d={...r,ref:c},f=this.vert(t,J(),l,d,0),y=this.vert(i,h.clone().multiplyScalar(c),l,d,(r.flutter||0)*.5),v=this.vert(i,h.clone().multiplyScalar(-c),l,d,(r.flutter||0)*.5),p=this.vert(n,J(),l,d,r.flutter||0);this.tri(f,y,v),this.tri(v,y,p)}build(){let t=new xo.BufferGeometry,o=(s,a,c)=>t.setAttribute(s,new xo.Float32BufferAttribute(a,c));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},qa=.76;function a0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Je=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ge=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ua=[.27,.185,.128],yo=[.235,.175,.13],Kt=[.175,.1,.066],da=[.225,.15,.1],Ho=[.21,.125,.085],s0=[.08,.155,.032],Ka=[.105,.165,.04],ja=[.2,.145,.062],Bo=[.08,.118,.03],no=[.2,.15,.056],Ht=[.27,.155,.078],$a=[.125,.16,.06],Ya=[.3,.135,.055];var n0=[.085,.066,.046],Ln=[.056,.08,.024],ro=[.09,.158,.033],Pn=[.2,.15,.04],Lt=e=>Math.min(1,Math.max(0,e)),Io=.55;function Xa(e,t,o,s,a,c,r=0,i=1){let n=t()*Math.PI*2,h=t(),l=(h<.6?t.range(0,.18):h<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);h>=.85&&(a*=t.range(.5,.75));let d=a*i*(h<.6?t.range(.05,.08):h<.85?t.range(.07,.1):t.range(.035,.06)),f=h<.6?[.35,.9,1,.3]:[.35,1,.85,.35],y=f.map((v,p)=>{let x=p/(f.length-1);return o.clone().addScaledVector(s,a*x*(1-.3*l*x)).add(J(Math.cos(n)*a*l*.6*x*x,-a*l*.55*x*x,Math.sin(n)*a*l*.6*x*x))});e.strip(y,f.map(v=>d*v),{...c,soft:.8,fray:i===1,refWidth:d})}function _n(e,t,o,s,a,c){let r=t()*Math.PI*2,i=t.range(.3,1.9),n=t.range(.4,2.2),h=[0,.5,1].map(l=>J(o.x+Math.cos(r)*s*(.62*l+.1*l*l),o.y+s*.55*(i*l-n*l*l),o.z+Math.sin(r)*s*(.62*l+.1*l*l)));e.blade(h,a,J(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...c,soft:Io})}function r0(e,t,{x:o=0,z:s=0,H:a=1.8,detail:c=0,plume:r=!0,broken:i=0,leafy:n=1,plumeSize:h=1,open:l,radius:d=[.0032,.0085],glow:f=1,droop:y=0,blur:v=0,tone:p=null,foot:x=null,upright:b=!1,plumeWide:E=1,plumeGlow:T=f}){let w=t(),m=b?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),z=t.range(-Math.PI,Math.PI),M=Math.pow(t(),4)*.2,S=z+t.gauss()*.9,g=p?Ge(p,Kt,t()*(x?.2:.5)):Ge(Ge(Ua,yo,t()),Kt,Math.pow(t(),1.5)*.9),C=Je(g,t.range(.68,1.12)),P=x&&Je(x,t.range(.7,1.15)),N=x?_=>Ge(P,C,Lt((_.y/a-.45)/.5)):C,B=_=>J(o+a*(m*_*Math.cos(z)+M*_*_*Math.cos(S)),a*_*(1-.5*(m+M)**2),s+a*(m*_*Math.sin(z)+M*_*_*Math.sin(S))),R=[4,3,2][c],k=[J(o,-.35,s)];for(let _=1;_<=R;_++)k.push(B(_/R));let D=t.range(...d),A=k[k.length-1].clone(),F=B(1).sub(B(.92)).normalize();if(i){let _=B(i),G=t.range(-Math.PI,Math.PI),O=t.range(-.9,.35),U=J(Math.cos(G),O,Math.sin(G)).normalize(),K=a*(1-i)*.95;k.length=0,k.push(J(o,-.35,s),B(i*.5),_,_.clone().addScaledVector(U,K*.55),_.clone().addScaledVector(U,K).add(J(0,-K*.1,0))),A=k[k.length-1].clone(),F=U}let V=k.map((_,G)=>D*(1-.25*(G/(k.length-1))));e.strip(k,V,{color:N,thin:.45*f,phase:w,open:l,soft:Io,blur:v});let L=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][c]*n);for(let _=0;_<L;_++){let G=.25+.68*(_+t())/Math.max(1,L);if(i&&G>i)break;_n(e,t,B(G),t.range(.18,.45)*(1.1-.35*G),D*t.range(.9,1.6),{color:Je(Ge(Ua,g,p?.9:.6),t.range(.65,1.1)),thin:.8*f,flutter:1,phase:w,open:l,blur:v})}r&&Xa(e,t,A,F,t.range(.09,.22)*(a/1.8)*h,{color:Je(Ge(Ho,g,t.range(.2,.7)),t.range(.7,1)),thin:.5*T,flutter:.5,phase:w,open:l,blur:v},y,E)}var No=.18;function Za(e,{stems:t,spread:o,detail:s,H:a=1.8,plumeChance:c=.8,brokenChance:r=.06,leafy:i=1,plumeSize:n=1,vary:h=.16,open:l,radius:d,glow:f,droop:y,blur:v,tone:p,foot:x,upright:b,plumeWide:E,plumeGlow:T}){let w=new zt(No,a);for(let m=0;m<t;m++){let z=e()*Math.PI*2,M=t===1?0:Math.sqrt(e())*o,S=a*(1+e.gauss()*h*.7-(e()<.2?e()*.25:0)),g=e()<r?e.range(.4,.82):0;r0(w,e,{x:Math.cos(z)*M,z:Math.sin(z)*M,H:Math.max(a*.45,Math.min(a*1.3,S)),detail:s,plume:e()<c,broken:g,leafy:i,plumeSize:n,open:l,radius:d,glow:f,droop:y,blur:v,tone:p,foot:x,upright:b,plumeWide:E,plumeGlow:T})}return w.build()}function Vo(e,{reeds:t,spread:o,H:s=1.8,vary:a=.25,fan:c=.14,plumeChance:r=.8,plumeSize:i=1,leafy:n=1,tone:h=da,glow:l=.7,uneven:d=1,radius:f=[.004,.0075],fill:y=3,blur:v=0}){let p=new zt(No,s),x=Ge(h,Ho,.5);for(let b=0;b<y;b++){let E=e()*Math.PI*2,T=Math.sqrt(e())*o,w=s*e.range(.6,1),m=e()*Math.PI*2,z=e.gauss()*c*1.5,M=Je(Ge(x,yo,e()*.3),.9+d*e.range(-.15,.15)),S=Je(Ge(M,Kt,.6),.6),g=[0,.5,1].map(C=>J(Math.cos(E)*T+Math.cos(m)*z*w*C,C?w*C:-.35,Math.sin(E)*T+Math.sin(m)*z*w*C));p.blade(g,e.range(.03,.055),J(Math.cos(m+1.57),0,Math.sin(m+1.57)),{color:C=>Ge(S,M,Lt(C.y/w)),thin:C=>.1+.5*l*Lt(C.y/w)**2,flutter:.3,phase:e(),normal:J(Math.cos(E)*.5,.7,Math.sin(E)*.5).normalize(),soft:.8},()=>1)}for(let b=0;b<t;b++){let E=e()*Math.PI*2,T=Math.sqrt(e())*o,w=Math.cos(E)*T,m=Math.sin(E)*T,z=s*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),M=Math.abs(e.gauss())*c+(e()<.12?e.range(1,3)*c:0),S=e()*Math.PI*2,g=Math.pow(e(),3)*e.range(-.6,1.2)*c,C=S+e.gauss()*1.2,P=F=>J(w+z*(M*F*Math.cos(S)+g*F*F*Math.cos(C)),z*F*(1-.4*F*(M+Math.abs(g))**2),m+z*(M*F*Math.sin(S)+g*F*F*Math.sin(C))),N=Je(Ge(h,e()<.25?Kt:yo,e()*(.3+.8*d)),1+d*e.range(-.2,.2)),B=Je(Ge(N,Kt,.6),.55),R=F=>Ge(B,N,Lt(F.y/z)),k=e(),D=e.range(...f);p.strip([J(w,-.35,m),P(.5),P(1)],[D,D*.85,D*.6],{color:R,thin:F=>.1+.4*l*Lt(F.y/z)**2,phase:k,soft:Io,blur:v});let A=Math.round(e.range(0,2.4)*n);for(let F=0;F<A;F++)_n(p,e,P(e.range(.4,.92)),e.range(.2,.45),D*e.range(1.1,2),{color:Je(N,e.range(.7,1.05)),thin:.8*l,flutter:1,phase:k,blur:v});e()<r&&Xa(p,e,P(1),P(1).sub(P(.85)).normalize(),e.range(.1,.22)*i,{color:Je(Ge(Ho,N,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*l,flutter:.6,phase:k,blur:v})}return p.build()}function bo(e,{strands:t,spread:o,width:s,H:a=1.8,segs:c=3,vary:r=.2,fan:i=.13,tone:n=da,glow:h=.7,uneven:l=1,foot:d=.8,tips:f=0,blur:y=0}){let v=new zt(No,a),p=x=>x<.55?.65+x*.65:1-(x-.55)*1.5;for(let x=0;x<t;x++){let b=e()*Math.PI*2,E=Math.sqrt(e())*o,T=Math.cos(b)*E,w=Math.sin(b)*E,m=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),z=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),M=e()*Math.PI*2,S=F=>J(T+Math.cos(M)*z*m*F*(.5+.5*F),m*F,w+Math.sin(M)*z*m*F*(.5+.5*F)),g=[J(T,-.35,w)];for(let F=1;F<=c;F++)g.push(S(F/c));let C=Je(Ge(n,e()<.25?Kt:yo,e()*.7),1+l*e.range(-.15,.2)),P=Je(Ge(C,Kt,.5),d),N=F=>Ge(P,C,Lt(F.y/m)),B=F=>.12+h*Math.max(0,F.y/m)**2,R=e(),k=e()*Math.PI,D=J(Math.cos(k),0,Math.sin(k)),A=J(T/o,.7,w/o).normalize();v.blade(g,s*e.range(.45,1.3),D,{color:N,thin:B,flutter:.3,phase:R,normal:A,soft:.7,blur:y},p)}for(let x=0;x<f;x++){let b=e()*Math.PI*2,E=Math.sqrt(e())*o,T=a*e.range(.1,.2),w=J(Math.cos(b)*E,a*e.range(.78,1.04)-T*.4,Math.sin(b)*E);Xa(v,e,w,J(e.gauss()*.12,1,e.gauss()*.12).normalize(),T,{color:Je(Ge(n,Ho,.6),e.range(.75,1)),thin:.5*h,flutter:.5,phase:e(),blur:Math.max(y,.15)},.2)}return v.build()}function Gn(e,{strands:t,spread:o,width:s,H:a=1.8,fan:c=.2,tone:r=da,glow:i=.3,foot:n=.65,fade:h=.45}){let l=new zt(No,a),d=Ge(r,Ge(Kt,yo,.75),.35),f=Je(Ge(d,Kt,.5),n),y=J(0,.8,.6);for(let v=0;v<t;v++){let p=e()*Math.PI*2,x=Math.sqrt(e())*o,b=Math.cos(p)*x,E=Math.sin(p)*x,T=a*e.range(.5,1.1),w=e.gauss()*c,m=C=>J(b+w*T*C,T*C,E),z=e.range(.88,1.12),M=C=>Je(Ge(f,d,Lt(C.y/a)),z),S=C=>.12+i*Lt(C.y/a)**2,g=e.gauss()*.35;l.blade([J(b,-.35,E),m(.4),m(.8),m(1)],s*e.range(.6,1.4),J(Math.cos(g),0,Math.sin(g)),{color:M,thin:S,flutter:.3,phase:e(),normal:y,blur:.3,fade:h},()=>1)}return l.build()}function Qa(e,{tufts:t,spread:o,H:s=1.8,from:a=.45,glow:c=.75,size:r=1}){let i=new zt(No,s);for(let n=0;n<t;n++){let h=e()*Math.PI*2,l=Math.sqrt(e())*o,d=J(Math.cos(h)*l,s*(a+(1.02-a)*Math.sqrt(e())),Math.sin(h)*l),f=e.range(.09,.2)*r,y=f*e.range(.22,.38),v=e()*Math.PI*2,p=e.range(.25,1.3),x=J(Math.cos(v)*Math.sin(p),Math.cos(p),Math.sin(v)*Math.sin(p)),b=[0,.5,1].map(T=>d.clone().addScaledVector(x,f*T).add(J(0,-f*.25*p*T*T,0))),E=Je(Ge(Ho,e()<.5?da:yo,e.range(.1,.8)),e.range(.5,1.3));i.strip(b,[y*.6,y,y*.45],{color:E,thin:.5*c,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:y})}return i.build()}function Wo(e,{blades:t,spread:o,H:s,halfWidth:a,segs:c=2,flex:r=.05,dry:i=.15,arch:n=.6,glow:h=.45,blur:l=0}){let d=new zt(r,s);for(let f=0;f<t;f++){let y=e()*Math.PI*2,v=Math.sqrt(e())*o,p=y+e.gauss()*.7,x=s*e.range(.45,1.05),b=x*n*e.range(.15,1.1),E=[];for(let m=0;m<=c;m++){let z=m/c;E.push(J(Math.cos(y)*v+Math.cos(p)*b*z*z,x*(z*1.12-.12*z*z-b/x*.22*z*z)-(m===0?.06:0),Math.sin(y)*v+Math.sin(p)*b*z*z))}let T=e()<i?Ge(ja,Ka,e()*.7):Ge(s0,Ka,e()*.7),w=J(-Math.sin(p),e.range(-.3,.3),Math.cos(p)).applyAxisAngle(Fn,e.gauss()*.6);d.blade(E,a*e.range(.7,1.25),w,{color:Je(T,e.range(.75,1.2)),thin:h,flutter:.35,phase:e()*.35,soft:Io,blur:l})}return d.build()}function Ja(e,{R:t,blades:o,bladeLength:s,halfWidth:a,H:c=.07,comb:r=.6,tall:i=.1,sides:n=6,flex:h=.09,tipGlow:l=1,floor:d=1,dry:f=0,blur:y=0,rim:v=0,green:p=1}){let x=new zt(h,c+s),b=[ro[0]*.85,ro[1]*.85*p,ro[2]*.85],E=Je(b,d),T=[e()*6.283,e()*6.283],w=m=>[t*(1+.16*Math.sin(2*m+T[0])+.1*Math.sin(3*m+T[1])),c];x.dome(J(),n,1,w,()=>E,{low:-.5,thin:0,phase:0,open:-1,soft:v});for(let m=0;m<o;m++){let z=e()*Math.PI*2,M=Math.sqrt(e())*t,S=J(Math.cos(z)*M,c*.5*(1-(M/t)**2),Math.sin(z)*M),g=e()<i,C=s*(g?e.range(1.2,1.9):e.range(.5,1.15)),P=e.gauss()*1.2,N=g?e.range(.1,.4):r*e.range(.5,1.3),B=[0,.5,1].map(D=>J(S.x+Math.cos(P)*C*N*D,S.y+C*(D-.45*N*D*D),S.z+Math.sin(P)*C*N*D)),R=e()<f?Je(Ge(ja,ro,e.range(.4,.75)),.85):Je(b,e.range(.7,1.3)*(g?1.06:1)),k=Ge(R,Pn,e.range(.2,.6)*l);x.blade(B,a*e.range(.7,1.3),J(-Math.sin(P),e.range(-.3,.3),Math.cos(P)),{color:D=>Ge(R,k,Lt((D.y-S.y)/(C*.8))**2),thin:g?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:y})}return x.build()}function Bn(e,{R:t,H:o,blades:s,bladeLength:a,halfWidth:c,sides:r=6,dry:i=.08,flex:n=.12}){let h=o+a*.7,l=new zt(n,h),d=v=>-(.3+.7*Lt(v.y/h)),f=[e()*6.283,e()*6.283],y=v=>[t*(1+.22*Math.sin(2*v+f[0])+.14*Math.sin(3*v+f[1])),o];l.dome(J(),r,2,y,()=>Je(ro,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:d,soft:.8});for(let v=0;v<s;v++){let p=e()*Math.PI*2,x=Math.sqrt(e()),b=J(Math.cos(p)*x*t*.9,o*.7*(1-x*x),Math.sin(p)*x*t*.9),E=p+e.gauss()*.9,T=a*e.range(.4,1.25),w=.25+.75*x*e(),m=[0,.5,1].map(S=>J(b.x+Math.cos(E)*T*w*S,b.y+T*(S-.5*w*S*S),b.z+Math.sin(E)*T*w*S)),z=Je(e()<i?Je(Ge(ja,ro,e.range(.3,.7)),.8):Ge(ro,Ka,e()*.3),e.range(.6,1.3)),M=Ge(z,Pn,e.range(.2,.6));l.blade(m,c*e.range(.7,1.4),J(-Math.sin(E),e.range(-.3,.3),Math.cos(E)),{color:S=>Ge(z,M,Lt((S.y-b.y)/(T*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:d,soft:.5})}return l.build()}var i0={scrub:{core:Bo,blade:[Bo,Ge(Bo,no,.6)],dry:Ge(no,Ht,.5)},murky:{core:Ge(Bo,Ht,.3),blade:[Ge(Bo,Ht,.25),Ge(no,Ht,.45)],dry:Ge(no,Ht,.6)},withered:{core:Je(Ht,.55),blade:[Ge(no,Ht,.6),Ht],dry:Ua}},l0=.35;function Oo(e,{R:t,H:o,blades:s,sides:a,rings:c,halfWidth:r,segs:i,bladeLength:n,dry:h=.06,flex:l=.05,upright:d=0,tones:f="scrub",glow:y=.5}){let v=i0[f],p=new zt(l,o+n*(.6+.4*d)),x=[e()*6.283,e()*6.283],b=T=>[t*(1+.16*Math.sin(2*T+x[0])+.1*Math.sin(3*T+x[1])),o];p.dome(J(),a,c,b,T=>Je(v.core,(.5+.3*Math.max(0,T.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let E=.75*(1-.7*d);for(let T=0;T<s;T++){let w=e()*Math.PI*2,m=Math.asin(Math.pow(e(),.8)),z=J(Math.cos(w)*Math.cos(m),Math.sin(m)+l0,Math.sin(w)*Math.cos(m)).normalize(),M=J(Math.cos(w)*Math.cos(m)*t*.9,Math.sin(m)*o*.8,Math.sin(w)*Math.cos(m)*t*.9),S=w+e.gauss()*.8,g=n*e.range(.45,1.2),C=e.range(.35,.95)+.5*d,P=[];for(let B=0;B<=i;B++){let R=B/i;P.push(J(M.x+Math.cos(S)*g*E*R,M.y+g*(C*R-.55*(1-.7*d)*R*R),M.z+Math.sin(S)*g*E*R))}let N=e()<h?Ge(v.dry,v.blade[1],e()*.6):Ge(v.blade[0],v.blade[1],e());p.blade(P,r*e.range(.7,1.3),J(-Math.sin(S),e.range(-.3,.3),Math.cos(S)),{color:Je(N,e.range(.92,1.08)),thin:B=>.2+y*Math.max(0,B.y/p.height),flutter:.35,phase:e()*.3,normal:z,soft:Io})}return p.build()}function Hn(e,{H:t,R:o,body:s,stems:a,leaves:c,whips:r,leafSize:i=.12,detail:n=0,tree:h=!1,brown:l=0}){let d=new zt(.08,t),f=[],y=(k,D,A,F)=>f.push({p:k,d:D,size:A,young:F}),v=k=>{let D=Math.min(1,Math.hypot(k.x,k.z)/o),A=Math.min(1,Math.max(0,k.y/(t*s)));return Math.min(1,.6+.3*A*A+.1*D+(k.y>t*s?.35:0))},p=[];for(let k=0;k<7;k++)p.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let x=k=>{let D=0,A=0,F=0;for(let[V,L,_]of p){let G=Math.exp(5*(Math.cos(k-V)-1));D+=L*G,A+=_*G,F+=G}return[D/F,A/F]},b=[0,1,2,3].map(()=>e()*6.283),E=k=>.5+.28*Math.sin(k.x*4.4/o+b[0])*Math.sin(k.y*6/t+b[1])+.22*Math.sin(k.z*7/o+b[2]+k.y*1.9);function T(k,D,A,F,V,L,_=.13){let G=V===0?5:V===1?3:2,O=[k.clone()],U=D.clone(),K=k.clone();for(let ie=0;ie<G;ie++)U.add(J(e.gauss()*_,L*e.range(.4,1.2),e.gauss()*_)).normalize(),K.addScaledVector(U,A/G),O.push(K.clone());let X=O.map((ie,te)=>F*(1-.72*(te/G))),re={color:Je(n0,e.range(.8,1.2)),thin:0,phase:.1,open:v};return V===0&&n===0?d.tube(O,X,re):d.strip(O,X,re),O}let w=(k,D)=>{let A=Math.min(.9999,D)*(k.length-1),F=Math.floor(A);return k[F].clone().lerp(k[F+1],A-F)},m=(k,D)=>{let A=Math.min(k.length-2,Math.floor(D*(k.length-1)));return k[A+1].clone().sub(k[A]).normalize()},z=(k,D,A,F,V)=>{for(let L=0;L<D;L++){let _=A+(1-A)*e(),G=m(k,_).multiplyScalar(.6).add(J(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();y(w(k,_),G,F*e.range(.65,1.3),V)}},M=[];if(h){let k=T(J(0,-.2,0),J(.05,1,.03),t*.8,.075,0,.1);for(let D=0;D<a;D++){let A=.22+.76*((D+e()*.6)/a),F=D*2.4+e.gauss()*.3,V=(.5+.55*Math.sin(Math.PI*Math.min(1,A*1.05)))*(1+.4*Math.cos(F-2.6));M.push(T(w(k,A),J(Math.cos(F),.75,Math.sin(F)).normalize(),o*V*e.range(.85,1.2),.024,1,.13))}}else for(let k=0;k<a;k++){let D=k/a*6.283+e.gauss()*.4,A=e.range(.15,.85),[F,V]=x(D),L=J(Math.cos(D)*Math.sin(A),Math.cos(A),Math.sin(D)*Math.sin(A)),_=Math.min(t*s*V/Math.max(.35,Math.cos(A)),o*F/Math.max(.2,Math.sin(A)))*e.range(.85,1.05);M.push(T(J(Math.cos(D)*.2,-.2,Math.sin(D)*.2),L,_,e.range(.018,.034),0,.05))}let S=[];for(let k of M){let D=h?5:n===0?6:3;for(let A=0;A<D;A++){let F=.3+.7*((A+e())/D),V=e()*6.283,L=m(k,F).add(J(Math.cos(V),.35,Math.sin(V)).multiplyScalar(.8)).normalize(),_=T(w(k,F),L,(h?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);S.push(_)}}let g=[];for(let k=0;k<r;k++){let D=e()*6.283,[A,F]=x(D),V=Math.sqrt(e()),L=J(Math.cos(D)*V*o*A*.9,t*s*F*Math.sqrt(1-.8*V*V)*.8,Math.sin(D)*V*o*A*.9),_=(t-L.y)*(1-.45*V*V)*(.35+.65*F)*(.15+.85*Math.pow(e(),1.5)),G=.15+.45*V,O=T(L,J(Math.cos(D)*G+e.gauss()*.22,1,Math.sin(D)*G+e.gauss()*.22).normalize(),Math.max(.3,_),.007,1,.05,.3);g.push(O);let U=e.int(1,3);for(let K=0;K<U;K++){let X=T(w(O,e.range(.2,.8)),J(e.gauss()*.8,.8,e.gauss()*.8).normalize(),_*e.range(.22,.5),.004,2,.12,.3);g.push(X),e()<.5&&g.push(T(w(X,e.range(.3,.8)),J(e.gauss()*.8,.7,e.gauss()*.8).normalize(),_*e.range(.1,.25),.003,2,.12,.3))}}let C=Math.round(c*(h?0:n===0?.5:.2)),P=Math.round(c*(h?.4:.1));for(let k=0;k<P/5;k++)z(e.pick(S),5,h?.4:.25,i,!1);if(g.length)for(let k=0;k<C;k++){let D=w(e.pick(g),Math.min(.99,.2+.8*Math.sqrt(e())));y(D.add(J(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),J(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(h)for(let k=0;k<c*.6;k++){let D=J(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));y(J(D.x*o*.95,t*.64+D.y*t*.34,D.z*o*.95),J(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let N=h?J(0,t*.52,0):J(0,.1,0),B=c-f.length;for(let k=0;k<B&&!h;k++){let D=e()*6.283,[A,F]=x(D),V=Math.asin(Math.pow(e(),.8)),L=.78+.3*e()+.05*e.gauss(),_=t*s*F,G=J(N.x+Math.cos(D)*Math.cos(V)*o*A*L,N.y+Math.sin(V)*_*L,N.z+Math.sin(D)*Math.cos(V)*o*A*L);y(G,J(Math.cos(D)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(D)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!h){let k=D=>{let[A,F]=x(D),V=n===0?e.range(.76,.9):e.range(.62,.72);return[o*A*V,t*s*F*V]};d.dome(N,n===0?14:10,n===0?5:3,k,()=>Je(Ge(Ln,no,l*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:D=>v(D)*.85})}let R=d.index.length;for(let k=f.length-1;k>0;k--){let D=Math.floor(e()*(k+1));[f[k],f[D]]=[f[D],f[k]]}for(let k of f){let D=v(k.p),F=J((k.p.x-N.x)/o,(k.p.y-N.y)/(t*s*(h?.4:1)),(k.p.z-N.z)/o).normalize().add(J(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(h?.4:.2)).normalize(),V=E(k.p);d.leaf(k.p,k.d,J(e.gauss(),e.gauss(),e.gauss()),k.size,k.size*e.range(.26,.42),{normal:F,color:Je(Ge(Ln,no,h?.3+.3*V:Math.min(1,l+V*V*.22)),e.range(.93,1.07)*(.9+.2*V)),thin:h?.6:.04+.22*Math.min(1,Math.max(0,(k.p.y/t-s)*4)),flutter:.6,phase:e()*.5,open:D})}return{geometry:d.build(),branchIndexCount:R}}var es=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function In(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},s={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),c=r(!0);return{material:a,sprite:c,uniforms:o,clumpUniforms:s};function r(i){let n=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return n.name=i?"plant clumps":"plants",i&&(n.defines={...n.defines,KD_SPRITE:1}),n.onBeforeCompile=h=>{e.addSharedUniforms(h),Object.assign(h.uniforms,o),i&&Object.assign(h.uniforms,s);let l=(y,v,p)=>{if(!y.includes(v))throw new Error(`plant material: shader part not found: ${v}`);return y.replace(v,p)},d=h.vertexShader;d=l(d,"#include <common>",`#include <common>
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
}`),d=l(d,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),d=l(d,"#include <begin_vertex>",`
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
`),d=l(d,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),d=l(d,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),h.vertexShader=d;let f=h.fragmentShader;f=l(f,"#include <common>",`#include <common>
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
}`),f=l(f,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${es("vSoft")}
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
  vec3 nonPerturbedNormal = normal;`),f=l(f,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),f=l(f,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),h.fragmentShader=f},n.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",n}}var Ct=128;function ts(e,t,o,s=0){let a=t.attributes.position,c=t.attributes.aSide,r=t.index.array,i=a.count,n=new Int32Array(i);for(let p=0;p<i;p++)n[p]=p;let h=p=>{for(;n[p]!==p;)n[p]=n[n[p]],p=n[p];return p};for(let p=0;p<r.length;p+=3){let x=h(r[p]);n[h(r[p+1])]=x,n[h(r[p+2])]=x}let l=new Float32Array(c.array),d=new Float32Array(a.array),f=new Uint8Array(i);for(let p=0;p<i;p++)Math.abs(l[p*3])+Math.abs(l[p*3+1])+Math.abs(l[p*3+2])>1e-9&&(f[h(p)]=1);let y=new Uint8Array(i);for(let p=s;p<r.length;p++)y[r[p]]=1;for(let p=0;p<i;p++)if(y[p])if(f[h(p)])for(let x=0;x<3;x++)d[p*3+x]+=(o-1)*l[p*3+x],l[p*3+x]*=o;else s||(d[p*3]*=o,d[p*3+2]*=o);let v=zo(e,t);return v.setAttribute("position",new e.BufferAttribute(d,3)),v.setAttribute("aSide",new e.BufferAttribute(l,3)),v.computeBoundingSphere(),v.computeBoundingBox(),v}function Nn(e,t,o,s,a,c){let r=[],i=[Array.from(e)];for(;i.length;){let n=i.pop(),h=1/0,l=-1/0,d=1/0,f=-1/0;for(let x of n)h=Math.min(h,t[x]),l=Math.max(l,t[x]),d=Math.min(d,o[x]),f=Math.max(f,o[x]);let y=(d+f)/2,v=(l-h)/a(y),p=(f-d)/c(y);if(n.length>1&&(n.length>1.5*s(y)||v>1||p>1)){let x=v>=p?t:o;n.sort((E,T)=>x[E]-x[T]||E-T);let b=n.length>>1;i.push(n.slice(0,b),n.slice(b))}else r.push(n)}return r}function Vn(e,t,o,s){let{xs:a,ys:c,zs:r,sizes:i}=t,n=o.length,h=0,l=0,d=0,f=0,y=0;for(let A of o)h+=a[A]/n,l+=r[A]/n,d+=c[A]/n,f+=i[A*2]/n,y+=i[A*2+1]/n;let v=Math.hypot(h-e.x,l-e.z)||1,p=(h-e.x)/v,x=(l-e.z)/v,b=-x,E=p,T=1/0,w=-1/0,m=1/0,z=-1/0,M=0,S=0,g=0,C=0;for(let A of o){let F=(a[A]-h)*b+(r[A]-l)*E,V=(a[A]-e.x)*p+(r[A]-e.z)*x;T=Math.min(T,F),w=Math.max(w,F),m=Math.min(m,V),z=Math.max(z,V),M+=F*F,S+=F*(c[A]-d),g+=(V-v)*(V-v),C+=(V-v)*(c[A]-d)}let P=(A,F)=>Math.max(-F,Math.min(F,A)),N=P(S/(M+.3*n),.4),B=P(C/(g+.3*n),.4),R=d-B*(v-m),k=Math.atan2(e.y-R,m),D=(s.max.y-Math.min(0,s.min.y))*y;return{n,x:e.x+p*m,y:R,z:e.z+x*m,fx:p,fz:x,ax:b,az:E,front:m,spread:w-T,deep:z-m,sx:f,sy:y,pitch:k,lieAcross:N,rise:D+(z-m)*Math.max(0,Math.sin(k)+B)}}function Wn(e,t){let{THREE:o,renderer:s,groundHeight:a}=e,c=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},n=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${es("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),h=null,l=null,d=0,f=new o.Matrix4,y=new o.Color;function v(x){if(h&&x<=d)return!1;for(let E of[h,l])E&&E.dispose();d=Math.max(8,Math.ceil(x/8)*8);let b={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};h=new o.WebGLArrayRenderTarget(Ct,Ct,d,{...b,type:o.HalfFloatType}),l=new o.WebGLArrayRenderTarget(Ct,Ct,d,{...b,type:o.UnsignedByteType});for(let E of[h,l])E.texture.wrapS=o.RepeatWrapping,E.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=h.texture,t.tClumpB.value=l.texture,!0}function p(x,b,E,T,w,m,z,M){h.texture.generateMipmaps=l.texture.generateMipmaps=M;let{xs:S,ys:g,zs:C,matrices:P,data:N}=E,B=T.length,R=zo(o,b);R.setDrawRange(0,Math.min(b.index.count,z));let k=new o.InstancedMesh(R,n,B),D=new Float32Array(B*4),A=new Float32Array(B*3),F=0,V=w.pitch,L=[w.fx*Math.cos(V),-Math.sin(V),w.fz*Math.cos(V)],_=[w.fx*Math.sin(V),Math.cos(V),w.fz*Math.sin(V)],G=b.attributes.position.array,O=m*w.front,U=0,K=1/0,X=-1/0,re=0;T.forEach((me,Te)=>{f.fromArray(P,me*16),f.elements[12]=S[me]-w.x,f.elements[13]=g[me]-w.y,f.elements[14]=C[me]-w.z,k.setMatrixAt(Te,f),D.set(N.subarray(me*4,me*4+4),Te*4),F+=N[me*4+1]/B;let ze=a(S[me],C[me]),Pe=(a(S[me]+.4,C[me])-a(S[me]-.4,C[me]))/.8,qe=(a(S[me],C[me]+.4)-a(S[me],C[me]-.4))/.8;A.set([ze-w.y-Pe*(S[me]-w.x)-qe*(C[me]-w.z),Pe,qe],Te*3);let Le=f.elements;for(let We=0;We<G.length;We+=3){let be=Le[0]*G[We]+Le[4]*G[We+1]+Le[8]*G[We+2]+Le[12],le=Le[2]*G[We]+Le[6]*G[We+1]+Le[10]*G[We+2]+Le[14],Ce=be*w.ax+le*w.az,Ue=Le[1]*G[We]+Le[5]*G[We+1]+Le[9]*G[We+2]+Le[13]-w.lieAcross*Ce,I=be*_[0]+Ue*_[1]+le*_[2];U=Math.max(U,Math.abs(Ce)),K=Math.min(K,I),X=Math.max(X,I),re=Math.max(re,Math.hypot(be,Ue,le))}}),U+=O+.02,K-=O*.5+.01,X+=O+.02,R.setAttribute("iPlant",new o.InstancedBufferAttribute(D,4)),R.setAttribute("iGround",new o.InstancedBufferAttribute(A,3)),k.frustumCulled=!1,c.add(k);let ie=re+10;r.left=-U,r.right=U,r.bottom=K,r.top=X,r.near=.01,r.far=2*ie,r.position.set(-L[0]*ie,-L[1]*ie,-L[2]*ie),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-L[0],-L[1],-L[2]),i.uBakeWidth.value=O,i.uBakeTone.value=F,i.uBakeLie.value.set(w.ax,w.az,w.lieAcross);let te=s.getRenderTarget(),Me=s.getClearAlpha();s.getClearColor(y),s.setClearColor(0,0);for(let me of[0,1])i.uBakeMode.value=me,s.setRenderTarget(me?l:h,x),s.clear(),s.render(c,r);s.setRenderTarget(te),s.setClearColor(y,Me),c.remove(k);for(let me of Object.keys(R.attributes))me!=="iPlant"&&me!=="iGround"&&R.deleteAttribute(me);R.setIndex(null),R.dispose(),k.dispose();let Ie=Math.cos(V);return{w:2*U,h:(X-K)/Ie,y0:K/Ie}}return{reserve:v,bake:p,read(x){let b=new Uint8Array(Ct*Ct*4),E=s.getRenderTarget();s.setRenderTarget(l,x),s.readRenderTargetPixels(l,0,0,Ct,Ct,b);let T=new Uint16Array(Ct*Ct*4);return s.setRenderTarget(h,x),s.readRenderTargetPixels(h,0,0,Ct,Ct,T),s.setRenderTarget(E),{aux:b,color:T}},get layers(){return d},dispose(){for(let x of[h,l])x&&x.dispose();h=l=null,d=0,n.dispose()}}}function On(e){let o=[],s=[],a=[],c=[],r=[],i=[],n=[],h=[];for(let f=0;f<3;f++){let y=f/2;for(let v of[-1,1])o.push(v*.5,y,0),s.push(0,0,1),a.push(1,1,1),c.push(v*.5,0,0),r.push(y,0,0,0),i.push(0,-.5,1),n.push(v,0,0);if(f){let v=(f-1)*2;h.push(v,v+1,v+2,v+2,v+1,v+3)}}let l=new e.BufferGeometry,d=(f,y,v)=>l.setAttribute(f,new e.Float32BufferAttribute(y,v));return d("position",o,3),d("normal",s,3),d("color",a,3),d("aSide",c,3),d("aBend",r,4),d("aMisc",i,3),d("aSoft",n,3),l.setIndex(h),l.computeBoundingSphere(),l.computeBoundingBox(),l}var Tt=Math.PI/180,kt=1.8,c0=4.5,u0=3e3;async function h0(e){let{THREE:t,scene:o,CONFIG:s,params:a}=e,{LAYOUT:c,MILLS:r,CAMERA:i}=s,{noise2:n,millLandDistance:h,shoreWobble:l,pathMask:d}=e.ground,f=e.groundHeight,{material:y,sprite:v,uniforms:p,clumpUniforms:x}=In(e);e.applyHaze(y),e.applyHaze(v);let b=new t.Group;b.name="vegetation";let E=[],T=[],w={leftMass:0,bedPlumes:0},m=(u,H,W)=>{let oe=Math.min(1,Math.max(0,(W-u)/(H-u)));return oe*oe*(3-2*oe)},z=(u,H)=>Math.atan2(-u,-H)/Tt,M=(u,H,W=7)=>r.every(oe=>Math.hypot(u-oe.x,H-oe.z)>W),S=new t.Matrix4,g=new t.Quaternion,C=new t.Quaternion,P=new t.Euler,N=new t.Vector3,B=new t.Vector3,R=[];function k(u,H,W,{density:oe,layer:ve=e.LAYERS.BOTH,rnd:$,keepOrder:ue=!1,over:de=kt,leaves:pe=null,share:Ae=null}){if(!W.length)return;if(!ue)for(let ee=W.length-1;ee>0;ee--){let ce=Math.floor($()*(ee+1));[W[ee],W[ce]]=[W[ce],W[ee]]}let Fe=new Float32Array(W.length*16),ae=new Float32Array(W.length*4),ge=new Float32Array(W.length),j=new Float32Array(W.length),Y=new Float32Array(W.length),ye=new Float32Array(W.length*2);W.forEach((ee,ce)=>{P.set(ee.tz||0,0,-(ee.tx||0)),g.setFromEuler(P),C.setFromAxisAngle(t.Object3D.DEFAULT_UP,ee.yaw),g.multiply(C),S.compose(N.set(ee.x,ee.y??f(ee.x,ee.z),ee.z),g,B.set(ee.s,ee.s*(ee.sy||1),ee.s)),S.toArray(Fe,ce*16),ge[ce]=N.x,j[ce]=N.y,Y[ce]=N.z,ye[ce*2]=B.x,ye[ce*2+1]=B.y,ae[ce*4]=$(),ae[ce*4+1]=ee.c??$.range(-1,1),ae[ce*4+2]=ee.g??$.range(-.4,.4),ae[ce*4+3]=ee.open??1}),H.boundingSphere||H.computeBoundingSphere(),H.boundingBox||H.computeBoundingBox(),R.push({name:u,geometry:H,inst:{n:W.length,matrices:Fe,data:ae,xs:ge,ys:j,zs:Y,sizes:ye},density:oe,layer:ve,over:de,leaves:pe,share:Ae,id:R.length})}let D=new Set(["iPlant","iClump","iLie"]),A=[];function F(u,H,W,oe,ve,$,ue,de=null){let{matrices:pe,data:Ae,xs:Fe,ys:ae,zs:ge,sizes:j}=oe,Y=H.boundingSphere,ye=H.index.count/3/ue.over,ee=(_e,we,xe)=>(Math.hypot(Y.center.x,Y.center.z)+Y.radius)*Math.max(j[_e*2],j[_e*2+1]*.35*we)*(1+xe)+.3,ce=(_e,we)=>{let xe=ve[_e],[Ke,Ve]=Qo(e.eye,Fe[xe],ge[xe]),dt=ee(xe,1,.3),it=dt<Ve?Math.asin(dt/Ve):Math.PI;we[0]=Ke-it,we[1]=Ke+it,we[2]=Ve-dt},He=_e=>{let we=zo(t,H),xe=new t.InstancedMesh(we,W,_e.length),Ke=new Float32Array(_e.length*4);_e.forEach((Ve,dt)=>{xe.setMatrixAt(dt,S.fromArray(pe,Ve*16)),Ke.set(Ae.subarray(Ve*4,Ve*4+4),dt*4)}),we.setAttribute("iPlant",new t.InstancedBufferAttribute(Ke,4));for(let[Ve,dt,it]of de||[]){let ft=new Float32Array(_e.length*it);_e.forEach((Q,se)=>ft.set(dt.subarray(Q*it,Q*it+it),se*it)),we.setAttribute(Ve,new t.InstancedBufferAttribute(ft,it))}return xe.name=u,xe.layers.set($),xe.computeBoundingSphere(),xe.userData.ranks=_e,b.add(xe),A.push(xe),xe},De=(_e,we)=>{_e.bound=(xe,Ke,Ve)=>{let dt=1/0,it=-1/0;for(let ft of we){let Q=(Y.center.y+Y.radius)*j[ft*2+1]*xe;dt=Math.min(dt,ae[ft]-Y.radius*j[ft*2+1]),it=Math.max(it,Math.max(ae[ft],0)*Ve+Q*(1+Ke))}_e.block=Ta(e.eye,ft=>{for(let Q of we)ft(Fe[Q],ge[Q],ee(Q,xe,Ke))},dt-.3,it+.3)},T.push(_e)},Re=Sa(ve.length,ce,ye,u0).map(_e=>_e.map(we=>ve[we])),Ye=Re.map(He);if(Re.length===1)De(e.culler.add(Ye[0],null),Re[0]);else{let _e=He(ve);e.culler.addSet(_e,Ye.map(we=>({mesh:we,block:null}))).forEach((we,xe)=>De(we,Re[xe])),Ye.unshift(_e)}return E.push({...ue,name:u,meshes:Ye}),Ye}let V=(u,H,W)=>{let oe=Array.from({length:H},()=>[]);for(let ve of u)oe[Math.floor(W()*H)].push(ve);return oe};function L(u,H,W=.1,oe=.05){return u.tx=(n(u.x*.55+3,u.z*.55+40)-.5)*2*W+H.gauss()*oe,u.tz=(n(u.x*.55+71,u.z*.55+9)-.5)*2*W+H.gauss()*oe,u}let _=(u,H)=>c.dike.xWater+l(u,H)*.35;function G(u,H){let W=_(u,H)-u,oe=n(u*.33+12,H*.21+5),ve=n(u*.9+60,H*.75+33),$=(m(.4,.7,n(u*.3+31,H*.5+77))*2.1+.35*ve+.9*n(u*1.7+19,H*.9+4)-.3)*m(-24,-42,H)-.3*m(-34,-20,H),ue=m(-12,-17,H),de=-.35-$+ue*((n(H*.35+5,3.3)-.5)*.9+(n(H*1.1+1,7.7)-.5)*.5-1.2*m(.55,.8,n(H*.23+3,9.5))),pe=1.25+(oe-.5)*1+(ve-.5)*.6,Ae=.3+.7*m(.2,.45,ve),Fe=1-m(de-.2,de+.5,W),ae=m(de-.35,de+.2,W)*(1-.8*m(pe*.4,pe+.5,W))*(1-m(pe+.6,pe+1.8,W))*Ae*(1-.75*Fe*m(.4,.62,n(u*1.2+13,H*1.1+8))),ge=Math.hypot(u-i.position[0],H-i.position[2]),j=W-pe,Y=2.2+6.8*(1-m(18,26,ge)),ye=.6+.6*n(u*.17+40,H*.13+8)+.4*(oe-.5),ee=1+(1-m(13,21,ge))*Math.exp(-Math.max(0,j)/1.5),ce=25*Math.exp(-Math.max(0,j)/1.9)*ee*m(0,.8,j)*(1-m(Y-1.2,Y,j))*ye*(1-m(30,37,z(u,H)))*(.85+.15*m(34,27,z(u,H))),He=ue*(1-m(de-1.3,de-.1,W)**2)*m(de-1.5,de-1.2,W)*m(.35,.7,n(u*.8+3,H*.45+91));return{d:W,D:ge,out:j,dense:ae,loose:ce,stray:He,over:Fe,land:de}}let O=(u,H)=>(1.3+.4*n(u*.4+7,H*.3+21)+.3*n(u*1.5+41,H*1.2+2)**2)*(.88+.24*n(u*2.1+3,H*.9+57))*(.74+.32*n(H*.3+3,5.5)+.2*n(H*.08+11,2.5))*(1-.5*m(-50,-120,H));function U(){let u=e.rng("reed-belt"),H=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],W={};for(let j of H){let Y=[],ye=[],ee=[],De=(j.z1-j.z0)*11.8,Re=Math.max(j.dense,j.loose*30),Ye=Math.round(De*Re*kt);for(let _e=0;_e<Ye;_e++){let we=u.range(-13,-1.2),xe=u.range(j.z0,j.z1),Ke=u()*Re,Ve=G(we,xe),dt=.85*Math.max(0,-f(we,xe)),it=1-.16*m(-22,-12,xe);if(Ke<j.dense*Ve.dense){let ft=(Math.min(2,it*O(we,xe))*(1-.3*m(.2,1.2,-Ve.d)-.15*m(-.3,1.2,Ve.out))+dt)/2.1,Q=n(we*1.3+90,xe*.9+14),se=u()<.1?u.range(1.08,1.2):1,Se=(2.05+dt+1.5*m(12,18,Ve.D))/2.4,he=L({x:we,z:xe,s:Math.min(Se,ft*u.range(.8,1.1)*se),yaw:u()*6.283,thin:Ve.out>-.45,open:.5+.2*m(-.6,.6,Ve.out),c:u.gauss()*.25+(Q-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);he.tx+=Ve.over*u.range(.05,.4),Y.push(he)}else if(Ke<j.dense*Ve.dense+j.loose*Ve.loose/c0){let ft=Math.min(2.2,2.6-.052*Ve.D)+.5*(1-m(.8,2.5,Ve.out))*m(18,26,Ve.D);if(ft<.9)continue;let Q=u()<.25?u.int(1,2):u.int(3,8),se=u.range(.15,.6),Se=1-.6*u()**1.3;for(let he=0;he<Q;he++){let Ee=u()*6.283,st=se*Math.sqrt(u()),mt=ft*Math.max(.33,Math.min(1.08,Se*u.range(.6,1.12)))+dt,Mt=L({x:we+Math.cos(Ee)*st,z:xe+Math.sin(Ee)*st,s:mt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Mt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Mt.tz+=u.range(-.15,.15)),ye.push(Mt)}}else Ke<j.dense*.4*Ve.stray&&ee.push(L({x:we,z:xe,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}W[j.name]={tufts:Y,loose:ye,strays:ee}}let oe=j=>Za(u,j),ve={density:"reed",rnd:u},$={...ve,layer:e.LAYERS.MAIN_ONLY},ue={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...$,share:()=>1-.25*Math.min(1,w.bedPlumes)},pe=W.near.tufts.filter(j=>!j.thin),Ae=W.near.tufts.filter(j=>j.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((j,Y,ye)=>k(`reed bed near ${Y}`,Vo(u,{...ue,fill:7,...j}),pe.filter((ee,ce)=>ce%ye.length===Y),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((j,Y,ye)=>k(`reed bed edge ${Y}`,Vo(u,{...ue,fill:3,...j}),Ae.filter((ee,ce)=>ce%ye.length===Y),$)),k("reed bed near mirror",oe({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),W.near.tufts.map(j=>({...j})),{...ve,layer:e.LAYERS.REFLECTION_ONLY});let Fe={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Ya,blur:.5,upright:!0},ae=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];V(W.near.loose.concat(W.side.loose),ae.length,u).forEach((j,Y)=>k(`reed stalk ${Y}`,oe({...Fe,...ae[Y]}),j,ve)),k("reed stray",oe({...Fe,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),W.near.strays.concat(W.mid.strays,W.far.strays),$);let ge=j=>j.z<-60;V(W.mid.tufts.filter(j=>!ge(j)),2,u).forEach((j,Y)=>k(`reed bed mid ${Y}`,Vo(u,{reeds:6,spread:.4,vary:.2+.06*Y,fan:.08+.05*Y,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),j,ve)),k("reed loose mid",oe({...Fe,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),W.mid.loose,ve),k("reed mass far",bo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),W.far.tufts.concat(W.far.loose,W.mid.tufts.filter(ge)),ve),k("reed tuft side",oe({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),W.side.tufts,ve),K(W.near.tufts,W.mid.tufts.filter(j=>!ge(j)))}function K(u,H){let W=e.rng("reed-bed-plumes"),oe=()=>w.bedPlumes,ve=(ae,ge)=>W.gauss()*.2+(n(ae*1.3+90,ge*.9+14)-.5)*.9,$=ae=>({x:ae.x+W.gauss()*.12,z:ae.z+W.gauss()*.12,s:ae.s*(.78+.24*n(ae.z*.8+31,6.6)),yaw:W()*6.283,tx:ae.tx,tz:ae.tz,c:ve(ae.x,ae.z)+1.05,g:W.range(.1,.6),open:ae.open}),ue=ae=>G(ae.x,ae.z).over<.4,de={density:"reed",rnd:W,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:oe};V(u.filter(ue).map($),2,W).forEach((ae,ge)=>k(`reed bed plumes ${ge}`,Qa(W,{tufts:20,spread:.4,size:1.2,from:.25}),ae,de)),k("reed bed plumes mid",Qa(W,{tufts:9,spread:.45,size:1.4,from:.3}),H.filter(ue).map($),de);let pe=[],Ae=[],Fe=Math.round(2520*1.5);for(let ae=0;ae<Fe;ae++){let ge=W.range(-70,-11),j=_(c.dike.xWater,ge)+W.range(-.9,2.1),Y=f(j,ge);if(Y<-.1)continue;let ye=G(j,ge),ee=ye.land-ye.d;ee>.5&&ee<1.7&&W()<.25*m(.62,.75,n(j*1.1+51,ge*.7+17))?pe.push(L({x:j,z:ge,y:Y,s:W.range(.35,.6),yaw:W()*6.283,c:ve(j,ge)+.8,g:W.range(.1,.6),open:.6},W,.12,.1)):ee>-.9&&ee<.4&&W()<m(.45,.6,n(ge*.45+29,3.1))*(.4+.6*m(.3,.6,n(j*1.4+7,ge*1.2+29)))&&Ae.push({x:j,z:ge,y:Y,s:W.range(1.5,2.9),sy:W.range(.8,1.15),yaw:W()*6.283,c:W.gauss()*.3-1,g:W.range(0,.5),open:.4})}k("reed clumps in grass",Vo(W,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),pe,de),k("grass among reeds",Wo(W,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Ae,{...de,density:"grass"})}function X(){let u=e.rng("mill-land"),H=i.position,W=c.millShore.map(Q=>[...Q]);W[0]=[-11.5,-760],W[W.length-1]=[-150,-6];let oe=[],ve=[],$=[],ue=[],de=[],pe=[],Ae=[],Fe=[],ae=(Q,se)=>{let Se=z(Q,se);return m(43,48,Se)*(1-m(61,64,Se))},ge=(Q,se)=>{let Se=z(Q,se);return m(53,55.5,Se)*(1-m(60,61.5,Se))},j=(Q,se,Se)=>{let he=z(Q,se),Ee=m(17,19,he)*(1-m(42,46,he))*m(-106,-92,se);return .13+.045*Math.max(0,Se-2)+4*(1-Ee)},Y=(Q,se)=>1-m(31,36,z(Q,se)),ye=(Q,se,Se)=>{let he=z(Q,se),Ee=Math.hypot(Q-H[0],se-H[2]);return he<30.7||he>33.8||Ee>170?!0:f(Q,se)+Se<H[1]-.0128*Ee-.3},ee=(Q,se,Se,he)=>{let Ee=Math.hypot(Q-H[0],se-H[2]);ye(Q,se,.8*Se)&&(Ee<95?oe:ve).push({x:Q,z:se,s:Se,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...he})};for(let Q=0;Q+1<W.length;Q++){let[se,Se]=W[Q],[he,Ee]=W[Q+1],st=Math.hypot(he-se,Ee-Se),mt=-(Ee-Se)/st,Mt=(he-se)/st,Dt=Math.round(st*34*kt);for(let Yt=0;Yt<Dt;Yt++){let Uo=u(),So=u.range(-7,7),lt=se+(he-se)*Uo+mt*So,ct=Se+(Ee-Se)*Uo+Mt*So,ya=Math.hypot(lt-H[0],ct-H[2]);if(u()>Math.min(1,(42/ya)**1.5))continue;let Xt=h(lt,ct);if(Xt<-.5||!M(lt,ct,6.5))continue;let ho=n(lt*.13+80,ct*.13+14),to=n(lt*.5+8,ct*.5+54),oo=m(-31,-37,lt)*m(-55,-40,ct),Ko=ae(lt,ct),or=m(.55,.72,n(lt*.21+5,ct*.21+61)+.1*oo+.4*oo*Ko);if(j(lt,ct,Xt)<.5){u()<.05?Ae.push(L({x:lt,z:ct,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Xt<1.5&&u()<.7*(.3+to)&&pe.push({x:lt,z:ct,s:u.range(.4,.9)*(.5+ho),sy:u.range(.6,1.4)*(1-.4*m(.5,1.5,Xt)),yaw:u()*6.283,c:-.5+1*Y(lt,ct)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let ls=n(lt*.3+50,ct*.3+7),cs=1+6*ho+4*oo;if(u()<(.6+.4*Ko)*or*(1-m(cs,cs+2+3*to,Xt))*(.25+.75*m(.4,1,Xt))){let nr=ge(lt,ct)*oo,us=(.2+.3*to+.3*ho+.2*oo+.15*oo*Ko+.16*nr*m(0,2,Xt))*u.range(.6,1.15);if(!ye(lt,ct,2*us))continue;(ya<95?$:ue).push(L({x:lt,z:ct,s:us,yaw:u()*6.283,c:u.gauss()*.2+(ls-.5)*.6-.7-.5*Ko+.1*Y(lt,ct),g:u.range(-.3,.2)-.6*(1-Y(lt,ct)),open:.8},u,.14,.09));continue}let ar=m(-.5,1.4,Xt),sr=(.45+1.5*ho*ho+.5*to*ho+.35*oo)*(.55+.45*ar)*(1+.5*m(90,300,ya));u()<.55+.6*to&&ee(lt,ct,sr,{g:(to-.65)*1.2+u.gauss()*.15+.8*Y(lt,ct),c:(ls-.5)*2+(to-.5)*.8+1.5+.4*Y(lt,ct)+u.gauss()*.2})}}for(let Q=0;Q<3e3*kt;Q++){let se=u.range(16,46)*Tt,Se=44*Math.pow(2.6,u()),he=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se,st=h(he,Ee),mt=j(he,Ee,st);if(st<.1||mt>.85||!M(he,Ee,6.5))continue;let Mt=n(he*.22+41,Ee*.16+8),Dt=n(he*.7+8,Ee*.5+54);u()>.45+Dt||de.push({x:he,z:Ee,s:u.range(.8,1.5),sy:Math.min(2.4,mt/.17*(.35+.9*Dt)),yaw:u()*6.283,c:(Mt-.5)*1.2+(Dt-.5)*.5+u.gauss()*.1+1.1+.8*Y(he,Ee),g:(Mt-.5)*.8,open:.8})}r.forEach((Q,se)=>{let Se=Math.round((se===0?90:60)*kt);for(let he=0;he<Se;he++){let Ee=u()*6.283,st=u.range(5.4,9.5),mt=n(Math.cos(Ee)*2.2+20+se*9,Math.sin(Ee)*2.2+20);ee(Q.x+Math.cos(Ee)*st,Q.z+Math.sin(Ee)*st,(.35+.5*mt*mt)*(se===0?.6:1.1),{c:(mt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let ce=Math.round(1500*kt);for(let Q=0;Q<ce;Q++){let se=u.range(2,100)*Tt,Se=34*Math.pow(500/34,Math.pow(u(),1.15)),he=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se;if(h(he,Ee)<5||!M(he,Ee))continue;let st=n(he*.055+2,Ee*.055+90);u()>.15+1.1*m(.3,.65,st)||ee(he,Ee,Math.min(j(he,Ee,12)*1.6,.5+.9*st)*u.range(.7,1.3)*(1+.5*m(90,300,Se)),{g:u.range(.4,1),c:(n(he*.12+33,Ee*.12)-.5)*1+.8+u.gauss()*.2})}let He=Math.round(3e3*kt);for(let Q=0;Q<He;Q++){let se=u.range(11,58)*Tt,Se=80*Math.pow(3.3,Math.pow(u(),1.25)),he=-Math.sin(se)*Se,Ee=-Math.cos(se)*Se;if(h(he,Ee)<3||!M(he,Ee,9))continue;let st=n(he*.045+12,Ee*.045+40),mt=n(he*.16+2,Ee*.16+81),Mt=104+44*(st-.5)+16*(mt-.5);if(u()>m(Mt-9,Mt+12,Se)*(.2+.9*m(.25,.6,.6*mt+.4*n(he*.09+5,Ee*.09+70))))continue;let Dt=m(.2,.8,n(he*.09+12,Ee*.05+40)),Yt=(.12+.34*Dt*(.4+st)+.3*mt)*u.range(.6,1.2);ye(he,Ee,2*Yt)&&Fe.push(L({x:he,z:Ee,s:Yt,yaw:u()*6.283,c:(mt-.5)*.9+(st-.5)*.9+u.gauss()*.12+.75+.35*m(130,210,Se)-.6*m(36,46,se/Tt),g:u.range(.2,.9)-.9*m(.7,1,Dt),open:.8},u,.1,.06))}let De=[],Re=Math.round(3400*kt);for(let Q=0;Q<Re;Q++){let se=u.range(38,78),Se=38+34*Math.sqrt(u()),he=-Math.sin(se*Tt)*Se,Ee=-Math.cos(se*Tt)*Se,st=h(he,Ee);if(st>3.4||st<-6.5)continue;let mt=n(he*.28+14,Ee*.28+66),Mt=m(38,41,se)*(1-m(72,78,se))*m(-6.5+2.5*mt,-3.5+2*mt,st)*(1-.6*m(1.5,3.4,st));if(u()>Mt)continue;let Dt=m(44.5,46.5,se)*(1-m(53.5,55.5,se)),Yt=n(he*1.1+3,Ee*1.1+47),Uo=(1.5+.55*m(42,47,se))*(.94+.24*mt)*(.84+.34*Yt)*(1-.32*Dt)*u.range(.85,1.08),So=Math.max(f(he,Ee),-.1);De.push(L({x:he,z:Ee,y:So,s:(Uo-So)/2,yaw:u()*6.283,c:u.gauss()*.3+(mt-.5)*.8+(Yt-.5)*.7-.2+.3*m(47,41,se)+.7*m(51,56,se)-.4*Dt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ye=e.rng("left-reed-mass"),_e=De.map(Q=>{let se=z(Q.x,Q.z),Se=1-.38*m(.4,.7,n(Q.x*.17+90,Q.z*.17+12))-.16*n(Q.x*.6+7,Q.z*.6+33),he=n(Q.x*.28+14,Q.z*.28+66),Ee=n(Q.x*1.1+3,Q.z*1.1+47),st=m(44.5,46.5,se)*(1-m(53.5,55.5,se));return{x:Q.x,z:Q.z,y:Q.y,s:Q.s*Se*1.1,yaw:se*Tt,tx:Q.tx,tz:Q.tz,c:Ye.gauss()*.06+(he-.5)*1.1+(Ee-.5)*.7-.3+.3*m(47,41,se)+.7*m(51,56,se)-.8*st,g:Ye.range(.2,.5),open:.45}}),we={density:"grass",rnd:u},xe={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},Ke=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];V(oe,3,u).forEach((Q,se)=>k(`bank growth ${se}`,Oo(u,{...xe,...Ke[se],sides:7,rings:2,segs:2}),Q,we));let Ve=de.map(Q=>u()<Y(Q.x,Q.z));["scrub","withered"].forEach((Q,se)=>k(`yard turf ${Q}`,Oo(u,{...xe,tones:Q,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((Se,he)=>Ve[he]===(se===1)),we)),k("bank growth far",Oo(u,{...xe,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ve,we);let dt=pe.map(Q=>u()<Y(Q.x,Q.z));["scrub","withered"].forEach((Q,se)=>k(`yard fringe ${Q}`,Oo(u,{...xe,tones:Q,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),pe.filter((Se,he)=>dt[he]===(se===1)),we));let it={density:"reed",rnd:u},ft={segs:2,tone:Ht};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Q,se)=>k(`bank reed ${se}`,bo(u,{...ft,glow:.18,...Q}),$.filter((Se,he)=>he%2===se),it)),k("bank reed stems",Za(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Ae,it),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Q,se)=>k(`reed stand left ${se}`,bo(u,{segs:2,tone:$a,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Q}),De.filter((Se,he)=>he%2===se),{...it,share:()=>1-w.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Q,se)=>k(`reed mass left ${se}`,Gn(Ye,{tone:$a,glow:.3,foot:.5,...Q}),_e.filter((Se,he)=>he%2===se),{density:"reed",rnd:Ye,share:()=>w.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Q,se)=>k(`reed field ${se}`,bo(u,{...ft,tone:Ya,glow:.05,uneven:.1,foot:1,...Q}),Fe.filter((Se,he)=>he%2===se),{...it,layer:e.LAYERS.MAIN_ONLY})),k("bank reed far",bo(u,{...ft,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ue,it)}function re(){let u=e.rng("dike-grass"),H={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},W=[],oe=[],ve=[],$=[],ue=(ee,ce)=>.5*ee-.85*ce-.6,de=(ee,ce)=>1-m(-2.2,0,ee+.7-(n(ce*.3+14,2.7)-.5)*1.2-(n(ce*1.1+5,8.1)-.5)*.5),pe=ee=>m(-19,-13,ee),Ae=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Fe=(ee,ce,He,De,Re)=>{let Ye=Math.round((ce-ee)*12.2*He*kt);for(let _e=0;_e<Ye;_e++){let we=u.range(-3.9,8.3),xe=u.range(ee,ce),Ke=f(we,xe);if(Ke<(we<0?-.24:.02))continue;let Ve=d(we,xe);if(Ve>.12&&!(Ve<.55&&u()<.25))continue;let dt=n(we*.8+17,xe*.45+70),it=Math.max(1-m(-2.9,-1.3,we),m(5,7.4,we)*.85),ft=de(we,xe),Q=we>-.3&&we<2.7,se=m(-1.6,-.2,we)*(1-m(3.4,4.6,we)),Se={x:we,z:xe,y:Ke+.01-.04*Math.min(1,4*Math.max(Ve,d(we-.45,xe),d(we+.45,xe))),yaw:Ae+(n(we*.5+9,xe*.3+41)-.5)*2.4+u.gauss()*.8,c:ue(se,ft)+.2-.3*pe(xe),g:.3*se+.1-.6*pe(xe),open:.6+.4*se};Se.tx=Math.atan((f(we-.2,xe)-f(we+.2,xe))/.4),Se.tz=Math.atan((f(we,xe-.2)-f(we,xe+.2))/.4);let he=(.75+.5*dt+it*.4)*(Q||Ve>.12?.6:1)*u.range(.8,1.2);Se.s=De?he*1.15:he,Se.sy=1-.55*m(5.4,7,we),Re.push(Se)}};Fe(-34,-9.5,4.6,!1,W),Fe(-160,-34,2.3,!0,ve),Fe(-9.5,14,1.6,!0,$);let ae=Math.round(50.5*12.2*7.5*kt);for(let ee=0;ee<ae;ee++){let ce=u.range(-3.9,8.3),He=u.range(-60,-9.5),De=f(ce,He);if(De<(ce<0?-.1:.05)||Math.max(d(ce,He),d(ce-.15,He),d(ce+.15,He))>.1)continue;let Re=ce>-.3&&ce<2.7,Ye=m(.25,.7,n(ce*.9+44,He*.6+3))*(.4+.6*m(.3,.6,n(ce*2.6+7,He*1.9+60)));if(u()>(Re?.3:.15+.85*Ye)*m(-62,-30,He))continue;let _e=Math.max(1-m(-2.9,-1.3,ce),m(5,7.4,ce)*.85),we=de(ce,He),xe=m(-1.6,-.2,ce)*(1-m(3.4,4.6,ce)),Ke=u()<.3;oe.push({x:ce,z:He,y:De-.01,s:(.55+1*u()**2.2)*(Re?.55:.8+.45*_e)*(1+.5*m(-30,-60,He))*(Ke?.7:1),sy:u.range(.7,1.3)*(1-.4*m(5.4,7,ce))*(Ke?1.5:1),yaw:u()*6.283,c:ue(xe,we)+(Ke?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*pe(He),g:u.range(.2,.8)-.8*pe(He),open:.6+.4*xe})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((ee,ce,He)=>k(`turf ${ce}`,Ja(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...ee}),W.filter((De,Re)=>Re%He.length===ce),H)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((ee,ce,He)=>k(`tussock ${ce}`,Bn(u,ee),oe.filter((De,Re)=>Re%He.length===ce),H));let ge=[],j=Math.round(85*2.6*7*kt);for(let ee=0;ee<j;ee++){let ce=u.range(-95,-10),He=_(c.dike.xWater,ce)+u.range(-.9,1.7),De=f(He,ce);if(De<-.12)continue;let Re=n(He*.7+23,ce*.38+51);u()>m(.3,.65,Re)*(1-m(.9,1.7,He-_(He,ce)))||ge.push({x:He,z:ce,y:De,s:u.range(.9,1.8)*(.6+.8*Re),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}k("verge tufts",Wo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),ge,H),k("turf mid",Ja(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ve,H),k("grass side",Wo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,H);let Y=[],ye=Math.round(1500*kt);for(let ee=0;ee<ye;ee++){let ce=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),He=u.range(-75,-1.5)*Tt,De=u()<.3,Re=-Math.cos(He)*ce,Ye=De?c.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(He)*ce,_e=f(Ye,Re);if(Ye<16||_e<.02)continue;let we=n(Ye*.05+9,Re*.05+3);Y.push({x:Ye,z:Re,y:_e,s:(De?.8:.4+.6*we)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}k("field grass",Wo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Y,H)}function ie(){let u=e.rng("shrubs"),H=(j,Y)=>{let ye=i.yawDeg*Tt+Math.atan((1376-j)/2023);return{x:-Math.sin(ye)*Y,z:-Math.cos(ye)*Y}},W=(j,Y,ye,ee=1)=>({...H(j,Y),s:ye,sy:ee,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),oe=[W(385,51.5,1.12),W(470,53.5,.95),W(590,51.5,.98),W(655,53,.72),W(8,57,1),W(530,52,.85),W(430,50.5,.8,1.1),W(560,50.5,.78),W(626,50.5,.8,1.1),W(-50,56,.95),W(500,50.5,.72),W(352,52.5,.7),W(410,54.5,.98),W(545,55,.92),W(-160,56,1),W(605,54.5,.85),W(450,50.6,.6,.8),W(610,50,.5,.8),W(480,50.4,.6,.8),W(345,52,.5,.8)],ve=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(j=>ge({H:4.6,leaves:1250,leafSize:.1,brown:.15,...j})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};ve.forEach((j,Y)=>k(`shrub ${Y}`,j.geometry,oe.filter((ye,ee)=>ee%4===Y),{...$,leaves:j}));let ue=ge({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});k("small tree",ue.geometry,[W(832,109,1),W(812,113,.7)].map(j=>({...j,c:1.1,g:.8})),{...$,leaves:ue,over:1});let de=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(j=>({...W(...j),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(j=>ge({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...j})).forEach((j,Y)=>k(`thicket ${Y}`,j.geometry,de.filter((ye,ee)=>ee%2===Y),{...$,leaves:j}));let Ae=[],Fe=(j,Y,ye)=>Ae.push({x:j,z:Y,s:ye,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((j,Y)=>{if(Y!==0)for(let ye=0;ye<8;ye++){let ee=u.range(-.4,Math.PI+.6),ce=u.range(7,14);Fe(j.x+Math.cos(ee)*ce,j.z+Math.sin(ee)*ce,(.3+.55*u()**1.5)*(1+Y*.15))}});for(let j=0;j<46;j++){let Y=-118*Math.pow(6,u()),ye=-30.5-24*u()**1.7;M(ye,Y,9)&&Fe(ye,Y,(.22+.85*u()**2.2)*(1-Y/1100))}for(let j of[1110,1190,1300,1330,1445,1500]){let Y=H(j+u.range(-15,15),u.range(118,170));Fe(Y.x,Y.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(j=>ge({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...j})).forEach((j,Y)=>k(`bush ${Y}`,j.geometry,Ae.filter((ye,ee)=>ee%3===Y),{...$,leaves:j}));function ge(j){let Y=Hn(u,{...j,leaves:Math.round(j.leaves*1.6)});return Y.leafIndexCount=Y.geometry.index.count-Y.branchIndexCount,Y.over=1.6,Y}}U(),X(),re(),ie(),o.add(b);let te=e.quality,Me={reed:1,grass:te.plants?.grass??1,shrub:te.plants?.shrub??1},Ie=(u,H=1)=>{let W=.45+.55*te.vegetation,oe=Math.min(1,Math.min(1.6,Me.shrub)/u.over*W)*H;return u.branchIndexCount+Math.floor(u.leafIndexCount*oe/6)*6},me=u=>{let H=Me[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,H*1.6)*(H>1?H:1))):Math.min(u.total,Math.round(u.total/u.over*H*te.vegetation*(u.share?u.share():1)))},Te=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ze=Te(e.quality.lod),Pe=Wn(e,x),qe=On(t),Le={x:e.eye.x,y:i.position[1],z:e.eye.z},We=3,be=8,le=(u,H)=>{let W=Math.imul(H+1,2654435761)^Math.imul(u+7,40503);return W=Math.imul(W^W>>>15,2246822507),W^=W>>>13,(W>>>0)/4294967296},Ce=()=>{let u=2*Math.tan(e.camera.fov*Tt/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ue(u,H){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[H]){let{xs:W,zs:oe,sizes:ve}=u.inst,$=u.geometry.boundingBox,ue=2*Math.max($.max.x,-$.min.x)*ve[H*2]+.2,de=!1;for(let pe=-1;pe<=1&&!de;pe+=.25)de=d(W[H]+pe*ue,oe[H])>.1||I(W[H]+pe*ue,oe[H]);u.tight[H]=de?1:-1}return u.tight[H]>0}let I=(u,H)=>u>c.path.xCenter&&f(u,H)<.03;function Z(u,H){let{xs:W,zs:oe,n:ve}=u.inst,[$,ue]=ze.on?ze[u.density]:[1/0,1/0],de=[],pe=[],Ae=[];for(let j=0;j<ve;j++){let Y=Math.hypot(W[j]-Le.x,oe[j]-Le.z)*H*(u.leaves?1:.85+.3*le(u.id,j));(Y<$||Y<ue&&Ue(u,j)?de:Y<ue?pe:Ae).push(j)}let Fe=u.geometry.index.count/3,ae=(j,Y)=>j.concat(Y).sort((ye,ee)=>ye-ee),ge=j=>j.length*Fe/u.over;return Ae.length&&ge(Ae)<3e3&&!u.leaves&&([pe,Ae]=[ae(pe,Ae),[]]),pe.length&&ge(pe)<600&&([de,pe]=[ae(de,pe),[]]),{whole:de,fewer:pe,clumps:Ae,far:H}}let q=(u,H)=>u.whole.length===H.whole.length&&u.fewer.length===H.fewer.length;function ne(u){if(u.model)return u.model;let H=u.geometry.attributes.aMisc,W=u.geometry.attributes.aBend,oe=0,ve=0;for(let ae=0;ae<H.count;ae++)H.getZ(ae)<0&&oe++,ve=Math.max(ve,W.getX(ae));let{xs:$,zs:ue,n:de}=u.inst,pe=new Float32Array(de),Ae=new Float32Array(de);for(let ae=0;ae<de;ae++){let[ge,j]=Qo(e.eye,$[ae],ue[ae]);pe[ae]=ge*j,Ae[ae]=j}let Fe=0;for(let ae=0;ae<de;ae++)Fe+=u.geometry.boundingBox.max.y*u.inst.sizes[ae*2+1]/de;return u.model={flex:H.getX(0),turf:oe>H.count/2,top:Math.max(.2,ve),tall:Fe,across:pe,depth:Ae}}function fe(u,H,W){if(u.front>170)return[H,W];let oe=Math.atan(H/2/u.front)/Tt,ve=z(u.x-Le.x,u.z-Le.z);if(ve+oe<30.7||ve-oe>33.8)return[H,W];let $=Math.max(30.7-ve,ve-33.8),ue=2*u.front*Math.tan($*Tt);return ue>.4*H?[ue,W]:[H,Math.min(W,Math.max(.15,Le.y-.0128*u.front-.3-u.y))]}let Xe=(u,H)=>Math.max(d(u,H),d(u-.3,H),d(u+.3,H))>.1;function tt(u,H){let W=$=>{let ue=0;for(;ue<H/2&&d(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az)<.1&&!I(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az);)ue+=.1;return Math.min(ue,H/2)},[oe,ve]=[W(-1),W(1)];return oe+ve>H-.01?[H,0]:[Math.max(.1,oe+ve),(ve-oe)/2]}let $e=0;function vt(){let u=new Set(A);for(let $ of A){b.remove($);let ue=$.geometry;for(let de of Object.keys(ue.attributes))D.has(de)||ue.deleteAttribute(de);ue.setIndex(null),ue.dispose(),$.dispose()}e.culler.drop(u),A.length=0,T.length=0,E.length=0;let H=ze.on?1/ze.mirror:1,W=[],oe=[];for(let $ of R){let ue={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},de;if($.layer===e.LAYERS.BOTH){let pe=Z($,1),Ae=H===1?pe:Z($,H);de=q(pe,Ae)?[[e.LAYERS.BOTH,pe]]:[[e.LAYERS.MAIN_ONLY,pe],[e.LAYERS.REFLECTION_ONLY,Ae]]}else de=[[$.layer,Z($,$.layer===e.LAYERS.REFLECTION_ONLY?H:1)]];$.pictures=null;for(let[pe,Ae]of de){if(Ae.whole.length&&F($.name,$.geometry,y,$.inst,Uint32Array.from(Ae.whole),pe,ue),Ae.fewer.length){$.wide||($.wide=$.leaves?ts(t,$.geometry,1.5,$.leaves.branchIndexCount):ts(t,$.geometry,2));let Fe=$.leaves?Ae.fewer:Ae.fewer.filter(ae=>ae%2===0);Fe.length&&F(`${$.name} (fewer)`,$.wide,y,$.inst,Uint32Array.from(Fe),pe,{...ue,leafShare:.5})}if(Ae.clumps.length){let Fe=ne($),ae=ze[$.density][1],ge=[[],[]],j=me(ue),Y=Ae.clumps.filter(De=>De<j);for(let De of Y)Xe($.inst.xs[De],$.inst.zs[De])||ge[$.inst.xs[De]<c.path.xCenter?0:1].push(De);let ye=$.leaves?Y.map(De=>[De]):ge.flatMap(De=>De.length?Nn(De,Fe.across,Fe.depth,Re=>ze.clump*Math.min(6,Math.max(1,Re*Ae.far/ae)),Re=>Math.max(1,.05*Re),Re=>Math.max(.8,Math.min(.15*Re,.7*Fe.tall/(Le.y/Re+.05)))):[]);if(!ye.length)continue;let ee=ye.map(De=>Vn(Le,$.inst,De,$.geometry.boundingBox)),ce=De=>{let Re={kind:$,group:ye[De],place:ee[De],layer:oe.length};return oe.push(Re),Re},He;if($.leaves&&$.inst.n<=be)$.pictures||($.pictures=[]),He=ye.map((De,Re)=>$.pictures[De[0]]||($.pictures[De[0]]=ce(Re)));else{let De=ee.map(Re=>Re.front/Re.sy);if(!$.pictures){let Re=ye.map((Ke,Ve)=>Ve).sort((Ke,Ve)=>De[Ke]-De[Ve]),Ye=ye.map(Ke=>Ke.length).sort((Ke,Ve)=>Ke-Ve)[ye.length>>1],_e=Re.filter(Ke=>ye[Ke].length===Ye),we=_e.length>=We?_e:Re,xe=new Set(Array.from({length:We},(Ke,Ve)=>we[Math.floor((Ve+.5)/We*we.length)]));$.pictures=[...xe].map(Ke=>Object.assign(ce(Ke),{away:De[Ke]}))}He=De.map(Re=>$.pictures.reduce((Ye,_e)=>Math.abs(Math.log(_e.away/Re))<Math.abs(Math.log(Ye.away/Re))?_e:Ye))}W.push({kind:$,layer:pe,groups:ye,places:ee,pick:He})}}}if(oe.length){Pe.reserve(oe.length),$e=Ce();let $=oe[oe.length-1];for(let ue of oe)Object.assign(ue,Pe.bake(ue.layer,ue.kind.geometry,ue.kind.inst,ue.group,ue.place,$e,ue.kind.leaves?Ie(ue.kind.leaves):1/0,ue===$))}let ve=new Map;for(let{kind:$,layer:ue,groups:de,places:pe,pick:Ae}of W){let Fe=ne($);ve.has(ue)||ve.set(ue,[]);let{data:ae}=$.inst;de.forEach((ge,j)=>{let Y=pe[j],ye=Ae[j],ee=ye.place,[ce,He]=fe(Y,Math.max(.05,Y.spread+(ye.w-ee.spread)*(Y.sx/ee.sx)),ye.h*(Y.rise/ee.rise)),[De,Re]=$.leaves?[ce,0]:tt(Y,ce),Ye=[0,0,0];for(let we of ge)for(let xe=0;xe<3;xe++)Ye[xe]+=ae[we*4+1+xe]/ge.length;let _e=Y.n/ee.n*(De/ce);ve.get(ue).push({front:Y.front,x:Y.x+Re*Y.ax,y:Y.y+Re*Y.lieAcross+ye.y0*(He/ye.h),z:Y.z+Re*Y.az,w:De,h:He,plant:[le($.id+2e3,ge[0]),Ye[0],Ye[1],Ye[2]],clump:[ye.layer,(_e<.75?_e:Math.max(1,Math.round(_e)))*($.leaves||le($.id+3e3,ge[0])<.5?1:-1),Fe.flex,(Fe.turf?-1:1)*Fe.top],lie:Y.lieAcross})})}for(let[$,ue]of ve){ue.sort((ae,ge)=>ae.front-ge.front);let de=ue.length,pe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},Ae=new Float32Array(de*4),Fe=new Float32Array(de*4);ue.forEach((ae,ge)=>{S.compose(N.set(ae.x,ae.y,ae.z),g.identity(),B.set(ae.w,ae.h,ae.w)),S.toArray(pe.matrices,ge*16),pe.data.set(ae.plant,ge*4),pe.xs[ge]=ae.x,pe.ys[ge]=ae.y,pe.zs[ge]=ae.z,pe.sizes[ge*2]=ae.w,pe.sizes[ge*2+1]=ae.h,Ae.set(ae.clump,ge*4),Fe[ge*4]=ae.lie}),F("clumps",qe,v,pe,Uint32Array.from(pe.xs.keys()),$,{clumps:!0,total:de,over:1,leaves:null},[["iClump",Ae,4],["iLie",Fe,4]])}}vt();let co=(u,H)=>{let W=0,oe=u.length;for(;W<oe;){let ve=W+oe>>1;u[ve]<H?W=ve+1:oe=ve}return W};function Be(){for(let u of E){let H=u.clumps?u.total:me(u),W=u.leaves?Ie(u.leaves,u.leafShare):null;u.count=H;for(let oe of u.meshes)oe.count=co(oe.userData.ranks,H),W!==null&&oe.geometry.setDrawRange(0,W),oe.userData.on=oe.count>0,oe.visible=oe.userData.on}}let ot=0,ht=()=>ze.on&&(ot=performance.now()),wt=u=>a.define({tab:"Foliage",step:.01,...u});wt({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:kt,value:1,onChange:u=>(Me.reed=u,Be(),ht())}),wt({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:kt,value:Me.grass,onChange:u=>(Me.grass=u,Be(),ht())}),wt({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:Me.shrub,onChange:u=>(Me.shrub=u,Be(),ht())}),wt({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>p.uVegHeight.value=u}),wt({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>p.uVegVariation.value=u}),wt({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>p.uVegThrough.value=u}),wt({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>p.uVegBend.value=u}),wt({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(w.leftMass=u,Be(),ht())}),wt({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(w.bedPlumes=u,Be(),ht())}),wt({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>p.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:te.vegetation,onChange:u=>e.leveling()||(te.vegetation=u,Be(),ht())});let tr=(u,H,W,oe,ve)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:H,value:W(ze),...ve,onChange:$=>{e.leveling()||(oe(ze,$),ot=performance.now())}}),uo={unit:"m",min:5,max:400,step:5},rs=[["lod","Simpler plants with distance",u=>u.on,(u,H)=>u.on=!!H,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,H)=>u.reed[0]=H,uo],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,H)=>u.reed[1]=H,uo],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,H)=>u.grass[0]=H,uo],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,H)=>u.grass[1]=H,uo],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,H)=>u.shrub[0]=H,uo],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,H)=>u.shrub[1]=H,uo],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,H)=>u.mirror=H,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,H)=>u.clump=H,{min:2,max:12,step:1}]];for(let u of rs)tr(...u);Be();let va="";function wa(){let u=Math.max(1,p.uVegHeight.value),H=.3*p.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/s.WIND.speed),W=Math.max(1,e.uniforms.uGroundScale.value),oe=`${u.toFixed(2)} ${H.toFixed(2)} ${W.toFixed(2)}`;if(oe!==va){va=oe;for(let ve of T)ve.bound(u,H,W)}}wa();function Mo(){ot=0,vt(),Be(),va="",wa(),e.invalidate()}let is=()=>ht();return e.renderer.domElement.addEventListener("webglcontextrestored",is),{group:b,update(){let u=Ce();ze.on&&!ot&&Math.abs(Math.log2(u/$e))>.4&&(ot=performance.now()),ot&&(e.isShot||performance.now()-ot>250)&&Mo(),wa(),p.uVegPixel.value=u,x.uClumpLook.value.y=te.msaa?.15:.4},setQuality(u){te=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ze=Te(u.lod);for(let[H,,W]of rs)e.showQuality(`quality.${H}`,W(ze));Mo()},useLevels(u){return ze.on===u?!1:(ze.on=u,Mo(),!0)},tryLevels(u){let H=ze,W=Te(u);return JSON.stringify(W)===JSON.stringify(H)?null:(ze=W,Mo(),()=>{ze=H,Mo()})},levels:()=>({lod:ze,bakedAngle:$e,layers:Pe.layers,kinds:R.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(H=>({layer:H.layer,n:H.group.length,w:H.w,h:H.h,y0:H.y0,front:H.place.front,spread:H.place.spread,deep:H.place.deep,rise:H.place.rise}))})),entries:E.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>Pe.read(u)}),describe(){return E.map(u=>{let H=u.meshes[0],W=H.geometry,oe=Math.min(W.index.count,W.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:oe,tris:oe*u.count,pieces:u.meshes.length,reflected:H.layers.mask!==2,main:H.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",is),o.remove(b);for(let u of E)for(let H of u.meshes)H.geometry.dispose(),H.dispose();for(let u of R)u.wide?.dispose();Pe.dispose(),qe.dispose(),v.dispose(),y.dispose()}}}var ss={};ao(ss,{create:()=>x0});var qn={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},fa=.3,Un=-1.6,jt=8;async function Kn(e,t,o){let{THREE:s,groundHeight:a}=e,{x0:c,z0:r,w:i,h:n}=t,h=(t.x1-c)/i,l=(t.z1-r)/n,d=s.DataUtils.toHalfFloat,f=new Uint16Array(i*n),y=Math.ceil(i/jt),v=Math.ceil(n/jt),p=new Float32Array((y+1)*(v+1));for(let T=0;T<=v;T++){let w=r+Math.min(T*jt,n)*l;for(let m=0;m<=y;m++)p[T*(y+1)+m]=a(c+Math.min(m*jt,i)*h,w)}let x=d(fa);for(let T=0;T<v;T++){for(let w=0;w<y;w++){let m=T*(y+1)+w,z=p[m],M=p[m+1],S=p[m+y+1],g=p[m+y+2],C=Math.min(z,M,S,g),P=Math.max(z,M,S,g),N=Math.min(i,(w+1)*jt),B=Math.min(n,(T+1)*jt),R=C>=fa?x:P-C<1e-4&&P<-1?d(C):-1;for(let k=T*jt;k<B;k++){let D=k*i;if(R>=0){f.fill(R,D+w*jt,D+N);continue}let A=r+(k+.5)*l;for(let F=w*jt;F<N;F++){let V=a(c+(F+.5)*h,A);f[D+F]=d(V>fa?fa:V<Un?Un:V)}}}o&&await o()}let b=new s.DataTexture(f,i,n,s.RedFormat,s.HalfFloatType);b.minFilter=b.magFilter=s.LinearFilter,b.wrapS=b.wrapT=s.ClampToEdgeWrapping,b.generateMipmaps=!1,b.colorSpace=s.NoColorSpace,b.needsUpdate=!0;let E=new s.Vector4(c,r,1/(t.x1-c),1/(t.z1-r));return{texture:b,map:E}}async function jn(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(c=>setTimeout(c,0)),t=performance.now())},s=await Kn(e,qn.near,o),a=await Kn(e,qn.far,o);return{near:s,far:a,dispose(){s.texture.dispose(),a.texture.dispose()}}}var as={kMin:7,kMax:44};function $n(e,t=512){let{THREE:o,renderer:s}=e,a=e.rng("water-ripples"),c=new Float32Array(224),r=0;for(let p=0;p<56;p++){let x=7*Math.pow(6.285714285714286,(p+a())/56),b=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),E=Math.round(x*Math.cos(b)),T=Math.round(x*Math.sin(b));E===0&&T===0&&(E=1);let w=.7+.6*a();c.set([E,T,w,a()*Math.PI*2],p*4),r+=.5*w*w}for(let p=0;p<56;p++)c[p*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let n=new o.ShaderMaterial({uniforms:{uWaves:{value:c}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new o.Mesh(new o.PlaneGeometry(2,2),n);h.frustumCulled=!1;let l=new o.Scene;l.add(h);let d=new o.OrthographicCamera(-1,1,1,-1,0,1),f=s.getRenderTarget(),y=s.getActiveCubeFace(),v=s.getActiveMipmapLevel();return s.setRenderTarget(i),s.render(l,d),s.setRenderTarget(f,y,v),h.geometry.dispose(),n.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function Yn(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var d0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,f0=`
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
}`;function Xn(e){let{THREE:t,renderer:o}=e,s=new t.PerspectiveCamera;s.name="water mirror camera",s.matrixAutoUpdate=!1,s.layers.set(e.LAYERS.BOTH),s.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},c=new t.BufferGeometry;c.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=M=>new t.ShaderMaterial({defines:M,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:d0,fragmentShader:f0,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),n=r({}),h=new t.Mesh(c,n);h.frustumCulled=!1;let l=new t.Scene;l.add(h);let d=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:l,camera:d,mesh:h,materials:[i,n]});let f=null,y=null,v=null,p=[],x={w:0,h:0,samples:-1};function b(){for(let M of[f,y,v])M&&M.dispose();f&&f.depthTexture&&f.depthTexture.dispose(),f=y=v=null}function E(M,S,g){if(M=Math.max(8,Math.round(M)),S=Math.max(8,Math.round(S)),g=Math.max(0,Math.min(g|0,o.capabilities.maxSamples||0)),f&&x.w===M&&x.h===S&&x.samples===g)return;b(),x={w:M,h:S,samples:g};let C=new t.DepthTexture(M,S);f=new t.WebGLRenderTarget(M,S,{type:t.HalfFloatType,samples:g,depthBuffer:!0,stencilBuffer:!1,depthTexture:C,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),f.texture.name="water reflection",p=[{atlas:null,y:0,h:S}];let P=[0,0],N=S;for(let R=1;R<=6;R++){N=Math.max(1,Math.ceil(N/2));let k=R&1;p.push({atlas:k,y:P[k],h:N}),P[k]+=N+2}let B={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};y=new t.WebGLRenderTarget(M,Math.max(1,P[1]),B),v=new t.WebGLRenderTarget(M,Math.max(1,P[0]),B),y.scissorTest=v.scissorTest=!0,a.tRefl.value=f.texture,a.tPyrA.value=y.texture,a.tPyrB.value=v.texture,a.uLvl.value[0].set(1,0,.5/S,1-.5/S);for(let R=1;R<=6;R++){let k=p[R],D=(k.atlas?y:v).height;a.uLvl.value[R].set(k.h/D,k.y/D,(k.y+.5)/D,(k.y+k.h-.5)/D)}}function T(M,S){let g=M.matrixWorld.elements;s.matrix.set(-g[0],g[4],g[8],g[12],g[1],-g[5],-g[9],2*S-g[13],-g[2],g[6],g[10],g[14],0,0,0,1),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorld.copy(s.matrix),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.near=M.near,s.far=M.far,s.fov=M.fov,s.aspect=M.aspect;let C=s.projectionMatrix.copy(M.projectionMatrix),P=C.elements;for(let _ of[0,4,8,12,1,5,9,13])P[_]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(C).multiply(s.matrixWorldInverse),a.uReflInfo.value.set(.5*x.h*Math.abs(P[5]),x.h);let N=s.matrixWorld.elements,B=N[1],R=N[5],k=N[9],D=N[13]-S+.003,A=(Math.sign(B)+P[8])/P[0],F=(Math.sign(R)+P[9])/P[5],V=(1+P[10])/P[14],L=2/(B*A+R*F-k+D*V);P[2]=B*L,P[6]=R*L,P[10]=k*L+1,P[14]=D*L,s.projectionMatrixInverse.copy(C).invert(),i.uniforms.uProjXY.value.set(P[0],P[5],P[8],P[9]),i.uniforms.uProjZ.value.set(P[2],P[6],P[10],P[14])}let w=new t.Color;function m(M,S,g){if(!f)return!1;S.updateMatrixWorld();let C=S.matrixWorld.elements;if(C[13]<=g+.02)return!1;let P=S.projectionMatrix.elements,N=-Math.abs(C[1])*((1+Math.abs(P[8]))/P[0])-Math.abs(C[5])*((1+Math.abs(P[9]))/P[5])-C[9];if(S.isPerspectiveCamera&&N>=0)return!1;T(S,g);let B=o.getRenderTarget(),R=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),D=o.xr.enabled,A=o.shadowMap.autoUpdate,F=o.autoClear;o.getClearColor(w);let V=o.getClearAlpha(),L=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(f),o.clear(!0,!0,!1),e.culler.run(s),o.render(M,s),e.pass=L;for(let _=1;_<=6;_++){let G=p[_-1],O=p[_],U=_===1?f:G.atlas?y:v,K=O.atlas?y:v,X=_===1?i:n;X.uniforms.tSrc.value=U.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[_-1]),_===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=f.depthTexture),X.uniforms.uTexel.value=1/U.height,X.uniforms.uSide.value=_>=4?(_&1?1:-1)*.1*2**_/x.w:0,h.material=X,K.viewport.set(0,O.y,x.w,O.h),K.scissor.set(0,O.y,x.w,O.h),o.setRenderTarget(K),o.render(l,d)}}finally{e.pass=L,o.setRenderTarget(B,R,k),o.xr.enabled=D,o.shadowMap.autoUpdate=A,o.autoClear=F,o.setClearColor(w,V)}return!0}function z(){b(),c.dispose(),n.dispose(),i.dispose()}return{uniforms:a,mirror:s,setSize:E,render:m,dispose:z,levels:6,overscan:1.08,get target(){return f},get atlases(){return[y,v]}}}var Zn=`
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
`,m0=`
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
}`,p0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${Zn}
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
}`,g0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${Zn}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,v0=`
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
}`,io={VERT:m0,WATER_FRAG:p0,LAND_FRAG:g0,BED_FRAG:v0};var lo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],Qn=680,w0=.22,je={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function y0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],s=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let n of t)s.set([n,0,i],3*a++);let c=[];for(let i=0;i<o.length-1;i++)for(let n=0;n<t.length-1;n++){let h=i*t.length+n,l=h+t.length;c.push(h,l,h+1,h+1,l,l+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(s,3)),r.setIndex(c),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function x0(e){let{THREE:t,scene:o,params:s,uniforms:a,LAYERS:c}=e,r=e.CONFIG.LEVELS.water,i=await jn(e),n=$n(e),h=Xn(e),l={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},d={...a,...l,...h.uniforms,tRipple:{value:n.texture},uLayerMat:{value:lo.map(()=>new t.Vector4)},uLayerOff:{value:lo.map(()=>new t.Vector2)},uLayerAxis:{value:lo.map(()=>new t.Vector4)},uLayerAmp:{value:lo.map(g=>g.amp)},uLayerSwell:{value:lo.map(g=>g.swell)},uLayerLane:{value:lo.map(g=>g.lane)},uReflection:{value:je.reflection},uDistortion:{value:je.distortion},uRoughness:{value:je.roughness},uBrightness:{value:je.brightness},uDepthDarkening:{value:je.depthDarkening},uPatches:{value:je.patches},uLanes:{value:je.lanes},uWavelets:{value:je.wavelets},uStreaks:{value:je.streaks},uFarGold:{value:je.farGold},uNearRed:{value:je.nearRed},uFarPale:{value:je.farPale},uLineThin:{value:je.lineThin},uMillMirror:{value:je.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...je.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(Qn,0)},uDebug:{value:+(e.options?.wdebug||0)}},f=y0(t),y=new t.ShaderMaterial({name:"water",uniforms:d,vertexShader:io.VERT,fragmentShader:io.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),v=new t.Mesh(f,y);v.name="water",v.position.y=r,v.frustumCulled=!1,v.renderOrder=-500,v.layers.set(c.MAIN_ONLY);let p=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...l},vertexShader:io.VERT,fragmentShader:io.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),x=new t.Mesh(f,p);x.name="water land mask",x.position.y=r+.02,x.frustumCulled=!1,x.layers.set(c.REFLECTION_ONLY);let b=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:l.uGroundColor},vertexShader:io.VERT,fragmentShader:io.BED_FRAG,toneMapped:!1}),E=new t.Mesh(f,b);E.name="water bed",E.position.y=r-.12,E.frustumCulled=!1,E.renderOrder=11,E.layers.set(c.MAIN_ONLY),o.add(E,v,x);let T=(g,C,P)=>s.define({id:`water.${g}`,tab:"Water",label:C,...P});T("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:je.reflection,onChange:g=>d.uReflection.value=g}),T("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:je.brightness,onChange:g=>d.uBrightness.value=g}),T("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:je.roughness,onChange:g=>d.uRoughness.value=g}),T("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:je.distortion,onChange:g=>d.uDistortion.value=g}),T("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:je.rippleSize}),T("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:je.rippleSpeed}),T("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:je.patches,onChange:g=>d.uPatches.value=g}),T("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:je.lanes,onChange:g=>d.uLanes.value=g}),T("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:je.wavelets,onChange:g=>d.uWavelets.value=g}),T("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:je.streaks,onChange:g=>d.uStreaks.value=g}),T("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:je.lineThin,onChange:g=>d.uLineThin.value=g}),T("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:je.farGold,onChange:g=>d.uFarGold.value=g}),T("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:je.nearRed,onChange:g=>d.uNearRed.value=g}),T("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:je.farPale,onChange:g=>d.uFarPale.value=g}),T("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:je.millMirror,onChange:g=>d.uMillMirror.value=g}),T("tint","Water color",{group:"Depth",type:"color",value:[...je.tint],scale:.25,onChange:g=>d.uTint.value.setRGB(g[0],g[1],g[2])}),T("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:je.depthDarkening,onChange:g=>d.uDepthDarkening.value=g});let w=g=>g-Math.floor(g),m=Math.sqrt(as.kMin*as.kMax);function z(g){let C=a.uWindDir.value,P=Math.atan2(C.y,C.x),N=s.get("water.rippleSize"),B=s.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));lo.forEach((k,D)=>{let A=P+k.rot,F=Math.cos(A),V=Math.sin(A),L=k.tile*N;d.uLayerAxis.value[D].set(F,V,-V,F),d.uLayerMat.value[D].set(F/L,V/L,-V/L,F/L);let _=Yn(L/m)*B*k.pace;d.uLayerOff.value[D].set(w(k.u0-_*g/L),k.v0)});let R=g*a.uWindSpeed.value*.1;d.uPatchMap.value.set(C.x*R,C.y*R,Math.max(.5,Math.sqrt(N))),d.uFray.value.set(Qn/Math.sqrt(N),g*w0*B)}function M(){let g=e.quality;h.setSize(e.size.width*g.reflectionScale,e.size.height*g.reflectionScale,Math.min(4,Math.max(2,g.msaa)))}M(),s.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:g=>e.leveling()||(e.quality.reflectionScale=g,M(),S=!1)}),z(0);let S=!1;return{mesh:v,reflection:h,framesToConverge:1,update(g,C){z(C)},prerender(){let g=e.camera.projectionMatrix.elements;if(d.uMainProj.value.set(g[0],g[5]),!(e.skipMirror&&S)){v.visible=!1,E.visible=!1;try{S=h.render(o,e.camera,r)}finally{v.visible=!0,E.visible=!0}}},resize(){M(),S=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),M(),S=!1},dispose(){o.remove(E,v,x),f.dispose(),y.dispose(),p.dispose(),b.dispose(),h.dispose(),n.dispose(),i.dispose()}}}var{FRAME:qo,CAMERA:Et,SUN:ma,WIND:pa,ATMOSPHERE:Ft,LIGHT:Jn,POST:Rt,QUALITY:ko}=$o,bt=Math.PI/180,$t=["sky","terrain","windmills","vegetation","water"],b0={sky:Fa,terrain:Ba,windmills:Oa,vegetation:os,water:ss},k0=Oe.REVISION,ns=["low","medium","high"];function er(e,t){let o=ko[e];if(!o||!t)return null;let s=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(s,2560/Math.max(t.width||1,t.height||1,1),4)}function M0(e){let t=[...Object.keys(go),...ha].flatMap(o=>["albedo","normal","rough"].map(s=>`${o}_${s}.webp`));return Promise.all(t.map(o=>new Promise(s=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>s(a),a.src=e+o})))}async function S0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(I=>setTimeout(I,0))),s=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),c=ko[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(g.quality.msaa=r>1?Math.min(4,Math.round(r)):0)};xs(Us);let n=vs(),h=n.uniforms,l=Ts(),d={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function f(){d.taken||(d.taken=!0,d.autoClear=t.autoClear,t.getClearColor(d.color),d.alpha=t.getClearAlpha(),d.autoReset=t.info.autoReset,d.toneMapping=t.toneMapping,d.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function y(){d.taken&&(d.taken=!1,t.autoClear=d.autoClear,t.setClearColor(d.color,d.alpha),t.info.autoReset=d.autoReset,t.toneMapping=d.toneMapping,t.setRenderTarget(d.target))}f();let v=new Oe.Scene,p=null,x=I=>{let Z=q=>{if(q!==p){I(q);for(let ne of q.children)Z(ne)}};Z(v)},b=new Oe.PerspectiveCamera(Et.fovY,qo.aspect,Et.near,Et.far);b.rotation.order="YXZ";let E={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};b.layers.enable(E.MAIN_ONLY);let T=new Oe.DirectionalLight(16777215,0);v.add(T,T.target);let w=new Oe.HemisphereLight(16777215,7829367,0);v.add(w);let m=Es(t,l,{skyMask:!0}),z=new Oe.TextureLoader;z.setCrossOrigin("anonymous");let M=[],S=[],g={THREE:Oe,CONFIG:$o,renderer:t,scene:v,camera:b,params:l,shared:n,uniforms:h,options:{},isShot:!1,embedded:!0,LAYERS:E,pass:"main",culler:As(Oe),eye:{x:Et.position[0],z:Et.position[2],facing:Et.yawDeg*bt},quality:{...ko[c]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:T,fillLight:w,rng:Ss,applyHaze:I=>Zo(I,n),addSharedUniforms:I=>ks(I,n),windStrengthAt:(I,Z)=>Ms(n,I,Z),groundHeight:sa,groundKind:Ea,ground:{height:sa,kind:Ea,pathMask:aa,millLandDistance:Ra,shoreWobble:oa,noise2:Gs},loadTexture(I,Z={}){let q,ne=new Promise(Xe=>q=Xe),fe=z.load(e.textureBase+I,q,void 0,()=>{console.warn(`Kinderdijk scene: texture ${I} did not load`),q()});return M.push(ne),S.push(fe),fe.colorSpace=Z.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,fe.wrapS=fe.wrapT=Oe.RepeatWrapping,Z.repeat&&fe.repeat.set(Z.repeat[0],Z.repeat[1]),fe.anisotropy=Z.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),fe},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){g.accumEpoch++,g.accumFrame=0},refreshMaterials(){x(I=>{if(I.material)for(let Z of Array.isArray(I.material)?I.material:[I.material])Z&&!Z.userData.noHaze&&Zo(Z,n)})}};i(),T0(g);let C=!1;g.leveling=()=>C,g.showQuality=(I,Z)=>{l.setDefault(I,Z);let q=C;C=!0,l.set(I,Z),C=q};let P=e.view||{},N=I=>I&&I.width>0&&I.height>0?{w:Math.round(I.width),h:Math.round(I.height)}:null,B={cssW:P.width>0?P.width:2,cssH:P.height>0?P.height:2,dpr:P.dpr||1,most:P.most>0?P.most:1/0,share:1,out:N(P.out)},R=null;function k(I){let Z=er(c,{width:B.cssW,height:B.cssH,dpr:B.dpr,coarse:e.coarse}),q=Math.min(Z,B.most),ne=Math.max(2,Math.round(B.cssW*q)),fe=Math.max(2,Math.round(B.cssH*q)),Xe=B.out?Math.max(ne,B.out.w):ne,tt=B.out?Math.max(fe,B.out.h):fe;if(!I&&ne===g.size.width&&fe===g.size.height&&m.sceneTarget){m.setShare(B.share),R&&(R.width!==Xe||R.height!==tt)&&R.setSize(Xe,tt);return}g.size.width=ne,g.size.height=fe,m.setSize(ne,fe,g.quality.msaa,g.quality.drawScale),m.setShare(B.share),R?R.setSize(Xe,tt):(R=new Oe.WebGLRenderTarget(Xe,tt,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),R.texture.name="kinderdijk output"),b.aspect=B.cssW/B.cssH;for(let $e of $t)g.modules[$e]?.resize?.(ne,fe);g.invalidate()}let D=I=>b.aspect>qo.aspect?2*Math.atan(Math.tan(I*bt/2)*qo.aspect/b.aspect)/bt:I;function A(){b.position.set(l.get("cam.x"),l.get("cam.y"),l.get("cam.z")),b.rotation.set(l.get("cam.pitch")*bt,l.get("cam.yaw")*bt,0);let I=l.get("cam.fov"),Z=I;b.aspect>qo.aspect&&(Z=2*Math.atan(Math.tan(I*bt/2)*qo.aspect/b.aspect)/bt),b.fov!==Z&&(b.fov=Z),b.updateProjectionMatrix(),b.updateMatrixWorld(!0)}let F=null,V=null,L=!1;function _(){if(!L){L=!0,f();for(let I of $t)g.modules[I]?.dispose?.();F&&F.dispose(),V&&V.before(b,null,!1),p&&v.remove(p),p=null,x(I=>{if(I.geometry&&I.geometry.dispose(),I.material)for(let Z of Array.isArray(I.material)?I.material:[I.material])Z&&Z.dispose()});for(let I of S)I.dispose();m.dispose(),R&&R.dispose(),f(),y()}}e.onTeardown&&e.onTeardown(_);let G=async()=>{if(y(),await o(),L||a())throw new Error("Kinderdijk scene: the build was called off");f()},O=new Set;function U(){try{g.refreshMaterials(),t.setRenderTarget(m.sceneTarget);for(let I of t.compile(v,b))O.add(I);for(let{root:I,camera:Z,mesh:q,materials:ne,compile:fe}of[...g.passes.splice(0),...m.passes()]){if(fe){fe();continue}let Xe=q.material;for(let tt of ne)O.has(tt)||(q.material=tt,t.compile(I,Z),O.add(tt));q.material=Xe}}catch(I){console.warn("Kinderdijk scene: shaders are built by the first frame instead",I)}t.setRenderTarget(null)}g.buildShader=(I,Z)=>{try{Zo(I,n),t.setRenderTarget(m.sceneTarget),t.compile(new Oe.Mesh(Z,I),b,v),O.add(I)}catch(q){console.warn("Kinderdijk scene: a shader is built later instead",q)}t.setRenderTarget(null)};async function K(){let I=new Set(O);for(;;){for(let Z of I)(t.properties.get(Z).currentProgram?.isReady()??!0)&&I.delete(Z);if(!I.size)return;await G()}}let X=$t.length+3;g.mirrorNeed=Ws(g);try{k(!0),A();let I=0;s(I,X),U();for(let Z of $t)await G(),g.modules[Z]=await b0[Z].create(g)||{},U(),s(++I,X);F=Ks(g),V=qs(g),U()}catch(I){throw _(),I}let re=()=>{C||(g.quality.drawScale=l.get("quality.temporal")?l.get("quality.drawScale"):null,f(),k(!0),y())};l.on("quality.temporal",re),l.on("quality.drawScale",re),l.on("quality.still",I=>C||(g.quality.still=I)),l.onAny(I=>{I.startsWith("tools.")&&I!=="tools.quality"||(g.invalidate(),I.startsWith("cam.")||g.lookEpoch++,(I.startsWith("light.sun")||I.startsWith("sky.")||I==="light.ambient")&&(g.envDirty=!0))});let ie={0:"off",2:"2x",4:"4x"};function te(I,Z){if(!ko[I])return!1;Z&&Z.samples!==void 0&&(r=Z.samples),c=I,Object.assign(g.quality,ko[I]),i(),g.showQuality("quality.pixelRatio",g.quality.pixelRatio),g.showQuality("quality.msaa",ie[g.quality.msaa]||"off"),g.showQuality("quality.temporal",g.quality.drawScale!==null),g.showQuality("quality.still",!!g.quality.still),g.quality.drawScale!==null&&g.showQuality("quality.drawScale",g.quality.drawScale),f();for(let q of $t)g.modules[q]?.setQuality?.(g.quality);return k(!0),!0}let Me=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Ie=new Oe.Matrix4,me=-1,Te=-1,ze=0,Pe=0,qe={calls:0,triangles:0};function Le(I,Z,q=!1){g.time=Z,h.uTime.value=Z,A(),b.updateMatrixWorld();let ne=!Me.equals(b.matrixWorld)||!Ie.equals(b.projectionMatrix),fe=me===g.accumEpoch&&!ne,Xe=Math.abs(Z-ze)>.5?0:Te!==g.lookEpoch?3:void 0;Te=g.lookEpoch,h.uMoved.value.set(ze,g.size.width),ze=Z,Me.copy(b.matrixWorld),Ie.copy(b.projectionMatrix),me=g.accumEpoch,g.skipMirror=fe&&(g.frame&1)===1&&!F.active,t.info.reset(),g.mirrorNeed.update(b,h.uGroundScale.value===1&&(!l.has("terrain.treeLine")||l.get("terrain.treeLine")===1)),F.update(b);for(let $e of $t)g.modules[$e]?.update?.(I,Z);for(let $e of $t)g.modules[$e]?.prerender?.(g);g.culler.run(b);let tt=V.before(b,m.temporal,!ne&&Xe===void 0);m.render(v,b,{grainSeed:g.frame%97,bloom:g.quality.bloom,keepBloom:fe&&(g.frame&1)===0,moved:ne,restart:Xe,gathering:h.uGather,rotors:g.modules.windmills?.rotors,output:R,hold:q}),tt&&tt(),qe.calls=t.info.render.calls,qe.triangles=t.info.render.triangles,g.frame++,g.accumFrame++}try{if(y(),await Promise.all(M),L||a())throw new Error("Kinderdijk scene: the build was called off");f(),await K(),s($t.length+1,X);for(let I=0;I<S.length;I++)await G(),S[I].image&&t.initTexture(S[I]),s($t.length+1+(I+1)/S.length,X);await G(),Le(0,0),s(X,X),y()}catch(I){throw _(),I}let We=()=>{let I=h.uSunDir.value,Z=I.clone().transformDirection(b.matrixWorldInverse);return{sunDir:[I.x,I.y,I.z],sunView:[Z.x,Z.y,Z.z],sun:[h.uSunColor.value.r,h.uSunColor.value.g,h.uSunColor.value.b],ambient:h.uAmbient.value,haze:h.uHaze.value.x,glare:l.has("light.glare")?l.get("light.glare"):Rt.glare}};A(),b.updateMatrixWorld();let be=We(),le={fov:so.fovY,matrixWorld:b.matrixWorld.clone()},Ce=new Oe.Matrix4;return{ctx:g,params:l,get quality(){return c},setQuality(I){if(L)return!1;let Z=te(I);return y(),Z},resize(I,Z,q,ne,fe){L||!(I>0&&Z>0)||(B.cssW=I,B.cssH=Z,B.dpr=q||1,B.most=ne>0?ne:1/0,B.out=N(fe),f(),k(!1),y())},setShare(I){I=Math.round(Math.min(1,Math.max(.5,I))*100)/100,I!==B.share&&(B.share=I,m.setShare(I))},get share(){return B.share},setFlock(I){F.setTexture(I)},world(I){if(L)return;let Z=Math.min(.1,Math.max(0,I||0));Pe+=Z,f(),Le(Z,Pe,!0),y()},veil(){if(L||!m.held)return null;f();let I=m.veil();return y(),I},finish(I){L||!m.held||(f(),t.info.reset(),m.finish(I||null),qe.calls+=t.info.render.calls,qe.triangles+=t.info.render.triangles,y())},hdr:{get texture(){return m.held?m.held.picture:null},get width(){return g.size.width},get height(){return g.size.height}},depth:{get texture(){let I=m.sceneTarget&&m.sceneTarget.depthTexture;return I||null},get width(){return m.sceneTarget?m.sceneTarget.width:0},get height(){return m.sceneTarget?m.sceneTarget.height:0},near:so.near,far:so.far},get light(){return{...We(),was:be}},get solids(){return g.modules.windmills?g.modules.windmills.solids():[]},adopt(I){L||(p&&p!==I&&v.remove(p),p=I||null,p&&v.add(p))},get built(){return{camera:le.matrixWorld.elements.slice()}},get lens(){let I=1/Math.tan(D(le.fov)*bt/2);return{x:I/b.aspect,y:I}},get cameraMoved(){b.updateMatrixWorld();let I=Math.tan(le.fov*bt/2)/Math.tan(l.get("cam.fov")*bt/2);Ce.copy(b.matrixWorldInverse).multiply(le.matrixWorld);let Z=Math.abs(I-1)<1e-6;for(let q=0;Z&&q<16;q++)Z=Math.abs(Ce.elements[q]-(q%5===0?1:0))<1e-6;return Z?null:{view:Ce.elements.slice(),zoom:I}},frame(I){if(L)return;let Z=Math.min(.1,Math.max(0,I||0));Pe+=Z,f(),Le(Z,Pe),y()},output:{get texture(){return R.texture},get width(){return R.width},get height(){return R.height}},glare:{get texture(){return m.bloomTexture?m.bloomTexture:null},get keep(){return 1-l.get("light.glare")*2.3},get exposure(){return l.get("light.exposure")}},get grade(){return{exposure:l.get("light.exposure"),contrast:l.get("light.contrast"),saturation:l.get("light.saturation")}},setting(I,Z){return Z!==void 0&&l.set(I,Z),l.get(I)},stats(){return{time:Pe,calls:qe.calls,triangles:qe.triangles,size:{...g.size},quality:c,share:B.share,programs:t.info.programs?.length??0}},speedSteps(){if(L)return[];let I=g.modules,Z=()=>{g.lookEpoch++,g.invalidate()},q=Be=>!Be||!Be.visible?null:(Be.visible=!1,()=>Be.visible=!0),ne=(Be,ot)=>{if(!Be||!Be[ot])return null;let ht=Be[ot];return Be[ot]=()=>{},()=>Be[ot]=ht},fe=(Be,ot)=>{let ht=g.quality[Be];return ht===ot?null:(g.quality[Be]=ot,()=>g.quality[Be]=ht)},Xe=(...Be)=>Be.some(Boolean)?()=>Be.forEach(ot=>ot&&ot()):null,tt=Be=>Be?(f(),k(!0),y(),()=>{Be(),f(),k(!0),y()}):null,$e=Be=>()=>g.quality.drawScale===null||B.share!==1?null:(m.setShare(Be),()=>m.setShare(B.share)),vt=ns[ns.indexOf(c)-1];return[["without plants",()=>q(I.vegetation?.group)],["every plant whole",()=>I.vegetation?.useLevels?.(!1)?()=>I.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${vt})`,()=>vt&&I.vegetation?.tryLevels?I.vegetation.tryLevels(ko[vt].lod):null],["without mills",()=>q(I.windmills?.group)],["without ground",()=>q(I.terrain?.ground)],["without water",()=>Xe(q(I.water?.mesh),ne(I.water,"prerender"))],["water mirror image held",()=>ne(I.water,"prerender")],["still parts drawn every frame",()=>fe("still",!1)],["clouds held",()=>ne(I.sky,"prerender")],["clouds worked out every second frame",()=>(g.quality.cloudEvery||1)===1?fe("cloudEvery",2):null],["without glare",()=>fe("bloom",!1)],["scene without edge smoothing",()=>tt(g.quality.msaa?fe("msaa",0):null)],["scene drawn at 70% size",$e(.7)],["scene drawn at 50% size",$e(.5)]].map(([Be,ot])=>({name:Be,apply(){let ht=ot();return ht?(Z(),()=>{ht(),Z()}):null}}))},dispose:_}}function T0(e){let{params:t,uniforms:o,sunLight:s}=e,a=l=>t.define(l),c=l=>[l[0],l[1],l[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:c(Ft.zenith),scale:.5,onChange:l=>o.uSkyZenith.value.setRGB(...l)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:c(Ft.mid),scale:1.5,onChange:l=>o.uSkyMid.value.setRGB(...l)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:c(Ft.horizon),scale:3,onChange:l=>o.uSkyHorizon.value.setRGB(...l)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:c(Ft.glow),scale:4,onChange:l=>o.uGlowColor.value.setRGB(...l).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:l=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(l)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Ft.glowWidthDeg,onChange:l=>o.uGlowShape.value.x=l*bt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Ft.glowHeightDeg,onChange:l=>o.uGlowShape.value.y=Math.sin(l*bt)});let r=()=>ws(o,Ft.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Ft.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Ft.haze,show:l=>ys(Ft.hazeDensity*l),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Ft.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:l=>o.uHazeTint.value.setRGB(...l)}),r();let i=()=>{let l=t.get("light.sunHeight");o.uSunDir.value.set(...To(t.get("light.sunDirection"),l));let d=t.get("light.sunColor");o.uSunColor.value.setRGB(d[0],d[1],d[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(l+.5)/4));s.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,s.color.setRGB(d[0],d[1],d[2]),s.position.copy(o.uSunDir.value).multiplyScalar(500),s.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:ma.elevationDeg,onChange:i}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:ma.azimuthDeg,onChange:i}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:c(ma.color),onChange:i}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:ma.intensity,onChange:i}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:l=>(o.uAmbient.value=l,e.scene.environmentIntensity=l)});let n=()=>{let l=t.get("light.fillColor"),d=t.get("light.fill");e.fillLight.color.setRGB(l[0],l[1],l[2]),e.fillLight.groundColor.setRGB(l[0]*.42,l[1]*.4,l[2]*.32),e.fillLight.intensity=d*Math.PI,o.uFillLight.value.setRGB(l[0]*d,l[1]*d,l[2]*d)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:Jn.fill,onChange:n}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:c(Jn.fillColor),onChange:n}),n(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Rt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Rt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Rt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Rt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Rt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Rt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Rt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Rt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Rt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Rt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Rt.grainColor}),i();let h=Math.atan2(pa.dir[0],pa.dir[1])/bt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:pa.speed,onChange:l=>o.uWindSpeed.value=l}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(h),onChange:l=>o.uWindDir.value.set(Math.sin(l*bt),Math.cos(l*bt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:pa.gust,onChange:l=>o.uWindGust.value.x=l}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:l=>o.uGroundScale.value=l}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Et.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Et.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Et.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Et.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Et.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Et.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return dr(z0);})();
