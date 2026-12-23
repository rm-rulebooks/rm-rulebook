/* 写真を円筒の面に貼って描く(WebGL)。トップの帯と、章の並びで使う。
   使えないブラウザでは RMRibbon() が null を返し、ページ側がふつうの画像を出す。 */
(function(){"use strict";
var VS="attribute vec2 a;uniform vec2 view,size;uniform vec3 at;uniform vec4 cam;uniform float ang;varying vec2 uv;varying float far;"+
"void main(){uv=vec2(a.x,1.-a.y);float R=at.z,t=ang+(a.x-.5)*size.x/R;vec3 p=vec3(R*sin(t),(a.y-.5)*size.y,R*cos(t));"+
"float c=cos(cam.x),s=sin(cam.x);p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);p.z-=R;"+
"c=cos(cam.y);s=sin(cam.y);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);far=clamp(-p.z/(2.*R),0.,1.);"+
"float w=max((cam.z-p.z)/cam.z,.05);p.xy+=at.xy*w;gl_Position=vec4(p.xy/(view*.5),-p.z/(4.*R+cam.z)*w,w);}";
var FS="precision mediump float;uniform sampler2D tex;uniform float fade,alpha;varying vec2 uv;varying float far;"+
"void main(){float k=alpha*(1.-fade*smoothstep(.12,.6,far));gl_FragColor=vec4(texture2D(tex,uv).rgb*k,k);}";
var SEG=32;
window.RMRibbon=function(canvas,urls,onReady){
  var gl=canvas.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return null;
  function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  var v=[],i;for(i=0;i<=SEG;i++)v.push(i/SEG,0,i/SEG,1);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,"a");gl.linkProgram(pr);gl.useProgram(pr);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var U={};["view","size","at","cam","ang","fade","alpha"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
  var items=urls.map(function(){return null;}),want={},W=0,H=0,dead=false,bad=false;
  function load(n){if(want[n]||!urls[n])return;want[n]=1;var im=new Image();im.onload=function(){if(dead)return;try{var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      items[n]={t:t,r:im.naturalWidth/im.naturalHeight,at:performance.now()};if(onReady)onReady(n);}catch(e){bad=true;if(onReady)onReady(-1);}};im.src=urls[n];}
  function size(){var d=Math.min(window.devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return false;W=w;H=h;
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}return true;}
  return {load:load,ratio:function(n){return items[n]?items[n].r:16/9;},broken:function(){return bad;},
    /* list: [{n:写真の番号, a:円筒の角度, h:高さ}]、o: {x,y,R,pitch,roll,D,fade} */
    draw:function(list,o){if(dead||!size())return;gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(U.view,W,H);gl.uniform3f(U.at,o.x||0,o.y||0,o.R);gl.uniform4f(U.cam,o.pitch||0,o.roll||0,o.D||1600,0);gl.uniform1f(U.fade,o.fade||0);
      var now=performance.now();list.slice().sort(function(p,q){return Math.cos(p.a)-Math.cos(q.a);}).forEach(function(q){var it=items[q.n];if(!it){load(q.n);return;}
        gl.bindTexture(gl.TEXTURE_2D,it.t);gl.uniform1f(U.alpha,Math.min(1,(now-it.at)/500));gl.uniform1f(U.ang,q.a);gl.uniform2f(U.size,q.h*it.r,q.h);gl.drawArrays(gl.TRIANGLE_STRIP,0,(SEG+1)*2);});},
    kill:function(){dead=true;var x=gl.getExtension("WEBGL_lose_context");if(x)x.loseContext();}};
};
})();
