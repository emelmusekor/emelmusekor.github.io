// Build a small scene from primitives. The same controls work without WebGL.
function setupScene(five,view,choose){
 const T=window.THREE
 if(!T)return null
 const render=new T.WebGLRenderer({antialias:true,alpha:true})
 render.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,4,-4,.1,100)
 camera.position.set(4,4,10);camera.lookAt(0,0,0)
 const root=new T.Group();scene.add(root,new T.HemisphereLight(0xffffff,0xd2d7ea,2.1))
 const sun=new T.DirectionalLight(0xfff4db,2.2);sun.position.set(4,8,5);scene.add(sun)
 const box=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,32,20),rod=new T.CylinderGeometry(.5,.5,1,28),shade=new T.CylinderGeometry(.32,.55,1,40)
 function part(g,c,x,y,z,w,h,d,geo=box){
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.72}))
  o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o
 }
 const groups=[]
 function group(){const g=new T.Group();root.add(g);groups.push(g);return g}
 if(five){
  const wood=0x885439,green=0x16826b,yellow=0xffb51a
  part(root,0xffedcd,0,-1.65,0,7,.28,5,rod)
  part(root,0xe99b70,-.6,-1.49,.3,4.4,.04,3.25,rod)
  const chair=group(),lamp=group(),plant=group()
  for(const x of [-.9,.9])for(const z of [-.68,.68])part(chair,wood,x,-1.13,z,.18,.86,.18,rod).rotation.z=-x*.13
  part(chair,green,0,-.57,0,2.5,.54,2)
  part(chair,green,0,.25,-.84,2.55,1.94,.54).rotation.x=-.12
  for(const x of [-1.14,1.14])part(chair,green,x,-.03,0,.4,.84,2.04)
  part(chair,0xffdb80,0,.17,-.13,1.52,1.33,.66,ball).rotation.z=.32
  part(lamp,wood,0,-1.41,0,1,.2,1,rod);part(lamp,wood,0,.12,0,.09,3,.09,rod)
  part(lamp,yellow,0,1.65,0,1.6,1.13,1.6,shade);part(lamp,0xfff5da,0,1.14,0,.53,.53,.53,ball)
  part(plant,0xce573b,0,-1.06,0,1,.9,1,shade).rotation.z=Math.PI
  for(let i=-2;i<=2;i++)part(plant,i%2?0x448346:0x8ab646,i*.23,-.14-Math.abs(i)*.1,i%2*.22,.39,1.5,.44,ball).rotation.z=-i*.39
 }else{
  for(let i=0;i<6;i++){
   const g=group();g.position.set((i-2.5)*1.31,(i-2.5)*.46,0)
   const c=[0x1b8986,0x2671bc,0x5555b5,0x8254b9,0xce5864,0xe48823][i]
   for(let k=0;k<2;k++){
    const y=k*.44
    part(g,c,0,y,0,1.22,.42,2.3)
    part(g,0xfff8e6,.05,y,.07,1.14,.27,2.2)
   }
   const cv=document.createElement('canvas');cv.width=256;cv.height=256
   const ctx=cv.getContext('2d');ctx.fillStyle='white';ctx.font='bold 84px sans-serif';ctx.textAlign='center';ctx.fillText(i*2+1,128,106);ctx.fillText(i*2+2,128,210)
   const label=new T.Mesh(new T.PlaneGeometry(1.18,2.18),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true}))
   label.rotation.x=-Math.PI/2;label.position.y=.66;g.add(label)
  }
  camera.position.set(2,8,9);camera.lookAt(0,0,0)
 }
 view.replaceChildren(render.domElement)
 let angle=0,start=0,base=0
 function draw(){
  if(!view.clientWidth)return
  const w=view.clientWidth,h=view.clientHeight,r=w/h,b=Math.max(3.05,4.65/r)
  Object.assign(camera,{left:-b*r,right:b*r,top:b,bottom:-b});camera.updateProjectionMatrix()
  render.setSize(w,h,false);root.rotation.y=angle;render.render(scene,camera)
 }
 new ResizeObserver(draw).observe(view)
 view.onpointerdown=e=>{start=e.clientX;base=angle;view.setPointerCapture(e.pointerId)}
 view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId)){angle=base+(e.clientX-start)*.009;draw()}}
 view.onpointerup=e=>{
  if(five||Math.abs(e.clientX-start)>5)return
  const rect=view.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
  const hit=ray.intersectObjects(groups,true)[0];if(hit)choose(groups.indexOf(hit.object.parent))
 }
 return (n)=>{
  if(five){
   groups[0].position.x=n?-.45:0
   groups[0].children.slice(4,8).forEach(m=>m.material.color.set(n?0x16826b:0x8a95a7))
   groups[1].position.x=2;groups[1].visible=n>=2;groups[2].position.x=-2.42;groups[2].visible=n>=3
  }else groups.forEach((g,i)=>g.position.y=(i-2.5)*.46+(i===n?.68:0))
  draw()
 }
}
