import sys,math,time,random; sys.path.insert(0,'/home/claude/render')
import kit; from kit import *
def strands(P,r=.03,w=.17,gap=.36,m='cyanglass',off=(0,1,0),**k):
    """The two cyan strands of the logo. They run through every scene."""
    for s in (-1,1): curve([(x+off[0]*s*gap/2,y+off[1]*s*gap/2,z+off[2]*s*gap/2) for x,y,z in P],m,r,w,**k)
def hero(p=False,bare=False):
    g=empty(rot=(0,0,-28)); bare or mark(parent=g); floor(); rig()
    return camera((0,0,1.35) if p else (-2.45,0,2.35),20 if p else 17,0,8,55)
def web():
    floor(-.2); g=empty((0,0,2.75),(0,0,-26))
    def win(w,h,y,x,z,img,m,st=1,t=.14):
        slab(w+.14,h+.14,t,.2,m,.03,parent=g,loc=(x,y,z)); screen(w,h,.14,img,st,parent=g,loc=(x,y-t/2-.012,z))
    win(5.6,3.5,1.9,-.9,.75,'wire','blueglass',.8); win(5.6,3.5,.2,.1,.1,'site','silver',1.05)
    win(2.5,1.563,-1.25,2.5,-1.3,'code','silver',1.1); slab(1.5,.5,.2,.16,'cyan',.05,parent=g,loc=(-2.5,-.95,-1.45)); 
    strands([(-7.5,3.4,-1.6),(-3.6,2.9,1.6),(0,1.05,2.35),(3.7,.9,1.0),(4.2,-1.0,-.3),(7.5,-2,-1.9)],parent=g,off=(0,.3,.9))
    rig(); return camera((0,0,2.75),13.5,2,9,50)
def phone(g,img,**k):
    e=empty(parent=g,**k); slab(2.3,4.9,.24,.42,'silver',.07,parent=e); slab(2.2,4.8,.262,.38,'rubber',.02,parent=e); screen(2.08,4.507*1.0,.32,img,1.05,parent=e,loc=(0,-.139,0))
    slab(.62,.17,.02,.08,'rubber',.004,parent=e,loc=(0,-.145,2.03)); slab(.05,.62,.12,.02,'silver',.01,parent=e,loc=(1.17,0,.75)); return e
def mobile():
    floor(); g=empty((0,0,0),(0,0,0))
    phone(g,'app2',loc=(1.45,1.1,2.75),rot=(-8,6,24)); phone(g,'app1',loc=(-1.0,-.35,2.72),rot=(-7,-7,-20))
    e=empty((1.6,-1.7,1.25),(-6,4,-12)); slab(2.9,1.16,.13,.24,'white',.04,parent=e); screen(2.8,1.12,.2,'pop',.85,parent=e,loc=(0,-.075,0))
    strands([(-7,3,1.2),(-3,2.2,3.2),(.1,.5,3.7),(2.2,2.3,2.4),(3.9,1.3,3.2),(7.5,2.4,5.4)],off=(0,.4,.7))
    rig(); return camera((.1,0,2.55),13.5,0,6,50)
def agentic():
    floor(-.2); c=Vector((0,0,2.9)); random.seed(4)
    ball(1.02,'glass',c); ball(.5,'blue',c); torus(.72,.035,'glow',loc=c)
    N=[(-2.7,.3,1.5,.44,'silver'),(-1.75,-1.2,1.05,.3,'cyan'),(2.55,-.5,1.75,.5,'blueglass'),(2.9,1.1,4.3,.42,'silver'),(-2.5,.9,4.55,.52,'blueglass'),(.35,.8,5.3,.32,'cyan'),(1.3,-1.6,.95,.34,'silver'),(-.75,-1.6,4.5,.24,'white'),(-3.9,1.2,3.0,.27,'white'),(4.1,.4,2.9,.26,'cyan'),(1.5,-1.3,4.6,.2,'glow')]
    for x,y,z,r,m in N:
        p=Vector((x,y,z)); ball(r,m,p); d=(p-c); side=d.cross(Vector((0,0,1))).normalized()*.35
        a=c+d.normalized()*1.02; b=p-d.normalized()*r; curve([a,(a+b)/2+side,b],'glow' if m in('blueglass','cyan') else 'bluemetal',.032 if m in('blueglass','cyan') else .055)
        if m=='blueglass': ball(r*.38,'glow',p)
    for i,j in ((0,8),(4,8),(2,9),(3,9),(0,1),(2,6),(4,5),(3,5)):
        a,b=Vector(N[i][:3]),Vector(N[j][:3]); d=(b-a).normalized(); curve([a+d*N[i][3],(a+b)/2+Vector((0,.25,.2)),b-d*N[j][3]],'silver',.022)
    strands([(2.05*math.cos(math.radians(q)),1.5*math.sin(math.radians(q)),2.9+.75*math.cos(math.radians(q+25))) for q in range(0,360,45)],cyclic=True,off=(0,0,1),gap=.26,w=.1,r=.022)
    rig((0,0,2.9)); return camera((.1,0,2.85),14,8,9,50)
def auto():
    floor(); 
    def mod(x,y,h,m,top,w=1.55):
        prism([(p[0],p[1]) for p in outline(w,w,.34)],h,m,.07,loc=(x,y,h/2),rot=(-90,0,0)); prism([(p[0],p[1]) for p in outline(w-.5,w-.5,.2)],.1,top,.03,loc=(x,y,h+.05),rot=(-90,0,0))
    A=[(-3.9,.9,.9,'navy','glow'),(-1.5,-.7,1.35,'bluemetal','white'),(1.05,.95,1.8,'silver','blue'),(1.5,-1.75,.9,'navy','cyan'),(3.9,-.35,2.35,'bluemetal','white'),(-1.3,2.6,.9,'navy','blueglow')]
    for a in A: mod(*a)
    def link(i,j,m='silver'):
        a,b=A[i],A[j]; h=.42; dx=(b[0]-a[0]); P=[(a[0]+.7,a[1],h),(a[0]+dx*.42,a[1],h),(a[0]+dx*.58,b[1],h),(b[0]-.7,b[1],h)]; curve(P,m,.13); 
        for t,(x,y,z) in ((0,P[1]),(1,P[2])): torus(.2,.05,'glow',loc=(x,y,z)) if 0 else ball(.2,'glow',(x,y,z+.02))
    link(0,1); link(1,2); link(1,3); link(2,4); link(3,4); link(0,5); link(5,2)
    strands([(-9,5,2.6),(-4.5,3.8,1.5),(-1,4.2,2.7),(2.6,2.7,2.2),(5.2,1.2,1.2),(8.5,-1.5,2.4)],off=(.25,1,0))
    rig((0,0,1)); return camera((.1,.2,1.15),15.5,-24,33,50)
def shield(w,h):
    P=[]; top=[(-w,h*.62),(-w*.5,h*.70),(0,h*.86),(w*.5,h*.70),(w,h*.62)]
    def q(a,b,c,n): return [((1-t)**2*a[0]+2*t*(1-t)*b[0]+t*t*c[0],(1-t)**2*a[1]+2*t*(1-t)*b[1]+t*t*c[1]) for t in (i/n for i in range(n))]
    P+=q((0,h*.88),(w*.52,h*.66),(w,h*.64),12)+q((w,h*.64),(w*1.05,-h*.42),(0,-h),22)+q((0,-h),(-w*1.05,-h*.42),(-w,h*.64),22)+q((-w,h*.64),(-w*.52,h*.66),(0,h*.88),12)
    return P
def cyber():
    floor(-.3); g=empty((0,0,2.8),(0,0,-22))
    prism(shield(2.1,2.55),.5,'silver',.1,parent=g); prism(shield(1.86,2.27),.56,'navy',.05,parent=g); prism(shield(1.68,2.06),.72,'bluemetal',.1,parent=g)
    prism(shield(2.35,2.85),.16,'blueglass',.05,parent=g,loc=(0,-1.05,0))
    e=empty((0,-1.32,-.05),parent=g); slab(1.35,1.08,.42,.22,'white',.08,parent=e,loc=(0,0,-.3)); curve([(-.4,0,.2),(-.4,0,.62),(0,0,1.02),(.4,0,.62),(.4,0,.2)],'silver',.12,parent=e)
    cyl(.15,.1,'blue',.02,parent=e,loc=(0,-.23,-.22),rot=(90,0,0)); slab(.13,.38,.1,.05,'blue',.02,parent=e,loc=(0,-.23,-.42))
    for a,R,m in ((205,3.2,'silver'),):
        n=26; s0=20 if m=='silver' else 245; P=[(R*math.cos(math.radians(s0+a*i/n)),.7,R*math.sin(math.radians(s0+a*i/n))) for i in range(n+1)]; curve(P,m,.07 if m=='silver' else .03,res=3,parent=g)
    for q in (20,225): ball(.17,'cyan',(3.2*math.cos(math.radians(q)),.7,3.2*math.sin(math.radians(q))),g)
    strands([(-7,2.6,-1.6),(-3.2,1.4,.4),(-.4,.62,-.2),(2.8,.8,1.1),(7,1.8,2.9)],parent=g,off=(0,0,1))
    rig((0,0,2.8)); return camera((0,0,2.75),16,2,7,50)
def soft():
    floor(); g=empty((-.7,.5,0),(0,0,-32))
    lv=[(4.2,.0,'silver'),(3.9,1.35,'blueglass'),(3.3,2.7,'navy'),(2.6,4.05,'blueglass'),(1.8,5.2,'bluemetal')]
    for i,(w,z,m) in enumerate(lv):
        prism(outline(w,w,.22),.2,m,.05,parent=g,loc=(0,0,z+.1),rot=(-90,0,0))
        if i<4:
            n=lv[i+1]; q=n[0]/2-.28; h=n[1]-z-.2
            for sx in(-1,1):
                for sy in(-1,1): cyl(.075,h,'silver',.01,parent=g,loc=(sx*q,sy*q,z+.2+h/2))
            b=(1.5,1.35,1.0,.7)[i]; prism(outline(b,b,.16),h*.62,('bluemetal','cyan','navy','glow')[i],.05,parent=g,loc=((-.3,.5,-.3,0)[i],(.2,-.2,.1,0)[i],z+.2+h*.31),rot=(-90,0,0))
    e=empty((2.35,-1.9,2.2),(0,0,-10)); slab(3.75,2.55,.13,.18,'silver',.03,parent=e); screen(3.64,2.427,.13,'code',1.15,parent=e,loc=(0,-.08,0))
    strands([(-8,3,.9),(-4.2,2.4,1.7),(-.7,3.2,3.2),(2.4,1.8,4.4),(5,.6,4.9),(9,1.5,6.6)],off=(0,0,1))
    rig((0,0,2.7)); return camera((.35,0,2.75),15.5,3,13,50)
def mkt():
    floor(); g=empty((0,.4,0),(0,0,-24)); H=[.8,1.35,1.15,2.1,2.7,3.7]; X=[-3.1+i*1.12 for i in range(6)]
    for x,h,m in zip(X,H,('silver','silver','blueglass','bluemetal','bluemetal','cyan')): prism(outline(.8,.8,.16),h,m,.06,parent=g,loc=(x,0,h/2),rot=(-90,0,0))
    P=[(-7.5,.2,1.3)]+[(x,0,h+.55) for x,h in zip(X,H)]+[(4.7,.1,5.6),(6.5,.2,6.4)]; strands(P,parent=g,off=(0,1,0),gap=.34)
    e=empty((-2.35,-2.5,1.5),(-5,0,-10)); slab(3.0,1.9,.13,.18,'silver',.03,parent=e); screen(2.9,1.837,.13,'dash',1.1,parent=e,loc=(0,-.08,0))
    d=empty((2.5,-2.35,1.0),(-10,0,14)); torus(.78,.2,'bluemetal',250,parent=d); 
    n=14; curve([(.78*math.cos(math.radians(262+86*i/n)),0,.78*math.sin(math.radians(262+86*i/n))) for i in range(n+1)],'cyan',.2,res=3,parent=d); ball(.2,'glow',(0,0,0),d)
    rig((0,0,2)); return camera((0,0,2.35),14.5,2,11,50)
def approach():
    floor(); strands([(-13,1.8,.6),(-9,.4,2.3),(-6,-.2,1.5),(-2,.2,2.1),(2,0,1.9),(6,0,2),(10,0,2),(14,0,2)],off=(0,0,1),gap=.44,w=.26,r=.04)
    for x,m,r in zip((-6,-2,2,6),('navy','blueglass','bluemetal','silver'),(26,18,10,0)):
        P=outline(3.1,3.1,.5); e=empty((x,0,1.95),(0,0,60)); curve([(a,0,b) for a,b in P],m,.2,cyclic=True,res=2,parent=e)
    ball(.16,'glow',(-9,.4,2.3)); rig((0,0,2),1.6,1.5); return camera((.2,0,1.9),20.5,-6,9,50)
def macro():
    g=empty(rot=(0,0,-34)); mark(parent=g); floor(); rig(); return camera((.35,0,2.75),6.6,14,14,50)
def closeup():
    g=empty(rot=(0,0,-16)); mark(parent=g); floor(); rig(); return camera((-2.3,0,4.0),8.6,-38,-4,50)
def lost():
    g=empty(rot=(0,0,-20)); mark(parent=g,part=0); 
    a,b=[o for o in g.children][1:3]; a.location=(-2.5,-1.6,.32); a.rotation_euler=(math.radians(68),math.radians(8),math.radians(18)); b.location=(2.3,-.4,0); b.rotation_euler=(0,math.radians(-7),math.radians(12))
    floor(); rig(); return camera((0,0,2),16,0,11,50)
S={'hero':hero,'plate':lambda:hero(False,True),'platep':lambda:hero(True,True),'herop':lambda:hero(True),'web-development':web,'mobile-app-development':mobile,'agentic-ai':agentic,'business-automation':auto,'cybersecurity':cyber,'software-development':soft,'digital-marketing':mkt,'approach':approach,'macro':macro,'closeup':closeup,'lost':lost}
if __name__=='__main__':
    n,W,H,spp,out=sys.argv[1],*map(int,sys.argv[2:5]),sys.argv[5]; s=kit.reset(W,H,spp); pose=S[n](); t=time.time()
    if len(sys.argv)>6:
        N=int(sys.argv[6]); sw=float(sys.argv[7])
        for i in range(N): pose(-sw+2*sw*i/(N-1)); s.render.filepath=f'{out}/{n}_{i:02d}.png'; bpy.ops.render.render(write_still=True)
    else: s.render.filepath=out; bpy.ops.render.render(write_still=True)
    print('TIME',n,round(time.time()-t,1),flush=True)
