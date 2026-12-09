var e,t,n,r={},i=!1,a=1,o=!1,s=0,c=0,l={x:0,y:0},u=[],d={x:-1e4,y:-1e4,moved:0},f=document.documentElement,p=new URLSearchParams(location.search),m={mode:``,el:null,floor:null,title:null,tex:null,scale:1,key:``,drawnAt:0,busyUntil:0},h=e=>{let t=e.trim();if(t.startsWith(`#`)){let e=t.slice(1);e.length<=4&&(e=[...e].map(e=>e+e).join(``));let n=t=>parseInt(e.slice(t,t+2),16);return{r:n(0),g:n(2),b:n(4),a:e.length>=8?n(6)/255:1}}let n=t.match(/[\d.]+/g)?.map(Number)??[0,0,0,1];return{r:n[0],g:n[1],b:n[2],a:n[3]??1}};function g(e,t,n,r){let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),a=document.createRange(),o=r?getComputedStyle(r).color:``;for(let t=i.nextNode();t;t=i.nextNode()){let r=t.parentElement;if(!r||!t.data.trim()||r.closest(`[aria-hidden=true], .type-picker, .pass-label, .sr-only`)||!r.getClientRects().length)continue;let i=getComputedStyle(r);if(i.visibility===`hidden`)continue;let s=i.fontVariationSettings.match(/"wght"\s+([\d.]+)/)?.[1]??i.fontWeight;e.font=`${i.fontStyle} ${s} ${i.fontSize} ${i.fontFamily}`,e.letterSpacing=i.letterSpacing===`normal`?`0px`:i.letterSpacing,e.fontKerning=i.fontKerning===`none`?`none`:`normal`;let c=r.classList.contains(`ch`)&&!r.closest(`.kw`)&&o?o:i.color,l=parseFloat(i.webkitTextStrokeWidth)||0,u=e.measureText(`Hg`).fontBoundingBoxAscent,d=[];for(let e=0;e<t.data.length;e++){a.setStart(t,e),a.setEnd(t,e+1);let n=a.getClientRects()[0];if(!n)continue;let r=d[d.length-1];r&&Math.abs(n.top-r.top)<2&&r.e===e?r.e=e+1:d.push({x:n.left,top:n.top,s:e,e:e+1})}for(let r of d){let o=t.data.slice(r.s,r.e);if(!o.trim())continue;let s=o.length-o.trimStart().length,d=r.x;s&&(a.setStart(t,r.s+s),a.setEnd(t,r.s+s+1),d=a.getClientRects()[0]?.left??d);let f=d-n.left,p=r.top-n.top+u;h(c).a<.05&&l>0?(e.strokeStyle=i.webkitTextStrokeColor,e.lineWidth=l,e.strokeText(o.trim(),f,p)):(e.fillStyle=c,e.fillText(o.trim(),f,p))}}}function _(e,t,n){let r=t.matches(`[data-node]`)?[t]:[...t.querySelectorAll(`:scope > [data-node]`)],i=t.querySelector(`:scope > svg.wires`);if(i){let t=i.getBoundingClientRect();e.save(),e.translate(t.left-n.left,t.top-n.top);for(let t of i.querySelectorAll(`path`)){let n=getComputedStyle(t);e.strokeStyle=n.stroke,e.globalAlpha=parseFloat(n.opacity)||1,e.lineWidth=parseFloat(n.strokeWidth)||1.5,e.stroke(new Path2D(t.getAttribute(`d`)??``))}e.restore(),e.globalAlpha=1}for(let t of r){let r=t.getBoundingClientRect(),i=getComputedStyle(t),a=parseFloat(i.borderTopLeftRadius)||0;e.beginPath(),e.roundRect(r.left-n.left,r.top-n.top,r.width,r.height,a),e.fillStyle=i.backgroundColor,e.fill(),e.strokeStyle=i.borderTopColor,e.lineWidth=1,e.stroke(),e.save(),e.clip();for(let r of t.querySelectorAll(`img`)){let t=r.getBoundingClientRect();if(!r.complete||!r.naturalWidth||t.width<2)continue;let i=Math.max(t.width/r.naturalWidth,t.height/r.naturalHeight),a=t.width/i,o=t.height/i;e.drawImage(r,(r.naturalWidth-a)/2,0,a,o,t.left-n.left,t.top-n.top,t.width,t.height)}e.restore(),g(e,t,n,null)}}function v(){let t=m.el,n=t.getBoundingClientRect(),r=e.getParameter(e.MAX_TEXTURE_SIZE),i=Math.min(devicePixelRatio,(Math.min(r,4096)-2)/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.ceil(n.width*i),a.height=Math.ceil(n.height*i);let o=a.getContext(`2d`);o.scale(i,i);let s=p.has(`reflect-test`)&&t.querySelector(`img.reflect-test`);if(m.mode!==`hero`)_(o,t,n);else if(s){let e=s.getBoundingClientRect();o.drawImage(s,e.left-n.left,e.top-n.top,e.width,e.height)}else{for(let e of t.querySelectorAll(`.btn`)){if(e.closest(`[aria-hidden=true]`)||!e.getClientRects().length)continue;let t=e.getBoundingClientRect(),r=getComputedStyle(e);o.fillStyle=r.backgroundColor,o.beginPath(),o.roundRect(t.left-n.left,t.top-n.top,t.width,t.height,Math.min(t.height/2,parseFloat(r.borderTopLeftRadius)||8)),o.fill(),e.classList.contains(`hero-cta`)&&(o.fillStyle=r.color,o.globalAlpha=.7,o.beginPath(),o.arc(t.left-n.left+(parseFloat(r.paddingLeft)||16)+3,t.top-n.top+t.height/2,3,0,Math.PI*2),o.fill(),o.globalAlpha=1)}for(let e of t.querySelectorAll(`.hero-links a`)){let t=e.getBoundingClientRect(),r=h(getComputedStyle(e).color);o.fillStyle=`rgba(${r.r},${r.g},${r.b},0.22)`,o.fillRect(t.left-n.left,t.bottom-n.top-1,t.width,1)}g(o,t,n,m.title)}m.tex||=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,m.tex),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.SRGB8_ALPHA8,e.RGBA,e.UNSIGNED_BYTE,a),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),m.scale=i,m.drawnAt=performance.now(),p.has(`perf`)&&(window.__tex=a)}var y=e=>`${m.mode}|${Math.round(e.width)}x${Math.round(e.height)}|${f.dataset.theme??`s`}|${f.dataset.type}|${f.dataset.hero}`;function b(){let e=f.dataset.design===`graph`?`dots`:`hero`;e!==m.mode&&(m.mode=e,m.key=``,e===`hero`?(m.el=document.querySelector(`.nb-hero .hero-main`),m.floor=document.querySelector(`.nb-hero .hero-floor`),m.title=m.el?.querySelector(`.hero-title:not(.hero-copy)`)??null):(m.el=document.querySelector(`.home-gr > .canvas`),m.floor=document.querySelector(`.home-gr > .gr-floor`),m.title=null))}var x={hero:{rough:.22,albedo:[.84,.8],dots:!1,ao:0,red:!0},dots:{rough:.5,albedo:[.97,.9],dots:!0,ao:.45,red:!1}},S=e=>{let t=h(e);return[t.r/255,t.g/255,t.b/255]};function C(g){let _=performance.now();if(s=0,!o)return;let T=window.__rp,E=!!T&&Math.abs(T.light.x-l.x)+Math.abs(T.light.y-l.y)>.1;T&&Object.assign(l,{x:T.light.x,y:T.light.y}),b();let D=m.mode===`hero`,O=m.el,k=!!O&&O.getClientRects().length>0,A=!1;k&&D&&g-m.drawnAt>100&&(A=O.getAnimations({subtree:!0}).some(e=>e.playState===`running`),A&&(m.key=``));let j=E||A||g-c<600||g-d.moved<1200||g<m.busyUntil,M=Math.round(innerWidth*a),N=Math.round(innerHeight*a);if(t.width!==M||t.height!==N){t.width=M,t.height=N;let e=window.__glInfo;e&&Object.assign(e,{w:M,h:N})}e.viewport(0,0,M,N),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let P=+!!getComputedStyle(f).colorScheme.includes(`dark`),F=getComputedStyle(f);e.useProgram(n),e.uniform2f(r.uRes,M,N),e.uniform1f(r.uDpr,a),e.uniform1f(r.uTime,g/1e3),e.uniform1f(r.uDark,P),e.uniform1f(r.uMobile,+!!i),e.uniform1i(r.uNS,p.has(`ns`)?+p.get(`ns`):i?16:32),e.uniform1f(r.uLodK,p.has(`lodk`)?+p.get(`lodk`):.4),e.uniform1f(r.uGrain,p.has(`nograin`)||p.has(`reflect-test`)?0:1);let I=S(getComputedStyle(document.body).backgroundColor);e.uniform3f(r.uBg,I[0],I[1],I[2]);let L=S(F.getPropertyValue(`--axis-x-solid`)||`#2f9a5a`);e.uniform3f(r.uRed,L[0],L[1],L[2]);let R=S(F.getPropertyValue(`--glow`)||(P?`#fff`:`#000`));e.uniform3f(r.uGlow,R[0],R[1],R[2]);let z=(D?O?.closest(`.nb-hero`):document.querySelector(`.home-gr`))?.getBoundingClientRect();e.uniform2f(r.uZone,0,z?Math.max(0,z.bottom)*a:0);let B=k&&!!z&&z.bottom>0,V=D&&B&&T&&(T.light.on||d.x<-1e3),H=!D&&d.x<-1e3,U=V?T.light.x:H?innerWidth*.4:d.x,W=V?T.light.y:H?Math.max(40,(z?.top??0)+60):d.y,G=V?T.light.on?1:.55:H?.5:d.x>-1e3?.8:0;e.uniform3f(r.uLight,U*a,W*a,G);let K=0;if(B){let t=O.getBoundingClientRect(),n=m.floor?.getBoundingClientRect();n&&n.height>0&&(K=1,e.uniform1f(r.uContact,n.top*a),e.uniform1f(r.uFloorH,n.height*a));let i=y(t);i!==m.key&&(v(),m.key=i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,m.tex),e.uniform1i(r.uTex,0),e.uniform1f(r.uHasTex,!D||w()?1:0);let o=x[m.mode];e.uniform1f(r.uRough,o.rough),e.uniform1f(r.uAlbedo,o.albedo[+!!P]),e.uniform1f(r.uDots,+!!o.dots),e.uniform1f(r.uAO,o.ao),e.uniform1f(r.uRedLine,+!!o.red);let s=h(F.getPropertyValue(`--dot`)||`rgba(0,0,0,0.15)`);e.uniform4f(r.uDotC,s.r/255,s.g/255,s.b/255,Math.min(1,s.a*1.6)),e.uniform4f(r.uBlock,t.left*a,t.top*a,t.width*a,t.height*a),e.uniform1f(r.uTexScale,m.scale),e.uniform1f(r.uMaxLod,Math.floor(Math.log2(Math.max(t.width,t.height)*m.scale)));let c=m.title?.getBoundingClientRect();c?e.uniform4f(r.uTitle,c.left*a,c.top*a,c.width*a,c.height*a):e.uniform4f(r.uTitle,-1e5,-1e5,0,0);let l=h(F.getPropertyValue(`--glint`)||`rgba(255,255,255,0.3)`).a;e.uniform4f(r.uGlint,D?T?.gx??-1e3:-1e3,l,0,0),e.uniform2f(r.uLetters,D?(T?.sigma??0)*a:0,D?T?.lit??0:0),e.uniform3f(r.uCam,D?T?.cx??0:0,D?T?.tilt??0:0,D?Math.max(0,Math.min(1,scrollY/Math.max(1,innerHeight))):0)}else e.uniform1f(r.uHasTex,0);e.uniform1f(r.uHasFloor,K),d.x>-1e3&&g-d.moved<900&&(u.unshift({x:d.x,y:d.y}),u.length=Math.min(u.length,16));let q=g-d.moved<900?1-(g-d.moved)/900:0,J=[];for(let e=0;e<16;e++){let t=u[e];J.push(t?t.x*a:-1e5,t?t.y*a:-1e5,t?(1-e/16)*.5*q:0)}e.uniform3fv(r.uTrail,J),e.drawArrays(e.TRIANGLE_STRIP,0,4),window.__glFrame={t:g,ms:performance.now()-_,spp:K?p.has(`ns`)?+p.get(`ns`):i?16:32:0},j&&(s=requestAnimationFrame(C))}function w(){let e=f.dataset.type;return e===`reflect`||e===`studio`}function T(e){o=e&&!document.hidden,o&&!s&&(s=requestAnimationFrame(C))}function E(){c=performance.now(),T(!0)}function D(e){let t=window.__reflectTestSrc;if(!p.has(`reflect-test`)||!t)return;let n=new Image;n.className=`reflect-test`,n.src=t,n.alt=``,n.style.cssText=`display:block;width:100%;height:auto`,e.replaceChildren(n),n.decode().then(()=>{m.key=``,E()})}function O(o){if(e)return!0;i=o.mobile,a=Math.min(devicePixelRatio,1.5),t=document.createElement(`canvas`),t.className=`gl-scene`,t.setAttribute(`aria-hidden`,`true`);let s=t.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!s)return!1;e=s,n=e.createProgram();for(let[t,r]of[[e.VERTEX_SHADER,`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`],[e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform float uDark;uniform float uMobile;uniform float uGrain;
uniform vec2 uZone;
uniform float uContact;uniform float uFloorH;uniform float uHasFloor;
uniform vec4 uBlock;uniform float uTexScale;uniform sampler2D uTex;uniform float uHasTex;
uniform vec4 uTitle;uniform vec4 uGlint;uniform vec2 uLetters;
uniform vec3 uLight;uniform vec3 uBg;uniform vec3 uRed;uniform vec3 uGlow;
uniform vec3 uCam;
uniform vec3 uTrail[16];
out vec4 o;
uniform int uNS;uniform float uLodK;uniform float uMaxLod;
// floor settings: roughness, a perspective dot pattern (Graph), contact shade, the horizon glow
uniform float uRough;uniform float uDots;uniform vec4 uDotC;uniform float uAO;uniform float uRedLine;uniform float uAlbedo;
const float EYE=220.;const float DD=1600.;
const float LR=26.;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 toLin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec3 toSrgb(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}

float glintBand(vec2 src){
  if(uGlint.x<-500.)return 0.;
  // the same slanted band as the CSS glint (linear-gradient 104deg over the title box)
  vec2 c=uTitle.xy+uTitle.zw*.5;vec2 dir=vec2(.9703,.2419);
  float L=abs(uTitle.z*.9703)+abs(uTitle.w*.2419);
  float t=(dot(src-c,dir)/L+.5)*100.-uGlint.x;
  float a=abs(t);
  return a<3.5?mix(1.,.35,a/3.5):a<9.?mix(.35,0.,(a-3.5)/5.5):0.;
}
void main(){
  vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec3 col=vec3(0.);float a=0.;
  float lit=uLight.z;vec2 L=uLight.xy;
  float d=q.y-uContact;
  bool inZone=q.y<uZone.y;
  vec3 bgL=toLin(uBg);
  if(uHasFloor>.5&&d>0.&&d<uFloorH){
    float dc=d/uDpr;
    vec2 qc=q/uDpr;
    float cx=uRes.x*.5/uDpr;
    float ct=uContact/uDpr;
    // scrolling lifts the camera a little (the reflection stretches: parallax)
    float eyeH=EYE*(1.+.15*uCam.z);
    float Ye=ct-eyeH;
    // where this pixel meets the floor, and how it sees it
    float zf=eyeH*DD/(eyeH+dc);
    vec3 P=vec3(cx+(qc.x-cx)*zf/DD,ct,zf);
    vec3 cam=vec3(cx,Ye,0.);
    vec3 V=normalize(cam-P);
    float NV=-V.y;
    float F=.04+.96*pow(1.-NV,5.);
    float alpha=uRough*uRough;
    // the wall seen in the floor, integrated over the GGX lobe exactly like the reference: N stratified
    // microfacet normals (fixed per pixel, so the pattern does not flicker), each reflected ray followed to the
    // wall, the texture read with a mip level matched to the lobe's footprint
    vec3 refl=vec3(0.);
    {
      float ell=(DD-zf)*sqrt(1.+pow(eyeH/zf,2.));
      float lod=max(0.,log2(max(1.,uLodK*alpha*ell*uDpr)*uTexScale/uDpr));
      float j1=h(q),j2=h(q+17.3);
      vec3 dome=max(bgL,vec3(uDark>.5?.012:0.));
      for(int i=0;i<uNS;i++){
        float u1=(float(i)+j1)/float(uNS);
        float u2=fract(float(i)*.618034+j2);
        float th=atan(alpha*sqrt(u1/(1.-u1)));float ph=6.28318*u2;
        vec3 Hn=vec3(sin(th)*cos(ph),-cos(th),sin(th)*sin(ph));
        float VH=dot(V,Hn);
        vec3 Ld=2.*VH*Hn-V;
        float NLd=-Ld.y;
        if(NLd<=0.||VH<=0.)continue;
        float NH=cos(th);
        float Fs=.04+.96*pow(1.-VH,5.);
        float G1l=2.*NLd/(NLd+sqrt(alpha*alpha+(1.-alpha*alpha)*NLd*NLd));
        // view-side masking returns as further bounces on a smooth dielectric (as in the reference)
        float w=Fs*G1l*VH/(NV*NH);
        vec3 Li=dome;
        if(Ld.z>1e-5){
          float tw=(DD-P.z)/Ld.z;
          float Yw=P.y+Ld.y*tw;
          if(Yw<ct){
            vec2 src=vec2(P.x+Ld.x*tw,Yw)*uDpr;
            src.y-=uCam.y*7.*uDpr*(d/uFloorH);
            vec2 uv=(src-uBlock.xy)/uBlock.zw;
            vec4 c=(uHasTex<.5||uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)?vec4(0.):textureLod(uTex,uv,lod);
            vec3 rc=c.rgb;
            // the reflected letters are lit like the real ones: the same soft pool, the same glint
            if(c.a>.001&&src.x>uTitle.x&&src.x<uTitle.x+uTitle.z&&src.y>uTitle.y&&src.y<uTitle.y+uTitle.w){
              vec3 st=rc/c.a;
              vec2 g=(src-L)/max(uLetters.x,1.);g.y*=.6;
              st=mix(st,toLin(uGlow),uLetters.y*exp(-dot(g,g))*step(.75,lit));
              st=mix(st,vec3(1.),glintBand(src)*uGlint.y);
              rc=st*c.a;
            }
            Li=rc+(1.-c.a)*bgL;
          }
        }
        refl+=w*Li;
      }
      refl/=float(uNS);
    }
    // diffuse light on the floor: half from the wall (the page colour), half from the room behind the camera,
    // plus what the hero block adds over the page colour (its average radiance times its form factor, from the
    // exact polygon formula; matters in dark themes, where bright content lights the floor near it)
    vec3 dome=max(bgL,vec3(uDark>.5?.012:0.));
    vec3 E=.5*bgL+.5*dome;
    if(uHasTex>.5){
      vec4 avg=textureLod(uTex,vec2(.5),uMaxLod);
      vec3 blockL=avg.rgb+(1.-avg.a)*bgL;
      vec2 b0=uBlock.xy/uDpr,b1=(uBlock.xy+uBlock.zw)/uDpr;
      b1.y=min(b1.y,ct);
      vec3 v0=normalize(vec3(b0.x,b0.y,DD)-P),v1=normalize(vec3(b1.x,b0.y,DD)-P),v2=normalize(vec3(b1.x,b1.y,DD)-P),v3=normalize(vec3(b0.x,b1.y,DD)-P);
      vec3 Nf=vec3(0.,-1.,0.);
      float ff=0.;
      ff+=acos(clamp(dot(v0,v1),-1.,1.))*dot(normalize(cross(v0,v1)),Nf);
      ff+=acos(clamp(dot(v1,v2),-1.,1.))*dot(normalize(cross(v1,v2)),Nf);
      ff+=acos(clamp(dot(v2,v3),-1.,1.))*dot(normalize(cross(v2,v3)),Nf);
      ff+=acos(clamp(dot(v3,v0),-1.,1.))*dot(normalize(cross(v3,v0)),Nf);
      E+=(blockL-bgL)*abs(ff)/6.28318;
    }
    // the cursor light: a sphere of radiance LRAD at 0.9 DD, placed so it projects onto the cursor
    float lrad=(uDark>.5?5.:3.)*lit;
    vec3 Lp=vec3(cx+(L.x/uDpr-cx)*.9,Ye+(L.y/uDpr-Ye)*.9,.9*DD);
    vec3 Lv=Lp-P;float l2=dot(Lv,Lv);Lv=normalize(Lv);
    float NL=max(0.,-Lv.y);
    float Ed=lrad*LR*LR*NL/l2;
    // its highlight on the floor: GGX, widened a little by the sphere's size
    vec3 Hh=normalize(V+Lv);float NH=max(0.,-Hh.y);
    float a2=pow(alpha+.5*LR/sqrt(l2),2.);
    float Dg=a2/(3.14159*pow(NH*NH*(a2-1.)+1.,2.));
    float Fh=.04+.96*pow(1.-max(0.,dot(V,Hh)),5.);
    float spec=Dg*Fh*lrad*3.14159*LR*LR/l2/(4.*NV)*step(0.,NL);
    float albedo=uAlbedo;
    // contact shade: what stands on the floor (or floats just above it) blocks part of the light reaching the
    // floor right in front of it; from the block's coverage just above its base, blurred with distance
    float shade=1.;
    if(uAO>0.&&uHasTex>.5){
      float baseY=min(uContact,uBlock.y+uBlock.w)-3.*uDpr;
      float gap=(uContact-baseY)/uDpr;
      vec2 uvA=(vec2(q.x,baseY)-uBlock.xy)/uBlock.zw;
      float lodA=log2(max(1.,(6.+dc*.6+gap*.8)*uDpr*uTexScale/uDpr));
      float cov=(uvA.x<0.||uvA.x>1.)?0.:textureLod(uTex,clamp(uvA,0.,1.),lodA).a;
      shade=1.-uAO*cov*exp(-(dc+gap*.5)/(18.+gap*.9));
    }
    vec3 floorC=refl+(1.-F)*albedo*(E*shade+Ed);
    // the dotted canvas floor (Graph): the page's dot grid on the floor plane, in perspective, lit by the light
    if(uDots>.5){
      // drawn in screen space as round dots (a perspective-correct ellipse is under a pixel tall near the viewer
      // and aliases into dashes): the cell offset in device px, the dot a circle of the projected size, at least
      // a pixel across; anti-aliased analytically (no derivatives in this branch)
      vec2 g=P.xz/20.;
      vec2 cell=(fract(g+.5)-.5)*20.;
      float s=DD/zf*uDpr;
      // the screen offset to the dot's centre: across, the world offset at this depth minus the perspective
      // shear (a dot nearer or farther lies on its ray, not straight above or below); along, foreshortened by NV
      vec2 sc=vec2((cell.x-(P.x-cx)*cell.y/zf)*s,cell.y*NV*s);
      float rpx=clamp(1.1*s*.75,.75*uDpr,2.*uDpr);
      float dotm=1.-smoothstep(rpx-.6,rpx+.6,length(sc));
      // the rows bunch up toward the horizon (grazing view, sub-pixel spacing): fade them in from there and where
      // the view is too grazing, instead of letting them alias into a comb
      dotm*=smoothstep(0.,.45,dc/(uFloorH/uDpr))*smoothstep(.13,.21,NV);
      vec3 dl=toLin(uDotC.rgb);
      floorC=mix(floorC,dl*(.7+.3*shade)+dl*Ed*2.,dotm*uDotC.a);
    }
    floorC+=spec;
    float edge=smoothstep(uFloorH,uFloorH*.68,d);
    col=toSrgb(floorC)*edge;a=edge;
  }
  // the red horizon glows near the light
  if(uHasFloor>.5&&uRedLine>.5){
    float hz=exp(-abs(d)/(3.5*uDpr))*exp(-pow((q.x-L.x)/(380.*uDpr),2.))*lit*.22;
    col+=uRed*hz*(1.-a);a+=hz*(1.-a);
  }
  if(inZone){
    // glow around the light (dark themes)
    float bl=exp(-pow(length(q-L)/(120.*uDpr),2.))*lit*(uMobile>.5?0.:.07)*uDark;
    col+=vec3(1.,.98,.95)*bl;a=min(1.,a+bl*(1.-a));
    // film grain, fading out before the zone ends
    float g=(h(floor(q/uDpr)+fract(uTime*7.3)*91.)-.5)*(uDark>.5?.05:.035)*(uMobile>.5?.6:1.)*uGrain;
    float vf=smoothstep(uZone.y,uZone.y-140.*uDpr,q.y);
    col+=vec3(g)*vf;a=min(1.,a+abs(g)*vf*.6);
  }
  // the cursor's light trail
  if(uMobile<.5){
    float tr=0.;
    for(int i=0;i<16;i++){vec3 P=uTrail[i];float s=(10.+float(i)*1.6)*uDpr;tr+=exp(-dot(q-P.xy,q-P.xy)/(s*s))*P.z;}
    tr=min(tr,1.)*(uDark>.5?.16:.08);
    col+=(uDark>.5?vec3(1.,.97,.93):uRed)*tr;a=min(1.,a+tr*(1.-a));
  }
  // dither: no banding in the soft gradients
  float n=(h(q+fract(uTime)*13.)-.5)/255.;
  o=vec4(col+n*a,clamp(a,0.,1.));
}`]]){let i=e.createShader(t);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))return console.warn(`gl-scene`,e.getShaderInfoLog(i)),!1;e.attachShader(n,i)}e.linkProgram(n),e.useProgram(n);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let l=e.getAttribLocation(n,`p`);e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);for(let t of`uRes.uDpr.uTime.uGrain.uDark.uMobile.uZone.uContact.uFloorH.uHasFloor.uBlock.uTexScale.uTex.uHasTex.uTitle.uGlint.uLetters.uLight.uBg.uRed.uGlow.uCam.uTrail.uNS.uLodK.uMaxLod.uRough.uDots.uDotC.uAO.uRedLine.uAlbedo`.split(`.`))r[t]=e.getUniformLocation(n,t);document.body.prepend(t);let u=e.getExtension(`WEBGL_debug_renderer_info`),p=String(e.getParameter(u?u.UNMASKED_RENDERER_WEBGL:e.RENDERER)||``),h={gpu:(/^ANGLE \((.*)\)$/.exec(p)?.[1].split(`, `).slice(1,-1).join(`, `)||p).replace(/\s*\(0x[0-9a-f]+\)/gi,``).trim(),w:0,h:0,dpr:a};window.__glInfo=h,b(),m.mode===`hero`&&m.el&&D(m.el),f.classList.add(`gl-on`),document.addEventListener(`pointerup`,()=>{m.mode!==`hero`&&setTimeout(()=>{m.key=``,E()},60)}),document.addEventListener(`click`,e=>{e.target.closest?.(`[data-canvas-reset]`)&&setTimeout(()=>(m.key=``,E()),400)}),document.addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(d.x=e.clientX,d.y=e.clientY,d.moved=performance.now(),T(!0))},{passive:!0}),document.addEventListener(`visibilitychange`,()=>document.hidden?T(!1):E());let g=()=>{m.key=``,E()};return window.addEventListener(`resize`,g),window.addEventListener(`scroll`,E,{passive:!0}),document.fonts?.ready.then(g),new MutationObserver(g).observe(f,{attributes:!0,attributeFilter:[`data-theme`,`data-design`,`data-type`]}),m.el?.addEventListener(`animationstart`,()=>{m.busyUntil=performance.now()+1800,E()}),T(!0),!0}export{O as start};