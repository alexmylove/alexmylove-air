const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/builders.CXsIbAYy.js","_astro/three.core.MQ4GPKq-.js"])))=>i.map(i=>d[i]);
import{_ as s0}from"./sound.C7cLfZrJ.js";import{R as i0}from"./Home.astro_astro_type_script_index_0_lang.eqcYNXAs.js";import{m as D,f as c0,S as l0,M as _,P as f0,g as L,a0 as Z,d4 as t0,B as $,ad as H,b as u0,dD as d0,C as m0,a as R,fN as h0,T as p0,d as o0,e as v0,l as q,ca as x0,fh as K,V as b0,eU as J,D as n0,I as w0,o as g0,G as y0,A as Q,R as e0}from"./three.core.MQ4GPKq-.js";const{PI:E,sin:B,cos:U}=Math,N=E*2,O=(...e)=>new u0(...e),C=[.58,0],l=[.13,0],z=[.84,.93],P=[.46,.57],F=[.88,.18],a0=new D({vertexShader:`
    attribute vec3 pigment;
    attribute vec2 finish;
    varying vec3 N,C;
    varying vec2 F,tex;
    void main(){
      C=pigment; F=finish; tex=uv;
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 N,C;
    varying vec2 F,tex;
    float strip(float v,float width,float blur){return 1.-smoothstep(width,width+blur,abs(v));}
    void main(){
      vec3 n=normalize(N), albedo=C;
      float shine=F.x, steel=F.y;
      if(shine<0.){
        // Knit stitches and offset ribs on the sock's curved UVs.
        vec2 st=tex*vec2(88.,104.);
        vec2 d=fract(st)-.5;
        float rows=sin(6.283*(d.y-.62*abs(d.x)));
        float fine=1.-smoothstep(.15,.82,length(fwidth(st)));
        albedo*=1.+fine*(.115*rows-.26*pow(abs(d.x)*2.,4.));
        shine=.11;
      }
      vec3 r=reflect(vec3(0.,0.,-1.),n);
      float rim=pow(1.-clamp(n.z,0.,1.),3.);
      vec3 key=normalize(vec3(-.72,.92,.78));
      float day=max(0.,dot(n,key));
      float blue=max(0.,dot(n,normalize(vec3(.8,.21,-.57))));
      vec3 irradiance=vec3(.29,.32,.41)+n.y*.11+day*vec3(.98,.89,.76)+blue*vec3(.33,.56,.98);
      vec3 diffuse=albedo*irradiance;
      float b=.04+.37*(1.-shine);
      float windowA=strip(r.x+.46+.16*r.y,.115,b)*smoothstep(-.35,.03,r.y);
      float windowB=strip(r.x-.78,.042,b)*strip(r.y-.11,.47,b);
      float wall=smoothstep(-.2,.33,r.y);
      vec3 env=mix(vec3(.045,.054,.084),vec3(.63,.74,.92),wall);
      env+=vec3(.89,.73,.68)*strip(r.y+.65,.12,b);
      env+=vec3(2.6,2.4,2.14)*windowA+vec3(.85,1.42,2.8)*windowB;
      env+=pow(max(0.,dot(r,key)),26.+shine*98.)*2.7;
      vec3 outColor=mix(diffuse,albedo*(env+.17*irradiance),steel);
      outColor=mix(outColor,outColor/(vec3(1.)+outColor*.42),steel);
      outColor+=(1.-steel)*shine*shine*(max(vec3(0.),env-.6)*.18+
                pow(max(0.,dot(r,key)),10.+shine*75.)*.63);
      outColor+=rim*mix(vec3(.94,.74,.6),vec3(.33,.66,1.),smoothstep(-.66,.35,n.x))*(.22+.66*shine);
      gl_FragColor=vec4(outColor,1.);
      #include <colorspace_fragment>
    }`}),k0=e=>new t0(e.map(s=>O(...s)));function M0(e){const s=new K(e.map(([f,o])=>new b0(f,o)));return s.closePath(),s}function W(e,s,f=.01){return new d0(e,{curveSegments:12,depth:s-2*f,bevelThickness:f,bevelSize:f,bevelSegments:3,bevelEnabled:f>0}).translate(0,0,f-s/2)}function X(){const e=[];let s=new Z,f=0,o=0;function m([n,u,g],[v=0,t=0,p=0],i){const c=s;s=c.clone().multiply(new Z().makeRotationFromEuler(new x0(t,p,v,"ZXY")).setPosition(n,u,g)),i(),s=c}function a(n,u,g=0,v=0,t=0,p=C,i=0,c=0,b=0){n.rotateY(b).rotateX(c).rotateZ(i).translate(g,v,t).applyMatrix4(s),e.push({g:n,tint:u,f:p}),f+=n.attributes.position.count,o+=n.index?.count??n.attributes.position.count}const w=(n,u,g,v,t,p=t,i=t,c=C,b=0,k=0,M=0,T=t>.13?24:12)=>a(new q(1,T,Math.max(7,T*.66|0)).scale(t,p,i),n,u,g,v,c,b,k,M),x=(n,u,g,v,t,p,i,c=.015,b=C,...k)=>a(c?new i0(t,p,i,c>.05?2:1,c):new v0(t,p,i),n,u,g,v,b,...k),h=(n,u,g,v,t,p,i=C,c=E/2,b=0,k=0,M=28)=>a(new o0(t,t,p,M),n,u,g,v,i,k,c,b),d=(n,u,g,v,t,p,i=z,c=0,b=0,k=0,M=40)=>a(new p0(t,p,8,M),n,u,g,v,i,k,c,b),y=(n,u,g,v=l,t=18,p=7)=>a(new h0(k0(u),t,g,p),n,0,0,0,v);function r(){const n=new $,u=new Float32Array(f*3),g=new Float32Array(f*3),v=new Uint8Array(f*3),t=new Float32Array(f*2),p=new Float32Array(f*2),i=f>65535?new Uint32Array(o):new Uint16Array(o),c=new m0;let b=0,k=0;for(const{g:M,tint:T,f:A}of e){const G=M.attributes,Y=G.position.count;u.set(G.position.array,3*b),g.set(G.normal.array,3*b),G.uv&&t.set(G.uv.array,2*b),typeof T!="function"&&c.set(T);for(let S=0;S<Y;S++){typeof T=="function"&&c.set(T(S,G));const I=b+S;v[3*I]=Math.round(c.r*255),v[3*I+1]=Math.round(c.g*255),v[3*I+2]=Math.round(c.b*255),p[2*I]=A[0],p[2*I+1]=A[1]}if(M.index)for(const S of M.index.array)i[k++]=b+S;else for(let S=0;S<Y;S++)i[k++]=b+S;b+=Y}for(const[M,T,A]of[["position",u,3],["normal",g,3],["uv",t,2],["finish",p,2],["pigment",v,3]])n.setAttribute(M,new R(T,A,M==="pigment"));return n.setIndex(new R(i,1)),e.length=0,new _(n,a0)}return{pose:m,put:a,ball:w,box:x,disk:h,ring:d,wire:y,bake:r}}function G0(e,s,f){const o=[],m=[],a=[];for(let h=0;h<=e;h++)for(let d=0;d<=s;d++){const y=d/s,r=h/e;o.push(...f(r,y*N,h,d)),m.push(y,r);const n=h*(s+1)+d,u=n+s+1;d<s&&h<e&&a.push(n,u,n+1,u,u+1,n+1)}const w=new $;w.setAttribute("position",new H(o,3)),w.setAttribute("uv",new H(m,2)),w.setIndex(a),w.computeVertexNormals();const x=w.attributes.normal;for(let h=0;h<=e;h++){const d=h*(s+1),y=d+s,r=O().fromBufferAttribute(x,d).add(O().fromBufferAttribute(x,y)).normalize();x.setXYZ(d,r.x,r.y,r.z),x.setXYZ(y,r.x,r.y,r.z)}return w}function C0(e,s,f){const o=document.createElement("canvas");o.width=1024,o.height=Math.round(1024*s/e);const m=o.getContext("2d");m.translate(o.width/2,o.height/2),m.scale(o.width/e,-o.width/e),f(m);const a=new c0(o);return a.colorSpace=l0,a.anisotropy=4,new _(new f0(e,s),new L({map:a,transparent:!0,depthWrite:!1}))}const r0=12647434,j=16775131,V=14543086,T0=2105908;function E0(){const{pose:e,put:s,ball:f,box:o,ring:m,wire:a,bake:w}=X(),x=16102467;for(let d=0;d<2;d++)m(V,0,.49,d*.036,.346,.023,z,.1,.25);return[[-.225,.25,-.136,-.53,.39],[-.05,.166,-.05,-.13,-.05],[.16,.192,.117,.62,-.52]].forEach(([d,y,r,n,u],g)=>{const v=[x,V,14850901][g],t=[.9,1.04,.87][g];e([d,y,r],[n,-.15,u],()=>{m(V,0,.015,0,.098,.014,z,.06,1.33);const p=[.042,.078,.026,.057,.018,.062,.032],i=[[-.09,-.02],[-.18,-.088],[-.18,-.265],[-.095,-.347],[-.072,-.35],[-.072,-.406],[-.107,-.406],[-.107,-.435],[-.068,-.435],[-.068,-t+.068],[-.025,-t],[.045,-t+.025]];for(let k=0;k<p.length;k++)i.push([p[(k+2*g)%7],-t+.085+.038*k]);i.push([.073,-.47],[.099,-.457],[.099,-.41],[.072,-.41],[.072,-.35],[.096,-.35],[.18,-.265],[.18,-.088],[.09,-.02]);const c=M0(i),b=new J;b.absellipse(0,-.091,.055,.034,0,N,!1),c.holes.push(b),s(W(c,.057,.009),v,0,0,0,z);for(const k of[-1,1]){const M=k*.029;a(v,[[-.12,-.137,M],[-.12,-.24,M],[0,-.305,M],[.12,-.24,M],[.12,-.137,M]],.012,P),o(v,-.039,-(t+.423)/2,M,.019,t-.51,.016,.006,P),o(g===1?5464441:10115617,-.019,-(t+.41)/2,M,.013,t-.51,.003,0,z);for(let A=-1;A<2;A++)o(v,A*.039,-.202,M,.018,.095-.02*Math.abs(A),.02,.007,z,-.21)}})}),m(V,.28,.312,.164,.113,.017,z,-.8,1.2),e([.34,.126,.245],[.21,-.08,-.29],()=>{const d=new K;d.moveTo(0,.1),d.bezierCurveTo(-.21,.34,-.43,.04,-.233,-.093),d.lineTo(0,-.301),d.lineTo(.233,-.093),d.bezierCurveTo(.43,.04,.21,.34,0,.1);const y=new J;y.absarc(-.154,.104,.066,0,N),d.holes.push(y),s(W(d,.112,.032),r0);for(const r of[-1,1])m(V,-.154,.104,r*.056,.045,.012,z),f(15466375,.18,.126,r*.057,.058,.018,.006,C,-.5)}),w()}function I0(){const{box:e,ball:s,ring:f,disk:o,bake:m}=X(),a=1316134,w=3553610,x=5593451;e(a,0,0,-.032,.682,1.8,.222,.102,l),e(7502986,0,0,.007,.688,1.789,.087,.043,P),e(2369337,0,0,.049,.686,1.79,.139,.068),e(a,0,.898,-.024,.34,.029,.081,.014,F),s(16727332,0,.76,.119,.022,.012,.014,F);const h=[];function d(r,n,u,g,v,t,p=!1,i="#f6f7ff"){p?(o(a,r,n,.12,u*.55,.017,l),o(v,r,n,.139,u*.5,.029,l),s(v,r,n,.152,u*.5,u*.5,.011,l)):(e(a,r,n,.121,u+.016,g+.015,.026,.013,l),e(v,r,n,.137,u,g,.053,.024,l)),t&&h.push([t,r,n,g*.62,i])}d(-.211,.741,.15,.15,16722234,"⏻",!0),d(.211,.741,.142,.074,w,"TV");for(let r=0;r<12;r++){const n=(r%3-1)*.201,u=.558-.127*Math.floor(r/3);d(n,u,.155,.091,w,r===9?"−":r===10?"0":r===11?"＋":String(r+1))}o(a,0,-.12,.128,.21,.029),f(9212827,0,-.12,.136,.201,.009,P),f(x,0,-.12,.134,.153,.045,l),d(0,-.12,.196,.14,T0,"OK",!0),[["▲",0,.032],["▼",0,-.277],["◀",-.153,-.12],["▶",.153,-.12]].forEach(r=>h.push([...r,.043,"white"]));for(const r of[-1,1]){d(r*.264,-.12,.081,.346,w);for(const[n,u]of[["+",-.019],[r===1?"P":"V",-.12],["−",-.22]])h.push([n,r*.264,u,.057,"white"])}[16662853,7267693,16760619,4361471].forEach((r,n)=>d((n-1.5)*.148,-.427,.118,.053,r)),["Ⅱ","▶","■","◀◀","●","▶▶"].forEach((r,n)=>d((n%3-1)*.198,-.556-Math.floor(n/3)*.116,.153,.08,w,r,!1,n===4?"#fc4e4e":"#dadfec")),h.push(["alexmylove",0,-.801,.049,"#fafbfa"]),e(592917,0,-.415,-.143,.528,.807,.012,.006),e(2961473,0,-.431,-.148,.503,.744,.026,.013,l),e(1119266,0,-.145,-.158,.213,.093,.017,.007);for(let r=0;r<4;r++)e(x,0,-.181+r*.024,-.168,.181,.009,.009,.003);for(const r of[-.235,.235])o(723734,r,.685,-.14,.033,.021),o(x,r,.685,-.154,.023,.009,P),e(a,r,.685,-.16,.037,.006,.003,0);for(let r=0;r<8;r++)e(790556,0,.215+.033*r,-.143,.37,.017,.01,.004);const y=m();return y.userData.labels=h,y}function z0(e){const{labels:s}=e.userData,f=C0(.647,1.74,o=>{o.scale(1,-1),o.textAlign="center",o.textBaseline="middle";for(const[m,a,w,x,h]of s){if(m==="⏻"){o.beginPath(),o.arc(a,-w,.035,-1.03,Math.PI+1.03),o.strokeStyle=h,o.lineWidth=.009,o.stroke(),o.beginPath(),o.moveTo(a,-w-.047),o.lineTo(a,-w),o.stroke();continue}o.font="bold 80px Arial",o.save(),o.translate(a,-w),o.scale(x/80,x/80),o.fillStyle=h,o.fillText(m,0,3),o.restore()}});return f.position.z=.18,e.add(f),e}function S0(){const e=new K;return e.moveTo(-.84,0),e.bezierCurveTo(-.7,.204,-.22,.398,.4,.392),e.bezierCurveTo(.635,.39,.69,.36,.698,.29),e.lineTo(.698,-.29),e.bezierCurveTo(.69,-.36,.635,-.39,.4,-.392),e.bezierCurveTo(-.22,-.398,-.7,-.204,-.84,0),e}function D0(){const{put:e,wire:s,ball:f,box:o,pose:m,disk:a,ring:w,bake:x}=X(),h=615029,d=4376548,y=1451577,r=S0();function n(i,c,b,k,M,T=.017){e(W(r,b,T).scale(k,k,1),i,-.115,c,0,M,0,-E/2)}n(13226711,-.33,.092,1,z),n(y,-.267,.034,1.007,P,.008),n(j,-.191,.12,1.02,C,.033),n(h,-.085,.116,.943,F,.037),n(1411494,-.018,.083,.865,F,.031),n(j,.028,.054,.79,C,.024);for(const i of[-1,1]){for(let c=0;c<11;c++){const b=-.788+c*.121,k=i*(.064+.228*(1-((c-9)/10)**2));a(y,b,-.378,k,.026,.006,l,0,0,0,12),w(16383231,b,-.381,k,.028,.004,P,E/2,0,0,14),c>1&&c<10&&a(y,b,-.379,k*.62,.018,.005,l,0,0,0,10)}s(d,[[-.832,-.093,0],[-.584,-.088,i*.206],[-.14,-.085,i*.349],[.388,-.09,i*.372]],.012)}const u=new K;u.moveTo(-.675,-.036),u.bezierCurveTo(-.58,.08,-.603,.41,-.367,.523),u.bezierCurveTo(-.17,.607,.392,.555,.471,.469),u.bezierCurveTo(.61,.348,.61,.038,.61,-.165),u.lineTo(.252,-.083),u.lineTo(.298,.219),u.quadraticCurveTo(.322,.329,.21,.342),u.lineTo(-.274,.35),u.quadraticCurveTo(-.413,.35,-.398,.031),u.lineTo(-.675,-.036),e(W(u,.258,.039),j),s(h,[[-.37,.509,0],[-.1,.525,0],[.23,.51,0],[.447,.46,0]],.081,l,24,14);for(const i of[-1,1]){o(h,.409,.117,i*.147,.165,.312,.024,.011,F,-.15);for(let c=0;c<5;c++)o(j,.438,.03+.042*c,i*.162,c%2?.054:.09,.009,.005,0);f(16738836,.39,.328,i*.165,.048,.025,.009,F),o(i<0?d:h,-.461,.499,i*.073,.133,.066,.12,.026,C,.48)}a(y,-.1,.099,0,.187,.079,l,0),a(j,-.1,.155,0,.185,.054,C,0),a(y,-.1,.184,0,.14,.012,C,0);for(let i=0;i<22;i++){const c=N*i/22;o(h,-.1+.185*U(c),.146,.185*B(c),.017,.043,.012,.003,l,0,0,-c)}o(r0,-.103,.196,.047,.034,.016,.163,.007,C),f(V,-.582,.253,0,.058,.057,.083,z),o(h,.588,.019,0,.087,.439,.548,.036,l,-.055);const g=[[.551,.275,0],[.788,.414,.025],[1,.18,.112],[.935,-.292,.09],[.778,-.47,.224],[.655,-.358,.433],[.767,.025,.45],[.578,.147,.513],[.38,.074,.544]];s(3159884,g,.032,l,64,10);const v=new t0(g.map(i=>O(...i))),t=v.computeFrenetFrames(160,!1),p=t.normals.map((i,c)=>v.getPointAt(c/160).addScaledVector(i,.031*U(c*.84)).addScaledVector(t.binormals[c],.031*B(c*.84)).toArray());return s(j,p,.007,l,176,4),m([.309,.047,.544],[-1.12,0,.26],()=>{o(j,0,0,0,.18,.232,.142,.04);for(let i=-1;i<=1;i++)o(h,0,.02+i*.034,.07,.131,.013,.012,.006);for(const i of[-1,1])a(V,i*.054,-.176,0,.018,.15,z,0)}),x()}function P0(e){const s={value:0},f=new o0(.13,.001,.89,22,32,1,!0).translate(0,-.445,0),o=new _(f,new D({transparent:!0,depthWrite:!1,side:n0,uniforms:{clock:s},vertexShader:`
      uniform float clock;
      varying vec2 coord;
      varying float strength;
      void main(){
        float t=1.-uv.y,theta=uv.x*6.2832;
        vec3 p=position;
        float phase=t*16.-clock*21.;
        float curl=sin(phase+theta*3.)+.6*sin(phase*1.6-theta*2.);
        float pulse=sin(5.*theta+clock*7.)+.6*sin(clock*13.-theta*3.);
        p.xz*=.8+1.2*sin(3.14*pow(t,.6))+.26*curl;
        p.x+=.041*sin(phase*.56)*t-.1*t*t;
        p.z+=.038*t*cos(phase*.72);
        p.y*=1.+.21*t*pulse;
        coord=uv;
        strength=dot(normalize(normalMatrix*normal),vec3(0.,0.,1.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      varying float strength;
      void main(){
        float heat=clamp(.65*abs(strength)+coord.y*.88-.29,0.,1.);
        vec3 c=mix(vec3(1.,.09,.006),vec3(1.,.54,.02),smoothstep(.15,.55,heat));
        c=mix(c,vec3(1.,1.,.75),smoothstep(.58,.93,heat));
        gl_FragColor=vec4(c,smoothstep(.02,.38,coord.y)*(.74+.26*abs(strength)));
      }`}));o.material.forceSinglePass=!0;const m=new w0(new g0(.012,0),new L({color:16756262}),18),a=new y0;a.position.set(-.065,-.208,-.139),a.rotation.set(.28,0,-.88),a.add(o,m),e.add(a);const w=new Z;e.userData.tick=x=>{s.value=x;for(let h=0;h<18;h++){const d=(h*.618+x*1.72)%1,y=(.126+.174*d)*(.61+.45*Math.abs(B(h))),r=.24+1-d;w.makeScale(r,r*2.7,r).setPosition(y*U(h*4.6)-.12*d,-d*.97,y*B(h*4.6)),m.setMatrixAt(h,w)}m.instanceMatrix.needsUpdate=!0}}function R0(){const{ball:e,wire:s,box:f,disk:o,ring:m,pose:a,bake:w}=X(),x=11531531,h=14679867,d=7581451,y=16756601,r=14903111,n=2104875,u=5254697,g=3491202,v=16773079;e(g,0,-.207,-.038,.232,.157,.17,l);for(const t of[-1,1]){const p=t*.133,i=[p*1.54,-.424,t<0?-.082:.182],c=[p*2.64,-.587,t<0?-.281:.021];s(g,[[p,-.21,0],i,c],.106,l,16,14),e(4610201,...i,.111,.111,.108,l),a(c,[t*.46,.19,t*.47],()=>{f(n,0,-.086,.041,.197,.173,.341,.068,l),f(v,0,-.153,.047,.208,.073,.36,.034,l),f(4413146,0,-.185,.043,.202,.028,.344,.014),e(v,0,-.107,.145,.096,.061,.084,l);for(let b=0;b<3;b++)s(v,[[-.067,-.022,.117-b*.04],[0,.008,.113-b*.04],[.067,-.022,.117-b*.04]],.007,C,6);for(const b of[-1,1])f(x,b*.097,-.076,.023,.008,.035,.114,.003,C,0,.32)})}e(x,0,.004,0,.268,.303,.211,l,-.15),e(d,-.012,-.182,-.006,.243,.07,.179,l),e(x,-.01,-.155,-.008,.253,.064,.194,l),e(d,0,.245,-.124,.334,.225,.238,l),e(h,0,.206,-.12,.339,.145,.245,l);for(const t of[-1,1]){s(v,[[t*.108,.179,.149],[t*.085,.113,.201],[t*.087,-.035,.199]],.009,l),e(n,t*.087,-.036,.202,.016,.028,.013);const p=[t*.355,t<0?-.114:-.022,.1],i=[t*.188,-.035,.34];s(x,[[t*.185,.135,-.015],p,[t*.266,-.054,.29]],.105,l,20,16),e(d,t*.251,-.054,.283,.101,.091,.087,l),e(y,...i,.092,.084,.085,l);for(let c=0;c<3;c++)e(y,t*(.189-.036*c),-.064,.398,.026,.043,.038,l,-t*.31);e(y,t*.141,.024,.388,.043,.031,.042,l)}f(n,0,-.023,.321,.383,.128,.116,.048);for(const t of[-1,1])e(n,t*.116,-.071,.348,.061,.108,.061,l,t*.42),o(6055809,t*.069,-.011,.388,.031,.014,P),o(n,t*.069,-.011,.407,.031,.021,l);for(const[t,p,i]of[[.028,0,16730182],[0,.028,16765241],[-.028,0,3386872],[0,-.028,x]])e(i,.128+t,.014+p,.386,.011);return f(v,-.129,.006,.387,.058,.019,.01,.004),f(v,-.129,.006,.387,.019,.058,.01,.004),s(n,[[-.348,.459,-.103],[-.433,.236,.05],[-.36,.018,.278],[-.244,-.145,.25],[-.158,-.045,.331]],.011,l,31),a([.025,.469,.036],[.084,-.062,.095],()=>{e(u,0,.032,-.059,.341,.35,.302,l),e(y,0,-.033,.042,.32,.31,.294,l);for(const t of[-1,1]){const p=t*.116;e(v,p,.014,.305,.092,.092,.042,l,t*.27),e(n,p-t*.019,-.002,.341,.044,.058,.021,F),e(16777215,p-t*.019-.01,.018,.36,.01),s(n,[[t*.024,.042,.35],[p,.104,.334],[t*.214,.115,.272]],.027,l,10),e(r,t*.189,-.085,.282,.051,.021,.014,l,0,0,t*.59),e(u,t*.196,-.156,.22,.038,.05,.024,l,t*.5)}e(16288861,0,-.062,.341,.057,.042,.037,l),e(5643812,0,-.189,.278,.13,.097,.019,l),e(2232100,0,-.184,.293,.113,.083,.012,l),e(16343648,.008,-.221,.305,.072,.037,.006,l),f(v,0,-.135,.307,.157,.035,.016,.008,l);for(let t=0;t<12;t++){const p=t/11*E;e(t%3?u:6832177,.257*U(p),.133+.155*B(p),.155+.046*B(t*7),.087+t%3*.016,.131,.096,l,-.46+.24*B(t))}for(const t of[-1,1])e(n,t*.334,.008,-.018,.075,.17,.158,l),e(3949145,t*.375,.011,-.015,.084,.168,.143,P),m(x,t*.439,.012,-.01,.087,.013,C,0,E/2),e(n,t*.445,.008,-.012,.025,.077,.082),s(5858173,[[t*.372,.041,-.015],[t*.35,.267,-.063],[t*.223,.38,-.068],[0,.42,-.05]],.026,P);s(n,[[-.335,.32,-.054],[-.227,.396,-.06],[0,.429,-.05],[.243,.38,-.052],[.331,.32,-.054]],.047,l,20),s(n,[[-.381,-.045,.051],[-.348,-.16,.22],[-.216,-.183,.327]],.015),e(n,-.203,-.183,.334,.067,.041,.041,l,.07)}),w()}function A0(){const e={value:0},s=new _(new q(.368,56,36),new L({color:66055})),f=new _(new q(.556,48,32),new D({transparent:!0,depthWrite:!1,blending:Q,vertexShader:`
      varying vec3 normalView;
      void main(){
        normalView=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 normalView;
      void main(){
        vec3 n=normalize(normalView);
        float d=length(n.xy)*.556-.372;
        float core=exp(-350.*abs(d));
        float haze=exp(-38.*abs(d));
        gl_FragColor=vec4(vec3(1.,.52,.17)*haze*.7+vec3(1.,.95,.78)*core,1.);
      }`}));s.add(f);const o=new D({transparent:!0,depthWrite:!1,side:n0,uniforms:{time:e},blending:Q,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 p;
      uniform float time;
      void main(){
        float r=length(p);
        float a=atan(p.y,p.x);
        float u=a*3.-time*2.7+12.*r;
        float wave=sin(u)+.5*sin(2.*u+r*152.);
        float d=r+.002*wave;
        float f=.62+.14*sin(113.*d-u)+.16*sin(272.*d+u)+.09*sin(542.*d);
        float g=exp(-7.3*abs(d-.483));
        float edge=smoothstep(.377,.468,r)*(1.-smoothstep(.72,1.107,r));
        float flux=(1.03+.48*cos(a-.2))*edge*f;
        vec3 hot=mix(vec3(1.,.245,.04),vec3(1.,.94,.72),g);
        gl_FragColor=vec4(hot*(.32+2.*g)*flux,1.);
      }`});o.forceSinglePass=!0;const m=new _(new e0(.37,1.115,140,1),o);m.rotation.x=1.3,s.add(m);for(const a of[-1,1]){const w=new e0(.38,.904,124,5,a>0?0:Math.PI,Math.PI),x=o.clone();x.uniforms.time=e,x.vertexShader=`varying vec2 p;
      void main(){
        p=position.xy;
        float r=length(p);
        vec3 warped=position;
        warped.y*=mix(${a>0?".98":".72"},.31,smoothstep(.4,.99,r));
        warped.z=-.42;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(warped,1.);
      }`;const h=new _(w,x);s.add(h)}return s.userData.tick=a=>{e.value=a,m.rotation.x=1.257+.05*Math.sin(a*.92)},s}function _0({attributes:e,index:s,userData:f}){const o=new $;for(const[a,{array:w,itemSize:x,normalized:h}]of Object.entries(e))o.setAttribute(a,new R(w,x,h));o.setIndex(new R(s,1));const m=new _(o,a0);return m.userData=f,m}function j0(e){const s=new Set;function f(m,a){s.has(m)||(m===0&&P0(a),m===3&&z0(a),s.add(m),e(m,a))}f(6,A0());async function o(){const{builders:m}=await s0(async()=>{const{builders:a}=await import("./builders.CXsIbAYy.js");return{builders:a}},__vite__mapDeps([0,1]));for(const[a,w]of m.entries())s.has(a)||(await new Promise(x=>setTimeout(x,80)),f(a,w()))}try{const m=new Worker(new URL("/alexmylove-air/_astro/worker-Cblwz_KE.js",import.meta.url),{type:"module"});m.onmessage=({data:a})=>f(a.id,_0(a)),m.onerror=()=>{m.terminate(),o()}}catch{o()}}const U0=Object.freeze(Object.defineProperty({__proto__:null,prepare:j0},Symbol.toStringTag,{value:"Module"}));export{E as P,k0 as a,U as b,X as c,R0 as d,C as e,I0 as f,F as g,U0 as h,D0 as i,E0 as k,G0 as l,l as r,B as s,N as t,O as v};
