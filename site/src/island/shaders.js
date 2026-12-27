const common = `precision highp float; precision highp int; precision highp sampler2DShadow;
uniform float uTime,uNight,uBuild,uPulse,uDetail; uniform vec3 uCam;`;
export const vert = `${common}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
#ifdef SWARM
in vec3 position; in vec3 normal; in vec4 iA; in vec4 iB; in float iC;
#ifdef BEAM
in vec4 iQ; in vec3 iS;
#endif
#else
in vec4 position; in vec4 aCol; in vec4 aLit; in vec4 aNrm;
#endif
out vec3 vW,vN,vL,vC; out vec4 vLit; out float vAO; flat out float vM,vP; flat out vec3 vVox;
void main(){
#ifdef SWARM
  float c=cos(iC),s=sin(iC); vec3 k=normalize(vec3(.45,.75,.4));
  #define ROT(v) (v*c+cross(k,v)*s+k*dot(k,v)*(1.-c))
#ifdef BEAM
  #define TURN(v) (v+2.*cross(iQ.xyz,cross(iQ.xyz,v)+iQ.w*v))
  vec3 n=TURN(normal), b=position*iS, p=iA.xyz+TURN(b);
#else
  vec3 n=ROT(normal), p=iA.xyz+ROT(position)*iA.w;
#endif
  vC=iB.rgb; vLit=vec4(0,0,0,1); vAO=1.; vM=iB.a>0.?8.+iB.a*10.:iB.a<0.?1.:0.; vP=0.; vL=position+.5; vVox=iA.xyz;
#else
  vec3 n=aNrm.xyz, p=position.xyz; vec3 ctr=floor(p-n*.5)+.5; 
  // floor() is ambiguous on tangential corners, so only the normal axis is reliable; good enough for noise keys
  if(uBuild<2.6){ float d=length(p.xz)*.018+fract(sin(dot(floor(p.xz*.25),vec2(12.9,78.2)))*43758.5)*.25; float b=clamp((uBuild-d)*1.5,0.,1.); b=1.-pow(1.-b,3.); p.y=mix(p.y+(p.y>-9.?1.:-1.)*(26.+18.*fract(d*7.)),p.y,b); p.xz*=mix(.55,1.,b); }
  vC=aCol.rgb; vLit=aLit; vAO=aCol.a; vM=position.w; vP=(aNrm.w+128.)/256.; vL=p; vVox=ctr;
#endif
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*n);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
export const frag = `${common}
uniform vec3 uSunDir,uSun,uSky,uGround,uLitAdd; uniform float uBlock,uLamp,uGlow,uShadowPass,uFlat; uniform mat4 uShadowMat; uniform sampler2DShadow uShadow;
uniform mat4 viewMatrix;
in vec3 vW,vN,vL,vC; in vec4 vLit; in float vAO; flat in float vM,vP; flat in vec3 vVox;
out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
const vec2 K[12]=vec2[](vec2(-.326,-.406),vec2(-.84,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.48),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));
float shadow(vec3 N){
  vec4 s=uShadowMat*vec4(vW+N*.35,1.); vec3 p=s.xyz*.5+.5; if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
  float a=0.; for(int i=0;i<12;i++) a+=textureLod(uShadow,vec3(p.xy+K[i]*uFlat,p.z-.0009),0.); return a/12.;
}
void main(){
  if(uShadowPass>.5){o=vec4(1.);return;}
  vec3 N=normalize(vN),V=normalize(uCam-vW),alb=pow(vC,vec3(2.2));
  int m=int(vM+.5); float em=0.; if(vM>7.5){em=(vM-8.)/10.;m=0;}
  // soft bevel on every block face, only when close
  vec3 f=abs(fract(vL+1e-4)-.5); vec3 fw=fwidth(vL); float px=max(max(fw.x,fw.y),fw.z);
  vec3 an=abs(N); float e=0.;
#ifdef SWARM
  vec3 q=f; float mx=max(q.x,max(q.y,q.z)); float md=q.x+q.y+q.z-mx-min(q.x,min(q.y,q.z)); e=smoothstep(.40,.47,md);
#else
  vec3 q=f*(1.-step(.02,-fw+vec3(.02))); e=smoothstep(.41,.47,max(q.x*step(1e-5,fw.x),max(q.y*step(1e-5,fw.y),q.z*step(1e-5,fw.z)))-0.);
#endif
  e*=smoothstep(.3,.08,px)*uDetail;
  float ndl=dot(N,uSunDir); float sh=ndl>0.?shadow(N):0.;
  float sun=max(ndl,0.); if(m==7) sun=max(ndl*.7+.3,0.)*mix(.55,1.,sh)*.82; else sun*=sh;
  float cloud=mix(1.,.62+.38*smoothstep(.34,.6,vn(vW.xz*.021+uTime*vec2(.045,.02))),1.-uNight);
  float ao=mix(.38,1.,vAO);
  vec3 lit=vLit.rgb*vLit.rgb*2.+uLitAdd; float sky=vLit.a;
  vec3 hemi=mix(uGround,uSky,N.y*.5+.5);
  vec3 L=uSun*sun*cloud*mix(ao,1.,.55)+hemi*(.12+.88*sky)*ao+lit*uBlock*mix(ao,1.,.3);
  vec3 c=alb*L*(1.+e*.11);
  float fr=pow(1.-max(dot(N,V),0.),4.);
  if(m==1){ vec3 R=reflect(-V,N); vec3 H=normalize(V+uSunDir); vec3 env=mix(uGround,uSky*1.5,smoothstep(-.35,.6,R.y)); env=mix(env,vec3(dot(env,vec3(.33)))*vec3(1.5,1.2,.95),uNight*.75); c=c*.72+(alb*.75+.05)*env*sky*(.55+fr)+uSun*sh*pow(max(dot(N,H),0.),36.)*(alb+.15)*1.4+lit*alb*uBlock*.35; }
  else if(m==5){ float g=h2(floor(vVox.xz)+floor(vVox.y)+floor(uTime*1.3+h2(floor(vVox.xz))*7.)); c=c*1.05+uSky*(.12+fr*.8)*sky+uSun*step(.93,g)*.55*max(sh,.3); }
  else if(m==3) c=c*.3+alb*uGlow*(.9+.1*sin(uTime*5.+vVox.x+vVox.z));
  else if(m==4){ float pu=exp(-pow((length(vVox.xz)-(uTime-uPulse)*38.)*.14,2.))*uNight; c+=alb*uLamp*(1.+pu*1.6); }
  else if(m==6){ float w=.5+.5*sin(vP*6.2832*5.-uTime*2.4); float pu=exp(-pow((length(vVox.xz)-(uTime-uPulse)*38.)*.12,2.)); c=alb*uGlow*(.34+.95*w*w*w+pu*2.2); }
  if(em>0.) c=c*.4+alb*em*uGlow;
  c+=uSky*fr*uNight*.22*sky;
  o=vec4(c,1.);
}`;
export const quadVert = `in vec3 position; out vec2 uv; void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export const downFrag = `precision highp float; uniform sampler2D t; uniform vec2 px; uniform float first; in vec2 uv; out vec4 o;
void main(){vec4 s=texture(t,uv)*4.; for(int i=0;i<4;i++){vec2 d=vec2(i%2==0?-1.:1.,i<2?-1.:1.); vec4 q=texture(t,uv+d*px); s+=q;} s/=8.; if(first>.5){float l=max(s.r,max(s.g,s.b)); s.rgb*=smoothstep(.75,1.7,l); s.rgb=min(s.rgb,vec3(5.));} o=s;}`;
export const upFrag = `precision highp float; uniform sampler2D t,t2; uniform vec2 px; in vec2 uv; out vec4 o;
void main(){vec4 s=vec4(0.); for(int i=0;i<4;i++){vec2 d=vec2(i%2==0?-1.:1.,i<2?-1.:1.); s+=texture(t,uv+d*px*.5)*2.+texture(t,uv+vec2(i<2?d.x:0.,i<2?0.:d.x)*px);} o=s/12.*.9+texture(t2,uv);}`;
export const compFrag = `precision highp float; uniform sampler2D t,b,s; uniform vec3 top,bot,sunc; uniform vec4 fade; uniform vec2 topFade; uniform float bloom,night,time,aspect,tilt,blurY; uniform vec2 ctr,res; in vec2 uv; out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 tone(vec3 x){ x*=.92; vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); a=pow(clamp(a,0.,1.),vec3(1./2.2)); return max(vec3(0.),mix(vec3(dot(a,vec3(.3,.59,.11))),a,mix(.8,.95,night))); }
void main(){
  vec3 sky=mix(bot,top,smoothstep(0.,1.,uv.y));
  float d=length((uv-ctr)*vec2(aspect,1.)); sky+=sunc*exp(-d*d*4.5)*smoothstep(0.,.25,uv.y);
  if(night>.01){ vec2 g=vec2(uv.x*aspect,uv.y)*46.; vec2 c=floor(g); float r=h2(c); vec2 q=abs(fract(g)-.5-(vec2(h2(c+3.),h2(c+7.))-.5)*.6); float sz=.03+.045*h2(c+9.); if(r>.955&&max(q.x,q.y)<sz) sky+=vec3(.45,.75,.72)*night*(.35+.3*sin(time*.8+r*900.)); }
  vec4 c=texture(t,uv);
  float bl=smoothstep(.27,.5,abs(uv.y-blurY))*tilt; vec4 sb=texture(s,uv); c=mix(c,sb,bl);
  vec3 col=c.a>0.?tone(c.rgb/max(c.a,1e-3)):vec3(0.);
  col=mix(sky,col,clamp(c.a,0.,1.));
  vec3 gl=texture(b,uv).rgb*bloom; col=1.-(1.-col)*exp(-gl);
  float k=fade.z>.5?smoothstep(fade.y,fade.x,uv.x):smoothstep(fade.x,fade.y,uv.x); col=mix(sky,col,mix(1.,k,fade.w));
  col=mix(col,sky,smoothstep(topFade.x,topFade.y,uv.y)); col+=(h2(uv*res)-.5)/255.; o=vec4(col,1.);
}`;
