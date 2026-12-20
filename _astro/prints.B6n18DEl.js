import{d as E,k as H}from"./sound.C7cLfZrJ.js";import{m as M,b as W,c as T}from"./quality.DKGppmWT.js";import{aa as X,_ as P,b as Y,M as _,m as Z,D as j,P as U,G as Q,B as J,ad as K,g as $,f as ee,eB as te}from"./three.core.MQ4GPKq-.js";const ae=`
uniform vec4 uGrab;
#ifdef RIBBON
  uniform vec4 uStrip;
  varying float vScreen;
#endif
uniform float uTime, uFold, uBreeze, uCurl, uSeed;
varying vec2 vUV;
varying vec3 vNormal, vView;
varying float vCrease;

float hinge(float x, float r) {
  return (x + sqrt(x*x + r*r)) * .5;
}
vec2 axis(float a) { return vec2(cos(a),sin(a)); }

vec3 sheet(vec2 q){
  float t=uTime+uSeed;
  float y=q.y;
  float x=q.x;
  float f=uFold;
  float a=f*(.48+.08*sin(t+y*3.));
  float b=f*(-.29+.14*y);
  float c=f*(.19+.16*cos(t+.7));
  float d=f*(-.44-.23*y);
  float l=x+.268-.016*y;
  float m=x-.014+.009*y;
  float r=x-.269-.021*y;
  vec2 xx=axis(a)*l + (axis(b)-axis(a))*hinge(l,.012)
    + (axis(c)-axis(b))*hinge(m,.009)
    + (axis(d)-axis(c))*hinge(r,.022) - vec2(.267,-.066*f);
  float crossFold=y+.03*x-.016;
  float angleLow=(.50-.18*x)*f;
  float angleHigh=(-.47+.17*x)*f;
  vec2 yy=axis(angleLow)*crossFold +
     (axis(angleHigh)-axis(angleLow))*hinge(crossFold,.020) + vec2(y-crossFold,.16*f);

  // Local diagonal creases and an asymmetric rolled edge.
  float k=hinge(-x-y-.86,.036);
  float j=hinge(x+.72*y-.78,.022);
  float corner=hinge(x-.33+.045*sin(t+4.*y),.05);
  float z=xx.y+yy.y+f*(1.9*k*k+2.4*j*j-.023*cos(9.*x+3.*y))
          +uCurl*(corner*corner*4.4-.10*k);
  xx.x+=f*k*k*.85-uCurl*corner*corner*2.7;
  yy.x+=f*(k*k*.68-j*j*1.35);
  z+=uBreeze*(.029*sin(y*5.+t+x*2.)+.016*cos(x*8.-t*.7+y*2.)
        +.013*sin(t*1.63+6.6*y-7.*x)+.003*cos(x*17.+y*4.-t));
  z+=f*.004*sin(21.*x+y*11.+uSeed)*cos(8.*y);
  yy.x+=uBreeze*(.015*sin(t+3.*y+4.*x)+.038*x*y);
  xx.x+=uBreeze*(.012*cos(4.*y-2.*x+t)-.03*y*y);
  // Distance from the pin controls how much the moving sheet can trail behind it.
  vec2 arm=q-uGrab.xy,vel=uGrab.zw;
  float lag=smoothstep(.02,1.21,length(arm));
  float wave=dot(vel,arm);
  xx.x-=vel.x*lag*.18;
  yy.x-=vel.y*lag*.18;
  z+=lag*(.32*wave+.115*sin(wave*5.+t*3.)*length(vel));
  return vec3(xx.x,yy.x,z);
}
void main() {
  vec2 q=position.xy;
  vUV=uv;
  vec3 p=sheet(q);
  vec3 dx=sheet(q+vec2(.001,0.))-p;
  vec3 dy=sheet(q+vec2(0.,.001))-p;
  vNormal=normalMatrix*normalize(cross(dx,dy));
  #ifdef RIBBON
    // A single curved strip passes through every paper. uStrip.x is the
    // sheet's centre in pitch units, y its width, z curvature and w camera
    // distance in local units. Projection stretches the edges continuously.
    float s=uStrip.x+p.x*uStrip.y;
    float depth=min(2.8,uStrip.z*s*s);
    float nearSide=depth/(1.+depth);
    p.x-=.55*s*nearSide/uStrip.y;
    p.z+=uStrip.w*nearSide;
    vNormal.x-=.24*s*uStrip.z;
  #endif
  vec4 view=modelViewMatrix*vec4(p,1.);
  vView=-view.xyz;
  float vertical=min(min(abs(q.x+.268-.016*q.y),abs(q.x-.014+.009*q.y)),abs(q.x-.269-.021*q.y));
  vCrease=uFold*(.85*exp(-abs(q.y+.03*q.x-.016)*47.)+.66*exp(-vertical*64.));
  gl_Position=projectionMatrix*view;
  #ifdef RIBBON
    vScreen=gl_Position.x/gl_Position.w;
  #endif
}`,oe=`
uniform sampler2D uFace, uBack;
#ifdef RIBBON
  varying float vScreen;
#endif
uniform vec3 uTint;
uniform float uThrough;
varying vec2 vUV;
varying vec3 vNormal,vView;
varying float vCrease;
float grain(vec2 pos){
  vec3 p=fract(vec3(pos.xyx)*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
void main(){
  vec3 N=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
  vec3 V=normalize(vView);
  vec3 L=normalize(vec3(-.55,.80,.52));
  vec2 rev=vec2(1.-vUV.x,vUV.y);
  vec3 printColor=gl_FrontFacing ? texture2D(uFace,vUV).rgb : texture2D(uBack,rev).rgb;
  vec3 ghost=gl_FrontFacing ? texture2D(uBack,rev,1.3).rgb : texture2D(uFace,vUV,1.3).rgb;
  float light=dot(N,L);
  float lit=smoothstep(-.4,.95,light);
  float transmit=uThrough*(1.18-.6*lit);
  vec3 ink=printColor*uTint*mix(vec3(1.),ghost,transmit);
  vec3 cool=mix(vec3(.58,.65,.76),vec3(1.09,1.085,1.06),lit);
  float gloss=pow(max(0.,dot(normalize(L+V),N)),21.);
  float rim=pow(1.-clamp(dot(N,V),0.,1.),4.);
  vec3 color=ink*(cool-.095*vCrease)
        +(.095*gloss+.07*rim+.04*(1.-lit))*vec3(.94,.97,1.);
  color+=.046*(grain(floor(vUV*vec2(1160.,1640.)))-.5);
  color+=.022*(grain(floor(vUV*vec2(450.,1260.)))-.5);
  #ifdef RIBBON
    gl_FragColor=vec4(color,1.-smoothstep(.835,1.02,abs(vScreen)));
  #else
    gl_FragColor=vec4(color,1.);
  #endif
}`;function G(){const d=M?52:W?68:100;return new U(1,Math.SQRT2,d,Math.round(d*1.32))}function D(d,p,g,f=.2,u=0,o=G()){d.colorSpace=p.colorSpace=X;const t={uFace:d,uBack:p,uTint:new Y(...g),uTime:0,uFold:1,uBreeze:1,uThrough:f,uSeed:u,uCurl:0,uGrab:new P},i=Object.fromEntries(Object.entries(t).map(([a,v])=>[a,{value:v}])),e=new _(o,new Z({vertexShader:ae,fragmentShader:oe,uniforms:i,side:j}));return e.frustumCulled=!1,e.pull=(a,v,c,x)=>i.uGrab.value.set(a,v,c,x),e.bend=(a,v,c,x)=>{i.uTime.value=a,i.uFold.value=v,i.uBreeze.value=c,i.uCurl.value=x},e}function de(){const d=new Q,p=[.61,.045,0],g=[-.38,-.16,0],f=(u,o,t,i)=>{const e=new J;e.setAttribute("position",new K([...u,...o,...t],3)),e.computeVertexNormals(),d.add(new _(e,new $({color:i,side:j})))};for(const u of[-1,1]){const o=[-.44,.01,u*.066],t=[-.49,.11,u*.46];f(p,o,t,u>0?16777215:15331580),f(p,g,o,u>0?10070730:12570602)}return d.pull=(u,o,t,i)=>{d.children.forEach((e,a)=>{const v=a<2?1:-1;e.rotation.x=v*(.09*t+.35*i),e.rotation.y=v*.18*t})},d}const{PI:q,min:re,max:ne,sin:k,cos:I,abs:z}=Math,O=te.smoothstep,A=document.documentElement.lang==="en",B='"Manrope Variable", Arial, sans-serif',se='"Inter Tight Variable", Arial, sans-serif',ie=["#ffea6e","#a6dcff","#ffb89f","#b7edbd","#fff9ec"];function N(d,p,g,f="case",u=!1){const o=document.createElement("canvas"),t=o.getContext("2d"),i=f==="mini",e=i?720:960,a=i?L:1358,c=M?f==="case"||f==="team"?.85:2/3:1;o.width=Math.round(e*c),o.height=Math.round(a*c),t.scale(o.width/e,o.height/a);const x=new ee(o);x.anisotropy=4;const s=new Image,m=f==="team"?[17,18,19].map(h=>{const n=new Image;return n.onload=r,n.src=E+"folio/team"+h+".webp",n}):[];function r(){const h="#15161a";t.fillStyle=f==="process"?ie[g]:u?"#e4f2ff":"#fffdf5",t.fillRect(0,0,e,a);const n=(w,y,S,b,V="cover")=>{if(!s.naturalWidth)return;const F=(V==="cover"?ne:re)(S/s.width,b/s.height),C=s.width*F,R=s.height*F;t.save(),t.beginPath(),t.rect(w,y,S,b),t.clip(),t.drawImage(s,w+(S-C)*.5,y+(b-R)*(s.height>s.width*1.95?0:.5),C,R),t.restore()},l=(w,y,S,b,V=e-80,F=se)=>{t.fillStyle=h,t.font="610 "+y+"px "+F,t.textBaseline="alphabetic",t.letterSpacing=-y*.042+"px",t.fillText(w,S,b,V)};if(i)n(14,14,e-28,a-105,"contain"),l(p,M?51:48,22,a-32,e-46);else if(f==="team"){t.fillStyle="#ffea70",t.fillRect(0,0,e,a),l("PASHIN",204,34,205,e-70,B),t.fillRect(42,255,e-84,4);const w=["Alex Mylove","Anastasia Ginsberg","Art&Air"];m.forEach((y,S)=>{const b=431+S*285;y.naturalWidth&&(t.save(),t.beginPath(),t.arc(155,b,109,0,q*2),t.clip(),t.drawImage(y,46,b-109,218,218),t.restore()),l(w[S],76,307,b+21,595,B)}),t.fillRect(42,1169,e-84,4),l(A?"Project team":"Команда проекта",84,40,1289,e-80,B)}else f==="process"?(l("0"+(g+1),390,17,341,e-200,B),l("/04",66,e-154,98),n(36,390,e-72,745),l(p,104,34,a-80,e-68,B),t.fillRect(35,a-44,e-70,4)):f==="about"?(n(32,32,e-64,1140),l(A?"Irkutsk":"Иркутск",95,36,a-65,e-350,B),l("♥",112,e-149,a-65,108,"Arial")):s.width>=s.height?(l(p,110,36,145,e-72,B),t.fillRect(38,192,e-76,3),n(35,210,e-70,a-359,"contain"),t.fillStyle="#b7f000",t.fillRect(35,a-122,e-70,84),l("alexmylove",52,48,a-62),l("0"+(g+1)+(u?" B":" A"),52,e-164,a-62,112)):(n(28,28,e-56,a-102,s.height>s.width*2.35?"cover":"contain"),l(p,37,29,a-23,e-240),l("0"+(g+1)+(u?" B":" A"),37,e-118,a-23,91));x.needsUpdate=!0}return s.onload=s.onerror=r,s.src=H(d),r(),document.fonts.status==="loading"&&document.fonts.ready.then(r),x}function ce(d,p){const g=G(),f=p.map(({front:o,back:t,title:i,style:e},a)=>{const v=D(N(o,i,a,e),N(t,i,a,"case",!0),[1,1,.995],e==="about"?.026:.12,a*1.17,g);return v.visible=!1,d.add(v),v});function u(o,t,i,e,a,v,c,x,s=[]){f.forEach((m,r)=>{const h=t-r;if(m.visible=z(h)<.986,!m.visible)return;const n=O(z(h),.215,.986),l=Math.sign(h),w=-n*.26,y=1-w*.461736;m.position.set(((e-.5)*i+.007*c+k(o*.61)*.006+l*n*.119)*y,(.5-a+I(o*.72)*.007-.009*x+l*n*.97)*y,w),m.scale.setScalar(v*y*(1-.19*n)),m.rotation.set(.015+.093*x+l*n*1.09,-.044+.11*c+.058*I(o*.71)+l*n*1.87+(s[r]||0)*q,-.075+.11*(r%2)+.026*k(o*.95)+l*n*.52,"ZXY"),p[r].style==="about"?(m.rotation.x*=.34,m.rotation.y*=.31,m.rotation.z*=.54,m.bend(o,.047+.25*n,.11+.17*n,.055+.09*n)):m.bend(o,.34+.88*n,.5+.61*n,.41+.53*n)})}return u.snapshot=o=>f[o].material.uniforms.uFace.value.image.toDataURL("image/webp",.94),u}const L=498;function le(d,p,g){const f=L/720,u=.5/Math.tan(13*q/180),o=new U(1,f,T?28:42,T?20:30),t=p.map(({cover:i,name:e},a)=>{const v=N(i,e,a,"mini"),c=D(v,g,[1,1,1],.062,a,o);return c.material.defines.RIBBON=1,c.material.uniforms.uStrip={value:new P},c.material.transparent=!0,c.material.forceSinglePass=!0,c.visible=!1,d.add(c),c});return(i,e,a,v,c,x)=>{t.forEach((s,m)=>{const r=e[m];if(s.visible=!!r,!r)return;const h=O(z(x),.14,.77),n=r.w/c;s.position.set(r.d*r.pitch/c,.5-r.y/c,0),s.scale.setScalar(n),s.rotation.set(Math.sign(x)*h*.71,h*(m%2?1:-1)*.52,h*k(m)*.55,"ZYX"),s.material.uniforms.uStrip.value.set(r.d,r.w/r.pitch,r.curve*(1-h),u/n),s.pull(r.speed>0?-.44:.44,.01,-r.speed*.45,.09*r.speed),s.bend(i,.107+.37*h+.17*z(r.speed),.135+.25*z(r.speed),.09+.24*r.lift)})}}const me=Object.freeze(Object.defineProperty({__proto__:null,postcards:le,printStack:ce},Symbol.toStringTag,{value:"Module"}));export{D as a,de as b,le as c,ce as d,me as e,G as p};
