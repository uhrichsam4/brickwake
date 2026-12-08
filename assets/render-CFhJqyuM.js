import{B as e,C as t,D as n,Dt as r,E as i,Gn as a,H as o,Hn as s,M as c,Mn as l,O as u,P as d,R as f,S as p,U as m,Un as h,V as g,Vn as _,W as ee,X as v,Z as te,_n as y,_t as ne,a as b,at as x,b as re,bn as S,bt as C,cn as ie,g as w,gt as ae,it as T,k as E,lt as D,o as O,p as k,rt as A,s as j,un as M,xt as N,y as P,yn as oe,yt as F,z as se}from"./three.core-D4Dc2BAo.js";import{i as ce,n as I,r as le,t as ue}from"./three.module-DFd77jhf.js";import{s as L}from"./util-BaENkCWR.js";import{r as R}from"./map-jA1c-5iR.js";import{t as de}from"./materials-Cb_HDFAW.js";var fe=[`zenith`,`mid`,`horizon`,`glow`,`cloudLit`,`cloudShade`,`sun`,`hemiSky`,`hemiGround`,`fog`],pe=[`sunI`,`hemiI`,`exposure`,`night`,`envI`],z=[397368,1190504,2770566,3954326,4479119,1582166,8827647,4880072,1976902,1649242],me=[1.3,1.12,1.24,1,.9],B=[[0,z,me],[4.7,z,me],[6,[3426972,9071798,0xffa882,0xff9452,0xffb49c,6967951,0xff9660,0x9a8cd0,8017998,0xc49aaa],[2.2,.75,1.1,.25,.8]],[7.6,[3110100,7646954,0xffd9b0,0xffcc84,0xfff0da,9215176,0xffd0a0,0xb4d0ff,9860698,0xc8d2e4],[3,.92,1.02,0,.9]],[12,[2056908,5809390,0xbcdff5,0xfff0c8,0xffffff,9414868,0xfff0da,0xcce2ff,0xa08866,0xb4d4ee],[3.1,.95,.94,0,.9]],[15.8,[2383548,6593248,0xffd29a,0xffc066,0xffeed0,8817336,0xffd69c,0xb4c8f0,0xa88056,0xdcc8b4],[3.3,1.22,1.13,0,1]],[17.4,[2776756,7903446,0xffc488,0xffa448,0xffdcb0,8156836,0xffc47e,0xc4bce0,0xc08c64,0xe4b490],[3.4,1.42,1.23,0,1.05]],[18.7,[3813508,0xae5c9e,0xff8670,0xff6232,0xff94ac,6239114,0xffa066,9213132,8151120,9729178],[2.6,1.15,1.18,.2,.9]],[19.7,[1842776,4863102,0xb45c8c,0xd05862,0xa8649c,3155034,0xa89ad0,6715580,3814984,4209772],[1.15,1.2,1.26,.7,.9]],[21,z,me],[24,z,me]],V=B.map(e=>e[1].map(e=>new k(e)));function he(){let e={};for(let t of fe)e[t]=new k;for(let t of pe)e[t]=0;return e}function ge(e,t){let n=0;for(;n<B.length-2&&e>=B[n+1][0];)n++;let r=B[n],i=B[n+1],a=Math.min(1,Math.max(0,(e-r[0])/(i[0]-r[0]||1)));for(let e=0;e<fe.length;e++)t[fe[e]].copy(V[n][e]).lerp(V[n+1][e],a);for(let e=0;e<pe.length;e++)t[pe[e]]=r[2][e]+(i[2][e]-r[2][e])*a}var H=Math.PI/180;function _e(e,t){let n=(e-5.6)/13.8,r;if(n>=0&&n<=1)r=Math.max(0,Math.sin(Math.PI*n))**1.3*56*H;else{let e=n>1?(n-1)*13.8/10.2:1+n*13.8/10.2;r=-Math.sin(Math.PI*Math.min(1,Math.max(0,e)))*50*H}let i=(8+158*Math.min(1.08,Math.max(-.08,n)))*H;return t.set(Math.cos(i)*Math.cos(r),Math.sin(r),Math.sin(i)*Math.cos(r))}function ve(e,t){let n=(135+((e<12?e+24:e)-23)*5)*H,r=21*H;return t.set(Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r))}var U=(e,t,n,r,i,a,o,s,c,l)=>({tint:e,shadows:t,highs:n,sat:r,contrast:i,haze:a,cloud:o,smoke:s,grain:c,vignette:l}),ye=[U([1.02,1.005,.965],[.022,.014,.018],[.014,.008,-.012],1.04,1,1,0,0,.008,.22),U([1.015,.99,.95],[0,.004,.025],[.016,.004,-.012],.96,1.07,1.25,.08,.14,.012,.34),U([.995,1.025,.965],[0,.012,.012],[.012,.01,-.01],1.1,1.04,.95,.02,0,.009,.28),U([1.07,.985,.885],[.025,.004,-.004],[.022,.006,-.02],1.02,1.05,1.25,0,.08,.014,.33),U([1.015,.975,.92],[.022,.016,.012],[.004,0,-.01],.56,1.12,2.4,.22,.7,.03,.46),U([1.08,.965,.865],[.02,-.002,-.006],[.025,.004,-.02],1.03,1.1,1.15,.02,.1,.016,.36),U([.975,.995,.9],[.016,.022,.01],[.006,.004,-.016],.66,1.08,2.1,.2,.58,.032,.44),U([1.1,1,.8],[.038,.022,-.004],[.016,.006,-.024],.8,1.03,1.7,-.04,.3,.034,.4),U([.925,.975,1.055],[0,.012,.03],[.004,.002,.004],.62,1.15,1.9,.18,.55,.028,.44),U([1.035,.985,.965],[-.006,.016,.022],[.028,.006,-.012],1.24,1.12,1,.02,.04,.022,.32),U([.97,.995,1.045],[-.012,.012,.038],[.03,.008,-.018],1.08,1.07,1.1,.05,.08,.018,.32),U([1,1,1.01],[0,.002,.01],[.004,.002,0],1.08,1.06,.85,0,0,.004,.24)];function be(e,t){let n=L(t),r=new Float32Array(e*e*e*3);for(let e=0;e<r.length;e++)r[e]=n();return(t,n,i)=>{let a=t*e,o=n*e,s=i*e,c=Math.floor(a),l=Math.floor(o),u=Math.floor(s),d=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let f=c+t,p=l+n,m=u+i,h=((f+e)%e+(p+e)%e*e+(m+e)%e*e*e)*3,g=f+r[h]-a,_=p+r[h+1]-o,ee=m+r[h+2]-s,v=g*g+_*_+ee*ee;v<d&&(d=v)}return Math.max(0,1-Math.sqrt(d))}}function xe(){let e=new Uint8Array(442368),t=be(4,11),n=be(8,23),i=be(16,37),a=0;for(let r=0;r<48;r++)for(let o=0;o<48;o++)for(let s=0;s<48;s++,a+=4){let c=s/48,l=o/48,u=r/48,d=t(c,l,u),f=n(c,l,u),p=i(c,l,u);e[a]=Math.min(255,(d*.62+f*.27+p*.11)*300),e[a+1]=Math.min(255,(f*.62+p*.38)*290),e[a+2]=Math.min(255,p*280),e[a+3]=255}let o=new re(e,48,48,48);return o.format=r,o.minFilter=o.magFilter=v,o.wrapS=o.wrapT=o.wrapR=M,o.unpackAlignment=1,o.needsUpdate=!0,o}function Se(){let e=L(5),t=[];for(let n=0;n<42;n++){let r=2+Math.floor(e()*(n<20?8:22)),i=e()*Math.PI*2,a=Math.round(Math.cos(i)*r),o=Math.round(Math.sin(i)*r);(a||o)&&t.push([a,o,e()*6.283,1/Math.hypot(a,o)])}let n=new Float32Array(392);for(let t=0;t<n.length;t++)n[t]=e();let i=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let a=r/256,o=e/256,s=0,c=0,l=0;for(let[e,n,r,i]of t){let t=(e*a+n*o)*6.283185+r,u=Math.cos(t);s+=u*e*i,c+=u*n*i,l+=Math.sin(t)*i}let u=a*14,d=o*14,f=Math.floor(u),p=Math.floor(d),m=9,h=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=((f+e+14)%14+(p+t+14)%14*14)*2,i=Math.hypot(f+e+n[r]-u,p+t+n[r+1]-d);i<m?(h=m,m=i):i<h&&(h=i)}let g=(e*256+r)*4;i[g]=Math.max(0,Math.min(255,128+s*24)),i[g+1]=Math.max(0,Math.min(255,128+c*24)),i[g+2]=Math.max(0,Math.min(255,128+l*70)),i[g+3]=Math.max(0,Math.min(255,(h-m)*330))}let a=new p(i,256,256,r);return a.wrapS=a.wrapT=M,a.minFilter=te,a.magFilter=v,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function Ce(){return{uNoise3:{value:xe()},uSunDir:{value:new s(0,1,0)},uMoonDir:{value:new s(0,1,0)},uZenith:{value:new k},uMid:{value:new k},uHorizon:{value:new k},uGlow:{value:new k},uCloudLit:{value:new k},uCloudShade:{value:new k},uGround:{value:new k(9069128)},uCover:{value:.42},uNight:{value:0},uSunVis:{value:1},uFlash:{value:0},uSmoke:{value:0},uHaze:{value:0},uHazeColor:{value:new k},uUnder:{value:0},uSkyTime:{value:0}}}var we=`
precision highp sampler3D;
uniform sampler3D uNoise3;
uniform vec3 uSunDir, uMoonDir, uZenith, uMid, uHorizon, uGlow, uCloudLit, uCloudShade, uGround;
uniform float uCover, uNight, uSunVis, uFlash, uSkyTime, uSmoke, uUnder, uHaze;
uniform vec3 uHazeColor;

vec3 skyGradient(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
  col = mix(col, uZenith, smoothstep(0.1, 0.55, h));
  float s = max(dot(d, uSunDir), 0.0);
  float low = 1.0 - smoothstep(0.0, 0.5, h);
  col = mix(col, uGlow, pow(s, 5.0) * low * 0.7 * uSunVis);
  col += uGlow * (pow(s, 26.0) * 0.14 + pow(s, 240.0) * 0.7) * uSunVis;
  return col;
}

float cloudShape(vec3 d) {
  vec3 p = vec3(d.x, d.y * 2.3, d.z);
  p.xz += vec2(uSkyTime * 0.0019, uSkyTime * 0.0011);
  float base = texture(uNoise3, p * 0.43 + vec3(0.13, 0.37, 0.71)).r;
  float puff = texture(uNoise3, p * 1.45).g;
  float v = base + (puff - 0.52) * 0.46;
  // heap the clouds up just above the horizon, clearer overhead
  v += 0.11 * (1.0 - smoothstep(0.05, 0.3, d.y)) - 0.07 * smoothstep(0.35, 0.9, d.y);
  return v;
}

// returns rgb colour and coverage
vec4 clouds(vec3 d, vec3 sky) {
  if (d.y < -0.01) return vec4(0.0);
  float v = cloudShape(d);
  float fine = texture(uNoise3, vec3(d.x, d.y * 2.0, d.z) * 4.1 + vec3(uSkyTime * 0.004)).b;
  v += (fine - 0.42) * 0.07;
  float thr = mix(0.86, 0.3, uCover);
  float dens = smoothstep(thr, thr + 0.065, v);
  vec3 col = vec3(0.0);
  float s = max(dot(d, uSunDir), 0.0);
  dens *= 1.0 - 0.72 * smoothstep(0.995, 0.9996, s) * uSunVis; // the sun always peeks through
  if (dens > 0.001) {
    vec3 toLight = uNight > 0.6 ? uMoonDir : uSunDir;
    float v2 = cloudShape(normalize(d + toLight * 0.1 + vec3(0.0, 0.075, 0.0)));
    float lit = smoothstep(0.0, 1.0, (v - v2) * 4.6 + 0.47);
    float core = smoothstep(thr + 0.08, thr + 0.34, v);
    col = mix(uCloudShade, uCloudLit * 1.12, lit);
    col = mix(col, col * 0.84 + uCloudShade * 0.12, core * (1.0 - lit));
    col += uGlow * pow(s, 7.0) * (1.0 - core) * 0.85 * uSunVis;
    col += vec3(0.55, 0.62, 1.0) * uFlash * (0.6 + core);
  }
  // high wind-blown streaks
  float w = texture(uNoise3, vec3(d.x * 0.7 + uSkyTime * 0.001, d.y * 3.6, d.z * 0.35)).r;
  float wisp = smoothstep(0.52, 0.86, w) * smoothstep(0.06, 0.3, d.y) * 0.5;
  vec3 wcol = mix(uCloudLit, uGlow, 0.35 * s);
  col = mix(wcol, col, dens);
  float a = max(dens, wisp * (1.0 - dens));
  // melt into the haze at the horizon
  float fade = smoothstep(-0.01, 0.12, d.y);
  col = mix(sky, col, 0.35 + 0.65 * fade);
  return vec4(col, a * fade);
}

float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }

vec3 skyColor(vec3 d, float disc) {
  vec3 col = skyGradient(d);
  vec4 c = clouds(d, col);
  float clear = 1.0 - c.a;
  if (disc > 0.5) {
    float s = dot(d, uSunDir);
    col += (uGlow * 0.4 + vec3(1.0, 0.82, 0.55)) * smoothstep(0.99962, 0.99978, s) * 22.0 * uSunVis * clear;
    if (uNight > 0.05) {
      vec3 q = d * 260.0;
      vec3 id = floor(q);
      float h = hash13(id);
      if (h > 0.985) {
        float r = length(fract(q) - 0.5);
        float tw = 0.65 + 0.35 * sin(uSkyTime * (1.5 + h * 7.0) + h * 90.0);
        col += vec3(0.9, 0.93, 1.0) * smoothstep(0.42, 0.05, r) * tw * uNight * (h - 0.985) * 190.0 * clear * smoothstep(0.0, 0.15, d.y);
      }
      float m = dot(d, uMoonDir);
      float disk = smoothstep(0.99935, 0.9995, m);
      if (disk > 0.0) {
        float crater = texture(uNoise3, d * 14.0).r;
        col = mix(col, vec3(0.95, 0.96, 1.0) * (1.9 - crater * 1.1), disk * uNight * clear);
      }
      col += vec3(0.35, 0.45, 0.85) * (pow(max(m, 0.0), 300.0) * 0.5 + pow(max(m, 0.0), 24.0) * 0.08) * uNight;
    }
  }
  col = mix(col, c.rgb, c.a);
  if (uSmoke > 0.01) {
    // war: dirty columns of smoke leaning over the horizon
    vec3 q = vec3(d.x * 2.1 - d.y * 0.9 + uSkyTime * 0.002, d.y * 1.5 - uSkyTime * 0.006, d.z * 2.1);
    float n = texture(uNoise3, q).r + (texture(uNoise3, q * 3.3).g - 0.5) * 0.5;
    float plume = smoothstep(0.5, 0.78, n) * (1.0 - smoothstep(0.04, 0.42, d.y)) * smoothstep(-0.02, 0.03, d.y);
    col = mix(col, uCloudShade * 0.34 + uHorizon * 0.06, plume * uSmoke);
  }
  // thick weather swallows the sky from the horizon up
  col = mix(col, uHazeColor, uHaze * (1.0 - smoothstep(0.0, 0.15 + uHaze * 0.85, d.y) * 0.9));
  // a pale band of moonlit air sits on the sea's edge
  col += vec3(0.045, 0.085, 0.17) * uNight * exp(-abs(d.y) * 22.0);
  col += vec3(0.25, 0.3, 0.55) * uFlash;
  return col;
}
`,W=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`;function Te(e,t){let n=new S({uniforms:e,vertexShader:W,fragmentShader:`
      ${we}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyColor(d, ${t?`0.0`:`1.0`});
        ${t?`col = mix(col, uGround * (0.25 + 0.75 * (1.0 - uNight)), smoothstep(0.02, -0.2, d.y));
             // light the town with a calmer version of the sky, or a pink dusk paints everything magenta
             col = mix(vec3(dot(col, vec3(0.26, 0.62, 0.12))), col, 0.55);`:`col = mix(col, uHorizon * 0.9, smoothstep(0.0, -0.08, d.y));
             if (uUnder > 0.0) {
               vec3 deep = mix(vec3(0.003, 0.03, 0.055), vec3(0.015, 0.2, 0.25), smoothstep(-0.5, 0.6, d.y)) * (1.0 - uNight * 0.75);
               col = mix(col, deep, uUnder);
             }`}
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:2,depthWrite:!1,fog:!1}),r=new T(new g(10,3),n);return r.frustumCulled=!1,r.renderOrder=1e3,r.name=`sky`,r}var Ee=[[-1,.18,41,.23,.55],[-.82,-.57,26,.15,.6],[-.55,.83,15.5,.09,.6],[-.99,-.12,9.5,.055,.65],[-.3,-.95,6.1,.032,.6],[.45,.89,3.9,.018,.5]],G=Ee.map(([e,t,n,r,i])=>{let a=Math.hypot(e,t),o=Math.PI*2/n;return{dx:e/a,dz:t/a,k:o,w:Math.sqrt(9.8*o),amp:r,q:i/(o*r*Ee.length)*Math.min(1,o*r*9),fade:n*22}}),K=1024,q=32,De=K/q,J=-24,Y=[[12,1],[30,.9],[52,.5]],Oe=Array.from({length:6},(e,t)=>[Math.cos(t*Math.PI/3),Math.sin(t*Math.PI/3)]),ke=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ae=class{game;mesh;uniforms;time=0;scale=1;camX=0;camZ=0;floor=new Float32Array(K*K).fill(J);half=new Uint16Array(K*K).fill(t.toHalfFloat(J));depthTex;queue=[];dirty=0;snap=.33;warned=!1;constructor(e,t){this.game=e,this.depthTex=new p(this.half,K,K,ie,se),this.depthTex.minFilter=this.depthTex.magFilter=v,this.depthTex.needsUpdate=!0,this.uniforms={...t,uTime:{value:0},uScale:{value:1},uDepth:{value:this.depthTex},uRipple:{value:Se()},uCenter:{value:new _},uSunColor:{value:new k},uFogColor:{value:new k},uFogDensity:{value:6e-4},uDeep:{value:new k(406094)},uShallow:{value:new k(1361078)},uLight:{value:1},uMoonGlint:{value:0},uLampW:{value:Array.from({length:20},()=>new h)},uLampAmt:{value:0}};let n=G.map(e=>`wave(vec2(${e.dx.toFixed(6)}, ${e.dz.toFixed(6)}), ${e.k.toFixed(6)}, ${e.w.toFixed(6)}, ${e.amp.toFixed(6)}, ${e.q.toFixed(6)}, ${e.fade.toFixed(2)}, p, damp, dist, disp, nrm);`).join(`
`),r=`
      uniform float uTime, uScale;
      uniform sampler2D uDepth;
      uniform vec2 uCenter;
      float floorAt(vec2 p) {
        vec2 uv = p / ${(R*2).toFixed(1)} + 0.5;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return ${J.toFixed(1)};
        return texture2D(uDepth, uv).r;
      }
      float calmAt(vec2 p) {
        float s = smoothstep(-0.6, 0.2, floorAt(p));
        for (int i = 0; i < 6; i++) {
          float a = float(i) * 1.0471976;
          vec2 d = vec2(cos(a), sin(a));
          ${Y.map(([e,t])=>`s = max(s, smoothstep(-0.6, 0.2, floorAt(p + d * ${e.toFixed(1)})) * ${t.toFixed(2)});`).join(`
          `)}
        }
        return 1.0 - 0.8 * s;
      }`,i=new S({uniforms:this.uniforms,transparent:!0,side:2,vertexShader:`
        ${r}
        varying vec3 vWorld;
        varying vec2 vRest;
        varying float vCrest;
        void wave(vec2 d, float k, float w, float amp, float q, float fadeAt, vec2 p, float damp, float dist, inout vec3 disp, inout vec3 nrm) {
          float a = amp * uScale * damp * (1.0 - smoothstep(fadeAt * 0.5, fadeAt, dist));
          float f = k * dot(d, p) - w * uTime;
          float s = sin(f), c = cos(f);
          disp += vec3(d.x * q * a * c, a * s, d.y * q * a * c);
          nrm.x -= d.x * k * a * c;
          nrm.z -= d.y * k * a * c;
          nrm.y -= q * k * a * s;
        }
        varying vec3 vNormalW;
        void main() {
          vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
          vec2 p = wp.xz;
          float depth = -floorAt(p);
          float damp = (0.12 + 0.88 * smoothstep(0.2, 5.0, depth)) * calmAt(p);
          float dist = distance(p, uCenter);
          vec3 disp = vec3(0.0);
          vec3 nrm = vec3(0.0, 1.0, 0.0);
          ${n}
          vRest = p;
          vWorld = vec3(p.x + disp.x, disp.y, p.y + disp.z);
          vCrest = disp.y / max(0.3, 0.55 * uScale);
          vNormalW = nrm;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
        }`,fragmentShader:`
        ${we}
        ${r}
        uniform sampler2D uRipple;
        uniform vec3 uSunColor, uFogColor, uDeep, uShallow;
        uniform float uFogDensity, uLight, uMoonGlint, uLampAmt;
        uniform vec4 uLampW[20];
        varying vec3 vWorld;
        varying vec2 vRest;
        varying float vCrest;
        varying vec3 vNormalW;
        void main() {
          vec3 toEye = cameraPosition - vWorld;
          float dist = length(toEye);
          vec3 V = toEye / dist;
          vec2 p = vWorld.xz;
          vec2 r1 = texture2D(uRipple, p / 17.0 + vec2(uTime * 0.021, uTime * 0.009)).rg - 0.5;
          vec2 r2 = texture2D(uRipple, p.yx / 5.3 + vec2(-uTime * 0.043, uTime * 0.031)).rg - 0.5;
          vec2 r3 = texture2D(uRipple, p / 83.0 - vec2(uTime * 0.006, uTime * 0.004)).rg - 0.5;
          float calm = 1.0 / (1.0 + dist * 0.0022);
          vec2 slope = (r1 * 0.27 + r2 * 0.17 * calm + r3 * 0.26) * (0.7 + 0.3 * uScale);
          vec3 N = normalize(vec3(vNormalW.x - slope.x * calm, max(vNormalW.y, 0.35), vNormalW.z - slope.y * calm));
          float floorY = floorAt(p);
          if (floorY - vWorld.y > 1.4) discard; // well inland: the terrain owns this pixel
          float depth = max(vWorld.y - floorY, 0.0);
          float still = max(-floorAt(vRest), 0.0);

          if (!gl_FrontFacing) {
            // seen from below: a bright rippling window
            float up = clamp(-V.y, 0.0, 1.0);
            vec3 under = mix(uDeep * 1.2, uShallow * 0.8 + uHorizon * 0.25, smoothstep(0.35, 0.95, up + slope.x * 1.6));
            gl_FragColor = vec4(under * uLight, 0.86);
            return;
          }

          float ndv = max(dot(N, V), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          vec3 Rm = reflect(-V, N);
          vec3 R = Rm;
          R.y = abs(R.y) * 0.92 + 0.015;
          R = normalize(R);
          // soften the clouds in the reflection so ripples do not look oily
          vec3 refl = mix(skyGradient(R), skyColor(R, 0.0), 0.55);

          // body colour: turquoise over sand, deep teal-navy offshore
          float shal = exp(-still * 0.33);
          vec3 body = mix(uDeep, uShallow, shal);
          body = mix(body, uShallow * 1.25 + vec3(0.03, 0.05, 0.02), exp(-still * 1.1) * 0.7);
          body *= uLight;
          // light scattering through wave crests
          body += uShallow * uLight * clamp(vCrest, 0.0, 1.0) * 0.22 * (0.4 + pow(max(dot(-V, uSunDir), 0.0) , 2.0));

          vec3 col = mix(body, refl, clamp(fres * 0.92, 0.0, 1.0));

          // sun (or moon) glitter path
          vec3 L = uNight > 0.6 ? uMoonDir : uSunDir;
          vec3 H = normalize(L + V);
          vec3 Ng = normalize(vec3(N.x - (r2.x * 0.5) * calm, N.y, N.z - (r2.y * 0.5) * calm));
          float nh = max(dot(Ng, H), 0.0);
          float sharp = 1.0 / (1.0 + dist * 0.004); // broaden far away so the path shimmers without crawling
          float spark = pow(nh, 140.0 + 320.0 * sharp) * (4.0 + 7.0 * sharp) + pow(nh, 90.0) * 0.55 + pow(max(dot(N, H), 0.0), 28.0) * 0.1;
          col += uSunColor * spark * uSunVis * (0.35 + 0.65 * smoothstep(0.0, 0.15, L.y));

          // foam: a solid lip at the shore and rings rolling in
          vec4 lace = texture2D(uRipple, p / 9.0 + vec2(uTime * 0.012, -uTime * 0.008));
          float n = texture2D(uRipple, p / 31.0 - vec2(uTime * 0.007)).b;
          float edge = 1.0 - smoothstep(0.12, 0.55 + n * 0.5, depth);
          float ringPhase = fract(still * 0.52 + uTime * 0.19 + n * 0.55);
          float ring = smoothstep(0.62, 0.78, ringPhase) * (1.0 - smoothstep(0.8, 0.98, ringPhase));
          ring *= (1.0 - smoothstep(0.9, 4.2, still)) * smoothstep(0.35, 0.65, 1.0 - lace.a + n * 0.4);
          float crestFoam = smoothstep(0.72, 1.15, vCrest + (n - 0.5) * 0.8) * (1.0 - lace.a) * smoothstep(1.05, 2.2, uScale);
          float foam = clamp(edge * (0.75 + 0.25 * (1.0 - lace.a)) + ring * 0.85 + crestFoam, 0.0, 1.0);
          vec3 foamCol = (vec3(0.78, 0.83, 0.85) * (0.3 + 0.7 * uLight) + uSunColor * 0.12 * uSunVis);
          col = mix(col, foamCol, foam);

          float alpha = mix(0.5, 1.0, smoothstep(0.1, 4.5, depth));
          alpha = max(alpha, max(fres, foam));

          float fog = 1.0 - exp(-pow(uFogDensity * dist, 2.0));
          // by night the far sea stays darker than the sky above it, which draws the horizon
          float dim = mix(1.0, 0.5, uNight);
          col = mix(col, uFogColor * dim, fog);
          // blend the far rim into the sky
          float rim = smoothstep(1500.0, 3200.0, dist);
          col = mix(col, uHorizon * 0.9 * dim, rim * 0.75);

          // moon: a broken silver road, and wave faces turned to it. Added after the fog so it cuts through.
          if (uMoonGlint > 0.0) {
            vec3 Lm = normalize(vec3(uMoonDir.x, 0.24 * length(uMoonDir.xz), uMoonDir.z));
            float nm = max(dot(Ng, normalize(Lm + V)), 0.0);
            float road = pow(nm, 300.0) * 3.4 + pow(nm, 45.0) * 0.2;
            float face = smoothstep(0.03, 0.2, dot(N.xz, normalize(uMoonDir.xz)));
            col += vec3(0.5, 0.68, 1.0) * (road + face * 0.032 + clamp(vCrest, 0.0, 1.0) * 0.018) * uMoonGlint * (1.0 - fog * 0.55) * (1.0 - foam);
          }

          // lanterns and lit windows trail down into the water
          if (uLampAmt > 0.0) {
            float glow = 0.0;
            for (int i = 0; i < 20; i++) {
              vec4 L = uLampW[i];
              if (L.w <= 0.0) continue;
              vec3 t = L.xyz - vWorld;
              float along = dot(t, Rm);
              if (along <= 0.0) continue;
              vec3 off = t - Rm * along;
              float d2 = dot(off.xz, off.xz) + off.y * off.y * 0.05;
              glow += L.w * (exp(-d2 * 1.7) / (1.0 + along * along * 0.0025) + 0.035 / (1.0 + dot(t, t) * 0.05));
            }
            col += vec3(1.0, 0.56, 0.2) * min(glow, 2.4) * uLampAmt * (1.0 - fog * 0.6);
          }

          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new T(this.grid(256),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,this.mesh.name=`ocean`}grid(e){this.snap=84/e;let t=new Float32Array((e+1)*(e+1)*3),n=t=>{let n=t/e*2-1;return n*42+Math.sign(n)*n**4*3600},r=0;for(let i=0;i<=e;i++)for(let a=0;a<=e;a++)t[r++]=n(a),t[r++]=0,t[r++]=n(i);let i=new Uint32Array(e*e*6);r=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=t*(e+1)+n,o=a+1,s=a+e+1,c=s+1;i[r++]=a,i[r++]=s,i[r++]=o,i[r++]=o,i[r++]=s,i[r++]=c}let a=new j;return a.setAttribute(`position`,new O(t,3)),a.setIndex(new O(i,1)),a}setDetail(e){this.mesh.geometry.getAttribute(`position`).count!==(e+1)*(e+1)&&(this.mesh.geometry.dispose(),this.mesh.geometry=this.grid(e))}rebake(e,t){let n=R*2/De,r=[];for(let i=0;i<De;i++)for(let a=0;a<De;a++){let o=-R+(a+.5)*n,s=-R+(i+.5)*n;r.push([(o-e)**2+(s-t)**2,i*De+a])}r.sort((e,t)=>t[0]-e[0]),this.queue=r.map(e=>e[1])}bake(e){if(!this.queue.length)return;let n=this.game.world,r=R*2/K,i=performance.now();do{let e=this.queue.pop(),i=e%De*q,a=Math.floor(e/De)*q;for(let e=a;e<a+q;e++)for(let a=i;a<i+q;a++){let i=n.heightAt(-R+(a+.5)*r,-R+(e+.5)*r);Number.isFinite(i)||(i=J),i=Math.max(J,Math.min(8,i)),this.floor[e*K+a]=i,this.half[e*K+a]=t.toHalfFloat(i)}this.dirty++}while(this.queue.length&&performance.now()-i<e);(this.dirty>=24||!this.queue.length||this.queue.length>976)&&(this.depthTex.needsUpdate=!0,this.dirty=0)}floorAt(e,t){let n=(e/(R*2)+.5)*K-.5,r=(t/(R*2)+.5)*K-.5;if(n<-.5||r<-.5||n>1023.5||r>1023.5)return J;let i=Math.max(0,Math.min(1022,Math.floor(n))),a=Math.max(0,Math.min(1022,Math.floor(r))),o=Math.min(1,Math.max(0,n-i)),s=Math.min(1,Math.max(0,r-a)),c=this.floor,l=a*K+i;return(c[l]*(1-o)+c[l+1]*o)*(1-s)+(c[l+K]*(1-o)+c[l+K+1]*o)*s}ox=0;oz=0;oy=0;calmAt(e,t){let n=ke(-.6,.2,this.floorAt(e,t));for(let[r,i]of Oe)for(let[a,o]of Y)n=Math.max(n,ke(-.6,.2,this.floorAt(e+r*a,t+i*a))*o);return 1-.8*n}displace(e,t,n){let r=(.12+.88*ke(.2,5,-this.floorAt(e,t)))*n,i=Math.hypot(e-this.camX,t-this.camZ),a=0,o=0,s=0;for(let n of G){let c=n.amp*this.scale*r*(1-ke(n.fade*.5,n.fade,i)),l=n.k*(n.dx*e+n.dz*t)-n.w*this.time,u=Math.cos(l);a+=n.dx*n.q*c*u,s+=n.dz*n.q*c*u,o+=c*Math.sin(l)}this.ox=a,this.oy=o,this.oz=s}height(e,t){let n=e,r=t,i=this.calmAt(e,t);for(let a=0;a<3;a++)this.displace(n,r,i),n=e-this.ox,r=t-this.oz;return this.displace(n,r,i),this.oy}advance(e){this.time=(this.time+e)%3600}update(e){this.camX=e.position.x,this.camZ=e.position.z,this.uniforms.uTime.value=this.time,this.uniforms.uScale.value=this.scale,this.uniforms.uCenter.value.set(this.camX,this.camZ),this.mesh.position.set(Math.round(this.camX/this.snap)*this.snap,0,Math.round(this.camZ/this.snap)*this.snap);try{this.bake(this.queue.length>944?14:3)}catch(e){this.warned||console.warn(`ocean bake`,e),this.warned=!0,this.queue.length=0}}};function je(e){return new S({vertexShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tDepth:{value:null},uProj:{value:new A},uProjInv:{value:new A},uCamWorld:{value:new A},uTexel:{value:new _},uWet:{value:0},uRain:{value:0},uTime:{value:0},uMinY:{value:.8},uSkyLow:{value:new k},uSkyHigh:{value:new k}},fragmentShader:`
      uniform sampler2D tScene, tDepth;
      uniform mat4 uProj, uProjInv, uCamWorld;
      uniform vec2 uTexel;
      uniform float uWet, uRain, uTime, uMinY;
      uniform vec3 uSkyLow, uSkyHigh;
      varying vec2 vUv;
      vec3 viewAt(vec2 uv) {
        uv = (floor(uv / uTexel + 0.25) + 0.5) * uTexel;
        vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0);
        return p.xyz / p.w;
      }
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        gl_FragColor = vec4(0.0);
        vec3 P = viewAt(vUv);
        float dist = -P.z;
        if (dist > 90.0) return;
        vec3 W = (uCamWorld * vec4(P, 1.0)).xyz;
        if (W.y < uMinY) return;
        vec3 ax = viewAt(vUv + vec2(uTexel.x, 0.0)) - P, bx = P - viewAt(vUv - vec2(uTexel.x, 0.0));
        vec3 ay = viewAt(vUv + vec2(0.0, uTexel.y)) - P, by = P - viewAt(vUv - vec2(0.0, uTexel.y));
        vec3 Nv = normalize(cross(abs(ax.z) < abs(bx.z) ? ax : bx, abs(ay.z) < abs(by.z) ? ay : by));
        vec3 Nw = mat3(uCamWorld) * Nv;
        float up = smoothstep(0.82, 0.96, Nw.y);
        if (up <= 0.0) return;
        float fade = 1.0 - smoothstep(55.0, 90.0, dist);
        float puddle = smoothstep(0.6, 0.65, noise(W.xz * 0.34) * 0.65 + noise(W.xz * 1.1 + 7.3) * 0.35);

        // drops: one ring per cell, each on its own clock
        float ring = 0.0;
        vec2 wobble = vec2(0.0);
        if (uRain > 0.01 && dist < 40.0) {
          for (int k = 0; k < 2; k++) {
            vec2 q = W.xz / 0.46 + float(k) * 0.43;
            vec2 id = floor(q);
            float h = hash(id + float(k) * 19.1);
            float t = fract(uTime * (1.6 + h) + h * 7.0);
            vec2 c = vec2(hash(id + 3.7), hash(id + 9.2)) * 0.5 + 0.25;
            vec2 d = fract(q) - c;
            float r = length(d);
            float w = smoothstep(0.05, 0.0, abs(r - t * 0.25)) * (1.0 - t) * step(h, uRain * 0.42);
            ring += w + smoothstep(0.08, 0.02, r) * smoothstep(0.16, 0.0, t) * step(h, uRain * 0.42) * 1.5;
            wobble += normalize(d + 1e-4) * w;
          }
        }

        // mirror: march the reflected ray through the depth buffer
        vec3 wn = normalize(vec3(wobble.x * 0.35 + (noise(W.xz * 2.7 + uTime) - 0.5) * 0.06, 1.0, wobble.y * 0.35 + (noise(W.zx * 2.9 - uTime) - 0.5) * 0.06));
        vec3 n = normalize(transpose(mat3(uCamWorld)) * wn);
        vec3 V = normalize(P);
        vec3 R = reflect(V, n);
        float skyT = clamp((mat3(uCamWorld) * R).y * 2.2, 0.0, 1.0);
        vec3 refl = mix(uSkyLow, uSkyHigh, skyT) * 0.42;
        float jitter = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.005837))));
        float t = 0.15 + jitter * 0.2;
        float step_ = 0.25;
        for (int i = 0; i < 22; i++) {
          vec3 p = P + R * t;
          vec4 c = uProj * vec4(p, 1.0);
          if (c.w <= 0.0) break;
          vec2 uv = c.xy / c.w * 0.5 + 0.5;
          if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break;
          float gap = viewAt(uv).z - p.z;
          if (gap > 0.0 && gap < 0.5 + step_ * 1.5) {
            float edge = smoothstep(0.0, 0.08, min(uv.x, 1.0 - uv.x)) * smoothstep(0.0, 0.08, 1.0 - uv.y);
            refl = mix(refl, min(texture2D(tScene, uv).rgb, vec3(6.0)), edge);
            break;
          }
          t += step_;
          step_ *= 1.17;
        }
        float fres = 0.03 + 0.97 * pow(1.0 - max(dot(-V, n), 0.0), 4.0);
        float mirror = uWet * mix(0.05 + fres * 0.28, 0.3 + fres * 0.45, puddle);
        float darken = uWet * mix(0.16, 0.46, puddle);
        float k = up * fade;
        vec3 splash = (uSkyHigh + uSkyLow + vec3(0.12)) * ring * 0.3 * min(uRain * 1.5, 1.0) * (1.0 - smoothstep(18.0, 38.0, dist));
        gl_FragColor = vec4((refl * mirror + splash) * k, clamp(mirror + darken, 0.0, 0.9) * k);
      }`})}var Me=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function Ne(e,t,n={}){return new S({vertexShader:Me,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n})}var Pe=6,Fe=class{renderer;lamps;scene=new oe;cam=new ae(-1,1,1,-1,0,1);quad;main;ao;mips=[];lampRT=new a(4,4,{type:se,depthBuffer:!1});wetRT=new a(4,4,{type:se,depthBuffer:!1});wet=je(Me);w=0;h=0;samples=4;aoOn=!0;seaTop=.8;aoMat=Ne(`
    uniform sampler2D tDepth;
    uniform mat4 uProjInv;
    uniform vec2 uTexel;
    uniform float uProj, uMinY;
    uniform mat4 uCamWorld;
    varying vec2 vUv;
    vec3 viewPos(vec2 uv) {
      // sit exactly on a depth texel, or precision bands appear
      uv = (floor(uv / uTexel + 0.25) + 0.5) * uTexel;
      float d = texture2D(tDepth, uv).x;
      vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      return p.xyz / p.w;
    }
    void main() {
      vec3 P = viewPos(vUv);
      float dist = -P.z;
      // the sea is left alone: waves would read as creases
      float worldY = (uCamWorld * vec4(P, 1.0)).y;
      if (dist > 110.0 || worldY < uMinY) { gl_FragColor = vec4(1.0); return; }
      vec3 dx1 = viewPos(vUv + vec2(uTexel.x, 0.0)) - P, dx2 = P - viewPos(vUv - vec2(uTexel.x, 0.0));
      vec3 dy1 = viewPos(vUv + vec2(0.0, uTexel.y)) - P, dy2 = P - viewPos(vUv - vec2(0.0, uTexel.y));
      vec3 N = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
      float R = 0.85;
      float radius = clamp(R * uProj / dist, 0.004, 0.11);
      float rot = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831;
      float occ = 0.0;
      for (int i = 0; i < 11; i++) {
        float t = (float(i) + 0.5) / 11.0;
        float a = float(i) * 2.399963 + rot;
        vec2 off = vec2(cos(a), sin(a)) * t * radius;
        off.x *= uTexel.x / uTexel.y;
        vec3 v = viewPos(vUv + off) - P;
        float l = length(v) + 1e-4;
        occ += max(0.0, dot(N, v / l) - 0.08) * (1.0 - smoothstep(R * 0.7, R * 1.6, l));
      }
      float ao = clamp(1.0 - occ / 11.0 * 2.5, 0.0, 1.0);
      ao = mix(ao, 1.0, smoothstep(60.0, 110.0, dist));
      gl_FragColor = vec4(ao, ao, ao, 1.0);
    }`,{tDepth:{value:null},uProjInv:{value:new A},uTexel:{value:new _},uProj:{value:1},uMinY:{value:.8},uCamWorld:{value:new A}});down=Ne(`
    uniform sampler2D tSrc;
    uniform vec2 uTexel;
    uniform float uThreshold, uFirst;
    varying vec2 vUv;
    vec3 s(float x, float y) {
      vec3 c = texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb;
      if (uFirst > 0.5) {
        c = min(c, vec3(24.0));
        float b = max(max(c.r, c.g), c.b);
        float soft = clamp(b - uThreshold + 0.5, 0.0, 1.0);
        soft = soft * soft * 0.5;
        c *= max(soft, b - uThreshold) / max(b, 1e-4);
        c /= 1.0 + max(max(c.r, c.g), c.b) * 0.06;
      }
      return c;
    }
    void main() {
      vec3 c = s(0.0, 0.0) * 0.25;
      c += (s(-1.0, -1.0) + s(1.0, -1.0) + s(-1.0, 1.0) + s(1.0, 1.0)) * 0.125;
      c += (s(-2.0, 0.0) + s(2.0, 0.0) + s(0.0, -2.0) + s(0.0, 2.0)) * 0.0625;
      gl_FragColor = vec4(c, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new _},uThreshold:{value:1.3},uFirst:{value:0}});up=Ne(`
    uniform sampler2D tSrc;
    uniform vec2 uTexel;
    varying vec2 vUv;
    vec3 s(float x, float y) { return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
    void main() {
      vec3 c = s(0.0, 0.0) * 4.0;
      c += (s(-1.0, 0.0) + s(1.0, 0.0) + s(0.0, -1.0) + s(0.0, 1.0)) * 2.0;
      c += s(-1.0, -1.0) + s(1.0, -1.0) + s(-1.0, 1.0) + s(1.0, 1.0);
      gl_FragColor = vec4(c / 16.0, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new _}},{blending:2,transparent:!0});composite=Ne(`
    uniform sampler2D tScene, tBloom, tAO;
    uniform vec2 uTexel, uAOTexel;
    uniform float uExposure, uBloom, uSat, uContrast, uVignette, uGrain, uTime, uUnder, uAO, uAspect, uFlash;
    uniform vec3 uTint, uShadows, uHighs, uUnderColor, uRayColor;
    uniform vec2 uSunUv;
    uniform float uRays;
    uniform sampler2D tLamp, tWet, tDepth;
    uniform float uLampOn, uWetOn, uRim, uRainFall, uNear, uFar;
    uniform vec3 uAmbient, uRimColor, uRainColor;
    float viewZ(vec2 uv) { return uNear * uFar / (uFar - texture2D(tDepth, uv).x * (uFar - uNear)); }
    float h21(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
    // one sheet of falling streaks in screen space
    float sheet(vec2 uv, float cols, float rows, float speed) {
      vec2 p = vec2((uv.x * uAspect + uv.y * 0.16) * cols, uv.y * rows + uTime * speed);
      p.y += h21(vec2(floor(p.x), 3.0)) * 7.0;
      vec2 i = floor(p), f = fract(p);
      float x = 0.2 + 0.6 * h21(i + 7.1);
      return step(0.55, h21(i)) * smoothstep(0.11, 0.0, abs(f.x - x)) * smoothstep(0.0, 0.55, f.y) * smoothstep(1.0, 0.7, f.y);
    }
    varying vec2 vUv;
    vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main() {
      vec2 uv = vUv;
      if (uUnder > 0.0) uv += vec2(sin(uv.y * 13.0 + uTime * 1.3), cos(uv.x * 11.0 + uTime * 1.1)) * 0.0011 * uUnder;
      vec3 col = texture2D(tScene, uv).rgb;
      if (uAO > 0.0) {
        float a = texture2D(tAO, uv).r * 2.0;
        a += texture2D(tAO, uv + uAOTexel * vec2(1.2, 0.4)).r + texture2D(tAO, uv - uAOTexel * vec2(1.2, 0.4)).r;
        a += texture2D(tAO, uv + uAOTexel * vec2(-0.4, 1.2)).r + texture2D(tAO, uv - uAOTexel * vec2(-0.4, 1.2)).r;
        a /= 6.0;
        float lum = dot(col, vec3(0.3, 0.6, 0.1));
        // bright things (lamps, sky) are not occluded
        col *= mix(vec3(1.0), mix(vec3(a * a * 0.85, a * a * 0.8, a * a * 0.9) + a * 0.12, vec3(1.0), smoothstep(1.0, 2.5, lum)), uAO);
      }
      vec3 albedo = clamp(col / uAmbient, 0.0, 0.85);
      if (uWetOn > 0.0) {
        // a short vertical smear: wet stone stretches reflections and hides the march steps
        vec2 o = vec2(0.0, uTexel.y * 2.0);
        vec4 w = texture2D(tWet, uv) * 0.4 + (texture2D(tWet, uv + o) + texture2D(tWet, uv - o)) * 0.2
          + (texture2D(tWet, uv + o * 2.2) + texture2D(tWet, uv - o * 2.2)) * 0.1;
        col = col * (1.0 - w.a) + w.rgb;
      }
      if (uLampOn > 0.0) col += (albedo * 0.92 + 0.012) * min(texture2D(tLamp, uv).rgb, vec3(3.5));
      if (uRim > 0.0) {
        // a thin light along silhouettes, so figures stand off whatever is behind them
        float z = viewZ(uv);
        if (z < 28.0) {
          float px = max(uTexel.y * 1.6, 0.0019);
          float side = max(viewZ(uv + vec2(px / uAspect, 0.0)), viewZ(uv - vec2(px / uAspect, 0.0)));
          float edge = max(smoothstep(0.4, 1.4, side - z), smoothstep(0.4, 1.4, viewZ(uv + vec2(0.0, px)) - z));
          col += uRimColor * edge * uRim * (0.25 + albedo) * (1.0 - smoothstep(14.0, 28.0, z));
        }
      }
      vec3 bloom = texture2D(tBloom, uv).rgb;
      col += bloom * uBloom;
      if (uRays > 0.0) {
        // soft shafts from the low sun: smear the bright pixels away from it
        vec2 step = (uSunUv - uv) / 18.0;
        step *= min(1.0, 0.45 / max(length(step) * 18.0, 1e-4));
        vec2 q = uv + step * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.005837))));
        float acc = 0.0, w = 1.0;
        for (int i = 0; i < 18; i++) {
          acc += min(dot(texture2D(tBloom, q).rgb, vec3(0.33)), 5.0) * w;
          w *= 0.9;
          q += step;
        }
        col += uRayColor * min(acc * uRays * 0.05, 0.22) * mix(0.28, 1.0, smoothstep(0.38, 0.72, uv.y));
      }
      if (uUnder > 0.0) {
        float ray = pow(0.5 + 0.5 * sin(uv.x * 21.0 + uv.y * 5.0 + uTime * 0.8), 6.0) * uv.y;
        col = mix(col, col * vec3(0.35, 0.85, 0.95) + uUnderColor * (0.55 + 0.45 * uv.y + ray * 0.6), 0.55 * uUnder);
      }
      col += vec3(0.2, 0.25, 0.4) * uFlash;
      if (uRainFall > 0.0) {
        float r = sheet(uv, 34.0, 3.2, 8.5) + sheet(uv + 0.37, 62.0, 5.5, 11.0) * 0.7 + sheet(uv + 0.71, 110.0, 9.0, 13.0) * 0.45;
        col = mix(col, col * 0.9 + uRainColor, clamp(r * uRainFall, 0.0, 0.3));
      }
      col = aces(col * uExposure * 0.82);
      col = pow(col, vec3(1.0 / 2.2));
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = max(mix(vec3(l), col, uSat), 0.0);
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;
      float dk = 1.0 - clamp(l, 0.0, 1.0);
      col += uShadows * dk * dk + uHighs * l * l;
      vec2 q = (vUv - 0.5) * vec2(min(uAspect, 1.8) * 0.78, 1.0);
      float v = smoothstep(0.3, 0.98, length(q));
      col *= 1.0 - v * uVignette * (1.0 + uUnder * 0.6);
      float n = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453);
      col += (n - 0.5) * (uGrain + 1.0 / 255.0);
      gl_FragColor = vec4(col, 1.0);
    }`,{tScene:{value:null},tBloom:{value:null},tAO:{value:null},uTexel:{value:new _},uAOTexel:{value:new _},uExposure:{value:1},uBloom:{value:.5},uSat:{value:1},uContrast:{value:1},uVignette:{value:.3},uGrain:{value:.01},uTime:{value:0},uUnder:{value:0},uAO:{value:1},uAspect:{value:1.7},uFlash:{value:0},uTint:{value:new s(1,1,1)},uShadows:{value:new s},uHighs:{value:new s},uUnderColor:{value:new k(679790)},uRayColor:{value:new k},uSunUv:{value:new _},uRays:{value:0},tLamp:{value:null},tWet:{value:null},tDepth:{value:null},uLampOn:{value:0},uWetOn:{value:0},uRim:{value:0},uRainFall:{value:0},uNear:{value:.3},uFar:{value:6e3},uAmbient:{value:new k(1,1,1)},uRimColor:{value:new k},uRainColor:{value:new k}});constructor(e,t){this.renderer=e,this.lamps=t;let n=new j;n.setAttribute(`position`,new c([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new T(n,this.composite),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.ao=new a(4,4,{depthBuffer:!1})}setSize(e,t,n){if(e=Math.max(16,Math.round(e)),t=Math.max(16,Math.round(t)),e!==this.w||t!==this.h||n!==this.samples){this.w=e,this.h=t,this.samples=n,this.main?.dispose(),this.main?.depthTexture?.dispose(),this.main=new a(e,t,{type:se,samples:n,depthTexture:new i(e,t)}),this.ao.setSize(e>>1,t>>1),this.lampRT.setSize(e>>1,t>>1),this.wetRT.setSize(e>>1,t>>1);for(let e of this.mips)e.dispose();this.mips=[];for(let n=0;n<Pe;n++)this.mips.push(new a(Math.max(2,e>>n+1),Math.max(2,t>>n+1),{type:se,depthBuffer:!1}))}}draw(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.cam)}render(e,t,n,r){let i=this.renderer;i.setRenderTarget(this.main),i.clear(),i.render(e,t),r();let a=i.autoClear;i.autoClear=!1;let o=this.composite.uniforms;if(this.aoOn){let e=this.aoMat.uniforms;e.tDepth.value=this.main.depthTexture,e.uProjInv.value.copy(t.projectionMatrixInverse),e.uTexel.value.set(1/this.w,1/this.h),e.uProj.value=t.projectionMatrix.elements[5]*.5,e.uMinY.value=this.seaTop,e.uCamWorld.value.copy(t.matrixWorld),this.draw(this.aoMat,this.ao),o.tAO.value=this.ao.texture,o.uAOTexel.value.set(1/this.ao.width,1/this.ao.height)}o.uAO.value=this.aoOn?.9:0,this.lamps.active&&this.lamps.render(i,t,this.main.depthTexture,this.lampRT,this.w,this.h),o.uLampOn.value=+!!this.lamps.active,o.tLamp.value=this.lampRT.texture;let s=this.wet.uniforms,c=s.uWet.value>.02;c&&(s.tScene.value=this.main.texture,s.tDepth.value=this.main.depthTexture,s.uProj.value.copy(t.projectionMatrix),s.uProjInv.value.copy(t.projectionMatrixInverse),s.uCamWorld.value.copy(t.matrixWorld),s.uTexel.value.set(1/this.w,1/this.h),s.uTime.value=n%100,s.uMinY.value=this.seaTop,this.draw(this.wet,this.wetRT)),o.uWetOn.value=+!!c,o.tWet.value=this.wetRT.texture,o.tDepth.value=this.main.depthTexture,o.uNear.value=t.near,o.uFar.value=t.far,o.uTexel.value.set(1/this.w,1/this.h);let l=this.main,u=this.down.uniforms;for(let e=0;e<Pe;e++)u.tSrc.value=l.texture,u.uTexel.value.set(1/l.width,1/l.height),u.uFirst.value=+(e===0),this.draw(this.down,this.mips[e]),l=this.mips[e];let d=this.up.uniforms;for(let e=5;e>0;e--)d.tSrc.value=this.mips[e].texture,d.uTexel.value.set(1/this.mips[e].width,1/this.mips[e].height),this.draw(this.up,this.mips[e-1]);o.tScene.value=this.main.texture,o.tBloom.value=this.mips[0].texture,o.uTime.value=n,o.uAspect.value=t.aspect,this.draw(this.composite,null),i.autoClear=a}},Ie=1,Le=2,Re=4,ze=24,Be=new A,Ve=new N,He=new E,Ue=new s,We=new s,Ge=new s,Ke=new s(0,0,1),qe=new k,Je=new k,Ye=class{cap;mesh;d;n=0;next=0;fade=null;curve=1;constructor(e,t,n,r=!1){this.cap=e,this.mesh=new ee(t,n,e),this.mesh.instanceMatrix.setUsage(u),this.mesh.instanceColor=new o(new Float32Array(e*3).fill(1),3),this.mesh.instanceColor.setUsage(u),this.mesh.frustumCulled=!1,this.mesh.castShadow=r,this.mesh.count=0,this.d=new Float32Array(e*ze)}add(e){let t;this.n<this.cap?t=this.n++:(t=this.next,this.next=(this.next+1)%this.cap);let n=this.d,r=t*ze;qe.setHex(e.c0).multiplyScalar(e.glow??1),Je.setHex(e.c1).multiplyScalar(e.glow??1),n[r]=e.x,n[r+1]=e.y,n[r+2]=e.z,n[r+3]=e.vx,n[r+4]=e.vy,n[r+5]=e.vz,n[r+6]=0,n[r+7]=e.life,n[r+8]=e.size,n[r+9]=e.end,n[r+10]=qe.r,n[r+11]=qe.g,n[r+12]=qe.b,n[r+13]=Je.r,n[r+14]=Je.g,n[r+15]=Je.b,n[r+16]=e.gravity,n[r+17]=e.drag,n[r+18]=e.spin,n[r+19]=e.flags,n[r+20]=Math.random()*6.283,n[r+21]=Math.random()*6.283,n[r+22]=e.sx??1,n[r+23]=e.sy??1}update(e,t,n){let r=this.d,i=this.mesh.instanceColor.array,a=0;for(;a<this.n;){let o=a*ze,s=r[o+6]+e;if(s>=r[o+7]){this.n--,a<this.n&&r.copyWithin(o,this.n*ze,this.n*ze+ze);continue}r[o+6]=s;let c=r[o+19],l=Math.exp(-r[o+17]*e);r[o+3]=r[o+3]*l+t.x*e*r[o+17]*.5,r[o+5]=r[o+5]*l+t.z*e*r[o+17]*.5,r[o+4]=r[o+4]*l-r[o+16]*e,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;let u=s/r[o+7];c&Ie&&(r[o+1]=n(r[o],r[o+2])+.05);let d=Math.min(1,u*9+.25),f=u>.68?1-(u-.68)/.32:1,p=this.fade?r[o+8]*(1+(r[o+9]-1)*u):r[o+8]*(1+(r[o+9]-1)*u)*d*Math.max(.02,f);if(this.fade&&(this.fade.array[a]=Math.min(1,u*8)*(1-u)**this.curve),Ue.set(r[o],r[o+1],r[o+2]),We.set(p*r[o+22],p*r[o+23],p*r[o+22]),c&Le){Ge.set(r[o+3],r[o+4],r[o+5]);let e=Ge.length();Ve.setFromUnitVectors(Ke,e>.01?Ge.divideScalar(e):Ke),We.set(p,p,p*(1+e*.28))}else c&Ie?Ve.setFromEuler(He.set(0,r[o+20],0)):c&Re?(Ve.setFromEuler(He.set(Math.sin(s*4+r[o+20])*1.1,r[o+21]+s*r[o+18],Math.cos(s*3.1+r[o+21])*.9)),Ue.x+=Math.sin(s*2.3+r[o+20])*.25):Ve.setFromEuler(He.set(r[o+20]+s*r[o+18],r[o+21]+s*r[o+18]*.7,0));Be.compose(Ue,Ve,We),this.mesh.setMatrixAt(a,Be);let m=Math.min(1,u*1.7);i[a*3]=r[o+10]+(r[o+13]-r[o+10])*m,i[a*3+1]=r[o+11]+(r[o+14]-r[o+11])*m,i[a*3+2]=r[o+12]+(r[o+15]-r[o+12])*m,a++}this.mesh.count=this.n,this.n&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,this.n*16),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.clearUpdateRanges(),this.mesh.instanceColor.addUpdateRange(0,this.n*3),this.mesh.instanceColor.needsUpdate=!0,this.fade&&(this.fade.needsUpdate=!0))}},X=(e,t)=>e+Math.random()*(t-e),Z=e=>e[Math.random()*e.length|0],Xe=class{group=new f;puff;glow;bit;glass;flare;foam;foamLight={value:1};lights=[];nextLight=0;density=1;constructor(e){let t=new F(1.3,1.3),n=new o(new Float32Array(1400),1);n.setUsage(u),t.setAttribute(`aAlpha`,n);let r=new S({uniforms:{...l.clone(I.fog),uNoise:{value:e},uLight:this.foamLight},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
        #include <fog_pars_vertex>
        attribute float aAlpha;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          vec4 mvPosition = viewMatrix * modelMatrix * vec4(instanceMatrix[3].xyz, 1.0);
          float dist = length(mvPosition.xyz);
          // never wider than a small share of the view, and smaller still right by the camera
          float size = min(length(instanceMatrix[0].xyz), dist * 0.2) * mix(0.55, 1.0, smoothstep(2.0, 10.0, dist));
          mvPosition.xy += position.xy * size;
          vUv = uv;
          vSeed = fract(vec2(float(gl_InstanceID) * 0.137, float(gl_InstanceID) * 0.291));
          vTint = instanceColor;
          vAlpha = aAlpha * smoothstep(1.0, 6.5, dist);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        uniform sampler2D uNoise;
        uniform float uLight;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          float n = texture2D(uNoise, vUv * 0.45 + vSeed).b;
          float r = length(vUv - 0.5) * 2.0 + (n - 0.5) * 0.55;
          float a = (1.0 - smoothstep(0.25, 1.0, r)) * vAlpha * 0.8;
          if (a < 0.004) discard;
          vec3 col = vTint * (0.25 + 0.75 * uLight) * (0.75 + 0.5 * vUv.y);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`}),i=new P(.5,.5,.35,10),a=new D({roughness:.35}),s=new x({fog:!1}),c=`
      attribute float aAlpha;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vAlpha;
      void main() {
        vec4 mv = viewMatrix * modelMatrix * vec4(instanceMatrix[3].xyz, 1.0);
        float dist = length(mv.xyz);
        mv.xy += position.xy * min(length(instanceMatrix[0].xyz), dist * 0.45);
        vUv = uv;
        vTint = instanceColor;
        vAlpha = aAlpha * smoothstep(0.8, 4.0, dist);
        gl_Position = projectionMatrix * mv;
      }`,d=new S({uniforms:{uLight:this.foamLight},transparent:!0,depthWrite:!1,vertexShader:c.replace(`aAlpha * smoothstep`,`1.0 * smoothstep`).replace(`attribute float aAlpha;`,``),fragmentShader:`
        uniform float uLight;
        varying vec2 vUv;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          float rim = smoothstep(0.55, 0.88, r) * (1.0 - smoothstep(0.9, 1.0, r));
          float glint = 1.0 - smoothstep(0.08, 0.2, length(vUv - vec2(0.36, 0.66)));
          float a = (rim * 0.75 + glint + (1.0 - smoothstep(0.9, 1.0, r)) * 0.07) * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vTint * (0.3 + 0.7 * uLight), min(a, 0.9));
        }`}),f=new F(1.3,1.3),p=new o(new Float32Array(240),1);p.setUsage(u),f.setAttribute(`aAlpha`,p),this.flare=new Ye(240,f,new S({uniforms:{uNoise:{value:e}},transparent:!0,depthWrite:!1,vertexShader:c,fragmentShader:`
        uniform sampler2D uNoise;
        varying vec2 vUv;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          float r = length(vUv - 0.5) * 2.0 + (texture2D(uNoise, vUv * 0.5 + vTint.rg * 0.13).b - 0.5) * 0.5;
          float a = (1.0 - smoothstep(0.35, 1.0, r)) * min(1.0, vAlpha * 1.5);
          if (a < 0.004) discard;
          gl_FragColor = vec4(vTint, a);
        }`})),this.flare.fade=p,this.flare.mesh.renderOrder=4,this.puff=new Ye(1400,t,r),this.puff.fade=n,this.puff.curve=1.25,this.puff.mesh.renderOrder=3,s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float lensDist = length((modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz);
        float cube = max(length(instanceMatrix[0].xyz) * 0.8, 1e-4);
        transformed *= min(1.0, lensDist * 0.08 / cube) * mix(0.25, 1.0, smoothstep(2.0, 11.0, lensDist));`)},this.glow=new Ye(1600,new b(.8,.8,.8),s),this.bit=new Ye(900,i,a),this.glass=new Ye(240,new F(1,1),d);let m=new F(1,1).rotateX(-Math.PI/2),h=new o(new Float32Array(700),1);h.setUsage(u),m.setAttribute(`aAlpha`,h),this.foam=new Ye(700,m,new S({uniforms:{uNoise:{value:e},uLight:this.foamLight},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`
        attribute float aAlpha;
        varying vec2 vUv;
        varying vec2 vWorld;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aAlpha;
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorld = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        uniform sampler2D uNoise;
        uniform float uLight;
        varying vec2 vUv;
        varying vec2 vWorld;
        varying float vAlpha;
        void main() {
          vec4 n = texture2D(uNoise, vWorld / 4.3);
          float disc = 1.0 - smoothstep(0.18, 0.5, length(vUv - 0.5) + (n.b - 0.5) * 0.18);
          float a = disc * clamp(1.2 - n.a * 0.8, 0.0, 1.0) * vAlpha * 1.1;
          gl_FragColor = vec4(vec3(0.82, 0.88, 0.9) * (0.2 + 0.8 * uLight), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.foam.fade=h,this.foam.mesh.renderOrder=2,this.group.add(this.puff.mesh,this.glow.mesh,this.bit.mesh,this.glass.mesh,this.foam.mesh,this.flare.mesh);for(let e=0;e<2;e++){let e=new C(0xffa050,0,30,1.6);this.lights.push({light:e,age:1,life:1,peak:0}),this.group.add(e)}this.group.name=`particles`}flash(e,t,n,r,i,a,o){let s=this.lights[this.nextLight];this.nextLight=(this.nextLight+1)%this.lights.length,s.light.position.set(e,t,n),s.light.color.setHex(r),s.light.distance=o,s.age=0,s.life=a,s.peak=i}emit(e,t,n={}){let r=n.scale??1,i=n.velocity?.x??0,a=n.velocity?.y??0,o=n.velocity?.z??0,s=n.color,c=e=>Math.max(1,Math.round((n.count??e)*this.density)),{x:l,y:u,z:d}=t,f=(e,t,n)=>{e.add({x:l+X(-t,t),y:u+X(-t,t)*.6,z:d+X(-t,t),vx:i,vy:a,vz:o,end:1,c1:n.c0,gravity:0,drag:.5,spin:X(-3,3),flags:0,...n})};switch(e){case`smoke`:for(let e=c(6);e--;)f(this.puff,.3*r,{vx:i+X(-.5,.5)*r,vy:a+X(.7,1.8)*r,vz:o+X(-.5,.5)*r,life:X(1.1,2.1),size:X(.35,.7)*r,end:2.3,c0:s??Z([7827822,9275267,6117719]),c1:s??0xaaa5a2,drag:.7,spin:X(-.8,.8)});break;case`steam`:for(let e=c(5);e--;)f(this.puff,.15*r,{vx:i+X(-.3,.3),vy:a+X(1.2,2.4)*r,vz:o+X(-.3,.3),life:X(.9,1.8),size:X(.25,.5)*r,end:2.4,c0:s??0xf2f4f6,drag:1,spin:X(-1,1)});break;case`fire`:for(let e=c(8);e--;)f(this.glow,.28*r,{vx:i+X(-.4,.4)*r,vy:a+X(.8,2.6)*r,vz:o+X(-.4,.4)*r,life:X(.35,.8),size:X(.16,.38)*r,end:.25,c0:s??Z([0xffc01c,0xff8a0c,0xffd84a]),c1:0xc82404,glow:1.7,drag:1.2,spin:X(-5,5),sy:1.35});Math.random()<.25*this.density&&f(this.puff,.3*r,{y:u+.9*r,vy:X(1.2,2),life:X(1.4,2.4),size:.3*r,end:2.2,c0:3813936,c1:6972514,drag:.6});break;case`embers`:for(let e=c(6);e--;)f(this.glow,.5*r,{vx:i+X(-.8,.8),vy:a+X(.6,2.4),vz:o+X(-.8,.8),life:X(1.2,3),size:X(.04,.09)*r,c0:s??0xffa832,c1:0xd83a10,glow:3.2,drag:.8,gravity:-.25});break;case`spark`:for(let e=c(14);e--;)f(this.glow,.05,{vx:i+X(-5,5)*r,vy:a+X(0,6)*r,vz:o+X(-5,5)*r,life:X(.2,.55),size:.06*r,c0:s??0xfff0b0,c1:0xff8a20,glow:3.5,gravity:16,drag:1,flags:Le});break;case`muzzle`:for(let e=c(8);e--;)f(this.glow,.08*r,{vx:i+X(-2,2),vy:a+X(-1,2),vz:o+X(-2,2),life:X(.06,.14),size:X(.15,.4)*r,end:1.6,c0:s??0xfff2b0,c1:0xff8a1c,glow:4,drag:6});for(let e=c(5);e--;)f(this.puff,.1,{vx:i*.4+X(-.9,.9),vy:X(.1,1),vz:o*.4+X(-.9,.9),life:X(.5,1),size:X(.15,.35)*r,end:2.6,c0:0xd9d5cc,drag:2.5});this.flash(l,u,d,0xffc060,30*r,.1,12*r);break;case`explosion`:for(let e=c(12);e--;)f(this.flare,.9*r,{vx:i+X(-4,4)*r,vy:a+X(.5,5)*r,vz:o+X(-4,4)*r,life:X(.3,.7),size:X(1,2)*r,end:1.6,c0:Z([0xffb828,0xff7a08,0xf04c02]),c1:5902338,glow:1.15,drag:4});f(this.flare,.1*r,{y:u+.8*r,life:.18,size:2.6*r,end:1.7,c0:0xfff0c0,glow:2.4,drag:4,spin:0});for(let e=c(12);e--;)f(this.glow,.5*r,{vx:i+X(-9,9)*r,vy:a+X(-1,10)*r,vz:o+X(-9,9)*r,life:X(.2,.5),size:X(.14,.32)*r,end:.3,c0:Z([0xffe46a,0xffae14,0xff6e04]),c1:0xb82004,glow:2.1,drag:4,spin:X(-8,8)});for(let e=c(24);e--;)f(this.puff,.8*r,{vx:i+X(-3,3)*r,vy:a+X(.8,4.5)*r,vz:o+X(-3,3)*r,life:X(1.3,2.8),size:X(.8,1.5)*r,end:2.4,c0:Z([4863532,5917764,3681318]),c1:9341060,drag:1.8,spin:X(-1.5,1.5)});for(let e=c(22);e--;)f(this.glow,.2,{vx:X(-11,11)*r,vy:X(2,13)*r,vz:X(-11,11)*r,life:X(.5,1.3),size:.09*r,c0:0xffd060,c1:0xff5a14,glow:3,gravity:17,drag:.7,flags:Le});this.flash(l,u+1,d,0xff9a40,260*r,.45,42*r);break;case`dust`:for(let e=c(8);e--;)f(this.puff,.3*r,{vx:i+X(-1.6,1.6)*r,vy:a+X(.1,1)*r,vz:o+X(-1.6,1.6)*r,life:X(.4,.85),size:X(.22,.45)*r,end:1.9,c0:s??Z([0xc9a878,0xb8966a,0xdcc096]),drag:3});break;case`splash`:for(let e=c(22);e--;)f(this.bit,.25*r,{vx:i+X(-2.4,2.4)*r,vy:a+X(2.5,7)*Math.sqrt(r),vz:o+X(-2.4,2.4)*r,life:X(.55,1.15),size:X(.09,.23)*r,c0:s??Z([0xffffff,0xcdf0f8,9426660]),gravity:15,drag:.4,spin:X(-8,8)});for(let e=c(4);e--;)f(this.foam,.5*r,{vx:X(-1,1)*r,vy:0,vz:X(-1,1)*r,life:X(1,2),size:X(1,1.7)*r,end:2.4,c0:0xffffff,drag:1.6,flags:Ie});break;case`wake`:for(let e=c(3);e--;)f(this.foam,.6*r,{vx:i*.15+X(-.9,.9)*r,vy:0,vz:o*.15+X(-.9,.9)*r,life:X(3,5),size:X(1.6,2.6)*r,end:2.3,c0:0xffffff,drag:.5,flags:Ie});for(let e=c(3);e--;)f(this.bit,.8*r,{vx:X(-1,1),vy:X(.6,2),vz:X(-1,1),life:X(.3,.6),size:X(.08,.16)*r,c0:s??0xf0fbff,gravity:9});break;case`bubbles`:for(let e=c(7);e--;)f(this.glass,.3*r,{vx:i+X(-.3,.3),vy:a+X(.6,1.8),vz:o+X(-.3,.3),life:X(.9,2.2),size:X(.06,.2)*r,end:1.3,c0:s??0xd8fbff,drag:.8});break;case`sparkle`:for(let e=c(12);e--;)f(this.glow,.5*r,{vx:i+X(-1,1)*r,vy:a+X(.2,2)*r,vz:o+X(-1,1)*r,life:X(.45,1.1),size:X(.05,.13)*r,end:.3,c0:s??Z([0xffe27a,0xfff7d0,0xffc83c]),glow:3,drag:2,spin:X(-9,9)});break;case`firework`:{let e=s??Z([0xff3838,3711231,0xffd020,5832560,0xff58d0,0xffffff]),t=c(90);for(let n=0;n<t;n++){let t=Math.random()*6.283,i=X(-1,1),a=Math.sqrt(1-i*i)*X(8,11)*r;f(this.glow,.05,{vx:Math.cos(t)*a,vy:i*10*r,vz:Math.sin(t)*a,life:X(1,1.8),size:.17*r,c0:e,c1:n%5?e:0xffffff,glow:3.4,gravity:3.5,drag:1.7,flags:Le})}this.flash(l,u,d,e,180*r,.6,70*r);break}case`leaves`:for(let e=c(10);e--;)f(this.bit,1.2*r,{vx:i+X(-1,1),vy:a+X(-.2,1),vz:o+X(-1,1),life:X(2.2,4.5),size:X(.14,.26)*r,c0:s??Z([5154876,8830002,0xd89a24,0xc4561c]),gravity:1.3,drag:1.4,spin:X(-3,3),flags:Re,sy:.35})}}update(e,t,n){this.puff.update(e,t,n),this.glow.update(e,t,n),this.bit.update(e,t,n),this.glass.update(e,t,n),this.flare.update(e,t,n),this.foam.update(e,t,n);for(let t of this.lights){t.age+=e;let n=Math.min(1,t.age/t.life);t.light.intensity=t.peak*(1-n)*(1-n)}}},Ze=36;function Qe(e,t){let n=L(t?91:17),r=new F(1,1),i=new m;i.index=r.index,i.setAttribute(`position`,r.getAttribute(`position`)),i.setAttribute(`uv`,r.getAttribute(`uv`));let a=new Float32Array(e*4);for(let e=0;e<a.length;e++)a[e]=n();i.setAttribute(`seed`,new o(a,4)),i.instanceCount=0;let c=new S({uniforms:{uTime:{value:0},uCenter:{value:new s},uWind:{value:new _},uColor:{value:new k(.7,.8,1)}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
      attribute vec4 seed;
      uniform float uTime;
      uniform vec3 uCenter;
      uniform vec2 uWind;
      varying vec2 vUv;
      varying float vFade;
      void main() {
        vUv = uv;
        float B = ${Ze.toFixed(1)};
        float speed = ${t?`1.3 + seed.w * 1.1`:`19.0 + seed.w * 9.0`};
        vec3 vel = vec3(uWind.x, -speed, uWind.y);
        vec3 p = seed.xyz * B + vel * uTime;
        ${t?`p.x += sin(uTime * (0.6 + seed.w) + seed.y * 40.0) * 0.8; p.z += cos(uTime * (0.5 + seed.x) + seed.z * 40.0) * 0.8;`:``}
        p = uCenter + mod(p - uCenter + B * 0.5, B) - B * 0.5;
        vec3 view = normalize(cameraPosition - p);
        ${t?`vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), view));
             vec3 up = cross(view, right);
             float s = 0.05 + seed.w * 0.06;
             p += (right * position.x + up * position.y) * s;`:`vec3 axis = normalize(vel);
             vec3 right = normalize(cross(axis, view));
             p += right * position.x * (0.016 + seed.w * 0.016) + axis * position.y * (0.8 + seed.w * 0.7);`}
        float d = distance(p, cameraPosition);
        vFade = smoothstep(1.0, 4.0, d) * (1.0 - smoothstep(B * 0.35, B * 0.5, d));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vFade;
      void main() {
        ${t?`float a = smoothstep(0.5, 0.2, length(vUv - 0.5)) * 0.9 * vFade;`:`float a = (1.0 - abs(vUv.x - 0.5) * 2.0) * smoothstep(0.0, 0.5, vUv.y) * 0.42 * vFade;`}
        gl_FragColor = vec4(uColor, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new T(i,c);return l.frustumCulled=!1,l.visible=!1,l.renderOrder=5,{mesh:l,g:i,mat:c,count:e}}var $e=class{group=new f;rain=Qe(9e3,!1);snow=Qe(4e3,!0);ash=Qe(1600,!0);bolt;boltPos;t=0;next=4;strikeAge=9;thunderIn=-1;flash=0;constructor(){let e=new j;this.boltPos=new O(new Float32Array(144),3);let t=[];for(let e=0;e<23;e++){let n=e*2;t.push(n,n+1,n+2,n+2,n+1,n+3)}e.setAttribute(`position`,this.boltPos),e.setIndex(t),this.bolt=new T(e,new x({color:new k(6,7,12),side:2,fog:!1})),this.bolt.frustumCulled=!1,this.bolt.visible=!1,this.group.add(this.rain.mesh,this.snow.mesh,this.ash.mesh,this.bolt),this.ash.mat.uniforms.uColor.value.setRGB(.16,.13,.11)}strike(e){let t=e.getWorldDirection(new s),n=Math.atan2(t.z,t.x)+(Math.random()-.5)*1.8,r=220+Math.random()*420,i=e.position.x+Math.cos(n)*r,a=e.position.z+Math.sin(n)*r,o=this.boltPos.array,c=-Math.sin(n),l=Math.cos(n);for(let e=0;e<24;e++){let t=230*(1-e/23),n=1.5*(1-e/30);i+=(Math.random()-.5)*17,a+=(Math.random()-.5)*17,o.set([i-c*n,t,a-l*n,i+c*n,t,a+l*n],e*6)}this.boltPos.needsUpdate=!0,this.strikeAge=0,this.thunderIn=r/340}update(e,t,n,r,i,a,o,s){this.t=(this.t+e)%600;let c=(e,n,r,i)=>{e.mesh.visible=n>.01,e.mesh.visible&&(e.g.instanceCount=Math.floor(e.count*Math.min(1,n)),e.mat.uniforms.uTime.value=this.t,t.getWorldDirection(e.mat.uniforms.uCenter.value).multiplyScalar(14).add(t.position),e.mat.uniforms.uWind.value.set(r,i))};c(this.rain,n,-2-i*9,.8+i*3),c(this.snow,r,-.7,.35),c(this.ash,a,-1.6,.6),this.rain.mat.uniforms.uColor.value.setRGB(.5+o*.35,.56+o*.4,.7+o*.45),this.snow.mat.uniforms.uColor.value.setRGB(.4+o*.75,.45+o*.75,.6+o*.7),i>.5&&(this.next-=e,this.next<=0&&(this.next=3.5+Math.random()*9,this.strike(t))),this.strikeAge+=e;let l=this.strikeAge;this.flash=l<.55?Math.max(0,Math.exp(-l*7)+(l>.14?Math.exp(-(l-.14)*11)*.8:0)):0,this.bolt.visible=l<.2&&!(l>.08&&l<.13),this.thunderIn>=0&&(this.thunderIn-=e,this.thunderIn<0&&s())}},et=72,tt=2,nt=new Set([`ship`,`rowboat`,`steamboat`,`speedboat`]),Q=new s,rt=class{scene=new oe;geo;pos=new o(new Float32Array(296),4);col=new o(new Float32Array(222),3);cache=new WeakMap;timer=0;count=0;fixed=[];afloat=new WeakMap;water=[];limit=et;amount=0;mat=new S({uniforms:{tDepth:{value:null},uInvViewProj:{value:new A},uInvSize:{value:new _},uTexel:{value:new _},uAmount:{value:0}},side:1,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,toneMapped:!1,vertexShader:`
      attribute vec4 aLamp;
      attribute vec3 aColor;
      uniform float uAmount;
      varying vec4 vLamp;
      varying vec3 vColor;
      void main() {
        vLamp = aLamp;
        vColor = aColor * uAmount * (1.0 - smoothstep(55.0, 80.0, distance(cameraPosition, aLamp.xyz)));
        gl_Position = projectionMatrix * viewMatrix * vec4(aLamp.xyz + position * aLamp.w, 1.0);
      }`,fragmentShader:`
      uniform sampler2D tDepth;
      uniform mat4 uInvViewProj;
      uniform vec2 uInvSize, uTexel;
      varying vec4 vLamp;
      varying vec3 vColor;
      vec3 worldAt(vec2 uv) {
        uv = (floor(uv / uTexel + 0.25) + 0.5) * uTexel;
        vec4 p = uInvViewProj * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0);
        return p.xyz / p.w;
      }
      void main() {
        vec2 uv = gl_FragCoord.xy * uInvSize;
        vec3 P = worldAt(uv);
        vec3 L = vLamp.xyz - P;
        float d = length(L);
        if (d >= vLamp.w) discard;
        vec3 N = normalize(cross(worldAt(uv + vec2(uTexel.x * 1.5, 0.0)) - P, worldAt(uv + vec2(0.0, uTexel.y * 1.5)) - P));
        float ndl = clamp(dot(N, L / max(d, 1e-3)) * 0.75 + 0.3, 0.0, 1.0);
        float f = 1.0 - d / vLamp.w;
        gl_FragColor = vec4(vColor * (f * f / (1.0 + d * d * 0.09)) * ndl, 1.0);
      }`});constructor(){let e=new b(2,2,2);this.geo=new m,this.geo.index=e.index,this.geo.setAttribute(`position`,e.getAttribute(`position`)),this.pos.setUsage(u),this.col.setUsage(u),this.geo.setAttribute(`aLamp`,this.pos),this.geo.setAttribute(`aColor`,this.col),this.geo.instanceCount=0;let t=new T(this.geo,this.mat);t.frustumCulled=!1,this.scene.add(t)}glows(e){let t=this.cache.get(e);if(t)return t;t=[];let n=Math.cos(e.rotY),r=Math.sin(e.rotY);for(let i of e.model.parts){if(i.m!==`glow`)continue;let a=i.x,o=i.z,s=9,c=5.5,l=Math.min(i.w,i.d),u=Math.max(i.w,i.d);if(l<.2&&u>.45){let e=i.d<i.w,t=e?Math.sin(i.ry):Math.cos(i.ry),n=e?Math.cos(i.ry):-Math.sin(i.ry),r=(a*t+o*n>=0?1:-1)*.8;a+=t*r,o+=n*r,s=6,c=2.8}t.push({x:e.position.x+a*n+o*r,y:e.position.y+i.y,z:e.position.z-a*r+o*n,radius:s,power:c})}return this.cache.set(e,t),t}choose(e,t){let n=new Map;for(let r of e.world.structuresNear(t,60))if(!r.broken)for(let e of this.glows(r)){if((e.x-t.x)**2+(e.z-t.z)**2>4900)continue;let r=Math.round(e.x/3.2)*73856093^Math.round(e.y/3.5)*19349663^Math.round(e.z/3.2)*83492791,i=n.get(r);(!i||i.power<e.power)&&n.set(r,e)}this.fixed=[...n.values()].sort((e,n)=>(e.x-t.x)**2+(e.z-t.z)**2-((n.x-t.x)**2+(n.z-t.z)**2)).slice(0,this.limit);for(let t of this.fixed)t.wet??=[[9,0],[-9,0],[0,9],[0,-9]].some(([n,r])=>e.world.heightAt(t.x+n,t.z+r)<-.2)}shipGlows(e){let t=this.afloat.get(e);if(t)return t;let n=new Map;e.updateWorldMatrix(!0,!0);let r=new A().copy(e.matrixWorld).invert(),i=new A;return e.traverse(e=>{let t=e;if(!t.isMesh||t.material!==de.glow)return;let a=t.geometry.getAttribute(`position`);i.multiplyMatrices(r,t.matrixWorld);for(let e=0;e<a.count;e+=3){Q.fromBufferAttribute(a,e).applyMatrix4(i);let t=`${Math.round(Q.x/2.4)},${Math.round(Q.y/2.4)},${Math.round(Q.z/2.4)}`,r=n.get(t);r||n.set(t,r={sum:new s,n:0}),r.sum.add(Q),r.n++}}),t=[...n.values()].slice(0,5).map(e=>e.sum.divideScalar(e.n)),this.afloat.set(e,t),t}add(e,t,n,r,i,a,o,s){return this.pos.setXYZW(e,t,n,r,i),this.col.setXYZ(e,a,a*.52,a*.17),o&&s<this.water.length&&this.water[s++].set(t,n,r,Math.min(1,a/4)),s}place(e,t){let n=tt,r=0,i=tt+this.limit;for(let a of e.vehicles?.all()??[])if(!(!nt.has(a.kind)||!a.root.visible||a.position.distanceToSquared(t.position)>22500))for(let e of this.shipGlows(a.root)){if(n>=i)break;Q.copy(e).applyMatrix4(a.root.matrixWorld),r=this.add(n++,Q.x,Q.y,Q.z,8,3.6,!0,r)}for(let e of this.fixed){if(n>=i)break;r=this.add(n++,e.x,e.y,e.z,e.radius,e.power,!!e.wet,r)}for(;r<this.water.length;)this.water[r++].w=0;this.count=n-tt}update(e,t,n,r,i){if(this.amount=r,this.timer-=e,r>.02&&this.timer<=0&&t.ready){this.timer=.5;try{this.choose(t,t.player?.position??n.position)}catch{}}if(r>.02)try{this.place(t,n)}catch{}else for(let e of this.water)e.w=0;let a=t.player?.position??n.position,o=n.position.x-a.x,s=n.position.z-a.z,c=Math.hypot(o,s)||1,l=i*2.1;this.pos.setXYZW(0,a.x+o/c*2.6,a.y+3.2,a.z+s/c*2.6,11),this.col.setXYZ(0,l*.55,l*.72,l*1.1),this.pos.setXYZW(1,a.x-o/c*3.5+s/c*1.5,a.y+3.6,a.z-s/c*3.5-o/c*1.5,10),this.col.setXYZ(1,l*.4,l*.65,l*1.35),this.pos.needsUpdate=!0,this.col.needsUpdate=!0}get active(){return this.amount>.02}render(e,t,n,r,i,a){let o=this.mat.uniforms;o.tDepth.value=n,o.uInvViewProj.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),o.uInvSize.value.set(1/r.width,1/r.height),o.uTexel.value.set(1/i,1/a),o.uAmount.value=this.amount,this.geo.instanceCount=this.count+tt,e.setRenderTarget(r),e.clear(!0,!1,!1),e.render(this.scene,t)}},$={uWet:{value:0},uSnow:{value:0}};function it(e,t,n){e.onBeforeCompile=e=>{e.uniforms.uWet=$.uWet,e.uniforms.uSnow=$.uSnow,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBrickPos;
varying float vBrickUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        // two builders paving the same spot would flicker in jagged patches: part each part by a hair, keyed on colour
        #ifdef USE_COLOR
          transformed.y += fract(dot(color.rgb, vec3(91.7, 157.3, 203.9))) * 0.006;
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 bw = vec4(transformed, 1.0);
        vec3 bn = objectNormal;
        #ifdef USE_INSTANCING
          bw = instanceMatrix * bw;
          bn = mat3(instanceMatrix) * bn;
        #endif
        vBrickPos = (modelMatrix * bw).xyz;
        vBrickUp = normalize(mat3(modelMatrix) * bn).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uWet, uSnow;
        varying vec3 vBrickPos;
        varying float vBrickUp;
        float bHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float bNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(bHash(i), bHash(i + vec3(1,0,0)), f.x), mix(bHash(i + vec3(0,1,0)), bHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(bHash(i + vec3(0,0,1)), bHash(i + vec3(1,0,1)), f.x), mix(bHash(i + vec3(0,1,1)), bHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float bWear = bNoise(vBrickPos * 1.9);
        float bFine = bNoise(vBrickPos * 7.3);
        diffuseColor.rgb *= 1.0 + ((bWear - 0.5) * 0.11 + (bFine - 0.5) * 0.05) * ${t.toFixed(2)};
        diffuseColor.rgb *= 1.0 - uWet * 0.22;
        float bSnow = uSnow * smoothstep(0.55, 0.85, vBrickUp) * smoothstep(0.1, 0.55, bWear * 0.6 + uSnow * 0.5);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.82, 0.86, 0.93), bSnow);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + ((bFine - 0.5) * 0.16 + (bWear - 0.5) * 0.14) * ${t.toFixed(2)}, 0.04, 1.0);
        // floors are scuffed, so the low sun does not wash them out; walls and studs stay glossy
        roughnessFactor = min(1.0, roughnessFactor + 0.17 * smoothstep(0.75, 0.98, vBrickUp));
        roughnessFactor = mix(roughnessFactor, 0.08, uWet * smoothstep(0.3, 0.9, vBrickUp));
        roughnessFactor = mix(roughnessFactor, 0.7, bSnow);`)},e.customProgramCacheKey=()=>n,e.needsUpdate=!0}function at(){let e=de.plastic;e.roughness=.35,e.envMapIntensity=1,it(e,1,`brick-plastic`);let t=de.metal;t.roughness=.24,it(t,.8,`brick-metal`)}function ot(e){de.glow.color.setScalar(1.5+e*1.7)}var st=[`sat`,`contrast`,`haze`,`cloud`,`smoke`,`grain`,`vignette`],ct={low:{ratio:1,samples:2,shadow:1024,ao:!1,ocean:160,particles:.5,minScale:.6,lamps:24},medium:{ratio:1.25,samples:4,shadow:2048,ao:!0,ocean:208,particles:.8,minScale:.65,lamps:48},high:{ratio:1.6,samples:4,shadow:4096,ao:!0,ocean:256,particles:1,minScale:.7,lamps:72}},lt={clear:[1,.38,0,0,45e-5,0,0,0],cloudy:[1.2,.68,0,0,8e-4,.4,0,.3],rain:[1.5,.9,.75,0,.003,.76,0,.72],storm:[2.7,1,1,0,.0052,.86,1,.85],snow:[1.1,.82,0,1,.0045,.55,0,.55],fog:[.55,.55,0,0,.02,.62,0,.5]};function ut(t){let r=t.params,i=new ce({antialias:!1,powerPreference:`high-performance`,stencil:!1});i.setSize(innerWidth,innerHeight),i.shadowMap.enabled=!0,i.shadowMap.type=1,i.toneMapping=4,i.outputColorSpace=y,i.info.autoReset=!1,t.container.appendChild(i.domElement);let a=new oe,o=new ne(60,innerWidth/innerHeight,.3,6e3),c=new d(0xdcc6b4,5e-4);a.fog=c;let l=new e(0xffffff,8939076,.7),u=new n(0xffffff,3);u.castShadow=!0,u.shadow.bias=-12e-5,u.shadow.normalBias=.035,u.shadow.radius=3,a.add(l,u,u.target);let f=Ce(),p=Te(f,!1),m=new Ae(t,f),h=new Xe(m.uniforms.uRipple.value),g=new $e,_=new rt;_.water=m.uniforms.uLampW.value,a.add(p,m.mesh,h.group,g.group),at();let ee=new oe;ee.add(Te(f,!0));let v=new le(128,{type:se}),te=new w(.1,100,v),b=new ue(i),x=null,re=99,S=-99,C=!0,ie=()=>{let e=f.uFlash.value;f.uFlash.value=0,te.update(i,ee),x=b.fromCubemap(v.texture,x),a.environment=x.texture,i.setRenderTarget(null),f.uFlash.value=e,re=0,C=!1},ae=new Fe(i,_),T=he(),E=`high`,D=1,O=!0,A=e=>{E=e;let t=ct[e];ae.aoOn=t.ao,h.density=t.particles,m.setDetail(t.ocean),_.limit=t.lamps,u.shadow.mapSize.x!==t.shadow&&(u.shadow.mapSize.set(t.shadow,t.shadow),u.shadow.map?.dispose(),u.shadow.map=null),D=1,O=!0},j=()=>{O=!1;let e=ct[E],t=Math.min(devicePixelRatio||1,e.ratio);i.setPixelRatio(t),i.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),ae.setSize(innerWidth*t*D,innerHeight*t*D,e.samples)};addEventListener(`resize`,()=>{O=!0});let M=`clear`,N=[...lt.clear],P=16.9,F=null,I=1,L=ye[0],R={...ye[0],tint:[1,1,1],shadows:[0,0,0],highs:[0,0,0]},de=!0,fe=!1,pe=e=>{let t=Math.max(0,Math.min(11,Math.round(e)||0))+1;t!==I&&(I=t,L=ye[I-1],C=!0,de=!0)};t.events.on(`era:changed`,({era:e})=>{pe(e),m.rebake(o.position.x,o.position.z)});let z=new s,me=new s,B=new s,V=new s,H=new s,U=new s,be=new s,xe=new s(0,1,0),Se=new s(-1.4,0,.5),we=new s,W=new k,Ee=new k,G=new k,K=0,q=0,De={calls:0,triangles:0},J=(e,t,n,r)=>{let i=e.r*.25+e.g*.6+e.b*.15;e.lerp(Ee.copy(n).multiplyScalar(i),t).multiplyScalar(1-r)},Y=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Oe=e=>{let t=lt[M],n=1-Math.exp(-.55*e);for(let e=0;e<N.length;e++)N[e]+=(t[e]-N[e])*n;let[r,i,s,d,p,_,ee,v]=N,te=de?1:n;de=!1;for(let e=0;e<3;e++)R.tint[e]+=(L.tint[e]-R.tint[e])*te,R.shadows[e]+=(L.shadows[e]-R.shadows[e])*te,R.highs[e]+=(L.highs[e]-R.highs[e])*te;for(let e of st)R[e]+=(L[e]-R[e])*te;ge(P,T),_e(P,z),ve(P,me);let y=Math.min(.92,v+R.smoke*.7),ne=1-T.night;W.setRGB(.92,.97,1.08),R.smoke>v&&W.setRGB(1.1,.98,.84);let b=ee*.62+v*.15;J(T.zenith,y,W,b),J(T.mid,y,W,b),J(T.horizon,y,W,b*.8),J(T.glow,y*.8,W,_*.4),J(T.cloudLit,y,W,b+v*.18),J(T.cloudShade,y,W,b),J(T.fog,y,W,b*.7),J(T.sun,y*.7,W,0),J(T.hemiSky,y*.7,W,0);let x=g.flash;f.uSunDir.value.copy(z),f.uMoonDir.value.copy(me),f.uZenith.value.copy(T.zenith),f.uMid.value.copy(T.mid),f.uHorizon.value.copy(T.horizon),f.uGlow.value.copy(T.glow),f.uCloudLit.value.copy(T.cloudLit),f.uCloudShade.value.copy(T.cloudShade),f.uCover.value=Math.min(1,Math.max(0,i+R.cloud)),f.uNight.value=T.night,f.uSunVis.value=Math.max(0,1-_*1.15-R.smoke*.55)*Y(-.07,.02,z.y),f.uFlash.value=x,f.uSkyTime.value=q,f.uSmoke.value=Math.max(0,Math.min(1,(R.smoke-.2)*2));let re=z.y>-.015;B.copy(re?z:me),B.y<.13&&(B.y=.13,B.normalize());let S=re?Y(-.015,.07,z.y):Y(-.015,-.1,z.y);u.color.copy(T.sun),u.intensity=T.sunI*S*(1-_*.82)*(1-R.smoke*.3),u.shadow.intensity=1-_*.35,l.color.copy(T.hemiSky),l.groundColor.copy(T.hemiGround),l.intensity=T.hemiI*(1+_*.35)+x*3.5,a.environmentIntensity=T.envI*.72,o.getWorldDirection(H);let C=Math.max(0,(H.x*z.x+H.z*z.z)/(Math.hypot(H.x,H.z)*Math.hypot(z.x,z.z)||1));G.copy(T.fog).lerp(T.horizon,.35).lerp(T.glow,C*C*C*.3*(1-v)*ne),G.r+=x*.2,G.g+=x*.22,G.b+=x*.34,c.color.copy(G);let ie=Y(15,16.8,P)*(1-Y(18.8,19.8,P));c.density=p*R.haze*(1+(P>4.5&&P<8?.6:0)+ie*1.7)*(1-T.night*Math.min(.6,p*30)),f.uHaze.value=Math.min(1,Math.max(0,(c.density-9e-4)/.016)),f.uHazeColor.value.copy(G).multiplyScalar(1+T.night*.8);let w=m.uniforms;w.uSunColor.value.copy(T.sun).multiplyScalar(re?1.05*S:.4*S),w.uFogColor.value.copy(G),w.uFogDensity.value=c.density*(1-T.night*.3),w.uMoonGlint.value=T.night*(1-_*.4),w.uLight.value=(.28+.72*ne)*(1-_*.4)*(1-R.smoke*.25),w.uDeep.value.setHex(405580),w.uShallow.value.setHex(1229492),J(w.uDeep.value,y*.65,W,0),J(w.uShallow.value,y*.65,W,0),m.scale+=(r-m.scale)*n,h.foamLight.value=w.uLight.value,ot(Math.max(T.night,_*.5)),$.uWet.value+=(Math.min(1,s*1.4)-$.uWet.value)*n*.5,$.uSnow.value+=(d*.75-$.uSnow.value)*n*.25,ae.seaTop=.3+m.scale*.55;let E=ae.composite.uniforms;E.uExposure.value=T.exposure*(1+_*.12)*(1-s*.22)*(1-ee*.34*(1-T.night*.8)),E.uBloom.value=.07+T.night*.075+Y(15.5,17,P)*(1-Y(18.8,19.6,P))*.028;let D=Y(18,18.8,P)*(1-Y(19.8,20.8,P));E.uSat.value=R.sat*(1-v*.22)*(1-T.night*.1)*(1-D*.12),E.uContrast.value=R.contrast,E.uVignette.value=R.vignette+ee*.12,E.uGrain.value=R.grain,E.uTint.value.fromArray(R.tint),E.uShadows.value.fromArray(R.shadows),E.uHighs.value.fromArray(R.highs),E.uUnder.value=K,E.uAmbient.value.copy(l.color).multiplyScalar(l.intensity*.34).add(Ee.copy(u.color).multiplyScalar(u.intensity*.17));let O=E.uAmbient.value;O.r=Math.max(.09,O.r),O.g=Math.max(.12,O.g),O.b=Math.max(.2,O.b);let k=Y(15.5,17,P)*(1-Y(18.8,19.6,P))*(1-_);T.night>.35?E.uRimColor.value.setRGB(.16,.3,.62):E.uRimColor.value.copy(T.sun).multiplyScalar(.55),E.uRim.value=Math.max(T.night*.75,k*.45)*(1-K);let A=K>.5?0:s;E.uRainFall.value=A*.6,E.uRainColor.value.copy(T.horizon).multiplyScalar(.32).add(Ee.setRGB(.08,.1,.14));let j=ae.wet.uniforms;j.uWet.value=K>.5?0:$.uWet.value,j.uRain.value=A,j.uSkyLow.value.copy(T.horizon),j.uSkyHigh.value.copy(T.mid),E.uFlash.value=x*.18;let oe=H.dot(z),F=0;if(oe>.25){we.copy(z).multiplyScalar(1e3).add(o.position).project(o),E.uSunUv.value.set(we.x*.5+.5,we.y*.5+.5);let e=Math.max(Math.abs(we.x),Math.abs(we.y));F=f.uSunVis.value*(1-Y(.35,.8,z.y))*(1-Y(1,1.7,e))*Y(.25,.6,oe)*(1-K)}E.uRays.value=F,E.uRayColor.value.copy(T.glow)},ke=()=>{let e=t.player?.position;o.getWorldDirection(H);let n=Math.hypot(H.x,H.z)||1,r=!e||o.position.distanceTo(e)>70,i=(r?30:o.position.distanceTo(e))+Math.max(0,o.position.y-(e?.y??0))*.8,a=i<20?46:i<45?75:i<90?125:210,s=u.shadow.mapSize.x>=4096?a*1.35:a;r?V.copy(o.position).addScaledVector(H,s*.8):V.copy(e),V.x+=H.x/n*s*.45,V.z+=H.z/n*s*.45,r&&(V.y=Math.min(V.y,o.position.y)),U.crossVectors(xe,B).normalize(),be.crossVectors(B,U);let c=s*2/u.shadow.mapSize.x,l=V.dot(U),d=V.dot(be);V.addScaledVector(U,Math.round(l/c)*c-l).addScaledVector(be,Math.round(d/c)*c-d);let f=u.shadow.camera;f.right!==s&&(f.left=f.bottom=-s,f.right=f.top=s,f.near=10,f.far=700,f.updateProjectionMatrix()),u.target.position.copy(V),u.position.copy(V).addScaledVector(B,350),u.target.updateMatrixWorld()},je=0,Me=0,Ne=0,Pe=0,Ie=0,Le=e=>{if(Ie+=e,!t.ready||Ie<4||document.hidden||(je+=e,Me++,e>.0195&&Ne++,je<1))return;let n=Ne/Me;je=0,Me=0,Ne=0;let r=ct[E].minScale;n>.35?(Pe=0,D>r&&(D=Math.max(r,D-.1),O=!0)):n<.04&&D<1?++Pe>=5&&(D=Math.min(1,D+.05),O=!0,Pe=0):Pe=0},Re=(e,t)=>m.height(e,t),ze={renderer:i,scene:a,camera:o,get timeOfDay(){return P},set timeOfDay(e){P=(e%24+24)%24,F=null},get quality(){return E},set quality(e){ct[e]&&A(e)},get weather(){return M},init(){let e=r.get(`quality`);A(e&&ct[e]?e:`high`);let n=r.get(`time`);n!==null&&Number.isFinite(Number(n))&&(P=(Number(n)%24+24)%24);let i=r.get(`weather`);if(i&&lt[i]){M=i;for(let e=0;e<N.length;e++)N[e]=lt[i][e];m.scale=N[0],$.uWet.value=Math.min(1,N[2]*1.4),$.uSnow.value=N[3]*.75}let a=Number(r.get(`era`));I=Math.max(1,Math.min(12,a||t.state.chapter||1)),L=ye[I-1],j()},update(e){if(q=(q+e)%3600,F!==null){let t=F-P;t>12&&(t-=24),t<-12&&(t+=24),Math.abs(t)<.02?(P=F,F=null):P=(P+t*(1-Math.exp(-.9*e))+24)%24}else P=(P+e/60)%24},setTime(e,t){let n=(e%24+24)%24;t?(Math.abs(n-P)>.3&&(C=!0),P=n,F=null):F=n},setWeather(e){lt[e]&&(M=e)},setEra(e){let t=I;pe(e),t!==I&&m.rebake(o.position.x,o.position.z)},waterHeight:Re,effect(e,t,n){(t.x-o.position.x)**2+(t.z-o.position.z)**2>202500&&e!==`firework`&&e!==`explosion`&&e!==`smoke`||h.emit(e,t,n)},render(e){O&&j(),!fe&&t.ready&&(fe=!0,m.rebake(o.position.x,o.position.z));let n=t.paused?0:e;o.updateMatrixWorld();let r=o.position.x,s=o.position.y,l=o.position.z,u=s<(s<4?m.height(r,l):0)-.05&&!!t.world&&t.world.heightAt(r,l)<Math.min(s,-.2);K+=(+!!u-K)*(1-Math.exp(-14*e)),K<.002&&(K=0),Oe(e),f.uUnder.value=K,K>0&&(c.color.setHex(677216).multiplyScalar(.3+.7*(1-T.night)),c.density+=(.045-c.density)*K),ke();let d=Math.max(Y(17.6,19.2,P),1-Y(5.4,6.8,P));_.update(e,t,o,K>.5?0:Math.max(d,N[5]*.45),T.night),m.uniforms.uLampAmt.value=_.active?_.amount:0,m.update(o),h.update(n,Se,Re),g.update(n,o,K>.5?0:N[2],K>.5?0:N[3],N[6],K>.5?0:Math.max(0,R.smoke-.4)*.45,1-T.night,()=>t.audio?.sfx(`thunder`)),re+=e;let p=Math.abs(P-S);p>12&&(p=24-p),(C||re>2.5&&(p>.12||Math.abs(N[1]-lt[M][1])>.03))&&(ie(),S=P),Le(e),i.info.reset(),ae.render(a,o,q,()=>{De={calls:i.info.render.calls,triangles:i.info.render.triangles}}),m.advance(n)},stats:()=>De};return Object.assign(ze,{debug:()=>({scale:D,quality:E,hour:P,era:I,weather:M})}),ze}export{ut as createRender};