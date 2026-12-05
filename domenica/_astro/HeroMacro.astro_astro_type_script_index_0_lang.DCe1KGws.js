import{t as e}from"./preload-helper.Dah0eNkD.js";var t={plain:0,canvas:0,linen:0,boucle:0,velvet:0,basket:1,twill:2},n=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),r=(e,t,r)=>{let i=n((r-e)/(t-e));return i*i*(3-2*i)},i=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,a=(e,t,n)=>e+(t-e)*n;function o(o){if(o.dataset.hmMounted)return;o.dataset.hmMounted=`1`;let u=JSON.parse(o.dataset.state||`{}`),d=o.querySelector(`.hm-stage`),p=o.querySelector(`.hm-canvas`),m=o.querySelector(`.hm-fallback .swatch`),h=[...o.querySelectorAll(`.hm-dot`)],g=[...o.querySelectorAll(`.hm-steps li[data-step]`)],_=o.querySelector(`.hm-hint`),v=o.querySelector(`[data-code]`),y=o.querySelector(`[data-stock]`),b=o.querySelector(`[data-dot]`),x=o.querySelector(`.hm-name`),S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ee=matchMedia(`(pointer: coarse)`).matches;ee&&(_.textContent=_.dataset.hintTouch||_.textContent),u.start;let C=()=>{},w=e=>{let t=u.colors[e];h.forEach((t,n)=>t.setAttribute(`aria-pressed`,n===e?`true`:`false`)),v.textContent=t.code,y.textContent=u.stock[t.stock],b.className=`stock-dot ${t.stock}`,x.href=`${x.dataset.base}?color=${t.code}`,m?.style.setProperty(`--hex`,t.hex),C(e)};h.forEach(e=>e.addEventListener(`click`,()=>w(Number(e.dataset.i))));let T=document.createElement(`canvas`);if(!(T.getContext(`webgl2`)||T.getContext(`webgl`))){o.classList.add(`hm-static`,`hm-nogl`);return}S&&o.classList.add(`hm-static`);let E=()=>e(()=>import(`./three.module.DL7lddbi.js`).then(e=>D(e)),[]).catch(e=>{console.warn(`[hero-macro]`,e),o.classList.add(`hm-static`,`hm-nogl`)});`requestIdleCallback`in window?window.requestIdleCallback(E,{timeout:900}):setTimeout(E,200);function D(e){let m;try{m=new e.WebGLRenderer({canvas:p,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{o.classList.add(`hm-static`,`hm-nogl`);return}m.toneMapping=e.NeutralToneMapping,m.toneMappingExposure=1,m.shadowMap.enabled=!0,m.shadowMap.type=e.PCFShadowMap,m.setClearColor(0,0);let h=Math.min(window.devicePixelRatio||1,2);m.setPixelRatio(h);let v=new e.Scene,y=new e.Group;y.scale.setScalar(100),v.add(y);let b=new e.PerspectiveCamera(30,1,.001,100),x=new e.PMREMGenerator(m),w=x.fromScene(c(e),.03).texture;v.environment=w;let T=new e.Color(u.colors[u.start].hex),E={uColPrev:{value:T.clone()},uColNext:{value:T.clone()},uWaveO:{value:new e.Vector3},uWaveR:{value:0},uWaveSoft:{value:1},uRevO:{value:new e.Vector3},uRevR:{value:0},uRevSoft:{value:12},uCalico:{value:new e.Color(`#E7E0D2`)},uPeriod:{value:.26},uWeave:{value:t[u.weave]??0},uLampPos:{value:new e.Vector3(0,1,0)},uFocus:{value:1},uAperture:{value:0},uSw:{value:new e.Vector4(0,0,0,.13)},uSwY:{value:0},uSwFade:{value:0}},D=f(e,E,!1),te=f(e,E,!0),ne=new e.MeshStandardMaterial({color:`#2E241D`,roughness:.55,metalness:0}),re=new e.Group;y.add(re);let ie=[],O=(t,n,r,i,a,o=0)=>{let s=new e.Mesh(t,n);return s.position.set(r,i,a),s.rotation.x=o,s.castShadow=!0,s.receiveShadow=!0,re.add(s),ie.push(s),s};O(s(e,1.1,.035,.44,.02,[0,0,0]),ne,0,.04,-.02),O(s(e,1.16,.115,.5,.05,[.004,.006,.01]),D,0,.19,0),O(s(e,.12,.17,.5,.07,[.012,.012,.012]),D,-1.04,.47,0),O(s(e,.12,.17,.5,.07,[.012,.012,.012]),D,1.04,.47,0),O(s(e,.92,.18,.11,.06,[.006,.008,.016]),D,0,.48,-.39);let k={hx:.455,hy:.075,hz:.38,r:.06,b:.022,y:.38,z:.1},ae=s(e,k.hx,k.hy,k.hz,k.r,[.012,k.b,.014]);O(ae,D,-.459,k.y,k.z),O(ae,D,.459,k.y,k.z);let oe=s(e,.45,.22,.1,.08,[.012,.014,.035]);O(oe,D,-.459,.66,-.22,-.2),O(oe,D,.459,.66,-.22,-.2);let A=new e.Vector3(.4,0,.16),se=-.16,j=.13,ce=(e,t)=>{let r=n((e-.459)/k.hx,-1,1),i=n((t-k.z)/k.hz,-1,1);return k.y+k.hy+k.b*(1-r*r)*(1-i*i)};A.y=ce(A.x,A.z)+.0035;let M=new e.PlaneGeometry(j*2.02,j*2.02,48,48);M.rotateX(-Math.PI/2);{let e=M.attributes.position,t=Math.cos(se),n=Math.sin(se);for(let r=0;r<e.count;r++){let i=e.getX(r),a=e.getZ(r),o=A.x+i*t+a*n,s=A.z-i*n+a*t,c=Math.max(0,(i+a)/(j*2)-.55),l=ce(o,s)+.0035+c*c*.05;e.setXYZ(r,o,l,s)}M.computeVertexNormals()}let N=new e.Mesh(M,te);N.castShadow=!0,N.receiveShadow=!0,y.add(N),E.uSw.value.set(A.x*100,A.z*100,se,j*100),E.uSwY.value=A.y*100,E.uRevO.value.copy(A).multiplyScalar(100),E.uWaveO.value.copy(A).multiplyScalar(100);let P=new e.Mesh(new e.PlaneGeometry(40,40),new e.ShadowMaterial({opacity:.16,color:`#3a2c20`}));P.rotation.x=-Math.PI/2,P.receiveShadow=!0,y.add(P);let F=new e.Mesh(new e.PlaneGeometry(3.2,1.7),new e.MeshBasicMaterial({map:l(e),transparent:!0,depthWrite:!1,opacity:0}));F.rotation.x=-Math.PI/2,F.position.set(0,.002,0),y.add(F);let I=new e.DirectionalLight(`#FFF4E6`,0);I.position.set(-240,420,300),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),Object.assign(I.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:50,far:1200}),I.shadow.bias=-4e-4,I.shadow.normalBias=1.5,I.shadow.radius=5,v.add(I,I.target);let L=new e.PointLight(`#FFD9B0`,0,0,2);v.add(L);let le=new e.DirectionalLight(`#C9D6FF`,0);le.position.set(200,120,-300),v.add(le);let ue=new e.Raycaster,de=new e.Plane(new e.Vector3(0,1,0),-A.y*100),R=new e.Vector2(.35,.1),z=!1,fe=0,pe=A.clone().multiplyScalar(100),B=pe.clone(),me=pe.clone(),V=0,H=0,U={on:!1,r:0,speed:1,max:1},W=0,G=0,K=0,q=!1,J=!1,he=performance.now(),Y=0,X=!1,ge=new e.Vector3(0,.4,.02),_e=new e.Vector3,ve=new e.Vector3,ye=new e.Color(`#15120F`),be=new e.Color(`#F4F1EB`),xe=new e.Color,Se=0,Z=0,Ce=new URLSearchParams(location.search).get(`hm`),we=Ce===null?null:n(Number(Ce)||0);C=t=>{let n=new e.Color(u.colors[t].hex);E.uColPrev.value.copy(Te()),E.uColNext.value.copy(n);let i=De(H);E.uWaveO.value.copy(H<.3?B:pe),E.uWaveSoft.value=100*Math.max(.004,i*.18),U={on:!0,r:0,speed:100*(i*1.1+.25*r(.3,.8,H)),max:100*(i*3+3.2*r(.25,.7,H))},S&&(E.uColPrev.value.copy(n),U.on=!1,E.uWaveR.value=0),$()};function Te(){return U.on?E.uColPrev.value.clone().lerp(E.uColNext.value,.5):E.uColNext.value.clone()}let Q=[{p:0,d:.034,el:44,az:-14,k:0},{p:.3,d:.78,el:50,az:-8,k:0},{p:.74,d:-1,el:15,az:-30,k:1},{p:1,d:-1,el:13,az:-24,k:1}];function Ee(){let e=W/Math.max(1,G),t=b.fov*Math.PI/180,n=2*Math.atan(Math.tan(t/2)*e),r=1.38/Math.tan(n/2),i=.95/Math.tan(t/2);return Math.max(r,i,4.2)*(X?1.02:1)}function De(e){return Oe(e).d}function Oe(e){let t=0;for(;t<Q.length-2&&e>Q[t+1].p;)t++;let o=Q[t],s=Q[t+1],c=i(n((e-o.p)/(s.p-o.p))),l=o.d<0?Ee():o.d,u=s.d<0?Ee():s.d;return{d:Math.exp(a(Math.log(l),Math.log(u),c)),el:a(o.el,s.el,c),az:a(o.az,s.az,c),k:a(o.k,s.k,t===1?r(.05,.85,c):c)}}function ke(){let e=d.getBoundingClientRect();W=Math.max(1,Math.round(e.width)),G=Math.max(1,Math.round(e.height)),X=W<760,m.setSize(W,G,!1),b.aspect=W/G,b.fov=X?40:30,b.updateProjectionMatrix(),$()}function Ae(){if(S){V=0;return}if(we!==null){V=we;return}let e=o.getBoundingClientRect(),t=e.height-d.offsetHeight;V=t>0?n(-e.top/t):0}function je(e){if(K=0,J)return;let t=Math.min(.05,(e-he)/1e3);he=e,Y+=t,Ae(),H+=(V-H)*(1-Math.exp(-t*7)),Math.abs(V-H)<1e-4&&(H=V);let n=Oe(H),s=n.d;_e.copy(A).lerp(ge,n.k);let c=n.el*Math.PI/180,l=n.az*Math.PI/180,u=z?1:.4,d=l+R.x*.05*u,f=c+R.y*.03*u;ve.set(Math.sin(d)*Math.cos(f),Math.sin(f),Math.cos(d)*Math.cos(f)).multiplyScalar(s).add(_e).multiplyScalar(100),b.position.copy(ve),b.near=100*Math.max(4e-4,s*.05),b.far=100*(s*20+20),b.lookAt(_e.multiplyScalar(100));let p=1-r(.02,.16,H);if(b.filmOffset=X?0:-b.filmGauge*.17*(1-r(0,.3,H)),b.updateProjectionMatrix(),b.updateMatrixWorld(),!z||Y-fe>6){let e=Math.sin(Y*.31)*.6+.2,t=Math.cos(Y*.23)*.35-.05;Me.set(X?e*.5:.25+e*.45,X?-.2+t*.5:t),ue.setFromCamera(Me,b)}else ue.setFromCamera(R,b);ue.ray.intersectPlane(de,Ne)&&me.copy(Ne),S?B.copy(me):B.lerp(me,1-Math.exp(-t*(z?6:2.5)));let y=100*Math.max(.006,s*.3);L.position.set(B.x-y*.25,B.y+y,B.z-y*.35);let x=1-r(.2,.5,H);L.intensity=9*y*y*x,L.visible=x>.001,E.uLampPos.value.copy(L.position);let C=r(.28,.66,H);v.environmentIntensity=a(.05,.72,C),I.intensity=a(0,2.8,r(.3,.72,H)),le.intensity=.25*(1-C),I.target.position.set(0,30,0),xe.copy(ye).lerp(be,r(.3,.64,H)),P.visible=H>.15,P.material.opacity=.16*C,F.material.opacity=.55*C,E.uFocus.value=s*100,E.uAperture.value=100*s*.2*(1-r(.04,.3,H)),E.uRevR.value=100*a(0,3,i(r(.46,.8,H))),E.uRevSoft.value=16,E.uSwFade.value=r(.8,.92,H),N.visible=E.uSwFade.value<.999,U.on&&(U.r+=U.speed*t*1.4+U.r*t*1.2,E.uWaveR.value=U.r,U.r>U.max&&(U.on=!1,E.uColPrev.value.copy(E.uColNext.value),E.uWaveR.value=0));let w=r(.3,.6,H);o.style.setProperty(`--hm-bg`,`#${xe.getHexString()}`),o.style.setProperty(`--hm-p`,H.toFixed(4)),o.style.setProperty(`--hm-intro`,p.toFixed(3)),o.classList.toggle(`is-light`,w>.5),o.classList.toggle(`intro-gone`,p<.02);let T=H<.22?0:H<.62?1:2;g.forEach((e,t)=>e.classList.toggle(`on`,t===T));let D=T===2?_.dataset.hintPick:ee?_.dataset.hintTouch:_.dataset.hintMouse;if(_.textContent!==D&&(_.textContent=D||``),m.render(v,b),o.classList.contains(`gl-ready`)||o.classList.add(`gl-ready`),Se+=t,Z++,Z>=40){let e=Se/Z;Se=0,Z=0,e>.024&&h>1&&(h=Math.max(1,h-.25),m.setPixelRatio(h),m.setSize(W,G,!1))}S?q=!1:Pe()?Fe():q=!1}let Me=new e.Vector2,Ne=new e.Vector3;function Pe(){if(document.hidden)return!1;let e=o.getBoundingClientRect();return e.bottom>0&&e.top<innerHeight}function Fe(){q=!0,K||=requestAnimationFrame(je)}function $(){J||(S?K||=requestAnimationFrame(je):!q&&Pe()&&(he=performance.now(),Fe()))}let Ie=e=>{if(S)return;let t=d.getBoundingClientRect();R.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),z=!0,fe=Y},Le=()=>{z=!1},Re=()=>$(),ze=()=>{document.hidden||$()};d.addEventListener(`pointermove`,Ie,{passive:!0}),d.addEventListener(`pointerdown`,Ie,{passive:!0}),d.addEventListener(`pointerleave`,Le),addEventListener(`scroll`,Re,{passive:!0}),addEventListener(`resize`,ke),document.addEventListener(`visibilitychange`,ze);let Be=new ResizeObserver(ke);Be.observe(d),ke(),Ae(),H=V,$();function Ve(){J||(J=!0,K&&cancelAnimationFrame(K),d.removeEventListener(`pointermove`,Ie),d.removeEventListener(`pointerdown`,Ie),d.removeEventListener(`pointerleave`,Le),removeEventListener(`scroll`,Re),removeEventListener(`resize`,ke),document.removeEventListener(`visibilitychange`,ze),Be.disconnect(),v.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map?.dispose?.(),e.dispose()}))}),w.dispose(),x.dispose(),m.dispose())}addEventListener(`pagehide`,e=>{e.persisted||Ve()},{once:!0}),document.addEventListener(`astro:before-swap`,Ve,{once:!0})}}function s(e,t,n,r,i,a){let o=[t,n,r],s=o.map(e=>Math.max(1e-4,e-i)),c=(e,t,n,r)=>{let i=[];for(let r=0;r<n;r++){let a=r/n*Math.PI/2;i.push(-t-(e-t)*Math.cos(a))}for(let e=0;e<=r;e++)i.push(-t+2*t*e/r);for(let r=1;r<=n;r++){let a=Math.PI/2-r/n*Math.PI/2;i.push(t+(e-t)*Math.cos(a))}return i},l=[],u=[],d=[],f=[0,0,0],p=[0,0,0],m=[0,0,0];for(let e=0;e<3;e++)for(let t of[-1,1]){let n=(e+1)%3,r=(e+2)%3,h=c(o[n],s[n],5,Math.max(4,Math.round(o[n]*40))),g=c(o[r],s[r],5,Math.max(4,Math.round(o[r]*40))),_=l.length/3;for(let c=0;c<g.length;c++)for(let d=0;d<h.length;d++){f[e]=t*o[e],f[n]=h[d],f[r]=g[c];for(let e=0;e<3;e++)p[e]=Math.min(s[e],Math.max(-s[e],f[e]));let _=f[0]-p[0],v=f[1]-p[1],y=f[2]-p[2],b=Math.hypot(_,v,y)||1;_/=b,v/=b,y/=b,m[0]=p[0]+_*i,m[1]=p[1]+v*i,m[2]=p[2]+y*i;let x=Math.min(1,Math.abs(m[n]/s[n])),S=Math.min(1,Math.abs(m[r]/s[r])),ee=a[e]*(1-x*x)*(1-S*S);m[e]+=t*ee;let C=(Math.abs(f[n])-s[n])/(o[n]-s[n]),w=(Math.abs(f[r])-s[r])/(o[r]-s[r]);l.push(m[0],m[1],m[2]),u.push(Math.max(0,Math.min(1,Math.max(C,w))))}let v=h.length;for(let e=0;e<g.length-1;e++)for(let n=0;n<v-1;n++){let r=_+e*v+n,i=r+1,a=r+v,o=a+1;t>0?d.push(r,i,o,r,o,a):d.push(r,o,i,r,a,o)}}let h=new Map,g=[],_=[],v=[];for(let e=0;e<l.length/3;e++){let t=`${Math.round(l[e*3]*1e5)},${Math.round(l[e*3+1]*1e5)},${Math.round(l[e*3+2]*1e5)}`,n=h.get(t);n===void 0?(n=_.length/3,h.set(t,n),_.push(l[e*3],l[e*3+1],l[e*3+2]),v.push(u[e])):v[n]=Math.max(v[n],u[e]),g.push(n)}let y=new e.BufferGeometry;return y.setAttribute(`position`,new e.Float32BufferAttribute(_,3)),y.setAttribute(`aEdge`,new e.Float32BufferAttribute(v,1)),y.setIndex(d.map(e=>g[e])),y.computeVertexNormals(),y}function c(e){let t=new e.Scene,n=new e.Mesh(new e.BoxGeometry(10,6,10),new e.MeshBasicMaterial({color:`#8f877c`,side:e.BackSide}));n.position.y=2.5,t.add(n);let r=(n,r,i,a,o,s,c,l=0)=>{let u=new e.Mesh(new e.PlaneGeometry(n,r),new e.MeshBasicMaterial({color:i,side:e.DoubleSide}));u.position.set(a,o,s),u.rotation.set(l,c,0),t.add(u)};r(5,5,`#fff6ea`,0,5.4,0,0,Math.PI/2),r(3,3.5,`#ffe9d2`,-4.9,2.6,1,Math.PI/2),r(3,2.5,`#e9eef8`,4.9,2.2,-1.5,-Math.PI/2),r(4,2,`#f4ece0`,0,2.2,4.9,Math.PI);let i=new e.Mesh(new e.PlaneGeometry(10,10),new e.MeshBasicMaterial({color:`#cbbfae`}));return i.rotation.x=-Math.PI/2,i.position.y=-.4,t.add(i),t}function l(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(128,64,4,128,64,124);r.addColorStop(0,`rgba(40,30,22,0.75)`),r.addColorStop(.45,`rgba(40,30,22,0.35)`),r.addColorStop(1,`rgba(40,30,22,0)`),n.setTransform(1,0,0,.5,0,32),n.fillStyle=r,n.fillRect(0,-64,256,256);let i=new e.CanvasTexture(t);return i.colorSpace=e.SRGBColorSpace,i}var u=`
uniform vec3 uColPrev; uniform vec3 uColNext;
uniform vec3 uWaveO; uniform float uWaveR; uniform float uWaveSoft;
uniform vec3 uRevO; uniform float uRevR; uniform float uRevSoft;
uniform vec3 uCalico;
uniform float uPeriod; uniform float uWeave;
uniform vec3 uLampPos;
uniform float uFocus; uniform float uAperture;
uniform vec4 uSw; uniform float uSwY; uniform float uSwFade;
varying vec3 vWPos; varying vec3 vWNrm; varying float vEdge;

float hm_h2(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hm_n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hm_h2(i), hm_h2(i+vec2(1,0)), f.x), mix(hm_h2(i+vec2(0,1)), hm_h2(i+vec2(1,1)), f.x), f.y); }

// какая нить сверху в перекрытии: 1 — основа (идёт вдоль y), 0 — уток
float hm_over(vec2 c){
  if (uWeave < 0.5) return mod(c.x + c.y, 2.0);                          // полотняное
  if (uWeave < 1.5) return mod(floor(c.x * .5) + floor(c.y * .5), 2.0);  // рогожка 2×2
  return step(mod(c.x - c.y, 4.0), 1.5);                                 // диагональ 2/2
}

// Рельеф плетения в единицах шага нити.
// info: x — основа(1)/уток(0), y — поперёк нити −1..1, z — номер нити, w — фаза волокна
float hm_weave(vec2 p, float fib, out vec4 info){
  vec2 c = floor(p); vec2 f = p - c - 0.5;
  float o  = hm_over(c);
  float oy = hm_over(c + vec2(0., f.y < 0. ? -1. : 1.));
  float ox = hm_over(c + vec2(f.x < 0. ? -1. : 1., 0.));
  float eW = mix(o, (o + oy) * .5, smoothstep(0., 1., abs(f.y) * 2.)) * 2. - 1.;
  float eF = 1. - 2. * mix(o, (o + ox) * .5, smoothstep(0., 1., abs(f.x) * 2.));
  // толщина нити чуть «гуляет» — живая пряжа
  float wW = .47 * (1. + .08 * (hm_n2(vec2(p.y * .45, c.x * 7.1)) - .5));
  float wF = .47 * (1. + .08 * (hm_n2(vec2(p.x * .45, c.y * 7.3)) - .5));
  float dW = f.x / wW, dF = f.y / wF;
  // сечение — сплющенная лента: пряжа под натяжением ложится плоско
  float hW = abs(dW) < 1. ? eW * .10 + .20 * pow(1. - dW * dW, .35) : -.32;
  float hF = abs(dF) < 1. ? eF * .10 + .20 * pow(1. - dF * dF, .35) : -.32;
  float isW = step(hF, hW);
  float hh = max(hW, hF);
  float d = mix(dF, dW, isW);
  float along = mix(p.x, p.y, isW);
  float id = mix(c.y, c.x, isW);
  // волокна: много тонких, почти вдоль нити, с лёгкой круткой и ворсом
  float wob = hm_n2(vec2(along * 2.3, id * 3.1 + d * 2.));
  float ph = d * 5.5 + along * .55 * (isW * 2. - 1.) + wob * .9;
  float fibH = sin(ph * 6.2831853) * .5 + .5;
  float fuzz = hm_n2(vec2(along * 14., d * 9. + id * 5.));
  float inYarn = step(-.31, hh);
  float prof = sqrt(max(0., 1. - d * d));
  hh += fib * inYarn * prof * (.03 * (fibH - .5) + .014 * (fuzz - .5));
  info = vec4(isW, d * inYarn, id + 1000. * (1. - inYarn), ph);
  return hh;
}
float hm_hgt(vec2 p, float fib){ vec4 i; return hm_weave(p, fib, i); }
`,d=`
  // ---------- ТКАНЬ: процедурное плетение ----------
  // Когда будут фото тканей: цвет брать из фото-текстуры вместо fcol·tint, рельеф (H0, g) — из карты высот.
  vec3 N0 = normalize(vWNrm);
  vec3 an = abs(N0);
  vec3 Tg, Bg; vec2 uvw;
#ifdef HM_SWATCH
  // на образце плетение идёт вдоль его краёв
  float ca = cos(uSw.z), sa = sin(uSw.z);
  vec2 rel = vWPos.xz - uSw.xy;
  uvw = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
  Tg = vec3(ca, 0., -sa); Bg = vec3(sa, 0., ca);
#else
  if (an.y >= an.x && an.y >= an.z) { Tg = vec3(1,0,0); Bg = vec3(0,0,1); uvw = vWPos.xz; }
  else if (an.x >= an.z)            { Tg = vec3(0,0,1); Bg = vec3(0,1,0); uvw = vWPos.zy; }
  else                              { Tg = vec3(1,0,0); Bg = vec3(0,1,0); uvw = vWPos.xy; }
#endif
  Tg = normalize(Tg - N0 * dot(Tg, N0));
  Bg = normalize(Bg - N0 * dot(Bg, N0) - Tg * dot(Bg, Tg));
  vec2 pp = uvw / uPeriod;

  // цвет: волна новой краски
  float wdist = distance(vWPos, uWaveO) + (hm_n2(uvw * 9. / max(uWaveSoft, 1e-3) * .02) - .5) * uWaveSoft;
  float wv = 1. - smoothstep(uWaveR - uWaveSoft, uWaveR, wdist);
  vec3 fcol = mix(uColPrev, uColNext, wv);

  // ткань растекается по дивану от образца; до неё диван в белой бязи
  float rev = 1.;
#ifndef HM_SWATCH
  float rd = distance(vWPos, uRevO) + (hm_n2(uvw * .14) - .5) * uRevSoft * .9;
  rev = 1. - smoothstep(uRevR - uRevSoft, uRevR, rd);
#endif

  // размытие: размер пикселя в нитях + «глубина резкости» макро-объектива
  float depth = length(vViewPosition);
  float fw = length(fwidth(pp));
  float coc = uAperture * abs(depth - uFocus) / max(uFocus, 1e-4) / uPeriod;
  float foot = fw + coc;
  float dYarn = (1. - smoothstep(.14, .55, foot)) * mix(.35, 1., rev);
  float dFib  = 1. - smoothstep(.04, .16, foot);

  vec4 wi;
  float H0 = hm_weave(pp, dFib, wi);
  float e = .03;
  float hx = hm_hgt(pp + vec2(e, 0.), dFib), hy = hm_hgt(pp + vec2(0., e), dFib);
  vec2 g = clamp(vec2(hx - H0, hy - H0) / e, -3., 3.) * dYarn;
  vec3 fabN = normalize(N0 - (g.x * Tg + g.y * Bg) * .9);

  // нити затеняют друг друга от лампы (низкий свет — видна фактура)
  float selfSh = 1.;
  vec3 Lw = normalize(uLampPos - vWPos);
  vec3 Lt = vec3(dot(Lw, Tg), dot(Lw, Bg), dot(Lw, N0));
  if (dYarn > .01 && Lt.z > .02) {
    vec2 dir = normalize(Lt.xy + 1e-5);
    float slope = Lt.z / max(length(Lt.xy), 1e-3);
    float occ = 0.;
    for (int k = 1; k <= 3; k++) {
      float s = float(k) * .14;
      occ = max(occ, hm_hgt(pp + dir * s, 0.) - (H0 + s * slope));
    }
    selfSh = mix(1., exp(-max(occ, 0.) * 12.), dYarn);
  }
  float aoY = clamp((H0 + .32) / .62, 0., 1.);
  float fabAO = mix(.85, .28 + .72 * aoY, dYarn);

  // оттенки: основа чуть светлее утка, каждая нить своя, меланж по волокнам
  float fibH = sin(wi.w * 6.2831853) * .5 + .5;
  float yarnVar = (hm_h2(vec2(wi.z, wi.x * 17.)) - .5) * .10 + (wi.x - .5) * .06;
  float fibVar = (hm_h2(vec2(floor(wi.w + .5), wi.z * 3.)) - .5) * .22 + (fibH - .5) * .10;
  float tint = 1. + (yarnVar + fibVar * dFib) * dYarn;
  vec3 nearAlb = fcol * tint * (.5 + .5 * aoY);
  vec3 alb = mix(fcol * .88, nearAlb, dYarn);
  // едва заметная крупная неравномерность — чтобы диван не был «пластиковым»
  alb *= 1. + (hm_n2(uvw * .07) - .5) * .06 + (hm_n2(uvw * .9) - .5) * .03;
  float pipe = 0.;
#ifndef HM_SWATCH
  vec3 calAlb = uCalico * mix(.94, .78 + .22 * aoY, dYarn);
  alb = mix(calAlb, alb, rev);
  // кант по рёбрам подушек
  pipe = smoothstep(.70, .97, vEdge);
  alb *= 1. - .16 * pipe;
  // тень-контакт вокруг лежащего образца
  float sca = cos(uSw.z), ssa = sin(uSw.z);
  vec2 srel = vWPos.xz - uSw.xy;
  vec2 sl = vec2(srel.x * sca - srel.y * ssa, srel.x * ssa + srel.y * sca);
  vec2 sq = abs(sl) - vec2(uSw.w);
  float sdf = length(max(sq, 0.)) + min(max(sq.x, sq.y), 0.);
  float swNear = step(abs(vWPos.y - uSwY), 3.) * (1. - uSwFade);
  fabAO *= mix(1., mix(.5, 1., smoothstep(0., 2.2, sdf)), swNear);
#endif
  diffuseColor.rgb = alb;
  float fabRough = mix(.96, mix(.5, .95, (1. - aoY) * .6 + (1. - fibH) * .4), dYarn);
  vec3 fabSheen = mix(fcol, vec3(1.), .35) * mix(.3, .55, rev) * (1. - .5 * pipe);

#ifdef HM_SWATCH
  // зубчатый край (ножницы-зигзаг) и растворение образца в конце
  vec2 al = abs(uvw);
  float zz = .34 * abs(fract(uvw.y / .85) - .5) * 2.;
  float zx = .34 * abs(fract(uvw.x / .85) - .5) * 2.;
  float edge = max(al.x - (uSw.w - zz), al.y - (uSw.w - zx));
  float aa = max(fwidth(edge), 1e-5);
  float alpha = 1. - smoothstep(-aa, aa, edge);
  float dn = hm_n2(uvw * .6) * .7 + hm_n2(uvw * .09) * .3;
  alpha *= smoothstep(uSwFade - .05, uSwFade + .05, dn + .02);
  diffuseColor.a = alpha;
  if (alpha < .01) discard;
#endif
`;function f(e,t,n){let r=new e.MeshPhysicalMaterial({color:`#ffffff`,roughness:.95,metalness:0,sheen:1,sheenRoughness:.5,sheenColor:new e.Color(`#ffffff`),specularIntensity:.4});return n&&(r.transparent=!1,r.alphaToCoverage=!0),r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),n&&(e.defines={...e.defines||{},HM_SWATCH:``}),e.vertexShader=e.vertexShader.replace(`#include <common>`,[`#include <common>`,`varying vec3 vWPos; varying vec3 vWNrm; varying float vEdge;`,n?``:`attribute float aEdge;`].join(`
`)).replace(`#include <project_vertex>`,[`#include <project_vertex>`,`vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,`vWNrm = normalize(mat3(modelMatrix) * objectNormal);`,n?`vEdge = 0.;`:`vEdge = aEdge;`].join(`
`)),e.fragmentShader=e.fragmentShader.replace(`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
`+u).replace(`#include <map_fragment>`,d).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = fabRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(fabN, 0.)).xyz);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.sheenColor = fabSheen;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directDiffuse *= selfSh * mix(1., fabAO, .6);
reflectedLight.directSpecular *= selfSh * fabAO;
sheenSpecularDirect *= selfSh * fabAO;
reflectedLight.indirectDiffuse *= fabAO;
reflectedLight.indirectSpecular *= fabAO;
sheenSpecularIndirect *= fabAO;`)},r.customProgramCacheKey=()=>n?`hm-swatch`:`hm-sofa`,r}document.querySelectorAll(`[data-hm]`).forEach(e=>o(e));