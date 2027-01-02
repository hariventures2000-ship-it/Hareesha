/**
 * Live artwork. Each scene is the body of `vec3 scene(vec2 uv, vec2 p)`:
 *   uv 0..1, p centred with height 1, T seconds, M pointer (same space as p)
 *   BG FG BRAND LIME  theme colours, DARK 0 or 1
 */
const common = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float T; uniform vec2 M; uniform float DARK; uniform vec3 BG, FG, BRAND, LIME;
uniform vec4 BANDS[6]; uniform float SIZE, WEFT;
out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y); }
float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float box(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float line(float d, float w){ float a=fwidth(d); return 1.-smoothstep(w,w+a*1.5,abs(d)); }
`;
const main = /* glsl */ `
void main(){ vec2 uv=gl_FragCoord.xy/uRes; vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y; vec3 c=scene(uv,p); c+=(hash(gl_FragCoord.xy+fract(T))-.5)*.018; o=vec4(c,1.); }`;

export const scenes = {
  /* A planet of slow weather with a lit rim */
  orb: `vec3 scene(vec2 uv, vec2 p){
    vec2 q=p-vec2(min(.16,uRes.x/uRes.y*.12),.03)-M*.05; float a=atan(q.y,q.x), d=length(q);
    float R=.36+.018*sin(a*3.+T*.7)+.02*(noise(vec2(a*2.,T*.3))-.5);
    vec3 deep=mix(vec3(.80,.89,.84),vec3(.03,.11,.10),DARK), c=BG;
    c=mix(c,mix(BRAND,LIME,.35),exp(-max(d-R,0.)*9.)*.42);
    float in_=1.-smoothstep(R-.004,R+.004,d);
    float z=sqrt(max(R*R-d*d,0.))/R; vec3 n=vec3(q/R,z);
    vec2 s=n.xy/(1.1+z)*3.6; s*=rot(T*.05); vec2 w=vec2(fbm(s+T*.12),fbm(s+5.2-T*.1)); float f=fbm(s+w*2.6);
    vec3 b=mix(deep,BRAND,smoothstep(.25,.62,f)); b=mix(b,LIME,smoothstep(.6,.82,f+w.x*.18));
    float li=clamp(dot(n,normalize(vec3(-.5+M.x,.65+M.y,.55))),0.,1.);
    b*=mix(.55,1.18,li); b+=LIME*pow(1.-z,2.6)*.5; b+=vec3(1.)*pow(li,26.)*.28;
    c=mix(c,b,in_);
    for(int i=0;i<3;i++){ float fi=float(i); vec2 e=rot(.35+fi*.5+T*.06)*q; e.y*=3.4-fi*.6; float r=.5+fi*.07; float ring=line(length(e)-r,.0012); float front=step(0.,(rot(.35+fi*.5+T*.06)*q).y); float vis=mix(1.,1.-in_,front);
      c=mix(c,mix(BRAND,LIME,DARK),ring*vis*.55); float an=atan(e.y,e.x)-T*(.5+fi*.16); float dotd=length(e-r*vec2(cos(T*(.5+fi*.16)),sin(T*(.5+fi*.16)))); c=mix(c,mix(BRAND,LIME,DARK),(1.-smoothstep(.01,.022,dotd))*vis); }
    return c; }`,
  /* Seven strands that run together */
  strands: `vec3 scene(vec2 uv, vec2 p){
    vec3 c=BG; float k=0.;
    for(int i=0;i<7;i++){ float f=float(i); float env=.1+.34*pow(.5+.5*sin(p.x*1.25+1.1),1.6);
      float y=sin(p.x*(2.1+f*.16)+T*(.42+f*.045)+f*.72)*env*(.45+f*.1)+.05*sin(p.x*6.+f+T*.6); y+=M.y*.16*exp(-pow(p.x-M.x,2.)*6.);
      float d=abs(p.y-y); float w=.0028+.02*pow(.5+.5*sin(p.x*1.7-T*.5+f),3.);
      vec3 s=mix(BRAND,LIME,.5+.5*sin(f*1.3+p.x*2.-T*.3)); s=mix(mix(s,BRAND,.45),s,DARK);
      c=mix(c,s,exp(-d*26.)*.2); c=mix(c,s,(1.-smoothstep(w*.5,w,d))*.94);
      float run=fract(p.x*.32-T*.1+f*.143); c=mix(c,mix(FG,vec3(1.),DARK),(1.-smoothstep(w*.3,w*.5+.002,d))*smoothstep(.975,1.,run)); }
    return c; }`,
  /* Tiles that rise around the pointer */
  mosaic: `vec3 scene(vec2 uv, vec2 p){
    vec2 q=rot(-.42)*p; q.x+=T*.018; float n=7.; vec2 id=floor(q*n), f=fract(q*n)-.5;
    vec2 ctr=rot(.42)*((id+.5)/n-vec2(T*.018,0.)); float near=exp(-dot(ctr-M,ctr-M)*9.);
    float h=noise(id*.62+vec2(T*.22,-T*.15)); h=clamp(h*1.05+near*.55,0.,1.); float lift=h*.2;
    vec3 c=mix(BG,FG,.05);
    c=mix(c,mix(BG*.82,vec3(0.),DARK),(1.-smoothstep(-.02,.2,box(f+vec2(-.05,.1)*(.4+h),vec2(.4),.1)))*.55);
    float b=box(f-vec2(-.03,.05)*h,vec2(.39+.04*h),.09);
    vec3 s=mix(mix(vec3(1.),BRAND,.14),mix(BG,BRAND,.28),DARK); s=mix(s,BRAND,smoothstep(.42,.66,h)); s=mix(s,LIME,smoothstep(.74,.86,h));
    s*=1.+.16*(f.y-f.x)*(.5+h); s+=.14*smoothstep(-.03,0.,b)*step(0.,f.y-f.x);
    float inner=line(box(f-vec2(-.03,.05)*h,vec2(.17),.05),.006); s=mix(s,mix(BG,FG,.5),inner*.25*step(.5,hash(id)));
    return mix(c,s,1.-smoothstep(-.008,.008,b)); }`,
  /* Gates passed one after another */
  gates: `vec3 scene(vec2 uv, vec2 p){
    vec2 q=p-M*.12; q*=rot(.1*sin(T*.17)); float d=box(q,vec2(.0),0.); vec2 a=abs(q); float m=pow(pow(a.x*.86,5.)+pow(a.y,5.),.2);
    float z=log(max(m,.004))*2.1-T*.24; float i=floor(z), f=fract(z); float seven=step(6.5,mod(-i,7.));
    vec3 c=BG; float depth=smoothstep(0.,.55,m);
    vec3 s=mix(mix(BG,BRAND,.22+.25*hash(vec2(i,2.))),LIME,seven*.9);
    float band=smoothstep(0.,.04,f)*(1.-smoothstep(.62,.68,f)); c=mix(c,s*(1.-.35*f*DARK),band*(.25+.75*depth));
    float an=atan(q.y,q.x); float run=pow(.5+.5*cos(an-T*.8+i*.9),24.); c=mix(c,LIME,run*band*(1.-seven)*.85);
    c=mix(c,mix(BRAND,LIME,DARK),exp(-m*13.)*.9); return c; }`,
  /* A slow survey map */
  contour: `vec3 scene(vec2 uv, vec2 p){
    vec2 q=p*1.7+vec2(T*.03,0.); float h=fbm(q+fbm(q*1.2+T*.05)*.9); h+=.24*exp(-dot(p-M,p-M)*14.);
    float v=h*17., f=abs(fract(v)-.5), w=fwidth(v); float l=1.-smoothstep(.0,1.3,(.5-f)/w); float major=step(3.5,mod(floor(v+.5),5.));
    vec3 c=mix(BG,BRAND,smoothstep(.35,.85,h)*.5); c=mix(c,LIME,smoothstep(.7,.86,h)*mix(.8,.5,DARK));
    c=mix(c,mix(BRAND,LIME,DARK*.55),l*(.32+.55*major)); return c; }`,
  /* Two conversations crossing, in halftone */
  ripple: `vec3 scene(vec2 uv, vec2 p){
    float n=46.; vec2 g=(floor(p*n)+.5)/n, f=fract(p*n)-.5; vec2 a=vec2(-.34,.12), b=vec2(.42,-.1);
    float da=length(g-a), db=length(g-b), dm=length(g-M);
    float v=sin(da*26.-T*1.9)/(1.+da*2.6)+sin(db*26.-T*1.9)/(1.+db*2.6)+sin(dm*34.-T*3.)*exp(-dm*6.)*.9;
    float r=.07+.36*smoothstep(-.5,1.3,v); vec3 s=mix(BRAND,LIME,smoothstep(.45,1.1,v)); s=mix(mix(s,BRAND,.25),s,DARK);
    float k=1.-smoothstep(r-.06,r+.03,length(f)); return mix(BG,s,k*(.35+.65*smoothstep(-.6,.6,v))); }`,
  /* Draped cloth, woven from BANDS */
  cloth: `vec3 band(float x){ x=mod(x,SIZE); float s=0.; vec3 c=BANDS[0].rgb; for(int i=0;i<6;i++){ if(x>=s) c=BANDS[i].rgb; s+=BANDS[i].w; if(BANDS[i].w<=0.) break; } return c; }
    float fold(vec2 p){ float m=exp(-dot(p-M,p-M)*12.)*smoothstep(0.,.05,length(M)); return .5*sin(p.x*5.2+p.y*1.6+T*.62+1.3*sin(p.y*2.1+T*.28))+.28*sin(p.x*9.3-p.y*3.1-T*.5)+.16*sin(p.y*7.+p.x*2.+T*.8)+m*.7*sin(length(p-M)*16.-T*3.); }
    vec3 scene(vec2 uv, vec2 p){ float e=.004; float h=fold(p); vec2 g=vec2(fold(p+vec2(e,0.))-h,fold(p+vec2(0.,e))-h)/e;
    vec2 q=(p+g*.0125)*150.+vec2(20.,40.); vec3 warp=band(q.x), weft=band(q.y); vec3 c=mix(warp,weft,WEFT*.5);
    float th=sin(q.x*3.1416*1.1)*sin(q.y*3.1416*1.1); c*=1.+.1*th;
    vec3 n=normalize(vec3(-g*.17,1.)); float li=dot(n,normalize(vec3(-.55,.6,.62))); c*=.34+.98*smoothstep(-.1,1.,li); c+=vec3(1.,.96,.88)*pow(max(li,0.),14.)*.1; return c; }`,
  /* Saltline: low sun over the sea */
  sea: `vec3 scene(vec2 uv, vec2 p){ float H=.08+M.y*.03; vec2 sun=vec2(.16+M.x*.06,H+.1); float d=length(p-sun);
    vec3 c=mix(vec3(.98,.80,.60),vec3(.36,.60,.66),smoothstep(H-.02,.55,p.y)); c=mix(c,vec3(1.,.62,.40),exp(-d*5.)*.65); c=mix(c,vec3(1.,.95,.84),1.-smoothstep(.088,.092,d));
    if(p.y<H){ float z=1./(H-p.y+.035); vec3 w=mix(vec3(.50,.70,.70),vec3(.03,.22,.28),smoothstep(0.,.5,H-p.y));
      float a=noise(vec2(p.x*z*1.3+T*.25,z*2.2-T*.9)), b=noise(vec2(p.x*z*2.9-T*.3,z*4.-T*1.3)); float g=a*.65+b*.5; w+=.16*(g-.5);
      float path=exp(-pow((p.x-sun.x)/(.05+(H-p.y)*.62),2.)); w=mix(w,vec3(1.,.84,.62),smoothstep(.58,.74,g)*path*.95); w=mix(w,vec3(.85,.95,.93),smoothstep(.83,.9,g)*.35); c=w; }
    return c; }`,
  /* Nadi: a queue that moves in rings */
  queue: `vec3 scene(vec2 uv, vec2 p){ vec2 q=p-vec2(.14,.06)-M*.04; float d=length(q); vec3 c=mix(vec3(.70,.20,.11),vec3(.25,.08,.06),smoothstep(0.,.95,d));
    c=mix(c,vec3(.96,.62,.48),exp(-d*7.)*.8);
    for(int i=0;i<6;i++){ float f=float(i), r=.12+f*.088; float n=5.+f*4.; float a=atan(q.y,q.x)/6.2832+T*(.022-.0028*f)*(mod(f,2.)*2.-1.); float s=(fract(a*n)-.5)/n*6.2832*r; vec2 k=vec2(s,d-r); float id=floor(mod(a*n,n));
      float beat=.5+.5*sin(T*1.4-f*.8); float rad=.011+.01*beat*step(id,.5)+.006*hash(vec2(id,f)); float dd=1.-smoothstep(rad,rad+.003,length(k)); vec3 col=mix(vec3(.98,.80,.72),vec3(1.,.97,.93),hash(vec2(id,f+3.))); c=mix(c,col,dd*(.95-f*.1)); c=mix(c,vec3(1.,.8,.7),line(d-r,.0006)*.28); }
    return c; }`,
  /* Pocket Ledger: a page of moving columns */
  ledger: `vec3 scene(vec2 uv, vec2 p){ vec2 q=rot(-.2)*p; float n=15.; float i=floor(q.x*n), f=fract(q.x*n); float x=(i+.5)/n;
    float h=.13*sin(x*3.2+T*.5)+.16*noise(vec2(i*.7,T*.25))+.04+.22*exp(-pow(x-M.x,2.)*18.)-.06;
    vec3 c=mix(vec3(.93,.89,.74),vec3(.98,.82,.30),smoothstep(-.3,.6,p.y+p.x*.3)); c=mix(c,c*.93,line(fract(q.y*12.)-.5,.008));
    vec3 s=mix(vec3(.10,.24,.20),vec3(.20,.46,.36),smoothstep(-.5,.3,q.y)); s=mix(s,vec3(.93,.38,.22),step(.5,1.-step(1.5,mod(i+1.,5.)))*.95); s*=1.+.22*(f-.5);
    float in_=smoothstep(.08,.1,f)*(1.-smoothstep(.9,.92,f))*(1.-smoothstep(h-.002,h+.002,q.y)); float cap=smoothstep(.08,.1,f)*(1.-smoothstep(.9,.92,f))*(1.-smoothstep(.0,.004,abs(q.y-h)-.007));
    c=mix(c,s,in_); return mix(c,vec3(1.,.98,.9),cap); }`,
  /* Torque: a brushed brake disc under a moving light */
  disc: `vec3 scene(vec2 uv, vec2 p){ vec2 q=p-vec2(.26,-.1); float d=length(q), a=atan(q.y,q.x), s=a+T*.16; vec3 c=mix(vec3(.05,.17,.15),vec3(.09,.40,.36),smoothstep(1.,.1,length(p-vec2(-.3,.4))));
    float li=pow(abs(cos(a-1.1-M.x*.9-T*.11)),14.)+.6*pow(abs(cos(a+.5-T*.11)),26.); float gr=noise(vec2(d*340.,s*3.))*.14; vec3 m=vec3(.25,.34,.32)+li*vec3(.62,.72,.64)+gr-.07;
    float face=smoothstep(.235,.238,d)*(1.-smoothstep(.56,.563,d)); c*=1.-.5*exp(-max(d-.56,0.)*16.); c=mix(c,m,face);
    float hole=1.; for(int i=0;i<3;i++){ float r=.31+float(i)*.082; float n=18.; float k=(fract(s/6.2832*n+float(i)*.33)-.5)/n*6.2832*r; hole=min(hole,length(vec2(k,d-r))-.0115); } c=mix(c,vec3(.03,.08,.07),(1.-smoothstep(0.,.003,hole))*face);
    float hub=1.-smoothstep(.2,.203,d); c=mix(c,vec3(.12,.19,.17)+li*.25,hub); float k5=(fract(s/6.2832*5.)-.5)/5.*6.2832*.13; c=mix(c,vec3(.85,.93,.5),(1.-smoothstep(.019,.022,length(vec2(k5,d-.13))))*hub); c=mix(c,vec3(.03,.08,.07),1.-smoothstep(.06,.063,d)); return c; }`,
} as const;
export type SceneId = keyof typeof scenes;
export const fragment = (id: SceneId) => common + scenes[id] + main;
export const projectScene: Record<string, SceneId> = { torque: "disc", loomfolk: "cloth", nadi: "queue", saltline: "sea", "pocket-ledger": "ledger" };
