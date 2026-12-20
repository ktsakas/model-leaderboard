// One-time intro: a sad face whose frown is lifted into the frontier. Plays on the very first open only.
(function(){
try{if(localStorage.getItem('lb.introSeen'))return;}catch(e){return;}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){try{localStorage.setItem('lb.introSeen','1')}catch(e){}return;}
const th=['#050506','#ffffff','#a9afb7','#f5b14c'];
const WOOD='#B07A45',ROPE='#C9A46A',ROPE2='#7A5A30';
function makeAnim(cv,wide){
const c=cv.getContext('2d'),X0=wide?-120:0,W=wide?240:120,XL=X0,XR=X0+W,SC=cv.width/W;
c.setTransform(SC,0,0,SC,-X0*SC,0);
const F=[[28,88],[40,56],[62,38],[94,30]],PV=F[0],FLOOR=90,N=60,SHO=17,REACH=20,SPD=62,DX0=wide?-72:-12;
const lp=(a,b,k)=>a+(b-a)*k,ez=k=>k<.5?2*k*k:1-2*(1-k)*(1-k),cl=k=>Math.max(0,Math.min(1,k)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function bz(t){const u=1-t;return [0,1].map(j=>u*u*u*F[0][j]+3*u*u*t*F[1][j]+3*u*t*t*F[2][j]+t*t*t*F[3][j]);}
const SM=[];for(let i=0;i<=N;i++){const t=i/N,p=bz(t),a=bz(Math.min(1,t+.001)),b=bz(Math.max(0,t-.001)),dx=a[0]-b[0],dy=a[1]-b[1],L=Math.hypot(dx,dy);SM.push({p,n:[dy/L,-dx/L],w:(3+7*Math.sin(Math.PI*t))/2});}
const ANG0=Math.atan2(F[3][1]-PV[1],F[3][0]-PV[0]),R0=-ANG0;
function rot(p,r){const dx=p[0]-PV[0],dy=p[1]-PV[1],co=Math.cos(r),si=Math.sin(r);return [PV[0]+dx*co-dy*si,PV[1]+dx*si+dy*co];}
function rv(v,r){const co=Math.cos(r),si=Math.sin(r);return [v[0]*co-v[1]*si,v[0]*si+v[1]*co];}
function surf(r,side,dx=0){return SM.map(s=>{const p=rot(s.p,r),n=rv(s.n,r);return [p[0]+n[0]*s.w*side+dx,p[1]+n[1]*s.w*side];});}
function drawCurve(r,dx){const top=surf(r,1,dx),bot=surf(r,-1,dx).reverse();c.beginPath();top.concat(bot).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=th[1];c.fill();}
const TOP=surf(0,1);
function topAt(t){const f=t*N,i=Math.min(N-1,Math.floor(f)),k=f-i;return [lp(TOP[i][0],TOP[i+1][0],k),lp(TOP[i][1],TOP[i+1][1],k)];}
function mkPath(pts){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+dist(pts[i],pts[i-1]));return {pts,L,len:L[L.length-1]};}
function at(P,s){s=Math.max(0,Math.min(P.len,s));let i=1;while(i<P.L.length-1&&P.L[i]<s)i++;const a=P.pts[i-1],b=P.pts[i],k=(s-P.L[i-1])/((P.L[i]-P.L[i-1])||1);return [lp(a[0],b[0],k),lp(a[1],b[1],k)];}
function floorPts(x0,x1){const a=[];for(let i=0;i<=8;i++)a.push([lp(x0,x1,i/8),FLOOR]);return a;}
function curvePath(t0,t1,pre){const a=pre?pre.slice():[];const n=Math.max(2,Math.ceil(Math.abs(t1-t0)*60));for(let i=0;i<=n;i++)a.push(topAt(lp(t0,t1,i/n)));return a;}
const DOTS=[{t:1,r:7.5,col:3},{t:.5,r:6.5,col:2,ring:1},{t:0,r:5.5,col:2}];DOTS.forEach(d=>d.p=bz(d.t));
const EX=wide?-60:0,EYE={1:[42+EX,20],0:[78+EX,20]};
function standT(d){let best=0,bv=1e9;for(let i=0;i<=400;i++){const t=d.t*i/400,f=topAt(t),v=Math.abs(dist([f[0],f[1]-SHO],d.p)-REACH);if(t<d.t-.02&&v<bv){bv=v;best=t;}}return best;}
function standFloor(d){let best=0,bv=1e9;for(let x=-10;x<d.p[0]-2;x+=.25){const v=Math.abs(dist([x,FLOOR-SHO],d.p)-REACH);if(v<bv){bv=v;best=x;}}return best;}
const HY1=FLOOR-SHO-13.8;
// grab point: bottom-surface sample whose x at R0 is near 104
const BOT0=surf(R0,-1);let GI=N;for(let i=N;i>=0;i--){if(BOT0[i][0]<=104){GI=i;break;}}
const gp=r=>surf(r,-1)[GI];
function solve(f,a,b){for(let j=0;j<32;j++){const m=(a+b)/2;if(f(m)>0)a=m;else b=m;}return (a+b)/2;}
const R1=solve(r=>gp(r)[1]-HY1,R0,0);
function botY(x,r){const b=surf(r,-1);for(let i=N;i>0;i--){const p=b[i],q=b[i-1];if((p[0]-x)*(q[0]-x)<=0){const k=(x-p[0])/((q[0]-p[0])||1);return lp(p[1],q[1],k);}}return 999;}
function cX(r){const b=surf(r,-1);for(let i=N;i>0;i--){const p=b[i],q=b[i-1];if((p[1]-HY1)*(q[1]-HY1)<=0){const k=(HY1-p[1])/((q[1]-p[1])||1);return lp(p[0],q[0],k);}}return null;}
const xEnd=cX(0),x1=gp(R1)[0];
const solveR=x=>solve(r=>botY(x,r)-HY1,R1,0);
const FX=xEnd+2.5,XC=xEnd+4,CY=botY(XC,0);
const BOTF=surf(0,-1);let CI=0;for(let i=0;i<N;i++)if(BOTF[i][0]<=XC)CI=i;
const nb=rv(SM[CI].n,0),NU=[-nb[0],-nb[1]],PU=[-NU[0],-NU[1]];
const PL=(FLOOR-CY)/NU[1],PBASE=[XC+NU[0]*PL,FLOOR],PTOP=[XC,CY],PA=Math.atan2(PU[1],PU[0]);
const SH0=[FX,FLOOR-SHO],GB=Math.max(4,Math.min(PL-4,(SH0[0]-PBASE[0])*PU[0]+(SH0[1]-PBASE[1])*PU[1]));
const XP=PBASE[0];
function propAt(g,a){const u=[Math.cos(a),Math.sin(a)];let b=[g[0]-u[0]*GB,g[1]-u[1]*GB];const lift=Math.max(0,b[1]-FLOOR,b[1]+u[1]*PL-FLOOR);b=[b[0],b[1]-lift];return [b,[b[0]+u[0]*PL,b[1]+u[1]*PL]];}
const SEGS=[];let TOT=0;const T={};
function seg(d,f){SEGS.push({s:TOT,d,f});TOT+=d;}
function wk(P,k,ex){return Object.assign({feet:at(P,k*P.len),phase:k*P.len,dir:Math.sign(P.pts[P.pts.length-1][0]-P.pts[0][0])||1},ex||{});}
function carryProp(f){const g=[f[0]+6,f[1]-12];return {g,prop:propAt(g,Math.PI)};}
function wp(o,extra){const p=carryProp(o.feet);o.grip=p.g;return Object.assign({prop:p.prop,A:o},extra);}
// balls
const BR={},side={0:1,1:-1};
const SNAP=1.0,G=420;
const FT=surf(R0,1,DX0).slice().sort((p,q)=>p[0]-q[0]);
function frownY(x){if(x<FT[0][0]||x>FT[FT.length-1][0])return null;let i=1;while(FT[i][0]<x)i++;const p=FT[i-1],q=FT[i],k=(x-p[0])/((q[0]-p[0])||1);return lp(p[1],q[1],k);}
const SIM={},START_X=72;
[0,1].forEach(i=>{const d=DOTS[i],e=EYE[i],r=d.r,dt=1/240,out=[];let x=e[0],y=e[1],vx=0,vy=0,dec=null;const stopX=i===0?64:XL+20;
 for(let n=0;n<240*5;n++){vy+=G*dt;x+=vx*dt;y+=vy*dt;
  const fy=frownY(x);let sy=FLOOR,nx=0,ny=-1;
  if(fy!=null&&fy<FLOOR){const y2=frownY(x+.5)??fy,y1=frownY(x-.5)??fy,sl=(y2-y1);const L=Math.hypot(1,sl);nx=sl/L;ny=-1/L;
   const cx=x-nx*r,cy=y-ny*r;if(cy>=fy-.01&&y<fy+r*2){sy=fy;}else{sy=FLOOR;nx=0;ny=-1;}}
  const pen=(y+r*(-ny))-sy;
  if((sy===FLOOR&&y+r>FLOOR)||(sy!==FLOOR&&y+r*(-ny)>sy)){
   if(sy===FLOOR){y=FLOOR-r;}else{y=sy-r*(-ny);x+=0;}
   const vn=vx*nx+vy*ny;if(vn<0){const tx=-ny,ty=nx,vt=vx*tx+vy*ty;const nvn=-vn*.42;vx=tx*vt+nx*nvn;vy=ty*vt+ny*nvn;}
   if(sy===FLOOR&&wide){if(i===0){vx*=Math.exp(-5*dt);}else{dec=vx*vx/(2*Math.max(1,(stopX-x)*Math.sign(vx)));const sg=Math.sign(vx);vx-=sg*dec*dt;if(Math.sign(vx)!==sg)vx=0;}}}
  if(wide&&i===0&&x>START_X-10){x=START_X-10;if(vx>0)vx=-vx*.15;}
  out.push([x,y]);}
 SIM[i]=out;});
const TOSS={R:[60,58],L:[-68,FLOOR-DOTS[0].r],REST:[-80,FLOOR-DOTS[0].r],TD:.9};
function ballPos(i,t){if(t<SNAP)return EYE[i];
 if(wide&&i===0&&T.toss!=null&&t>=T.toss){const u=t-T.toss;if(u<TOSS.TD){const k=u/TOSS.TD,x=lp(TOSS.R[0],TOSS.L[0],k),y=lp(TOSS.R[1],TOSS.L[1],k)-4*42*k*(1-k);return [x,y];}const k=cl((u-TOSS.TD)/.6);return [lp(TOSS.L[0],TOSS.REST[0],1-(1-k)*(1-k)),TOSS.L[1]];}
 const n=Math.min(SIM[i].length-1,Math.floor((t-SNAP)*240));return SIM[i][n];}
// timeline
const START_A=wide?[72,FLOOR]:null;
seg(3.3,k=>({dx:DX0,rot:R0,...(wide?wp({feet:START_A,dir:-1}):{})}));
if(wide){const b=SIM[0][SIM[0].length-1];T.pick0a=TOT;
 seg(.6,k=>{const sh=[START_A[0],FLOOR-SHO],up=[START_A[0]-5,FLOOR-SHO+3],hp=k<.4?[b[0],b[1]]:[lp(b[0],up[0],ez((k-.4)/.6)),lp(b[1],up[1]+DOTS[0].r-1,ez((k-.4)/.6))];return {dx:DX0,rot:R0,...wp({feet:START_A,dir:-1,hold:[0,hp,k>=.4]})};});
 seg(.4,k=>{const e=ez(k),a=[START_A[0]-5,FLOOR-SHO+3+DOTS[0].r-1],hp=[lp(a[0],TOSS.R[0],e),lp(a[1],TOSS.R[1]+DOTS[0].r-1,e)];return {dx:DX0,rot:R0,...wp({feet:START_A,dir:-1,hold:[0,hp,true]})};});
 T.toss=TOT;}
const g0=gp(R0);
const P1=mkPath(floorPts(wide?START_A[0]:XR+14,g0[0]+DX0+2.5));
seg(P1.len/SPD,k=>({dx:DX0,rot:R0,...wp(wk(P1,k,{dir:-1}))}));
seg(wide?3:1.2,k=>{const dx=lp(DX0,0,ez(k)),g=[g0[0]+dx,g0[1]];return {dx,rot:R0,...wp({feet:[g[0]+2.5,FLOOR],dir:-1,phase:g[0]*1.4,lift1:g})};});
seg(.9,k=>{const r=lp(R0,R1,ez(k)),g=gp(r);return {rot:r,...wp({feet:[g[0]+2.5,FLOOR],dir:-1,lift1:g})};});
seg(1.7,k=>{const x=lp(x1,xEnd,ez(k)),r=k>=1?0:solveR(x);return {rot:r,...wp({feet:[x+2.5,FLOOR],dir:-1,phase:x,lift1:[x,Math.max(HY1,botY(x,r))]})};});
const GF=[PBASE[0]+PU[0]*GB,PBASE[1]+PU[1]*GB],GC=[FX+6,FLOOR-12],PAn=PA<0?PA+2*Math.PI:PA;
seg(1,k=>{const e=ez(k),g=[lp(GC[0],GF[0],e),lp(GC[1],GF[1],e)],a=lp(Math.PI,PAn,e);return {rot:0,prop:propAt(g,a),A:{feet:[FX,FLOOR],dir:-1,lift1:[xEnd,HY1],grip:g}};});
const PST=[PBASE,PTOP];
seg(.45,k=>({rot:0,prop:PST,A:{feet:[FX,FLOOR],dir:-1,lift1:[xEnd,lp(HY1,HY1+12,ez(k))]}}));
const aseg=(d,f)=>seg(d,k=>Object.assign({rot:0,prop:PST},f(k)));
const walkA=(pts,ex)=>{const P=mkPath(pts);aseg(P.len/SPD,k=>({A:wk(P,k,ex)}));};
function nail(i,stand){aseg(.35,k=>({A:{feet:stand,dir:1,place:[i,ez(k)]}}));T['ham'+i]=TOT;aseg(1.05,k=>({A:{feet:stand,dir:1,ham:[i,k]}}));}
function pick(i,dir){const b=ballPos(i,1e3),stand=[b[0]-dir*5,FLOOR];T['pick'+i]=TOT;aseg(.6,k=>{const sh=[stand[0],FLOOR-SHO],carry=[sh[0]+dir*8,sh[1]+3],grab=[b[0],b[1]];const hp=k<.4?grab:[lp(grab[0],carry[0],ez((k-.4)/.6)),lp(grab[1],carry[1]+DOTS[i].r-1,ez((k-.4)/.6))];return {A:{feet:stand,dir,hold:[i,hp,k>=.4]}};});return stand;}
const tm=standT(DOTS[1]),tt=standT(DOTS[0]),xs=standFloor(DOTS[2]),OL=XL-14,OR=XR+14;
const down=t0=>curvePath(t0,0).concat(floorPts(25,OL));
walkA(floorPts(FX,OR));
if(wide){const b0=ballPos(0,1e3),s0x=b0[0]-5;walkA(floorPts(OL,s0x));pick(0,1);walkA(curvePath(0,tt,floorPts(s0x,25)),{carry:0});}
else walkA(curvePath(0,tt,floorPts(OL,25)),{carry:0});
nail(0,topAt(tt));
if(wide){const b1=ballPos(1,1e3),s1x=b1[0]+5;walkA(curvePath(tt,0).concat(floorPts(25,s1x)));pick(1,-1);walkA(curvePath(0,tm,floorPts(s1x,25)),{carry:1});}
else{walkA(down(tt));walkA(curvePath(0,tm,floorPts(OL,25)),{carry:1});}
nail(1,topAt(tm));
walkA(down(tm));walkA(floorPts(OL,xs),{carry:2});nail(2,[xs,FLOOR]);
walkA(floorPts(xs,OL));
const SY=x=>FLOOR-(PBASE[0]-x)*(FLOOR-PTOP[1])/(PBASE[0]-PTOP[0]);
const K0=58,KT=[PBASE[0]-(FLOOR-81)/((FLOOR-PTOP[1])/(PBASE[0]-PTOP[0])),81],KH=KT[0]-8.6;
walkA(floorPts(OR,K0));
aseg(.15,k=>({A:{feet:[K0,FLOOR],dir:1}}));
aseg(.45,k=>{const e=ez(k);return {A:{feet:[K0,FLOOR],dir:1,jk:{lean:.55*e,foot:[K0+lp(2,1,e),lp(FLOOR,FLOOR-9,e)],hop:0}}};});
aseg(.2,k=>{const e=k*k,hx=lp(K0,KH,e);return {A:{feet:[hx,FLOOR],dir:1,jk:{lean:lp(.55,.85,e),foot:[lp(K0+1,KT[0],e),lp(FLOOR-9,KT[1],e)],hop:Math.sin(k*Math.PI)*3}}};});
T.hit=TOT;
aseg(.14,k=>({A:{feet:[KH,FLOOR],dir:1,jk:{lean:.85,foot:KT,hop:0}}}));
const LB=[PBASE[0]+(wide?16:16),FLOOR-1.3],LT=[LB[0]-PL,FLOOR-1.3],PAF=Math.PI;
T.fall=TOT-.14;
seg(.75,k=>{const f=1-(1-k)*(1-k),b=[lp(PBASE[0],LB[0],f),lp(FLOOR,LB[1],cl(k*3))],g=cl(k/.7),a=lp(PAn,PAF,g*g)+(k>.7?Math.sin((k-.7)/.3*Math.PI)*.06:0),u=[Math.cos(a),Math.sin(a)];
 const r=cl(k/.6),pose=r<1?{jk:{lean:lp(.85,0,ez(r)),foot:[lp(KT[0],KH+2,ez(r)),lp(KT[1],FLOOR,ez(r))],hop:0}}:{};return {rot:0,prop:[b,[b[0]+u[0]*PL,Math.min(FLOOR-1.3,b[1]+u[1]*PL)]],A:Object.assign({feet:[KH,FLOOR],dir:1},pose)};});
T.fin=TOT;
const DS=[LB[0]-4,FLOOR];
const PD=mkPath(floorPts(KH,DS[0]));seg(PD.len/SPD,k=>({rot:0,prop:[LB,LT],A:wk(PD,k)}));
const HOLD=y=>[DS[0]+5,y];
seg(.5,k=>{const h=HOLD(lp(LB[1],FLOOR-12,ez(k))),dx=Math.sqrt(Math.max(0,PL*PL-(FLOOR-1.3-h[1])**2));return {rot:0,prop:[h,[h[0]-dx,FLOOR-1.3]],A:{feet:DS,dir:1,grip:h}};});
const DEND=OR+PL+10;
const PDR=mkPath(floorPts(DS[0],DEND));
let LAST=null;
seg(PDR.len/(SPD*.8),k=>{const w=wk(PDR,k),h=[w.feet[0]+5,FLOOR-12],dx=Math.sqrt(PL*PL-(FLOOR-1.3-h[1])**2);w.grip=h;return LAST={rot:0,prop:[h,[h[0]-dx,FLOOR-1.3]],A:w};});
seg(2.6,()=>({rot:0}));

// drawing
function ik(S,Tt,bend){let dx=Tt[0]-S[0],dy=Tt[1]-S[1],d=Math.min(Math.hypot(dx,dy),13.8);const a=Math.atan2(dy,dx),o=Math.acos(d/14)*bend;return {e:[S[0]+7*Math.cos(a+o),S[1]+7*Math.sin(a+o)],h:[S[0]+d*Math.cos(a),S[1]+d*Math.sin(a)]};}
function limb(S,Tt,bend){const r=ik(S,Tt,bend);c.moveTo(S[0],S[1]);c.lineTo(r.e[0],r.e[1]);c.lineTo(r.h[0],r.h[1]);return r.h;}
function dot(p,r,col,ring){c.beginPath();c.arc(p[0],p[1],r,0,7);c.fillStyle=th[col];c.fill();if(ring){c.lineWidth=2.2;c.strokeStyle=th[0];c.stroke();}}
function strike(u){const ph=(u*2)%1;return ph<.55?ez(ph/.55):1-(ph-.55)/.45;}
function rope(x,y0,y1){if(y1-y0<.5)return;c.lineCap='butt';c.strokeStyle=ROPE;c.lineWidth=2.2;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.strokeStyle=ROPE2;c.lineWidth=.7;c.beginPath();for(let y=y0+1;y<y1-.5;y+=2.2){c.moveTo(x-1.1,y);c.lineTo(x+1.1,y+1.4);}c.stroke();}
function pose(x,y,targets){const fwd=targets.length?Math.sign(targets[targets.length-1][0]-x)||1:1;
 const short=(hd,phi)=>{const hip=[x,y-8.8+hd],sh=[hip[0]+fwd*8.2*Math.sin(phi),hip[1]-8.2*Math.cos(phi)];return targets.reduce((m,t)=>m+Math.max(0,dist(sh,t)+1-13.8),0);};
 let best={hd:0,phi:0,dir:fwd},bv=short(0,0)*10;if(bv<.01)return best;
 for(let hd=0;hd<=5;hd+=.5)for(let phi=0;phi<=1.3;phi+=.05){const v=short(hd,phi)*10+hd*.08+phi*.3;if(v<bv){bv=v;best={hd,phi,dir:fwd};}}
 return best;}
function fig(st){const [x,y]=st.feet,dir=st.dir||1;
 let targets=[];
 if(st.lift1){targets=[st.lift1];if(st.grip)targets.push(st.grip);}
 else if(st.hold)targets=st.grip?[st.grip,st.hold[1]]:[st.hold[1]];
 else if(st.grip&&!st.carry)targets=[st.grip];
 else if(st.place){const d=DOTS[st.place[0]],s0=[x,y-SHO],tg=[s0[0]+dir*8,s0[1]+3],k=st.place[1];targets=[[lp(tg[0],d.p[0],k),lp(tg[1],d.p[1]+d.r-1,k)]];}
 const P=st.jk?{hd:-st.jk.hop,phi:st.jk.lean,dir:-dir}:pose(x,y,targets);
 const hip=[x,y-8.8+P.hd],sh=[hip[0]+P.dir*8.2*Math.sin(P.phi),hip[1]-8.2*Math.cos(P.phi)],hd=[hip[0]+P.dir*15.2*Math.sin(P.phi),hip[1]-15.2*Math.cos(P.phi)];
 c.strokeStyle=th[1];c.fillStyle=th[1];c.lineWidth=1.7;c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.arc(hd[0],hd[1],3.5,0,7);c.fill();
 const sw=st.phase!=null?Math.sin(st.phase*.42)*3.4:1.8;
 c.beginPath();c.moveTo(lp(hip[0],sh[0],1.24),lp(hip[1],sh[1],1.24));c.lineTo(hip[0],hip[1]);
 const leg=(f,bend)=>{const dx=f[0]-hip[0],dy=f[1]-hip[1],d=Math.min(Math.hypot(dx,dy),8.78),a=Math.atan2(dy,dx),o=Math.acos(d/8.8)*bend,k=[hip[0]+4.4*Math.cos(a+o),hip[1]+4.4*Math.sin(a+o)];c.moveTo(hip[0],hip[1]);c.lineTo(k[0],k[1]);c.lineTo(hip[0]+d*Math.cos(a),hip[1]+d*Math.sin(a));};
 if(st.jk){leg([x-dir*1.2,y-st.jk.hop],dir);leg(st.jk.foot,-dir);}
 else if(st.kick!=null){leg([x-dir*1.5,y],-dir);const a=Math.PI/2-dir*st.kick*1.1;c.moveTo(hip[0],hip[1]);c.lineTo(hip[0]+Math.cos(a)*8.8,hip[1]+Math.sin(a)*8.8);}
 else [sw,-sw].forEach(dx=>{const fy=P.hd>0?y:hip[1]+Math.sqrt(8.8*8.8-dx*dx);leg([x+dx,fy],-(P.dir||dir));});
 let held=null;
 if(st.lift1){limb(sh,st.lift1,dir);if(st.grip)limb(sh,st.grip,1);else limb(sh,[x+2.5,y-6],-1);}
 else if(st.hold){const hp=st.hold[1],i=st.hold[0];if(st.grip){limb(sh,hp,1);limb(sh,st.grip,1);}else{limb(sh,[hp[0]-1,hp[1]],1);limb(sh,[hp[0]+1,hp[1]],1);}if(st.hold[2])held=[i,[hp[0],hp[1]-DOTS[i].r+1]];}
 else if(st.carry!=null||st.place){const i=st.carry??st.place[0],d=DOTS[i],s0=st.place?[x,y-SHO]:sh,tgt=[s0[0]+dir*8,s0[1]+3];let hp=tgt;if(st.place)hp=[lp(tgt[0],d.p[0],st.place[1]),lp(tgt[1]-d.r+1,d.p[1],st.place[1])];
  const g=st.place?[hp[0],hp[1]+d.r-1]:hp;limb(sh,[g[0]-1,g[1]],1);limb(sh,[g[0]+1,g[1]],1);held=[i,st.place?hp:[hp[0],hp[1]-d.r+1]];}
 else if(st.jk){limb(sh,[sh[0]+dir*7,sh[1]+1],1);limb(sh,[sh[0]+dir*4,sh[1]-4],1);}
 else if(st.ham){const d=DOTS[st.ham[0]],aS=Math.atan2(d.p[1]-sh[1],d.p[0]-sh[0]),aR=aS-dir*1.9,a=lp(aR,aS,strike(st.ham[1])),u=[Math.cos(a),Math.sin(a)];
  limb(sh,[x-dir*2.5,y-6],-dir);c.moveTo(sh[0],sh[1]);c.lineTo(sh[0]+u[0]*13.5,sh[1]+u[1]*13.5);c.stroke();
  c.lineWidth=1.3;c.beginPath();c.moveTo(sh[0]+u[0]*13.5,sh[1]+u[1]*13.5);c.lineTo(sh[0]+u[0]*(REACH-1),sh[1]+u[1]*(REACH-1));c.stroke();
  c.save();c.translate(sh[0]+u[0]*(REACH-1),sh[1]+u[1]*(REACH-1));c.rotate(a);c.fillStyle=th[2];c.fillRect(-1.9,-4.4,3.8,8.8);c.restore();return null;}
 else if(st.grip){limb(sh,st.grip,1);limb(sh,[x-2.5,y-6],1);}
 else{limb(sh,[x-2.5,y-6],1);limb(sh,[x+2.5,y-6],-1);}
 c.stroke();return held;}
function stick(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],n=[-u[1],u[0]];
 c.lineCap='round';c.strokeStyle=WOOD;c.lineWidth=3;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
 c.strokeStyle='#7A4E25';c.lineWidth=.5;c.lineCap='butt';c.beginPath();
 [[-.7,.05,.42],[.6,.3,.75],[-.3,.55,.95]].forEach(([o,s0,s1])=>{c.moveTo(a[0]+u[0]*L*s0+n[0]*o,a[1]+u[1]*L*s0+n[1]*o);c.lineTo(a[0]+u[0]*L*s1+n[0]*o,a[1]+u[1]*L*s1+n[1]*o);});c.stroke();
 [.3,.68].forEach(s0=>{const p=[a[0]+u[0]*L*s0+n[0]*.9,a[1]+u[1]*L*s0+n[1]*.9];c.beginPath();c.ellipse(p[0],p[1],1.1,.6,Math.atan2(u[1],u[0]),0,7);c.fillStyle='#7A4E25';c.fill();});
 const k=[a[0]+u[0]*L*.5-n[0]*1.4,a[1]+u[1]*L*.5-n[1]*1.4];c.strokeStyle=WOOD;c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(k[0]+n[0]*1.2,k[1]+n[1]*1.2);c.lineTo(k[0]-n[0]*1.6+u[0]*2.5,k[1]-n[1]*1.6+u[1]*2.5);c.stroke();}
function rgba(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`;}
function grid(a){c.save();c.beginPath();for(let i=0;i<=40;i++){const p=bz(lp(-.32,1.4,i/40));i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}const e=bz(1.4);c.lineTo(125,e[1]);c.lineTo(125,125);c.lineTo(bz(-.32)[0],125);c.closePath();c.clip();
 const al=(x,y)=>{const d=Math.min(x,120-x,y,120-y),f=cl(d/24);return .55*a*f*f*(3-2*f);};
 for(let x=0;x<120;x+=5)for(let y=1;y<120;y+=2.2){const v=al(x,y);if(v>.01){c.fillStyle=rgba(th[2],v);c.fillRect(x-.3,y,.6,.6);}}
 for(let y=5;y<120;y+=5)for(let x=1;x<120;x+=2.2){const v=al(x,y);if(v>.01){c.fillStyle=rgba(th[2],v);c.fillRect(x,y-.3,.6,.6);}}
 c.restore();}
function ext(a){[[0,-.24],[1,1.2]].forEach(([t0,t1])=>{for(let i=1;i<=7;i++){const k=i/7,p=bz(lp(t0,t1,k));c.beginPath();c.arc(p[0],p[1],1.3-.6*k,0,7);c.fillStyle=rgba(th[1],a*(.7*(1-k)+.02));c.fill();}});}
function frame(t){c.fillStyle=th[0];c.fillRect(XL,0,W,120);
 let st={rot:0};for(const s of SEGS)if(t>=s.s&&t<s.s+s.d){st=s.f(cl((t-s.s)/s.d));break;}
 const fa=t>=T.fin?cl((t-T.fin)/.9):0;if(fa)grid(fa);
 drawCurve(st.rot??0,st.dx??0);if(fa)ext(fa);
 [1,0].forEach(i=>{const e=EYE[i],d=DOTS[i];
  const taken=wide?(t>=T['pick'+i]+.24||(i===0&&t>=T.pick0a+.24&&t<T.toss)):false;if(!taken&&t<(T['ham'+i]??1e9)){const p=ballPos(i,t);if(p[0]>XL-10&&p[0]<XR+10)dot(p,d.r,d.col,d.ring);}
  const re=e[1]-d.r+1.6;if(t<SNAP)rope(e[0],0,re);else{const sk=cl((t-SNAP)/.25);if(sk<1)rope(e[0],0,(e[1]-d.r)*(1-sk));}});
 if(st.prop)stick(st.prop[0],st.prop[1]);
 DOTS.forEach((d,i)=>{if(t<T['ham'+i])return;let k=(t-T['ham'+i])/1.05,sq=1;if(k<1){const ph=(k*2)%1;sq=ph>.5&&ph<.62?.86:1;}dot(d.p,d.r*sq,d.col,d.ring);});
 if(st.A){const h=fig(st.A);if(h){const d=DOTS[h[0]];dot(h[1],d.r,d.col,d.ring);}}}
return {frame,TOT,SEGS,T,cl,check:{xEnd,XP,PL,R1,x1,GI}};}

const wide=innerWidth>=760&&innerWidth/innerHeight>1.15;
const ov=document.createElement('div');ov.className='intro'+(wide?' wide':'');ov.setAttribute('role','img');ov.setAttribute('aria-label','A stick figure lifts a frown into the leaderboard frontier');
const cv=document.createElement('canvas');cv.width=wide?1440:720;cv.height=720;ov.appendChild(cv);
document.body.appendChild(ov);
const A=makeAnim(cv,wide);
let start=null,done=false;
function end(){if(done)return;done=true;try{localStorage.setItem('lb.introSeen','1')}catch(e){}ov.classList.add('out');setTimeout(()=>ov.remove(),500);}
function loop(now){if(done)return;if(start==null)start=now;const t=(now-start)/1000;A.frame(Math.min(t,A.TOT-.001));if(t>=A.TOT){end();return;}requestAnimationFrame(loop);}
A.frame(0);requestAnimationFrame(loop);
ov.addEventListener('click',end);addEventListener('keydown',e=>{if(e.key==='Escape')end();});
})();
