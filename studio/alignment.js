/* Pure pixel operations, no network. RGBA buffers must share dimensions. */
(function(root){
"use strict";
function bounds(data,w,h){let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>32){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}return x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};}
// Compare a fixed reference patch to nearby positions in the target. Only translate, never deform.
function match(ref,target,w,h,rect,maxShift=24){
 const [x,y,rw,rh]=rect,pts=[];
 for(let j=Math.max(0,y);j<Math.min(h,y+rh);j+=3)for(let i=Math.max(0,x);i<Math.min(w,x+rw);i+=3){
  const k=(j*w+i)*4;if(ref[k+3]>150)pts.push([i,j,ref[k],ref[k+1],ref[k+2]]);
 }
 if(pts.length<12)return null;
 function score(dx,dy){let s=0;for(const [i,j,r,g,b] of pts){const xx=i+dx,yy=j+dy,k=(yy*w+xx)*4;
  if(xx<0||xx>=w||yy<0||yy>=h||target[k+3]<100)s+=255;
  else s+=(Math.abs(r-target[k])+Math.abs(g-target[k+1])+Math.abs(b-target[k+2]))/3;
 }return s/pts.length;}
 let best={dx:0,dy:0,error:score(0,0)};
 function consider(dx,dy){if(Math.abs(dx)>maxShift||Math.abs(dy)>maxShift)return;const error=score(dx,dy);if(error<best.error-0.001||(Math.abs(error-best.error)<0.001&&Math.abs(dx)+Math.abs(dy)<Math.abs(best.dx)+Math.abs(best.dy)))best={dx,dy,error};}
 for(let dy=-maxShift;dy<=maxShift;dy+=3)for(let dx=-maxShift;dx<=maxShift;dx+=3)consider(dx,dy);
 const b={...best};for(let dy=b.dy-3;dy<=b.dy+3;dy++)for(let dx=b.dx-3;dx<=b.dx+3;dx++)consider(dx,dy);
 return {dx:-best.dx,dy:-best.dy,error:best.error,confidence:Math.max(0,1-best.error/120)};
}
root.ACTAAlign={bounds,match};
})(globalThis);
