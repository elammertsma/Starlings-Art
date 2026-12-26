var KinderdijkScene=(()=>{var Ws=Object.create;var Wo=Object.defineProperty;var Os=Object.getOwnPropertyDescriptor;var qs=Object.getOwnPropertyNames;var Us=Object.getPrototypeOf,Ks=Object.prototype.hasOwnProperty;var js=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}},oo=(e,t)=>{for(var o in t)Wo(e,o,{get:t[o],enumerable:!0})},en=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of qs(t))!Ks.call(e,a)&&a!==o&&Wo(e,a,{get:()=>t[a],enumerable:!(n=Os(t,a))||n.enumerable});return e};var Yt=(e,t,o)=>(o=e!=null?Ws(Us(e)):{},en(t||!e||!e.__esModule?Wo(o,"default",{value:e,enumerable:!0}):o,e)),$s=e=>en(Wo({},"__esModule",{value:!0}),e);var Vt=js(($i,tn)=>{if(typeof THREE>"u")throw new Error("3D scene: load vendor/three.r188.js before the scene script");tn.exports=THREE});var qi={};oo(qi,{QUALITY_NAMES:()=>Vi,REVISION:()=>Ni,create:()=>Wi,pictureScale:()=>Bs});var Oe=Yt(Vt());var Oo={};oo(Oo,{ATMOSPHERE:()=>_t,CAMERA:()=>ao,FRAME:()=>Ys,LANDMARKS:()=>tr,LAYOUT:()=>Lt,LEVELS:()=>Wt,LIGHT:()=>Qs,MILLS:()=>Zs,MILL_HUB_OFFSET:()=>da,MILL_SHAFT_TILT_DEG:()=>on,POST:()=>Js,QUALITY:()=>er,SEED:()=>fa,SUN:()=>ho,WIND:()=>Xt,cameraForward:()=>Xs,millFrame:()=>or,sunDirection:()=>yo});var Ys={width:2752,height:1536,aspect:1.7916666666666667},ao={position:[0,2.6,0],yawDeg:26.28,pitchDeg:13.73,fovY:42.69,near:.25,far:12e3};function Xs(e=ao.yawDeg,t=ao.pitchDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var ho={azimuthDeg:29.4,elevationDeg:-2.5,color:[1,.42,.16],intensity:1};function yo(e=ho.azimuthDeg,t=ho.elevationDeg){let o=e*Math.PI/180,n=t*Math.PI/180;return[-Math.sin(o)*Math.cos(n),Math.sin(n),-Math.cos(o)*Math.cos(n)]}var Xt={dir:[-.777,-.63],speed:3,gust:.45,gustScale:38,gustSpeed:.55},Wt={water:0,waterBed:-1.2,millYard:.45,leftBank:.4,dikeTop:1,field:.4},Lt={dike:{xReedsOuter:-9,xWater:-3.2,xCrestL:-1.2,xCrestR:3.6,xDitch:8},path:{xCenter:1.54,width:1.42,trackWidth:.56},ditchRight:{xNear:8,xFar:12.3,course:[[40,7.2,12.8],[-45,7.2,12.7],[-59,7.2,12.6],[-74,7.4,12.5],[-92,7.7,12.3],[-109,7.8,12.2],[-120,7.7,11.4],[-132,7.7,10.6],[-144,7.9,9.4],[-150,8.9,8.1],[-157,8,7.2],[-164,7,8.6],[-184,7,8.7],[-196,8,7]]},canal:{xLeft:-27.5,xRight:-3.2},millShore:[[-11.5,-1500],[-11.5,-420],[-12,-340],[-14,-290],[-18.9,-254.5],[-23,-234],[-26.2,-213.5],[-27.7,-186],[-27.7,-159],[-30.5,-134],[-30,-111],[-26.6,-95.5],[-28.6,-88],[-28.2,-81],[-26.6,-74.5],[-27.6,-69],[-28.6,-62],[-28.3,-54],[-27.4,-47.5],[-26.7,-42.6],[-27.8,-39.8],[-32.4,-37.5],[-41.6,-32.8],[-47.8,-27.5],[-62,-19],[-90,-10],[-400,-8]],basinSouthShoreZ:34,treeLineDist:900},on=13,da=3.6,Zs=[{id:"mill1",x:-61.1,z:-79,ground:.35,hub:13.89,radius:13.9,yawDeg:57,bladeDeg:-2,rpm:3.1,detail:"hero"},{id:"mill2",x:-65.7,z:-221.1,ground:.1,hub:13.85,radius:14.2,yawDeg:11,bladeDeg:44.3,rpm:2.6,detail:"mid"},{id:"mill3",x:-80,z:-411.3,ground:.45,hub:13.76,radius:13.9,yawDeg:14.5,bladeDeg:6.4,rpm:3.4,detail:"far"},{id:"mill4",x:-83.1,z:-596,ground:.45,hub:14.07,radius:13.9,yawDeg:35.7,bladeDeg:-30.1,rpm:2.9,detail:"far"},{id:"mill5",x:-86.3,z:-779.9,ground:.45,hub:14.6,radius:13.9,yawDeg:18,bladeDeg:15,rpm:3.2,detail:"far"}],_t={zenith:[.04,.036,.08],mid:[.64,.37,.39],horizon:[.76,.26,.1],glow:[.78,.52,.19],glowWidthDeg:17,glowHeightDeg:6,hazeDensity:12e-5,hazeHeight:60},Qs={fill:.18,fillColor:[.8,.9,1]},Js={exposure:1,contrast:1.08,saturation:1.1,bloom:0,bloomThreshold:.6,glare:.03,softness:.9,smoothing:0,vignette:.22,grain:.016,grainColor:.5},er={low:{name:"low",pixelRatio:1,drawScale:.5,still:!0,cloudScale:.2,cloudSteps:28,cloudEvery:4,cloudCell:2,reflectionScale:.2,vegetation:.2,plants:{grass:0,shrub:.2},msaa:2,msaaFull:0,bloom:!0,lod:{on:!0,reed:[5,5],grass:[5,5],shrub:[5,5],mirror:.2,clump:2}},medium:{name:"medium",pixelRatio:1,drawScale:.6,still:!0,cloudScale:.35,cloudSteps:48,cloudEvery:2,cloudCell:4,reflectionScale:.4,vegetation:.6,plants:{grass:.5,shrub:.6},msaa:2,msaaFull:2,bloom:!0,lod:{on:!0,reed:[25,45],grass:[20,35],shrub:[25,25],mirror:.4,clump:4}},high:{name:"high",pixelRatio:1.5,drawScale:.7,still:!0,cloudScale:.5,cloudSteps:72,cloudEvery:1,cloudCell:4,reflectionScale:.6,vegetation:1,plants:{grass:1,shrub:1},msaa:2,msaaFull:4,bloom:!0,lod:{on:!0,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}},shot:{name:"shot",pixelRatio:1,drawScale:null,still:!1,cloudScale:.75,cloudSteps:96,cloudEvery:1,cloudCell:2,reflectionScale:1,vegetation:1,plants:{grass:1,shrub:1},msaa:4,msaaFull:4,bloom:!0,lod:{on:!1,reed:[45,80],grass:[30,60],shrub:[40,40],mirror:.6,clump:5}}},fa=20261222,tr=[{name:"mill1 hub",world:"hub:mill1",px:[1004,1e3]},{name:"mill1 top tip",world:"tip:mill1:0",px:[1006,738]},{name:"mill1 left tip",world:"tip:mill1:1",px:[712,973]},{name:"mill1 right tip",world:"tip:mill1:3",px:[1262,1026]},{name:"mill1 base",world:"base:mill1",px:[970,1290]},{name:"mill2 hub",world:"hub:mill2",px:[1717,1146]},{name:"mill2 upper left tip",world:"tip:mill2:0",px:[1632,1061]},{name:"mill2 lower right tip",world:"tip:mill2:2",px:[1803,1232]},{name:"mill3 hub",world:"hub:mill3",px:[1924,1186]},{name:"mill3 top tip",world:"tip:mill3:0",px:[1912,1119]},{name:"mill4 hub",world:"hub:mill4",px:[2045,1203]},{name:"mill5 hub",world:"hub:mill5",px:[2109,1213]},{name:"horizon",world:[-4e3,0,-8e3],px:[null,1249]},{name:"path vanishing point",world:[1.2,1,-9e3],px:[2375,1250]},{name:"path left edge",world:[.75,1,-25.28],px:[2470,1400]},{name:"path right edge",world:[2.4,1,-26.1],px:[2640,1400]},{name:"mill shore, left frame edge",world:[-47.84,0,-27.48],px:[0,1368]},{name:"mill shore, below mill",world:[-32.43,0,-37.74],px:[850,1362]},{name:"mill shore corner",world:[-23.39,0,-40.85],px:[1250,1365]},{name:"canal left bank",world:[-27.5,0,-100],px:[1767,1302]},{name:"canal left bank far",world:[-27.5,0,-131.5],px:[1900,1290]},{name:"right ditch near edge",world:[8,0,-133.6],px:[2537,1295]},{name:"right ditch far edge",world:[11.97,0,-88.41],px:[2752,1322]}];function or(e){let t=e.yawDeg*Math.PI/180,o=on*Math.PI/180,n=[Math.sin(t),0,Math.cos(t)];return{yaw:t,tilt:o,fwd:n,base:[e.x,e.ground,e.z],hub:[e.x+n[0]*da,e.ground+e.hub,e.z+n[2]*da]}}var it=Yt(Vt());var an=Math.PI/180;function rn(){return{uniforms:{uTime:{value:0},uGather:{value:0},uMoved:{value:new it.Vector2(0,1)},uWindDir:{value:new it.Vector2(Xt.dir[0],Xt.dir[1])},uWindSpeed:{value:Xt.speed},uWindGust:{value:new it.Vector3(Xt.gust,Xt.gustScale,Xt.gustSpeed)},uSunDir:{value:new it.Vector3(...yo())},uSunColor:{value:new it.Color(...ho.color).multiplyScalar(ho.intensity)},uAmbient:{value:1},uFillLight:{value:new it.Color(0,0,0)},uSkyZenith:{value:new it.Color(..._t.zenith)},uSkyMid:{value:new it.Color(..._t.mid)},uSkyHorizon:{value:new it.Color(..._t.horizon)},uGlowColor:{value:new it.Color(..._t.glow)},uGlowShape:{value:new it.Vector2(_t.glowWidthDeg*an,Math.sin(_t.glowHeightDeg*an))},uHaze:{value:new it.Vector2(_t.hazeDensity,_t.hazeHeight)},uHazeTint:{value:new it.Color(1,1,1)},uGroundScale:{value:1}}}}var ar=`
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
`,nr=`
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
`,sr=`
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
`,nn=!1;function ln(e){nn||(nn=!0,it.ShaderChunk.kd_shared_pars=ar,it.ShaderChunk.kd_wind=nr,it.ShaderChunk.kd_atmosphere=`#ifndef KD_ATMOSPHERE
#define KD_ATMOSPHERE
${e}
#endif
`,it.ShaderChunk.kd_haze=sr)}function pa(e,t){if(!e||e.userData.kdHaze||e.isShaderMaterial)return e;e.userData.kdHaze=!0;let o=e.onBeforeCompile,n=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=function(a,i){o&&o.call(this,a,i),Object.assign(a.uniforms,cn(t.uniforms,a.uniforms)),a.vertexShader=a.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vKdViewPos;").replace("#include <fog_vertex>","vKdViewPos = mvPosition.xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vKdViewPos;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>`).replace("#include <fog_fragment>","gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);")},e.customProgramCacheKey=function(){return(n?n():"")+"|kdHaze"},e.needsUpdate=!0,e}function cn(e,t){let o={};for(let n in e)n in t||(o[n]=e[n]);return o}function un(e,t){Object.assign(e.uniforms,cn(t.uniforms,e.uniforms))}function qo(e){return e-Math.floor(e)}function Uo(e,t){let o=qo(e*.1031),n=qo(t*.1031),a=qo(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,qo((o+n)*a)}function sn(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=Uo(o,n),c=Uo(o+1,n),f=Uo(o,n+1),d=Uo(o+1,n+1);return s+(c-s)*r+(f-s)*l+(s-c-f+d)*r*l}function hn(e,t,o,n=e.uniforms.uTime.value){let a=e.uniforms,i=n*a.uWindSpeed.value*a.uWindGust.value.z,r=(t-a.uWindDir.value.x*i)/a.uWindGust.value.y,l=(o-a.uWindDir.value.y*i)/a.uWindGust.value.y,s=sn(r,l)*.65+sn(r*2.7+11.3,l*2.7+11.3)*.35;return a.uWindSpeed.value/3*(1-.5*a.uWindGust.value.x+1.3*a.uWindGust.value.x*s)}function dn(e=""){let t=fa>>>0;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),2654435761)>>>0;let o=t||1,n=()=>{o=o+1831565813>>>0;let a=o;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return n.range=(a,i)=>a+(i-a)*n(),n.int=(a,i)=>Math.floor(n.range(a,i+1)),n.gauss=()=>{let a=0,i=0;for(;a===0;)a=n();for(;i===0;)i=n();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*i)},n.pick=a=>a[Math.floor(n()*a.length)],n}var xo=["Sky","Lighting","Water","Terrain","Foliage","Windmills","Camera","Quality","Tools"];function fn(){let e=new Map,t=new Map,o=new Set;function n(m){if(e.has(m.id))throw new Error(`Parameter defined twice: ${m.id}`);if(!xo.includes(m.tab))throw new Error(`Unknown tab "${m.tab}" for ${m.id}`);let x={type:"range",...m};return x.default=ma(x.value),e.set(x.id,x),x.onChange&&l(x.id,x.onChange),x}function a(m){let x=e.get(m);if(!x)throw new Error(`Unknown parameter: ${m}`);return x.value}function i(m,x,C={}){let A=e.get(m);if(!A)return!1;if(A.type==="range"){if(x=Number(x),!Number.isFinite(x))return!1;C.unclamped||(x=Math.min(A.max,Math.max(A.min,x)))}return A.value=x,C.silent||r(m,x),!0}function r(m,x){let C=t.get(m);if(C)for(let A of C)A(x,m);for(let A of o)A(m,x)}function l(m,x){return t.has(m)||t.set(m,new Set),t.get(m).add(x),()=>t.get(m).delete(x)}function s(m){return o.add(m),()=>o.delete(m)}function c(m){let x=e.get(m);x&&x.type==="button"&&r(m,!0)}function f(m){for(let x of e.values())m&&x.tab!==m||x.type==="button"||x.type==="readout"||x.noReset||i(x.id,ma(x.default))}function d(m=!1){let x={};for(let C of e.values())C.type==="button"||C.type==="readout"||C.noExport||m&&JSON.stringify(C.value)===JSON.stringify(C.default)||(x[C.id]=C.value);return x}function h(m){for(let x in m)e.has(x)&&i(x,m[x])}function w(m){let x=[...e.values()].filter(C=>!m||C.tab===m);return m?x.sort((C,A)=>(C.order||0)-(A.order||0)):x}function v(m,x){let C=e.get(m);C&&(C.default=ma(x))}return{define:n,get:a,set:i,on:l,onAny:s,press:c,reset:f,exportValues:d,importValues:h,list:w,setDefault:v,has:m=>e.has(m)}}function ma(e){return typeof e=="object"&&e!==null?JSON.parse(JSON.stringify(e)):e}var pn="kinderdijk.panel.v1";function rr(){try{return JSON.parse(localStorage.getItem(pn))||{}}catch{return{}}}function ir(e){try{localStorage.setItem(pn,JSON.stringify(e))}catch{}}function $e(e,t={},o=[]){let n=document.createElement(e);for(let a in t)a==="class"?n.className=t[a]:a==="text"?n.textContent=t[a]:n.setAttribute(a,t[a]);for(let a of o)n.append(a);return n}function lr(e,t){if(typeof e!="number")return String(e);let o=String(t??.01),n=o.includes("e-")?Number(o.split("e-")[1]):o.includes(".")?o.split(".")[1].length:0;return e.toFixed(Math.min(5,n))}function cr(e){let t=o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function ur(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function mn(e,t,o={}){let n=rr(),a=o.open??!1,i=xo.includes(n.tab)?n.tab:xo[0],r=new Map,l=$e("button",{class:"kd-toggle",type:"button","aria-expanded":"false","aria-controls":"kd-panel"},[$e("span",{class:"kd-toggle-dot"}),$e("span",{text:"Debug"})]),s=$e("div",{class:"kd-tabs",role:"tablist"}),c=$e("div",{class:"kd-body",role:"tabpanel"}),f=$e("span",{class:"kd-status","aria-live":"polite"}),d=$e("button",{type:"button",class:"kd-btn",text:"Reset tab"}),h=$e("button",{type:"button",class:"kd-btn",text:"Reset all"}),w=$e("button",{type:"button",class:"kd-btn kd-btn-accent",text:"Copy settings"}),v=$e("div",{class:"kd-footer"},[d,h,w,f]),m=$e("textarea",{class:"kd-copybox",readonly:"",rows:"4","aria-label":"Settings as JSON"});m.hidden=!0;let x=$e("section",{class:"kd-panel",id:"kd-panel","aria-label":"Debug panel"},[s,c,m,v]);x.hidden=!0,e.append(l,x);let C=new Map;for(let p of xo){let D=$e("button",{type:"button",class:"kd-tab",role:"tab",text:p});D.addEventListener("click",()=>g(p)),C.set(p,D),s.append(D)}function A(p){a=p,x.hidden=!a,l.setAttribute("aria-expanded",String(a)),l.classList.toggle("is-open",a),a&&(k(),C.get(i).scrollIntoView({block:"nearest",inline:"center"}))}l.addEventListener("click",()=>A(!a));function g(p){i=p,n.tab=p,ir(n),k(),C.get(p).scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}function k(){for(let[T,R]of C)R.classList.toggle("is-active",T===i),R.setAttribute("aria-selected",String(T===i));r.clear(),c.textContent="",m.hidden=!0;let p=t.list(i).filter(T=>!T.hidden);if(!p.length){c.append($e("p",{class:"kd-empty",text:"Nothing to adjust here yet."}));return}let D=null;for(let T of p)T.group&&T.group!==D&&(D=T.group,c.append($e("h3",{class:"kd-group",text:D}))),c.append(y(T))}function y(p){let D=`kd-${p.id.replace(/[^a-z0-9]/gi,"-")}`;if(p.type==="button"){let F=$e("button",{type:"button",class:"kd-btn kd-btn-wide",text:p.label});return F.addEventListener("click",()=>t.press(p.id)),$e("div",{class:"kd-row kd-row-button"},[F])}let T=$e("label",{class:"kd-label",for:D,text:p.label});if(p.type==="readout"){let F=$e("output",{class:"kd-readout",id:D});return r.set(p.id,()=>F.textContent=String(t.get(p.id))),r.get(p.id)(),$e("div",{class:"kd-row"},[T,F])}if(p.type==="toggle"){let F=$e("input",{type:"checkbox",id:D,class:"kd-check"});return F.addEventListener("change",()=>t.set(p.id,F.checked)),r.set(p.id,()=>F.checked=!!t.get(p.id)),r.get(p.id)(),$e("div",{class:"kd-row kd-row-toggle"},[T,F])}if(p.type==="select"){let F=$e("select",{id:D,class:"kd-select"});for(let I of p.options){let z=typeof I=="object"?I.value:I,b=typeof I=="object"?I.label:I;F.append($e("option",{value:z,text:b}))}return F.addEventListener("change",()=>t.set(p.id,F.value)),r.set(p.id,()=>F.value=String(t.get(p.id))),r.get(p.id)(),$e("div",{class:"kd-row"},[T,F])}if(p.type==="color"){let F=$e("input",{type:"color",id:D,class:"kd-color"}),I=p.scale??1;return F.addEventListener("input",()=>t.set(p.id,ur(F.value).map(z=>z*I))),r.set(p.id,()=>F.value=cr(t.get(p.id).map(z=>z/I))),r.get(p.id)(),$e("div",{class:"kd-row"},[T,F])}let R=$e("input",{type:"range",id:D,class:"kd-range",min:p.min,max:p.max,step:p.step??.01}),M=$e("output",{class:"kd-value",for:D});return R.addEventListener("input",()=>t.set(p.id,parseFloat(R.value))),r.set(p.id,()=>{let F=t.get(p.id);R.value=F,M.textContent=lr(F,p.step??.01)+(p.unit?` ${p.unit}`:"")}),r.get(p.id)(),$e("div",{class:"kd-row kd-row-range"},[T,R,M])}t.onAny(p=>{let D=r.get(p);D&&D()});function S(p){f.textContent=p,clearTimeout(S.t),S.t=setTimeout(()=>f.textContent="",1800)}return d.addEventListener("click",()=>{t.reset(i),S(`${i} reset`)}),h.addEventListener("click",()=>{t.reset(),S("All reset")}),w.addEventListener("click",async()=>{let p=JSON.stringify(t.exportValues(),null,2);try{await navigator.clipboard.writeText(p),S("Copied")}catch{m.hidden=!1,m.value=p,m.focus(),m.select(),S("Select and copy")}}),A(a),{setOpen:A,selectTab:g,refresh:k,get isOpen(){return a},get activeTab(){return i},setVisible(p){e.style.display=p?"":"none"}}}var gn=`/* The scene's settings panel inside a host page (embed.js, panel()): the look of the panel on the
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
`;var Qe=Yt(Vt());var Je=Yt(Vt()),wn=16;function vn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}var dr=Array.from({length:wn},(e,t)=>[vn(t+1,2)-.5,vn(t+1,3)-.5]),fr=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,pr=`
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
}`;function yn(e){let t=new Je.ShaderMaterial({vertexShader:fr,fragmentShader:pr,uniforms:{tNow:{value:null},tPast:{value:null},tBefore:{value:null},uShiftBefore:{value:new Je.Vector3},uHub:{value:Array.from({length:5},()=>new Je.Vector2)},uTurn:{value:Array.from({length:5},()=>new Je.Vector4)},uFull:{value:new Je.Vector2(1,1)},uSmall:{value:new Je.Vector2(1,1)},uShift:{value:new Je.Vector2},uTake:{value:new Je.Vector4(.2,1,0,1.25)},uUnproject:{value:new Je.Matrix4},uPastVP:{value:new Je.Matrix4},uEye:{value:new Je.Vector3},tDepth:{value:null},uSky:{value:0},uRange:{value:new Je.Vector2(.25,12e3)}},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=t.uniforms,n=[],a=0,i=0,r=0,l=new Je.Matrix4,s=new Je.Matrix4,c=[];function f(d){let{x:h,y:w}=o.uFull.value;d.forEach((v,m)=>{if(m>=o.uHub.value.length)return;let x=v.rotation.z,C=Math.atan2(Math.sin((c[m]??x)-x),Math.cos((c[m]??x)-x));c[m]=x;let A=s.multiplyMatrices(l,v.parent.matrixWorld).elements,g=(G,V)=>{let U=A[3]*G+A[7]*V+A[15];return[((A[0]*G+A[4]*V+A[12])/U*.5+.5)*h,((A[1]*G+A[5]*V+A[13])/U*.5+.5)*w]},k=g(0,0),y=g(1,0),S=g(0,1),p=y[0]-k[0],D=S[0]-k[0],T=y[1]-k[1],R=S[1]-k[1],M=p*R-D*T||1e-9,F=Math.cos(C)-1,I=Math.sin(C),z=R/M,b=-D/M,E=-T/M,P=p/M,B=F*z-I*E,N=F*b-I*P,L=I*z+F*E,_=I*b+F*P;o.uHub.value[m].set(k[0],k[1]),o.uTurn.value[m].set(p*B+D*L,p*N+D*_,T*B+R*L,T*N+R*_)})}return{uniforms:o,setSize(d,h){this.release();let w={type:Je.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:Je.LinearFilter,magFilter:Je.LinearFilter,generateMipmaps:!1};n=[new Je.WebGLRenderTarget(d,h,w),new Je.WebGLRenderTarget(d,h,w)],o.uFull.value.set(d,h)},restart(d=0){i=Math.min(i,d)},shift(d,h,w){let v=dr[r%wn];r++,o.uShift.value.set(v[0],v[1]),o.uSmall.value.set(h,w);let m=d.projectionMatrix.elements;return m[8]-=2*v[0]/h,m[9]-=2*v[1]/w,o.uShift.value},gather(d,h,w,v,m,x=null){return o.tNow.value=d,o.tDepth.value=x,o.uSky.value=x?1:0,o.uRange.value.set(w.near,w.far),o.tPast.value=n[a].texture,o.uTake.value.y=1/(i+1)>.06?1/(i+1):0,o.uTake.value.z=v&&i>0?1:0,l.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),f(m),o.tBefore.value=h,o.uShiftBefore.value.z=v||i===0||!h?0:1,o.uUnproject.value.copy(l).invert(),o.uEye.value.setFromMatrixPosition(w.matrixWorld),e(t,n[1-a]),o.uPastVP.value.copy(l),o.uShiftBefore.value.set(o.uShift.value.x,o.uShift.value.y,0),a=1-a,i++,n[a].texture},release(){for(let d of n)d.dispose();n=[],i=0},dispose(){this.release(),t.dispose()}}}var mr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,gr=`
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
}`,vr=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,wr=`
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
}`,yr=`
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
}`;function xn(e,t,o={}){let n=new Qe.Mesh(new Qe.PlaneGeometry(2,2),null);n.frustumCulled=!1;let a=new Qe.Scene;a.add(n);let i=new Qe.OrthographicCamera(-1,1,1,-1,0,1),r=(E,P)=>new Qe.ShaderMaterial({vertexShader:mr,fragmentShader:E,uniforms:P,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r(gr,{tSrc:{value:null},uThreshold:{value:.85},uBloom:{value:0},uGlare:{value:0}}),s=r(vr,{tSrc:{value:null},uTexel:{value:new Qe.Vector2}}),c=r(wr,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Qe.Vector2}}),f=r(yr,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uGlare:{value:0},uHalo:{value:0},uSharp:{value:0},uSoft:{value:0},uSmooth:{value:0},uVignette:{value:.25},uGrain:{value:.02},uGrainColor:{value:.5},uSeed:{value:0},uSky:{value:0},uHost:{value:0},uResolution:{value:new Qe.Vector2(1,1)}}),d=null,h=null,w=null,v=[],m=[],x={w:0,h:0,msaa:-1,scale:1},C=null,A={w:0,h:0},g=null,k=5,y={value:.6};function S(E,P,B,N=null){if(w=null,x.w===E&&x.h===P&&x.msaa===B&&x.scale===N)return;x={w:E,h:P,msaa:B,scale:N},b(),A={w:Math.max(2,Math.round(E*(N??1))),h:Math.max(2,Math.round(P*(N??1)))},N!==null&&(g=yn(D),g.setSize(E,P)),d=new Qe.WebGLRenderTarget(A.w,A.h,{type:Qe.HalfFloatType,samples:B,depthBuffer:!0,stencilBuffer:!1,depthTexture:o.skyMask&&g?new Qe.DepthTexture(A.w,A.h):null}),d.texture.minFilter=Qe.LinearFilter,d.texture.magFilter=Qe.LinearFilter,h=g?d.clone():null,C=null;let L=Math.max(2,Math.floor(E/2)),_=Math.max(2,Math.floor(P/2));for(let G=0;G<k;G++){let V={type:Qe.HalfFloatType,depthBuffer:!1,minFilter:Qe.LinearFilter,magFilter:Qe.LinearFilter};v.push(new Qe.WebGLRenderTarget(L,_,V)),G<k-1&&m.push(new Qe.WebGLRenderTarget(L,_,V)),L=Math.max(2,Math.floor(L/2)),_=Math.max(2,Math.floor(_/2))}f.uniforms.uResolution.value.set(E,P)}function p(E){if(g){A.w=Math.max(2,Math.round(d.width*E)),A.h=Math.max(2,Math.round(d.height*E));for(let P of[d,h])P.viewport.set(0,0,A.w,A.h),P.scissor.set(0,0,A.w,A.h),P.scissorTest=E<1;C=null}}function D(E,P){n.material=E,e.setRenderTarget(P),e.render(a,i)}function T(E,P,B={}){let N=f.uniforms;N.uExposure.value=t.get("light.exposure"),N.uContrast.value=t.get("light.contrast"),N.uSaturation.value=t.get("light.saturation"),N.uVignette.value=t.get("light.vignette"),N.uGrain.value=t.get("light.grain"),N.uGrainColor.value=t.get("light.grainColor"),N.uSeed.value=B.grainSeed??0;let L=t.get("light.glare"),_=B.bloom!==!1&&(t.get("light.bloom")>0||L>0);N.uGlare.value=_?L:0,N.uHalo.value=_?1:0,N.uSoft.value=t.get("light.softness")*x.w/2752,N.uSharp.value=g?y.value:0,N.uSmooth.value=t.get("light.smoothing")*x.w/2752,g&&B.restart!==void 0&&g.restart(B.restart),g&&([d,h]=[h,d],g.shift(P,A.w,A.h),B.gathering.value=1),e.setRenderTarget(d),e.clear(),e.render(E,P);let G=d.texture;if(g&&(P.updateProjectionMatrix(),B.gathering.value=0,G=g.gather(d.texture,C,P,B.moved,B.rotors||[],d.depthTexture),C=d.texture),B.hold){R={picture:G,opts:B,bloomOn:_,glare:L},e.setRenderTarget(null);return}z(G,B,_,L,g&&d.depthTexture?1:0,0)}let R=null;function M(E){if(!R)return!1;let P=R;return R=null,z(E||P.picture,P.opts,P.bloomOn,P.glare,E?0:g&&d.depthTexture?1:0,E?1:0,P.picture,P.veil),!0}function F(E,P,B,N){if(B&&P.keepBloom&&w)return w;if(B){l.uniforms.tSrc.value=E,l.uniforms.uThreshold.value=t.get("light.bloomThreshold"),l.uniforms.uBloom.value=t.get("light.bloom"),l.uniforms.uGlare.value=N,D(l,v[0]);for(let _=1;_<k;_++)s.uniforms.tSrc.value=v[_-1].texture,s.uniforms.uTexel.value.set(.5/v[_-1].width,.5/v[_-1].height),D(s,v[_]);let L=v[k-1];for(let _=k-2;_>=0;_--)c.uniforms.tSrc.value=L.texture,c.uniforms.tAdd.value=v[_].texture,c.uniforms.uTexel.value.set(1/L.width,1/L.height),D(c,m[_]),L=m[_];return w=L.texture,w}return w=null,v[0].texture}function I(){return R?(R.veil||(R.veil=F(R.picture,R.opts,R.bloomOn,R.glare)),e.setRenderTarget(null),R.bloomOn?{texture:R.veil,keep:1-R.glare*2.3}:null):null}function z(E,P,B,N,L,_,G=E,V=null){let U=f.uniforms;U.tBloom.value=V||F(G,P,B,N),U.tScene.value=E,U.uSky.value=L,U.uHost.value=_,D(f,P.output??null),e.setRenderTarget(null)}function b(){for(let E of[d,h])E&&(E.depthTexture&&E.depthTexture.dispose(),E.dispose());h=null,g&&g.dispose(),g=null;for(let E of v)E.dispose();for(let E of m)E.dispose();v=[],m=[]}return{sharp:y,setSize:S,setShare:p,render:T,finish:M,veil:I,get held(){return R},dispose:b,get temporal(){return g},get small(){return A},get sceneTarget(){return d},get bloomTexture(){return w}}}var ga=[.4,.52,1.75],xr=8,bn=e=>e-2*Math.PI*Math.round(e/(2*Math.PI));function va(e,t,o,n){let a=ga.length,i=Array.from({length:2*a+1},()=>[]),r=[0,0,0];for(let s=0;s<e;s++){t(s,r);let c=a;r[2]>=xr&&r[1]-r[0]<Math.PI&&(r[0]>0?c=a+ga.filter(f=>r[0]>=f).length:r[1]<0&&(c=a-ga.filter(f=>-r[1]>=f).length)),i[c].push(s)}for(let s of[-1,1])for(let c=a;c>=1;c--){let f=a+s*c;if(i[f].length&&i[f].length*o<n){for(let d of i[f])i[f-s].push(d);i[f]=[]}}let l=[a];for(let s=1;s<=a;s++)l.push(a-s,a+s);return l.filter(s=>i[s].length).map(s=>Uint32Array.from(i[s]).sort())}var Ko=(e,t,o)=>[bn(Math.atan2(-(t-e.x),-(o-e.z))-e.facing),Math.hypot(t-e.x,o-e.z)];function wa(e,t,o,n){let a=0,i=0;if(t((C,A)=>{let g=Math.hypot(C-e.x,A-e.z)||1;a+=(C-e.x)/g,i+=(A-e.z)/g}),Math.hypot(a,i)<1e-6)return null;let r=Math.atan2(a,i),l=1/0,s=-1/0,c=1/0,f=0,d=!1;if(t((C,A,g=0)=>{let k=Math.hypot(C-e.x,A-e.z);if(k<=g*1.05+.5){d=!0;return}let y=bn(Math.atan2(C-e.x,A-e.z)-r),S=Math.asin(g/k);l=Math.min(l,y-S),s=Math.max(s,y+S),c=Math.min(c,k-g),f=Math.max(f,k+g)}),d||!(s-l<2))return null;let h=(s-l)/2,w=r+(l+s)/2,v=f/Math.cos(h),m=new Float32Array(24),x=0;for(let[C,A]of[[c,w-h],[c,w+h],[v,w-h],[v,w+h]])for(let g of[o,n])m[x++]=e.x+Math.sin(A)*C,m[x++]=g,m[x++]=e.z+Math.cos(A)*C;return m}function kn(e){let t=[],o=[],n=new e.Matrix4,a=new Float32Array(20),i=(r,l)=>{r.frustumCulled=!1;let s={mesh:r,block:l,inside:!0};return t.push(s),s};return{pieces:t,add:i,addSet(r,l){r.frustumCulled=!1;let s=l.map(c=>i(c.mesh,c.block));return o.push({whole:r,members:s}),s},drop(r){for(let l=t.length-1;l>=0;l--)r.has(t[l].mesh)&&t.splice(l,1);for(let l=o.length-1;l>=0;l--)r.has(o[l].whole)&&o.splice(l,1)},run(r){r.updateMatrixWorld();let l=n.copy(r.matrixWorld).invert().premultiply(r.projectionMatrix).elements;for(let s=0;s<4;s++){let c=l[s*4],f=l[s*4+1],d=l[s*4+2],h=l[s*4+3];a[s]=h+c,a[4+s]=h-c,a[8+s]=h+f,a[12+s]=h-f,a[16+s]=h+d}for(let s of t){let c=s.block,f=!0;if(c)for(let d=0;d<20&&f;d+=4){let h=!1;for(let w=0;w<24&&!h;w+=3)h=a[d]*c[w]+a[d+1]*c[w+1]+a[d+2]*c[w+2]+a[d+3]>0;f=h}s.inside=f,s.mesh.visible=f&&s.mesh.userData.on!==!1}for(let{whole:s,members:c}of o){let f=c.every(d=>d.inside||d.mesh.userData.on===!1);if(s.visible=f&&s.userData.on!==!1,f)for(let d of c)d.mesh.visible=!1}}}}function bo(e,t){let o=new e.BufferGeometry;for(let n in t.attributes)o.setAttribute(n,t.attributes[n]);return t.index&&o.setIndex(t.index),o.setDrawRange(t.drawRange.start,t.drawRange.count),t.boundingSphere&&(o.boundingSphere=t.boundingSphere.clone()),t.boundingBox&&(o.boundingBox=t.boundingBox.clone()),o}function Mn(e,t,o,n,{grow:a=r=>r,reach:i=0}={}){let r=t.attributes.position,l=t.index?t.index.array:null,s=(l?l.length:r.count)/3,c=h=>l?l[h]:h;return va(s,(h,w)=>{w[0]=1/0,w[1]=-1/0,w[2]=1/0;for(let v=0;v<3;v++){let m=c(h*3+v),[x,C]=Ko(o,r.getX(m),r.getZ(m));w[0]=Math.min(w[0],x-i/Math.max(C,1)),w[1]=Math.max(w[1],x+i/Math.max(C,1)),w[2]=Math.min(w[2],C-i)}},1,n).map(h=>{let w=new e.BufferGeometry;for(let k in t.attributes)w.setAttribute(k,t.attributes[k]);let v=new Uint32Array(h.length*3);for(let k=0;k<h.length;k++)for(let y=0;y<3;y++)v[k*3+y]=c(h[k]*3+y);w.setIndex(new e.BufferAttribute(v,1));let m=1/0,x=-1/0,C=new e.Box3,A=new e.Vector3;for(let k=0;k<v.length;k++)C.expandByPoint(A.fromBufferAttribute(r,v[k])),m=Math.min(m,A.y,a(A.y)),x=Math.max(x,A.y,a(A.y));w.boundingSphere=C.getBoundingSphere(new e.Sphere);let g=wa(o,k=>{for(let y=0;y<v.length;y++)k(r.getX(v[y]),r.getZ(v[y]),i)},m-i,x+i);return{geometry:w,block:g}})}function Sn(e,t,o){let n=t.attributes.position,a=t.index?t.index.array:null,i=(a?a.length:n.count)/3,r=s=>a?a[s]:s,l=[[],[]];for(let s=0;s<i;s++){let c=r(s*3),f=r(s*3+1),d=r(s*3+2),h=o(n.getX(c),n.getY(c),n.getZ(c),n.getX(f),n.getY(f),n.getZ(f),n.getX(d),n.getY(d),n.getZ(d));l[h?0:1].push(c,f,d)}return l.map(s=>{if(!s.length)return null;let c=new e.BufferGeometry;for(let f in t.attributes)c.setAttribute(f,t.attributes[f]);return c.setIndex(new e.BufferAttribute(Uint32Array.from(s),1)),c})}var jo={side:2.2,up:.5},br=.05;function Tn(e){let[t,o,n]=e.CONFIG.CAMERA.position,a=[o-jo.up,o,o+jo.up],i=new Map,r=[[0,0]];for(let c=0;c<8;c++)r.push([Math.cos(c*Math.PI/4)*3,Math.sin(c*Math.PI/4)*3],[Math.cos(c*Math.PI/4)*3*.5,Math.sin(c*Math.PI/4)*3*.5]);let l=(c,f)=>{let d=Math.round(c),h=Math.round(f),w=(d+32768)*65536+(h+32768),v=i.get(w);return v===void 0&&(v=r.some(([m,x])=>e.groundHeight(d+m,h+x)<br),i.set(w,v)),v},s={lean:!0,point(c,f,d){let h=Math.max(f,0);for(let w of a){let v=w/(w+h);if(l(t+(c-t)*v,n+(d-n)*v))return!0}return!1},update(c,f){let d=c.position;return s.lean=f&&Math.hypot(d.x-t,d.z-n)<=jo.side&&Math.abs(d.y-o)<=jo.up,s.lean}};return s}var dt=Yt(Vt()),kr=1.5,Mr=2800,Cn=6,ko=6,ya=3;function zn(e){let{scene:t,renderer:o,LAYERS:n}=e,a=null,i=null,r={w:0,h:0},l=0,s=0,c=!1,f=-1,d=new dt.PerspectiveCamera,h={tColor:{value:null},tDepth:{value:null},uFine:{value:new dt.Vector3},uShift:{value:null},uSmall:{value:null}},w=new dt.ShaderMaterial({name:"still parts",uniforms:h,vertexShader:`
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
}`,toneMapped:!1}),v=new dt.Mesh(new dt.PlaneGeometry(2,2),w);v.name="still parts",v.frustumCulled=!1,v.renderOrder=10,v.layers.set(n.MAIN_ONLY),v.visible=!1,t.add(v),o.domElement.addEventListener("webglcontextrestored",()=>l=0);function m(){a=[],e.modules.terrain?.group?.traverse(S=>S.isMesh&&a.push(S));let y=new Set;for(let S of e.modules.windmills?.rotors||[])S.traverse(p=>y.add(p));e.modules.windmills?.group?.traverse(S=>S.isMesh&&!y.has(S)&&!S.material.transparent&&a.push(S));for(let S of[e.sunLight,e.fillLight])S.layers.enable(ya)}let x=new dt.Vector3;function C(y){let S=0;y.getWorldDirection(x),x.y=0,x.normalize().multiplyScalar(5e3).add(y.position),x.y=0,S=x.project(y).y*.5+.6;for(let p of e.CONFIG.MILLS)x.set(p.x,p.ground*1.8+p.hub+7,p.z),x.clone().applyMatrix4(y.matrixWorldInverse).z<0&&(S=Math.max(S,x.project(y).y*.5+.5));return Math.min(1,Math.max(.05,S))}function A(y){let S=Math.min(kr,Mr/e.size.width),p=Math.round(e.size.width*S),D=Math.round(e.size.height*S),T=Math.min(D,Math.ceil(C(y)*D/32)*32);if(!i||i.width!==p||i.height!==T||r.h!==D){g();let R=new dt.DepthTexture(p,T);i=new dt.WebGLRenderTarget(p,T,{type:dt.HalfFloatType,depthTexture:R,minFilter:dt.NearestFilter,magFilter:dt.NearestFilter,generateMipmaps:!1}),i.scissorTest=!0,r={w:p,h:D},h.tColor.value=i.texture,h.tDepth.value=R,h.uFine.value.set(p,D,T)}}function g(){i&&(i.depthTexture.dispose(),i.dispose()),i=null,c=!1}function k(y,S){d.copy(y,!1),d.layers.set(ya),d.setViewOffset(r.w,r.h,0,r.h-i.height,i.width,i.height),d.updateMatrixWorld(!0);let p=Math.floor(i.width*S/ko),D=Math.floor(i.width*(S+1)/ko);i.scissor.set(p,0,D-p,i.height);for(let R of a)R.layers.enable(ya);let T=o.autoClear;o.autoClear=!1,o.setRenderTarget(i),o.clear(!0,!0,!1),e.uniforms.uGather.value=1,o.render(t,d),e.uniforms.uGather.value=0,o.setRenderTarget(null),o.autoClear=T}return{before(y,S,p){if(!S||!e.quality.still||e.isShot)return i&&g(),l=0,null;if(a||m(),l=p?l+1:0,l<Cn)return c=!1,s=0,null;if(l===Cn&&A(y),s>=ko&&f!==e.envEpoch&&(s=0),s<ko&&(s===0&&(f=e.envEpoch),k(y,s++),s===ko&&(c=!0)),!c)return null;h.uShift.value=S.uniforms.uShift.value,h.uSmall.value=S.uniforms.uSmall.value;let D=a.filter(T=>T.visible);for(let T of D)T.visible=!1;return v.visible=!0,()=>{for(let T of D)T.visible=!0;v.visible=!1}},get active(){return c},get target(){return i}}}function $o(e){return e-Math.floor(e)}function Yo(e,t){let o=$o(e*.1031),n=$o(t*.1031),a=$o(e*.1031),i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,$o((o+n)*a)}function tt(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,r=a*a*(3-2*a),l=i*i*(3-2*i),s=Yo(o,n),c=Yo(o+1,n),f=Yo(o,n+1),d=Yo(o+1,n+1);return s+(c-s)*r+(f-s)*l+(s-c-f+d)*r*l}function Ie(e,t,o){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)}var Xo=9e3,Sr=(()=>{let e=Lt.millShore.map(t=>[t[0],t[1]]);return e[0]=[e[0][0],-Xo],e[e.length-1]=[-Xo,e[e.length-1][1]],e.push([-Xo,-Xo]),e})();function Tr(e,t,o){let n=1/0,a=!1;for(let r=0,l=o.length-1;r<o.length;l=r++){let s=o[l][0],c=o[l][1],f=o[r][0],d=o[r][1],h=f-s,w=d-c,v=e-s,m=t-c,x=Math.min(1,Math.max(0,(v*h+m*w)/(h*h+w*w))),C=v-h*x,A=m-w*x;n=Math.min(n,C*C+A*A),c>t!=d>t&&e<(f-s)*(t-c)/(d-c)+s&&(a=!a)}let i=Math.sqrt(n);return a?i:-i}function Mo(e,t,o=1.1){if(e>=0)return t*(1-Math.exp(-e/o));let n=-e;return-(.3*Ie(0,1.2,n)+(-Wt.waterBed-.3)*Ie(2.5,7.5,n))}function Cr(e,t){return(tt(e*.2+51,t*.2+23)-.5)*4.6+(tt(e*.75+9,t*.75+64)-.5)*1.5+(tt(e*2.6+19,t*2.6+37)-.5)*.45}function Zo(e,t){let o=Tr(e,t,Sr)+So(e,t)*.4;return Math.abs(o)>12?o:o+Cr(e,t)*(1-Ie(6,12,Math.abs(o)))}function So(e,t){let o=Ie(-9,-6,e)*(1-Ie(0,2,e));return(o>0?o*((tt(t*.075+2.6,13.4)-.5)*3.2+(tt(t*.21+40.2,5.1)-.5)*1.4):0)+(tt(e*.11+3.1,t*.11+7.7)-.5)*1.6+(tt(e*.42+31,t*.42+17)-.5)*.5}function zr(e){let t=Lt.ditchRight.course,o=1;for(;o<t.length-1&&t[o][0]>e;)o++;let n=Ie(0,1,(t[o-1][0]-e)/(t[o-1][0]-t[o][0])),a=i=>t[o-1][i]+(t[o][i]-t[o-1][i])*n;return{near:a(1)+(tt(e*.17+4,21)-.5)*.5+(tt(e*.6,27)-.5)*.4+(tt(e*1.7,29)-.5)*.25,far:a(2)+(tt(e*.13+9,35)-.5)*.7+(tt(e*.5,39)-.5)*.4}}function Rr(e,t){return tt(e*.42+3,t*.27)*.75+tt(e*.95+11,t*.6+8)*.25}function Er(e,t,o){let n=Lt.dike,a=So(e,t),i=n.xWater+a*.35,r=i+2.1+(tt(t*.11+17,44)-.5)*.9;if(e<=i)return Mo(e-i,Wt.dikeTop);if(e>=o)return Mo(o-e,Wt.dikeTop);let l=Wt.dikeTop,s;e<r?s=l*Ie(i-.3,r,e)-.06*(1-Ie(i,i+.5,e)):e<=n.xCrestR?s=l:s=Math.max(l*(1-Ie(n.xCrestR,Math.min(o,7.2),e)),.06*(1-Ie(o-.5,o,e))),e>2.4&&e<5.2&&(s+=Ie(2.4,3.3,e)*(1-Ie(3.7,5.2,e))*(.05+.17*tt(e*.5+3,t*.19+61))),e>o-1.6&&(s+=.12*Ie(.45,.8,tt(e*1.1+31,t*.45+77))*Ie(o-1.6,o-.9,e)*(1-Ie(o-.6,o,e)));let c=(n.xCrestL+n.xCrestR)/2,f=(n.xCrestR-n.xCrestL)/2;s+=.14*Math.max(0,1-((e-c)/f)**2)*Ie(.8,1,s/l),s-=.18*(1-Ie(-1.5,.5,e))*Ie(.35,.8,s);let d=Rn(t),h=Math.abs(e-d.center)-d.half,w=(Rr(e,t)-.5)*.32*(1-.6*Ie(3.5,5,e)),v=.05*Ie(0,.2,h)*(1-Ie(.35,.8,h));return s+=Ie(.2,.7,s)*(Ie(.2,1.1,h)*(w-.04)-v)-.03*Qo(e,t),s}function Rn(e){return{center:Lt.path.xCenter-.18*Ie(24,42,-e)-.14*Ie(42,60,-e)-.25*Ie(75,145,-e),half:Lt.path.width*(.5-.09*Ie(24,40,-e))}}function xa(e,t,o){return 1-Ie(.35*o,o,Math.abs(-e-t))}function Qo(e,t){let o=Rn(t),n=e-o.center,a=(tt(e*.4+3,t*.21)-.5)*.16+(tt(e*1.9+7,t*.4)-.5)*.18+(tt(e*3.7+2,t*.8+31)-.5)*.16,i=1-Ie(o.half+a-.05,o.half+a+.05,Math.abs(n)),r=Math.max(.5*xa(t,16.5,2.6),.6*xa(t,26,3),xa(t,35,4)),l=Ie(38,46,-t)*Ie(.3,.55,tt(t*.3+12,71))*.6,s=Math.max(r,l),c=1-Ie(.08,.26,Math.abs(n-.1)+a);return i*(1-c*s)*(1-Ie(140,165,-t))}function Jo(e,t){let o=So(e,t),n=Zo(e,t),a=Mo(n,Wt.leftBank);n>0&&n<3.5&&(a+=.36*Ie(.35,.85,tt(e*.7+81,t*.7+12))*Ie(0,.45,n)*(1-Ie(1.2,3.5,n))),a=Math.max(a,Mo(Math.min(t-Lt.basinSouthShoreZ,Lt.dike.xWater-e)+o*.6,Wt.leftBank));let i=zr(t),r=e-i.far,l=Mo(r,Wt.field,1.1+4.9*Ie(98,116,-t));r>0&&r<6&&(l+=(.03+.13*tt(t*.21+15,57))*Ie(0,.7,r)*(1-Ie(1.2,6,r))*Ie(-112,-96,t)),a=Math.max(a,l);let s=Er(e,t,i.near),c=s>a;return a=Math.max(a,s),a>.15&&!c&&(a+=(tt(e*.06+5,t*.06+9)-.5)*.12*Ie(.15,.4,a)),a}function ba(e,t){if(Jo(e,t)<=0)return"water";let n=Lt.dike;return e>n.xWater-1&&e<n.xDitch+1?Qo(e,t)>.5&&e>n.xCrestL&&e<n.xCrestR?"path":"dike":e>=Lt.ditchRight.xFar-1?"field":Zo(e,t)>0?"millLand":"southShore"}var En=`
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
`;var Ar=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,Dr=`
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
}`;function An(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.ShaderMaterial({name:"flock mirror",uniforms:{tFlock:{value:null},uMainVP:{value:new t.Matrix4},uExposure:{value:1}},vertexShader:Ar,fragmentShader:Dr,transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1});i.userData.noHaze=!0;let r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=new t.Mesh(r,i);return l.name="flock mirror",l.frustumCulled=!1,l.renderOrder=2e3,l.layers.set(a.REFLECTION_ONLY),l.visible=!1,o.add(l),{get active(){return l.visible},setTexture(s){i.uniforms.tFlock.value=s||null,l.visible=!!s},update(s){l.visible&&(i.uniforms.uMainVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i.uniforms.uExposure.value=n.get("light.exposure"))},dispose(){o.remove(l),r.dispose(),i.dispose()}}}var Sa={};oo(Sa,{create:()=>Wr});function Lr(e,t){let o=new Float32Array(e*e*e*3);for(let n=0;n<e*e*e;n++){let a=t()*2-1,i=t()*Math.PI*2,r=Math.sqrt(1-a*a);o[n*3]=r*Math.cos(i),o[n*3+1]=r*Math.sin(i),o[n*3+2]=a}return o}function ka(e,t,o,n,a){let i=Lr(o,a),r=o/t,l=new Float32Array(t),s=new Int32Array(t),c=new Float32Array(t);for(let d=0;d<t;d++){let h=(d+.5)*r,w=Math.floor(h),v=h-w;s[d]=w%o,c[d]=v,l[d]=v*v*v*(v*(v*6-15)+10)}let f=0;for(let d=0;d<t;d++){let h=s[d],w=(h+1)%o,v=c[d],m=l[d];for(let x=0;x<t;x++){let C=s[x],A=(C+1)%o,g=c[x],k=l[x],y=(h*o+C)*o,S=(h*o+A)*o,p=(w*o+C)*o,D=(w*o+A)*o;for(let T=0;T<t;T++,f++){let R=s[T],M=(R+1)%o,F=c[T],I=l[T],z;z=(y+R)*3;let b=i[z]*F+i[z+1]*g+i[z+2]*v;z=(y+M)*3;let E=i[z]*(F-1)+i[z+1]*g+i[z+2]*v;z=(S+R)*3;let P=i[z]*F+i[z+1]*(g-1)+i[z+2]*v;z=(S+M)*3;let B=i[z]*(F-1)+i[z+1]*(g-1)+i[z+2]*v;z=(p+R)*3;let N=i[z]*F+i[z+1]*g+i[z+2]*(v-1);z=(p+M)*3;let L=i[z]*(F-1)+i[z+1]*g+i[z+2]*(v-1);z=(D+R)*3;let _=i[z]*F+i[z+1]*(g-1)+i[z+2]*(v-1);z=(D+M)*3;let G=i[z]*(F-1)+i[z+1]*(g-1)+i[z+2]*(v-1),V=b+(E-b)*I,U=P+(B-P)*I,j=N+(L-N)*I,se=_+(G-_)*I,J=V+(U-V)*k,te=j+(se-j)*k;e[f]+=(J+(te-J)*m)*n*1.55}}}}var Fr=e=>e<0?0:e>1?1:e;function Pr(e,t,o){let n=o.length,a=0,i=0;for(let s=0;s<n;s++)a+=o[s],i+=o[s]*o[s];let r=a/n,l=.15/Math.sqrt(i/n-r*r);for(let s=0;s<n;s++)e[s*4+t]=Math.round(Fr(.5+(o[s]-r)*l)*255)}function Dn(e,t=64){let o=t*t*t,n=new Uint8Array(o*4),a=new Float32Array(o),i=[[4,8,16],[4,8,16],[3,6,12],[5,10,15]];for(let r=0;r<4;r++){a.fill(0);let[l,s,c]=i[r];ka(a,t,l,.5,e),ka(a,t,s,.3,e),ka(a,t,c,.2,e),Pr(n,r,a)}return{data:n,size:t}}var Ma=`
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
`;var Ln=8,_r=32,Br=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Fn=`
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`,_n=`
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`,Gr=`
#include <kd_shared_pars>
${Ma}
${_n}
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
}`,Hr=`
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
}`,Ir=`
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
}`,Nr=`
#include <kd_shared_pars>
#include <kd_atmosphere>
${Ir}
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
}`,Vr=e=>`
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${e?Ma:""}
${_n}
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
}`;function Pn(e,t){let o=1,n=0;for(;e>0;)o/=t,n+=o*(e%t),e=Math.floor(e/t);return n}async function Wr(e){let{THREE:t,scene:o,renderer:n,uniforms:a,params:i}=e,r=e.options.clouds!=="0",l={tCloudNoise:{value:null},uCloudA:{value:new t.Vector4(1.8,2.4,0,5)},uCloudB:{value:new t.Vector4(1,1,.1,1)},uCloudC:{value:new t.Vector4(0,0,0,1)},uCloudD:{value:new t.Vector4(0,-1,.014,0)},uCloudE:{value:new t.Vector4(0,0,0,0)},uCloudF:{value:new t.Vector4(0,0,0,0)},uCloudG:{value:new t.Vector4(1,1,0,0)}},s=5,c=()=>{e.envDirty=!0},f=q=>i.define({tab:"Sky",group:"Clouds",...q});f({id:"clouds.coverage",label:"Cloud cover",min:0,max:1,step:.01,value:.5,onChange:q=>(l.uCloudA.value.z=(q-.5)*2,c())}),f({id:"clouds.density",label:"Cloud density",min:0,max:3,step:.01,value:1,onChange:q=>(l.uCloudA.value.w=s*q,c())}),f({id:"clouds.scale",label:"Cloud size",min:.4,max:2.5,step:.01,value:1,onChange:q=>(l.uCloudB.value.x=1/q,c())}),f({id:"clouds.detail",label:"Wispy detail",min:0,max:2,step:.01,value:1,onChange:q=>l.uCloudB.value.y=q}),f({id:"clouds.softness",label:"Edge softness",min:.04,max:.8,step:.01,value:.1,onChange:q=>(l.uCloudB.value.z=q,c())}),f({id:"clouds.height",label:"Cloud height",unit:"m",min:800,max:5e3,step:10,value:1800,onChange:q=>(l.uCloudA.value.x=q/1e3,c())}),f({id:"clouds.thickness",label:"Layer thickness",unit:"m",min:500,max:4e3,step:10,value:2400,onChange:q=>(l.uCloudA.value.y=q/1e3,c())}),f({id:"clouds.bandFade",label:"Purple to orange: gradual (0 = hard line)",min:0,max:2,step:.01,value:.5,onChange:q=>(l.uCloudG.value.set(1+5*q,1+Math.min(1,q/.15),0,0),c())}),f({id:"clouds.wisps",label:"Pale smoke",min:0,max:2.4,step:.01,value:1,onChange:q=>(l.uCloudC.value.w=q,c())}),f({id:"clouds.drift",label:"High cloud speed",unit:"m/s",min:0,max:240,step:.5,value:80}),f({id:"clouds.lowDrift",label:"Low cloud speed",unit:"m/s",min:0,max:240,step:.5,value:44}),f({id:"clouds.evolve",label:"Shape change",min:0,max:4,step:.01,value:1});let d=q=>i.define({tab:"Quality",order:20,group:"Clouds",...q});d({id:"clouds.steps",label:"Cloud detail (steps along each ray)",min:8,max:128,step:1,value:e.quality.cloudSteps,onChange:q=>e.leveling()||(e.quality.cloudSteps=q)}),d({id:"quality.cloudScale",label:"Cloud picture size",min:.2,max:1,step:.05,value:e.quality.cloudScale,onChange:q=>e.leveling()||(e.quality.cloudScale=q,z())});let h={2:"a quarter",4:"a sixteenth"};d({id:"quality.cloudCell",label:"Cloud pixels worked out at a time",type:"select",value:h[e.quality.cloudCell]||h[2],options:Object.values(h),onChange:q=>e.leveling()||(e.quality.cloudCell=q===h[4]?4:2)}),d({id:"quality.cloudEvery",label:"Work out the clouds every (frames)",min:1,max:4,step:1,value:e.quality.cloudEvery||1,onChange:q=>e.leveling()||(e.quality.cloudEvery=q)}),f({id:"clouds.deckCalm",label:"Upper deck calm (0 = wispy)",min:0,max:1.35,step:.01,value:0,onChange:q=>(l.uCloudE.value.x=q,c())}),f({id:"clouds.bandCore",label:"Band hot core, dusky top, dusty right",min:0,max:1.5,step:.01,value:0,onChange:q=>(l.uCloudD.value.w=q,c())}),f({id:"clouds.leftBank",label:"Soft cloud bank, lower left",min:0,max:1,step:.01,value:0,onChange:q=>(l.uCloudE.value.y=q,c())}),f({id:"clouds.rightSoft",label:"Softer low clouds right of glow",min:0,max:1,step:.01,value:0,onChange:q=>(l.uCloudE.value.z=q,c())}),f({id:"clouds.rightMottle",label:"Mauve patches, band right end",min:0,max:2,step:.01,value:0,onChange:q=>(l.uCloudE.value.w=q,c())}),i.define({id:"clouds.underside",tab:"Lighting",group:"Sky light",label:"Cloud underside light",min:0,max:3,step:.01,value:1,onChange:q=>(l.uCloudB.value.w=q,c())});let w=null;if(r){let q=Dn(e.rng("cloud-noise"),64);w=new t.Data3DTexture(q.data,q.size,q.size,q.size),w.format=t.RGBAFormat,w.type=t.UnsignedByteType,w.minFilter=w.magFilter=t.LinearFilter,w.wrapS=w.wrapT=w.wrapR=t.RepeatWrapping,w.unpackAlignment=1,w.needsUpdate=!0,l.tCloudNoise.value=w}let v=new t.PlaneGeometry(2,2),m=new t.Mesh(v,null);m.frustumCulled=!1;let x=new t.Scene;x.add(m);let C=new t.OrthographicCamera(-1,1,1,-1,0,1),A=(q,ce)=>new t.ShaderMaterial({vertexShader:Br,fragmentShader:q,uniforms:ce,depthTest:!1,depthWrite:!1}),g={uCamBasis:{value:new t.Matrix3},uProjInv:{value:new t.Vector4(1,1,0,0)},uBufRes:{value:new t.Vector2(8,8)},uPixel:{value:new t.Vector3(1,.5,.5)}},k=null,y=null;r&&(k=A(Gr,{...a,...l,...g,uPixel:{value:new t.Vector3(1,.5,.5)},uCamPosKm:{value:new t.Vector3},uSeq:{value:0},uSteps:{value:48}}),y=A(Hr,{...g,uPixel:{value:new t.Vector3(1,0,0)},tMarch:{value:null},tHistory:{value:null},uMarchRes:{value:new t.Vector2(8,8)},uBlend:{value:new t.Vector3(1,1,1)},uPrevVP:{value:new t.Matrix4},uTravel:{value:new t.Vector3(0,0,3.5)}}));let S={type:t.HalfFloatType,format:t.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1},p=0,D=0,T=null,R=null,M=[null,null],F=0,I=!1;function z(){let q=Math.max(8,Math.round(e.size.width*e.quality.cloudScale)),ce=Math.max(8,Math.round(e.size.height*e.quality.cloudScale));if(!(q===p&&ce===D)){p=q,D=ce;for(let Ae of[T,R,M[0],M[1]])Ae&&Ae.dispose();T=null,R=null,M=[new t.WebGLRenderTarget(q,ce,S),new t.WebGLRenderTarget(q,ce,S)];for(let Ae of M)Ae.texture.wrapS=Ae.texture.wrapT=t.ClampToEdgeWrapping;I=!1,g.uBufRes.value.set(q,ce),b.uniforms.uCloudTex.value.set(q,ce,0)}}let b=new t.ShaderMaterial({uniforms:{...a,tClouds:{value:null},uCloudTex:{value:new t.Vector3(8,8,0)},uMainVP:{value:new t.Matrix4}},vertexShader:Fn,fragmentShader:Nr,depthTest:!0,depthWrite:!1,side:t.DoubleSide}),E=new t.Mesh(v,b);E.frustumCulled=!1,E.renderOrder=1e3,E.name="sky",o.add(E);let P=new t.ShaderMaterial({uniforms:{...a,...l},vertexShader:Fn,fragmentShader:Vr(r),depthTest:!1,depthWrite:!1,side:t.DoubleSide}),B=new t.Scene,N=new t.Mesh(v,P);N.frustumCulled=!1,B.add(N);let L=new t.WebGLCubeRenderTarget(64,{type:t.HalfFloatType}),_=new t.CubeCamera(.1,10,L),G=new t.PMREMGenerator(n),V=null,U=-10,j=null;function se(){let q=e.pass;e.pass="environment",_.update(n,B),e.pass=q,V=G.fromCubemap(L.texture,V),o.environment=V.texture,e.envDirty=!1,e.envEpoch++,j=a.uTime.value}let J=Math.PI/180,te=new t.Matrix4,ie=new t.Matrix4,Se=new t.Matrix4,Ne=new t.Matrix4,ve=new t.Vector3,ze=-1,ye=null,He=0,Be=0,We=0,Le={2:[[0,0],[1,1],[1,0],[0,1]],4:[]};for(let q=0;q<16;q++){let[ce,Ae]=Le[2][q%4],[je,lt]=Le[2][q>>2];Le[4].push([2*ce+je,2*Ae+lt])}function he(q){let ce=a.uWindDir.value,Ae=a.uWindSpeed.value/3*q/1e3,je=i.get("clouds.drift")*Ae,lt=i.get("clouds.lowDrift")*Ae;l.uCloudC.value.x=ce.x*je,l.uCloudC.value.y=ce.y*je,l.uCloudF.value.x=ce.x*lt,l.uCloudF.value.y=ce.y*lt,l.uCloudC.value.z=q*.001*i.get("clouds.evolve");let pt=a.uSunDir.value,mt=Math.hypot(pt.x,pt.z)||1;l.uCloudD.value.x=pt.x/mt,l.uCloudD.value.y=pt.z/mt,l.uCloudD.value.z=1/70*(.35+.65*(a.uHaze.value.x/e.CONFIG.ATMOSPHERE.hazeDensity))}function we(q){let ce=q.matrixWorld.elements;g.uCamBasis.value.set(ce[0],ce[4],ce[8],ce[1],ce[5],ce[9],ce[2],ce[6],ce[10]);let Ae=q.projectionMatrix.elements;g.uProjInv.value.set(1/Ae[0],1/Ae[5],Ae[8],Ae[9]),k.uniforms.uCamPosKm.value.setFromMatrixPosition(q.matrixWorld).multiplyScalar(.001)}function O(q,ce){m.material=q,n.setRenderTarget(ce),n.render(x,C)}function X(q,ce,Ae,je,lt){let pt;if(q===1)T||(T=new t.WebGLRenderTarget(p,D,S)),pt=T;else{let kt=Math.ceil(p/q);R&&R.width!==kt&&(R.dispose(),R=null),R||(R=new t.WebGLRenderTarget(kt,Math.ceil(D/q),S)),pt=R}let mt=q===1?[0,0]:Le[q][ce%(q*q)],lo=Pn(ce%64+1,2),Pt=Pn(ce%64+1,3);k.uniforms.uPixel.value.set(q,mt[0]+lo,mt[1]+Pt),k.uniforms.uSeq.value=ce*.61803398875%1,k.uniforms.uSteps.value=Math.round(e.quality.cloudSteps),O(k,pt);let wt=M[F],Ct=M[1-F],xt=y.uniforms;xt.tMarch.value=pt.texture,xt.tHistory.value=wt.texture,xt.uMarchRes.value.set(pt.width,pt.height),xt.uPixel.value.set(q,mt[0],mt[1]),xt.uBlend.value.set(Ae,je,lt?1:0),xt.uPrevVP.value.copy(ie),O(y,Ct),F=1-F,I=!0,b.uniforms.tClouds.value=Ct.texture,b.uniforms.uCloudTex.value.z=1}function Ee(){let q=e.camera,ce=a.uTime.value;z(),he(ce);let Ae=Math.round(e.quality.cloudEvery||1);if(Ae>1&&!e.isShot&&I&&e.accumEpoch===ze&&ye!==null&&ce!==ye&&e.frame%Ae!==Ae-1)return;we(q),te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),b.uniforms.uMainVP.value.copy(te);let je=e.accumEpoch!==ze||!I,lt=!Se.equals(q.matrixWorld)||!Ne.equals(q.projectionMatrix)||ce!==ye,pt=ye===null?0:ce-ye,mt=i.get("clouds.drift")*(a.uWindSpeed.value/3)*pt/1e3;y.uniforms.uTravel.value.set(a.uWindDir.value.x*mt,a.uWindDir.value.y*mt,l.uCloudA.value.x+.72*l.uCloudA.value.y),ze=e.accumEpoch,ye=ce,Se.copy(q.matrixWorld),Ne.copy(q.projectionMatrix);let lo=n.getRenderTarget();if(e.isShot){if(je||lt){for(let Pt=0;Pt<Ln;Pt++)X(1,Pt,1/(Pt+1),1,!0);He=Ln}}else if(!je&&!lt)He<_r&&(X(1,He,1/(He+5),1,!0),He++);else{(je||Math.abs(pt)>.5)&&(Be=0);let Pt=[1,.5,.34,.25,.12,.06][Be]??0,wt=e.quality.cloudCell===4?4:2,Ct=Math.max(wt===4?.2:.1,1/(1+Math.floor(Be/(wt*wt))));X(wt,We,Ct,I?Pt:1,!1),We++,Be++,He=0}ie.copy(te),n.setRenderTarget(lo)}z();for(let q of i.list())q.id.startsWith("clouds.")&&q.onChange&&q.onChange(q.value);return{framesToConverge:1,update(){},prerender(){r?Ee():he(a.uTime.value);let q=performance.now()/1e3,ce=a.uTime.value;if((j===null||(e.isShot?ce!==j:Math.abs(ce-j)>20))&&(e.envDirty=!0),e.envDirty&&(e.isShot||q-U>.4)){U=q;let Ae=n.getRenderTarget();se(),n.setRenderTarget(Ae)}},resize(){z()},setQuality(){e.showQuality("clouds.steps",e.quality.cloudSteps),e.showQuality("quality.cloudScale",e.quality.cloudScale),e.showQuality("quality.cloudCell",h[e.quality.cloudCell]||h[2]),e.showQuality("quality.cloudEvery",e.quality.cloudEvery||1),z()},dispose(){o.remove(E),o.environment===V?.texture&&(o.environment=null),v.dispose(),b.dispose(),P.dispose(),k&&k.dispose(),y&&y.dispose(),w&&w.dispose();for(let q of[T,R,M[0],M[1],V])q&&q.dispose();L.dispose(),G.dispose()}}}var Ca={};oo(Ca,{create:()=>ei});function Bn(e){let{THREE:t,CONFIG:o,groundHeight:n}=e,{LAYOUT:a}=o,i=a.dike;function r(M,F){let I=Math.hypot(M,F);if(I>=2700)return .4;let z=n(M,F);if(I<=2200)return z;let b=(I-2200)/500;return z+(.4-z)*b*b*(3-2*b)}let l=.125,s=2*16384/l+1,c=new Map,f=(M,F)=>{let I=F*s+M,z=c.get(I);return z===void 0&&c.set(I,z=r(M*l-16384,F*l-16384)),z},d=M=>2*16384/l/2**M;function h(M,F,I){if(M<3)return!0;let z=d(M),b=z*l,E=F*b-16384,P=I*b-16384,B=Math.max(E,0,-(E+b)),N=Math.max(P,0,-(P+b)),L=Math.hypot(B,N);if(L>=2700)return b>Math.max(512,L*.5);if(b>Math.max(1,L*.2))return!0;let _=P>12;if(b<=Math.max(.25,L*(_?.02:.006)))return!1;if(L<130&&E<3.3&&E+b>-.4&&b>Math.max(.25,L*.03)||E<i.xDitch+1&&E+b>i.xWater-1&&b>Math.max(.5,L*.05))return!0;let G=F*z,V=I*z,U=z/4,j=f(G,V),se=f(G+z,V),J=f(G,V+z),te=f(G+z,V+z),ie=f(G+z/2,V+z/2),Se=0,Ne=(he,we)=>Se=Math.max(Se,Math.abs(he-we)),ve=f(G+z/2,V),ze=f(G+z/2,V+z),ye=f(G,V+z/2),He=f(G+z,V+z/2);Ne(ve,(j+se)/2),Ne(ze,(J+te)/2),Ne(ye,(j+J)/2),Ne(He,(se+te)/2),Ne(f(G+U,V+U),(j+ie)/2),Ne(f(G+3*U,V+U),(se+ie)/2),Ne(f(G+U,V+3*U),(J+ie)/2),Ne(f(G+3*U,V+3*U),(te+ie)/2);let Be=Math.max(.012,L*.001),We=Math.max(j,se,J,te,ie,ve,ze,ye,He);return Math.min(j,se,J,te,ie,ve,ze,ye,He)<.03&&We>-.03&&(Be=Math.max(.0015,L*8e-4)),We<-.12&&(Be=Math.max(.12,Be*10)),_&&(Be*=4),Se>Be}let w=(M,F,I)=>(M*262144+F)*262144+I,v=new Map,m=[];(function M(F,I,z){if(F<17&&h(F,I,z)){v.set(w(F,I,z),!1);for(let b=0;b<4;b++)M(F+1,I*2+(b&1),z*2+(b>>1))}else v.set(w(F,I,z),!0),m.push([F,I,z])})(0,0,0);let x=[[-1,0],[1,0],[0,-1],[0,1]],C=m.slice();for(;C.length;){let[M,F,I]=C.pop();if(v.get(w(M,F,I))!==!0)continue;let z=2**M;for(let[b,E]of x){let P=F+b,B=I+E;if(P<0||B<0||P>=z||B>=z)continue;let N=0;for(;M-N>=0&&v.get(w(M-N,P>>N,B>>N))===void 0;)N++;if(N<2)continue;let L=M-N,_=P>>N,G=B>>N;v.set(w(L,_,G),!1);for(let V=0;V<4;V++){let U=[L+1,_*2+(V&1),G*2+(V>>1)];v.set(w(...U),!0),m.push(U),C.push(U)}C.push([M,F,I])}}let A=[],g=[],k=new Map,y=(M,F,I)=>{let z=F*s+M,b=k.get(z);if(b!==void 0)return b;b=A.length/3,k.set(z,b);let E=M*l-16384,P=F*l-16384;A.push(E,f(M,F),P);let B=Math.max(.1,I*.35),N=(r(E+B,P)-r(E-B,P))/(2*B),L=(r(E,P+B)-r(E,P-B))/(2*B),_=Math.hypot(N,1,L);return g.push(-N/_,1/_,-L/_),b},S=e.mirrorNeed,p={mirrored:[],main:[],unmirrored:[]};m.sort((M,F)=>F[0]-M[0]);for(let[M,F,I]of m){if(v.get(w(M,F,I))!==!0)continue;let z=d(M),b=z*l,E=F*z,P=I*z,B=2**M,N=(J,te)=>{let ie=F+J,Se=I+te;return ie>=0&&Se>=0&&ie<B&&Se<B&&v.get(w(M,ie,Se))===!1},L=[y(E,P,b)];N(-1,0)&&L.push(y(E,P+z/2,b)),L.push(y(E,P+z,b)),N(0,1)&&L.push(y(E+z/2,P+z,b)),L.push(y(E+z,P+z,b)),N(1,0)&&L.push(y(E+z,P+z/2,b)),L.push(y(E+z,P,b)),N(0,-1)&&L.push(y(E+z/2,P,b));let _=y(E+z/2,P+z/2,b),G=-1/0;for(let J of L)G=Math.max(G,A[J*3+1]);let V=E*l-16384;if(G<-.3)continue;let U=G<-.05||V>=i.xCrestL&&V+b<=i.xCrestR,j=U||b>6||S.point(A[_*3],A[_*3+1]*1+.5,A[_*3+2]);for(let J=0;J<L.length&&!j;J++)j=S.point(A[L[J]*3],A[L[J]*3+1]+.5,A[L[J]*3+2]);let se=p[U?"main":j?"mirrored":"unmirrored"];for(let J=0;J<L.length;J++)se.push(_,L[J],L[(J+1)%L.length])}let D=new t.Float32BufferAttribute(A,3),T=new t.Float32BufferAttribute(g,3),R=[];for(let M in p){if(!p[M].length)continue;let F=new t.BufferGeometry;F.setAttribute("position",D),F.setAttribute("normal",T),F.setIndex(new t.Uint32BufferAttribute(p[M],1)),R.push({name:M,geometry:F,mainOnly:M!=="mirrored",triangles:p[M].length/3})}return R}var Bt={x:-84,z:-172,w:112,d:224,cols:1024,rows:2048},Or=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,qr=`
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`,Ur=`
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`,Kr=e=>`
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${e}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`,Ta=e=>!!(e.image&&(e.image.complete??!0)&&e.image.width>0);function Gn(e,{uniforms:t,names:o,fieldsGlsl:n}){let{THREE:a,renderer:i}=e,r=new a.Mesh(new a.PlaneGeometry(2,2),null);r.frustumCulled=!1;let l=new a.OrthographicCamera(-1,1,1,-1,0,1),s=(S,p)=>new a.ShaderMaterial({vertexShader:Or,fragmentShader:S,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=[],f=[],d=null,h=null,w="",v=(S,p)=>{r.material=S,i.setRenderTarget(p),i.render(r,l)},m=S=>{let p=i.getContext();return i.setRenderTarget(S),p.checkFramebufferStatus(p.FRAMEBUFFER)===p.FRAMEBUFFER_COMPLETE};for(let S of o)t[`tNR_${S}`]={value:null},t[`uMean_${S}`]={value:new a.Vector3(1,1,1)};t.tGroundFields={value:null},t.uFieldBox={value:new a.Vector4(Bt.x,Bt.z,1/Bt.w,1/Bt.d)},t.uFieldEdge={value:new a.Vector2(1.5/Bt.cols,1.5/Bt.rows)};let x=s(qr,{tN:{value:null},tR:{value:null}}),C=s(Ur,{tA:{value:null}});f.push(x,C);function A(){let S=x;for(let p of o){let D=t[`tNor_${p}`].value,T=t[`tRgh_${p}`].value,{width:R,height:M}=D.image;if(T.image.width!==R||T.image.height!==M)return!1;let F=new a.WebGLRenderTarget(R,M,{type:a.UnsignedByteType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,wrapS:a.RepeatWrapping,wrapT:a.RepeatWrapping,anisotropy:D.anisotropy});if(c.push(F),S.uniforms.tN.value=D,S.uniforms.tR.value=T,v(S,F),!m(F))return!1;t[`tNR_${p}`].value=F.texture}return!0}function g(){let S=i.getContext(),p=C,D=i.extensions.has("EXT_color_buffer_float"),T=new a.WebGLRenderTarget(1,1,{type:D?a.FloatType:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,minFilter:a.NearestFilter,magFilter:a.NearestFilter});c.push(T);let R=new Float32Array(4);for(let M=0;M<8&&S.getError()!==S.NO_ERROR;M++);for(let M of o){if(p.uniforms.tA.value=t[`tAlb_${M}`].value,v(p,T),!m(T)||(R.fill(-1),S.readPixels(0,0,1,1,S.RGBA,S.FLOAT,R),S.getError()!==S.NO_ERROR))return!1;for(let F=0;F<3;F++)if(!(R[F]>5e-4&&R[F]<=1.0001))return!1;t[`uMean_${M}`].value.set(Math.max(R[0],.01),Math.max(R[1],.01),Math.max(R[2],.01))}return!0}function k(){return h||(h=s(Kr(n),{uDikeX:t.uDikeX,uTexScale:t.uTexScale,uFieldBox:t.uFieldBox,uFieldSize:{value:new a.Vector2(Bt.cols,Bt.rows)}}),f.push(h)),d||(d=new a.WebGLRenderTarget(Bt.cols,Bt.rows,{type:a.HalfFloatType,format:a.RGBAFormat,colorSpace:a.NoColorSpace,depthBuffer:!1,generateMipmaps:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,wrapS:a.ClampToEdgeWrapping,wrapT:a.ClampToEdgeWrapping}),c.push(d)),v(h,d),m(d)?(t.tGroundFields.value=d.texture,w=String(t.uTexScale.value),!0):!1}let y=S=>{let p=i.getRenderTarget(),D=!1;try{D=S()}catch(T){console.warn("ground: a prepared texture could not be made, keeping the plain way",T)}return i.setRenderTarget(p),D};return{get loaded(){return o.every(S=>Ta(t[`tAlb_${S}`].value)&&Ta(t[`tNor_${S}`].value)&&Ta(t[`tRgh_${S}`].value))},make(){for(let p of c)p.dispose();c.length=0,d=null,t.tGroundFields.value=null;let S=y(()=>A()&&g());for(let p of o)if(!S)t[`tNR_${p}`].value=null;else for(let D of["tNor","tRgh"])t[`${D}_${p}`].value.dispose();if(!S)for(let p of c.splice(0))p.dispose();return{packed:S,fields:y(k)}},refresh(){d&&t.tGroundFields.value&&w!==String(t.uTexScale.value)&&y(k)},dispose(){for(let S of c)S.dispose();for(let S of f)S.dispose();r.geometry.dispose()}}}var ea={grass:{tile:4,target:[.088,.11,.04]},soil:{tile:3,target:[.088,.066,.045]},path:{tile:3,target:[.258,.216,.177]}};function Hn(e){let{THREE:t,CONFIG:o}=e,{LAYOUT:n}=o,a={uGroundTint:{value:new t.Color(1,1,1)},uTexScale:{value:1},uPathVis:{value:1},uWetness:{value:1},uPathShape:{value:new t.Vector3(n.path.xCenter,n.path.width,n.path.width/2-n.path.trackWidth/2)},uDikeX:{value:new t.Vector4(n.dike.xWater,n.dike.xCrestL,n.dike.xCrestR,n.dike.xDitch)},uTrackPatches:{value:0},uTrackRagged:{value:0},uBankLip:{value:0},uDitchRim:{value:1}},i=[];for(let h in ea){let w=ea[h],v=(m,x)=>{let C=e.loadTexture(`${h}_${m}.webp`,{srgb:x});return i.push(C),{value:C}};a[`tAlb_${h}`]=v("albedo",!0),a[`tNor_${h}`]=v("normal",!1),a[`tRgh_${h}`]=v("rough",!1),a[`uGain_${h}`]={value:new t.Vector4(...w.target,w.tile)}}let r=new t.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});r.name="ground",r.onBeforeCompile=h=>{Object.assign(h.uniforms,a),e.addSharedUniforms(h),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        #include <kd_shared_pars>
        #include <kd_wind>
        uniform vec4 uDikeX;
        uniform float uBankLip, uDitchRim;
        varying float vRim; // 1 where the ditch bank's rough growth stands up
        varying vec4 vGround; // world xyz, unscaled height`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(normal.x, normal.y / (position.y > 0.0 ? max(uGroundScale, 0.01) : 1.0), normal.z));").replace("#include <begin_vertex>",`vec3 transformed = position;
        ${jr}
        if (transformed.y > 0.0) transformed.y *= uGroundScale;
        vGround = vec4(transformed, position.y);`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        ${$r}`).replace("#include <map_fragment>",Yr).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += kdThrough;").replace("#include <roughnessmap_fragment>","float roughnessFactor = kdRough;").replace("#include <normal_fragment_maps>",`{
          vec3 wn = normalize(normal * mat3(viewMatrix));
          wn = normalize(wn + vec3(kdBump.x, 0.0, -kdBump.y));
          normal = normalize(mat3(viewMatrix) * wn);
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= kdAO;
        reflectedLight.indirectSpecular *= kdSpec;`)},r.customProgramCacheKey=()=>"kd-ground-11";let l=Gn(e,{uniforms:a,names:Object.keys(ea),fieldsGlsl:In}),s=null,c=!0,f=()=>{let h={};s?.packed&&c&&(h.KD_PACKED=1),s?.fields&&c&&(h.KD_FIELDS=1),JSON.stringify(h)!==JSON.stringify(r.defines||{})&&(r.defines=h,r.needsUpdate=!0)},d=()=>s=null;return e.renderer.domElement.addEventListener("webglcontextrestored",d),{material:r,uniforms:a,textures:i,SETS:ea,prepare(){if(!s){if(!l.loaded)return;s=l.make(),f()}l.refresh()},usePrepared(h){c=!!h,f()},get prepared(){return{packed:!!(s?.packed&&c),fields:!!(s?.fields&&c)}},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",d),l.dispose()}}}var jr=`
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
`,In=`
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
`,$r=`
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
${In}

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
`,Yr=`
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
`;function fo(e){let{THREE:t}=e,o=[],n=[],a=[],i=[],r=[],l=new t.Vector3,s=new t.Vector3,c=new t.Matrix3;return{get triangles(){return o.length/9},add(f,d,h,w=0){let v=f.index?f.toNonIndexed():f,m=v.attributes.position,x=v.attributes.normal;c.getNormalMatrix(d);for(let C=0;C<m.count;C++){l.fromBufferAttribute(m,C);let A=typeof h=="function"?h(l.x,l.y,l.z):h;l.applyMatrix4(d),s.fromBufferAttribute(x,C).applyMatrix3(c).normalize(),o.push(l.x,l.y,l.z),n.push(s.x,s.y,s.z),a.push(A[0],A[1],A[2]),i.push(w),r.push(-1)}},vertex(f,d,h,w,v=0){o.push(f[0],f[1],f[2]),n.push(d[0],d[1],d[2]),a.push(h[0],h[1],h[2]),i.push(v),r.push(w)},build(){let f=new t.BufferGeometry;return f.setAttribute("position",new t.Float32BufferAttribute(o,3)),f.setAttribute("normal",new t.Float32BufferAttribute(n,3)),f.setAttribute("color",new t.Float32BufferAttribute(a,3)),f.setAttribute("aGround",new t.Float32BufferAttribute(i,1)),f.setAttribute("aRim",new t.Float32BufferAttribute(r,1)),f}}}function Nn(e){let{CONFIG:t,groundHeight:o}=e,{CAMERA:n,FRAME:a,cameraForward:i}=t,r=i(),l=n.yawDeg*Math.PI/180,s=[Math.cos(l),0,-Math.sin(l)],c=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],f=a.height/2/Math.tan(n.fovY*Math.PI/360),d=n.position;function h(v,m){let x=(v-a.width/2)/f,C=(a.height/2-m)/f;return[0,1,2].map(A=>r[A]+s[A]*x+c[A]*C)}let w=1249;return{atDistance(v,m){let x=h(v,w),C=Math.hypot(x[0],x[2]);return[d[0]+x[0]/C*m,d[2]+x[2]/C*m]},heightAt(v,m,x){let C=h(v,w-m);return d[1]+C[1]/Math.hypot(C[0],C[2])*x},onGround(v,m){let x=h(v,m);for(let C=5;C<900;C+=.05){let A=d[0]+x[0]*C,g=d[2]+x[2]*C,k=Math.max(0,o(A,g));if(d[1]+x[1]*C<=k)return[A,k,g]}return null},shoreAlong(v,m,x){let C=h(v,w),A=Math.hypot(C[0],C[2]);for(let g=x;g<400;g+=.05){let k=d[0]+C[0]/A*g,y=d[2]+C[2]/A*g;if(o(k,y)>=m)return[k,y,g]}return null}}}var Xr=[{dist:340,depth:16,crown:1.7,step:.8,rough:.07,warm:-.9,p:[[2388,0],[2391,15],[2397,20],[2447,22],[2502,21],[2543,20],[2556,21],[2576,26],[2596,29],[2608,25],[2617,21],[2624,24],[2630,28],[2640,25],[2647,16],[2658,10],[2671,10],[2679,6],[2699,5],[2706,6],[2717,9],[2724,12],[2752,13],[2800,14],[2880,12],[2960,16],[3040,10],[3130,13],[3240,6],[3300,0]]},{dist:640,depth:30,crown:2.4,rough:.2,uneven:.2,warm:.4,p:[[1690,0],[1734,3],[1800,5],[1840,7],[1880,7],[1980,6],[2060,6],[2140,8],[2200,7],[2240,6],[2290,4],[2312,3],[2360,4],[2420,3]]},{dist:600,depth:24,crown:2.2,rough:.25,uneven:.3,warm:.8,p:[[640,-1],[720,-1],[800,-2],[1080,-1],[1095,3],[1110,2],[1125,-1],[1200,-2],[1245,2],[1265,4],[1285,2],[1325,3],[1340,-2],[1398,1],[1430,-1],[1440,-2],[1520,-2],[1545,0],[1600,-1],[1700,2],[1760,0]]},{dist:480,depth:20,crown:2.2,rough:.22,uneven:.2,warm:.5,p:[[-700,4],[-520,5],[-380,3],[-260,5],[-160,3],[0,1],[60,2],[100,1],[143,3],[148,8],[156,10],[163,7],[180,10],[201,11],[211,8],[219,4],[240,4],[262,6],[300,7],[330,5],[360,1],[420,3],[470,3],[520,0],[640,1],[700,-1],[760,0]]}];function Vn(e,t,o){let{THREE:n,groundHeight:a,ground:i}=e,r=e.rng("terrain-landscape"),l=fo(e),s=fo(e),c=new n.Matrix4,f=[.056,.05,.03],d=(L,_=0)=>[f[0]*L*(1+_*.6),f[1]*L*(1+Math.max(-_,0)*1.2),f[2]*L*(1-_*(_>0?.6:1.4))];function h(L,_,G,V,U,j,se,J=0,te=l){let ie=[];for(let he=-V;he<L+V;he+=V*r.range(.35,.8))ie.push([he,V*r.range(.45,.95),r.range(1-U*1.7,1+U*.45)]);let Se=Math.min(.5,U*1.5),Ne=Math.max(4,Math.ceil(L/_)),ve=[[0,0],[.05,.32],[.16,.62],[.32,.86],[.5,1],[.8,.8],[1,0]],ze=[],ye=0;for(let he=0;he<=Ne;he++){let we=he/Ne*L,O=j(we);for(;ye<ie.length&&ie[ye][0]<we-V;)ye++;let X=.92-Se*1.1;for(let Ae=ye;Ae<ie.length&&ie[Ae][0]<we+V;Ae++){let je=(we-ie[Ae][0])/ie[Ae][1];je*je<1&&(X=Math.max(X,ie[Ae][2]*(1-Se+Se*Math.sqrt(1-je*je))))}X*=.9+.13*i.noise2(we*.9+se,3.3)+.09*i.noise2(we*.31+se,9.3);let Ee=Math.max(0,O.top*X),q=(i.noise2(we*.13+se,8.1)-.5)*G*.5,ce=.45+1.1*i.noise2(we*1.3/V+se,1.7);ze.push({c:d(ce*(1-.3*Math.max(J,0)),J+.35*i.noise2(we*.05+se,5.5)),pts:ve.map(([Ae,je],lt)=>{let pt=(i.noise2(we*.4+lt*7.3+se,lt*3.1)-.5)*G*.16*(je>0?1:0),mt=Ae*G+q+pt;return[O.x+O.out[0]*mt,je===0?-.2:.3+Ee*je,O.z+O.out[1]*mt,je]})})}let He=new n.Vector3,Be=new n.Vector3,We=(he,we)=>{let O=ze[Math.max(0,he-1)].pts[we],X=ze[Math.min(Ne,he+1)].pts[we],Ee=ze[he].pts[Math.max(0,we-1)],q=ze[he].pts[Math.min(ve.length-1,we+1)];return He.set(X[0]-O[0],X[1]-O[1],X[2]-O[2]),Be.set(q[0]-Ee[0],q[1]-Ee[1],q[2]-Ee[2]),He.cross(Be).normalize(),He.toArray()},Le=(he,we)=>te.vertex(ze[he].pts[we],We(he,we),ze[he].c,ze[he].pts[we][3]);for(let he=0;he<Ne;he++)for(let we=0;we<ve.length-1;we++)Le(he,we),Le(he+1,we),Le(he+1,we+1),Le(he,we),Le(he+1,we+1),Le(he,we+1)}Xr.forEach((L,_)=>{let G=L.p,V=Math.hypot(...[0,1].map(J=>t.atDistance(G[G.length-1][0],L.dist)[J]-t.atDistance(G[0][0],L.dist)[J])),U=G[0][0],j=G[G.length-1][0],se=J=>{let te=1;for(;te<G.length-1&&G[te][0]<J;)te++;let ie=Math.min(1,Math.max(0,(J-G[te-1][0])/(G[te][0]-G[te-1][0])));return G[te-1][1]+(G[te][1]-G[te-1][1])*ie};h(V,L.step||1.3,L.depth,L.crown,L.rough,J=>{let te=U+(j-U)*J/V,ie=.6*i.noise2(te*.021+_*9.1,4.4)+.4*i.noise2(te*.06+_*5.3,8.8),Se=se(te),Ne=Se+(L.uneven||0)*(Math.max(Se,0)*1.9+2)*(ie-.45),ve=L.dist*(1+.04*Math.sin(te*.011+_)),[ze,ye]=t.atDistance(te,ve),He=Math.hypot(ze,ye);return{x:ze,z:ye,top:Se===0&&Ne<=0?0:Math.max(0,t.heightAt(te,Ne,ve)),out:[ze/He,ye/He]}},_*31.7+5,L.warm,_===0?s:l)});let w=62;for(;w<294;){let L=Math.min(r.range(9,26),297-w),_=r.range(650,1700),G=r.range(6,13),V=L*Math.PI*_/180,U=w,j=r.range(0,500);h(V,_*.008,26,r.range(9,18),.35,se=>{let J=se/V,te=(U+L*J)*Math.PI/180,ie=_*(1+.12*(i.noise2(J*3+j,2.2)-.5)),Se=Math.min(1,J*9,(1-J)*9);return{x:Math.sin(te)*ie,z:-Math.cos(te)*ie,top:G*Se*(.55+.7*i.noise2(J*9+j,6.6)),out:[Math.sin(te),-Math.cos(te)]}},j),w+=L*r.range(.7,1.15)}let v=[0,1,2,3].map(L=>{let _=new n.IcosahedronGeometry(1,1),G=_.attributes.position,V=new n.Vector3;for(let U=0;U<G.count;U++){V.fromBufferAttribute(G,U);let j=.78+.5*i.noise2(V.x*2.1+L*9+V.y*1.3,V.z*2.1+V.y*1.7+20);G.setXYZ(U,V.x*j,V.y*j,V.z*j),V.normalize(),_.attributes.normal.setXYZ(U,V.x,V.y,V.z)}return _});function m(L,_,G,V,U,j,se=0){c.makeRotationY(r.range(0,6.28)).scale(new n.Vector3(V,U,V*r.range(.8,1.2))),c.setPosition(L,_,G),l.add(v[r.int(0,3)],c,d(j*r.range(.8,1.25),se+r.range(0,.4)))}function x(L,_,G,V,U){let j=Math.max(0,a(L,_)),se=Math.sqrt(7/U);for(let J=0;J<U;J++){let te=r.range(-.45,.45);m(L+te*V,j+G*r.range(.12,.5+.25*(1-se))*(1.1-Math.abs(te)),_+r.range(-.35,.35)*V,V*r.range(.12,.28)*se,G*r.range(.26,.5)*se,1.15,-.5)}}{let[L,_]=t.atDistance(2240,640),G=t.heightAt(2240,26,640);m(L,G*.45,_,1.3,G*.5,.8);for(let V=0;V<13;V++){let U=r.range(.12,.95),j=1.7*Math.sin(Math.PI*(.12+.8*U));m(L+r.range(-.8,.8)*j,G*U,_,j*r.range(.35,.65),G*r.range(.05,.1),.8)}}for(let[L,_,G,V]of[[2414,2,158,2.2],[2432,8,148,2.8],[2452,5,140,2.2],[2466,7,136,2.4]]){let[U,j]=t.atDistance(L,G);x(U,j,t.heightAt(L,_,G)-a(U,j),V,26)}function C(L,_,G,V=0){let U=L/1965;for(let[j,se,J]of G){let[te,ie]=t.atDistance(j,L*r.range(.98,1.02)),Se=t.heightAt(j,se,L),Ne=J*U;m(te,Se*.42,ie,Ne*.85,Se*.46,_,V);for(let ve=0;ve<9;ve++){let ze=r.range(-1,1);m(te+ze*Ne*.8,Se*(.84-.42*ze*ze-r.range(0,.12)),ie,Ne*r.range(.2,.36),Se*r.range(.12,.17),_,V)}}}C(620,1,[[2322,16,9],[2332,19,10],[2343,19,10],[2353,15,8],[2368,7,5],[2276,8,9],[2262,8,6]],-.4),C(322,1.2,[[2596,28,9],[2630,28,6],[2641,23,5],[2664,10,5],[2672,16,5]],-.6);let A=1.9,g=new n.Vector3(0,1,0),k=new n.Vector3,y=new n.Vector3,S=new n.Vector3,p=new n.Quaternion;function D(L,_,G,V=640){let U=V/1965,[j,se]=t.atDistance(L,V),J=t.heightAt(L,_,V),te=G*U,ie=[-se/V,j/V],Se=Math.round(8+G*1.8);for(let Ne=0;Ne<Se;Ne++){let ve=r.range(-1,1),ze=ve*te*.9,ye=(J-.4)*Math.sqrt(1-.75*ve*ve)*r.range(.8,1),He=Math.hypot(ze,ye),Be=r.range(.3,.72);k.set(ie[0]*ze,ye,ie[1]*ze).normalize(),c.compose(y.set(j+ie[0]*ze*Be,.3+ye*Be,se+ie[1]*ze*Be),p.setFromUnitVectors(g,k),S.set(.3+.045*He,He*.28,.3+.045*He)),l.add(v[r.int(0,3)],c,d(A*r.range(.85,1.2),1))}}D(1288,23,21),D(1183,6,11),D(1425,7,9),D(1887,23,8);for(let L of[2715,2719,2723,2734,2738,2741,2745,2749,2753,2758,2763,2769]){let[_,G]=t.atDistance(L,420),V=t.heightAt(L,r.range(19,25),420);for(let U=0;U<4;U++)m(_+r.range(-.12,.12),V*(.45+.15*U),G,.38-.05*U,V*.12,A,1)}C(540,1,[[1246,6,5],[1318,10,7],[1330,5,5],[1407,9,6],[1147,3,2],[1100,5,7]],.6),C(400,.8,[[108,1,5],[374,0,6],[1086,-1,6],[1212,-2,5],[1352,0,5],[1442,-1,6],[1548,1,6]],.3);let T=e.CONFIG.MILLS,R=0;for(let L=0;L<900&&R<30;L++){let _=r()<.3,G=-r.range(_?190:420,1100),V=_?r.range(30,420):-r.range(36,140);if(a(V,G)<.3||T.some(j=>Math.hypot(V-j.x,G-j.z)<24))continue;let U=r.range(1.4,3);x(V,G,U,U*r.range(1.2,2.4),7),R++}let M=new n.BoxGeometry(1,1,1),F=(()=>{let L=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(0,1)]),_=new n.ExtrudeGeometry(L,{depth:1,bevelEnabled:!1});return _.translate(0,0,-.5),_.rotateY(Math.PI/2),_})(),I=new n.ConeGeometry(.7071,1,4);I.rotateY(Math.PI/4),I.translate(0,.5,0);let z=(L,_,G,V,U,j,se)=>c.makeRotationY(V).scale(new n.Vector3(U,j,se)).setPosition(L,_,G),b=[.1,.066,.052],E=[.055,.062,.066];function P(L,_,G,V,U,j,se=r.range(-.5,.5)){let[J,te]=t.atDistance(L,_),ie=Math.max(.3,a(J,te))-.1,Se=Math.atan2(-J,-te)+se;o.add(M,z(J,ie+U/2,te,Se,G,U,V),b,ie),o.add(F,z(J,ie+U,te,Se,G+.8,j,V+1),E,ie),o.add(M,z(J+Math.cos(Se)*G*.3,ie+U+j,te-Math.sin(Se)*G*.3,Se,.9,1.6,.9),b,ie)}P(2768,330,11,5,1.5,1.3,.12),P(2840,330,8.4,5.6,1.6,1.6,.2),P(262,690,11,7,2.1,2.4,.5),P(352,660,8,6,2,1.9,-.2),P(60,640,12,7,2,2.2,-.3),P(-180,700,14,9,2.4,3.2,.3),P(3180,600,13,8,2.3,3,-.3);{let L=new n.Shape([new n.Vector2(-.5,0),new n.Vector2(.5,0),new n.Vector2(.03,1)]),_=new n.ExtrudeGeometry(L,{depth:1,steps:5,bevelEnabled:!1});_.translate(0,0,-.5);let G=_.attributes.position;for(let J=0;J<G.count;J++)G.setY(J,G.getY(J)*(1-.16*(1-4*(G.getZ(J)+.1)**2)));_.rotateY(Math.PI/2),_.computeVertexNormals();let[V,U]=t.atDistance(1834,166),j=a(V,U)-.1,se=Math.atan2(-V,-U)+1.1;o.add(M,z(V,j+.55,U,se,2.7,1.1,2.3),[.05,.036,.03],j),o.add(_,z(V,j+1,U,se,3.1,1.45,3.1),[.04,.03,.026],j)}for(let[L,_,G]of[[2515,318,8],[2701,300,4.2]]){let[V,U]=t.atDistance(L,_),j=Math.max(.3,a(V,U)),se=Math.atan2(-V,-U);o.add(M,z(V,j+.45,U,se,G,.9,3.2),[.03,.04,.018],j),o.add(F,z(V,j+.9,U,se,G,.4,3.4),[.3,.29,.3],j)}function B(L,_,G,V,U){let[j,se]=t.atDistance(L,_),J=t.heightAt(L,G,_),te=Math.atan2(-j,-se)+.35;if(o.add(M,z(j,J*.4,se,te,V,J*.8,V),U?b:[.05,.03,.03],.4),o.add(I,z(j,J*.8,se,te,V*1.04,J*.2,V*1.04),E,.4),!U)return;let ie=V*2.6;o.add(M,z(j+Math.cos(te)*ie,J*.1,se-Math.sin(te)*ie,te,V*4.2,J*.2,V*2),b,.4),o.add(F,z(j+Math.cos(te)*ie,J*.2,se-Math.sin(te)*ie,te,V*4.2,J*.15,V*2.2),E,.4)}B(1487,700,27,1.3,!1),B(3420,1900,30,4,!0);let N=new n.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:n.DoubleSide,alphaToCoverage:!0});return N.name="far trees",N.onBeforeCompile=L=>{e.addSharedUniforms(L),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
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
reflectedLight.indirectSpecular *= 0.05;`)},N.customProgramCacheKey=()=>"kd-far-trees-7",{trees:l,wood:s,treeMaterial:N}}var Zr=[.74,.66,.62],Qr=[.21,.185,.155],ta=[.06,.05,.042];function Wn(e,t){let{THREE:o,groundHeight:n,ground:a,CONFIG:i}=e,r=e.rng("terrain-props"),l=fo(e),s=fo(e),c=[],f=new o.BoxGeometry(1,1,1),d=new o.CylinderGeometry(.85,1,1,7),h=new o.Matrix4,w=new o.Matrix4,v=new o.Euler,m=new o.Quaternion,x=(p,D=.18)=>{let T=1+r.range(-D,D);return p.map(R=>R*T)},C=(p,D,T,R,M,F,I,z,b,E,P=0,B=0,N=0)=>{w.compose(new o.Vector3(M,F,I),m.setFromEuler(v.set(P,B,N)),new o.Vector3(z,b,E)).premultiply(h),p.add(D,w,T,R)},A=(p,D,T,R,M=0,F=0)=>h.compose(new o.Vector3(p,D,T),m.setFromEuler(v.set(M,R,F,"YXZ")),new o.Vector3(1,1,1)),g=(p,D)=>Math.atan2(-p,-D);v.order="XYZ";function k(p,D,T,R){let[M,F,I]=t.onGround(p,D);A(M,F-.1,I,g(M,I)+R),v.order="XYZ";let z=T,b=(...E)=>C(s,f,x(Zr,.06),F,...E);for(let E of[-1,.45,1]){let P=E*(z/2-.12);b(P,.21,.2,.07,.46,.07),b(P,.42,-.25,.07,.9,.06,-.16),b(P,.41,0,.05,.06,.5)}for(let E=0;E<4;E++)b(0,.455,.2-E*.13,z,.03,.1);b(0,.41,.26,z,.09,.03),b(0,.84,-.31,z,.11,.03,-.16),c.push({what:"bench",x:M,z:I,radius:z/2+.4})}k(790,1289,2.4,.25),k(1171,1291,3,-.05);{let[,,p]=t.shoreAlong(1313,0,40),[D,T]=t.atDistance(1313,p-.7);A(D,0,T,g(D,T)+.12,0,.02),v.order="XYZ";for(let R=0;R<4;R++)C(l,f,x(Qr),0,r.range(-.08,.08),.2+r.range(-.01,.01),.36-R*.24,2.5+r.range(-.15,.15),.045,.21);for(let R of[-1,.05,1])for(let M of[-.3,.32])C(l,d,x(ta),0,R,-.05,M,.05,.5,.05);c.push({what:"jetty",x:D,z:T,radius:1.25})}{let D=i.LAYOUT.path.xCenter-1.25,T=n(D,-188);A(D,T,-188,.05),v.order="XYZ";for(let R of[-1,1])C(s,f,x(ta),T,R*.6,.66,0,.13,1.35,.13);for(let R=0;R<6;R++)C(s,f,x(ta),T,0,.26+R*.19,0,1.15,.183,.05);C(s,f,x(ta),T,0,.72,.05,1.3,.11,.05,0,0,.7),c.push({what:"gate",x:D,z:-188,radius:1.2})}for(let[p,D,T,R]of[[13.4,-61,.75,.16],[12.9,-74.5,.95,-.07],[13.8,-112,1.05,.05],[-45.2,-96,1,.09]]){let M=n(p,D);A(p,M,D,r.range(0,3)),v.order="XYZ",C(s,d,x([.075,.066,.055]),M,0,T/2-.12,0,.055,T,.055,R,0,R*.6),c.push({what:"post",x:p,z:D,radius:.15})}let y=[0,1,2].map(p=>{let D=new o.IcosahedronGeometry(1,0),T=D.attributes.position;for(let R=0;R<T.count;R++){let M=.75+.45*a.noise2(T.getX(R)*3+p*11,T.getZ(R)*3+T.getY(R)*5+9);T.setXYZ(R,T.getX(R)*M,T.getY(R)*M*.65,T.getZ(R)*M)}return D.computeVertexNormals(),D});for(let p=0,D=0;p<420&&D<12e3;D++){let T=6-62*Math.pow(r(),1.4),R=i.LAYOUT.path.xCenter+r.range(-1.35,1.35),M=a.pathMask(R,T);if(r()>.06+3.2*M*(1-M)+.35*M)continue;let F=.01+.045*Math.pow(r(),3.5),I=n(R,T);A(R,I+F*.1,T,r.range(0,6.28)),v.order="XYZ";let z=r.range(.75,1.15);C(s,y[p%3],[.27*z,.21*z,.18*z],I,0,0,0,F,F,F*r.range(.7,1.3)),p++}let S=new o.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:o.DoubleSide});return S.name="terrain props",S.onBeforeCompile=p=>{e.addSharedUniforms(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
attribute float aGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);`)},S.customProgramCacheKey=()=>"kd-terrain-props-1",{wet:l,dry:s,material:S,places:c}}var Jr=1500;async function ei(e){let{THREE:t,scene:o,params:n,LAYERS:a}=e,i=new t.Group;i.name="terrain";let r=(S,p,D,T,{order:R=0,parent:M=i,tall:F=1.8}={})=>{let I=E=>{let P=new t.Mesh(E,D);return P.name=S,P.renderOrder=R,T&&P.layers.set(a.MAIN_ONLY),M.add(P),P},z=Mn(t,p,e.eye,Jr,{grow:E=>E*F+.5}).map(E=>({mesh:I(E.geometry),block:E.block}));if(z.length===1)return e.culler.add(z[0].mesh,z[0].block),[z[0].mesh];p.boundingSphere||p.computeBoundingSphere();let b=I(p);return e.culler.addSet(b,z),[b,...z.map(E=>E.mesh)]},l=Hn(e),s=[],c=new t.Group;c.name="ground",i.add(c);for(let S of Bn(e)){let p=r(`ground ${S.name}`,S.geometry,l.material,S.mainOnly,{order:10,parent:c});S.name==="unmirrored"&&s.push(...p)}let f=Nn(e),d=Wn(e,f),h=Vn(e,f,d.dry),w=e.mirrorNeed,[v,m]=Sn(t,h.trees.build(),(S,p,D,T,R,M,F,I,z)=>w.point(S,p,D)||w.point(T,R,M)||w.point(F,I,z)||w.point((S+T+F)/3,(p+R+I)/3,(D+M+z)/3)||w.point((S+T)/2,(p+R)/2,(D+M)/2)||w.point((T+F)/2,(R+I)/2,(M+z)/2)||w.point((F+S)/2,(I+p)/2,(z+D)/2)),x=[],C=[];if(v&&C.push(...r("far trees",v,h.treeMaterial,!1,{tall:3})),m){let S=r("far trees",m,h.treeMaterial,!0,{tall:3});C.push(...S),x.push(...S)}C.push(...r("right wood",h.wood.build(),h.treeMaterial,!0,{tall:3})),x.push(...s);let A=!0;r("waterside props",d.wet.build(),d.material,!1),r("props and farms",d.dry.build(),d.material,!0),o.add(i);let g=l.uniforms,k=(S,p,D)=>n.define({id:`terrain.${S}`,tab:"Terrain",label:p,...D});k("pathVisibility","Path visibility",{min:0,max:2,step:.01,value:1,onChange:S=>g.uPathVis.value=S}),k("groundColor","Ground color",{type:"color",value:[1,1,1],scale:2,onChange:S=>g.uGroundTint.value.setRGB(...S)}),k("textureScale","Texture scale",{min:.25,max:4,step:.01,value:1,onChange:S=>g.uTexScale.value=S}),k("wetness","Shore wetness",{min:0,max:3,step:.01,value:1,onChange:S=>g.uWetness.value=S});let y=(S,p,D,T)=>k(S,p,{min:0,max:1,step:.01,value:T,onChange:R=>D.value=R});return y("trackPatches","Track: grain gathered into damp and dry patches",g.uTrackPatches,0),y("trackRagged","Track: wandering edges and middle strip",g.uTrackRagged,0),y("bankLip","Far bank waterline: lighter, broken lip",g.uBankLip,0),y("ditchRim","Right ditch: rough near bank hides water",g.uDitchRim,1),k("treeLine","Distant tree height",{min:0,max:3,step:.01,value:1,onChange:S=>{for(let p of C)p.userData.on=S>.001,p.scale.y=Math.max(S,.001)}}),{group:i,ground:c,places:d.places,groundMaterial:l,update(){if(l.prepare(),w.lean!==A){A=w.lean;for(let S of x)S.layers.set(A?a.MAIN_ONLY:a.BOTH)}},dispose(){o.remove(i),i.traverse(S=>S.geometry&&S.geometry.dispose()),l.material.dispose(),l.dispose(),h.treeMaterial.dispose(),d.material.dispose();for(let S of l.textures)S.dispose()}}}var Fa={};oo(Fa,{create:()=>pi});var at=Yt(Vt()),Ot=e=>e.isVector3?e:new at.Vector3(e[0],e[1],e[2]),oa=class{constructor(t){this.rnd=t,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.det=[],this.detail=0,this.color=[1,1,1],this.tint=[1,1,1],this.sheltered=!1,this.shade=null,this.tile=1.5}vert(t,o,n,a,i=1){this.pos.push(t.x,t.y,t.z),this.nor.push(o.x,o.y,o.z),this.uv.push(n,a);let r=i*(this.shade?this.shade(t.x,t.y,t.z):1),l=this.tint;this.col.push(this.color[0]*r*l[0],this.color[1]*r*l[1],this.color[2]*r*l[2]),this.det.push(this.sheltered?-1-this.detail:this.detail)}quad(t,o,n,a,i,r){let l=new at.Vector3().subVectors(n,t).cross(new at.Vector3().subVectors(a,o)).normalize(),s=[t,o,n,t,n,a],c=[0,1,2,0,2,3];s.forEach((f,d)=>this.vert(f,l,i[c[d]][0],i[c[d]][1],r))}beam(t,o,n=[1,0,0],a={}){let i=t.map(Ot),r=i.length,l=[],s=[],c=this.rnd()*3,f=this.rnd()*3,d=.86+.14*this.rnd();for(let h=0;h<r;h++){let w=new at.Vector3().subVectors(i[Math.min(r-1,h+1)],i[Math.max(0,h-1)]).normalize(),v=Ot(Array.isArray(n[0])||n[0]?.isVector3?n[h]:n),m=v.clone().addScaledVector(w,-v.dot(w)).normalize(),x=new at.Vector3().crossVectors(w,m),[C,A]=typeof o=="function"?o(h/(r-1)):o,g=(k,y)=>i[h].clone().addScaledVector(m,k*C/2).addScaledVector(x,y*A/2);l.push([g(-1,-1),g(1,-1),g(1,1),g(-1,1)]),h&&(c+=i[h].distanceTo(i[h-1])),s.push([c/this.tile,C/this.tile,A/this.tile])}for(let h=0;h<r-1;h++)for(let w=0;w<4;w++){let v=(w+1)%4,m=s[h][1+w%2],x=f+w*.27;this.quad(l[h][w],l[h][v],l[h+1][v],l[h+1][w],[[x,s[h][0]],[x+m,s[h][0]],[x+m,s[h+1][0]],[x,s[h+1][0]]],d)}if(!a.open){let h=[[0,0],[.1,0],[.1,.1],[0,.1]],w=l[0],v=l[r-1];this.quad(w[3],w[2],w[1],w[0],h,d),this.quad(v[0],v[1],v[2],v[3],h,d)}}box(t,o,n,a,i){let r=Ot(t),[l,s]=i?i.map(Ot):[new at.Vector3(1,0,0),new at.Vector3(0,1,0)];this.beam([r.clone().addScaledVector(s,-n/2),r.clone().addScaledVector(s,n/2)],[o,a],l)}pole(t,o,n,a,i=7,r={}){let l=Ot(t),s=Ot(o),c=new at.Vector3().subVectors(s,l),f=c.length();c.normalize();let d=Math.abs(c.y)>.9?new at.Vector3(1,0,0):new at.Vector3(0,1,0);d.addScaledVector(c,-d.dot(c)).normalize();let h=new at.Vector3().crossVectors(c,d),w=this.rnd()*3,v=this.rnd()*3,m=.86+.14*this.rnd(),x=r.segs??1,C=r.bend??0,A=(g,k)=>{let y=k/x,S=g/i*Math.PI*2,p=n+(a-n)*y,D=d.clone().multiplyScalar(Math.cos(S)).addScaledVector(h,Math.sin(S)),T=l.clone().addScaledVector(c,f*y).addScaledVector(D,p);return T.y-=C*4*y*(1-y),[T,D,w+g/i*6.28*n/this.tile,v+f*y/this.tile]};for(let g=0;g<x;g++)for(let k=0;k<i;k++){let y=[A(k,g),A(k+1,g),A(k+1,g+1),A(k,g+1)];for(let S of[0,1,2,0,2,3])this.vert(y[S][0],y[S][1],y[S][2],y[S][3],m)}for(let g=1;g<i-1;g++){for(let k of[0,g+1,g])this.vert(A(k,0)[0],c.clone().negate(),k*.03,0,m);for(let k of[0,g,g+1])this.vert(A(k,x)[0],c,k*.03,0,m)}}grid(t,o,n,{wrap:a=!1,flip:i=!1}={}){let r=[];for(let h=0;h<=o;h++)for(let w=0;w<=t;w++)r.push(n(w,h));let l=(h,w)=>r[w*(t+1)+h],s=r.map(()=>new at.Vector3),c=[],f=new at.Vector3,d=new at.Vector3;for(let h=0;h<o;h++)for(let w=0;w<t;w++){let v=h*(t+1)+w,m=[v,v+1,v+t+2,v+t+1];for(let x of[[m[0],m[1],m[2]],[m[0],m[2],m[3]]]){let C=i?[x[0],x[2],x[1]]:x;f.subVectors(r[C[1]].p,r[C[0]].p),d.subVectors(r[C[2]].p,r[C[0]].p);let A=f.clone().cross(d);if(!(A.lengthSq()<1e-14)){for(let g of C)s[g].add(A);c.push(C)}}}if(a)for(let h=0;h<=o;h++){let w=s[h*(t+1)],v=s[h*(t+1)+t];w.add(v),v.copy(w)}for(let h of s)h.normalize();for(let h of c)for(let w of h)r[w].tint&&(this.tint=r[w].tint),this.sheltered=!!r[w].sheltered,this.vert(r[w].p,s[w],r[w].u,r[w].v,r[w].k??1);return this.tint=[1,1,1],this.sheltered=!1,l}ring(t,o,n,a=[0,0,1],i=[1,0,0],r=20,l=6){let s=Ot(t),c=Ot(a),f=Ot(i),d=new at.Vector3().crossVectors(c,f);this.grid(r,l,(h,w)=>{let v=h/r*Math.PI*2,m=w/l*Math.PI*2,x=f.clone().multiplyScalar(Math.cos(v)).addScaledVector(d,Math.sin(v));return{p:s.clone().addScaledVector(x,o+n*Math.cos(m)).addScaledVector(c,n*Math.sin(m)),u:v,v:m}})}get triangles(){return this.pos.length/9}geometry(){let t=new at.BufferGeometry;return t.setAttribute("position",new at.Float32BufferAttribute(this.pos,3)),t.setAttribute("normal",new at.Float32BufferAttribute(this.nor,3)),t.setAttribute("uv",new at.Float32BufferAttribute(this.uv,2)),t.setAttribute("color",new at.Float32BufferAttribute(this.col,3)),t.setAttribute("aDetail",new at.Float32BufferAttribute(this.det,1)),t.computeBoundingSphere(),t}};var{PI:On,sin:qn,cos:ti,min:Kn,max:qt,abs:za,floor:Un,sqrt:oi,pow:D0}=Math,St=(e,t,o)=>Kn(o,qt(t,e)),To=(e,t,o)=>e+(t-e)*o,Zt=(e,t,o)=>{let n=St((o-e)/(t-e),0,1);return n*n*(3-2*n)},Gt={from:-.05,past:.03,over:1.045};function jn({width:e=256,height:t=2048,length:o=11.9,wide:n=2.1,bars:a=32,rnd:i=Math.random,worn:r=1}={}){let l=new Uint8Array(e*t*4),s=n*Gt.over,c=o+Gt.past-Gt.from,f=1/Gt.over,d=-Gt.from/c,h=1-Gt.past/c,w=64,v=Float32Array.from({length:w*w},()=>i()),m=(R,M)=>{let F=Un(R),I=Un(M),z=R-F,b=M-I,E=(N,L)=>v[(L%w+w)%w*w+(N%w+w)%w],P=z*z*(3-2*z),B=b*b*(3-2*b);return To(To(E(F,I),E(F+1,I),P),To(E(F,I+1),E(F+1,I+1),P),B)},x=[1/3,2/3,1].map((R,M)=>({u:R*f,w:.07*(M===2?1.1:.9+.3*i())/s,bow:.012*r*(i()-.5),ph:i()*6})),C=Array.from({length:a},(R,M)=>{let F=M===0||M===a-1;return{v:To(d+.004,h-.003,M/(a-1))+(F?0:r*(i()-.5)*.12/c),w:.064*(.75+.5*i())/c,tilt:r*(i()-.5)*.09/c,over:f+(.02+i()*.05)/s}}),A=.905*f,g=o-.5,k=1.75,y=.62,S=2.45,p=R=>{let M=(1.1-oi(qt(0,1.21-.4*R)))/.2;return(1-M)*(1-M)*k+2*M*(1-M)*S+M*M*y},D=R=>g-.16*qn(On*R),T=[.31,.62].map(R=>R*A);for(let R=0;R<t;R++){let M=(R+.5)/t,F=(M-d)*c;for(let I=0;I<e;I++){let z=(I+.5)/e,b=0,E=0;if(M>=d-.002&&M<=h+.004){for(let Be of x){let We=za(z-(Be.u+Be.bow*qn(M*9+Be.ph)))*e,Le=Be.w*e/2;b=qt(b,St(Le-We+.5,0,1)),E=qt(E,1-Zt(Le*.6,Le*1.9+1.5,We))}E=qt(E,1-Zt(1.5,5,z*e))}for(let Be of C){if(z>Be.over)continue;let We=za(M-(Be.v+Be.tilt*(z-.5)))*t,Le=Be.w*t/2;b=qt(b,St(Le-We+.5,0,1)),E=qt(E,1-Zt(Le*.6,Le*1.9+2,We))}let P=z/A,B=.006*f*(.5+.5*ti(M*t*(2*On)/(t/16))),N=St((A-B-z)*e+.5,0,1),L=St((F-p(St(P,0,1)))/c*t+.5,0,1),_=St((D(St(P,0,1))-F)/c*t+.5,0,1),G=N*L*_,V=Kn((A-B-z)*s,z*s+.03,F-p(St(P,0,1)),D(St(P,0,1))-F),U=1-Zt(.035,.06,V),j=0;for(let Be of T)j=qt(j,1-Zt(.012,.028,za(z-Be)*s));let se=.985+.03*(m(I*.9,R*.9)-.5)+.012*(((I>>1)+(R>>1))%2),J=.86+.14*Zt(.15,.75,m(z*5.5+3.1,M*14+1.7)*.6+m(z*1.9,M*46)*.4),te=1-.16*(1-Zt(0,.9,F-p(St(P,0,1))))-.07*(1-Zt(0,.25,V)),ie=1-.05*E,Se=se*J*te*ie*(1-.07*j)*(1-.05*U),Ne=.8+.4*m(z*40+9,M*300+5),ve=.78+.22*m(z*9+7,M*60+2),ze=G*ve*J*(1-.45*U)*(1-.4*j)*(1-.72*E),ye=(R*e+I)*4,He=qt(G,b);l[ye]=St(To(Ne,Se,G),0,1)*255,l[ye+1]=G*255,l[ye+2]=St(ze,0,1)*255,l[ye+3]=He*255}}return{data:l,width:e,height:t}}var Yn=Yt(Vt());var{PI:ot,sin:gt,cos:Xe,min:Aa,max:Ao,abs:Eo,pow:po,round:Xn}=Math,Qt=(e,t,o)=>Aa(o,Ao(t,e)),Ye=(e,t,o)=>e+(t-e)*o,Ht=(e,t,o)=>{let n=Qt((o-e)/(t-e),0,1);return n*n*(3-2*n)},ke=(e,t,o)=>new Yn.Vector3(e,t,o);function Da(e){return t=>{let o=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[o-1][0])return e[o-1][1];let n=0;for(;e[n+1][0]<t;)n++;let[a,i]=e[n],[r,l]=e[n+1],s=r-a,c=n?(l-e[n-1][1])/(r-e[n-1][0]):(l-i)/s,f=n+2<o?(e[n+2][1]-i)/(e[n+2][0]-a):(l-i)/s,d=(t-a)/s,h=d*d,w=h*d;return(2*w-3*h+1)*i+(w-2*h+d)*s*c+(-2*w+3*h)*l+(w-h)*s*f}}var vt=2.2,ai=Da([[2.2,5.86],[2.9,5.55],[3.7,5.23],[4.5,4.95],[5.95,4.53],[7.9,4.07],[9.4,3.85],[10.6,3.72],[11.2,3.63],[11.65,3.48]]);function Zn(e,t,{dome:o=0,flat:n=2.4,w:a=1,h:i=1,drop:r=0,droop:l=0}={}){let s=e.hub-2.24,c=d=>t*ai(Ye(2.2,11.65,(d-vt)/(s-vt)));return{k:t,top:s,R:c,profile:d=>Ye(si(d),.96*po(Ao(0,1-po(d,n)),.5),o*Ht(0,.2,d)),capW:t*a,capH:i,eave:e.hub-1.98-r,droop:l,hub:e.hub,apothem:d=>c(d)*Xe(ot/8)}}function Qn(e,t,o){let n=e-Xn(e/(ot/4))*(ot/4),a=t*Xe(ot/8)/Xe(n),i=t*(1-o),r=Qt(.5+(i-a)/(2*.022*t),0,1);return Ye(i,a,r)-.022*t*r*(1-r)}function Jn(e,t,o,{cols:n=12,rows:a=40,off:i=[0,0],tip:r=[0,0],relief:l=1}){let s=n*8,c=(v,m,x)=>{let C=Qt((x-vt)/(t.top-vt),0,1);return ke(i[0]+r[0]*C+gt(v)*m,x,i[1]+r[1]*C+Xe(v)*m)},{top:f,R:d}=t,h=[[.62,vt+.3],[.5,vt+.06],[.3,vt-.03],[.12,vt-.02],[.02,vt+.06]],w=a+h.length;return e.grid(s,w,(v,m)=>{let x=v/s*ot*2,C=v%s/s,A,g=0;if(m<h.length)g=h[m][0],A=h[m][1];else{let b=(m-h.length)/a;A=Ye(vt+.16,f,b)}let k=C*8,y=o(k*2.2+3,A*.7)-.5,S=o(k*9,A*2.6+40)-.5,p=m<h.length?(o(k*14,90)-.5)*.18*l:0,D=Qn(x,d(Ao(A,vt)),.012)-g+(y*.13+S*.05)*l,T=Ye(.55,1,Ht(0,1.5,f-A)),R=m<h.length-1?.55:Ye(.85,1,Ht(0,.5,A-vt)),M=.78+.45*(o(k*6+7,A*.22)-.5)+.6*(o(k*1.3,A*.35+20)-.5),F=o(k*.9+60,A*.22+5)-.5,I=[1+.7*F,1,1+1.1*F],z=.5*(o(k*1.7+11,A*.45)-.5);return{p:c(x,D,A+p),u:v/s*14+z,v:A/2,k:Aa(1.1,M)*T*R,tint:I,sheltered:m<h.length}},{wrap:!0}),c}function es(e,t,{off:o=[0,0],cols:n=4}){let a=n*8,i=[-.6,0,.5,1.3,vt+.32];e.grid(a,i.length-1,(r,l)=>{let s=r/a*ot*2,c=i[l],f=s-Xn(s/(ot/4))*(ot/4),d=t.k*Ye(5.42,5.25,Qt(c/vt,0,1))*Xe(ot/8)/Xe(f);return{p:ke(o[0]+gt(s)*d,c,o[1]+Xe(s)*d),u:r/a*16,v:c/2,k:[.5,.6,.85,.95,.5][l]}},{wrap:!0})}function ts(e,t,{off:o=[0,0],front:n=0}){let i=[t.top-.2,t.top-.14,t.top+.3,t.top+.36],r=[3.45,3.64,3.58,3];e.grid(48,3,(l,s)=>{let c=l/48*ot*2,f=Qn(c,r[s]*t.k*1.01,.04);return{p:ke(o[0]+gt(c)*f,i[s],o[1]+Xe(c)*f),u:l/48*14,v:i[s]/1.5,k:[.6,1,.9,.55][s]*Ye(1,.3,Ht(.9,.975,Xe(c-n+.12))),sheltered:!0}},{wrap:!0})}function Co(e,t,o){let n=t*ot/180,a=ke(gt(n),0,Xe(n)),i=ke(Xe(n),0,-gt(n));return{N:a,X:i,at(r,l,s=0,c=null){let f=(c??(l<vt?e.k*Ye(5.42,5.25,l/vt)*Xe(ot/8):e.apothem(l)))+s;return ke(o[0],l,o[1]).addScaledVector(a,f).addScaledVector(i,r)}}}var La=[.7,.68,.61],Ra=[.12,.09,.06],ni=[.035,.034,.036];function zo(e,t,o,n,a,i,r){let l=o.at(n,a-r/2,0),s=o.at(n,a+r/2,0),c=Ao(l.clone().sub(o.at(0,a,0,0)).dot(o.N),s.clone().sub(o.at(0,a,0,0)).dot(o.N))+.06,f=(w,v,m=0)=>o.at(w,v,m,c),d=ke(0,1,0);t.color=[.055,.044,.035],t.beam([f(n,a-r/2-.1,-.3),f(n,a+r/2+.1,-.3)],[i+.2,.62],o.X),e.color=ni,e.beam([f(n,a-r/2,.012),f(n,a+r/2,.012)],[i,.03],o.X),e.color=Ra;let h=.065;for(let w of[-1,1])e.beam([f(n+w*i/2,a-r/2,.03),f(n+w*i/2,a+r/2,.03)],[h,.06],o.X);e.beam([f(n-i/2-.03,a+r/2,.03),f(n+i/2+.03,a+r/2,.03)],[h,.06],d),e.beam([f(n-i/2-.1,a-r/2-.03,.06),f(n+i/2+.1,a-r/2-.03,.06)],[.09,.14],d),e.beam([f(n,a-r/2,.03),f(n,a+r/2,.03)],[.035,.035],o.X),e.beam([f(n-i/2,a,.03),f(n+i/2,a,.03)],[.035,.035],d),e.color=[.78,.58,.32],e.beam([f(n,a-r*.4,.05),f(n,a-r*.05,.05)],[i*.42,.02],o.X),t.beam([f(n+i/2+.28,a-r/2,.03),f(n+i/2+.28,a+r/2,.03)],[.42,.05],o.X),t.color=[.05,.04,.032],t.beam([f(n-i/2-.22,a+r/2+.17,.06),f(n+i/2+.22,a+r/2+.17,.06)],[.08,.34],d)}function os(e,t,o,n,a,i){let r=ke(0,1,0);e.detail=t.detail=o.detail=.45;let l=(g,k,y,S)=>{let p=n.k*5.4*Xe(ot/8)+.03,D=(R,M,F=0)=>g.at(R,M,F,p);t.color=[.06,.047,.037];let T=5;for(let R=0;R<T;R++){let M=k-S/2+(R+.5)*S/T;t.beam([D(M,.28,0),D(M,.28+y,0)],[S/T-.015,.06+.012*(R%2)],g.X)}for(let R of[.65,.28+y-.4])t.beam([D(k-S/2,R,.05),D(k+S/2,R,.05)],[.13,.05],r);e.color=Ra;for(let R of[-1,1])e.beam([D(k+R*(S/2+.05),.1,.03),D(k+R*(S/2+.05),.33+y,.03)],[.1,.12],g.X);e.beam([D(k-S/2-.12,.35+y,.03),D(k+S/2+.12,.35+y,.03)],[.1,.13],r),o.color=[.21,.175,.14];for(let R=0;R<7;R++)o.beam([D(k-S/2-.45,.22,.14+R*.2),D(k+S/2+.45,.22,.14+R*.2)],[.18,.05],g.N);for(let R of[-1,0,1])o.beam([D(k+R*(S/2+.2),.1,.05),D(k+R*(S/2+.2),.1,1.4)],[.12,.16],g.X);o.beam([D(k-S/2-.2,.08,1.62),D(k+S/2+.2,.08,1.62)],[.3,.07],g.N)},s=Co(n,45,a);l(s,1.3,1.85,1),l(Co(n,225,a),0,1.85,1.1),zo(e,t,s,.12,3.95,.62,.68),zo(e,t,s,0,6.75,.55,.6),zo(e,t,Co(n,180,a),.1,5.2,.55,.62),zo(e,t,Co(n,270,a),0,4.4,.6,.66),zo(e,t,Co(n,225,a),0,5.6,.6,.66),e.detail=.6;let c=.52,f=g=>[s.at(g,0,1,n.k*5.42*Xe(ot/8)),s.at(g,3.95,.12)],[d,h]=f(-.4),[w,v]=f(.4);for(let[g,k,y]of[[0,c,[.5,.48,.42]],[c,1,Ra]]){e.color=y;for(let[S,p]of[[d,h],[w,v]])e.beam([S.clone().lerp(p,g),S.clone().lerp(p,k)],[.06,.1],s.X);for(let S=1;S<14;S++){let p=S/14;p>g&&p<=k&&e.pole(d.clone().lerp(h,p),w.clone().lerp(v,p),.022,.022,5)}}e.color=[.2,.17,.13],e.pole(s.at(-1.15,1.35,.75,n.k*5),s.at(-.85,4.75,.14),.028,.022,5);let{n:m,r:x}=i,C=(g,k,y)=>ke(0,k,0).addScaledVector(x,g).addScaledVector(m,y);e.detail=.75,e.color=[.6,.57,.5],e.pole(C(-5.5,.2,3.5),C(-4.7,3.75,3.15),.075,.06,7),e.pole(C(-5.65,1.75,3.45),C(-5,1.1,3.4),.04,.04,6);let A=-4.35;for(let g of[4.9,5.5])e.beam([C(A,-.2,g),C(A,.5,g)],[.2,.14],x);e.beam([C(A-.35,.5,5.2),C(A+.35,.5,5.2)],[.1,.8],r),e.color=[.03,.045,.1],e.beam([C(-4,.3,5.3),C(-3.2,1.45,5.2)],[.42,.3],m),e.color=La,e.beam([C(-3.2,1.45,5.2),C(-2.95,2,5.2)],[.3,.24],m)}function as(e,t,o,n,a){t.detail=e.detail=.7;let i=[];for(let r=0;r<9;r++){let l=ot*.5+ot*(r+.5)/9;i.push([Xe(l-ot/2+ot/2)*9.6,-gt(l-ot/2)*9.6])}i.push([-6.35,2.5],[-5.85,3.2],[5.75,2.4]);for(let[r,l]of i){let s=ke(0,0,0).addScaledVector(n.r,r).addScaledVector(n.n,l),c=a(s.x,s.z);t.color=[.2,.165,.13],t.pole([s.x,c-.5,s.z],[s.x,c+.2,s.z],.13,.12,8),e.color=La,e.pole([s.x,c+.2,s.z],[s.x,c+.36,s.z],.128,.11,8)}}function ns(e,t,o,n){let{n:a,r:i}=t,{rnd:r}=e,l=(h,w,v)=>{let m=ke(0,0,0).addScaledVector(i,h).addScaledVector(a,v);return m.y=o(m.x,m.z)+w,m},s=ke(0,1,0);e.detail=.4;let c=n*3.6,f=n*7.8;e.color=[.06,.045,.035],e.beam([l(c,1.1,2.6),l(f,.55,2.6)],h=>[Ye(3,1.7,h),2.4],s),e.color=[.075,.05,.036],e.beam([l(c-n*.3,2.75,2.6),l((c+f)/2,1.95,2.6),l(f+n*.35,1.35,2.7)],[2.9,.16],a);for(let h=0;h<6;h++){let w=-n*(5.1+h*.45);e.color=[.1,.07,.05].map(v=>v*r.range(.7,1.2)),e.beam([l(w,-.2,3.2),l(w+r.range(-.1,.1),r.range(.7,1.5)*(1-h*.09),3.2)],[.5,.9],i)}e.color=[.13,.1,.075];let d=null;for(let h=0;h<13;h++){let w=-11+h*1.85+r.range(-.3,.3),v=r.range(.95,1.35),m=6.6+r.range(-.25,.25);if(e.beam([l(w,-.3,m),l(w+r.range(-.12,.12),v,m)],[.14,.12],i),d&&r()<.8)for(let x of[.45,.85])e.beam([l(d[0],x,d[1]),l(w,x+r.range(-.12,.08),m)],[.09,.05],s);d=[w,m]}}var si=Da([[0,1],[.05,.965],[.16,.83],[.35,.75],[.5,.635],[.66,.485],[.82,.3],[.94,.165],[1,0]]),ft=3.05,$n=(e,t)=>e-.62*t*t*Ht(0,ft,e),Ea=-5.45;function Ro(e,t){let o=Qt((-t-1)/4.45,0,1),n=po(1-po(o,6),.5),a=e.capW*Ye(3.42,3.16,Ht(-1,ft,t))*n,i=Da([[-5.45,.7],[-3.8,1.1],[-1.9,1.42],[0,1.72],[1.3,1.92],[2.2,2.05],[3.05,2.08]])(t)+1.98;return{w:a,h:e.capH*i*po(1-po(o,7),.62)}}function ss(e,t,o,n,a,{slices:i=40,across:r=40,dx:l=0,relief:s=1,hero:c=!0}){let f=n.eave,d=k=>f-n.droop*k,h=(k,y,S=0)=>{let{w:p,h:D}=Ro(n,k),T=1-Eo(y),R=T<=0?0:.5-.5*Xe(ot*T),M=n.profile(R)*p*(y<0?-1:1);return ke(l+M*(1-S/3),d(k)+R*D*(1-S/4),$n(k,R))},w=k=>{let y=1-k/i;return Ye(ft,Ea,y*(1.6-.6*y))};e.detail=0;let v=[];for(let k=0;k<=i;k++)v.push(w(k));v[0]=Ea+.001,e.grid(r,i,(k,y)=>{let S=k/r*2-1,p=h(v[y],S),D=v[y],T=Qt((p.y-f)/3.9,0,1),R=(a(p.z*1.1+5,S*4+50)-.5)*.14+(a(p.z*4+9,S*11+70)-.5)*.05,M=ke(l,f+1.2,Qt(p.z,-3,1.5)),F=p.clone().sub(M).normalize();p.addScaledVector(F,R*s),(k===0||k===r)&&(p.y+=(a(p.z*5,33)-.5)*.12*s);let I=.84+.3*(a(p.z*3+2,S*1.5+8)-.5)+.25*(a(p.z*.8,S*2+15)-.5),z=D>-3?D/2:-1.5-(ot/2-Math.atan2(Eo(p.x-l)+1e-4,-(D+3)))*1.6;return{p,u:z,v:T*2.4,k:Aa(1,I)*Ye(.8,1,Ht(0,.12,T))}},{flip:!0}),e.grid(r,2,(k,y)=>{let S=k/r*2-1,p=h(ft,S,y===0?0:.32);return p.z+=[0,.03,-.45][y],{p,u:S*3,v:y*.15,k:[.9,.7,.5][y],sheltered:!0}},{flip:!0}),e.grid(1,i,(k,y)=>{let{w:S}=Ro(n,v[y]);return{p:ke(l+(k?1:-1)*S*.985,d(v[y])+.03,v[y]),u:k,v:v[y]/2,k:.5,sheltered:!0}},{flip:!0}),t.sheltered=!0;let m=c?13:5,x=Ro(n,ft).w*.95,C=Ro(n,ft).h,A=k=>{let y=0,S=1,p=Eo(k)/(Ro(n,ft).w*.965);for(let D=0;D<18;D++){let T=(y+S)/2;n.profile(T)>p?y=T:S=T}return y*C*.985};for(let k=0;k<m;k++){let y=Ye(-x,x,k/m),S=Ye(-x,x,(k+1)/m),p=ft-.34+(c?.03*(k%2):0),D=.8+.2*a(k*3.3,4);t.color=[.066*D,.051*D,.039*D];let T=d(ft)-.12-.12*Ht(x,x*.6,Eo(y+S)/2),R=ke(l+y,T,p),M=ke(l+S,T,p),F=E=>$n(ft,E/C)-ft,I=ke(l+S,d(ft)+A(S),p+F(A(S))),z=ke(l+y,d(ft)+A(y),p+F(A(y))),b=k*.37;if(t.quad(R,M,I,z,[[b,0],[b+.13,0],[b+.13,(I.y-T)/2],[b,(z.y-T)/2]]),c){let E=ke(0,0,-.04);t.quad(M,M.clone().add(E),I.clone().add(E),I,[[0,0],[.02,0],[.02,1],[0,1]],.6),t.quad(R.clone().add(E),R,z,z.clone().add(E),[[0,0],[.02,0],[.02,1],[0,1]],.6)}}let g=(k,y,S,p,D,T)=>{o.color=T;let R=14,M=ke(l+k,y,ft+.32),F=ke(0,0,1),I=z=>{let b=z/R*ot*2,E=.62-.38*Xe(b)*D;return ke(M.x+Xe(b)*S,y+gt(b)*p*E+.12*Xe(b)*D,M.z)};for(let z=0;z<R;z++)for(let b of[M,I(z),I(z+1)])o.vert(b,F,0,0)};t.color=[.05,.04,.032],t.detail=c?.3:.4,t.beam([ke(l-x*.72,f+.22,ft+.2),ke(l,f+.24,ft+.24),ke(l+x*.72,f+.22,ft+.2)],[.75,.07],[0,1,0]),t.sheltered=!1,o.detail=.4,c&&(g(-.62,f+.22,.72,.36,-1,[.6,.55,.52]),g(1.3,f+.24,.6,.34,1,[.55,.5,.46]),o.color=[.2,.15,.1],o.beam([ke(l-x*.84,f+.02,ft+.3),ke(l+x*.84,f+.02,ft+.3)],[.06,.03],[0,1,0]))}function rs(e,t,o,{dx:n=0,layout:a={},hero:i=!0,sides:r=7,fat:l=1}){let s={spruit:7.35,spruitZ:.4,short:3.85,shortZ:-3.5,foot:-8.3,...a},c=o.eave,f=[.22,.18,.14],d=(g,k,y)=>g.clone().addScaledVector(k.clone().sub(g).normalize(),-y);e.color=f,e.detail=.15;let h=ke(n,.55,s.foot),w=o.hub-1.12;e.beam([ke(n-s.spruit,w,s.spruitZ),ke(n,w,s.spruitZ),ke(n+s.spruit,w,s.spruitZ)],g=>{let k=1-Eo(g-.5);return[.34*l*(.4+.6*k),.36*l*(.4+.6*k)]},[0,0,1]);let v=c+.3;e.beam([ke(n-s.short,v,s.shortZ),ke(n+s.short,v,s.shortZ)],[.28*l,.28*l],[0,0,1]);let m=ke(n,c+.75,Ea+1);e.shade=(g,k)=>Ye(.62,1,Ht(0,1.4,c+.2-k)),e.pole(h.clone().add(ke(0,-.1,-.12)),m,.24*l,.17*l,r+1,{segs:i?4:1}),e.shade=null;for(let g of[-1,1]){e.detail=.2;let k=ke(n+g*(s.spruit-.3),w,s.spruitZ-.2),y=h.clone().add(ke(g*.22,.05,.1));e.pole(y,d(k,y,.5),.135*l,.115*l,r,{segs:i?4:1,bend:.1}),e.detail=.35;let S=ke(n+g*(s.short-.25),v,s.shortZ-.18),p=h.clone().lerp(m,.09).add(ke(g*.2,0,0));e.pole(p,d(S,p,.45),.105*l,.09*l,r,{segs:i?3:1,bend:.05})}if(!i&&!a.wheel)return;e.detail=i?.55:.5;let x=ke(n,1.35,s.foot-.35),C=.42,A=i?16:8;e.pole(x.clone().add(ke(-.55,0,0)),x.clone().add(ke(.75,0,0)),.13,.11,8),e.ring(x.clone().add(ke(C,0,0)),.78,.055,[1,0,0],[0,1,0],A,i?6:4);for(let g=0;g<8;g++){let k=g*ot/4+.2,y=ke(0,Xe(k),gt(k));e.pole(x.clone().add(ke(C,0,0)),x.clone().add(ke(C,0,0)).addScaledVector(y,1.08),.035,.03,5)}for(let g of[-.42,.18])e.beam([ke(n+g,.05,s.foot+.1),ke(n+g,1.6,s.foot-.4)],[.12,.18],[1,0,0]);e.beam([ke(n-.7,.12,s.foot-.1),ke(n+.7,.12,s.foot-.1)],[.22,.24],[0,0,1])}function is(e,t,o){e.detail=.3,e.color=[.07,.065,.06],e.pole([o,t.hub+1.1,-1.9],[o,t.hub+3.2,-1.9],.05,.045,5),e.pole([o,t.hub+3.2,-1.9],[o,t.hub+4.15,-1.9],.028,.012,5)}var ri=[.055,.043,.034],ii=[.05,.04,.032],li=[.19,.125,.09];function ls(e,t,o,n,a){let{segs:i,r0:r=2.05,lead:l,board:s,slim:c=[1,1,1,1],edge:f,twist:d,hero:h,rnd:w}=a,v=C=>Qt((C-r)/(n-r),0,1),m=C=>Ye(...s,v(C)),x=C=>Ye(...f,v(C));for(let C=0;C<4;C++){let A=z=>Ye(...l,v(z))*c[C],g=C*ot/2,k=C%2?-.2:.2,y=(z,b,E)=>{let P=Ye(...d,v(b))*ot/180,B=b<r?P*Ht(1,r,b):P,N=z*Xe(B)+E*gt(B),L=-z*gt(B)+E*Xe(B)+k;return ke(N*Xe(g)-b*gt(g),N*gt(g)+b*Xe(g),L)},S=z=>y(1,z,0).sub(y(0,z,0)),p=(z,b,E,P,B)=>Array.from({length:B+1},(N,L)=>y(z(Ye(E,P,L/B)),Ye(E,P,L/B),b)),D=(z,b,E)=>Array.from({length:E+1},(P,B)=>S(Ye(z,b,B/E))),T=ke(-gt(g),Xe(g),0);e.detail=0,e.color=ri;let R=ke(Xe(g),gt(g),0);e.beam([0,.5,1].map(z=>ke(-gt(g)*z*n,Xe(g)*z*n,k)),z=>[Ye(.46,.24,z),Ye(.36,.17,z)],R);let M=h?3:1,F=1.85;for(let z=0;z<M;z++){let b=L=>Ye(A(L),m(L),(z+.5)/M),E=L=>(m(L)-A(L))/M+(h?.02:0),P=.8+.4*w();e.color=ii.map(L=>L*P);let B=F+(h?w()*.12:0),N=n+(h?(w()-.5)*.12:0);e.beam(p(b,.215-.022*z,B,N,i),L=>[E(Ye(B,N,L)),.045],D(B,N,i))}o.detail=0,o.color=li;let I=Ao(8,i*2);o.grid(1,I,(z,b)=>{let E=Ye(r+Gt.from,n+Gt.past,b/I);return{p:y(z?Ye(m(E),x(E),Gt.over):m(E),E,0),u:z,v:b/I}}),t&&(t.detail=.5,t.color=[.3,.26,.21],t.beam([T.clone().multiplyScalar(1.72).setZ(k),T.clone().multiplyScalar(1.8).setZ(k)],[.465,.37],R))}if(e.detail=0,e.color=[.07,.06,.052],e.beam([ke(0,0,-.55),ke(0,0,.46)],[.78,.78],[1,0,0]),e.color=[.17,.14,.11],e.pole([0,0,-2.6],[0,0,-.5],.36,.33,h?12:6),t){t.detail=.25,t.color=La,t.ring([0,0,.5],.29,.085,[0,0,1],[1,0,0],22,6);for(let C=0;C<4;C++){let A=C*ot/2+.6;t.pole([Xe(A)*.02,gt(A)*.02,.49],[Xe(A+.5)*.17,gt(A+.5)*.17,.49],.04,.03,5)}}}var aa=Math.PI/180,cs={mill1:{k:1,turn:0,haze:1,cap:{droop:.032,drop:.08,h:1.02},tail:{},sail:{lead:[-.8,-.36],slim:[1,1,.85,1],board:[.2,.4],edge:[2.1,2.65],twist:[32,13]}},mill2:{k:.96,turn:12,haze:1.5,bleed:.004,clutter:1,cap:{dome:.1,w:1.12,h:.97},tail:{spruit:7.1,short:3.6,foot:-8.6,wheel:!0},sail:{lead:[-.66,-.48],board:[.24,.42],edge:[2.2,2.45],twist:[22,4]}},mill3:{k:1.02,turn:30,haze:.8,air:.017,bleed:.008,clutter:-1,cap:{dome:.15,w:1.1,h:.88,drop:.25},tail:{spruit:7.1,short:4.3,foot:-8},sail:{lead:[-.5,-.5],board:[.34,.4],edge:[2.4,2.6],twist:[16,2]}},mill4:{k:1.05,turn:5,haze:.35,air:.029,bleed:.014,clutter:1,cap:{dome:1,flat:3.6,w:1,h:1.03,drop:.2},tail:{spruit:5.6,short:4.1,foot:-8.4},sail:{lead:[-.34,-.32],board:[.27,.3],edge:[2.2,2.6],twist:[14,-4]}},mill5:{k:1.08,turn:20,haze:.28,air:.034,bleed:.02,clutter:-1,cap:{dome:1,flat:5,w:1.12,h:.8,drop:.2},tail:{spruit:4.8,short:3.2,foot:-8},sail:{lead:[-.39,-.38],board:[.31,.33],edge:[1.8,2.2],twist:[16,0]}}},us=[.195,.135,.107],ci=[.115,.078,.055],ui=[.2,.12,.085],hi=[.76,.4,.12],hs=[.15,.75,1],ds=[1,.2,.05],di=[.74,.7,.62],fi=.13;async function pi(e){let{THREE:t,scene:o,CONFIG:n,params:a,uniforms:i}=e,r=new t.Group;r.name="windmills";let l=e.ground.noise2,s=[],c=vi(e),f=n.CAMERA.position,d=jn({rnd:e.rng("windmill-sailcloth")}),h=new t.DataTexture(d.data,d.width,d.height,t.RGBAFormat);h.wrapS=h.wrapT=t.ClampToEdgeWrapping,h.magFilter=t.LinearFilter,h.minFilter=t.LinearMipmapLinearFilter,h.generateMipmaps=!0,h.anisotropy=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0;let w={value:new t.Vector3(...di)},v={value:.33};for(let g of n.MILLS){let k=n.millFrame(g),y=e.rng(`windmill-${g.id}`),S=cs[g.id]??cs.mill3,p=g.detail==="hero",D=g.detail==="mid",T=Zn(g,S.k,S.cap),R={value:1},M={value:new t.Vector2},F={},I={value:new t.Vector3(0,0,g.radius)},z={value:new t.Vector3(g.x,g.ground,g.z)},b={value:new t.Vector4(T.apothem(2.2)*1.04,T.apothem(T.top)*1.04,T.top,3.4*T.capH)},E={body:hs.map(he=>he*(S.air??0)),cap:hs.map((he,we)=>.2*he*(S.air??0)+.3*ds[we]*(S.bleed??0)),yard:[0,0,0],sails:ds.map(he=>he*(S.bleed??0))},P=(he,we)=>{var O;return F[O=`${he}-${we}`]??(F[O]=xi(e,he,we,we==="sail"?{map:h}:p?c[we]:null,{uDetail:R,uHaze:M,uSag:I,uAir:{value:new t.Vector3(...E[he])},uSailColor:w,uSailLight:v,uMill:z,uMillShape:b}))},B={body:{},yard:{},cap:{},sails:{}},N=(he,we)=>{var X;let O=p||we==="sail"?we:"plain";return(X=B[he])[O]??(X[O]=new oa(y))},L=(he,we,O,X)=>{let Ee=N(he,we);return Ee.detail=0,Ee.shade=null,Ee.tile=X??1.5,Ee.color=O,Ee},_=new t.Vector3(f[0]-g.x,0,f[2]-g.z).normalize(),G=new t.Vector3(_.z,0,-_.x),V=p?-.18:0,U=p?-.2:0,j=[G.x*V,G.z*V],se=[G.x*U,G.z*U],J=p?{cols:14,rows:44,relief:1}:D?{cols:6,rows:18,relief:.8}:{cols:3,rows:10,relief:.4};Jn(L("body","thatch",us,2),T,l,{...J,off:j,tip:se}),es(L("body","brick",ui,2),T,{off:j,cols:p?4:2}),ts(L("body","paint",hi),T,{off:[j[0]+se[0],j[1]+se[1]],front:(g.yawDeg-S.turn)*aa});let te={n:_,r:G},ie=(he,we)=>e.groundHeight(g.x+he,g.z+we)-g.ground;if(p){let he=N("body","paint"),we=N("body","wood_weathered");os(he,N("body","wood_tarred"),we,T,j,te),as(he,we,T,te,ie)}else ns(L("yard","wood_weathered"),te,ie,S.clutter);let Se=p?{slices:44,across:44,relief:1}:D?{slices:22,across:22,relief:.7}:{slices:12,across:14,relief:.3},Ne=V+U;ss(L("cap","thatch",p?ci:us,2),N("cap","wood_tarred"),N("cap","paint"),T,l,{...Se,dx:Ne,hero:p}),rs(N("cap","wood_weathered"),N("cap","wood_tarred"),T,{dx:V,layout:S.tail,hero:p,sides:p?8:D?6:4,fat:p?1.15:D?1:1.15}),(p||D)&&is(N("cap","paint"),T,Ne),ls(N("sails","wood_weathered"),p||D?N("sails","paint"):null,N("sails","sail"),g.radius,{segs:p?10:D?5:3,...S.sail,hero:p,rnd:y});let ve=new t.Group;ve.name=g.id;let ze=new t.Group;ze.rotation.y=S.turn*aa;let ye=new t.Group,He=new t.Group;He.position.set(0,g.hub,n.MILL_HUB_OFFSET),He.rotation.x=-k.tilt;let Be=new t.Group;He.add(Be),ye.add(He),ve.add(ze,ye),r.add(ve);let We=0,Le=0;for(let[he,we]of[["body",ze],["yard",ve],["cap",ye],["sails",Be]])for(let O in B[he]){let X=B[he][O];if(!X.pos.length)continue;p&&c[O]&&(X.col=X.col.map((q,ce)=>q/gi[O][ce%3]));let Ee=new t.Mesh(X.geometry(),P(he,O));Ee.name=`${g.id}-${he}-${O}`,we.add(Ee),We+=X.triangles,Le++}s.push({m:g,f:k,root:ve,cap:ye,sails:Be,mats:F,uDetail:R,uHaze:M,uSag:I,uMill:z,haze:S.haze,triangles:We,calls:Le,set:{speed:1,angle:0,turn:0,bright:1,detail:1},spin:0})}o.add(r);let m=!1,x=()=>{let g=a.get("mills.select");return g==="All"?s:[s[Number(g.slice(5))-1]]},C=(g,k)=>y=>{if(!m)for(let S of x())S.set[g]=y,k?.(S,y)},A=(g,k,y,S,p)=>a.define({id:`mills.${g}`,tab:"Windmills",label:k,...S,onChange:C(y,p)});return a.define({id:"mills.select",tab:"Windmills",label:"Mill",type:"select",value:"All",options:["All",...s.map((g,k)=>`Mill ${k+1}`)],onChange(){let g=x()[0].set;m=!0;for(let[k,y]of[["bladeSpeed","speed"],["bladeAngle","angle"],["capDirection","turn"],["brightness","bright"],["detail","detail"]])a.has(`mills.${k}`)&&a.set(`mills.${k}`,g[y]);m=!1}}),A("bladeSpeed","Blade speed","speed",{min:0,max:5,step:.01,value:1}),A("bladeAngle","Blade angle","angle",{min:-90,max:90,step:1,value:0,unit:"deg"}),A("capDirection","Cap direction","turn",{min:-180,max:180,step:1,value:0,unit:"deg"}),A("brightness","Brightness","bright",{min:.2,max:4,step:.01,value:1},(g,k)=>{for(let y in g.mats)g.mats[y].color.setScalar(k*fs)}),a.define({id:"mills.sailLight",tab:"Windmills",label:"Light through the sails",min:0,max:3,step:.01,value:.33,onChange:g=>v.value=g}),A("detail","Detail","detail",{min:0,max:1,step:.01,value:1},(g,k)=>{g.uDetail.value=k;for(let y in g.mats)g.mats[y].normalMap&&g.mats[y].normalScale.setScalar(k)}),{group:r,rotors:s.map(g=>g.sails),stats:s.map(({m:g,triangles:k,calls:y})=>({id:g.id,triangles:k,calls:y})),update(g,k){let y=i.uWindSpeed.value/n.WIND.speed,S=i.uGroundScale.value;for(let p of s){p.uHaze.value.set(i.uHaze.value.x*p.haze,i.uHaze.value.y);let D=p.m.rpm*2*Math.PI/60*p.set.speed*y;p.spin=e.isShot?D*k:(p.spin+D*g)%(2*Math.PI),p.sails.rotation.z=(p.m.bladeDeg+p.set.angle)*aa+p.spin;let T=4*fi/p.m.radius**2;p.uSag.value.x=-Math.sin(p.sails.rotation.z)*T,p.uSag.value.y=-Math.cos(p.sails.rotation.z)*T,p.cap.rotation.y=p.f.yaw+p.set.turn*aa,p.root.position.set(p.m.x,p.m.ground*S,p.m.z),p.uMill.value.copy(p.root.position)}},dispose(){o.remove(r),r.traverse(g=>g.geometry?.dispose());for(let g of s)for(let k in g.mats)g.mats[k].dispose();for(let g in c)for(let k of Object.values(c[g]))k.dispose();h.dispose()}}}var mi=["thatch","brick","wood_tarred","wood_weathered"],gi={thatch:[.133,.103,.077],brick:[.236,.135,.1],wood_tarred:[.065,.053,.041],wood_weathered:[.241,.207,.173]};function vi(e){let t={};for(let o of mi)t[o]={map:e.loadTexture(`${o}_albedo.webp`,{srgb:!0}),normalMap:e.loadTexture(`${o}_normal.webp`),roughnessMap:e.loadTexture(`${o}_rough.webp`)};return t}var wi=`
uniform vec3 uSailColor;
uniform float uSailLight;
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
}`,yi=`if (kdSail.g > 0.0) {
  const vec3 SAIL_THROUGH = vec3(1.05, 0.9, 0.7);
  vec3 at = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 back = -(vec4(normal, 0.0) * viewMatrix).xyz;
  vec3 turned = kdAtmosphere(normalize(vec3(back.x, max(back.y, 0.0) + 0.1, back.z)));
  float hidden = max(kdMillBehind(at, dir, 1.1), 0.75 * kdMillBehind(at, normalize(vec3(back.x, 0.0, back.z)), 2.2));
  vec3 behind = mix(turned, sky, 0.55) * (1.0 - 0.94 * hidden);
  outgoingLight += uSailLight * kdSail.g * kdSail.b * uSailColor * SAIL_THROUGH * behind;
}`,fs=.5;function xi(e,t,o,n,a){let i={thatch:.95,brick:.85,wood_tarred:.82,wood_weathered:.85,paint:.6,plain:.92,sail:.9}[o],r=o==="sail",l=new e.THREE.MeshStandardMaterial({vertexColors:!0,roughness:n&&!r?1:i,metalness:0,...n??{}});(o==="thatch"||o==="plain"||r)&&(l.side=e.THREE.DoubleSide),r&&(l.alphaTest=.5),l.color.setScalar(fs),l.name=`mill-${o}`;let s=o==="brick",c=(o==="thatch"||o==="plain"||s)&&t!=="sails";return l.onBeforeCompile=f=>{Object.assign(f.uniforms,a),e.addSharedUniforms(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float aDetail;
uniform float uDetail;
uniform vec3 uSag;
varying float vOpen;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${t==="sails"?`// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.
vec2 along = abs(position.xy);
if (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);`:""}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);let d=[];o.startsWith("wood")&&d.push("outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));"),c&&d.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${s?"0.3":"1.0"} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`),d.push("outgoingLight += uAir * dot(sky, vec3(0.3333));"),r&&(d.push(yi),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","kdSail = texture2D(map, vMapUv, uGather > 0.5 ? -3.0 : 0.0);").replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, uSailColor * diffuse * 0.95, kdSail.g) * kdSail.r;
          diffuseColor.a = kdSail.a;`)),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
#include <kd_shared_pars>
#include <kd_atmosphere>
uniform vec3 uAir;
varying float vOpen;${r?wi:""}`).replace("#include <opaque_fragment>",`{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${d.join(`
`)}
        }
        #include <opaque_fragment>${t==="sails"?`
if (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)`:""}`)},l.customProgramCacheKey=()=>`mill-${t==="sails"}-${c}-${s}-${o.startsWith("wood")}-${r}`,l}var Ka={};oo(Ka,{create:()=>Ei});var go=Yt(Vt()),Q=(e=0,t=0,o=0)=>new go.Vector3(e,t,o),ms=Q(0,1,0),zt=class{constructor(t,o){this.flex=t,this.height=o,this.pos=[],this.nor=[],this.col=[],this.side=[],this.bend=[],this.misc=[],this.soft=[],this.index=[]}vert(t,o,n,a,i=a.flutter||0,r=0,l=0){this.pos.push(t.x+o.x,t.y+o.y,t.z+o.z),this.side.push(o.x,o.y,o.z),this.nor.push(n.x,n.y,n.z),this.col.push(...typeof a.color=="function"?a.color(t):a.color),this.bend.push(Math.min(1.2,Math.max(0,t.y/this.height)),i,typeof a.thin=="function"?a.thin(t):a.thin??0,a.phase??0);let s=typeof a.open=="function"?a.open(t):a.open??1;this.misc.push(this.flex,a.ref,s);let c=a.blur?1+a.blur:a.soft||0;return this.soft.push(r,l,a.fray?-c:c),this.pos.length/3-1}tri(t,o,n){this.index.push(t,o,n)}tube(t,o,n){let a=[],i=Q();for(let r=0;r<t.length;r++){i.copy(t[Math.min(r+1,t.length-1)]).sub(t[Math.max(r-1,0)]).normalize();let l=Math.abs(i.y)>.95?Q(1,0,0):Q().crossVectors(i,ms).normalize(),s=Q().crossVectors(i,l).normalize();l.crossVectors(s,i);let c=[];for(let f=0;f<3;f++){let d=f/3*Math.PI*2,h=Q().addScaledVector(l,Math.cos(d)).addScaledVector(s,Math.sin(d));c.push(this.vert(t[r],h.clone().multiplyScalar(o[r]),h,{...n,ref:Math.max(o[0],1e-4)}))}a.push(c)}for(let r=0;r+1<a.length;r++)for(let l=0;l<3;l++){let s=(l+1)%3;this.tri(a[r][l],a[r+1][l],a[r][s]),this.tri(a[r][s],a[r+1][l],a[r+1][s])}}strip(t,o,n){let a=null;for(let i=0;i<t.length;i++){let r={...n,ref:-(n.refWidth??Math.max(o[0],1e-4))},l=n.fray?i/(t.length-1):0,s=[this.vert(t[i],Q(-o[i],0,0),Q(0,0,1),r,void 0,-1,l),this.vert(t[i],Q(o[i],0,0),Q(0,0,1),r,void 0,1,l)];a&&(this.tri(a[0],a[1],s[0]),this.tri(s[0],a[1],s[1])),a=s}}dome(t,o,n,a,i,r){let l=[];for(let s=0;s<=n;s++){let c=r.low+(Math.PI/2-r.low)*s/n,f=[],d=s===n?1:o;for(let h=0;h<d;h++){let w=(h+s*.5)/o*Math.PI*2,[v,m]=a(w,c),x=Q(t.x+Math.cos(w)*Math.cos(c)*v,t.y+Math.sin(c)*m,t.z+Math.sin(w)*Math.cos(c)*v),C=Q(Math.cos(w)*Math.cos(c)/v,Math.max(0,Math.sin(c))/m,Math.sin(w)*Math.cos(c)/v).normalize();f.push(this.vert(x,Q(),C,{...r,ref:1,color:i(x)},void 0,r.soft?1-s/n:0))}l.push(f)}for(let s=0;s<n;s++)for(let c=0;c<o;c++){let f=(c+1)%o,d=l[s+1];this.tri(l[s][c],d[c%d.length],l[s][f]),d.length>1&&this.tri(l[s][f],d[c],d[f])}}blade(t,o,n,a,i=bi){let r=t.length,l=null,s=Q(),c=f=>a.fade?f<1-a.fade?Pa*f/(1-a.fade):Pa+(1-Pa)*(f-1+a.fade)/a.fade:0;for(let f=0;f<r;f++){let d=f/(r-1);s.copy(t[Math.min(f+1,r-1)]).sub(t[Math.max(f-1,0)]).normalize();let h=Q().copy(n).addScaledVector(s,-n.dot(s)).normalize(),w=a.normal||Q().crossVectors(h,s).normalize(),v=(a.flutter||0)*d*d,m={...a,ref:o};if(f===r-1){let x=this.vert(t[f],Q(),w,m,v,0,1);this.tri(l[0],l[1],x)}else{let x=o*i(d),C=[this.vert(t[f],h.clone().multiplyScalar(-x),w,m,v,-1,c(d)),this.vert(t[f],h.clone().multiplyScalar(x),w,m,v,1,c(d))];l&&(this.tri(l[0],l[1],C[0]),this.tri(C[0],l[1],C[1])),l=C}}}leaf(t,o,n,a,i,r){let l=Q().copy(t).addScaledVector(o,a*.42),s=Q().copy(t).addScaledVector(o,a);s.y-=a*.12;let c=Q().copy(n).addScaledVector(o,-n.dot(o)).normalize(),f=r.normal||Q().crossVectors(c,o).normalize(),d={...r,ref:i},h=this.vert(t,Q(),f,d,0),w=this.vert(l,c.clone().multiplyScalar(i),f,d,(r.flutter||0)*.5),v=this.vert(l,c.clone().multiplyScalar(-i),f,d,(r.flutter||0)*.5),m=this.vert(s,Q(),f,d,r.flutter||0);this.tri(h,w,v),this.tri(v,w,m)}build(){let t=new go.BufferGeometry,o=(n,a,i)=>t.setAttribute(n,new go.Float32BufferAttribute(a,i));return o("position",this.pos,3),o("normal",this.nor,3),o("color",this.col,3),o("aSide",this.side,3),o("aBend",this.bend,4),o("aMisc",this.misc,3),o("aSoft",this.soft,3),t.setIndex(this.index),t}},Pa=.76;function bi(e){return Math.min(1,.55+e*1.8)*(1-Math.pow(e,1.7)*.75)}var Ze=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_e=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],_a=[.27,.185,.128],mo=[.235,.175,.13],Ut=[.175,.1,.066],na=[.225,.15,.1],Lo=[.21,.125,.085],ki=[.08,.155,.032],Ba=[.105,.165,.04],Ga=[.2,.145,.062],Do=[.08,.118,.03],no=[.2,.15,.056],It=[.27,.155,.078],Ha=[.125,.16,.06],Ia=[.3,.135,.055];var Mi=[.085,.066,.046],ps=[.056,.08,.024],so=[.09,.158,.033],gs=[.2,.15,.04],Ft=e=>Math.min(1,Math.max(0,e)),Fo=.55;function Na(e,t,o,n,a,i,r=0,l=1){let s=t()*Math.PI*2,c=t(),f=(c<.6?t.range(0,.18):c<.85?t.range(.2,.55):t.range(0,.4))+r*t.range(.5,1);c>=.85&&(a*=t.range(.5,.75));let d=a*l*(c<.6?t.range(.05,.08):c<.85?t.range(.07,.1):t.range(.035,.06)),h=c<.6?[.35,.9,1,.3]:[.35,1,.85,.35],w=h.map((v,m)=>{let x=m/(h.length-1);return o.clone().addScaledVector(n,a*x*(1-.3*f*x)).add(Q(Math.cos(s)*a*f*.6*x*x,-a*f*.55*x*x,Math.sin(s)*a*f*.6*x*x))});e.strip(w,h.map(v=>d*v),{...i,soft:.8,fray:l===1,refWidth:d})}function vs(e,t,o,n,a,i){let r=t()*Math.PI*2,l=t.range(.3,1.9),s=t.range(.4,2.2),c=[0,.5,1].map(f=>Q(o.x+Math.cos(r)*n*(.62*f+.1*f*f),o.y+n*.55*(l*f-s*f*f),o.z+Math.sin(r)*n*(.62*f+.1*f*f)));e.blade(c,a,Q(-Math.sin(r),t.range(-.5,.5),Math.cos(r)).normalize(),{...i,soft:Fo})}function Si(e,t,{x:o=0,z:n=0,H:a=1.8,detail:i=0,plume:r=!0,broken:l=0,leafy:s=1,plumeSize:c=1,open:f,radius:d=[.0032,.0085],glow:h=1,droop:w=0,blur:v=0,tone:m=null,foot:x=null,upright:C=!1,plumeWide:A=1,plumeGlow:g=h}){let k=t(),y=C?0:Math.abs(t.gauss())*.06+(t()<.12?t.range(.1,.38):0),S=t.range(-Math.PI,Math.PI),p=Math.pow(t(),4)*.2,D=S+t.gauss()*.9,T=m?_e(m,Ut,t()*(x?.2:.5)):_e(_e(_a,mo,t()),Ut,Math.pow(t(),1.5)*.9),R=Ze(T,t.range(.68,1.12)),M=x&&Ze(x,t.range(.7,1.15)),F=x?_=>_e(M,R,Ft((_.y/a-.45)/.5)):R,I=_=>Q(o+a*(y*_*Math.cos(S)+p*_*_*Math.cos(D)),a*_*(1-.5*(y+p)**2),n+a*(y*_*Math.sin(S)+p*_*_*Math.sin(D))),z=[4,3,2][i],b=[Q(o,-.35,n)];for(let _=1;_<=z;_++)b.push(I(_/z));let E=t.range(...d),P=b[b.length-1].clone(),B=I(1).sub(I(.92)).normalize();if(l){let _=I(l),G=t.range(-Math.PI,Math.PI),V=t.range(-.9,.35),U=Q(Math.cos(G),V,Math.sin(G)).normalize(),j=a*(1-l)*.95;b.length=0,b.push(Q(o,-.35,n),I(l*.5),_,_.clone().addScaledVector(U,j*.55),_.clone().addScaledVector(U,j).add(Q(0,-j*.1,0))),P=b[b.length-1].clone(),B=U}let N=b.map((_,G)=>E*(1-.25*(G/(b.length-1))));e.strip(b,N,{color:F,thin:.45*h,phase:k,open:f,soft:Fo,blur:v});let L=Math.round([t.range(2,5),t.range(1,3),t.range(0,1.4)][i]*s);for(let _=0;_<L;_++){let G=.25+.68*(_+t())/Math.max(1,L);if(l&&G>l)break;vs(e,t,I(G),t.range(.18,.45)*(1.1-.35*G),E*t.range(.9,1.6),{color:Ze(_e(_a,T,m?.9:.6),t.range(.65,1.1)),thin:.8*h,flutter:1,phase:k,open:f,blur:v})}r&&Na(e,t,P,B,t.range(.09,.22)*(a/1.8)*c,{color:Ze(_e(Lo,T,t.range(.2,.7)),t.range(.7,1)),thin:.5*g,flutter:.5,phase:k,open:f,blur:v},w,A)}var Po=.18;function Va(e,{stems:t,spread:o,detail:n,H:a=1.8,plumeChance:i=.8,brokenChance:r=.06,leafy:l=1,plumeSize:s=1,vary:c=.16,open:f,radius:d,glow:h,droop:w,blur:v,tone:m,foot:x,upright:C,plumeWide:A,plumeGlow:g}){let k=new zt(Po,a);for(let y=0;y<t;y++){let S=e()*Math.PI*2,p=t===1?0:Math.sqrt(e())*o,D=a*(1+e.gauss()*c*.7-(e()<.2?e()*.25:0)),T=e()<r?e.range(.4,.82):0;Si(k,e,{x:Math.cos(S)*p,z:Math.sin(S)*p,H:Math.max(a*.45,Math.min(a*1.3,D)),detail:n,plume:e()<i,broken:T,leafy:l,plumeSize:s,open:f,radius:d,glow:h,droop:w,blur:v,tone:m,foot:x,upright:C,plumeWide:A,plumeGlow:g})}return k.build()}function _o(e,{reeds:t,spread:o,H:n=1.8,vary:a=.25,fan:i=.14,plumeChance:r=.8,plumeSize:l=1,leafy:s=1,tone:c=na,glow:f=.7,uneven:d=1,radius:h=[.004,.0075],fill:w=3,blur:v=0}){let m=new zt(Po,n),x=_e(c,Lo,.5);for(let C=0;C<w;C++){let A=e()*Math.PI*2,g=Math.sqrt(e())*o,k=n*e.range(.6,1),y=e()*Math.PI*2,S=e.gauss()*i*1.5,p=Ze(_e(x,mo,e()*.3),.9+d*e.range(-.15,.15)),D=Ze(_e(p,Ut,.6),.6),T=[0,.5,1].map(R=>Q(Math.cos(A)*g+Math.cos(y)*S*k*R,R?k*R:-.35,Math.sin(A)*g+Math.sin(y)*S*k*R));m.blade(T,e.range(.03,.055),Q(Math.cos(y+1.57),0,Math.sin(y+1.57)),{color:R=>_e(D,p,Ft(R.y/k)),thin:R=>.1+.5*f*Ft(R.y/k)**2,flutter:.3,phase:e(),normal:Q(Math.cos(A)*.5,.7,Math.sin(A)*.5).normalize(),soft:.8},()=>1)}for(let C=0;C<t;C++){let A=e()*Math.PI*2,g=Math.sqrt(e())*o,k=Math.cos(A)*g,y=Math.sin(A)*g,S=n*Math.max(.4,Math.min(1.2,.84+e.gauss()*a)),p=Math.abs(e.gauss())*i+(e()<.12?e.range(1,3)*i:0),D=e()*Math.PI*2,T=Math.pow(e(),3)*e.range(-.6,1.2)*i,R=D+e.gauss()*1.2,M=B=>Q(k+S*(p*B*Math.cos(D)+T*B*B*Math.cos(R)),S*B*(1-.4*B*(p+Math.abs(T))**2),y+S*(p*B*Math.sin(D)+T*B*B*Math.sin(R))),F=Ze(_e(c,e()<.25?Ut:mo,e()*(.3+.8*d)),1+d*e.range(-.2,.2)),I=Ze(_e(F,Ut,.6),.55),z=B=>_e(I,F,Ft(B.y/S)),b=e(),E=e.range(...h);m.strip([Q(k,-.35,y),M(.5),M(1)],[E,E*.85,E*.6],{color:z,thin:B=>.1+.4*f*Ft(B.y/S)**2,phase:b,soft:Fo,blur:v});let P=Math.round(e.range(0,2.4)*s);for(let B=0;B<P;B++)vs(m,e,M(e.range(.4,.92)),e.range(.2,.45),E*e.range(1.1,2),{color:Ze(F,e.range(.7,1.05)),thin:.8*f,flutter:1,phase:b,blur:v});e()<r&&Na(m,e,M(1),M(1).sub(M(.85)).normalize(),e.range(.1,.22)*l,{color:Ze(_e(Lo,F,e.range(.2,.7)),e.range(.85,1.05)),thin:.5*f,flutter:.6,phase:b,blur:v})}return m.build()}function vo(e,{strands:t,spread:o,width:n,H:a=1.8,segs:i=3,vary:r=.2,fan:l=.13,tone:s=na,glow:c=.7,uneven:f=1,foot:d=.8,tips:h=0,blur:w=0}){let v=new zt(Po,a),m=x=>x<.55?.65+x*.65:1-(x-.55)*1.5;for(let x=0;x<t;x++){let C=e()*Math.PI*2,A=Math.sqrt(e())*o,g=Math.cos(C)*A,k=Math.sin(C)*A,y=a*Math.max(.35,Math.min(1.15,.86+e.gauss()*r)),S=e.gauss()*l+(e()<.2?e.range(-3,3)*l:0),p=e()*Math.PI*2,D=B=>Q(g+Math.cos(p)*S*y*B*(.5+.5*B),y*B,k+Math.sin(p)*S*y*B*(.5+.5*B)),T=[Q(g,-.35,k)];for(let B=1;B<=i;B++)T.push(D(B/i));let R=Ze(_e(s,e()<.25?Ut:mo,e()*.7),1+f*e.range(-.15,.2)),M=Ze(_e(R,Ut,.5),d),F=B=>_e(M,R,Ft(B.y/y)),I=B=>.12+c*Math.max(0,B.y/y)**2,z=e(),b=e()*Math.PI,E=Q(Math.cos(b),0,Math.sin(b)),P=Q(g/o,.7,k/o).normalize();v.blade(T,n*e.range(.45,1.3),E,{color:F,thin:I,flutter:.3,phase:z,normal:P,soft:.7,blur:w},m)}for(let x=0;x<h;x++){let C=e()*Math.PI*2,A=Math.sqrt(e())*o,g=a*e.range(.1,.2),k=Q(Math.cos(C)*A,a*e.range(.78,1.04)-g*.4,Math.sin(C)*A);Na(v,e,k,Q(e.gauss()*.12,1,e.gauss()*.12).normalize(),g,{color:Ze(_e(s,Lo,.6),e.range(.75,1)),thin:.5*c,flutter:.5,phase:e(),blur:Math.max(w,.15)},.2)}return v.build()}function ws(e,{strands:t,spread:o,width:n,H:a=1.8,fan:i=.2,tone:r=na,glow:l=.3,foot:s=.65,fade:c=.45}){let f=new zt(Po,a),d=_e(r,_e(Ut,mo,.75),.35),h=Ze(_e(d,Ut,.5),s),w=Q(0,.8,.6);for(let v=0;v<t;v++){let m=e()*Math.PI*2,x=Math.sqrt(e())*o,C=Math.cos(m)*x,A=Math.sin(m)*x,g=a*e.range(.5,1.1),k=e.gauss()*i,y=R=>Q(C+k*g*R,g*R,A),S=e.range(.88,1.12),p=R=>Ze(_e(h,d,Ft(R.y/a)),S),D=R=>.12+l*Ft(R.y/a)**2,T=e.gauss()*.35;f.blade([Q(C,-.35,A),y(.4),y(.8),y(1)],n*e.range(.6,1.4),Q(Math.cos(T),0,Math.sin(T)),{color:p,thin:D,flutter:.3,phase:e(),normal:w,blur:.3,fade:c},()=>1)}return f.build()}function Wa(e,{tufts:t,spread:o,H:n=1.8,from:a=.45,glow:i=.75,size:r=1}){let l=new zt(Po,n);for(let s=0;s<t;s++){let c=e()*Math.PI*2,f=Math.sqrt(e())*o,d=Q(Math.cos(c)*f,n*(a+(1.02-a)*Math.sqrt(e())),Math.sin(c)*f),h=e.range(.09,.2)*r,w=h*e.range(.22,.38),v=e()*Math.PI*2,m=e.range(.25,1.3),x=Q(Math.cos(v)*Math.sin(m),Math.cos(m),Math.sin(v)*Math.sin(m)),C=[0,.5,1].map(g=>d.clone().addScaledVector(x,h*g).add(Q(0,-h*.25*m*g*g,0))),A=Ze(_e(Lo,e()<.5?na:mo,e.range(.1,.8)),e.range(.5,1.3));l.strip(C,[w*.6,w,w*.45],{color:A,thin:.5*i,flutter:.5,phase:e(),blur:.3,fray:!0,refWidth:w})}return l.build()}function Bo(e,{blades:t,spread:o,H:n,halfWidth:a,segs:i=2,flex:r=.05,dry:l=.15,arch:s=.6,glow:c=.45,blur:f=0}){let d=new zt(r,n);for(let h=0;h<t;h++){let w=e()*Math.PI*2,v=Math.sqrt(e())*o,m=w+e.gauss()*.7,x=n*e.range(.45,1.05),C=x*s*e.range(.15,1.1),A=[];for(let y=0;y<=i;y++){let S=y/i;A.push(Q(Math.cos(w)*v+Math.cos(m)*C*S*S,x*(S*1.12-.12*S*S-C/x*.22*S*S)-(y===0?.06:0),Math.sin(w)*v+Math.sin(m)*C*S*S))}let g=e()<l?_e(Ga,Ba,e()*.7):_e(ki,Ba,e()*.7),k=Q(-Math.sin(m),e.range(-.3,.3),Math.cos(m)).applyAxisAngle(ms,e.gauss()*.6);d.blade(A,a*e.range(.7,1.25),k,{color:Ze(g,e.range(.75,1.2)),thin:c,flutter:.35,phase:e()*.35,soft:Fo,blur:f})}return d.build()}function Oa(e,{R:t,blades:o,bladeLength:n,halfWidth:a,H:i=.07,comb:r=.6,tall:l=.1,sides:s=6,flex:c=.09,tipGlow:f=1,floor:d=1,dry:h=0,blur:w=0,rim:v=0,green:m=1}){let x=new zt(c,i+n),C=[so[0]*.85,so[1]*.85*m,so[2]*.85],A=Ze(C,d),g=[e()*6.283,e()*6.283],k=y=>[t*(1+.16*Math.sin(2*y+g[0])+.1*Math.sin(3*y+g[1])),i];x.dome(Q(),s,1,k,()=>A,{low:-.5,thin:0,phase:0,open:-1,soft:v});for(let y=0;y<o;y++){let S=e()*Math.PI*2,p=Math.sqrt(e())*t,D=Q(Math.cos(S)*p,i*.5*(1-(p/t)**2),Math.sin(S)*p),T=e()<l,R=n*(T?e.range(1.2,1.9):e.range(.5,1.15)),M=e.gauss()*1.2,F=T?e.range(.1,.4):r*e.range(.5,1.3),I=[0,.5,1].map(E=>Q(D.x+Math.cos(M)*R*F*E,D.y+R*(E-.45*F*E*E),D.z+Math.sin(M)*R*F*E)),z=e()<h?Ze(_e(Ga,so,e.range(.4,.75)),.85):Ze(C,e.range(.7,1.3)*(T?1.06:1)),b=_e(z,gs,e.range(.2,.6)*f);x.blade(I,a*e.range(.7,1.3),Q(-Math.sin(M),e.range(-.3,.3),Math.cos(M)),{color:E=>_e(z,b,Ft((E.y-D.y)/(R*.8))**2),thin:T?.03:0,flutter:.35,phase:e()*.3,open:-1,soft:.6,blur:w})}return x.build()}function ys(e,{R:t,H:o,blades:n,bladeLength:a,halfWidth:i,sides:r=6,dry:l=.08,flex:s=.12}){let c=o+a*.7,f=new zt(s,c),d=v=>-(.3+.7*Ft(v.y/c)),h=[e()*6.283,e()*6.283],w=v=>[t*(1+.22*Math.sin(2*v+h[0])+.14*Math.sin(3*v+h[1])),o];f.dome(Q(),r,2,w,()=>Ze(so,e.range(.8,1.05)),{low:-.4,thin:0,phase:0,open:d,soft:.8});for(let v=0;v<n;v++){let m=e()*Math.PI*2,x=Math.sqrt(e()),C=Q(Math.cos(m)*x*t*.9,o*.7*(1-x*x),Math.sin(m)*x*t*.9),A=m+e.gauss()*.9,g=a*e.range(.4,1.25),k=.25+.75*x*e(),y=[0,.5,1].map(D=>Q(C.x+Math.cos(A)*g*k*D,C.y+g*(D-.5*k*D*D),C.z+Math.sin(A)*g*k*D)),S=Ze(e()<l?Ze(_e(Ga,so,e.range(.3,.7)),.8):_e(so,Ba,e()*.3),e.range(.6,1.3)),p=_e(S,gs,e.range(.2,.6));f.blade(y,i*e.range(.7,1.4),Q(-Math.sin(A),e.range(-.3,.3),Math.cos(A)),{color:D=>_e(S,p,Ft((D.y-C.y)/(g*.8))**2),thin:0,flutter:.6,phase:e()*.5,open:d,soft:.5})}return f.build()}var Ti={scrub:{core:Do,blade:[Do,_e(Do,no,.6)],dry:_e(no,It,.5)},murky:{core:_e(Do,It,.3),blade:[_e(Do,It,.25),_e(no,It,.45)],dry:_e(no,It,.6)},withered:{core:Ze(It,.55),blade:[_e(no,It,.6),It],dry:_a}},Ci=.35;function Go(e,{R:t,H:o,blades:n,sides:a,rings:i,halfWidth:r,segs:l,bladeLength:s,dry:c=.06,flex:f=.05,upright:d=0,tones:h="scrub",glow:w=.5}){let v=Ti[h],m=new zt(f,o+s*(.6+.4*d)),x=[e()*6.283,e()*6.283],C=g=>[t*(1+.16*Math.sin(2*g+x[0])+.1*Math.sin(3*g+x[1])),o];m.dome(Q(),a,i,C,g=>Ze(v.core,(.5+.3*Math.max(0,g.y/o))*e.range(.9,1.1)),{low:-.5,thin:0,phase:0});let A=.75*(1-.7*d);for(let g=0;g<n;g++){let k=e()*Math.PI*2,y=Math.asin(Math.pow(e(),.8)),S=Q(Math.cos(k)*Math.cos(y),Math.sin(y)+Ci,Math.sin(k)*Math.cos(y)).normalize(),p=Q(Math.cos(k)*Math.cos(y)*t*.9,Math.sin(y)*o*.8,Math.sin(k)*Math.cos(y)*t*.9),D=k+e.gauss()*.8,T=s*e.range(.45,1.2),R=e.range(.35,.95)+.5*d,M=[];for(let I=0;I<=l;I++){let z=I/l;M.push(Q(p.x+Math.cos(D)*T*A*z,p.y+T*(R*z-.55*(1-.7*d)*z*z),p.z+Math.sin(D)*T*A*z))}let F=e()<c?_e(v.dry,v.blade[1],e()*.6):_e(v.blade[0],v.blade[1],e());m.blade(M,r*e.range(.7,1.3),Q(-Math.sin(D),e.range(-.3,.3),Math.cos(D)),{color:Ze(F,e.range(.92,1.08)),thin:I=>.2+w*Math.max(0,I.y/m.height),flutter:.35,phase:e()*.3,normal:S,soft:Fo})}return m.build()}function xs(e,{H:t,R:o,body:n,stems:a,leaves:i,whips:r,leafSize:l=.12,detail:s=0,tree:c=!1,brown:f=0}){let d=new zt(.08,t),h=[],w=(b,E,P,B)=>h.push({p:b,d:E,size:P,young:B}),v=b=>{let E=Math.min(1,Math.hypot(b.x,b.z)/o),P=Math.min(1,Math.max(0,b.y/(t*n)));return Math.min(1,.6+.3*P*P+.1*E+(b.y>t*n?.35:0))},m=[];for(let b=0;b<7;b++)m.push([e()*6.283,e.range(.65,1.25),e.range(.7,1.2)]);let x=b=>{let E=0,P=0,B=0;for(let[N,L,_]of m){let G=Math.exp(5*(Math.cos(b-N)-1));E+=L*G,P+=_*G,B+=G}return[E/B,P/B]},C=[0,1,2,3].map(()=>e()*6.283),A=b=>.5+.28*Math.sin(b.x*4.4/o+C[0])*Math.sin(b.y*6/t+C[1])+.22*Math.sin(b.z*7/o+C[2]+b.y*1.9);function g(b,E,P,B,N,L,_=.13){let G=N===0?5:N===1?3:2,V=[b.clone()],U=E.clone(),j=b.clone();for(let te=0;te<G;te++)U.add(Q(e.gauss()*_,L*e.range(.4,1.2),e.gauss()*_)).normalize(),j.addScaledVector(U,P/G),V.push(j.clone());let se=V.map((te,ie)=>B*(1-.72*(ie/G))),J={color:Ze(Mi,e.range(.8,1.2)),thin:0,phase:.1,open:v};return N===0&&s===0?d.tube(V,se,J):d.strip(V,se,J),V}let k=(b,E)=>{let P=Math.min(.9999,E)*(b.length-1),B=Math.floor(P);return b[B].clone().lerp(b[B+1],P-B)},y=(b,E)=>{let P=Math.min(b.length-2,Math.floor(E*(b.length-1)));return b[P+1].clone().sub(b[P]).normalize()},S=(b,E,P,B,N)=>{for(let L=0;L<E;L++){let _=P+(1-P)*e(),G=y(b,_).multiplyScalar(.6).add(Q(e.gauss(),e.gauss()*.6,e.gauss()).normalize()).normalize();w(k(b,_),G,B*e.range(.65,1.3),N)}},p=[];if(c){let b=g(Q(0,-.2,0),Q(.05,1,.03),t*.8,.075,0,.1);for(let E=0;E<a;E++){let P=.22+.76*((E+e()*.6)/a),B=E*2.4+e.gauss()*.3,N=(.5+.55*Math.sin(Math.PI*Math.min(1,P*1.05)))*(1+.4*Math.cos(B-2.6));p.push(g(k(b,P),Q(Math.cos(B),.75,Math.sin(B)).normalize(),o*N*e.range(.85,1.2),.024,1,.13))}}else for(let b=0;b<a;b++){let E=b/a*6.283+e.gauss()*.4,P=e.range(.15,.85),[B,N]=x(E),L=Q(Math.cos(E)*Math.sin(P),Math.cos(P),Math.sin(E)*Math.sin(P)),_=Math.min(t*n*N/Math.max(.35,Math.cos(P)),o*B/Math.max(.2,Math.sin(P)))*e.range(.85,1.05);p.push(g(Q(Math.cos(E)*.2,-.2,Math.sin(E)*.2),L,_,e.range(.018,.034),0,.05))}let D=[];for(let b of p){let E=c?5:s===0?6:3;for(let P=0;P<E;P++){let B=.3+.7*((P+e())/E),N=e()*6.283,L=y(b,B).add(Q(Math.cos(N),.35,Math.sin(N)).multiplyScalar(.8)).normalize(),_=g(k(b,B),L,(c?o*.42:o*.36)*e.range(.6,1.2),.009,1,.12);D.push(_)}}let T=[];for(let b=0;b<r;b++){let E=e()*6.283,[P,B]=x(E),N=Math.sqrt(e()),L=Q(Math.cos(E)*N*o*P*.9,t*n*B*Math.sqrt(1-.8*N*N)*.8,Math.sin(E)*N*o*P*.9),_=(t-L.y)*(1-.45*N*N)*(.35+.65*B)*(.15+.85*Math.pow(e(),1.5)),G=.15+.45*N,V=g(L,Q(Math.cos(E)*G+e.gauss()*.22,1,Math.sin(E)*G+e.gauss()*.22).normalize(),Math.max(.3,_),.007,1,.05,.3);T.push(V);let U=e.int(1,3);for(let j=0;j<U;j++){let se=g(k(V,e.range(.2,.8)),Q(e.gauss()*.8,.8,e.gauss()*.8).normalize(),_*e.range(.22,.5),.004,2,.12,.3);T.push(se),e()<.5&&T.push(g(k(se,e.range(.3,.8)),Q(e.gauss()*.8,.7,e.gauss()*.8).normalize(),_*e.range(.1,.25),.003,2,.12,.3))}}let R=Math.round(i*(c?0:s===0?.5:.2)),M=Math.round(i*(c?.4:.1));for(let b=0;b<M/5;b++)S(e.pick(D),5,c?.4:.25,l,!1);if(T.length)for(let b=0;b<R;b++){let E=k(e.pick(T),Math.min(.99,.2+.8*Math.sqrt(e())));w(E.add(Q(e.gauss()*.07,e.gauss()*.06,e.gauss()*.07)),Q(e.gauss(),.4+e.gauss()*.7,e.gauss()).normalize(),l*e.range(.8,1.7),!0)}if(c)for(let b=0;b<i*.6;b++){let E=Q(e.gauss(),e.gauss(),e.gauss()).normalize().multiplyScalar(.55+.45*Math.sqrt(e()));w(Q(E.x*o*.95,t*.64+E.y*t*.34,E.z*o*.95),Q(e.gauss(),e.gauss(),e.gauss()).normalize(),l*e.range(.6,1.3),!0)}let F=c?Q(0,t*.52,0):Q(0,.1,0),I=i-h.length;for(let b=0;b<I&&!c;b++){let E=e()*6.283,[P,B]=x(E),N=Math.asin(Math.pow(e(),.8)),L=.78+.3*e()+.05*e.gauss(),_=t*n*B,G=Q(F.x+Math.cos(E)*Math.cos(N)*o*P*L,F.y+Math.sin(N)*_*L,F.z+Math.sin(E)*Math.cos(N)*o*P*L);w(G,Q(Math.cos(E)+e.gauss()*.7,.3+e.gauss()*.6,Math.sin(E)+e.gauss()*.7).normalize(),l*e.range(.9,1.6),!1)}if(!c){let b=E=>{let[P,B]=x(E),N=s===0?e.range(.76,.9):e.range(.62,.72);return[o*P*N,t*n*B*N]};d.dome(F,s===0?14:10,s===0?5:3,b,()=>Ze(_e(ps,no,f*.6),e.range(.85,1.05)),{low:-.15,thin:0,phase:.1,open:E=>v(E)*.85})}let z=d.index.length;for(let b=h.length-1;b>0;b--){let E=Math.floor(e()*(b+1));[h[b],h[E]]=[h[E],h[b]]}for(let b of h){let E=v(b.p),B=Q((b.p.x-F.x)/o,(b.p.y-F.y)/(t*n*(c?.4:1)),(b.p.z-F.z)/o).normalize().add(Q(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(c?.4:.2)).normalize(),N=A(b.p);d.leaf(b.p,b.d,Q(e.gauss(),e.gauss(),e.gauss()),b.size,b.size*e.range(.26,.42),{normal:B,color:Ze(_e(ps,no,c?.3+.3*N:Math.min(1,f+N*N*.22)),e.range(.93,1.07)*(.9+.2*N)),thin:c?.6:.04+.22*Math.min(1,Math.max(0,(b.p.y/t-n)*4)),flutter:.6,phase:e()*.5,open:E})}return{geometry:d.build(),branchIndexCount:z}}var qa=e=>`
  float kdSoft = max(abs(${e}.z), 0.001);
  float kdReach = 1.0;
  if (${e}.z < 0.0) {
    float barbs = ${e}.y * 14.0;
    float barb = fract(sin(floor(barbs) * 91.7 + floor(${e}.x + 1.0) * 37.3) * 43758.5453);
    kdReach -= 0.55 * min(1.0, kdSoft * 2.0) * mix(0.5, barb, clamp(1.0 - fwidth(barbs), 0.0, 1.0));
  }
  float kdCover = clamp((kdReach - abs(${e}.x)) / kdSoft, 0.0, 1.0) * clamp((1.0 - ${e}.y) / (kdSoft * 0.3), 0.0, 1.0);`;function bs(e){let{THREE:t}=e,o={uVegPixel:{value:.001},uVegHeight:{value:1},uVegBend:{value:1},uVegVariation:{value:1},uVegThrough:{value:1},uVegClump:{value:0}},n={tClumpA:{value:null},tClumpB:{value:null},uClumpLook:{value:new t.Vector3(-1.2,.15,.12)}},a=r(!1),i=r(!0);return{material:a,sprite:i,uniforms:o,clumpUniforms:n};function r(l){let s=new t.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.78,metalness:0,side:t.DoubleSide,alphaToCoverage:!0});return s.name=l?"plant clumps":"plants",l&&(s.defines={...s.defines,KD_SPRITE:1}),s.onBeforeCompile=c=>{e.addSharedUniforms(c),Object.assign(c.uniforms,o),l&&Object.assign(c.uniforms,n);let f=(w,v,m)=>{if(!w.includes(v))throw new Error(`plant material: shader part not found: ${v}`);return w.replace(v,m)},d=c.vertexShader;d=f(d,"#include <common>",`#include <common>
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
}`),d=f(d,"#include <color_vertex>",`#include <color_vertex>
#ifdef KD_SPRITE
  // The picture's colors come in the fragment shader: what the tone multiplies them by, and what it adds.
  vToneAdd = kdTone(vec3(0.0));
  vColor.rgb = kdTone(vec3(1.0)) - vToneAdd;
#else
  vColor.rgb = max(vec3(0.004), kdTone(vColor.rgb));
#endif`),d=f(d,"#include <begin_vertex>",`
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
`),d=f(d,"#include <project_vertex>",`vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // How far the wind moved this point across the screen since the frame before (core/temporal.js).
  vMove = 0.0;
  if (uGather > 0.5) {
    vec3 kdWas = kdWindBendThen(kdRoot, kdH, KD_FLEX * uVegBend * mix(0.8, 1.25, iPlant.x), kdPhase, kdGust, uMoved.x);
    vMove = dot(vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), kdFar - kdWas) * projectionMatrix[0][0] / gl_Position.w * 0.5 * uMoved.y;
  }`),d=f(d,"#include <worldpos_vertex>","vec4 worldPosition = vec4(transformed, 1.0);"),c.vertexShader=d;let h=c.fragmentShader;h=f(h,"#include <common>",`#include <common>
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
}`),h=f(h,"#include <normal_fragment_begin>",`
  // Soft edges: the part fades out toward its two sides and, where it has one, toward its tip. A plume's
  // edge is also cut into barbs, which merge into an even fuzz once they are smaller than a pixel.
${qa("vSoft")}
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
  vec3 nonPerturbedNormal = normal;`),h=f(h,"#include <aomap_fragment>",`
  // Clamped: at the rim of a sliver-thin blade the graphics card can extend these past their true range.
#ifdef KD_SPRITE
  float kdOpen = clamp(kdClumpB.r / max(kdClumpB.a, 0.004), 0.0, 1.0);
#else
  float kdOpen = clamp(vOpen, 0.0, 1.0);
#endif
  reflectedLight.indirectDiffuse *= kdOpen;
  // Dry stalks and grass at dusk have next to no sheen; more would paint the bright horizon on every blade.
  reflectedLight.indirectSpecular *= kdOpen * kdOpen * 0.2;`),h=f(h,"#include <opaque_fragment>",`
#ifdef KD_SPRITE
  outgoingLight += clamp(vThrough * (kdClumpB.g / max(kdClumpB.a, 0.004)) * kdOpen * kdOpen, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#else
  outgoingLight += clamp(vThrough, 0.0, 2.0) * diffuseColor.rgb * vec3(1.15, 1.0, 0.62);
#endif
#include <opaque_fragment>
  if (uGather > 0.5) gl_FragColor.a = 1.0 + clamp(vMove / 16.0, -0.45, 0.45);`),c.fragmentShader=h},s.customProgramCacheKey=()=>l?"kd-plant-clumps-3":"kd-plants-5",s}}var Rt=128;function Ua(e,t,o,n=0){let a=t.attributes.position,i=t.attributes.aSide,r=t.index.array,l=a.count,s=new Int32Array(l);for(let m=0;m<l;m++)s[m]=m;let c=m=>{for(;s[m]!==m;)s[m]=s[s[m]],m=s[m];return m};for(let m=0;m<r.length;m+=3){let x=c(r[m]);s[c(r[m+1])]=x,s[c(r[m+2])]=x}let f=new Float32Array(i.array),d=new Float32Array(a.array),h=new Uint8Array(l);for(let m=0;m<l;m++)Math.abs(f[m*3])+Math.abs(f[m*3+1])+Math.abs(f[m*3+2])>1e-9&&(h[c(m)]=1);let w=new Uint8Array(l);for(let m=n;m<r.length;m++)w[r[m]]=1;for(let m=0;m<l;m++)if(w[m])if(h[c(m)])for(let x=0;x<3;x++)d[m*3+x]+=(o-1)*f[m*3+x],f[m*3+x]*=o;else n||(d[m*3]*=o,d[m*3+2]*=o);let v=bo(e,t);return v.setAttribute("position",new e.BufferAttribute(d,3)),v.setAttribute("aSide",new e.BufferAttribute(f,3)),v.computeBoundingSphere(),v.computeBoundingBox(),v}function ks(e,t,o,n,a,i){let r=[],l=[Array.from(e)];for(;l.length;){let s=l.pop(),c=1/0,f=-1/0,d=1/0,h=-1/0;for(let x of s)c=Math.min(c,t[x]),f=Math.max(f,t[x]),d=Math.min(d,o[x]),h=Math.max(h,o[x]);let w=(d+h)/2,v=(f-c)/a(w),m=(h-d)/i(w);if(s.length>1&&(s.length>1.5*n(w)||v>1||m>1)){let x=v>=m?t:o;s.sort((A,g)=>x[A]-x[g]||A-g);let C=s.length>>1;l.push(s.slice(0,C),s.slice(C))}else r.push(s)}return r}function Ms(e,t,o,n){let{xs:a,ys:i,zs:r,sizes:l}=t,s=o.length,c=0,f=0,d=0,h=0,w=0;for(let P of o)c+=a[P]/s,f+=r[P]/s,d+=i[P]/s,h+=l[P*2]/s,w+=l[P*2+1]/s;let v=Math.hypot(c-e.x,f-e.z)||1,m=(c-e.x)/v,x=(f-e.z)/v,C=-x,A=m,g=1/0,k=-1/0,y=1/0,S=-1/0,p=0,D=0,T=0,R=0;for(let P of o){let B=(a[P]-c)*C+(r[P]-f)*A,N=(a[P]-e.x)*m+(r[P]-e.z)*x;g=Math.min(g,B),k=Math.max(k,B),y=Math.min(y,N),S=Math.max(S,N),p+=B*B,D+=B*(i[P]-d),T+=(N-v)*(N-v),R+=(N-v)*(i[P]-d)}let M=(P,B)=>Math.max(-B,Math.min(B,P)),F=M(D/(p+.3*s),.4),I=M(R/(T+.3*s),.4),z=d-I*(v-y),b=Math.atan2(e.y-z,y),E=(n.max.y-Math.min(0,n.min.y))*w;return{n:s,x:e.x+m*y,y:z,z:e.z+x*y,fx:m,fz:x,ax:C,az:A,front:y,spread:k-g,deep:S-y,sx:h,sy:w,pitch:b,lieAcross:F,rise:E+(S-y)*Math.max(0,Math.sin(b)+I)}}function Ss(e,t){let{THREE:o,renderer:n,groundHeight:a}=e,i=new o.Scene,r=new o.OrthographicCamera(-1,1,1,-1,.1,100),l={uBakeMode:{value:0},uBakeToCam:{value:new o.Vector3(0,0,1)},uBakeWidth:{value:.05},uBakeTone:{value:0},uBakeLie:{value:new o.Vector3}},s=new o.ShaderMaterial({uniforms:l,side:o.DoubleSide,vertexColors:!0,vertexShader:`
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
${qa("vSoft")}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`}),c=null,f=null,d=0,h=new o.Matrix4,w=new o.Color;function v(x){if(c&&x<=d)return!1;for(let A of[c,f])A&&A.dispose();d=Math.max(8,Math.ceil(x/8)*8);let C={depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter};c=new o.WebGLArrayRenderTarget(Rt,Rt,d,{...C,type:o.HalfFloatType}),f=new o.WebGLArrayRenderTarget(Rt,Rt,d,{...C,type:o.UnsignedByteType});for(let A of[c,f])A.texture.wrapS=o.RepeatWrapping,A.texture.wrapT=o.ClampToEdgeWrapping;return t.tClumpA.value=c.texture,t.tClumpB.value=f.texture,!0}function m(x,C,A,g,k,y,S,p){c.texture.generateMipmaps=f.texture.generateMipmaps=p;let{xs:D,ys:T,zs:R,matrices:M,data:F}=A,I=g.length,z=bo(o,C);z.setDrawRange(0,Math.min(C.index.count,S));let b=new o.InstancedMesh(z,s,I),E=new Float32Array(I*4),P=new Float32Array(I*3),B=0,N=k.pitch,L=[k.fx*Math.cos(N),-Math.sin(N),k.fz*Math.cos(N)],_=[k.fx*Math.sin(N),Math.cos(N),k.fz*Math.sin(N)],G=C.attributes.position.array,V=y*k.front,U=0,j=1/0,se=-1/0,J=0;g.forEach((ve,ze)=>{h.fromArray(M,ve*16),h.elements[12]=D[ve]-k.x,h.elements[13]=T[ve]-k.y,h.elements[14]=R[ve]-k.z,b.setMatrixAt(ze,h),E.set(F.subarray(ve*4,ve*4+4),ze*4),B+=F[ve*4+1]/I;let ye=a(D[ve],R[ve]),He=(a(D[ve]+.4,R[ve])-a(D[ve]-.4,R[ve]))/.8,Be=(a(D[ve],R[ve]+.4)-a(D[ve],R[ve]-.4))/.8;P.set([ye-k.y-He*(D[ve]-k.x)-Be*(R[ve]-k.z),He,Be],ze*3);let We=h.elements;for(let Le=0;Le<G.length;Le+=3){let he=We[0]*G[Le]+We[4]*G[Le+1]+We[8]*G[Le+2]+We[12],we=We[2]*G[Le]+We[6]*G[Le+1]+We[10]*G[Le+2]+We[14],O=he*k.ax+we*k.az,X=We[1]*G[Le]+We[5]*G[Le+1]+We[9]*G[Le+2]+We[13]-k.lieAcross*O,Ee=he*_[0]+X*_[1]+we*_[2];U=Math.max(U,Math.abs(O)),j=Math.min(j,Ee),se=Math.max(se,Ee),J=Math.max(J,Math.hypot(he,X,we))}}),U+=V+.02,j-=V*.5+.01,se+=V+.02,z.setAttribute("iPlant",new o.InstancedBufferAttribute(E,4)),z.setAttribute("iGround",new o.InstancedBufferAttribute(P,3)),b.frustumCulled=!1,i.add(b);let te=J+10;r.left=-U,r.right=U,r.bottom=j,r.top=se,r.near=.01,r.far=2*te,r.position.set(-L[0]*te,-L[1]*te,-L[2]*te),r.up.set(0,1,0),r.lookAt(0,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.uBakeToCam.value.set(-L[0],-L[1],-L[2]),l.uBakeWidth.value=V,l.uBakeTone.value=B,l.uBakeLie.value.set(k.ax,k.az,k.lieAcross);let ie=n.getRenderTarget(),Se=n.getClearAlpha();n.getClearColor(w),n.setClearColor(0,0);for(let ve of[0,1])l.uBakeMode.value=ve,n.setRenderTarget(ve?f:c,x),n.clear(),n.render(i,r);n.setRenderTarget(ie),n.setClearColor(w,Se),i.remove(b);for(let ve of Object.keys(z.attributes))ve!=="iPlant"&&ve!=="iGround"&&z.deleteAttribute(ve);z.setIndex(null),z.dispose(),b.dispose();let Ne=Math.cos(N);return{w:2*U,h:(se-j)/Ne,y0:j/Ne}}return{reserve:v,bake:m,read(x){let C=new Uint8Array(Rt*Rt*4),A=n.getRenderTarget();n.setRenderTarget(f,x),n.readRenderTargetPixels(f,0,0,Rt,Rt,C);let g=new Uint16Array(Rt*Rt*4);return n.setRenderTarget(c,x),n.readRenderTargetPixels(c,0,0,Rt,Rt,g),n.setRenderTarget(A),{aux:C,color:g}},get layers(){return d},dispose(){for(let x of[c,f])x&&x.dispose();c=f=null,d=0,s.dispose()}}}function Ts(e){let o=[],n=[],a=[],i=[],r=[],l=[],s=[],c=[];for(let h=0;h<3;h++){let w=h/2;for(let v of[-1,1])o.push(v*.5,w,0),n.push(0,0,1),a.push(1,1,1),i.push(v*.5,0,0),r.push(w,0,0,0),l.push(0,-.5,1),s.push(v,0,0);if(h){let v=(h-1)*2;c.push(v,v+1,v+2,v+2,v+1,v+3)}}let f=new e.BufferGeometry,d=(h,w,v)=>f.setAttribute(h,new e.Float32BufferAttribute(w,v));return d("position",o,3),d("normal",n,3),d("color",a,3),d("aSide",i,3),d("aBend",r,4),d("aMisc",l,3),d("aSoft",s,3),f.setIndex(c),f.computeBoundingSphere(),f.computeBoundingBox(),f}var Tt=Math.PI/180,bt=1.8,zi=4.5,Ri=3e3;async function Ei(e){let{THREE:t,scene:o,CONFIG:n,params:a}=e,{LAYOUT:i,MILLS:r,CAMERA:l}=n,{noise2:s,millLandDistance:c,shoreWobble:f,pathMask:d}=e.ground,h=e.groundHeight,{material:w,sprite:v,uniforms:m,clumpUniforms:x}=bs(e);e.applyHaze(w),e.applyHaze(v);let C=new t.Group;C.name="vegetation";let A=[],g=[],k={leftMass:0,bedPlumes:0},y=(u,H,W)=>{let oe=Math.min(1,Math.max(0,(W-u)/(H-u)));return oe*oe*(3-2*oe)},S=(u,H)=>Math.atan2(-u,-H)/Tt,p=(u,H,W=7)=>r.every(oe=>Math.hypot(u-oe.x,H-oe.z)>W),D=new t.Matrix4,T=new t.Quaternion,R=new t.Quaternion,M=new t.Euler,F=new t.Vector3,I=new t.Vector3,z=[];function b(u,H,W,{density:oe,layer:me=e.LAYERS.BOTH,rnd:$,keepOrder:le=!1,over:de=bt,leaves:fe=null,share:De=null}){if(!W.length)return;if(!le)for(let ee=W.length-1;ee>0;ee--){let re=Math.floor($()*(ee+1));[W[ee],W[re]]=[W[re],W[ee]]}let Fe=new Float32Array(W.length*16),ae=new Float32Array(W.length*4),pe=new Float32Array(W.length),K=new Float32Array(W.length),Y=new Float32Array(W.length),xe=new Float32Array(W.length*2);W.forEach((ee,re)=>{M.set(ee.tz||0,0,-(ee.tx||0)),T.setFromEuler(M),R.setFromAxisAngle(t.Object3D.DEFAULT_UP,ee.yaw),T.multiply(R),D.compose(F.set(ee.x,ee.y??h(ee.x,ee.z),ee.z),T,I.set(ee.s,ee.s*(ee.sy||1),ee.s)),D.toArray(Fe,re*16),pe[re]=F.x,K[re]=F.y,Y[re]=F.z,xe[re*2]=I.x,xe[re*2+1]=I.y,ae[re*4]=$(),ae[re*4+1]=ee.c??$.range(-1,1),ae[re*4+2]=ee.g??$.range(-.4,.4),ae[re*4+3]=ee.open??1}),H.boundingSphere||H.computeBoundingSphere(),H.boundingBox||H.computeBoundingBox(),z.push({name:u,geometry:H,inst:{n:W.length,matrices:Fe,data:ae,xs:pe,ys:K,zs:Y,sizes:xe},density:oe,layer:me,over:de,leaves:fe,share:De,id:z.length})}let E=new Set(["iPlant","iClump","iLie"]),P=[];function B(u,H,W,oe,me,$,le,de=null){let{matrices:fe,data:De,xs:Fe,ys:ae,zs:pe,sizes:K}=oe,Y=H.boundingSphere,xe=H.index.count/3/le.over,ee=(Pe,ge,be)=>(Math.hypot(Y.center.x,Y.center.z)+Y.radius)*Math.max(K[Pe*2],K[Pe*2+1]*.35*ge)*(1+be)+.3,re=(Pe,ge)=>{let be=me[Pe],[qe,Ve]=Ko(e.eye,Fe[be],pe[be]),ct=ee(be,1,.3),nt=ct<Ve?Math.asin(ct/Ve):Math.PI;ge[0]=qe-nt,ge[1]=qe+nt,ge[2]=Ve-ct},Ge=Pe=>{let ge=bo(t,H),be=new t.InstancedMesh(ge,W,Pe.length),qe=new Float32Array(Pe.length*4);Pe.forEach((Ve,ct)=>{be.setMatrixAt(ct,D.fromArray(fe,Ve*16)),qe.set(De.subarray(Ve*4,Ve*4+4),ct*4)}),ge.setAttribute("iPlant",new t.InstancedBufferAttribute(qe,4));for(let[Ve,ct,nt]of de||[]){let ut=new Float32Array(Pe.length*nt);Pe.forEach((Z,ne)=>ut.set(ct.subarray(Z*nt,Z*nt+nt),ne*nt)),ge.setAttribute(Ve,new t.InstancedBufferAttribute(ut,nt))}return be.name=u,be.layers.set($),be.computeBoundingSphere(),be.userData.ranks=Pe,C.add(be),P.push(be),be},Re=(Pe,ge)=>{Pe.bound=(be,qe,Ve)=>{let ct=1/0,nt=-1/0;for(let ut of ge){let Z=(Y.center.y+Y.radius)*K[ut*2+1]*be;ct=Math.min(ct,ae[ut]-Y.radius*K[ut*2+1]),nt=Math.max(nt,Math.max(ae[ut],0)*Ve+Z*(1+qe))}Pe.block=wa(e.eye,ut=>{for(let Z of ge)ut(Fe[Z],pe[Z],ee(Z,be,qe))},ct-.3,nt+.3)},g.push(Pe)},Te=va(me.length,re,xe,Ri).map(Pe=>Pe.map(ge=>me[ge])),Ke=Te.map(Ge);if(Te.length===1)Re(e.culler.add(Ke[0],null),Te[0]);else{let Pe=Ge(me);e.culler.addSet(Pe,Ke.map(ge=>({mesh:ge,block:null}))).forEach((ge,be)=>Re(ge,Te[be])),Ke.unshift(Pe)}return A.push({...le,name:u,meshes:Ke}),Ke}let N=(u,H,W)=>{let oe=Array.from({length:H},()=>[]);for(let me of u)oe[Math.floor(W()*H)].push(me);return oe};function L(u,H,W=.1,oe=.05){return u.tx=(s(u.x*.55+3,u.z*.55+40)-.5)*2*W+H.gauss()*oe,u.tz=(s(u.x*.55+71,u.z*.55+9)-.5)*2*W+H.gauss()*oe,u}let _=(u,H)=>i.dike.xWater+f(u,H)*.35;function G(u,H){let W=_(u,H)-u,oe=s(u*.33+12,H*.21+5),me=s(u*.9+60,H*.75+33),$=(y(.4,.7,s(u*.3+31,H*.5+77))*2.1+.35*me+.9*s(u*1.7+19,H*.9+4)-.3)*y(-24,-42,H)-.3*y(-34,-20,H),le=y(-12,-17,H),de=-.35-$+le*((s(H*.35+5,3.3)-.5)*.9+(s(H*1.1+1,7.7)-.5)*.5-1.2*y(.55,.8,s(H*.23+3,9.5))),fe=1.25+(oe-.5)*1+(me-.5)*.6,De=.3+.7*y(.2,.45,me),Fe=1-y(de-.2,de+.5,W),ae=y(de-.35,de+.2,W)*(1-.8*y(fe*.4,fe+.5,W))*(1-y(fe+.6,fe+1.8,W))*De*(1-.75*Fe*y(.4,.62,s(u*1.2+13,H*1.1+8))),pe=Math.hypot(u-l.position[0],H-l.position[2]),K=W-fe,Y=2.2+6.8*(1-y(18,26,pe)),xe=.6+.6*s(u*.17+40,H*.13+8)+.4*(oe-.5),ee=1+(1-y(13,21,pe))*Math.exp(-Math.max(0,K)/1.5),re=25*Math.exp(-Math.max(0,K)/1.9)*ee*y(0,.8,K)*(1-y(Y-1.2,Y,K))*xe*(1-y(30,37,S(u,H)))*(.85+.15*y(34,27,S(u,H))),Ge=le*(1-y(de-1.3,de-.1,W)**2)*y(de-1.5,de-1.2,W)*y(.35,.7,s(u*.8+3,H*.45+91));return{d:W,D:pe,out:K,dense:ae,loose:re,stray:Ge,over:Fe,land:de}}let V=(u,H)=>(1.3+.4*s(u*.4+7,H*.3+21)+.3*s(u*1.5+41,H*1.2+2)**2)*(.88+.24*s(u*2.1+3,H*.9+57))*(.74+.32*s(H*.3+3,5.5)+.2*s(H*.08+11,2.5))*(1-.5*y(-50,-120,H));function U(){let u=e.rng("reed-belt"),H=[{name:"near",z0:-34,z1:-10.5,dense:9.5,loose:1},{name:"mid",z0:-95,z1:-34,dense:8,loose:.6},{name:"far",z0:-460,z1:-95,dense:1.4,loose:.1},{name:"side",z0:-10.5,z1:26,dense:2.4,loose:.7}],W={};for(let K of H){let Y=[],xe=[],ee=[],Re=(K.z1-K.z0)*11.8,Te=Math.max(K.dense,K.loose*30),Ke=Math.round(Re*Te*bt);for(let Pe=0;Pe<Ke;Pe++){let ge=u.range(-13,-1.2),be=u.range(K.z0,K.z1),qe=u()*Te,Ve=G(ge,be),ct=.85*Math.max(0,-h(ge,be)),nt=1-.16*y(-22,-12,be);if(qe<K.dense*Ve.dense){let ut=(Math.min(2,nt*V(ge,be))*(1-.3*y(.2,1.2,-Ve.d)-.15*y(-.3,1.2,Ve.out))+ct)/2.1,Z=s(ge*1.3+90,be*.9+14),ne=u()<.1?u.range(1.08,1.2):1,Me=(2.05+ct+1.5*y(12,18,Ve.D))/2.4,ue=L({x:ge,z:be,s:Math.min(Me,ut*u.range(.8,1.1)*ne),yaw:u()*6.283,thin:Ve.out>-.45,open:.5+.2*y(-.6,.6,Ve.out),c:u.gauss()*.25+(Z-.5)*.9+1.2,g:u.range(.1,.6)},u,.1,.06);ue.tx+=Ve.over*u.range(.05,.4),Y.push(ue)}else if(qe<K.dense*Ve.dense+K.loose*Ve.loose/zi){let ut=Math.min(2.2,2.6-.052*Ve.D)+.5*(1-y(.8,2.5,Ve.out))*y(18,26,Ve.D);if(ut<.9)continue;let Z=u()<.25?u.int(1,2):u.int(3,8),ne=u.range(.15,.6),Me=1-.6*u()**1.3;for(let ue=0;ue<Z;ue++){let Ce=u()*6.283,et=ne*Math.sqrt(u()),ht=ut*Math.max(.33,Math.min(1.08,Me*u.range(.6,1.12)))+ct,Mt=L({x:ge+Math.cos(Ce)*et,z:be+Math.sin(Ce)*et,s:ht/1.9,yaw:u()*6.283,open:.6,c:u.gauss()*.3-.6,g:u.range(.4,.9)},u,.04,.07);u()<.2&&(Mt.tx+=u.range(.2,.35)*(u()<.5?-1:1),Mt.tz+=u.range(-.15,.15)),xe.push(Mt)}}else qe<K.dense*.4*Ve.stray&&ee.push(L({x:ge,z:be,s:u.range(.5,.9),yaw:u()*6.283,open:.6,c:u.gauss()*.3-.5,g:u.range(0,.5)},u,.1,.1))}W[K.name]={tufts:Y,loose:xe,strays:ee}}let oe=K=>Va(u,K),me={density:"reed",rnd:u},$={...me,layer:e.LAYERS.MAIN_ONLY},le={uneven:.5,glow:.75,leafy:.4,radius:[.003,.0055],plumeChance:.5,blur:.3},de={...$,share:()=>1-.25*Math.min(1,k.bedPlumes)},fe=W.near.tufts.filter(K=>!K.thin),De=W.near.tufts.filter(K=>K.thin);[{reeds:9,spread:.3,vary:.16,fan:.06},{reeds:10,spread:.4,vary:.2,fan:.09,leafy:.7},{reeds:9,spread:.34,vary:.22,fan:.12,plumeChance:.6}].forEach((K,Y,xe)=>b(`reed bed near ${Y}`,_o(u,{...le,fill:7,...K}),fe.filter((ee,re)=>re%xe.length===Y),de)),[{reeds:5,spread:.3,vary:.2,fan:.07},{reeds:6,spread:.42,vary:.26,fan:.1,plumeChance:.6},{reeds:4,spread:.25,vary:.22,fan:.13,leafy:.7}].forEach((K,Y,xe)=>b(`reed bed edge ${Y}`,_o(u,{...le,fill:3,...K}),De.filter((ee,re)=>re%xe.length===Y),$)),b("reed bed near mirror",oe({stems:2,spread:.3,detail:2,plumeChance:.5,plumeSize:.8,glow:.4}),W.near.tufts.map(K=>({...K})),{...me,layer:e.LAYERS.REFLECTION_ONLY});let Fe={stems:1,spread:0,detail:1,radius:[.005,.009],brokenChance:0,leafy:.25,vary:.04,glow:.6,plumeSize:.9,plumeChance:1,tone:Ia,blur:.5,upright:!0},ae=[{},{leafy:1,droop:.3},{plumeSize:1.2,droop:.6},{plumeSize:1.4,droop:.15},{plumeChance:0,leafy:1.2},{plumeSize:.75,droop:.8},{plumeSize:.6},{plumeChance:0},{plumeSize:1.7,droop:.45,detail:0,leafy:.12}];N(W.near.loose.concat(W.side.loose),ae.length,u).forEach((K,Y)=>b(`reed stalk ${Y}`,oe({...Fe,...ae[Y]}),K,me)),b("reed stray",oe({...Fe,tone:null,glow:.3,upright:!1,blur:.25,stems:2,spread:.15,plumeChance:.7,vary:.3,leafy:1}),W.near.strays.concat(W.mid.strays,W.far.strays),$);let pe=K=>K.z<-60;N(W.mid.tufts.filter(K=>!pe(K)),2,u).forEach((K,Y)=>b(`reed bed mid ${Y}`,_o(u,{reeds:6,spread:.4,vary:.2+.06*Y,fan:.08+.05*Y,leafy:.3,plumeChance:.5,glow:.4,uneven:.5,radius:[.005,.009]}),K,me)),b("reed loose mid",oe({...Fe,upright:!1,blur:.2,plumeChance:.8,stems:2,spread:.3,vary:.2,radius:[.006,.011]}),W.mid.loose,me),b("reed mass far",vo(u,{strands:6,spread:.7,width:.07,segs:2,fan:.2,glow:.35,uneven:.5}),W.far.tufts.concat(W.far.loose,W.mid.tufts.filter(pe)),me),b("reed tuft side",oe({stems:4,spread:.35,detail:2,plumeSize:.9,glow:.4}),W.side.tufts,me),j(W.near.tufts,W.mid.tufts.filter(K=>!pe(K)))}function j(u,H){let W=e.rng("reed-bed-plumes"),oe=()=>k.bedPlumes,me=(ae,pe)=>W.gauss()*.2+(s(ae*1.3+90,pe*.9+14)-.5)*.9,$=ae=>({x:ae.x+W.gauss()*.12,z:ae.z+W.gauss()*.12,s:ae.s*(.78+.24*s(ae.z*.8+31,6.6)),yaw:W()*6.283,tx:ae.tx,tz:ae.tz,c:me(ae.x,ae.z)+1.05,g:W.range(.1,.6),open:ae.open}),le=ae=>G(ae.x,ae.z).over<.4,de={density:"reed",rnd:W,layer:e.LAYERS.MAIN_ONLY,over:1.2,share:oe};N(u.filter(le).map($),2,W).forEach((ae,pe)=>b(`reed bed plumes ${pe}`,Wa(W,{tufts:20,spread:.4,size:1.2,from:.25}),ae,de)),b("reed bed plumes mid",Wa(W,{tufts:9,spread:.45,size:1.4,from:.3}),H.filter(le).map($),de);let fe=[],De=[],Fe=Math.round(2520*1.5);for(let ae=0;ae<Fe;ae++){let pe=W.range(-70,-11),K=_(i.dike.xWater,pe)+W.range(-.9,2.1),Y=h(K,pe);if(Y<-.1)continue;let xe=G(K,pe),ee=xe.land-xe.d;ee>.5&&ee<1.7&&W()<.25*y(.62,.75,s(K*1.1+51,pe*.7+17))?fe.push(L({x:K,z:pe,y:Y,s:W.range(.35,.6),yaw:W()*6.283,c:me(K,pe)+.8,g:W.range(.1,.6),open:.6},W,.12,.1)):ee>-.9&&ee<.4&&W()<y(.45,.6,s(pe*.45+29,3.1))*(.4+.6*y(.3,.6,s(K*1.4+7,pe*1.2+29)))&&De.push({x:K,z:pe,y:Y,s:W.range(1.5,2.9),sy:W.range(.8,1.15),yaw:W()*6.283,c:W.gauss()*.3-1,g:W.range(0,.5),open:.4})}b("reed clumps in grass",_o(W,{reeds:6,spread:.3,vary:.25,fan:.12,uneven:.5,glow:.75,leafy:.6,radius:[.003,.0055],plumeChance:.6,fill:2,blur:.3}),fe,de),b("grass among reeds",Bo(W,{blades:14,spread:.18,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.2,arch:.5,glow:.1,blur:.3}),De,{...de,density:"grass"})}function se(){let u=e.rng("mill-land"),H=l.position,W=i.millShore.map(Z=>[...Z]);W[0]=[-11.5,-760],W[W.length-1]=[-150,-6];let oe=[],me=[],$=[],le=[],de=[],fe=[],De=[],Fe=[],ae=(Z,ne)=>{let Me=S(Z,ne);return y(43,48,Me)*(1-y(61,64,Me))},pe=(Z,ne)=>{let Me=S(Z,ne);return y(53,55.5,Me)*(1-y(60,61.5,Me))},K=(Z,ne,Me)=>{let ue=S(Z,ne),Ce=y(17,19,ue)*(1-y(42,46,ue))*y(-106,-92,ne);return .13+.045*Math.max(0,Me-2)+4*(1-Ce)},Y=(Z,ne)=>1-y(31,36,S(Z,ne)),xe=(Z,ne,Me)=>{let ue=S(Z,ne),Ce=Math.hypot(Z-H[0],ne-H[2]);return ue<30.7||ue>33.8||Ce>170?!0:h(Z,ne)+Me<H[1]-.0128*Ce-.3},ee=(Z,ne,Me,ue)=>{let Ce=Math.hypot(Z-H[0],ne-H[2]);xe(Z,ne,.8*Me)&&(Ce<95?oe:me).push({x:Z,z:ne,s:Me,sy:u.range(.7,1.35),yaw:u()*6.283,c:.4+u.gauss()*.4,g:u.range(-.4,.8),open:.8,...ue})};for(let Z=0;Z+1<W.length;Z++){let[ne,Me]=W[Z],[ue,Ce]=W[Z+1],et=Math.hypot(ue-ne,Ce-Me),ht=-(Ce-Me)/et,Mt=(ue-ne)/et,Dt=Math.round(et*34*bt);for(let jt=0;jt<Dt;jt++){let No=u(),wo=u.range(-7,7),st=ne+(ue-ne)*No+ht*wo,rt=Me+(Ce-Me)*No+Mt*wo,ha=Math.hypot(st-H[0],rt-H[2]);if(u()>Math.min(1,(42/ha)**1.5))continue;let $t=c(st,rt);if($t<-.5||!p(st,rt,6.5))continue;let uo=s(st*.13+80,rt*.13+14),eo=s(st*.5+8,rt*.5+54),to=y(-31,-37,st)*y(-55,-40,rt),Vo=ae(st,rt),Hs=y(.55,.72,s(st*.21+5,rt*.21+61)+.1*to+.4*to*Vo);if(K(st,rt,$t)<.5){u()<.05?De.push(L({x:st,z:rt,s:u.range(.12,.45),yaw:u()*6.283,open:.7,c:-1.2},u,.1,.1)):$t<1.5&&u()<.7*(.3+eo)&&fe.push({x:st,z:rt,s:u.range(.4,.9)*(.5+uo),sy:u.range(.6,1.4)*(1-.4*y(.5,1.5,$t)),yaw:u()*6.283,c:-.5+1*Y(st,rt)+u.gauss()*.3,g:u.range(-.5,.1),open:.7});continue}let Za=s(st*.3+50,rt*.3+7),Qa=1+6*uo+4*to;if(u()<(.6+.4*Vo)*Hs*(1-y(Qa,Qa+2+3*eo,$t))*(.25+.75*y(.4,1,$t))){let Vs=pe(st,rt)*to,Ja=(.2+.3*eo+.3*uo+.2*to+.15*to*Vo+.16*Vs*y(0,2,$t))*u.range(.6,1.15);if(!xe(st,rt,2*Ja))continue;(ha<95?$:le).push(L({x:st,z:rt,s:Ja,yaw:u()*6.283,c:u.gauss()*.2+(Za-.5)*.6-.7-.5*Vo+.1*Y(st,rt),g:u.range(-.3,.2)-.6*(1-Y(st,rt)),open:.8},u,.14,.09));continue}let Is=y(-.5,1.4,$t),Ns=(.45+1.5*uo*uo+.5*eo*uo+.35*to)*(.55+.45*Is)*(1+.5*y(90,300,ha));u()<.55+.6*eo&&ee(st,rt,Ns,{g:(eo-.65)*1.2+u.gauss()*.15+.8*Y(st,rt),c:(Za-.5)*2+(eo-.5)*.8+1.5+.4*Y(st,rt)+u.gauss()*.2})}}for(let Z=0;Z<3e3*bt;Z++){let ne=u.range(16,46)*Tt,Me=44*Math.pow(2.6,u()),ue=-Math.sin(ne)*Me,Ce=-Math.cos(ne)*Me,et=c(ue,Ce),ht=K(ue,Ce,et);if(et<.1||ht>.85||!p(ue,Ce,6.5))continue;let Mt=s(ue*.22+41,Ce*.16+8),Dt=s(ue*.7+8,Ce*.5+54);u()>.45+Dt||de.push({x:ue,z:Ce,s:u.range(.8,1.5),sy:Math.min(2.4,ht/.17*(.35+.9*Dt)),yaw:u()*6.283,c:(Mt-.5)*1.2+(Dt-.5)*.5+u.gauss()*.1+1.1+.8*Y(ue,Ce),g:(Mt-.5)*.8,open:.8})}r.forEach((Z,ne)=>{let Me=Math.round((ne===0?90:60)*bt);for(let ue=0;ue<Me;ue++){let Ce=u()*6.283,et=u.range(5.4,9.5),ht=s(Math.cos(Ce)*2.2+20+ne*9,Math.sin(Ce)*2.2+20);ee(Z.x+Math.cos(Ce)*et,Z.z+Math.sin(Ce)*et,(.35+.5*ht*ht)*(ne===0?.6:1.1),{c:(ht-.5)*1.2-.4+u.gauss()*.2,g:u.range(-.4,.2)})}});let re=Math.round(1500*bt);for(let Z=0;Z<re;Z++){let ne=u.range(2,100)*Tt,Me=34*Math.pow(500/34,Math.pow(u(),1.15)),ue=-Math.sin(ne)*Me,Ce=-Math.cos(ne)*Me;if(c(ue,Ce)<5||!p(ue,Ce))continue;let et=s(ue*.055+2,Ce*.055+90);u()>.15+1.1*y(.3,.65,et)||ee(ue,Ce,Math.min(K(ue,Ce,12)*1.6,.5+.9*et)*u.range(.7,1.3)*(1+.5*y(90,300,Me)),{g:u.range(.4,1),c:(s(ue*.12+33,Ce*.12)-.5)*1+.8+u.gauss()*.2})}let Ge=Math.round(3e3*bt);for(let Z=0;Z<Ge;Z++){let ne=u.range(11,58)*Tt,Me=80*Math.pow(3.3,Math.pow(u(),1.25)),ue=-Math.sin(ne)*Me,Ce=-Math.cos(ne)*Me;if(c(ue,Ce)<3||!p(ue,Ce,9))continue;let et=s(ue*.045+12,Ce*.045+40),ht=s(ue*.16+2,Ce*.16+81),Mt=104+44*(et-.5)+16*(ht-.5);if(u()>y(Mt-9,Mt+12,Me)*(.2+.9*y(.25,.6,.6*ht+.4*s(ue*.09+5,Ce*.09+70))))continue;let Dt=y(.2,.8,s(ue*.09+12,Ce*.05+40)),jt=(.12+.34*Dt*(.4+et)+.3*ht)*u.range(.6,1.2);xe(ue,Ce,2*jt)&&Fe.push(L({x:ue,z:Ce,s:jt,yaw:u()*6.283,c:(ht-.5)*.9+(et-.5)*.9+u.gauss()*.12+.75+.35*y(130,210,Me)-.6*y(36,46,ne/Tt),g:u.range(.2,.9)-.9*y(.7,1,Dt),open:.8},u,.1,.06))}let Re=[],Te=Math.round(3400*bt);for(let Z=0;Z<Te;Z++){let ne=u.range(38,78),Me=38+34*Math.sqrt(u()),ue=-Math.sin(ne*Tt)*Me,Ce=-Math.cos(ne*Tt)*Me,et=c(ue,Ce);if(et>3.4||et<-6.5)continue;let ht=s(ue*.28+14,Ce*.28+66),Mt=y(38,41,ne)*(1-y(72,78,ne))*y(-6.5+2.5*ht,-3.5+2*ht,et)*(1-.6*y(1.5,3.4,et));if(u()>Mt)continue;let Dt=y(44.5,46.5,ne)*(1-y(53.5,55.5,ne)),jt=s(ue*1.1+3,Ce*1.1+47),No=(1.5+.55*y(42,47,ne))*(.94+.24*ht)*(.84+.34*jt)*(1-.32*Dt)*u.range(.85,1.08),wo=Math.max(h(ue,Ce),-.1);Re.push(L({x:ue,z:Ce,y:wo,s:(No-wo)/2,yaw:u()*6.283,c:u.gauss()*.3+(ht-.5)*.8+(jt-.5)*.7-.2+.3*y(47,41,ne)+.7*y(51,56,ne)-.4*Dt,g:u.range(-.5,.1),open:.45},u,.1,.06))}let Ke=e.rng("left-reed-mass"),Pe=Re.map(Z=>{let ne=S(Z.x,Z.z),Me=1-.38*y(.4,.7,s(Z.x*.17+90,Z.z*.17+12))-.16*s(Z.x*.6+7,Z.z*.6+33),ue=s(Z.x*.28+14,Z.z*.28+66),Ce=s(Z.x*1.1+3,Z.z*1.1+47),et=y(44.5,46.5,ne)*(1-y(53.5,55.5,ne));return{x:Z.x,z:Z.z,y:Z.y,s:Z.s*Me*1.1,yaw:ne*Tt,tx:Z.tx,tz:Z.tz,c:Ke.gauss()*.06+(ue-.5)*1.1+(Ce-.5)*.7-.3+.3*y(47,41,ne)+.7*y(51,56,ne)-.8*et,g:Ke.range(.2,.5),open:.45}}),ge={density:"grass",rnd:u},be={R:.6,H:.28,tones:"scrub",flex:.08,glow:.2},qe=[{blades:16,bladeLength:.5,halfWidth:.014,upright:.8,dry:.3},{blades:18,bladeLength:.36,halfWidth:.02,upright:.4,dry:.12},{blades:12,bladeLength:.7,halfWidth:.012,upright:1,dry:.4}];N(oe,3,u).forEach((Z,ne)=>b(`bank growth ${ne}`,Go(u,{...be,...qe[ne],sides:7,rings:2,segs:2}),Z,ge));let Ve=de.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,ne)=>b(`yard turf ${Z}`,Go(u,{...be,tones:Z,H:.07,blades:12,bladeLength:.12,halfWidth:.016,upright:.3,dry:.3,sides:6,rings:1,segs:1}),de.filter((Me,ue)=>Ve[ue]===(ne===1)),ge)),b("bank growth far",Go(u,{...be,tones:"murky",blades:9,bladeLength:.5,halfWidth:.05,upright:.8,dry:.2,sides:6,rings:1,segs:1}),me,ge);let ct=fe.map(Z=>u()<Y(Z.x,Z.z));["scrub","withered"].forEach((Z,ne)=>b(`yard fringe ${Z}`,Go(u,{...be,tones:Z,R:.4,H:.16,blades:16,bladeLength:.55,halfWidth:.014,upright:.85,dry:.15,glow:.15,sides:6,rings:1,segs:2}),fe.filter((Me,ue)=>ct[ue]===(ne===1)),ge));let nt={density:"reed",rnd:u},ut={segs:2,tone:It};[{strands:13,spread:.6,width:.08,vary:.3,fan:.18,uneven:.4},{strands:12,spread:.8,width:.1,vary:.4,fan:.26,uneven:.4}].forEach((Z,ne)=>b(`bank reed ${ne}`,vo(u,{...ut,glow:.18,...Z}),$.filter((Me,ue)=>ue%2===ne),nt)),b("bank reed stems",Va(u,{stems:1,spread:0,detail:1,leafy:.4,plumeChance:.4,plumeSize:.7,glow:.3}),De,nt),[{strands:11,spread:.7,width:.055,vary:.2,fan:.1},{strands:10,spread:.85,width:.065,vary:.26,fan:.16}].forEach((Z,ne)=>b(`reed stand left ${ne}`,vo(u,{segs:2,tone:Ha,glow:.3,uneven:.5,foot:.65,tips:3,blur:.2,...Z}),Re.filter((Me,ue)=>ue%2===ne),{...nt,share:()=>1-k.leftMass})),[{strands:8,spread:.7,width:.15,fan:.16},{strands:7,spread:.85,width:.18,fan:.24}].forEach((Z,ne)=>b(`reed mass left ${ne}`,ws(Ke,{tone:Ha,glow:.3,foot:.5,...Z}),Pe.filter((Me,ue)=>ue%2===ne),{density:"reed",rnd:Ke,share:()=>k.leftMass})),[{strands:13,spread:2.2,width:.33,vary:.3,fan:.16},{strands:13,spread:2.8,width:.4,vary:.36,fan:.22}].forEach((Z,ne)=>b(`reed field ${ne}`,vo(u,{...ut,tone:Ia,glow:.05,uneven:.1,foot:1,...Z}),Fe.filter((Me,ue)=>ue%2===ne),{...nt,layer:e.LAYERS.MAIN_ONLY})),b("bank reed far",vo(u,{...ut,glow:.18,strands:6,spread:.8,width:.08,vary:.3,fan:.2}),le,nt)}function J(){let u=e.rng("dike-grass"),H={density:"grass",rnd:u,layer:e.LAYERS.MAIN_ONLY},W=[],oe=[],me=[],$=[],le=(ee,re)=>.5*ee-.85*re-.6,de=(ee,re)=>1-y(-2.2,0,ee+.7-(s(re*.3+14,2.7)-.5)*1.2-(s(re*1.1+5,8.1)-.5)*.5),fe=ee=>y(-19,-13,ee),De=Math.atan2(-e.uniforms.uWindDir.value.y,e.uniforms.uWindDir.value.x),Fe=(ee,re,Ge,Re,Te)=>{let Ke=Math.round((re-ee)*12.2*Ge*bt);for(let Pe=0;Pe<Ke;Pe++){let ge=u.range(-3.9,8.3),be=u.range(ee,re),qe=h(ge,be);if(qe<(ge<0?-.24:.02))continue;let Ve=d(ge,be);if(Ve>.12&&!(Ve<.55&&u()<.25))continue;let ct=s(ge*.8+17,be*.45+70),nt=Math.max(1-y(-2.9,-1.3,ge),y(5,7.4,ge)*.85),ut=de(ge,be),Z=ge>-.3&&ge<2.7,ne=y(-1.6,-.2,ge)*(1-y(3.4,4.6,ge)),Me={x:ge,z:be,y:qe+.01-.04*Math.min(1,4*Math.max(Ve,d(ge-.45,be),d(ge+.45,be))),yaw:De+(s(ge*.5+9,be*.3+41)-.5)*2.4+u.gauss()*.8,c:le(ne,ut)+.2-.3*fe(be),g:.3*ne+.1-.6*fe(be),open:.6+.4*ne};Me.tx=Math.atan((h(ge-.2,be)-h(ge+.2,be))/.4),Me.tz=Math.atan((h(ge,be-.2)-h(ge,be+.2))/.4);let ue=(.75+.5*ct+nt*.4)*(Z||Ve>.12?.6:1)*u.range(.8,1.2);Me.s=Re?ue*1.15:ue,Me.sy=1-.55*y(5.4,7,ge),Te.push(Me)}};Fe(-34,-9.5,4.6,!1,W),Fe(-160,-34,2.3,!0,me),Fe(-9.5,14,1.6,!0,$);let ae=Math.round(50.5*12.2*7.5*bt);for(let ee=0;ee<ae;ee++){let re=u.range(-3.9,8.3),Ge=u.range(-60,-9.5),Re=h(re,Ge);if(Re<(re<0?-.1:.05)||Math.max(d(re,Ge),d(re-.15,Ge),d(re+.15,Ge))>.1)continue;let Te=re>-.3&&re<2.7,Ke=y(.25,.7,s(re*.9+44,Ge*.6+3))*(.4+.6*y(.3,.6,s(re*2.6+7,Ge*1.9+60)));if(u()>(Te?.3:.15+.85*Ke)*y(-62,-30,Ge))continue;let Pe=Math.max(1-y(-2.9,-1.3,re),y(5,7.4,re)*.85),ge=de(re,Ge),be=y(-1.6,-.2,re)*(1-y(3.4,4.6,re)),qe=u()<.3;oe.push({x:re,z:Ge,y:Re-.01,s:(.55+1*u()**2.2)*(Te?.55:.8+.45*Pe)*(1+.5*y(-30,-60,Ge))*(qe?.7:1),sy:u.range(.7,1.3)*(1-.4*y(5.4,7,re))*(qe?1.5:1),yaw:u()*6.283,c:le(be,ge)+(qe?-.7+u.gauss()*.3:1.35+u.gauss()*.8)-.3*fe(Ge),g:u.range(.2,.8)-.8*fe(Ge),open:.6+.4*be})}[{blades:16,tall:0,comb:.5},{blades:15,tall:.08,comb:.4}].forEach((ee,re,Ge)=>b(`turf ${re}`,Oa(u,{R:.65,bladeLength:.11,halfWidth:.02,sides:7,tipGlow:.4,floor:.95,dry:.05,blur:.3,rim:.6,green:1.15,...ee}),W.filter((Re,Te)=>Te%Ge.length===re),H)),[{R:.13,H:.09,blades:12,bladeLength:.1,halfWidth:.008},{R:.18,H:.12,blades:13,bladeLength:.12,halfWidth:.009,dry:.12},{R:.25,H:.09,blades:13,bladeLength:.08,halfWidth:.01},{R:.1,H:.1,blades:11,bladeLength:.14,halfWidth:.008,dry:.16}].forEach((ee,re,Ge)=>b(`tussock ${re}`,ys(u,ee),oe.filter((Re,Te)=>Te%Ge.length===re),H));let pe=[],K=Math.round(85*2.6*7*bt);for(let ee=0;ee<K;ee++){let re=u.range(-95,-10),Ge=_(i.dike.xWater,re)+u.range(-.9,1.7),Re=h(Ge,re);if(Re<-.12)continue;let Te=s(Ge*.7+23,re*.38+51);u()>y(.3,.65,Te)*(1-y(.9,1.7,Ge-_(Ge,re)))||pe.push({x:Ge,z:re,y:Re,s:u.range(.9,1.8)*(.6+.8*Te),sy:u.range(.7,1.2),yaw:u()*6.283,c:u.gauss()*.4-.7,g:u.range(0,.6),open:.5})}b("verge tufts",Bo(u,{blades:14,spread:.16,H:.42,halfWidth:.008,segs:2,flex:.06,dry:.25,arch:.5,glow:.1,blur:.3}),pe,H),b("turf mid",Oa(u,{R:.85,blades:4,bladeLength:.22,halfWidth:.03,sides:5,tall:.2,tipGlow:.4}),me,H),b("grass side",Bo(u,{blades:12,spread:.2,H:.2,halfWidth:.0045,segs:2,flex:.05,dry:.15,arch:.7}),$,H);let Y=[],xe=Math.round(1500*bt);for(let ee=0;ee<xe;ee++){let re=18*Math.pow(23.333333333333332,Math.pow(u(),1.2)),Ge=u.range(-75,-1.5)*Tt,Re=u()<.3,Te=-Math.cos(Ge)*re,Ke=Re?i.ditchRight.xFar+u.range(-.3,1.2):-Math.sin(Ge)*re,Pe=h(Ke,Te);if(Ke<16||Pe<.02)continue;let ge=s(Ke*.05+9,Te*.05+3);Y.push({x:Ke,z:Te,y:Pe,s:(Re?.8:.4+.6*ge)*u.range(.7,1.3),yaw:u()*6.283,c:u.gauss()*.4,open:.7})}b("field grass",Bo(u,{blades:8,spread:.6,H:.5,halfWidth:.012,segs:1,flex:.06,dry:.3,arch:.4}),Y,H)}function te(){let u=e.rng("shrubs"),H=(K,Y)=>{let xe=l.yawDeg*Tt+Math.atan((1376-K)/2023);return{x:-Math.sin(xe)*Y,z:-Math.cos(xe)*Y}},W=(K,Y,xe,ee=1)=>({...H(K,Y),s:xe,sy:ee,yaw:u()*6.283,c:u.range(.6,1.4),g:u.range(-.4,.2),open:.9}),oe=[W(385,51.5,1.12),W(470,53.5,.95),W(590,51.5,.98),W(655,53,.72),W(8,57,1),W(530,52,.85),W(430,50.5,.8,1.1),W(560,50.5,.78),W(626,50.5,.8,1.1),W(-50,56,.95),W(500,50.5,.72),W(352,52.5,.7),W(410,54.5,.98),W(545,55,.92),W(-160,56,1),W(605,54.5,.85),W(450,50.6,.6,.8),W(610,50,.5,.8),W(480,50.4,.6,.8),W(345,52,.5,.8)],me=[{R:1.9,body:.56,stems:7,whips:40},{R:2.3,body:.53,stems:8,whips:48},{R:1.7,body:.56,stems:6,whips:36},{R:2.1,body:.5,stems:7,whips:42}].map(K=>pe({H:4.6,leaves:1250,leafSize:.1,brown:.15,...K})),$={density:"shrub",rnd:u,keepOrder:!0,over:1.2};me.forEach((K,Y)=>b(`shrub ${Y}`,K.geometry,oe.filter((xe,ee)=>ee%4===Y),{...$,leaves:K}));let le=pe({H:5.2,R:1.9,stems:15,leaves:2700,whips:0,leafSize:.14,body:1,tree:!0});b("small tree",le.geometry,[W(832,109,1),W(812,113,.7)].map(K=>({...K,c:1.1,g:.8})),{...$,leaves:le,over:1});let de=[[1600,90,1.1,1.12],[1572,92,.95,.82],[1628,93,.9,.92],[1552,95,.55,1.2],[1650,96,.5],[1612,86.5,.7,.8],[1585,87,.55]].map(K=>({...W(...K),c:u.range(1.1,1.7),g:u.range(.6,1),open:.95}));[{R:2.6,body:.74,whips:44},{R:2.2,body:.68,whips:40}].map(K=>pe({H:4.2,stems:5,leaves:900,leafSize:.13,detail:1,brown:.4,...K})).forEach((K,Y)=>b(`thicket ${Y}`,K.geometry,de.filter((xe,ee)=>ee%2===Y),{...$,leaves:K}));let De=[],Fe=(K,Y,xe)=>De.push({x:K,z:Y,s:xe,sy:u.range(.6,1.1),yaw:u()*6.283,c:u.range(-.1,1.1),g:u.range(.2,.9),open:.85});r.forEach((K,Y)=>{if(Y!==0)for(let xe=0;xe<8;xe++){let ee=u.range(-.4,Math.PI+.6),re=u.range(7,14);Fe(K.x+Math.cos(ee)*re,K.z+Math.sin(ee)*re,(.3+.55*u()**1.5)*(1+Y*.15))}});for(let K=0;K<46;K++){let Y=-118*Math.pow(6,u()),xe=-30.5-24*u()**1.7;p(xe,Y,9)&&Fe(xe,Y,(.22+.85*u()**2.2)*(1-Y/1100))}for(let K of[1110,1190,1300,1330,1445,1500]){let Y=H(K+u.range(-15,15),u.range(118,170));Fe(Y.x,Y.z,u.range(.45,.85))}[{R:2.6,body:.85,whips:9},{R:1.9,body:.78,whips:12},{R:3.4,body:.68,whips:8}].map(K=>pe({H:3.6,stems:4,leaves:260,leafSize:.24,detail:1,...K})).forEach((K,Y)=>b(`bush ${Y}`,K.geometry,De.filter((xe,ee)=>ee%3===Y),{...$,leaves:K}));function pe(K){let Y=xs(u,{...K,leaves:Math.round(K.leaves*1.6)});return Y.leafIndexCount=Y.geometry.index.count-Y.branchIndexCount,Y.over=1.6,Y}}U(),se(),J(),te(),o.add(C);let ie=e.quality,Se={reed:1,grass:ie.plants?.grass??1,shrub:ie.plants?.shrub??1},Ne=(u,H=1)=>{let W=.45+.55*ie.vegetation,oe=Math.min(1,Math.min(1.6,Se.shrub)/u.over*W)*H;return u.branchIndexCount+Math.floor(u.leafIndexCount*oe/6)*6},ve=u=>{let H=Se[u.density];return u.leaves?Math.min(u.total,Math.ceil(u.total/u.over*Math.min(1,H*1.6)*(H>1?H:1))):Math.min(u.total,Math.round(u.total/u.over*H*ie.vegetation*(u.share?u.share():1)))},ze=u=>({on:!!u?.on,reed:[...u?.reed||[40,70]],grass:[...u?.grass||[25,50]],shrub:[...u?.shrub||[40,120]],mirror:u?.mirror||1,clump:u?.clump||5}),ye=ze(e.quality.lod),He=Ss(e,x),Be=Ts(t),We={x:e.eye.x,y:l.position[1],z:e.eye.z},Le=3,he=8,we=(u,H)=>{let W=Math.imul(H+1,2654435761)^Math.imul(u+7,40503);return W=Math.imul(W^W>>>15,2246822507),W^=W>>>13,(W>>>0)/4294967296},O=()=>{let u=2*Math.tan(e.camera.fov*Tt/2)/Math.max(1,e.size.height);return Math.max(2/1965,u*.9)};function X(u,H){if(u.density!=="grass")return!1;if(u.tight||(u.tight=new Int8Array(u.inst.n)),!u.tight[H]){let{xs:W,zs:oe,sizes:me}=u.inst,$=u.geometry.boundingBox,le=2*Math.max($.max.x,-$.min.x)*me[H*2]+.2,de=!1;for(let fe=-1;fe<=1&&!de;fe+=.25)de=d(W[H]+fe*le,oe[H])>.1||Ee(W[H]+fe*le,oe[H]);u.tight[H]=de?1:-1}return u.tight[H]>0}let Ee=(u,H)=>u>i.path.xCenter&&h(u,H)<.03;function q(u,H){let{xs:W,zs:oe,n:me}=u.inst,[$,le]=ye.on?ye[u.density]:[1/0,1/0],de=[],fe=[],De=[];for(let K=0;K<me;K++){let Y=Math.hypot(W[K]-We.x,oe[K]-We.z)*H*(u.leaves?1:.85+.3*we(u.id,K));(Y<$||Y<le&&X(u,K)?de:Y<le?fe:De).push(K)}let Fe=u.geometry.index.count/3,ae=(K,Y)=>K.concat(Y).sort((xe,ee)=>xe-ee),pe=K=>K.length*Fe/u.over;return De.length&&pe(De)<3e3&&!u.leaves&&([fe,De]=[ae(fe,De),[]]),fe.length&&pe(fe)<600&&([de,fe]=[ae(de,fe),[]]),{whole:de,fewer:fe,clumps:De,far:H}}let ce=(u,H)=>u.whole.length===H.whole.length&&u.fewer.length===H.fewer.length;function Ae(u){if(u.model)return u.model;let H=u.geometry.attributes.aMisc,W=u.geometry.attributes.aBend,oe=0,me=0;for(let ae=0;ae<H.count;ae++)H.getZ(ae)<0&&oe++,me=Math.max(me,W.getX(ae));let{xs:$,zs:le,n:de}=u.inst,fe=new Float32Array(de),De=new Float32Array(de);for(let ae=0;ae<de;ae++){let[pe,K]=Ko(e.eye,$[ae],le[ae]);fe[ae]=pe*K,De[ae]=K}let Fe=0;for(let ae=0;ae<de;ae++)Fe+=u.geometry.boundingBox.max.y*u.inst.sizes[ae*2+1]/de;return u.model={flex:H.getX(0),turf:oe>H.count/2,top:Math.max(.2,me),tall:Fe,across:fe,depth:De}}function je(u,H,W){if(u.front>170)return[H,W];let oe=Math.atan(H/2/u.front)/Tt,me=S(u.x-We.x,u.z-We.z);if(me+oe<30.7||me-oe>33.8)return[H,W];let $=Math.max(30.7-me,me-33.8),le=2*u.front*Math.tan($*Tt);return le>.4*H?[le,W]:[H,Math.min(W,Math.max(.15,We.y-.0128*u.front-.3-u.y))]}let lt=(u,H)=>Math.max(d(u,H),d(u-.3,H),d(u+.3,H))>.1;function pt(u,H){let W=$=>{let le=0;for(;le<H/2&&d(u.x+$*(le+.1)*u.ax,u.z+$*(le+.1)*u.az)<.1&&!Ee(u.x+$*(le+.1)*u.ax,u.z+$*(le+.1)*u.az);)le+=.1;return Math.min(le,H/2)},[oe,me]=[W(-1),W(1)];return oe+me>H-.01?[H,0]:[Math.max(.1,oe+me),(me-oe)/2]}let mt=0;function lo(){let u=new Set(P);for(let $ of P){C.remove($);let le=$.geometry;for(let de of Object.keys(le.attributes))E.has(de)||le.deleteAttribute(de);le.setIndex(null),le.dispose(),$.dispose()}e.culler.drop(u),P.length=0,g.length=0,A.length=0;let H=ye.on?1/ye.mirror:1,W=[],oe=[];for(let $ of z){let le={density:$.density,total:$.inst.n,over:$.over,leaves:$.leaves,share:$.share},de;if($.layer===e.LAYERS.BOTH){let fe=q($,1),De=H===1?fe:q($,H);de=ce(fe,De)?[[e.LAYERS.BOTH,fe]]:[[e.LAYERS.MAIN_ONLY,fe],[e.LAYERS.REFLECTION_ONLY,De]]}else de=[[$.layer,q($,$.layer===e.LAYERS.REFLECTION_ONLY?H:1)]];$.pictures=null;for(let[fe,De]of de){if(De.whole.length&&B($.name,$.geometry,w,$.inst,Uint32Array.from(De.whole),fe,le),De.fewer.length){$.wide||($.wide=$.leaves?Ua(t,$.geometry,1.5,$.leaves.branchIndexCount):Ua(t,$.geometry,2));let Fe=$.leaves?De.fewer:De.fewer.filter(ae=>ae%2===0);Fe.length&&B(`${$.name} (fewer)`,$.wide,w,$.inst,Uint32Array.from(Fe),fe,{...le,leafShare:.5})}if(De.clumps.length){let Fe=Ae($),ae=ye[$.density][1],pe=[[],[]],K=ve(le),Y=De.clumps.filter(Re=>Re<K);for(let Re of Y)lt($.inst.xs[Re],$.inst.zs[Re])||pe[$.inst.xs[Re]<i.path.xCenter?0:1].push(Re);let xe=$.leaves?Y.map(Re=>[Re]):pe.flatMap(Re=>Re.length?ks(Re,Fe.across,Fe.depth,Te=>ye.clump*Math.min(6,Math.max(1,Te*De.far/ae)),Te=>Math.max(1,.05*Te),Te=>Math.max(.8,Math.min(.15*Te,.7*Fe.tall/(We.y/Te+.05)))):[]);if(!xe.length)continue;let ee=xe.map(Re=>Ms(We,$.inst,Re,$.geometry.boundingBox)),re=Re=>{let Te={kind:$,group:xe[Re],place:ee[Re],layer:oe.length};return oe.push(Te),Te},Ge;if($.leaves&&$.inst.n<=he)$.pictures||($.pictures=[]),Ge=xe.map((Re,Te)=>$.pictures[Re[0]]||($.pictures[Re[0]]=re(Te)));else{let Re=ee.map(Te=>Te.front/Te.sy);if(!$.pictures){let Te=xe.map((qe,Ve)=>Ve).sort((qe,Ve)=>Re[qe]-Re[Ve]),Ke=xe.map(qe=>qe.length).sort((qe,Ve)=>qe-Ve)[xe.length>>1],Pe=Te.filter(qe=>xe[qe].length===Ke),ge=Pe.length>=Le?Pe:Te,be=new Set(Array.from({length:Le},(qe,Ve)=>ge[Math.floor((Ve+.5)/Le*ge.length)]));$.pictures=[...be].map(qe=>Object.assign(re(qe),{away:Re[qe]}))}Ge=Re.map(Te=>$.pictures.reduce((Ke,Pe)=>Math.abs(Math.log(Pe.away/Te))<Math.abs(Math.log(Ke.away/Te))?Pe:Ke))}W.push({kind:$,layer:fe,groups:xe,places:ee,pick:Ge})}}}if(oe.length){He.reserve(oe.length),mt=O();let $=oe[oe.length-1];for(let le of oe)Object.assign(le,He.bake(le.layer,le.kind.geometry,le.kind.inst,le.group,le.place,mt,le.kind.leaves?Ne(le.kind.leaves):1/0,le===$))}let me=new Map;for(let{kind:$,layer:le,groups:de,places:fe,pick:De}of W){let Fe=Ae($);me.has(le)||me.set(le,[]);let{data:ae}=$.inst;de.forEach((pe,K)=>{let Y=fe[K],xe=De[K],ee=xe.place,[re,Ge]=je(Y,Math.max(.05,Y.spread+(xe.w-ee.spread)*(Y.sx/ee.sx)),xe.h*(Y.rise/ee.rise)),[Re,Te]=$.leaves?[re,0]:pt(Y,re),Ke=[0,0,0];for(let ge of pe)for(let be=0;be<3;be++)Ke[be]+=ae[ge*4+1+be]/pe.length;let Pe=Y.n/ee.n*(Re/re);me.get(le).push({front:Y.front,x:Y.x+Te*Y.ax,y:Y.y+Te*Y.lieAcross+xe.y0*(Ge/xe.h),z:Y.z+Te*Y.az,w:Re,h:Ge,plant:[we($.id+2e3,pe[0]),Ke[0],Ke[1],Ke[2]],clump:[xe.layer,(Pe<.75?Pe:Math.max(1,Math.round(Pe)))*($.leaves||we($.id+3e3,pe[0])<.5?1:-1),Fe.flex,(Fe.turf?-1:1)*Fe.top],lie:Y.lieAcross})})}for(let[$,le]of me){le.sort((ae,pe)=>ae.front-pe.front);let de=le.length,fe={n:de,matrices:new Float32Array(de*16),data:new Float32Array(de*4),xs:new Float32Array(de),ys:new Float32Array(de),zs:new Float32Array(de),sizes:new Float32Array(de*2)},De=new Float32Array(de*4),Fe=new Float32Array(de*4);le.forEach((ae,pe)=>{D.compose(F.set(ae.x,ae.y,ae.z),T.identity(),I.set(ae.w,ae.h,ae.w)),D.toArray(fe.matrices,pe*16),fe.data.set(ae.plant,pe*4),fe.xs[pe]=ae.x,fe.ys[pe]=ae.y,fe.zs[pe]=ae.z,fe.sizes[pe*2]=ae.w,fe.sizes[pe*2+1]=ae.h,De.set(ae.clump,pe*4),Fe[pe*4]=ae.lie}),B("clumps",Be,v,fe,Uint32Array.from(fe.xs.keys()),$,{clumps:!0,total:de,over:1,leaves:null},[["iClump",De,4],["iLie",Fe,4]])}}lo();let Pt=(u,H)=>{let W=0,oe=u.length;for(;W<oe;){let me=W+oe>>1;u[me]<H?W=me+1:oe=me}return W};function wt(){for(let u of A){let H=u.clumps?u.total:ve(u),W=u.leaves?Ne(u.leaves,u.leafShare):null;u.count=H;for(let oe of u.meshes)oe.count=Pt(oe.userData.ranks,H),W!==null&&oe.geometry.setDrawRange(0,W),oe.userData.on=oe.count>0,oe.visible=oe.userData.on}}let Ct=0,xt=()=>ye.on&&(Ct=performance.now()),kt=u=>a.define({tab:"Foliage",step:.01,...u});kt({id:"foliage.reedDensity",group:"Amount",label:"Reeds",min:0,max:bt,value:1,onChange:u=>(Se.reed=u,wt(),xt())}),kt({id:"foliage.grassDensity",group:"Amount",label:"Grass",min:0,max:bt,value:Se.grass,onChange:u=>(Se.grass=u,wt(),xt())}),kt({id:"foliage.shrubDensity",group:"Amount",label:"Bushes",min:0,max:1.6,value:Se.shrub,onChange:u=>(Se.shrub=u,wt(),xt())}),kt({id:"foliage.height",group:"Look",label:"Plant height",min:.4,max:1.8,value:1,onChange:u=>m.uVegHeight.value=u}),kt({id:"foliage.colorVariation",group:"Look",label:"Color variation",min:0,max:2.5,value:1,onChange:u=>m.uVegVariation.value=u}),kt({id:"foliage.translucency",group:"Look",label:"Light through leaves",min:0,max:4,value:1,onChange:u=>m.uVegThrough.value=u}),kt({id:"foliage.bend",group:"Wind",label:"Bending",min:0,max:4,value:1,onChange:u=>m.uVegBend.value=u}),kt({id:"foliage.leftReedMass",group:"Alternative looks",label:"Left bank reeds: soft mass instead of stalks",min:0,max:1,value:0,onChange:u=>(k.leftMass=u,wt(),xt())}),kt({id:"foliage.bedPlumes",group:"Alternative looks",label:"Reed bed: plume haze and ragged edge",min:0,max:1.2,value:0,onChange:u=>(k.bedPlumes=u,wt(),xt())}),kt({id:"foliage.grassClumps",group:"Alternative looks",label:"Grass: clumps instead of bright single blades",min:0,max:1,value:0,onChange:u=>m.uVegClump.value=u}),(u=>a.define({tab:"Quality",order:40,group:"Plants",step:.01,...u}))({id:"quality.vegetation",label:"Amount of plants",min:.2,max:1,step:.05,value:ie.vegetation,onChange:u=>e.leveling()||(ie.vegetation=u,wt(),xt())});let Gs=(u,H,W,oe,me)=>a.define({tab:"Quality",order:41,group:"Plants by distance",id:`quality.${u}`,label:H,value:W(ye),...me,onChange:$=>{e.leveling()||(oe(ye,$),Ct=performance.now())}}),co={unit:"m",min:5,max:400,step:5},Ya=[["lod","Simpler plants with distance",u=>u.on,(u,H)=>u.on=!!H,{type:"toggle"}],["lodReedSimple","Reeds: every second one, twice as wide, beyond",u=>u.reed[0],(u,H)=>u.reed[0]=H,co],["lodReedClump","Reeds: clumps as flat pictures beyond",u=>u.reed[1],(u,H)=>u.reed[1]=H,co],["lodGrassSimple","Grass: every second tuft, twice as wide, beyond",u=>u.grass[0],(u,H)=>u.grass[0]=H,co],["lodGrassClump","Grass: clumps as flat pictures beyond",u=>u.grass[1],(u,H)=>u.grass[1]=H,co],["lodBushSimple","Bushes: half the leaves, twice as wide, beyond",u=>u.shrub[0],(u,H)=>u.shrub[0]=H,co],["lodBushClump","Bushes: flat pictures beyond",u=>u.shrub[1],(u,H)=>u.shrub[1]=H,co],["lodMirror","In the mirror image: at this share of those distances",u=>u.mirror,(u,H)=>u.mirror=H,{min:.2,max:1,step:.05}],["lodClump","Plants in a clump",u=>u.clump,(u,H)=>u.clump=H,{min:2,max:12,step:1}]];for(let u of Ya)Gs(...u);wt();let la="";function ca(){let u=Math.max(1,m.uVegHeight.value),H=.3*m.uVegBend.value*Math.max(1,e.uniforms.uWindSpeed.value/n.WIND.speed),W=Math.max(1,e.uniforms.uGroundScale.value),oe=`${u.toFixed(2)} ${H.toFixed(2)} ${W.toFixed(2)}`;if(oe!==la){la=oe;for(let me of g)me.bound(u,H,W)}}ca();function ua(){Ct=0,lo(),wt(),la="",ca(),e.invalidate()}let Xa=()=>xt();return e.renderer.domElement.addEventListener("webglcontextrestored",Xa),{group:C,update(){let u=O();ye.on&&!Ct&&Math.abs(Math.log2(u/mt))>.4&&(Ct=performance.now()),Ct&&(e.isShot||performance.now()-Ct>250)&&ua(),ca(),m.uVegPixel.value=u,x.uClumpLook.value.y=ie.msaa?.15:.4},setQuality(u){ie=u,e.showQuality("quality.vegetation",u.vegetation),e.showQuality("foliage.grassDensity",u.plants?.grass??1),e.showQuality("foliage.shrubDensity",u.plants?.shrub??1),ye=ze(u.lod);for(let[H,,W]of Ya)e.showQuality(`quality.${H}`,W(ye));ua()},useLevels(u){return ye.on===u?!1:(ye.on=u,ua(),!0)},levels:()=>({lod:ye,bakedAngle:mt,layers:He.layers,kinds:z.map(u=>({name:u.name,n:u.inst.n,pictures:Object.values(u.pictures||[]).map(H=>({layer:H.layer,n:H.group.length,w:H.w,h:H.h,y0:H.y0,front:H.place.front,spread:H.place.spread,deep:H.place.deep,rise:H.place.rise}))})),entries:A.map(u=>({name:u.name,total:u.total,count:u.count,meshes:u.meshes.length,layer:u.meshes[0].layers.mask,tris:u.meshes[0].geometry.index.count/3})),read:u=>He.read(u)}),describe(){return A.map(u=>{let H=u.meshes[0],W=H.geometry,oe=Math.min(W.index.count,W.drawRange.count)/3;return{name:u.name,instances:u.count,trisEach:oe,tris:oe*u.count,pieces:u.meshes.length,reflected:H.layers.mask!==2,main:H.layers.mask!==4}})},dispose(){e.renderer.domElement.removeEventListener("webglcontextrestored",Xa),o.remove(C);for(let u of A)for(let H of u.meshes)H.geometry.dispose(),H.dispose();for(let u of z)u.wide?.dispose();He.dispose(),Be.dispose(),v.dispose(),w.dispose()}}}var $a={};oo($a,{create:()=>Hi});var Cs={near:{x0:-84,x1:28,z0:-172,z1:52,w:1024,h:2048},far:{x0:-220,x1:80,z0:-420,z1:80,w:1024,h:1024}},sa=.3,zs=-1.6,Kt=8;async function Rs(e,t,o){let{THREE:n,groundHeight:a}=e,{x0:i,z0:r,w:l,h:s}=t,c=(t.x1-i)/l,f=(t.z1-r)/s,d=n.DataUtils.toHalfFloat,h=new Uint16Array(l*s),w=Math.ceil(l/Kt),v=Math.ceil(s/Kt),m=new Float32Array((w+1)*(v+1));for(let g=0;g<=v;g++){let k=r+Math.min(g*Kt,s)*f;for(let y=0;y<=w;y++)m[g*(w+1)+y]=a(i+Math.min(y*Kt,l)*c,k)}let x=d(sa);for(let g=0;g<v;g++){for(let k=0;k<w;k++){let y=g*(w+1)+k,S=m[y],p=m[y+1],D=m[y+w+1],T=m[y+w+2],R=Math.min(S,p,D,T),M=Math.max(S,p,D,T),F=Math.min(l,(k+1)*Kt),I=Math.min(s,(g+1)*Kt),z=R>=sa?x:M-R<1e-4&&M<-1?d(R):-1;for(let b=g*Kt;b<I;b++){let E=b*l;if(z>=0){h.fill(z,E+k*Kt,E+F);continue}let P=r+(b+.5)*f;for(let B=k*Kt;B<F;B++){let N=a(i+(B+.5)*c,P);h[E+B]=d(N>sa?sa:N<zs?zs:N)}}}o&&await o()}let C=new n.DataTexture(h,l,s,n.RedFormat,n.HalfFloatType);C.minFilter=C.magFilter=n.LinearFilter,C.wrapS=C.wrapT=n.ClampToEdgeWrapping,C.generateMipmaps=!1,C.colorSpace=n.NoColorSpace,C.needsUpdate=!0;let A=new n.Vector4(i,r,1/(t.x1-i),1/(t.z1-r));return{texture:C,map:A}}async function Es(e){let t=performance.now(),o=e.isShot||e.embedded?null:async()=>{performance.now()-t<24||(await new Promise(i=>setTimeout(i,0)),t=performance.now())},n=await Rs(e,Cs.near,o),a=await Rs(e,Cs.far,o);return{near:n,far:a,dispose(){n.texture.dispose(),a.texture.dispose()}}}var ja={kMin:7,kMax:44};function As(e,t=512){let{THREE:o,renderer:n}=e,a=e.rng("water-ripples"),i=new Float32Array(224),r=0;for(let m=0;m<56;m++){let x=7*Math.pow(6.285714285714286,(m+a())/56),C=Math.max(-1.35,Math.min(1.35,a.gauss()*.6)),A=Math.round(x*Math.cos(C)),g=Math.round(x*Math.sin(C));A===0&&g===0&&(A=1);let k=.7+.6*a();i.set([A,g,k,a()*Math.PI*2],m*4),r+=.5*k*k}for(let m=0;m<56;m++)i[m*4+2]/=Math.sqrt(r);let l=new o.WebGLRenderTarget(t,t,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:o.LinearMipmapLinearFilter,magFilter:o.LinearFilter,wrapS:o.RepeatWrapping,wrapT:o.RepeatWrapping,colorSpace:o.NoColorSpace});l.texture.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),l.texture.name="water ripples";let s=new o.ShaderMaterial({uniforms:{uWaves:{value:i}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new o.Mesh(new o.PlaneGeometry(2,2),s);c.frustumCulled=!1;let f=new o.Scene;f.add(c);let d=new o.OrthographicCamera(-1,1,1,-1,0,1),h=n.getRenderTarget(),w=n.getActiveCubeFace(),v=n.getActiveMipmapLevel();return n.setRenderTarget(l),n.render(f,d),n.setRenderTarget(h,w,v),c.geometry.dispose(),s.dispose(),{texture:l.texture,dispose:()=>l.dispose()}}function Ds(e){let t=2*Math.PI/Math.max(e,.004);return Math.sqrt(9.81/t+73e-6*t)}var Ai=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Di=`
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
}`;function Ls(e){let{THREE:t,renderer:o}=e,n=new t.PerspectiveCamera;n.name="water mirror camera",n.matrixAutoUpdate=!1,n.layers.set(e.LAYERS.BOTH),n.layers.enable(e.LAYERS.REFLECTION_ONLY);let a={tRefl:{value:null},tPyrA:{value:null},tPyrB:{value:null},uLvl:{value:Array.from({length:7},()=>new t.Vector4(1,0,0,1))},uTexMat:{value:new t.Matrix4},uReflInfo:{value:new t.Vector2(1,1)}},i=new t.BufferGeometry;i.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=p=>new t.ShaderMaterial({defines:p,uniforms:{tSrc:{value:null},tDepth:{value:null},uSrc:{value:new t.Vector4(1,0,0,1)},uTexel:{value:1},uSide:{value:0},uProjXY:{value:new t.Vector4},uProjZ:{value:new t.Vector4}},vertexShader:Ai,fragmentShader:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=r({FIRST:1}),s=r({}),c=new t.Mesh(i,s);c.frustumCulled=!1;let f=new t.Scene;f.add(c);let d=new t.OrthographicCamera(-1,1,1,-1,0,1),h=null,w=null,v=null,m=[],x={w:0,h:0,samples:-1};function C(){for(let p of[h,w,v])p&&p.dispose();h&&h.depthTexture&&h.depthTexture.dispose(),h=w=v=null}function A(p,D,T){if(p=Math.max(8,Math.round(p)),D=Math.max(8,Math.round(D)),T=Math.max(0,Math.min(T|0,o.capabilities.maxSamples||0)),h&&x.w===p&&x.h===D&&x.samples===T)return;C(),x={w:p,h:D,samples:T};let R=new t.DepthTexture(p,D);h=new t.WebGLRenderTarget(p,D,{type:t.HalfFloatType,samples:T,depthBuffer:!0,stencilBuffer:!1,depthTexture:R,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1}),h.texture.name="water reflection",m=[{atlas:null,y:0,h:D}];let M=[0,0],F=D;for(let z=1;z<=6;z++){F=Math.max(1,Math.ceil(F/2));let b=z&1;m.push({atlas:b,y:M[b],h:F}),M[b]+=F+2}let I={type:t.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter,generateMipmaps:!1};w=new t.WebGLRenderTarget(p,Math.max(1,M[1]),I),v=new t.WebGLRenderTarget(p,Math.max(1,M[0]),I),w.scissorTest=v.scissorTest=!0,a.tRefl.value=h.texture,a.tPyrA.value=w.texture,a.tPyrB.value=v.texture,a.uLvl.value[0].set(1,0,.5/D,1-.5/D);for(let z=1;z<=6;z++){let b=m[z],E=(b.atlas?w:v).height;a.uLvl.value[z].set(b.h/E,b.y/E,(b.y+.5)/E,(b.y+b.h-.5)/E)}}function g(p,D){let T=p.matrixWorld.elements;n.matrix.set(-T[0],T[4],T[8],T[12],T[1],-T[5],-T[9],2*D-T[13],-T[2],T[6],T[10],T[14],0,0,0,1),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.near=p.near,n.far=p.far,n.fov=p.fov,n.aspect=p.aspect;let R=n.projectionMatrix.copy(p.projectionMatrix),M=R.elements;for(let _ of[0,4,8,12,1,5,9,13])M[_]/=1.08;a.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(R).multiply(n.matrixWorldInverse),a.uReflInfo.value.set(.5*x.h*Math.abs(M[5]),x.h);let F=n.matrixWorld.elements,I=F[1],z=F[5],b=F[9],E=F[13]-D+.003,P=(Math.sign(I)+M[8])/M[0],B=(Math.sign(z)+M[9])/M[5],N=(1+M[10])/M[14],L=2/(I*P+z*B-b+E*N);M[2]=I*L,M[6]=z*L,M[10]=b*L+1,M[14]=E*L,n.projectionMatrixInverse.copy(R).invert(),l.uniforms.uProjXY.value.set(M[0],M[5],M[8],M[9]),l.uniforms.uProjZ.value.set(M[2],M[6],M[10],M[14])}let k=new t.Color;function y(p,D,T){if(!h)return!1;D.updateMatrixWorld();let R=D.matrixWorld.elements;if(R[13]<=T+.02)return!1;let M=D.projectionMatrix.elements,F=-Math.abs(R[1])*((1+Math.abs(M[8]))/M[0])-Math.abs(R[5])*((1+Math.abs(M[9]))/M[5])-R[9];if(D.isPerspectiveCamera&&F>=0)return!1;g(D,T);let I=o.getRenderTarget(),z=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),E=o.xr.enabled,P=o.shadowMap.autoUpdate,B=o.autoClear;o.getClearColor(k);let N=o.getClearAlpha(),L=e.pass;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.autoClear=!1,o.setClearColor(0,1);try{e.pass="reflection",o.setRenderTarget(h),o.clear(!0,!0,!1),e.culler.run(n),o.render(p,n),e.pass=L;for(let _=1;_<=6;_++){let G=m[_-1],V=m[_],U=_===1?h:G.atlas?w:v,j=V.atlas?w:v,se=_===1?l:s;se.uniforms.tSrc.value=U.texture,se.uniforms.uSrc.value.copy(a.uLvl.value[_-1]),_===1&&(se.uniforms.uSrc.value.set(1,0,0,1),se.uniforms.tDepth.value=h.depthTexture),se.uniforms.uTexel.value=1/U.height,se.uniforms.uSide.value=_>=4?(_&1?1:-1)*.1*2**_/x.w:0,c.material=se,j.viewport.set(0,V.y,x.w,V.h),j.scissor.set(0,V.y,x.w,V.h),o.setRenderTarget(j),o.render(f,d)}}finally{e.pass=L,o.setRenderTarget(I,z,b),o.xr.enabled=E,o.shadowMap.autoUpdate=P,o.autoClear=B,o.setClearColor(k,N)}return!0}function S(){C(),i.dispose(),s.dispose(),l.dispose()}return{uniforms:a,mirror:n,setSize:A,render:y,dispose:S,levels:6,overscan:1.08,get target(){return h},get atlases(){return[w,v]}}}var Fs=`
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
`,Li=`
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
}`,Fi=`
precision highp float;
#include <kd_shared_pars>
#include <kd_wind>
#include <kd_atmosphere>
#include <kd_haze>
${Fs}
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
}`,Pi=`
precision highp float;
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${Fs}
uniform vec3 uGroundColor;
varying vec3 vRel;
varying vec3 vSkyLight;
void main() {
  vec3 P = cameraPosition + vRel;
  if (kdGround(P.xz) < -0.02) discard;
  vec3 col = uGroundColor * vSkyLight;
  gl_FragColor = vec4(kdApplyHaze(col, (viewMatrix * vec4(P, 1.0)).xyz, viewMatrix), 1.0);
}`,_i=`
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
}`,ro={VERT:Li,WATER_FRAG:Fi,LAND_FRAG:Pi,BED_FRAG:_i};var io=[{tile:.9,amp:.0055,swell:0,lane:.0025,rot:-.21,pace:1,u0:.13,v0:.71},{tile:2.6,amp:.0055,swell:0,lane:.0025,rot:.12,pace:1,u0:.57,v0:.29},{tile:7.4,amp:.003,swell:8e-4,lane:0,rot:-.3,pace:.5,u0:.83,v0:.44},{tile:23,amp:.0018,swell:9e-4,lane:0,rot:.35,pace:.35,u0:.31,v0:.92}],Ps=680,Bi=.22,Ue={reflection:1,rippleSize:.2,rippleSpeed:4,distortion:.58,roughness:.25,brightness:2.5,tint:[.034,.0215,.017],depthDarkening:1,patches:1,lanes:1,wavelets:2.51,streaks:1,farGold:1,nearRed:.5,farPale:1,lineThin:.5,millMirror:0};function Gi(e){let t=[-7e3,-2500,-900,-400,-220,-130,-80,-50,-30,-15,0,15,30,60,120,400,2500,7e3],o=[-7e3,-2500,-1200,-700,-450,-300,-200,-140,-100,-70,-45,-25,-10,0,15,40,100,400,2500,7e3],n=new Float32Array(t.length*o.length*3),a=0;for(let l of o)for(let s of t)n.set([s,0,l],3*a++);let i=[];for(let l=0;l<o.length-1;l++)for(let s=0;s<t.length-1;s++){let c=l*t.length+s,f=c+t.length;i.push(c,f,c+1,c+1,f,f+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(n,3)),r.setIndex(i),r.boundingSphere=new e.Sphere(new e.Vector3,1e4),r}async function Hi(e){let{THREE:t,scene:o,params:n,uniforms:a,LAYERS:i}=e,r=e.CONFIG.LEVELS.water,l=await Es(e),s=As(e),c=Ls(e),f={tGroundNear:{value:l.near.texture},tGroundFar:{value:l.far.texture},uGroundNear:{value:l.near.map},uGroundFar:{value:l.far.map},uGroundColor:{value:new t.Color(.045,.036,.024)}},d={...a,...f,...c.uniforms,tRipple:{value:s.texture},uLayerMat:{value:io.map(()=>new t.Vector4)},uLayerOff:{value:io.map(()=>new t.Vector2)},uLayerAxis:{value:io.map(()=>new t.Vector4)},uLayerAmp:{value:io.map(T=>T.amp)},uLayerSwell:{value:io.map(T=>T.swell)},uLayerLane:{value:io.map(T=>T.lane)},uReflection:{value:Ue.reflection},uDistortion:{value:Ue.distortion},uRoughness:{value:Ue.roughness},uBrightness:{value:Ue.brightness},uDepthDarkening:{value:Ue.depthDarkening},uPatches:{value:Ue.patches},uLanes:{value:Ue.lanes},uWavelets:{value:Ue.wavelets},uStreaks:{value:Ue.streaks},uFarGold:{value:Ue.farGold},uNearRed:{value:Ue.nearRed},uFarPale:{value:Ue.farPale},uLineThin:{value:Ue.lineThin},uMillMirror:{value:Ue.millMirror},uMainProj:{value:new t.Vector2(1,1)},uTint:{value:new t.Color(...Ue.tint)},uPatchMap:{value:new t.Vector3(0,0,1)},uSoften:{value:new t.Vector2(2.5,5)},uFray:{value:new t.Vector2(Ps,0)},uDebug:{value:+(e.options?.wdebug||0)}},h=Gi(t),w=new t.ShaderMaterial({name:"water",uniforms:d,vertexShader:ro.VERT,fragmentShader:ro.WATER_FRAG,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,toneMapped:!1}),v=new t.Mesh(h,w);v.name="water",v.position.y=r,v.frustumCulled=!1,v.renderOrder=-500,v.layers.set(i.MAIN_ONLY);let m=new t.ShaderMaterial({name:"water land mask",uniforms:{...a,...f},vertexShader:ro.VERT,fragmentShader:ro.LAND_FRAG,side:t.DoubleSide,toneMapped:!1}),x=new t.Mesh(h,m);x.name="water land mask",x.position.y=r+.02,x.frustumCulled=!1,x.layers.set(i.REFLECTION_ONLY);let C=new t.ShaderMaterial({name:"water bed",uniforms:{...a,uGroundColor:f.uGroundColor},vertexShader:ro.VERT,fragmentShader:ro.BED_FRAG,toneMapped:!1}),A=new t.Mesh(h,C);A.name="water bed",A.position.y=r-.12,A.frustumCulled=!1,A.renderOrder=11,A.layers.set(i.MAIN_ONLY),o.add(A,v,x);let g=(T,R,M)=>n.define({id:`water.${T}`,tab:"Water",label:R,...M});g("reflection","Reflection",{group:"Surface",min:0,max:1.5,step:.01,value:Ue.reflection,onChange:T=>d.uReflection.value=T}),g("brightness","Mirror brightness",{group:"Surface",min:.5,max:8,step:.05,value:Ue.brightness,onChange:T=>d.uBrightness.value=T}),g("roughness","Roughness",{group:"Surface",min:0,max:1,step:.01,value:Ue.roughness,onChange:T=>d.uRoughness.value=T}),g("distortion","Ripple strength",{group:"Ripples",min:0,max:4,step:.01,value:Ue.distortion,onChange:T=>d.uDistortion.value=T}),g("rippleSize","Ripple size",{group:"Ripples",min:.2,max:4,step:.01,value:Ue.rippleSize}),g("rippleSpeed","Ripple speed",{group:"Ripples",min:0,max:4,step:.01,value:Ue.rippleSpeed}),g("patches","Calm patches",{group:"Ripples",min:0,max:1,step:.01,value:Ue.patches,onChange:T=>d.uPatches.value=T}),g("lanes","Ripple lanes",{group:"Ripples",min:0,max:4,step:.01,value:Ue.lanes,onChange:T=>d.uLanes.value=T}),g("wavelets","Faint wavelets",{group:"Ripples",min:0,max:4,step:.01,value:Ue.wavelets,onChange:T=>d.uWavelets.value=T}),g("streaks","Reflection streaks",{group:"Ripples",min:0,max:3,step:.01,value:Ue.streaks,onChange:T=>d.uStreaks.value=T}),g("lineThin","Ripple line thinning",{group:"Ripples",min:0,max:1,step:.01,value:Ue.lineThin,onChange:T=>d.uLineThin.value=T}),g("farGold","Far water gold under the glow",{group:"Color",min:0,max:2,step:.01,value:Ue.farGold,onChange:T=>d.uFarGold.value=T}),g("nearRed","Near water red at the bottom edge",{group:"Color",min:0,max:2,step:.01,value:Ue.nearRed,onChange:T=>d.uNearRed.value=T}),g("farPale","Far right water paleness",{group:"Color",min:0,max:3,step:.01,value:Ue.farPale,onChange:T=>d.uFarPale.value=T}),g("millMirror","Mill mirror image darkness",{group:"Color",min:0,max:1,step:.01,value:Ue.millMirror,onChange:T=>d.uMillMirror.value=T}),g("tint","Water color",{group:"Depth",type:"color",value:[...Ue.tint],scale:.25,onChange:T=>d.uTint.value.setRGB(T[0],T[1],T[2])}),g("depthDarkening","Depth darkening",{group:"Depth",min:0,max:3,step:.01,value:Ue.depthDarkening,onChange:T=>d.uDepthDarkening.value=T});let k=T=>T-Math.floor(T),y=Math.sqrt(ja.kMin*ja.kMax);function S(T){let R=a.uWindDir.value,M=Math.atan2(R.y,R.x),F=n.get("water.rippleSize"),I=n.get("water.rippleSpeed")*(.4+.6*Math.min(a.uWindSpeed.value/3,3));io.forEach((b,E)=>{let P=M+b.rot,B=Math.cos(P),N=Math.sin(P),L=b.tile*F;d.uLayerAxis.value[E].set(B,N,-N,B),d.uLayerMat.value[E].set(B/L,N/L,-N/L,B/L);let _=Ds(L/y)*I*b.pace;d.uLayerOff.value[E].set(k(b.u0-_*T/L),b.v0)});let z=T*a.uWindSpeed.value*.1;d.uPatchMap.value.set(R.x*z,R.y*z,Math.max(.5,Math.sqrt(F))),d.uFray.value.set(Ps/Math.sqrt(F),T*Bi*I)}function p(){let T=e.quality;c.setSize(e.size.width*T.reflectionScale,e.size.height*T.reflectionScale,Math.min(4,Math.max(2,T.msaa)))}p(),n.define({id:"quality.reflectionScale",tab:"Quality",order:30,group:"Water",label:"Mirror image size",min:.2,max:1,step:.05,value:e.quality.reflectionScale,onChange:T=>e.leveling()||(e.quality.reflectionScale=T,p(),D=!1)}),S(0);let D=!1;return{mesh:v,reflection:c,framesToConverge:1,update(T,R){S(R)},prerender(){let T=e.camera.projectionMatrix.elements;if(d.uMainProj.value.set(T[0],T[5]),!(e.skipMirror&&D)){v.visible=!1,A.visible=!1;try{D=c.render(o,e.camera,r)}finally{v.visible=!0,A.visible=!0}}},resize(){p(),D=!1},setQuality(){e.showQuality("quality.reflectionScale",e.quality.reflectionScale),p(),D=!1},dispose(){o.remove(A,v,x),h.dispose(),w.dispose(),m.dispose(),C.dispose(),c.dispose(),s.dispose(),l.dispose()}}}var{FRAME:Ho,CAMERA:At,SUN:ra,WIND:ia,ATMOSPHERE:Jt,LIGHT:_s,POST:Et,QUALITY:Io}=Oo,yt=Math.PI/180,Nt=["sky","terrain","windmills","vegetation","water"],Ii={sky:Sa,terrain:Ca,windmills:Fa,vegetation:Ka,water:$a},Ni=Oe.REVISION,Vi=["low","medium","high"];function Bs(e,t){let o=Io[e];if(!o||!t)return null;let n=Math.min(t.dpr||1,2)*o.pixelRatio*(t.coarse?.75:1);return Math.min(n,2560/Math.max(t.width||1,t.height||1,1),4)}async function Wi(e){let t=e.renderer;if(!t||!t.isWebGLRenderer)throw new Error("Kinderdijk scene: the host's three.js renderer is needed");let o=e.yieldFrame||(()=>new Promise(O=>setTimeout(O,0))),n=e.onProgress||(()=>{}),a=e.cancelled||(()=>!1),i=Io[e.quality]?e.quality:"medium",r=e.samples,l=()=>{r!=null&&(M.quality.msaa=r>1?Math.min(4,Math.round(r)):0)},s=null,c=null;ln(En);let f=rn(),d=f.uniforms,h=fn(),w={taken:!1,color:new Oe.Color,alpha:1,autoClear:!0,autoReset:!0,toneMapping:Oe.NoToneMapping,target:null};function v(){w.taken||(w.taken=!0,w.autoClear=t.autoClear,t.getClearColor(w.color),w.alpha=t.getClearAlpha(),w.autoReset=t.info.autoReset,w.toneMapping=t.toneMapping,w.target=t.getRenderTarget(),t.autoClear=!0,t.setClearColor(0,1),t.info.autoReset=!1,t.toneMapping=Oe.NoToneMapping)}function m(){w.taken&&(w.taken=!1,t.autoClear=w.autoClear,t.setClearColor(w.color,w.alpha),t.info.autoReset=w.autoReset,t.toneMapping=w.toneMapping,t.setRenderTarget(w.target))}v();let x=new Oe.Scene,C=null,A=O=>{let X=Ee=>{if(Ee!==C){O(Ee);for(let q of Ee.children)X(q)}};X(x)},g=new Oe.PerspectiveCamera(At.fovY,Ho.aspect,At.near,At.far);g.rotation.order="YXZ";let k={BOTH:0,MAIN_ONLY:1,REFLECTION_ONLY:2};g.layers.enable(k.MAIN_ONLY);let y=new Oe.DirectionalLight(16777215,0);x.add(y,y.target);let S=new Oe.HemisphereLight(16777215,7829367,0);x.add(S);let p=xn(t,h,{skyMask:!0}),D=new Oe.TextureLoader;D.setCrossOrigin("anonymous");let T=[],R=[],M={THREE:Oe,CONFIG:Oo,renderer:t,scene:x,camera:g,params:h,shared:f,uniforms:d,options:{},isShot:!1,embedded:!0,LAYERS:k,pass:"main",culler:kn(Oe),eye:{x:At.position[0],z:At.position[2],facing:At.yawDeg*yt},quality:{...Io[i]},time:0,frame:0,accumFrame:0,size:{width:1,height:1},modules:{},sunLight:y,fillLight:S,rng:dn,applyHaze:O=>pa(O,f),addSharedUniforms:O=>un(O,f),windStrengthAt:(O,X)=>hn(f,O,X),groundHeight:Jo,groundKind:ba,ground:{height:Jo,kind:ba,pathMask:Qo,millLandDistance:Zo,shoreWobble:So,noise2:tt},loadTexture(O,X={}){let Ee,q=new Promise(Ae=>Ee=Ae),ce=D.load(e.textureBase+O,Ee,void 0,()=>{console.warn(`Kinderdijk scene: texture ${O} did not load`),Ee()});return T.push(q),R.push(ce),ce.colorSpace=X.srgb?Oe.SRGBColorSpace:Oe.NoColorSpace,ce.wrapS=ce.wrapT=Oe.RepeatWrapping,X.repeat&&ce.repeat.set(X.repeat[0],X.repeat[1]),ce.anisotropy=X.anisotropy??Math.min(8,t.capabilities.getMaxAnisotropy()),ce},envDirty:!0,envEpoch:0,accumEpoch:0,lookEpoch:0,invalidate(){M.accumEpoch++,M.accumFrame=0},refreshMaterials(){A(O=>{if(O.material)for(let X of Array.isArray(O.material)?O.material:[O.material])X&&!X.userData.noHaze&&pa(X,f)})}};l(),Oi(M);let F=!1;M.leveling=()=>F,M.showQuality=(O,X)=>{h.setDefault(O,X);let Ee=F;F=!0,h.set(O,X),F=Ee};let I=e.view||{},z=O=>O&&O.width>0&&O.height>0?{w:Math.round(O.width),h:Math.round(O.height)}:null,b={cssW:I.width>0?I.width:2,cssH:I.height>0?I.height:2,dpr:I.dpr||1,most:I.most>0?I.most:1/0,share:1,out:z(I.out)},E=null;function P(O){let X=Bs(i,{width:b.cssW,height:b.cssH,dpr:b.dpr,coarse:e.coarse}),Ee=Math.min(X,b.most),q=Math.max(2,Math.round(b.cssW*Ee)),ce=Math.max(2,Math.round(b.cssH*Ee)),Ae=b.out?Math.max(q,b.out.w):q,je=b.out?Math.max(ce,b.out.h):ce;if(!O&&q===M.size.width&&ce===M.size.height&&p.sceneTarget){p.setShare(b.share),E&&(E.width!==Ae||E.height!==je)&&E.setSize(Ae,je);return}M.size.width=q,M.size.height=ce,p.setSize(q,ce,M.quality.msaa,M.quality.drawScale),p.setShare(b.share),E?E.setSize(Ae,je):(E=new Oe.WebGLRenderTarget(Ae,je,{type:Oe.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1,minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,generateMipmaps:!1}),E.texture.name="kinderdijk output"),g.aspect=b.cssW/b.cssH;for(let lt of Nt)M.modules[lt]?.resize?.(q,ce);M.invalidate()}let B=O=>g.aspect>Ho.aspect?2*Math.atan(Math.tan(O*yt/2)*Ho.aspect/g.aspect)/yt:O;function N(){g.position.set(h.get("cam.x"),h.get("cam.y"),h.get("cam.z")),g.rotation.set(h.get("cam.pitch")*yt,h.get("cam.yaw")*yt,0);let O=h.get("cam.fov"),X=O;g.aspect>Ho.aspect&&(X=2*Math.atan(Math.tan(O*yt/2)*Ho.aspect/g.aspect)/yt),g.fov!==X&&(g.fov=X),g.updateProjectionMatrix(),g.updateMatrixWorld(!0)}let L=null,_=null,G=!1;function V(){if(!G){G=!0,c&&(c.textContent="",c.classList.remove("kd-root"),s=c=null),v();for(let O of Nt)M.modules[O]?.dispose?.();L&&L.dispose(),_&&_.before(g,null,!1),C&&x.remove(C),C=null,A(O=>{if(O.geometry&&O.geometry.dispose(),O.material)for(let X of Array.isArray(O.material)?O.material:[O.material])X&&X.dispose()});for(let O of R)O.dispose();p.dispose(),E&&E.dispose(),v(),m()}}e.onTeardown&&e.onTeardown(V);let U=async()=>{if(m(),await o(),G||a())throw new Error("Kinderdijk scene: the build was called off");v()};M.mirrorNeed=Tn(M);try{P(!0),N();let O=0;n(O,Nt.length+1);for(let X of Nt)await U(),M.modules[X]=await Ii[X].create(M)||{},n(++O,Nt.length+1);M.refreshMaterials(),L=An(M),_=zn(M)}catch(O){throw V(),O}let j=()=>{F||(M.quality.drawScale=h.get("quality.temporal")?h.get("quality.drawScale"):null,v(),P(!0),m())};h.on("quality.temporal",j),h.on("quality.drawScale",j),h.on("quality.still",O=>F||(M.quality.still=O)),h.onAny(O=>{O.startsWith("tools.")&&O!=="tools.quality"||(M.invalidate(),O.startsWith("cam.")||M.lookEpoch++,(O.startsWith("light.sun")||O.startsWith("sky.")||O==="light.ambient")&&(M.envDirty=!0))});let se={0:"off",2:"2x",4:"4x"};function J(O,X){if(!Io[O])return!1;X&&X.samples!==void 0&&(r=X.samples),i=O,Object.assign(M.quality,Io[O]),l(),M.showQuality("quality.pixelRatio",M.quality.pixelRatio),M.showQuality("quality.msaa",se[M.quality.msaa]||"off"),M.showQuality("quality.temporal",M.quality.drawScale!==null),M.showQuality("quality.still",!!M.quality.still),M.quality.drawScale!==null&&M.showQuality("quality.drawScale",M.quality.drawScale),v();for(let Ee of Nt)M.modules[Ee]?.setQuality?.(M.quality);return P(!0),!0}let te=new Oe.Matrix4().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ie=new Oe.Matrix4,Se=-1,Ne=-1,ve=0,ze=0,ye={calls:0,triangles:0};function He(O,X,Ee=!1){M.time=X,d.uTime.value=X,N(),g.updateMatrixWorld();let q=!te.equals(g.matrixWorld)||!ie.equals(g.projectionMatrix),ce=Se===M.accumEpoch&&!q,Ae=Math.abs(X-ve)>.5?0:Ne!==M.lookEpoch?3:void 0;Ne=M.lookEpoch,d.uMoved.value.set(ve,M.size.width),ve=X,te.copy(g.matrixWorld),ie.copy(g.projectionMatrix),Se=M.accumEpoch,M.skipMirror=ce&&(M.frame&1)===1&&!L.active,t.info.reset(),M.mirrorNeed.update(g,d.uGroundScale.value===1&&(!h.has("terrain.treeLine")||h.get("terrain.treeLine")===1)),L.update(g);for(let lt of Nt)M.modules[lt]?.update?.(O,X);for(let lt of Nt)M.modules[lt]?.prerender?.(M);M.culler.run(g);let je=_.before(g,p.temporal,!q&&Ae===void 0);p.render(x,g,{grainSeed:M.frame%97,bloom:M.quality.bloom,keepBloom:ce&&(M.frame&1)===0,moved:q,restart:Ae,gathering:d.uGather,rotors:M.modules.windmills?.rotors,output:E,hold:Ee}),je&&je(),ye.calls=t.info.render.calls,ye.triangles=t.info.render.triangles,M.frame++,M.accumFrame++}try{if(m(),await Promise.all(T),G||a())throw new Error("Kinderdijk scene: the build was called off");try{v(),t.setRenderTarget(p.sceneTarget);let O=t.compileAsync(x,g);t.setRenderTarget(null),m(),await O}catch(O){console.warn("Kinderdijk scene: shaders are built by the first frame instead",O)}await U(),He(0,0),n(Nt.length+1,Nt.length+1),m()}catch(O){throw V(),O}let Be=()=>{let O=d.uSunDir.value,X=O.clone().transformDirection(g.matrixWorldInverse);return{sunDir:[O.x,O.y,O.z],sunView:[X.x,X.y,X.z],sun:[d.uSunColor.value.r,d.uSunColor.value.g,d.uSunColor.value.b],ambient:d.uAmbient.value,haze:d.uHaze.value.x,glare:h.has("light.glare")?h.get("light.glare"):Et.glare}};N(),g.updateMatrixWorld();let We=Be(),Le={fov:ao.fovY,matrixWorld:g.matrixWorld.clone()},he=new Oe.Matrix4;return{ctx:M,params:h,get quality(){return i},setQuality(O){if(G)return!1;let X=J(O);return m(),X},resize(O,X,Ee,q,ce){G||!(O>0&&X>0)||(b.cssW=O,b.cssH=X,b.dpr=Ee||1,b.most=q>0?q:1/0,b.out=z(ce),v(),P(!1),m())},setShare(O){O=Math.round(Math.min(1,Math.max(.5,O))*100)/100,O!==b.share&&(b.share=O,p.setShare(O))},get share(){return b.share},setFlock(O){L.setTexture(O)},world(O){if(G)return;let X=Math.min(.1,Math.max(0,O||0));ze+=X,v(),He(X,ze,!0),m()},veil(){if(G||!p.held)return null;v();let O=p.veil();return m(),O},finish(O){G||!p.held||(v(),t.info.reset(),p.finish(O||null),ye.calls+=t.info.render.calls,ye.triangles+=t.info.render.triangles,m())},hdr:{get texture(){return p.held?p.held.picture:null},get width(){return M.size.width},get height(){return M.size.height}},depth:{get texture(){let O=p.sceneTarget&&p.sceneTarget.depthTexture;return O||null},get width(){return p.sceneTarget?p.sceneTarget.width:0},get height(){return p.sceneTarget?p.sceneTarget.height:0},near:ao.near,far:ao.far},get light(){return{...Be(),was:We}},adopt(O){G||(C&&C!==O&&x.remove(C),C=O||null,C&&x.add(C))},get built(){return{camera:Le.matrixWorld.elements.slice()}},get lens(){let O=1/Math.tan(B(Le.fov)*yt/2);return{x:O/g.aspect,y:O}},get cameraMoved(){g.updateMatrixWorld();let O=Math.tan(Le.fov*yt/2)/Math.tan(h.get("cam.fov")*yt/2);he.copy(g.matrixWorldInverse).multiply(Le.matrixWorld);let X=Math.abs(O-1)<1e-6;for(let Ee=0;X&&Ee<16;Ee++)X=Math.abs(he.elements[Ee]-(Ee%5===0?1:0))<1e-6;return X?null:{view:he.elements.slice(),zoom:O}},frame(O){if(G)return;let X=Math.min(.1,Math.max(0,O||0));ze+=X,v(),He(X,ze),m()},output:{get texture(){return E.texture},get width(){return E.width},get height(){return E.height}},glare:{get texture(){return p.bloomTexture?p.bloomTexture:null},get keep(){return 1-h.get("light.glare")*2.3},get exposure(){return h.get("light.exposure")}},get grade(){return{exposure:h.get("light.exposure"),contrast:h.get("light.contrast"),saturation:h.get("light.saturation")}},setting(O,X){return X!==void 0&&h.set(O,X),h.get(O)},panel(O){if(G||!O)return null;if(!s){if(!document.getElementById("kd-panel-css")){let X=document.createElement("style");X.id="kd-panel-css",X.textContent=gn,document.head.appendChild(X)}O.classList.add("kd-root"),c=O,s=mn(O,h,{open:!1})}return s},stats(){return{time:ze,calls:ye.calls,triangles:ye.triangles,size:{...M.size},quality:i,share:b.share,programs:t.info.programs?.length??0}},dispose:V}}function Oi(e){let{params:t,uniforms:o,sunLight:n}=e,a=c=>t.define(c),i=c=>[c[0],c[1],c[2]];a({id:"sky.zenith",tab:"Sky",group:"Sky colors",label:"Top of sky",type:"color",value:i(Jt.zenith),scale:.5,onChange:c=>o.uSkyZenith.value.setRGB(...c)}),a({id:"sky.mid",tab:"Sky",group:"Sky colors",label:"Middle of sky",type:"color",value:i(Jt.mid),scale:1.5,onChange:c=>o.uSkyMid.value.setRGB(...c)}),a({id:"sky.horizon",tab:"Sky",group:"Sky colors",label:"Horizon",type:"color",value:i(Jt.horizon),scale:3,onChange:c=>o.uSkyHorizon.value.setRGB(...c)}),a({id:"sky.glowColor",tab:"Sky",group:"Horizon glow",label:"Glow color",type:"color",value:i(Jt.glow),scale:4,onChange:c=>o.uGlowColor.value.setRGB(...c).multiplyScalar(t.get("sky.glow"))}),a({id:"sky.glow",tab:"Sky",group:"Horizon glow",label:"Glow strength",min:0,max:3,step:.01,value:1,onChange:c=>o.uGlowColor.value.setRGB(...t.get("sky.glowColor")).multiplyScalar(c)}),a({id:"sky.glowWidth",tab:"Sky",group:"Horizon glow",label:"Glow width",unit:"deg",min:5,max:120,step:1,value:Jt.glowWidthDeg,onChange:c=>o.uGlowShape.value.x=c*yt}),a({id:"sky.glowHeight",tab:"Sky",group:"Horizon glow",label:"Glow height",unit:"deg",min:1,max:40,step:.5,value:Jt.glowHeightDeg,onChange:c=>o.uGlowShape.value.y=Math.sin(c*yt)}),a({id:"sky.hazeDensity",tab:"Sky",group:"Haze",label:"Haze density",min:0,max:4,step:.01,value:1,onChange:c=>o.uHaze.value.x=Jt.hazeDensity*c}),a({id:"sky.hazeHeight",tab:"Sky",group:"Haze",label:"Haze layer height",unit:"m",min:5,max:400,step:1,value:Jt.hazeHeight,onChange:c=>o.uHaze.value.y=c}),a({id:"sky.hazeColor",tab:"Sky",group:"Haze",label:"Haze tint",type:"color",value:[1,1,1],onChange:c=>o.uHazeTint.value.setRGB(...c)});let r=()=>{let c=t.get("light.sunHeight");o.uSunDir.value.set(...yo(t.get("light.sunDirection"),c));let f=t.get("light.sunColor");o.uSunColor.value.setRGB(f[0],f[1],f[2]).multiplyScalar(t.get("light.sunIntensity"));let d=Math.min(1,Math.max(0,(c+.5)/4));n.intensity=d*d*(3-2*d)*t.get("light.sunIntensity")*3,n.color.setRGB(f[0],f[1],f[2]),n.position.copy(o.uSunDir.value).multiplyScalar(500),n.target.position.set(0,0,0)};a({id:"light.sunHeight",tab:"Lighting",group:"Sun",label:"Sun height",unit:"deg",min:-8,max:20,step:.1,value:ra.elevationDeg,onChange:r}),a({id:"light.sunDirection",tab:"Lighting",group:"Sun",label:"Sun direction",unit:"deg",min:-60,max:120,step:.5,value:ra.azimuthDeg,onChange:r}),a({id:"light.sunColor",tab:"Lighting",group:"Sun",label:"Sun color",type:"color",value:i(ra.color),onChange:r}),a({id:"light.sunIntensity",tab:"Lighting",group:"Sun",label:"Sun intensity",min:0,max:4,step:.01,value:ra.intensity,onChange:r}),a({id:"light.ambient",tab:"Lighting",group:"Sky light",label:"Ambient light",min:0,max:4,step:.01,value:1,onChange:c=>(o.uAmbient.value=c,e.scene.environmentIntensity=c)});let l=()=>{let c=t.get("light.fillColor"),f=t.get("light.fill");e.fillLight.color.setRGB(c[0],c[1],c[2]),e.fillLight.groundColor.setRGB(c[0]*.42,c[1]*.4,c[2]*.32),e.fillLight.intensity=f*Math.PI,o.uFillLight.value.setRGB(c[0]*f,c[1]*f,c[2]*f)};a({id:"light.fill",tab:"Lighting",group:"Sky light",label:"Overhead sky fill",min:0,max:1,step:.005,value:_s.fill,onChange:l}),a({id:"light.fillColor",tab:"Lighting",group:"Sky light",label:"Fill color",type:"color",value:i(_s.fillColor),onChange:l}),l(),a({id:"light.exposure",tab:"Lighting",group:"Final image",label:"Exposure",min:.1,max:4,step:.01,value:Et.exposure}),a({id:"light.contrast",tab:"Lighting",group:"Final image",label:"Contrast",min:.5,max:1.8,step:.01,value:Et.contrast}),a({id:"light.saturation",tab:"Lighting",group:"Final image",label:"Saturation",min:0,max:2,step:.01,value:Et.saturation}),a({id:"light.bloom",tab:"Lighting",group:"Final image",label:"Bloom",min:0,max:1.5,step:.01,value:Et.bloom}),a({id:"light.bloomThreshold",tab:"Lighting",group:"Final image",label:"Bloom threshold",min:.1,max:4,step:.01,value:Et.bloomThreshold}),a({id:"light.glare",tab:"Lighting",group:"Final image",label:"Lens glare",min:0,max:.2,step:.002,value:Et.glare}),a({id:"light.softness",tab:"Lighting",group:"Final image",label:"Lens softness",min:0,max:4,step:.05,value:Et.softness}),a({id:"light.smoothing",tab:"Lighting",group:"Final image",label:"Noise reduction",min:0,max:8,step:.1,value:Et.smoothing}),a({id:"light.vignette",tab:"Lighting",group:"Final image",label:"Vignette",min:0,max:1,step:.01,value:Et.vignette}),a({id:"light.grain",tab:"Lighting",group:"Final image",label:"Grain",min:0,max:.12,step:.001,value:Et.grain}),a({id:"light.grainColor",tab:"Lighting",group:"Final image",label:"Grain color noise",min:0,max:2,step:.01,value:Et.grainColor}),r();let s=Math.atan2(ia.dir[0],ia.dir[1])/yt;a({id:"wind.strength",tab:"Foliage",group:"Wind",label:"Wind strength",unit:"m/s",min:0,max:12,step:.1,value:ia.speed,onChange:c=>o.uWindSpeed.value=c}),a({id:"wind.direction",tab:"Foliage",group:"Wind",label:"Wind direction",unit:"deg",min:-180,max:180,step:1,value:Math.round(s),onChange:c=>o.uWindDir.value.set(Math.sin(c*yt),Math.cos(c*yt))}),a({id:"wind.gusts",tab:"Foliage",group:"Wind",label:"Gusts",min:0,max:1,step:.01,value:ia.gust,onChange:c=>o.uWindGust.value.x=c}),a({id:"terrain.bankHeight",tab:"Terrain",label:"Bank height",min:.5,max:1.8,step:.01,value:1,onChange:c=>o.uGroundScale.value=c}),a({id:"cam.x",tab:"Camera",group:"Position",label:"Sideways",unit:"m",min:-30,max:30,step:.05,value:At.position[0]}),a({id:"cam.y",tab:"Camera",group:"Position",label:"Height",unit:"m",min:1.3,max:40,step:.05,value:At.position[1]}),a({id:"cam.z",tab:"Camera",group:"Position",label:"Forward and back",unit:"m",min:-40,max:40,step:.05,value:At.position[2]}),a({id:"cam.yaw",tab:"Camera",group:"Target",label:"Turn left and right",unit:"deg",min:-60,max:110,step:.1,value:At.yawDeg}),a({id:"cam.pitch",tab:"Camera",group:"Target",label:"Tilt up and down",unit:"deg",min:-20,max:45,step:.1,value:At.pitchDeg}),a({id:"cam.fov",tab:"Camera",group:"Lens",label:"Field of view",unit:"deg",min:15,max:75,step:.1,value:At.fovY}),a({id:"tools.quality",tab:"Quality",order:0,label:"Quality level (sets everything below)",type:"select",value:e.quality.name,options:["low","medium","high"],noReset:!0,hidden:!0}),a({id:"quality.pixelRatio",tab:"Quality",order:10,group:"Picture",label:"Picture size",min:.5,max:2,step:.05,value:e.quality.pixelRatio,hidden:!0}),a({id:"quality.msaa",tab:"Quality",order:10,group:"Picture",label:"Edge smoothing",type:"select",value:{0:"off",2:"2x",4:"4x"}[e.quality.msaa]||"off",options:["off","2x","4x"],hidden:!0}),a({id:"quality.temporal",tab:"Quality",order:10,group:"Picture",label:"Draw small, gather frames to full size",type:"toggle",value:e.quality.drawScale!==null}),a({id:"quality.drawScale",tab:"Quality",order:10,group:"Picture",label:"Drawn size before gathering",min:.4,max:1,step:.05,value:e.quality.drawScale??.7}),a({id:"quality.still",tab:"Quality",order:10,group:"Picture",label:"Paint land and mill bodies once",type:"toggle",value:!!e.quality.still})}return $s(qi);})();
