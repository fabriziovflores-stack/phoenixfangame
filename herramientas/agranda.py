"""Agranda x4 dibujos chicos redibujando las líneas (Real-ESRGAN anime 6B, código abierto BSD-3). ~14 s por dibujo.
1) bajar RealESRGAN_x4plus_anime_6B.pth de github.com/xinntao/Real-ESRGAN (release v0.2.2.4)
2) python3 herramientas/agranda_modelo.py RealESRGAN_x4plus_anime_6B.pth x4.onnx   (necesita: pip install onnx onnxruntime)
3) python3 herramientas/agranda.py x4.onnx <carpeta de salida> <dibujos...>        (si se corta, sigue donde quedó)"""
import sys,numpy as np,onnxruntime as ort,time
from PIL import Image
o=ort.SessionOptions();o.intra_op_num_threads=2;s=ort.InferenceSession(sys.argv[1],o,providers=['CPUExecutionProvider'])
def x4(v):
    v=np.pad(v,((8,8),(8,8),(0,0)),'edge');r=s.run(None,{'x':v.transpose(2,0,1)[None].astype(np.float32)/255})[0][0].transpose(1,2,0);return (r.clip(0,1)*255)[32:-32,32:-32]
for a in sys.argv[3:]:
    import os
    if os.path.exists(sys.argv[2]+'/'+a.split('/')[-1]):continue
    t=time.time();ent=Image.open(a).convert('RGBA');q=ent.getbbox();q=(max(q[0]-6,0),max(q[1]-6,0),min(q[2]+6,ent.width),min(q[3]+6,ent.height));im=ent.crop(q);v=np.asarray(im).astype(np.float32);al=v[...,3:]/255
    c=v[...,:3]*al+0*(1-al)                 # sobre negro: el contorno es negro
    rgb=x4(c);A=x4(np.repeat(al*255,3,2)).mean(-1)
    g=Image.new('RGBA',(ent.width*4,ent.height*4));g.paste(Image.fromarray(np.dstack([rgb,A]).round().astype(np.uint8)),(q[0]*4,q[1]*4));g.save(sys.argv[2]+'/'+a.split('/')[-1]);print(a.split('/')[-1],im.size,round(time.time()-t,1),'s',flush=True)
