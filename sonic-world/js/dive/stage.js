/* Sonic World - Dive stage: pillars, rows, helpers
   (source: Sonic_World_v13.html, script lines 615-622) */
// ===== DIVE: the stage (pillars, lenses, beams) =====
const OY=160,PS=.55,AM=3.2,B0=3.6,ZO=7,LY=B0+4.4,MY=B0+7,RC=360,RX=17.6,KM=49;
const dv=new T.Group();dv.position.y=OY;dv.visible=false;scene.add(dv);
const X=m=>(m-(NX-1)/2)*PS,UP=new T.Vector3(0,1,0),va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3(),vo=new T.Vector3(),vd=new T.Vector3();
const mkRow=z=>{const m=new T.InstancedMesh(new T.CylinderGeometry(.26,.26,1,6),new T.MeshStandardMaterial({color:0xffffff,roughness:.3,metalness:.1,emissive:0x2a2a2a,fog:false,transparent:true}),NX);m.position.z=z;dv.add(m);return m};
const rin=mkRow(0),rout=mkRow(ZO),d4=new T.Object3D(),cc=new T.Color(),hot=new T.Color(0xff5a2a),cr=new T.Color(0xffe9a8),mint=new T.Color(0x6fffd0);
function setP(row,m,v){const h=Math.abs(v)*AM;d4.position.set(X(m),B0+v*AM/2,0);d4.scale.set(1,v==null?0:Math.max(.03,h),1);d4.updateMatrix();row.setMatrixAt(m,d4.matrix);row.instanceMatrix.needsUpdate=true}
const hideP=(row,m)=>{d4.scale.set(0,0,0);d4.updateMatrix();row.setMatrixAt(m,d4.matrix);row.instanceMatrix.needsUpdate=true};
