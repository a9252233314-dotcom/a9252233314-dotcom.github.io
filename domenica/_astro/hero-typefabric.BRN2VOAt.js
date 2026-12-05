import{CanvasTexture as e,DataTexture as t,Group as n,LinearFilter as r,LinearSRGBColorSpace as i,Matrix4 as a,Mesh as o,PerspectiveCamera as s,PlaneGeometry as c,Ray as l,Raycaster as u,RepeatWrapping as d,Scene as f,ShaderMaterial as p,Texture as m,TextureLoader as h,Vector2 as g,Vector3 as _,Vector4 as v,WebGLRenderer as y}from"./three.module.DL7lddbi.js";var b={plain:72,basket:96,twill:80,linen:120,canvas:64,boucle:150,velvet:260},x={plain:.05,basket:.06,twill:.08,linen:.05,canvas:.03,boucle:.16,velvet:.5},S={plain:.05,basket:.04,twill:.08,linen:.04,canvas:.09,boucle:0,velvet:0},C={plain:1.4,basket:1.8,twill:1.6,linen:1.3,canvas:1.5,boucle:2.2,velvet:.5},w=`#FBFAF7`,T=`
uniform vec2 uShape; uniform float uPad; uniform float uTime; uniform float uWave; uniform float uBend; uniform float uSeed;
varying vec2 vUv; varying vec2 vP; varying vec3 vN; varying vec3 vT; varying vec3 vB; varying vec3 vW;
void main() {
  vUv = uv;
  vec2 full = uShape + 2.0 * uPad;
  vec2 p = (uv - 0.5) * full;
  vP = p;
  // мягкое «дыхание» ткани: две медленные бегущие волны + изгиб карточки
  float k1 = 6.2831 / max(full.x * 1.25, 180.0);
  float k2 = 6.2831 / max(full.y * 1.6, 240.0);
  float ph = p.x * k1 + p.y * k2 * 0.6 + uTime * 0.7 + uSeed * 6.0;
  float ph2 = p.y * k2 - p.x * k1 * 0.4 - uTime * 0.45 + uSeed * 3.0;
  float z = uWave * (sin(ph) + 0.6 * sin(ph2));
  float dzdx = uWave * (cos(ph) * k1 - 0.6 * cos(ph2) * k1 * 0.4);
  float dzdy = uWave * (cos(ph) * k2 * 0.6 + 0.6 * cos(ph2) * k2);
  float hx = full.x * 0.5;
  float bx = p.x / hx;
  z -= uBend * bx * bx;
  dzdx -= uBend * 2.0 * bx / hx;
  vec4 wp = modelMatrix * vec4(p, z, 1.0);
  vW = wp.xyz;
  mat3 R = mat3(modelMatrix);
  vT = normalize(R * vec3(1.0, 0.0, 0.0));
  vB = normalize(R * vec3(0.0, 1.0, 0.0));
  vN = normalize(R * vec3(-dzdx, -dzdy, 1.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,ee=`
precision highp float;
uniform sampler2D uTex; uniform sampler2D uGlyph; uniform sampler2D uGlyphB; uniform sampler2D uLabel;
uniform float uHasGlyph; uniform vec2 uShape; uniform float uPad; uniform float uMorph; uniform float uRad; uniform float uCush;
uniform float uTexScale; uniform vec3 uColor; uniform vec3 uPaper; uniform float uSheen; uniform float uSpec; uniform float uWeaveK;
uniform float uAlpha; uniform float uSeed; uniform vec3 uLight; uniform vec2 uShadowOff; uniform float uShadowBlur; uniform float uShadowK;
uniform vec4 uGlyphRect; uniform float uPuff; uniform float uLabelMix; uniform float uZig; uniform float uSoft;
varying vec2 vUv; varying vec2 vP; varying vec3 vN; varying vec3 vT; varying vec3 vB; varying vec3 vW;

float rrect(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float hash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
// буква лежит в своём прямоугольнике внутри карточки (координаты в пикселях карточки)
vec2 gUv(vec2 p) { return (p - uGlyphRect.xy) / uGlyphRect.zw + 0.5; }
float inside01(vec2 uv) { return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); }
float glyphA(vec2 p) { vec2 uv = gUv(p); return uHasGlyph > 0.5 ? texture2D(uGlyph, uv).a * inside01(uv) : 0.0; }
float glyphB(vec2 p) { vec2 uv = gUv(p); return uHasGlyph > 0.5 ? texture2D(uGlyphB, uv).a * inside01(uv) : 0.0; }

// рельеф: у буквы — размытая маска (как набивка под тканью), у карточки — лёгкая «подушка» к краям
float shapeH(vec2 p, float k) {
  float g = glyphB(p);
  float d = rrect(p, uShape * 0.5, uRad);
  float c = smoothstep(0.0, uCush, -d);
  return mix(g, c, k);
}

void main() {
  vec2 full = uShape + 2.0 * uPad;
  vec2 p = vP;
  vec2 s = p / uShape + 0.5;
  float m = uMorph;
  float kc = uHasGlyph > 0.5 ? smoothstep(0.3, 0.95, m) : 1.0;

  float d = rrect(p, uShape * 0.5, uRad);
  float fw = max(fwidth(d), 1e-3);
  float cardA = clamp(0.5 - d / fw, 0.0, 1.0);

  // ---- форма: буква растягивается в карточку, по краям — бахрома из нитей (ткань «распускается»)
  float a = cardA;
  if (uHasGlyph > 0.5) {
    float gA = glyphA(p);
    float rf = clamp(0.5 - d / uSoft, 0.0, 1.0);
    float F = mix(gA, rf, m);
    float rows = floor(s.y * max(24.0, uShape.y / 5.0));
    float cols = floor(s.x * max(18.0, uShape.x / 5.0));
    float fray = ((hash(rows + uSeed * 31.0) - 0.5) + 0.6 * (hash(cols + uSeed * 17.0 + 50.0) - 0.5)) * 0.42 * sin(3.14159 * m);
    float thr = 0.5 + fray;
    float fwF = max(fwidth(F), 1e-3);
    a = smoothstep(thr - fwF, thr + fwF, F) * step(d, 0.5);
    a = max(a, cardA * smoothstep(0.9, 1.0, m));
  }

  // ---- рельеф и нормаль
  float e2 = 2.0;
  vec2 px = vec2(e2, 0.0), py = vec2(0.0, e2);
  float h0 = shapeH(p, kc);
  float hx = shapeH(p + px, kc) - shapeH(p - px, kc);
  float hy = shapeH(p + py, kc) - shapeH(p - py, kc);
  float kp = uPuff * mix(1.0, 0.45, kc);

  vec2 tuv = (p + full * 0.5) / uTexScale + uSeed;
  float t0 = texture2D(uTex, tuv).r;
  float e = 1.0 / 256.0;
  float wx = texture2D(uTex, tuv + vec2(e, 0.0)).r - texture2D(uTex, tuv - vec2(e, 0.0)).r;
  float wy = texture2D(uTex, tuv + vec2(0.0, e)).r - texture2D(uTex, tuv - vec2(0.0, e)).r;
  vec3 n = normalize(vN - vT * (hx * kp + wx * uWeaveK) - vB * (hy * kp + wy * uWeaveK));

  // ---- свет: мягкий рассеянный + ворс (бархат светлеет по краям) + слабый блик нити
  vec3 L = normalize(uLight - vW);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = dot(n, L);
  vec3 alb = uColor * mix(0.72, 1.06, t0);
  float diff = 0.5 + 0.6 * max(ndl, 0.0) + 0.1 * min(ndl, 0.0);
  float ao = mix(0.72, 1.0, smoothstep(0.0, 0.55, h0));
  vec3 col = alb * diff * ao;
  float rim = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.0);
  col += uSheen * (rim * 1.6 + 0.2 * pow(max(ndl, 0.0), 6.0)) * (uColor * 0.6 + 0.2);
  vec3 H = normalize(L + V);
  col += uSpec * pow(max(dot(n, H), 0.0), 30.0) * vec3(1.0, 0.97, 0.92);

  // ---- ярлык карточки: бумага ниже зубчатого края (как у образца, вырезанного ножницами-зигзаг)
  if (uLabelMix > 0.001) {
    float zig = abs(fract(s.x * uShape.x / uZig) - 0.5) * 2.0;
    float edgeY = 0.2 + zig * (uZig * 0.42 / uShape.y);
    float fy = max(fwidth(s.y), 1e-4);
    float inL = (1.0 - smoothstep(edgeY - fy, edgeY + fy, s.y)) * uLabelMix;
    vec3 paper = uPaper * (0.93 + 0.08 * max(dot(normalize(vN), L), 0.0));
    paper *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.035, edgeY - s.y)); // тень ткани на бумаге
    vec4 lt = texture2D(uLabel, s);
    paper = mix(paper, lt.rgb, lt.a);
    col = mix(col, paper, inL);
  }

  // ---- мягкая тень на бумаге / на карточках ниже
  float sg = glyphB(p - uShadowOff);
  float sd = rrect(p - uShadowOff, uShape * 0.5, uRad);
  float sc = 1.0 - smoothstep(-uShadowBlur, uShadowBlur, sd);
  float shA = mix(sg, sc, kc) * uShadowK;

  a *= uAlpha; shA *= uAlpha;
  vec3 shC = vec3(0.17, 0.12, 0.08);
  gl_FragColor = vec4(col * a + shC * shA * (1.0 - a), a + shA * (1.0 - a));
}`,te=e=>{let t=parseInt(e.slice(1),16);return new _((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)},E=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),D=(e,t,n)=>e+(t-e)*n,ne=(e,t,n)=>{let r=E((n-e)/(t-e));return r*r*(3-2*r)},re=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function O(O,k,A,ie){let ae=k.querySelector(`canvas.tf-canvas`),oe=O.querySelector(`[data-tf-region]`),se=O.querySelector(`[data-tf-word]`),j=ie.reduce,M=new y({canvas:ae,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`});M.outputColorSpace=i,M.setClearColor(0,0);let ce=new f,N=new s(30,1,10,2e4),P=new n;ce.add(P);let le=new c(1,1,30,40),ue=Math.min(8,M.capabilities.getMaxAnisotropy()),de=new h,fe={},pe=[];for(let e of A.cards){if(fe[e.weave])continue;let t=new m;fe[e.weave]=t,pe.push(de.loadAsync(A.tex[e.weave]).then(e=>{t.image=e.image,t.wrapS=t.wrapT=d,t.colorSpace=``,t.anisotropy=ue,t.needsUpdate=!0}))}let F=new t(new Uint8Array([0,0,0,0]),1,1);F.needsUpdate=!0;let me=te(w),he=[...A.word],I=Math.min(he.length,A.cards.length),L=A.cards.length,ge=he.slice(0,I).map((e,t)=>I>1?Math.round(t*(L-1)/(I-1)):Math.floor(L/2)),_e=[...Array(L).keys()].filter(e=>!ge.includes(e)),R=A.cards.map((e,t)=>{let n=t<I,r=t*.6180339%1*7.3+.37,i=new p({vertexShader:T,fragmentShader:ee,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,uniforms:{uTex:{value:fe[e.weave]},uGlyph:{value:F},uGlyphB:{value:F},uLabel:{value:F},uHasGlyph:{value:+!!n},uShape:{value:new g(100,100)},uPad:{value:20},uMorph:{value:+!n},uRad:{value:4},uCush:{value:20},uTexScale:{value:b[e.weave]},uColor:{value:te(e.hex)},uPaper:{value:me},uSheen:{value:x[e.weave]},uSpec:{value:S[e.weave]},uWeaveK:{value:C[e.weave]},uAlpha:{value:1},uSeed:{value:r},uLight:{value:new _(0,0,600)},uShadowOff:{value:new g(0,-10)},uShadowBlur:{value:12},uShadowK:{value:.3},uGlyphRect:{value:new v(0,0,1,1)},uSoft:{value:60},uPuff:{value:8},uLabelMix:{value:0},uZig:{value:8},uTime:{value:0},uWave:{value:0},uBend:{value:0}}}),a=new o(le,i);a.frustumCulled=!1,P.add(a);let s=t-I;return{c:e,i:t,letter:n?he[t]:null,slot:n?ge[t]:_e[s],seed:r,flip:t%2?1:-1,delay:n?.02+t*.05:.14+s*.055,dur:n?.5:.42,mesh:a,mat:i,glyph:null,glyphB:null,label:null,s:{x:0,y:0,z:0,rot:0,sc:1,pad:20},e:{x:0,y:0,z:0,rot:0,sc:1,pad:20},hov:0,ink:{w:100,h:100},t:0}}),z=1,B=1,ve=0,ye=0,be=69,V=1,H=100,U=140,xe=30,Se=()=>getComputedStyle(se).fontFamily;function Ce(t,n,i){let a=Math.round(n*.14),o=i.actualBoundingBoxLeft+i.actualBoundingBoxRight,s=i.actualBoundingBoxAscent+i.actualBoundingBoxDescent,c=Math.min(1,H*.9/o,U*.86/s),l=Math.ceil((o+a*2)*V),u=Math.ceil((s+a*2)*V),d=()=>{let e=document.createElement(`canvas`);return e.width=l,e.height=u,e},f=d(),p=d(),m=f.getContext(`2d`),h=p.getContext(`2d`),g=`600 ${n*V}px ${Se()}`;m.font=g,h.font=g;let _=(a+i.actualBoundingBoxLeft)*V,v=(a+i.actualBoundingBoxAscent)*V;m.fillStyle=`#fff`,m.fillText(t.letter,_,v);let y=3e4;h.fillStyle=`#fff`,h.shadowColor=`#fff`,h.shadowBlur=n*.06*V,h.shadowOffsetX=y,h.fillText(t.letter,_-y,v),t.glyph?.dispose(),t.glyphB?.dispose();let b=new e(f),x=new e(p);for(let e of[b,x])e.generateMipmaps=!1,e.minFilter=r,e.colorSpace=``;t.glyph=b,t.glyphB=x;let S=t.mat.uniforms;S.uGlyph.value=b,S.uGlyphB.value=x;let C=(o+a*2)*c,w=(s+a*2)*c;return S.uGlyphRect.value.set(0,0,C,w),t.ink={w:o*c,h:s*c},{s0:c,padStart:Math.max(xe,(C-H)/2+4,(w-U)/2+4)}}function we(t,n,i){let a=Math.min(2,(devicePixelRatio||1)*1.25),o=document.createElement(`canvas`);o.width=Math.ceil(n*a),o.height=Math.ceil(i*a);let s=o.getContext(`2d`);s.scale(a,a);let c=i*.2,l=i-c,u=Math.max(8,n*.075),d=`#23201C`;if(i>230){s.fillStyle=d,s.font=`600 ${i*.082}px "Cormorant Garamond", Georgia, serif`,s.textBaseline=`alphabetic`,s.fillText(t.c.name,u,l+c*.56),s.font=`600 ${i*.036}px Manrope, system-ui, sans-serif`,s.textAlign=`right`,s.fillText(t.c.code,n-u,l+c*.56),s.textAlign=`left`,s.fillStyle=`#7A7268`,s.font=`500 ${i*.03}px Manrope, "Noto Sans Armenian", system-ui, sans-serif`;try{s.letterSpacing=`${(i*.004).toFixed(1)}px`}catch{}s.fillText(t.c.weaveName.toUpperCase(),u,l+c*.82)}else s.fillStyle=d,s.font=`600 ${Math.max(11,i*.1)}px "Cormorant Garamond", Georgia, serif`,s.textBaseline=`middle`,s.fillText(t.c.name,u*.8,l+c*.55),s.font=`600 ${Math.max(8,i*.05)}px Manrope, system-ui, sans-serif`,s.textAlign=`right`,s.fillText(t.c.code,n-u*.8,l+c*.55);t.label?.dispose();let f=new e(o);f.generateMipmaps=!1,f.minFilter=r,f.colorSpace=``,t.label=f,t.mat.uniforms.uLabel.value=f}function Te(){z=Math.max(1,k.clientWidth),B=Math.max(1,k.clientHeight);let e=Math.min(2,devicePixelRatio||1);z*B*e*e>52e5&&(e=Math.max(1,Math.sqrt(52e5/(z*B)))),V=Math.min(1.6,e),M.setPixelRatio(e),M.setSize(z,B,!1),N.aspect=z/B,N.position.set(0,0,B/2/Math.tan(15*Math.PI/180)),N.near=10,N.far=N.position.z*4,N.updateProjectionMatrix(),be=parseFloat(getComputedStyle(k).top)||0;let t=k.getBoundingClientRect(),n=oe.getBoundingClientRect(),r=n.left-t.left+n.width/2,i=n.top-t.top+n.height/2;P.position.set(r-z/2,B/2-i,0);let a=z<700,o=Math.max(120,Math.min(n.height*(a?.86:.84),n.width*(a?.5:.4),470)),s=o*.72,c=Math.abs(o-ye)/Math.max(1,ye)>.03;H=s,U=o,xe=Math.round(Math.max(26,o*.12));let l=o*(a?2.4:3.1),u=Math.min(n.width*(a?.98:.9),s*L*.9)-s,d=Math.asin(E(u/2/l,0,.8)),f=l*(1-Math.cos(d))/2;R.forEach(e=>{let t=L>1?D(-d,d,e.slot/(L-1)):0;e.e={x:l*Math.sin(t),y:f-l+l*Math.cos(t),z:e.slot*.5,rot:-t,sc:1,pad:xe},e.mat.uniforms.uShape.value.set(s,o),e.letter||(e.s={x:0,y:-o*.05,z:-320,rot:0,sc:.5,pad:xe},e.ink={w:s,h:o}),(c||!e.label)&&we(e,s,o)}),ye=o;let p=parseFloat(getComputedStyle(se).fontSize)||200,m=se.children,h=c||Math.abs(p-ve)/Math.max(1,ve)>.01,g=document.createElement(`canvas`).getContext(`2d`);g.font=`600 ${p}px ${Se()}`;let _=n.left+n.width/2,v=n.top+n.height/2;R.forEach(e=>{if(!e.letter)return;let t=m[e.i].getBoundingClientRect(),n=g.measureText(e.letter),r=t.top+n.fontBoundingBoxAscent,i=t.left+(n.actualBoundingBoxRight-n.actualBoundingBoxLeft)/2,a=r+(n.actualBoundingBoxDescent-n.actualBoundingBoxAscent)/2;if(h||!e.glyph){let t=Ce(e,p,n);e.s={x:i-_,y:-(a-v),z:0,rot:0,sc:1/t.s0,pad:t.padStart}}else e.s.x=i-_,e.s.y=-(a-v)}),ve=p}let W={x:0,y:0,in:!1,nx:0,ny:0},G=new _(-z*.2,B*.3,700),K={x:0,y:0},q=0,J=0,Y=0,Ee=()=>{let e=O.getBoundingClientRect(),t=Math.max(1,O.offsetHeight-k.offsetHeight);J=E((be-e.top)/t)},De=e=>{if(e.pointerType!==`mouse`)return;let t=k.getBoundingClientRect();W.x=e.clientX-t.left,W.y=e.clientY-t.top,W.in=!0,W.nx=W.x/z*2-1,W.ny=W.y/B*2-1,Q()},Oe=()=>{W.in=!1},ke=new u,Ae=new g,je=new a,X=new l;function Me(e,t){Ae.set(e/z*2-1,-(t/B)*2+1),ke.setFromCamera(Ae,N);let n=-1,r=-1;for(let e of R){if(e.mat.uniforms.uAlpha.value<.5||(je.copy(e.mesh.matrixWorld).invert(),X.copy(ke.ray).applyMatrix4(je),Math.abs(X.direction.z)<1e-6))continue;let t=-X.origin.z/X.direction.z;if(t<0)continue;let i=X.origin.x+X.direction.x*t,a=X.origin.y+X.direction.y*t,o=e.letter&&e.t<.5?e.ink.w/2:H/2,s=e.letter&&e.t<.5?e.ink.h/2:U/2;Math.abs(i)<=o&&Math.abs(a)<=s&&e.mesh.renderOrder>r&&(n=e.i,r=e.mesh.renderOrder)}return n}let Ne=()=>q>.8,Pe=e=>{if(!Ne()||e.target.closest(`a, button`))return;let t=k.getBoundingClientRect(),n=Me(e.clientX-t.left,e.clientY-t.top);n>=0&&(location.href=R[n].c.href)};function Fe(e){j||(q+=(J-q)*(1-Math.exp(-e*7)),Math.abs(J-q)<1e-4&&(q=J)),O.classList.toggle(`is-book`,q>.78);let t=W.in&&!j?new _(W.x-z/2,B/2-W.y,Math.max(420,B*.55)):new _(z*.28*Math.sin(Y*.22)-z*.08,B*.3+B*.08*Math.cos(Y*.31),Math.max(560,B*.8));j&&t.set(-z*.22,B*.34,Math.max(600,B*.8)),G.lerp(t,j?1:1-Math.exp(-e*4));let n=W.in&&!j?-W.ny*.07:0,r=W.in&&!j?W.nx*.1:0;K.x+=(n-K.x)*(1-Math.exp(-e*3)),K.y+=(r-K.y)*(1-Math.exp(-e*3)),P.rotation.set(K.x,K.y,0),P.updateMatrixWorld(!0);let i=W.in&&!j?Me(W.x,W.y):-1;k.style.cursor=i>=0&&Ne()?`pointer`:``;let a=P.position;for(let t of R){let n=t.mat.uniforms,r=E((q-t.delay)/t.dur),o=re(r);t.t=o,t.hov+=(+(i===t.i)-t.hov)*(1-Math.exp(-e*9));let s=t.letter?ne(.06,.82,r):1,c=ne(0,.85,r),l=Math.sin(Math.PI*o),u=H,d=U,f=D(t.s.pad,t.e.pad,c),p=D(t.s.sc,t.e.sc,c),m=D(t.s.rot,t.e.rot,o),h=t.hov*(o>.95?d*.1:0),g=t.letter&&!j?Math.sin(Y*.8+t.seed*5)*3*(1-o):0;t.mesh.position.set(D(t.s.x,t.e.x,o)-Math.sin(m)*h,D(t.s.y,t.e.y,o)+Math.cos(m)*h+g+l*d*.05,D(t.s.z,t.e.z,o)+l*Math.min(150,B*.14)+t.hov*40),t.mesh.scale.set(p,p,1),t.mesh.rotation.set(-l*.16,l*.32*t.flip+(t.letter?(1-o)*K.y*.6:0),m),t.mesh.renderOrder=i===t.i&&o>.95?100:t.letter&&o<.5?20+t.i:t.slot,n.uPad.value=f,n.uMorph.value=s,n.uRad.value=Math.min(u,d)*.025,n.uSoft.value=Math.min(u,d)*.3,n.uCush.value=Math.min(u,d)*.07;let _=E(ve/460,.45,1.15),v=E(d/440,.4,1);n.uTexScale.value=b[t.c.weave]*(t.letter?D(_,v,c):v)/p,n.uAlpha.value=t.letter?1:ne(0,.3,r),n.uLabelMix.value=ne(.8,1,r),n.uZig.value=Math.max(5,d*.022),n.uTime.value=j?1.3:Y,n.uWave.value=t.letter?D(9,2.2,o):2.2,n.uBend.value=D(0,Math.min(14,d*.035),o)*(1+l*2),n.uPuff.value=t.letter?11+t.hov*4:7,n.uLight.value.copy(G);let y=a.x+t.mesh.position.x,x=a.y+t.mesh.position.y,S=Math.max(0,t.mesh.position.z)+30,C=y-G.x,w=x-G.y,T=Math.hypot(C,w)||1,ee=E(T/900,.25,1)*(S*.14+6);C=C/T*ee,w=w/T*ee-6;let te=Math.cos(-m),O=Math.sin(-m);n.uShadowOff.value.set((C*te-w*O)/p,(C*O+w*te)/p),n.uShadowBlur.value=(10+S*.07+d*.02)/p,n.uShadowK.value=t.letter?D(.34,.3,o):.3}}let Ie=0,Le=!1,Re=0,Z=!1,ze=!1,Be=()=>{let e=O.getBoundingClientRect();return e.bottom>0&&e.top<innerHeight};function Ve(e){if(Z)return;if(document.hidden||!Be()){Le=!1;return}let t=Math.min(.05,(e-Re)/1e3||.016);Re=e,Y+=t,Ee(),Fe(t),M.render(ce,N),ze||(ze=!0,O.classList.add(`tf-gl`)),Ie=requestAnimationFrame(Ve)}function Q(){Z||j||Le||document.hidden||!Be()||(Le=!0,Re=performance.now(),Ie=requestAnimationFrame(Ve))}function He(){Z||(Ee(),Fe(0),M.render(ce,N),ze||(ze=!0,O.classList.add(`tf-gl`)))}let Ue=()=>Q(),We=()=>{document.hidden||Q()},Ge=()=>{Te(),j?He():Q()};function $(){if(!Z){Z=!0,cancelAnimationFrame(Ie),removeEventListener(`scroll`,Ue),document.removeEventListener(`visibilitychange`,We),removeEventListener(`pagehide`,$),O.removeEventListener(`tf:fit`,Ge),k.removeEventListener(`pointermove`,De),k.removeEventListener(`pointerleave`,Oe),k.removeEventListener(`click`,Pe);for(let e of R)e.glyph?.dispose(),e.glyphB?.dispose(),e.label?.dispose(),e.mat.dispose();Object.values(fe).forEach(e=>e.dispose()),F.dispose(),le.dispose(),M.dispose(),M.forceContextLoss?.()}}return Promise.all(pe).then(()=>Z?$:(Te(),addEventListener(`pagehide`,$),O.addEventListener(`tf:fit`,Ge),document.addEventListener(`visibilitychange`,We),j?(He(),$):(addEventListener(`scroll`,Ue,{passive:!0}),k.addEventListener(`pointermove`,De),k.addEventListener(`pointerleave`,Oe),k.addEventListener(`click`,Pe),Ee(),q=J,Q(),$)))}export{O as initTypeFabric};