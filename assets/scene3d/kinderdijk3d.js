var KinderdijkScene=(()=>{var lr=Object.create;var $o=Object.defineProperty;var cr=Object.getOwnPropertyDescriptor;var ur=Object.getOwnPropertyNames;var hr=Object.getPrototypeOf,dr=Object.prototype.hasOwnProperty;var fr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},so=(e,t)=>{for(var o in t)$o(e,o,{get:t[o],enumerable:!0})},ds=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of ur(t))!dr.call(e,a)&&a!==o&&$o(e,a,{get:()=>t[a],enumerable:!(s=cr(t,a))||s.enumerable});return e};var Qt=(e,t,o)=>(o=e!=null?lr(hr(e)):{},ds(t||!e||!e.__esModule?$o(o,"default",{value:e,enumerable:!0}):o,e)),mr=e=>ds($o({},"__esModule",{value:!0}),e);var Nt=fr((A0,fs)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");fs.exports=THREE});var R0={};so(R0,{QUALITY_NAMES:()=>rs,REVISION:()=>S0,create:()=>z0,pictureScale:()=>or,preload:()=>T0});var qe=Qt(Nt());var Yo={};so(Yo,{ATMOSPHERE:()=>Pt,CAMERA:()=>no,FRAME:()=>pr,LANDMARKS:()=>br,LAYOUT:()=>At,LEVELS:()=>Vt,LIGHT:()=>wr,MILLS:()=>vr,MILL_HUB_OFFSET:()=>ba,MILL_SHAFT_TILT_DEG:()=>ms,POST:()=>yr,QUALITY:()=>xr,SEED:()=>ka,SUN:()=>fo,WIND:()=>Jt,cameraForward:()=>gr,millFrame:()=>kr,sunDirection:()=>zo});var pr={width:2752,height:1536,aspect:1.7916666666666667},no={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function gr(e=no.yawDeg,t=no.pitchDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var fo={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function zo(e=fo.azimuthDeg,t=fo.elevationDeg){let o=e*Math.PI/180,s=t*Math.PI/180;return[-Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)]}var Jt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Vt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},At={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},ms=13,ba=3.6,vr=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],Pt={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,haze:3.96,hazeHeight:40},wr={fill:.18,fillColor:[.8,.9,1]},yr={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},xr={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.4,vegetation:.2,plants:{grass:0,shrub:1.5},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.5,vegetation:.6,plants:{grass:.5,shrub:1.5},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:2,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1.5},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},ka=20261222,br=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function kr(e){let t=e.yawDeg*Math.PI/180,o=ms*Math.PI/180,s=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:s,base:[e.x,e.ground,e.z],hub:[e.x+s[0]*ba,e.ground+e.hub,e.z+s[2]*ba]}}var dt=Qt(Nt());var ps=Math.PI/180;function ws(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new dt.Vector2(0,1)},uWindDir:{value:new dt.Vector2(Jt.dir[0],Jt.dir[1])},uWindSpeed:{value:Jt.speed},uWindGust:{value:new dt.Vector3(Jt.gust,Jt.gustScale,Jt.gustSpeed)},uSunDir:{value:new dt.Vector3(...zo())},uSunColor:{value:new dt.Color(...fo.color).multiplyScalar(fo.intensity)},uAmbient:{value:1},uFillLight:{value:new dt.Color(0,0,0)},uSkyZenith:{value:new dt.Color(...Pt.zenith)},uSkyMid:{value:new dt.Color(...Pt.mid)},uSkyHorizon:{value:new dt.Color(...Pt.horizon)},uGlowColor:{value:new dt.Color(...Pt.glow)},uGlowShape:{value:new dt.Vector2(Pt.glowWidthDeg*ps,Math.sin(Pt.glowHeightDeg*ps))},uHaze:{value:new dt.Vector2(Pt.hazeDensity,Pt.hazeHeight)},uHazeTint:{value:new dt.Color(1,1,1)},uHazeSky:{value:0},uGroundScale:{value:1}}}}function ys(e,t,o,s){e.uHaze.value.set(t,o),e.uHazeSky.value=Math.max(0,t-s)*o}function xs(e){if(!(e>0))return"no haze";let t=Math.LN2/e;return t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.round(t)} m`}var Mr=`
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
`,Sr=`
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
`,Tr=`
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
`,gs=!1;function bs(e){gs||(gs=!0,dt.ShaderChunk.kd_shared_pars=Mr,dt.ShaderChunk.kd_wind=Sr,dt.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,dt.ShaderChunk.kd_haze=Tr)}function Qo(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,s=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,c){o&&o.call(this,a,c),Object.assign(a.uniforms,ks(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(s?s():"")+"|kdHaze"},e.needsUpdate=!0,e}function ks(e,t){let o={};for(let s in e)s in t||(o[s]=e[s]);return o}function Ms(e,t){Object.assign(e.uniforms,ks(t.uniforms,e.uniforms))}function Xo(e){return e-Math.floor(e)}function Zo(e,t){let o=Xo(e*.1031),s=Xo(t*.1031),a=Xo(e*.1031),c=o*(s+33.33)+s*(a+33.33)+a*(o+33.33);return o+=c,s+=c,a+=c,Xo((o+s)*a)}function vs(e,t){let o=Math.floor(e),s=Math.floor(t),a=e-o,c=t-s,r=a*a*(3-2*a),i=c*c*(3-2*c),n=Zo(o,s),h=Zo(o+1,s),l=Zo(o,s+1),d=Zo(o+1,s+1);return n+(h-n)*r+(l-n)*i+(n-h-l+d)*r*i}function Ss(e,t,o,s=e.uniforms.uTime.value){let a=e.uniforms,c=s*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*c)/a.uWindGust.value.y,i=(o-a.uWindDir.value.y*c)/a.uWindGust.value.y,n=vs(r,i)*.65+vs(r*2.7+11.3,i*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*n)}function Ts(e=""){let t=ka>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,s=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return s.range=(a,c)=>a+(c-a)*s(),s.int=(a,c)=>Math.floor(s.range(a,c+1)),s.gauss=()=>{let a=0,c=0;for(;a===0;)a=s();for(;c===0;)c=s();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*c)},s.pick=a=>a[Math.floor(s()*a.length)],s}var zr=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality"];function zs(){let e=new Map,t=new Map,o=new Set;function s(g){if(e.has(g.id))throw new Error(`Parameter defined twice: ${g.id}`);if(!zr.includes(g.tab))throw new Error(`Unknown tab "${g.tab}" for ${g.id}`);let x={type:"range",...g};return x.default=Ma(g.default!==void 0?g.default:x.value),e.set(x.id,x),x.onChange&&i(x.id,x.onChange),x}function a(g){let x=e.get(g);if(!x)throw new Error(`Unknown parameter: ${g}`);return x.value}function c(g,x,b={}){let A=e.get(g);if(!A)return!1;if(A.type==="range"){if(x=Number(x),!Number.isFinite(x))return!1;b.unclamped||(x=Math.min(A.max,Math.max(A.min,x)))}return A.value=x,b.silent||r(g,x),!0}function r(g,x){let b=t.get(g);if(b)for(let A of b)A(x,g);for(let A of o)A(g,x)}function i(g,x){return t.has(g)||t.set(g,new Set),t.get(g).add(x),()=>t.get(g).delete(x)}function n(g){return o.add(g),()=>o.delete(g)}function h(g){let x=e.get(g);x&&x.type==="button"&&r(g,!0)}function l(g){for(let x of e.values())g&&x.tab!==g||x.type==="button"||x.type==="readout"||x.noReset||c(x.id,Ma(x.default))}function d(g=!1){let x={};for(let b of e.values())b.type==="button"||b.type==="readout"||b.noExport||g&&JSON.stringify(b.value)===JSON.stringify(b.default)||(x[b.id]=b.value);return x}function f(g){for(let x in g)e.has(x)&&c(x,g[x])}function y(g){let x=[...e.values()].filter(b=>!g||b.tab===g);return g?x.sort((b,A)=>(b.order||0)-(A.order||0)):x}function m(g,x){let b=e.get(g);b&&(b.default=Ma(x))}return{define:s,get:a,set:c,on:i,onAny:n,press:h,reset:l,exportValues:d,importValues:f,list:y,setDefault:m,has:g=>e.has(g)}}function Ma(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var Je=Qt(Nt());var ot=Qt(Nt()),Rs=16;function Cs(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}var Cr=Array.from({length:Rs},(e,t)=>[Cs(t+1,2)-.5,Cs(t+1,3)-.5]),Rr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Er=`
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
}`;function Es(e){let t=new ot.ShaderMaterial({vertexShader:Rr,fragmentShader:Er,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new ot.Vector3},uHub:{value:Array.from({length:5},()=>new ot.Vector2)},uTurn:{value:Array.from({length:5},()=>new ot.Vector4)},uFull:{value:new ot.Vector2(1,1)},uSmall:{value:new ot.Vector2(1,1)},uShift:{value:new ot.Vector2},uTake:{value:new ot.Vector4(.2,1,0,1.25)},uUnproject:{value:new ot.Matrix4},uPastVP:{value:new ot.Matrix4},uEye:{value:new ot.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new ot.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,s=[],a=0,c=0,r=0,i=new ot.Matrix4,n=new ot.Matrix4,h=[];function l(d){let{x:f,y}=o.uFull.value;d.forEach((m,g)=>{if(g>=o.uHub.value.length)return;let x=m.rotation.z,b=Math.atan2(Math.sin((h[g]??x)-x),Math.cos((h[g]??x)-x));h[g]=x;let A=n.multiplyMatrices(i,m.parent.matrixWorld).elements,S=(P,V)=>{let U=A[3]*P+A[7]*V+A[15];return[((A[0]*P+A[4]*V+A[12])/U*.5+.5)*f,((A[1]*P+A[5]*V+A[13])/U*.5+.5)*y]},v=S(0,0),p=S(1,0),z=S(0,1),k=p[0]-v[0],M=z[0]-v[0],w=p[1]-v[1],C=z[1]-v[1],_=k*C-M*w||1e-9,O=Math.cos(b)-1,B=Math.sin(b),E=C/_,L=-M/_,I=-w/_,T=k/_,R=O*E-B*I,N=O*L-B*T,D=B*E+O*I,F=B*L+O*T;o.uHub.value[g].set(v[0],v[1]),o.uTurn.value[g].set(k*R+M*D,k*N+M*F,w*R+C*D,w*N+C*F)})}return{material:t,uniforms:o,setSize(d,f){this.release();let y={type:ot.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:ot.LinearFilter,magFilter:ot.LinearFilter,generateMipmaps:!1};s=[new ot.WebGLRenderTarget(d,f,y),new ot.WebGLRenderTarget(d,f,y)],o.uFull.value.set(d,f)},restart(d=0){c=Math.min(c,d)},shift(d,f,y){let m=Cr[r%Rs];r++,o.uShift.value.set(m[0],m[1]),o.uSmall.value.set(f,y);let g=d.projectionMatrix.elements;return g[8]-=2*m[0]/f,g[9]-=2*m[1]/y,o.uShift.value},gather(d,f,y,m,g,x=null){return o.tNow.value=d,o.tDepth.value=x,o.uSky.value=x?1:0,o.uRange.value.set(y.near,y.far),o.tPast.value=s[a].texture,o.uTake.value.y=1/(c+1)>.06?1/(c+1):0,o.uTake.value.z=m&&c>0?1:0,i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),l(g),o.tBefore.value=f,o.uShiftBefore.value.z=m||c===0||!f?0:1,o.uUnproject.value.copy(i).invert(),o.uEye.value.setFromMatrixPosition(y.matrixWorld),e(t,s[1-a]),o.uPastVP.value.copy(i),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,c++,s[a].texture},release(){for(let d of s)d.dispose();s=[],c=0},dispose(){this.release(),t.dispose()}}}var Dr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ar=`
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
}`,Lr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,Fr=`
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
}`,Pr=`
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
}`;function Ds(e,t,o={}){let s=new Je.Mesh(new Je.PlaneGeometry(2,2),null);s.frustumCulled=!1;let a=new Je.Scene;a.add(s);let c=new Je.OrthographicCamera(-1,1,1,-1,0,1),r=(T,R)=>new Je.ShaderMaterial({vertexShader:Dr,fragmentShader:T,uniforms:R,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r(Ar,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),n=r(Lr,{tSrc:{value:null},uTexel:{value:new Je.Vector2}}),h=r(Fr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Je.Vector2}}),l=r(Pr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uRedLimit:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Je.Vector2(1,1)}}),d=null,f=null,y=null,m=[],g=[],x={w:0,h:0,msaa:-1,scale:1},b=null,A={w:0,h:0},S=null,v=5,p={value:.6};function z(T,R,N,D=null){if(y=null,x.w===T&&x.h===R&&x.msaa===N&&x.scale===D)return;x={w:T,h:R,msaa:N,scale:D},L(),A={w:Math.max(2,Math.round(T*(D??1))),h:Math.max(2,Math.round(R*(D??1)))},D!==null&&(S=Es(M),S.setSize(T,R)),d=new Je.WebGLRenderTarget(A.w,A.h,{type:Je.HalfFloatType,samples:N,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&S?new Je.DepthTexture(A.w,A.h):null}),d.texture.minFilter=Je.LinearFilter,d.texture.magFilter=Je.LinearFilter,f=S?d.clone():null,b=null;let F=Math.max(2,Math.floor(T/2)),P=Math.max(2,Math.floor(R/2));for(let V=0;V<v;V++){let U={type:Je.HalfFloatType,depthBuffer:!1,minFilter:Je.LinearFilter,magFilter:Je.LinearFilter};m.push(new Je.WebGLRenderTarget(F,P,U)),V<v-1&&g.push(new Je.WebGLRenderTarget(F,P,U)),F=Math.max(2,Math.floor(F/2)),P=Math.max(2,Math.floor(P/2))}l.uniforms.uResolution.value.set(T,R)}function k(T){if(S){A.w=Math.max(2,Math.round(d.width*T)),A.h=Math.max(2,Math.round(d.height*T));for(let R of[d,f])R.viewport.set(0,0,A.w,A.h),R.scissor.set(0,0,A.w,A.h),R.scissorTest=T<1;b=null}}function M(T,R){s.material=T,e.setRenderTarget(R),e.render(a,c)}function w(T,R,N={}){let D=l.uniforms;D.uExposure.value=t.get("light.exposure"),D.uContrast.value=t.get("light.contrast"),D.uSaturation.value=t.get("light.saturation"),D.uRedLimit.value=o.redLimit?t.get(o.redLimit):1,D.uVignette.value=t.get("light.vignette"),D.uGrain.value=t.get("light.grain"),D.uGrainColor.value=t.get("light.grainColor"),D.uSeed.value=N.grainSeed??0;let F=t.get("light.glare"),P=N.bloom!==!1&&(t.get("light.bloom")>0||F>0);D.uGlare.value=P?F:0,D.uHalo.value=P?1:0,D.uSoft.value=t.get("light.softness")*x.w/2752,D.uSharp.value=S?p.value:0,D.uSmooth.value=t.get("light.smoothing")*x.w/2752,S&&N.restart!==void 0&&S.restart(N.restart),S&&([d,f]=[f,d],S.shift(R,A.w,A.h),N.gathering.value=1),e.setRenderTarget(d),e.clear(),e.render(T,R);let V=d.texture;if(S&&(R.updateProjectionMatrix(),N.gathering.value=0,V=S.gather(d.texture,b,R,N.moved,N.rotors||[],d.depthTexture),b=d.texture),N.hold){C={picture:V,opts:N,bloomOn:P,glare:F},e.setRenderTarget(null);return}E(V,N,P,F,S&&d.depthTexture?1:0,0)}let C=null;function _(T){if(!C)return!1;let R=C;return C=null,E(T||R.picture,R.opts,R.bloomOn,R.glare,T?0:S&&d.depthTexture?1:0,T?1:0,R.picture,R.veil),!0}function O(T,R,N,D){if(N&&R.keepBloom&&y)return y;if(N){i.uniforms.tSrc.value=T,i.uniforms.uThreshold.value=t.get("light.bloomThreshold"),i.uniforms.uBloom.value=t.get("light.bloom"),i.uniforms.uGlare.value=D,M(i,m[0]);for(let P=1;P<v;P++)n.uniforms.tSrc.value=m[P-1].texture,n.uniforms.uTexel.value.set(.5/m[P-1].width,.5/m[P-1].height),M(n,m[P]);let F=m[v-1];for(let P=v-2;P>=0;P--)h.uniforms.tSrc.value=F.texture,h.uniforms.tAdd.value=m[P].texture,h.uniforms.uTexel.value.set(1/F.width,1/F.height),M(h,g[P]),F=g[P];return y=F.texture,y}return y=null,m[0].texture}function B(){return C?(C.veil||(C.veil=O(C.picture,C.opts,C.bloomOn,C.glare)),e.setRenderTarget(null),C.bloomOn?{texture:C.veil,keep:1-C.glare*2.3}:null):null}function E(T,R,N,D,F,P,V=T,U=null){let K=l.uniforms;K.tBloom.value=U||O(V,R,N,D),K.tScene.value=T,K.uSky.value=F,K.uHost.value=P,M(l,R.output??null),e.setRenderTarget(null)}function L(){for(let T of[d,f])T&&(T.depthTexture&&T.depthTexture.dispose(),T.dispose());f=null,S&&S.dispose(),S=null;for(let T of m)T.dispose();for(let T of g)T.dispose();m=[],g=[]}return{sharp:p,passes:()=>[{root:a,camera:c,mesh:s,materials:[i,n,h,l,...S?[S.material]:[]]}],setSize:z,setShare:k,render:w,finish:_,veil:B,get held(){return C},dispose:L,get temporal(){return S},get small(){return A},get sceneTarget(){return d},get bloomTexture(){return y}}}function As(e){let{THREE:t,scene:o,renderer:s,LAYERS:a}=e,c=new t.PerspectiveCamera;a&&c.layers.enable(a.MAIN_ONLY);let r=new t.Vector3,i={calls:0,triangles:0},n=new Map;function h(m,g){if(m.isInstancedMesh||m.geometry.isInstancedBufferGeometry||m.name==="sky"||m.name==="still parts")return!1;let x=n.get(m.geometry);return x===void 0&&(m.geometry.boundingBox||m.geometry.computeBoundingBox(),x=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).max.y,n.set(m.geometry,x)),Math.max(x,0)*(e.uniforms.uGroundScale?.value??1)+.2<g}let l=[],d=new t.Vector3;function f(){for(let m of[-1,1]){let g=Math.tan(c.fov*Math.PI/360);if(d.set(m*g*c.aspect,-g,-1).transformDirection(c.matrixWorld).y<0)return}o.traverseVisible(m=>{m.isMesh&&m.geometry.attributes.position&&h(m,c.position.y)&&l.push(m)});for(let m of l)m.visible=!1}function y(m,g,x){c.position.setFromMatrixPosition(m.matrixWorld),c.up.set(0,1,0),c.lookAt(r.fromArray(x.at)),c.fov=x.fov,c.aspect=x.aspect,c.near=Math.max(m.near,x.near||0),c.far=m.far,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let{calls:b,triangles:A}=s.info.render,S=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,e.culler&&e.culler.run(c),f();try{s.setRenderTarget(g),s.clear(),s.render(o,c)}finally{for(let v of l.splice(0))v.visible=!0;e.culler&&e.culler.run(m),s.shadowMap.autoUpdate=S}return i.calls=s.info.render.calls-b,i.triangles=s.info.render.triangles-A,i}return{draw:y}}var Sa=[.4,.52,1.75],_r=8,Ls=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function Ta(e,t,o,s){let a=Sa.length,c=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let n=0;n<e;n++){t(n,r);let h=a;r[2]>=_r&&r[1]-r[0]<Math.PI&&(r[0]>0?h=a+Sa.filter(l=>r[0]>=l).length:r[1]<0&&(h=a-Sa.filter(l=>-r[1]>=l).length)),c[h].push(n)}for(let n of[-1,1])for(let h=a;h>=1;h--){let l=a+n*h;if(c[l].length&&c[l].length*o<s){for(let d of c[l])c[l-n].push(d);c[l]=[]}}let i=[a];for(let n=1;n<=a;n++)i.push(a-n,a+n);return i.filter(n=>c[n].length).map(n=>Uint32Array.from(c[n]).sort())}var Jo=(e,t,o)=>[Ls(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function za(e,t,o,s){let a=0,c=0;if(t((b,A)=>{let S=Math.hypot(b-e.x,A-e.z)||1;a+=(b-e.x)/S,c+=(A-e.z)/S}),Math.hypot(a,c)<1e-6)return null;let r=Math.atan2(a,c),i=1/0,n=-1/0,h=1/0,l=0,d=!1;if(t((b,A,S=0)=>{let v=Math.hypot(b-e.x,A-e.z);if(v<=S*1.05+.5){d=!0;return}let p=Ls(Math.atan2(b-e.x,A-e.z)-r),z=Math.asin(S/v);i=Math.min(i,p-z),n=Math.max(n,p+z),h=Math.min(h,v-S),l=Math.max(l,v+S)}),d||!(n-i<2))return null;let f=(n-i)/2,y=r+(i+n)/2,m=l/Math.cos(f),g=new Float32Array(24),x=0;for(let[b,A]of[[h,y-f],[h,y+f],[m,y-f],[m,y+f]])for(let S of[o,s])g[x++]=e.x+Math.sin(A)*b,g[x++]=S,g[x++]=e.z+Math.cos(A)*b;return g}function Fs(e){let t=[],o=[],s=new e.Matrix4,a=new Float32Array(20),c=(r,i)=>{r.frustumCulled=!1;let n={mesh:r,block:i,inside:!0};return t.push(n),n};return{pieces:t,add:c,addSet(r,i){r.frustumCulled=!1;let n=i.map(h=>c(h.mesh,h.block));return o.push({whole:r,members:n}),n},drop(r){for(let i=t.length-1;i>=0;i--)r.has(t[i].mesh)&&t.splice(i,1);for(let i=o.length-1;i>=0;i--)r.has(o[i].whole)&&o.splice(i,1)},run(r){r.updateMatrixWorld();let i=s.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let n=0;n<4;n++){let h=i[n*4],l=i[n*4+1],d=i[n*4+2],f=i[n*4+3];a[n]=f+h,a[4+n]=f-h,a[8+n]=f+l,a[12+n]=f-l,a[16+n]=f+d}for(let n of t){let h=n.block,l=!0;if(h)for(let d=0;d<20&&l;d+=4){let f=!1;for(let y=0;y<24&&!f;y+=3)f=a[d]*h[y]+a[d+1]*h[y+1]+a[d+2]*h[y+2]+a[d+3]>0;l=f}n.inside=l,n.mesh.visible=l&&n.mesh.userData.on!==!1}for(let{whole:n,members:h}of o){let l=h.every(d=>d.inside||d.mesh.userData.on===!1);if(n.visible=l&&n.userData.on!==!1,l)for(let d of h)d.mesh.visible=!1}}}}function Co(e,t){let o=new e.BufferGeometry;for(let s in t.attributes)o.setAttribute(s,t.attributes[s]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Ps(e,t,o,s,{grow:a=r=>r,reach:c=0}={}){let r=t.attributes.position,i=t.index?t.index.array:null,n=(i?i.length:r.count)/3,h=f=>i?i[f]:f;return Ta(n,(f,y)=>{y[0]=1/0,y[1]=-1/0,y[2]=1/0;for(let m=0;m<3;m++){let g=h(f*3+m),[x,b]=Jo(o,r.getX(g),r.getZ(g));y[0]=Math.min(y[0],x-c/Math.max(b,1)),y[1]=Math.max(y[1],x+c/Math.max(b,1)),y[2]=Math.min(y[2],b-c)}},1,s).map(f=>{let y=new e.BufferGeometry;for(let v in t.attributes)y.setAttribute(v,t.attributes[v]);let m=new Uint32Array(f.length*3);for(let v=0;v<f.length;v++)for(let p=0;p<3;p++)m[v*3+p]=h(f[v]*3+p);y.setIndex(new e.BufferAttribute(m,1));let g=1/0,x=-1/0,b=new e.Box3,A=new e.Vector3;for(let v=0;v<m.length;v++)b.expandByPoint(A.fromBufferAttribute(r,m[v])),g=Math.min(g,A.y,a(A.y)),x=Math.max(x,A.y,a(A.y));y.boundingSphere=b.getBoundingSphere(new e.Sphere);let S=za(o,v=>{for(let p=0;p<m.length;p++)v(r.getX(m[p]),r.getZ(m[p]),c)},g-c,x+c);return{geometry:y,block:S}})}function _s(e,t,o){let s=t.attributes.position,a=t.index?t.index.array:null,c=(a?a.length:s.count)/3,r=n=>a?a[n]:n,i=[[],[]];for(let n=0;n<c;n++){let h=r(n*3),l=r(n*3+1),d=r(n*3+2),f=o(s.getX(h),s.getY(h),s.getZ(h),s.getX(l),s.getY(l),s.getZ(l),s.getX(d),s.getY(d),s.getZ(d));i[f?0:1].push(h,l,d)}return i.map(n=>{if(!n.length)return null;let h=new e.BufferGeometry;for(let l in t.attributes)h.setAttribute(l,t.attributes[l]);return h.setIndex(new e.BufferAttribute(Uint32Array.from(n),1)),h})}function Bs(e){return e-Math.floor(e)}function ea(e,t){let o=e*(t+33.33)+t*(e+33.33)+e*(e+33.33),s=e+o;return Bs((s+(t+o))*s)}var ta=e=>Bs(e*.1031);function Gs(){let e=NaN,t=NaN,o=0,s=0,a=0,c=0;return(r,i)=>{let n=Math.floor(r),h=Math.floor(i);if(n!==e||h!==t){let m=ta(n),g=ta(n+1),x=ta(h),b=ta(h+1);o=ea(m,x),s=ea(g,x),a=ea(m,b),c=ea(g,b),e=n,t=h}let l=r-n,d=i-h,f=l*l*(3-2*l),y=d*d*(3-2*d);return o+(s-o)*f+(a-o)*y+(o-s-a+c)*f*y}}var Hs=Gs(),[Br,Gr,Hr,Ir,Nr,Vr,Wr,Or,qr,Ur,Kr,jr,$r,Yr,Xr,Zr,Qr,Jr,ei,ti,oi,ai,si,ni]=Array.from({length:24},Gs);function Ne(e,t,o){let s=Math.min(1,Math.max(0,(o-e)/(t-e)));return s*s*(3-2*s)}var oa=9e3,St=(()=>{let e=At.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-oa],e[e.length-1]=[-oa,e[e.length-1][1]],e.push([-oa,-oa]),Float64Array.from(e.flatMap(([t,o],s)=>{let[a,c]=e[(s||e.length)-1];return[a,c,t,o,t-a,o-c]}))})(),Ro=Array.from({length:St.length/6},(e,t)=>t*6);function Is(e,t,o){let s=St[e+4],a=St[e+5],c=t-St[e],r=o-St[e+1],i=Math.min(1,Math.max(0,(c*s+r*a)/(s*s+a*a))),n=c-s*i,h=r-a*i;return n*n+h*h}var po=8,Wt=128,Ca=new Array(Wt*Wt).fill(null);function ri(e,t){let o=(e-Wt/2+.5)*po,s=(t-Wt/2+.5)*po,a=po*Math.SQRT1_2+.01,c=Ro.map(n=>Math.sqrt(Is(n,o,s))),r=Math.min(...c)+2*a,i=po/2+.01;return{near:Ro.filter((n,h)=>c[h]<=r),cross:Ro.filter(n=>Math.min(St[n+1],St[n+3])<=s+i&&Math.max(St[n+1],St[n+3])>=s-i)}}function Ns(e,t){var h;let o=Math.floor(e/po)+Wt/2,s=Math.floor(t/po)+Wt/2,a=Ro,c=Ro;if(o>=0&&o<Wt&&s>=0&&s<Wt){let l=Ca[h=s*Wt+o]||(Ca[h]=ri(o,s));a=l.near,c=l.cross}let r=1/0;for(let l=0;l<a.length;l++)r=Math.min(r,Is(a[l],e,t));let i=!1;for(let l=0;l<c.length;l++){let d=c[l],f=St[d+1],y=St[d+3];f>t!=y>t&&e<St[d+4]*(t-f)/(y-f)+St[d]&&(i=!i)}let n=Math.sqrt(r);return i?n:-n}function Eo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let s=-e;return-(.3*Ne(0,1.2,s)+(-Vt.waterBed-.3)*Ne(2.5,7.5,s))}function ii(e,t){return(Vr(e*.2+51,t*.2+23)-.5)*4.6+(Wr(e*.75+9,t*.75+64)-.5)*1.5+(Or(e*2.6+19,t*2.6+37)-.5)*.45}function Ea(e,t){return Vs(e,t,aa(e,t))}function Vs(e,t,o){let s=Ns(e,t)+o*.4;return Math.abs(s)>12?s:s+ii(e,t)*(1-Ne(6,12,Math.abs(s)))}function aa(e,t){let o=Ne(-9,-6,e)*(1-Ne(0,2,e));return(o>0?o*((qr(t*.075+2.6,13.4)-.5)*3.2+(Ur(t*.21+40.2,5.1)-.5)*1.4):0)+(Kr(e*.11+3.1,t*.11+7.7)-.5)*1.6+(jr(e*.42+31,t*.42+17)-.5)*.5}var mo={z:NaN,near:0,far:0};function li(e){if(e===mo.z)return mo;mo.z=e;let t=At.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let s=Ne(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=c=>t[o-1][c]+(t[o][c]-t[o-1][c])*s;return mo.near=a(1)+(Br(e*.17+4,21)-.5)*.5+(Gr(e*.6,27)-.5)*.4+(Hr(e*1.7,29)-.5)*.25,mo.far=a(2)+(Ir(e*.13+9,35)-.5)*.7+(Nr(e*.5,39)-.5)*.4,mo}function ci(e,t){return $r(e*.42+3,t*.27)*.75+Yr(e*.95+11,t*.6+8)*.25}function ui(e,t,o,s){let a=At.dike,c=a.xWater+s*.35;if(e<=c)return Eo(e-c,Vt.dikeTop);if(e>=o)return Eo(o-e,Vt.dikeTop);let r=c+2.1+(Xr(t*.11+17,44)-.5)*.9,i=Vt.dikeTop,n;e<r?n=i*Ne(c-.3,r,e)-.06*(1-Ne(c,c+.5,e)):e<=a.xCrestR?n=i:n=Math.max(i*(1-Ne(a.xCrestR,Math.min(o,7.2),e)),.06*(1-Ne(o-.5,o,e))),e>2.4&&e<5.2&&(n+=Ne(2.4,3.3,e)*(1-Ne(3.7,5.2,e))*(.05+.17*Zr(e*.5+3,t*.19+61))),e>o-1.6&&(n+=.12*Ne(.45,.8,Qr(e*1.1+31,t*.45+77))*Ne(o-1.6,o-.9,e)*(1-Ne(o-.6,o,e)));let h=(a.xCrestL+a.xCrestR)/2,l=(a.xCrestR-a.xCrestL)/2;n+=.14*Math.max(0,1-((e-h)/l)**2)*Ne(.8,1,n/i),n-=.18*(1-Ne(-1.5,.5,e))*Ne(.35,.8,n);let d=Ws(t),f=Math.abs(e-d.center)-d.half,y=(ci(e,t)-.5)*.32*(1-.6*Ne(3.5,5,e)),m=.05*Ne(0,.2,f)*(1-Ne(.35,.8,f));return n+=Ne(.2,.7,n)*(Ne(.2,1.1,f)*(y-.04)-m)-.03*sa(e,t),n}function Ws(e){return{center:At.path.xCenter-.18*Ne(24,42,-e)-.14*Ne(42,60,-e)-.25*Ne(75,145,-e),half:At.path.width*(.5-.09*Ne(24,40,-e))}}function Ra(e,t,o){return 1-Ne(.35*o,o,Math.abs(-e-t))}function sa(e,t){let o=Ws(t),s=e-o.center,a=(Jr(e*.4+3,t*.21)-.5)*.16+(ei(e*1.9+7,t*.4)-.5)*.18+(ti(e*3.7+2,t*.8+31)-.5)*.16,c=1-Ne(o.half+a-.05,o.half+a+.05,Math.abs(s)),r=Math.max(.5*Ra(t,16.5,2.6),.6*Ra(t,26,3),Ra(t,35,4)),i=Ne(38,46,-t)*Ne(.3,.55,oi(t*.3+12,71))*.6,n=Math.max(r,i),h=1-Ne(.08,.26,Math.abs(s-.1)+a);return c*(1-h*n)*(1-Ne(140,165,-t))}function na(e,t){let o=aa(e,t),s=Vs(e,t,o),a=Eo(s,Vt.leftBank);s>0&&s<3.5&&(a+=.36*Ne(.35,.85,ai(e*.7+81,t*.7+12))*Ne(0,.45,s)*(1-Ne(1.2,3.5,s))),a=Math.max(a,Eo(Math.min(t-At.basinSouthShoreZ,At.dike.xWater-e)+o*.6,Vt.leftBank));let{near:c,far:r}=li(t),i=e-r,n=Eo(i,Vt.field,1.1+4.9*Ne(98,116,-t));i>0&&i<6&&(n+=(.03+.13*si(t*.21+15,57))*Ne(0,.7,i)*(1-Ne(1.2,6,i))*Ne(-112,-96,t)),a=Math.max(a,n);let h=ui(e,t,c,o),l=h>a;return a=Math.max(a,h),a>.15&&!l&&(a+=(ni(e*.06+5,t*.06+9)-.5)*.12*Ne(.15,.4,a)),a}function Da(e,t){if(na(e,t)<=0)return"water";let s=At.dike;return e>s.xWater-1&&e<s.xDitch+1?sa(e,t)>.5&&e>s.xCrestL&&e<s.xCrestR?"path":"dike":e>=At.ditchRight.xFar-1?"field":Ea(e,t)>0?"millLand":"southShore"}function Os(e,t){return e>22||Ns(e,t)>9.5}var ra=3,ia={side:2.2,up:.5},hi=.05;function qs(e){let[t,o,s]=e.CONFIG.CAMERA.position,a=[o-ia.up,o,o+ia.up],c=new Map,r=[[0,0]];for(let h=0;h<8;h++)r.push([Math.cos(h*Math.PI/4)*ra,Math.sin(h*Math.PI/4)*ra],[Math.cos(h*Math.PI/4)*ra*.5,Math.sin(h*Math.PI/4)*ra*.5]);let i=(h,l)=>{let d=Math.round(h),f=Math.round(l),y=(d+32768)*65536+(f+32768),m=c.get(y);return m===void 0&&(m=!Os(d,f)&&r.some(([g,x])=>e.groundHeight(d+g,f+x)<hi),c.set(y,m)),m},n={lean:!0,point(h,l,d){let f=Math.max(l,0);for(let y of a){let m=y/(y+f);if(i(t+(h-t)*m,s+(d-s)*m))return!0}return!1},update(h,l){let d=h.position;return n.lean=l&&Math.hypot(d.x-t,d.z-s)<=ia.side&&Math.abs(d.y-o)<=ia.up,n.lean}};return n}var gt=Qt(Nt()),di=1.5,fi=2800,Us=6,Do=6,Aa=3;function Ks(e){let{scene:t,renderer:o,LAYERS:s}=e,a=null,c=null,r={w:0,h:0},i=0,n=0,h=!1,l=-1,d=new gt.PerspectiveCamera,f={tColor:{value:null},tDepth:{value:null},uFine:{value:new gt.Vector3},uShift:{value:null},uSmall:{value:null}},y=new gt.ShaderMaterial({name:"still parts",uniforms:f,vertexShader:`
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
}`,toneMapped:!1}),m=new gt.Mesh(new gt.PlaneGeometry(2,2),y);m.name="still parts",m.frustumCulled=!1,m.renderOrder=10,m.layers.set(s.MAIN_ONLY),m.visible=!1,t.add(m),o.domElement.addEventListener("webglcontextrestored",()=>i=0);function g(){a=[],e.modules.terrain?.group?.traverse(z=>z.isMesh&&a.push(z));let p=new Set;for(let z of e.modules.windmills?.rotors||[])z.traverse(k=>p.add(k));e.modules.windmills?.group?.traverse(z=>z.isMesh&&!p.has(z)&&!z.material.transparent&&a.push(z));for(let z of[e.sunLight,e.fillLight])z.layers.enable(Aa)}let x=new gt.Vector3;function b(p){let z=0;p.getWorldDirection(x),x.y=0,x.normalize().multiplyScalar(5e3).add(p.position),x.y=0,z=x.project(p).y*.5+.6;for(let k of e.CONFIG.MILLS)x.set(k.x,k.ground*1.8+k.hub+7,k.z),x.clone().applyMatrix4(p.matrixWorldInverse).z<0&&(z=Math.max(z,x.project(p).y*.5+.5));return Math.min(1,Math.max(.05,z))}function A(p){let z=Math.min(di,fi/e.size.width),k=Math.round(e.size.width*z),M=Math.round(e.size.height*z),w=Math.min(M,Math.ceil(b(p)*M/32)*32);if(!c||c.width!==k||c.height!==w||r.h!==M){S();let C=new gt.DepthTexture(k,w);c=new gt.WebGLRenderTarget(k,w,{type:gt.HalfFloatType,depthTexture:C,minFilter:gt.NearestFilter,magFilter:gt.NearestFilter,generateMipmaps:!1}),c.scissorTest=!0,r={w:k,h:M},f.tColor.value=c.texture,f.tDepth.value=C,f.uFine.value.set(k,M,w)}}function S(){c&&(c.depthTexture.dispose(),c.dispose()),c=null,h=!1}function v(p,z){d.copy(p,!1),d.layers.set(Aa),d.setViewOffset(r.w,r.h,0,r.h-c.height,c.width,c.height),d.updateMatrixWorld(!0);let k=Math.floor(c.width*z/Do),M=Math.floor(c.width*(z+1)/Do);c.scissor.set(k,0,M-k,c.height);for(let C of a)C.layers.enable(Aa);let w=o.autoClear;o.autoClear=!1,o.setRenderTarget(c),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,d),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=w}return{before(p,z,k){if(!z||!e.quality.still||e.isShot)return c&&S(),i=0,null;if(a||g(),i=k?i+1:0,i<Us)return h=!1,n=0,null;if(i===Us&&A(p),n>=Do&&l!==e.envEpoch&&(n=0),n<Do&&(n===0&&(l=e.envEpoch),v(p,n++),n===Do&&(h=!0)),!h)return null;f.uShift.value=z.uniforms.uShift.value,f.uSmall.value=z.uniforms.uSmall.value;let M=a.filter(w=>w.visible);for(let w of M)w.visible=!1;return m.visible=!0,()=>{for(let w of M)w.visible=!0;m.visible=!1}},get active(){return h},get target(){return c}}}var js=`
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
`;var mi=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,pi=`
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
}`;function $s(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:mi,fragmentShader:pi,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});c.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new t.Mesh(r,c);return i.name="flock mirror",i.frustumCulled=!1,i.renderOrder=2e3,i.layers.set(a.REFLECTION_ONLY),i.visible=!1,o.add(i),{get active(){return i.visible},setTexture(n){c.uniforms.tFlock.value=n||null,i.visible=!!n},update(n){i.visible&&(c.uniforms.uMainVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),c.uniforms.uExposure.value=s.get("light.exposure"))},dispose(){o.remove(i),r.dispose(),c.dispose()}}}var Pa={};so(Pa,{create:()=>zi});function gi(e,t){let o=new Float32Array(e*e*e*3);for(let s=0;s<e*e*e;s++){let a=t()*2-1,c=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[s*3]=r*Math.cos(c),o[s*3+1]=r*Math.sin(c),o[s*3+2]=a}return o}function La(e,t,o,s,a){let c=gi(o,a),r=o/t,i=new Float32Array(t),n=new Int32Array(t),h=new Float32Array(t);for(let d=0;d<t;d++){let f=(d+.5)*r,y=Math.floor(f),m=f-y;n[d]=y%o,h[d]=m,i[d]=m*m*m*(m*(m*6-15)+10)}let l=0;for(let d=0;d<t;d++){let f=n[d],y=(f+1)%o,m=h[d],g=i[d];for(let x=0;x<t;x++){let b=n[x],A=(b+1)%o,S=h[x],v=i[x],p=(f*o+b)*o,z=(f*o+A)*o,k=(y*o+b)*o,M=(y*o+A)*o;for(let w=0;w<t;w++,l++){let C=n[w],_=(C+1)%o,O=h[w],B=i[w],E;E=(p+C)*3;let L=c[E]*O+c[E+1]*S+c[E+2]*m;E=(p+_)*3;let I=c[E]*(O-1)+c[E+1]*S+c[E+2]*m;E=(z+C)*3;let T=c[E]*O+c[E+1]*(S-1)+c[E+2]*m;E=(z+_)*3;let R=c[E]*(O-1)+c[E+1]*(S-1)+c[E+2]*m;E=(k+C)*3;let N=c[E]*O+c[E+1]*S+c[E+2]*(m-1);E=(k+_)*3;let D=c[E]*(O-1)+c[E+1]*S+c[E+2]*(m-1);E=(M+C)*3;let F=c[E]*O+c[E+1]*(S-1)+c[E+2]*(m-1);E=(M+_)*3;let P=c[E]*(O-1)+c[E+1]*(S-1)+c[E+2]*(m-1),V=L+(I-L)*B,U=T+(R-T)*B,K=N+(D-N)*B,X=F+(P-F)*B,ne=V+(U-V)*v,ie=K+(X-K)*v;e[l]+=(ne+(ie-ne)*g)*s*1.55}}}}var vi=e=>e<0?0:e>1?1:e;function wi(e,t,o){let s=o.length,a=0,c=0;for(let n=0;n<s;n++)a+=o[n],c+=o[n]*o[n];let r=a/s,i=.15/Math.sqrt(c/s-r*r);for(let n=0;n<s;n++)e[n*4+t]=Math.round(vi(.5+(o[n]-r)*i)*255)}function Ys(e,t=64){let o=t*t*t,s=new Uint8Array(o*4),a=new Float32Array(o),c=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[i,n,h]=c[r];La(a,t,i,.5,e),La(a,t,n,.3,e),La(a,t,h,.2,e),wi(s,r,a)}return{data:s,size:t}}var Fa=`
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
`;var Xs=8,yi=32,xi=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Zs=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Js=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,bi=`
#include <kd_shared_pars>
${Fa}
${Js}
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
}`,ki=`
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
}`,Mi=`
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
}`,Si=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Mi}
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
}`,Ti=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Fa:""}
${Js}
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
}`;function Qs(e,t){let o=1,s=0;for(;e>0;)o/=t,s+=o*(e%t),e=Math.floor(e/t);return s}async function zi(e){let{THREE:t,scene:o,renderer:s,uniforms:a,params:c}=e,r=e.options.clouds!=="0",i={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},n=5,h=()=>{e.envDirty=!0},l=G=>c.define({tab:"Sky",group:"Clouds",...G});l({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:G=>(i.uCloudA.value.z=(G-.5)*2,h())}),l({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:G=>(i.uCloudA.value.w=n*G,h())}),l({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:G=>(i.uCloudB.value.x=1/G,h())}),l({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:G=>i.uCloudB.value.y=G}),l({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:G=>(i.uCloudB.value.z=G,h())}),l({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:G=>(i.uCloudA.value.x=G/1e3,h())}),l({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:G=>(i.uCloudA.value.y=G/1e3,h())}),l({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:G=>(i.uCloudG.value.x=1+5*G,i.uCloudG.value.y=1+Math.min(1,G/.15),h())}),l({id:"clouds.wispy",label:"Wispiness (0 = banks of cloud, 1 = long thin streaks)",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudG.value.z=G,h())}),l({id:"clouds.farClear",label:"Fewer clouds toward the horizon",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudG.value.w=G,h())}),l({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:G=>(i.uCloudC.value.w=G,h())}),l({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),l({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),l({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let d=G=>c.define({tab:"Quality",order:20,group:"Clouds",...G});d({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:G=>e.leveling()||(e.quality.cloudSteps=G)}),d({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:G=>e.leveling()||(e.quality.cloudScale=G,E())});let f={2:"a quarter",4:"a sixteenth"};d({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:f[e.quality.cloudCell]||f[2],options:Object.values(f),onChange:G=>e.leveling()||(e.quality.cloudCell=G===f[4]?4:2)}),d({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:G=>e.leveling()||(e.quality.cloudEvery=G)}),l({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:G=>(i.uCloudE.value.x=G,h())}),l({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:G=>(i.uCloudD.value.w=G,h())}),l({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudE.value.y=G,h())}),l({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:G=>(i.uCloudE.value.z=G,h())}),l({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:G=>(i.uCloudE.value.w=G,h())}),c.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:G=>(i.uCloudB.value.w=G,h())});let y=null;if(r){let G=Ys(e.rng("cloud-noise"),64);y=new t.Data3DTexture(G.data,G.size,G.size,G.size),y.format=t.RGBAFormat,y.type=t.UnsignedByteType,y.minFilter=y.magFilter=t.LinearFilter,y.wrapS=y.wrapT=y.wrapR=t.RepeatWrapping,y.unpackAlignment=1,y.needsUpdate=!0,i.tCloudNoise.value=y}let m=new t.PlaneGeometry(2,2),g=new t.Mesh(m,null);g.frustumCulled=!1;let x=new t.Scene;x.add(g);let b=new t.OrthographicCamera(-1,1,1,-1,0,1),A=(G,J)=>new t.ShaderMaterial({vertexShader:xi,fragmentShader:G,uniforms:J,depthTest:!1,depthWrite:!1}),S={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},v=null,p=null;r&&(v=A(bi,{...a,...i,...S,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),p=A(ki,{...S,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let z={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},k=0,M=0,w=null,C=null,_=[null,null],O=0,B=!1;function E(){let G=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),J=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(G===k&&J===M)){k=G,M=J;for(let xe of[w,C,_[0],_[1]])xe&&xe.dispose();w=null,C=null,_=[new t.WebGLRenderTarget(G,J,z),new t.WebGLRenderTarget(G,J,z)];for(let xe of _)xe.texture.wrapS=xe.texture.wrapT=t.ClampToEdgeWrapping;B=!1,S.uBufRes.value.set(G,J),L.uniforms.uCloudTex.value.set(G,J,0)}}let L=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:Zs,fragmentShader:Si,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),I=new t.Mesh(m,L);I.frustumCulled=!1,I.renderOrder=1e3,I.name="sky",o.add(I);let T=new t.ShaderMaterial({uniforms:{...a,...i},vertexShader:Zs,fragmentShader:Ti(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),R=new t.Scene,N=new t.Mesh(m,T);N.frustumCulled=!1,R.add(N);let D=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),F=new t.CubeCamera(.1,10,D),P=new t.PMREMGenerator(s),V=null,U=new t.CubeTexture;U.isPMREMTexture=!0,U.mipmaps=[256,128,64,32,16,8].map(G=>({width:G,height:G})),o.environment=U;let K=-10,X=null;function ne(){let G=e.pass;e.pass="environment",F.update(s,R),e.pass=G,V=P.fromCubemap(D.texture,V),o.environment=V.texture,e.envDirty=!1,e.envEpoch++,X=a.uTime.value}let ie=Math.PI/180,oe=new t.Matrix4,Se=new t.Matrix4,_e=new t.Matrix4,ge=new t.Matrix4,Ce=new t.Vector3,Ee=-1,He=null,Ke=0,Ae=0,Ve=0,be={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let G=0;G<16;G++){let[J,xe]=be[2][G%4],[Be,tt]=be[2][G>>2];be[4].push([2*J+Be,2*xe+tt])}function ce(G){let J=a.uWindDir.value,xe=a.uWindSpeed.value/3*G/1e3,Be=c.get("clouds.drift")*xe,tt=c.get("clouds.lowDrift")*xe;i.uCloudC.value.x=J.x*Be,i.uCloudC.value.y=J.y*Be,i.uCloudF.value.x=J.x*tt,i.uCloudF.value.y=J.y*tt,i.uCloudC.value.z=G*.001*c.get("clouds.evolve");let je=a.uSunDir.value,ct=Math.hypot(je.x,je.z)||1;i.uCloudD.value.x=je.x/ct,i.uCloudD.value.y=je.z/ct,i.uCloudD.value.z=1/70*(.35+.65*Math.min(1,a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function Re(G){let J=G.matrixWorld.elements;S.uCamBasis.value.set(J[0],J[4],J[8],J[1],J[5],J[9],J[2],J[6],J[10]);let xe=G.projectionMatrix.elements;S.uProjInv.value.set(1/xe[0],1/xe[5],xe[8],xe[9]),v.uniforms.uCamPosKm.value.setFromMatrixPosition(G.matrixWorld).multiplyScalar(.001)}function Ue(G,J){g.material=G,s.setRenderTarget(J),s.render(x,b)}function et(G,J,xe,Be,tt){let je;if(G===1)w||(w=new t.WebGLRenderTarget(k,M,z)),je=w;else{let va=Math.ceil(k/G);C&&C.width!==va&&(C.dispose(),C=null),C||(C=new t.WebGLRenderTarget(va,Math.ceil(M/G),z)),je=C}let ct=G===1?[0,0]:be[G][J%(G*G)],It=Qs(J%64+1,2),wt=Qs(J%64+1,3);v.uniforms.uPixel.value.set(G,ct[0]+It,ct[1]+wt),v.uniforms.uSeq.value=J*.61803398875%1,v.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),Ue(v,je);let We=_[O],rt=_[1-O],at=p.uniforms;at.tMarch.value=je.texture,at.tHistory.value=We.texture,at.uMarchRes.value.set(je.width,je.height),at.uPixel.value.set(G,ct[0],ct[1]),at.uBlend.value.set(xe,Be,tt?1:0),at.uPrevVP.value.copy(Se),Ue(p,rt),O=1-O,B=!0,L.uniforms.tClouds.value=rt.texture,L.uniforms.uCloudTex.value.z=1}function W(){let G=e.camera,J=a.uTime.value;E(),ce(J);let xe=Math.round(e.quality.cloudEvery||1);if(xe>1&&!e.isShot&&B&&e.accumEpoch===Ee&&He!==null&&J!==He&&e.frame%xe!==xe-1)return;Re(G),oe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L.uniforms.uMainVP.value.copy(oe);let Be=e.accumEpoch!==Ee||!B,tt=!_e.equals(G.matrixWorld)||!ge.equals(G.projectionMatrix)||J!==He,je=He===null?0:J-He,ct=c.get("clouds.drift")*(a.uWindSpeed.value/3)*je/1e3;p.uniforms.uTravel.value.set(a.uWindDir.value.x*ct,a.uWindDir.value.y*ct,i.uCloudA.value.x+.72*i.uCloudA.value.y),Ee=e.accumEpoch,He=J,_e.copy(G.matrixWorld),ge.copy(G.projectionMatrix);let It=s.getRenderTarget();if(e.isShot){if(Be||tt){for(let wt=0;wt<Xs;wt++)et(1,wt,1/(wt+1),1,!0);Ke=Xs}}else if(!Be&&!tt)Ke<yi&&(et(1,Ke,1/(Ke+5),1,!0),Ke++);else{(Be||Math.abs(je)>.5)&&(Ae=0);let wt=[1,.5,.34,.25,.12,.06][Ae]??0,We=e.quality.cloudCell===4?4:2,rt=Math.max(We===4?.2:.1,1/(1+Math.floor(Ae/(We*We))));et(We,Ve,rt,B?wt:1,!1),Ve++,Ae++,Ke=0}Se.copy(oe),s.setRenderTarget(It)}e.passes?.push({root:x,camera:b,mesh:g,materials:r?[v,p]:[]},{root:R,camera:F.children[0],mesh:N,materials:[T]},{compile:()=>P.compileCubemapShader()}),E();for(let G of c.list())G.id.startsWith("clouds.")&&G.onChange&&G.onChange(G.value);return{framesToConverge:1,update(){},prerender(){r?W():ce(a.uTime.value);let G=performance.now()/1e3,J=a.uTime.value;if((X===null||(e.isShot?J!==X:Math.abs(J-X)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||G-K>.4)){K=G;let xe=s.getRenderTarget();ne(),s.setRenderTarget(xe)}},resize(){E()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",f[e.quality.cloudCell]||f[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),E()},dispose(){o.remove(I),(o.environment===U||o.environment===V?.texture)&&(o.environment=null),m.dispose(),L.dispose(),T.dispose(),v&&v.dispose(),p&&p.dispose(),y&&y.dispose();for(let G of[w,C,_[0],_[1],V])G&&G.dispose();D.dispose(),P.dispose()}}}var Ha={};so(Ha,{create:()=>Ii});function la(e=1024){let t=2**Math.ceil(Math.log2(e*2)),o=new Float64Array(t).fill(-1),s=new Float64Array(t),a=0,c=i=>{let n=i%4294967296,h=Math.imul(n^Math.imul((i-n)/4294967296,2654435761),2246822507);h^=h>>>15;let l=Math.imul(h,3266489909)>>>7&t-1;for(;o[l]!==i&&o[l]!==-1;)l=l+1&t-1;return l};function r(){let i=o,n=s;t*=2,o=new Float64Array(t).fill(-1),s=new Float64Array(t);for(let h=0;h<i.length;h++){if(i[h]===-1)continue;let l=c(i[h]);o[l]=i[h],s[l]=n[h]}}return{get(i){let n=c(i);return o[n]===i?s[n]:void 0},set(i,n){let h=c(i);o[h]!==i&&(o[h]=i,a++),s[h]=n,a*2>t&&r()}}}var Ot=16384,Ci=17,_a=2200,Ba=2700,en=.4;function tn(e){let{THREE:t,CONFIG:o,groundHeight:s}=e,{LAYOUT:a}=o,c=a.dike;function r(B,E){let L=Math.hypot(B,E);if(L>=Ba)return en;let I=s(B,E);if(L<=_a)return I;let T=(L-_a)/(Ba-_a);return I+(en-I)*T*T*(3-2*T)}let i=.125,n=2*Ot/i+1,h=la(1<<17),l=(B,E)=>{let L=E*n+B,I=h.get(L);return I===void 0&&h.set(L,I=r(B*i-Ot,E*i-Ot)),I},d=B=>2*Ot/i/2**B;function f(B,E,L){if(B<3)return!0;let I=d(B),T=I*i,R=E*T-Ot,N=L*T-Ot,D=Math.max(R,0,-(R+T)),F=Math.max(N,0,-(N+T)),P=Math.hypot(D,F);if(P>=Ba)return T>Math.max(512,P*.5);if(T>Math.max(1,P*.2))return!0;let V=N>12;if(T<=Math.max(.25,P*(V?.02:.006)))return!1;if(P<130&&R<3.3&&R+T>-.4&&T>Math.max(.25,P*.03)||R<c.xDitch+1&&R+T>c.xWater-1&&T>Math.max(.5,P*.05))return!0;let U=E*I,K=L*I,X=I/4,ne=l(U,K),ie=l(U+I,K),oe=l(U,K+I),Se=l(U+I,K+I),_e=l(U+I/2,K+I/2),ge=0,Ce=(Re,Ue)=>ge=Math.max(ge,Math.abs(Re-Ue)),Ee=l(U+I/2,K),He=l(U+I/2,K+I),Ke=l(U,K+I/2),Ae=l(U+I,K+I/2);Ce(Ee,(ne+ie)/2),Ce(He,(oe+Se)/2),Ce(Ke,(ne+oe)/2),Ce(Ae,(ie+Se)/2),Ce(l(U+X,K+X),(ne+_e)/2),Ce(l(U+3*X,K+X),(ie+_e)/2),Ce(l(U+X,K+3*X),(oe+_e)/2),Ce(l(U+3*X,K+3*X),(Se+_e)/2);let Ve=Math.max(.012,P*.001),be=Math.max(ne,ie,oe,Se,_e,Ee,He,Ke,Ae);return Math.min(ne,ie,oe,Se,_e,Ee,He,Ke,Ae)<.03&&be>-.03&&(Ve=Math.max(.0015,P*8e-4)),be<-.12&&(Ve=Math.max(.12,Ve*10)),V&&(Ve*=4),ge>Ve}let y=(B,E,L)=>(B*262144+E)*262144+L,m=1,g=0,x=la(1<<17),b=[];(function B(E,L,I){if(E<Ci&&f(E,L,I)){x.set(y(E,L,I),g);for(let T=0;T<4;T++)B(E+1,L*2+(T&1),I*2+(T>>1))}else x.set(y(E,L,I),m),b.push([E,L,I])})(0,0,0);let A=[[-1,0],[1,0],[0,-1],[0,1]],S=b.slice();for(;S.length;){let[B,E,L]=S.pop();if(x.get(y(B,E,L))!==m)continue;let I=2**B;for(let[T,R]of A){let N=E+T,D=L+R;if(N<0||D<0||N>=I||D>=I)continue;let F=0;for(;B-F>=0&&x.get(y(B-F,N>>F,D>>F))===void 0;)F++;if(F<2)continue;let P=B-F,V=N>>F,U=D>>F;x.set(y(P,V,U),g);for(let K=0;K<4;K++){let X=[P+1,V*2+(K&1),U*2+(K>>1)];x.set(y(...X),m),b.push(X),S.push(X)}S.push([B,E,L])}}let v=[],p=[],z=la(1<<17),k=(B,E,L)=>{let I=E*n+B,T=z.get(I);if(T!==void 0)return T;T=v.length/3,z.set(I,T);let R=B*i-Ot,N=E*i-Ot;v.push(R,l(B,E),N);let D=Math.max(.1,L*.35),F=(r(R+D,N)-r(R-D,N))/(2*D),P=(r(R,N+D)-r(R,N-D))/(2*D),V=Math.hypot(F,1,P);return p.push(-F/V,1/V,-P/V),T},M=e.mirrorNeed,w={mirrored:[],main:[],unmirrored:[]};b.sort((B,E)=>E[0]-B[0]);for(let[B,E,L]of b){if(x.get(y(B,E,L))!==m)continue;let I=d(B),T=I*i,R=E*I,N=L*I,D=2**B,F=(oe,Se)=>{let _e=E+oe,ge=L+Se;return _e>=0&&ge>=0&&_e<D&&ge<D&&x.get(y(B,_e,ge))===g},P=[k(R,N,T)];F(-1,0)&&P.push(k(R,N+I/2,T)),P.push(k(R,N+I,T)),F(0,1)&&P.push(k(R+I/2,N+I,T)),P.push(k(R+I,N+I,T)),F(1,0)&&P.push(k(R+I,N+I/2,T)),P.push(k(R+I,N,T)),F(0,-1)&&P.push(k(R+I/2,N,T));let V=k(R+I/2,N+I/2,T),U=-1/0;for(let oe of P)U=Math.max(U,v[oe*3+1]);let K=R*i-Ot;if(U<-.3)continue;let X=U<-.05||K>=c.xCrestL&&K+T<=c.xCrestR,ne=X||T>6||M.point(v[V*3],v[V*3+1]*1+.5,v[V*3+2]);for(let oe=0;oe<P.length&&!ne;oe++)ne=M.point(v[P[oe]*3],v[P[oe]*3+1]+.5,v[P[oe]*3+2]);let ie=w[X?"main":ne?"mirrored":"unmirrored"];for(let oe=0;oe<P.length;oe++)ie.push(V,P[oe],P[(oe+1)%P.length])}let C=new t.Float32BufferAttribute(v,3),_=new t.Float32BufferAttribute(p,3),O=[];for(let B in w){if(!w[B].length)continue;let E=new t.BufferGeometry;E.setAttribute("position",C),E.setAttribute("normal",_),E.setIndex(new t.Uint32BufferAttribute(w[B],1)),O.push({name:B,geometry:E,mainOnly:B!=="mirrored",triangles:w[B].length/3})}return O}var _t={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Ri=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ei=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Di=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Ai=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Ga=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function on(e,{uniforms:t,names:o,fieldsGlsl:s}){let{THREE:a,renderer:c}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let i=new a.OrthographicCamera(-1,1,1,-1,0,1),n=(z,k)=>new a.ShaderMaterial({vertexShader:Ri,fragmentShader:z,uniforms:k,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=[],l=[],d=null,f="",y=(z,k)=>{r.material=z,c.setRenderTarget(k),c.render(r,i)},m=z=>{let k=c.getContext();return c.setRenderTarget(z),k.checkFramebufferStatus(k.FRAMEBUFFER)===k.FRAMEBUFFER_COMPLETE};for(let z of o)t[`tNR_${z}`]={value:null},t[`uMean_${z}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(_t.x,_t.z,1/_t.w,1/_t.d)},t.uFieldEdge={value:new a.Vector2(1.5/_t.cols,1.5/_t.rows)};let g=n(Ei,{tN:{value:null},tR:{value:null}}),x=n(Di,{tA:{value:null}}),b=n(Ai(s),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(_t.cols,_t.rows)}});l.push(g,x,b),e.passes?.push({root:r,camera:i,mesh:r,materials:l});function A(){let z=g;for(let k of o){let M=t[`tNor_${k}`].value,w=t[`tRgh_${k}`].value,{width:C,height:_}=M.image;if(w.image.width!==C||w.image.height!==_)return!1;let O=new a.WebGLRenderTarget(C,_,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:M.anisotropy});if(h.push(O),z.uniforms.tN.value=M,z.uniforms.tR.value=w,y(z,O),!m(O))return!1;t[`tNR_${k}`].value=O.texture}return!0}function S(){let z=c.getContext(),k=x,M=c.extensions.has("EXT_color_buffer_float"),w=new a.WebGLRenderTarget(1,1,{type:M?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});h.push(w);let C=new Float32Array(4);for(let _=0;_<8&&z.getError()!==z.NO_ERROR;_++);for(let _ of o){if(k.uniforms.tA.value=t[`tAlb_${_}`].value,y(k,w),!m(w)||(C.fill(-1),z.readPixels(0,0,1,1,z.RGBA,z.FLOAT,C),z.getError()!==z.NO_ERROR))return!1;for(let O=0;O<3;O++)if(!(C[O]>5e-4&&C[O]<=1.0001))return!1;t[`uMean_${_}`].value.set(Math.max(C[0],.01),Math.max(C[1],.01),Math.max(C[2],.01))}return!0}function v(){return d||(d=new a.WebGLRenderTarget(_t.cols,_t.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),h.push(d)),y(b,d),m(d)?(t.tGroundFields.value=d.texture,f=String(t.uTexScale.value),!0):!1}let p=z=>{let k=c.getRenderTarget(),M=!1;try{M=z()}catch(w){console.warn("ground: a prepared texture could not be made, keeping the plain way",w)}return c.setRenderTarget(k),M};return{get loaded(){return o.every(z=>Ga(t[`tAlb_${z}`].value)&&Ga(t[`tNor_${z}`].value)&&Ga(t[`tRgh_${z}`].value))},make(){for(let k of h)k.dispose();h.length=0,d=null,t.tGroundFields.value=null;let z=p(()=>A()&&S());for(let k of o)if(!z)t[`tNR_${k}`].value=null;else for(let M of["tNor","tRgh"])t[`${M}_${k}`].value.dispose();if(!z)for(let k of h.splice(0))k.dispose();return{packed:z,fields:p(v)}},refresh(){d&&t.tGroundFields.value&&f!==String(t.uTexScale.value)&&p(v)},dispose(){for(let z of h)z.dispose();for(let z of l)z.dispose();r.geometry.dispose()}}}var go={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function an(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:s}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(s.path.xCenter,s.path.width,s.path.width/2-s.path.trackWidth/2)},uDikeX:{value:new t.Vector4(s.dike.xWater,s.dike.xCrestL,s.dike.xCrestR,s.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},c=[];for(let f in go){let y=go[f],m=(g,x)=>{let b=e.loadTexture(`${f}_${g}.webp`,{srgb:x});return c.push(b),{value:b}};a[`tAlb_${f}`]=m("albedo",!0),a[`tNor_${f}`]=m("normal",!1),a[`tRgh_${f}`]=m("rough",!1),a[`uGain_${f}`]={value:new t.Vector4(...y.target,y.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=f=>{Object.assign(f.uniforms,a),e.addSharedUniforms(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${Li}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        ${Fi}`).replace("#include <map_fragment>",Pi).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let i=on(e,{uniforms:a,names:Object.keys(go),fieldsGlsl:sn}),n=null;r.defines={KD_PACKED:1,KD_FIELDS:1};let h=!0,l=()=>{let f={};n?.packed&&h&&(f.KD_PACKED=1),n?.fields&&h&&(f.KD_FIELDS=1),JSON.stringify(f)!==JSON.stringify(r.defines||{})&&(r.defines=f,r.needsUpdate=!0)},d=()=>n=null;return e.renderer.domElement.addEventListener("webglcontextrestored",d),{material:r,uniforms:a,textures:c,SETS:go,prepare(){if(!n){if(!i.loaded)return l();n=i.make(),l()}i.refresh()},usePrepared(f){h=!!f,l()},get prepared(){return{packed:!!(n?.packed&&h),fields:!!(n?.fields&&h)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",d),i.dispose()}}}var Li=`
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
`,sn=`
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
`,Fi=`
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
${sn}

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
`,Pi=`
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
`;function vo(e){let{THREE:t}=e,o=[],s=[],a=[],c=[],r=[],i=new t.Vector3,n=new t.Vector3,h=new t.Matrix3;return{get triangles(){return o.length/9},add(l,d,f,y=0){let m=l.index?l.toNonIndexed():l,g=m.attributes.position,x=m.attributes.normal;h.getNormalMatrix(d);for(let b=0;b<g.count;b++){i.fromBufferAttribute(g,b);let A=typeof f=="function"?f(i.x,i.y,i.z):f;i.applyMatrix4(d),n.fromBufferAttribute(x,b).applyMatrix3(h).normalize(),o.push(i.x,i.y,i.z),s.push(n.x,n.y,n.z),a.push(A[0],A[1],A[2]),c.push(y),r.push(-1)}},vertex(l,d,f,y,m=0){o.push(l[0],l[1],l[2]),s.push(d[0],d[1],d[2]),a.push(f[0],f[1],f[2]),c.push(m),r.push(y)},build(){let l=new t.BufferGeometry;return l.setAttribute("position",new t.Float32BufferAttribute(o,3)),l.setAttribute("normal",new t.Float32BufferAttribute(s,3)),l.setAttribute("color",new t.Float32BufferAttribute(a,3)),l.setAttribute("aGround",new t.Float32BufferAttribute(c,1)),l.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),l}}}function nn(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:s,FRAME:a,cameraForward:c}=t,r=c(),i=s.yawDeg*Math.PI/180,n=[Math.cos(i),0,-Math.sin(i)],h=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],l=a.height/2/Math.tan(s.fovY*Math.PI/360),d=s.position;function f(m,g){let x=(m-a.width/2)/l,b=(a.height/2-g)/l;return[0,1,2].map(A=>r[A]+n[A]*x+h[A]*b)}let y=1249;return{atDistance(m,g){let x=f(m,y),b=Math.hypot(x[0],x[2]);return[d[0]+x[0]/b*g,d[2]+x[2]/b*g]},heightAt(m,g,x){let b=f(m,y-g);return d[1]+b[1]/Math.hypot(b[0],b[2])*x},onGround(m,g){let x=f(m,g);for(let b=5;b<900;b+=.05){let A=d[0]+x[0]*b,S=d[2]+x[2]*b,v=Math.max(0,o(A,S));if(d[1]+x[1]*b<=v)return[A,v,S]}return null},shoreAlong(m,g,x){let b=f(m,y),A=Math.hypot(b[0],b[2]);for(let S=x;S<400;S+=.05){let v=d[0]+b[0]/A*S,p=d[2]+b[2]/A*S;if(o(v,p)>=g)return[v,p,S]}return null}}}var _i=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function rn(e,t,o){let{THREE:s,groundHeight:a,ground:c}=e,r=e.rng("terrain-landscape"),i=vo(e),n=vo(e),h=new s.Matrix4,l=[.056,.05,.03],d=(D,F=0)=>[l[0]*D*(1+F*.6),l[1]*D*(1+Math.max(-F,0)*1.2),l[2]*D*(1-F*(F>0?.6:1.4))];function f(D,F,P,V,U,K,X,ne=0,ie=i){let oe=[];for(let be=-V;be<D+V;be+=V*r.range(.35,.8))oe.push([be,V*r.range(.45,.95),r.range(1-U*1.7,1+U*.45)]);let Se=Math.min(.5,U*1.5),_e=Math.max(4,Math.ceil(D/F)),ge=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],Ce=[],Ee=0;for(let be=0;be<=_e;be++){let ce=be/_e*D,Re=K(ce);for(;Ee<oe.length&&oe[Ee][0]<ce-V;)Ee++;let Ue=.92-Se*1.1;for(let J=Ee;J<oe.length&&oe[J][0]<ce+V;J++){let xe=(ce-oe[J][0])/oe[J][1];xe*xe<1&&(Ue=Math.max(Ue,oe[J][2]*(1-Se+Se*Math.sqrt(1-xe*xe))))}Ue*=.9+.13*c.noise2(ce*.9+X,3.3)+.09*c.noise2(ce*.31+X,9.3);let et=Math.max(0,Re.top*Ue),W=(c.noise2(ce*.13+X,8.1)-.5)*P*.5,G=.45+1.1*c.noise2(ce*1.3/V+X,1.7);Ce.push({c:d(G*(1-.3*Math.max(ne,0)),ne+.35*c.noise2(ce*.05+X,5.5)),pts:ge.map(([J,xe],Be)=>{let tt=(c.noise2(ce*.4+Be*7.3+X,Be*3.1)-.5)*P*.16*(xe>0?1:0),je=J*P+W+tt;return[Re.x+Re.out[0]*je,xe===0?-.2:.3+et*xe,Re.z+Re.out[1]*je,xe]})})}let He=new s.Vector3,Ke=new s.Vector3,Ae=(be,ce)=>{let Re=Ce[Math.max(0,be-1)].pts[ce],Ue=Ce[Math.min(_e,be+1)].pts[ce],et=Ce[be].pts[Math.max(0,ce-1)],W=Ce[be].pts[Math.min(ge.length-1,ce+1)];return He.set(Ue[0]-Re[0],Ue[1]-Re[1],Ue[2]-Re[2]),Ke.set(W[0]-et[0],W[1]-et[1],W[2]-et[2]),He.cross(Ke).normalize(),He.toArray()},Ve=(be,ce)=>ie.vertex(Ce[be].pts[ce],Ae(be,ce),Ce[be].c,Ce[be].pts[ce][3]);for(let be=0;be<_e;be++)for(let ce=0;ce<ge.length-1;ce++)Ve(be,ce),Ve(be+1,ce),Ve(be+1,ce+1),Ve(be,ce),Ve(be+1,ce+1),Ve(be,ce+1)}_i.forEach((D,F)=>{let P=D.p,V=Math.hypot(...[0,1].map(ne=>t.atDistance(P[P.length-1][0],D.dist)[ne]-t.atDistance(P[0][0],D.dist)[ne])),U=P[0][0],K=P[P.length-1][0],X=ne=>{let ie=1;for(;ie<P.length-1&&P[ie][0]<ne;)ie++;let oe=Math.min(1,Math.max(0,(ne-P[ie-1][0])/(P[ie][0]-P[ie-1][0])));return P[ie-1][1]+(P[ie][1]-P[ie-1][1])*oe};f(V,D.step||1.3,D.depth,D.crown,D.rough,ne=>{let ie=U+(K-U)*ne/V,oe=.6*c.noise2(ie*.021+F*9.1,4.4)+.4*c.noise2(ie*.06+F*5.3,8.8),Se=X(ie),_e=Se+(D.uneven||0)*(Math.max(Se,0)*1.9+2)*(oe-.45),ge=D.dist*(1+.04*Math.sin(ie*.011+F)),[Ce,Ee]=t.atDistance(ie,ge),He=Math.hypot(Ce,Ee);return{x:Ce,z:Ee,top:Se===0&&_e<=0?0:Math.max(0,t.heightAt(ie,_e,ge)),out:[Ce/He,Ee/He]}},F*31.7+5,D.warm,F===0?n:i)});let y=62;for(;y<294;){let D=Math.min(r.range(9,26),297-y),F=r.range(650,1700),P=r.range(6,13),V=D*Math.PI*F/180,U=y,K=r.range(0,500);f(V,F*.008,26,r.range(9,18),.35,X=>{let ne=X/V,ie=(U+D*ne)*Math.PI/180,oe=F*(1+.12*(c.noise2(ne*3+K,2.2)-.5)),Se=Math.min(1,ne*9,(1-ne)*9);return{x:Math.sin(ie)*oe,z:-Math.cos(ie)*oe,top:P*Se*(.55+.7*c.noise2(ne*9+K,6.6)),out:[Math.sin(ie),-Math.cos(ie)]}},K),y+=D*r.range(.7,1.15)}let m=[0,1,2,3].map(D=>{let F=new s.IcosahedronGeometry(1,1),P=F.attributes.position,V=new s.Vector3;for(let U=0;U<P.count;U++){V.fromBufferAttribute(P,U);let K=.78+.5*c.noise2(V.x*2.1+D*9+V.y*1.3,V.z*2.1+V.y*1.7+20);P.setXYZ(U,V.x*K,V.y*K,V.z*K),V.normalize(),F.attributes.normal.setXYZ(U,V.x,V.y,V.z)}return F});function g(D,F,P,V,U,K,X=0){h.makeRotationY(r.range(0,6.28)).scale(new s.Vector3(V,U,V*r.range(.8,1.2))),h.setPosition(D,F,P),i.add(m[r.int(0,3)],h,d(K*r.range(.8,1.25),X+r.range(0,.4)))}function x(D,F,P,V,U){let K=Math.max(0,a(D,F)),X=Math.sqrt(7/U);for(let ne=0;ne<U;ne++){let ie=r.range(-.45,.45);g(D+ie*V,K+P*r.range(.12,.5+.25*(1-X))*(1.1-Math.abs(ie)),F+r.range(-.35,.35)*V,V*r.range(.12,.28)*X,P*r.range(.26,.5)*X,1.15,-.5)}}{let[D,F]=t.atDistance(2240,640),P=t.heightAt(2240,26,640);g(D,P*.45,F,1.3,P*.5,.8);for(let V=0;V<13;V++){let U=r.range(.12,.95),K=1.7*Math.sin(Math.PI*(.12+.8*U));g(D+r.range(-.8,.8)*K,P*U,F,K*r.range(.35,.65),P*r.range(.05,.1),.8)}}for(let[D,F,P,V]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[U,K]=t.atDistance(D,P);x(U,K,t.heightAt(D,F,P)-a(U,K),V,26)}function b(D,F,P,V=0){let U=D/1965;for(let[K,X,ne]of P){let[ie,oe]=t.atDistance(K,D*r.range(.98,1.02)),Se=t.heightAt(K,X,D),_e=ne*U;g(ie,Se*.42,oe,_e*.85,Se*.46,F,V);for(let ge=0;ge<9;ge++){let Ce=r.range(-1,1);g(ie+Ce*_e*.8,Se*(.84-.42*Ce*Ce-r.range(0,.12)),oe,_e*r.range(.2,.36),Se*r.range(.12,.17),F,V)}}}b(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),b(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let A=1.9,S=new s.Vector3(0,1,0),v=new s.Vector3,p=new s.Vector3,z=new s.Vector3,k=new s.Quaternion;function M(D,F,P,V=640){let U=V/1965,[K,X]=t.atDistance(D,V),ne=t.heightAt(D,F,V),ie=P*U,oe=[-X/V,K/V],Se=Math.round(8+P*1.8);for(let _e=0;_e<Se;_e++){let ge=r.range(-1,1),Ce=ge*ie*.9,Ee=(ne-.4)*Math.sqrt(1-.75*ge*ge)*r.range(.8,1),He=Math.hypot(Ce,Ee),Ke=r.range(.3,.72);v.set(oe[0]*Ce,Ee,oe[1]*Ce).normalize(),h.compose(p.set(K+oe[0]*Ce*Ke,.3+Ee*Ke,X+oe[1]*Ce*Ke),k.setFromUnitVectors(S,v),z.set(.3+.045*He,He*.28,.3+.045*He)),i.add(m[r.int(0,3)],h,d(A*r.range(.85,1.2),1))}}M(1288,23,21),M(1183,6,11),M(1425,7,9),M(1887,23,8);for(let D of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[F,P]=t.atDistance(D,420),V=t.heightAt(D,r.range(19,25),420);for(let U=0;U<4;U++)g(F+r.range(-.12,.12),V*(.45+.15*U),P,.38-.05*U,V*.12,A,1)}b(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),b(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let w=e.CONFIG.MILLS,C=0;for(let D=0;D<900&&C<30;D++){let F=r()<.3,P=-r.range(F?190:420,1100),V=F?r.range(30,420):-r.range(36,140);if(a(V,P)<.3||w.some(K=>Math.hypot(V-K.x,P-K.z)<24))continue;let U=r.range(1.4,3);x(V,P,U,U*r.range(1.2,2.4),7),C++}let _=new s.BoxGeometry(1,1,1),O=(()=>{let D=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(0,1)]),F=new s.ExtrudeGeometry(D,{depth:1,bevelEnabled:!1});return F.translate(0,0,-.5),F.rotateY(Math.PI/2),F})(),B=new s.ConeGeometry(.7071,1,4);B.rotateY(Math.PI/4),B.translate(0,.5,0);let E=(D,F,P,V,U,K,X)=>h.makeRotationY(V).scale(new s.Vector3(U,K,X)).setPosition(D,F,P),L=[.1,.066,.052],I=[.055,.062,.066];function T(D,F,P,V,U,K,X=r.range(-.5,.5)){let[ne,ie]=t.atDistance(D,F),oe=Math.max(.3,a(ne,ie))-.1,Se=Math.atan2(-ne,-ie)+X;o.add(_,E(ne,oe+U/2,ie,Se,P,U,V),L,oe),o.add(O,E(ne,oe+U,ie,Se,P+.8,K,V+1),I,oe),o.add(_,E(ne+Math.cos(Se)*P*.3,oe+U+K,ie-Math.sin(Se)*P*.3,Se,.9,1.6,.9),L,oe)}T(2768,330,11,5,1.5,1.3,.12),T(2840,330,8.4,5.6,1.6,1.6,.2),T(262,690,11,7,2.1,2.4,.5),T(352,660,8,6,2,1.9,-.2),T(60,640,12,7,2,2.2,-.3),T(-180,700,14,9,2.4,3.2,.3),T(3180,600,13,8,2.3,3,-.3);{let D=new s.Shape([new s.Vector2(-.5,0),new s.Vector2(.5,0),new s.Vector2(.03,1)]),F=new s.ExtrudeGeometry(D,{depth:1,steps:5,bevelEnabled:!1});F.translate(0,0,-.5);let P=F.attributes.position;for(let ne=0;ne<P.count;ne++)P.setY(ne,P.getY(ne)*(1-.16*(1-4*(P.getZ(ne)+.1)**2)));F.rotateY(Math.PI/2),F.computeVertexNormals();let[V,U]=t.atDistance(1834,166),K=a(V,U)-.1,X=Math.atan2(-V,-U)+1.1;o.add(_,E(V,K+.55,U,X,2.7,1.1,2.3),[.05,.036,.03],K),o.add(F,E(V,K+1,U,X,3.1,1.45,3.1),[.04,.03,.026],K)}for(let[D,F,P]of[[2515,318,8],[2701,300,4.2]]){let[V,U]=t.atDistance(D,F),K=Math.max(.3,a(V,U)),X=Math.atan2(-V,-U);o.add(_,E(V,K+.45,U,X,P,.9,3.2),[.03,.04,.018],K),o.add(O,E(V,K+.9,U,X,P,.4,3.4),[.3,.29,.3],K)}function R(D,F,P,V,U){let[K,X]=t.atDistance(D,F),ne=t.heightAt(D,P,F),ie=Math.atan2(-K,-X)+.35;if(o.add(_,E(K,ne*.4,X,ie,V,ne*.8,V),U?L:[.05,.03,.03],.4),o.add(B,E(K,ne*.8,X,ie,V*1.04,ne*.2,V*1.04),I,.4),!U)return;let oe=V*2.6;o.add(_,E(K+Math.cos(ie)*oe,ne*.1,X-Math.sin(ie)*oe,ie,V*4.2,ne*.2,V*2),L,.4),o.add(O,E(K+Math.cos(ie)*oe,ne*.2,X-Math.sin(ie)*oe,ie,V*4.2,ne*.15,V*2.2),I,.4)}R(1487,700,27,1.3,!1),R(3420,1900,30,4,!0);let N=new s.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:s.DoubleSide,alphaToCoverage:!0});return N.name="far trees",N.onBeforeCompile=D=>{e.addSharedUniforms(D),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},N.customProgramCacheKey=()=>"kd-far-trees-7",{trees:i,wood:n,treeMaterial:N}}var Bi=[.74,.66,.62],Gi=[.21,.185,.155],ca=[.06,.05,.042];function ln(e,t){let{THREE:o,groundHeight:s,ground:a,CONFIG:c}=e,r=e.rng("terrain-props"),i=vo(e),n=vo(e),h=[],l=new o.BoxGeometry(1,1,1),d=new o.CylinderGeometry(.85,1,1,7),f=new o.Matrix4,y=new o.Matrix4,m=new o.Euler,g=new o.Quaternion,x=(k,M=.18)=>{let w=1+r.range(-M,M);return k.map(C=>C*w)},b=(k,M,w,C,_,O,B,E,L,I,T=0,R=0,N=0)=>{y.compose(new o.Vector3(_,O,B),g.setFromEuler(m.set(T,R,N)),new o.Vector3(E,L,I)).premultiply(f),k.add(M,y,w,C)},A=(k,M,w,C,_=0,O=0)=>f.compose(new o.Vector3(k,M,w),g.setFromEuler(m.set(_,C,O,"YXZ")),new o.Vector3(1,1,1)),S=(k,M)=>Math.atan2(-k,-M);m.order="XYZ";function v(k,M,w,C){let[_,O,B]=t.onGround(k,M);A(_,O-.1,B,S(_,B)+C),m.order="XYZ";let E=w,L=(...I)=>b(n,l,x(Bi,.06),O,...I);for(let I of[-1,.45,1]){let T=I*(E/2-.12);L(T,.21,.2,.07,.46,.07),L(T,.42,-.25,.07,.9,.06,-.16),L(T,.41,0,.05,.06,.5)}for(let I=0;I<4;I++)L(0,.455,.2-I*.13,E,.03,.1);L(0,.41,.26,E,.09,.03),L(0,.84,-.31,E,.11,.03,-.16),h.push({what:"bench",x:_,z:B,radius:E/2+.4})}v(790,1289,2.4,.25),v(1171,1291,3,-.05);{let[,,k]=t.shoreAlong(1313,0,40),[M,w]=t.atDistance(1313,k-.7);A(M,0,w,S(M,w)+.12,0,.02),m.order="XYZ";for(let C=0;C<4;C++)b(i,l,x(Gi),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-C*.24,2.5+r.range(-.15,.15),.045,.21);for(let C of[-1,.05,1])for(let _ of[-.3,.32])b(i,d,x(ca),0,C,-.05,_,.05,.5,.05);h.push({what:"jetty",x:M,z:w,radius:1.25})}{let M=c.LAYOUT.path.xCenter-1.25,w=s(M,-188);A(M,w,-188,.05),m.order="XYZ";for(let C of[-1,1])b(n,l,x(ca),w,C*.6,.66,0,.13,1.35,.13);for(let C=0;C<6;C++)b(n,l,x(ca),w,0,.26+C*.19,0,1.15,.183,.05);b(n,l,x(ca),w,0,.72,.05,1.3,.11,.05,0,0,.7),h.push({what:"gate",x:M,z:-188,radius:1.2})}for(let[k,M,w,C]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let _=s(k,M);A(k,_,M,r.range(0,3)),m.order="XYZ",b(n,d,x([.075,.066,.055]),_,0,w/2-.12,0,.055,w,.055,C,0,C*.6),h.push({what:"post",x:k,z:M,radius:.15})}let p=[0,1,2].map(k=>{let M=new o.IcosahedronGeometry(1,0),w=M.attributes.position;for(let C=0;C<w.count;C++){let _=.75+.45*a.noise2(w.getX(C)*3+k*11,w.getZ(C)*3+w.getY(C)*5+9);w.setXYZ(C,w.getX(C)*_,w.getY(C)*_*.65,w.getZ(C)*_)}return M.computeVertexNormals(),M});for(let k=0,M=0;k<420&&M<12e3;M++){let w=6-62*Math.pow(r(),1.4),C=c.LAYOUT.path.xCenter+r.range(-1.35,1.35),_=a.pathMask(C,w);if(r()>.06+3.2*_*(1-_)+.35*_)continue;let O=.01+.045*Math.pow(r(),3.5),B=s(C,w);A(C,B+O*.1,w,r.range(0,6.28)),m.order="XYZ";let E=r.range(.75,1.15);b(n,p[k%3],[.27*E,.21*E,.18*E],B,0,0,0,O,O,O*r.range(.7,1.3)),k++}let z=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return z.name="terrain props",z.onBeforeCompile=k=>{e.addSharedUniforms(k),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},z.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:i,dry:n,material:z,places:h}}var Hi=1500;async function Ii(e){let{THREE:t,scene:o,params:s,LAYERS:a}=e,c=new t.Group;c.name="terrain";let r=(k,M,w,C,{order:_=0,parent:O=c,tall:B=1.8}={})=>{let E=T=>{let R=new t.Mesh(T,w);return R.name=k,R.renderOrder=_,C&&R.layers.set(a.MAIN_ONLY),O.add(R),R},L=Ps(t,M,e.eye,Hi,{grow:T=>T*B+.5}).map(T=>({mesh:E(T.geometry),block:T.block}));if(L.length===1)return e.culler.add(L[0].mesh,L[0].block),[L[0].mesh];M.boundingSphere||M.computeBoundingSphere();let I=E(M);return e.culler.addSet(I,L),[I,...L.map(T=>T.mesh)]},i=an(e),n=new t.PlaneGeometry(1,1);e.buildShader?.(i.material,n),n.dispose();let h=[],l=new t.Group;l.name="ground",c.add(l);for(let k of tn(e)){let M=r(`ground ${k.name}`,k.geometry,i.material,k.mainOnly,{order:10,parent:l});k.name==="unmirrored"&&h.push(...M)}let d=nn(e),f=ln(e,d),y=rn(e,d,f.dry),m=e.mirrorNeed,[g,x]=_s(t,y.trees.build(),(k,M,w,C,_,O,B,E,L)=>m.point(k,M,w)||m.point(C,_,O)||m.point(B,E,L)||m.point((k+C+B)/3,(M+_+E)/3,(w+O+L)/3)||m.point((k+C)/2,(M+_)/2,(w+O)/2)||m.point((C+B)/2,(_+E)/2,(O+L)/2)||m.point((B+k)/2,(E+M)/2,(L+w)/2)),b=[],A=[];if(g&&A.push(...r("far trees",g,y.treeMaterial,!1,{tall:3})),x){let k=r("far trees",x,y.treeMaterial,!0,{tall:3});A.push(...k),b.push(...k)}A.push(...r("right wood",y.wood.build(),y.treeMaterial,!0,{tall:3})),b.push(...h);let S=!0;r("waterside props",f.wet.build(),f.material,!1),r("props and farms",f.dry.build(),f.material,!0),o.add(c);let v=i.uniforms,p=(k,M,w)=>s.define({id:`terrain.${k}`,tab:"Terrain",label:M,...w});p("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:k=>v.uPathVis.value=k}),p("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:k=>v.uGroundTint.value.setRGB(...k)}),p("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:k=>v.uTexScale.value=k}),p("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:k=>v.uWetness.value=k});let z=(k,M,w,C)=>p(k,M,{min:0,max:1,step:.01,value:C,onChange:_=>w.value=_});return z("trackPatches","Track: grain gathered into damp and dry patches",v.uTrackPatches,0),z("trackRagged","Track: wandering edges and middle strip",v.uTrackRagged,0),z("bankLip","Far bank waterline: lighter, broken lip",v.uBankLip,0),z("ditchRim","Right ditch: rough near bank hides water",v.uDitchRim,1),p("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:k=>{for(let M of A)M.userData.on=k>.001,M.scale.y=Math.max(k,.001)}}),{group:c,ground:l,places:f.places,groundMaterial:i,update(){if(i.prepare(),m.lean!==S){S=m.lean;for(let k of b)k.layers.set(S?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(c),c.traverse(k=>k.geometry&&k.geometry.dispose()),i.material.dispose(),i.dispose(),y.treeMaterial.dispose(),f.material.dispose();for(let k of i.textures)k.dispose()}}}var qa={};so(qa,{TEXTURED:()=>da,create:()=>Ji});var it=Qt(Nt()),qt=e=>e.isVector3?e:new it.Vector3(e[0],e[1],e[2]),ua=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,s,a,c=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(s,a);let r=c*(this.shade?this.shade(t.x,t.y,t.z):1),i=this.tint;this.col.push(this.color[0]*r*i[0],this.color[1]*r*i[1],this.color[2]*r*i[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,s,a,c,r){let i=new it.Vector3().subVectors(s,t).cross(new it.Vector3().subVectors(a,o)).normalize(),n=[t,o,s,t,s,a],h=[0,1,2,0,2,3];n.forEach((l,d)=>this.vert(l,i,c[h[d]][0],c[h[d]][1],r))}beam(t,o,s=[1,0,0],a={}){let c=t.map(qt),r=c.length,i=[],n=[],h=this.rnd()*3,l=this.rnd()*3,d=.86+.14*this.rnd();for(let f=0;f<r;f++){let y=new it.Vector3().subVectors(c[Math.min(r-1,f+1)],c[Math.max(0,f-1)]).normalize(),m=qt(Array.isArray(s[0])||s[0]?.isVector3?s[f]:s),g=m.clone().addScaledVector(y,-m.dot(y)).normalize(),x=new it.Vector3().crossVectors(y,g),[b,A]=typeof o=="function"?o(f/(r-1)):o,S=(v,p)=>c[f].clone().addScaledVector(g,v*b/2).addScaledVector(x,p*A/2);i.push([S(-1,-1),S(1,-1),S(1,1),S(-1,1)]),f&&(h+=c[f].distanceTo(c[f-1])),n.push([h/this.tile,b/this.tile,A/this.tile])}for(let f=0;f<r-1;f++)for(let y=0;y<4;y++){let m=(y+1)%4,g=n[f][1+y%2],x=l+y*.27;this.quad(i[f][y],i[f][m],i[f+1][m],i[f+1][y],[[x,n[f][0]],[x+g,n[f][0]],[x+g,n[f+1][0]],[x,n[f+1][0]]],d)}if(!a.open){let f=[[0,0],[.1,0],[.1,.1],[0,.1]],y=i[0],m=i[r-1];this.quad(y[3],y[2],y[1],y[0],f,d),this.quad(m[0],m[1],m[2],m[3],f,d)}}box(t,o,s,a,c){let r=qt(t),[i,n]=c?c.map(qt):[new it.Vector3(1,0,0),new it.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(n,-s/2),r.clone().addScaledVector(n,s/2)],[o,a],i)}pole(t,o,s,a,c=7,r={}){let i=qt(t),n=qt(o),h=new it.Vector3().subVectors(n,i),l=h.length();h.normalize();let d=Math.abs(h.y)>.9?new it.Vector3(1,0,0):new it.Vector3(0,1,0);d.addScaledVector(h,-d.dot(h)).normalize();let f=new it.Vector3().crossVectors(h,d),y=this.rnd()*3,m=this.rnd()*3,g=.86+.14*this.rnd(),x=r.segs??1,b=r.bend??0,A=(S,v)=>{let p=v/x,z=S/c*Math.PI*2,k=s+(a-s)*p,M=d.clone().multiplyScalar(Math.cos(z)).addScaledVector(f,Math.sin(z)),w=i.clone().addScaledVector(h,l*p).addScaledVector(M,k);return w.y-=b*4*p*(1-p),[w,M,y+S/c*6.28*s/this.tile,m+l*p/this.tile]};for(let S=0;S<x;S++)for(let v=0;v<c;v++){let p=[A(v,S),A(v+1,S),A(v+1,S+1),A(v,S+1)];for(let z of[0,1,2,0,2,3])this.vert(p[z][0],p[z][1],p[z][2],p[z][3],g)}for(let S=1;S<c-1;S++){for(let v of[0,S+1,S])this.vert(A(v,0)[0],h.clone().negate(),v*.03,0,g);for(let v of[0,S,S+1])this.vert(A(v,x)[0],h,v*.03,0,g)}}grid(t,o,s,{wrap:a=!1,flip:c=!1}={}){let r=[];for(let f=0;f<=o;f++)for(let y=0;y<=t;y++)r.push(s(y,f));let i=(f,y)=>r[y*(t+1)+f],n=r.map(()=>new it.Vector3),h=[],l=new it.Vector3,d=new it.Vector3;for(let f=0;f<o;f++)for(let y=0;y<t;y++){let m=f*(t+1)+y,g=[m,m+1,m+t+2,m+t+1];for(let x of[[g[0],g[1],g[2]],[g[0],g[2],g[3]]]){let b=c?[x[0],x[2],x[1]]:x;l.subVectors(r[b[1]].p,r[b[0]].p),d.subVectors(r[b[2]].p,r[b[0]].p);let A=l.clone().cross(d);if(!(A.lengthSq()<1e-14)){for(let S of b)n[S].add(A);h.push(b)}}}if(a)for(let f=0;f<=o;f++){let y=n[f*(t+1)],m=n[f*(t+1)+t];y.add(m),m.copy(y)}for(let f of n)f.normalize();for(let f of h)for(let y of f)r[y].tint&&(this.tint=r[y].tint),this.sheltered=!!r[y].sheltered,this.vert(r[y].p,n[y],r[y].u,r[y].v,r[y].k??1);return this.tint=[1,1,1],this.sheltered=!1,i}ring(t,o,s,a=[0,0,1],c=[1,0,0],r=20,i=6){let n=qt(t),h=qt(a),l=qt(c),d=new it.Vector3().crossVectors(h,l);this.grid(r,i,(f,y)=>{let m=f/r*Math.PI*2,g=y/i*Math.PI*2,x=l.clone().multiplyScalar(Math.cos(m)).addScaledVector(d,Math.sin(m));return{p:n.clone().addScaledVector(x,o+s*Math.cos(g)).addScaledVector(h,s*Math.sin(g)),u:m,v:g}})}get triangles(){return this.pos.length/9}geometry(){let t=new it.BufferGeometry;return t.setAttribute("position",new it.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new it.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new it.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new it.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new it.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:cn,sin:un,cos:Ni,min:dn,max:Ut,abs:Ao,floor:hn,sqrt:Vi,pow:pl}=Math,Kt=(e,t,o)=>dn(o,Ut(t,e)),Lo=(e,t,o)=>e+(t-e)*o,eo=(e,t,o)=>{let s=Kt((o-e)/(t-e),0,1);return s*s*(3-2*s)},Bt={from:-.05,past:.03,over:1.045};function fn({width:e=256,height:t=2048,length:o=11.9,wide:s=2.1,bars:a=32,rnd:c=Math.random,worn:r=1}={}){let i=new Uint8Array(e*t*4),n=s*Bt.over,h=o+Bt.past-Bt.from,l=1/Bt.over,d=-Bt.from/h,f=1-Bt.past/h,y=64,m=Float32Array.from({length:y*y},()=>c()),g=(_,O)=>{let B=hn(_),E=hn(O),L=_-B,I=O-E,T=B&y-1,R=B+1&y-1,N=(E&y-1)*y,D=(E+1&y-1)*y,F=L*L*(3-2*L),P=I*I*(3-2*I);return Lo(Lo(m[N+T],m[N+R],F),Lo(m[D+T],m[D+R],F),P)},x=[1/3,2/3,1].map((_,O)=>({u:_*l,w:.07*(O===2?1.1:.9+.3*c())/n,bow:.012*r*(c()-.5),ph:c()*6})),b=Array.from({length:a},(_,O)=>{let B=O===0||O===a-1;return{v:Lo(d+.004,f-.003,O/(a-1))+(B?0:r*(c()-.5)*.12/h),w:.064*(.75+.5*c())/h,tilt:r*(c()-.5)*.09/h,over:l+(.02+c()*.05)/n}}),A=.905*l,S=o-.5,v=1.75,p=.62,z=2.45,k=_=>{let O=(1.1-Vi(Ut(0,1.21-.4*_)))/.2;return(1-O)*(1-O)*v+2*O*(1-O)*z+O*O*p},M=_=>S-.16*un(cn*_),w=[.31,.62].map(_=>_*A),C=Array.from({length:e},(_,O)=>{let B=Kt((O+.5)/e/A,0,1);return{hub:k(B),tip:M(B)}});for(let _=0;_<t;_++){let O=(_+.5)/t,B=(O-d)*h,E=b.filter(I=>(Ao(O-I.v)-Ao(I.tilt)*.5)*t<I.w*t*.95+3),L=.006*l*(.5+.5*Ni(O*t*(2*cn)/(t/16)));for(let I=0;I<e;I++){let T=(I+.5)/e,R=0,N=0;if(O>=d-.002&&O<=f+.004){for(let be of x){let ce=Ao(T-(be.u+be.bow*un(O*9+be.ph)))*e,Re=be.w*e/2;R=Ut(R,Kt(Re-ce+.5,0,1)),N=Ut(N,1-eo(Re*.6,Re*1.9+1.5,ce))}N=Ut(N,1-eo(1.5,5,T*e))}for(let be of E){if(T>be.over)continue;let ce=Ao(O-(be.v+be.tilt*(T-.5)))*t,Re=be.w*t/2;R=Ut(R,Kt(Re-ce+.5,0,1)),N=Ut(N,1-eo(Re*.6,Re*1.9+2,ce))}let{hub:D,tip:F}=C[I],P=Kt((A-L-T)*e+.5,0,1),V=Kt((B-D)/h*t+.5,0,1),U=Kt((F-B)/h*t+.5,0,1),K=P*V*U,X=dn((A-L-T)*n,T*n+.03,B-D,F-B),ne=1-eo(.035,.06,X),ie=0;for(let be of w)ie=Ut(ie,1-eo(.012,.028,Ao(T-be)*n));let oe=.985+.03*(g(I*.9,_*.9)-.5)+.012*(((I>>1)+(_>>1))%2),Se=.86+.14*eo(.15,.75,g(T*5.5+3.1,O*14+1.7)*.6+g(T*1.9,O*46)*.4),_e=1-.16*(1-eo(0,.9,B-D))-.07*(1-eo(0,.25,X)),ge=1-.05*N,Ce=oe*Se*_e*ge*(1-.07*ie)*(1-.05*ne),Ee=.8+.4*g(T*40+9,O*300+5),He=.78+.22*g(T*9+7,O*60+2),Ke=K*He*Se*(1-.45*ne)*(1-.4*ie)*(1-.72*N),Ae=(_*e+I)*4,Ve=Ut(K,R);i[Ae]=Kt(Lo(Ee,Ce,K),0,1)*255,i[Ae+1]=K*255,i[Ae+2]=Kt(Ke,0,1)*255,i[Ae+3]=Ve*255}}return{data:i,width:e,height:t}}var pn=Qt(Nt());var{PI:nt,sin:yt,cos:Ze,min:Va,max:Go,abs:Bo,pow:wo,round:gn}=Math,to=(e,t,o)=>Va(o,Go(t,e)),Xe=(e,t,o)=>e+(t-e)*o,Gt=(e,t,o)=>{let s=to((o-e)/(t-e),0,1);return s*s*(3-2*s)},ke=(e,t,o)=>new pn.Vector3(e,t,o);function Wa(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let s=0;for(;e[s+1][0]<t;)s++;let[a,c]=e[s],[r,i]=e[s+1],n=r-a,h=s?(i-e[s-1][1])/(r-e[s-1][0]):(i-c)/n,l=s+2<o?(e[s+2][1]-c)/(e[s+2][0]-a):(i-c)/n,d=(t-a)/n,f=d*d,y=f*d;return(2*y-3*f+1)*c+(y-2*f+d)*n*h+(-2*y+3*f)*i+(y-f)*n*l}}var xt=2.2,Wi=Wa([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function vn(e,t,{dome:o=0,flat:s=2.4,w:a=1,h:c=1,drop:r=0,droop:i=0}={}){let n=e.hub-2.24,h=d=>t*Wi(Xe(2.2,11.65,(d-xt)/(n-xt)));return{k:t,top:n,R:h,profile:d=>Xe(qi(d),.96*wo(Go(0,1-wo(d,s)),.5),o*Gt(0,.2,d)),capW:t*a,capH:c,eave:e.hub-1.98-r,droop:i,hub:e.hub,apothem:d=>h(d)*Ze(nt/8)}}function wn(e,t,o){let s=e-gn(e/(nt/4))*(nt/4),a=t*Ze(nt/8)/Ze(s),c=t*(1-o),r=to(.5+(c-a)/(2*.022*t),0,1);return Xe(c,a,r)-.022*t*r*(1-r)}function yn(e,t,o,{cols:s=12,rows:a=40,off:c=[0,0],tip:r=[0,0],relief:i=1}){let n=s*8,h=(m,g,x)=>{let b=to((x-xt)/(t.top-xt),0,1);return ke(c[0]+r[0]*b+yt(m)*g,x,c[1]+r[1]*b+Ze(m)*g)},{top:l,R:d}=t,f=[[.62,xt+.3],[.5,xt+.06],[.3,xt-.03],[.12,xt-.02],[.02,xt+.06]],y=a+f.length;return e.grid(n,y,(m,g)=>{let x=m/n*nt*2,b=m%n/n,A,S=0;if(g<f.length)S=f[g][0],A=f[g][1];else{let L=(g-f.length)/a;A=Xe(xt+.16,l,L)}let v=b*8,p=o(v*2.2+3,A*.7)-.5,z=o(v*9,A*2.6+40)-.5,k=g<f.length?(o(v*14,90)-.5)*.18*i:0,M=wn(x,d(Go(A,xt)),.012)-S+(p*.13+z*.05)*i,w=Xe(.55,1,Gt(0,1.5,l-A)),C=g<f.length-1?.55:Xe(.85,1,Gt(0,.5,A-xt)),_=.78+.45*(o(v*6+7,A*.22)-.5)+.6*(o(v*1.3,A*.35+20)-.5),O=o(v*.9+60,A*.22+5)-.5,B=[1+.7*O,1,1+1.1*O],E=.5*(o(v*1.7+11,A*.45)-.5);return{p:h(x,M,A+k),u:m/n*14+E,v:A/2,k:Va(1.1,_)*w*C,tint:B,sheltered:g<f.length}},{wrap:!0}),h}function xn(e,t,{off:o=[0,0],cols:s=4}){let a=s*8,c=[-.6,0,.5,1.3,xt+.32];e.grid(a,c.length-1,(r,i)=>{let n=r/a*nt*2,h=c[i],l=n-gn(n/(nt/4))*(nt/4),d=t.k*Xe(5.42,5.25,to(h/xt,0,1))*Ze(nt/8)/Ze(l);return{p:ke(o[0]+yt(n)*d,h,o[1]+Ze(n)*d),u:r/a*16,v:h/2,k:[.5,.6,.85,.95,.5][i]}},{wrap:!0})}function bn(e,t,{off:o=[0,0],front:s=0}){let c=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(i,n)=>{let h=i/48*nt*2,l=wn(h,r[n]*t.k*1.01,.04);return{p:ke(o[0]+yt(h)*l,c[n],o[1]+Ze(h)*l),u:i/48*14,v:c[n]/1.5,k:[.6,1,.9,.55][n]*Xe(1,.3,Gt(.9,.975,Ze(h-s+.12))),sheltered:!0}},{wrap:!0})}function Fo(e,t,o){let s=t*nt/180,a=ke(yt(s),0,Ze(s)),c=ke(Ze(s),0,-yt(s));return{N:a,X:c,at(r,i,n=0,h=null){let l=(h??(i<xt?e.k*Xe(5.42,5.25,i/xt)*Ze(nt/8):e.apothem(i)))+n;return ke(o[0],i,o[1]).addScaledVector(a,l).addScaledVector(c,r)}}}var Oa=[.7,.68,.61],Ia=[.12,.09,.06],Oi=[.035,.034,.036];function Po(e,t,o,s,a,c,r){let i=o.at(s,a-r/2,0),n=o.at(s,a+r/2,0),h=Go(i.clone().sub(o.at(0,a,0,0)).dot(o.N),n.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,l=(y,m,g=0)=>o.at(y,m,g,h),d=ke(0,1,0);t.color=[.055,.044,.035],t.beam([l(s,a-r/2-.1,-.3),l(s,a+r/2+.1,-.3)],[c+.2,.62],o.X),e.color=Oi,e.beam([l(s,a-r/2,.012),l(s,a+r/2,.012)],[c,.03],o.X),e.color=Ia;let f=.065;for(let y of[-1,1])e.beam([l(s+y*c/2,a-r/2,.03),l(s+y*c/2,a+r/2,.03)],[f,.06],o.X);e.beam([l(s-c/2-.03,a+r/2,.03),l(s+c/2+.03,a+r/2,.03)],[f,.06],d),e.beam([l(s-c/2-.1,a-r/2-.03,.06),l(s+c/2+.1,a-r/2-.03,.06)],[.09,.14],d),e.beam([l(s,a-r/2,.03),l(s,a+r/2,.03)],[.035,.035],o.X),e.beam([l(s-c/2,a,.03),l(s+c/2,a,.03)],[.035,.035],d),e.color=[.78,.58,.32],e.beam([l(s,a-r*.4,.05),l(s,a-r*.05,.05)],[c*.42,.02],o.X),t.beam([l(s+c/2+.28,a-r/2,.03),l(s+c/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([l(s-c/2-.22,a+r/2+.17,.06),l(s+c/2+.22,a+r/2+.17,.06)],[.08,.34],d)}function kn(e,t,o,s,a,c){let r=ke(0,1,0);e.detail=t.detail=o.detail=.45;let i=(S,v,p,z)=>{let k=s.k*5.4*Ze(nt/8)+.03,M=(C,_,O=0)=>S.at(C,_,O,k);t.color=[.06,.047,.037];let w=5;for(let C=0;C<w;C++){let _=v-z/2+(C+.5)*z/w;t.beam([M(_,.28,0),M(_,.28+p,0)],[z/w-.015,.06+.012*(C%2)],S.X)}for(let C of[.65,.28+p-.4])t.beam([M(v-z/2,C,.05),M(v+z/2,C,.05)],[.13,.05],r);e.color=Ia;for(let C of[-1,1])e.beam([M(v+C*(z/2+.05),.1,.03),M(v+C*(z/2+.05),.33+p,.03)],[.1,.12],S.X);e.beam([M(v-z/2-.12,.35+p,.03),M(v+z/2+.12,.35+p,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let C=0;C<7;C++)o.beam([M(v-z/2-.45,.22,.14+C*.2),M(v+z/2+.45,.22,.14+C*.2)],[.18,.05],S.N);for(let C of[-1,0,1])o.beam([M(v+C*(z/2+.2),.1,.05),M(v+C*(z/2+.2),.1,1.4)],[.12,.16],S.X);o.beam([M(v-z/2-.2,.08,1.62),M(v+z/2+.2,.08,1.62)],[.3,.07],S.N)},n=Fo(s,45,a);i(n,1.3,1.85,1),i(Fo(s,225,a),0,1.85,1.1),Po(e,t,n,.12,3.95,.62,.68),Po(e,t,n,0,6.75,.55,.6),Po(e,t,Fo(s,180,a),.1,5.2,.55,.62),Po(e,t,Fo(s,270,a),0,4.4,.6,.66),Po(e,t,Fo(s,225,a),0,5.6,.6,.66),e.detail=.6;let h=.52,l=S=>[n.at(S,0,1,s.k*5.42*Ze(nt/8)),n.at(S,3.95,.12)],[d,f]=l(-.4),[y,m]=l(.4);for(let[S,v,p]of[[0,h,[.5,.48,.42]],[h,1,Ia]]){e.color=p;for(let[z,k]of[[d,f],[y,m]])e.beam([z.clone().lerp(k,S),z.clone().lerp(k,v)],[.06,.1],n.X);for(let z=1;z<14;z++){let k=z/14;k>S&&k<=v&&e.pole(d.clone().lerp(f,k),y.clone().lerp(m,k),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(n.at(-1.15,1.35,.75,s.k*5),n.at(-.85,4.75,.14),.028,.022,5);let{n:g,r:x}=c,b=(S,v,p)=>ke(0,v,0).addScaledVector(x,S).addScaledVector(g,p);e.detail=.75,e.color=[.6,.57,.5],e.pole(b(-5.5,.2,3.5),b(-4.7,3.75,3.15),.075,.06,7),e.pole(b(-5.65,1.75,3.45),b(-5,1.1,3.4),.04,.04,6);let A=-4.35;for(let S of[4.9,5.5])e.beam([b(A,-.2,S),b(A,.5,S)],[.2,.14],x);e.beam([b(A-.35,.5,5.2),b(A+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([b(-4,.3,5.3),b(-3.2,1.45,5.2)],[.42,.3],g),e.color=Oa,e.beam([b(-3.2,1.45,5.2),b(-2.95,2,5.2)],[.3,.24],g)}function Mn(e,t,o,s,a){t.detail=e.detail=.7;let c=[];for(let r=0;r<9;r++){let i=nt*.5+nt*(r+.5)/9;c.push([Ze(i-nt/2+nt/2)*9.6,-yt(i-nt/2)*9.6])}c.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,i]of c){let n=ke(0,0,0).addScaledVector(s.r,r).addScaledVector(s.n,i),h=a(n.x,n.z);t.color=[.2,.165,.13],t.pole([n.x,h-.5,n.z],[n.x,h+.2,n.z],.13,.12,8),e.color=Oa,e.pole([n.x,h+.2,n.z],[n.x,h+.36,n.z],.128,.11,8)}}function Sn(e,t,o,s){let{n:a,r:c}=t,{rnd:r}=e,i=(f,y,m)=>{let g=ke(0,0,0).addScaledVector(c,f).addScaledVector(a,m);return g.y=o(g.x,g.z)+y,g},n=ke(0,1,0);e.detail=.4;let h=s*3.6,l=s*7.8;e.color=[.06,.045,.035],e.beam([i(h,1.1,2.6),i(l,.55,2.6)],f=>[Xe(3,1.7,f),2.4],n),e.color=[.075,.05,.036],e.beam([i(h-s*.3,2.75,2.6),i((h+l)/2,1.95,2.6),i(l+s*.35,1.35,2.7)],[2.9,.16],a);for(let f=0;f<6;f++){let y=-s*(5.1+f*.45);e.color=[.1,.07,.05].map(m=>m*r.range(.7,1.2)),e.beam([i(y,-.2,3.2),i(y+r.range(-.1,.1),r.range(.7,1.5)*(1-f*.09),3.2)],[.5,.9],c)}e.color=[.13,.1,.075];let d=null;for(let f=0;f<13;f++){let y=-11+f*1.85+r.range(-.3,.3),m=r.range(.95,1.35),g=6.6+r.range(-.25,.25);if(e.beam([i(y,-.3,g),i(y+r.range(-.12,.12),m,g)],[.14,.12],c),d&&r()<.8)for(let x of[.45,.85])e.beam([i(d[0],x,d[1]),i(y,x+r.range(-.12,.08),g)],[.09,.05],n);d=[y,g]}}var qi=Wa([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),vt=3.05,mn=(e,t)=>e-.62*t*t*Gt(0,vt,e),Na=-5.45;function _o(e,t){let o=to((-t-1)/4.45,0,1),s=wo(1-wo(o,6),.5),a=e.capW*Xe(3.42,3.16,Gt(-1,vt,t))*s,c=Wa([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*c*wo(1-wo(o,7),.62)}}function Tn(e,t,o,s,a,{slices:c=40,across:r=40,dx:i=0,relief:n=1,hero:h=!0}){let l=s.eave,d=v=>l-s.droop*v,f=(v,p,z=0)=>{let{w:k,h:M}=_o(s,v),w=1-Bo(p),C=w<=0?0:.5-.5*Ze(nt*w),_=s.profile(C)*k*(p<0?-1:1);return ke(i+_*(1-z/3),d(v)+C*M*(1-z/4),mn(v,C))},y=v=>{let p=1-v/c;return Xe(vt,Na,p*(1.6-.6*p))};e.detail=0;let m=[];for(let v=0;v<=c;v++)m.push(y(v));m[0]=Na+.001,e.grid(r,c,(v,p)=>{let z=v/r*2-1,k=f(m[p],z),M=m[p],w=to((k.y-l)/3.9,0,1),C=(a(k.z*1.1+5,z*4+50)-.5)*.14+(a(k.z*4+9,z*11+70)-.5)*.05,_=ke(i,l+1.2,to(k.z,-3,1.5)),O=k.clone().sub(_).normalize();k.addScaledVector(O,C*n),(v===0||v===r)&&(k.y+=(a(k.z*5,33)-.5)*.12*n);let B=.84+.3*(a(k.z*3+2,z*1.5+8)-.5)+.25*(a(k.z*.8,z*2+15)-.5),E=M>-3?M/2:-1.5-(nt/2-Math.atan2(Bo(k.x-i)+1e-4,-(M+3)))*1.6;return{p:k,u:E,v:w*2.4,k:Va(1,B)*Xe(.8,1,Gt(0,.12,w))}},{flip:!0}),e.grid(r,2,(v,p)=>{let z=v/r*2-1,k=f(vt,z,p===0?0:.32);return k.z+=[0,.03,-.45][p],{p:k,u:z*3,v:p*.15,k:[.9,.7,.5][p],sheltered:!0}},{flip:!0}),e.grid(1,c,(v,p)=>{let{w:z}=_o(s,m[p]);return{p:ke(i+(v?1:-1)*z*.985,d(m[p])+.03,m[p]),u:v,v:m[p]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let g=h?13:5,x=_o(s,vt).w*.95,b=_o(s,vt).h,A=v=>{let p=0,z=1,k=Bo(v)/(_o(s,vt).w*.965);for(let M=0;M<18;M++){let w=(p+z)/2;s.profile(w)>k?p=w:z=w}return p*b*.985};for(let v=0;v<g;v++){let p=Xe(-x,x,v/g),z=Xe(-x,x,(v+1)/g),k=vt-.34+(h?.03*(v%2):0),M=.8+.2*a(v*3.3,4);t.color=[.066*M,.051*M,.039*M];let w=d(vt)-.12-.12*Gt(x,x*.6,Bo(p+z)/2),C=ke(i+p,w,k),_=ke(i+z,w,k),O=I=>mn(vt,I/b)-vt,B=ke(i+z,d(vt)+A(z),k+O(A(z))),E=ke(i+p,d(vt)+A(p),k+O(A(p))),L=v*.37;if(t.quad(C,_,B,E,[[L,0],[L+.13,0],[L+.13,(B.y-w)/2],[L,(E.y-w)/2]]),h){let I=ke(0,0,-.04);t.quad(_,_.clone().add(I),B.clone().add(I),B,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(C.clone().add(I),C,E,E.clone().add(I),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let S=(v,p,z,k,M,w)=>{o.color=w;let C=14,_=ke(i+v,p,vt+.32),O=ke(0,0,1),B=E=>{let L=E/C*nt*2,I=.62-.38*Ze(L)*M;return ke(_.x+Ze(L)*z,p+yt(L)*k*I+.12*Ze(L)*M,_.z)};for(let E=0;E<C;E++)for(let L of[_,B(E),B(E+1)])o.vert(L,O,0,0)};t.color=[.05,.04,.032],t.detail=h?.3:.4,t.beam([ke(i-x*.72,l+.22,vt+.2),ke(i,l+.24,vt+.24),ke(i+x*.72,l+.22,vt+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,h&&(S(-.62,l+.22,.72,.36,-1,[.6,.55,.52]),S(1.3,l+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([ke(i-x*.84,l+.02,vt+.3),ke(i+x*.84,l+.02,vt+.3)],[.06,.03],[0,1,0]))}function zn(e,t,o,{dx:s=0,layout:a={},hero:c=!0,sides:r=7,fat:i=1}){let n={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},h=o.eave,l=[.22,.18,.14],d=(S,v,p)=>S.clone().addScaledVector(v.clone().sub(S).normalize(),-p);e.color=l,e.detail=.15;let f=ke(s,.55,n.foot),y=o.hub-1.12;e.beam([ke(s-n.spruit,y,n.spruitZ),ke(s,y,n.spruitZ),ke(s+n.spruit,y,n.spruitZ)],S=>{let v=1-Bo(S-.5);return[.34*i*(.4+.6*v),.36*i*(.4+.6*v)]},[0,0,1]);let m=h+.3;e.beam([ke(s-n.short,m,n.shortZ),ke(s+n.short,m,n.shortZ)],[.28*i,.28*i],[0,0,1]);let g=ke(s,h+.75,Na+1);e.shade=(S,v)=>Xe(.62,1,Gt(0,1.4,h+.2-v)),e.pole(f.clone().add(ke(0,-.1,-.12)),g,.24*i,.17*i,r+1,{segs:c?4:1}),e.shade=null;for(let S of[-1,1]){e.detail=.2;let v=ke(s+S*(n.spruit-.3),y,n.spruitZ-.2),p=f.clone().add(ke(S*.22,.05,.1));e.pole(p,d(v,p,.5),.135*i,.115*i,r,{segs:c?4:1,bend:.1}),e.detail=.35;let z=ke(s+S*(n.short-.25),m,n.shortZ-.18),k=f.clone().lerp(g,.09).add(ke(S*.2,0,0));e.pole(k,d(z,k,.45),.105*i,.09*i,r,{segs:c?3:1,bend:.05})}if(!c&&!a.wheel)return;e.detail=c?.55:.5;let x=ke(s,1.35,n.foot-.35),b=.42,A=c?16:8;e.pole(x.clone().add(ke(-.55,0,0)),x.clone().add(ke(.75,0,0)),.13,.11,8),e.ring(x.clone().add(ke(b,0,0)),.78,.055,[1,0,0],[0,1,0],A,c?6:4);for(let S=0;S<8;S++){let v=S*nt/4+.2,p=ke(0,Ze(v),yt(v));e.pole(x.clone().add(ke(b,0,0)),x.clone().add(ke(b,0,0)).addScaledVector(p,1.08),.035,.03,5)}for(let S of[-.42,.18])e.beam([ke(s+S,.05,n.foot+.1),ke(s+S,1.6,n.foot-.4)],[.12,.18],[1,0,0]);e.beam([ke(s-.7,.12,n.foot-.1),ke(s+.7,.12,n.foot-.1)],[.22,.24],[0,0,1])}function Cn(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var Ui=[.055,.043,.034],Ki=[.05,.04,.032],ji=[.19,.125,.09];function Rn(e,t,o,s,a){let{segs:c,r0:r=2.05,lead:i,board:n,slim:h=[1,1,1,1],edge:l,twist:d,hero:f,rnd:y}=a,m=b=>to((b-r)/(s-r),0,1),g=b=>Xe(...n,m(b)),x=b=>Xe(...l,m(b));for(let b=0;b<4;b++){let A=E=>Xe(...i,m(E))*h[b],S=b*nt/2,v=b%2?-.2:.2,p=(E,L,I)=>{let T=Xe(...d,m(L))*nt/180,R=L<r?T*Gt(1,r,L):T,N=E*Ze(R)+I*yt(R),D=-E*yt(R)+I*Ze(R)+v;return ke(N*Ze(S)-L*yt(S),N*yt(S)+L*Ze(S),D)},z=E=>p(1,E,0).sub(p(0,E,0)),k=(E,L,I,T,R)=>Array.from({length:R+1},(N,D)=>p(E(Xe(I,T,D/R)),Xe(I,T,D/R),L)),M=(E,L,I)=>Array.from({length:I+1},(T,R)=>z(Xe(E,L,R/I))),w=ke(-yt(S),Ze(S),0);e.detail=0,e.color=Ui;let C=ke(Ze(S),yt(S),0);e.beam([0,.5,1].map(E=>ke(-yt(S)*E*s,Ze(S)*E*s,v)),E=>[Xe(.46,.24,E),Xe(.36,.17,E)],C);let _=f?3:1,O=1.85;for(let E=0;E<_;E++){let L=D=>Xe(A(D),g(D),(E+.5)/_),I=D=>(g(D)-A(D))/_+(f?.02:0),T=.8+.4*y();e.color=Ki.map(D=>D*T);let R=O+(f?y()*.12:0),N=s+(f?(y()-.5)*.12:0);e.beam(k(L,.215-.022*E,R,N,c),D=>[I(Xe(R,N,D)),.045],M(R,N,c))}o.detail=0,o.color=ji;let B=Go(8,c*2);o.grid(1,B,(E,L)=>{let I=Xe(r+Bt.from,s+Bt.past,L/B);return{p:p(E?Xe(g(I),x(I),Bt.over):g(I),I,0),u:E,v:L/B}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([w.clone().multiplyScalar(1.72).setZ(v),w.clone().multiplyScalar(1.8).setZ(v)],[.465,.37],C))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([ke(0,0,-.55),ke(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,f?12:6),t){t.detail=.25,t.color=Oa,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let b=0;b<4;b++){let A=b*nt/2+.6;t.pole([Ze(A)*.02,yt(A)*.02,.49],[Ze(A+.5)*.17,yt(A+.5)*.17,.49],.04,.03,5)}}}var ha=Math.PI/180,En={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},Dn=[.195,.135,.107],$i=[.115,.078,.055],Yi=[.2,.12,.085],Xi=[.76,.4,.12],An=[.15,.75,1],Ln=[1,.2,.05],Zi=[.74,.7,.62],Qi=.13;async function Ji(e){let{THREE:t,scene:o,CONFIG:s,params:a,uniforms:c}=e,r=new t.Group;r.name="windmills";let i=e.ground.noise2,n=[],h=t0(e),l=s.CAMERA.position,d=fn({rnd:e.rng("windmill-sailcloth")}),f=new t.DataTexture(d.data,d.width,d.height,t.RGBAFormat);f.wrapS=f.wrapT=t.ClampToEdgeWrapping,f.magFilter=t.LinearFilter,f.minFilter=t.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),f.needsUpdate=!0;let y={value:new t.Vector3(...Zi)},m={value:.3},g={value:.5};for(let v of s.MILLS){let p=s.millFrame(v),z=e.rng(`windmill-${v.id}`),k=En[v.id]??En.mill3,M=v.detail==="hero",w=v.detail==="mid",C=vn(v,k.k,k.cap),_={value:1},O={value:new t.Vector2},B={},E={value:new t.Vector3(0,0,v.radius)},L={value:new t.Vector3(v.x,v.ground,v.z)},I={value:new t.Vector4(C.apothem(2.2)*1.04,C.apothem(C.top)*1.04,C.top,3.4*C.capH)},T={body:An.map(ce=>ce*(k.air??0)),cap:An.map((ce,Re)=>.2*ce*(k.air??0)+.3*Ln[Re]*(k.bleed??0)),yard:[0,0,0],sails:Ln.map(ce=>ce*(k.bleed??0))},R=(ce,Re)=>{var Ue;return B[Ue=`${ce}-${Re}`]??(B[Ue]=s0(e,ce,Re,Re==="sail"?{map:f}:M?h[Re]:null,{uDetail:_,uHaze:O,uSag:E,uAir:{value:new t.Vector3(...T[ce])},uSailColor:y,uSailLight:m,uSailBright:g,uMill:L,uMillShape:I}))},N={body:{},yard:{},cap:{},sails:{}},D=(ce,Re)=>{var et;let Ue=M||Re==="sail"?Re:"plain";return(et=N[ce])[Ue]??(et[Ue]=new ua(z))},F=(ce,Re,Ue,et)=>{let W=D(ce,Re);return W.detail=0,W.shade=null,W.tile=et??1.5,W.color=Ue,W},P=new t.Vector3(l[0]-v.x,0,l[2]-v.z).normalize(),V=new t.Vector3(P.z,0,-P.x),U=M?-.18:0,K=M?-.2:0,X=[V.x*U,V.z*U],ne=[V.x*K,V.z*K],ie=M?{cols:14,rows:44,relief:1}:w?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};yn(F("body","thatch",Dn,2),C,i,{...ie,off:X,tip:ne}),xn(F("body","brick",Yi,2),C,{off:X,cols:M?4:2}),bn(F("body","paint",Xi),C,{off:[X[0]+ne[0],X[1]+ne[1]],front:(v.yawDeg-k.turn)*ha});let oe={n:P,r:V},Se=(ce,Re)=>e.groundHeight(v.x+ce,v.z+Re)-v.ground;if(M){let ce=D("body","paint"),Re=D("body","wood_weathered");kn(ce,D("body","wood_tarred"),Re,C,X,oe),Mn(ce,Re,C,oe,Se)}else Sn(F("yard","wood_weathered"),oe,Se,k.clutter);let _e=M?{slices:44,across:44,relief:1}:w?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},ge=U+K;Tn(F("cap","thatch",M?$i:Dn,2),D("cap","wood_tarred"),D("cap","paint"),C,i,{..._e,dx:ge,hero:M}),zn(D("cap","wood_weathered"),D("cap","wood_tarred"),C,{dx:U,layout:k.tail,hero:M,sides:M?8:w?6:4,fat:M?1.15:w?1:1.15}),(M||w)&&Cn(D("cap","paint"),C,ge),Rn(D("sails","wood_weathered"),M||w?D("sails","paint"):null,D("sails","sail"),v.radius,{segs:M?10:w?5:3,...k.sail,hero:M,rnd:z});let Ce=new t.Group;Ce.name=v.id;let Ee=new t.Group;Ee.rotation.y=k.turn*ha;let He=new t.Group,Ke=new t.Group;Ke.position.set(0,v.hub,s.MILL_HUB_OFFSET),Ke.rotation.x=-p.tilt;let Ae=new t.Group;Ke.add(Ae),He.add(Ke),Ce.add(Ee,He),r.add(Ce);let Ve=0,be=0;for(let[ce,Re]of[["body",Ee],["yard",Ce],["cap",He],["sails",Ae]])for(let Ue in N[ce]){let et=N[ce][Ue];if(!et.pos.length)continue;M&&h[Ue]&&(et.col=et.col.map((G,J)=>G/e0[Ue][J%3]));let W=new t.Mesh(et.geometry(),R(ce,Ue));W.name=`${v.id}-${ce}-${Ue}`,Re.add(W),Ve+=et.triangles,be++}n.push({m:v,f:p,root:Ce,cap:He,sails:Ae,mats:B,uDetail:_,uHaze:O,uSag:E,uMill:L,uMillShape:I,haze:k.haze,triangles:Ve,calls:be,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let x=!1,b=()=>{let v=a.get("mills.select");return v==="All"?n:[n[Number(v.slice(5))-1]]},A=(v,p)=>z=>{if(!x)for(let k of b())k.set[v]=z,p?.(k,z)},S=(v,p,z,k,M)=>a.define({id:`mills.${v}`,tab:"Windmills",label:p,...k,onChange:A(z,M)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...n.map((v,p)=>`Mill ${p+1}`)],onChange(){let v=b()[0].set;x=!0;for(let[p,z]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${p}`)&&a.set(`mills.${p}`,v[z]);x=!1}}),S("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),S("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),S("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),S("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(v,p)=>{for(let z in v.mats)v.mats[z].color.setScalar(p*Fn)}),a.define({id:"mills.sailBrightness",tab:"Windmills",label:"Sail brightness",min:0,max:2,step:.01,value:.5,onChange:v=>g.value=v}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.3,onChange:v=>m.value=v}),S("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(v,p)=>{v.uDetail.value=p;for(let z in v.mats)v.mats[z].normalMap&&v.mats[z].normalScale.setScalar(p)}),{group:r,solids:()=>n.map(v=>{let p=v.uMillShape.value,z=v.sails.matrixWorld.elements;return{foot:v.root.position.toArray(),base:p.x,neck:p.y,top:p.z,cap:p.w,hub:[z[12],z[13],z[14]],axis:[z[8],z[9],z[10]],sails:v.m.radius}}),rotors:n.map(v=>v.sails),stats:n.map(({m:v,triangles:p,calls:z})=>({id:v.id,triangles:p,calls:z})),update(v,p){let z=c.uWindSpeed.value/s.WIND.speed,k=c.uGroundScale.value;for(let M of n){let w=c.uHaze.value.x,C=s.ATMOSPHERE.hazeDensity;M.uHaze.value.set(Math.min(w,C)*M.haze+Math.max(0,w-C),c.uHaze.value.y);let _=M.m.rpm*2*Math.PI/60*M.set.speed*z;M.spin=e.isShot?_*p:(M.spin+_*v)%(2*Math.PI),M.sails.rotation.z=(M.m.bladeDeg+M.set.angle)*ha+M.spin;let O=4*Qi/M.m.radius**2;M.uSag.value.x=-Math.sin(M.sails.rotation.z)*O,M.uSag.value.y=-Math.cos(M.sails.rotation.z)*O,M.cap.rotation.y=M.f.yaw+M.set.turn*ha,M.root.position.set(M.m.x,M.m.ground*k,M.m.z),M.uMill.value.copy(M.root.position)}},dispose(){o.remove(r),r.traverse(v=>v.geometry?.dispose());for(let v of n)for(let p in v.mats)v.mats[p].dispose();for(let v in h)for(let p of Object.values(h[v]))p.dispose();f.dispose()}}}var da=["thatch","brick","wood_tarred","wood_weathered"],e0={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function t0(e){let t={};for(let o of da)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var o0=`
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
}`,a0=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,Fn=.5;function s0(e,t,o,s,a){let c={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",i=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:s&&!r?1:c,metalness:0,...s??{}});(o==="thatch"||o==="plain"||r)&&(i.side=e.THREE.DoubleSide),r&&(i.alphaTest=.5),i.color.setScalar(Fn),i.name=`mill-${o}`;let n=o==="brick",h=(o==="thatch"||o==="plain"||n)&&t!=="sails";return i.onBeforeCompile=l=>{Object.assign(l.uniforms,a),e.addSharedUniforms(l),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${n?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),d.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(d.push(a0),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95 * uSailBright, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?o0:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${d.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},i.customProgramCacheKey=()=>`mill-${t==="sails"}-${h}-${n}-${o.startsWith("wood")}-${r}`,i}var as={};so(as,{create:()=>f0});var xo=Qt(Nt()),ee=(e=0,t=0,o=0)=>new xo.Vector3(e,t,o),_n=ee(0,1,0),zt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,s,a,c=a.flutter||0,r=0,i=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(s.x,s.y,s.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),c,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let n=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,n);let h=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,i,a.fray?-h:h),this.pos.length/3-1}tri(t,o,s){this.index.push(t,o,s)}tube(t,o,s){let a=[],c=ee();for(let r=0;r<t.length;r++){c.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let i=Math.abs(c.y)>.95?ee(1,0,0):ee().crossVectors(c,_n).normalize(),n=ee().crossVectors(c,i).normalize();i.crossVectors(n,c);let h=[];for(let l=0;l<3;l++){let d=l/3*Math.PI*2,f=ee().addScaledVector(i,Math.cos(d)).addScaledVector(n,Math.sin(d));h.push(this.vert(t[r],f.clone().multiplyScalar(o[r]),f,{...s,ref:Math.max(o[0],1e-4)}))}a.push(h)}for(let r=0;r+1<a.length;r++)for(let i=0;i<3;i++){let n=(i+1)%3;this.tri(a[r][i],a[r+1][i],a[r][n]),this.tri(a[r][n],a[r+1][i],a[r+1][n])}}strip(t,o,s){let a=null;for(let c=0;c<t.length;c++){let r={...s,ref:-(s.refWidth??Math.max(o[0],1e-4))},i=s.fray?c/(t.length-1):0,n=[this.vert(t[c],ee(-o[c],0,0),ee(0,0,1),r,void 0,-1,i),this.vert(t[c],ee(o[c],0,0),ee(0,0,1),r,void 0,1,i)];a&&(this.tri(a[0],a[1],n[0]),this.tri(n[0],a[1],n[1])),a=n}}dome(t,o,s,a,c,r){let i=[];for(let n=0;n<=s;n++){let h=r.low+(Math.PI/2-r.low)*n/s,l=[],d=n===s?1:o;for(let f=0;f<d;f++){let y=(f+n*.5)/o*Math.PI*2,[m,g]=a(y,h),x=ee(t.x+Math.cos(y)*Math.cos(h)*m,t.y+Math.sin(h)*g,t.z+Math.sin(y)*Math.cos(h)*m),b=ee(Math.cos(y)*Math.cos(h)/m,Math.max(0,Math.sin(h))/g,Math.sin(y)*Math.cos(h)/m).normalize();l.push(this.vert(x,ee(),b,{...r,ref:1,color:c(x)},void 0,r.soft?1-n/s:0))}i.push(l)}for(let n=0;n<s;n++)for(let h=0;h<o;h++){let l=(h+1)%o,d=i[n+1];this.tri(i[n][h],d[h%d.length],i[n][l]),d.length>1&&this.tri(i[n][l],d[h],d[l])}}blade(t,o,s,a,c=n0){let r=t.length,i=null,n=ee(),h=l=>a.fade?l<1-a.fade?Ua*l/(1-a.fade):Ua+(1-Ua)*(l-1+a.fade)/a.fade:0;for(let l=0;l<r;l++){let d=l/(r-1);n.copy(t[Math.min(l+1,r-1)]).sub(t[Math.max(l-1,0)]).normalize();let f=ee().copy(s).addScaledVector(n,-s.dot(n)).normalize(),y=a.normal||ee().crossVectors(f,n).normalize(),m=(a.flutter||0)*d*d,g={...a,ref:o};if(l===r-1){let x=this.vert(t[l],ee(),y,g,m,0,1);this.tri(i[0],i[1],x)}else{let x=o*c(d),b=[this.vert(t[l],f.clone().multiplyScalar(-x),y,g,m,-1,h(d)),this.vert(t[l],f.clone().multiplyScalar(x),y,g,m,1,h(d))];i&&(this.tri(i[0],i[1],b[0]),this.tri(b[0],i[1],b[1])),i=b}}}leaf(t,o,s,a,c,r){let i=ee().copy(t).addScaledVector(o,a*.42),n=ee().copy(t).addScaledVector(o,a);n.y-=a*.12;let h=ee().copy(s).addScaledVector(o,-s.dot(o)).normalize(),l=r.normal||ee().crossVectors(h,o).normalize(),d={...r,ref:c},f=this.vert(t,ee(),l,d,0),y=this.vert(i,h.clone().multiplyScalar(c),l,d,(r.flutter||0)*.5),m=this.vert(i,h.clone().multiplyScalar(-c),l,d,(r.flutter||0)*.5),g=this.vert(n,ee(),l,d,r.flutter||0);this.tri(f,y,m),this.tri(m,y,g)}build(){let t=new xo.BufferGeometry,o=(s,a,c)=>t.setAttribute(s,new xo.Float32BufferAttribute(a,c));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Ua=.76;function n0(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Qe=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ge=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],Ka=[.27,.185,.128],yo=[.235,.175,.13],jt=[.175,.1,.066],fa=[.225,.15,.1],Io=[.21,.125,.085],r0=[.08,.155,.032],ja=[.105,.165,.04],$a=[.2,.145,.062],Ho=[.08,.118,.03],ro=[.2,.15,.056],Ht=[.27,.155,.078],Ya=[.125,.16,.06],Xa=[.3,.135,.055];var i0=[.085,.066,.046],Pn=[.056,.08,.024],io=[.09,.158,.033],Bn=[.2,.15,.04],Lt=e=>Math.min(1,Math.max(0,e)),No=.55;function Za(e,t,o,s,a,c,r=0,i=1){let n=t()*Math.PI*2,h=t(),l=(h<.6?t.range(0,.18):h<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);h>=.85&&(a*=t.range(.5,.75));let d=a*i*(h<.6?t.range(.05,.08):h<.85?t.range(.07,.1):t.range(.035,.06)),f=h<.6?[.35,.9,1,.3]:[.35,1,.85,.35],y=f.map((m,g)=>{let x=g/(f.length-1);return o.clone().addScaledVector(s,a*x*(1-.3*l*x)).add(ee(Math.cos(n)*a*l*.6*x*x,-a*l*.55*x*x,Math.sin(n)*a*l*.6*x*x))});e.strip(y,f.map(m=>d*m),{...c,soft:.8,fray:i===1,refWidth:d})}function Gn(e,t,o,s,a,c){let r=t()*Math.PI*2,i=t.range(.3,1.9),n=t.range(.4,2.2),h=[0,.5,1].map(l=>ee(o.x+Math.cos(r)*s*(.62*l+.1*l*l),o.y+s*.55*(i*l-n*l*l),o.z+Math.sin(r)*s*(.62*l+.1*l*l)));e.blade(h,a,ee(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...c,soft:No})}function l0(e,t,{x:o=0,z:s=0,H:a=1.8,detail:c=0,plume:r=!0,broken:i=0,leafy:n=1,plumeSize:h=1,open:l,radius:d=[.0032,.0085],glow:f=1,droop:y=0,blur:m=0,tone:g=null,foot:x=null,upright:b=!1,plumeWide:A=1,plumeGlow:S=f}){let v=t(),p=b?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),z=t.range(-Math.PI,Math.PI),k=Math.pow(t(),4)*.2,M=z+t.gauss()*.9,w=g?Ge(g,jt,t()*(x?.2:.5)):Ge(Ge(Ka,yo,t()),jt,Math.pow(t(),1.5)*.9),C=Qe(w,t.range(.68,1.12)),_=x&&Qe(x,t.range(.7,1.15)),O=x?F=>Ge(_,C,Lt((F.y/a-.45)/.5)):C,B=F=>ee(o+a*(p*F*Math.cos(z)+k*F*F*Math.cos(M)),a*F*(1-.5*(p+k)**2),s+a*(p*F*Math.sin(z)+k*F*F*Math.sin(M))),E=[4,3,2][c],L=[ee(o,-.35,s)];for(let F=1;F<=E;F++)L.push(B(F/E));let I=t.range(...d),T=L[L.length-1].clone(),R=B(1).sub(B(.92)).normalize();if(i){let F=B(i),P=t.range(-Math.PI,Math.PI),V=t.range(-.9,.35),U=ee(Math.cos(P),V,Math.sin(P)).normalize(),K=a*(1-i)*.95;L.length=0,L.push(ee(o,-.35,s),B(i*.5),F,F.clone().addScaledVector(U,K*.55),F.clone().addScaledVector(U,K).add(ee(0,-K*.1,0))),T=L[L.length-1].clone(),R=U}let N=L.map((F,P)=>I*(1-.25*(P/(L.length-1))));e.strip(L,N,{color:O,thin:.45*f,phase:v,open:l,soft:No,blur:m});let D=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][c]*n);for(let F=0;F<D;F++){let P=.25+.68*(F+t())/Math.max(1,D);if(i&&P>i)break;Gn(e,t,B(P),t.range(.18,.45)*(1.1-.35*P),I*t.range(.9,1.6),{color:Qe(Ge(Ka,w,g?.9:.6),t.range(.65,1.1)),thin:.8*f,flutter:1,phase:v,open:l,blur:m})}r&&Za(e,t,T,R,t.range(.09,.22)*(a/1.8)*h,{color:Qe(Ge(Io,w,t.range(.2,.7)),t.range(.7,1)),thin:.5*S,flutter:.5,phase:v,open:l,blur:m},y,A)}var Vo=.18;function Qa(e,{stems:t,spread:o,detail:s,H:a=1.8,plumeChance:c=.8,brokenChance:r=.06,leafy:i=1,plumeSize:n=1,vary:h=.16,open:l,radius:d,glow:f,droop:y,blur:m,tone:g,foot:x,upright:b,plumeWide:A,plumeGlow:S}){let v=new zt(Vo,a);for(let p=0;p<t;p++){let z=e()*Math.PI*2,k=t===1?0:Math.sqrt(e())*o,M=a*(1+e.gauss()*h*.7-(e()<.2?e()*.25:0)),w=e()<r?e.range(.4,.82):0;l0(v,e,{x:Math.cos(z)*k,z:Math.sin(z)*k,H:Math.max(a*.45,Math.min(a*1.3,M)),detail:s,plume:e()<c,broken:w,leafy:i,plumeSize:n,open:l,radius:d,glow:f,droop:y,blur:m,tone:g,foot:x,upright:b,plumeWide:A,plumeGlow:S})}return v.build()}function Wo(e,{reeds:t,spread:o,H:s=1.8,vary:a=.25,fan:c=.14,plumeChance:r=.8,plumeSize:i=1,leafy:n=1,tone:h=fa,glow:l=.7,uneven:d=1,radius:f=[.004,.0075],fill:y=3,blur:m=0}){let g=new zt(Vo,s),x=Ge(h,Io,.5);for(let b=0;b<y;b++){let A=e()*Math.PI*2,S=Math.sqrt(e())*o,v=s*e.range(.6,1),p=e()*Math.PI*2,z=e.gauss()*c*1.5,k=Qe(Ge(x,yo,e()*.3),.9+d*e.range(-.15,.15)),M=Qe(Ge(k,jt,.6),.6),w=[0,.5,1].map(C=>ee(Math.cos(A)*S+Math.cos(p)*z*v*C,C?v*C:-.35,Math.sin(A)*S+Math.sin(p)*z*v*C));g.blade(w,e.range(.03,.055),ee(Math.cos(p+1.57),0,Math.sin(p+1.57)),{color:C=>Ge(M,k,Lt(C.y/v)),thin:C=>.1+.5*l*Lt(C.y/v)**2,flutter:.3,phase:e(),normal:ee(Math.cos(A)*.5,.7,Math.sin(A)*.5).normalize(),soft:.8},()=>1)}for(let b=0;b<t;b++){let A=e()*Math.PI*2,S=Math.sqrt(e())*o,v=Math.cos(A)*S,p=Math.sin(A)*S,z=s*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),k=Math.abs(e.gauss())*c+(e()<.12?e.range(1,3)*c:0),M=e()*Math.PI*2,w=Math.pow(e(),3)*e.range(-.6,1.2)*c,C=M+e.gauss()*1.2,_=R=>ee(v+z*(k*R*Math.cos(M)+w*R*R*Math.cos(C)),z*R*(1-.4*R*(k+Math.abs(w))**2),p+z*(k*R*Math.sin(M)+w*R*R*Math.sin(C))),O=Qe(Ge(h,e()<.25?jt:yo,e()*(.3+.8*d)),1+d*e.range(-.2,.2)),B=Qe(Ge(O,jt,.6),.55),E=R=>Ge(B,O,Lt(R.y/z)),L=e(),I=e.range(...f);g.strip([ee(v,-.35,p),_(.5),_(1)],[I,I*.85,I*.6],{color:E,thin:R=>.1+.4*l*Lt(R.y/z)**2,phase:L,soft:No,blur:m});let T=Math.round(e.range(0,2.4)*n);for(let R=0;R<T;R++)Gn(g,e,_(e.range(.4,.92)),e.range(.2,.45),I*e.range(1.1,2),{color:Qe(O,e.range(.7,1.05)),thin:.8*l,flutter:1,phase:L,blur:m});e()<r&&Za(g,e,_(1),_(1).sub(_(.85)).normalize(),e.range(.1,.22)*i,{color:Qe(Ge(Io,O,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*l,flutter:.6,phase:L,blur:m})}return g.build()}function bo(e,{strands:t,spread:o,width:s,H:a=1.8,segs:c=3,vary:r=.2,fan:i=.13,tone:n=fa,glow:h=.7,uneven:l=1,foot:d=.8,tips:f=0,blur:y=0}){let m=new zt(Vo,a),g=x=>x<.55?.65+x*.65:1-(x-.55)*1.5;for(let x=0;x<t;x++){let b=e()*Math.PI*2,A=Math.sqrt(e())*o,S=Math.cos(b)*A,v=Math.sin(b)*A,p=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),z=e.gauss()*i+(e()<.2?e.range(-3,3)*i:0),k=e()*Math.PI*2,M=R=>ee(S+Math.cos(k)*z*p*R*(.5+.5*R),p*R,v+Math.sin(k)*z*p*R*(.5+.5*R)),w=[ee(S,-.35,v)];for(let R=1;R<=c;R++)w.push(M(R/c));let C=Qe(Ge(n,e()<.25?jt:yo,e()*.7),1+l*e.range(-.15,.2)),_=Qe(Ge(C,jt,.5),d),O=R=>Ge(_,C,Lt(R.y/p)),B=R=>.12+h*Math.max(0,R.y/p)**2,E=e(),L=e()*Math.PI,I=ee(Math.cos(L),0,Math.sin(L)),T=ee(S/o,.7,v/o).normalize();m.blade(w,s*e.range(.45,1.3),I,{color:O,thin:B,flutter:.3,phase:E,normal:T,soft:.7,blur:y},g)}for(let x=0;x<f;x++){let b=e()*Math.PI*2,A=Math.sqrt(e())*o,S=a*e.range(.1,.2),v=ee(Math.cos(b)*A,a*e.range(.78,1.04)-S*.4,Math.sin(b)*A);Za(m,e,v,ee(e.gauss()*.12,1,e.gauss()*.12).normalize(),S,{color:Qe(Ge(n,Io,.6),e.range(.75,1)),thin:.5*h,flutter:.5,phase:e(),blur:Math.max(y,.15)},.2)}return m.build()}function Hn(e,{strands:t,spread:o,width:s,H:a=1.8,fan:c=.2,tone:r=fa,glow:i=.3,foot:n=.65,fade:h=.45}){let l=new zt(Vo,a),d=Ge(r,Ge(jt,yo,.75),.35),f=Qe(Ge(d,jt,.5),n),y=ee(0,.8,.6);for(let m=0;m<t;m++){let g=e()*Math.PI*2,x=Math.sqrt(e())*o,b=Math.cos(g)*x,A=Math.sin(g)*x,S=a*e.range(.5,1.1),v=e.gauss()*c,p=C=>ee(b+v*S*C,S*C,A),z=e.range(.88,1.12),k=C=>Qe(Ge(f,d,Lt(C.y/a)),z),M=C=>.12+i*Lt(C.y/a)**2,w=e.gauss()*.35;l.blade([ee(b,-.35,A),p(.4),p(.8),p(1)],s*e.range(.6,1.4),ee(Math.cos(w),0,Math.sin(w)),{color:k,thin:M,flutter:.3,phase:e(),normal:y,blur:.3,fade:h},()=>1)}return l.build()}function Ja(e,{tufts:t,spread:o,H:s=1.8,from:a=.45,glow:c=.75,size:r=1}){let i=new zt(Vo,s);for(let n=0;n<t;n++){let h=e()*Math.PI*2,l=Math.sqrt(e())*o,d=ee(Math.cos(h)*l,s*(a+(1.02-a)*Math.sqrt(e())),Math.sin(h)*l),f=e.range(.09,.2)*r,y=f*e.range(.22,.38),m=e()*Math.PI*2,g=e.range(.25,1.3),x=ee(Math.cos(m)*Math.sin(g),Math.cos(g),Math.sin(m)*Math.sin(g)),b=[0,.5,1].map(S=>d.clone().addScaledVector(x,f*S).add(ee(0,-f*.25*g*S*S,0))),A=Qe(Ge(Io,e()<.5?fa:yo,e.range(.1,.8)),e.range(.5,1.3));i.strip(b,[y*.6,y,y*.45],{color:A,thin:.5*c,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:y})}return i.build()}function Oo(e,{blades:t,spread:o,H:s,halfWidth:a,segs:c=2,flex:r=.05,dry:i=.15,arch:n=.6,glow:h=.45,blur:l=0}){let d=new zt(r,s);for(let f=0;f<t;f++){let y=e()*Math.PI*2,m=Math.sqrt(e())*o,g=y+e.gauss()*.7,x=s*e.range(.45,1.05),b=x*n*e.range(.15,1.1),A=[];for(let p=0;p<=c;p++){let z=p/c;A.push(ee(Math.cos(y)*m+Math.cos(g)*b*z*z,x*(z*1.12-.12*z*z-b/x*.22*z*z)-(p===0?.06:0),Math.sin(y)*m+Math.sin(g)*b*z*z))}let S=e()<i?Ge($a,ja,e()*.7):Ge(r0,ja,e()*.7),v=ee(-Math.sin(g),e.range(-.3,.3),Math.cos(g)).applyAxisAngle(_n,e.gauss()*.6);d.blade(A,a*e.range(.7,1.25),v,{color:Qe(S,e.range(.75,1.2)),thin:h,flutter:.35,phase:e()*.35,soft:No,blur:l})}return d.build()}function es(e,{R:t,blades:o,bladeLength:s,halfWidth:a,H:c=.07,comb:r=.6,tall:i=.1,sides:n=6,flex:h=.09,tipGlow:l=1,floor:d=1,dry:f=0,blur:y=0,rim:m=0,green:g=1}){let x=new zt(h,c+s),b=[io[0]*.85,io[1]*.85*g,io[2]*.85],A=Qe(b,d),S=[e()*6.283,e()*6.283],v=p=>[t*(1+.16*Math.sin(2*p+S[0])+.1*Math.sin(3*p+S[1])),c];x.dome(ee(),n,1,v,()=>A,{low:-.5,thin:0,phase:0,open:-1,soft:m});for(let p=0;p<o;p++){let z=e()*Math.PI*2,k=Math.sqrt(e())*t,M=ee(Math.cos(z)*k,c*.5*(1-(k/t)**2),Math.sin(z)*k),w=e()<i,C=s*(w?e.range(1.2,1.9):e.range(.5,1.15)),_=e.gauss()*1.2,O=w?e.range(.1,.4):r*e.range(.5,1.3),B=[0,.5,1].map(I=>ee(M.x+Math.cos(_)*C*O*I,M.y+C*(I-.45*O*I*I),M.z+Math.sin(_)*C*O*I)),E=e()<f?Qe(Ge($a,io,e.range(.4,.75)),.85):Qe(b,e.range(.7,1.3)*(w?1.06:1)),L=Ge(E,Bn,e.range(.2,.6)*l);x.blade(B,a*e.range(.7,1.3),ee(-Math.sin(_),e.range(-.3,.3),Math.cos(_)),{color:I=>Ge(E,L,Lt((I.y-M.y)/(C*.8))**2),thin:w?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:y})}return x.build()}function In(e,{R:t,H:o,blades:s,bladeLength:a,halfWidth:c,sides:r=6,dry:i=.08,flex:n=.12}){let h=o+a*.7,l=new zt(n,h),d=m=>-(.3+.7*Lt(m.y/h)),f=[e()*6.283,e()*6.283],y=m=>[t*(1+.22*Math.sin(2*m+f[0])+.14*Math.sin(3*m+f[1])),o];l.dome(ee(),r,2,y,()=>Qe(io,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:d,soft:.8});for(let m=0;m<s;m++){let g=e()*Math.PI*2,x=Math.sqrt(e()),b=ee(Math.cos(g)*x*t*.9,o*.7*(1-x*x),Math.sin(g)*x*t*.9),A=g+e.gauss()*.9,S=a*e.range(.4,1.25),v=.25+.75*x*e(),p=[0,.5,1].map(M=>ee(b.x+Math.cos(A)*S*v*M,b.y+S*(M-.5*v*M*M),b.z+Math.sin(A)*S*v*M)),z=Qe(e()<i?Qe(Ge($a,io,e.range(.3,.7)),.8):Ge(io,ja,e()*.3),e.range(.6,1.3)),k=Ge(z,Bn,e.range(.2,.6));l.blade(p,c*e.range(.7,1.4),ee(-Math.sin(A),e.range(-.3,.3),Math.cos(A)),{color:M=>Ge(z,k,Lt((M.y-b.y)/(S*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:d,soft:.5})}return l.build()}var c0={scrub:{core:Ho,blade:[Ho,Ge(Ho,ro,.6)],dry:Ge(ro,Ht,.5)},murky:{core:Ge(Ho,Ht,.3),blade:[Ge(Ho,Ht,.25),Ge(ro,Ht,.45)],dry:Ge(ro,Ht,.6)},withered:{core:Qe(Ht,.55),blade:[Ge(ro,Ht,.6),Ht],dry:Ka}},u0=.35;function qo(e,{R:t,H:o,blades:s,sides:a,rings:c,halfWidth:r,segs:i,bladeLength:n,dry:h=.06,flex:l=.05,upright:d=0,tones:f="scrub",glow:y=.5}){let m=c0[f],g=new zt(l,o+n*(.6+.4*d)),x=[e()*6.283,e()*6.283],b=S=>[t*(1+.16*Math.sin(2*S+x[0])+.1*Math.sin(3*S+x[1])),o];g.dome(ee(),a,c,b,S=>Qe(m.core,(.5+.3*Math.max(0,S.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let A=.75*(1-.7*d);for(let S=0;S<s;S++){let v=e()*Math.PI*2,p=Math.asin(Math.pow(e(),.8)),z=ee(Math.cos(v)*Math.cos(p),Math.sin(p)+u0,Math.sin(v)*Math.cos(p)).normalize(),k=ee(Math.cos(v)*Math.cos(p)*t*.9,Math.sin(p)*o*.8,Math.sin(v)*Math.cos(p)*t*.9),M=v+e.gauss()*.8,w=n*e.range(.45,1.2),C=e.range(.35,.95)+.5*d,_=[];for(let B=0;B<=i;B++){let E=B/i;_.push(ee(k.x+Math.cos(M)*w*A*E,k.y+w*(C*E-.55*(1-.7*d)*E*E),k.z+Math.sin(M)*w*A*E))}let O=e()<h?Ge(m.dry,m.blade[1],e()*.6):Ge(m.blade[0],m.blade[1],e());g.blade(_,r*e.range(.7,1.3),ee(-Math.sin(M),e.range(-.3,.3),Math.cos(M)),{color:Qe(O,e.range(.92,1.08)),thin:B=>.2+y*Math.max(0,B.y/g.height),flutter:.35,phase:e()*.3,normal:z,soft:No})}return g.build()}function Nn(e,{H:t,R:o,body:s,stems:a,leaves:c,whips:r,leafSize:i=.12,detail:n=0,tree:h=!1,brown:l=0,extra:d=null}){let f=new zt(-t,t),y=[],m=(T,R,N,D)=>y.push({p:T,d:R,size:N,young:D}),g=T=>{let R=Math.min(1,Math.hypot(T.x,T.z)/o),N=Math.min(1,Math.max(0,T.y/(t*s)));return Math.min(1,.6+.3*N*N+.1*R+(T.y>t*s?.35:0))},x=[];for(let T=0;T<7;T++)x.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let b=T=>{let R=0,N=0,D=0;for(let[F,P,V]of x){let U=Math.exp(5*(Math.cos(T-F)-1));R+=P*U,N+=V*U,D+=U}return[R/D,N/D]},A=[0,1,2,3].map(()=>e()*6.283),S=T=>.5+.28*Math.sin(T.x*4.4/o+A[0])*Math.sin(T.y*6/t+A[1])+.22*Math.sin(T.z*7/o+A[2]+T.y*1.9);function v(T,R,N,D,F,P,V=.13){let U=F===0?5:F===1?3:2,K=[T.clone()],X=R.clone(),ne=T.clone();for(let Se=0;Se<U;Se++)X.add(ee(e.gauss()*V,P*e.range(.4,1.2),e.gauss()*V)).normalize(),ne.addScaledVector(X,N/U),K.push(ne.clone());let ie=K.map((Se,_e)=>D*(1-.72*(_e/U))),oe={color:Qe(i0,e.range(.8,1.2)),thin:0,phase:.1,open:g};return F===0&&n===0?f.tube(K,ie,oe):f.strip(K,ie,oe),K}let p=(T,R)=>{let N=Math.min(.9999,R)*(T.length-1),D=Math.floor(N);return T[D].clone().lerp(T[D+1],N-D)},z=(T,R)=>{let N=Math.min(T.length-2,Math.floor(R*(T.length-1)));return T[N+1].clone().sub(T[N]).normalize()},k=(T,R,N,D,F)=>{for(let P=0;P<R;P++){let V=N+(1-N)*e(),U=z(T,V).multiplyScalar(.6).add(ee(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();m(p(T,V),U,D*e.range(.65,1.3),F)}},M=[];if(h){let T=v(ee(0,-.2,0),ee(.05,1,.03),t*.8,.075,0,.1);for(let R=0;R<a;R++){let N=.22+.76*((R+e()*.6)/a),D=R*2.4+e.gauss()*.3,F=(.5+.55*Math.sin(Math.PI*Math.min(1,N*1.05)))*(1+.4*Math.cos(D-2.6));M.push(v(p(T,N),ee(Math.cos(D),.75,Math.sin(D)).normalize(),o*F*e.range(.85,1.2),.024,1,.13))}}else for(let T=0;T<a;T++){let R=T/a*6.283+e.gauss()*.4,N=e.range(.15,.85),[D,F]=b(R),P=ee(Math.cos(R)*Math.sin(N),Math.cos(N),Math.sin(R)*Math.sin(N)),V=Math.min(t*s*F/Math.max(.35,Math.cos(N)),o*D/Math.max(.2,Math.sin(N)))*e.range(.85,1.05);M.push(v(ee(Math.cos(R)*.2,-.2,Math.sin(R)*.2),P,V,e.range(.018,.034),0,.05))}let w=[];for(let T of M){let R=h?5:n===0?6:3;for(let N=0;N<R;N++){let D=.3+.7*((N+e())/R),F=e()*6.283,P=z(T,D).add(ee(Math.cos(F),.35,Math.sin(F)).multiplyScalar(.8)).normalize(),V=v(p(T,D),P,(h?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);w.push(V)}}let C=[];for(let T=0;T<r;T++){let R=e()*6.283,[N,D]=b(R),F=Math.sqrt(e()),P=ee(Math.cos(R)*F*o*N*.9,t*s*D*Math.sqrt(1-.8*F*F)*.8,Math.sin(R)*F*o*N*.9),V=(t-P.y)*(1-.45*F*F)*(.35+.65*D)*(.15+.85*Math.pow(e(),1.5)),U=.15+.45*F,K=v(P,ee(Math.cos(R)*U+e.gauss()*.22,1,Math.sin(R)*U+e.gauss()*.22).normalize(),Math.max(.3,V),.007,1,.05,.3);C.push(K);let X=e.int(1,3);for(let ne=0;ne<X;ne++){let ie=v(p(K,e.range(.2,.8)),ee(e.gauss()*.8,.8,e.gauss()*.8).normalize(),V*e.range(.22,.5),.004,2,.12,.3);C.push(ie),e()<.5&&C.push(v(p(ie,e.range(.3,.8)),ee(e.gauss()*.8,.7,e.gauss()*.8).normalize(),V*e.range(.1,.25),.003,2,.12,.3))}}let _=Math.round(c*(h?0:n===0?.5:.2)),O=Math.round(c*(h?.4:.1));for(let T=0;T<O/5;T++)k(e.pick(w),5,h?.4:.25,i,!1);if(C.length)for(let T=0;T<_;T++){let R=p(e.pick(C),Math.min(.99,.2+.8*Math.sqrt(e())));m(R.add(ee(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),ee(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),i*e.range(.8,1.7),!0)}if(h)for(let T=0;T<c*.6;T++){let R=ee(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));m(ee(R.x*o*.95,t*.64+R.y*t*.34,R.z*o*.95),ee(e.gauss(),e.gauss(),e.gauss()).normalize(),i*e.range(.6,1.3),!0)}let B=h?ee(0,t*.52,0):ee(0,.1,0),E=c-y.length;for(let T=0;T<E&&!h;T++){let R=e()*6.283,[N,D]=b(R),F=Math.asin(Math.pow(e(),.8)),P=.78+.3*e()+.05*e.gauss(),V=t*s*D,U=ee(B.x+Math.cos(R)*Math.cos(F)*o*N*P,B.y+Math.sin(F)*V*P,B.z+Math.sin(R)*Math.cos(F)*o*N*P);m(U,ee(Math.cos(R)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(R)+e.gauss()*.7).normalize(),i*e.range(.9,1.6),!1)}if(!h){let T=R=>{let[N,D]=b(R),F=n===0?e.range(.76,.9):e.range(.62,.72);return[o*N*F,t*s*D*F]};f.dome(B,n===0?14:10,n===0?5:3,T,()=>Qe(Ge(Pn,ro,l*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:R=>g(R)*.85})}let L=f.index.length;for(let T=y.length-1;T>0;T--){let R=Math.floor(e()*(T+1));[y[T],y[R]]=[y[R],y[T]]}let I=(T,R)=>{let N=g(T.p),F=ee((T.p.x-B.x)/o,(T.p.y-B.y)/(t*s*(h?.4:1)),(T.p.z-B.z)/o).normalize().add(ee(R.gauss(),R.gauss(),R.gauss()).multiplyScalar(h?.4:.2)).normalize(),P=S(T.p);f.leaf(T.p,T.d,ee(R.gauss(),R.gauss(),R.gauss()),T.size,T.size*R.range(.26,.42),{normal:F,color:Qe(Ge(Pn,ro,h?.3+.3*P:Math.min(1,l+P*P*.22)),R.range(.93,1.07)*(.9+.2*P)),thin:h?.6:.04+.22*Math.min(1,Math.max(0,(T.p.y/t-s)*4)),flutter:.6,phase:R()*.5,open:N})};for(let T of y)I(T,e);if(d){let T=o*.09;for(let R=0;R<d.leaves;R++){let N=d.rnd.pick(y),D=N.p.clone().add(ee(d.rnd.gauss()*T,d.rnd.gauss()*T,d.rnd.gauss()*T));I({...N,p:D,d:N.d.clone().add(ee(d.rnd.gauss(),d.rnd.gauss(),d.rnd.gauss()).multiplyScalar(.5)).normalize()},d.rnd)}}return{geometry:f.build(),branchIndexCount:L}}var ts=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function Vn(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegBendTall:{value:.25},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},s={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),c=r(!0);return{material:a,sprite:c,uniforms:o,clumpUniforms:s};function r(i){let n=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return n.name=i?"plant clumps":"plants",i&&(n.defines={...n.defines,KD_SPRITE:1}),n.onBeforeCompile=h=>{e.addSharedUniforms(h),Object.assign(h.uniforms,o),i&&Object.assign(h.uniforms,s);let l=(y,m,g)=>{if(!y.includes(m))throw new Error(`plant material: shader part not found: ${m}`);return y.replace(m,g)},d=h.vertexShader;d=l(d,"#include <common>",`#include <common>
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
`),d=l(d,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, kdTravel, kdPhase, kdGust, uMoved.x);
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
${ts("vSoft")}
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
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),h.fragmentShader=f},n.customProgramCacheKey=()=>i?"kd-plant-clumps-3":"kd-plants-5",n}}var Ct=128;function os(e,t,o,s=0){let a=t.attributes.position,c=t.attributes.aSide,r=t.index.array,i=a.count,n=new Int32Array(i);for(let g=0;g<i;g++)n[g]=g;let h=g=>{for(;n[g]!==g;)n[g]=n[n[g]],g=n[g];return g};for(let g=0;g<r.length;g+=3){let x=h(r[g]);n[h(r[g+1])]=x,n[h(r[g+2])]=x}let l=new Float32Array(c.array),d=new Float32Array(a.array),f=new Uint8Array(i);for(let g=0;g<i;g++)Math.abs(l[g*3])+Math.abs(l[g*3+1])+Math.abs(l[g*3+2])>1e-9&&(f[h(g)]=1);let y=new Uint8Array(i);for(let g=s;g<r.length;g++)y[r[g]]=1;for(let g=0;g<i;g++)if(y[g])if(f[h(g)])for(let x=0;x<3;x++)d[g*3+x]+=(o-1)*l[g*3+x],l[g*3+x]*=o;else s||(d[g*3]*=o,d[g*3+2]*=o);let m=Co(e,t);return m.setAttribute("position",new e.BufferAttribute(d,3)),m.setAttribute("aSide",new e.BufferAttribute(l,3)),m.computeBoundingSphere(),m.computeBoundingBox(),m}function Wn(e,t,o,s,a,c){let r=[],i=[Array.from(e)];for(;i.length;){let n=i.pop(),h=1/0,l=-1/0,d=1/0,f=-1/0;for(let x of n)h=Math.min(h,t[x]),l=Math.max(l,t[x]),d=Math.min(d,o[x]),f=Math.max(f,o[x]);let y=(d+f)/2,m=(l-h)/a(y),g=(f-d)/c(y);if(n.length>1&&(n.length>1.5*s(y)||m>1||g>1)){let x=m>=g?t:o;n.sort((A,S)=>x[A]-x[S]||A-S);let b=n.length>>1;i.push(n.slice(0,b),n.slice(b))}else r.push(n)}return r}function On(e,t,o,s){let{xs:a,ys:c,zs:r,sizes:i}=t,n=o.length,h=0,l=0,d=0,f=0,y=0;for(let T of o)h+=a[T]/n,l+=r[T]/n,d+=c[T]/n,f+=i[T*2]/n,y+=i[T*2+1]/n;let m=Math.hypot(h-e.x,l-e.z)||1,g=(h-e.x)/m,x=(l-e.z)/m,b=-x,A=g,S=1/0,v=-1/0,p=1/0,z=-1/0,k=0,M=0,w=0,C=0;for(let T of o){let R=(a[T]-h)*b+(r[T]-l)*A,N=(a[T]-e.x)*g+(r[T]-e.z)*x;S=Math.min(S,R),v=Math.max(v,R),p=Math.min(p,N),z=Math.max(z,N),k+=R*R,M+=R*(c[T]-d),w+=(N-m)*(N-m),C+=(N-m)*(c[T]-d)}let _=(T,R)=>Math.max(-R,Math.min(R,T)),O=_(M/(k+.3*n),.4),B=_(C/(w+.3*n),.4),E=d-B*(m-p),L=Math.atan2(e.y-E,p),I=(s.max.y-Math.min(0,s.min.y))*y;return{n,x:e.x+g*p,y:E,z:e.z+x*p,fx:g,fz:x,ax:b,az:A,front:p,spread:v-S,deep:z-p,sx:f,sy:y,pitch:L,lieAcross:O,rise:I+(z-p)*Math.max(0,Math.sin(L)+B)}}function qn(e,t){let{THREE:o,renderer:s,groundHeight:a}=e,c=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),i={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},n=new o.ShaderMaterial({uniforms:i,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${ts("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),h=null,l=null,d=0,f=new o.Matrix4,y=new o.Color;function m(x){if(h&&x<=d)return!1;for(let A of[h,l])A&&A.dispose();d=Math.max(8,Math.ceil(x/8)*8);let b={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};h=new o.WebGLArrayRenderTarget(Ct,Ct,d,{...b,type:o.HalfFloatType}),l=new o.WebGLArrayRenderTarget(Ct,Ct,d,{...b,type:o.UnsignedByteType});for(let A of[h,l])A.texture.wrapS=o.RepeatWrapping,A.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=h.texture,t.tClumpB.value=l.texture,!0}function g(x,b,A,S,v,p,z,k){h.texture.generateMipmaps=l.texture.generateMipmaps=k;let{xs:M,ys:w,zs:C,matrices:_,data:O}=A,B=S.length,E=Co(o,b);E.setDrawRange(0,Math.min(b.index.count,z));let L=new o.InstancedMesh(E,n,B),I=new Float32Array(B*4),T=new Float32Array(B*3),R=0,N=v.pitch,D=[v.fx*Math.cos(N),-Math.sin(N),v.fz*Math.cos(N)],F=[v.fx*Math.sin(N),Math.cos(N),v.fz*Math.sin(N)],P=b.attributes.position.array,V=p*v.front,U=0,K=1/0,X=-1/0,ne=0;S.forEach((ge,Ce)=>{f.fromArray(_,ge*16),f.elements[12]=M[ge]-v.x,f.elements[13]=w[ge]-v.y,f.elements[14]=C[ge]-v.z,L.setMatrixAt(Ce,f),I.set(O.subarray(ge*4,ge*4+4),Ce*4),R+=O[ge*4+1]/B;let Ee=a(M[ge],C[ge]),He=(a(M[ge]+.4,C[ge])-a(M[ge]-.4,C[ge]))/.8,Ke=(a(M[ge],C[ge]+.4)-a(M[ge],C[ge]-.4))/.8;T.set([Ee-v.y-He*(M[ge]-v.x)-Ke*(C[ge]-v.z),He,Ke],Ce*3);let Ae=f.elements;for(let Ve=0;Ve<P.length;Ve+=3){let be=Ae[0]*P[Ve]+Ae[4]*P[Ve+1]+Ae[8]*P[Ve+2]+Ae[12],ce=Ae[2]*P[Ve]+Ae[6]*P[Ve+1]+Ae[10]*P[Ve+2]+Ae[14],Re=be*v.ax+ce*v.az,Ue=Ae[1]*P[Ve]+Ae[5]*P[Ve+1]+Ae[9]*P[Ve+2]+Ae[13]-v.lieAcross*Re,et=be*F[0]+Ue*F[1]+ce*F[2];U=Math.max(U,Math.abs(Re)),K=Math.min(K,et),X=Math.max(X,et),ne=Math.max(ne,Math.hypot(be,Ue,ce))}}),U+=V+.02,K-=V*.5+.01,X+=V+.02,E.setAttribute("iPlant",new o.InstancedBufferAttribute(I,4)),E.setAttribute("iGround",new o.InstancedBufferAttribute(T,3)),L.frustumCulled=!1,c.add(L);let ie=ne+10;r.left=-U,r.right=U,r.bottom=K,r.top=X,r.near=.01,r.far=2*ie,r.position.set(-D[0]*ie,-D[1]*ie,-D[2]*ie),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),i.uBakeToCam.value.set(-D[0],-D[1],-D[2]),i.uBakeWidth.value=V,i.uBakeTone.value=R,i.uBakeLie.value.set(v.ax,v.az,v.lieAcross);let oe=s.getRenderTarget(),Se=s.getClearAlpha();s.getClearColor(y),s.setClearColor(0,0);for(let ge of[0,1])i.uBakeMode.value=ge,s.setRenderTarget(ge?l:h,x),s.clear(),s.render(c,r);s.setRenderTarget(oe),s.setClearColor(y,Se),c.remove(L);for(let ge of Object.keys(E.attributes))ge!=="iPlant"&&ge!=="iGround"&&E.deleteAttribute(ge);E.setIndex(null),E.dispose(),L.dispose();let _e=Math.cos(N);return{w:2*U,h:(X-K)/_e,y0:K/_e}}return{reserve:m,bake:g,read(x){let b=new Uint8Array(Ct*Ct*4),A=s.getRenderTarget();s.setRenderTarget(l,x),s.readRenderTargetPixels(l,0,0,Ct,Ct,b);let S=new Uint16Array(Ct*Ct*4);return s.setRenderTarget(h,x),s.readRenderTargetPixels(h,0,0,Ct,Ct,S),s.setRenderTarget(A),{aux:b,color:S}},get layers(){return d},dispose(){for(let x of[h,l])x&&x.dispose();h=l=null,d=0,n.dispose()}}}function Un(e){let o=[],s=[],a=[],c=[],r=[],i=[],n=[],h=[];for(let f=0;f<3;f++){let y=f/2;for(let m of[-1,1])o.push(m*.5,y,0),s.push(0,0,1),a.push(1,1,1),c.push(m*.5,0,0),r.push(y,0,0,0),i.push(0,-.5,1),n.push(m,0,0);if(f){let m=(f-1)*2;h.push(m,m+1,m+2,m+2,m+1,m+3)}}let l=new e.BufferGeometry,d=(f,y,m)=>l.setAttribute(f,new e.Float32BufferAttribute(y,m));return d("position",o,3),d("normal",s,3),d("color",a,3),d("aSide",c,3),d("aBend",r,4),d("aMisc",i,3),d("aSoft",n,3),l.setIndex(h),l.computeBoundingSphere(),l.computeBoundingBox(),l}var Tt=Math.PI/180,kt=1.8,ko=3,h0=4.5,d0=3e3;async function f0(e){let{THREE:t,scene:o,CONFIG:s,params:a}=e,{LAYOUT:c,MILLS:r,CAMERA:i}=s,{noise2:n,millLandDistance:h,shoreWobble:l,pathMask:d}=e.ground,f=e.groundHeight,{material:y,sprite:m,uniforms:g,clumpUniforms:x}=Vn(e);e.applyHaze(y),e.applyHaze(m);let b=new t.Group;b.name="vegetation";let A=[],S=[],v={leftMass:0,bedPlumes:0},p=(u,H,q)=>{let Y=Math.min(1,Math.max(0,(q-u)/(H-u)));return Y*Y*(3-2*Y)},z=(u,H)=>Math.atan2(-u,-H)/Tt,k=(u,H,q=7)=>r.every(Y=>Math.hypot(u-Y.x,H-Y.z)>q),M=new t.Matrix4,w=new t.Quaternion,C=new t.Quaternion,_=new t.Euler,O=new t.Vector3,B=new t.Vector3,E=[];function L(u,H,q,{density:Y,layer:ve=e.LAYERS.BOTH,rnd:$,keepOrder:ue=!1,over:de=kt,leaves:fe=null,share:Fe=null}){if(!q.length)return;if(!ue)for(let j=q.length-1;j>0;j--){let Z=Math.floor($()*(j+1));[q[j],q[Z]]=[q[Z],q[j]]}let Ie=new Float32Array(q.length*16),ae=new Float32Array(q.length*4),we=new Float32Array(q.length),se=new Float32Array(q.length),le=new Float32Array(q.length),te=new Float32Array(q.length*2);q.forEach((j,Z)=>{_.set(j.tz||0,0,-(j.tx||0)),w.setFromEuler(_),C.setFromAxisAngle(t.Object3D.DEFAULT_UP,j.yaw),w.multiply(C),M.compose(O.set(j.x,j.y??f(j.x,j.z),j.z),w,B.set(j.s,j.s*(j.sy||1),j.s)),M.toArray(Ie,Z*16),we[Z]=O.x,se[Z]=O.y,le[Z]=O.z,te[Z*2]=B.x,te[Z*2+1]=B.y,ae[Z*4]=$(),ae[Z*4+1]=j.c??$.range(-1,1),ae[Z*4+2]=j.g??$.range(-.4,.4),ae[Z*4+3]=j.open??1}),H.boundingSphere||H.computeBoundingSphere(),H.boundingBox||H.computeBoundingBox(),E.push({name:u,geometry:H,inst:{n:q.length,matrices:Ie,data:ae,xs:we,ys:se,zs:le,sizes:te},density:Y,layer:ve,over:de,leaves:fe,share:Fe,id:E.length})}let I=new Set(["iPlant","iClump","iLie"]),T=[];function R(u,H,q,Y,ve,$,ue,de=null){let{matrices:fe,data:Fe,xs:Ie,ys:ae,zs:we,sizes:se}=Y,le=H.boundingSphere,te=H.index.count/3/ue.over,j=(Le,me,ye)=>(Math.hypot(le.center.x,le.center.z)+le.radius)*Math.max(se[Le*2],se[Le*2+1]*.35*me)*(1+ye)+.3,Z=(Le,me)=>{let ye=ve[Le],[Oe,Pe]=Jo(e.eye,Ie[ye],we[ye]),ft=j(ye,1,.3),lt=ft<Pe?Math.asin(ft/Pe):Math.PI;me[0]=Oe-lt,me[1]=Oe+lt,me[2]=Pe-ft},Me=Le=>{let me=Co(t,H),ye=new t.InstancedMesh(me,q,Le.length),Oe=new Float32Array(Le.length*4);Le.forEach((Pe,ft)=>{ye.setMatrixAt(ft,M.fromArray(fe,Pe*16)),Oe.set(Fe.subarray(Pe*4,Pe*4+4),ft*4)}),me.setAttribute("iPlant",new t.InstancedBufferAttribute(Oe,4));for(let[Pe,ft,lt]of de||[]){let mt=new Float32Array(Le.length*lt);Le.forEach((Q,re)=>mt.set(ft.subarray(Q*lt,Q*lt+lt),re*lt)),me.setAttribute(Pe,new t.InstancedBufferAttribute(mt,lt))}return ye.name=u,ye.layers.set($),ye.computeBoundingSphere(),ye.userData.ranks=Le,b.add(ye),T.push(ye),ye},pe=(Le,me)=>{Le.bound=(ye,Oe,Pe)=>{let ft=1/0,lt=-1/0;for(let mt of me){let Q=(le.center.y+le.radius)*se[mt*2+1]*ye;ft=Math.min(ft,ae[mt]-le.radius*se[mt*2+1]),lt=Math.max(lt,Math.max(ae[mt],0)*Pe+Q*(1+Oe))}Le.block=za(e.eye,mt=>{for(let Q of me)mt(Ie[Q],we[Q],j(Q,ye,Oe))},ft-.3,lt+.3)},S.push(Le)},Te=Ta(ve.length,Z,te,d0).map(Le=>Le.map(me=>ve[me])),$e=Te.map(Me);if(Te.length===1)pe(e.culler.add($e[0],null),Te[0]);else{let Le=Me(ve);e.culler.addSet(Le,$e.map(me=>({mesh:me,block:null}))).forEach((me,ye)=>pe(me,Te[ye])),$e.unshift(Le)}return A.push({...ue,name:u,meshes:$e}),$e}let N=(u,H,q)=>{let Y=Array.from({length:H},()=>[]);for(let ve of u)Y[Math.floor(q()*H)].push(ve);return Y};function D(u,H,q=.1,Y=.05){return u.tx=(n(u.x*.55+3,u.z*.55+40)-.5)*2*q+H.gauss()*Y,u.tz=(n(u.x*.55+71,u.z*.55+9)-.5)*2*q+H.gauss()*Y,u}let F=(u,H)=>c.dike.xWater+l(u,H)*.35;function P(u,H){let q=F(u,H)-u,Y=n(u*.33+12,H*.21+5),ve=n(u*.9+60,H*.75+33),$=(p(.4,.7,n(u*.3+31,H*.5+77))*2.1+.35*ve+.9*n(u*1.7+19,H*.9+4)-.3)*p(-24,-42,H)-.3*p(-34,-20,H),ue=p(-12,-17,H),de=-.35-$+ue*((n(H*.35+5,3.3)-.5)*.9+(n(H*1.1+1,7.7)-.5)*.5-1.2*p(.55,.8,n(H*.23+3,9.5))),fe=1.25+(Y-.5)*1+(ve-.5)*.6,Fe=.3+.7*p(.2,.45,ve),Ie=1-p(de-.2,de+.5,q),ae=p(de-.35,de+.2,q)*(1-.8*p(fe*.4,fe+.5,q))*(1-p(fe+.6,fe+1.8,q))*Fe*(1-.75*Ie*p(.4,.62,n(u*1.2+13,H*1.1+8))),we=Math.hypot(u-i.position[0],H-i.position[2]),se=q-fe,le=2.2+6.8*(1-p(18,26,we)),te=.6+.6*n(u*.17+40,H*.13+8)+.4*(Y-.5),j=1+(1-p(13,21,we))*Math.exp(-Math.max(0,se)/1.5),Z=25*Math.exp(-Math.max(0,se)/1.9)*j*p(0,.8,se)*(1-p(le-1.2,le,se))*te*(1-p(30,37,z(u,H)))*(.85+.15*p(34,27,z(u,H))),Me=ue*(1-p(de-1.3,de-.1,q)**2)*p(de-1.5,de-1.2,q)*p(.35,.7,n(u*.8+3,H*.45+91));return{d:q,D:we,out:se,dense:ae,loose:Z,stray:Me,over:Ie,land:de}}let V=(u,H)=>(1.3+.4*n(u*.4+7,H*.3+21)+.3*n(u*1.5+41,H*1.2+2)**2)*(.88+.24*n(u*2.1+3,H*.9+57))*(.74+.32*n(H*.3+3,5.5)+.2*n(H*.08+11,2.5))*(1-.5*p(-50,-120,H));function U(){let u=e.rng("reed-belt"),H=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],q={};for(let se of H){let le=[],te=[],j=[],pe=(se.z1-se.z0)*11.8,Te=Math.max(se.dense,se.loose*30),$e=Math.round(pe*Te*kt);for(let Le=0;Le<$e;Le++){let me=u.range(-13,-1.2),ye=u.range(se.z0,se.z1),Oe=u()*Te,Pe=P(me,ye),ft=.85*Math.max(0,-f(me,ye)),lt=1-.16*p(-22,-12,ye);if(Oe<se.dense*Pe.dense){let mt=(Math.min(2,lt*V(me,ye))*(1-.3*p(.2,1.2,-Pe.d)-.15*p(-.3,1.2,Pe.out))+ft)/2.1,Q=n(me*1.3+90,ye*.9+14),re=u()<.1?u.range(1.08,1.2):1,ze=(2.05+ft+1.5*p(12,18,Pe.D))/2.4,he=D({x:me,z:ye,s:Math.min(ze,mt*u.range(.8,1.1)*re),yaw:u()*6.283,thin:Pe.out>-.45,open:.5+.2*p(-.6,.6,Pe.out),c:u.gauss()*.25+(Q-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);he.tx+=Pe.over*u.range(.05,.4),le.push(he)}else if(Oe<se.dense*Pe.dense+se.loose*Pe.loose/h0){let mt=Math.min(2.2,2.6-.052*Pe.D)+.5*(1-p(.8,2.5,Pe.out))*p(18,26,Pe.D);if(mt<.9)continue;let Q=u()<.25?u.int(1,2):u.int(3,8),re=u.range(.15,.6),ze=1-.6*u()**1.3;for(let he=0;he<Q;he++){let De=u()*6.283,st=re*Math.sqrt(u()),pt=mt*Math.max(.33,Math.min(1.08,ze*u.range(.6,1.12)))+ft,Mt=D({x:me+Math.cos(De)*st,z:ye+Math.sin(De)*st,s:pt/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Mt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Mt.tz+=u.range(-.15,.15)),te.push(Mt)}}else Oe<se.dense*.4*Pe.stray&&j.push(D({x:me,z:ye,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}q[se.name]={tufts:le,loose:te,strays:j}}let Y=se=>Qa(u,se),ve={density:"reed",rnd:u},$={...ve,layer:e.LAYERS.MAIN_ONLY},ue={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...$,share:()=>1-.25*Math.min(1,v.bedPlumes)},fe=q.near.tufts.filter(se=>!se.thin),Fe=q.near.tufts.filter(se=>se.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((se,le,te)=>L(`reed bed near ${le}`,Wo(u,{...ue,fill:7,...se}),fe.filter((j,Z)=>Z%te.length===le),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((se,le,te)=>L(`reed bed edge ${le}`,Wo(u,{...ue,fill:3,...se}),Fe.filter((j,Z)=>Z%te.length===le),$)),L("reed bed near mirror",Y({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),q.near.tufts.map(se=>({...se})),{...ve,layer:e.LAYERS.REFLECTION_ONLY});let Ie={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Xa,blur:.5,upright:!0},ae=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];N(q.near.loose.concat(q.side.loose),ae.length,u).forEach((se,le)=>L(`reed stalk ${le}`,Y({...Ie,...ae[le]}),se,ve)),L("reed stray",Y({...Ie,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),q.near.strays.concat(q.mid.strays,q.far.strays),$);let we=se=>se.z<-60;N(q.mid.tufts.filter(se=>!we(se)),2,u).forEach((se,le)=>L(`reed bed mid ${le}`,Wo(u,{reeds:6,spread:.4,vary:.2+.06*le,fan:.08+.05*le,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),se,ve)),L("reed loose mid",Y({...Ie,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),q.mid.loose,ve),L("reed mass far",bo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),q.far.tufts.concat(q.far.loose,q.mid.tufts.filter(we)),ve),L("reed tuft side",Y({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),q.side.tufts,ve),K(q.near.tufts,q.mid.tufts.filter(se=>!we(se)))}function K(u,H){let q=e.rng("reed-bed-plumes"),Y=()=>v.bedPlumes,ve=(ae,we)=>q.gauss()*.2+(n(ae*1.3+90,we*.9+14)-.5)*.9,$=ae=>({x:ae.x+q.gauss()*.12,z:ae.z+q.gauss()*.12,s:ae.s*(.78+.24*n(ae.z*.8+31,6.6)),yaw:q()*6.283,tx:ae.tx,tz:ae.tz,c:ve(ae.x,ae.z)+1.05,g:q.range(.1,.6),open:ae.open}),ue=ae=>P(ae.x,ae.z).over<.4,de={density:"reed",rnd:q,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:Y};N(u.filter(ue).map($),2,q).forEach((ae,we)=>L(`reed bed plumes ${we}`,Ja(q,{tufts:20,spread:.4,size:1.2,from:.25}),ae,de)),L("reed bed plumes mid",Ja(q,{tufts:9,spread:.45,size:1.4,from:.3}),H.filter(ue).map($),de);let fe=[],Fe=[],Ie=Math.round(2520*1.5);for(let ae=0;ae<Ie;ae++){let we=q.range(-70,-11),se=F(c.dike.xWater,we)+q.range(-.9,2.1),le=f(se,we);if(le<-.1)continue;let te=P(se,we),j=te.land-te.d;j>.5&&j<1.7&&q()<.25*p(.62,.75,n(se*1.1+51,we*.7+17))?fe.push(D({x:se,z:we,y:le,s:q.range(.35,.6),yaw:q()*6.283,c:ve(se,we)+.8,g:q.range(.1,.6),open:.6},q,.12,.1)):j>-.9&&j<.4&&q()<p(.45,.6,n(we*.45+29,3.1))*(.4+.6*p(.3,.6,n(se*1.4+7,we*1.2+29)))&&Fe.push({x:se,z:we,y:le,s:q.range(1.5,2.9),sy:q.range(.8,1.15),yaw:q()*6.283,c:q.gauss()*.3-1,g:q.range(0,.5),open:.4})}L("reed clumps in grass",Wo(q,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,de),L("grass among reeds",Oo(q,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),Fe,{...de,density:"grass"})}function X(){let u=e.rng("mill-land"),H=i.position,q=c.millShore.map(Q=>[...Q]);q[0]=[-11.5,-760],q[q.length-1]=[-150,-6];let Y=[],ve=[],$=[],ue=[],de=[],fe=[],Fe=[],Ie=[],ae=(Q,re)=>{let ze=z(Q,re);return p(43,48,ze)*(1-p(61,64,ze))},we=(Q,re)=>{let ze=z(Q,re);return p(53,55.5,ze)*(1-p(60,61.5,ze))},se=(Q,re,ze)=>{let he=z(Q,re),De=p(17,19,he)*(1-p(42,46,he))*p(-106,-92,re);return .13+.045*Math.max(0,ze-2)+4*(1-De)},le=(Q,re)=>1-p(31,36,z(Q,re)),te=(Q,re,ze)=>{let he=z(Q,re),De=Math.hypot(Q-H[0],re-H[2]);return he<30.7||he>33.8||De>170?!0:f(Q,re)+ze<H[1]-.0128*De-.3},j=(Q,re,ze,he)=>{let De=Math.hypot(Q-H[0],re-H[2]);te(Q,re,.8*ze)&&(De<95?Y:ve).push({x:Q,z:re,s:ze,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...he})};for(let Q=0;Q+1<q.length;Q++){let[re,ze]=q[Q],[he,De]=q[Q+1],st=Math.hypot(he-re,De-ze),pt=-(De-ze)/st,Mt=(he-re)/st,Dt=Math.round(st*34*kt);for(let Xt=0;Xt<Dt;Xt++){let Ko=u(),To=u.range(-7,7),ut=re+(he-re)*Ko+pt*To,ht=ze+(De-ze)*Ko+Mt*To,xa=Math.hypot(ut-H[0],ht-H[2]);if(u()>Math.min(1,(42/xa)**1.5))continue;let Zt=h(ut,ht);if(Zt<-.5||!k(ut,ht,6.5))continue;let ho=n(ut*.13+80,ht*.13+14),oo=n(ut*.5+8,ht*.5+54),ao=p(-31,-37,ut)*p(-55,-40,ht),jo=ae(ut,ht),sr=p(.55,.72,n(ut*.21+5,ht*.21+61)+.1*ao+.4*ao*jo);if(se(ut,ht,Zt)<.5){u()<.05?Fe.push(D({x:ut,z:ht,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):Zt<1.5&&u()<.7*(.3+oo)&&fe.push({x:ut,z:ht,s:u.range(.4,.9)*(.5+ho),sy:u.range(.6,1.4)*(1-.4*p(.5,1.5,Zt)),yaw:u()*6.283,c:-.5+1*le(ut,ht)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let cs=n(ut*.3+50,ht*.3+7),us=1+6*ho+4*ao;if(u()<(.6+.4*jo)*sr*(1-p(us,us+2+3*oo,Zt))*(.25+.75*p(.4,1,Zt))){let ir=we(ut,ht)*ao,hs=(.2+.3*oo+.3*ho+.2*ao+.15*ao*jo+.16*ir*p(0,2,Zt))*u.range(.6,1.15);if(!te(ut,ht,2*hs))continue;(xa<95?$:ue).push(D({x:ut,z:ht,s:hs,yaw:u()*6.283,c:u.gauss()*.2+(cs-.5)*.6-.7-.5*jo+.1*le(ut,ht),g:u.range(-.3,.2)-.6*(1-le(ut,ht)),open:.8},u,.14,.09));continue}let nr=p(-.5,1.4,Zt),rr=(.45+1.5*ho*ho+.5*oo*ho+.35*ao)*(.55+.45*nr)*(1+.5*p(90,300,xa));u()<.55+.6*oo&&j(ut,ht,rr,{g:(oo-.65)*1.2+u.gauss()*.15+.8*le(ut,ht),c:(cs-.5)*2+(oo-.5)*.8+1.5+.4*le(ut,ht)+u.gauss()*.2})}}for(let Q=0;Q<3e3*kt;Q++){let re=u.range(16,46)*Tt,ze=44*Math.pow(2.6,u()),he=-Math.sin(re)*ze,De=-Math.cos(re)*ze,st=h(he,De),pt=se(he,De,st);if(st<.1||pt>.85||!k(he,De,6.5))continue;let Mt=n(he*.22+41,De*.16+8),Dt=n(he*.7+8,De*.5+54);u()>.45+Dt||de.push({x:he,z:De,s:u.range(.8,1.5),sy:Math.min(2.4,pt/.17*(.35+.9*Dt)),yaw:u()*6.283,c:(Mt-.5)*1.2+(Dt-.5)*.5+u.gauss()*.1+1.1+.8*le(he,De),g:(Mt-.5)*.8,open:.8})}r.forEach((Q,re)=>{let ze=Math.round((re===0?90:60)*kt);for(let he=0;he<ze;he++){let De=u()*6.283,st=u.range(5.4,9.5),pt=n(Math.cos(De)*2.2+20+re*9,Math.sin(De)*2.2+20);j(Q.x+Math.cos(De)*st,Q.z+Math.sin(De)*st,(.35+.5*pt*pt)*(re===0?.6:1.1),{c:(pt-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let Z=Math.round(1500*kt);for(let Q=0;Q<Z;Q++){let re=u.range(2,100)*Tt,ze=34*Math.pow(500/34,Math.pow(u(),1.15)),he=-Math.sin(re)*ze,De=-Math.cos(re)*ze;if(h(he,De)<5||!k(he,De))continue;let st=n(he*.055+2,De*.055+90);u()>.15+1.1*p(.3,.65,st)||j(he,De,Math.min(se(he,De,12)*1.6,.5+.9*st)*u.range(.7,1.3)*(1+.5*p(90,300,ze)),{g:u.range(.4,1),c:(n(he*.12+33,De*.12)-.5)*1+.8+u.gauss()*.2})}let Me=Math.round(3e3*kt);for(let Q=0;Q<Me;Q++){let re=u.range(11,58)*Tt,ze=80*Math.pow(3.3,Math.pow(u(),1.25)),he=-Math.sin(re)*ze,De=-Math.cos(re)*ze;if(h(he,De)<3||!k(he,De,9))continue;let st=n(he*.045+12,De*.045+40),pt=n(he*.16+2,De*.16+81),Mt=104+44*(st-.5)+16*(pt-.5);if(u()>p(Mt-9,Mt+12,ze)*(.2+.9*p(.25,.6,.6*pt+.4*n(he*.09+5,De*.09+70))))continue;let Dt=p(.2,.8,n(he*.09+12,De*.05+40)),Xt=(.12+.34*Dt*(.4+st)+.3*pt)*u.range(.6,1.2);te(he,De,2*Xt)&&Ie.push(D({x:he,z:De,s:Xt,yaw:u()*6.283,c:(pt-.5)*.9+(st-.5)*.9+u.gauss()*.12+.75+.35*p(130,210,ze)-.6*p(36,46,re/Tt),g:u.range(.2,.9)-.9*p(.7,1,Dt),open:.8},u,.1,.06))}let pe=[],Te=Math.round(3400*kt);for(let Q=0;Q<Te;Q++){let re=u.range(38,78),ze=38+34*Math.sqrt(u()),he=-Math.sin(re*Tt)*ze,De=-Math.cos(re*Tt)*ze,st=h(he,De);if(st>3.4||st<-6.5)continue;let pt=n(he*.28+14,De*.28+66),Mt=p(38,41,re)*(1-p(72,78,re))*p(-6.5+2.5*pt,-3.5+2*pt,st)*(1-.6*p(1.5,3.4,st));if(u()>Mt)continue;let Dt=p(44.5,46.5,re)*(1-p(53.5,55.5,re)),Xt=n(he*1.1+3,De*1.1+47),Ko=(1.5+.55*p(42,47,re))*(.94+.24*pt)*(.84+.34*Xt)*(1-.32*Dt)*u.range(.85,1.08),To=Math.max(f(he,De),-.1);pe.push(D({x:he,z:De,y:To,s:(Ko-To)/2,yaw:u()*6.283,c:u.gauss()*.3+(pt-.5)*.8+(Xt-.5)*.7-.2+.3*p(47,41,re)+.7*p(51,56,re)-.4*Dt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let $e=e.rng("left-reed-mass"),Le=pe.map(Q=>{let re=z(Q.x,Q.z),ze=1-.38*p(.4,.7,n(Q.x*.17+90,Q.z*.17+12))-.16*n(Q.x*.6+7,Q.z*.6+33),he=n(Q.x*.28+14,Q.z*.28+66),De=n(Q.x*1.1+3,Q.z*1.1+47),st=p(44.5,46.5,re)*(1-p(53.5,55.5,re));return{x:Q.x,z:Q.z,y:Q.y,s:Q.s*ze*1.1,yaw:re*Tt,tx:Q.tx,tz:Q.tz,c:$e.gauss()*.06+(he-.5)*1.1+(De-.5)*.7-.3+.3*p(47,41,re)+.7*p(51,56,re)-.8*st,g:$e.range(.2,.5),open:.45}}),me={density:"grass",rnd:u},ye={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},Oe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];N(Y,3,u).forEach((Q,re)=>L(`bank growth ${re}`,qo(u,{...ye,...Oe[re],sides:7,rings:2,segs:2}),Q,me));let Pe=de.map(Q=>u()<le(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>L(`yard turf ${Q}`,qo(u,{...ye,tones:Q,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((ze,he)=>Pe[he]===(re===1)),me)),L("bank growth far",qo(u,{...ye,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),ve,me);let ft=fe.map(Q=>u()<le(Q.x,Q.z));["scrub","withered"].forEach((Q,re)=>L(`yard fringe ${Q}`,qo(u,{...ye,tones:Q,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((ze,he)=>ft[he]===(re===1)),me));let lt={density:"reed",rnd:u},mt={segs:2,tone:Ht};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Q,re)=>L(`bank reed ${re}`,bo(u,{...mt,glow:.18,...Q}),$.filter((ze,he)=>he%2===re),lt)),L("bank reed stems",Qa(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),Fe,lt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Q,re)=>L(`reed stand left ${re}`,bo(u,{segs:2,tone:Ya,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Q}),pe.filter((ze,he)=>he%2===re),{...lt,share:()=>1-v.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Q,re)=>L(`reed mass left ${re}`,Hn($e,{tone:Ya,glow:.3,foot:.5,...Q}),Le.filter((ze,he)=>he%2===re),{density:"reed",rnd:$e,share:()=>v.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Q,re)=>L(`reed field ${re}`,bo(u,{...mt,tone:Xa,glow:.05,uneven:.1,foot:1,...Q}),Ie.filter((ze,he)=>he%2===re),{...lt,layer:e.LAYERS.MAIN_ONLY})),L("bank reed far",bo(u,{...mt,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),ue,lt)}function ne(){let u=e.rng("dike-grass"),H={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},q=[],Y=[],ve=[],$=[],ue=(j,Z)=>.5*j-.85*Z-.6,de=(j,Z)=>1-p(-2.2,0,j+.7-(n(Z*.3+14,2.7)-.5)*1.2-(n(Z*1.1+5,8.1)-.5)*.5),fe=j=>p(-19,-13,j),Fe=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Ie=(j,Z,Me,pe,Te)=>{let $e=Math.round((Z-j)*12.2*Me*kt);for(let Le=0;Le<$e;Le++){let me=u.range(-3.9,8.3),ye=u.range(j,Z),Oe=f(me,ye);if(Oe<(me<0?-.24:.02))continue;let Pe=d(me,ye);if(Pe>.12&&!(Pe<.55&&u()<.25))continue;let ft=n(me*.8+17,ye*.45+70),lt=Math.max(1-p(-2.9,-1.3,me),p(5,7.4,me)*.85),mt=de(me,ye),Q=me>-.3&&me<2.7,re=p(-1.6,-.2,me)*(1-p(3.4,4.6,me)),ze={x:me,z:ye,y:Oe+.01-.04*Math.min(1,4*Math.max(Pe,d(me-.45,ye),d(me+.45,ye))),yaw:Fe+(n(me*.5+9,ye*.3+41)-.5)*2.4+u.gauss()*.8,c:ue(re,mt)+.2-.3*fe(ye),g:.3*re+.1-.6*fe(ye),open:.6+.4*re};ze.tx=Math.atan((f(me-.2,ye)-f(me+.2,ye))/.4),ze.tz=Math.atan((f(me,ye-.2)-f(me,ye+.2))/.4);let he=(.75+.5*ft+lt*.4)*(Q||Pe>.12?.6:1)*u.range(.8,1.2);ze.s=pe?he*1.15:he,ze.sy=1-.55*p(5.4,7,me),Te.push(ze)}};Ie(-34,-9.5,4.6,!1,q),Ie(-160,-34,2.3,!0,ve),Ie(-9.5,14,1.6,!0,$);let ae=Math.round(50.5*12.2*7.5*kt);for(let j=0;j<ae;j++){let Z=u.range(-3.9,8.3),Me=u.range(-60,-9.5),pe=f(Z,Me);if(pe<(Z<0?-.1:.05)||Math.max(d(Z,Me),d(Z-.15,Me),d(Z+.15,Me))>.1)continue;let Te=Z>-.3&&Z<2.7,$e=p(.25,.7,n(Z*.9+44,Me*.6+3))*(.4+.6*p(.3,.6,n(Z*2.6+7,Me*1.9+60)));if(u()>(Te?.3:.15+.85*$e)*p(-62,-30,Me))continue;let Le=Math.max(1-p(-2.9,-1.3,Z),p(5,7.4,Z)*.85),me=de(Z,Me),ye=p(-1.6,-.2,Z)*(1-p(3.4,4.6,Z)),Oe=u()<.3;Y.push({x:Z,z:Me,y:pe-.01,s:(.55+1*u()**2.2)*(Te?.55:.8+.45*Le)*(1+.5*p(-30,-60,Me))*(Oe?.7:1),sy:u.range(.7,1.3)*(1-.4*p(5.4,7,Z))*(Oe?1.5:1),yaw:u()*6.283,c:ue(ye,me)+(Oe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(Me),g:u.range(.2,.8)-.8*fe(Me),open:.6+.4*ye})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((j,Z,Me)=>L(`turf ${Z}`,es(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...j}),q.filter((pe,Te)=>Te%Me.length===Z),H)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((j,Z,Me)=>L(`tussock ${Z}`,In(u,j),Y.filter((pe,Te)=>Te%Me.length===Z),H));let we=[],se=Math.round(85*2.6*7*kt);for(let j=0;j<se;j++){let Z=u.range(-95,-10),Me=F(c.dike.xWater,Z)+u.range(-.9,1.7),pe=f(Me,Z);if(pe<-.12)continue;let Te=n(Me*.7+23,Z*.38+51);u()>p(.3,.65,Te)*(1-p(.9,1.7,Me-F(Me,Z)))||we.push({x:Me,z:Z,y:pe,s:u.range(.9,1.8)*(.6+.8*Te),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}L("verge tufts",Oo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),we,H),L("turf mid",es(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),ve,H),L("grass side",Oo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,H);let le=[],te=Math.round(1500*kt);for(let j=0;j<te;j++){let Z=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Me=u.range(-75,-1.5)*Tt,pe=u()<.3,Te=-Math.cos(Me)*Z,$e=pe?c.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Me)*Z,Le=f($e,Te);if($e<16||Le<.02)continue;let me=n($e*.05+9,Te*.05+3);le.push({x:$e,z:Te,y:Le,s:(pe?.8:.4+.6*me)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}L("field grass",Oo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),le,H)}function ie(){let u=e.rng("shrubs"),H=e.rng("more shrubs"),q=(te,j)=>{let Z=i.yawDeg*Tt+Math.atan((1376-te)/2023);return{x:-Math.sin(Z)*j,z:-Math.cos(Z)*j}},Y=(te,j,Z,Me=1)=>({...q(te,j),s:Z,sy:Me,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),ve=[Y(385,51.5,1.12),Y(470,53.5,.95),Y(590,51.5,.98),Y(655,53,.72),Y(8,57,1),Y(530,52,.85),Y(430,50.5,.8,1.1),Y(560,50.5,.78),Y(626,50.5,.8,1.1),Y(-50,56,.95),Y(500,50.5,.72),Y(352,52.5,.7),Y(410,54.5,.98),Y(545,55,.92),Y(-160,56,1),Y(605,54.5,.85),Y(450,50.6,.6,.8),Y(610,50,.5,.8),Y(480,50.4,.6,.8),Y(345,52,.5,.8)],$=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(te=>le({H:4.6,leaves:1250,leafSize:.1,brown:.15,...te})),ue={density:"shrub",rnd:u,keepOrder:!0,over:ko},de=(te,j)=>{let Z=[...te];for(let Me=0;Z.length<Math.round(te.length*ko/1.2);Me++){let pe=te[Me%te.length],{x:Te,z:$e}=pe;for(let Le=0;Le<12;Le++){let me=H()*6.283,ye=j*pe.s*H.range(.5,1.3),[Oe,Pe]=[pe.x+Math.cos(me)*ye,pe.z+Math.sin(me)*ye];if(!(!k(Oe,Pe,7)||f(Oe,Pe)<Math.max(.15,f(pe.x,pe.z)-.5))){[Te,$e]=[Oe,Pe];break}}Z.push({...pe,x:Te,z:$e,s:pe.s*H.range(.55,.9),yaw:H()*6.283,c:pe.c+H.range(-.3,.3),g:pe.g+H.range(-.1,.1)})}return Z};$.forEach((te,j)=>L(`shrub ${j}`,te.geometry,de(ve.filter((Z,Me)=>Me%4===j),2.4),{...ue,leaves:te}));let fe=le({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});L("small tree",fe.geometry,[Y(832,109,1),Y(812,113,.7)].map(te=>({...te,c:1.1,g:.8})),{...ue,leaves:fe,over:1});let Fe=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(te=>({...Y(...te),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(te=>le({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...te})).forEach((te,j)=>L(`thicket ${j}`,te.geometry,de(Fe.filter((Z,Me)=>Me%2===j),2.4),{...ue,leaves:te}));let ae=[],we=(te,j,Z)=>ae.push({x:te,z:j,s:Z,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((te,j)=>{if(j!==0)for(let Z=0;Z<8;Z++){let Me=u.range(-.4,Math.PI+.6),pe=u.range(7,14);we(te.x+Math.cos(Me)*pe,te.z+Math.sin(Me)*pe,(.3+.55*u()**1.5)*(1+j*.15))}});for(let te=0;te<46;te++){let j=-118*Math.pow(6,u()),Z=-30.5-24*u()**1.7;k(Z,j,9)&&we(Z,j,(.22+.85*u()**2.2)*(1-j/1100))}for(let te of[1110,1190,1300,1330,1445,1500]){let j=q(te+u.range(-15,15),u.range(118,170));we(j.x,j.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(te=>le({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...te})).forEach((te,j)=>L(`bush ${j}`,te.geometry,de(ae.filter((Z,Me)=>Me%3===j),3.5),{...ue,leaves:te}));function le(te){let j=Nn(u,{...te,leaves:Math.round(te.leaves*1.6),extra:{leaves:Math.round(te.leaves*(ko-1.6)),rnd:H}});return j.leafIndexCount=j.geometry.index.count-j.branchIndexCount,j.over=ko,j}}U(),X(),ne(),ie(),o.add(b);let oe=e.quality,Se={reed:1,grass:oe.plants?.grass??1,shrub:oe.plants?.shrub??1},_e=(u,H=1)=>{let q=.45+.55*oe.vegetation,Y=Math.min(1,Math.min(ko,Se.shrub)/u.over*q)*H;return u.branchIndexCount+Math.floor(u.leafIndexCount*Y/6)*6},ge=u=>{let H=Se[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,H*1.6)*(H>1?H:1))):Math.min(u.total,Math.round(u.total/u.over*H*oe.vegetation*(u.share?u.share():1)))},Ce=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),Ee=Ce(e.quality.lod),He=qn(e,x),Ke=Un(t),Ae={x:e.eye.x,y:i.position[1],z:e.eye.z},Ve=3,be=8,ce=(u,H)=>{let q=Math.imul(H+1,2654435761)^Math.imul(u+7,40503);return q=Math.imul(q^q>>>15,2246822507),q^=q>>>13,(q>>>0)/4294967296},Re=()=>{let u=2*Math.tan(e.camera.fov*Tt/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function Ue(u,H){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[H]){let{xs:q,zs:Y,sizes:ve}=u.inst,$=u.geometry.boundingBox,ue=2*Math.max($.max.x,-$.min.x)*ve[H*2]+.2,de=!1;for(let fe=-1;fe<=1&&!de;fe+=.25)de=d(q[H]+fe*ue,Y[H])>.1||et(q[H]+fe*ue,Y[H]);u.tight[H]=de?1:-1}return u.tight[H]>0}let et=(u,H)=>u>c.path.xCenter&&f(u,H)<.03;function W(u,H){let{xs:q,zs:Y,n:ve}=u.inst,[$,ue]=Ee.on?Ee[u.density]:[1/0,1/0],de=[],fe=[],Fe=[];for(let se=0;se<ve;se++){let le=Math.hypot(q[se]-Ae.x,Y[se]-Ae.z)*H*(u.leaves?1:.85+.3*ce(u.id,se));(le<$||le<ue&&Ue(u,se)?de:le<ue?fe:Fe).push(se)}let Ie=u.geometry.index.count/3,ae=(se,le)=>se.concat(le).sort((te,j)=>te-j),we=se=>se.length*Ie/u.over;return Fe.length&&we(Fe)<3e3&&!u.leaves&&([fe,Fe]=[ae(fe,Fe),[]]),fe.length&&we(fe)<600&&([de,fe]=[ae(de,fe),[]]),{whole:de,fewer:fe,clumps:Fe,far:H}}let G=(u,H)=>u.whole.length===H.whole.length&&u.fewer.length===H.fewer.length;function J(u){if(u.model)return u.model;let H=u.geometry.attributes.aMisc,q=u.geometry.attributes.aBend,Y=0,ve=0;for(let ae=0;ae<H.count;ae++)H.getZ(ae)<0&&Y++,ve=Math.max(ve,q.getX(ae));let{xs:$,zs:ue,n:de}=u.inst,fe=new Float32Array(de),Fe=new Float32Array(de);for(let ae=0;ae<de;ae++){let[we,se]=Jo(e.eye,$[ae],ue[ae]);fe[ae]=we*se,Fe[ae]=se}let Ie=0;for(let ae=0;ae<de;ae++)Ie+=u.geometry.boundingBox.max.y*u.inst.sizes[ae*2+1]/de;return u.model={flex:H.getX(0),turf:Y>H.count/2,top:Math.max(.2,ve),tall:Ie,across:fe,depth:Fe}}function xe(u,H,q){if(u.front>170)return[H,q];let Y=Math.atan(H/2/u.front)/Tt,ve=z(u.x-Ae.x,u.z-Ae.z);if(ve+Y<30.7||ve-Y>33.8)return[H,q];let $=Math.max(30.7-ve,ve-33.8),ue=2*u.front*Math.tan($*Tt);return ue>.4*H?[ue,q]:[H,Math.min(q,Math.max(.15,Ae.y-.0128*u.front-.3-u.y))]}let Be=(u,H)=>Math.max(d(u,H),d(u-.3,H),d(u+.3,H))>.1;function tt(u,H){let q=$=>{let ue=0;for(;ue<H/2&&d(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az)<.1&&!et(u.x+$*(ue+.1)*u.ax,u.z+$*(ue+.1)*u.az);)ue+=.1;return Math.min(ue,H/2)},[Y,ve]=[q(-1),q(1)];return Y+ve>H-.01?[H,0]:[Math.max(.1,Y+ve),(ve-Y)/2]}let je=0;function ct(){let u=new Set(T);for(let $ of T){b.remove($);let ue=$.geometry;for(let de of Object.keys(ue.attributes))I.has(de)||ue.deleteAttribute(de);ue.setIndex(null),ue.dispose(),$.dispose()}e.culler.drop(u),T.length=0,S.length=0,A.length=0;let H=Ee.on?1/Ee.mirror:1,q=[],Y=[];for(let $ of E){let ue={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},de;if($.layer===e.LAYERS.BOTH){let fe=W($,1),Fe=H===1?fe:W($,H);de=G(fe,Fe)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,Fe]]}else de=[[$.layer,W($,$.layer===e.LAYERS.REFLECTION_ONLY?H:1)]];$.pictures=null;for(let[fe,Fe]of de){if(Fe.whole.length&&R($.name,$.geometry,y,$.inst,Uint32Array.from(Fe.whole),fe,ue),Fe.fewer.length){$.wide||($.wide=$.leaves?os(t,$.geometry,1.5,$.leaves.branchIndexCount):os(t,$.geometry,2));let Ie=$.leaves?Fe.fewer:Fe.fewer.filter(ae=>ae%2===0);Ie.length&&R(`${$.name} (fewer)`,$.wide,y,$.inst,Uint32Array.from(Ie),fe,{...ue,leafShare:.5})}if(Fe.clumps.length){let Ie=J($),ae=Ee[$.density][1],we=[[],[]],se=ge(ue),le=Fe.clumps.filter(pe=>pe<se);for(let pe of le)Be($.inst.xs[pe],$.inst.zs[pe])||we[$.inst.xs[pe]<c.path.xCenter?0:1].push(pe);let te=$.leaves?le.map(pe=>[pe]):we.flatMap(pe=>pe.length?Wn(pe,Ie.across,Ie.depth,Te=>Ee.clump*Math.min(6,Math.max(1,Te*Fe.far/ae)),Te=>Math.max(1,.05*Te),Te=>Math.max(.8,Math.min(.15*Te,.7*Ie.tall/(Ae.y/Te+.05)))):[]);if(!te.length)continue;let j=te.map(pe=>On(Ae,$.inst,pe,$.geometry.boundingBox)),Z=pe=>{let Te={kind:$,group:te[pe],place:j[pe],layer:Y.length};return Y.push(Te),Te},Me;if($.leaves&&$.inst.n<=be)$.pictures||($.pictures=[]),Me=te.map((pe,Te)=>$.pictures[pe[0]]||($.pictures[pe[0]]=Z(Te)));else{let pe=j.map(Te=>Te.front/Te.sy);if(!$.pictures){let Te=te.map((Oe,Pe)=>Pe).sort((Oe,Pe)=>pe[Oe]-pe[Pe]),$e=te.map(Oe=>Oe.length).sort((Oe,Pe)=>Oe-Pe)[te.length>>1],Le=Te.filter(Oe=>te[Oe].length===$e),me=Le.length>=Ve?Le:Te,ye=new Set(Array.from({length:Ve},(Oe,Pe)=>me[Math.floor((Pe+.5)/Ve*me.length)]));$.pictures=[...ye].map(Oe=>Object.assign(Z(Oe),{away:pe[Oe]}))}Me=pe.map(Te=>$.pictures.reduce(($e,Le)=>Math.abs(Math.log(Le.away/Te))<Math.abs(Math.log($e.away/Te))?Le:$e))}q.push({kind:$,layer:fe,groups:te,places:j,pick:Me})}}}if(Y.length){He.reserve(Y.length),je=Re();let $=Y[Y.length-1];for(let ue of Y)Object.assign(ue,He.bake(ue.layer,ue.kind.geometry,ue.kind.inst,ue.group,ue.place,je,ue.kind.leaves?_e(ue.kind.leaves):1/0,ue===$))}let ve=new Map;for(let{kind:$,layer:ue,groups:de,places:fe,pick:Fe}of q){let Ie=J($);ve.has(ue)||ve.set(ue,[]);let{data:ae}=$.inst;de.forEach((we,se)=>{let le=fe[se],te=Fe[se],j=te.place,[Z,Me]=xe(le,Math.max(.05,le.spread+(te.w-j.spread)*(le.sx/j.sx)),te.h*(le.rise/j.rise)),[pe,Te]=$.leaves?[Z,0]:tt(le,Z),$e=[0,0,0];for(let me of we)for(let ye=0;ye<3;ye++)$e[ye]+=ae[me*4+1+ye]/we.length;let Le=le.n/j.n*(pe/Z);ve.get(ue).push({front:le.front,x:le.x+Te*le.ax,y:le.y+Te*le.lieAcross+te.y0*(Me/te.h),z:le.z+Te*le.az,w:pe,h:Me,plant:[ce($.id+2e3,we[0]),$e[0],$e[1],$e[2]],clump:[te.layer,(Le<.75?Le:Math.max(1,Math.round(Le)))*($.leaves||ce($.id+3e3,we[0])<.5?1:-1),Math.max(-1,Ie.flex),(Ie.turf?-1:1)*Ie.top],lie:le.lieAcross})})}for(let[$,ue]of ve){ue.sort((ae,we)=>ae.front-we.front);let de=ue.length,fe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},Fe=new Float32Array(de*4),Ie=new Float32Array(de*4);ue.forEach((ae,we)=>{M.compose(O.set(ae.x,ae.y,ae.z),w.identity(),B.set(ae.w,ae.h,ae.w)),M.toArray(fe.matrices,we*16),fe.data.set(ae.plant,we*4),fe.xs[we]=ae.x,fe.ys[we]=ae.y,fe.zs[we]=ae.z,fe.sizes[we*2]=ae.w,fe.sizes[we*2+1]=ae.h,Fe.set(ae.clump,we*4),Ie[we*4]=ae.lie}),R("clumps",Ke,m,fe,Uint32Array.from(fe.xs.keys()),$,{clumps:!0,total:de,over:1,leaves:null},[["iClump",Fe,4],["iLie",Ie,4]])}}ct();let It=(u,H)=>{let q=0,Y=u.length;for(;q<Y;){let ve=q+Y>>1;u[ve]<H?q=ve+1:Y=ve}return q};function wt(){for(let u of A){let H=u.clumps?u.total:ge(u),q=u.leaves?_e(u.leaves,u.leafShare):null;u.count=H;for(let Y of u.meshes)Y.count=It(Y.userData.ranks,H),q!==null&&Y.geometry.setDrawRange(0,q),Y.userData.on=Y.count>0,Y.visible=Y.userData.on}}let We=0,rt=()=>Ee.on&&(We=performance.now()),at=u=>a.define({tab:"Foliage",step:.01,...u});at({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:kt,value:1,onChange:u=>(Se.reed=u,wt(),rt())}),at({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:kt,value:Se.grass,onChange:u=>(Se.grass=u,wt(),rt())}),at({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:ko,value:Se.shrub,onChange:u=>(Se.shrub=u,wt(),rt())}),at({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>g.uVegHeight.value=u}),at({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>g.uVegVariation.value=u}),at({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>g.uVegThrough.value=u}),at({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>g.uVegBend.value=u}),at({id:"foliage.bendTall",group:"Wind",label:"Bushes: bending with height",unit:"m",min:0,max:1.5,value:g.uVegBendTall.value,onChange:u=>g.uVegBendTall.value=u,note:"How far the wind moves the top of a 5 m bush. One twice as tall bends four times as far. Bending and Wind strength act on top of this."}),at({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(v.leftMass=u,wt(),rt())}),at({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(v.bedPlumes=u,wt(),rt())}),at({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>g.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:oe.vegetation,onChange:u=>e.leveling()||(oe.vegetation=u,wt(),rt())});let ar=(u,H,q,Y,ve)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:H,value:q(Ee),...ve,onChange:$=>{e.leveling()||(Y(Ee,$),We=performance.now())}}),uo={unit:"m",min:5,max:400,step:5},is=[["lod","Simpler plants with distance",u=>u.on,(u,H)=>u.on=!!H,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,H)=>u.reed[0]=H,uo],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,H)=>u.reed[1]=H,uo],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,H)=>u.grass[0]=H,uo],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,H)=>u.grass[1]=H,uo],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,H)=>u.shrub[0]=H,uo],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,H)=>u.shrub[1]=H,uo],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,H)=>u.mirror=H,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,H)=>u.clump=H,{min:2,max:12,step:1}]];for(let u of is)ar(...u);wt();let wa="";function ya(){let u=Math.max(1,g.uVegHeight.value),H=g.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/s.WIND.speed),q=Math.max(.3,2.3*g.uVegBendTall.value*u)*H,Y=Math.max(1,e.uniforms.uGroundScale.value),ve=`${u.toFixed(2)} ${q.toFixed(2)} ${Y.toFixed(2)}`;if(ve!==wa){wa=ve;for(let $ of S)$.bound(u,q,Y)}}ya();function So(){We=0,ct(),wt(),wa="",ya(),e.invalidate()}let ls=()=>rt();return e.renderer.domElement.addEventListener("webglcontextrestored",ls),{group:b,update(){let u=Re();Ee.on&&!We&&Math.abs(Math.log2(u/je))>.4&&(We=performance.now()),We&&(e.isShot||performance.now()-We>250)&&So(),ya(),g.uVegPixel.value=u,x.uClumpLook.value.y=oe.msaa?.15:.4},setQuality(u){oe=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),Ee=Ce(u.lod);for(let[H,,q]of is)e.showQuality(`quality.${H}`,q(Ee));So()},useLevels(u){return Ee.on===u?!1:(Ee.on=u,So(),!0)},tryLevels(u){let H=Ee,q=Ce(u);return JSON.stringify(q)===JSON.stringify(H)?null:(Ee=q,So(),()=>{Ee=H,So()})},levels:()=>({lod:Ee,bakedAngle:je,layers:He.layers,kinds:E.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(H=>({layer:H.layer,n:H.group.length,w:H.w,h:H.h,y0:H.y0,front:H.place.front,spread:H.place.spread,deep:H.place.deep,rise:H.place.rise}))})),entries:A.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>He.read(u)}),describe(){return A.map(u=>{let H=u.meshes[0],q=H.geometry,Y=Math.min(q.index.count,q.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:Y,tris:Y*u.count,pieces:u.meshes.length,reflected:H.layers.mask!==2,main:H.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",ls),o.remove(b);for(let u of A)for(let H of u.meshes)H.geometry.dispose(),H.dispose();for(let u of E)u.wide?.dispose();He.dispose(),Ke.dispose(),m.dispose(),y.dispose()}}}var ns={};so(ns,{create:()=>k0});var Kn={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},ma=.3,jn=-1.6,$t=8;async function $n(e,t,o){let{THREE:s,groundHeight:a}=e,{x0:c,z0:r,w:i,h:n}=t,h=(t.x1-c)/i,l=(t.z1-r)/n,d=s.DataUtils.toHalfFloat,f=new Uint16Array(i*n),y=Math.ceil(i/$t),m=Math.ceil(n/$t),g=new Float32Array((y+1)*(m+1));for(let S=0;S<=m;S++){let v=r+Math.min(S*$t,n)*l;for(let p=0;p<=y;p++)g[S*(y+1)+p]=a(c+Math.min(p*$t,i)*h,v)}let x=d(ma);for(let S=0;S<m;S++){for(let v=0;v<y;v++){let p=S*(y+1)+v,z=g[p],k=g[p+1],M=g[p+y+1],w=g[p+y+2],C=Math.min(z,k,M,w),_=Math.max(z,k,M,w),O=Math.min(i,(v+1)*$t),B=Math.min(n,(S+1)*$t),E=C>=ma?x:_-C<1e-4&&_<-1?d(C):-1;for(let L=S*$t;L<B;L++){let I=L*i;if(E>=0){f.fill(E,I+v*$t,I+O);continue}let T=r+(L+.5)*l;for(let R=v*$t;R<O;R++){let N=a(c+(R+.5)*h,T);f[I+R]=d(N>ma?ma:N<jn?jn:N)}}}o&&await o()}let b=new s.DataTexture(f,i,n,s.RedFormat,s.HalfFloatType);b.minFilter=b.magFilter=s.LinearFilter,b.wrapS=b.wrapT=s.ClampToEdgeWrapping,b.generateMipmaps=!1,b.colorSpace=s.NoColorSpace,b.needsUpdate=!0;let A=new s.Vector4(c,r,1/(t.x1-c),1/(t.z1-r));return{texture:b,map:A}}async function Yn(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(c=>setTimeout(c,0)),t=performance.now())},s=await $n(e,Kn.near,o),a=await $n(e,Kn.far,o);return{near:s,far:a,dispose(){s.texture.dispose(),a.texture.dispose()}}}var ss={kMin:7,kMax:44};function Xn(e,t=512){let{THREE:o,renderer:s}=e,a=e.rng("water-ripples"),c=new Float32Array(224),r=0;for(let g=0;g<56;g++){let x=7*Math.pow(6.285714285714286,(g+a())/56),b=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),A=Math.round(x*Math.cos(b)),S=Math.round(x*Math.sin(b));A===0&&S===0&&(A=1);let v=.7+.6*a();c.set([A,S,v,a()*Math.PI*2],g*4),r+=.5*v*v}for(let g=0;g<56;g++)c[g*4+2]/=Math.sqrt(r);let i=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});i.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i.texture.name="water ripples";let n=new o.ShaderMaterial({uniforms:{uWaves:{value:c}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new o.Mesh(new o.PlaneGeometry(2,2),n);h.frustumCulled=!1;let l=new o.Scene;l.add(h);let d=new o.OrthographicCamera(-1,1,1,-1,0,1),f=s.getRenderTarget(),y=s.getActiveCubeFace(),m=s.getActiveMipmapLevel();return s.setRenderTarget(i),s.render(l,d),s.setRenderTarget(f,y,m),h.geometry.dispose(),n.dispose(),{texture:i.texture,dispose:()=>i.dispose()}}function Zn(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var m0=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,p0=`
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
}`;function Qn(e){let{THREE:t,renderer:o}=e,s=new t.PerspectiveCamera;s.name="water mirror camera",s.matrixAutoUpdate=!1,s.layers.set(e.LAYERS.BOTH),s.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},c=new t.BufferGeometry;c.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=k=>new t.ShaderMaterial({defines:k,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:m0,fragmentShader:p0,depthTest:!1,depthWrite:!1,toneMapped:!1}),i=r({FIRST:1}),n=r({}),h=new t.Mesh(c,n);h.frustumCulled=!1;let l=new t.Scene;l.add(h);let d=new t.OrthographicCamera(-1,1,1,-1,0,1);e.passes?.push({root:l,camera:d,mesh:h,materials:[i,n]});let f=null,y=null,m=null,g=[],x={w:0,h:0,samples:-1};function b(){for(let k of[f,y,m])k&&k.dispose();f&&f.depthTexture&&f.depthTexture.dispose(),f=y=m=null}function A(k,M,w){if(k=Math.max(8,Math.round(k)),M=Math.max(8,Math.round(M)),w=Math.max(0,Math.min(w|0,o.capabilities.maxSamples||0)),f&&x.w===k&&x.h===M&&x.samples===w)return;b(),x={w:k,h:M,samples:w};let C=new t.DepthTexture(k,M);f=new t.WebGLRenderTarget(k,M,{type:t.HalfFloatType,samples:w,depthBuffer:!0,stencilBuffer:!1,depthTexture:C,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),f.texture.name="water reflection",g=[{atlas:null,y:0,h:M}];let _=[0,0],O=M;for(let E=1;E<=6;E++){O=Math.max(1,Math.ceil(O/2));let L=E&1;g.push({atlas:L,y:_[L],h:O}),_[L]+=O+2}let B={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};y=new t.WebGLRenderTarget(k,Math.max(1,_[1]),B),m=new t.WebGLRenderTarget(k,Math.max(1,_[0]),B),y.scissorTest=m.scissorTest=!0,a.tRefl.value=f.texture,a.tPyrA.value=y.texture,a.tPyrB.value=m.texture,a.uLvl.value[0].set(1,0,.5/M,1-.5/M);for(let E=1;E<=6;E++){let L=g[E],I=(L.atlas?y:m).height;a.uLvl.value[E].set(L.h/I,L.y/I,(L.y+.5)/I,(L.y+L.h-.5)/I)}}function S(k,M){let w=k.matrixWorld.elements;s.matrix.set(-w[0],w[4],w[8],w[12],w[1],-w[5],-w[9],2*M-w[13],-w[2],w[6],w[10],w[14],0,0,0,1),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorld.copy(s.matrix),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.near=k.near,s.far=k.far,s.fov=k.fov,s.aspect=k.aspect;let C=s.projectionMatrix.copy(k.projectionMatrix),_=C.elements;for(let F of[0,4,8,12,1,5,9,13])_[F]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(C).multiply(s.matrixWorldInverse),a.uReflInfo.value.set(.5*x.h*Math.abs(_[5]),x.h);let O=s.matrixWorld.elements,B=O[1],E=O[5],L=O[9],I=O[13]-M+.003,T=(Math.sign(B)+_[8])/_[0],R=(Math.sign(E)+_[9])/_[5],N=(1+_[10])/_[14],D=2/(B*T+E*R-L+I*N);_[2]=B*D,_[6]=E*D,_[10]=L*D+1,_[14]=I*D,s.projectionMatrixInverse.copy(C).invert(),i.uniforms.uProjXY.value.set(_[0],_[5],_[8],_[9]),i.uniforms.uProjZ.value.set(_[2],_[6],_[10],_[14])}let v=new t.Color;function p(k,M,w){if(!f)return!1;M.updateMatrixWorld();let C=M.matrixWorld.elements;if(C[13]<=w+.02)return!1;let _=M.projectionMatrix.elements,O=-Math.abs(C[1])*((1+Math.abs(_[8]))/_[0])-Math.abs(C[5])*((1+Math.abs(_[9]))/_[5])-C[9];if(M.isPerspectiveCamera&&O>=0)return!1;S(M,w);let B=o.getRenderTarget(),E=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),I=o.xr.enabled,T=o.shadowMap.autoUpdate,R=o.autoClear;o.getClearColor(v);let N=o.getClearAlpha(),D=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(f),o.clear(!0,!0,!1),e.culler.run(s),o.render(k,s),e.pass=D;for(let F=1;F<=6;F++){let P=g[F-1],V=g[F],U=F===1?f:P.atlas?y:m,K=V.atlas?y:m,X=F===1?i:n;X.uniforms.tSrc.value=U.texture,X.uniforms.uSrc.value.copy(a.uLvl.value[F-1]),F===1&&(X.uniforms.uSrc.value.set(1,0,0,1),X.uniforms.tDepth.value=f.depthTexture),X.uniforms.uTexel.value=1/U.height,X.uniforms.uSide.value=F>=4?(F&1?1:-1)*.1*2**F/x.w:0,h.material=X,K.viewport.set(0,V.y,x.w,V.h),K.scissor.set(0,V.y,x.w,V.h),o.setRenderTarget(K),o.render(l,d)}}finally{e.pass=D,o.setRenderTarget(B,E,L),o.xr.enabled=I,o.shadowMap.autoUpdate=T,o.autoClear=R,o.setClearColor(v,N)}return!0}function z(){b(),c.dispose(),n.dispose(),i.dispose()}return{uniforms:a,mirror:s,setSize:A,render:p,dispose:z,levels:6,overscan:1.08,get target(){return f},get atlases(){return[y,m]}}}var Jn=`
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
`,g0=`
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
}`,v0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${Jn}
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
}`,w0=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${Jn}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,y0=`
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
}`,lo={VERT:g0,WATER_FRAG:v0,LAND_FRAG:w0,BED_FRAG:y0};var co=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],er=680,x0=.22,Ye={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function b0(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],s=new Float32Array(t.length*o.length*3),a=0;for(let i of o)for(let n of t)s.set([n,0,i],3*a++);let c=[];for(let i=0;i<o.length-1;i++)for(let n=0;n<t.length-1;n++){let h=i*t.length+n,l=h+t.length;c.push(h,l,h+1,h+1,l,l+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(s,3)),r.setIndex(c),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function k0(e){let{THREE:t,scene:o,params:s,uniforms:a,LAYERS:c}=e,r=e.CONFIG.LEVELS.water,i=await Yn(e),n=Xn(e),h=Qn(e),l={tGroundNear:{value:i.near.texture},tGroundFar:{value:i.far.texture},uGroundNear:{value:i.near.map},uGroundFar:{value:i.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},d={...a,...l,...h.uniforms,tRipple:{value:n.texture},uLayerMat:{value:co.map(()=>new t.Vector4)},uLayerOff:{value:co.map(()=>new t.Vector2)},uLayerAxis:{value:co.map(()=>new t.Vector4)},uLayerAmp:{value:co.map(w=>w.amp)},uLayerSwell:{value:co.map(w=>w.swell)},uLayerLane:{value:co.map(w=>w.lane)},uReflection:{value:Ye.reflection},uDistortion:{value:Ye.distortion},uRoughness:{value:Ye.roughness},uBrightness:{value:Ye.brightness},uDepthDarkening:{value:Ye.depthDarkening},uPatches:{value:Ye.patches},uLanes:{value:Ye.lanes},uWavelets:{value:Ye.wavelets},uStreaks:{value:Ye.streaks},uFarGold:{value:Ye.farGold},uNearRed:{value:Ye.nearRed},uFarPale:{value:Ye.farPale},uLineThin:{value:Ye.lineThin},uMillMirror:{value:Ye.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ye.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(er,0)},uDebug:{value:+(e.options?.wdebug||0)}},f=b0(t),y=new t.ShaderMaterial({name:"water",uniforms:d,vertexShader:lo.VERT,fragmentShader:lo.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),m=new t.Mesh(f,y);m.name="water",m.position.y=r,m.frustumCulled=!1,m.renderOrder=-500,m.layers.set(c.MAIN_ONLY);let g=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...l},vertexShader:lo.VERT,fragmentShader:lo.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),x=new t.Mesh(f,g);x.name="water land mask",x.position.y=r+.02,x.frustumCulled=!1,x.layers.set(c.REFLECTION_ONLY);let b=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:l.uGroundColor},vertexShader:lo.VERT,fragmentShader:lo.BED_FRAG,toneMapped:!1}),A=new t.Mesh(f,b);A.name="water bed",A.position.y=r-.12,A.frustumCulled=!1,A.renderOrder=11,A.layers.set(c.MAIN_ONLY),o.add(A,m,x);let S=(w,C,_)=>s.define({id:`water.${w}`,tab:"Water",label:C,..._});S("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ye.reflection,onChange:w=>d.uReflection.value=w}),S("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ye.brightness,onChange:w=>d.uBrightness.value=w}),S("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ye.roughness,onChange:w=>d.uRoughness.value=w}),S("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ye.distortion,onChange:w=>d.uDistortion.value=w}),S("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ye.rippleSize}),S("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ye.rippleSpeed}),S("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ye.patches,onChange:w=>d.uPatches.value=w}),S("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ye.lanes,onChange:w=>d.uLanes.value=w}),S("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ye.wavelets,onChange:w=>d.uWavelets.value=w}),S("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ye.streaks,onChange:w=>d.uStreaks.value=w}),S("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ye.lineThin,onChange:w=>d.uLineThin.value=w}),S("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ye.farGold,onChange:w=>d.uFarGold.value=w}),S("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ye.nearRed,onChange:w=>d.uNearRed.value=w}),S("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ye.farPale,onChange:w=>d.uFarPale.value=w}),S("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ye.millMirror,onChange:w=>d.uMillMirror.value=w}),S("tint","Water color",{group:"Depth",type:"color",value:[...Ye.tint],scale:.25,onChange:w=>d.uTint.value.setRGB(w[0],w[1],w[2])}),S("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ye.depthDarkening,onChange:w=>d.uDepthDarkening.value=w});let v=w=>w-Math.floor(w),p=Math.sqrt(ss.kMin*ss.kMax);function z(w){let C=a.uWindDir.value,_=Math.atan2(C.y,C.x),O=s.get("water.rippleSize"),B=s.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));co.forEach((L,I)=>{let T=_+L.rot,R=Math.cos(T),N=Math.sin(T),D=L.tile*O;d.uLayerAxis.value[I].set(R,N,-N,R),d.uLayerMat.value[I].set(R/D,N/D,-N/D,R/D);let F=Zn(D/p)*B*L.pace;d.uLayerOff.value[I].set(v(L.u0-F*w/D),L.v0)});let E=w*a.uWindSpeed.value*.1;d.uPatchMap.value.set(C.x*E,C.y*E,Math.max(.5,Math.sqrt(O))),d.uFray.value.set(er/Math.sqrt(O),w*x0*B)}function k(){let w=e.quality;h.setSize(e.size.width*w.reflectionScale,e.size.height*w.reflectionScale,Math.min(4,Math.max(2,w.msaa)))}k(),s.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:w=>e.leveling()||(e.quality.reflectionScale=w,k(),M=!1)}),z(0);let M=!1;return{mesh:m,reflection:h,framesToConverge:1,update(w,C){z(C)},prerender(){let w=e.camera.projectionMatrix.elements;if(d.uMainProj.value.set(w[0],w[5]),!(e.skipMirror&&M)){m.visible=!1,A.visible=!1;try{M=h.render(o,e.camera,r)}finally{m.visible=!0,A.visible=!0}}},resize(){k(),M=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),k(),M=!1},dispose(){o.remove(A,m,x),f.dispose(),y.dispose(),g.dispose(),b.dispose(),h.dispose(),n.dispose(),i.dispose()}}}var{FRAME:Uo,CAMERA:Et,SUN:pa,WIND:ga,ATMOSPHERE:Ft,LIGHT:tr,POST:Rt,QUALITY:Mo}=Yo,bt=Math.PI/180,Yt=["sky","terrain","windmills","vegetation","water"],M0={sky:Pa,terrain:Ha,windmills:qa,vegetation:as,water:ns},S0=qe.REVISION,rs=["low","medium","high"];function or(e,t){let o=Mo[e];if(!o||!t)return null;let s=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(s,2560/Math.max(t.width||1,t.height||1,1),4)}function T0(e){let t=[...Object.keys(go),...da].flatMap(o=>["albedo","normal","rough"].map(s=>`${o}_${s}.webp`));return Promise.all(t.map(o=>new Promise(s=>{let a=new Image;a.crossOrigin="anonymous",a.onload=a.onerror=()=>s(a),a.src=e+o})))}async function z0(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(W=>setTimeout(W,0))),s=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),c=Mo[e.quality]?e.quality:"medium",r=e.samples,i=()=>{r!=null&&(w.quality.msaa=r>1?Math.min(4,Math.round(r)):0)};bs(js);let n=ws(),h=n.uniforms,l=zs(),d={taken:!1,color:new qe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:qe.NoToneMapping,target:null};function f(){d.taken||(d.taken=!0,d.autoClear=t.autoClear,t.getClearColor(d.color),d.alpha=t.getClearAlpha(),d.autoReset=t.info.autoReset,d.toneMapping=t.toneMapping,d.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=qe.NoToneMapping)}function y(){d.taken&&(d.taken=!1,t.autoClear=d.autoClear,t.setClearColor(d.color,d.alpha),t.info.autoReset=d.autoReset,t.toneMapping=d.toneMapping,t.setRenderTarget(d.target))}f();let m=new qe.Scene,g=null,x=W=>{let G=J=>{if(J!==g){W(J);for(let xe of J.children)G(xe)}};G(m)},b=new qe.PerspectiveCamera(Et.fovY,Uo.aspect,Et.near,Et.far);b.rotation.order="YXZ";let A={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};b.layers.enable(A.MAIN_ONLY);let S=new qe.DirectionalLight(16777215,0);m.add(S,S.target);let v=new qe.HemisphereLight(16777215,7829367,0);m.add(v);let p=Ds(t,l,{skyMask:!0}),z=new qe.TextureLoader;z.setCrossOrigin("anonymous");let k=[],M=[],w={THREE:qe,CONFIG:Yo,renderer:t,scene:m,camera:b,params:l,shared:n,uniforms:h,options:{},isShot:!1,embedded:!0,LAYERS:A,pass:"main",culler:Fs(qe),eye:{x:Et.position[0],z:Et.position[2],facing:Et.yawDeg*bt},quality:{...Mo[c]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:S,fillLight:v,rng:Ts,applyHaze:W=>Qo(W,n),addSharedUniforms:W=>Ms(W,n),windStrengthAt:(W,G)=>Ss(n,W,G),groundHeight:na,groundKind:Da,ground:{height:na,kind:Da,pathMask:sa,millLandDistance:Ea,shoreWobble:aa,noise2:Hs},loadTexture(W,G={}){let J,xe=new Promise(tt=>J=tt),Be=z.load(e.textureBase+W,J,void 0,()=>{console.warn(`Kinderdijk scene: texture ${W} did not load`),J()});return k.push(xe),M.push(Be),Be.colorSpace=G.srgb?qe.SRGBColorSpace:qe.NoColorSpace,Be.wrapS=Be.wrapT=qe.RepeatWrapping,G.repeat&&Be.repeat.set(G.repeat[0],G.repeat[1]),Be.anisotropy=G.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),Be},passes:[],envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){w.accumEpoch++,w.accumFrame=0},refreshMaterials(){x(W=>{if(W.material)for(let G of Array.isArray(W.material)?W.material:[W.material])G&&!G.userData.noHaze&&Qo(G,n)})}};i(),C0(w);let C=!1;w.leveling=()=>C,w.showQuality=(W,G)=>{l.setDefault(W,G);let J=C;C=!0,l.set(W,G),C=J};let _=e.view||{},O=W=>W&&W.width>0&&W.height>0?{w:Math.round(W.width),h:Math.round(W.height)}:null,B={cssW:_.width>0?_.width:2,cssH:_.height>0?_.height:2,dpr:_.dpr||1,most:_.most>0?_.most:1/0,share:1,out:O(_.out)},E=null;function L(W){let G=or(c,{width:B.cssW,height:B.cssH,dpr:B.dpr,coarse:e.coarse}),J=Math.min(G,B.most),xe=Math.max(2,Math.round(B.cssW*J)),Be=Math.max(2,Math.round(B.cssH*J)),tt=B.out?Math.max(xe,B.out.w):xe,je=B.out?Math.max(Be,B.out.h):Be;if(!W&&xe===w.size.width&&Be===w.size.height&&p.sceneTarget){p.setShare(B.share),E&&(E.width!==tt||E.height!==je)&&E.setSize(tt,je);return}w.size.width=xe,w.size.height=Be,p.setSize(xe,Be,w.quality.msaa,w.quality.drawScale),p.setShare(B.share),E?E.setSize(tt,je):(E=new qe.WebGLRenderTarget(tt,je,{type:qe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,generateMipmaps:!1}),E.texture.name="kinderdijk output"),b.aspect=B.cssW/B.cssH;for(let ct of Yt)w.modules[ct]?.resize?.(xe,Be);w.invalidate()}let I=W=>b.aspect>Uo.aspect?2*Math.atan(Math.tan(W*bt/2)*Uo.aspect/b.aspect)/bt:W;function T(){b.position.set(l.get("cam.x"),l.get("cam.y"),l.get("cam.z")),b.rotation.set(l.get("cam.pitch")*bt,l.get("cam.yaw")*bt,0);let W=l.get("cam.fov"),G=W;b.aspect>Uo.aspect&&(G=2*Math.atan(Math.tan(W*bt/2)*Uo.aspect/b.aspect)/bt),b.fov!==G&&(b.fov=G),b.updateProjectionMatrix(),b.updateMatrixWorld(!0)}let R=null,N=null,D=!1;function F(){if(!D){D=!0,f();for(let W of Yt)w.modules[W]?.dispose?.();R&&R.dispose(),N&&N.before(b,null,!1),g&&m.remove(g),g=null,x(W=>{if(W.geometry&&W.geometry.dispose(),W.material)for(let G of Array.isArray(W.material)?W.material:[W.material])G&&G.dispose()});for(let W of M)W.dispose();p.dispose(),E&&E.dispose(),f(),y()}}e.onTeardown&&e.onTeardown(F);let P=async()=>{if(y(),await o(),D||a())throw new Error("Kinderdijk scene: the build was called off");f()},V=new Set;function U(){try{w.refreshMaterials(),t.setRenderTarget(p.sceneTarget);for(let W of t.compile(m,b))V.add(W);for(let{root:W,camera:G,mesh:J,materials:xe,compile:Be}of[...w.passes.splice(0),...p.passes()]){if(Be){Be();continue}let tt=J.material;for(let je of xe)V.has(je)||(J.material=je,t.compile(W,G),V.add(je));J.material=tt}}catch(W){console.warn("Kinderdijk scene: shaders are built by the first frame instead",W)}t.setRenderTarget(null)}w.buildShader=(W,G)=>{try{Qo(W,n),t.setRenderTarget(p.sceneTarget),t.compile(new qe.Mesh(G,W),b,m),V.add(W)}catch(J){console.warn("Kinderdijk scene: a shader is built later instead",J)}t.setRenderTarget(null)};async function K(){let W=new Set(V);for(;;){for(let G of W)(t.properties.get(G).currentProgram?.isReady()??!0)&&W.delete(G);if(!W.size)return;await P()}}let X=Yt.length+3;w.mirrorNeed=qs(w);try{L(!0),T();let W=0;s(W,X),U();for(let G of Yt)await P(),w.modules[G]=await M0[G].create(w)||{},U(),s(++W,X);R=$s(w),N=Ks(w),U()}catch(W){throw F(),W}let ne=()=>{C||(w.quality.drawScale=l.get("quality.temporal")?l.get("quality.drawScale"):null,f(),L(!0),y())};l.on("quality.temporal",ne),l.on("quality.drawScale",ne),l.on("quality.still",W=>C||(w.quality.still=W)),l.onAny(W=>{W.startsWith("tools.")&&W!=="tools.quality"||(w.invalidate(),W.startsWith("cam.")||w.lookEpoch++,(W.startsWith("light.sun")||W.startsWith("sky.")||W==="light.ambient")&&(w.envDirty=!0))});let ie={0:"off",2:"2x",4:"4x"};function oe(W,G){if(!Mo[W])return!1;G&&G.samples!==void 0&&(r=G.samples),c=W,Object.assign(w.quality,Mo[W]),i(),w.showQuality("quality.pixelRatio",w.quality.pixelRatio),w.showQuality("quality.msaa",ie[w.quality.msaa]||"off"),w.showQuality("quality.temporal",w.quality.drawScale!==null),w.showQuality("quality.still",!!w.quality.still),w.quality.drawScale!==null&&w.showQuality("quality.drawScale",w.quality.drawScale),f();for(let J of Yt)w.modules[J]?.setQuality?.(w.quality);return L(!0),!0}let Se=As(w),_e=new qe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ge=new qe.Matrix4,Ce=-1,Ee=-1,He=0,Ke=0,Ae={calls:0,triangles:0};function Ve(W,G,J=!1){w.time=G,h.uTime.value=G,T(),b.updateMatrixWorld();let xe=!_e.equals(b.matrixWorld)||!ge.equals(b.projectionMatrix),Be=Ce===w.accumEpoch&&!xe,tt=Math.abs(G-He)>.5?0:Ee!==w.lookEpoch?3:void 0;Ee=w.lookEpoch,h.uMoved.value.set(He,w.size.width),He=G,_e.copy(b.matrixWorld),ge.copy(b.projectionMatrix),Ce=w.accumEpoch,w.skipMirror=Be&&(w.frame&1)===1&&!R.active,t.info.reset(),w.mirrorNeed.update(b,h.uGroundScale.value===1&&(!l.has("terrain.treeLine")||l.get("terrain.treeLine")===1)),R.update(b);for(let ct of Yt)w.modules[ct]?.update?.(W,G);for(let ct of Yt)w.modules[ct]?.prerender?.(w);w.culler.run(b);let je=N.before(b,p.temporal,!xe&&tt===void 0);p.render(m,b,{grainSeed:w.frame%97,bloom:w.quality.bloom,keepBloom:Be&&(w.frame&1)===0,moved:xe,restart:tt,gathering:h.uGather,rotors:w.modules.windmills?.rotors,output:E,hold:J}),je&&je(),Ae.calls=t.info.render.calls,Ae.triangles=t.info.render.triangles,w.frame++,w.accumFrame++}try{if(y(),await Promise.all(k),D||a())throw new Error("Kinderdijk scene: the build was called off");f(),await K(),s(Yt.length+1,X);for(let W=0;W<M.length;W++)await P(),M[W].image&&t.initTexture(M[W]),s(Yt.length+1+(W+1)/M.length,X);await P(),Ve(0,0),s(X,X),y()}catch(W){throw F(),W}let be=()=>{let W=h.uSunDir.value,G=W.clone().transformDirection(b.matrixWorldInverse);return{sunDir:[W.x,W.y,W.z],sunView:[G.x,G.y,G.z],sun:[h.uSunColor.value.r,h.uSunColor.value.g,h.uSunColor.value.b],ambient:h.uAmbient.value,haze:h.uHaze.value.x,glare:l.has("light.glare")?l.get("light.glare"):Rt.glare}};T(),b.updateMatrixWorld();let ce=be(),Re={fov:no.fovY,matrixWorld:b.matrixWorld.clone()},Ue=new qe.Matrix4;return{ctx:w,params:l,get quality(){return c},setQuality(W){if(D)return!1;let G=oe(W);return y(),G},resize(W,G,J,xe,Be){D||!(W>0&&G>0)||(B.cssW=W,B.cssH=G,B.dpr=J||1,B.most=xe>0?xe:1/0,B.out=O(Be),f(),L(!1),y())},setShare(W){W=Math.round(Math.min(1,Math.max(.5,W))*100)/100,W!==B.share&&(B.share=W,p.setShare(W))},get share(){return B.share},setFlock(W){R.setTexture(W)},world(W){if(D)return;let G=Math.min(.1,Math.max(0,W||0));Ke+=G,f(),Ve(G,Ke,!0),y()},veil(){if(D||!p.held)return null;f();let W=p.veil();return y(),W},finish(W){D||!p.held||(f(),t.info.reset(),p.finish(W||null),Ae.calls+=t.info.render.calls,Ae.triangles+=t.info.render.triangles,y())},closeUp(W,G){if(D)return null;f();try{return Se.draw(b,W,G)}finally{y()}},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return w.size.width},get height(){return w.size.height}},depth:{get texture(){let W=p.sceneTarget&&p.sceneTarget.depthTexture;return W||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:no.near,far:no.far},get light(){return{...be(),was:ce}},get solids(){return w.modules.windmills?w.modules.windmills.solids():[]},adopt(W){D||(g&&g!==W&&m.remove(g),g=W||null,g&&m.add(g))},get built(){return{camera:Re.matrixWorld.elements.slice()}},get lens(){let W=1/Math.tan(I(Re.fov)*bt/2);return{x:W/b.aspect,y:W}},get cameraMoved(){b.updateMatrixWorld();let W=Math.tan(Re.fov*bt/2)/Math.tan(l.get("cam.fov")*bt/2);Ue.copy(b.matrixWorldInverse).multiply(Re.matrixWorld);let G=Math.abs(W-1)<1e-6;for(let J=0;G&&J<16;J++)G=Math.abs(Ue.elements[J]-(J%5===0?1:0))<1e-6;return G?null:{view:Ue.elements.slice(),zoom:W}},frame(W){if(D)return;let G=Math.min(.1,Math.max(0,W||0));Ke+=G,f(),Ve(G,Ke),y()},output:{get texture(){return E.texture},get width(){return E.width},get height(){return E.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-l.get("light.glare")*2.3},get exposure(){return l.get("light.exposure")}},get grade(){return{exposure:l.get("light.exposure"),contrast:l.get("light.contrast"),saturation:l.get("light.saturation")}},setting(W,G){return G!==void 0&&l.set(W,G),l.get(W)},stats(){return{time:Ke,calls:Ae.calls,triangles:Ae.triangles,size:{...w.size},quality:c,share:B.share,programs:t.info.programs?.length??0}},speedSteps(){if(D)return[];let W=w.modules,G=()=>{w.lookEpoch++,w.invalidate()},J=We=>!We||!We.visible?null:(We.visible=!1,()=>We.visible=!0),xe=(We,rt)=>{if(!We||!We[rt])return null;let at=We[rt];return We[rt]=()=>{},()=>We[rt]=at},Be=(We,rt)=>{let at=w.quality[We];return at===rt?null:(w.quality[We]=rt,()=>w.quality[We]=at)},tt=(...We)=>We.some(Boolean)?()=>We.forEach(rt=>rt&&rt()):null,je=We=>We?(f(),L(!0),y(),()=>{We(),f(),L(!0),y()}):null,ct=We=>()=>w.quality.drawScale===null||B.share!==1?null:(p.setShare(We),()=>p.setShare(B.share)),It=rs[rs.indexOf(c)-1];return[["without plants",()=>J(W.vegetation?.group)],["every plant whole",()=>W.vegetation?.useLevels?.(!1)?()=>W.vegetation.useLevels(!0):null],[`plants simpler from nearer by (as at ${It})`,()=>It&&W.vegetation?.tryLevels?W.vegetation.tryLevels(Mo[It].lod):null],["without mills",()=>J(W.windmills?.group)],["without ground",()=>J(W.terrain?.ground)],["without water",()=>tt(J(W.water?.mesh),xe(W.water,"prerender"))],["water mirror image held",()=>xe(W.water,"prerender")],["still parts drawn every frame",()=>Be("still",!1)],["clouds held",()=>xe(W.sky,"prerender")],["clouds worked out every second frame",()=>(w.quality.cloudEvery||1)===1?Be("cloudEvery",2):null],["without glare",()=>Be("bloom",!1)],["scene without edge smoothing",()=>je(w.quality.msaa?Be("msaa",0):null)],["scene drawn at 70% size",ct(.7)],["scene drawn at 50% size",ct(.5)]].map(([We,rt])=>({name:We,apply(){let at=rt();return at?(G(),()=>{at(),G()}):null}}))},dispose:F}}function C0(e){let{params:t,uniforms:o,sunLight:s}=e,a=l=>t.define(l),c=l=>[l[0],l[1],l[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:c(Ft.zenith),scale:.5,onChange:l=>o.uSkyZenith.value.setRGB(...l)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:c(Ft.mid),scale:1.5,onChange:l=>o.uSkyMid.value.setRGB(...l)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:c(Ft.horizon),scale:3,onChange:l=>o.uSkyHorizon.value.setRGB(...l)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:c(Ft.glow),scale:4,onChange:l=>o.uGlowColor.value.setRGB(...l).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:l=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(l)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Ft.glowWidthDeg,onChange:l=>o.uGlowShape.value.x=l*bt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Ft.glowHeightDeg,onChange:l=>o.uGlowShape.value.y=Math.sin(l*bt)});let r=()=>ys(o,Ft.hazeDensity*t.get("sky.hazeDensity"),t.get("sky.hazeHeight"),Ft.hazeDensity);a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze: half hidden at",min:0,max:100,step:.01,curve:4,value:Ft.haze,show:l=>xs(Ft.hazeDensity*l),note:"How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.",onChange:r}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Ft.hazeHeight,onChange:r}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:l=>o.uHazeTint.value.setRGB(...l)}),r();let i=()=>{let l=t.get("light.sunHeight");o.uSunDir.value.set(...zo(t.get("light.sunDirection"),l));let d=t.get("light.sunColor");o.uSunColor.value.setRGB(d[0],d[1],d[2]).multiplyScalar(t.get("light.sunIntensity"));let f=Math.min(1,Math.max(0,(l+.5)/4));s.intensity=f*f*(3-2*f)*t.get("light.sunIntensity")*3,s.color.setRGB(d[0],d[1],d[2]),s.position.copy(o.uSunDir.value).multiplyScalar(500),s.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:pa.elevationDeg,onChange:i}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:pa.azimuthDeg,onChange:i}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:c(pa.color),onChange:i}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:pa.intensity,onChange:i}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:l=>(o.uAmbient.value=l,e.scene.environmentIntensity=l)});let n=()=>{let l=t.get("light.fillColor"),d=t.get("light.fill");e.fillLight.color.setRGB(l[0],l[1],l[2]),e.fillLight.groundColor.setRGB(l[0]*.42,l[1]*.4,l[2]*.32),e.fillLight.intensity=d*Math.PI,o.uFillLight.value.setRGB(l[0]*d,l[1]*d,l[2]*d)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:tr.fill,onChange:n}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:c(tr.fillColor),onChange:n}),n(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Rt.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Rt.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Rt.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Rt.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Rt.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Rt.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Rt.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Rt.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Rt.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Rt.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Rt.grainColor}),i();let h=Math.atan2(ga.dir[0],ga.dir[1])/bt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ga.speed,onChange:l=>o.uWindSpeed.value=l}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(h),onChange:l=>o.uWindDir.value.set(Math.sin(l*bt),Math.cos(l*bt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ga.gust,onChange:l=>o.uWindGust.value.x=l}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:l=>o.uGroundScale.value=l}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:Et.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:Et.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:Et.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:Et.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:Et.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:Et.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return mr(R0);})();
