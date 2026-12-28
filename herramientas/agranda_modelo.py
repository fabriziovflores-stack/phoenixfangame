# pth de Real-ESRGAN anime 6B -> onnx, sin torch
import sys,zipfile,pickle,numpy as np,onnx
from onnx import helper as h,numpy_helper as nh,TensorProto as T
z=zipfile.ZipFile(sys.argv[1]);pk=[n for n in z.namelist() if n.endswith('data.pkl')][0];base=pk[:-8]
class S:pass
def reb(st,off,size,stride,*a):
    d=np.frombuffer(z.read(base+'data/'+st),dtype=np.float32)[off:off+int(np.prod(size))].reshape(size);return d
class U(pickle.Unpickler):                      # solo lo que hace falta: nada de código ajeno
    def find_class(s,m,n):
        if n=='_rebuild_tensor_v2':return reb
        if n=='OrderedDict':
            from collections import OrderedDict;return OrderedDict
        if n=='FloatStorage':return S
        raise ValueError((m,n))
    def persistent_load(s,p):return p[2]
w=U(z.open(pk)).load();w=w.get('params_ema',w.get('params',w))
N,I=[],[];c=[0]
def nx():c[0]+=1;return f't{c[0]}'
def conv(x,n,act=True):
    for k in('weight','bias'):I.append(nh.from_array(np.array(w[f'{n}.{k}']),f'{n}.{k}'))
    o=nx();N.append(h.make_node('Conv',[x,n+'.weight',n+'.bias'],[o],pads=[1]*4,kernel_shape=[3,3]))
    if act:p=nx();N.append(h.make_node('LeakyRelu',[o],[p],alpha=.2));return p
    return o
I.append(nh.from_array(np.float32(.2),'k'));I.append(nh.from_array(np.float32([1,1,2,2]),'sc'))
def op(t,a,**k):o=nx();N.append(h.make_node(t,a,[o],**k));return o
def res(x,y):return op('Add',[x,op('Mul',[y,'k'])])
f=conv('x','conv_first',False);b=f;nb=1+max(int(k.split('.')[1]) for k in w if k.startswith('body.'))
for i in range(nb):
    r=b
    for j in(1,2,3):
        l=[r]
        for q in range(1,6):l.append(conv(op('Concat',l,axis=1) if len(l)>1 else l[0],f'body.{i}.rdb{j}.conv{q}',q<5))
        r=res(r,l[-1])
    b=res(b,r)
f=op('Add',[f,conv(b,'conv_body',False)])
for u in('conv_up1','conv_up2'):f=conv(op('Resize',[f,'','sc'],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor'),u)
o=conv(conv(f,'conv_hr'),'conv_last',False);N.append(h.make_node('Identity',[o],['y']))
g=h.make_graph(N,'g',[h.make_tensor_value_info('x',T.FLOAT,[1,3,None,None])],[h.make_tensor_value_info('y',T.FLOAT,[1,3,None,None])],I)
m=h.make_model(g,opset_imports=[h.make_opsetid('',13)],ir_version=8);onnx.checker.check_model(m);onnx.save(m,sys.argv[2]);print('ok',nb)
