/* Sonic World - Bootstrap and main animation loop
   (source: Sonic_World_v13.html, script lines 1300-1315) */

$('lang').onclick=()=>setLang(LANG==='ar'?'en':'ar');setLang(LANG);
const clock=new T.Clock(),v=new T.Vector3(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function loop(){requestAnimationFrame(loop);const t=clock.getElapsedTime();
 if(focus<0&&!drag&&!still)dth+=.0012;
 if(finaleOn){if(finTc<0)finTc=t;const u=t-finTc;dth+=.0035;drad=47+Math.sin(u*.3)*5;if(!drag)dph=1.18+Math.sin(u*.22)*.13;tT.set(0,3,0)}
 if(focus>=0)tT.y=islands[focus].position.y+1;
 th+=(dth-th)*.06;ph+=(dph-ph)*.06;rad+=(drad-rad)*.06;tgt.lerp(tT,.06);
 cam.position.set(tgt.x+rad*Math.sin(ph)*Math.sin(th),tgt.y+rad*Math.cos(ph),tgt.z+rad*Math.sin(ph)*Math.cos(th));cam.lookAt(tgt);if(diving)diveCam();else if(inWork)workCam();
 islands.forEach((g,gi)=>{g.userData.upd(still?0:t);dance(g,gi,t);const b=g.userData.tag;v.copy(g.position);v.y+=13;v.project(cam);
  const vis=v.z<1&&focus<0;b.style.opacity=vis?1:0;b.style.pointerEvents=vis?'auto':'none';
  b.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`});
 bridgeUpdate();aur.material.uniforms.t.value=t;drift.forEach(s=>{s.position.x+=s.userData.v*.02;if(s.position.x>240)s.position.x=-240});
 for(let i=0;i<N;i++){sp[i*3+1]+=sv[i]*.012;sp[i*3]+=Math.sin(t+i)*.006;if(sp[i*3+1]>36)sp[i*3+1]=-10}
 dg.attributes.position.needsUpdate=true;
 pipUpdate(t);diveTick(t);workTick(t);finaleTick(t);look(t);ambTick(t);renderer.render(scene,cam)})();
