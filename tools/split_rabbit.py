import bpy, sys, json
import numpy as np
src, out = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
o=[x for x in bpy.data.objects if x.type=='MESH'][0]
me=o.data; n=len(me.vertices)
co=np.empty(n*3); me.vertices.foreach_get('co',co); co=co.reshape(n,3)
parent=np.arange(n)
def find(a):
    while parent[a]!=a:
        parent[a]=parent[parent[a]]; a=parent[a]
    return a
def union(a,b):
    a,b=find(a),find(b)
    if a!=b: parent[b]=a
ed=np.empty(len(me.edges)*2,dtype=np.int64); me.edges.foreach_get('vertices',ed); ed=ed.reshape(-1,2)
for a,b in ed: union(int(a),int(b))
# vertices duplicated along UV seams share a position: treat them as connected
keys={}
for i,k in enumerate(map(tuple,np.round(co,5))):
    if k in keys: union(keys[k],i)
    else: keys[k]=i
roots=np.array([find(i) for i in range(n)])
ids,counts=np.unique(roots,return_counts=True)
print('COMPONENTS',sorted(counts.tolist(),reverse=True)[:5])
big=ids[np.argsort(-counts)[:2]]
ring_root=big[1]  # the ring is the smaller of the two parts
sel=(roots==ring_root)
me.vertices.foreach_set('select',sel.tolist()); me.update()
for p in me.polygons: p.select=all(sel[v] for v in p.vertices)
for e in me.edges: e.select=bool(sel[e.vertices[0]] and sel[e.vertices[1]])
bpy.context.view_layer.objects.active=o; o.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
parts=[x for x in bpy.data.objects if x.type=='MESH']
body=o; ring=[p for p in parts if p is not o][0]  # the selection went to the new object
body.name='Rabbit'; ring.name='Ring'
rc=np.array([(ring.matrix_world@v.co)[:] for v in ring.data.vertices]); c=rc.mean(0)
u,s,vt=np.linalg.svd(rc-c,full_matrices=False); nrm=vt[2]
if nrm[2]<0: nrm=-nrm
# The vertex average is pulled toward the denser side of the mesh. Spin needs the true centre:
# the middle of the ring's extent along its two in-plane axes.
d=rc-c; p0=d@vt[0]; p1=d@vt[1]; p2=d@vt[2]
shift=vt[0]*(p0.max()+p0.min())/2+vt[1]*(p1.max()+p1.min())/2+vt[2]*(p2.max()+p2.min())/2
print('RINGINFO',json.dumps({'mean':c.tolist(),'shift':shift.tolist(),'normal':nrm.tolist(),'radii':[float(np.ptp(p0)/2),float(np.ptp(p1)/2)]}))
c=c+shift
bpy.context.scene.cursor.location=c.tolist()
bpy.ops.object.select_all(action='DESELECT'); ring.select_set(True); bpy.context.view_layer.objects.active=ring
bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB')
print('EXPORTED',[(x.name,len(x.data.vertices)) for x in bpy.data.objects if x.type=='MESH'])
