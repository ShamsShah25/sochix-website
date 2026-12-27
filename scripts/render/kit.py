import bpy, bmesh, math
from mathutils import Vector
C=bpy.context
def lin(h):
    h=h.lstrip('#'); f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)
    return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def reset(W,H,spp):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=10; c.transmission_bounces=8; c.glossy_bounces=4; c.diffuse_bounces=2; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
    s.render.resolution_x=W; s.render.resolution_y=H; s.render.resolution_percentage=100; s.render.use_persistent_data=True
    s.view_settings.view_transform='Khronos PBR Neutral'; s.render.image_settings.file_format='PNG'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin('#070d2e'); b.inputs[1].default_value=.55
    global M; M={}
    m=lambda n,**k:M.__setitem__(n,mat(n,**k))
    m('navy2',color='#2c3563',metal=1,rough=.32); m('dark',color='#1a2148',metal=1,rough=.3); m('silver',color='#cdd4ef',metal=1,rough=.2); m('blue',color='#1524f5',rough=.22,coat=1); m('bluemetal',color='#4257ff',metal=1,rough=.3,coat=.6,emit=.05)
    m('navy',color='#1c2450',metal=.85,rough=.34,coat=.4); m('white',color='#eef1ff',rough=.35,coat=.5); m('cyan',color='#19c9ea',rough=.25,coat=1,emit=.35)
    m('glass',color='#c4d0ff',trans=1,rough=.06); m('blueglass',color='#5468ff',trans=1,rough=.08); m('cyanglass',color='#4fe0ff',trans=1,rough=.03,emit=.15)
    m('glow',color='#22cdf0',emit=3.2); m('blueglow',color='#4a5cff',emit=4); m('floor',color='#0c1130',rough=.3); m('wall',color='#0c1130',rough=1,spec=0); m('rubber',color='#050820',rough=.5)
    return s
def mat(n,color='#fff',metal=0,rough=.3,trans=0,coat=0,emit=0,spec=.5):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=lin(color); i['Metallic'].default_value=metal; i['Roughness'].default_value=rough; i['Transmission Weight'].default_value=trans; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.08; i['Specular IOR Level'].default_value=spec
    if emit: i['Emission Color'].default_value=lin(color); i['Emission Strength'].default_value=emit
    if trans: i['IOR'].default_value=1.45
    return m
def screen_mat(img,strength=1.0):
    m=bpy.data.materials.new(img); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; x=t.nodes.new('ShaderNodeTexImage'); x.image=bpy.data.images.load(f'/home/claude/render/tex/{img}.png',check_existing=True)
    t.links.new(x.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=strength; b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Roughness'].default_value=.3; b.inputs['Specular IOR Level'].default_value=.22
    return m
def obj(name,me,m,parent=None,loc=(0,0,0),rot=(0,0,0)):
    o=bpy.data.objects.new(name,me); C.scene.collection.objects.link(o)
    if m: o.data.materials.append(M[m] if isinstance(m,str) else m)
    o.parent=parent; o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; return o
def empty(loc=(0,0,0),rot=(0,0,0),parent=None):
    o=bpy.data.objects.new('e',None); C.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; o.parent=parent; return o
def outline(w,h,r,n=10):
    P=[]
    for sx,sy,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1):
            a=math.radians(a0+90*i/n); P.append((sx*(w/2-r)+r*math.cos(a),sy*(h/2-r)+r*math.sin(a)))
    return P
def smooth(o,bev=0,seg=3):
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(50); b.harden_normals=False
    for p in o.data.polygons: p.use_smooth=True
    o.data.set_sharp_from_angle(angle=math.radians(35)) if not bev else None
    if bev:
        w=o.modifiers.new('wn','WEIGHTED_NORMAL'); w.keep_sharp=False; w.weight=100
    return o
def prism(P,t,m,bev=.03,**k):
    """Flat shape in x/z, thickness t along y (front faces -y)."""
    me=bpy.data.meshes.new('p'); n=len(P)
    v=[(x,-t/2,z) for x,z in P]+[(x,t/2,z) for x,z in P]
    f=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[((i+1)%n,i,i+n,(i+1)%n+n) for i in range(n)]
    me.from_pydata(v,[],f); me.update(); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return smooth(obj('prism',me,m,**k),bev)
def slab(w,h,t,r,m,bev=.03,**k): return prism(outline(w,h,r),t,m,bev,**k)
def screen(w,h,r,img,strength=1,**k):
    P=outline(w,h,r); me=bpy.data.meshes.new('s'); me.from_pydata([(x,0,z) for x,z in P],[],[tuple(range(len(P)))]); uv=me.uv_layers.new()
    for l in me.loops: x,_,z=me.vertices[l.vertex_index].co; uv.data[l.index].uv=(x/w+.5,z/h+.5)
    me.update(); return obj('screen',me,screen_mat(img,strength),**k)
def curve(P,m,radius=.05,width=0,cyclic=False,res=16,**k):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.resolution_u=res; c.bevel_depth=radius; c.bevel_resolution=5; c.extrude=width/2; c.use_fill_caps=True; c.twist_smooth=8
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(P)-1); s.use_cyclic_u=cyclic
    for b,p in zip(s.bezier_points,P): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
    o=bpy.data.objects.new('c',c); C.scene.collection.objects.link(o); c.materials.append(M[m] if isinstance(m,str) else m)
    o.parent=k.get('parent'); o.location=k.get('loc',(0,0,0)); return o
def ball(r,m,loc,parent=None):
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=28,radius=r); bm.to_mesh(me); bm.free(); return smooth(obj('ball',me,m,parent,loc))
def cyl(r,h,m,bev=.03,**k):
    me=bpy.data.meshes.new('y'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=72,radius1=r,radius2=r,depth=h); bm.to_mesh(me); bm.free(); return smooth(obj('cyl',me,m,**k),bev)
def torus(R,r,m,arc=360,**k):
    n=max(12,int(arc/6)); P=[(R*math.cos(math.radians(a*arc/n)),0,R*math.sin(math.radians(a*arc/n))) for a in range(n+(arc<360))]
    return curve(P,m,r,cyclic=arc>=360,res=3,**{q:v for q,v in k.items() if q in('parent','loc')})
def area(loc,target,size,power,color='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=lin(color)[:3]
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); C.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def floor(z=0,m='floor',back=9,R=6):
    """Studio sweep: floor that curves up into the backdrop, so there is no horizon line."""
    prof=[(-40,z),(back-R,z)]+[(back-R+R*math.sin(math.radians(q)),z+R-R*math.cos(math.radians(q))) for q in range(3,91,3)]+[(back,z+40)]
    v=[];f=[]
    for y,h in prof: v+=[(-70,y,h),(70,y,h)]
    for i in range(len(prof)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('f'); me.from_pydata(v,[],f); me.update(); o=smooth(obj('floor',me,m)); o.data.materials.append(M['wall'])
    for p in me.polygons: p.material_index=1 if p.index>8 else 0
    return o
def rig(t=(0,0,2.5),k=1,halo=1):
    def q(o,g=True): o.visible_glossy=g; return o
    q(area((-6,-8,10),t,4,1300*k)); q(area((10,-2,7),t,2.5,1500*k,'#6d7dff',9)); q(area((-10,-1,6),t,2,1200*k,'#4fdcff',9))
    q(area((2,-13,8),t,11,420*k,'#dfe5ff',3)); q(area((-6.5,-11,4),t,.9,420*k,'#ffffff',10)); q(area((8,-9,3.5),t,.8,420*k,'#cfd8ff',9))
    # Glow on the backdrop behind the object.
    q(area((t[0],4.5,t[2]+1),(t[0],9,t[2]+1.5),5,520*halo,'#5b6bff'),False)
def camera(target,dist,az,el,lens=50,shift=(0,0)):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.shift_x,c.shift_y=shift; o=bpy.data.objects.new('cam',c); C.scene.collection.objects.link(o); C.scene.camera=o
    def pose(d=0,de=0):
        a,e=math.radians(az+d),math.radians(el+de); t=Vector(target); o.location=t+Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))*dist; o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler()
    pose(); return pose
def leaning(x0,x1,width,depth,rnd,bend,m,parent=None,S=.05):
    H,W=100,90; pos=[];idx=[];cor=6;sl=[];bv=1.3
    for i in range(5): a=i/4*math.pi/2; sl.append((bv*(1-math.cos(a))/H,bv*(1-math.sin(a))))
    for i in range(1,80): sl.append((.013+i/80*.974,0))
    for i in range(4,-1,-1): a=i/4*math.pi/2; sl.append((1-bv*(1-math.cos(a))/H,bv*(1-math.sin(a))))
    ring=4*(cor+1)
    for v,ins in sl:
        cx=x0+(x1-x0)*v+width/2-W/2; z=bend(v); hw=width/2-ins; hd=depth/2-ins; r=max(.05,rnd-ins)
        for sx,sz,a0 in ((1,1,0),(-1,1,1),(-1,-1,2),(1,-1,3)):
            for i in range(cor+1):
                a=(a0+i/cor)*math.pi/2; pos.append(((cx+sx*(hw-r)+r*math.cos(a))*S,-(z+sz*(hd-r)+r*math.sin(a))*S,v*H*S))
    for s in range(len(sl)-1):
        for j in range(ring): a=s*ring+j;b=s*ring+(j+1)%ring; idx.append((a,b,b+ring,a+ring))
    idx+= [tuple(range(ring))[::-1],tuple(range((len(sl)-1)*ring,len(sl)*ring))]
    me=bpy.data.meshes.new('lean'); me.from_pydata(pos,[],idx); me.update(); return smooth(obj('lean',me,m,parent))
def mark(bar='bluemetal',strand='cyanglass',parent=None,S=.05,part=0):
    rise=20/2+8/2+1.5
    arc=lambda side,c:(lambda v:side*rise*(.5+.5*math.cos(math.pi*min(1,abs(v-c)/.47)))**.8+side*part)
    leaning(0,58,32,20,2.2,lambda v:0,bar,parent,S); o=90-13.25; i=90-13.25*2-5.5
    leaning(o,o-58,13.25,8,2.2,arc(1,.6),strand,parent,S); leaning(i,i-58,13.25,8,2.2,arc(-1,.42),strand,parent,S)
