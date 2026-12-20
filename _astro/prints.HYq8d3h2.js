import{b as L,a as E}from"./base.ByWuwJXS.js";import{m as F,b as H,c as G}from"./quality.Brbu-j-F.js";import{aa as O,_ as W,b as X,M as U,m as Y,D as j,P as _,G as Z,B as Q,ad as J,g as K,f as $,eB as ee}from"./three.core.MQ4GPKq-.js";const te=`
uniform vec4 uGrab;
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
  vec4 view=modelViewMatrix*vec4(p,1.);
  vView=-view.xyz;
  float vertical=min(min(abs(q.x+.268-.016*q.y),abs(q.x-.014+.009*q.y)),abs(q.x-.269-.021*q.y));
  vCrease=uFold*(.85*exp(-abs(q.y+.03*q.x-.016)*47.)+.66*exp(-vertical*64.));
  gl_Position=projectionMatrix*view;
}`,ae=`
uniform sampler2D uFace, uBack;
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
  gl_FragColor=vec4(color,1.);
}`;function D(){const d=F?52:H?68:100;return new _(1,Math.SQRT2,d,Math.round(d*1.32))}function P(d,m,g,v=.2,r=0,c=D()){d.colorSpace=m.colorSpace=O;const t={uFace:d,uBack:m,uTint:new X(...g),uTime:0,uFold:1,uBreeze:1,uThrough:v,uSeed:r,uCurl:0,uGrab:new W},n=Object.fromEntries(Object.entries(t).map(([a,f])=>[a,{value:f}])),e=new U(c,new Y({vertexShader:te,fragmentShader:ae,uniforms:n,side:j}));return e.frustumCulled=!1,e.pull=(a,f,p,x)=>n.uGrab.value.set(a,f,p,x),e.bend=(a,f,p,x)=>{n.uTime.value=a,n.uFold.value=f,n.uBreeze.value=p,n.uCurl.value=x},e}function ve(){const d=new Z,m=[.61,.045,0],g=[-.38,-.16,0],v=(r,c,t,n)=>{const e=new Q;e.setAttribute("position",new J([...r,...c,...t],3)),e.computeVertexNormals(),d.add(new U(e,new K({color:n,side:j})))};for(const r of[-1,1]){const c=[-.44,.01,r*.066],t=[-.49,.11,r*.46];v(m,c,t,r>0?16777215:15331580),v(m,g,c,r>0?10070730:12570602)}return d.pull=(r,c,t,n)=>{d.children.forEach((e,a)=>{const f=a<2?1:-1;e.rotation.x=f*(.09*t+.35*n),e.rotation.y=f*.18*t})},d}const{PI:C,min:oe,max:re,sin:B,cos:N,abs:q}=Math,R=ee.smoothstep,S='"Manrope Variable", Arial, sans-serif',ne='"Inter Tight Variable", Arial, sans-serif',se=["#ffea6e","#a6dcff","#ffb89f","#b7edbd","#fff9ec"];function k(d,m,g,v="case",r=!1){const c=document.createElement("canvas"),t=c.getContext("2d"),n=v==="mini",e=n?720:960,a=n?I:1358,p=F?v==="case"||v==="team"?.85:2/3:1;c.width=Math.round(e*p),c.height=Math.round(a*p),t.scale(c.width/e,c.height/a);const x=new $(c);x.anisotropy=4;const o=new Image,s=v==="team"?[17,18,19].map(l=>{const u=new Image;return u.onload=h,u.src=L+"folio/team"+l+".webp",u}):[];function h(){const l="#15161a";t.fillStyle=v==="process"?se[g]:r?"#e4f2ff":"#fffdf5",t.fillRect(0,0,e,a);const u=(y,b,z,w,M="cover")=>{if(!o.naturalWidth)return;const V=(M==="cover"?re:oe)(z/o.width,w/o.height),T=o.width*V,A=o.height*V;t.save(),t.beginPath(),t.rect(y,b,z,w),t.clip(),t.drawImage(o,y+(z-T)*.5,b+(w-A)*(o.height>o.width*1.95?0:.5),T,A),t.restore()},i=(y,b,z,w,M=e-80,V=ne)=>{t.fillStyle=l,t.font="610 "+b+"px "+V,t.textBaseline="alphabetic",t.letterSpacing=-b*.042+"px",t.fillText(y,z,w,M)};if(n)u(14,14,e-28,a-105),i(m,F?51:48,22,a-32,e-46);else if(v==="team"){t.fillStyle="#ffea70",t.fillRect(0,0,e,a),i("PASHIN",204,34,205,e-70,S),t.fillRect(42,255,e-84,4);const y=["Alex Mylove","Anastasia Ginsberg","Art&Air"];s.forEach((b,z)=>{const w=431+z*285;b.naturalWidth&&(t.save(),t.beginPath(),t.arc(155,w,109,0,C*2),t.clip(),t.drawImage(b,46,w-109,218,218),t.restore()),i(y[z],76,307,w+21,595,S)}),t.fillRect(42,1169,e-84,4),i("Команда проекта",84,40,1289,e-80,S)}else if(v==="process")i("0"+(g+1),390,17,341,e-200,S),i("/04",66,e-154,98),u(36,390,e-72,745),i(m,104,34,a-80,e-68,S),t.fillRect(35,a-44,e-70,4);else if(v==="about")u(32,32,e-64,1140),i("Иркутск",95,36,a-65,e-350,S),i("♥",112,e-149,a-65,108,"Arial");else if(o.width>=o.height)i(m,110,36,145,e-72,S),t.fillRect(38,192,e-76,3),u(35,210,e-70,a-359,"contain"),t.fillStyle="#b7f000",t.fillRect(35,a-122,e-70,84),i("alexmylove",52,48,a-62),i("0"+(g+1)+(r?" B":" A"),52,e-164,a-62,112);else{const b=o.width/o.height;u(28,28,e-56,a-102,b<.77?"cover":"contain"),i(m,37,29,a-23,e-240),i("0"+(g+1)+(r?" B":" A"),37,e-118,a-23,91)}x.needsUpdate=!0}return o.onload=o.onerror=h,o.src=E(d),h(),document.fonts.status==="loading"&&document.fonts.ready.then(h),x}function ie(d,m){const g=D(),v=m.map(({front:r,back:c,title:t,style:n},e)=>{const a=P(k(r,t,e,n),k(c,t,e,"case",!0),[1,1,.995],n==="about"?.026:.12,e*1.17,g);return a.visible=!1,d.add(a),a});return(r,c,t,n,e,a,f,p,x=[])=>{v.forEach((o,s)=>{const h=c-s;if(o.visible=q(h)<.986,!o.visible)return;const l=R(q(h),.215,.986),u=Math.sign(h),i=-l*.26,y=1-i*.461736;o.position.set(((n-.5)*t+.007*f+B(r*.61)*.006+u*l*.119)*y,(.5-e+N(r*.72)*.007-.009*p+u*l*.97)*y,i),o.scale.setScalar(a*y*(1-.19*l)),o.rotation.set(.015+.093*p+u*l*1.09,-.044+.11*f+.058*N(r*.71)+u*l*1.87+(x[s]||0)*C,-.075+.11*(s%2)+.026*B(r*.95)+u*l*.52,"ZXY"),m[s].style==="about"?(o.rotation.x*=.34,o.rotation.y*=.31,o.rotation.z*=.54,o.bend(r,.047+.25*l,.11+.17*l,.055+.09*l)):o.bend(r,.34+.88*l,.5+.61*l,.41+.53*l)})}}const I=F?420:498;function ce(d,m,g){const v=I/720,r=new _(1,v,G?28:42,G?20:30),c=m.map(({cover:t,name:n},e)=>{const a=k(t,n,e,"mini"),f=P(a,g,[1,1,1],.062,e,r);return f.visible=!1,d.add(f),f});return(t,n,e,a,f,p)=>{c.forEach((x,o)=>{const s=n[o];if(x.visible=!!s,!s)return;const h=R(q(p),.14,.77),l=(s.drag?.46:o*.009+.32*s.lift)-h*.18,u=1-l*.461736,i=C/180;x.position.set((s.x/a-.5)*e*u,(.5-s.y/f)*u,l),x.scale.setScalar(s.w/f*u*(1+.16*s.lift)),x.scale.y*=s.ratio/v,x.rotation.set(s.xx*i+Math.sign(p)*h*1.24,s.yy*i+h*(o%2?1:-1)*1.43,-s.r*i+h*B(o)*.97,"ZYX"),x.pull(0,0,s.vx*45e-5,-s.vy*45e-5),x.bend(t,.156+.46*h,s.drag?.53:.23,.28)})}}const xe=Object.freeze(Object.defineProperty({__proto__:null,postcards:ce,printStack:ie},Symbol.toStringTag,{value:"Module"}));export{P as a,ve as b,ce as c,ie as d,xe as e,D as p};
