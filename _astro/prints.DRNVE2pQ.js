import{b as k}from"./base.faZMcDzC.js";import{aa as _,_ as D,b as P,M as A,P as N,m as R,D as U,G as I,B as L,ad as E,g as O,f as H,eB as W}from"./three.core.MQ4GPKq-.js";const X=`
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
}`,Y=`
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
}`;function j(m,v,h,i=.2,c=0){m.colorSpace=v.colorSpace=_;const f={uFace:m,uBack:v,uTint:new P(...h),uTime:0,uFold:1,uBreeze:1,uThrough:i,uSeed:c,uCurl:0,uGrab:new D},t=Object.fromEntries(Object.entries(f).map(([e,a])=>[e,{value:a}])),l=new A(new N(1,Math.SQRT2,100,132),new R({vertexShader:X,fragmentShader:Y,uniforms:t,side:U}));return l.frustumCulled=!1,l.pull=(e,a,u,n)=>t.uGrab.value.set(e,a,u,n),l.bend=(e,a,u,n)=>{t.uTime.value=e,t.uFold.value=a,t.uBreeze.value=u,t.uCurl.value=n},l}function oe(){const m=new I,v=[.61,.045,0],h=[-.38,-.16,0],i=(c,f,t,l)=>{const e=new L;e.setAttribute("position",new E([...c,...f,...t],3)),e.computeVertexNormals(),m.add(new A(e,new O({color:l,side:U})))};for(const c of[-1,1]){const f=[-.44,.01,c*.066],t=[-.49,.11,c*.46];i(v,f,t,c>0?16777215:15331580),i(v,h,f,c>0?10070730:12570602)}return m.pull=(c,f,t,l)=>{m.children.forEach((e,a)=>{const u=a<2?1:-1;e.rotation.x=u*(.09*t+.35*l),e.rotation.y=u*.18*t})},m}const{PI:q,min:Z,max:Q,sin:V,cos:T,abs:F}=Math,G=W.smoothstep,w='"Manrope Variable", Arial, sans-serif',J='"Inter Tight Variable", Arial, sans-serif',K=["#ffea6e","#a6dcff","#ffb89f","#b7edbd","#fff9ec"];function B(m,v,h,i="case",c=!1){const f=document.createElement("canvas"),t=f.getContext("2d"),l=i==="mini",e=f.width=l?720:960,a=f.height=l?498:1358,u=new H(f);u.anisotropy=4;const n=new Image,o=i==="team"?[17,18,19].map(y=>{const r=new Image;return r.onload=x,r.src=k+"folio/team"+y+".webp",r}):[];function x(){const y="#15161a";t.fillStyle=i==="process"?K[h]:c?"#e4f2ff":"#fffdf5",t.fillRect(0,0,e,a);const r=(g,d,b,p,S="cover")=>{if(!n.naturalWidth)return;const z=(S==="cover"?Q:Z)(b/n.width,p/n.height),C=n.width*z,M=n.height*z;t.save(),t.beginPath(),t.rect(g,d,b,p),t.clip(),t.drawImage(n,g+(b-C)*.5,d+(p-M)*(n.height>n.width*1.95?0:.5),C,M),t.restore()},s=(g,d,b,p,S=e-80,z=J)=>{t.fillStyle=y,t.font="610 "+d+"px "+z,t.textBaseline="alphabetic",t.letterSpacing=-d*.042+"px",t.fillText(g,b,p,S)};if(l)r(14,14,e-28,389),s(v,48,22,a-32,e-46);else if(i==="team"){t.fillStyle="#ffea70",t.fillRect(0,0,e,a),s("PASHIN",204,34,205,e-70,w),t.fillRect(42,255,e-84,4);const g=["Alex Mylove","Anastasia Ginsberg","Art&Air"];o.forEach((d,b)=>{const p=431+b*285;d.naturalWidth&&(t.save(),t.beginPath(),t.arc(155,p,109,0,q*2),t.clip(),t.drawImage(d,46,p-109,218,218),t.restore()),s(g[b],76,307,p+21,595,w)}),t.fillRect(42,1169,e-84,4),s("Команда проекта",84,40,1289,e-80,w)}else if(i==="process")s("0"+(h+1),390,17,341,e-200,w),s("/04",66,e-154,98),r(36,390,e-72,745),s(v,104,34,a-80,e-68,w),t.fillRect(35,a-44,e-70,4);else if(i==="about")r(32,32,e-64,1140),s("Иркутск",95,36,a-65,e-350,w),s("♥",112,e-149,a-65,108,"Arial");else if(n.width>=n.height)s(v,110,36,145,e-72,w),t.fillRect(38,192,e-76,3),r(35,210,e-70,a-359,"contain"),t.fillStyle="#b7f000",t.fillRect(35,a-122,e-70,84),s("alexmylove",52,48,a-62),s("0"+(h+1)+(c?" B":" A"),52,e-164,a-62,112);else{const d=n.width/n.height;r(28,28,e-56,a-102,d<.77?"cover":"contain"),s(v,37,29,a-23,e-240),s("0"+(h+1)+(c?" B":" A"),37,e-118,a-23,91)}u.needsUpdate=!0}return n.onload=x,n.src=k+m+".webp",x(),document.fonts.ready.then(x),u}function $(m,v){const h=v.map(({front:i,back:c,title:f,style:t},l)=>{const e=j(B(i,f,l,t),B(c,f,l,"case",!0),[1,1,.995],t==="about"?.026:.12,l*1.17);return e.visible=!1,m.add(e),e});return(i,c,f,t,l,e,a,u,n=[])=>{h.forEach((o,x)=>{const y=c-x;if(o.visible=F(y)<1.02,!o.visible)return;const r=G(F(y),.215,.986),s=Math.sign(y),g=-r*.26,d=1-g*.461736;o.position.set(((t-.5)*f+.007*a+V(i*.61)*.006+s*r*.119)*d,(.5-l+T(i*.72)*.007-.009*u+s*r*.97)*d,g),o.scale.setScalar(e*d*(1-.19*r)),o.rotation.set(.015+.093*u+s*r*1.09,-.044+.11*a+.058*T(i*.71)+s*r*1.87+(n[x]||0)*q,-.075+.11*(x%2)+.026*V(i*.95)+s*r*.52,"ZXY"),v[x].style==="about"?(o.rotation.x*=.34,o.rotation.y*=.31,o.rotation.z*=.54,o.bend(i,.047+.25*r,.11+.17*r,.055+.09*r)):o.bend(i,.34+.88*r,.5+.61*r,.41+.53*r)})}}function ee(m,v,h){const i=v.map(({cover:c,name:f},t)=>{const l=B(c,f,t,"mini"),e=j(l,h,[1,1,1],.062,t);return e.geometry.dispose(),e.geometry=new N(1,.6916666666666667,42,30),e.visible=!1,m.add(e),e});return(c,f,t,l,e,a)=>{i.forEach((u,n)=>{const o=f[n];if(u.visible=!!o,!o)return;const x=G(F(a),.14,.77),y=(o.drag?.46:n*.009+.32*o.lift)-x*.18,r=1-y*.461736,s=q/180;u.position.set((o.x/l-.5)*t*r,(.5-o.y/e)*r,y),u.scale.setScalar(o.w/e*r*(1+.16*o.lift)),u.rotation.set(o.xx*s+Math.sign(a)*x*1.24,o.yy*s+x*(n%2?1:-1)*1.43,-o.r*s+x*V(n)*.97,"ZYX"),u.pull(0,0,o.vx*45e-5,-o.vy*45e-5),u.bend(c,.156+.46*x,o.drag?.53:.23,.28)})}}const re=Object.freeze(Object.defineProperty({__proto__:null,postcards:ee,printStack:$},Symbol.toStringTag,{value:"Module"}));export{oe as a,ee as b,$ as c,re as d,j as p};
