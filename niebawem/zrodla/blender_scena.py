import bpy,sys,math
from mathutils import Vector
import numpy as np,time
T0=time.time()
mode,kind=sys.argv[1:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return [((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c]+[1]
def mat(n,h,r=.5,sheen=0,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal
    if sheen:
        b.inputs['Sheen Weight'].default_value=sheen;b.inputs['Sheen Tint'].default_value=lin('ff9a80')
    return m
RED=mat('red','d81e10',.48,.35);STONE=mat('stone','fbeee6',.6);DARK=mat('dark','3a0a14',.35);BRASS=mat('brass','e8b45a',.25,0,1)
def fin(o,m,col=True,smooth=True):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    if col:
        c=o.modifiers.new('c','COLLISION');o.collision.thickness_outer=.03;o.collision.cloth_friction=12
    return o
def ball(x,y,z,sx,sy=None,sz=None,rot=(0,0,0),m=STONE):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(x,y,z),rotation=rot);o=bpy.context.object;o.scale=(sx,sy or sx,sz or sx);bpy.ops.object.transform_apply(location=False,rotation=False);return fin(o,m)
def box(x,y,z,sx,sy,sz,m=STONE,bev=.04,rot=(0,0,0),col=True):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=rot);o=bpy.context.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False)
    b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;bpy.ops.object.modifier_apply(modifier='b');return fin(o,m,col,False)
def cone(x,y,z,r,h,rot=(0,0,0),r2=.02,m=STONE):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r2,depth=h,location=(x,y,z),rotation=rot);return fin(bpy.context.object,m)
def plinth(h=1.3,w=1.5):
    box(0,0,.09,w+.36,w+.36,.18);box(0,0,h/2,w,w,h-.18);box(0,0,h-.07,w+.2,w+.2,.14)
    box(0,-w/2-.012,h*.52,w*.68,.03,h*.32,BRASS,.01,col=False)
    if mode!='sim':
        c=bpy.data.curves.new('t','FONT');c.body=PL.get(kind,'NIEBAWEM');c.font=bpy.data.fonts.load(bpy.path.abspath(ROOT+'/r/plq.ttf'));c.size=h*.245;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.012
        o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);o.location=(0,-w/2-.04,h*.52);o.rotation_euler=(math.pi/2,0,0);c.materials.append(DARK)
    return h
import os
ROOT=os.getcwd();PL={}
def cloth(sx,sy,z,n,mass=.35,bend=.6,x=0,y=0,rot=0,pin=None,lift=0,prof=None):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=n,y_subdivisions=int(n*sy/sx),size=1,location=(x,y,z),rotation=(0,0,rot));o=bpy.context.object
    o.scale=(sx,sy,1);bpy.ops.object.transform_apply(location=False,rotation=True)
    o.data.materials.append(RED)
    for p in o.data.polygons:p.use_smooth=True
    if pin:
        s0=None
        g=o.vertex_groups.new(name='pin');px,py,pr=pin
        ids=[v.index for v in o.data.vertices if (v.co.x+x-px)**2+(v.co.y+y-py)**2<pr*pr];g.add(ids,1,'REPLACE')
        if lift:
            o.shape_key_add(name='b');k=o.shape_key_add(name='up')
            for i in ids:k.data[i].co.z+=7;k.data[i].co.x+=.5
            k.value=0;k.keyframe_insert('value',frame=lift);k.value=1;k.keyframe_insert('value',frame=lift+44)
    if prof is not None:
        L=np.r_[0,np.cumsum(np.hypot(*np.diff(np.array(prof),axis=0).T))]
        for v in o.data.vertices:
            t=(v.co.x/sx+.5)*L[-1];p=np.array(prof);v.co.x=np.interp(t,L,p[:,0])-x;v.co.z=np.interp(t,L,p[:,1])-z
    m=o.modifiers.new('cl','CLOTH');s=m.settings;s.quality=6;s.mass=mass;s.tension_stiffness=18;s.compression_stiffness=18;s.shear_stiffness=8;s.bending_stiffness=bend;s.air_damping=1.5
    c=m.collision_settings;c.collision_quality=3;c.distance_min=.018;c.use_self_collision=True;c.self_distance_min=.014;c.friction=12;c.self_friction=8
    m.point_cache.frame_end=400
    if pin:s.vertex_group_mass='pin'
    ss=o.modifiers.new('ss','SUBSURF');ss.levels=0;ss.render_levels=1
    so=o.modifiers.new('so','SOLIDIFY');so.thickness=.012
    return o
bpy.ops.mesh.primitive_plane_add(size=60);fl=bpy.context.object;fl.is_shadow_catcher=True
fl.modifiers.new('c','COLLISION');fl.collision.thickness_outer=.03;fl.collision.cloth_friction=20

def build(kind,sim):
    res=72;C=(lambda *a,**k:cloth(*a,**k)) if sim else (lambda *a,**k:None)
    if kind=='hero':
        h=plinth(1.25,1.7)
        if sim:
            box(0,0,h+.42,1.25,1.25,.84,bev=.12);ball(.0,0,h+1.25,.62);cone(.28,0,h+2.1,.3,1.0,(0,.35,0),.12);ball(-.55,-.1,h+1.0,.32)
        return C(5.1,5.1,h+2.68,84,rot=.6,x=.3,pin=(.45,0,.16),lift=70),114
    if kind=='small':
        h=plinth(1.25,1.7);box(0,0,h+.3,.5,.5,.6,bev=.05,rot=(0,0,.5));return C(1.55,1.55,h+.66,46,rot=.2,bend=.3),60
    if kind=='unicorn':
        h=plinth(1.0,1.9)
        cone(.35,0,h+.6,.6,1.3,(0,-.2,0),.4);ball(.05,0,h+1.5,.5,.4,.5);ball(-.5,0,h+1.32,.75,.3,.32,(0,-.5,0));ball(-1.05,0,h+1.02,.3,.27,.27)
        cone(.2,.22,h+2.0,.13,.42,(0,.15,0));cone(.2,-.22,h+2.0,.13,.42,(0,.15,0))
        if not sim:
            for t in range(15):
                k=t/15;bpy.ops.mesh.primitive_torus_add(major_radius=.15*(1-k)+.012,minor_radius=.055*(1-k)+.012,location=(-.24-.62*k*.62,0,h+1.93+1.3*k),rotation=(.18,-.29,0));fin(bpy.context.object,BRASS,False)
            cone(-.42,0,h+2.52,.15,1.3,(0,-.29,0),.012,BRASS)
        return C(4.3,4.3,h+2.04,84,rot=.78,x=-.2,pin=(-.12,0,.12)),75
    if kind=='stealth':
        box(0,0,.45,.9,.9,.9,DARK);ball(0,.05,1.45,.56,.42,.72);ball(0,0,2.42,.38,.4,.46);ball(-.52,-.1,1.55,.24,.24,.5,(0,.25,0));ball(.52,-.1,1.55,.24,.24,.5,(0,-.25,0))
        box(-.33,-.6,.95,.36,.9,.34,bev=.12);box(.33,-.6,.95,.36,.9,.34,bev=.12)
        box(0,-1.75,1.2,2.6,.95,.1,STONE);box(-1.15,-1.75,.58,.1,.8,1.15,STONE);box(1.15,-1.75,.58,.1,.8,1.15,STONE)
        box(0,-1.8,1.275,.86,.58,.04,DARK,.015);box(0,-2.1,1.57,.86,.03,.58,DARK,.012,(.22,0,0))
        return C(4.1,4.1,2.98,78,rot=.4,y=.15),75
    if kind=='chart':
        for i,v in enumerate([.35,.42,.5,.62,.95,1.7,3.0]):box(-1.95+i*.65,0,v/2,.5,.6,v,bev=.05)
        return C(8,5.4,1.5,100,bend=.4,prof=[(-2.75,.08),(-2.3,.5),(-1,.7),(-.3,.82),(.3,1.1),(.95,1.85),(1.6,3.12),(2.3,3.12),(2.5,1.2)]),70
if mode=='sim':
    cl,fr=build(kind,True);cl.modifiers['ss'].show_viewport=False;cl.modifiers['so'].show_viewport=False;V=[]
    keep=range(70,115) if kind=='hero' else [fr]
    for f in range(1,fr+1):
        sc.frame_set(f)
        if f in keep:
            e=cl.evaluated_get(bpy.context.evaluated_depsgraph_get());a=np.empty(len(e.data.vertices)*3,'f');e.data.vertices.foreach_get('co',a);a=a.reshape(-1,3)
            V.append(np.array([list(cl.matrix_world@Vector(p)) for p in a],'f'))
    np.savez(f'r/{kind}.npz',v=np.array(V),f=np.array([list(p.vertices) for p in cl.data.polygons]));print(kind,'ok',time.time()-T0,V[-1].min(0),V[-1].max(0));sys.exit()
# render: kind frame(s) out W H spp tx tz width
spec,out,W,H,SPP,tx,tz,ow=sys.argv[3],sys.argv[4],*map(float,sys.argv[5:11]);W,H,SPP=int(W),int(H),int(SPP)
build(kind,False);tgt=(tx,0,tz)
def mesh(d,i):
    me=bpy.data.meshes.new('m');me.from_pydata(d['v'][i].tolist(),[],d['f'].tolist());o=bpy.data.objects.new('m',me);sc.collection.objects.link(o);me.materials.append(RED)
    for p in me.polygons:p.use_smooth=True
    ss=o.modifiers.new('ss','SUBSURF');ss.render_levels=2;so=o.modifiers.new('so','SOLIDIFY');so.thickness=.012;return o
D=np.load(f'r/{kind}.npz')
if kind=='hero':mesh(np.load('r/small.npz'),0)
def area(loc,size,e,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,1.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-4.5,-5.5,8.5),2.0,1250,(1,.95,.9));area((6,-4,3),5,130,(1,.8,.84));area((3,6,6),3,500,(1,.85,.85))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.72,.78,1);w.node_tree.nodes['Background'].inputs[1].default_value=.38
cam=bpy.data.cameras.new('c');cam.sensor_width=36;cam.lens=36*16/ow;cz=tz+2.0;dist=15.8;cam.shift_y=float(os.environ.get('SHIFT_Y','0'));co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
co.location=(tx+1.8,-dist,cz);co.rotation_euler=(Vector(tgt)-co.location).to_track_quat('-Z','Y').to_euler()
sc.render.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.render.film_transparent=True
sc.view_settings.view_transform='Standard';sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'

if '-' in spec:
    a,b,st=map(int,spec.split('-'));it=range(a,b,st)
else:it=[int(spec)]
for i in it:
    o=mesh(D,i);sc.render.filepath=out%i if '%' in out else out;bpy.ops.render.render(write_still=True);bpy.data.objects.remove(o)
print(kind,'render',time.time()-T0)
