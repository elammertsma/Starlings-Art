var KinderdijkScene=(()=>{var hr=Object.create;var Zo=Object.defineProperty;var dr=Object.getOwnPropertyDescriptor;var fr=Object.getOwnPropertyNames;var mr=Object.getPrototypeOf,pr=Object.prototype.hasOwnProperty;var gr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},io=(e,t)=>{for(var o in t)Zo(e,o,{get:t[o],enumerable:!0})},ps=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of fr(t))!pr.call(e,a)&&a!==o&&Zo(e,a,{get:()=>t[a],enumerable:!(s=dr(t,a))||s.enumerable});return e};var eo=(e,t,o)=>(o=e!=null?hr(mr(e)):{},ps(t||!e||!e.__esModule?Zo(o,"default",{value:e,enumerable:!0}):o,e)),vr=e=>ps(Zo({},"__esModule",{value:!0}),e);var Wt=gr((F0,gs)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");gs.exports=THREE});var D0={};io(D0,{QUALITY_NAMES:()=>cs,REVISION:()=>z0,create:()=>R0,pictureScale:()=>rr,preload:()=>C0});var qe=eo(Wt());var Qo={};io(Qo,{ATMOSPHERE:()=>Bt,CAMERA:()=>lo,FRAME:()=>wr,LANDMARKS:()=>Sr,LAYOUT:()=>Ft,LEVELS:()=>Ot,LIGHT:()=>br,MILLS:()=>xr,MILL_HUB_OFFSET:()=>Ma,MILL_SHAFT_TILT_DEG:()=>vs,POST:()=>kr,QUALITY:()=>Mr,SEED:()=>Sa,SUN:()=>go,WIND:()=>to,cameraForward:()=>yr,millFrame:()=>Tr,sunDirection:()=>Do});var wr={width:2752,height:1536,aspect:1.7916666666666667},lo={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function yr(e=lo.yawDeg,t=lo.pitchDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var go={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function Do(e=go.azimuthDeg,t=go.elevationDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var to={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Ot={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Ft={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},vs=13,Ma=3.6,xr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Bt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},br={fill:.18,fillColor:[.8,.9,1]},kr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},Mr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:1.5},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:1.5},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1.5},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},Sa=20261222,Sr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function Tr(e){let t=e.yawDeg*Math.PI/180,o=vs*Math.PI/180,s=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:s,base:[e.x,e.ground,e.z],hub:[e.x+s[0]*Ma,e.ground+e.hub,e.z+s[2]*Ma]}}var ft=eo(Wt());var ws=Math.PI/180,vo=`
float kdDither() {
  return 0.04 + 0.92 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + fract(uGather));
}`;function bs(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new ft.Vector2(0,1)},uWindDir:{value:new ft.Vector2(to.dir[0],to.dir[1])},uWindSpeed:{value:to.speed},uWindGust:{value:new ft.Vector3(to.gust,to.gustScale,to.gustSpeed)},uSunDir:{value:new ft.Vector3(...Do())},uSunColor:{value:new ft.Color(...go.color).multiplyScalar(go.intensity)},uAmbient:{value:1},uFillLight:{value:new ft.Color(0,0,0)},uSkyZenith:{value:new ft.Color(...Bt.zenith)},uSkyMid:{value:new ft.Color(...Bt.mid)},uSkyHorizon:{value:new ft.Color(...Bt.horizon)},uGlowColor:{value:new ft.Color(...Bt.glow)},uGlowShape:{value:new ft.Vector2(Bt.glowWidthDeg*ws,Math.sin(Bt.glowHeightDeg*ws))},uHaze:{value:new ft.Vector2(Bt.hazeDensity,Bt.hazeHeight)},uHazeTint:{value:new ft.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function ks(e,t,o,s){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-s)*o}function Ms(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var zr=`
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
`,Rr=`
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
`,ys=!1;function Ss(e){ys||(ys=!0,ft.ShaderChunk.kd_shared_pars=zr,ft.ShaderChunk.kd_wind=Cr,ft.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,ft.ShaderChunk.kd_haze=Rr)}function ta(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,s=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,c){o&&o.call(this,a,c),Object.assign(a.uniforms,Ts(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(s?s():"")+"|kdHaze"},e.needsUpdate=!0,e}function Ts(e,t){let o={};for(let s in e)s in t||(o[s]=e[s]);return o}function zs(e,t){Object.assign(e.uniforms,Ts(t.uniforms,e.uniforms))}function Jo(e){return e-Math.floor(e)}function ea(e,t){let o=Jo(e*.1031),s=Jo(t*.1031),a=Jo(e*.1031),c=o*(s+33.33)+s*(a+33.33)+a*(o+33.33);return o+=c,s+=c,a+=c,Jo((o+s)*a)}function xs(e,t){let o=Math.floor(e),s=Math.floor(t),a=e-o,c=t-s,r=a*a*(3-2*a),l=c*c*(3-2*c),n=ea(o,s),h=ea(o+1,s),i=ea(o,s+1),d=ea(o+1,s+1);return n+(h-n)*r+(i-n)*l+(n-h-i+d)*r*l}function Cs(e,t,o,s=e.uniforms.uTime.value){let a=e.uniforms,c=s*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*c)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*c)/a.uWindGust.value.y,n=xs(r,l)*.65+xs(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*n)}function Rs(e=""){let t=Sa>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,s=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return s.range=(a,c)=>a+(c-a)*s(),s.int=(a,c)=>Math.floor(s.range(a,c+1)),s.gauss=()=>{let a=0,c=0;for(;a===0;)a=s();for(;c===0;)c=s();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*c)},s.pick=a=>a[Math.floor(s()*a.length)],s}var Er=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality"];function Es(){let e=new Map,t=new Map,o=new Set;function s(p){if(e.has(p.id))throw new Error(`Parameter defined twice: ${p.id}`);if(!Er.includes(p.tab))throw new Error(`Unknown tab "${p.tab}" for ${p.id}`);let y={type:"range",...p};return y.default=Ta(p.default!==void 0?p.default:y.value),e.set(y.id,y),y.onChange&&l(y.id,y.onChange),y}function a(p){let y=e.get(p);if(!y)throw new Error(`Unknown parameter: ${p}`);return y.value}function c(p,y,b={}){let D=e.get(p);if(!D)return!1;if(D.type==="range"){if(y=Number(y),!Number.isFinite(y))return!1;b.unclamped||(y=Math.min(D.max,Math.max(D.min,y)))}return D.value=y,b.silent||r(p,y),!0}function r(p,y){let b=t.get(p);if(b)for(let D of b)D(y,p);for(let D of o)D(p,y)}function l(p,y){return t.has(p)||t.set(p,new Set),t.get(p).add(y),()=>t.get(p).delete(y)}function n(p){return o.add(p),()=>o.delete(p)}function h(p){let y=e.get(p);y&&y.type==="button"&&r(p,!0)}function i(p){for(let y of e.values())p&&y.tab!==p||y.type==="button"||y.type==="readout"||y.noReset||c(y.id,Ta(y.default))}function d(p=!1){let y={};for(let b of e.values())b.type==="button"||b.type==="readout"||b.noExport||p&&JSON.stringify(b.value)===JSON.stringify(b.default)||(y[b.id]=b.value);return y}function f(p){for(let y in p)e.has(y)&&c(y,p[y])}function w(p){let y=[...e.values()].filter(b=>!p||b.tab===p);return p?y.sort((b,D)=>(b.order||0)-(D.order||0)):y}function m(p,y){let b=e.get(p);b&&(b.default=Ta(y))}return{define:s,get:a,set:c,on:l,onAny:n,press:h,reset:i,exportValues:d,importValues:f,list:w,setDefault:m,has:p=>e.has(p)}}function Ta(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var at=eo(Wt());var st=eo(Wt()),As=16;function Ds(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}var Dr=Array.from({length:As},(e,t)=>[Ds(t+1,2)-.5,Ds(t+1,3)-.5]),Ar=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Lr=`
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
}`;function Ls(e){let t=new st.ShaderMaterial({vertexShader:Ar,fragmentShader:Lr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new st.Vector3},uHub:{value:Array.from({length:5},()=>new st.Vector2)},uTurn:{value:Array.from({length:5},()=>new st.Vector4)},uFull:{value:new st.Vector2(1,1)},uSmall:{value:new st.Vector2(1,1)},uShift:{value:new st.Vector2},uTake:{value:new st.Vector4(.2,1,0,1.25)},uUnproject:{value:new st.Matrix4},uPastVP:{value:new st.Matrix4},uEye:{value:new st.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new st.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,s=[],a=0,c=0,r=0,l=new st.Matrix4,n=new st.Matrix4,h=[];function i(d){let{x:f,y:w}=o.uFull.value;d.forEach((m,p)=>{if(p>=o.uHub.value.length)return;let y=m.rotation.z,b=Math.atan2(Math.sin((h[p]??y)-y),Math.cos((h[p]??y)-y));h[p]=y;let D=n.multiplyMatrices(l,m.parent.matrixWorld).elements,T=(P,V)=>{let q=D[3]*P+D[7]*V+D[15];return[((D[0]*P+D[4]*V+D[12])/q*.5+.5)*f,((D[1]*P+D[5]*V+D[13])/q*.5+.5)*w]},v=T(0,0),g=T(1,0),L=T(0,1),S=g[0]-v[0],z=L[0]-v[0],x=g[1]-v[1],E=L[1]-v[1],G=S*E-z*x||1e-9,W=Math.cos(b)-1,N=Math.sin(b),k=E/G,R=-z/G,F=-x/G,M=S/G,C=W*k-N*F,H=W*R-N*M,A=N*k+W*F,_=N*R+W*M;o.uHub.value[p].set(v[0],v[1]),o.uTurn.value[p].set(S*C+z*A,S*H+z*_,x*C+E*A,x*H+E*_)})}return{material:t,uniforms:o,setSize(d,f){this.release();let w={type:st.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:st.LinearFilter,magFilter:st.LinearFilter,generateMipmaps:!1};s=[new st.WebGLRenderTarget(d,f,w),new st.WebGLRenderTarget(d,f,w)],o.uFull.value.set(d,f)},get dither(){return r*.618034%1},restart(d=0){c=Math.min(c,d)},shift(d,f,w){let m=Dr[r%As];r++,o.uShift.value.set(m[0],m[1]),o.uSmall.value.set(f,w);let p=d.projectionMatrix.elements;return p[8]-=2*m[0]/f,p[9]-=2*m[1]/w,o.uShift.value},gather(d,f,w,m,p,y=null){return o.tNow.value=d,o.tDepth.value=y,o.uSky.value=y?1:0,o.uRange.value.set(w.near,w.far),o.tPast.value=s[a].texture,o.uTake.value.y=1/(c+1)>.06?1/(c+1):0,o.uTake.value.z=m&&c>0?1:0,l.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),i(p),o.tBefore.value=f,o.uShiftBefore.value.z=m||c===0||!f?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(w.matrixWorld),e(t,s[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,c++,s[a].texture},release(){for(let d of s)d.dispose();s=[],c=0},dispose(){this.release(),t.dispose()}}}var Fr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Pr=`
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
}`,_r=`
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
}`,Gr=`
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
}`;function Fs(e,t,o={}){let s=new at.Mesh(new at.PlaneGeometry(2,2),null);s.frustumCulled=!1;let a=new at.Scene;a.add(s);let c=new at.OrthographicCamera(-1,1,1,-1,0,1),r=(M,C)=>new at.ShaderMaterial({vertexShader:Fr,fragmentShader:M,uniforms:C,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(Pr,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),n=r(_r,{tSrc:{value:null},uTexel:{value:new at.Vector2}}),h=r(Br,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new at.Vector2}}),i=r(Gr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uResolution:{value:new at.Vector2(1,1)}}),d=null,f=null,w=null,m=[],p=[],y={w:0,h:0,msaa:-1,scale:1},b=null,D={w:0,h:0},T=null,v=5,g={value:.6};function L(M,C,H,A=null){if(w=null,y.w===M&&y.h===C&&y.msaa===H&&y.scale===A)return;y={w:M,h:C,msaa:H,scale:A},R(),D={w:Math.max(2,Math.round(M*(A??1))),h:Math.max(2,Math.round(C*(A??1)))},A!==null&&(T=Ls(z),T.setSize(M,C)),d=new at.WebGLRenderTarget(D.w,D.h,{type:at.HalfFloatType,samples:H,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask?new at.DepthTexture(D.w,D.h):null}),d.texture.minFilter=at.LinearFilter,d.texture.magFilter=at.LinearFilter,f=T?d.clone():null,b=null;let _=Math.max(2,Math.floor(M/2)),P=Math.max(2,Math.floor(C/2));for(let V=0;V<v;V++){let q={type:at.HalfFloatType,depthBuffer:!1,minFilter:at.LinearFilter,magFilter:at.LinearFilter};m.push(new at.WebGLRenderTarget(_,P,q)),V<v-1&&p.push(new at.WebGLRenderTarget(_,P,q)),_=Math.max(2,Math.floor(_/2)),P=Math.max(2,Math.floor(P/2))}i.uniforms.uResolution.value.set(M,C)}function S(M){if(T){D.w=Math.max(2,Math.round(d.width*M)),D.h=Math.max(2,Math.round(d.height*M));for(let C of[d,f])C.viewport.set(0,0,D.w,D.h),C.scissor.set(0,0,D.w,D.h),C.scissorTest=M<1;b=null}}function z(M,C){s.material=M,e.setRenderTarget(C),e.render(a,c)}function x(M,C,H={}){let A=i.uniforms;A.uExposure.value=t.get("light.exposure"),A.uContrast.value=t.get("light.contrast"),A.uSaturation.value=t.get("light.saturation"),A.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,A.uVignette.value=t.get("light.vignette"),A.uGrain.value=t.get("light.grain"),A.uGrainColor.value=t.get("light.grainColor"),A.uSeed.value=H.grainSeed??0;let _=t.get("light.glare"),P=H.bloom!==!1&&(t.get("light.bloom")>0||_>0);A.uGlare.value=P?_:0,A.uHalo.value=P?1:0,A.uSoft.value=t.get("light.softness")*y.w/2752,A.uSharp.value=T?g.value:0,A.uSmooth.value=t.get("light.smoothing")*y.w/2752,T&&H.restart!==void 0&&T.restart(H.restart),T&&([d,f]=[f,d],T.shift(C,D.w,D.h),H.gathering.value=1+T.dither),e.setRenderTarget(d),e.clear(),e.render(M,C);let V=d.texture;if(T&&(C.updateProjectionMatrix(),H.gathering.value=0,V=T.gather(d.texture,b,C,H.moved,H.rotors||[],d.depthTexture),b=d.texture),H.hold){E={picture:V,opts:H,bloomOn:P,glare:_},e.setRenderTarget(null);return}k(V,H,P,_,T&&d.depthTexture?1:0,0)}let E=null;function G(M){if(!E)return!1;let C=E;return E=null,k(M||C.picture,C.opts,C.bloomOn,C.glare,M?0:T&&d.depthTexture?1:0),!0}function W(M,C,H,A){if(H&&C.keepBloom&&w)return w;if(H){l.uniforms.tSrc.value=M,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=A,z(l,m[0]);for(let P=1;P<v;P++)n.uniforms.tSrc.value=m[P-1].texture,n.uniforms.uTexel.value.set(.5/m[P-1].width,.5/m[P-1].height),z(n,m[P]);let _=m[v-1];for(let P=v-2;P>=0;P--)h.uniforms.tSrc.value=_.texture,h.uniforms.tAdd.value=m[P].texture,h.uniforms.uTexel.value.set(1/_.width,1/_.height),z(h,p[P]),_=p[P];return w=_.texture,w}return w=null,m[0].texture}function N(){if(!E||!E.bloomOn)return null;let M=w||W(E.picture,E.opts,E.bloomOn,E.glare);return e.setRenderTarget(null),{texture:M,keep:1-E.glare*2.3}}function k(M,C,H,A,_){let P=i.uniforms;P.tBloom.value=W(M,C,H,A),P.tScene.value=M,P.uSky.value=_,z(i,C.output??null),e.setRenderTarget(null)}function R(){for(let M of[d,f])M&&(M.depthTexture&&M.depthTexture.dispose(),M.dispose());f=null,T&&T.dispose(),T=null;for(let M of m)M.dispose();for(let M of p)M.dispose();m=[],p=[]}return{sharp:g,passes:()=>[{root:a,camera:c,mesh:s,materials:[l,n,h,i,...T?[T.material]:[]]}],setSize:L,setShare:S,render:x,finish:G,veil:N,get held(){return E},dispose:R,get temporal(){return T},get small(){return D},get sceneTarget(){return d},get bloomTexture(){return w}}}function Ps(e){let{THREE:t,scene:o,renderer:s,LAYERS:a}=e,c=new t.PerspectiveCamera;a&&c.layers.enable(a.MAIN_ONLY);let r=new t.Vector3,l={calls:0,triangles:0},n=new Map;function h(m,p){if(m.isInstancedMesh||m.geometry.isInstancedBufferGeometry||m.name==="sky"||m.name==="still parts")return!1;let y=n.get(m.geometry);return y===void 0&&(m.geometry.boundingBox||m.geometry.computeBoundingBox(),y=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).max.y,n.set(m.geometry,y)),Math.max(y,0)*(e.uniforms.uGroundScale?.value??1)+.2<p}let i=[],d=new t.Vector3;function f(){for(let m of[-1,1]){let p=Math.tan(c.fov*Math.PI/360);if(d.set(m*p*c.aspect,-p,-1).transformDirection(c.matrixWorld).y<0)return}o.traverseVisible(m=>{m.isMesh&&m.geometry.attributes.position&&h(m,c.position.y)&&i.push(m)});for(let m of i)m.visible=!1}function w(m,p,y){c.position.setFromMatrixPosition(m.matrixWorld),c.up.set(0,1,0),c.lookAt(r.fromArray(y.at)),c.fov=y.fov,c.aspect=y.aspect,c.near=Math.max(m.near,y.near||0),c.far=m.far,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let{calls:b,triangles:D}=s.info.render,T=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,e.culler&&e.culler.run(c),f();try{s.setRenderTarget(p),s.clear(),s.render(o,c)}finally{for(let v of i.splice(0))v.visible=!0;e.culler&&e.culler.run(m),s.shadowMap.autoUpdate=T}return l.calls=s.info.render.calls-b,l.triangles=s.info.render.triangles-D,l}return{draw:w}}var za=[.4,.52,1.75],Hr=8,_s=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Ca(e,t,o,s){let a=za.length,c=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let n=0;n<e;n++){t(n,r);let h=a;r[2]>=Hr&&r[1]-r[0]<Math.PI&&(r[0]>0?h=a+za.filter(i=>r[0]>=i).length:r[1]<0&&(h=a-za.filter(i=>-r[1]>=i).length)),c[h].push(n)}for(let n of[-1,1])for(let h=a;h>=1;h--){let i=a+n*h;if(c[i].length&&c[i].length*o<s){for(let d of c[i])c[i-n].push(d);c[i]=[]}}let l=[a];for(let n=1;n<=a;n++)l.push(a-n,a+n);return l.filter(n=>c[n].length).map(n=>Uint32Array.from(c[n]).sort())}var oa=(e,t,o)=>[_s(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function Ra(e,t,o,s){let a=0,c=0;if(t((b,D)=>{let T=Math.hypot(b-e.x,D-e.z)||1;a+=(b-e.x)/T,c+=(D-e.z)/T}),Math.hypot(a,c)<1e-6)return null;let r=Math.atan2(a,c),l=1/0,n=-1/0,h=1/0,i=0,d=!1;if(t((b,D,T=0)=>{let v=Math.hypot(b-e.x,D-e.z);if(v<=T*1.05+.5){d=!0;return}let g=_s(Math.atan2(b-e.x,D-e.z)-r),L=Math.asin(T/v);l=Math.min(l,g-L),n=Math.max(n,g+L),h=Math.min(h,v-T),i=Math.max(i,v+T)}),d||!(n-l<2))return null;let f=(n-l)/2,w=r+(l+n)/2,m=i/Math.cos(f),p=new Float32Array(24),y=0;for(let[b,D]of[[h,w-f],[h,w+f],[m,w-f],[m,w+f]])for(let T of[o,s])p[y++]=e.x+Math.sin(D)*b,p[y++]=T,p[y++]=e.z+Math.cos(D)*b;return p}function Bs(e){let t=[],o=[],s=new e.Matrix4,a=new Float32Array(20),c=(r,l)=>{r.frustumCulled=!1;let n={mesh:r,block:l,inside:!0};return t.push(n),n};return{pieces:t,add:c,addSet(r,l){r.frustumCulled=!1;let n=l.map(h=>c(h.mesh,h.block));return o.push({whole:r,members:n}),n},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=s.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let n=0;n<4;n++){let h=l[n*4],i=l[n*4+1],d=l[n*4+2],f=l[n*4+3];a[n]=f+h,a[4+n]=f-h,a[8+n]=f+i,a[12+n]=f-i,a[16+n]=f+d}for(let n of t){let h=n.block,i=!0;if(h)for(let d=0;d<20&&i;d+=4){let f=!1;for(let w=0;w<24&&!f;w+=3)f=a[d]*h[w]+a[d+1]*h[w+1]+a[d+2]*h[w+2]+a[d+3]>0;i=f}n.inside=i,n.mesh.visible=i&&n.mesh.userData.on!==!1}for(let{whole:n,members:h}of o){let i=h.every(d=>d.inside||d.mesh.userData.on===!1);if(n.visible=i&&n.userData.on!==!1,i)for(let d of h)d.mesh.visible=!1}}}}function Ao(e,t){let o=new e.BufferGeometry;for(let s in t.attributes)o.setAttribute(s,t.attributes[s]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Gs(e,t,o,s,{grow:a=r=>r,reach:c=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,n=(l?l.length:r.count)/3,h=f=>l?l[f]:f;return Ca(n,(f,w)=>{w[0]=1/0,w[1]=-1/0,w[2]=1/0;for(let m=0;m<3;m++){let p=h(f*3+m),[y,b]=oa(o,r.getX(p),r.getZ(p));w[0]=Math.min(w[0],y-c/Math.max(b,1)),w[1]=Math.max(w[1],y+c/Math.max(b,1)),w[2]=Math.min(w[2],b-c)}},1,s).map(f=>{let w=new e.BufferGeometry;for(let v in t.attributes)w.setAttribute(v,t.attributes[v]);let m=new Uint32Array(f.length*3);for(let v=0;v<f.length;v++)for(let g=0;g<3;g++)m[v*3+g]=h(f[v]*3+g);w.setIndex(new e.BufferAttribute(m,1));let p=1/0,y=-1/0,b=new e.Box3,D=new e.Vector3;for(let v=0;v<m.length;v++)b.expandByPoint(D.fromBufferAttribute(r,m[v])),p=Math.min(p,D.y,a(D.y)),y=Math.max(y,D.y,a(D.y));w.boundingSphere=b.getBoundingSphere(new e.Sphere);let T=Ra(o,v=>{for(let g=0;g<m.length;g++)v(r.getX(m[g]),r.getZ(m[g]),c)},p-c,y+c);return{geometry:w,block:T}})}function Hs(e,t,o){let s=t.attributes.position,a=t.index?t.index.array:null,c=(a?a.length:s.count)/3,r=n=>a?a[n]:n,l=[[],[]];for(let n=0;n<c;n++){let h=r(n*3),i=r(n*3+1),d=r(n*3+2),f=o(s.getX(h),s.getY(h),s.getZ(h),s.getX(i),s.getY(i),s.getZ(i),s.getX(d),s.getY(d),s.getZ(d));l[f?0:1].push(h,i,d)}return l.map(n=>{if(!n.length)return null;let h=new e.BufferGeometry;for(let i in t.attributes)h.setAttribute(i,t.attributes[i]);return h.setIndex(new e.BufferAttribute(Uint32Array.from(n),1)),h})}function Is(e){return e-Math.floor(e)}function aa(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),s=e+o;return Is((s+(t+o))*s)}var sa=e=>Is(e*.1031);function Ns(){let e=NaN,t=NaN,o=0,s=0,a=0,c=0;return(r,l)=>{let n=Math.floor(r),h=Math.floor(l);if(n!==e||h!==t){let m=sa(n),p=sa(n+1),y=sa(h),b=sa(h+1);o=aa(m,y),s=aa(p,y),a=aa(m,b),c=aa(p,b),e=n,t=h}let i=r-n,d=l-h,f=i*i*(3-2*i),w=d*d*(3-2*d);return o+(s-o)*f+(a-o)*w+(o-s-a+c)*f*w}}var Vs=Ns(),[Ir,Nr,Vr,Wr,Or,qr,Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,si,ni,ri,ii,li]=Array.from({length:24},Ns);function Ve(e,t,o){let s=Math.min(1,Math.max(0,(o-e)/(t-e)));return s*s*(3-2*s)}var na=9e3,zt=(()=>{let e=Ft.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-na],e[e.length-1]=[-na,e[e.length-1][1]],e.push([-na,-na]),Float64Array.from(e.flatMap(([t,o],s)=>{let[a,c]=e[(s||e.length)-1];return[a,c,t,o,t-a,o-c]}))})(),Lo=Array.from({length:zt.length/6},(e,t)=>t*6);function Ws(e,t,o){let s=zt[e+4],a=zt[e+5],c=t-zt[e],r=o-zt[e+1],l=Math.min(1,Math.max(0,(c*s+r*a)/(s*s+a*a))),n=c-s*l,h=r-a*l;return n*n+h*h}var yo=8,qt=128,Ea=new Array(qt*qt).fill(null);function ci(e,t){let o=(e-qt/2+.5)*yo,s=(t-qt/2+.5)*yo,a=yo*Math.SQRT1_2+.01,c=Lo.map(n=>Math.sqrt(Ws(n,o,s))),r=Math.min(...c)+2*a,l=yo/2+.01;return{near:Lo.filter((n,h)=>c[h]<=r),cross:Lo.filter(n=>Math.min(zt[n+1],zt[n+3])<=s+l&&Math.max(zt[n+1],zt[n+3])>=s-l)}}function Os(e,t){var h;let o=Math.floor(e/yo)+qt/2,s=Math.floor(t/yo)+qt/2,a=Lo,c=Lo;if(o>=0&&o<qt&&s>=0&&s<qt){let i=Ea[h=s*qt+o]||(Ea[h]=ci(o,s));a=i.near,c=i.cross}let r=1/0;for(let i=0;i<a.length;i++)r=Math.min(r,Ws(a[i],e,t));let l=!1;for(let i=0;i<c.length;i++){let d=c[i],f=zt[d+1],w=zt[d+3];f>t!=w>t&&e<zt[d+4]*(t-f)/(w-f)+zt[d]&&(l=!l)}let n=Math.sqrt(r);return l?n:-n}function Fo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let s=-e;return-(.3*Ve(0,1.2,s)+(-Ot.waterBed-.3)*Ve(2.5,7.5,s))}function ui(e,t){return(qr(e*.2+51,t*.2+23)-.5)*4.6+(Ur(e*.75+9,t*.75+64)-.5)*1.5+(Kr(e*2.6+19,t*2.6+37)-.5)*.45}function Aa(e,t){return qs(e,t,ra(e,t))}function qs(e,t,o){let s=Os(e,t)+o*.4;return Math.abs(s)>12?s:s+ui(e,t)*(1-Ve(6,12,Math.abs(s)))}function ra(e,t){let o=Ve(-9,-6,e)*(1-Ve(0,2,e));return(o>0?o*((jr(t*.075+2.6,13.4)-.5)*3.2+($r(t*.21+40.2,5.1)-.5)*1.4):0)+(Yr(e*.11+3.1,t*.11+7.7)-.5)*1.6+(Xr(e*.42+31,t*.42+17)-.5)*.5}var wo={z:NaN,near:0,far:0};function hi(e){if(e===wo.z)return wo;wo.z=e;let t=Ft.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let s=Ve(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=c=>t[o-1][c]+(t[o][c]-t[o-1][c])*s;return wo.near=a(1)+(Ir(e*.17+4,21)-.5)*.5+(Nr(e*.6,27)-.5)*.4+(Vr(e*1.7,29)-.5)*.25,wo.far=a(2)+(Wr(e*.13+9,35)-.5)*.7+(Or(e*.5,39)-.5)*.4,wo}function di(e,t){return Zr(e*.42+3,t*.27)*.75+Qr(e*.95+11,t*.6+8)*.25}function fi(e,t,o,s){let a=Ft.dike,c=a.xWater+s*.35;if(e<=c)return Fo(e-c,Ot.dikeTop);if(e>=o)return Fo(o-e,Ot.dikeTop);let r=c+2.1+(Jr(t*.11+17,44)-.5)*.9,l=Ot.dikeTop,n;e<r?n=l*Ve(c-.3,r,e)-.06*(1-Ve(c,c+.5,e)):e<=a.xCrestR?n=l:n=Math.max(l*(1-Ve(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ve(o-.5,o,e))),e>2.4&&e<5.2&&(n+=Ve(2.4,3.3,e)*(1-Ve(3.7,5.2,e))*(.05+.17*ei(e*.5+3,t*.19+61))),e>o-1.6&&(n+=.12*Ve(.45,.8,ti(e*1.1+31,t*.45+77))*Ve(o-1.6,o-.9,e)*(1-Ve(o-.6,o,e)));let h=(a.xCrestL+a.xCrestR)/2,i=(a.xCrestR-a.xCrestL)/2;n+=.14*Math.max(0,1-((e-h)/i)**2)*Ve(.8,1,n/l),n-=.18*(1-Ve(-1.5,.5,e))*Ve(.35,.8,n);let d=Us(t),f=Math.abs(e-d.center)-d.half,w=(di(e,t)-.5)*.32*(1-.6*Ve(3.5,5,e)),m=.05*Ve(0,.2,f)*(1-Ve(.35,.8,f));return n+=Ve(.2,.7,n)*(Ve(.2,1.1,f)*(w-.04)-m)-.03*ia(e,t),n}function Us(e){return{center:Ft.path.xCenter-.18*Ve(24,42,-e)-.14*Ve(42,60,-e)-.25*Ve(75,145,-e),half:Ft.path.width*(.5-.09*Ve(24,40,-e))}}function Da(e,t,o){return 1-Ve(.35*o,o,Math.abs(-e-t))}function ia(e,t){let o=Us(t),s=e-o.center,a=(oi(e*.4+3,t*.21)-.5)*.16+(ai(e*1.9+7,t*.4)-.5)*.18+(si(e*3.7+2,t*.8+31)-.5)*.16,c=1-Ve(o.half+a-.05,o.half+a+.05,Math.abs(s)),r=Math.max(.5*Da(t,16.5,2.6),.6*Da(t,26,3),Da(t,35,4)),l=Ve(38,46,-t)*Ve(.3,.55,ni(t*.3+12,71))*.6,n=Math.max(r,l),h=1-Ve(.08,.26,Math.abs(s-.1)+a);return c*(1-h*n)*(1-Ve(140,165,-t))}function la(e,t){let o=ra(e,t),s=qs(e,t,o),a=Fo(s,Ot.leftBank);s>0&&s<3.5&&(a+=.36*Ve(.35,.85,ri(e*.7+81,t*.7+12))*Ve(0,.45,s)*(1-Ve(1.2,3.5,s))),a=Math.max(a,Fo(Math.min(t-Ft.basinSouthShoreZ,Ft.dike.xWater-e)+o*.6,Ot.leftBank));let{near:c,far:r}=hi(t),l=e-r,n=Fo(l,Ot.field,1.1+4.9*Ve(98,116,-t));l>0&&l<6&&(n+=(.03+.13*ii(t*.21+15,57))*Ve(0,.7,l)*(1-Ve(1.2,6,l))*Ve(-112,-96,t)),a=Math.max(a,n);let h=fi(e,t,c,o),i=h>a;return a=Math.max(a,h),a>.15&&!i&&(a+=(li(e*.06+5,t*.06+9)-.5)*.12*Ve(.15,.4,a)),a}function La(e,t){if(la(e,t)<=0)return"water";let s=Ft.dike;return e>s.xWater-1&&e<s.xDitch+1?ia(e,t)>.5&&e>s.xCrestL&&e<s.xCrestR?"path":"dike":e>=Ft.ditchRight.xFar-1?"field":Aa(e,t)>0?"millLand":"southShore"}function Ks(e,t){return e>22||Os(e,t)>9.5}var ca=3,ua={side:2.2,up:.5},mi=.05;function js(e){let[t,o,s]=e.CONFIG.CAMERA.position,a=[o-ua.up,o,o+ua.up],c=new Map,r=[[0,0]];for(let h=0;h<8;h++)r.push([Math.cos(h*Math.PI/4)*ca,Math.sin(h*Math.PI/4)*ca],[Math.cos(h*Math.PI/4)*ca*.5,Math.sin(h*Math.PI/4)*ca*.5]);let l=(h,i)=>{let d=Math.round(h),f=Math.round(i),w=(d+32768)*65536+(f+32768),m=c.get(w);return m===void 0&&(m=!Ks(d,f)&&r.some(([p,y])=>e.groundHeight(d+p,f+y)<mi),c.set(w,m)),m},n={lean:!0,point(h,i,d){let f=Math.max(i,0);for(let w of a){let m=w/(w+f);if(l(t+(h-t)*m,s+(d-s)*m))return!0}return!1},update(h,i){let d=h.position;return n.lean=i&&Math.hypot(d.x-t,d.z-s)<=ua.side&&Math.abs(d.y-o)<=ua.up,n.lean}};return n}var Ue=eo(Wt());var pi=2800,$s=6,Ys=3,oo=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(([e,t])=>[e/16*1.4,t/16*1.4]),Fa=Ys*oo.length,Pa=3;function Xs(e){let{scene:t,renderer:o,LAYERS:s}=e,a=null,c=null,r=null,l=null,n={w:0,h:0},h=0,i=0,d=!1,f=-1,w=new Ue.PerspectiveCamera,m={tColor:{value:null},tDepth:{value:null},uFine:{value:new Ue.Vector3},uShift:{value:null},uSmall:{value:null},uGather:e.uniforms.uGather},p=new Ue.ShaderMaterial({name:"still parts",uniforms:m,vertexShader:`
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
}`,toneMapped:!1}),y=new Ue.Mesh(new Ue.PlaneGeometry(2,2),p);y.name="still parts",y.frustumCulled=!1,y.renderOrder=10,y.layers.set(s.MAIN_ONLY),y.visible=!1,t.add(y);let b=new Ue.ShaderMaterial({name:"still parts, painting",uniforms:{tColor:{value:null},tDepth:{value:null},uFrom:{value:0},uShare:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform float uFrom; // the column of the target the strip starts at
uniform float uShare;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) - ivec2(int(uFrom), 0);
  gl_FragColor = texelFetch(tColor, p, 0) * uShare;
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
}`,toneMapped:!1,transparent:!0,blending:Ue.CustomBlending,blendEquation:Ue.AddEquation,blendSrc:Ue.OneFactor,blendDst:Ue.OneFactor,depthFunc:Ue.AlwaysDepth,depthWrite:!1}),D=b.clone();D.name="still parts, depth",D.uniforms=b.uniforms,D.colorWrite=!1,D.depthFunc=Ue.LessDepth,D.depthWrite=!0;let T=new Ue.Mesh(y.geometry,b);T.frustumCulled=!1;let v=new Ue.Scene;v.add(T);let g=new Ue.Camera;o.domElement.addEventListener("webglcontextrestored",()=>h=0);function L(){a=[],e.modules.terrain?.group?.traverse(R=>R.isMesh&&a.push(R));let k=new Set;for(let R of e.modules.windmills?.rotors||[])R.traverse(F=>k.add(F));e.modules.windmills?.group?.traverse(R=>R.isMesh&&!k.has(R)&&!R.material.transparent&&a.push(R));for(let R of[e.sunLight,e.fillLight])R.layers.enable(Pa)}let S=new Ue.Vector3;function z(k){let R=0;k.getWorldDirection(S),S.y=0,S.normalize().multiplyScalar(5e3).add(k.position),S.y=0,R=S.project(k).y*.5+.6;for(let F of e.CONFIG.MILLS)S.set(F.x,F.ground*1.8+F.hub+7,F.z),S.clone().applyMatrix4(k.matrixWorldInverse).z<0&&(R=Math.max(R,S.project(k).y*.5+.5));return Math.min(1,Math.max(.05,R))}let x=(k,R)=>new Ue.WebGLRenderTarget(k,R,{type:Ue.HalfFloatType,depthTexture:new Ue.DepthTexture(k,R),minFilter:Ue.NearestFilter,magFilter:Ue.NearestFilter,generateMipmaps:!1});function E(k){let R=Math.min(1,pi/e.size.width),F=Math.round(e.size.width*R),M=Math.round(e.size.height*R),C=Math.min(M,Math.ceil(z(k)*M/32)*32);if(!c||c.width!==F||c.height!==C||n.h!==M){G(),c=x(F,C),c.scissorTest=!0;let H=Math.ceil(F/Ys);r=x(H,C),l=x(H,C),n={w:F,h:M},m.tColor.value=c.texture,m.tDepth.value=c.depthTexture,m.uFine.value.set(F,M,C)}}function G(){for(let k of[c,r,l])k&&(k.depthTexture.dispose(),k.dispose());c=r=l=null,d=!1}function W(k,R,F,M){b.uniforms.tColor.value=k.texture,b.uniforms.tDepth.value=k.depthTexture,b.uniforms.uFrom.value=F,b.uniforms.uShare.value=M,o.setRenderTarget(R);for(let C of[b,D])T.material=C,o.render(v,g)}function N(k,R){let F=R%oo.length,M=Math.floor(R/oo.length)*r.width;w.copy(k,!1),w.layers.set(Pa),w.setViewOffset(n.w,n.h,M+oo[F][0],n.h-c.height+oo[F][1],r.width,r.height),w.updateMatrixWorld(!0);for(let A of a)A.layers.enable(Pa);let C=o.autoClear,H=o.getClearAlpha();o.autoClear=!1,o.setClearAlpha(0),o.setRenderTarget(r),o.clear(!0,!0,!1),e.uniforms.uGather.value=1+(F+.5)/oo.length,o.render(t,w),e.uniforms.uGather.value=0,F===0&&(o.setRenderTarget(l),o.clear(!0,!0,!1)),W(r,l,0,1/oo.length),F===oo.length-1&&(c.scissor.set(M,0,Math.min(r.width,c.width-M),c.height),o.setRenderTarget(c),o.clear(!0,!0,!1),W(l,c,M,1)),o.setRenderTarget(null),o.setClearAlpha(H),o.autoClear=C}return{before(k,R,F){if(!R||!e.quality.still||e.isShot)return c&&G(),h=0,null;if(a||L(),h=F?h+1:0,h<$s)return d=!1,i=0,null;if(h===$s&&E(k),i>=Fa&&f!==e.envEpoch&&(i=0),i<Fa&&(i===0&&(f=e.envEpoch),N(k,i++),i===Fa&&(d=!0)),!d)return null;m.uShift.value=R.uniforms.uShift.value,m.uSmall.value=R.uniforms.uSmall.value;let M=a.filter(C=>C.visible);for(let C of M)C.visible=!1;return y.visible=!0,()=>{for(let C of M)C.visible=!0;y.visible=!1}},get active(){return d},get target(){return c}}}var Zs=`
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
`;var gi=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,vi=`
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
}`;function Qs(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:gi,fragmentShader:vi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});c.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,c);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(n){c.uniforms.tFlock.value=n||null,l.visible=!!n},update(n){l.visible&&(c.uniforms.uMainVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),c.uniforms.uExposure.value=s.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),c.dispose()}}}var Ga={};io(Ga,{create:()=>Ri});function wi(e,t){let o=new Float32Array(e*e*e*3);for(let s=0;s<e*e*e;s++){let a=t()*2-1,c=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[s*3]=r*Math.cos(c),o[s*3+1]=r*Math.sin(c),o[s*3+2]=a}return o}function _a(e,t,o,s,a){let c=wi(o,a),r=o/t,l=new Float32Array(t),n=new Int32Array(t),h=new Float32Array(t);for(let d=0;d<t;d++){let f=(d+.5)*r,w=Math.floor(f),m=f-w;n[d]=w%o,h[d]=m,l[d]=m*m*m*(m*(m*6-15)+10)}let i=0;for(let d=0;d<t;d++){let f=n[d],w=(f+1)%o,m=h[d],p=l[d];for(let y=0;y<t;y++){let b=n[y],D=(b+1)%o,T=h[y],v=l[y],g=(f*o+b)*o,L=(f*o+D)*o,S=(w*o+b)*o,z=(w*o+D)*o;for(let x=0;x<t;x++,i++){let E=n[x],G=(E+1)%o,W=h[x],N=l[x],k;k=(g+E)*3;let R=c[k]*W+c[k+1]*T+c[k+2]*m;k=(g+G)*3;let F=c[k]*(W-1)+c[k+1]*T+c[k+2]*m;k=(L+E)*3;let M=c[k]*W+c[k+1]*(T-1)+c[k+2]*m;k=(L+G)*3;let C=c[k]*(W-1)+c[k+1]*(T-1)+c[k+2]*m;k=(S+E)*3;let H=c[k]*W+c[k+1]*T+c[k+2]*(m-1);k=(S+G)*3;let A=c[k]*(W-1)+c[k+1]*T+c[k+2]*(m-1);k=(z+E)*3;let _=c[k]*W+c[k+1]*(T-1)+c[k+2]*(m-1);k=(z+G)*3;let P=c[k]*(W-1)+c[k+1]*(T-1)+c[k+2]*(m-1),V=R+(F-R)*N,q=M+(C-M)*N,U=H+(A-H)*N,Z=_+(P-_)*N,re=V+(q-V)*v,te=U+(Z-U)*v;e[i]+=(re+(te-re)*p)*s*1.55}}}}var yi=e=>e<0?0:e>1?1:e;function xi(e,t,o){let s=o.length,a=0,c=0;for(let n=0;n<s;n++)a+=o[n],c+=o[n]*o[n];let r=a/s,l=.15/Math.sqrt(c/s-r*r);for(let n=0;n<s;n++)e[n*4+t]=Math.round(yi(.5+(o[n]-r)*l)*255)}function Js(e,t=64){let o=t*t*t,s=new Uint8Array(o*4),a=new Float32Array(o),c=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,n,h]=c[r];_a(a,t,l,.5,e),_a(a,t,n,.3,e),_a(a,t,h,.2,e),xi(s,r,a)}return{data:s,size:t}}var Ba=`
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
`;var en=8,bi=32,ki=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,tn=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,an=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Mi=`
#include <kd_shared_pars>
${Ba}
${an}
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
}`,Si=`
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
}`,Ti=`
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
}`,zi=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Ti}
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
}`,Ci=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Ba:""}
${an}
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
}`;function on(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}async function Ri(e){let{THREE:t,scene:o,renderer:s,uniforms:a,params:c}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},n=5,h=()=>{e.envDirty=!0},i=K=>c.define({tab:"Sky",group:"Clouds",...K});i({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:K=>(l.uCloudA.value.z=(K-.5)*2,h())}),i({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:K=>(l.uCloudA.value.w=n*K,h())}),i({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:K=>(l.uCloudB.value.x=1/K,h())}),i({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:K=>l.uCloudB.value.y=K}),i({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:K=>(l.uCloudB.value.z=K,h())}),i({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:K=>(l.uCloudA.value.x=K/1e3,h())}),i({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:K=>(l.uCloudA.value.y=K/1e3,h())}),i({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:K=>(l.uCloudG.value.x=1+5*K,l.uCloudG.value.y=1+Math.min(1,K/.15),h())}),i({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:K=>(l.uCloudG.value.z=K,h())}),i({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:K=>(l.uCloudG.value.w=K,h())}),i({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:K=>(l.uCloudC.value.w=K,h())}),i({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),i({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),i({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let d=K=>c.define({tab:"Quality",order:20,group:"Clouds",...K});d({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:K=>e.leveling()||(e.quality.cloudSteps=K)}),d({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:K=>e.leveling()||(e.quality.cloudScale=K,k())});let f={2:"a quarter",4:"a sixteenth"};d({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:f[e.quality.cloudCell]||f[2],options:Object.values(f),onChange:K=>e.leveling()||(e.quality.cloudCell=K===f[4]?4:2)}),d({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:K=>e.leveling()||(e.quality.cloudEvery=K)}),i({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:K=>(l.uCloudE.value.x=K,h())}),i({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:K=>(l.uCloudD.value.w=K,h())}),i({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:K=>(l.uCloudE.value.y=K,h())}),i({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:K=>(l.uCloudE.value.z=K,h())}),i({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:K=>(l.uCloudE.value.w=K,h())}),c.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:K=>(l.uCloudB.value.w=K,h())});let w=null;if(r){let K=Js(e.rng("cloud-noise"),64);w=new t.Data3DTexture(K.data,K.size,K.size,K.size),w.format=t.RGBAFormat,w.type=t.UnsignedByteType,w.minFilter=w.magFilter=t.LinearFilter,w.wrapS=w.wrapT=w.wrapR=t.RepeatWrapping,w.unpackAlignment=1,w.needsUpdate=!0,l.tCloudNoise.value=w}let m=new t.PlaneGeometry(2,2),p=new t.Mesh(m,null);p.frustumCulled=!1;let y=new t.Scene;y.add(p);let b=new t.OrthographicCamera(-1,1,1,-1,0,1),D=(K,B)=>new t.ShaderMaterial({vertexShader:ki,fragmentShader:K,uniforms:B,depthTest:!1,depthWrite:!1}),T={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},v=null,g=null;r&&(v=D(Mi,{...a,...l,...T,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),g=D(Si,{...T,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let L={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},S=0,z=0,x=null,E=null,G=[null,null],W=0,N=!1;function k(){let K=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),B=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(K===S&&B===z)){S=K,z=B;for(let j of[x,E,G[0],G[1]])j&&j.dispose();x=null,E=null,G=[new t.WebGLRenderTarget(K,B,L),new t.WebGLRenderTarget(K,B,L)];for(let j of G)j.texture.wrapS=j.texture.wrapT=t.ClampToEdgeWrapping;N=!1,T.uBufRes.value.set(K,B),R.uniforms.uCloudTex.value.set(K,B,0)}}let R=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:tn,fragmentShader:zi,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),F=new t.Mesh(m,R);F.frustumCulled=!1,F.renderOrder=1e3,F.name="sky",o.add(F);let M=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:tn,fragmentShader:Ci(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),C=new t.Scene,H=new t.Mesh(m,M);H.frustumCulled=!1,C.add(H);let A=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),_=new t.CubeCamera(.1,10,A),P=new t.PMREMGenerator(s),V=null,q=new t.CubeTexture;q.isPMREMTexture=!0,q.mipmaps=[256,128,64,32,16,8].map(K=>({width:K,height:K})),o.environment=q;let U=-10,Z=null;function re(){let K=e.pass;e.pass="environment",_.update(s,C),e.pass=K,V=P.fromCubemap(A.texture,V),o.environment=V.texture,e.envDirty=!1,e.envEpoch++,Z=a.uTime.value}let te=Math.PI/180,ae=new t.Matrix4,Me=new t.Matrix4,He=new t.Matrix4,we=new t.Matrix4,Ce=new t.Vector3,Re=-1,We=null,$e=0,Pe=0,Ie=0,ge={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let K=0;K<16;K++){let[B,j]=ge[2][K%4],[Se,Ye]=ge[2][K>>2];ge[4].push([2*B+Se,2*j+Ye])}function le(K){let B=a.uWindDir.value,j=a.uWindSpeed.value/3*K/1e3,Se=c.get("clouds.drift")*j,Ye=c.get("clouds.lowDrift")*j;l.uCloudC.value.x=B.x*Se,l.uCloudC.value.y=B.y*Se,l.uCloudF.value.x=B.x*Ye,l.uCloudF.value.y=B.y*Ye,l.uCloudC.value.z=K*.001*c.get("clouds.evolve");let Ae=a.uSunDir.value,Qe=Math.hypot(Ae.x,Ae.z)||1;l.uCloudD.value.x=Ae.x/Qe,l.uCloudD.value.y=Ae.z/Qe,l.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function De(K){let B=K.matrixWorld.elements;T.uCamBasis.value.set(B[0],B[4],B[8],B[1],B[5],B[9],B[2],B[6],B[10]);let j=K.projectionMatrix.elements;T.uProjInv.value.set(1/j[0],1/j[5],j[8],j[9]),v.uniforms.uCamPosKm.value.setFromMatrixPosition(K.matrixWorld).multiplyScalar(.001)}function Ke(K,B){p.material=K,s.setRenderTarget(B),s.render(y,b)}function Ze(K,B,j,Se,Ye){let Ae;if(K===1)x||(x=new t.WebGLRenderTarget(S,z,L)),Ae=x;else{let bt=Math.ceil(S/K);E&&E.width!==bt&&(E.dispose(),E=null),E||(E=new t.WebGLRenderTarget(bt,Math.ceil(z/K),L)),Ae=E}let Qe=K===1?[0,0]:ge[K][B%(K*K)],wt=on(B%64+1,2),ot=on(B%64+1,3);v.uniforms.uPixel.value.set(K,Qe[0]+wt,Qe[1]+ot),v.uniforms.uSeq.value=B*.61803398875%1,v.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ke(v,Ae);let ct=G[W],yt=G[1-W],Fe=g.uniforms;Fe.tMarch.value=Ae.texture,Fe.tHistory.value=ct.texture,Fe.uMarchRes.value.set(Ae.width,Ae.height),Fe.uPixel.value.set(K,Qe[0],Qe[1]),Fe.uBlend.value.set(j,Se,Ye?1:0),Fe.uPrevVP.value.copy(Me),Ke(g,yt),W=1-W,N=!0,R.uniforms.tClouds.value=yt.texture,R.uniforms.uCloudTex.value.z=1}function it(){let K=e.camera,B=a.uTime.value;k(),le(B);let j=Math.round(e.quality.cloudEvery||1);if(j>1&&!e.isShot&&N&&e.accumEpoch===Re&&We!==null&&B!==We&&e.frame%j!==j-1)return;De(K),ae.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),R.uniforms.uMainVP.value.copy(ae);let Se=e.accumEpoch!==Re||!N,Ye=!He.equals(K.matrixWorld)||!we.equals(K.projectionMatrix)||B!==We,Ae=We===null?0:B-We,Qe=c.get("clouds.drift")*(a.uWindSpeed.value/3)*Ae/1e3;g.uniforms.uTravel.value.set(a.uWindDir.value.x*Qe,a.uWindDir.value.y*Qe,l.uCloudA.value.x+.72*l.uCloudA.value.y),Re=e.accumEpoch,We=B,He.copy(K.matrixWorld),we.copy(K.projectionMatrix);let wt=s.getRenderTarget();if(e.isShot){if(Se||Ye){for(let ot=0;ot<en;ot++)Ze(1,ot,1/(ot+1),1,!0);$e=en}}else if(!Se&&!Ye)$e<bi&&(Ze(1,$e,1/($e+5),1,!0),$e++);else{(Se||Math.abs(Ae)>.5)&&(Pe=0);let ot=[1,.5,.34,.25,.12,.06][Pe]??0,ct=e.quality.cloudCell===4?4:2,yt=Math.max(ct===4?.2:.1,1/(1+Math.floor(Pe/(ct*ct))));Ze(ct,Ie,yt,N?ot:1,!1),Ie++,Pe++,$e=0}Me.copy(ae),s.setRenderTarget(wt)}e.passes?.push({root:y,camera:b,mesh:p,materials:r?[v,g]:[]},{root:C,camera:_.children[0],mesh:H,materials:[M]},{compile:()=>P.compileCubemapShader()}),k();for(let K of c.list())K.id.startsWith("clouds.")&&K.onChange&&K.onChange(K.value);return{framesToConverge:1,update(){},prerender(){r?it():le(a.uTime.value);let K=performance.now()/1e3,B=a.uTime.value;if((Z===null||(e.isShot?B!==Z:Math.abs(B-Z)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||K-U>.4)){U=K;let j=s.getRenderTarget();re(),s.setRenderTarget(j)}},resize(){k()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",f[e.quality.cloudCell]||f[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),k()},dispose(){o.remove(F),(o.environment===q||o.environment===V?.texture)&&(o.environment=null),m.dispose(),R.dispose(),M.dispose(),v&&v.dispose(),g&&g.dispose(),w&&w.dispose();for(let K of[x,E,G[0],G[1],V])K&&K.dispose();A.dispose(),P.dispose()}}}var Va={};io(Va,{create:()=>Vi});function ha(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),s=new Float64Array(t),a=0,c=l=>{let n=l%4294967296,h=Math.imul(n^Math.imul((l-n)/4294967296,2654435761),2246822507);h^=h>>>15;let i=Math.imul(h,3266489909)>>>7&t-1;for(;o[i]!==l&&o[i]!==-1;)i=i+1&t-1;return i};function r(){let l=o,n=s;t*=2,o=new Float64Array(t).fill(-1),s=new Float64Array(t);for(let h=0;h<l.length;h++){if(l[h]===-1)continue;let i=c(l[h]);o[i]=l[h],s[i]=n[h]}}return{get(l){let n=c(l);return o[n]===l?s[n]:void 0},set(l,n){let h=c(l);o[h]!==l&&(o[h]=l,a++),s[h]=n,a*2>t&&r()}}}var Ut=16384,Ei=17,Ha=2200,Ia=2700,sn=.4;function nn(e){let{THREE:t,CONFIG:o,groundHeight:s}=e,{LAYOUT:a}=o,c=a.dike;function r(N,k){let R=Math.hypot(N,k);if(R>=Ia)return sn;let F=s(N,k);if(R<=Ha)return F;let M=(R-Ha)/(Ia-Ha);return F+(sn-F)*M*M*(3-2*M)}let l=.125,n=2*Ut/l+1,h=ha(1<<17),i=(N,k)=>{let R=k*n+N,F=h.get(R);return F===void 0&&h.set(R,F=r(N*l-Ut,k*l-Ut)),F},d=N=>2*Ut/l/2**N;function f(N,k,R){if(N<3)return!0;let F=d(N),M=F*l,C=k*M-Ut,H=R*M-Ut,A=Math.max(C,0,-(C+M)),_=Math.max(H,0,-(H+M)),P=Math.hypot(A,_);if(P>=Ia)return M>Math.max(512,P*.5);if(M>Math.max(1,P*.2))return!0;let V=H>12;if(M<=Math.max(.25,P*(V?.02:.006)))return!1;if(P<130&&C<3.3&&C+M>-.4&&M>Math.max(.25,P*.03)||C<c.xDitch+1&&C+M>c.xWater-1&&M>Math.max(.5,P*.05))return!0;let q=k*F,U=R*F,Z=F/4,re=i(q,U),te=i(q+F,U),ae=i(q,U+F),Me=i(q+F,U+F),He=i(q+F/2,U+F/2),we=0,Ce=(De,Ke)=>we=Math.max(we,Math.abs(De-Ke)),Re=i(q+F/2,U),We=i(q+F/2,U+F),$e=i(q,U+F/2),Pe=i(q+F,U+F/2);Ce(Re,(re+te)/2),Ce(We,(ae+Me)/2),Ce($e,(re+ae)/2),Ce(Pe,(te+Me)/2),Ce(i(q+Z,U+Z),(re+He)/2),Ce(i(q+3*Z,U+Z),(te+He)/2),Ce(i(q+Z,U+3*Z),(ae+He)/2),Ce(i(q+3*Z,U+3*Z),(Me+He)/2);let Ie=Math.max(.012,P*.001),ge=Math.max(re,te,ae,Me,He,Re,We,$e,Pe);return Math.min(re,te,ae,Me,He,Re,We,$e,Pe)<.03&&ge>-.03&&(Ie=Math.max(.0015,P*8e-4)),ge<-.12&&(Ie=Math.max(.12,Ie*10)),V&&(Ie*=4),we>Ie}let w=(N,k,R)=>(N*262144+k)*262144+R,m=1,p=0,y=ha(1<<17),b=[];(function N(k,R,F){if(k<Ei&&f(k,R,F)){y.set(w(k,R,F),p);for(let M=0;M<4;M++)N(k+1,R*2+(M&1),F*2+(M>>1))}else y.set(w(k,R,F),m),b.push([k,R,F])})(0,0,0);let D=[[-1,0],[1,0],[0,-1],[0,1]],T=b.slice();for(;T.length;){let[N,k,R]=T.pop();if(y.get(w(N,k,R))!==m)continue;let F=2**N;for(let[M,C]of D){let H=k+M,A=R+C;if(H<0||A<0||H>=F||A>=F)continue;let _=0;for(;N-_>=0&&y.get(w(N-_,H>>_,A>>_))===void 0;)_++;if(_<2)continue;let P=N-_,V=H>>_,q=A>>_;y.set(w(P,V,q),p);for(let U=0;U<4;U++){let Z=[P+1,V*2+(U&1),q*2+(U>>1)];y.set(w(...Z),m),b.push(Z),T.push(Z)}T.push([N,k,R])}}let v=[],g=[],L=ha(1<<17),S=(N,k,R)=>{let F=k*n+N,M=L.get(F);if(M!==void 0)return M;M=v.length/3,L.set(F,M);let C=N*l-Ut,H=k*l-Ut;v.push(C,i(N,k),H);let A=Math.max(.1,R*.35),_=(r(C+A,H)-r(C-A,H))/(2*A),P=(r(C,H+A)-r(C,H-A))/(2*A),V=Math.hypot(_,1,P);return g.push(-_/V,1/V,-P/V),M},z=e.mirrorNeed,x={mirrored:[],main:[],unmirrored:[]};b.sort((N,k)=>k[0]-N[0]);for(let[N,k,R]of b){if(y.get(w(N,k,R))!==m)continue;let F=d(N),M=F*l,C=k*F,H=R*F,A=2**N,_=(ae,Me)=>{let He=k+ae,we=R+Me;return He>=0&&we>=0&&He<A&&we<A&&y.get(w(N,He,we))===p},P=[S(C,H,M)];_(-1,0)&&P.push(S(C,H+F/2,M)),P.push(S(C,H+F,M)),_(0,1)&&P.push(S(C+F/2,H+F,M)),P.push(S(C+F,H+F,M)),_(1,0)&&P.push(S(C+F,H+F/2,M)),P.push(S(C+F,H,M)),_(0,-1)&&P.push(S(C+F/2,H,M));let V=S(C+F/2,H+F/2,M),q=-1/0;for(let ae of P)q=Math.max(q,v[ae*3+1]);let U=C*l-Ut;if(q<-.3)continue;let Z=q<-.05||U>=c.xCrestL&&U+M<=c.xCrestR,re=Z||M>6||z.point(v[V*3],v[V*3+1]*1+.5,v[V*3+2]);for(let ae=0;ae<P.length&&!re;ae++)re=z.point(v[P[ae]*3],v[P[ae]*3+1]+.5,v[P[ae]*3+2]);let te=x[Z?"main":re?"mirrored":"unmirrored"];for(let ae=0;ae<P.length;ae++)te.push(V,P[ae],P[(ae+1)%P.length])}let E=new t.Float32BufferAttribute(v,3),G=new t.Float32BufferAttribute(g,3),W=[];for(let N in x){if(!x[N].length)continue;let k=new t.BufferGeometry;k.setAttribute("position",E),k.setAttribute("normal",G),k.setIndex(new t.Uint32BufferAttribute(x[N],1)),W.push({name:N,geometry:k,mainOnly:N!=="mirrored",triangles:x[N].length/3})}return W}var Gt={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Di=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ai=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Li=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Fi=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Na=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function rn(e,{uniforms:t,names:o,fieldsGlsl:s}){let{THREE:a,renderer:c}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),n=(L,S)=>new a.ShaderMaterial({vertexShader:Di,fragmentShader:L,uniforms:S,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=[],i=[],d=null,f="",w=(L,S)=>{r.material=L,c.setRenderTarget(S),c.render(r,l)},m=L=>{let S=c.getContext();return c.setRenderTarget(L),S.checkFramebufferStatus(S.FRAMEBUFFER)===S.FRAMEBUFFER_COMPLETE};for(let L of o)t[`tNR_${L}`]={value:null},t[`uMean_${L}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Gt.x,Gt.z,1/Gt.w,1/Gt.d)},t.uFieldEdge={value:new a.Vector2(1.5/Gt.cols,1.5/Gt.rows)};let p=n(Ai,{tN:{value:null},tR:{value:null}}),y=n(Li,{tA:{value:null}}),b=n(Fi(s),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Gt.cols,Gt.rows)}});i.push(p,y,b),e.passes?.push({root:r,camera:l,mesh:r,materials:i});function D(){let L=p;for(let S of o){let z=t[`tNor_${S}`].value,x=t[`tRgh_${S}`].value,{width:E,height:G}=z.image;if(x.image.width!==E||x.image.height!==G)return!1;let W=new a.WebGLRenderTarget(E,G,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:z.anisotropy});if(h.push(W),L.uniforms.tN.value=z,L.uniforms.tR.value=x,w(L,W),!m(W))return!1;t[`tNR_${S}`].value=W.texture}return!0}function T(){let L=c.getContext(),S=y,z=c.extensions.has("EXT_color_buffer_float"),x=new a.WebGLRenderTarget(1,1,{type:z?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});h.push(x);let E=new Float32Array(4);for(let G=0;G<8&&L.getError()!==L.NO_ERROR;G++);for(let G of o){if(S.uniforms.tA.value=t[`tAlb_${G}`].value,w(S,x),!m(x)||(E.fill(-1),L.readPixels(0,0,1,1,L.RGBA,L.FLOAT,E),L.getError()!==L.NO_ERROR))return!1;for(let W=0;W<3;W++)if(!(E[W]>5e-4&&E[W]<=1.0001))return!1;t[`uMean_${G}`].value.set(Math.max(E[0],.01),Math.max(E[1],.01),Math.max(E[2],.01))}return!0}function v(){return d||(d=new a.WebGLRenderTarget(Gt.cols,Gt.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),h.push(d)),w(b,d),m(d)?(t.tGroundFields.value=d.texture,f=String(t.uTexScale.value),!0):!1}let g=L=>{let S=c.getRenderTarget(),z=!1;try{z=L()}catch(x){console.warn("ground: a prepared texture could not be made, keeping the plain way",x)}return c.setRenderTarget(S),z};return{get loaded(){return o.every(L=>Na(t[`tAlb_${L}`].value)&&Na(t[`tNor_${L}`].value)&&Na(t[`tRgh_${L}`].value))},make(){for(let S of h)S.dispose();h.length=0,d=null,t.tGroundFields.value=null;let L=g(()=>D()&&T());for(let S of o)if(!L)t[`tNR_${S}`].value=null;else for(let z of["tNor","tRgh"])t[`${z}_${S}`].value.dispose();if(!L)for(let S of h.splice(0))S.dispose();return{packed:L,fields:g(v)}},refresh(){d&&t.tGroundFields.value&&f!==String(t.uTexScale.value)&&g(v)},dispose(){for(let L of h)L.dispose();for(let L of i)L.dispose();r.geometry.dispose()}}}var xo={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function ln(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:s}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(s.path.xCenter,s.path.width,s.path.width/2-s.path.trackWidth/2)},uDikeX:{value:new t.Vector4(s.dike.xWater,s.dike.xCrestL,s.dike.xCrestR,s.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},c=[];for(let f in xo){let w=xo[f],m=(p,y)=>{let b=e.loadTexture(`${f}_${p}.webp`,{srgb:y});return c.push(b),{value:b}};a[`tAlb_${f}`]=m("albedo",!0),a[`tNor_${f}`]=m("normal",!1),a[`tRgh_${f}`]=m("rough",!1),a[`uGain_${f}`]={value:new t.Vector4(...w.target,w.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=f=>{Object.assign(f.uniforms,a),e.addSharedUniforms(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Pi}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        ${_i}`).replace("#include <map_fragment>",Bi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let l=rn(e,{uniforms:a,names:Object.keys(xo),fieldsGlsl:cn}),n=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let h=!0,i=()=>{let f={};n?.packed&&h&&(f.KD_PACKED=1),n?.fields&&h&&(f.KD_FIELDS=1),JSON.stringify(f)!==JSON.stringify(r.defines||{})&&(r.defines=f,r.needsUpdate=!0)},d=()=>n=null;return e.renderer.domElement.addEventListener("webglcontextrestored",d),{material:r,uniforms:a,textures:c,SETS:xo,prepare(){if(!n){if(!l.loaded)return i();n=l.make(),i()}l.refresh()},usePrepared(f){h=!!f,i()},get prepared(){return{packed:!!(n?.packed&&h),fields:!!(n?.fields&&h)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",d),l.dispose()}}}var Pi=`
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
`,cn=`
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
`,_i=`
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
${cn}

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
`;function bo(e){let{THREE:t}=e,o=[],s=[],a=[],c=[],r=[],l=new t.Vector3,n=new t.Vector3,h=new t.Matrix3;return{get triangles(){return o.length/9},add(i,d,f,w=0){let m=i.index?i.toNonIndexed():i,p=m.attributes.position,y=m.attributes.normal;h.getNormalMatrix(d);for(let b=0;b<p.count;b++){l.fromBufferAttribute(p,b);let D=typeof f=="function"?f(l.x,l.y,l.z):f;l.applyMatrix4(d),n.fromBufferAttribute(y,b).applyMatrix3(h).normalize(),o.push(l.x,l.y,l.z),s.push(n.x,n.y,n.z),a.push(D[0],D[1],D[2]),c.push(w),r.push(-1)}},vertex(i,d,f,w,m=0){o.push(i[0],i[1],i[2]),s.push(d[0],d[1],d[2]),a.push(f[0],f[1],f[2]),c.push(m),r.push(w)},build(){let i=new t.BufferGeometry;return i.setAttribute("position",new t.Float32BufferAttribute(o,3)),i.setAttribute("normal",new t.Float32BufferAttribute(s,3)),i.setAttribute("color",new t.Float32BufferAttribute(a,3)),i.setAttribute("aGround",new t.Float32BufferAttribute(c,1)),i.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),i}}}function un(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:s,FRAME:a,cameraForward:c}=t,r=c(),l=s.yawDeg*Math.PI/180,n=[Math.cos(l),0,-Math.sin(l)],h=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],i=a.height/2/Math.tan(s.fovY*Math.PI/360),d=s.position;function f(m,p){let y=(m-a.width/2)/i,b=(a.height/2-p)/i;return[0,1,2].map(D=>r[D]+n[D]*y+h[D]*b)}let w=1249;return{atDistance(m,p){let y=f(m,w),b=Math.hypot(y[0],y[2]);return[d[0]+y[0]/b*p,d[2]+y[2]/b*p]},heightAt(m,p,y){let b=f(m,w-p);return d[1]+b[1]/Math.hypot(b[0],b[2])*y},onGround(m,p){let y=f(m,p);for(let b=5;b<900;b+=.05){let D=d[0]+y[0]*b,T=d[2]+y[2]*b,v=Math.max(0,o(D,T));if(d[1]+y[1]*b<=v)return[D,v,T]}return null},shoreAlong(m,p,y){let b=f(m,w),D=Math.hypot(b[0],b[2]);for(let T=y;T<400;T+=.05){let v=d[0]+b[0]/D*T,g=d[2]+b[2]/D*T;if(o(v,g)>=p)return[v,g,T]}return null}}}var Gi=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function hn(e,t,o){let{THREE:s,groundHeight:a,ground:c}=e,r=e.rng("terrain-landscape"),l=bo(e),n=bo(e),h=new s.Matrix4,i=[.056,.05,.03],d=(A,_=0)=>[i[0]*A*(1+_*.6),i[1]*A*(1+Math.max(-_,0)*1.2),i[2]*A*(1-_*(_>0?.6:1.4))];function f(A,_,P,V,q,U,Z,re=0,te=l){let ae=[];for(let ge=-V;ge<A+V;ge+=V*r.range(.35,.8))ae.push([ge,V*r.range(.45,.95),r.range(1-q*1.7,1+q*.45)]);let Me=Math.min(.5,q*1.5),He=Math.max(4,Math.ceil(A/_)),we=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Ce=[],Re=0;for(let ge=0;ge<=He;ge++){let le=ge/He*A,De=U(le);for(;Re<ae.length&&ae[Re][0]<le-V;)Re++;let Ke=.92-Me*1.1;for(let B=Re;B<ae.length&&ae[B][0]<le+V;B++){let j=(le-ae[B][0])/ae[B][1];j*j<1&&(Ke=Math.max(Ke,ae[B][2]*(1-Me+Me*Math.sqrt(1-j*j))))}Ke*=.9+.13*c.noise2(le*.9+Z,3.3)+.09*c.noise2(le*.31+Z,9.3);let Ze=Math.max(0,De.top*Ke),it=(c.noise2(le*.13+Z,8.1)-.5)*P*.5,K=.45+1.1*c.noise2(le*1.3/V+Z,1.7);Ce.push({c:d(K*(1-.3*Math.max(re,0)),re+.35*c.noise2(le*.05+Z,5.5)),pts:we.map(([B,j],Se)=>{let Ye=(c.noise2(le*.4+Se*7.3+Z,Se*3.1)-.5)*P*.16*(j>0?1:0),Ae=B*P+it+Ye;return[De.x+De.out[0]*Ae,j===0?-.2:.3+Ze*j,De.z+De.out[1]*Ae,j]})})}let We=new s.Vector3,$e=new s.Vector3,Pe=(ge,le)=>{let De=Ce[Math.max(0,ge-1)].pts[le],Ke=Ce[Math.min(He,ge+1)].pts[le],Ze=Ce[ge].pts[Math.max(0,le-1)],it=Ce[ge].pts[Math.min(we.length-1,le+1)];return We.set(Ke[0]-De[0],Ke[1]-De[1],Ke[2]-De[2]),$e.set(it[0]-Ze[0],it[1]-Ze[1],it[2]-Ze[2]),We.cross($e).normalize(),We.toArray()},Ie=(ge,le)=>te.vertex(Ce[ge].pts[le],Pe(ge,le),Ce[ge].c,Ce[ge].pts[le][3]);for(let ge=0;ge<He;ge++)for(let le=0;le<we.length-1;le++)Ie(ge,le),Ie(ge+1,le),Ie(ge+1,le+1),Ie(ge,le),Ie(ge+1,le+1),Ie(ge,le+1)}Gi.forEach((A,_)=>{let P=A.p,V=Math.hypot(...[0,1].map(re=>t.atDistance(P[P.length-1][0],A.dist)[re]-t.atDistance(P[0][0],A.dist)[re])),q=P[0][0],U=P[P.length-1][0],Z=re=>{let te=1;for(;te<P.length-1&&P[te][0]<re;)te++;let ae=Math.min(1,Math.max(0,(re-P[te-1][0])/(P[te][0]-P[te-1][0])));return P[te-1][1]+(P[te][1]-P[te-1][1])*ae};f(V,A.step||1.3,A.depth,A.crown,A.rough,re=>{let te=q+(U-q)*re/V,ae=.6*c.noise2(te*.021+_*9.1,4.4)+.4*c.noise2(te*.06+_*5.3,8.8),Me=Z(te),He=Me+(A.uneven||0)*(Math.max(Me,0)*1.9+2)*(ae-.45),we=A.dist*(1+.04*Math.sin(te*.011+_)),[Ce,Re]=t.atDistance(te,we),We=Math.hypot(Ce,Re);return{x:Ce,z:Re,top:Me===0&&He<=0?0:Math.max(0,t.heightAt(te,He,we)),out:[Ce/We,Re/We]}},_*31.7+5,A.warm,_===0?n:l)});let w=62;for(;w<294;){let A=Math.min(r.range(9,26),297-w),_=r.range(650,1700),P=r.range(6,13),V=A*Math.PI*_/180,q=w,U=r.range(0,500);f(V,_*.008,26,r.range(9,18),.35,Z=>{let re=Z/V,te=(q+A*re)*Math.PI/180,ae=_*(1+.12*(c.noise2(re*3+U,2.2)-.5)),Me=Math.min(1,re*9,(1-re)*9);return{x:Math.sin(te)*ae,z:-Math.cos(te)*ae,top:P*Me*(.55+.7*c.noise2(re*9+U,6.6)),out:[Math.sin(te),-Math.cos(te)]}},U),w+=A*r.range(.7,1.15)}let m=[0,1,2,3].map(A=>{let _=new s.IcosahedronGeometry(1,1),P=_.attributes.position,V=new s.Vector3;for(let q=0;q<P.count;q++){V.fromBufferAttribute(P,q);let U=.78+.5*c.noise2(V.x*2.1+A*9+V.y*1.3,V.z*2.1+V.y*1.7+20);P.setXYZ(q,V.x*U,V.y*U,V.z*U),V.normalize(),_.attributes.normal.setXYZ(q,V.x,V.y,V.z)}return _});function p(A,_,P,V,q,U,Z=0){h.makeRotationY(r.range(0,6.28)).scale(new s.Vector3(V,q,V*r.range(.8,1.2))),h.setPosition(A,_,P),l.add(m[r.int(0,3)],h,d(U*r.range(.8,1.25),Z+r.range(0,.4)))}function y(A,_,P,V,q){let U=Math.max(0,a(A,_)),Z=Math.sqrt(7/q);for(let re=0;re<q;re++){let te=r.range(-.45,.45);p(A+te*V,U+P*r.range(.12,.5+.25*(1-Z))*(1.1-Math.abs(te)),_+r.range(-.35,.35)*V,V*r.range(.12,.28)*Z,P*r.range(.26,.5)*Z,1.15,-.5)}}{let[A,_]=t.atDistance(2240,640),P=t.heightAt(2240,26,640);p(A,P*.45,_,1.3,P*.5,.8);for(let V=0;V<13;V++){let q=r.range(.12,.95),U=1.7*Math.sin(Math.PI*(.12+.8*q));p(A+r.range(-.8,.8)*U,P*q,_,U*r.range(.35,.65),P*r.range(.05,.1),.8)}}for(let[A,_,P,V]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[q,U]=t.atDistance(A,P);y(q,U,t.heightAt(A,_,P)-a(q,U),V,26)}function b(A,_,P,V=0){let q=A/1965;for(let[U,Z,re]of P){let[te,ae]=t.atDistance(U,A*r.range(.98,1.02)),Me=t.heightAt(U,Z,A),He=re*q;p(te,Me*.42,ae,He*.85,Me*.46,_,V);for(let we=0;we<9;we++){let Ce=r.range(-1,1);p(te+Ce*He*.8,Me*(.84-.42*Ce*Ce-r.range(0,.12)),ae,He*r.range(.2,.36),Me*r.range(.12,.17),_,V)}}}b(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),b(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let D=1.9,T=new s.Vector3(0,1,0),v=new s.Vector3,g=new s.Vector3,L=new s.Vector3,S=new s.Quaternion;function z(A,_,P,V=640){let q=V/1965,[U,Z]=t.atDistance(A,V),re=t.heightAt(A,_,V),te=P*q,ae=[-Z/V,U/V],Me=Math.round(8+P*1.8);for(let He=0;He<Me;He++){let we=r.range(-1,1),Ce=we*te*.9,Re=(re-.4)*Math.sqrt(1-.75*we*we)*r.range(.8,1),We=Math.hypot(Ce,Re),$e=r.range(.3,.72);v.set(ae[0]*Ce,Re,ae[1]*Ce).normalize(),h.compose(g.set(U+ae[0]*Ce*$e,.3+Re*$e,Z+ae[1]*Ce*$e),S.setFromUnitVectors(T,v),L.set(.3+.045*We,We*.28,.3+.045*We)),l.add(m[r.int(0,3)],h,d(D*r.range(.85,1.2),1))}}z(1288,23,21),z(1183,6,11),z(1425,7,9),z(1887,23,8);for(let A of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[_,P]=t.atDistance(A,420),V=t.heightAt(A,r.range(19,25),420);for(let q=0;q<4;q++)p(_+r.range(-.12,.12),V*(.45+.15*q),P,.38-.05*q,V*.12,D,1)}b(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),b(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let x=e.CONFIG.MILLS,E=0;for(let A=0;A<900&&E<30;A++){let _=r()<.3,P=-r.range(_?190:420,1100),V=_?r.range(30,420):-r.range(36,140);if(a(V,P)<.3||x.some(U=>Math.hypot(V-U.x,P-U.z)<24))continue;let q=r.range(1.4,3);y(V,P,q,q*r.range(1.2,2.4),7),E++}let G=new s.BoxGeometry(1,1,1),W=(()=>{let A=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(0,1)]),_=new s.ExtrudeGeometry(A,{depth:1,bevelEnabled:!1});return _.translate(0,0,-.5),_.rotateY(Math.PI/2),_})(),N=new s.ConeGeometry(.7071,1,4);N.rotateY(Math.PI/4),N.translate(0,.5,0);let k=(A,_,P,V,q,U,Z)=>h.makeRotationY(V).scale(new s.Vector3(q,U,Z)).setPosition(A,_,P),R=[.1,.066,.052],F=[.055,.062,.066];function M(A,_,P,V,q,U,Z=r.range(-.5,.5)){let[re,te]=t.atDistance(A,_),ae=Math.max(.3,a(re,te))-.1,Me=Math.atan2(-re,-te)+Z;o.add(G,k(re,ae+q/2,te,Me,P,q,V),R,ae),o.add(W,k(re,ae+q,te,Me,P+.8,U,V+1),F,ae),o.add(G,k(re+Math.cos(Me)*P*.3,ae+q+U,te-Math.sin(Me)*P*.3,Me,.9,1.6,.9),R,ae)}M(2768,330,11,5,1.5,1.3,.12),M(2840,330,8.4,5.6,1.6,1.6,.2),M(262,690,11,7,2.1,2.4,.5),M(352,660,8,6,2,1.9,-.2),M(60,640,12,7,2,2.2,-.3),M(-180,700,14,9,2.4,3.2,.3),M(3180,600,13,8,2.3,3,-.3);{let A=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(.03,1)]),_=new s.ExtrudeGeometry(A,{depth:1,steps:5,bevelEnabled:!1});_.translate(0,0,-.5);let P=_.attributes.position;for(let re=0;re<P.count;re++)P.setY(re,P.getY(re)*(1-.16*(1-4*(P.getZ(re)+.1)**2)));_.rotateY(Math.PI/2),_.computeVertexNormals();let[V,q]=t.atDistance(1834,166),U=a(V,q)-.1,Z=Math.atan2(-V,-q)+1.1;o.add(G,k(V,U+.55,q,Z,2.7,1.1,2.3),[.05,.036,.03],U),o.add(_,k(V,U+1,q,Z,3.1,1.45,3.1),[.04,.03,.026],U)}for(let[A,_,P]of[[2515,318,8],[2701,300,4.2]]){let[V,q]=t.atDistance(A,_),U=Math.max(.3,a(V,q)),Z=Math.atan2(-V,-q);o.add(G,k(V,U+.45,q,Z,P,.9,3.2),[.03,.04,.018],U),o.add(W,k(V,U+.9,q,Z,P,.4,3.4),[.3,.29,.3],U)}function C(A,_,P,V,q){let[U,Z]=t.atDistance(A,_),re=t.heightAt(A,P,_),te=Math.atan2(-U,-Z)+.35;if(o.add(G,k(U,re*.4,Z,te,V,re*.8,V),q?R:[.05,.03,.03],.4),o.add(N,k(U,re*.8,Z,te,V*1.04,re*.2,V*1.04),F,.4),!q)return;let ae=V*2.6;o.add(G,k(U+Math.cos(te)*ae,re*.1,Z-Math.sin(te)*ae,te,V*4.2,re*.2,V*2),R,.4),o.add(W,k(U+Math.cos(te)*ae,re*.2,Z-Math.sin(te)*ae,te,V*4.2,re*.15,V*2.2),F,.4)}C(1487,700,27,1.3,!1),C(3420,1900,30,4,!0);let H=new s.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:s.DoubleSide,alphaToCoverage:!0});return H.name="far trees",H.onBeforeCompile=A=>{e.addSharedUniforms(A),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float aRim;
varying float vRim;
varying vec3 vTree;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRim = aRim;
vTree = position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},H.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:n,treeMaterial:H}}var Hi=[.74,.66,.62],Ii=[.21,.185,.155],da=[.06,.05,.042];function dn(e,t){let{THREE:o,groundHeight:s,ground:a,CONFIG:c}=e,r=e.rng("terrain-props"),l=bo(e),n=bo(e),h=[],i=new o.BoxGeometry(1,1,1),d=new o.CylinderGeometry(.85,1,1,7),f=new o.Matrix4,w=new o.Matrix4,m=new o.Euler,p=new o.Quaternion,y=(S,z=.18)=>{let x=1+r.range(-z,z);return S.map(E=>E*x)},b=(S,z,x,E,G,W,N,k,R,F,M=0,C=0,H=0)=>{w.compose(new o.Vector3(G,W,N),p.setFromEuler(m.set(M,C,H)),new o.Vector3(k,R,F)).premultiply(f),S.add(z,w,x,E)},D=(S,z,x,E,G=0,W=0)=>f.compose(new o.Vector3(S,z,x),p.setFromEuler(m.set(G,E,W,"YXZ")),new o.Vector3(1,1,1)),T=(S,z)=>Math.atan2(-S,-z);m.order="XYZ";function v(S,z,x,E){let[G,W,N]=t.onGround(S,z);D(G,W-.1,N,T(G,N)+E),m.order="XYZ";let k=x,R=(...F)=>b(n,i,y(Hi,.06),W,...F);for(let F of[-1,.45,1]){let M=F*(k/2-.12);R(M,.21,.2,.07,.46,.07),R(M,.42,-.25,.07,.9,.06,-.16),R(M,.41,0,.05,.06,.5)}for(let F=0;F<4;F++)R(0,.455,.2-F*.13,k,.03,.1);R(0,.41,.26,k,.09,.03),R(0,.84,-.31,k,.11,.03,-.16),h.push({what:"bench",x:G,z:N,radius:k/2+.4})}v(790,1289,2.4,.25),v(1171,1291,3,-.05);{let[,,S]=t.shoreAlong(1313,0,40),[z,x]=t.atDistance(1313,S-.7);D(z,0,x,T(z,x)+.12,0,.02),m.order="XYZ";for(let E=0;E<4;E++)b(l,i,y(Ii),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-E*.24,2.5+r.range(-.15,.15),.045,.21);for(let E of[-1,.05,1])for(let G of[-.3,.32])b(l,d,y(da),0,E,-.05,G,.05,.5,.05);h.push({what:"jetty",x:z,z:x,radius:1.25})}{let z=c.LAYOUT.path.xCenter-1.25,x=s(z,-188);D(z,x,-188,.05),m.order="XYZ";for(let E of[-1,1])b(n,i,y(da),x,E*.6,.66,0,.13,1.35,.13);for(let E=0;E<6;E++)b(n,i,y(da),x,0,.26+E*.19,0,1.15,.183,.05);b(n,i,y(da),x,0,.72,.05,1.3,.11,.05,0,0,.7),h.push({what:"gate",x:z,z:-188,radius:1.2})}for(let[S,z,x,E]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let G=s(S,z);D(S,G,z,r.range(0,3)),m.order="XYZ",b(n,d,y([.075,.066,.055]),G,0,x/2-.12,0,.055,x,.055,E,0,E*.6),h.push({what:"post",x:S,z,radius:.15})}let g=[0,1,2].map(S=>{let z=new o.IcosahedronGeometry(1,0),x=z.attributes.position;for(let E=0;E<x.count;E++){let G=.75+.45*a.noise2(x.getX(E)*3+S*11,x.getZ(E)*3+x.getY(E)*5+9);x.setXYZ(E,x.getX(E)*G,x.getY(E)*G*.65,x.getZ(E)*G)}return z.computeVertexNormals(),z});for(let S=0,z=0;S<420&&z<12e3;z++){let x=6-62*Math.pow(r(),1.4),E=c.LAYOUT.path.xCenter+r.range(-1.35,1.35),G=a.pathMask(E,x);if(r()>.06+3.2*G*(1-G)+.35*G)continue;let W=.01+.045*Math.pow(r(),3.5),N=s(E,x);D(E,N+W*.1,x,r.range(0,6.28)),m.order="XYZ";let k=r.range(.75,1.15);b(n,g[S%3],[.27*k,.21*k,.18*k],N,0,0,0,W,W,W*r.range(.7,1.3)),S++}let L=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return L.name="terrain props",L.onBeforeCompile=S=>{e.addSharedUniforms(S),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},L.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:n,material:L,places:h}}var Ni=1500;async function Vi(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.Group;c.name="terrain";let r=(S,z,x,E,{order:G=0,parent:W=c,tall:N=1.8}={})=>{let k=M=>{let C=new t.Mesh(M,x);return C.name=S,C.renderOrder=G,E&&C.layers.set(a.MAIN_ONLY),W.add(C),C},R=Gs(t,z,e.eye,Ni,{grow:M=>M*N+.5}).map(M=>({mesh:k(M.geometry),block:M.block}));if(R.length===1)return e.culler.add(R[0].mesh,R[0].block),[R[0].mesh];z.boundingSphere||z.computeBoundingSphere();let F=k(z);return e.culler.addSet(F,R),[F,...R.map(M=>M.mesh)]},l=ln(e),n=new t.PlaneGeometry(1,1);e.buildShader?.(l.material,n),n.dispose();let h=[],i=new t.Group;i.name="ground",c.add(i);for(let S of nn(e)){let z=r(`ground ${S.name}`,S.geometry,l.material,S.mainOnly,{order:10,parent:i});S.name==="unmirrored"&&h.push(...z)}let d=un(e),f=dn(e,d),w=hn(e,d,f.dry),m=e.mirrorNeed,[p,y]=Hs(t,w.trees.build(),(S,z,x,E,G,W,N,k,R)=>m.point(S,z,x)||m.point(E,G,W)||m.point(N,k,R)||m.point((S+E+N)/3,(z+G+k)/3,(x+W+R)/3)||m.point((S+E)/2,(z+G)/2,(x+W)/2)||m.point((E+N)/2,(G+k)/2,(W+R)/2)||m.point((N+S)/2,(k+z)/2,(R+x)/2)),b=[],D=[];if(p&&D.push(...r("far trees",p,w.treeMaterial,!1,{tall:3})),y){let S=r("far trees",y,w.treeMaterial,!0,{tall:3});D.push(...S),b.push(...S)}D.push(...r("right wood",w.wood.build(),w.treeMaterial,!0,{tall:3})),b.push(...h);let T=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(c);let v=l.uniforms,g=(S,z,x)=>s.define({id:`terrain.${S}`,tab:"Terrain",label:z,...x});g("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:S=>v.uPathVis.value=S}),g("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:S=>v.uGroundTint.value.setRGB(...S)}),g("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:S=>v.uTexScale.value=S}),g("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:S=>v.uWetness.value=S});let L=(S,z,x,E)=>g(S,z,{min:0,max:1,step:.01,value:E,onChange:G=>x.value=G});return L("trackPatches","Track: grain gathered into damp and dry patches",v.uTrackPatches,0),L("trackRagged","Track: wandering edges and middle strip",v.uTrackRagged,0),L("bankLip","Far bank waterline: lighter, broken lip",v.uBankLip,0),L("ditchRim","Right ditch: rough near bank hides water",v.uDitchRim,1),g("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:S=>{for(let z of D)z.userData.on=S>.001,z.scale.y=Math.max(S,.001)}}),{group:c,ground:i,places:f.places,groundMaterial:l,update(){if(l.prepare(),m.lean!==T){T=m.lean;for(let S of b)S.layers.set(T?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(c),c.traverse(S=>S.geometry&&S.geometry.dispose()),l.material.dispose(),l.dispose(),w.treeMaterial.dispose(),f.material.dispose();for(let S of l.textures)S.dispose()}}}var ja={};io(ja,{TEXTURED:()=>pa,create:()=>t0});var lt=eo(Wt()),Kt=e=>e.isVector3?e:new lt.Vector3(e[0],e[1],e[2]),fa=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,s,a,c=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(s,a);let r=c*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,s,a,c,r){let l=new lt.Vector3().subVectors(s,t).cross(new lt.Vector3().subVectors(a,o)).normalize(),n=[t,o,s,t,s,a],h=[0,1,2,0,2,3];n.forEach((i,d)=>this.vert(i,l,c[h[d]][0],c[h[d]][1],r))}beam(t,o,s=[1,0,0],a={}){let c=t.map(Kt),r=c.length,l=[],n=[],h=this.rnd()*3,i=this.rnd()*3,d=.86+.14*this.rnd();for(let f=0;f<r;f++){let w=new lt.Vector3().subVectors(c[Math.min(r-1,f+1)],c[Math.max(0,f-1)]).normalize(),m=Kt(Array.isArray(s[0])||s[0]?.isVector3?s[f]:s),p=m.clone().addScaledVector(w,-m.dot(w)).normalize(),y=new lt.Vector3().crossVectors(w,p),[b,D]=typeof o=="function"?o(f/(r-1)):o,T=(v,g)=>c[f].clone().addScaledVector(p,v*b/2).addScaledVector(y,g*D/2);l.push([T(-1,-1),T(1,-1),T(1,1),T(-1,1)]),f&&(h+=c[f].distanceTo(c[f-1])),n.push([h/this.tile,b/this.tile,D/this.tile])}for(let f=0;f<r-1;f++)for(let w=0;w<4;w++){let m=(w+1)%4,p=n[f][1+w%2],y=i+w*.27;this.quad(l[f][w],l[f][m],l[f+1][m],l[f+1][w],[[y,n[f][0]],[y+p,n[f][0]],[y+p,n[f+1][0]],[y,n[f+1][0]]],d)}if(!a.open){let f=[[0,0],[.1,0],[.1,.1],[0,.1]],w=l[0],m=l[r-1];this.quad(w[3],w[2],w[1],w[0],f,d),this.quad(m[0],m[1],m[2],m[3],f,d)}}box(t,o,s,a,c){let r=Kt(t),[l,n]=c?c.map(Kt):[new lt.Vector3(1,0,0),new lt.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(n,-s/2),r.clone().addScaledVector(n,s/2)],[o,a],l)}pole(t,o,s,a,c=7,r={}){let l=Kt(t),n=Kt(o),h=new lt.Vector3().subVectors(n,l),i=h.length();h.normalize();let d=Math.abs(h.y)>.9?new lt.Vector3(1,0,0):new lt.Vector3(0,1,0);d.addScaledVector(h,-d.dot(h)).normalize();let f=new lt.Vector3().crossVectors(h,d),w=this.rnd()*3,m=this.rnd()*3,p=.86+.14*this.rnd(),y=r.segs??1,b=r.bend??0,D=(T,v)=>{let g=v/y,L=T/c*Math.PI*2,S=s+(a-s)*g,z=d.clone().multiplyScalar(Math.cos(L)).addScaledVector(f,Math.sin(L)),x=l.clone().addScaledVector(h,i*g).addScaledVector(z,S);return x.y-=b*4*g*(1-g),[x,z,w+T/c*6.28*s/this.tile,m+i*g/this.tile]};for(let T=0;T<y;T++)for(let v=0;v<c;v++){let g=[D(v,T),D(v+1,T),D(v+1,T+1),D(v,T+1)];for(let L of[0,1,2,0,2,3])this.vert(g[L][0],g[L][1],g[L][2],g[L][3],p)}for(let T=1;T<c-1;T++){for(let v of[0,T+1,T])this.vert(D(v,0)[0],h.clone().negate(),v*.03,0,p);for(let v of[0,T,T+1])this.vert(D(v,y)[0],h,v*.03,0,p)}}grid(t,o,s,{wrap:a=!1,flip:c=!1}={}){let r=[];for(let f=0;f<=o;f++)for(let w=0;w<=t;w++)r.push(s(w,f));let l=(f,w)=>r[w*(t+1)+f],n=r.map(()=>new lt.Vector3),h=[],i=new lt.Vector3,d=new lt.Vector3;for(let f=0;f<o;f++)for(let w=0;w<t;w++){let m=f*(t+1)+w,p=[m,m+1,m+t+2,m+t+1];for(let y of[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]){let b=c?[y[0],y[2],y[1]]:y;i.subVectors(r[b[1]].p,r[b[0]].p),d.subVectors(r[b[2]].p,r[b[0]].p);let D=i.clone().cross(d);if(!(D.lengthSq()<1e-14)){for(let T of b)n[T].add(D);h.push(b)}}}if(a)for(let f=0;f<=o;f++){let w=n[f*(t+1)],m=n[f*(t+1)+t];w.add(m),m.copy(w)}for(let f of n)f.normalize();for(let f of h)for(let w of f)r[w].tint&&(this.tint=r[w].tint),this.sheltered=!!r[w].sheltered,this.vert(r[w].p,n[w],r[w].u,r[w].v,r[w].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,s,a=[0,0,1],c=[1,0,0],r=20,l=6){let n=Kt(t),h=Kt(a),i=Kt(c),d=new lt.Vector3().crossVectors(h,i);this.grid(r,l,(f,w)=>{let m=f/r*Math.PI*2,p=w/l*Math.PI*2,y=i.clone().multiplyScalar(Math.cos(m)).addScaledVector(d,Math.sin(m));return{p:n.clone().addScaledVector(y,o+s*Math.cos(p)).addScaledVector(h,s*Math.sin(p)),u:m,v:p}})}get triangles(){return this.pos.length/9}geometry(){let t=new lt.BufferGeometry;return t.setAttribute("position",new lt.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new lt.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new lt.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new lt.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new lt.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:fn,sin:mn,cos:Wi,min:gn,max:jt,abs:Po,floor:pn,sqrt:Oi,pow:yl}=Math,$t=(e,t,o)=>gn(o,jt(t,e)),_o=(e,t,o)=>e+(t-e)*o,ao=(e,t,o)=>{let s=$t((o-e)/(t-e),0,1);return s*s*(3-2*s)},Ht={from:-.05,past:.03,over:1.045};function vn({width:e=256,height:t=2048,length:o=11.9,wide:s=2.1,bars:a=32,rnd:c=Math.random,worn:r=1}={}){let l=new Uint8Array(e*t*4),n=s*Ht.over,h=o+Ht.past-Ht.from,i=1/Ht.over,d=-Ht.from/h,f=1-Ht.past/h,w=64,m=Float32Array.from({length:w*w},()=>c()),p=(G,W)=>{let N=pn(G),k=pn(W),R=G-N,F=W-k,M=N&w-1,C=N+1&w-1,H=(k&w-1)*w,A=(k+1&w-1)*w,_=R*R*(3-2*R),P=F*F*(3-2*F);return _o(_o(m[H+M],m[H+C],_),_o(m[A+M],m[A+C],_),P)},y=[1/3,2/3,1].map((G,W)=>({u:G*i,w:.07*(W===2?1.1:.9+.3*c())/n,bow:.012*r*(c()-.5),ph:c()*6})),b=Array.from({length:a},(G,W)=>{let N=W===0||W===a-1;return{v:_o(d+.004,f-.003,W/(a-1))+(N?0:r*(c()-.5)*.12/h),w:.064*(.75+.5*c())/h,tilt:r*(c()-.5)*.09/h,over:i+(.02+c()*.05)/n}}),D=.905*i,T=o-.5,v=1.75,g=.62,L=2.45,S=G=>{let W=(1.1-Oi(jt(0,1.21-.4*G)))/.2;return(1-W)*(1-W)*v+2*W*(1-W)*L+W*W*g},z=G=>T-.16*mn(fn*G),x=[.31,.62].map(G=>G*D),E=Array.from({length:e},(G,W)=>{let N=$t((W+.5)/e/D,0,1);return{hub:S(N),tip:z(N)}});for(let G=0;G<t;G++){let W=(G+.5)/t,N=(W-d)*h,k=b.filter(F=>(Po(W-F.v)-Po(F.tilt)*.5)*t<F.w*t*.95+3),R=.006*i*(.5+.5*Wi(W*t*(2*fn)/(t/16)));for(let F=0;F<e;F++){let M=(F+.5)/e,C=0,H=0;if(W>=d-.002&&W<=f+.004){for(let ge of y){let le=Po(M-(ge.u+ge.bow*mn(W*9+ge.ph)))*e,De=ge.w*e/2;C=jt(C,$t(De-le+.5,0,1)),H=jt(H,1-ao(De*.6,De*1.9+1.5,le))}H=jt(H,1-ao(1.5,5,M*e))}for(let ge of k){if(M>ge.over)continue;let le=Po(W-(ge.v+ge.tilt*(M-.5)))*t,De=ge.w*t/2;C=jt(C,$t(De-le+.5,0,1)),H=jt(H,1-ao(De*.6,De*1.9+2,le))}let{hub:A,tip:_}=E[F],P=$t((D-R-M)*e+.5,0,1),V=$t((N-A)/h*t+.5,0,1),q=$t((_-N)/h*t+.5,0,1),U=P*V*q,Z=gn((D-R-M)*n,M*n+.03,N-A,_-N),re=1-ao(.035,.06,Z),te=0;for(let ge of x)te=jt(te,1-ao(.012,.028,Po(M-ge)*n));let ae=.985+.03*(p(F*.9,G*.9)-.5)+.012*(((F>>1)+(G>>1))%2),Me=.86+.14*ao(.15,.75,p(M*5.5+3.1,W*14+1.7)*.6+p(M*1.9,W*46)*.4),He=1-.16*(1-ao(0,.9,N-A))-.07*(1-ao(0,.25,Z)),we=1-.05*H,Ce=ae*Me*He*we*(1-.07*te)*(1-.05*re),Re=.8+.4*p(M*40+9,W*300+5),We=.78+.22*p(M*9+7,W*60+2),$e=U*We*Me*(1-.45*re)*(1-.4*te)*(1-.72*H),Pe=(G*e+F)*4,Ie=jt(U,C);l[Pe]=$t(_o(Re,Ce,U),0,1)*255,l[Pe+1]=U*255,l[Pe+2]=$t($e,0,1)*255,l[Pe+3]=Ie*255}}return{data:l,width:e,height:t}}var yn=eo(Wt());var{PI:rt,sin:xt,cos:et,min:qa,max:No,abs:Io,pow:ko,round:xn}=Math,so=(e,t,o)=>qa(o,No(t,e)),Je=(e,t,o)=>e+(t-e)*o,It=(e,t,o)=>{let s=so((o-e)/(t-e),0,1);return s*s*(3-2*s)},be=(e,t,o)=>new yn.Vector3(e,t,o);function Ua(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let s=0;for(;e[s+1][0]<t;)s++;let[a,c]=e[s],[r,l]=e[s+1],n=r-a,h=s?(l-e[s-1][1])/(r-e[s-1][0]):(l-c)/n,i=s+2<o?(e[s+2][1]-c)/(e[s+2][0]-a):(l-c)/n,d=(t-a)/n,f=d*d,w=f*d;return(2*w-3*f+1)*c+(w-2*f+d)*n*h+(-2*w+3*f)*l+(w-f)*n*i}}var kt=2.2,qi=Ua([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function bn(e,t,{dome:o=0,flat:s=2.4,w:a=1,h:c=1,drop:r=0,droop:l=0}={}){let n=e.hub-2.24,h=d=>t*qi(Je(2.2,11.65,(d-kt)/(n-kt)));return{k:t,top:n,R:h,profile:d=>Je(Ki(d),.96*ko(No(0,1-ko(d,s)),.5),o*It(0,.2,d)),capW:t*a,capH:c,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:d=>h(d)*et(rt/8)}}function kn(e,t,o){let s=e-xn(e/(rt/4))*(rt/4),a=t*et(rt/8)/et(s),c=t*(1-o),r=so(.5+(c-a)/(2*.022*t),0,1);return Je(c,a,r)-.022*t*r*(1-r)}function Mn(e,t,o,{cols:s=12,rows:a=40,off:c=[0,0],tip:r=[0,0],relief:l=1}){let n=s*8,h=(m,p,y)=>{let b=so((y-kt)/(t.top-kt),0,1);return be(c[0]+r[0]*b+xt(m)*p,y,c[1]+r[1]*b+et(m)*p)},{top:i,R:d}=t,f=[[.62,kt+.3],[.5,kt+.06],[.3,kt-.03],[.12,kt-.02],[.02,kt+.06]],w=a+f.length;return e.grid(n,w,(m,p)=>{let y=m/n*rt*2,b=m%n/n,D,T=0;if(p<f.length)T=f[p][0],D=f[p][1];else{let R=(p-f.length)/a;D=Je(kt+.16,i,R)}let v=b*8,g=o(v*2.2+3,D*.7)-.5,L=o(v*9,D*2.6+40)-.5,S=p<f.length?(o(v*14,90)-.5)*.18*l:0,z=kn(y,d(No(D,kt)),.012)-T+(g*.13+L*.05)*l,x=Je(.55,1,It(0,1.5,i-D)),E=p<f.length-1?.55:Je(.85,1,It(0,.5,D-kt)),G=.78+.45*(o(v*6+7,D*.22)-.5)+.6*(o(v*1.3,D*.35+20)-.5),W=o(v*.9+60,D*.22+5)-.5,N=[1+.7*W,1,1+1.1*W],k=.5*(o(v*1.7+11,D*.45)-.5);return{p:h(y,z,D+S),u:m/n*14+k,v:D/2,k:qa(1.1,G)*x*E,tint:N,sheltered:p<f.length}},{wrap:!0}),h}function Sn(e,t,{off:o=[0,0],cols:s=4}){let a=s*8,c=[-.6,0,.5,1.3,kt+.32];e.grid(a,c.length-1,(r,l)=>{let n=r/a*rt*2,h=c[l],i=n-xn(n/(rt/4))*(rt/4),d=t.k*Je(5.42,5.25,so(h/kt,0,1))*et(rt/8)/et(i);return{p:be(o[0]+xt(n)*d,h,o[1]+et(n)*d),u:r/a*16,v:h/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function Tn(e,t,{off:o=[0,0],front:s=0}){let c=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,n)=>{let h=l/48*rt*2,i=kn(h,r[n]*t.k*1.01,.04);return{p:be(o[0]+xt(h)*i,c[n],o[1]+et(h)*i),u:l/48*14,v:c[n]/1.5,k:[.6,1,.9,.55][n]*Je(1,.3,It(.9,.975,et(h-s+.12))),sheltered:!0}},{wrap:!0})}function Bo(e,t,o){let s=t*rt/180,a=be(xt(s),0,et(s)),c=be(et(s),0,-xt(s));return{N:a,X:c,at(r,l,n=0,h=null){let i=(h??(l<kt?e.k*Je(5.42,5.25,l/kt)*et(rt/8):e.apothem(l)))+n;return be(o[0],l,o[1]).addScaledVector(a,i).addScaledVector(c,r)}}}var Ka=[.7,.68,.61],Wa=[.12,.09,.06],Ui=[.035,.034,.036];function Go(e,t,o,s,a,c,r){let l=o.at(s,a-r/2,0),n=o.at(s,a+r/2,0),h=No(l.clone().sub(o.at(0,a,0,0)).dot(o.N),n.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,i=(w,m,p=0)=>o.at(w,m,p,h),d=be(0,1,0);t.color=[.055,.044,.035],t.beam([i(s,a-r/2-.1,-.3),i(s,a+r/2+.1,-.3)],[c+.2,.62],o.X),e.color=Ui,e.beam([i(s,a-r/2,.012),i(s,a+r/2,.012)],[c,.03],o.X),e.color=Wa;let f=.065;for(let w of[-1,1])e.beam([i(s+w*c/2,a-r/2,.03),i(s+w*c/2,a+r/2,.03)],[f,.06],o.X);e.beam([i(s-c/2-.03,a+r/2,.03),i(s+c/2+.03,a+r/2,.03)],[f,.06],d),e.beam([i(s-c/2-.1,a-r/2-.03,.06),i(s+c/2+.1,a-r/2-.03,.06)],[.09,.14],d),e.beam([i(s,a-r/2,.03),i(s,a+r/2,.03)],[.035,.035],o.X),e.beam([i(s-c/2,a,.03),i(s+c/2,a,.03)],[.035,.035],d),e.color=[.78,.58,.32],e.beam([i(s,a-r*.4,.05),i(s,a-r*.05,.05)],[c*.42,.02],o.X),t.beam([i(s+c/2+.28,a-r/2,.03),i(s+c/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([i(s-c/2-.22,a+r/2+.17,.06),i(s+c/2+.22,a+r/2+.17,.06)],[.08,.34],d)}function zn(e,t,o,s,a,c){let r=be(0,1,0);e.detail=t.detail=o.detail=.45;let l=(T,v,g,L)=>{let S=s.k*5.4*et(rt/8)+.03,z=(E,G,W=0)=>T.at(E,G,W,S);t.color=[.06,.047,.037];let x=5;for(let E=0;E<x;E++){let G=v-L/2+(E+.5)*L/x;t.beam([z(G,.28,0),z(G,.28+g,0)],[L/x-.015,.06+.012*(E%2)],T.X)}for(let E of[.65,.28+g-.4])t.beam([z(v-L/2,E,.05),z(v+L/2,E,.05)],[.13,.05],r);e.color=Wa;for(let E of[-1,1])e.beam([z(v+E*(L/2+.05),.1,.03),z(v+E*(L/2+.05),.33+g,.03)],[.1,.12],T.X);e.beam([z(v-L/2-.12,.35+g,.03),z(v+L/2+.12,.35+g,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let E=0;E<7;E++)o.beam([z(v-L/2-.45,.22,.14+E*.2),z(v+L/2+.45,.22,.14+E*.2)],[.18,.05],T.N);for(let E of[-1,0,1])o.beam([z(v+E*(L/2+.2),.1,.05),z(v+E*(L/2+.2),.1,1.4)],[.12,.16],T.X);o.beam([z(v-L/2-.2,.08,1.62),z(v+L/2+.2,.08,1.62)],[.3,.07],T.N)},n=Bo(s,45,a);l(n,1.3,1.85,1),l(Bo(s,225,a),0,1.85,1.1),Go(e,t,n,.12,3.95,.62,.68),Go(e,t,n,0,6.75,.55,.6),Go(e,t,Bo(s,180,a),.1,5.2,.55,.62),Go(e,t,Bo(s,270,a),0,4.4,.6,.66),Go(e,t,Bo(s,225,a),0,5.6,.6,.66),e.detail=.6;let h=.52,i=T=>[n.at(T,0,1,s.k*5.42*et(rt/8)),n.at(T,3.95,.12)],[d,f]=i(-.4),[w,m]=i(.4);for(let[T,v,g]of[[0,h,[.5,.48,.42]],[h,1,Wa]]){e.color=g;for(let[L,S]of[[d,f],[w,m]])e.beam([L.clone().lerp(S,T),L.clone().lerp(S,v)],[.06,.1],n.X);for(let L=1;L<14;L++){let S=L/14;S>T&&S<=v&&e.pole(d.clone().lerp(f,S),w.clone().lerp(m,S),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(n.at(-1.15,1.35,.75,s.k*5),n.at(-.85,4.75,.14),.028,.022,5);let{n:p,r:y}=c,b=(T,v,g)=>be(0,v,0).addScaledVector(y,T).addScaledVector(p,g);e.detail=.75,e.color=[.6,.57,.5],e.pole(b(-5.5,.2,3.5),b(-4.7,3.75,3.15),.075,.06,7),e.pole(b(-5.65,1.75,3.45),b(-5,1.1,3.4),.04,.04,6);let D=-4.35;for(let T of[4.9,5.5])e.beam([b(D,-.2,T),b(D,.5,T)],[.2,.14],y);e.beam([b(D-.35,.5,5.2),b(D+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([b(-4,.3,5.3),b(-3.2,1.45,5.2)],[.42,.3],p),e.color=Ka,e.beam([b(-3.2,1.45,5.2),b(-2.95,2,5.2)],[.3,.24],p)}function Cn(e,t,o,s,a){t.detail=e.detail=.7;let c=[];for(let r=0;r<9;r++){let l=rt*.5+rt*(r+.5)/9;c.push([et(l-rt/2+rt/2)*9.6,-xt(l-rt/2)*9.6])}c.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of c){let n=be(0,0,0).addScaledVector(s.r,r).addScaledVector(s.n,l),h=a(n.x,n.z);t.color=[.2,.165,.13],t.pole([n.x,h-.5,n.z],[n.x,h+.2,n.z],.13,.12,8),e.color=Ka,e.pole([n.x,h+.2,n.z],[n.x,h+.36,n.z],.128,.11,8)}}function Rn(e,t,o,s){let{n:a,r:c}=t,{rnd:r}=e,l=(f,w,m)=>{let p=be(0,0,0).addScaledVector(c,f).addScaledVector(a,m);return p.y=o(p.x,p.z)+w,p},n=be(0,1,0);e.detail=.4;let h=s*3.6,i=s*7.8;e.color=[.06,.045,.035],e.beam([l(h,1.1,2.6),l(i,.55,2.6)],f=>[Je(3,1.7,f),2.4],n),e.color=[.075,.05,.036],e.beam([l(h-s*.3,2.75,2.6),l((h+i)/2,1.95,2.6),l(i+s*.35,1.35,2.7)],[2.9,.16],a);for(let f=0;f<6;f++){let w=-s*(5.1+f*.45);e.color=[.1,.07,.05].map(m=>m*r.range(.7,1.2)),e.beam([l(w,-.2,3.2),l(w+r.range(-.1,.1),r.range(.7,1.5)*(1-f*.09),3.2)],[.5,.9],c)}e.color=[.13,.1,.075];let d=null;for(let f=0;f<13;f++){let w=-11+f*1.85+r.range(-.3,.3),m=r.range(.95,1.35),p=6.6+r.range(-.25,.25);if(e.beam([l(w,-.3,p),l(w+r.range(-.12,.12),m,p)],[.14,.12],c),d&&r()<.8)for(let y of[.45,.85])e.beam([l(d[0],y,d[1]),l(w,y+r.range(-.12,.08),p)],[.09,.05],n);d=[w,p]}}var Ki=Ua([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),vt=3.05,wn=(e,t)=>e-.62*t*t*It(0,vt,e),Oa=-5.45;function Ho(e,t){let o=so((-t-1)/4.45,0,1),s=ko(1-ko(o,6),.5),a=e.capW*Je(3.42,3.16,It(-1,vt,t))*s,c=Ua([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*c*ko(1-ko(o,7),.62)}}function En(e,t,o,s,a,{slices:c=40,across:r=40,dx:l=0,relief:n=1,hero:h=!0}){let i=s.eave,d=v=>i-s.droop*v,f=(v,g,L=0)=>{let{w:S,h:z}=Ho(s,v),x=1-Io(g),E=x<=0?0:.5-.5*et(rt*x),G=s.profile(E)*S*(g<0?-1:1);return be(l+G*(1-L/3),d(v)+E*z*(1-L/4),wn(v,E))},w=v=>{let g=1-v/c;return Je(vt,Oa,g*(1.6-.6*g))};e.detail=0;let m=[];for(let v=0;v<=c;v++)m.push(w(v));m[0]=Oa+.001,e.grid(r,c,(v,g)=>{let L=v/r*2-1,S=f(m[g],L),z=m[g],x=so((S.y-i)/3.9,0,1),E=(a(S.z*1.1+5,L*4+50)-.5)*.14+(a(S.z*4+9,L*11+70)-.5)*.05,G=be(l,i+1.2,so(S.z,-3,1.5)),W=S.clone().sub(G).normalize();S.addScaledVector(W,E*n),(v===0||v===r)&&(S.y+=(a(S.z*5,33)-.5)*.12*n);let N=.84+.3*(a(S.z*3+2,L*1.5+8)-.5)+.25*(a(S.z*.8,L*2+15)-.5),k=z>-3?z/2:-1.5-(rt/2-Math.atan2(Io(S.x-l)+1e-4,-(z+3)))*1.6;return{p:S,u:k,v:x*2.4,k:qa(1,N)*Je(.8,1,It(0,.12,x))}},{flip:!0}),e.grid(r,2,(v,g)=>{let L=v/r*2-1,S=f(vt,L,g===0?0:.32);return S.z+=[0,.03,-.45][g],{p:S,u:L*3,v:g*.15,k:[.9,.7,.5][g],sheltered:!0}},{flip:!0}),e.grid(1,c,(v,g)=>{let{w:L}=Ho(s,m[g]);return{p:be(l+(v?1:-1)*L*.985,d(m[g])+.03,m[g]),u:v,v:m[g]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let p=h?13:5,y=Ho(s,vt).w*.95,b=Ho(s,vt).h,D=v=>{let g=0,L=1,S=Io(v)/(Ho(s,vt).w*.965);for(let z=0;z<18;z++){let x=(g+L)/2;s.profile(x)>S?g=x:L=x}return g*b*.985};for(let v=0;v<p;v++){let g=Je(-y,y,v/p),L=Je(-y,y,(v+1)/p),S=vt-.34+(h?.03*(v%2):0),z=.8+.2*a(v*3.3,4);t.color=[.066*z,.051*z,.039*z];let x=d(vt)-.12-.12*It(y,y*.6,Io(g+L)/2),E=be(l+g,x,S),G=be(l+L,x,S),W=F=>wn(vt,F/b)-vt,N=be(l+L,d(vt)+D(L),S+W(D(L))),k=be(l+g,d(vt)+D(g),S+W(D(g))),R=v*.37;if(t.quad(E,G,N,k,[[R,0],[R+.13,0],[R+.13,(N.y-x)/2],[R,(k.y-x)/2]]),h){let F=be(0,0,-.04);t.quad(G,G.clone().add(F),N.clone().add(F),N,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(E.clone().add(F),E,k,k.clone().add(F),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let T=(v,g,L,S,z,x)=>{o.color=x;let E=14,G=be(l+v,g,vt+.32),W=be(0,0,1),N=k=>{let R=k/E*rt*2,F=.62-.38*et(R)*z;return be(G.x+et(R)*L,g+xt(R)*S*F+.12*et(R)*z,G.z)};for(let k=0;k<E;k++)for(let R of[G,N(k),N(k+1)])o.vert(R,W,0,0)};t.color=[.05,.04,.032],t.detail=h?.3:.4,t.beam([be(l-y*.72,i+.22,vt+.2),be(l,i+.24,vt+.24),be(l+y*.72,i+.22,vt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,h&&(T(-.62,i+.22,.72,.36,-1,[.6,.55,.52]),T(1.3,i+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([be(l-y*.84,i+.02,vt+.3),be(l+y*.84,i+.02,vt+.3)],[.06,.03],[0,1,0]))}function Dn(e,t,o,{dx:s=0,layout:a={},hero:c=!0,sides:r=7,fat:l=1}){let n={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},h=o.eave,i=[.22,.18,.14],d=(T,v,g)=>T.clone().addScaledVector(v.clone().sub(T).normalize(),-g);e.color=i,e.detail=.15;let f=be(s,.55,n.foot),w=o.hub-1.12;e.beam([be(s-n.spruit,w,n.spruitZ),be(s,w,n.spruitZ),be(s+n.spruit,w,n.spruitZ)],T=>{let v=1-Io(T-.5);return[.34*l*(.4+.6*v),.36*l*(.4+.6*v)]},[0,0,1]);let m=h+.3;e.beam([be(s-n.short,m,n.shortZ),be(s+n.short,m,n.shortZ)],[.28*l,.28*l],[0,0,1]);let p=be(s,h+.75,Oa+1);e.shade=(T,v)=>Je(.62,1,It(0,1.4,h+.2-v)),e.pole(f.clone().add(be(0,-.1,-.12)),p,.24*l,.17*l,r+1,{segs:c?4:1}),e.shade=null;for(let T of[-1,1]){e.detail=.2;let v=be(s+T*(n.spruit-.3),w,n.spruitZ-.2),g=f.clone().add(be(T*.22,.05,.1));e.pole(g,d(v,g,.5),.135*l,.115*l,r,{segs:c?4:1,bend:.1}),e.detail=.35;let L=be(s+T*(n.short-.25),m,n.shortZ-.18),S=f.clone().lerp(p,.09).add(be(T*.2,0,0));e.pole(S,d(L,S,.45),.105*l,.09*l,r,{segs:c?3:1,bend:.05})}if(!c&&!a.wheel)return;e.detail=c?.55:.5;let y=be(s,1.35,n.foot-.35),b=.42,D=c?16:8;e.pole(y.clone().add(be(-.55,0,0)),y.clone().add(be(.75,0,0)),.13,.11,8),e.ring(y.clone().add(be(b,0,0)),.78,.055,[1,0,0],[0,1,0],D,c?6:4);for(let T=0;T<8;T++){let v=T*rt/4+.2,g=be(0,et(v),xt(v));e.pole(y.clone().add(be(b,0,0)),y.clone().add(be(b,0,0)).addScaledVector(g,1.08),.035,.03,5)}for(let T of[-.42,.18])e.beam([be(s+T,.05,n.foot+.1),be(s+T,1.6,n.foot-.4)],[.12,.18],[1,0,0]);e.beam([be(s-.7,.12,n.foot-.1),be(s+.7,.12,n.foot-.1)],[.22,.24],[0,0,1])}function An(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var ji=[.055,.043,.034],$i=[.05,.04,.032],Yi=[.19,.125,.09];function Ln(e,t,o,s,a){let{segs:c,r0:r=2.05,lead:l,board:n,slim:h=[1,1,1,1],edge:i,twist:d,hero:f,rnd:w}=a,m=b=>so((b-r)/(s-r),0,1),p=b=>Je(...n,m(b)),y=b=>Je(...i,m(b));for(let b=0;b<4;b++){let D=k=>Je(...l,m(k))*h[b],T=b*rt/2,v=b%2?-.2:.2,g=(k,R,F)=>{let M=Je(...d,m(R))*rt/180,C=R<r?M*It(1,r,R):M,H=k*et(C)+F*xt(C),A=-k*xt(C)+F*et(C)+v;return be(H*et(T)-R*xt(T),H*xt(T)+R*et(T),A)},L=k=>g(1,k,0).sub(g(0,k,0)),S=(k,R,F,M,C)=>Array.from({length:C+1},(H,A)=>g(k(Je(F,M,A/C)),Je(F,M,A/C),R)),z=(k,R,F)=>Array.from({length:F+1},(M,C)=>L(Je(k,R,C/F))),x=be(-xt(T),et(T),0);e.detail=0,e.color=ji;let E=be(et(T),xt(T),0);e.beam([0,.5,1].map(k=>be(-xt(T)*k*s,et(T)*k*s,v)),k=>[Je(.46,.24,k),Je(.36,.17,k)],E);let G=f?3:1,W=1.85;for(let k=0;k<G;k++){let R=A=>Je(D(A),p(A),(k+.5)/G),F=A=>(p(A)-D(A))/G+(f?.02:0),M=.8+.4*w();e.color=$i.map(A=>A*M);let C=W+(f?w()*.12:0),H=s+(f?(w()-.5)*.12:0);e.beam(S(R,.215-.022*k,C,H,c),A=>[F(Je(C,H,A)),.045],z(C,H,c))}o.detail=0,o.color=Yi;let N=No(8,c*2);o.grid(1,N,(k,R)=>{let F=Je(r+Ht.from,s+Ht.past,R/N);return{p:g(k?Je(p(F),y(F),Ht.over):p(F),F,0),u:k,v:R/N}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([x.clone().multiplyScalar(1.72).setZ(v),x.clone().multiplyScalar(1.8).setZ(v)],[.465,.37],E))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([be(0,0,-.55),be(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,f?12:6),t){t.detail=.25,t.color=Ka,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let b=0;b<4;b++){let D=b*rt/2+.6;t.pole([et(D)*.02,xt(D)*.02,.49],[et(D+.5)*.17,xt(D+.5)*.17,.49],.04,.03,5)}}}var ma=Math.PI/180,Fn={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Pn=[.195,.135,.107],Xi=[.115,.078,.055],Zi=[.2,.12,.085],Qi=[.76,.4,.12],_n=[.15,.75,1],Bn=[1,.2,.05],Ji=[.74,.7,.62],e0=.13;async function t0(e){let{THREE:t,scene:o,CONFIG:s,params:a,uniforms:c}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,n=[],h=a0(e),i=s.CAMERA.position,d=vn({rnd:e.rng("windmill-sailcloth")}),f=new t.DataTexture(d.data,d.width,d.height,t.RGBAFormat);f.wrapS=f.wrapT=t.ClampToEdgeWrapping,f.magFilter=t.LinearFilter,f.minFilter=t.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),f.needsUpdate=!0;let w={value:new t.Vector3(...Ji)},m={value:.3},p={value:.5};for(let v of s.MILLS){let g=s.millFrame(v),L=e.rng(`windmill-${v.id}`),S=Fn[v.id]??Fn.mill3,z=v.detail==="hero",x=v.detail==="mid",E=bn(v,S.k,S.cap),G={value:1},W={value:new t.Vector2},N={},k={value:new t.Vector3(0,0,v.radius)},R={value:new t.Vector3(v.x,v.ground,v.z)},F={value:new t.Vector4(E.apothem(2.2)*1.04,E.apothem(E.top)*1.04,E.top,3.4*E.capH)},M={body:_n.map(le=>le*(S.air??0)),cap:_n.map((le,De)=>.2*le*(S.air??0)+.3*Bn[De]*(S.bleed??0)),yard:[0,0,0],sails:Bn.map(le=>le*(S.bleed??0))},C=(le,De)=>{var Ke;return N[Ke=`${le}-${De}`]??(N[Ke]=r0(e,le,De,De==="sail"?{map:f}:z?h[De]:null,{uDetail:G,uHaze:W,uSag:k,uAir:{value:new t.Vector3(...M[le])},uSailColor:w,uSailLight:m,uSailBright:p,uMill:R,uMillShape:F}))},H={body:{},yard:{},cap:{},sails:{}},A=(le,De)=>{var Ze;let Ke=z||De==="sail"?De:"plain";return(Ze=H[le])[Ke]??(Ze[Ke]=new fa(L))},_=(le,De,Ke,Ze)=>{let it=A(le,De);return it.detail=0,it.shade=null,it.tile=Ze??1.5,it.color=Ke,it},P=new t.Vector3(i[0]-v.x,0,i[2]-v.z).normalize(),V=new t.Vector3(P.z,0,-P.x),q=z?-.18:0,U=z?-.2:0,Z=[V.x*q,V.z*q],re=[V.x*U,V.z*U],te=z?{cols:14,rows:44,relief:1}:x?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Mn(_("body","thatch",Pn,2),E,l,{...te,off:Z,tip:re}),Sn(_("body","brick",Zi,2),E,{off:Z,cols:z?4:2}),Tn(_("body","paint",Qi),E,{off:[Z[0]+re[0],Z[1]+re[1]],front:(v.yawDeg-S.turn)*ma});let ae={n:P,r:V},Me=(le,De)=>e.groundHeight(v.x+le,v.z+De)-v.ground;if(z){let le=A("body","paint"),De=A("body","wood_weathered");zn(le,A("body","wood_tarred"),De,E,Z,ae),Cn(le,De,E,ae,Me)}else Rn(_("yard","wood_weathered"),ae,Me,S.clutter);let He=z?{slices:44,across:44,relief:1}:x?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},we=q+U;En(_("cap","thatch",z?Xi:Pn,2),A("cap","wood_tarred"),A("cap","paint"),E,l,{...He,dx:we,hero:z}),Dn(A("cap","wood_weathered"),A("cap","wood_tarred"),E,{dx:q,layout:S.tail,hero:z,sides:z?8:x?6:4,fat:z?1.15:x?1:1.15}),(z||x)&&An(A("cap","paint"),E,we),Ln(A("sails","wood_weathered"),z||x?A("sails","paint"):null,A("sails","sail"),v.radius,{segs:z?10:x?5:3,...S.sail,hero:z,rnd:L});let Ce=new t.Group;Ce.name=v.id;let Re=new t.Group;Re.rotation.y=S.turn*ma;let We=new t.Group,$e=new t.Group;$e.position.set(0,v.hub,s.MILL_HUB_OFFSET),$e.rotation.x=-g.tilt;let Pe=new t.Group;$e.add(Pe),We.add($e),Ce.add(Re,We),r.add(Ce);let Ie=0,ge=0;for(let[le,De]of[["body",Re],["yard",Ce],["cap",We],["sails",Pe]])for(let Ke in H[le]){let Ze=H[le][Ke];if(!Ze.pos.length)continue;z&&h[Ke]&&(Ze.col=Ze.col.map((K,B)=>K/o0[Ke][B%3]));let it=new t.Mesh(Ze.geometry(),C(le,Ke));it.name=`${v.id}-${le}-${Ke}`,De.add(it),Ie+=Ze.triangles,ge++}n.push({m:v,f:g,root:Ce,cap:We,sails:Pe,mats:N,uDetail:G,uHaze:W,uSag:k,uMill:R,uMillShape:F,haze:S.haze,triangles:Ie,calls:ge,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let y=!1,b=()=>{let v=a.get("mills.select");return v==="All"?n:[n[Number(v.slice(5))-1]]},D=(v,g)=>L=>{if(!y)for(let S of b())S.set[v]=L,g?.(S,L)},T=(v,g,L,S,z)=>a.define({id:`mills.${v}`,tab:"Windmills",label:g,...S,onChange:D(L,z)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...n.map((v,g)=>`Mill ${g+1}`)],onChange(){let v=b()[0].set;y=!0;for(let[g,L]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${g}`)&&a.set(`mills.${g}`,v[L]);y=!1}}),T("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),T("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),T("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),T("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(v,g)=>{for(let L in v.mats)v.mats[L].color.setScalar(g*Gn)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:v=>p.value=v}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:v=>m.value=v}),T("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(v,g)=>{v.uDetail.value=g;for(let L in v.mats)v.mats[L].normalMap&&v.mats[L].normalScale.setScalar(g)}),{group:r,solids:()=>n.map(v=>{let g=v.uMillShape.value,L=v.sails.matrixWorld.elements;return{foot:v.root.position.toArray(),base:g.x,neck:g.y,top:g.z,cap:g.w,hub:[L[12],L[13],L[14]],axis:[L[8],L[9],L[10]],sails:v.m.radius}}),rotors:n.map(v=>v.sails),stats:n.map(({m:v,triangles:g,calls:L})=>({id:v.id,triangles:g,calls:L})),update(v,g){let L=c.uWindSpeed.value/s.WIND.speed,S=c.uGroundScale.value;for(let z of n){let x=c.uHaze.value.x,E=s.ATMOSPHERE.hazeDensity;z.uHaze.value.set(Math.min(x,E)*z.haze+Math.max(0,x-E),c.uHaze.value.y);let G=z.m.rpm*2*Math.PI/60*z.set.speed*L;z.spin=e.isShot?G*g:(z.spin+G*v)%(2*Math.PI),z.sails.rotation.z=(z.m.bladeDeg+z.set.angle)*ma+z.spin;let W=4*e0/z.m.radius**2;z.uSag.value.x=-Math.sin(z.sails.rotation.z)*W,z.uSag.value.y=-Math.cos(z.sails.rotation.z)*W,z.cap.rotation.y=z.f.yaw+z.set.turn*ma,z.root.position.set(z.m.x,z.m.ground*S,z.m.z),z.uMill.value.copy(z.root.position)}},dispose(){o.remove(r),r.traverse(v=>v.geometry?.dispose());for(let v of n)for(let g in v.mats)v.mats[g].dispose();for(let v in h)for(let g of Object.values(h[v]))g.dispose();f.dispose()}}}var pa=["thatch","brick","wood_tarred","wood_weathered"],o0={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function a0(e){let t={};for(let o of pa)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var s0=`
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
}`,n0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Gn=.5;function r0(e,t,o,s,a){let c={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:s&&!r?1:c,metalness:0,...s??{}});(o==="thatch"||o==="plain"||r)&&(l.side=e.THREE.DoubleSide),r&&(l.alphaTest=.5),l.color.setScalar(Gn),l.name=`mill-${o}`;let n=o==="brick",h=(o==="thatch"||o==="plain"||n)&&t!=="sails";return l.onBeforeCompile=i=>{Object.assign(i.uniforms,a),e.addSharedUniforms(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${n?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),d.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(d.push(n0),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?s0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${d.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${h}-${n}-${o.startsWith("wood")}-${r}`,l}var rs={};io(rs,{create:()=>p0});var So=eo(Wt()),ee=(e=0,t=0,o=0)=>new So.Vector3(e,t,o),In=ee(0,1,0),Rt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,s,a,c=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(s.x,s.y,s.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),c,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let n=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,n);let h=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-h:h),this.pos.length/3-1}tri(t,o,s){this.index.push(t,o,s)}tube(t,o,s){let a=[],c=ee();for(let r=0;r<t.length;r++){c.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(c.y)>.95?ee(1,0,0):ee().crossVectors(c,In).normalize(),n=ee().crossVectors(c,l).normalize();l.crossVectors(n,c);let h=[];for(let i=0;i<3;i++){let d=i/3*Math.PI*2,f=ee().addScaledVector(l,Math.cos(d)).addScaledVector(n,Math.sin(d));h.push(this.vert(t[r],f.clone().multiplyScalar(o[r]),f,{...s,ref:Math.max(o[0],1e-4)}))}a.push(h)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let n=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][n]),this.tri(a[r][n],a[r+1][l],a[r+1][n])}}strip(t,o,s){let a=null;for(let c=0;c<t.length;c++){let r={...s,ref:-(s.refWidth??Math.max(o[0],1e-4))},l=s.fray?c/(t.length-1):0,n=[this.vert(t[c],ee(-o[c],0,0),ee(0,0,1),r,void 0,-1,l),this.vert(t[c],ee(o[c],0,0),ee(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],n[0]),this.tri(n[0],a[1],n[1])),a=n}}dome(t,o,s,a,c,r){let l=[];for(let n=0;n<=s;n++){let h=r.low+(Math.PI/2-r.low)*n/s,i=[],d=n===s?1:o;for(let f=0;f<d;f++){let w=(f+n*.5)/o*Math.PI*2,[m,p]=a(w,h),y=ee(t.x+Math.cos(w)*Math.cos(h)*m,t.y+Math.sin(h)*p,t.z+Math.sin(w)*Math.cos(h)*m),b=ee(Math.cos(w)*Math.cos(h)/m,Math.max(0,Math.sin(h))/p,Math.sin(w)*Math.cos(h)/m).normalize();i.push(this.vert(y,ee(),b,{...r,ref:1,color:c(y)},void 0,r.soft?1-n/s:0))}l.push(i)}for(let n=0;n<s;n++)for(let h=0;h<o;h++){let i=(h+1)%o,d=l[n+1];this.tri(l[n][h],d[h%d.length],l[n][i]),d.length>1&&this.tri(l[n][i],d[h],d[i])}}blade(t,o,s,a,c=i0){let r=t.length,l=null,n=ee(),h=i=>a.fade?i<1-a.fade?$a*i/(1-a.fade):$a+(1-$a)*(i-1+a.fade)/a.fade:0;for(let i=0;i<r;i++){let d=i/(r-1);n.copy(t[Math.min(i+1,r-1)]).sub(t[Math.max(i-1,0)]).normalize();let f=ee().copy(s).addScaledVector(n,-s.dot(n)).normalize(),w=a.normal||ee().crossVectors(f,n).normalize(),m=(a.flutter||0)*d*d,p={...a,ref:o};if(i===r-1){let y=this.vert(t[i],ee(),w,p,m,0,1);this.tri(l[0],l[1],y)}else{let y=o*c(d),b=[this.vert(t[i],f.clone().multiplyScalar(-y),w,p,m,-1,h(d)),this.vert(t[i],f.clone().multiplyScalar(y),w,p,m,1,h(d))];l&&(this.tri(l[0],l[1],b[0]),this.tri(b[0],l[1],b[1])),l=b}}}leaf(t,o,s,a,c,r){let l=ee().copy(t).addScaledVector(o,a*.42),n=ee().copy(t).addScaledVector(o,a);n.y-=a*.12;let h=ee().copy(s).addScaledVector(o,-s.dot(o)).normalize(),i=r.normal||ee().crossVectors(h,o).normalize(),d={...r,ref:c},f=this.vert(t,ee(),i,d,0),w=this.vert(l,h.clone().multiplyScalar(c),i,d,(r.flutter||0)*.5),m=this.vert(l,h.clone().multiplyScalar(-c),i,d,(r.flutter||0)*.5),p=this.vert(n,ee(),i,d,r.flutter||0);this.tri(f,w,m),this.tri(m,w,p)}build(){let t=new So.BufferGeometry,o=(s,a,c)=>t.setAttribute(s,new So.Float32BufferAttribute(a,c));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},$a=.76;function i0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var tt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ge=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ya=[.27,.185,.128],Mo=[.235,.175,.13],Yt=[.175,.1,.066],ga=[.225,.15,.1],Wo=[.21,.125,.085],l0=[.08,.155,.032],Xa=[.105,.165,.04],Za=[.2,.145,.062],Vo=[.08,.118,.03],co=[.2,.15,.056],Nt=[.27,.155,.078],Qa=[.125,.16,.06],Ja=[.3,.135,.055];var c0=[.085,.066,.046],Hn=[.056,.08,.024],uo=[.09,.158,.033],Nn=[.2,.15,.04],Pt=e=>Math.min(1,Math.max(0,e)),Oo=.55;function es(e,t,o,s,a,c,r=0,l=1){let n=t()*Math.PI*2,h=t(),i=(h<.6?t.range(0,.18):h<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);h>=.85&&(a*=t.range(.5,.75));let d=a*l*(h<.6?t.range(.05,.08):h<.85?t.range(.07,.1):t.range(.035,.06)),f=h<.6?[.35,.9,1,.3]:[.35,1,.85,.35],w=f.map((m,p)=>{let y=p/(f.length-1);return o.clone().addScaledVector(s,a*y*(1-.3*i*y)).add(ee(Math.cos(n)*a*i*.6*y*y,-a*i*.55*y*y,Math.sin(n)*a*i*.6*y*y))});e.strip(w,f.map(m=>d*m),{...c,soft:.8,fray:l===1,refWidth:d})}function Vn(e,t,o,s,a,c){let r=t()*Math.PI*2,l=t.range(.3,1.9),n=t.range(.4,2.2),h=[0,.5,1].map(i=>ee(o.x+Math.cos(r)*s*(.62*i+.1*i*i),o.y+s*.55*(l*i-n*i*i),o.z+Math.sin(r)*s*(.62*i+.1*i*i)));e.blade(h,a,ee(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...c,soft:Oo})}function u0(e,t,{x:o=0,z:s=0,H:a=1.8,detail:c=0,plume:r=!0,broken:l=0,leafy:n=1,plumeSize:h=1,open:i,radius:d=[.0032,.0085],glow:f=1,droop:w=0,blur:m=0,tone:p=null,foot:y=null,upright:b=!1,plumeWide:D=1,plumeGlow:T=f}){let v=t(),g=b?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),L=t.range(-Math.PI,Math.PI),S=Math.pow(t(),4)*.2,z=L+t.gauss()*.9,x=p?Ge(p,Yt,t()*(y?.2:.5)):Ge(Ge(Ya,Mo,t()),Yt,Math.pow(t(),1.5)*.9),E=tt(x,t.range(.68,1.12)),G=y&&tt(y,t.range(.7,1.15)),W=y?_=>Ge(G,E,Pt((_.y/a-.45)/.5)):E,N=_=>ee(o+a*(g*_*Math.cos(L)+S*_*_*Math.cos(z)),a*_*(1-.5*(g+S)**2),s+a*(g*_*Math.sin(L)+S*_*_*Math.sin(z))),k=[4,3,2][c],R=[ee(o,-.35,s)];for(let _=1;_<=k;_++)R.push(N(_/k));let F=t.range(...d),M=R[R.length-1].clone(),C=N(1).sub(N(.92)).normalize();if(l){let _=N(l),P=t.range(-Math.PI,Math.PI),V=t.range(-.9,.35),q=ee(Math.cos(P),V,Math.sin(P)).normalize(),U=a*(1-l)*.95;R.length=0,R.push(ee(o,-.35,s),N(l*.5),_,_.clone().addScaledVector(q,U*.55),_.clone().addScaledVector(q,U).add(ee(0,-U*.1,0))),M=R[R.length-1].clone(),C=q}let H=R.map((_,P)=>F*(1-.25*(P/(R.length-1))));e.strip(R,H,{color:W,thin:.45*f,phase:v,open:i,soft:Oo,blur:m});let A=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][c]*n);for(let _=0;_<A;_++){let P=.25+.68*(_+t())/Math.max(1,A);if(l&&P>l)break;Vn(e,t,N(P),t.range(.18,.45)*(1.1-.35*P),F*t.range(.9,1.6),{color:tt(Ge(Ya,x,p?.9:.6),t.range(.65,1.1)),thin:.8*f,flutter:1,phase:v,open:i,blur:m})}r&&es(e,t,M,C,t.range(.09,.22)*(a/1.8)*h,{color:tt(Ge(Wo,x,t.range(.2,.7)),t.range(.7,1)),thin:.5*T,flutter:.5,phase:v,open:i,blur:m},w,D)}var qo=.18;function ts(e,{stems:t,spread:o,detail:s,H:a=1.8,plumeChance:c=.8,brokenChance:r=.06,leafy:l=1,plumeSize:n=1,vary:h=.16,open:i,radius:d,glow:f,droop:w,blur:m,tone:p,foot:y,upright:b,plumeWide:D,plumeGlow:T}){let v=new Rt(qo,a);for(let g=0;g<t;g++){let L=e()*Math.PI*2,S=t===1?0:Math.sqrt(e())*o,z=a*(1+e.gauss()*h*.7-(e()<.2?e()*.25:0)),x=e()<r?e.range(.4,.82):0;u0(v,e,{x:Math.cos(L)*S,z:Math.sin(L)*S,H:Math.max(a*.45,Math.min(a*1.3,z)),detail:s,plume:e()<c,broken:x,leafy:l,plumeSize:n,open:i,radius:d,glow:f,droop:w,blur:m,tone:p,foot:y,upright:b,plumeWide:D,plumeGlow:T})}return v.build()}function Uo(e,{reeds:t,spread:o,H:s=1.8,vary:a=.25,fan:c=.14,plumeChance:r=.8,plumeSize:l=1,leafy:n=1,tone:h=ga,glow:i=.7,uneven:d=1,radius:f=[.004,.0075],fill:w=3,blur:m=0}){let p=new Rt(qo,s),y=Ge(h,Wo,.5);for(let b=0;b<w;b++){let D=e()*Math.PI*2,T=Math.sqrt(e())*o,v=s*e.range(.6,1),g=e()*Math.PI*2,L=e.gauss()*c*1.5,S=tt(Ge(y,Mo,e()*.3),.9+d*e.range(-.15,.15)),z=tt(Ge(S,Yt,.6),.6),x=[0,.5,1].map(E=>ee(Math.cos(D)*T+Math.cos(g)*L*v*E,E?v*E:-.35,Math.sin(D)*T+Math.sin(g)*L*v*E));p.blade(x,e.range(.03,.055),ee(Math.cos(g+1.57),0,Math.sin(g+1.57)),{color:E=>Ge(z,S,Pt(E.y/v)),thin:E=>.1+.5*i*Pt(E.y/v)**2,flutter:.3,phase:e(),normal:ee(Math.cos(D)*.5,.7,Math.sin(D)*.5).normalize(),soft:.8},()=>1)}for(let b=0;b<t;b++){let D=e()*Math.PI*2,T=Math.sqrt(e())*o,v=Math.cos(D)*T,g=Math.sin(D)*T,L=s*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),S=Math.abs(e.gauss())*c+(e()<.12?e.range(1,3)*c:0),z=e()*Math.PI*2,x=Math.pow(e(),3)*e.range(-.6,1.2)*c,E=z+e.gauss()*1.2,G=C=>ee(v+L*(S*C*Math.cos(z)+x*C*C*Math.cos(E)),L*C*(1-.4*C*(S+Math.abs(x))**2),g+L*(S*C*Math.sin(z)+x*C*C*Math.sin(E))),W=tt(Ge(h,e()<.25?Yt:Mo,e()*(.3+.8*d)),1+d*e.range(-.2,.2)),N=tt(Ge(W,Yt,.6),.55),k=C=>Ge(N,W,Pt(C.y/L)),R=e(),F=e.range(...f);p.strip([ee(v,-.35,g),G(.5),G(1)],[F,F*.85,F*.6],{color:k,thin:C=>.1+.4*i*Pt(C.y/L)**2,phase:R,soft:Oo,blur:m});let M=Math.round(e.range(0,2.4)*n);for(let C=0;C<M;C++)Vn(p,e,G(e.range(.4,.92)),e.range(.2,.45),F*e.range(1.1,2),{color:tt(W,e.range(.7,1.05)),thin:.8*i,flutter:1,phase:R,blur:m});e()<r&&es(p,e,G(1),G(1).sub(G(.85)).normalize(),e.range(.1,.22)*l,{color:tt(Ge(Wo,W,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*i,flutter:.6,phase:R,blur:m})}return p.build()}function To(e,{strands:t,spread:o,width:s,H:a=1.8,segs:c=3,vary:r=.2,fan:l=.13,tone:n=ga,glow:h=.7,uneven:i=1,foot:d=.8,tips:f=0,blur:w=0}){let m=new Rt(qo,a),p=y=>y<.55?.65+y*.65:1-(y-.55)*1.5;for(let y=0;y<t;y++){let b=e()*Math.PI*2,D=Math.sqrt(e())*o,T=Math.cos(b)*D,v=Math.sin(b)*D,g=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),L=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),S=e()*Math.PI*2,z=C=>ee(T+Math.cos(S)*L*g*C*(.5+.5*C),g*C,v+Math.sin(S)*L*g*C*(.5+.5*C)),x=[ee(T,-.35,v)];for(let C=1;C<=c;C++)x.push(z(C/c));let E=tt(Ge(n,e()<.25?Yt:Mo,e()*.7),1+i*e.range(-.15,.2)),G=tt(Ge(E,Yt,.5),d),W=C=>Ge(G,E,Pt(C.y/g)),N=C=>.12+h*Math.max(0,C.y/g)**2,k=e(),R=e()*Math.PI,F=ee(Math.cos(R),0,Math.sin(R)),M=ee(T/o,.7,v/o).normalize();m.blade(x,s*e.range(.45,1.3),F,{color:W,thin:N,flutter:.3,phase:k,normal:M,soft:.7,blur:w},p)}for(let y=0;y<f;y++){let b=e()*Math.PI*2,D=Math.sqrt(e())*o,T=a*e.range(.1,.2),v=ee(Math.cos(b)*D,a*e.range(.78,1.04)-T*.4,Math.sin(b)*D);es(m,e,v,ee(e.gauss()*.12,1,e.gauss()*.12).normalize(),T,{color:tt(Ge(n,Wo,.6),e.range(.75,1)),thin:.5*h,flutter:.5,phase:e(),blur:Math.max(w,.15)},.2)}return m.build()}function Wn(e,{strands:t,spread:o,width:s,H:a=1.8,fan:c=.2,tone:r=ga,glow:l=.3,foot:n=.65,fade:h=.45}){let i=new Rt(qo,a),d=Ge(r,Ge(Yt,Mo,.75),.35),f=tt(Ge(d,Yt,.5),n),w=ee(0,.8,.6);for(let m=0;m<t;m++){let p=e()*Math.PI*2,y=Math.sqrt(e())*o,b=Math.cos(p)*y,D=Math.sin(p)*y,T=a*e.range(.5,1.1),v=e.gauss()*c,g=E=>ee(b+v*T*E,T*E,D),L=e.range(.88,1.12),S=E=>tt(Ge(f,d,Pt(E.y/a)),L),z=E=>.12+l*Pt(E.y/a)**2,x=e.gauss()*.35;i.blade([ee(b,-.35,D),g(.4),g(.8),g(1)],s*e.range(.6,1.4),ee(Math.cos(x),0,Math.sin(x)),{color:S,thin:z,flutter:.3,phase:e(),normal:w,blur:.3,fade:h},()=>1)}return i.build()}function os(e,{tufts:t,spread:o,H:s=1.8,from:a=.45,glow:c=.75,size:r=1}){let l=new Rt(qo,s);for(let n=0;n<t;n++){let h=e()*Math.PI*2,i=Math.sqrt(e())*o,d=ee(Math.cos(h)*i,s*(a+(1.02-a)*Math.sqrt(e())),Math.sin(h)*i),f=e.range(.09,.2)*r,w=f*e.range(.22,.38),m=e()*Math.PI*2,p=e.range(.25,1.3),y=ee(Math.cos(m)*Math.sin(p),Math.cos(p),Math.sin(m)*Math.sin(p)),b=[0,.5,1].map(T=>d.clone().addScaledVector(y,f*T).add(ee(0,-f*.25*p*T*T,0))),D=tt(Ge(Wo,e()<.5?ga:Mo,e.range(.1,.8)),e.range(.5,1.3));l.strip(b,[w*.6,w,w*.45],{color:D,thin:.5*c,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:w})}return l.build()}function Ko(e,{blades:t,spread:o,H:s,halfWidth:a,segs:c=2,flex:r=.05,dry:l=.15,arch:n=.6,glow:h=.45,blur:i=0}){let d=new Rt(r,s);for(let f=0;f<t;f++){let w=e()*Math.PI*2,m=Math.sqrt(e())*o,p=w+e.gauss()*.7,y=s*e.range(.45,1.05),b=y*n*e.range(.15,1.1),D=[];for(let g=0;g<=c;g++){let L=g/c;D.push(ee(Math.cos(w)*m+Math.cos(p)*b*L*L,y*(L*1.12-.12*L*L-b/y*.22*L*L)-(g===0?.06:0),Math.sin(w)*m+Math.sin(p)*b*L*L))}let T=e()<l?Ge(Za,Xa,e()*.7):Ge(l0,Xa,e()*.7),v=ee(-Math.sin(p),e.range(-.3,.3),Math.cos(p)).applyAxisAngle(In,e.gauss()*.6);d.blade(D,a*e.range(.7,1.25),v,{color:tt(T,e.range(.75,1.2)),thin:h,flutter:.35,phase:e()*.35,soft:Oo,blur:i})}return d.build()}function as(e,{R:t,blades:o,bladeLength:s,halfWidth:a,H:c=.07,comb:r=.6,tall:l=.1,sides:n=6,flex:h=.09,tipGlow:i=1,floor:d=1,dry:f=0,blur:w=0,rim:m=0,green:p=1}){let y=new Rt(h,c+s),b=[uo[0]*.85,uo[1]*.85*p,uo[2]*.85],D=tt(b,d),T=[e()*6.283,e()*6.283],v=g=>[t*(1+.16*Math.sin(2*g+T[0])+.1*Math.sin(3*g+T[1])),c];y.dome(ee(),n,1,v,()=>D,{low:-.5,thin:0,phase:0,open:-1,soft:m});for(let g=0;g<o;g++){let L=e()*Math.PI*2,S=Math.sqrt(e())*t,z=ee(Math.cos(L)*S,c*.5*(1-(S/t)**2),Math.sin(L)*S),x=e()<l,E=s*(x?e.range(1.2,1.9):e.range(.5,1.15)),G=e.gauss()*1.2,W=x?e.range(.1,.4):r*e.range(.5,1.3),N=[0,.5,1].map(F=>ee(z.x+Math.cos(G)*E*W*F,z.y+E*(F-.45*W*F*F),z.z+Math.sin(G)*E*W*F)),k=e()<f?tt(Ge(Za,uo,e.range(.4,.75)),.85):tt(b,e.range(.7,1.3)*(x?1.06:1)),R=Ge(k,Nn,e.range(.2,.6)*i);y.blade(N,a*e.range(.7,1.3),ee(-Math.sin(G),e.range(-.3,.3),Math.cos(G)),{color:F=>Ge(k,R,Pt((F.y-z.y)/(E*.8))**2),thin:x?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:w})}return y.build()}function On(e,{R:t,H:o,blades:s,bladeLength:a,halfWidth:c,sides:r=6,dry:l=.08,flex:n=.12}){let h=o+a*.7,i=new Rt(n,h),d=m=>-(.3+.7*Pt(m.y/h)),f=[e()*6.283,e()*6.283],w=m=>[t*(1+.22*Math.sin(2*m+f[0])+.14*Math.sin(3*m+f[1])),o];i.dome(ee(),r,2,w,()=>tt(uo,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:d,soft:.8});for(let m=0;m<s;m++){let p=e()*Math.PI*2,y=Math.sqrt(e()),b=ee(Math.cos(p)*y*t*.9,o*.7*(1-y*y),Math.sin(p)*y*t*.9),D=p+e.gauss()*.9,T=a*e.range(.4,1.25),v=.25+.75*y*e(),g=[0,.5,1].map(z=>ee(b.x+Math.cos(D)*T*v*z,b.y+T*(z-.5*v*z*z),b.z+Math.sin(D)*T*v*z)),L=tt(e()<l?tt(Ge(Za,uo,e.range(.3,.7)),.8):Ge(uo,Xa,e()*.3),e.range(.6,1.3)),S=Ge(L,Nn,e.range(.2,.6));i.blade(g,c*e.range(.7,1.4),ee(-Math.sin(D),e.range(-.3,.3),Math.cos(D)),{color:z=>Ge(L,S,Pt((z.y-b.y)/(T*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:d,soft:.5})}return i.build()}var h0={scrub:{core:Vo,blade:[Vo,Ge(Vo,co,.6)],dry:Ge(co,Nt,.5)},murky:{core:Ge(Vo,Nt,.3),blade:[Ge(Vo,Nt,.25),Ge(co,Nt,.45)],dry:Ge(co,Nt,.6)},withered:{core:tt(Nt,.55),blade:[Ge(co,Nt,.6),Nt],dry:Ya}},d0=.35;function jo(e,{R:t,H:o,blades:s,sides:a,rings:c,halfWidth:r,segs:l,bladeLength:n,dry:h=.06,flex:i=.05,upright:d=0,tones:f="scrub",glow:w=.5}){let m=h0[f],p=new Rt(i,o+n*(.6+.4*d)),y=[e()*6.283,e()*6.283],b=T=>[t*(1+.16*Math.sin(2*T+y[0])+.1*Math.sin(3*T+y[1])),o];p.dome(ee(),a,c,b,T=>tt(m.core,(.5+.3*Math.max(0,T.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let D=.75*(1-.7*d);for(let T=0;T<s;T++){let v=e()*Math.PI*2,g=Math.asin(Math.pow(e(),.8)),L=ee(Math.cos(v)*Math.cos(g),Math.sin(g)+d0,Math.sin(v)*Math.cos(g)).normalize(),S=ee(Math.cos(v)*Math.cos(g)*t*.9,Math.sin(g)*o*.8,Math.sin(v)*Math.cos(g)*t*.9),z=v+e.gauss()*.8,x=n*e.range(.45,1.2),E=e.range(.35,.95)+.5*d,G=[];for(let N=0;N<=l;N++){let k=N/l;G.push(ee(S.x+Math.cos(z)*x*D*k,S.y+x*(E*k-.55*(1-.7*d)*k*k),S.z+Math.sin(z)*x*D*k))}let W=e()<h?Ge(m.dry,m.blade[1],e()*.6):Ge(m.blade[0],m.blade[1],e());p.blade(G,r*e.range(.7,1.3),ee(-Math.sin(z),e.range(-.3,.3),Math.cos(z)),{color:tt(W,e.range(.92,1.08)),thin:N=>.2+w*Math.max(0,N.y/p.height),flutter:.35,phase:e()*.3,normal:L,soft:Oo})}return p.build()}function qn(e,{H:t,R:o,body:s,stems:a,leaves:c,whips:r,leafSize:l=.12,detail:n=0,tree:h=!1,brown:i=0,extra:d=null}){let f=new Rt(-t,t),w=[],m=(M,C,H,A)=>w.push({p:M,d:C,size:H,young:A}),p=M=>{let C=Math.min(1,Math.hypot(M.x,M.z)/o),H=Math.min(1,Math.max(0,M.y/(t*s)));return Math.min(1,.6+.3*H*H+.1*C+(M.y>t*s?.35:0))},y=[];for(let M=0;M<7;M++)y.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let b=M=>{let C=0,H=0,A=0;for(let[_,P,V]of y){let q=Math.exp(5*(Math.cos(M-_)-1));C+=P*q,H+=V*q,A+=q}return[C/A,H/A]},D=[0,1,2,3].map(()=>e()*6.283),T=M=>.5+.28*Math.sin(M.x*4.4/o+D[0])*Math.sin(M.y*6/t+D[1])+.22*Math.sin(M.z*7/o+D[2]+M.y*1.9);function v(M,C,H,A,_,P,V=.13){let q=_===0?5:_===1?3:2,U=[M.clone()],Z=C.clone(),re=M.clone();for(let Me=0;Me<q;Me++)Z.add(ee(e.gauss()*V,P*e.range(.4,1.2),e.gauss()*V)).normalize(),re.addScaledVector(Z,H/q),U.push(re.clone());let te=U.map((Me,He)=>A*(1-.72*(He/q))),ae={color:tt(c0,e.range(.8,1.2)),thin:0,phase:.1,open:p};return _===0&&n===0?f.tube(U,te,ae):f.strip(U,te,ae),U}let g=(M,C)=>{let H=Math.min(.9999,C)*(M.length-1),A=Math.floor(H);return M[A].clone().lerp(M[A+1],H-A)},L=(M,C)=>{let H=Math.min(M.length-2,Math.floor(C*(M.length-1)));return M[H+1].clone().sub(M[H]).normalize()},S=(M,C,H,A,_)=>{for(let P=0;P<C;P++){let V=H+(1-H)*e(),q=L(M,V).multiplyScalar(.6).add(ee(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();m(g(M,V),q,A*e.range(.65,1.3),_)}},z=[];if(h){let M=v(ee(0,-.2,0),ee(.05,1,.03),t*.8,.075,0,.1);for(let C=0;C<a;C++){let H=.22+.76*((C+e()*.6)/a),A=C*2.4+e.gauss()*.3,_=(.5+.55*Math.sin(Math.PI*Math.min(1,H*1.05)))*(1+.4*Math.cos(A-2.6));z.push(v(g(M,H),ee(Math.cos(A),.75,Math.sin(A)).normalize(),o*_*e.range(.85,1.2),.024,1,.13))}}else for(let M=0;M<a;M++){let C=M/a*6.283+e.gauss()*.4,H=e.range(.15,.85),[A,_]=b(C),P=ee(Math.cos(C)*Math.sin(H),Math.cos(H),Math.sin(C)*Math.sin(H)),V=Math.min(t*s*_/Math.max(.35,Math.cos(H)),o*A/Math.max(.2,Math.sin(H)))*e.range(.85,1.05);z.push(v(ee(Math.cos(C)*.2,-.2,Math.sin(C)*.2),P,V,e.range(.018,.034),0,.05))}let x=[];for(let M of z){let C=h?5:n===0?6:3;for(let H=0;H<C;H++){let A=.3+.7*((H+e())/C),_=e()*6.283,P=L(M,A).add(ee(Math.cos(_),.35,Math.sin(_)).multiplyScalar(.8)).normalize(),V=v(g(M,A),P,(h?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);x.push(V)}}let E=[];for(let M=0;M<r;M++){let C=e()*6.283,[H,A]=b(C),_=Math.sqrt(e()),P=ee(Math.cos(C)*_*o*H*.9,t*s*A*Math.sqrt(1-.8*_*_)*.8,Math.sin(C)*_*o*H*.9),V=(t-P.y)*(1-.45*_*_)*(.35+.65*A)*(.15+.85*Math.pow(e(),1.5)),q=.15+.45*_,U=v(P,ee(Math.cos(C)*q+e.gauss()*.22,1,Math.sin(C)*q+e.gauss()*.22).normalize(),Math.max(.3,V),.007,1,.05,.3);E.push(U);let Z=e.int(1,3);for(let re=0;re<Z;re++){let te=v(g(U,e.range(.2,.8)),ee(e.gauss()*.8,.8,e.gauss()*.8).normalize(),V*e.range(.22,.5),.004,2,.12,.3);E.push(te),e()<.5&&E.push(v(g(te,e.range(.3,.8)),ee(e.gauss()*.8,.7,e.gauss()*.8).normalize(),V*e.range(.1,.25),.003,2,.12,.3))}}let G=Math.round(c*(h?0:n===0?.5:.2)),W=Math.round(c*(h?.4:.1));for(let M=0;M<W/5;M++)S(e.pick(x),5,h?.4:.25,l,!1);if(E.length)for(let M=0;M<G;M++){let C=g(e.pick(E),Math.min(.99,.2+.8*Math.sqrt(e())));m(C.add(ee(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),ee(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(h)for(let M=0;M<c*.6;M++){let C=ee(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));m(ee(C.x*o*.95,t*.64+C.y*t*.34,C.z*o*.95),ee(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let N=h?ee(0,t*.52,0):ee(0,.1,0),k=c-w.length;for(let M=0;M<k&&!h;M++){let C=e()*6.283,[H,A]=b(C),_=Math.asin(Math.pow(e(),.8)),P=.78+.3*e()+.05*e.gauss(),V=t*s*A,q=ee(N.x+Math.cos(C)*Math.cos(_)*o*H*P,N.y+Math.sin(_)*V*P,N.z+Math.sin(C)*Math.cos(_)*o*H*P);m(q,ee(Math.cos(C)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(C)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!h){let M=C=>{let[H,A]=b(C),_=n===0?e.range(.76,.9):e.range(.62,.72);return[o*H*_,t*s*A*_]};f.dome(N,n===0?14:10,n===0?5:3,M,()=>tt(Ge(Hn,co,i*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:C=>p(C)*.85})}let R=f.index.length;for(let M=w.length-1;M>0;M--){let C=Math.floor(e()*(M+1));[w[M],w[C]]=[w[C],w[M]]}let F=(M,C)=>{let H=p(M.p),_=ee((M.p.x-N.x)/o,(M.p.y-N.y)/(t*s*(h?.4:1)),(M.p.z-N.z)/o).normalize().add(ee(C.gauss(),C.gauss(),C.gauss()).multiplyScalar(h?.4:.2)).normalize(),P=T(M.p);f.leaf(M.p,M.d,ee(C.gauss(),C.gauss(),C.gauss()),M.size,M.size*C.range(.26,.42),{normal:_,color:tt(Ge(Hn,co,h?.3+.3*P:Math.min(1,i+P*P*.22)),C.range(.93,1.07)*(.9+.2*P)),thin:h?.6:.04+.22*Math.min(1,Math.max(0,(M.p.y/t-s)*4)),flutter:.6,phase:C()*.5,open:H})};for(let M of w)F(M,e);if(d){let M=o*.09;for(let C=0;C<d.leaves;C++){let H=d.rnd.pick(w),A=H.p.clone().add(ee(d.rnd.gauss()*M,d.rnd.gauss()*M,d.rnd.gauss()*M));F({...H,p:A,d:H.d.clone().add(ee(d.rnd.gauss(),d.rnd.gauss(),d.rnd.gauss()).multiplyScalar(.5)).normalize()},d.rnd)}}return{geometry:f.build(),branchIndexCount:R}}var ss=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Un(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegBendTall:{value:.25},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},s={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),c=r(!0);return{material:a,sprite:c,uniforms:o,clumpUniforms:s};function r(l){let n=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return n.name=l?"plant clumps":"plants",l&&(n.defines={...n.defines,KD_SPRITE:1}),n.onBeforeCompile=h=>{e.addSharedUniforms(h),Object.assign(h.uniforms,o),l&&Object.assign(h.uniforms,s);let i=(w,m,p)=>{if(!w.includes(m))throw new Error(`plant material: shader part not found: ${m}`);return w.replace(m,p)},d=h.vertexShader;d=i(d,"#include <common>",`#include <common>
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
`),d=i(d,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, kdTravel, kdPhase, kdGust, uMoved.x);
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
${ss("vSoft")}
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
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),h.fragmentShader=f},n.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",n}}var Et=128;function ns(e,t,o,s=0){let a=t.attributes.position,c=t.attributes.aSide,r=t.index.array,l=a.count,n=new Int32Array(l);for(let p=0;p<l;p++)n[p]=p;let h=p=>{for(;n[p]!==p;)n[p]=n[n[p]],p=n[p];return p};for(let p=0;p<r.length;p+=3){let y=h(r[p]);n[h(r[p+1])]=y,n[h(r[p+2])]=y}let i=new Float32Array(c.array),d=new Float32Array(a.array),f=new Uint8Array(l);for(let p=0;p<l;p++)Math.abs(i[p*3])+Math.abs(i[p*3+1])+Math.abs(i[p*3+2])>1e-9&&(f[h(p)]=1);let w=new Uint8Array(l);for(let p=s;p<r.length;p++)w[r[p]]=1;for(let p=0;p<l;p++)if(w[p])if(f[h(p)])for(let y=0;y<3;y++)d[p*3+y]+=(o-1)*i[p*3+y],i[p*3+y]*=o;else s||(d[p*3]*=o,d[p*3+2]*=o);let m=Ao(e,t);return m.setAttribute("position",new e.BufferAttribute(d,3)),m.setAttribute("aSide",new e.BufferAttribute(i,3)),m.computeBoundingSphere(),m.computeBoundingBox(),m}function Kn(e,t,o,s,a,c){let r=[],l=[Array.from(e)];for(;l.length;){let n=l.pop(),h=1/0,i=-1/0,d=1/0,f=-1/0;for(let y of n)h=Math.min(h,t[y]),i=Math.max(i,t[y]),d=Math.min(d,o[y]),f=Math.max(f,o[y]);let w=(d+f)/2,m=(i-h)/a(w),p=(f-d)/c(w);if(n.length>1&&(n.length>1.5*s(w)||m>1||p>1)){let y=m>=p?t:o;n.sort((D,T)=>y[D]-y[T]||D-T);let b=n.length>>1;l.push(n.slice(0,b),n.slice(b))}else r.push(n)}return r}function jn(e,t,o,s){let{xs:a,ys:c,zs:r,sizes:l}=t,n=o.length,h=0,i=0,d=0,f=0,w=0;for(let M of o)h+=a[M]/n,i+=r[M]/n,d+=c[M]/n,f+=l[M*2]/n,w+=l[M*2+1]/n;let m=Math.hypot(h-e.x,i-e.z)||1,p=(h-e.x)/m,y=(i-e.z)/m,b=-y,D=p,T=1/0,v=-1/0,g=1/0,L=-1/0,S=0,z=0,x=0,E=0;for(let M of o){let C=(a[M]-h)*b+(r[M]-i)*D,H=(a[M]-e.x)*p+(r[M]-e.z)*y;T=Math.min(T,C),v=Math.max(v,C),g=Math.min(g,H),L=Math.max(L,H),S+=C*C,z+=C*(c[M]-d),x+=(H-m)*(H-m),E+=(H-m)*(c[M]-d)}let G=(M,C)=>Math.max(-C,Math.min(C,M)),W=G(z/(S+.3*n),.4),N=G(E/(x+.3*n),.4),k=d-N*(m-g),R=Math.atan2(e.y-k,g),F=(s.max.y-Math.min(0,s.min.y))*w;return{n,x:e.x+p*g,y:k,z:e.z+y*g,fx:p,fz:y,ax:b,az:D,front:g,spread:v-T,deep:L-g,sx:f,sy:w,pitch:R,lieAcross:W,rise:F+(L-g)*Math.max(0,Math.sin(R)+N)}}function $n(e,t){let{THREE:o,renderer:s,groundHeight:a}=e,c=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},n=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${ss("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),h=null,i=null,d=0,f=new o.Matrix4,w=new o.Color;function m(y){if(h&&y<=d)return!1;for(let D of[h,i])D&&D.dispose();d=Math.max(8,Math.ceil(y/8)*8);let b={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};h=new o.WebGLArrayRenderTarget(Et,Et,d,{...b,type:o.HalfFloatType}),i=new o.WebGLArrayRenderTarget(Et,Et,d,{...b,type:o.UnsignedByteType});for(let D of[h,i])D.texture.wrapS=o.RepeatWrapping,D.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=h.texture,t.tClumpB.value=i.texture,!0}function p(y,b,D,T,v,g,L,S){h.texture.generateMipmaps=i.texture.generateMipmaps=S;let{xs:z,ys:x,zs:E,matrices:G,data:W}=D,N=T.length,k=Ao(o,b);k.setDrawRange(0,Math.min(b.index.count,L));let R=new o.InstancedMesh(k,n,N),F=new Float32Array(N*4),M=new Float32Array(N*3),C=0,H=v.pitch,A=[v.fx*Math.cos(H),-Math.sin(H),v.fz*Math.cos(H)],_=[v.fx*Math.sin(H),Math.cos(H),v.fz*Math.sin(H)],P=b.attributes.position.array,V=g*v.front,q=0,U=1/0,Z=-1/0,re=0;T.forEach((we,Ce)=>{f.fromArray(G,we*16),f.elements[12]=z[we]-v.x,f.elements[13]=x[we]-v.y,f.elements[14]=E[we]-v.z,R.setMatrixAt(Ce,f),F.set(W.subarray(we*4,we*4+4),Ce*4),C+=W[we*4+1]/N;let Re=a(z[we],E[we]),We=(a(z[we]+.4,E[we])-a(z[we]-.4,E[we]))/.8,$e=(a(z[we],E[we]+.4)-a(z[we],E[we]-.4))/.8;M.set([Re-v.y-We*(z[we]-v.x)-$e*(E[we]-v.z),We,$e],Ce*3);let Pe=f.elements;for(let Ie=0;Ie<P.length;Ie+=3){let ge=Pe[0]*P[Ie]+Pe[4]*P[Ie+1]+Pe[8]*P[Ie+2]+Pe[12],le=Pe[2]*P[Ie]+Pe[6]*P[Ie+1]+Pe[10]*P[Ie+2]+Pe[14],De=ge*v.ax+le*v.az,Ke=Pe[1]*P[Ie]+Pe[5]*P[Ie+1]+Pe[9]*P[Ie+2]+Pe[13]-v.lieAcross*De,Ze=ge*_[0]+Ke*_[1]+le*_[2];q=Math.max(q,Math.abs(De)),U=Math.min(U,Ze),Z=Math.max(Z,Ze),re=Math.max(re,Math.hypot(ge,Ke,le))}}),q+=V+.02,U-=V*.5+.01,Z+=V+.02,k.setAttribute("iPlant",new o.InstancedBufferAttribute(F,4)),k.setAttribute("iGround",new o.InstancedBufferAttribute(M,3)),R.frustumCulled=!1,c.add(R);let te=re+10;r.left=-q,r.right=q,r.bottom=U,r.top=Z,r.near=.01,r.far=2*te,r.position.set(-A[0]*te,-A[1]*te,-A[2]*te),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-A[0],-A[1],-A[2]),l.uBakeWidth.value=V,l.uBakeTone.value=C,l.uBakeLie.value.set(v.ax,v.az,v.lieAcross);let ae=s.getRenderTarget(),Me=s.getClearAlpha();s.getClearColor(w),s.setClearColor(0,0);for(let we of[0,1])l.uBakeMode.value=we,s.setRenderTarget(we?i:h,y),s.clear(),s.render(c,r);s.setRenderTarget(ae),s.setClearColor(w,Me),c.remove(R);for(let we of Object.keys(k.attributes))we!=="iPlant"&&we!=="iGround"&&k.deleteAttribute(we);k.setIndex(null),k.dispose(),R.dispose();let He=Math.cos(H);return{w:2*q,h:(Z-U)/He,y0:U/He}}return{reserve:m,bake:p,read(y){let b=new Uint8Array(Et*Et*4),D=s.getRenderTarget();s.setRenderTarget(i,y),s.readRenderTargetPixels(i,0,0,Et,Et,b);let T=new Uint16Array(Et*Et*4);return s.setRenderTarget(h,y),s.readRenderTargetPixels(h,0,0,Et,Et,T),s.setRenderTarget(D),{aux:b,color:T}},get layers(){return d},dispose(){for(let y of[h,i])y&&y.dispose();h=i=null,d=0,n.dispose()}}}function Yn(e){let o=[],s=[],a=[],c=[],r=[],l=[],n=[],h=[];for(let f=0;f<3;f++){let w=f/2;for(let m of[-1,1])o.push(m*.5,w,0),s.push(0,0,1),a.push(1,1,1),c.push(m*.5,0,0),r.push(w,0,0,0),l.push(0,-.5,1),n.push(m,0,0);if(f){let m=(f-1)*2;h.push(m,m+1,m+2,m+2,m+1,m+3)}}let i=new e.BufferGeometry,d=(f,w,m)=>i.setAttribute(f,new e.Float32BufferAttribute(w,m));return d("position",o,3),d("normal",s,3),d("color",a,3),d("aSide",c,3),d("aBend",r,4),d("aMisc",l,3),d("aSoft",n,3),i.setIndex(h),i.computeBoundingSphere(),i.computeBoundingBox(),i}var Ct=Math.PI/180,St=1.8,zo=3,f0=4.5,m0=3e3;async function p0(e){let{THREE:t,scene:o,CONFIG:s,params:a}=e,{LAYOUT:c,MILLS:r,CAMERA:l}=s,{noise2:n,millLandDistance:h,shoreWobble:i,pathMask:d}=e.ground,f=e.groundHeight,{material:w,sprite:m,uniforms:p,clumpUniforms:y}=Un(e);e.applyHaze(w),e.applyHaze(m);let b=new t.Group;b.name="vegetation";let D=[],T=[],v={leftMass:0,bedPlumes:0},g=(u,I,O)=>{let X=Math.min(1,Math.max(0,(O-u)/(I-u)));return X*X*(3-2*X)},L=(u,I)=>Math.atan2(-u,-I)/Ct,S=(u,I,O=7)=>r.every(X=>Math.hypot(u-X.x,I-X.z)>O),z=new t.Matrix4,x=new t.Quaternion,E=new t.Quaternion,G=new t.Euler,W=new t.Vector3,N=new t.Vector3,k=[];function R(u,I,O,{density:X,layer:ve=e.LAYERS.BOTH,rnd:Y,keepOrder:ue=!1,over:de=St,leaves:fe=null,share:_e=null}){if(!O.length)return;if(!ue)for(let $=O.length-1;$>0;$--){let Q=Math.floor(Y()*($+1));[O[$],O[Q]]=[O[Q],O[$]]}let Ne=new Float32Array(O.length*16),se=new Float32Array(O.length*4),ye=new Float32Array(O.length),ne=new Float32Array(O.length),ce=new Float32Array(O.length),oe=new Float32Array(O.length*2);O.forEach(($,Q)=>{G.set($.tz||0,0,-($.tx||0)),x.setFromEuler(G),E.setFromAxisAngle(t.Object3D.DEFAULT_UP,$.yaw),x.multiply(E),z.compose(W.set($.x,$.y??f($.x,$.z),$.z),x,N.set($.s,$.s*($.sy||1),$.s)),z.toArray(Ne,Q*16),ye[Q]=W.x,ne[Q]=W.y,ce[Q]=W.z,oe[Q*2]=N.x,oe[Q*2+1]=N.y,se[Q*4]=Y(),se[Q*4+1]=$.c??Y.range(-1,1),se[Q*4+2]=$.g??Y.range(-.4,.4),se[Q*4+3]=$.open??1}),I.boundingSphere||I.computeBoundingSphere(),I.boundingBox||I.computeBoundingBox(),k.push({name:u,geometry:I,inst:{n:O.length,matrices:Ne,data:se,xs:ye,ys:ne,zs:ce,sizes:oe},density:X,layer:ve,over:de,leaves:fe,share:_e,id:k.length})}let F=new Set(["iPlant","iClump","iLie"]),M=[];function C(u,I,O,X,ve,Y,ue,de=null){let{matrices:fe,data:_e,xs:Ne,ys:se,zs:ye,sizes:ne}=X,ce=I.boundingSphere,oe=I.index.count/3/ue.over,$=(Le,me,xe)=>(Math.hypot(ce.center.x,ce.center.z)+ce.radius)*Math.max(ne[Le*2],ne[Le*2+1]*.35*me)*(1+xe)+.3,Q=(Le,me)=>{let xe=ve[Le],[Oe,Be]=oa(e.eye,Ne[xe],ye[xe]),mt=$(xe,1,.3),ut=mt<Be?Math.asin(mt/Be):Math.PI;me[0]=Oe-ut,me[1]=Oe+ut,me[2]=Be-mt},ke=Le=>{let me=Ao(t,I),xe=new t.InstancedMesh(me,O,Le.length),Oe=new Float32Array(Le.length*4);Le.forEach((Be,mt)=>{xe.setMatrixAt(mt,z.fromArray(fe,Be*16)),Oe.set(_e.subarray(Be*4,Be*4+4),mt*4)}),me.setAttribute("iPlant",new t.InstancedBufferAttribute(Oe,4));for(let[Be,mt,ut]of de||[]){let pt=new Float32Array(Le.length*ut);Le.forEach((J,ie)=>pt.set(mt.subarray(J*ut,J*ut+ut),ie*ut)),me.setAttribute(Be,new t.InstancedBufferAttribute(pt,ut))}return xe.name=u,xe.layers.set(Y),xe.computeBoundingSphere(),xe.userData.ranks=Le,b.add(xe),M.push(xe),xe},pe=(Le,me)=>{Le.bound=(xe,Oe,Be)=>{let mt=1/0,ut=-1/0;for(let pt of me){let J=(ce.center.y+ce.radius)*ne[pt*2+1]*xe;mt=Math.min(mt,se[pt]-ce.radius*ne[pt*2+1]),ut=Math.max(ut,Math.max(se[pt],0)*Be+J*(1+Oe))}Le.block=Ra(e.eye,pt=>{for(let J of me)pt(Ne[J],ye[J],$(J,xe,Oe))},mt-.3,ut+.3)},T.push(Le)},Te=Ca(ve.length,Q,oe,m0).map(Le=>Le.map(me=>ve[me])),je=Te.map(ke);if(Te.length===1)pe(e.culler.add(je[0],null),Te[0]);else{let Le=ke(ve);e.culler.addSet(Le,je.map(me=>({mesh:me,block:null}))).forEach((me,xe)=>pe(me,Te[xe])),je.unshift(Le)}return D.push({...ue,name:u,meshes:je}),je}let H=(u,I,O)=>{let X=Array.from({length:I},()=>[]);for(let ve of u)X[Math.floor(O()*I)].push(ve);return X};function A(u,I,O=.1,X=.05){return u.tx=(n(u.x*.55+3,u.z*.55+40)-.5)*2*O+I.gauss()*X,u.tz=(n(u.x*.55+71,u.z*.55+9)-.5)*2*O+I.gauss()*X,u}let _=(u,I)=>c.dike.xWater+i(u,I)*.35;function P(u,I){let O=_(u,I)-u,X=n(u*.33+12,I*.21+5),ve=n(u*.9+60,I*.75+33),Y=(g(.4,.7,n(u*.3+31,I*.5+77))*2.1+.35*ve+.9*n(u*1.7+19,I*.9+4)-.3)*g(-24,-42,I)-.3*g(-34,-20,I),ue=g(-12,-17,I),de=-.35-Y+ue*((n(I*.35+5,3.3)-.5)*.9+(n(I*1.1+1,7.7)-.5)*.5-1.2*g(.55,.8,n(I*.23+3,9.5))),fe=1.25+(X-.5)*1+(ve-.5)*.6,_e=.3+.7*g(.2,.45,ve),Ne=1-g(de-.2,de+.5,O),se=g(de-.35,de+.2,O)*(1-.8*g(fe*.4,fe+.5,O))*(1-g(fe+.6,fe+1.8,O))*_e*(1-.75*Ne*g(.4,.62,n(u*1.2+13,I*1.1+8))),ye=Math.hypot(u-l.position[0],I-l.position[2]),ne=O-fe,ce=2.2+6.8*(1-g(18,26,ye)),oe=.6+.6*n(u*.17+40,I*.13+8)+.4*(X-.5),$=1+(1-g(13,21,ye))*Math.exp(-Math.max(0,ne)/1.5),Q=25*Math.exp(-Math.max(0,ne)/1.9)*$*g(0,.8,ne)*(1-g(ce-1.2,ce,ne))*oe*(1-g(30,37,L(u,I)))*(.85+.15*g(34,27,L(u,I))),ke=ue*(1-g(de-1.3,de-.1,O)**2)*g(de-1.5,de-1.2,O)*g(.35,.7,n(u*.8+3,I*.45+91));return{d:O,D:ye,out:ne,dense:se,loose:Q,stray:ke,over:Ne,land:de}}let V=(u,I)=>(1.3+.4*n(u*.4+7,I*.3+21)+.3*n(u*1.5+41,I*1.2+2)**2)*(.88+.24*n(u*2.1+3,I*.9+57))*(.74+.32*n(I*.3+3,5.5)+.2*n(I*.08+11,2.5))*(1-.5*g(-50,-120,I));function q(){let u=e.rng("reed-belt"),I=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],O={};for(let ne of I){let ce=[],oe=[],$=[],pe=(ne.z1-ne.z0)*11.8,Te=Math.max(ne.dense,ne.loose*30),je=Math.round(pe*Te*St);for(let Le=0;Le<je;Le++){let me=u.range(-13,-1.2),xe=u.range(ne.z0,ne.z1),Oe=u()*Te,Be=P(me,xe),mt=.85*Math.max(0,-f(me,xe)),ut=1-.16*g(-22,-12,xe);if(Oe<ne.dense*Be.dense){let pt=(Math.min(2,ut*V(me,xe))*(1-.3*g(.2,1.2,-Be.d)-.15*g(-.3,1.2,Be.out))+mt)/2.1,J=n(me*1.3+90,xe*.9+14),ie=u()<.1?u.range(1.08,1.2):1,ze=(2.05+mt+1.5*g(12,18,Be.D))/2.4,he=A({x:me,z:xe,s:Math.min(ze,pt*u.range(.8,1.1)*ie),yaw:u()*6.283,thin:Be.out>-.45,open:.5+.2*g(-.6,.6,Be.out),c:u.gauss()*.25+(J-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);he.tx+=Be.over*u.range(.05,.4),ce.push(he)}else if(Oe<ne.dense*Be.dense+ne.loose*Be.loose/f0){let pt=Math.min(2.2,2.6-.052*Be.D)+.5*(1-g(.8,2.5,Be.out))*g(18,26,Be.D);if(pt<.9)continue;let J=u()<.25?u.int(1,2):u.int(3,8),ie=u.range(.15,.6),ze=1-.6*u()**1.3;for(let he=0;he<J;he++){let Ee=u()*6.283,nt=ie*Math.sqrt(u()),gt=pt*Math.max(.33,Math.min(1.08,ze*u.range(.6,1.12)))+mt,Tt=A({x:me+Math.cos(Ee)*nt,z:xe+Math.sin(Ee)*nt,s:gt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Tt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Tt.tz+=u.range(-.15,.15)),oe.push(Tt)}}else Oe<ne.dense*.4*Be.stray&&$.push(A({x:me,z:xe,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}O[ne.name]={tufts:ce,loose:oe,strays:$}}let X=ne=>ts(u,ne),ve={density:"reed",rnd:u},Y={...ve,layer:e.LAYERS.MAIN_ONLY},ue={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...Y,share:()=>1-.25*Math.min(1,v.bedPlumes)},fe=O.near.tufts.filter(ne=>!ne.thin),_e=O.near.tufts.filter(ne=>ne.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((ne,ce,oe)=>R(`reed bed near ${ce}`,Uo(u,{...ue,fill:7,...ne}),fe.filter(($,Q)=>Q%oe.length===ce),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((ne,ce,oe)=>R(`reed bed edge ${ce}`,Uo(u,{...ue,fill:3,...ne}),_e.filter(($,Q)=>Q%oe.length===ce),Y)),R("reed bed near mirror",X({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),O.near.tufts.map(ne=>({...ne})),{...ve,layer:e.LAYERS.REFLECTION_ONLY});let Ne={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Ja,blur:.5,upright:!0},se=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];H(O.near.loose.concat(O.side.loose),se.length,u).forEach((ne,ce)=>R(`reed stalk ${ce}`,X({...Ne,...se[ce]}),ne,ve)),R("reed stray",X({...Ne,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),O.near.strays.concat(O.mid.strays,O.far.strays),Y);let ye=ne=>ne.z<-60;H(O.mid.tufts.filter(ne=>!ye(ne)),2,u).forEach((ne,ce)=>R(`reed bed mid ${ce}`,Uo(u,{reeds:6,spread:.4,vary:.2+.06*ce,fan:.08+.05*ce,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),ne,ve)),R("reed loose mid",X({...Ne,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),O.mid.loose,ve),R("reed mass far",To(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),O.far.tufts.concat(O.far.loose,O.mid.tufts.filter(ye)),ve),R("reed tuft side",X({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),O.side.tufts,ve),U(O.near.tufts,O.mid.tufts.filter(ne=>!ye(ne)))}function U(u,I){let O=e.rng("reed-bed-plumes"),X=()=>v.bedPlumes,ve=(se,ye)=>O.gauss()*.2+(n(se*1.3+90,ye*.9+14)-.5)*.9,Y=se=>({x:se.x+O.gauss()*.12,z:se.z+O.gauss()*.12,s:se.s*(.78+.24*n(se.z*.8+31,6.6)),yaw:O()*6.283,tx:se.tx,tz:se.tz,c:ve(se.x,se.z)+1.05,g:O.range(.1,.6),open:se.open}),ue=se=>P(se.x,se.z).over<.4,de={density:"reed",rnd:O,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:X};H(u.filter(ue).map(Y),2,O).forEach((se,ye)=>R(`reed bed plumes ${ye}`,os(O,{tufts:20,spread:.4,size:1.2,from:.25}),se,de)),R("reed bed plumes mid",os(O,{tufts:9,spread:.45,size:1.4,from:.3}),I.filter(ue).map(Y),de);let fe=[],_e=[],Ne=Math.round(2520*1.5);for(let se=0;se<Ne;se++){let ye=O.range(-70,-11),ne=_(c.dike.xWater,ye)+O.range(-.9,2.1),ce=f(ne,ye);if(ce<-.1)continue;let oe=P(ne,ye),$=oe.land-oe.d;$>.5&&$<1.7&&O()<.25*g(.62,.75,n(ne*1.1+51,ye*.7+17))?fe.push(A({x:ne,z:ye,y:ce,s:O.range(.35,.6),yaw:O()*6.283,c:ve(ne,ye)+.8,g:O.range(.1,.6),open:.6},O,.12,.1)):$>-.9&&$<.4&&O()<g(.45,.6,n(ye*.45+29,3.1))*(.4+.6*g(.3,.6,n(ne*1.4+7,ye*1.2+29)))&&_e.push({x:ne,z:ye,y:ce,s:O.range(1.5,2.9),sy:O.range(.8,1.15),yaw:O()*6.283,c:O.gauss()*.3-1,g:O.range(0,.5),open:.4})}R("reed clumps in grass",Uo(O,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,de),R("grass among reeds",Ko(O,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),_e,{...de,density:"grass"})}function Z(){let u=e.rng("mill-land"),I=l.position,O=c.millShore.map(J=>[...J]);O[0]=[-11.5,-760],O[O.length-1]=[-150,-6];let X=[],ve=[],Y=[],ue=[],de=[],fe=[],_e=[],Ne=[],se=(J,ie)=>{let ze=L(J,ie);return g(43,48,ze)*(1-g(61,64,ze))},ye=(J,ie)=>{let ze=L(J,ie);return g(53,55.5,ze)*(1-g(60,61.5,ze))},ne=(J,ie,ze)=>{let he=L(J,ie),Ee=g(17,19,he)*(1-g(42,46,he))*g(-106,-92,ie);return .13+.045*Math.max(0,ze-2)+4*(1-Ee)},ce=(J,ie)=>1-g(31,36,L(J,ie)),oe=(J,ie,ze)=>{let he=L(J,ie),Ee=Math.hypot(J-I[0],ie-I[2]);return he<30.7||he>33.8||Ee>170?!0:f(J,ie)+ze<I[1]-.0128*Ee-.3},$=(J,ie,ze,he)=>{let Ee=Math.hypot(J-I[0],ie-I[2]);oe(J,ie,.8*ze)&&(Ee<95?X:ve).push({x:J,z:ie,s:ze,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...he})};for(let J=0;J+1<O.length;J++){let[ie,ze]=O[J],[he,Ee]=O[J+1],nt=Math.hypot(he-ie,Ee-ze),gt=-(Ee-ze)/nt,Tt=(he-ie)/nt,Lt=Math.round(nt*34*St);for(let Qt=0;Qt<Lt;Qt++){let Yo=u(),Eo=u.range(-7,7),ht=ie+(he-ie)*Yo+gt*Eo,dt=ze+(Ee-ze)*Yo+Tt*Eo,ka=Math.hypot(ht-I[0],dt-I[2]);if(u()>Math.min(1,(42/ka)**1.5))continue;let Jt=h(ht,dt);if(Jt<-.5||!S(ht,dt,6.5))continue;let po=n(ht*.13+80,dt*.13+14),no=n(ht*.5+8,dt*.5+54),ro=g(-31,-37,ht)*g(-55,-40,dt),Xo=se(ht,dt),ir=g(.55,.72,n(ht*.21+5,dt*.21+61)+.1*ro+.4*ro*Xo);if(ne(ht,dt,Jt)<.5){u()<.05?_e.push(A({x:ht,z:dt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Jt<1.5&&u()<.7*(.3+no)&&fe.push({x:ht,z:dt,s:u.range(.4,.9)*(.5+po),sy:u.range(.6,1.4)*(1-.4*g(.5,1.5,Jt)),yaw:u()*6.283,c:-.5+1*ce(ht,dt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let ds=n(ht*.3+50,dt*.3+7),fs=1+6*po+4*ro;if(u()<(.6+.4*Xo)*ir*(1-g(fs,fs+2+3*no,Jt))*(.25+.75*g(.4,1,Jt))){let ur=ye(ht,dt)*ro,ms=(.2+.3*no+.3*po+.2*ro+.15*ro*Xo+.16*ur*g(0,2,Jt))*u.range(.6,1.15);if(!oe(ht,dt,2*ms))continue;(ka<95?Y:ue).push(A({x:ht,z:dt,s:ms,yaw:u()*6.283,c:u.gauss()*.2+(ds-.5)*.6-.7-.5*Xo+.1*ce(ht,dt),g:u.range(-.3,.2)-.6*(1-ce(ht,dt)),open:.8},u,.14,.09));continue}let lr=g(-.5,1.4,Jt),cr=(.45+1.5*po*po+.5*no*po+.35*ro)*(.55+.45*lr)*(1+.5*g(90,300,ka));u()<.55+.6*no&&$(ht,dt,cr,{g:(no-.65)*1.2+u.gauss()*.15+.8*ce(ht,dt),c:(ds-.5)*2+(no-.5)*.8+1.5+.4*ce(ht,dt)+u.gauss()*.2})}}for(let J=0;J<3e3*St;J++){let ie=u.range(16,46)*Ct,ze=44*Math.pow(2.6,u()),he=-Math.sin(ie)*ze,Ee=-Math.cos(ie)*ze,nt=h(he,Ee),gt=ne(he,Ee,nt);if(nt<.1||gt>.85||!S(he,Ee,6.5))continue;let Tt=n(he*.22+41,Ee*.16+8),Lt=n(he*.7+8,Ee*.5+54);u()>.45+Lt||de.push({x:he,z:Ee,s:u.range(.8,1.5),sy:Math.min(2.4,gt/.17*(.35+.9*Lt)),yaw:u()*6.283,c:(Tt-.5)*1.2+(Lt-.5)*.5+u.gauss()*.1+1.1+.8*ce(he,Ee),g:(Tt-.5)*.8,open:.8})}r.forEach((J,ie)=>{let ze=Math.round((ie===0?90:60)*St);for(let he=0;he<ze;he++){let Ee=u()*6.283,nt=u.range(5.4,9.5),gt=n(Math.cos(Ee)*2.2+20+ie*9,Math.sin(Ee)*2.2+20);$(J.x+Math.cos(Ee)*nt,J.z+Math.sin(Ee)*nt,(.35+.5*gt*gt)*(ie===0?.6:1.1),{c:(gt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let Q=Math.round(1500*St);for(let J=0;J<Q;J++){let ie=u.range(2,100)*Ct,ze=34*Math.pow(500/34,Math.pow(u(),1.15)),he=-Math.sin(ie)*ze,Ee=-Math.cos(ie)*ze;if(h(he,Ee)<5||!S(he,Ee))continue;let nt=n(he*.055+2,Ee*.055+90);u()>.15+1.1*g(.3,.65,nt)||$(he,Ee,Math.min(ne(he,Ee,12)*1.6,.5+.9*nt)*u.range(.7,1.3)*(1+.5*g(90,300,ze)),{g:u.range(.4,1),c:(n(he*.12+33,Ee*.12)-.5)*1+.8+u.gauss()*.2})}let ke=Math.round(3e3*St);for(let J=0;J<ke;J++){let ie=u.range(11,58)*Ct,ze=80*Math.pow(3.3,Math.pow(u(),1.25)),he=-Math.sin(ie)*ze,Ee=-Math.cos(ie)*ze;if(h(he,Ee)<3||!S(he,Ee,9))continue;let nt=n(he*.045+12,Ee*.045+40),gt=n(he*.16+2,Ee*.16+81),Tt=104+44*(nt-.5)+16*(gt-.5);if(u()>g(Tt-9,Tt+12,ze)*(.2+.9*g(.25,.6,.6*gt+.4*n(he*.09+5,Ee*.09+70))))continue;let Lt=g(.2,.8,n(he*.09+12,Ee*.05+40)),Qt=(.12+.34*Lt*(.4+nt)+.3*gt)*u.range(.6,1.2);oe(he,Ee,2*Qt)&&Ne.push(A({x:he,z:Ee,s:Qt,yaw:u()*6.283,c:(gt-.5)*.9+(nt-.5)*.9+u.gauss()*.12+.75+.35*g(130,210,ze)-.6*g(36,46,ie/Ct),g:u.range(.2,.9)-.9*g(.7,1,Lt),open:.8},u,.1,.06))}let pe=[],Te=Math.round(3400*St);for(let J=0;J<Te;J++){let ie=u.range(38,78),ze=38+34*Math.sqrt(u()),he=-Math.sin(ie*Ct)*ze,Ee=-Math.cos(ie*Ct)*ze,nt=h(he,Ee);if(nt>3.4||nt<-6.5)continue;let gt=n(he*.28+14,Ee*.28+66),Tt=g(38,41,ie)*(1-g(72,78,ie))*g(-6.5+2.5*gt,-3.5+2*gt,nt)*(1-.6*g(1.5,3.4,nt));if(u()>Tt)continue;let Lt=g(44.5,46.5,ie)*(1-g(53.5,55.5,ie)),Qt=n(he*1.1+3,Ee*1.1+47),Yo=(1.5+.55*g(42,47,ie))*(.94+.24*gt)*(.84+.34*Qt)*(1-.32*Lt)*u.range(.85,1.08),Eo=Math.max(f(he,Ee),-.1);pe.push(A({x:he,z:Ee,y:Eo,s:(Yo-Eo)/2,yaw:u()*6.283,c:u.gauss()*.3+(gt-.5)*.8+(Qt-.5)*.7-.2+.3*g(47,41,ie)+.7*g(51,56,ie)-.4*Lt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let je=e.rng("left-reed-mass"),Le=pe.map(J=>{let ie=L(J.x,J.z),ze=1-.38*g(.4,.7,n(J.x*.17+90,J.z*.17+12))-.16*n(J.x*.6+7,J.z*.6+33),he=n(J.x*.28+14,J.z*.28+66),Ee=n(J.x*1.1+3,J.z*1.1+47),nt=g(44.5,46.5,ie)*(1-g(53.5,55.5,ie));return{x:J.x,z:J.z,y:J.y,s:J.s*ze*1.1,yaw:ie*Ct,tx:J.tx,tz:J.tz,c:je.gauss()*.06+(he-.5)*1.1+(Ee-.5)*.7-.3+.3*g(47,41,ie)+.7*g(51,56,ie)-.8*nt,g:je.range(.2,.5),open:.45}}),me={density:"grass",rnd:u},xe={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},Oe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];H(X,3,u).forEach((J,ie)=>R(`bank growth ${ie}`,jo(u,{...xe,...Oe[ie],sides:7,rings:2,segs:2}),J,me));let Be=de.map(J=>u()<ce(J.x,J.z));["scrub","withered"].forEach((J,ie)=>R(`yard turf ${J}`,jo(u,{...xe,tones:J,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((ze,he)=>Be[he]===(ie===1)),me)),R("bank growth far",jo(u,{...xe,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ve,me);let mt=fe.map(J=>u()<ce(J.x,J.z));["scrub","withered"].forEach((J,ie)=>R(`yard fringe ${J}`,jo(u,{...xe,tones:J,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((ze,he)=>mt[he]===(ie===1)),me));let ut={density:"reed",rnd:u},pt={segs:2,tone:Nt};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((J,ie)=>R(`bank reed ${ie}`,To(u,{...pt,glow:.18,...J}),Y.filter((ze,he)=>he%2===ie),ut)),R("bank reed stems",ts(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),_e,ut),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((J,ie)=>R(`reed stand left ${ie}`,To(u,{segs:2,tone:Qa,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...J}),pe.filter((ze,he)=>he%2===ie),{...ut,share:()=>1-v.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((J,ie)=>R(`reed mass left ${ie}`,Wn(je,{tone:Qa,glow:.3,foot:.5,...J}),Le.filter((ze,he)=>he%2===ie),{density:"reed",rnd:je,share:()=>v.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((J,ie)=>R(`reed field ${ie}`,To(u,{...pt,tone:Ja,glow:.05,uneven:.1,foot:1,...J}),Ne.filter((ze,he)=>he%2===ie),{...ut,layer:e.LAYERS.MAIN_ONLY})),R("bank reed far",To(u,{...pt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ue,ut)}function re(){let u=e.rng("dike-grass"),I={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},O=[],X=[],ve=[],Y=[],ue=($,Q)=>.5*$-.85*Q-.6,de=($,Q)=>1-g(-2.2,0,$+.7-(n(Q*.3+14,2.7)-.5)*1.2-(n(Q*1.1+5,8.1)-.5)*.5),fe=$=>g(-19,-13,$),_e=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Ne=($,Q,ke,pe,Te)=>{let je=Math.round((Q-$)*12.2*ke*St);for(let Le=0;Le<je;Le++){let me=u.range(-3.9,8.3),xe=u.range($,Q),Oe=f(me,xe);if(Oe<(me<0?-.24:.02))continue;let Be=d(me,xe);if(Be>.12&&!(Be<.55&&u()<.25))continue;let mt=n(me*.8+17,xe*.45+70),ut=Math.max(1-g(-2.9,-1.3,me),g(5,7.4,me)*.85),pt=de(me,xe),J=me>-.3&&me<2.7,ie=g(-1.6,-.2,me)*(1-g(3.4,4.6,me)),ze={x:me,z:xe,y:Oe+.01-.04*Math.min(1,4*Math.max(Be,d(me-.45,xe),d(me+.45,xe))),yaw:_e+(n(me*.5+9,xe*.3+41)-.5)*2.4+u.gauss()*.8,c:ue(ie,pt)+.2-.3*fe(xe),g:.3*ie+.1-.6*fe(xe),open:.6+.4*ie};ze.tx=Math.atan((f(me-.2,xe)-f(me+.2,xe))/.4),ze.tz=Math.atan((f(me,xe-.2)-f(me,xe+.2))/.4);let he=(.75+.5*mt+ut*.4)*(J||Be>.12?.6:1)*u.range(.8,1.2);ze.s=pe?he*1.15:he,ze.sy=1-.55*g(5.4,7,me),Te.push(ze)}};Ne(-34,-9.5,4.6,!1,O),Ne(-160,-34,2.3,!0,ve),Ne(-9.5,14,1.6,!0,Y);let se=Math.round(50.5*12.2*7.5*St);for(let $=0;$<se;$++){let Q=u.range(-3.9,8.3),ke=u.range(-60,-9.5),pe=f(Q,ke);if(pe<(Q<0?-.1:.05)||Math.max(d(Q,ke),d(Q-.15,ke),d(Q+.15,ke))>.1)continue;let Te=Q>-.3&&Q<2.7,je=g(.25,.7,n(Q*.9+44,ke*.6+3))*(.4+.6*g(.3,.6,n(Q*2.6+7,ke*1.9+60)));if(u()>(Te?.3:.15+.85*je)*g(-62,-30,ke))continue;let Le=Math.max(1-g(-2.9,-1.3,Q),g(5,7.4,Q)*.85),me=de(Q,ke),xe=g(-1.6,-.2,Q)*(1-g(3.4,4.6,Q)),Oe=u()<.3;X.push({x:Q,z:ke,y:pe-.01,s:(.55+1*u()**2.2)*(Te?.55:.8+.45*Le)*(1+.5*g(-30,-60,ke))*(Oe?.7:1),sy:u.range(.7,1.3)*(1-.4*g(5.4,7,Q))*(Oe?1.5:1),yaw:u()*6.283,c:ue(xe,me)+(Oe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(ke),g:u.range(.2,.8)-.8*fe(ke),open:.6+.4*xe})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach(($,Q,ke)=>R(`turf ${Q}`,as(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...$}),O.filter((pe,Te)=>Te%ke.length===Q),I)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach(($,Q,ke)=>R(`tussock ${Q}`,On(u,$),X.filter((pe,Te)=>Te%ke.length===Q),I));let ye=[],ne=Math.round(85*2.6*7*St);for(let $=0;$<ne;$++){let Q=u.range(-95,-10),ke=_(c.dike.xWater,Q)+u.range(-.9,1.7),pe=f(ke,Q);if(pe<-.12)continue;let Te=n(ke*.7+23,Q*.38+51);u()>g(.3,.65,Te)*(1-g(.9,1.7,ke-_(ke,Q)))||ye.push({x:ke,z:Q,y:pe,s:u.range(.9,1.8)*(.6+.8*Te),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}R("verge tufts",Ko(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),ye,I),R("turf mid",as(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ve,I),R("grass side",Ko(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),Y,I);let ce=[],oe=Math.round(1500*St);for(let $=0;$<oe;$++){let Q=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),ke=u.range(-75,-1.5)*Ct,pe=u()<.3,Te=-Math.cos(ke)*Q,je=pe?c.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(ke)*Q,Le=f(je,Te);if(je<16||Le<.02)continue;let me=n(je*.05+9,Te*.05+3);ce.push({x:je,z:Te,y:Le,s:(pe?.8:.4+.6*me)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}R("field grass",Ko(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),ce,I)}function te(){let u=e.rng("shrubs"),I=e.rng("more shrubs"),O=(oe,$)=>{let Q=l.yawDeg*Ct+Math.atan((1376-oe)/2023);return{x:-Math.sin(Q)*$,z:-Math.cos(Q)*$}},X=(oe,$,Q,ke=1)=>({...O(oe,$),s:Q,sy:ke,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),ve=[X(385,51.5,1.12),X(470,53.5,.95),X(590,51.5,.98),X(655,53,.72),X(8,57,1),X(530,52,.85),X(430,50.5,.8,1.1),X(560,50.5,.78),X(626,50.5,.8,1.1),X(-50,56,.95),X(500,50.5,.72),X(352,52.5,.7),X(410,54.5,.98),X(545,55,.92),X(-160,56,1),X(605,54.5,.85),X(450,50.6,.6,.8),X(610,50,.5,.8),X(480,50.4,.6,.8),X(345,52,.5,.8)],Y=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(oe=>ce({H:4.6,leaves:1250,leafSize:.1,brown:.15,...oe})),ue={density:"shrub",rnd:u,keepOrder:!0,over:zo},de=(oe,$)=>{let Q=[...oe];for(let ke=0;Q.length<Math.round(oe.length*zo/1.2);ke++){let pe=oe[ke%oe.length],{x:Te,z:je}=pe;for(let Le=0;Le<12;Le++){let me=I()*6.283,xe=$*pe.s*I.range(.5,1.3),[Oe,Be]=[pe.x+Math.cos(me)*xe,pe.z+Math.sin(me)*xe];if(!(!S(Oe,Be,7)||f(Oe,Be)<Math.max(.15,f(pe.x,pe.z)-.5))){[Te,je]=[Oe,Be];break}}Q.push({...pe,x:Te,z:je,s:pe.s*I.range(.55,.9),yaw:I()*6.283,c:pe.c+I.range(-.3,.3),g:pe.g+I.range(-.1,.1)})}return Q};Y.forEach((oe,$)=>R(`shrub ${$}`,oe.geometry,de(ve.filter((Q,ke)=>ke%4===$),2.4),{...ue,leaves:oe}));let fe=ce({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});R("small tree",fe.geometry,[X(832,109,1),X(812,113,.7)].map(oe=>({...oe,c:1.1,g:.8})),{...ue,leaves:fe,over:1});let _e=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(oe=>({...X(...oe),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(oe=>ce({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...oe})).forEach((oe,$)=>R(`thicket ${$}`,oe.geometry,de(_e.filter((Q,ke)=>ke%2===$),2.4),{...ue,leaves:oe}));let se=[],ye=(oe,$,Q)=>se.push({x:oe,z:$,s:Q,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((oe,$)=>{if($!==0)for(let Q=0;Q<8;Q++){let ke=u.range(-.4,Math.PI+.6),pe=u.range(7,14);ye(oe.x+Math.cos(ke)*pe,oe.z+Math.sin(ke)*pe,(.3+.55*u()**1.5)*(1+$*.15))}});for(let oe=0;oe<46;oe++){let $=-118*Math.pow(6,u()),Q=-30.5-24*u()**1.7;S(Q,$,9)&&ye(Q,$,(.22+.85*u()**2.2)*(1-$/1100))}for(let oe of[1110,1190,1300,1330,1445,1500]){let $=O(oe+u.range(-15,15),u.range(118,170));ye($.x,$.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(oe=>ce({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...oe})).forEach((oe,$)=>R(`bush ${$}`,oe.geometry,de(se.filter((Q,ke)=>ke%3===$),3.5),{...ue,leaves:oe}));function ce(oe){let $=qn(u,{...oe,leaves:Math.round(oe.leaves*1.6),extra:{leaves:Math.round(oe.leaves*(zo-1.6)),rnd:I}});return $.leafIndexCount=$.geometry.index.count-$.branchIndexCount,$.over=zo,$}}q(),Z(),re(),te(),o.add(b);let ae=e.quality,Me={reed:1,grass:ae.plants?.grass??1,shrub:ae.plants?.shrub??1},He=(u,I=1)=>{let O=.45+.55*ae.vegetation,X=Math.min(1,Math.min(zo,Me.shrub)/u.over*O)*I;return u.branchIndexCount+Math.floor(u.leafIndexCount*X/6)*6},we=u=>{let I=Me[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,I*1.6)*(I>1?I:1))):Math.min(u.total,Math.round(u.total/u.over*I*ae.vegetation*(u.share?u.share():1)))},Ce=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),Re=Ce(e.quality.lod),We=$n(e,y),$e=Yn(t),Pe={x:e.eye.x,y:l.position[1],z:e.eye.z},Ie=3,ge=8,le=(u,I)=>{let O=Math.imul(I+1,2654435761)^Math.imul(u+7,40503);return O=Math.imul(O^O>>>15,2246822507),O^=O>>>13,(O>>>0)/4294967296},De=()=>{let u=2*Math.tan(e.camera.fov*Ct/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ke(u,I){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[I]){let{xs:O,zs:X,sizes:ve}=u.inst,Y=u.geometry.boundingBox,ue=2*Math.max(Y.max.x,-Y.min.x)*ve[I*2]+.2,de=!1;for(let fe=-1;fe<=1&&!de;fe+=.25)de=d(O[I]+fe*ue,X[I])>.1||Ze(O[I]+fe*ue,X[I]);u.tight[I]=de?1:-1}return u.tight[I]>0}let Ze=(u,I)=>u>c.path.xCenter&&f(u,I)<.03;function it(u,I){let{xs:O,zs:X,n:ve}=u.inst,[Y,ue]=Re.on?Re[u.density]:[1/0,1/0],de=[],fe=[],_e=[];for(let ne=0;ne<ve;ne++){let ce=Math.hypot(O[ne]-Pe.x,X[ne]-Pe.z)*I*(u.leaves?1:.85+.3*le(u.id,ne));(ce<Y||ce<ue&&Ke(u,ne)?de:ce<ue?fe:_e).push(ne)}let Ne=u.geometry.index.count/3,se=(ne,ce)=>ne.concat(ce).sort((oe,$)=>oe-$),ye=ne=>ne.length*Ne/u.over;return _e.length&&ye(_e)<3e3&&!u.leaves&&([fe,_e]=[se(fe,_e),[]]),fe.length&&ye(fe)<600&&([de,fe]=[se(de,fe),[]]),{whole:de,fewer:fe,clumps:_e,far:I}}let K=(u,I)=>u.whole.length===I.whole.length&&u.fewer.length===I.fewer.length;function B(u){if(u.model)return u.model;let I=u.geometry.attributes.aMisc,O=u.geometry.attributes.aBend,X=0,ve=0;for(let se=0;se<I.count;se++)I.getZ(se)<0&&X++,ve=Math.max(ve,O.getX(se));let{xs:Y,zs:ue,n:de}=u.inst,fe=new Float32Array(de),_e=new Float32Array(de);for(let se=0;se<de;se++){let[ye,ne]=oa(e.eye,Y[se],ue[se]);fe[se]=ye*ne,_e[se]=ne}let Ne=0;for(let se=0;se<de;se++)Ne+=u.geometry.boundingBox.max.y*u.inst.sizes[se*2+1]/de;return u.model={flex:I.getX(0),turf:X>I.count/2,top:Math.max(.2,ve),tall:Ne,across:fe,depth:_e}}function j(u,I,O){if(u.front>170)return[I,O];let X=Math.atan(I/2/u.front)/Ct,ve=L(u.x-Pe.x,u.z-Pe.z);if(ve+X<30.7||ve-X>33.8)return[I,O];let Y=Math.max(30.7-ve,ve-33.8),ue=2*u.front*Math.tan(Y*Ct);return ue>.4*I?[ue,O]:[I,Math.min(O,Math.max(.15,Pe.y-.0128*u.front-.3-u.y))]}let Se=(u,I)=>Math.max(d(u,I),d(u-.3,I),d(u+.3,I))>.1;function Ye(u,I){let O=Y=>{let ue=0;for(;ue<I/2&&d(u.x+Y*(ue+.1)*u.ax,u.z+Y*(ue+.1)*u.az)<.1&&!Ze(u.x+Y*(ue+.1)*u.ax,u.z+Y*(ue+.1)*u.az);)ue+=.1;return Math.min(ue,I/2)},[X,ve]=[O(-1),O(1)];return X+ve>I-.01?[I,0]:[Math.max(.1,X+ve),(ve-X)/2]}let Ae=0;function Qe(){let u=new Set(M);for(let Y of M){b.remove(Y);let ue=Y.geometry;for(let de of Object.keys(ue.attributes))F.has(de)||ue.deleteAttribute(de);ue.setIndex(null),ue.dispose(),Y.dispose()}e.culler.drop(u),M.length=0,T.length=0,D.length=0;let I=Re.on?1/Re.mirror:1,O=[],X=[];for(let Y of k){let ue={density:Y.density,total:Y.inst.n,over:Y.over,leaves:Y.leaves,share:Y.share},de;if(Y.layer===e.LAYERS.BOTH){let fe=it(Y,1),_e=I===1?fe:it(Y,I);de=K(fe,_e)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,_e]]}else de=[[Y.layer,it(Y,Y.layer===e.LAYERS.REFLECTION_ONLY?I:1)]];Y.pictures=null;for(let[fe,_e]of de){if(_e.whole.length&&C(Y.name,Y.geometry,w,Y.inst,Uint32Array.from(_e.whole),fe,ue),_e.fewer.length){Y.wide||(Y.wide=Y.leaves?ns(t,Y.geometry,1.5,Y.leaves.branchIndexCount):ns(t,Y.geometry,2));let Ne=Y.leaves?_e.fewer:_e.fewer.filter(se=>se%2===0);Ne.length&&C(`${Y.name} (fewer)`,Y.wide,w,Y.inst,Uint32Array.from(Ne),fe,{...ue,leafShare:.5})}if(_e.clumps.length){let Ne=B(Y),se=Re[Y.density][1],ye=[[],[]],ne=we(ue),ce=_e.clumps.filter(pe=>pe<ne);for(let pe of ce)Se(Y.inst.xs[pe],Y.inst.zs[pe])||ye[Y.inst.xs[pe]<c.path.xCenter?0:1].push(pe);let oe=Y.leaves?ce.map(pe=>[pe]):ye.flatMap(pe=>pe.length?Kn(pe,Ne.across,Ne.depth,Te=>Re.clump*Math.min(6,Math.max(1,Te*_e.far/se)),Te=>Math.max(1,.05*Te),Te=>Math.max(.8,Math.min(.15*Te,.7*Ne.tall/(Pe.y/Te+.05)))):[]);if(!oe.length)continue;let $=oe.map(pe=>jn(Pe,Y.inst,pe,Y.geometry.boundingBox)),Q=pe=>{let Te={kind:Y,group:oe[pe],place:$[pe],layer:X.length};return X.push(Te),Te},ke;if(Y.leaves&&Y.inst.n<=ge)Y.pictures||(Y.pictures=[]),ke=oe.map((pe,Te)=>Y.pictures[pe[0]]||(Y.pictures[pe[0]]=Q(Te)));else{let pe=$.map(Te=>Te.front/Te.sy);if(!Y.pictures){let Te=oe.map((Oe,Be)=>Be).sort((Oe,Be)=>pe[Oe]-pe[Be]),je=oe.map(Oe=>Oe.length).sort((Oe,Be)=>Oe-Be)[oe.length>>1],Le=Te.filter(Oe=>oe[Oe].length===je),me=Le.length>=Ie?Le:Te,xe=new Set(Array.from({length:Ie},(Oe,Be)=>me[Math.floor((Be+.5)/Ie*me.length)]));Y.pictures=[...xe].map(Oe=>Object.assign(Q(Oe),{away:pe[Oe]}))}ke=pe.map(Te=>Y.pictures.reduce((je,Le)=>Math.abs(Math.log(Le.away/Te))<Math.abs(Math.log(je.away/Te))?Le:je))}O.push({kind:Y,layer:fe,groups:oe,places:$,pick:ke})}}}if(X.length){We.reserve(X.length),Ae=De();let Y=X[X.length-1];for(let ue of X)Object.assign(ue,We.bake(ue.layer,ue.kind.geometry,ue.kind.inst,ue.group,ue.place,Ae,ue.kind.leaves?He(ue.kind.leaves):1/0,ue===Y))}let ve=new Map;for(let{kind:Y,layer:ue,groups:de,places:fe,pick:_e}of O){let Ne=B(Y);ve.has(ue)||ve.set(ue,[]);let{data:se}=Y.inst;de.forEach((ye,ne)=>{let ce=fe[ne],oe=_e[ne],$=oe.place,[Q,ke]=j(ce,Math.max(.05,ce.spread+(oe.w-$.spread)*(ce.sx/$.sx)),oe.h*(ce.rise/$.rise)),[pe,Te]=Y.leaves?[Q,0]:Ye(ce,Q),je=[0,0,0];for(let me of ye)for(let xe=0;xe<3;xe++)je[xe]+=se[me*4+1+xe]/ye.length;let Le=ce.n/$.n*(pe/Q);ve.get(ue).push({front:ce.front,x:ce.x+Te*ce.ax,y:ce.y+Te*ce.lieAcross+oe.y0*(ke/oe.h),z:ce.z+Te*ce.az,w:pe,h:ke,plant:[le(Y.id+2e3,ye[0]),je[0],je[1],je[2]],clump:[oe.layer,(Le<.75?Le:Math.max(1,Math.round(Le)))*(Y.leaves||le(Y.id+3e3,ye[0])<.5?1:-1),Math.max(-1,Ne.flex),(Ne.turf?-1:1)*Ne.top],lie:ce.lieAcross})})}for(let[Y,ue]of ve){ue.sort((se,ye)=>se.front-ye.front);let de=ue.length,fe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},_e=new Float32Array(de*4),Ne=new Float32Array(de*4);ue.forEach((se,ye)=>{z.compose(W.set(se.x,se.y,se.z),x.identity(),N.set(se.w,se.h,se.w)),z.toArray(fe.matrices,ye*16),fe.data.set(se.plant,ye*4),fe.xs[ye]=se.x,fe.ys[ye]=se.y,fe.zs[ye]=se.z,fe.sizes[ye*2]=se.w,fe.sizes[ye*2+1]=se.h,_e.set(se.clump,ye*4),Ne[ye*4]=se.lie}),C("clumps",$e,m,fe,Uint32Array.from(fe.xs.keys()),Y,{clumps:!0,total:de,over:1,leaves:null},[["iClump",_e,4],["iLie",Ne,4]])}}Qe();let wt=(u,I)=>{let O=0,X=u.length;for(;O<X;){let ve=O+X>>1;u[ve]<I?O=ve+1:X=ve}return O};function ot(){for(let u of D){let I=u.clumps?u.total:we(u),O=u.leaves?He(u.leaves,u.leafShare):null;u.count=I;for(let X of u.meshes)X.count=wt(X.userData.ranks,I),O!==null&&X.geometry.setDrawRange(0,O),X.userData.on=X.count>0,X.visible=X.userData.on}}let ct=0,yt=()=>Re.on&&(ct=performance.now()),Fe=u=>a.define({tab:"Foliage",step:.01,...u});Fe({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:St,value:1,onChange:u=>(Me.reed=u,ot(),yt())}),Fe({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:St,value:Me.grass,onChange:u=>(Me.grass=u,ot(),yt())}),Fe({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:zo,value:Me.shrub,onChange:u=>(Me.shrub=u,ot(),yt())}),Fe({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>p.uVegHeight.value=u}),Fe({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>p.uVegVariation.value=u}),Fe({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>p.uVegThrough.value=u}),Fe({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>p.uVegBend.value=u}),Fe({id:"foliage.bendTall",group:"Wind",label:"Bushes: bending with height",unit:"m",min:0,max:1.5,value:p.uVegBendTall.value,onChange:u=>p.uVegBendTall.value=u,note:"How far the wind moves the top of a 5 m bush. One twice as tall bends four times as far. Bending and Wind strength act on top of this."}),Fe({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(v.leftMass=u,ot(),yt())}),Fe({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(v.bedPlumes=u,ot(),yt())}),Fe({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>p.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:ae.vegetation,onChange:u=>e.leveling()||(ae.vegetation=u,ot(),yt())});let Vt=(u,I,O,X,ve)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:I,value:O(Re),...ve,onChange:Y=>{e.leveling()||(X(Re,Y),ct=performance.now())}}),mo={unit:"m",min:5,max:400,step:5},us=[["lod","Simpler plants with distance",u=>u.on,(u,I)=>u.on=!!I,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,I)=>u.reed[0]=I,mo],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,I)=>u.reed[1]=I,mo],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,I)=>u.grass[0]=I,mo],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,I)=>u.grass[1]=I,mo],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,I)=>u.shrub[0]=I,mo],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,I)=>u.shrub[1]=I,mo],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,I)=>u.mirror=I,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,I)=>u.clump=I,{min:2,max:12,step:1}]];for(let u of us)Vt(...u);ot();let xa="";function ba(){let u=Math.max(1,p.uVegHeight.value),I=p.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/s.WIND.speed),O=Math.max(.3,2.3*p.uVegBendTall.value*u)*I,X=Math.max(1,e.uniforms.uGroundScale.value),ve=`${u.toFixed(2)} ${O.toFixed(2)} ${X.toFixed(2)}`;if(ve!==xa){xa=ve;for(let Y of T)Y.bound(u,O,X)}}ba();function Ro(){ct=0,Qe(),ot(),xa="",ba(),e.invalidate()}let hs=()=>yt();return e.renderer.domElement.addEventListener("webglcontextrestored",hs),{group:b,update(){let u=De();Re.on&&!ct&&Math.abs(Math.log2(u/Ae))>.4&&(ct=performance.now()),ct&&(e.isShot||performance.now()-ct>250)&&Ro(),ba(),p.uVegPixel.value=u,y.uClumpLook.value.y=ae.msaa?.15:.4},setQuality(u){ae=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),Re=Ce(u.lod);for(let[I,,O]of us)e.showQuality(`quality.${I}`,O(Re));Ro()},useLevels(u){return Re.on===u?!1:(Re.on=u,Ro(),!0)},tryLevels(u){let I=Re,O=Ce(u);return JSON.stringify(O)===JSON.stringify(I)?null:(Re=O,Ro(),()=>{Re=I,Ro()})},levels:()=>({lod:Re,bakedAngle:Ae,layers:We.layers,kinds:k.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(I=>({layer:I.layer,n:I.group.length,w:I.w,h:I.h,y0:I.y0,front:I.place.front,spread:I.place.spread,deep:I.place.deep,rise:I.place.rise}))})),entries:D.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>We.read(u)}),describe(){return D.map(u=>{let I=u.meshes[0],O=I.geometry,X=Math.min(O.index.count,O.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:X,tris:X*u.count,pieces:u.meshes.length,reflected:I.layers.mask!==2,main:I.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",hs),o.remove(b);for(let u of D)for(let I of u.meshes)I.geometry.dispose(),I.dispose();for(let u of k)u.wide?.dispose();We.dispose(),$e.dispose(),m.dispose(),w.dispose()}}}var ls={};io(ls,{create:()=>S0});var Xn={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},va=.3,Zn=-1.6,Xt=8;async function Qn(e,t,o){let{THREE:s,groundHeight:a}=e,{x0:c,z0:r,w:l,h:n}=t,h=(t.x1-c)/l,i=(t.z1-r)/n,d=s.DataUtils.toHalfFloat,f=new Uint16Array(l*n),w=Math.ceil(l/Xt),m=Math.ceil(n/Xt),p=new Float32Array((w+1)*(m+1));for(let T=0;T<=m;T++){let v=r+Math.min(T*Xt,n)*i;for(let g=0;g<=w;g++)p[T*(w+1)+g]=a(c+Math.min(g*Xt,l)*h,v)}let y=d(va);for(let T=0;T<m;T++){for(let v=0;v<w;v++){let g=T*(w+1)+v,L=p[g],S=p[g+1],z=p[g+w+1],x=p[g+w+2],E=Math.min(L,S,z,x),G=Math.max(L,S,z,x),W=Math.min(l,(v+1)*Xt),N=Math.min(n,(T+1)*Xt),k=E>=va?y:G-E<1e-4&&G<-1?d(E):-1;for(let R=T*Xt;R<N;R++){let F=R*l;if(k>=0){f.fill(k,F+v*Xt,F+W);continue}let M=r+(R+.5)*i;for(let C=v*Xt;C<W;C++){let H=a(c+(C+.5)*h,M);f[F+C]=d(H>va?va:H<Zn?Zn:H)}}}o&&await o()}let b=new s.DataTexture(f,l,n,s.RedFormat,s.HalfFloatType);b.minFilter=b.magFilter=s.LinearFilter,b.wrapS=b.wrapT=s.ClampToEdgeWrapping,b.generateMipmaps=!1,b.colorSpace=s.NoColorSpace,b.needsUpdate=!0;let D=new s.Vector4(c,r,1/(t.x1-c),1/(t.z1-r));return{texture:b,map:D}}async function Jn(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(c=>setTimeout(c,0)),t=performance.now())},s=await Qn(e,Xn.near,o),a=await Qn(e,Xn.far,o);return{near:s,far:a,dispose(){s.texture.dispose(),a.texture.dispose()}}}var is={kMin:7,kMax:44};function er(e,t=512){let{THREE:o,renderer:s}=e,a=e.rng("water-ripples"),c=new Float32Array(224),r=0;for(let p=0;p<56;p++){let y=7*Math.pow(6.285714285714286,(p+a())/56),b=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),D=Math.round(y*Math.cos(b)),T=Math.round(y*Math.sin(b));D===0&&T===0&&(D=1);let v=.7+.6*a();c.set([D,T,v,a()*Math.PI*2],p*4),r+=.5*v*v}for(let p=0;p<56;p++)c[p*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let n=new o.ShaderMaterial({uniforms:{uWaves:{value:c}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new o.Mesh(new o.PlaneGeometry(2,2),n);h.frustumCulled=!1;let i=new o.Scene;i.add(h);let d=new o.OrthographicCamera(-1,1,1,-1,0,1),f=s.getRenderTarget(),w=s.getActiveCubeFace(),m=s.getActiveMipmapLevel();return s.setRenderTarget(l),s.render(i,d),s.setRenderTarget(f,w,m),h.geometry.dispose(),n.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function tr(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var g0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,v0=`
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
}`;function or(e){let{THREE:t,renderer:o}=e,s=new t.PerspectiveCamera;s.name="water mirror camera",s.matrixAutoUpdate=!1,s.layers.set(e.LAYERS.BOTH),s.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},c=new t.BufferGeometry;c.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=S=>new t.ShaderMaterial({defines:S,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:g0,fragmentShader:v0,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),n=r({}),h=new t.Mesh(c,n);h.frustumCulled=!1;let i=new t.Scene;i.add(h);let d=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:i,camera:d,mesh:h,materials:[l,n]});let f=null,w=null,m=null,p=[],y={w:0,h:0,samples:-1};function b(){for(let S of[f,w,m])S&&S.dispose();f&&f.depthTexture&&f.depthTexture.dispose(),f=w=m=null}function D(S,z,x){if(S=Math.max(8,Math.round(S)),z=Math.max(8,Math.round(z)),x=Math.max(0,Math.min(x|0,o.capabilities.maxSamples||0)),f&&y.w===S&&y.h===z&&y.samples===x)return;b(),y={w:S,h:z,samples:x};let E=new t.DepthTexture(S,z);f=new t.WebGLRenderTarget(S,z,{type:t.HalfFloatType,samples:x,depthBuffer:!0,stencilBuffer:!1,depthTexture:E,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),f.texture.name="water reflection",p=[{atlas:null,y:0,h:z}];let G=[0,0],W=z;for(let k=1;k<=6;k++){W=Math.max(1,Math.ceil(W/2));let R=k&1;p.push({atlas:R,y:G[R],h:W}),G[R]+=W+2}let N={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};w=new t.WebGLRenderTarget(S,Math.max(1,G[1]),N),m=new t.WebGLRenderTarget(S,Math.max(1,G[0]),N),w.scissorTest=m.scissorTest=!0,a.tRefl.value=f.texture,a.tPyrA.value=w.texture,a.tPyrB.value=m.texture,a.uLvl.value[0].set(1,0,.5/z,1-.5/z);for(let k=1;k<=6;k++){let R=p[k],F=(R.atlas?w:m).height;a.uLvl.value[k].set(R.h/F,R.y/F,(R.y+.5)/F,(R.y+R.h-.5)/F)}}function T(S,z){let x=S.matrixWorld.elements;s.matrix.set(-x[0],x[4],x[8],x[12],x[1],-x[5],-x[9],2*z-x[13],-x[2],x[6],x[10],x[14],0,0,0,1),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorld.copy(s.matrix),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.near=S.near,s.far=S.far,s.fov=S.fov,s.aspect=S.aspect;let E=s.projectionMatrix.copy(S.projectionMatrix),G=E.elements;for(let _ of[0,4,8,12,1,5,9,13])G[_]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(E).multiply(s.matrixWorldInverse),a.uReflInfo.value.set(.5*y.h*Math.abs(G[5]),y.h);let W=s.matrixWorld.elements,N=W[1],k=W[5],R=W[9],F=W[13]-z+.003,M=(Math.sign(N)+G[8])/G[0],C=(Math.sign(k)+G[9])/G[5],H=(1+G[10])/G[14],A=2/(N*M+k*C-R+F*H);G[2]=N*A,G[6]=k*A,G[10]=R*A+1,G[14]=F*A,s.projectionMatrixInverse.copy(E).invert(),l.uniforms.uProjXY.value.set(G[0],G[5],G[8],G[9]),l.uniforms.uProjZ.value.set(G[2],G[6],G[10],G[14])}let v=new t.Color;function g(S,z,x){if(!f)return!1;z.updateMatrixWorld();let E=z.matrixWorld.elements;if(E[13]<=x+.02)return!1;let G=z.projectionMatrix.elements,W=-Math.abs(E[1])*((1+Math.abs(G[8]))/G[0])-Math.abs(E[5])*((1+Math.abs(G[9]))/G[5])-E[9];if(z.isPerspectiveCamera&&W>=0)return!1;T(z,x);let N=o.getRenderTarget(),k=o.getActiveCubeFace(),R=o.getActiveMipmapLevel(),F=o.xr.enabled,M=o.shadowMap.autoUpdate,C=o.autoClear;o.getClearColor(v);let H=o.getClearAlpha(),A=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(f),o.clear(!0,!0,!1),e.culler.run(s),o.render(S,s),e.pass=A;for(let _=1;_<=6;_++){let P=p[_-1],V=p[_],q=_===1?f:P.atlas?w:m,U=V.atlas?w:m,Z=_===1?l:n;Z.uniforms.tSrc.value=q.texture,Z.uniforms.uSrc.value.copy(a.uLvl.value[_-1]),_===1&&(Z.uniforms.uSrc.value.set(1,0,0,1),Z.uniforms.tDepth.value=f.depthTexture),Z.uniforms.uTexel.value=1/q.height,Z.uniforms.uSide.value=_>=4?(_&1?1:-1)*.1*2**_/y.w:0,h.material=Z,U.viewport.set(0,V.y,y.w,V.h),U.scissor.set(0,V.y,y.w,V.h),o.setRenderTarget(U),o.render(i,d)}}finally{e.pass=A,o.setRenderTarget(N,k,R),o.xr.enabled=F,o.shadowMap.autoUpdate=M,o.autoClear=C,o.setClearColor(v,H)}return!0}function L(){b(),c.dispose(),n.dispose(),l.dispose()}return{uniforms:a,mirror:s,setSize:D,render:g,dispose:L,levels:6,overscan:1.08,get target(){return f},get atlases(){return[w,m]}}}var ar=`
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
`,w0=`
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
}`,y0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${ar}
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
}`,x0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${ar}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,b0=`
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
}`,ho={VERT:w0,WATER_FRAG:y0,LAND_FRAG:x0,BED_FRAG:b0};var fo=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],sr=680,k0=.22,Xe={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function M0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],s=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let n of t)s.set([n,0,l],3*a++);let c=[];for(let l=0;l<o.length-1;l++)for(let n=0;n<t.length-1;n++){let h=l*t.length+n,i=h+t.length;c.push(h,i,h+1,h+1,i,i+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(s,3)),r.setIndex(c),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function S0(e){let{THREE:t,scene:o,params:s,uniforms:a,LAYERS:c}=e,r=e.CONFIG.LEVELS.water,l=await Jn(e),n=er(e),h=or(e),i={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},d={...a,...i,...h.uniforms,tRipple:{value:n.texture},uLayerMat:{value:fo.map(()=>new t.Vector4)},uLayerOff:{value:fo.map(()=>new t.Vector2)},uLayerAxis:{value:fo.map(()=>new t.Vector4)},uLayerAmp:{value:fo.map(x=>x.amp)},uLayerSwell:{value:fo.map(x=>x.swell)},uLayerLane:{value:fo.map(x=>x.lane)},uReflection:{value:Xe.reflection},uDistortion:{value:Xe.distortion},uRoughness:{value:Xe.roughness},uBrightness:{value:Xe.brightness},uDepthDarkening:{value:Xe.depthDarkening},uPatches:{value:Xe.patches},uLanes:{value:Xe.lanes},uWavelets:{value:Xe.wavelets},uStreaks:{value:Xe.streaks},uFarGold:{value:Xe.farGold},uNearRed:{value:Xe.nearRed},uFarPale:{value:Xe.farPale},uLineThin:{value:Xe.lineThin},uMillMirror:{value:Xe.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Xe.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(sr,0)},uDebug:{value:+(e.options?.wdebug||0)}},f=M0(t),w=new t.ShaderMaterial({name:"water",uniforms:d,vertexShader:ho.VERT,fragmentShader:ho.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),m=new t.Mesh(f,w);m.name="water",m.position.y=r,m.frustumCulled=!1,m.renderOrder=-500,m.layers.set(c.MAIN_ONLY);let p=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...i},vertexShader:ho.VERT,fragmentShader:ho.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),y=new t.Mesh(f,p);y.name="water land mask",y.position.y=r+.02,y.frustumCulled=!1,y.layers.set(c.REFLECTION_ONLY);let b=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:i.uGroundColor},vertexShader:ho.VERT,fragmentShader:ho.BED_FRAG,toneMapped:!1}),D=new t.Mesh(f,b);D.name="water bed",D.position.y=r-.12,D.frustumCulled=!1,D.renderOrder=11,D.layers.set(c.MAIN_ONLY),o.add(D,m,y);let T=(x,E,G)=>s.define({id:`water.${x}`,tab:"Water",label:E,...G});T("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Xe.reflection,onChange:x=>d.uReflection.value=x}),T("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Xe.brightness,onChange:x=>d.uBrightness.value=x}),T("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Xe.roughness,onChange:x=>d.uRoughness.value=x}),T("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Xe.distortion,onChange:x=>d.uDistortion.value=x}),T("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Xe.rippleSize}),T("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Xe.rippleSpeed}),T("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Xe.patches,onChange:x=>d.uPatches.value=x}),T("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Xe.lanes,onChange:x=>d.uLanes.value=x}),T("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Xe.wavelets,onChange:x=>d.uWavelets.value=x}),T("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Xe.streaks,onChange:x=>d.uStreaks.value=x}),T("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Xe.lineThin,onChange:x=>d.uLineThin.value=x}),T("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Xe.farGold,onChange:x=>d.uFarGold.value=x}),T("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Xe.nearRed,onChange:x=>d.uNearRed.value=x}),T("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Xe.farPale,onChange:x=>d.uFarPale.value=x}),T("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Xe.millMirror,onChange:x=>d.uMillMirror.value=x}),T("tint","Water color",{group:"Depth",type:"color",value:[...Xe.tint],scale:.25,onChange:x=>d.uTint.value.setRGB(x[0],x[1],x[2])}),T("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Xe.depthDarkening,onChange:x=>d.uDepthDarkening.value=x});let v=x=>x-Math.floor(x),g=Math.sqrt(is.kMin*is.kMax);function L(x){let E=a.uWindDir.value,G=Math.atan2(E.y,E.x),W=s.get("water.rippleSize"),N=s.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));fo.forEach((R,F)=>{let M=G+R.rot,C=Math.cos(M),H=Math.sin(M),A=R.tile*W;d.uLayerAxis.value[F].set(C,H,-H,C),d.uLayerMat.value[F].set(C/A,H/A,-H/A,C/A);let _=tr(A/g)*N*R.pace;d.uLayerOff.value[F].set(v(R.u0-_*x/A),R.v0)});let k=x*a.uWindSpeed.value*.1;d.uPatchMap.value.set(E.x*k,E.y*k,Math.max(.5,Math.sqrt(W))),d.uFray.value.set(sr/Math.sqrt(W),x*k0*N)}function S(){let x=e.quality;h.setSize(e.size.width*x.reflectionScale,e.size.height*x.reflectionScale,Math.min(4,Math.max(2,x.msaa)))}S(),s.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:x=>e.leveling()||(e.quality.reflectionScale=x,S(),z=!1)}),L(0);let z=!1;return{mesh:m,reflection:h,framesToConverge:1,update(x,E){L(E)},prerender(){let x=e.camera.projectionMatrix.elements;if(d.uMainProj.value.set(x[0],x[5]),!(e.skipMirror&&z)){m.visible=!1,D.visible=!1;try{z=h.render(o,e.camera,r)}finally{m.visible=!0,D.visible=!0}}},resize(){S(),z=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),S(),z=!1},dispose(){o.remove(D,m,y),f.dispose(),w.dispose(),p.dispose(),b.dispose(),h.dispose(),n.dispose(),l.dispose()}}}var{FRAME:$o,CAMERA:At,SUN:wa,WIND:ya,ATMOSPHERE:_t,LIGHT:nr,POST:Dt,QUALITY:Co}=Qo,Mt=Math.PI/180,Zt=["sky","terrain","windmills","vegetation","water"],T0={sky:Ga,terrain:Va,windmills:ja,vegetation:rs,water:ls},z0=qe.REVISION,cs=["low","medium","high"];function rr(e,t){let o=Co[e];if(!o||!t)return null;let s=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(s,2560/Math.max(t.width||1,t.height||1,1),4)}function C0(e){let t=[...Object.keys(xo),...pa].flatMap(o=>["albedo","normal","rough"].map(s=>`${o}_${s}.webp`));return Promise.all(t.map(o=>new Promise(s=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>s(a),a.src=e+o})))}async function R0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(B=>setTimeout(B,0))),s=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),c=Co[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(x.quality.msaa=r>1?Math.min(4,Math.round(r)):0)};Ss(Zs);let n=bs(),h=n.uniforms,i=Es(),d={taken:!1,color:new qe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:qe.NoToneMapping,target:null};function f(){d.taken||(d.taken=!0,d.autoClear=t.autoClear,t.getClearColor(d.color),d.alpha=t.getClearAlpha(),d.autoReset=t.info.autoReset,d.toneMapping=t.toneMapping,d.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=qe.NoToneMapping)}function w(){d.taken&&(d.taken=!1,t.autoClear=d.autoClear,t.setClearColor(d.color,d.alpha),t.info.autoReset=d.autoReset,t.toneMapping=d.toneMapping,t.setRenderTarget(d.target))}f();let m=new qe.Scene,p=null,y=B=>{let j=Se=>{if(Se!==p){B(Se);for(let Ye of Se.children)j(Ye)}};j(m)},b=new qe.PerspectiveCamera(At.fovY,$o.aspect,At.near,At.far);b.rotation.order="YXZ";let D={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};b.layers.enable(D.MAIN_ONLY);let T=new qe.DirectionalLight(16777215,0);m.add(T,T.target);let v=new qe.HemisphereLight(16777215,7829367,0);m.add(v);let g=Fs(t,i,{skyMask:!0}),L=new qe.TextureLoader;L.setCrossOrigin("anonymous");let S=[],z=[],x={THREE:qe,CONFIG:Qo,renderer:t,scene:m,camera:b,params:i,shared:n,uniforms:h,options:{},isShot:!1,embedded:!0,LAYERS:D,pass:"main",culler:Bs(qe),eye:{x:At.position[0],z:At.position[2],facing:At.yawDeg*Mt},quality:{...Co[c]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:T,fillLight:v,rng:Rs,applyHaze:B=>ta(B,n),addSharedUniforms:B=>zs(B,n),windStrengthAt:(B,j)=>Cs(n,B,j),groundHeight:la,groundKind:La,ground:{height:la,kind:La,pathMask:ia,millLandDistance:Aa,shoreWobble:ra,noise2:Vs},loadTexture(B,j={}){let Se,Ye=new Promise(Qe=>Se=Qe),Ae=L.load(e.textureBase+B,Se,void 0,()=>{console.warn(`Kinderdijk scene: texture ${B} did not load`),Se()});return S.push(Ye),z.push(Ae),Ae.colorSpace=j.srgb?qe.SRGBColorSpace:qe.NoColorSpace,Ae.wrapS=Ae.wrapT=qe.RepeatWrapping,j.repeat&&Ae.repeat.set(j.repeat[0],j.repeat[1]),Ae.anisotropy=j.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Ae},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){x.accumEpoch++,x.accumFrame=0},refreshMaterials(){y(B=>{if(B.material)for(let j of Array.isArray(B.material)?B.material:[B.material])j&&!j.userData.noHaze&&ta(j,n)})}};l(),E0(x);let E=!1;x.leveling=()=>E,x.showQuality=(B,j)=>{i.setDefault(B,j);let Se=E;E=!0,i.set(B,j),E=Se};let G=e.view||{},W=B=>Math.min(1,Math.max(.25,B>0?B:1)),N=B=>B&&B.width>0&&B.height>0?{w:Math.round(B.width),h:Math.round(B.height)}:null,k={cssW:G.width>0?G.width:2,cssH:G.height>0?G.height:2,dpr:G.dpr||1,most:G.most>0?G.most:1/0,share:1,soft:W(G.soft),out:N(G.out)},R={w:0,h:0},F=null;function M(B){let j=rr(c,{width:k.cssW,height:k.cssH,dpr:k.dpr,coarse:e.coarse}),Se=Math.min(j,k.most),Ye=x.quality.drawScale===null?Se*k.soft:Se,Ae=Math.max(2,Math.round(k.cssW*Ye)),Qe=Math.max(2,Math.round(k.cssH*Ye)),wt=Math.max(2,Math.round(k.cssW*Se*k.soft)),ot=Math.max(2,Math.round(k.cssH*Se*k.soft)),ct=k.out?Math.max(Ae,k.out.w):Ae,yt=k.out?Math.max(Qe,k.out.h):Qe;if(!B&&Ae===R.w&&Qe===R.h&&wt===x.size.width&&ot===x.size.height&&g.sceneTarget){g.setShare(k.share),F&&(F.width!==ct||F.height!==yt)&&F.setSize(ct,yt);return}R.w=Ae,R.h=Qe,x.size.width=wt,x.size.height=ot,g.setSize(Ae,Qe,x.quality.msaa,x.quality.drawScale===null?null:x.quality.drawScale*k.soft),g.setShare(k.share),F?F.setSize(ct,yt):(F=new qe.WebGLRenderTarget(ct,yt,{type:qe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,generateMipmaps:!1}),F.texture.name="kinderdijk output"),b.aspect=k.cssW/k.cssH;for(let Fe of Zt)x.modules[Fe]?.resize?.(wt,ot);x.invalidate()}let C=B=>b.aspect>$o.aspect?2*Math.atan(Math.tan(B*Mt/2)*$o.aspect/b.aspect)/Mt:B;function H(){b.position.set(i.get("cam.x"),i.get("cam.y"),i.get("cam.z")),b.rotation.set(i.get("cam.pitch")*Mt,i.get("cam.yaw")*Mt,0);let B=i.get("cam.fov"),j=B;b.aspect>$o.aspect&&(j=2*Math.atan(Math.tan(B*Mt/2)*$o.aspect/b.aspect)/Mt),b.fov!==j&&(b.fov=j),b.updateProjectionMatrix(),b.updateMatrixWorld(!0)}let A=null,_=null,P=!1;function V(){if(!P){P=!0,f();for(let B of Zt)x.modules[B]?.dispose?.();A&&A.dispose(),_&&_.before(b,null,!1),p&&m.remove(p),p=null,y(B=>{if(B.geometry&&B.geometry.dispose(),B.material)for(let j of Array.isArray(B.material)?B.material:[B.material])j&&j.dispose()});for(let B of z)B.dispose();g.dispose(),F&&F.dispose(),f(),w()}}e.onTeardown&&e.onTeardown(V);let q=async()=>{if(w(),await o(),P||a())throw new Error("Kinderdijk scene: the build was called off");f()},U=new Set;function Z(){try{x.refreshMaterials(),t.setRenderTarget(g.sceneTarget);for(let B of t.compile(m,b))U.add(B);for(let{root:B,camera:j,mesh:Se,materials:Ye,compile:Ae}of[...x.passes.splice(0),...g.passes()]){if(Ae){Ae();continue}let Qe=Se.material;for(let wt of Ye)U.has(wt)||(Se.material=wt,t.compile(B,j),U.add(wt));Se.material=Qe}}catch(B){console.warn("Kinderdijk scene: shaders are built by the first frame instead",B)}t.setRenderTarget(null)}x.buildShader=(B,j)=>{try{ta(B,n),t.setRenderTarget(g.sceneTarget),t.compile(new qe.Mesh(j,B),b,m),U.add(B)}catch(Se){console.warn("Kinderdijk scene: a shader is built later instead",Se)}t.setRenderTarget(null)};async function re(){let B=new Set(U);for(;;){for(let j of B)(t.properties.get(j).currentProgram?.isReady()??!0)&&B.delete(j);if(!B.size)return;await q()}}let te=Zt.length+3;x.mirrorNeed=js(x);try{M(!0),H();let B=0;s(B,te),Z();for(let j of Zt)await q(),x.modules[j]=await T0[j].create(x)||{},Z(),s(++B,te);A=Qs(x),_=Xs(x),Z()}catch(B){throw V(),B}let ae=()=>{E||(x.quality.drawScale=i.get("quality.temporal")?i.get("quality.drawScale"):null,f(),M(!0),w())};i.on("quality.temporal",ae),i.on("quality.drawScale",ae),i.on("quality.still",B=>E||(x.quality.still=B)),i.onAny(B=>{B.startsWith("tools.")&&B!=="tools.quality"||(x.invalidate(),B.startsWith("cam.")||x.lookEpoch++,(B.startsWith("light.sun")||B.startsWith("sky.")||B==="light.ambient")&&(x.envDirty=!0))});let Me={0:"off",2:"2x",4:"4x"};function He(B,j){if(!Co[B])return!1;j&&j.samples!==void 0&&(r=j.samples),c=B,Object.assign(x.quality,Co[B]),l(),x.showQuality("quality.pixelRatio",x.quality.pixelRatio),x.showQuality("quality.msaa",Me[x.quality.msaa]||"off"),x.showQuality("quality.temporal",x.quality.drawScale!==null),x.showQuality("quality.still",!!x.quality.still),x.quality.drawScale!==null&&x.showQuality("quality.drawScale",x.quality.drawScale),f();for(let Se of Zt)x.modules[Se]?.setQuality?.(x.quality);return M(!0),!0}let we=Ps(x),Ce=new qe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),Re=new qe.Matrix4,We=-1,$e=-1,Pe=0,Ie=0,ge={calls:0,triangles:0};function le(B,j,Se=!1){x.time=j,h.uTime.value=j,H(),b.updateMatrixWorld();let Ye=!Ce.equals(b.matrixWorld)||!Re.equals(b.projectionMatrix),Ae=We===x.accumEpoch&&!Ye,Qe=Math.abs(j-Pe)>.5?0:$e!==x.lookEpoch?3:void 0;$e=x.lookEpoch,h.uMoved.value.set(Pe,R.w),Pe=j,Ce.copy(b.matrixWorld),Re.copy(b.projectionMatrix),We=x.accumEpoch,x.skipMirror=Ae&&(x.frame&1)===1&&!A.active,t.info.reset(),x.mirrorNeed.update(b,h.uGroundScale.value===1&&(!i.has("terrain.treeLine")||i.get("terrain.treeLine")===1)),A.update(b);for(let ot of Zt)x.modules[ot]?.update?.(B,j);for(let ot of Zt)x.modules[ot]?.prerender?.(x);x.culler.run(b);let wt=_.before(b,g.temporal,!Ye&&Qe===void 0);g.render(m,b,{grainSeed:x.frame%97,bloom:x.quality.bloom,keepBloom:Ae&&(x.frame&1)===0,moved:Ye,restart:Qe,gathering:h.uGather,rotors:x.modules.windmills?.rotors,output:F,hold:Se}),wt&&wt(),ge.calls=t.info.render.calls,ge.triangles=t.info.render.triangles,x.frame++,x.accumFrame++}try{if(w(),await Promise.all(S),P||a())throw new Error("Kinderdijk scene: the build was called off");f(),await re(),s(Zt.length+1,te);for(let B=0;B<z.length;B++)await q(),z[B].image&&t.initTexture(z[B]),s(Zt.length+1+(B+1)/z.length,te);await q(),le(0,0),s(te,te),w()}catch(B){throw V(),B}let De=()=>{let B=h.uSunDir.value,j=B.clone().transformDirection(b.matrixWorldInverse);return{sunDir:[B.x,B.y,B.z],sunView:[j.x,j.y,j.z],sun:[h.uSunColor.value.r,h.uSunColor.value.g,h.uSunColor.value.b],ambient:h.uAmbient.value,haze:h.uHaze.value.x,glare:i.has("light.glare")?i.get("light.glare"):Dt.glare}};H(),b.updateMatrixWorld();let Ke=De(),Ze={fov:lo.fovY,matrixWorld:b.matrixWorld.clone()},it=new qe.Matrix4;return{ctx:x,params:i,get quality(){return c},setQuality(B,j){if(P)return!1;let Se=He(B,j);return w(),Se},resize(B,j,Se,Ye,Ae,Qe){P||!(B>0&&j>0)||(k.cssW=B,k.cssH=j,k.dpr=Se||1,k.most=Ye>0?Ye:1/0,k.out=N(Ae),k.soft=W(Qe),f(),M(!1),w())},setShare(B){B=Math.round(Math.min(1,Math.max(.5,B))*100)/100,B!==k.share&&(k.share=B,g.setShare(B))},get share(){return k.share},setFlock(B){A.setTexture(B)},world(B){if(P)return;let j=Math.min(.1,Math.max(0,B||0));Ie+=j,f(),le(j,Ie,!0),w()},veil(){if(P||!g.held)return null;f();let B=g.veil();return w(),B},finish(B){P||!g.held||(f(),t.info.reset(),g.finish(B||null),ge.calls+=t.info.render.calls,ge.triangles+=t.info.render.triangles,w())},closeUp(B,j){if(P)return null;f();try{return we.draw(b,B,j)}finally{w()}},hdr:{get texture(){return g.held?g.held.picture:null},get width(){return R.w},get height(){return R.h}},depth:{get texture(){let B=g.sceneTarget&&g.sceneTarget.depthTexture;return B||null},get width(){return g.sceneTarget?g.sceneTarget.width:0},get height(){return g.sceneTarget?g.sceneTarget.height:0},near:lo.near,far:lo.far},get light(){return{...De(),was:Ke}},get solids(){return x.modules.windmills?x.modules.windmills.solids():[]},adopt(B){P||(p&&p!==B&&m.remove(p),p=B||null,p&&m.add(p))},get built(){return{camera:Ze.matrixWorld.elements.slice()}},get lens(){let B=1/Math.tan(C(Ze.fov)*Mt/2);return{x:B/b.aspect,y:B}},get cameraMoved(){b.updateMatrixWorld();let B=Math.tan(Ze.fov*Mt/2)/Math.tan(i.get("cam.fov")*Mt/2);it.copy(b.matrixWorldInverse).multiply(Ze.matrixWorld);let j=Math.abs(B-1)<1e-6;for(let Se=0;j&&Se<16;Se++)j=Math.abs(it.elements[Se]-(Se%5===0?1:0))<1e-6;return j?null:{view:it.elements.slice(),zoom:B}},frame(B){if(P)return;let j=Math.min(.1,Math.max(0,B||0));Ie+=j,f(),le(j,Ie),w()},output:{get texture(){return F.texture},get width(){return F.width},get height(){return F.height}},glare:{get texture(){return g.bloomTexture?g.bloomTexture:null},get keep(){return 1-i.get("light.glare")*2.3},get exposure(){return i.get("light.exposure")}},get grade(){return{exposure:i.get("light.exposure"),contrast:i.get("light.contrast"),saturation:i.get("light.saturation")}},setting(B,j){return j!==void 0&&i.set(B,j),i.get(B)},stats(){return{time:Ie,calls:ge.calls,triangles:ge.triangles,size:{...x.size},quality:c,share:k.share,programs:t.info.programs?.length??0}},speedSteps(){if(P)return[];let B=x.modules,j=()=>{x.lookEpoch++,x.invalidate()},Se=Fe=>!Fe||!Fe.visible?null:(Fe.visible=!1,()=>Fe.visible=!0),Ye=(Fe,bt)=>{if(!Fe||!Fe[bt])return null;let Vt=Fe[bt];return Fe[bt]=()=>{},()=>Fe[bt]=Vt},Ae=(Fe,bt)=>{let Vt=x.quality[Fe];return Vt===bt?null:(x.quality[Fe]=bt,()=>x.quality[Fe]=Vt)},Qe=(...Fe)=>Fe.some(Boolean)?()=>Fe.forEach(bt=>bt&&bt()):null,wt=Fe=>Fe?(f(),M(!0),w(),()=>{Fe(),f(),M(!0),w()}):null,ot=Fe=>()=>x.quality.drawScale===null||k.share!==1?null:(g.setShare(Fe),()=>g.setShare(k.share)),ct=cs[cs.indexOf(c)-1];return[["without plants",()=>Se(B.vegetation?.group)],["every plant whole",()=>B.vegetation?.useLevels?.(!1)?()=>B.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${ct})`,()=>ct&&B.vegetation?.tryLevels?B.vegetation.tryLevels(Co[ct].lod):null],["without mills",()=>Se(B.windmills?.group)],["without ground",()=>Se(B.terrain?.ground)],["without water",()=>Qe(Se(B.water?.mesh),Ye(B.water,"prerender"))],["water mirror image held",()=>Ye(B.water,"prerender")],["still parts drawn every frame",()=>Ae("still",!1)],["clouds held",()=>Ye(B.sky,"prerender")],["clouds worked out every second frame",()=>(x.quality.cloudEvery||1)===1?Ae("cloudEvery",2):null],["without glare",()=>Ae("bloom",!1)],["scene without edge smoothing",()=>wt(x.quality.msaa?Ae("msaa",0):null)],["scene drawn at 70% size",ot(.7)],["scene drawn at 50% size",ot(.5)]].map(([Fe,bt])=>({name:Fe,apply(){let Vt=bt();return Vt?(j(),()=>{Vt(),j()}):null}}))},dispose:V}}function E0(e){let{params:t,uniforms:o,sunLight:s}=e,a=i=>t.define(i),c=i=>[i[0],i[1],i[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:c(_t.zenith),scale:.5,onChange:i=>o.uSkyZenith.value.setRGB(...i)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:c(_t.mid),scale:1.5,onChange:i=>o.uSkyMid.value.setRGB(...i)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:c(_t.horizon),scale:3,onChange:i=>o.uSkyHorizon.value.setRGB(...i)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:c(_t.glow),scale:4,onChange:i=>o.uGlowColor.value.setRGB(...i).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:i=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(i)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:_t.glowWidthDeg,onChange:i=>o.uGlowShape.value.x=i*Mt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:_t.glowHeightDeg,onChange:i=>o.uGlowShape.value.y=Math.sin(i*Mt)});let r=()=>ks(o,_t.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),_t.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:_t.haze,show:i=>Ms(_t.hazeDensity*i),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:_t.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:i=>o.uHazeTint.value.setRGB(...i)}),r();let l=()=>{let i=t.get("light.sunHeight");o.uSunDir.value.set(...Do(t.get("light.sunDirection"),i));let d=t.get("light.sunColor");o.uSunColor.value.setRGB(d[0],d[1],d[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(i+.5)/4));s.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,s.color.setRGB(d[0],d[1],d[2]),s.position.copy(o.uSunDir.value).multiplyScalar(500),s.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:wa.elevationDeg,onChange:l}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:wa.azimuthDeg,onChange:l}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:c(wa.color),onChange:l}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:wa.intensity,onChange:l}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:i=>(o.uAmbient.value=i,e.scene.environmentIntensity=i)});let n=()=>{let i=t.get("light.fillColor"),d=t.get("light.fill");e.fillLight.color.setRGB(i[0],i[1],i[2]),e.fillLight.groundColor.setRGB(i[0]*.42,i[1]*.4,i[2]*.32),e.fillLight.intensity=d*Math.PI,o.uFillLight.value.setRGB(i[0]*d,i[1]*d,i[2]*d)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:nr.fill,onChange:n}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:c(nr.fillColor),onChange:n}),n(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Dt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Dt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Dt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Dt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Dt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Dt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Dt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Dt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Dt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Dt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Dt.grainColor}),l();let h=Math.atan2(ya.dir[0],ya.dir[1])/Mt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ya.speed,onChange:i=>o.uWindSpeed.value=i}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(h),onChange:i=>o.uWindDir.value.set(Math.sin(i*Mt),Math.cos(i*Mt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ya.gust,onChange:i=>o.uWindGust.value.x=i}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:i=>o.uGroundScale.value=i}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:At.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:At.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:At.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:At.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:At.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:At.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return vr(D0);})();
