(()=>{var ln={v:15,built:"9/12 15:30"};var rg=0,Cf=1,og=2;var tp=0,El=1,wl=2,hi=3,Ei=0,Rn=1,sn=2,cs=0,Si=1,Bs=2,If=3,Pf=4,ag=5,Fs=100,lg=101,cg=102,hg=103,ug=104,fg=200,dg=201,pg=202,mg=203,Nc=204,Uc=205,gg=206,xg=207,_g=208,yg=209,vg=210,Mg=211,bg=212,Sg=213,Eg=214,Oc=0,Fc=1,zc=2,Ar=3,Bc=4,kc=5,Hc=6,Vc=7,np=0,wg=1,Tg=2,hs=0,Ag=1,Rg=2,Cg=3,iu=4,Ig=5,Pg=6,Lg=7,Lf="attached",Dg="detached",ip=300,Rr=301,Cr=302,Gc=303,Wc=304,Tl=306,dn=1e3,ki=1001,Co=1002,fn=1003,su=1004;var Mr=1005;var un=1006,So=1007;var bi=1008;var Wi=1009,sp=1010,rp=1011,Io=1012,ru=1013,ks=1014,di=1015,Wo=1016,ou=1017,au=1018,Ir=1020,op=35902,ap=1021,lp=1022,An=1023,cp=1024,hp=1025,Er=1026,Pr=1027,lu=1028,cu=1029,up=1030,hu=1031;var uu=1033,ka=33776,Ha=33777,Va=33778,Ga=33779,Xc=35840,qc=35841,Yc=35842,$c=35843,Kc=36196,Zc=37492,Jc=37496,jc=37808,Qc=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,Wa=36492,fh=36494,dh=36495,fp=36283,ph=36284,mh=36285,gh=36286;var Lr=2300,Dr=2301,jl=2302,Df=2400,Nf=2401,Uf=2402,Ng=2500;var dp=0,Al=1,Xo=2,Ug=3200,Og=3201;var pp=0,Fg=1,os="",Et="srgb",pn="srgb-linear",Rl="linear",It="srgb";var nr=7680;var Of=519,zg=512,Bg=513,kg=514,mp=515,Hg=516,Vg=517,Gg=518,Wg=519,xh=35044,gp=35048;var Ff="300 es",Hi=2e3,Xa=2001,us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Eo=Math.PI/180,Nr=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function Xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qg(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function Yg(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function $g(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function Kg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jg(i,e){return i+Math.random()*(e-i)}function Qg(i){return i*(.5-Math.random())}function e0(i){i!==void 0&&(zf=i);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t0(i){return i*Eo}function n0(i){return i*Nr}function i0(i){return(i&i-1)===0&&i!==0}function s0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function r0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function o0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xp={DEG2RAD:Eo,RAD2DEG:Nr,generateUUID:Zn,clamp:nn,euclideanModulo:fu,mapLinear:Xg,inverseLerp:qg,lerp:wo,damp:Yg,pingpong:$g,smoothstep:Kg,smootherstep:Zg,randInt:Jg,randFloat:jg,randFloatSpread:Qg,seededRandom:e0,degToRad:t0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:r0,setQuaternionFromProperEuler:o0,normalize:Rt,denormalize:fi},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],E=s[1],b=s[4],v=s[7],O=s[2],T=s[5],A=s[8];return r[0]=o*x+a*E+l*O,r[3]=o*g+a*b+l*T,r[6]=o*p+a*v+l*A,r[1]=c*x+h*E+u*O,r[4]=c*g+h*b+u*T,r[7]=c*p+h*v+u*A,r[2]=f*x+d*E+m*O,r[5]=f*g+d*b+m*T,r[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new dt;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function a0(){let i=Po("canvas");return i.style.display="block",i}var Bf={};function Mo(i){i in Bf||(Bf[i]=!0,console.warn(i))}function l0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function c0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function h0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _t={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?Rl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kf=[.64,.33,.3,.6,.15,.06],Hf=[.2126,.7152,.0722],Vf=[.3127,.329],Gf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[pn]:{primaries:kf,whitePoint:Vf,transfer:Rl,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:Hf,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:kf,whitePoint:Vf,transfer:It,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:Hf,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});var ir,_h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ir===void 0&&(ir=Po("canvas")),ir.width=e.width,ir.height=e.height;let n=ir.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ir}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u0=0,qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,rn=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=un,o=bi,a=An,l=Wi,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Zn(),this.name="",this.source=new qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ip;rn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(d+1)/2,O=(p+1)/2,T=(h+f)/4,A=(u+x)/4,L=(m+g)/4;return b>v&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=L/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=A/r,s=L/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ya=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let O=Math.sqrt(b),T=Math.atan2(O,p*E);g=Math.sin(g*T)/O,a=Math.sin(a*T)/O}let v=a*E;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new N,Xf=new Mn,Jn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),la.subVectors(this.max,co),sr.subVectors(e.a,co),rr.subVectors(e.b,co),or.subVectors(e.c,co),es.subVectors(rr,sr),ts.subVectors(or,rr),Is.subVectors(sr,or);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Is.z,Is.y,es.z,0,-es.x,ts.z,0,-ts.x,Is.z,0,-Is.x,-es.y,es.x,0,-ts.y,ts.x,0,-Is.y,Is.x,0];return!nc(t,sr,rr,or,la)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,sr,rr,or,la))?!1:(ca.crossVectors(es,ts),t=[ca.x,ca.y,ca.z],nc(t,sr,rr,or,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,aa=new Jn,sr=new N,rr=new N,or=new N,es=new N,ts=new N,Is=new N,co=new N,la=new N,ca=new N,Ps=new N;function nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var d0=new Jn,ho=new N,ic=new N,Bn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(ic)),this.expandByPoint(ho.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new N,sc=new N,ha=new N,ns=new N,rc=new N,ua=new N,oc=new N,Hs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sc.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=ns.dot(this.direction),l=-ns.dot(ha),c=ns.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(ha,f),d}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){rc.subVectors(t,e),ua.subVectors(n,e),oc.crossVectors(rc,ua);let o=this.direction.dot(oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(ua.crossVectors(ns,ua));if(l<0)return null;let c=a*this.direction.dot(rc.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(oc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),is.crossVectors(n,Fn),is.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),is.crossVectors(n,Fn)),is.normalize(),fa.crossVectors(Fn,is),s[0]=is.x,s[4]=fa.x,s[8]=Fn.x,s[1]=is.y,s[5]=fa.y,s[9]=Fn.y,s[2]=is.z,s[6]=fa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],b=n[7],v=n[11],O=n[15],T=s[0],A=s[4],L=s[8],w=s[12],M=s[1],I=s[5],V=s[9],H=s[13],F=s[2],W=s[6],K=s[10],fe=s[14],ie=s[3],Se=s[7],Pe=s[11],Ee=s[15];return r[0]=o*T+a*M+l*F+c*ie,r[4]=o*A+a*I+l*W+c*Se,r[8]=o*L+a*V+l*K+c*Pe,r[12]=o*w+a*H+l*fe+c*Ee,r[1]=h*T+u*M+f*F+d*ie,r[5]=h*A+u*I+f*W+d*Se,r[9]=h*L+u*V+f*K+d*Pe,r[13]=h*w+u*H+f*fe+d*Ee,r[2]=m*T+x*M+g*F+p*ie,r[6]=m*A+x*I+g*W+p*Se,r[10]=m*L+x*V+g*K+p*Pe,r[14]=m*w+x*H+g*fe+p*Ee,r[3]=E*T+b*M+v*F+O*ie,r[7]=E*A+b*I+v*W+O*Se,r[11]=E*L+b*V+v*K+O*Pe,r[15]=E*w+b*H+v*fe+O*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,b=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,O=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=t*E+n*b+s*v+r*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=E*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=b*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=O*A,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,E=l*c,b=l*h,v=l*u,O=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*O,s[1]=(d+v)*O,s[2]=(m-b)*O,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(m+b)*A,s[9]=(g-E)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let c=1/r,h=1/o,u=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===Hi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Xa)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,m,x;if(a===Hi)m=(o+r)*u,x=-2*u;else if(a===Xa)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new N,li=new ct,p0=new N(0,0,0),m0=new N(1,1,1),is=new N,fa=new N,Fn=new N,qf=new ct,Yf=new Mn,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g0=0,$f=new N,lr=new Mn,Oi=new ct,da=new N,uo=new N,x0=new N,_0=new Mn,Kf=new N(1,0,0),Zf=new N(0,1,0),Jf=new N(0,0,1),jf={type:"added"},y0={type:"removed"},cr={type:"childadded",child:null},ac={type:"childremoved",child:null},Ht=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new wi,n=new Mn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new dt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(uo,da,this.up):Oi.lookAt(da,uo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Oi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,x0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new N,Fi=new N,lc=new N,zi=new N,hr=new N,ur=new N,Qf=new N,cc=new N,hc=new N,uc=new N,fc=new wt,dc=new wt,pc=new wt,as=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Fi.subVectors(n,t),lc.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Fi),l=ci.dot(lc),c=Fi.dot(Fi),h=Fi.dot(lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),pc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Fi.subVectors(e,t),ci.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ci.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),cc.subVectors(e,n);let l=hr.dot(cc),c=ur.dot(cc);if(l<=0&&c<=0)return t.copy(n);hc.subVectors(e,s);let h=hr.dot(hc),u=ur.dot(hc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(hr,o);uc.subVectors(e,r);let d=hr.dot(uc),m=ur.dot(uc);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ur,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Qf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Qf,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},pa={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=fu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mc(o,r,e+1/3),this.g=mc(o,r,e),this.b=mc(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return _t.fromWorkingColorSpace(hn.copy(this),e),Math.round(nn(hn.r*255,0,255))*65536+Math.round(nn(hn.g*255,0,255))*256+Math.round(nn(hn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Et){_t.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(pa);let n=wo(ss.h,pa.h,t),s=wo(ss.s,pa.s,t),r=wo(ss.l,pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new $e;$e.NAMES=yp;var v0=0,Cn=class extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Zn(),this.name="",this.blending=Si,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Uc&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vt=class extends Cn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new N,ma=new Te,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xh&&(e.usage=this.usage),e}};var $a=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ka=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},M0=0,Kn=new ct,gc=new Ht,fr=new N,zn=new Jn,fo=new Jn,tn=new N,Pt=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?Ka:$a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(zn.min,fo.min),zn.expandByPoint(tn),tn.addVectors(zn.max,fo.max),zn.expandByPoint(tn)):(zn.expandByPoint(fo.min),zn.expandByPoint(fo.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),tn.add(fr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let c=new N,h=new N,u=new N,f=new Te,d=new Te,m=new Te,x=new N,g=new N;function p(L,w,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[L].add(x),a[w].add(x),a[M].add(x),l[L].add(g),l[w].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,w=E.length;L<w;++L){let M=E[L],I=M.start,V=M.count;for(let H=I,F=I+V;H<F;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new N,v=new N,O=new N,T=new N;function A(L){O.fromBufferAttribute(s,L),T.copy(O);let w=a[L];b.copy(w),b.sub(O.multiplyScalar(O.dot(w))).normalize(),v.crossVectors(T,w);let I=v.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,I)}for(let L=0,w=E.length;L<w;++L){let M=E[L],I=M.start,V=M.count;for(let H=I,F=I+V;H<F;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=new ct,Ls=new Hs,ga=new Bn,td=new N,xa=new N,_a=new N,ya=new N,xc=new N,va=new N,nd=new N,Ma=new N,ht=class extends Ht{constructor(e=new Pt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xc.fromBufferAttribute(u,e),o?va.addScaledVector(xc,h):va.addScaledVector(xc.sub(t),h))}t.add(va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ga.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ga,td)===null||Ls.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,O=b;v<O;v+=3){let T=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);s=ba(this,p,e,n,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=ba(this,o,e,n,c,h,u,E,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,O=b;v<O;v+=3){let T=v,A=v+1,L=v+2;s=ba(this,p,e,n,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=g,b=g+1,v=g+2;s=ba(this,o,e,n,c,h,u,E,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function b0(i,e,t,n,s,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function ba(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,xa),i.getVertexPosition(l,_a),i.getVertexPosition(c,ya);let h=b0(i,e,t,n,xa,_a,ya,nd);if(h){let u=new N;as.getBarycoord(nd,xa,_a,ya,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,u,new Te)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,u,new Te)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};as.getNormal(xa,_a,ya,f.normal),h.face=f,h.barycoord=u}return h}var on=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function m(x,g,p,E,b,v,O,T,A,L,w){let M=v/A,I=O/L,V=v/2,H=O/2,F=T/2,W=A+1,K=L+1,fe=0,ie=0,Se=new N;for(let Pe=0;Pe<K;Pe++){let Ee=Pe*I-H;for(let Be=0;Be<W;Be++){let qe=Be*M-V;Se[x]=qe*E,Se[g]=Ee*b,Se[p]=F,c.push(Se.x,Se.y,Se.z),Se[x]=0,Se[g]=0,Se[p]=T>0?1:-1,h.push(Se.x,Se.y,Se.z),u.push(Be/A),u.push(1-Pe/L),fe+=1}}for(let Pe=0;Pe<L;Pe++)for(let Ee=0;Ee<A;Ee++){let Be=f+Ee+W*Pe,qe=f+Ee+W*(Pe+1),re=f+(Ee+1)+W*(Pe+1),z=f+(Ee+1)+W*Pe;l.push(Be,qe,z),l.push(qe,re,z),ie+=6}a.addGroup(d,ie,w),d+=ie,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function S0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var E0={clone:Ur,merge:vn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Cn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Za=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new N,id=new Te,sd=new Te,Zt=class extends Za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,pr=1,Mh=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(dr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(dr,pr,e,t);r.layers=this.layers,this.add(r);let o=new Zt(dr,pr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(dr,pr,e,t);a.layers=this.layers,this.add(a);let l=new Zt(dr,pr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ja=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Rr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bh=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ja(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new on(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:cs});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=un),new Mh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_c=new N,A0=new N,R0=new dt,ui=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R0.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Bn,Sa=new N,Do=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],E=s[13],b=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,g-d,v-p).normalize(),n[1].setComponents(l+r,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+E).normalize(),n[3].setComponents(l-o,f-h,g-m,v-E).normalize(),n[4].setComponents(l-a,f-u,g-x,v-b).normalize(),t===Hi)n[5].setComponents(l+a,f+u,g+x,v+b).normalize();else if(t===Xa)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qn=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*f-o;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-E,0),x.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let b=E+c*p,v=E+c*(p+1),O=E+1+c*(p+1),T=E+1+c*p;d.push(b,v,T),d.push(v,O,T)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,G0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,W0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Q0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,p_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,O_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,F_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ey=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ny=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ry=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:I0,alphahash_pars_fragment:P0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:U0,aomap_fragment:O0,aomap_pars_fragment:F0,batching_pars_vertex:z0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:H0,bsdfs:V0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:$0,color_fragment:K0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:j0,common:Q0,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:bx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:_x,lights_lambert_fragment:yx,lights_lambert_pars_fragment:vx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ex,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Ix,lights_fragment_end:Px,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ux,map_fragment:Ox,map_pars_fragment:Fx,map_particle_fragment:zx,map_particle_pars_fragment:Bx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:$x,normal_pars_fragment:Kx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:o_,dithering_fragment:a_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:__,specularmap_fragment:y_,specularmap_pars_fragment:v_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:E_,uv_pars_fragment:w_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:I_,backgroundCube_vert:P_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:O_,distanceRGBA_vert:F_,distanceRGBA_frag:z_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:$_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:ly},ke={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:vn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:vn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:vn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:vn([ke.points,ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:vn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:vn([ke.common,ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:vn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:vn([ke.sprite,ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:vn([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:vn([ke.lights,ke.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ea={r:0,b:0,g:0},Ns=new wi,cy=new ct;function hy(i,e,t,n,s,r,o){let a=new $e(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function x(E){let b=!1,v=m(E);v===null?p(a,l):v&&v.isColor&&(p(v,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,b){let v=m(b);v&&(v.isCubeTexture||v.mapping===Tl)?(h===void 0&&(h=new ht(new on(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ur(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(b.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(Ns)),h.material.toneMapped=_t.getTransfer(v.colorSpace)!==It,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ht(new Qn(2,2),new jn({name:"BackgroundMaterial",uniforms:Ur(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=_t.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,b){E.getRGB(Ea,vp(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:x,addToRenderList:g}}function uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,V,H,F){let W=!1,K=u(H,V,I);r!==K&&(r=K,c(r.object)),W=d(M,H,V,F),W&&m(M,H,V,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(M,I,V,H),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,V){let H=V.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let W=F[I.id];W===void 0&&(W={},F[I.id]=W);let K=W[H];return K===void 0&&(K=f(l()),W[H]=K),K}function f(M){let I=[],V=[],H=[];for(let F=0;F<t;F++)I[F]=0,V[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,I,V,H){let F=r.attributes,W=I.attributes,K=0,fe=V.getAttributes();for(let ie in fe)if(fe[ie].location>=0){let Pe=F[ie],Ee=W[ie];if(Ee===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),Pe===void 0||Pe.attribute!==Ee||Ee&&Pe.data!==Ee.data)return!0;K++}return r.attributesNum!==K||r.index!==H}function m(M,I,V,H){let F={},W=I.attributes,K=0,fe=V.getAttributes();for(let ie in fe)if(fe[ie].location>=0){let Pe=W[ie];Pe===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor));let Ee={};Ee.attribute=Pe,Pe&&Pe.data&&(Ee.data=Pe.data),F[ie]=Ee,K++}r.attributes=F,r.attributesNum=K,r.index=H}function x(){let M=r.newAttributes;for(let I=0,V=M.length;I<V;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let V=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;V[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),F[M]!==I&&(i.vertexAttribDivisor(M,I),F[M]=I)}function E(){let M=r.newAttributes,I=r.enabledAttributes;for(let V=0,H=I.length;V<H;V++)I[V]!==M[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function b(M,I,V,H,F,W,K){K===!0?i.vertexAttribIPointer(M,I,V,F,W):i.vertexAttribPointer(M,I,V,H,F,W)}function v(M,I,V,H){x();let F=H.attributes,W=V.getAttributes(),K=I.defaultAttributeValues;for(let fe in W){let ie=W[fe];if(ie.location>=0){let Se=F[fe];if(Se===void 0&&(fe==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),fe==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),Se!==void 0){let Pe=Se.normalized,Ee=Se.itemSize,Be=e.get(Se);if(Be===void 0)continue;let qe=Be.buffer,re=Be.type,z=Be.bytesPerElement,le=re===i.INT||re===i.UNSIGNED_INT||Se.gpuType===ru;if(Se.isInterleavedBufferAttribute){let he=Se.data,we=he.stride,ve=Se.offset;if(he.isInstancedInterleavedBuffer){for(let ge=0;ge<ie.locationSize;ge++)p(ie.location+ge,he.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<ie.locationSize;ge++)g(ie.location+ge);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ge=0;ge<ie.locationSize;ge++)b(ie.location+ge,Ee/ie.locationSize,re,Pe,we*z,(ve+Ee/ie.locationSize*ge)*z,le)}else{if(Se.isInstancedBufferAttribute){for(let he=0;he<ie.locationSize;he++)p(ie.location+he,Se.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let he=0;he<ie.locationSize;he++)g(ie.location+he);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let he=0;he<ie.locationSize;he++)b(ie.location+he,Ee/ie.locationSize,re,Pe,Ee*z,Ee/ie.locationSize*he*z,le)}}else if(K!==void 0){let Pe=K[fe];if(Pe!==void 0)switch(Pe.length){case 2:i.vertexAttrib2fv(ie.location,Pe);break;case 3:i.vertexAttrib3fv(ie.location,Pe);break;case 4:i.vertexAttrib4fv(ie.location,Pe);break;default:i.vertexAttrib1fv(ie.location,Pe)}}}}E()}function O(){L();for(let M in n){let I=n[M];for(let V in I){let H=I[V];for(let F in H)h(H[F].object),delete H[F];delete I[V]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let V in I){let H=I[V];for(let F in H)h(H[F].object),delete H[F];delete I[V]}delete n[M.id]}function A(M){for(let I in n){let V=n[I];if(V[M.id]===void 0)continue;let H=V[M.id];for(let F in H)h(H[F].object),delete H[F];delete V[M.id]}}function L(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function fy(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Wi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==di&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:O,maxSamples:T}}function py(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,b=E*4,v=p.clippingState||null;l.value=v,v=h(m,f,b,d);for(let O=0;O!==b;++O)v[O]=t[O];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function my(i){let e=new WeakMap;function t(o,a){return a===Gc?o.mapping=Rr:a===Wc&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Wc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Or=class extends Za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},br=4,rd=[.125,.215,.35,.446,.526,.582],zs=20,yc=new Or,od=new $e,vc=null,Mc=0,bc=0,Sc=!1,Os=(1+Math.sqrt(5))/2,mr=1/Os,ad=[new N(-Os,mr,0),new N(Os,mr,0),new N(-mr,0,Os),new N(mr,0,Os),new N(0,Os,-mr),new N(0,Os,mr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,Mc,bc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Wo,format:An,colorSpace:pn,depthBuffer:!1},s=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,yc)}_sceneToCubeUV(e,t,n,s){let a=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(od),h.toneMapping=hs,h.autoClear=!1;let d=new Vt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new ht(new on,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(od),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;wa(s,E*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rr||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(s-r-1)%ad.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):zs;g>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zs}`);let p=[],E=0;for(let A=0;A<zs;++A){let L=A/x,w=Math.exp(-L*L/2);p.push(w),A===0?E+=w:A<g&&(E+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let v=this._sizeLods[s],O=3*v*(s>b-br?s-b+br:0),T=4*(this._cubeSize-v);wa(t,O,T,3*v,2*v),l.setRenderTarget(t),l.render(u,yc)}};function gy(i){let e=[],t=[],n=[],s=i,r=i-br+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-br?l=rd[o-i+br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,L=T>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];E.set(w,x*m*T),b.set(f,g*m*T);let M=[T,T,T,T,T,T];v.set(M,p*m*T)}let O=new Pt;O.setAttribute("position",new kt(E,x)),O.setAttribute("uv",new kt(b,g)),O.setAttribute("faceIndex",new kt(v,p)),e.push(O),s>br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(i,e,t){let n=new Xi(i,e,t);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xy(i,e,t){let n=new Float32Array(zs),s=new N(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function cd(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function hd(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function du(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _y(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gc||l===Wc,h=l===Rr||l===Cr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ja(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ja(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vy(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let b=0,v=E.length;b<v;b+=3){let O=E[b+0],T=E[b+1],A=E[b+2];f.push(O,T,T,A,A,O)}}else if(m!==void 0){let E=m.array;x=m.version;for(let b=0,v=E.length/3-1;b<v;b+=3){let O=b+0,T=b+1,A=b+2;f.push(O,T,T,A,A,O)}}else return;let g=new(_p(f)?Ka:$a)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function My(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,O=1;v>e.maxTextureSize&&(O=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*O*4*u),A=new Ya(T,v,O,u);A.type=di,A.needsUpdate=!0;let L=b*4;for(let M=0;M<u;M++){let I=g[M],V=p[M],H=E[M],F=v*O*4*M;for(let W=0;W<I.count;W++){let K=W*L;d===!0&&(s.fromBufferAttribute(I,W),T[F+K+0]=s.x,T[F+K+1]=s.y,T[F+K+2]=s.z,T[F+K+3]=0),m===!0&&(s.fromBufferAttribute(V,W),T[F+K+4]=s.x,T[F+K+5]=s.y,T[F+K+6]=s.z,T[F+K+7]=0),x===!0&&(s.fromBufferAttribute(H,W),T[F+K+8]=s.x,T[F+K+9]=s.y,T[F+K+10]=s.z,T[F+K+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Te(v,O)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ey(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Qa=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h=Er){if(h!==Er&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=ks),n===void 0&&h===Pr&&(n=Ir),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bp=new rn,ud=new Qa(1,1),Sp=new Ya,Ep=new vh,wp=new Ja,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),jt(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),jt(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),jt(t,n)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=mp,r=ud):r=bp,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ep,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wp,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sp,s)}function Wy(i){switch(i){case 5126:return wy;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return Fy;case 36295:return zy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function qy(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function $y(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ky(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zy(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jy(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function ev(i,e){i.uniform3iv(this.addr,e)}function tv(i,e){i.uniform4iv(this.addr,e)}function nv(i,e){i.uniform1uiv(this.addr,e)}function iv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bp,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ep,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wp,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sp,r[o])}function hv(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return $y;case 35674:return Ky;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xd(t,c===void 0?new Sh(a,i,e):new Eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new wh(a),xd(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,dv=0;function pv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new dt;function mv(i){_t._getMatrix(yd,_t.workingColorSpace,i);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Rl:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+pv(i.getShaderSource(e),o)}else return s}function gv(i,e){let t=mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case Ag:t="Linear";break;case Rg:t="Reinhard";break;case Cg:t="Cineon";break;case iu:t="ACESFilmic";break;case Pg:t="AgX";break;case Lg:t="Neutral";break;case Ig:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new N;function _v(){_t.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function vv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bo(i){return i!==""}function Md(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(bv,Ev)}var Sv=new Map;function Ev(i,e){let t=mt[e];if(t===void 0){let n=Sv.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Th(t)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(wv,Tv)}function Tv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case np:e="ENVMAP_BLENDING_MULTIPLY";break;case wg:e="ENVMAP_BLENDING_MIX";break;case Tg:e="ENVMAP_BLENDING_ADD";break}return e}function Pv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Av(t),c=Rv(t),h=Cv(t),u=Iv(t),f=Pv(t),d=yv(t),m=vv(r),x=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(g=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?mt.tonemapping_pars_fragment:"",t.toneMapping!==hs?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=Th(o),o=Md(o,t),o=bd(o,t),a=Th(a),a=Md(a,t),a=bd(a,t),o=Sd(o),a=Sd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=E+g+o,v=E+p+a,O=_d(s,s.VERTEX_SHADER,b),T=_d(s,s.FRAGMENT_SHADER,v);s.attachShader(x,O),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(O).trim(),F=s.getShaderInfoLog(T).trim(),W=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,T);else{let fe=vd(s,O,"vertex"),ie=vd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+fe+`
`+ie)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||F==="")&&(K=!1);K&&(I.diagnostics={runnable:W,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(O),s.deleteShader(T),L=new Tr(s,x),w=Mv(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,fv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=T,this}var Dv=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Nv(i,e,t,n,s,r,o){let a=new Lo,l=new Ah,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,I,V,H){let F=V.fog,W=H.geometry,K=w.isMeshStandardMaterial?V.environment:null,fe=(w.isMeshStandardMaterial?t:e).get(w.envMap||K),ie=fe&&fe.mapping===Tl?fe.image.height:null,Se=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,Be=0;W.morphAttributes.position!==void 0&&(Be=1),W.morphAttributes.normal!==void 0&&(Be=2),W.morphAttributes.color!==void 0&&(Be=3);let qe,re,z,le;if(Se){let gt=Mi[Se];qe=gt.vertexShader,re=gt.fragmentShader}else qe=w.vertexShader,re=w.fragmentShader,l.update(w),z=l.getVertexShaderID(w),le=l.getFragmentShaderID(w);let he=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ve=H.isInstancedMesh===!0,ge=H.isBatchedMesh===!0,Ve=!!w.map,Z=!!w.matcap,me=!!fe,D=!!w.aoMap,be=!!w.lightMap,pe=!!w.bumpMap,ee=!!w.normalMap,X=!!w.displacementMap,ne=!!w.emissiveMap,se=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,k=w.clearcoat>0,te=w.dispersion>0,q=w.iridescence>0,Y=w.sheen>0,xe=w.transmission>0,ue=S&&!!w.anisotropyMap,Ce=k&&!!w.clearcoatMap,Oe=k&&!!w.clearcoatNormalMap,_e=k&&!!w.clearcoatRoughnessMap,Ne=q&&!!w.iridescenceMap,Xe=q&&!!w.iridescenceThicknessMap,Fe=Y&&!!w.sheenColorMap,Ae=Y&&!!w.sheenRoughnessMap,rt=!!w.specularMap,tt=!!w.specularColorMap,Qe=!!w.specularIntensityMap,G=xe&&!!w.transmissionMap,Le=xe&&!!w.thicknessMap,ce=!!w.gradientMap,ye=!!w.alphaMap,ze=w.alphaTest>0,Ue=!!w.alphaHash,nt=!!w.extensions,ut=hs;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Lt={shaderID:Se,shaderType:w.type,shaderName:w.name,vertexShader:qe,fragmentShader:re,defines:w.defines,customVertexShaderID:z,customFragmentShaderID:le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ge,batchingColor:ge&&H._colorsTexture!==null,instancing:ve,instancingColor:ve&&H.instanceColor!==null,instancingMorph:ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:pn,alphaToCoverage:!!w.alphaToCoverage,map:Ve,matcap:Z,envMap:me,envMapMode:me&&fe.mapping,envMapCubeUVHeight:ie,aoMap:D,lightMap:be,bumpMap:pe,normalMap:ee,displacementMap:f&&X,emissiveMap:ne,normalMapObjectSpace:ee&&w.normalMapType===Fg,normalMapTangentSpace:ee&&w.normalMapType===pp,metalnessMap:se,roughnessMap:C,anisotropy:S,anisotropyMap:ue,clearcoat:k,clearcoatMap:Ce,clearcoatNormalMap:Oe,clearcoatRoughnessMap:_e,dispersion:te,iridescence:q,iridescenceMap:Ne,iridescenceThicknessMap:Xe,sheen:Y,sheenColorMap:Fe,sheenRoughnessMap:Ae,specularMap:rt,specularColorMap:tt,specularIntensityMap:Qe,transmission:xe,transmissionMap:G,thicknessMap:Le,gradientMap:ce,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:ye,alphaTest:ze,alphaHash:Ue,combine:w.combine,mapUv:Ve&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:be&&x(w.lightMap.channel),bumpMapUv:pe&&x(w.bumpMap.channel),normalMapUv:ee&&x(w.normalMap.channel),displacementMapUv:X&&x(w.displacementMap.channel),emissiveMapUv:ne&&x(w.emissiveMap.channel),metalnessMapUv:se&&x(w.metalnessMap.channel),roughnessMapUv:C&&x(w.roughnessMap.channel),anisotropyMapUv:ue&&x(w.anisotropyMap.channel),clearcoatMapUv:Ce&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(w.sheenRoughnessMap.channel),specularMapUv:rt&&x(w.specularMap.channel),specularColorMapUv:tt&&x(w.specularColorMap.channel),specularIntensityMapUv:Qe&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:Le&&x(w.thicknessMap.channel),alphaMapUv:ye&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ee||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(Ve||ye),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ve&&w.map.isVideoTexture===!0&&_t.getTransfer(w.map.colorSpace)===It,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&_t.getTransfer(w.emissiveMap.colorSpace)===It,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===sn,flipSided:w.side===Rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&w.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(E(M,w),b(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],I;if(M){let V=Mi[M];I=E0.clone(V.uniforms)}else I=w.uniforms;return I}function O(w,M){let I;for(let V=0,H=h.length;V<H;V++){let F=h[V];if(F.cacheKey===M){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Lv(i,M,w,r),h.push(I)),I}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Ov),n.length>1&&n.sort(f||wd),s.length>1&&s.sort(f||wd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Fv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Td,i.set(n,[o])):s>=r.length?(o=new Td,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new zv,t=Bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ct,o=new ct;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,E=0,b=0,v=0,O=0,T=0,A=0;c.sort(Hv);for(let w=0,M=c.length;w<M;w++){let I=c[w],V=I.color,H=I.intensity,F=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*H,u+=V.g*H,f+=V.b*H;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],H);A++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let fe=I.shadow,ie=t.get(I);ie.shadowIntensity=fe.intensity,ie.shadowBias=fe.bias,ie.shadowNormalBias=fe.normalBias,ie.shadowRadius=fe.radius,ie.shadowMapSize=fe.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=K,d++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(V).multiplyScalar(H),K.distance=F,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[x]=K;let fe=I.shadow;if(I.map&&(n.spotLightMap[O]=I.map,O++,fe.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=fe.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=fe.intensity,ie.shadowBias=fe.bias,ie.shadowNormalBias=fe.normalBias,ie.shadowRadius=fe.radius,ie.shadowMapSize=fe.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=W,v++}x++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(V).multiplyScalar(H),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=K,g++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let fe=I.shadow,ie=t.get(I);ie.shadowIntensity=fe.intensity,ie.shadowBias=fe.bias,ie.shadowNormalBias=fe.normalBias,ie.shadowRadius=fe.radius,ie.shadowMapSize=fe.mapSize,ie.shadowCameraNear=fe.camera.near,ie.shadowCameraFar=fe.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(H),K.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=K,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==O||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+O-T,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=d,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=O,L.numLightProbes=A,n.version=kv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Ad(i){let e=new Vv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ad(i),e.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ch=class extends Cn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ih=class extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qv(i,e,t){let n=new Do,s=new Te,r=new Te,o=new wt,a=new Ch({depthPacking:Og}),l=new Ih,c={},h=t.maxTextureSize,u={[Ei]:Rn,[Rn]:Ei,[sn]:sn},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let p=this.type;this.render=function(T,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(cs),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=p!==hi&&this.type===hi,F=p===hi&&this.type!==hi;for(let W=0,K=T.length;W<K;W++){let fe=T[W],ie=fe.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let Se=ie.getFrameExtents();if(s.multiply(Se),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Se.x),s.x=r.x*Se.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Se.y),s.y=r.y*Se.y,ie.mapSize.y=r.y)),ie.map===null||H===!0||F===!0){let Ee=this.type!==hi?{minFilter:fn,magFilter:fn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Xi(s.x,s.y,Ee),ie.map.texture.name=fe.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let Pe=ie.getViewportCount();for(let Ee=0;Ee<Pe;Ee++){let Be=ie.getViewport(Ee);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),V.viewport(o),ie.updateMatrices(fe,Ee),n=ie.getFrustum(),v(A,L,ie.camera,fe,this.type)}ie.isPointLightShadow!==!0&&this.type===hi&&E(ie,L),ie.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,I)};function E(T,A){let L=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,d,x,null)}function b(T,A,L,w){let M=null,I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=M.uuid,H=A.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let W=F[H];W===void 0&&(W=M.clone(),F[H]=W,A.addEventListener("dispose",O)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,w===hi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=i.properties.get(M);V.light=L}return M}function v(T,A,L,w,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===hi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let H=e.update(T),F=T.material;if(Array.isArray(F)){let W=H.groups;for(let K=0,fe=W.length;K<fe;K++){let ie=W[K],Se=F[ie.materialIndex];if(Se&&Se.visible){let Pe=b(T,Se,w,M);T.onBeforeShadow(i,T,A,L,H,Pe,ie),i.renderBufferDirect(L,null,H,Pe,T,ie),T.onAfterShadow(i,T,A,L,H,Pe,ie)}}}else if(F.visible){let W=b(T,F,w,M);T.onBeforeShadow(i,T,A,L,H,W,null),i.renderBufferDirect(L,null,H,W,T,null),T.onAfterShadow(i,T,A,L,H,W,null)}}let V=T.children;for(let H=0,F=V.length;H<F;H++)v(V[H],A,L,w,M)}function O(T){T.target.removeEventListener("dispose",O);for(let L in c){let w=c[L],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Yv={[Oc]:Fc,[zc]:Hc,[Bc]:Vc,[Ar]:kc,[Fc]:Oc,[Hc]:zc,[Vc]:Bc,[kc]:Ar};function $v(i,e){function t(){let G=!1,Le=new wt,ce=null,ye=new wt(0,0,0,0);return{setMask:function(ze){ce!==ze&&!G&&(i.colorMask(ze,ze,ze,ze),ce=ze)},setLocked:function(ze){G=ze},setClear:function(ze,Ue,nt,ut,Lt){Lt===!0&&(ze*=ut,Ue*=ut,nt*=ut),Le.set(ze,Ue,nt,ut),ye.equals(Le)===!1&&(i.clearColor(ze,Ue,nt,ut),ye.copy(Le))},reset:function(){G=!1,ce=null,ye.set(-1,0,0,0)}}}function n(){let G=!1,Le=!1,ce=null,ye=null,ze=null;return{setReversed:function(Ue){if(Le!==Ue){let nt=e.get("EXT_clip_control");Le?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let ut=ze;ze=null,this.setClear(ut)}Le=Ue},getReversed:function(){return Le},setTest:function(Ue){Ue?he(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!G&&(i.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(Le&&(Ue=Yv[Ue]),ye!==Ue){switch(Ue){case Oc:i.depthFunc(i.NEVER);break;case Fc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){ze!==Ue&&(Le&&(Ue=1-Ue),i.clearDepth(Ue),ze=Ue)},reset:function(){G=!1,ce=null,ye=null,ze=null,Le=!1}}}function s(){let G=!1,Le=null,ce=null,ye=null,ze=null,Ue=null,nt=null,ut=null,Lt=null;return{setTest:function(gt){G||(gt?he(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(gt){Le!==gt&&!G&&(i.stencilMask(gt),Le=gt)},setFunc:function(gt,en,Tn){(ce!==gt||ye!==en||ze!==Tn)&&(i.stencilFunc(gt,en,Tn),ce=gt,ye=en,ze=Tn)},setOp:function(gt,en,Tn){(Ue!==gt||nt!==en||ut!==Tn)&&(i.stencilOp(gt,en,Tn),Ue=gt,nt=en,ut=Tn)},setLocked:function(gt){G=gt},setClear:function(gt){Lt!==gt&&(i.clearStencil(gt),Lt=gt)},reset:function(){G=!1,Le=null,ce=null,ye=null,ze=null,Ue=null,nt=null,ut=null,Lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,b=null,v=null,O=null,T=null,A=new $e(0,0,0),L=0,w=!1,M=null,I=null,V=null,H=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,fe=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),K=fe>=1):ie.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),K=fe>=2);let Se=null,Pe={},Ee=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),qe=new wt().fromArray(Ee),re=new wt().fromArray(Be);function z(G,Le,ce,ye){let ze=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(G,Ue),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ce;nt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Le+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Ue}let le={};le[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Ar),pe(!1),ee(Cf),he(i.CULL_FACE),D(cs);function he(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function we(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ve(G,Le){return u[G]!==Le?(i.bindFramebuffer(G,Le),u[G]=Le,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Le),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function ge(G,Le){let ce=d,ye=!1;if(G){ce=f.get(Le),ce===void 0&&(ce=[],f.set(Le,ce));let ze=G.textures;if(ce.length!==ze.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,nt=ze.length;Ue<nt;Ue++)ce[Ue]=i.COLOR_ATTACHMENT0+Ue;ce.length=ze.length,ye=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ce)}function Ve(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let Z={[Fs]:i.FUNC_ADD,[lg]:i.FUNC_SUBTRACT,[cg]:i.FUNC_REVERSE_SUBTRACT};Z[hg]=i.MIN,Z[ug]=i.MAX;let me={[fg]:i.ZERO,[dg]:i.ONE,[pg]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[vg]:i.SRC_ALPHA_SATURATE,[_g]:i.DST_COLOR,[gg]:i.DST_ALPHA,[mg]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[yg]:i.ONE_MINUS_DST_COLOR,[xg]:i.ONE_MINUS_DST_ALPHA,[Mg]:i.CONSTANT_COLOR,[bg]:i.ONE_MINUS_CONSTANT_COLOR,[Sg]:i.CONSTANT_ALPHA,[Eg]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,Le,ce,ye,ze,Ue,nt,ut,Lt,gt){if(G===cs){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),G!==ag){if(G!==g||gt!==w){if((p!==Fs||v!==Fs)&&(i.blendEquation(i.FUNC_ADD),p=Fs,v=Fs),gt)switch(G){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFunc(i.ONE,i.ONE);break;case If:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case If:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,b=null,O=null,T=null,A.set(0,0,0),L=0,g=G,w=gt}return}ze=ze||Le,Ue=Ue||ce,nt=nt||ye,(Le!==p||ze!==v)&&(i.blendEquationSeparate(Z[Le],Z[ze]),p=Le,v=ze),(ce!==E||ye!==b||Ue!==O||nt!==T)&&(i.blendFuncSeparate(me[ce],me[ye],me[Ue],me[nt]),E=ce,b=ye,O=Ue,T=nt),(ut.equals(A)===!1||Lt!==L)&&(i.blendColor(ut.r,ut.g,ut.b,Lt),A.copy(ut),L=Lt),g=G,w=!1}function be(G,Le){G.side===sn?we(i.CULL_FACE):he(i.CULL_FACE);let ce=G.side===Rn;Le&&(ce=!ce),pe(ce),G.blending===Si&&G.transparent===!1?D(cs):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ye=G.stencilWrite;a.setTest(ye),ye&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ne(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function ee(G){G!==rg?(he(i.CULL_FACE),G!==I&&(G===Cf?i.cullFace(i.BACK):G===og?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),I=G}function X(G){G!==V&&(K&&i.lineWidth(G),V=G)}function ne(G,Le,ce){G?(he(i.POLYGON_OFFSET_FILL),(H!==Le||F!==ce)&&(i.polygonOffset(Le,ce),H=Le,F=ce)):we(i.POLYGON_OFFSET_FILL)}function se(G){G?he(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+W-1),Se!==G&&(i.activeTexture(G),Se=G)}function S(G,Le,ce){ce===void 0&&(Se===null?ce=i.TEXTURE0+W-1:ce=Se);let ye=Pe[ce];ye===void 0&&(ye={type:void 0,texture:void 0},Pe[ce]=ye),(ye.type!==G||ye.texture!==Le)&&(Se!==ce&&(i.activeTexture(ce),Se=ce),i.bindTexture(G,Le||le[G]),ye.type=G,ye.texture=Le)}function k(){let G=Pe[Se];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(G){qe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),qe.copy(G))}function Ae(G){re.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),re.copy(G))}function rt(G,Le){let ce=c.get(Le);ce===void 0&&(ce=new WeakMap,c.set(Le,ce));let ye=ce.get(G);ye===void 0&&(ye=i.getUniformBlockIndex(Le,G.name),ce.set(G,ye))}function tt(G,Le){let ye=c.get(Le).get(G);l.get(Le)!==ye&&(i.uniformBlockBinding(Le,ye,G.__bindingPointIndex),l.set(Le,ye))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Se=null,Pe={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,b=null,v=null,O=null,T=null,A=new $e(0,0,0),L=0,w=!1,M=null,I=null,V=null,H=null,F=null,qe.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:we,bindFramebuffer:ve,drawBuffers:ge,useProgram:Ve,setBlending:D,setMaterial:be,setFlipSided:pe,setCullFace:ee,setLineWidth:X,setPolygonOffset:ne,setScissorTest:se,activeTexture:C,bindTexture:S,unbindTexture:k,compressedTexImage2D:te,compressedTexImage3D:q,texImage2D:Ne,texImage3D:Xe,updateUBOMapping:rt,uniformBlockBinding:tt,texStorage2D:Oe,texStorage3D:_e,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ce,scissor:Fe,viewport:Ae,reset:Qe}}function Rd(i,e,t,n){let s=Kv(n);switch(t){case ap:return i*e;case cp:return i*e;case hp:return i*e*2;case lu:return i*e/s.components*s.byteLength;case cu:return i*e/s.components*s.byteLength;case up:return i*e*2/s.components*s.byteLength;case hu:return i*e*2/s.components*s.byteLength;case lp:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case uu:return i*e*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case $c:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case fh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fp:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kv(i){switch(i){case Wi:case sp:return{byteLength:1,components:1};case Io:case rp:case Wo:return{byteLength:2,components:1};case ou:case au:return{byteLength:2,components:4};case ks:case ru:case di:return{byteLength:4,components:1};case op:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return d?new OffscreenCanvas(C,S):Po("canvas")}function x(C,S,k){let te=1,q=se(C);if((q.width>k||q.height>k)&&(te=k/Math.max(q.width,q.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(te*q.width),xe=Math.floor(te*q.height);u===void 0&&(u=m(Y,xe));let ue=S?m(Y,xe):u;return ue.width=Y,ue.height=xe,ue.getContext("2d").drawImage(C,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Y+"x"+xe+")."),ue}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,S,k,te,q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),S===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),S===i.RGBA){let xe=q?Rl:_t.getTransfer(te);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=xe===It?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(C,S){let k;return C?S===null||S===ks||S===Ir?k=i.DEPTH24_STENCIL8:S===di?k=i.DEPTH32F_STENCIL8:S===Io&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ks||S===Ir?k=i.DEPTH_COMPONENT24:S===di?k=i.DEPTH_COMPONENT32F:S===Io&&(k=i.DEPTH_COMPONENT16),k}function O(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),M(S)}function L(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,te=f.get(k);if(te){let q=te[S.__cacheKey];q.usedTimes--,q.usedTimes===0&&w(C),Object.keys(te).length===0&&f.delete(k)}n.remove(C)}function w(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let k=C.source,te=f.get(k);delete te[S.__cacheKey],o.memory.textures--}function M(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let q=0;q<S.__webglFramebuffer[te].length;q++)i.deleteFramebuffer(S.__webglFramebuffer[te][q]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=C.textures;for(let te=0,q=k.length;te<q;te++){let Y=n.get(k[te]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[te])}n.remove(C)}let I=0;function V(){I=0}function H(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function F(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function W(C,S){let k=n.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(k,C,S);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function K(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){re(k,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function fe(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){re(k,C,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function ie(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){z(k,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let Se={[dn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},Pe={[fn]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ee={[zg]:i.NEVER,[Wg]:i.ALWAYS,[Bg]:i.LESS,[mp]:i.LEQUAL,[kg]:i.EQUAL,[Gg]:i.GEQUAL,[Hg]:i.GREATER,[Vg]:i.NOTEQUAL};function Be(C,S){if(S.type===di&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===So||S.magFilter===Mr||S.magFilter===bi||S.minFilter===un||S.minFilter===So||S.minFilter===Mr||S.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Se[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Se[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Se[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Pe[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Pe[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Mr&&S.minFilter!==bi||S.type===di&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qe(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let te=S.source,q=f.get(te);q===void 0&&(q={},f.set(te,q));let Y=F(S);if(Y!==C.__cacheKey){q[Y]===void 0&&(q[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),q[Y].usedTimes++;let xe=q[C.__cacheKey];xe!==void 0&&(q[C.__cacheKey].usedTimes--,xe.usedTimes===0&&w(S)),C.__cacheKey=Y,C.__webglTexture=q[Y].texture}return k}function re(C,S,k){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let q=qe(C,S),Y=S.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+k);let xe=n.get(Y);if(Y.version!==xe.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let ue=_t.getPrimaries(_t.workingColorSpace),Ce=S.colorSpace===os?null:_t.getPrimaries(S.colorSpace),Oe=S.colorSpace===os||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let _e=x(S.image,!1,s.maxTextureSize);_e=ne(S,_e);let Ne=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),Fe=b(S.internalFormat,Ne,Xe,S.colorSpace,S.isVideoTexture);Be(te,S);let Ae,rt=S.mipmaps,tt=S.isVideoTexture!==!0,Qe=xe.__version===void 0||q===!0,G=Y.dataReady,Le=O(S,_e);if(S.isDepthTexture)Fe=v(S.format===Pr,S.type),Qe&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Fe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Fe,_e.width,_e.height,0,Ne,Xe,null));else if(S.isDataTexture)if(rt.length>0){tt&&Qe&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,rt[0].width,rt[0].height);for(let ce=0,ye=rt.length;ce<ye;ce++)Ae=rt[ce],tt?G&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Ne,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,ce,Fe,Ae.width,Ae.height,0,Ne,Xe,Ae.data);S.generateMipmaps=!1}else tt?(Qe&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,_e.width,_e.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,Ne,Xe,_e.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,_e.width,_e.height,0,Ne,Xe,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Fe,rt[0].width,rt[0].height,_e.depth);for(let ce=0,ye=rt.length;ce<ye;ce++)if(Ae=rt[ce],S.format!==An)if(Ne!==null)if(tt){if(G)if(S.layerUpdates.size>0){let ze=Rd(Ae.width,Ae.height,S.format,S.type);for(let Ue of S.layerUpdates){let nt=Ae.data.subarray(Ue*ze/Ae.data.BYTES_PER_ELEMENT,(Ue+1)*ze/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ue,Ae.width,Ae.height,1,Ne,nt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Ae.width,Ae.height,_e.depth,Ne,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Fe,Ae.width,Ae.height,_e.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Ae.width,Ae.height,_e.depth,Ne,Xe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Fe,Ae.width,Ae.height,_e.depth,0,Ne,Xe,Ae.data)}else{tt&&Qe&&t.texStorage2D(i.TEXTURE_2D,Le,Fe,rt[0].width,rt[0].height);for(let ce=0,ye=rt.length;ce<ye;ce++)Ae=rt[ce],S.format!==An?Ne!==null?tt?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Ne,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Fe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?G&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Ne,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,ce,Fe,Ae.width,Ae.height,0,Ne,Xe,Ae.data)}else if(S.isDataArrayTexture)if(tt){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Fe,_e.width,_e.height,_e.depth),G)if(S.layerUpdates.size>0){let ce=Rd(_e.width,_e.height,S.format,S.type);for(let ye of S.layerUpdates){let ze=_e.data.subarray(ye*ce/_e.data.BYTES_PER_ELEMENT,(ye+1)*ce/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,_e.width,_e.height,1,Ne,Xe,ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ne,Xe,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,_e.width,_e.height,_e.depth,0,Ne,Xe,_e.data);else if(S.isData3DTexture)tt?(Qe&&t.texStorage3D(i.TEXTURE_3D,Le,Fe,_e.width,_e.height,_e.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ne,Xe,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,_e.width,_e.height,_e.depth,0,Ne,Xe,_e.data);else if(S.isFramebufferTexture){if(Qe)if(tt)t.texStorage2D(i.TEXTURE_2D,Le,Fe,_e.width,_e.height);else{let ce=_e.width,ye=_e.height;for(let ze=0;ze<Le;ze++)t.texImage2D(i.TEXTURE_2D,ze,Fe,ce,ye,0,Ne,Xe,null),ce>>=1,ye>>=1}}else if(rt.length>0){if(tt&&Qe){let ce=se(rt[0]);t.texStorage2D(i.TEXTURE_2D,Le,Fe,ce.width,ce.height)}for(let ce=0,ye=rt.length;ce<ye;ce++)Ae=rt[ce],tt?G&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ne,Xe,Ae):t.texImage2D(i.TEXTURE_2D,ce,Fe,Ne,Xe,Ae);S.generateMipmaps=!1}else if(tt){if(Qe){let ce=se(_e);t.texStorage2D(i.TEXTURE_2D,Le,Fe,ce.width,ce.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Xe,_e)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ne,Xe,_e);g(S)&&p(te),xe.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function z(C,S,k){if(S.image.length!==6)return;let te=qe(C,S),q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let Y=n.get(q);if(q.version!==Y.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let xe=_t.getPrimaries(_t.workingColorSpace),ue=S.colorSpace===os?null:_t.getPrimaries(S.colorSpace),Ce=S.colorSpace===os||xe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,Ne=[];for(let ye=0;ye<6;ye++)!Oe&&!_e?Ne[ye]=x(S.image[ye],!0,s.maxCubemapSize):Ne[ye]=_e?S.image[ye].image:S.image[ye],Ne[ye]=ne(S,Ne[ye]);let Xe=Ne[0],Fe=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type),rt=b(S.internalFormat,Fe,Ae,S.colorSpace),tt=S.isVideoTexture!==!0,Qe=Y.__version===void 0||te===!0,G=q.dataReady,Le=O(S,Xe);Be(i.TEXTURE_CUBE_MAP,S);let ce;if(Oe){tt&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,Xe.width,Xe.height);for(let ye=0;ye<6;ye++){ce=Ne[ye].mipmaps;for(let ze=0;ze<ce.length;ze++){let Ue=ce[ze];S.format!==An?Fe!==null?tt?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze,0,0,Ue.width,Ue.height,Fe,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze,rt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze,0,0,Ue.width,Ue.height,Fe,Ae,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze,rt,Ue.width,Ue.height,0,Fe,Ae,Ue.data)}}}else{if(ce=S.mipmaps,tt&&Qe){ce.length>0&&Le++;let ye=se(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(_e){tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ne[ye].width,Ne[ye].height,Fe,Ae,Ne[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,rt,Ne[ye].width,Ne[ye].height,0,Fe,Ae,Ne[ye].data);for(let ze=0;ze<ce.length;ze++){let nt=ce[ze].image[ye].image;tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze+1,0,0,nt.width,nt.height,Fe,Ae,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze+1,rt,nt.width,nt.height,0,Fe,Ae,nt.data)}}else{tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Fe,Ae,Ne[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,rt,Fe,Ae,Ne[ye]);for(let ze=0;ze<ce.length;ze++){let Ue=ce[ze];tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze+1,0,0,Fe,Ae,Ue.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze+1,rt,Fe,Ae,Ue.image[ye])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,k,te,q,Y){let xe=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),Ce=b(k.internalFormat,xe,ue,k.colorSpace),Oe=n.get(S),_e=n.get(k);if(_e.__renderTarget=S,!Oe.__hasExternalTextures){let Ne=Math.max(1,S.width>>Y),Xe=Math.max(1,S.height>>Y);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,Y,Ce,Ne,Xe,S.depth,0,xe,ue,null):t.texImage2D(q,Y,Ce,Ne,Xe,0,xe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,q,_e.__webglTexture,0,pe(S)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,q,_e.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let te=S.depthTexture,q=te&&te.isDepthTexture?te.type:null,Y=v(S.stencilBuffer,q),xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=pe(S);ee(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Y,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,C)}else{let te=S.textures;for(let q=0;q<te.length;q++){let Y=te[q],xe=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Ce=b(Y.internalFormat,xe,ue,Y.colorSpace),Oe=pe(S);k&&ee(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ce,S.width,S.height):ee(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(S.depthTexture);te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let q=te.__webglTexture,Y=pe(S);if(S.depthTexture.format===Er)ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(S.depthTexture.format===Pr)ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function ve(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",q)};te.addEventListener("dispose",q),S.__depthDisposeCallback=q}S.__boundDepthTexture=te}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");we(S.__webglFramebuffer,C)}else if(k){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),he(S.__webglDepthbuffer[te],C,!1);else{let q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),he(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,S,k){let te=n.get(C);S!==void 0&&le(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ve(C)}function Ve(C){let S=C.texture,k=n.get(C),te=n.get(S);C.addEventListener("dispose",A);let q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,xe=q.length>1;if(xe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)k.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ue=0,Ce=q.length;ue<Ce;ue++){let Oe=n.get(q[ue]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ee(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<q.length;ue++){let Ce=q[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let Oe=r.convert(Ce.format,Ce.colorSpace),_e=r.convert(Ce.type),Ne=b(Ce.internalFormat,Oe,_e,Ce.colorSpace,C.isXRRenderTarget===!0),Xe=pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),he(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Be(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)le(k.__webglFramebuffer[ue][Ce],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else le(k.__webglFramebuffer[ue],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ue=0,Ce=q.length;ue<Ce;ue++){let Oe=q[ue],_e=n.get(Oe);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),Be(i.TEXTURE_2D,Oe),le(k.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),g(Oe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),Be(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)le(k.__webglFramebuffer[Ce],C,S,i.COLOR_ATTACHMENT0,ue,Ce);else le(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ue,0);g(S)&&p(ue),t.unbindTexture()}C.depthBuffer&&ve(C)}function Z(C){let S=C.textures;for(let k=0,te=S.length;k<te;k++){let q=S[k];if(g(q)){let Y=E(C),xe=n.get(q).__webglTexture;t.bindTexture(Y,xe),p(Y),t.unbindTexture()}}}let me=[],D=[];function be(C){if(C.samples>0){if(ee(C)===!1){let S=C.textures,k=C.width,te=C.height,q=i.COLOR_BUFFER_BIT,Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(C),ue=S.length>1;if(ue)for(let Ce=0;Ce<S.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ce=0;Ce<S.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ce]);let Oe=n.get(S[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,q,i.NEAREST),l===!0&&(me.length=0,D.length=0,me.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(me.push(Y),D.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<S.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ce]);let Oe=n.get(S[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function ee(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function X(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ne(C,S){let k=C.colorSpace,te=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==pn&&k!==os&&(_t.getTransfer(k)===It?(te!==An||q!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=fe,this.setTextureCube=ie,this.rebindTextures=ge,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ee}function Jv(i,e){function t(n,s=os){let r,o=_t.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===ou)return i.UNSIGNED_SHORT_4_4_4_4;if(n===au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===op)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sp)return i.BYTE;if(n===rp)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===ru)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Wo)return i.HALF_FLOAT;if(n===ap)return i.ALPHA;if(n===lp)return i.RGB;if(n===An)return i.RGBA;if(n===cp)return i.LUMINANCE;if(n===hp)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===cu)return i.RED_INTEGER;if(n===up)return i.RG;if(n===hu)return i.RG_INTEGER;if(n===uu)return i.RGBA_INTEGER;if(n===ka||n===Ha||n===Va||n===Ga)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Zc)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ah)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===fh||n===dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fp||n===ph||n===mh||n===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ph=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},jv={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:Qv,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new Lh,g=t.getContextAttributes(),p=null,E=null,b=[],v=[],O=new Te,T=null,A=new Zt;A.viewport=new wt;let L=new Zt;L.viewport=new wt;let w=[A,L],M=new Ph,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let z=b[re];return z===void 0&&(z=new To,b[re]=z),z.getTargetRaySpace()},this.getControllerGrip=function(re){let z=b[re];return z===void 0&&(z=new To,b[re]=z),z.getGripSpace()},this.getHand=function(re){let z=b[re];return z===void 0&&(z=new To,b[re]=z),z.getHandSpace()};function H(re){let z=v.indexOf(re.inputSource);if(z===-1)return;let le=b[z];le!==void 0&&(le.update(re.inputSource,re.frame,c||o),le.dispatchEvent({type:re.type,data:re.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let re=0;re<b.length;re++){let z=v[re];z!==null&&(v[re]=null,b[re].disconnect(z))}I=null,V=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Xi(d.framebufferWidth,d.framebufferHeight,{format:An,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let z=null,le=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=g.stencil?Pr:Er,le=g.stencil?Ir:ks);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Xi(f.textureWidth,f.textureHeight,{format:An,type:Wi,depthTexture:new Qa(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(re){for(let z=0;z<re.removed.length;z++){let le=re.removed[z],he=v.indexOf(le);he>=0&&(v[he]=null,b[he].disconnect(le))}for(let z=0;z<re.added.length;z++){let le=re.added[z],he=v.indexOf(le);if(he===-1){for(let ve=0;ve<b.length;ve++)if(ve>=v.length){v.push(le),he=ve;break}else if(v[ve]===null){v[ve]=le,he=ve;break}if(he===-1)break}let we=b[he];we&&we.connect(le)}}let K=new N,fe=new N;function ie(re,z,le){K.setFromMatrixPosition(z.matrixWorld),fe.setFromMatrixPosition(le.matrixWorld);let he=K.distanceTo(fe),we=z.projectionMatrix.elements,ve=le.projectionMatrix.elements,ge=we[14]/(we[10]-1),Ve=we[14]/(we[10]+1),Z=(we[9]+1)/we[5],me=(we[9]-1)/we[5],D=(we[8]-1)/we[0],be=(ve[8]+1)/ve[0],pe=ge*D,ee=ge*be,X=he/(-D+be),ne=X*-D;if(z.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ne),re.translateZ(X),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),we[10]===-1)re.projectionMatrix.copy(z.projectionMatrix),re.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let se=ge+X,C=Ve+X,S=pe-ne,k=ee+(he-ne),te=Z*Ve/C*se,q=me*Ve/C*se;re.projectionMatrix.makePerspective(S,k,te,q,se,C),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Se(re,z){z===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(z.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let z=re.near,le=re.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(le=x.depthFar)),M.near=L.near=A.near=z,M.far=L.far=A.far=le,(I!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,V=M.far),A.layers.mask=re.layers.mask|2,L.layers.mask=re.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;let he=re.parent,we=M.cameras;Se(M,he);for(let ve=0;ve<we.length;ve++)Se(we[ve],he);we.length===2?ie(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),Pe(re,M,he)};function Pe(re,z,le){le===null?re.matrix.copy(z.matrixWorld):(re.matrix.copy(le.matrixWorld),re.matrix.invert(),re.matrix.multiply(z.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(z.projectionMatrix),re.projectionMatrixInverse.copy(z.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Nr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(re){l=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ee=null;function Be(re,z){if(h=z.getViewerPose(c||o),m=z,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let he=!1;le.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let ve=0;ve<le.length;ve++){let ge=le[ve],Ve=null;if(d!==null)Ve=d.getViewport(ge);else{let me=u.getViewSubImage(f,ge);Ve=me.viewport,ve===0&&(e.setRenderTargetTextures(E,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(E))}let Z=w[ve];Z===void 0&&(Z=new Zt,Z.layers.enable(ve),Z.viewport=new wt,w[ve]=Z),Z.matrix.fromArray(ge.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ge.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ve===0&&(M.matrix.copy(Z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(Z)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let ve=u.getDepthInformation(le[0]);ve&&ve.isValid&&ve.texture&&x.init(e,ve,s.renderState)}}for(let le=0;le<b.length;le++){let he=v[le],we=b[le];he!==null&&we!==void 0&&we.update(he,z,c||o)}Ee&&Ee(re,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let qe=new Mp;qe.setAnimationLoop(Be),this.setAnimationLoop=function(re){Ee=re},this.dispose=function(){}}},Us=new wi,tM=new ct;function nM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),b=E.envMap,v=E.envMapRotation;b&&(g.envMap.value=b,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(Us)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){let v=b.program;n.uniformBlockBinding(E,v)}function c(E,b){let v=s[E.id];v===void 0&&(m(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));let O=b.program;n.updateUBOMapping(E,O);let T=e.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let b=u();E.__bindingPointIndex=b;let v=i.createBuffer(),O=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let b=s[E.id],v=E.uniforms,O=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=v.length;T<A;T++){let L=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,M=L.length;w<M;w++){let I=L[w];if(d(I,T,w,O)===!0){let V=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],F=0;for(let W=0;W<H.length;W++){let K=H[W],fe=x(K);typeof K=="number"||typeof K=="boolean"?(I.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,V+F,I.__data)):K.isMatrix3?(I.__data[0]=K.elements[0],I.__data[1]=K.elements[1],I.__data[2]=K.elements[2],I.__data[3]=0,I.__data[4]=K.elements[3],I.__data[5]=K.elements[4],I.__data[6]=K.elements[5],I.__data[7]=0,I.__data[8]=K.elements[6],I.__data[9]=K.elements[7],I.__data[10]=K.elements[8],I.__data[11]=0):(K.toArray(I.__data,F),F+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,b,v,O){let T=E.value,A=b+"_"+v;if(O[A]===void 0)return typeof T=="number"||typeof T=="boolean"?O[A]=T:O[A]=T.clone(),!0;{let L=O[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return O[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(E){let b=E.uniforms,v=0,O=16;for(let A=0,L=b.length;A<L;A++){let w=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,I=w.length;M<I;M++){let V=w[M],H=Array.isArray(V.value)?V.value:[V.value];for(let F=0,W=H.length;F<W;F++){let K=H[F],fe=x(K),ie=v%O,Se=ie%fe.boundary,Pe=ie+Se;v+=Se,Pe!==0&&O-Pe<fe.storage&&(v+=O-Pe),V.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=fe.storage}}}let T=v%O;return T>0&&(v+=O-T),E.__size=v,E.__cache={},this}function x(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){let b=E.target;b.removeEventListener("dispose",g);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var el=class{constructor(e={}){let{canvas:t=a0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=hs,this.toneMappingExposure=1;let v=this,O=!1,T=0,A=0,L=null,w=-1,M=null,I=new wt,V=new wt,H=null,F=new $e(0),W=0,K=t.width,fe=t.height,ie=1,Se=null,Pe=null,Ee=new wt(0,0,K,fe),Be=new wt(0,0,K,fe),qe=!1,re=new Do,z=!1,le=!1,he=new ct,we=new ct,ve=new N,ge=new wt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function me(){return L===null?ie:1}let D=n;function be(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let j="webgl2";if(D=be(j,R),D===null)throw be(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let pe,ee,X,ne,se,C,S,k,te,q,Y,xe,ue,Ce,Oe,_e,Ne,Xe,Fe,Ae,rt,tt,Qe,G;function Le(){pe=new yy(D),pe.init(),tt=new Jv(D,pe),ee=new dy(D,pe,e,tt),X=new $v(D,pe),ee.reverseDepthBuffer&&f&&X.buffers.depth.setReversed(!0),ne=new by(D),se=new Uv,C=new Zv(D,pe,X,se,ee,tt,ne),S=new my(v),k=new _y(v),te=new C0(D),Qe=new uy(D,te),q=new vy(D,te,ne,Qe),Y=new Ey(D,q,te,ne),Fe=new Sy(D,ee,C),_e=new py(se),xe=new Nv(v,S,k,pe,ee,Qe,_e),ue=new nM(v,se),Ce=new Fv,Oe=new Gv(pe),Xe=new hy(v,S,k,X,Y,d,l),Ne=new qv(v,Y,ee),G=new iM(D,ne,ee,X),Ae=new fy(D,pe,ne),rt=new My(D,pe,ne),ne.programs=xe.programs,v.capabilities=ee,v.extensions=pe,v.properties=se,v.renderLists=Ce,v.shadowMap=Ne,v.state=X,v.info=ne}Le();let ce=new Dh(v,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R!==void 0&&(ie=R,this.setSize(K,fe,!1))},this.getSize=function(R){return R.set(K,fe)},this.setSize=function(R,j,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,fe=j,t.width=Math.floor(R*ie),t.height=Math.floor(j*ie),ae===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(K*ie,fe*ie).floor()},this.setDrawingBufferSize=function(R,j,ae){K=R,fe=j,ie=ae,t.width=Math.floor(R*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Ee)},this.setViewport=function(R,j,ae,oe){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,j,ae,oe),X.viewport(I.copy(Ee).multiplyScalar(ie).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,j,ae,oe){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,j,ae,oe),X.scissor(V.copy(Be).multiplyScalar(ie).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(R){X.setScissorTest(qe=R)},this.setOpaqueSort=function(R){Se=R},this.setTransparentSort=function(R){Pe=R},this.getClearColor=function(R){return R.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(R=!0,j=!0,ae=!0){let oe=0;if(R){let Q=!1;if(L!==null){let De=L.texture.format;Q=De===uu||De===hu||De===cu}if(Q){let De=L.texture.type,He=De===Wi||De===ks||De===Io||De===Ir||De===ou||De===au,Ke=Xe.getClearColor(),Ye=Xe.getClearAlpha(),lt=Ke.r,ft=Ke.g,Ze=Ke.b;He?(m[0]=lt,m[1]=ft,m[2]=Ze,m[3]=Ye,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=lt,x[1]=ft,x[2]=Ze,x[3]=Ye,D.clearBufferiv(D.COLOR,0,x))}else oe|=D.COLOR_BUFFER_BIT}j&&(oe|=D.DEPTH_BUFFER_BIT),ae&&(oe|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Ce.dispose(),Oe.dispose(),se.dispose(),S.dispose(),k.dispose(),Y.dispose(),Qe.dispose(),G.dispose(),xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",js),ce.removeEventListener("sessionend",io),yi.stop()};function ye(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let R=ne.autoReset,j=Ne.enabled,ae=Ne.autoUpdate,oe=Ne.needsUpdate,Q=Ne.type;Le(),ne.autoReset=R,Ne.enabled=j,Ne.autoUpdate=ae,Ne.needsUpdate=oe,Ne.type=Q}function Ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let j=R.target;j.removeEventListener("dispose",nt),ut(j)}function ut(R){Lt(R),se.remove(R)}function Lt(R){let j=se.get(R).programs;j!==void 0&&(j.forEach(function(ae){xe.releaseProgram(ae)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ae,oe,Q,De){j===null&&(j=Ve);let He=Q.isMesh&&Q.matrixWorld.determinant()<0,Ke=Zl(R,j,ae,oe,Q);X.setMaterial(oe,He);let Ye=ae.index,lt=1;if(oe.wireframe===!0){if(Ye=q.getWireframeAttribute(ae),Ye===void 0)return;lt=2}let ft=ae.drawRange,Ze=ae.attributes.position,Mt=ft.start*lt,Ct=(ft.start+ft.count)*lt;De!==null&&(Mt=Math.max(Mt,De.start*lt),Ct=Math.min(Ct,(De.start+De.count)*lt)),Ye!==null?(Mt=Math.max(Mt,0),Ct=Math.min(Ct,Ye.count)):Ze!=null&&(Mt=Math.max(Mt,0),Ct=Math.min(Ct,Ze.count));let Dt=Ct-Mt;if(Dt<0||Dt===1/0)return;Qe.setup(Q,oe,Ke,ae,Ye);let an,Tt=Ae;if(Ye!==null&&(an=te.get(Ye),Tt=rt,Tt.setIndex(an)),Q.isMesh)oe.wireframe===!0?(X.setLineWidth(oe.wireframeLinewidth*me()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(Q.isLine){let je=oe.linewidth;je===void 0&&(je=1),X.setLineWidth(je*me()),Q.isLineSegments?Tt.setMode(D.LINES):Q.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else Q.isPoints?Tt.setMode(D.POINTS):Q.isSprite&&Tt.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Tt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let je=Q._multiDrawStarts,Yn=Q._multiDrawCounts,At=Q._multiDrawCount,Nn=Ye?te.get(Ye).bytesPerElement:1,si=se.get(oe).currentProgram.getUniforms();for(let _n=0;_n<At;_n++)si.setValue(D,"_gl_DrawID",_n),Tt.render(je[_n]/Nn,Yn[_n])}else if(Q.isInstancedMesh)Tt.renderInstances(Mt,Dt,Q.count);else if(ae.isInstancedBufferGeometry){let je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Yn=Math.min(ae.instanceCount,je);Tt.renderInstances(Mt,Dt,Yn)}else Tt.render(Mt,Dt)};function gt(R,j,ae){R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=Rn,R.needsUpdate=!0,Ts(R,j,ae),R.side=Ei,R.needsUpdate=!0,Ts(R,j,ae),R.side=sn):Ts(R,j,ae)}this.compile=function(R,j,ae=null){ae===null&&(ae=R),p=Oe.get(ae),p.init(j),b.push(p),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),R!==ae&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let oe=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let De=Q.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Ke=De[He];gt(Ke,ae,Q),oe.add(Ke)}else gt(De,ae,Q),oe.add(De)}),b.pop(),p=null,oe},this.compileAsync=function(R,j,ae=null){let oe=this.compile(R,j,ae);return new Promise(Q=>{function De(){if(oe.forEach(function(He){se.get(He).currentProgram.isReady()&&oe.delete(He)}),oe.size===0){Q(R);return}setTimeout(De,10)}pe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let en=null;function Tn(R){en&&en(R)}function js(){yi.stop()}function io(){yi.start()}let yi=new Mp;yi.setAnimationLoop(Tn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(R){en=R,ce.setAnimationLoop(R),R===null?yi.stop():yi.start()},ce.addEventListener("sessionstart",js),ce.addEventListener("sessionend",io),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(j),j=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,j,L),p=Oe.get(R,b.length),p.init(j),b.push(p),we.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),re.setFromProjectionMatrix(we),le=this.localClippingEnabled,z=_e.init(this.clippingPlanes,le),g=Ce.get(R,E.length),g.init(),E.push(g),ce.enabled===!0&&ce.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&Qs(De,j,-1/0,v.sortObjects)}Qs(R,j,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Se,Pe),Z=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Z&&Xe.addToRenderList(g,R),this.info.render.frame++,z===!0&&_e.beginShadows();let ae=p.state.shadowsArray;Ne.render(ae,R,j),z===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Q=g.transmissive;if(p.setupLights(),j.isArrayCamera){let De=j.cameras;if(Q.length>0)for(let He=0,Ke=De.length;He<Ke;He++){let Ye=De[He];ws(oe,Q,R,Ye)}Z&&Xe.render(R);for(let He=0,Ke=De.length;He<Ke;He++){let Ye=De[He];Es(g,R,Ye,Ye.viewport)}}else Q.length>0&&ws(oe,Q,R,j),Z&&Xe.render(R),Es(g,R,j);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(v,R,j),Qe.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],z===!0&&_e.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Qs(R,j,ae,oe){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){oe&&ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(we);let He=Y.update(R),Ke=R.material;Ke.visible&&g.push(R,He,Ke,ae,ge.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let He=Y.update(R),Ke=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ge.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ge.copy(He.boundingSphere.center)),ge.applyMatrix4(R.matrixWorld).applyMatrix4(we)),Array.isArray(Ke)){let Ye=He.groups;for(let lt=0,ft=Ye.length;lt<ft;lt++){let Ze=Ye[lt],Mt=Ke[Ze.materialIndex];Mt&&Mt.visible&&g.push(R,He,Mt,ae,ge.z,Ze)}}else Ke.visible&&g.push(R,He,Ke,ae,ge.z,null)}}let De=R.children;for(let He=0,Ke=De.length;He<Ke;He++)Qs(De[He],j,ae,oe)}function Es(R,j,ae,oe){let Q=R.opaque,De=R.transmissive,He=R.transparent;p.setupLightsView(ae),z===!0&&_e.setGlobalState(v.clippingPlanes,ae),oe&&X.viewport(I.copy(oe)),Q.length>0&&Li(Q,j,ae),De.length>0&&Li(De,j,ae),He.length>0&&Li(He,j,ae),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function ws(R,j,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Xi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Wo:Wi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let De=p.state.transmissionRenderTarget[oe.id],He=oe.viewport||I;De.setSize(He.z,He.w);let Ke=v.getRenderTarget();v.setRenderTarget(De),v.getClearColor(F),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Xe.render(ae);let Ye=v.toneMapping;v.toneMapping=hs;let lt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),z===!0&&_e.setGlobalState(v.clippingPlanes,oe),Li(R,ae,oe),C.updateMultisampleRenderTarget(De),C.updateRenderTargetMipmap(De),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ze=0,Mt=j.length;Ze<Mt;Ze++){let Ct=j[Ze],Dt=Ct.object,an=Ct.geometry,Tt=Ct.material,je=Ct.group;if(Tt.side===sn&&Dt.layers.test(oe.layers)){let Yn=Tt.side;Tt.side=Rn,Tt.needsUpdate=!0,so(Dt,ae,oe,an,Tt,je),Tt.side=Yn,Tt.needsUpdate=!0,ft=!0}}ft===!0&&(C.updateMultisampleRenderTarget(De),C.updateRenderTargetMipmap(De))}v.setRenderTarget(Ke),v.setClearColor(F,W),lt!==void 0&&(oe.viewport=lt),v.toneMapping=Ye}function Li(R,j,ae){let oe=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,De=R.length;Q<De;Q++){let He=R[Q],Ke=He.object,Ye=He.geometry,lt=oe===null?He.material:oe,ft=He.group;Ke.layers.test(ae.layers)&&so(Ke,j,ae,Ye,lt,ft)}}function so(R,j,ae,oe,Q,De){R.onBeforeRender(v,j,ae,oe,Q,De),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(v,j,ae,oe,R,De),Q.transparent===!0&&Q.side===sn&&Q.forceSinglePass===!1?(Q.side=Rn,Q.needsUpdate=!0,v.renderBufferDirect(ae,j,oe,Q,R,De),Q.side=Ei,Q.needsUpdate=!0,v.renderBufferDirect(ae,j,oe,Q,R,De),Q.side=sn):v.renderBufferDirect(ae,j,oe,Q,R,De),R.onAfterRender(v,j,ae,oe,Q,De)}function Ts(R,j,ae){j.isScene!==!0&&(j=Ve);let oe=se.get(R),Q=p.state.lights,De=p.state.shadowsArray,He=Q.state.version,Ke=xe.getParameters(R,Q.state,De,j,ae),Ye=xe.getProgramCacheKey(Ke),lt=oe.programs;oe.environment=R.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(R.isMeshStandardMaterial?k:S).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,lt===void 0&&(R.addEventListener("dispose",nt),lt=new Map,oe.programs=lt);let ft=lt.get(Ye);if(ft!==void 0){if(oe.currentProgram===ft&&oe.lightsStateVersion===He)return ra(R,Ke),ft}else Ke.uniforms=xe.getUniforms(R),R.onBeforeCompile(Ke,v),ft=xe.acquireProgram(Ke,Ye),lt.set(Ye,ft),oe.uniforms=Ke.uniforms;let Ze=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=_e.uniform),ra(R,Ke),oe.needsLights=ro(R),oe.lightsStateVersion=He,oe.needsLights&&(Ze.ambientLightColor.value=Q.state.ambient,Ze.lightProbe.value=Q.state.probe,Ze.directionalLights.value=Q.state.directional,Ze.directionalLightShadows.value=Q.state.directionalShadow,Ze.spotLights.value=Q.state.spot,Ze.spotLightShadows.value=Q.state.spotShadow,Ze.rectAreaLights.value=Q.state.rectArea,Ze.ltc_1.value=Q.state.rectAreaLTC1,Ze.ltc_2.value=Q.state.rectAreaLTC2,Ze.pointLights.value=Q.state.point,Ze.pointLightShadows.value=Q.state.pointShadow,Ze.hemisphereLights.value=Q.state.hemi,Ze.directionalShadowMap.value=Q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ze.spotShadowMap.value=Q.state.spotShadowMap,Ze.spotLightMatrix.value=Q.state.spotLightMatrix,Ze.spotLightMap.value=Q.state.spotLightMap,Ze.pointShadowMap.value=Q.state.pointShadowMap,Ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),oe.currentProgram=ft,oe.uniformsList=null,ft}function sa(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ra(R,j){let ae=se.get(R);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function Zl(R,j,ae,oe,Q){j.isScene!==!0&&(j=Ve),C.resetTextureUnits();let De=j.fog,He=oe.isMeshStandardMaterial?j.environment:null,Ke=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pn,Ye=(oe.isMeshStandardMaterial?k:S).get(oe.envMap||He),lt=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ft=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ze=!!ae.morphAttributes.position,Mt=!!ae.morphAttributes.normal,Ct=!!ae.morphAttributes.color,Dt=hs;oe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let an=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Tt=an!==void 0?an.length:0,je=se.get(oe),Yn=p.state.lights;if(z===!0&&(le===!0||R!==M)){let y=R===M&&oe.id===w;_e.setState(oe,R,y)}let At=!1;oe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Yn.state.version||je.outputColorSpace!==Ke||Q.isBatchedMesh&&je.batching===!1||!Q.isBatchedMesh&&je.batching===!0||Q.isBatchedMesh&&je.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&je.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&je.instancing===!1||!Q.isInstancedMesh&&je.instancing===!0||Q.isSkinnedMesh&&je.skinning===!1||!Q.isSkinnedMesh&&je.skinning===!0||Q.isInstancedMesh&&je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&je.instancingMorph===!1&&Q.morphTexture!==null||je.envMap!==Ye||oe.fog===!0&&je.fog!==De||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==_e.numPlanes||je.numIntersection!==_e.numIntersection)||je.vertexAlphas!==lt||je.vertexTangents!==ft||je.morphTargets!==Ze||je.morphNormals!==Mt||je.morphColors!==Ct||je.toneMapping!==Dt||je.morphTargetsCount!==Tt)&&(At=!0):(At=!0,je.__version=oe.version);let Nn=je.currentProgram;At===!0&&(Nn=Ts(oe,j,Q));let si=!1,_n=!1,Di=!1,St=Nn.getUniforms(),$n=je.uniforms;if(X.useProgram(Nn.program)&&(si=!0,_n=!0,Di=!0),oe.id!==w&&(w=oe.id,_n=!0),si||M!==R){X.buffers.depth.getReversed()?(he.copy(R.projectionMatrix),c0(he),h0(he),St.setValue(D,"projectionMatrix",he)):St.setValue(D,"projectionMatrix",R.projectionMatrix),St.setValue(D,"viewMatrix",R.matrixWorldInverse);let P=St.map.cameraPosition;P!==void 0&&P.setValue(D,ve.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&St.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,_n=!0,Di=!0)}if(Q.isSkinnedMesh){St.setOptional(D,Q,"bindMatrix"),St.setOptional(D,Q,"bindMatrixInverse");let y=Q.skeleton;y&&(y.boneTexture===null&&y.computeBoneTexture(),St.setValue(D,"boneTexture",y.boneTexture,C))}Q.isBatchedMesh&&(St.setOptional(D,Q,"batchingTexture"),St.setValue(D,"batchingTexture",Q._matricesTexture,C),St.setOptional(D,Q,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",Q._indirectTexture,C),St.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",Q._colorsTexture,C));let As=ae.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Fe.update(Q,ae,Nn),(_n||je.receiveShadow!==Q.receiveShadow)&&(je.receiveShadow=Q.receiveShadow,St.setValue(D,"receiveShadow",Q.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&($n.envMap.value=Ye,$n.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&j.environment!==null&&($n.envMapIntensity.value=j.environmentIntensity),_n&&(St.setValue(D,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&oa($n,Di),De&&oe.fog===!0&&ue.refreshFogUniforms($n,De),ue.refreshMaterialUniforms($n,oe,ie,fe,p.state.transmissionRenderTarget[R.id]),Tr.upload(D,sa(je),$n,C)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Tr.upload(D,sa(je),$n,C),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&St.setValue(D,"center",Q.center),St.setValue(D,"modelViewMatrix",Q.modelViewMatrix),St.setValue(D,"normalMatrix",Q.normalMatrix),St.setValue(D,"modelMatrix",Q.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let y=oe.uniformsGroups;for(let P=0,U=y.length;P<U;P++){let $=y[P];G.update($,Nn),G.bind($,Nn)}}return Nn}function oa(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function ro(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,j,ae){se.get(R.texture).__webglTexture=j,se.get(R.depthTexture).__webglTexture=ae;let oe=se.get(R);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ae===void 0,oe.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let ae=se.get(R);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,ae=0){L=R,T=j,A=ae;let oe=!0,Q=null,De=!1,He=!1;if(R){let Ye=se.get(R);if(Ye.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(D.FRAMEBUFFER,null),oe=!1;else if(Ye.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Ye.__hasExternalTextures)C.rebindTextures(R,se.get(R.texture).__webglTexture,se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(Ye.__boundDepthTexture!==Ze){if(Ze!==null&&se.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}let lt=R.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(He=!0);let ft=se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ft[j])?Q=ft[j][ae]:Q=ft[j],De=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?Q=se.get(R).__webglMultisampledFramebuffer:Array.isArray(ft)?Q=ft[ae]:Q=ft,I.copy(R.viewport),V.copy(R.scissor),H=R.scissorTest}else I.copy(Ee).multiplyScalar(ie).floor(),V.copy(Be).multiplyScalar(ie).floor(),H=qe;if(X.bindFramebuffer(D.FRAMEBUFFER,Q)&&oe&&X.drawBuffers(R,Q),X.viewport(I),X.scissor(V),X.setScissorTest(H),De){let Ye=se.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ye.__webglTexture,ae)}else if(He){let Ye=se.get(R.texture),lt=j||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,ae||0,lt)}w=-1},this.readRenderTargetPixels=function(R,j,ae,oe,Q,De,He){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ke=Ke[He]),Ke){X.bindFramebuffer(D.FRAMEBUFFER,Ke);try{let Ye=R.texture,lt=Ye.format,ft=Ye.type;if(!ee.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-oe&&ae>=0&&ae<=R.height-Q&&D.readPixels(j,ae,oe,Q,tt.convert(lt),tt.convert(ft),De)}finally{let Ye=L!==null?se.get(L).__webglFramebuffer:null;X.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,j,ae,oe,Q,De,He){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ke=Ke[He]),Ke){let Ye=R.texture,lt=Ye.format,ft=Ye.type;if(!ee.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-oe&&ae>=0&&ae<=R.height-Q){X.bindFramebuffer(D.FRAMEBUFFER,Ke);let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,De.byteLength,D.STREAM_READ),D.readPixels(j,ae,oe,Q,tt.convert(lt),tt.convert(ft),0);let Mt=L!==null?se.get(L).__webglFramebuffer:null;X.bindFramebuffer(D.FRAMEBUFFER,Mt);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await l0(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,De),D.deleteBuffer(Ze),D.deleteSync(Ct),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,ae=0){R.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let oe=Math.pow(2,-ae),Q=Math.floor(R.image.width*oe),De=Math.floor(R.image.height*oe),He=j!==null?j.x:0,Ke=j!==null?j.y:0;C.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,ae,0,0,He,Ke,Q,De),X.unbindTexture()},this.copyTextureToTexture=function(R,j,ae=null,oe=null,Q=0){R.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,R=arguments[1],j=arguments[2],Q=arguments[3]||0,ae=null);let De,He,Ke,Ye,lt,ft,Ze,Mt,Ct,Dt=R.isCompressedTexture?R.mipmaps[Q]:R.image;ae!==null?(De=ae.max.x-ae.min.x,He=ae.max.y-ae.min.y,Ke=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,lt=ae.min.y,ft=ae.isBox3?ae.min.z:0):(De=Dt.width,He=Dt.height,Ke=Dt.depth||1,Ye=0,lt=0,ft=0),oe!==null?(Ze=oe.x,Mt=oe.y,Ct=oe.z):(Ze=0,Mt=0,Ct=0);let an=tt.convert(j.format),Tt=tt.convert(j.type),je;j.isData3DTexture?(C.setTexture3D(j,0),je=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(C.setTexture2DArray(j,0),je=D.TEXTURE_2D_ARRAY):(C.setTexture2D(j,0),je=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let Yn=D.getParameter(D.UNPACK_ROW_LENGTH),At=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Nn=D.getParameter(D.UNPACK_SKIP_PIXELS),si=D.getParameter(D.UNPACK_SKIP_ROWS),_n=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Dt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ft);let Di=R.isDataArrayTexture||R.isData3DTexture,St=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let $n=se.get(R),As=se.get(j),y=se.get($n.__renderTarget),P=se.get(As.__renderTarget);X.bindFramebuffer(D.READ_FRAMEBUFFER,y.__webglFramebuffer),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let U=0;U<Ke;U++)Di&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(R).__webglTexture,Q,ft+U),R.isDepthTexture?(St&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(j).__webglTexture,Q,Ct+U),D.blitFramebuffer(Ye,lt,De,He,Ze,Mt,De,He,D.DEPTH_BUFFER_BIT,D.NEAREST)):St?D.copyTexSubImage3D(je,Q,Ze,Mt,Ct+U,Ye,lt,De,He):D.copyTexSubImage2D(je,Q,Ze,Mt,Ct+U,Ye,lt,De,He);X.bindFramebuffer(D.READ_FRAMEBUFFER,null),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else St?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(je,Q,Ze,Mt,Ct,De,He,Ke,an,Tt,Dt.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(je,Q,Ze,Mt,Ct,De,He,Ke,an,Dt.data):D.texSubImage3D(je,Q,Ze,Mt,Ct,De,He,Ke,an,Tt,Dt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Ze,Mt,De,He,an,Tt,Dt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Ze,Mt,Dt.width,Dt.height,an,Dt.data):D.texSubImage2D(D.TEXTURE_2D,Q,Ze,Mt,De,He,an,Tt,Dt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Yn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nn),D.pixelStorei(D.UNPACK_SKIP_ROWS,si),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_n),Q===0&&j.generateMipmaps&&D.generateMipmap(je),X.unbindTexture()},this.copyTextureToTexture3D=function(R,j,ae=null,oe=null,Q=0){return R.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,oe=arguments[1]||null,R=arguments[2],j=arguments[3],Q=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,ae,oe,Q)},this.initRenderTarget=function(R){se.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),X.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,X.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var tl=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new N,Vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ti=class extends Cn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gr,po=new N,xr=new N,_r=new N,yr=new Te,mo=new Te,Tp=new ct,Aa=new N,go=new N,Ra=new N,Cd=new Te,wc=new Te,Id=new Te,qi=class extends Ht{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(t,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Vs(n,3,0,!1)),gr.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=gr,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ca(Aa.set(-.5,-.5,0),_r,o,xr,s,r),Ca(go.set(.5,-.5,0),_r,o,xr,s,r),Ca(Ra.set(.5,.5,0),_r,o,xr,s,r),Cd.set(0,0),wc.set(1,0),Id.set(1,1);let a=e.ray.intersectTriangle(Aa,go,Ra,!1,po);if(a===null&&(Ca(go.set(-.5,.5,0),_r,o,xr,s,r),wc.set(0,1),a=e.ray.intersectTriangle(Aa,Ra,go,!1,po),a===null))return;let l=e.ray.origin.distanceTo(po);l<e.near||l>e.far||t.push({distance:l,point:po.clone(),uv:as.getInterpolation(po,Aa,go,Ra,Cd,wc,Id,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ca(i,e,t,n,s,r){yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*yr.x-s*yr.y,mo.y=s*yr.x+r*yr.y):mo.copy(yr),i.copy(e),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(Tp)}var Pd=new N,Ld=new wt,Dd=new wt,sM=new N,Nd=new ct,Ia=new N,Tc=new Bn,Ud=new ct,Ac=new Hs,nl=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(s),e.ray.intersectsSphere(Tc)!==!1&&(Ud.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Dd.fromBufferAttribute(s.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Dd.getComponent(r);if(o!==0){let a=Ld.getComponent(r);Nd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(sM.copy(Pd).applyMatrix4(Nd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},No=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=fn,h=fn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new ct,rM=new ct,il=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:rM;Od.multiplyMatrices(a,t[r]),Od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zr(t,e,e,An,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new No),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Yi=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new ct,Fd=new ct,Pa=[],zd=new Jn,oM=new ct,xo=new ht,_o=new Bn,Br=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,oM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),zd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),_o.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Fd.multiplyMatrices(n,vr),xo.matrixWorld=Fd,xo.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,lu,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Uo=class extends Cn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new N,rl=new N,Bd=new ct,yo=new Hs,La=new Bn,Rc=new N,kd=new N,kr=class extends Ht{constructor(e=new Pt,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Bd.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),E=h.getX(x+1),b=Da(this,e,yo,l,p,E);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Da(this,e,yo,l,x,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Da(this,e,yo,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Da(this,e,yo,l,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),t.distanceSqToSegment(sl,rl,Rc,kd)>n)return;Rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:kd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hd=new N,Vd=new N,ol=class extends kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hd.fromBufferAttribute(t,s),Vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hd.distanceTo(Vd);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},al=class extends kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oo=class extends Cn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new ct,Nh=new Hs,Na=new Bn,Ua=new N,ll=class extends Ht{constructor(e=new Pt,t=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Gd.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Ua.fromBufferAttribute(u,g),Wd(Ua,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ua.fromBufferAttribute(u,m),Wd(Ua,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(i,e,t,n,s,r,o){let a=Nh.distanceSqToPoint(i);if(a<t){let l=new N;Nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kt=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,l=new ct;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fo=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uh=class extends Fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oa=new N,Cc=new pu,Ic=new pu,Pc=new pu,Oh=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),c=Oa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Ic.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Pc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Pc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cc.calc(l),Ic.calc(l),Pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function aM(i,e){let t=1-i;return t*t*e}function lM(i,e){return 2*(1-i)*i*e}function cM(i,e){return i*i*e}function Ao(i,e,t,n){return aM(i,e)+lM(i,t)+cM(i,n)}function hM(i,e){let t=1-i;return t*t*t*e}function uM(i,e){let t=1-i;return 3*t*t*i*e}function fM(i,e){return 3*(1-i)*i*i*e}function dM(i,e){return i*i*i*e}function Ro(i,e,t,n,s){return hM(i,e)+uM(i,t)+fM(i,n)+dM(i,s)}var cl=class extends ei{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,s.x,r.x,o.x,a.x),Ro(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fh=class extends ei{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,s.x,r.x,o.x,a.x),Ro(e,s.y,r.y,o.y,a.y),Ro(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends ei{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zh=class extends ei{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ei{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,s.x,r.x,o.x),Ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bh=class extends ei{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,s.x,r.x,o.x),Ao(e,s.y,r.y,o.y),Ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xd(a,l.x,c.x,h.x,u.x),Xd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:Uh,CatmullRomCurve3:Oh,CubicBezierCurve:cl,CubicBezierCurve3:Fh,EllipseCurve:Fo,LineCurve:hl,LineCurve3:zh,QuadraticBezierCurve:ul,QuadraticBezierCurve3:Bh,SplineCurve:fl}),Hh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kh[s.type]().fromJSON(s))}return this}},dl=class extends Hh{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hl(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ul(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new cl(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Fo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Hr=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},In=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function E(){let v=new N,O=new N,T=0,A=(t-e)/n;for(let L=0;L<=r;L++){let w=[],M=L/r,I=M*(t-e)+e;for(let V=0;V<=s;V++){let H=V/s,F=H*l+a,W=Math.sin(F),K=Math.cos(F);O.x=I*W,O.y=-M*n+g,O.z=I*K,u.push(O.x,O.y,O.z),v.set(W,A,K).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-M),w.push(m++)}x.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let M=x[w][L],I=x[w+1][L],V=x[w+1][L+1],H=x[w][L+1];(e>0||w!==0)&&(h.push(M,I,H),T+=3),(t>0||w!==r-1)&&(h.push(I,V,H),T+=3)}c.addGroup(p,T,0),p+=T}function b(v){let O=m,T=new Te,A=new N,L=0,w=v===!0?e:t,M=v===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let V=0;V<=s;V++){let F=V/s*l+a,W=Math.cos(F),K=Math.sin(F);A.x=w*K,A.y=g*M,A.z=w*W,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=W*.5+.5,T.y=K*.5*M+.5,d.push(T.x,T.y),m++}for(let V=0;V<s;V++){let H=O+V,F=I+V;v===!0?h.push(F,F+1,H):h.push(F+1,F,H),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class i extends In{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vh=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let b=new N,v=new N,O=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],v),d(t[T+2],O),l(b,v,O,E)}function l(E,b,v,O){let T=O+1,A=[];for(let L=0;L<=T;L++){A[L]=[];let w=E.clone().lerp(v,L/T),M=b.clone().lerp(v,L/T),I=T-L;for(let V=0;V<=I;V++)V===0&&L===T?A[L][V]=w:A[L][V]=w.clone().lerp(M,V/I)}for(let L=0;L<T;L++)for(let w=0;w<2*(T-L)-1;w++){let M=Math.floor(w/2);w%2===0?(f(A[L][M+1]),f(A[L+1][M]),f(A[L][M])):(f(A[L][M+1]),f(A[L+1][M+1]),f(A[L+1][M]))}}function c(E){let b=new N;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let E=new N;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];let v=g(E)/2/Math.PI+.5,O=p(E)/Math.PI+.5;o.push(v,1-O)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let b=o[E+0],v=o[E+2],O=o[E+4],T=Math.max(b,v,O),A=Math.min(b,v,O);T>.9&&A<.1&&(b<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),O<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,b){let v=E*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){let E=new N,b=new N,v=new N,O=new N,T=new Te,A=new Te,L=new Te;for(let w=0,M=0;w<r.length;w+=9,M+=6){E.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),O.copy(E).add(b).add(v).divideScalar(3);let I=g(O);x(T,M+0,E,I),x(A,M+2,b,I),x(L,M+4,v,I)}}function x(E,b,v,O){O<0&&E.x===1&&(o[b]=E.x-1),v.x===0&&v.z===0&&(o[b]=O/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var zo=class extends dl{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dl().fromJSON(s))}return this}},pM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=yM(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Bo(r,o,t,a,l,d,0),o}};function Ap(i,e,t,n,s){let r,o;if(s===IM(i,e,t,n)>0)for(r=e;r<t;r+=n)o=qd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=qd(r,i[r],i[r+1],o);return o&&Il(o,o.next)&&(Ho(o),o=o.next),o}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Il(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&EM(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?gM(i,n,s,r):mM(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xM(Gs(i),e,t),Bo(i,e,t,n,s,r,2)):o===2&&_M(i,e,t,n,s,r):Bo(Gs(i),e,t,n,s,r,1);break}}}function mM(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Sr(s,a,r,l,o,c,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Gh(d,m,e,t,n),E=Gh(x,g,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=E;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Sr(a,h,l,u,c,f,b.x,b.y)&&Wt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Sr(a,h,l,u,c,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Sr(a,h,l,u,c,f,b.x,b.y)&&Wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Sr(a,h,l,u,c,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Il(s,r)&&Rp(s,n,n.next,r)&&ko(s,r)&&ko(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ho(n),Ho(n.next),n=i=r),n=n.next}while(n!==i);return Gs(n)}function _M(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&AM(o,a)){let l=Cp(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Bo(o,e,t,n,s,r,0),Bo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yM(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ap(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(TM(c));for(s.sort(vM),r=0;r<s.length;r++)t=MM(s[r],t);return t}function vM(i,e){return i.x-e.x}function MM(i,e){let t=bM(i,e);if(!t)return e;let n=Cp(t,i);return Gs(n,n.next),Gs(t,t.next)}function bM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Sr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ko(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&SM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function SM(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function EM(i,e,t,n){let s=i;do s.z===0&&(s.z=Gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wM(s)}function wM(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function TM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function AM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!RM(i,e)&&(ko(i,e)&&ko(e,i)&&CM(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Il(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Il(i,e){return i.x===e.x&&i.y===e.y}function Rp(i,e,t,n){let s=za(Wt(i,e,t)),r=za(Wt(i,e,n)),o=za(Wt(t,n,i)),a=za(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Fa(i,t,e)||r===0&&Fa(i,n,e)||o===0&&Fa(t,i,n)||a===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function RM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ko(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function CM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cp(i,e){let t=new Wh(i.i,i.x,i.y),n=new Wh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=new Wh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yd(e),$d(n,e);let o=e.length;t.forEach(Yd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,$d(n,t[l]);let a=pM.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $d(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ml=class i extends Pt{constructor(e=new zo([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:PM,b,v=!1,O,T,A,L;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,O=p.computeFrenetFrames(h,!1),T=new N,A=new N,L=new N),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(c),M=w.shape,I=w.holes;if(!Gi.isClockWise(M)){M=M.reverse();for(let Z=0,me=I.length;Z<me;Z++){let D=I[Z];Gi.isClockWise(D)&&(I[Z]=D.reverse())}}let H=Gi.triangulateShape(M,I),F=M;for(let Z=0,me=I.length;Z<me;Z++){let D=I[Z];M=M.concat(D)}function W(Z,me,D){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(me,D)}let K=M.length,fe=H.length;function ie(Z,me,D){let be,pe,ee,X=Z.x-me.x,ne=Z.y-me.y,se=D.x-Z.x,C=D.y-Z.y,S=X*X+ne*ne,k=X*C-ne*se;if(Math.abs(k)>Number.EPSILON){let te=Math.sqrt(S),q=Math.sqrt(se*se+C*C),Y=me.x-ne/te,xe=me.y+X/te,ue=D.x-C/q,Ce=D.y+se/q,Oe=((ue-Y)*C-(Ce-xe)*se)/(X*C-ne*se);be=Y+X*Oe-Z.x,pe=xe+ne*Oe-Z.y;let _e=be*be+pe*pe;if(_e<=2)return new Te(be,pe);ee=Math.sqrt(_e/2)}else{let te=!1;X>Number.EPSILON?se>Number.EPSILON&&(te=!0):X<-Number.EPSILON?se<-Number.EPSILON&&(te=!0):Math.sign(ne)===Math.sign(C)&&(te=!0),te?(be=-ne,pe=X,ee=Math.sqrt(S)):(be=X,pe=ne,ee=Math.sqrt(S/2))}return new Te(be/ee,pe/ee)}let Se=[];for(let Z=0,me=F.length,D=me-1,be=Z+1;Z<me;Z++,D++,be++)D===me&&(D=0),be===me&&(be=0),Se[Z]=ie(F[Z],F[D],F[be]);let Pe=[],Ee,Be=Se.concat();for(let Z=0,me=I.length;Z<me;Z++){let D=I[Z];Ee=[];for(let be=0,pe=D.length,ee=pe-1,X=be+1;be<pe;be++,ee++,X++)ee===pe&&(ee=0),X===pe&&(X=0),Ee[be]=ie(D[be],D[ee],D[X]);Pe.push(Ee),Be=Be.concat(Ee)}for(let Z=0;Z<g;Z++){let me=Z/g,D=d*Math.cos(me*Math.PI/2),be=m*Math.sin(me*Math.PI/2)+x;for(let pe=0,ee=F.length;pe<ee;pe++){let X=W(F[pe],Se[pe],be);he(X.x,X.y,-D)}for(let pe=0,ee=I.length;pe<ee;pe++){let X=I[pe];Ee=Pe[pe];for(let ne=0,se=X.length;ne<se;ne++){let C=W(X[ne],Ee[ne],be);he(C.x,C.y,-D)}}}let qe=m+x;for(let Z=0;Z<K;Z++){let me=f?W(M[Z],Be[Z],qe):M[Z];v?(A.copy(O.normals[0]).multiplyScalar(me.x),T.copy(O.binormals[0]).multiplyScalar(me.y),L.copy(b[0]).add(A).add(T),he(L.x,L.y,L.z)):he(me.x,me.y,0)}for(let Z=1;Z<=h;Z++)for(let me=0;me<K;me++){let D=f?W(M[me],Be[me],qe):M[me];v?(A.copy(O.normals[Z]).multiplyScalar(D.x),T.copy(O.binormals[Z]).multiplyScalar(D.y),L.copy(b[Z]).add(A).add(T),he(L.x,L.y,L.z)):he(D.x,D.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let me=Z/g,D=d*Math.cos(me*Math.PI/2),be=m*Math.sin(me*Math.PI/2)+x;for(let pe=0,ee=F.length;pe<ee;pe++){let X=W(F[pe],Se[pe],be);he(X.x,X.y,u+D)}for(let pe=0,ee=I.length;pe<ee;pe++){let X=I[pe];Ee=Pe[pe];for(let ne=0,se=X.length;ne<se;ne++){let C=W(X[ne],Ee[ne],be);v?he(C.x,C.y+b[h-1].y,b[h-1].x+D):he(C.x,C.y,u+D)}}}re(),z();function re(){let Z=s.length/3;if(f){let me=0,D=K*me;for(let be=0;be<fe;be++){let pe=H[be];we(pe[2]+D,pe[1]+D,pe[0]+D)}me=h+g*2,D=K*me;for(let be=0;be<fe;be++){let pe=H[be];we(pe[0]+D,pe[1]+D,pe[2]+D)}}else{for(let me=0;me<fe;me++){let D=H[me];we(D[2],D[1],D[0])}for(let me=0;me<fe;me++){let D=H[me];we(D[0]+K*h,D[1]+K*h,D[2]+K*h)}}n.addGroup(Z,s.length/3-Z,0)}function z(){let Z=s.length/3,me=0;le(F,me),me+=F.length;for(let D=0,be=I.length;D<be;D++){let pe=I[D];le(pe,me),me+=pe.length}n.addGroup(Z,s.length/3-Z,1)}function le(Z,me){let D=Z.length;for(;--D>=0;){let be=D,pe=D-1;pe<0&&(pe=Z.length-1);for(let ee=0,X=h+g*2;ee<X;ee++){let ne=K*ee,se=K*(ee+1),C=me+be+ne,S=me+pe+ne,k=me+pe+se,te=me+be+se;ve(C,S,k,te)}}}function he(Z,me,D){l.push(Z),l.push(me),l.push(D)}function we(Z,me,D){ge(Z),ge(me),ge(D);let be=s.length/3,pe=E.generateTopUV(n,s,be-3,be-2,be-1);Ve(pe[0]),Ve(pe[1]),Ve(pe[2])}function ve(Z,me,D,be){ge(Z),ge(me),ge(be),ge(me),ge(D),ge(be);let pe=s.length/3,ee=E.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);Ve(ee[0]),Ve(ee[1]),Ve(ee[3]),Ve(ee[1]),Ve(ee[2]),Ve(ee[3])}function ge(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Ve(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return LM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kh[s.type]().fromJSON(s)),new i(n,e.options)}},PM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(f,1-m),new Te(x,1-p)]:[new Te(a,1-l),new Te(h,1-u),new Te(d,1-m),new Te(g,1-p)]}};function LM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ai=class i extends Vh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ri=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,m=new Te;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let E=p+g,b=E,v=E+n+1,O=E+n+2,T=E+1;a.push(b,v,T),a.push(v,O,T)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ft=class extends Cn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends Ft{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ba(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function DM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function NM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Kd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Ip(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xh=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nf:r=e,a=2*t-n;break;case Uf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nf:o=e,l=2*n-t;break;case Uf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,E=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+E*o[c+O]+b*o[l+O]+v*o[u+O];return r}},qh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Yh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&DM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Dr;var ds=class extends ti{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Lr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends ti{};gl.prototype.ValueTypeName="color";var $i=class extends ti{};$i.prototype.ValueTypeName="number";var $h=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ki=class extends ti{InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ti{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Lr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends ti{};Zi.prototype.ValueTypeName="vector";var xl=class{constructor(e="",t=-1,n=[],s=Ng){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(OM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=NM(l);l=Kd(l,1,h),c=Kd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Ip(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let E=0;E!==f[m].morphTargets.length;++E){let b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new $i(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Zi,d+".position",f,"pos",s),n(Ki,d+".quaternion",f,"rot",s),n(Zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function UM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return gl;case"quaternion":return Ki;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function OM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=UM(i.type);if(i.times===void 0){let t=[],n=[];Ip(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ls={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Kh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},FM=new Kh,Ji=class{constructor(e){this.manager=e!==void 0?e:FM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Zh=class extends Error{constructor(e,t){super(e),this.response=t}},Vo=class extends Ji{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ls.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Bi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){E();function E(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;let O=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let L=h[T];L.onProgress&&L.onProgress(O)}p.enqueue(v),E()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Zh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ls.add(e,c);let h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Jh=class extends Ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Po("img");function l(){h(),ls.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _l=class extends Ji{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new Jh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yl=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lc=new ct,Zd=new N,Jd=new N,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jh=class extends Go{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vl=class extends Vr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jd=new ct,vo=new N,Dc=new N,Qh=class extends Go{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(vo),Dc.copy(n.position),Dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dc),n.updateMatrixWorld(),s.makeTranslation(-vo.x,-vo.y,-vo.z),jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},Gr=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},eu=class extends Go{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ml=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bl=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ls.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ls.add(e,l),r.manager.itemStart(e)}};var mu="\\[\\]\\.:\\/",zM=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",BM="[^"+mu.replace("\\.","")+"]",kM=/((?:WC+[\/:])*)/.source.replace("WC",gu),HM=/(WCOD+)?/.source.replace("WCOD",BM),VM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),GM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),WM=new RegExp("^"+kM+HM+VM+GM+"$"),XM=["material","materials","bones","map"],tu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zM,"")}static parseTrackName(e){let t=WM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);XM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=tu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Qd=new ct,Sl=class{constructor(e,t,n=0,s=1/0){this.ray=new Hs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,n=[]){return nu(e,this,n,t),n.sort(ep),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nu(e[s],this,n,t);return n.sort(ep),n}};function ep(i,e){return i.distance-e.distance}function nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ci(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xu(i){let e=0;for(let t=0,n=i.length;t<n;t+=2){let s=(t+2)%n;e+=i[t]*i[s+1]-i[s]*i[t+1]}return e/2}function bn(i,e,t){let n=!1;for(let s=0,r=i.length,o=r-2;s<r;o=s,s+=2)i[s+1]>t!=i[o+1]>t&&e<(i[o]-i[s])*(t-i[s+1])/(i[o+1]-i[s+1])+i[s]&&(n=!n);return n}function mn(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let r=0;r<i.length;r+=2)i[r]<e&&(e=i[r]),i[r]>n&&(n=i[r]),i[r+1]<t&&(t=i[r+1]),i[r+1]>s&&(s=i[r+1]);return{x0:e,z0:t,x1:n,z1:s}}function xs(i){let e=null,t=i.length;for(let p=0;p<t;p+=2){let E=(p+2)%t,b=i[E]-i[p],v=i[E+1]-i[p+1],O=Math.hypot(b,v);if(O<.5)continue;b/=O,v/=O;let T=-v,A=b,L=1/0,w=-1/0,M=1/0,I=-1/0;for(let H=0;H<t;H+=2){let F=i[H]*b+i[H+1]*v,W=i[H]*T+i[H+1]*A;F<L&&(L=F),F>w&&(w=F),W<M&&(M=W),W>I&&(I=W)}let V=(w-L)*(I-M);(!e||V<e.area)&&(e={area:V,ux:b,uz:v,vx:T,vz:A,u0:L,u1:w,v0:M,v1:I})}e||(e={area:1,ux:1,uz:0,vx:0,vz:1,u0:i[0]-.5,u1:i[0]+.5,v0:i[1]-.5,v1:i[1]+.5});let{ux:n,uz:s,vx:r,vz:o,u0:a,u1:l,v0:c,v1:h}=e,u=(l-a)/2,f=(h-c)/2,d=(a+l)/2,m=(c+h)/2,x=n*d+r*m,g=s*d+o*m;return f>u&&([n,s,r,o]=[r,o,-n,-s],[u,f]=[f,u]),{cx:x,cz:g,ux:n,uz:s,vx:r,vz:o,hu:u,hv:f}}function Pl(i,e){let t=[],n=i.length/2;for(let s=0;s<n;s++){let r=Math.max(0,s-1),o=Math.min(n-1,s+1),a=i[o*2]-i[r*2],l=i[o*2+1]-i[r*2+1],c=Math.hypot(a,l)||1;a/=c,l/=c,t.push(i[s*2]-l*e,i[s*2+1]+a*e)}return t}var pi=(i,e,t)=>i<e?e:i>t?t:i,Pp=(i,e,t)=>i+(e-i)*t,Ll=(i,e,t)=>{let n=pi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Lp(i){let e=h=>{for(let u=1;u<h.length;u+=2)h[u]=-h[u]};for(let h of["buildings","roads","areas","lines"])for(let u of i[h])e(u.p);for(let h of["boundary","sea","islands"])for(let u of i[h])e(u);e(i.trees);let[t,n,s,r]=i.bounds,o=i.tile,a=i.nx,l=i.ny,c={x0:t,z0:-r,x1:s,z1:-n,w:s-t,h:r-n,T:o,nx:a,nz:l,boundary:i.boundary};return c.cx=(c.x0+c.x1)/2,c.cz=(c.z0+c.z1)/2,c.active=(h,u)=>h>=0&&u>=0&&h<a&&u<l&&i.active.charCodeAt((l-1-u)*a+h)===49,c.activeAt=(h,u)=>c.active(Math.floor((h-c.x0)/o),Math.floor((u-c.z0)/o)),c.inKommune=(h,u)=>{for(let f of i.boundary)if(bn(f,h,u))return!0;return!1},c}var Pn={motorway:{w:11,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.6},trunk:{w:10,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.4},motorway_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},trunk_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},primary:{w:8,c:"#505257",rank:7,side:2.2,edge:1,lanesMark:1},primary_link:{w:5.5,c:"#505257",rank:6,side:1.5},secondary:{w:8,c:"#525458",rank:6,side:2.2,lanesMark:1},secondary_link:{w:5.5,c:"#525458",rank:5,side:1.5},tertiary:{w:7.4,c:"#56585c",rank:5,side:2.2,lanesMark:1},tertiary_link:{w:5,c:"#56585c",rank:4,side:1.5},unclassified:{w:6.4,c:"#5a5c60",rank:4,side:1.8},residential:{w:6,c:"#5f6165",rank:3,side:1.8},living_street:{w:5,c:"#66676a",rank:3,side:0},service:{w:3.6,c:"#68696c",rank:2},cycleway:{w:2.4,c:"#716c68",rank:1},footway:{w:1.8,c:"#b5ad9d",rank:0},pedestrian:{w:4,c:"#b5ad9d",rank:0},steps:{w:1.8,c:"#9d988f",rank:0},path:{w:1.3,c:"#a79c7e",rank:0},track:{w:2.6,c:"#a79c7e",rank:0},bridleway:{w:1.6,c:"#a79c7e",rank:0}};function _s(i){let e=Pn[i.k];return e?i.lanes&&e.rank>=4?i.lanes*3.4+1:e.w:0}var Dp="#72884f",qM="#47708a",Up={industrial:"#a9a498",commercial:"#aaa69d",retail:"#aaa69d",construction:"#a8a08c",brownfield:"#9d957f",railway:"#8f897d",forest:"#4f6a3b",wood:"#4f6a3b",scrub:"#627844",heath:"#7c8650",wetland:"#5f8068",grass:"#7e9955",grassland:"#84975a",meadow:"#84975a",recreation_ground:"#7c9754",park:"#7c9754",garden:"#7f9f52",cemetery:"#7c9a52",allotments:"#7d9450",greenfield:"#98a068",farmland:"#a8a56a",farmyard:"#a39c85",village_green:"#7e9955",golf_course:"#7fa058",pitch:"#68934d",playground:"#cdbd90",parking:"#6b6c6f",pedestrian:"#b6b1a6",sand:"#d8cb9c",beach:"#d8cb9c",dune:"#cfc596",water:"#4f7c94",basin:"#4f7c94",reservoir:"#4f7c94",marina:"#4f7c94"},_u=new Set(["water","basin","reservoir","marina"]),yu=new Set(["forest","wood"]);function Hn(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.closePath()}function Ln(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1])}function qr(i,e,t,n){let s=Pn[e.k],r=Math.max(_s(e),n*1.3);if(t==="casing"){if(n>1.2)return;s.side?(Ln(i,e.p),i.strokeStyle="#a9a7a0",i.lineWidth=r+2*s.side,i.stroke(),i.strokeStyle="#8b8b87",i.lineWidth=r+.5,i.stroke()):s.shoulder?(Ln(i,e.p),i.strokeStyle="#737168",i.lineWidth=r+2*s.shoulder+1.2,i.stroke(),i.strokeStyle="#5b5d60",i.lineWidth=r+2*s.shoulder,i.stroke()):s.rank===2&&(Ln(i,e.p),i.strokeStyle="rgba(60,60,58,0.35)",i.lineWidth=r+.5,i.stroke());return}if(t==="fill"){Ln(i,e.p),i.strokeStyle=s.c,i.lineWidth=r,i.stroke(),e.k==="steps"&&n<.4&&(i.strokeStyle="rgba(70,68,62,0.6)",i.lineWidth=r,i.setLineDash([.3,.5]),i.stroke(),i.setLineDash([]));return}if(n>.6)return;i.strokeStyle="rgba(240,240,232,0.85)",i.lineCap="butt";let o=Math.max(.28,n*1.1);if(s.edge){i.lineWidth=o;for(let a of[-1,1])Ln(i,Pl(e.p,a*(r/2-.45))),i.stroke()}if(s.lanesMark){let a=e.lanes||(e.ow?1:2),l=(r-1)/a;i.lineWidth=o,i.setLineDash([3,6]);for(let c=1;c<a;c++)Ln(i,Pl(e.p,-(r-1)/2+c*l)),i.stroke();i.setLineDash([])}i.lineCap="round"}function Np(i,e,t){let n=t>4?3:t>1.5?1:0,s=e.filter(a=>Pn[a.k]&&!a.tn&&Pn[a.k].rank>=n);s.sort((a,l)=>Pn[a.k].rank-Pn[l.k].rank);let r=s.filter(a=>!a.br),o=s.filter(a=>a.br);i.lineCap="round",i.lineJoin="round";for(let a of r)qr(i,a,"casing",t);for(let a of r)qr(i,a,"fill",t);for(let a of r)qr(i,a,"mark",t);for(let a of o){let l=_s(a)+2*(Pn[a.k].side||Pn[a.k].shoulder||.6);t<1.2&&(i.lineCap="butt",Ln(i,a.p),i.strokeStyle="rgba(20,20,20,0.45)",i.lineWidth=l+3,i.stroke(),Ln(i,a.p),i.strokeStyle="#9c9a94",i.lineWidth=l+1,i.stroke(),i.lineCap="round"),qr(i,a,"casing",t),qr(i,a,"fill",t),qr(i,a,"mark",t)}}function YM(i,e,t){if(Hn(i,e),i.fillStyle=Up.pitch,i.fill(),t>.8)return;let n=xs(e);i.save(),Hn(i,e),i.clip(),i.fillStyle="rgba(255,255,255,0.07)";for(let l=-n.hu,c=0;l<n.hu;l+=6,c++)if(!(c%2)){i.beginPath();for(let[h,u]of[[l,-n.hv],[l+6,-n.hv],[l+6,n.hv],[l,n.hv]])i.lineTo(n.cx+n.ux*h+n.vx*u,n.cz+n.uz*h+n.vz*u);i.fill()}i.restore(),i.strokeStyle="rgba(245,245,238,0.9)",i.lineWidth=Math.max(.32,t*1.1);let s=1.2,r=n.hu-s,o=n.hv-s;if(r<4||o<3)return;let a=(l,c)=>[n.cx+n.ux*l+n.vx*c,n.cz+n.uz*l+n.vz*c];i.beginPath();for(let l of[a(-r,-o),a(r,-o),a(r,o),a(-r,o)])i.lineTo(l[0],l[1]);if(i.closePath(),i.stroke(),n.hu>30){i.beginPath(),i.moveTo(...a(0,-o)),i.lineTo(...a(0,o)),i.stroke(),i.beginPath(),i.arc(n.cx,n.cz,9.15,0,Math.PI*2),i.stroke();for(let l of[-1,1]){i.beginPath();for(let c of[a(l*r,-20),a(l*(r-16.5),-20),a(l*(r-16.5),20),a(l*r,20)])i.lineTo(c[0],c[1]);i.stroke()}}}function vu(i,e,t){let n=t.mpp,[s,r,o,a]=t.rect;i.fillStyle=Dp,i.fillRect(s,r,o-s,a-r),i.fillStyle=qM;for(let c of e.sea)Hn(i,c),i.fill();for(let c of e.islands)Hn(i,c),i.fillStyle=Dp,i.fill();for(let c of e.areas){if(c.k==="pitch")continue;let h=Up[c.k];if(h)if(Hn(i,c.p),i.fillStyle=h,i.fill(),c.k==="parking"&&n<.6){i.strokeStyle="#8c8b86",i.lineWidth=.5,i.stroke();let u=xs(c.p);i.save(),Hn(i,c.p),i.clip(),i.strokeStyle="rgba(235,235,228,0.55)",i.lineWidth=Math.max(.2,n);for(let f=-u.hu;f<=u.hu;f+=2.6)for(let d=-u.hv+.5;d<u.hv;d+=11.5)i.beginPath(),i.moveTo(u.cx+u.ux*f+u.vx*d,u.cz+u.uz*f+u.vz*d),i.lineTo(u.cx+u.ux*f+u.vx*(d+5),u.cz+u.uz*f+u.vz*(d+5)),i.stroke();i.restore()}else yu.has(c.k)||c.k==="scrub"?(i.strokeStyle=h+"90",i.lineWidth=3,i.lineJoin="round",i.stroke()):_u.has(c.k)&&n<1.2&&(i.strokeStyle="rgba(190,200,180,0.5)",i.lineWidth=1.2,i.lineJoin="round",i.stroke())}for(let c of e.areas)c.k==="pitch"&&YM(i,c.p,n);i.lineCap="butt",i.lineJoin="round";for(let c of e.lines)c.k==="rail_platform"&&(Ln(i,c.p),i.strokeStyle="#bbb8b0",i.lineWidth=3.2,i.stroke());for(let c of e.lines)if(!(!c.k.startsWith("rail_")||c.k==="rail_platform"||c.k==="rail_abandoned"||c.k==="rail_razed")&&(Ln(i,c.p),i.strokeStyle="#7f786c",i.lineWidth=Math.max(3.4,n*1.2),i.stroke(),n<.6)){i.strokeStyle="rgba(70,64,56,0.8)",i.lineWidth=2.5,i.setLineDash([.3,.55]),i.stroke(),i.setLineDash([]),i.strokeStyle="#3a3a3c",i.lineWidth=Math.max(.26,n);for(let h of[-.72,.72])Ln(i,Pl(c.p,h)),i.stroke()}i.lineCap="round";for(let c of e.lines)c.k.startsWith("water_")&&(Ln(i,c.p),i.strokeStyle="#4f7c94",i.lineWidth=Math.max(c.k==="water_river"?8:2.2,n),i.stroke());if(t.roofs){Np(i,e.roads,n);for(let c of e.buildings)Hn(i,c.p),i.fillStyle=c.roofCss,i.fill()}else{i.save(),i.shadowColor="rgba(0,0,0,0.5)",i.shadowBlur=2.6/n,i.fillStyle="#6f6d66";for(let c of e.buildings)Hn(i,c.p),i.fill();i.restore(),Np(i,e.roads,n)}let l=t.M;i.beginPath(),i.rect(l.x0-10,l.z0-10,l.w+20,l.h+20);for(let c of l.boundary){i.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)i.lineTo(c[h],c[h+1]);i.closePath()}i.fillStyle="rgba(14,18,24,0.42)",i.fill("evenodd"),i.strokeStyle="rgba(255,236,170,0.75)",i.lineWidth=Math.max(1.6,n*1.6),i.lineJoin="round",i.setLineDash([Math.max(8,n*6),Math.max(6,n*4)]);for(let c of l.boundary)Hn(i,c),i.stroke();i.setLineDash([])}function Op(i,e,t,n){let[s,r,o,a]=n,l=o-s,c=a-r;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,l,c),i.setTransform(1,0,0,1,-s,-r),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.fillStyle=i.strokeStyle="#ff0000",i.lineWidth=2.4;for(let d of t.buildings)Hn(i,d.p),i.fill(),i.stroke();i.strokeStyle="#00ff00";for(let d of t.roads){let m=Pn[d.k];!m||d.tn||(Ln(i,d.p),i.lineWidth=_s(d)+2*(m.side||m.shoulder||0)+1.6,i.stroke())}for(let d of t.lines)(d.k.startsWith("rail_")||d.k.startsWith("water_"))&&(Ln(i,d.p),i.lineWidth=5,i.stroke());i.fillStyle="#0000ff";for(let d of t.sea)Hn(i,d),i.fill();for(let d of t.areas)$M.has(d.k)&&(Hn(i,d.p),i.fill());e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,l,c),e.setTransform(1,0,0,1,-s,-r),e.lineJoin="round",e.fillStyle=e.strokeStyle="#fff",e.lineWidth=54;for(let d of t.buildings)d.house&&(Hn(e,d.p),e.fill(),e.stroke());let h=i.getImageData(0,0,l,c).data,u=e.getImageData(0,0,l,c).data,f=(d,m,x)=>{let g=Math.floor(m-s),p=Math.floor(x-r);return g<0||p<0||g>=l||p>=c?!0:h[(p*l+g)*4+d]>100};return{building:(d,m)=>f(0,d,m),road:(d,m)=>f(1,d,m),open:(d,m)=>f(2,d,m),nearHouse:(d,m)=>{let x=Math.floor(d-s),g=Math.floor(m-r);return x>=0&&g>=0&&x<l&&g<c&&u[(g*l+x)*4+3]>100}}}var $M=new Set(["pitch","parking","playground","pedestrian","industrial","commercial","retail","railway","grass","greenfield","grassland","recreation_ground","allotments","forest","wood","scrub","water","basin","reservoir","marina","farmland","meadow","construction","beach","sand","wetland","golf_course","heath","brownfield"]);var KM=["#d9c28e","#cba76b","#a8624a","#b46a4e","#ece7dc","#e4ded1","#c8b89d","#9a938a","#7a5a4c","#dccfb4"],ZM=["#5c4b3f","#7b6b59","#d9d4c8","#8c8c89","#4d5154","#9c5b45","#3f3a36"],JM=["#cfc6b4","#bab4a8","#a9634b","#dad6cc","#9d968b","#c3a878","#b8715a"],Fp=["#a8492f","#b3563b","#9b402c","#904b36","#a8492f","#3c3d42","#4b4c51","#303134","#6c4b3d","#5b5e64"],zp=["#56585c","#63656b","#797b7e","#4b4d51","#8d8c87"],jM=new Set(["garage","garages","carport","shed","hut","greenhouse","allotment_house","service","roof"]),QM=new Set(["school","sports_centre","sports_hall","industrial","retail","commercial","apartments","construction","warehouse","office","hospital","university","supermarket"]),Yr=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(e,t,n,s,r,o,a,l){let c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],m=n[2]-e[2],x=h*m-u*d,g=u*f-c*m,p=c*d-h*f,E=Math.hypot(x,g,p);if(!(E<1e-5)){x/=E,g/=E,p/=E,x*l[0]+g*l[1]+p*l[2]<0&&([t,n]=[n,t],[r,o]=[o,r],Array.isArray(a)&&(a=[a[0],a[2],a[1]]),x=-x,g=-g,p=-p),this.pos.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]),this.nor.push(x,g,p,x,g,p,x,g,p),this.uv.push(s[0],s[1],r[0],r[1],o[0],o[1]);for(let b=0;b<3;b++){let v=Array.isArray(a)?a[b]:a;this.col.push(v.r,v.g,v.b)}}}quad(e,t,n,s,r,o,a,l,c,h){let u=Array.isArray(c);this.tri(e,t,n,r,o,a,u?[c[0],c[1],c[2]]:c,h),this.tri(e,n,s,r,a,l,u?[c[0],c[2],c[3]]:c,h)}beam(e,t,n,s){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...r)||1;r[0]/=o,r[1]/=o,r[2]/=o;let a=[r[2],0,-r[0]],l=Math.hypot(...a);a=l<.001?[1,0,0]:a.map(m=>m/l);let c=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],h=n/2,u=[0,0],f=(m,x,g)=>[m[0]+(a[0]*x+c[0]*g)*h,m[1]+(a[1]*x+c[1]*g)*h,m[2]+(a[2]*x+c[2]*g)*h],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let[x,g]=[d[m],d[(m+1)%4]],p=[a[0]*(x[0]+g[0])+c[0]*(x[1]+g[1]),a[1]*(x[0]+g[0])+c[1]*(x[1]+g[1]),a[2]*(x[0]+g[0])+c[2]*(x[1]+g[1])];this.quad(f(e,...x),f(t,...x),f(t,...g),f(e,...g),u,u,u,u,s,p)}this.quad(f(t,-1,-1),f(t,1,-1),f(t,1,1),f(t,-1,1),u,u,u,u,s,r)}box(e,t,n,s,r,o,a,l,c=0){let h=Math.cos(a),u=Math.sin(a),f=(E,b,v)=>[e+E*h-b*u,v+E*c,t+E*u+b*h],d=s/2,m=r/2,x=n+o,g=[0,0],p=[[-d,-m],[d,-m],[d,m],[-d,m]];for(let E=0;E<4;E++){let b=p[E],v=p[(E+1)%4],O=(b[0]+v[0])/2,T=(b[1]+v[1])/2,A=[O*h-T*u,0,O*u+T*h];this.quad(f(b[0],b[1],n),f(v[0],v[1],n),f(v[0],v[1],x),f(b[0],b[1],x),g,g,g,g,l,A)}this.quad(f(-d,-m,x),f(d,-m,x),f(d,m,x),f(-d,m,x),g,g,g,g,l,[0,1,0])}mesh(e){let t=new Pt;t.setAttribute("position",new yt(this.pos,3)),t.setAttribute("normal",new yt(this.nor,3)),t.setAttribute("uv",new yt(this.uv,2)),t.setAttribute("color",new yt(this.col,3));let n=new ht(t,e);return n.castShadow=n.receiveShadow=!0,n}};function e1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f1f1f1",e.fillRect(0,0,128,128),e.fillStyle="rgba(0,0,0,0.045)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,1);for(let s=0;s<128;s+=8)for(let r=0;r<8;r++)e.fillRect(s/8%2*8+r*16,s,1,8);e.fillStyle="#d5d2c9",e.fillRect(0,118,128,10),e.fillStyle="#fbfbf8",e.fillRect(38,28,52,58);let t=e.createLinearGradient(0,32,0,82);t.addColorStop(0,"#5d7890"),t.addColorStop(1,"#27323f"),e.fillStyle=t,e.fillRect(42,32,44,50),e.fillStyle="#fbfbf8",e.fillRect(63,32,2,50),e.fillRect(42,52,44,2),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(44,50),e.lineTo(60,34),e.lineTo(62,34),e.lineTo(62,40),e.lineTo(50,50),e.fill(),e.fillStyle="#c9c6bd",e.fillRect(36,86,56,3);let n=new Kt(i);return n.wrapS=n.wrapT=dn,n.colorSpace=Et,n.anisotropy=8,n}function t1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,64,64);for(let n=0;n<2;n++){let s=n*32,r=e.createLinearGradient(0,s,0,s+32);r.addColorStop(0,"rgba(0,0,0,0.0)"),r.addColorStop(.8,"rgba(0,0,0,0.10)"),r.addColorStop(1,"rgba(0,0,0,0.34)"),e.fillStyle=r,e.fillRect(0,s,64,32),e.fillStyle="rgba(0,0,0,0.12)";for(let o=0;o<4;o++)e.fillRect(o*16+(n?8:0),s,1.5,32)}let t=new Kt(i);return t.wrapS=t.wrapT=dn,t.colorSpace=Et,t.anisotropy=8,t}var Mu=[.3,.3],Bp=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function Vp(i,e){let t=(r,o=.08)=>{let a=new $e(r),l=1+(e()-.5)*2*o;return a.r*=l,a.g*=l,a.b*=l,a},n=r=>r[e()*r.length|0],s=[];return i.forEach((r,o)=>{let a=r.p,l=xu(a);if(l<0){let x=[];for(let g=a.length-2;g>=0;g-=2)x.push(a[g],a[g+1]);a=x,l=-l}if(l<3)return;let c=xs(a),h=r.t,u=h==="church"||h==="chapel"||h==="cathedral",f=jM.has(h)||h==="yes"&&l<42,d=c.hv*2<=13.5,m={windows:!1,gabled:!1,parapet:0,floors:1};if(u)Object.assign(m,{wallH:7.5,gabled:!0,roofH:Math.min(c.hv*1.15,6.5),wallCol:t("#efeadf",.02),roofCol:t("#a8492f",.03)});else if(f){let x=h==="carport"||h==="garage"||h==="garages"||h==="roof"||h==="service";Object.assign(m,{wallH:h==="carport"?2.3:2.5+e()*.3,gabled:!x,roofH:Math.min(c.hv*.5,1.1),wallCol:h==="greenhouse"?t("#bcd6d2",.03):t(n(ZM)),roofCol:h==="greenhouse"?t("#cfe6e2",.03):t(n(x?zp:Fp.slice(5)),.1)})}else if(QM.has(h)||l>900||!d&&l>420){let x=r.lv?Math.min(r.lv,20):l>1800||e()<.4?2:1;Object.assign(m,{floors:x,wallH:x*(x>4?2.9:3.4)+.4,windows:!0,parapet:.45,wallCol:t(n(JM)),trimCol:t("#8f8d87",.05),roofCol:t(n(zp),.06)})}else{let x=r.lv?Math.min(r.lv,5):e()<.16?2:1;Object.assign(m,{floors:x,wallH:x*2.9+.3,windows:!0,gabled:!0,roofH:Math.min(Math.max(c.hv*.72,1.2),4.4),wallCol:t(n(KM)),roofCol:t(n(Fp),.07)})}r.h&&!u&&r.h<120&&(m.wallH=Math.max(2.3,r.h-(m.gabled?m.roofH:0))),Bp(r.c)&&(m.wallCol=t(r.c,.02)),Bp(r.rc)&&(m.roofCol=t(r.rc,.02)),s.push({p:a,area:l,box:c,o:m,isChurch:u,house:!f,seed:1e3+o,roofCss:"#"+m.roofCol.getHexString()})}),s}function bu(i,e,t){let n=(a,l)=>(a-t.cx)*t.vx+(l-t.cz)*t.vz,r=[],o=i.length/2;for(let a=0;a<o;a++){let l=i[a*2],c=i[a*2+1],h=(a+1)%o,u=i[h*2],f=i[h*2+1],d=n(l,c),m=n(u,f);if(!(r.length&&Math.hypot(r[r.length-1].x-l,r[r.length-1].z-c)<.02)&&(r.push({x:l,z:c,v:d}),e.gabled&&(d>.02&&m<-.02||d<-.02&&m>.02))){let x=d/(d-m);r.push({x:l+(u-l)*x,z:c+(f-c)*x,v:0})}}return r}function Gp(i){let{p:e,o:t,box:n}=i;if(!t.windows)return[];let s=bu(e,t,n),r=s.length,o=[];if(r<3)return o;let a=t.wallH/t.floors;for(let l=0;l<r;l++){let c=s[l],h=s[(l+1)%r],u=h.x-c.x,f=h.z-c.z,d=Math.hypot(u,f);if(d<2.3)continue;let m=Math.max(1,Math.round(d/3.3)),x=f/d,g=-u/d;for(let p=0;p<m;p++){let E=(p+.5)/m,b=E*d;if(b<1.2||d-b<1.2)continue;let v=c.x+u*E,O=c.z+f*E,T=v-x*.5,A=O-g*.5;bn(e,T,A)&&o.push({x:T,z:A,wx:v,wz:O,nx:x,nz:g,w:.344*d/m,h:.39*a,y:.555*a,taken:null})}}return o}function kp(i,e,t,n){let{win:s,plain:r,roof:o}=i,a=(p,E)=>(p-n.cx)*n.vx+(E-n.cz)*n.vz,l=(p,E)=>(p-n.cx)*n.ux+(E-n.cz)*n.uz,c=Math.max(n.hv,.01),h=p=>t.gabled?Math.max(0,t.roofH*(1-Math.abs(p)/c)):0,u=.02,f=bu(e,t,n),d=f.length;if(d<3)return;let m=t.wallH,x=[0,0];for(let p=0;p<d;p++){let E=f[p],b=f[(p+1)%d],v=b.x-E.x,O=b.z-E.z,T=Math.hypot(v,O);if(T<.02)continue;let A=[O/T,0,-v/T],L=[E.x,0,E.z],w=[b.x,0,b.z],M=[E.x,m,E.z],I=[b.x,m,b.z];if(t.windows){let F=T<2.3?0:Math.max(1,Math.round(T/3.3)),W=F?0:.04,K=F||.04;s.quad(L,w,I,M,[W,0],[K,0],[K,t.floors],[W,t.floors],t.wallCol,A)}else r.quad(L,w,I,M,x,x,x,x,t.wallCol,A);let V=m+h(E.v),H=m+h(b.v);if((V>m+.01||H>m+.01)&&r.quad(M,I,[b.x,H,b.z],[E.x,V,E.z],x,x,x,x,t.wallCol,A),t.parapet){let F=m+t.parapet;r.quad(M,I,[b.x,F,b.z],[E.x,F,E.z],x,x,x,x,t.trimCol,A)}}let g=[0,1,0];if(t.gabled){let p=Math.sqrt(1+(t.roofH/c)**2);for(let E of[1,-1]){let b=f.filter(O=>E*O.v>=-1e-4);if(b.length<3)continue;let v=Gi.triangulateShape(b.map(O=>new Te(O.x,O.z)),[]);for(let O of v){let T=O.map(w=>b[w]),A=T.map(w=>[w.x,m+h(w.v),w.z]),L=T.map(w=>[l(w.x,w.z)/.9,Math.abs(w.v)*p/.9]);o.tri(A[0],A[1],A[2],L[0],L[1],L[2],t.roofCol,g)}}}else{let p=m+(t.parapet?.05:0),E=Gi.triangulateShape(f.map(b=>new Te(b.x,b.z)),[]);for(let b of E){let v=b.map(O=>[f[O].x,p,f[O].z]);o.tri(v[0],v[1],v[2],Mu,Mu,Mu,t.roofCol,g)}}}function n1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#d8d4cf",e.fillRect(0,0,128,128);let t=9,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<260;r++){let o=e.createRadialGradient(0,0,0,0,0,1),a=n()<.6?0:255,l=.05+n()*.16;o.addColorStop(0,`rgba(${a},${a},${a},${l})`),o.addColorStop(1,`rgba(${a},${a},${a},0)`);let c=n()*128,h=n()*128,u=3+n()*18;e.save(),e.translate(c,h),e.scale(u,u*(.4+n()*1.2)),e.fillStyle=o,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=1;for(let r=0;r<14;r++){let o=n()*128,a=n()*128;e.beginPath(),e.moveTo(o,a);for(let l=0;l<5;l++)o+=(n()-.5)*22,a+=n()*14,e.lineTo(o,a);e.stroke()}let s=new Kt(i);return s.wrapS=s.wrapT=dn,s.colorSpace=Et,s.anisotropy=8,s}function Wp(){return{win:new Ft({map:e1(),vertexColors:!0,roughness:.9,metalness:0}),plain:new Ft({vertexColors:!0,roughness:.92,metalness:0,side:sn}),roof:new Ft({map:t1(),vertexColors:!0,roughness:.82,metalness:0,side:sn}),ruin:new Ft({map:n1(),vertexColors:!0,roughness:1,metalness:0,side:sn})}}var Ii=new $e("#141110"),Hp=new $e("#2e2a27");function i1(i,e,t){let{p:n,o:s,box:r,area:o}=e,a=s.wallH,l=.3,c=a/s.floors,h=bu(n,{gabled:!1},r),u=h.length;if(u<3)return;let f=s.wallCol.clone().multiplyScalar(.5).lerp(Ii,.3),d=F=>f.clone().lerp(Ii,Math.min(1,F/(a*.6)+.15)),m=Ii.clone().multiplyScalar(.8),x=t()*9,g=t()*9,p=[0,1,0],E=[0,-1,0],b=(F,W)=>{let K=.64+.22*Math.sin(F*.29+x)+.15*Math.sin(F*.93+g)+(t()-.5)*.25;return W&&(K=Math.max(K,.82+t()*.18)),a*Math.min(1,Math.max(.1,K))},v=0;for(let F=0;F<u;F++){let W=h[F],K=h[(F+1)%u],fe=K.x-W.x,ie=K.z-W.z,Se=Math.hypot(fe,ie);if(Se<.05)continue;let Pe=fe/Se,Ee=ie/Se,Be=Ee,qe=-Pe,re=(ve,ge,Ve)=>[W.x+Pe*ve+Be*ge,Ve,W.z+Ee*ve+qe*ge],z=s.windows&&Se>=2.3?Math.max(1,Math.round(Se/3.3)):0,le=[],he=[0,Se];for(let ve=0;ve<z;ve++){let ge=(ve+.5)/z*Se,Ve=.172*Se/z;le.push([ge-Ve,ge+Ve]),he.push(ge-Ve,ge+Ve)}he.sort((ve,ge)=>ve-ge);let we=[];for(let ve=0;ve<he.length-1;ve++){let ge=he[ve],Ve=he[ve+1],Z=Math.max(1,Math.ceil((Ve-ge)/1.3));for(let me=0;me<Z;me++)we.push([ge+(Ve-ge)*me/Z,ge+(Ve-ge)*(me+1)/Z])}for(let[ve,ge]of we){if(ge-ve<.02)continue;let Ve=(ve+ge)/2,me=[[0,b(v+Ve,Ve<1||Se-Ve<1)]];if(le.some(D=>Ve>D[0]&&Ve<D[1]))for(let D=0;D<s.floors;D++){let be=D*c+.36*c,pe=D*c+.75*c,ee=[];for(let[X,ne]of me){if(pe<=X||be>=ne){ee.push([X,ne]);continue}be>X&&ee.push([X,be]),pe<ne&&ee.push([pe,ne])}me=ee}for(let[D,be]of me){if(be-D<.06)continue;let pe=d(D),ee=d(be),X=(C,S)=>[C/3,S/3];i.quad(re(ve,0,D),re(ge,0,D),re(ge,0,be),re(ve,0,be),X(v+ve,D),X(v+ge,D),X(v+ge,be),X(v+ve,be),[pe,pe,ee,ee],[Be,0,qe]),i.quad(re(ve,-l,D),re(ge,-l,D),re(ge,-l,be),re(ve,-l,be),X(v+ve,D),X(v+ge,D),X(v+ge,be),X(v+ve,be),m,[-Be,0,-qe]);let ne=X(v+ve,0),se=X(v+ge,.1);i.quad(re(ve,0,be),re(ge,0,be),re(ge,-l,be),re(ve,-l,be),ne,se,se,ne,Ii,p),D>.01&&i.quad(re(ve,0,D),re(ge,0,D),re(ge,-l,D),re(ve,-l,D),ne,se,se,ne,Ii,E),i.quad(re(ve,0,D),re(ve,-l,D),re(ve,-l,be),re(ve,0,be),ne,se,se,ne,[pe,pe,ee,ee],[-Pe,0,-Ee]),i.quad(re(ge,0,D),re(ge,-l,D),re(ge,-l,be),re(ge,0,be),ne,se,se,ne,[pe,pe,ee,ee],[Pe,0,Ee])}}v+=Se}let O=Gi.triangulateShape(h.map(F=>new Te(F.x,F.z)),[]);for(let F of O){let W=F.map(K=>[h[K].x,.08,h[K].z]);i.tri(W[0],W[1],W[2],[W[0][0]/3,W[0][2]/3],[W[1][0]/3,W[1][2]/3],[W[2][0]/3,W[2][2]/3],Hp,p)}let T=mn(n),A=Math.atan2(r.uz,r.ux),L=()=>{for(let F=0;F<12;F++){let W=T.x0+t()*(T.x1-T.x0),K=T.z0+t()*(T.z1-T.z0);if(bn(n,W,K))return[W,K]}return[r.cx,r.cz]},w=s.roofCol.clone().multiplyScalar(.35).lerp(Ii,.4),M=s.wallCol.clone().multiplyScalar(.3).lerp(Ii,.4),I=[Ii,Hp,w,M,Ii],V=Math.min(70,Math.round(o/4));for(let F=0;F<V;F++){let[W,K]=L(),fe=t()<.25;i.box(W,K,-.1+t()*.25,(fe?1.6:.5)+t()*1.4,.4+t()*(fe?1.6:.8),.15+t()*(fe?.9:.45),A+t()*6.28,I[t()*I.length|0],(t()-.5)*.5)}let H=Math.min(14,3+Math.round(o/20));for(let F=0;F<H;F++){let[W,K]=L(),fe=t()*6.28,ie=2.5+t()*Math.min(5,Math.max(r.hu,r.hv)),Se=t()<.55,Pe=W+Math.cos(fe)*ie,Ee=K+Math.sin(fe)*ie,Be=Se?Math.min(a*.8,.8+t()*a*.6):.2+t()*.3,qe=bn(n,Pe,Ee)?[Pe,Be,Ee]:[W+Math.cos(fe)*ie*.5,Be,K+Math.sin(fe)*ie*.5];i.beam([W,.15+t()*.2,K],qe,.2+t()*.12,Ii)}}var s1=[.012,.01,.009];function $r(i,e){if(i.char=e,!!i.refs)for(let t of i.refs){let n=t.attr.array;t.orig||(t.orig=n.slice(t.s,t.e));for(let s=0;s<t.orig.length;s++)n[t.s+s]=t.orig[s]+(s1[s%3]-t.orig[s])*e;t.attr.clearUpdateRanges(),t.attr.addUpdateRange(t.s,t.e-t.s),t.attr.needsUpdate=!0}}function Su(i,e){let t={win:new Yr,plain:new Yr,roof:new Yr,ruin:new Yr},n=[];for(let o of i){let{p:a,o:l,box:c,area:h}=o,u=Ci(o.seed),f=(m,x)=>{let g=new $e(m),p=1+(u()-.5)*2*x;return g.r*=p,g.g*=p,g.b*=p,g};if(o.ruin){if(i1(t.ruin,o,Ci(o.seed*7+3)),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,x=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*x,p=c.cz+c.uz*m+c.vz*x;bn(a,g,p)&&t.ruin.box(g,p,0,.75,.6,l.wallH+l.roofH*(1-Math.abs(x)/c.hv)+.85,Math.atan2(c.uz,c.ux),f("#2a1c17",.1))}o.refs=null;continue}let d={win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length};if(kp(t,a,l,c),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,x=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*x,p=c.cz+c.uz*m+c.vz*x;if(bn(a,g,p)){let E=l.wallH+l.roofH*(1-Math.abs(x)/c.hv);t.plain.box(g,p,E-.9,.75,.6,1.75,Math.atan2(c.uz,c.ux),f(u()<.5?"#8a4a38":"#cfcabd",.08))}}if(o.isChurch&&c.hu>8){let m=c.ux<0?1:-1,x=Math.min(c.hv*2*.95,8),g=c.hu-x/2,p=c.cx+c.ux*m*g,E=c.cz+c.uz*m*g,b=x/2,v=[];for(let[T,A]of[[-b,-b],[b,-b],[b,b],[-b,b]])v.push(p+c.ux*T+c.vx*A,E+c.uz*T+c.vz*A);let O=xu(v)<0?[v[6],v[7],v[4],v[5],v[2],v[3],v[0],v[1]]:v;kp(t,O,{wallH:15,gabled:!0,roofH:4.2,windows:!1,wallCol:l.wallCol,roofCol:l.roofCol,parapet:0,floors:1},xs(O))}if(!l.gabled&&l.parapet&&h>350){let m=mn(a),x=Math.min(9,Math.floor(h/260)),g=Math.atan2(c.uz,c.ux);for(let p=0,E=0;p<x&&E<60;E++){let b=m.x0+u()*(m.x1-m.x0),v=m.z0+u()*(m.z1-m.z0);if(!bn(a,b,v))continue;let O=!0;for(let[T,A]of[[3,0],[-3,0],[0,3],[0,-3]])bn(a,b+T,v+A)||(O=!1);O&&(u()<.5?t.plain.box(b,v,l.wallH,1.6+u()*1.8,1.4+u()*1.2,.8+u()*.7,g,f("#b4b6b8",.08)):t.plain.box(b,v,l.wallH,2.2,2.2,.35,g,f("#9fc0cf",.05)),p++)}}n.push([o,d,{win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length}])}let s=new Xt,r={};for(let o of["win","plain","roof","ruin"])t[o].pos.length&&s.add(r[o]=t[o].mesh(e[o]));for(let[o,a,l]of n){o.refs=[];for(let c of["win","plain","roof"])l[c]>a[c]&&o.refs.push({attr:r[c].geometry.getAttribute("color"),s:a[c],e:l[c]});o.char&&$r(o,o.char)}return s}function Dn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Xp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Xp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new kt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Eu(i,e){if(e===dp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xo||e===Al){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Dl=(i,e,t)=>{let n=Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)};function qt(i,e,{jitter:t=0,shadeY:n=0,wobble:s=0}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position;if(s)for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h),d=o.getZ(h),m=1+(Dl(u,f,d)-.5)*s;o.setXYZ(h,u*m,f*(1+(Dl(d,u,f)-.5)*s),d*m)}r.computeVertexNormals();let a=new $e(e),l=new Float32Array(o.count*3),c=r.attributes.normal;for(let h=0;h<o.count;h+=3){let f=(1+(c.getY(h)+c.getY(h+1)+c.getY(h+2))/3*n)*(1+(Dl(o.getX(h),o.getY(h),o.getZ(h))-.5)*t);for(let d=0;d<3;d++)l.set([a.r*f,a.g*f,a.b*f],(h+d)*3)}return r.setAttribute("color",new kt(l,3)),r}function r1(){let i=[qt(new In(.16,.3,2.8,5,1,!0).translate(0,1.4,0),"#584232",{jitter:.15})];i.push(qt(new Ai(2.2,1).scale(1,.86,1).translate(0,4.2,0),"#4d7733",{jitter:.24,shadeY:.3,wobble:.24}));for(let[e,t,n,s]of[[1.3,3.5,.6,1.5],[-1.1,3.6,-.8,1.6],[-.2,3.4,1.3,1.35]])i.push(qt(new Ai(s,0).scale(1,.86,1).translate(e,t,n),"#4d7733",{jitter:.24,shadeY:.3,wobble:.2}));return Dn(i)}function o1(){return Dn([qt(new In(.14,.24,2.4,4,1,!0).translate(0,1.2,0),"#584232",{jitter:.15}),qt(new Ai(2,1).scale(1,.92,1).translate(0,3.7,0),"#52803a",{jitter:.26,shadeY:.3,wobble:.3})])}function a1(){return Dn([qt(new In(.16,.26,3,4,1,!0).translate(0,1.5,0),"#4f3d2e",{jitter:.15}),qt(new Ai(2.3,0).scale(1,.95,1).translate(0,4.6,0),"#44702f",{jitter:.26,shadeY:.3,wobble:.3}),qt(new Ai(1.7,0).scale(1,.9,1).translate(1.1,3.6,.7),"#44702f",{jitter:.26,shadeY:.3,wobble:.3})])}function l1(){let i=[qt(new In(.14,.24,1.6,4,1,!0).translate(0,.8,0),"#4f3b2c",{jitter:.15})];for(let[e,t,n]of[[2.2,1.7,2.6],[3.7,1.3,2.4],[5.1,.85,2.2]])i.push(qt(new pl(t,n,6,1,!0).translate(0,e,0),"#345a32",{jitter:.2,shadeY:.2}));return Dn(i)}function c1(){return Dn([qt(new Ai(1,0).scale(1,.75,1).translate(0,.55,0),"#4c7234",{jitter:.25,shadeY:.3,wobble:.3}),qt(new Ai(.7,0).scale(1,.8,1).translate(.75,.42,.3),"#4c7234",{jitter:.25,shadeY:.3,wobble:.3})])}function Kp(i,e){let t=new zo;return i.forEach(([n,s],r)=>r?t.lineTo(n,s):t.moveTo(n,s)),new ml(t,{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function h1(){return Dn([qt(Kp([[-2.12,.3],[2.12,.3],[2.18,.6],[2.04,.8],[.8,.9],[-1.6,.92],[-2.1,.86],[-2.18,.6]],1.8),"#ffffff",{shadeY:.12}),qt(new on(1.42,.06,1.3).translate(0,1.42,-.62),"#ffffff",{shadeY:.12})])}function u1(){let i=[qt(Kp([[.82,.89],[-1.6,.91],[-1.34,1.4],[.06,1.41]],1.6),"#1c2731",{shadeY:-.25}),qt(new on(1.84,.2,.16).translate(0,.42,2.17),"#2a2b2d"),qt(new on(1.84,.2,.16).translate(0,.42,-2.17),"#2a2b2d"),qt(new on(1.6,.18,3.9).translate(0,.22,0),"#1a1a1b")];for(let e of[-.6,.6])i.push(qt(new on(.42,.12,.06).translate(e,.66,2.16),"#f4f0dc")),i.push(qt(new on(.38,.12,.06).translate(e,.68,-2.17),"#b3201c"));for(let[e,t]of[[.8,1.35],[-.8,1.35],[.8,-1.38],[-.8,-1.38]])i.push(qt(new In(.34,.34,.24,10).rotateZ(Math.PI/2).translate(e,.34,t),"#161616")),i.push(qt(new In(.17,.17,.25,8).rotateZ(Math.PI/2).translate(e*1.005,.34,t),"#8c9094"));return Dn(i)}var Cu={value:0};function f1(i){return i.onBeforeCompile=e=>{e.uniforms.windTime=Cu,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float windTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float swayH = max( 0.0, transformed.y - 1.6 );
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.071 + ip.z * 0.053;
  float gust = 0.6 + 0.4 * sin( windTime * 0.23 + ip.x * 0.004 );
  transformed.x += ( sin( windTime * 1.35 + ph ) * 0.03 + sin( windTime * 3.1 + ph * 2.7 ) * 0.008 ) * swayH * gust;
  transformed.z += cos( windTime * 1.1 + ph * 1.3 ) * 0.02 * swayH * gust;
#endif`)},i.customProgramCacheKey=()=>"sway",i}function Zp(){return{leafy:r1(),small:o1(),forest:a1(),conifer:l1(),bush:c1(),car:h1(),carTrim:u1(),hedge:qt(new on(1,1,1),"#3f6630",{jitter:.1,shadeY:.15}),green:f1(new Ft({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0})),paintwork:new Ft({vertexColors:!0,roughness:.4,metalness:.3,flatShading:!0}),trim:new Ft({vertexColors:!0,roughness:.35,metalness:.2,flatShading:!0})}}var qp=["#e8e8e6","#c9ccd0","#2a2c30","#8d9196","#1f3554","#7e1f1f","#5d6268","#f2f2f0","#3b4a3f","#b8b19f","#274a6b"],d1=new Set(["residential","unclassified","tertiary","living_street"]),wu=new Mn,Tu=new N(0,1,0),Au=new N,Ru=new N,Yp=new ct,$p=new $e;function ys(i,e,t,n,s,r){if(!t.length)return;let o=new Br(e,n,t.length);for(let a=0;a<t.length;a++)s(t[a],Yp),o.setMatrixAt(a,Yp),r(t[a],$p),o.setColorAt(a,$p);o.castShadow=o.receiveShadow=!0,o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),i.add(o)}function Jp(i,e,t,n){let[s,r,o,a]=i,l=[],c=[],h=[],u=[],f=[],d=[],m=[],x=(T,A)=>T>=s&&T<o&&A>=r&&A<a,g=(T,A,L)=>t.building(T,A)||t.building(T+L,A)||t.building(T-L,A)||t.building(T,A+L)||t.building(T,A-L),p=(T,A,L)=>t.road(T,A)||t.road(T+L,A)||t.road(T-L,A)||t.road(T,A+L)||t.road(T,A-L),E=(T,A,L,w)=>T.push({x:A,z:L,s:w,rot:n()*Math.PI*2,tint:n(),sq:.85+n()*.35});for(let T=0;T<e.trees.length;T+=2)E(l,e.trees[T],e.trees[T+1],1.1+n()*.5);for(let T of e.lines){if(T.k!=="tree_row")continue;let A=0;for(let L=0;L+3<T.p.length;L+=2){let w=T.p[L],M=T.p[L+1],I=T.p[L+2]-w,V=T.p[L+3]-M,H=Math.hypot(I,V);if(H<.01)continue;let F=A;for(;F<H;F+=8){let W=w+I*F/H,K=M+V*F/H;x(W,K)&&E(l,W,K,1.1+n()*.4)}A=F-H}}for(let T of e.areas){let A=yu.has(T.k),L=T.k==="scrub";if(!A&&!L)continue;let w=mn(T.p),M=Math.max(w.x0,s),I=Math.min(w.x1,o),V=Math.max(w.z0,r),H=Math.min(w.z1,a);if(I<=M||H<=V)continue;let F=(I-M)*(H-V)/(A?62:30);for(let W=0;W<F;W++){let K=M+n()*(I-M),fe=V+n()*(H-V);!bn(T.p,K,fe)||g(K,fe,2)||p(K,fe,1)||(A?(n()<.18?E(u,K,fe,1.2+n()*.9):E(h,K,fe,1.15+n()*1),n()<.22&&E(f,K+n()*3,fe+n()*3,.9+n()*.9)):n()<.25?E(c,K,fe,.6+n()*.5):E(f,K,fe,.8+n()*1.1))}}let b=new Set,v=(o-s)*(a-r)/62;for(let T=0;T<v;T++){let A=s+n()*(o-s),L=r+n()*(a-r);if(!t.nearHouse(A,L)||t.open(A,L)||g(A,L,2.5)||p(A,L,1.5))continue;let w=Math.floor(A/3.5)+","+Math.floor(L/3.5);if(b.has(w))continue;b.add(w);let M=n();M<.42?E(f,A,L,.7+n()*.9):M<.8?E(c,A,L,.55+n()*.65):M<.9?E(l,A,L,.75+n()*.55):E(u,A,L,.6+n()*.6)}for(let T of e.lines)if(T.k==="hedge")for(let A=0;A+3<T.p.length;A+=2){let L=T.p[A],w=T.p[A+1],M=T.p[A+2],I=T.p[A+3];x((L+M)/2,(w+I)/2)&&d.push({x:(L+M)/2,z:(w+I)/2,len:Math.hypot(M-L,I-w),ang:Math.atan2(-(I-w),M-L),tint:n(),h:1.6,w:1.3})}for(let T of e.roads){if(!d1.has(T.k)||T.tn||T.br)continue;let A=_s(T)/2+(Pn[T.k].side||0)+2;for(let L of[-1,1]){let w=0,M=1.1+n()*.7,I=0;for(let V=0;V+3<T.p.length;V+=2){let H=T.p[V],F=T.p[V+1],W=T.p[V+2]-H,K=T.p[V+3]-F,fe=Math.hypot(W,K);if(fe<1)continue;let ie=-K/fe*L,Se=W/fe*L,Pe=Math.max(1,Math.round(fe/4));for(let Ee=0;Ee<Pe;Ee++){let Be=(Ee+.5)/Pe,qe=H+W*Be+ie*A,re=F+K*Be+Se*A;if(I<=0&&(I=3+(n()*6|0),w=n()<.75?1:2,M=1+n()*.9,n()<.22&&(w+=6)),I--,w>0&&I<w||!x(qe,re)||t.open(qe,re)||t.road(qe,re)||g(qe,re,1)||t.road(qe+ie*3,re+Se*3))continue;let z=!1;for(let le of[5,10,15,20,26])if(t.building(qe+ie*le,re+Se*le)){z=!0;break}z&&d.push({x:qe,z:re,len:fe/Pe-.8,ang:Math.atan2(-K,W),tint:n(),h:M,w:.9+n()*.3})}}}}let O=(T,A,L)=>m.push({x:T,z:A,ang:L+(n()<.5?Math.PI:0)+(n()-.5)*.06,c:qp[n()*qp.length|0]});for(let T of e.areas){if(T.k!=="parking")continue;let A=xs(T.p);if(!(A.hu>400))for(let L=-A.hv+3;L<A.hv-2;L+=11.5)for(let w=-A.hu+1.6;w<A.hu-1;w+=2.6){let M=A.cx+A.ux*w+A.vx*L,I=A.cz+A.uz*w+A.vz*L;x(M,I)&&(Dl(Math.round(M*2),3,Math.round(I*2))>.5||!bn(T.p,M,I)||t.road(M,I)||t.building(M,I)||O(M,I,Math.atan2(A.vx,A.vz)))}}for(let T of e.roads){if(T.k!=="residential"||T.tn||T.br)continue;let A=_s(T)/2-1.05,L=6+n()*30;for(let w=0;w+3<T.p.length;w+=2){let M=T.p[w],I=T.p[w+1],V=T.p[w+2]-M,H=T.p[w+3]-I,F=Math.hypot(V,H);if(!(F<.01)){for(;L<F;){let W=n()<.5?1:-1,K=M+V*L/F+-H/F*A*W,fe=I+H*L/F+V/F*A*W;x(K,fe)&&!t.building(K,fe)&&O(K,fe,Math.atan2(V,H)),L+=14+n()*46}L-=F}}}return{leafy:l,small:c,forest:h,conifer:u,bushes:f,hedges:d,cars:m}}function jp(i){let e=[];for(let t of i.hedges){let n=Math.cos(t.ang)*(t.len+.8)/2,s=-Math.sin(t.ang)*(t.len+.8)/2;e.push(t.x-n,t.z-s,t.x+n,t.z+s,1)}for(let t of i.cars){let n=Math.sin(t.ang)*2.15,s=Math.cos(t.ang)*2.15,r=Math.cos(t.ang)*.9,o=-Math.sin(t.ang)*.9;e.push(t.x-n,t.z-s,t.x+n,t.z+s,2,t.x-r,t.z-o,t.x+r,t.z+o,2)}return new Float32Array(e)}function Qp(i,e){let{leafy:t,small:n,forest:s,conifer:r,bushes:o,hedges:a,cars:l}=i,c=new Xt,h=(d,m)=>m.compose(Au.set(d.x,0,d.z),wu.setFromAxisAngle(Tu,d.rot),Ru.set(d.s,d.s*d.sq,d.s)),u=(d,m)=>m.setRGB(.72+d.tint*.5,.82+d.tint*7%1*.26,.6+d.tint*13%1*.45);ys(c,e.leafy,t,e.green,h,u),ys(c,e.small,n,e.green,h,u),ys(c,e.forest,s,e.green,h,u),ys(c,e.conifer,r,e.green,h,u),ys(c,e.bush,o,e.green,h,u),ys(c,e.hedge,a,e.green,(d,m)=>m.compose(Au.set(d.x,d.h/2,d.z),wu.setFromAxisAngle(Tu,d.ang),Ru.set(d.len+.8,d.h,d.w)),u);let f=(d,m)=>m.compose(Au.set(d.x,0,d.z),wu.setFromAxisAngle(Tu,d.ang),Ru.set(1,1,1));return ys(c,e.car,l,e.paintwork,f,(d,m)=>m.set(d.c)),ys(c,e.carTrim,l,e.trim,f,(d,m)=>m.setRGB(1,1,1)),c}var Nl=34,qo=30,Iu=26e6,Yo=170;function em(i,e,t){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");if(t){s.fillStyle="#808080",s.fillRect(0,0,e,e);for(let o=0;o<t;o++){let a=i()*e,l=i()*e,c=e*(.04+i()*i()*.2),h=i()<.5;for(let u of[-e,0,e])for(let f of[-e,0,e]){let d=s.createRadialGradient(a+u,l+f,0,a+u,l+f,c);d.addColorStop(0,h?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),d.addColorStop(1,h?"rgba(255,255,255,0)":"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(a+u-c,l+f-c,c*2,c*2)}}}else{let o=s.createImageData(e,e);for(let a=0;a<o.data.length;a+=4){let l=128+(i()-.5)*150*(i()<.08?1.6:1);o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0)}let r=new Kt(n);return r.wrapS=r.wrapT=dn,r.anisotropy=8,r}function p1(i,e=512){let t=c=>{let h=document.createElement("canvas");h.width=h.height=e;let u=h.getContext("2d");return u.fillStyle="#808080",u.fillRect(0,0,e,e),c(u),u.getImageData(0,0,e,e).data},n=(c,h)=>{for(let u of[-e,0,e])for(let f of[-e,0,e])c.save(),c.translate(u,f),h(),c.restore()},s=t(c=>{c.lineCap="round";for(let h=0;h<9e3;h++){let u=i()*e,f=i()*e,d=-Math.PI/2+(i()-.5)*1.6,m=3+i()*7,x=i()<.5?0:255;c.strokeStyle=`rgba(${x},${x},${x},${.18+i()*.22})`,c.lineWidth=1+i()*1.2,n(c,()=>{c.beginPath(),c.moveTo(u,f),c.lineTo(u+Math.cos(d)*m,f+Math.sin(d)*m),c.stroke()})}}),r=t(c=>{for(let h=0;h<70;h++){let u=i()*e,f=i()*e,d=e*(.02+i()*.09),m=i()<.5?0:255;n(c,()=>{let x=c.createRadialGradient(u,f,0,u,f,d);x.addColorStop(0,`rgba(${m},${m},${m},0.35)`),x.addColorStop(1,`rgba(${m},${m},${m},0)`),c.fillStyle=x,c.fillRect(u-d,f-d,d*2,d*2)})}}),o=new ImageData(e,e);for(let c=0;c<o.data.length;c+=4){let h=i(),u=128+(i()-.5)*70+(h<.04?70:h>.97?-60:0);o.data[c]=s[c],o.data[c+1]=u,o.data[c+2]=r[c],o.data[c+3]=255}let a=document.createElement("canvas");a.width=a.height=e,a.getContext("2d").putImageData(o,0,0);let l=new Kt(a);return l.wrapS=l.wrapT=dn,l.anisotropy=8,l}function tm(i,e,t,n,s){let r=t.T,o=n.capabilities.getMaxAnisotropy(),a=Vp(e.buildings,s),l=e.areas.map(z=>{let le=mn(z.p);return{p:z.p,k:z.k,bb:le,size:(le.x1-le.x0)*(le.z1-le.z0)}}).sort((z,le)=>le.size-z.size),c=em(s,256,0),h=em(s,256,260),u=p1(s);function f(z,le,he,we,ve){let ge=new Ft({map:z,roughness:.96,metalness:0}),Ve=new wt(le,he,we,ve);return ge.onBeforeCompile=Z=>{Z.uniforms.detailMap={value:c},Z.uniforms.mottleMap={value:h},Z.uniforms.surfaceMap={value:u},Z.uniforms.groundRect={value:Ve},Z.fragmentShader=Z.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform sampler2D detailMap;
uniform sampler2D mottleMap;
uniform sampler2D surfaceMap;
uniform vec4 groundRect;`).replace("#include <map_fragment>",`#include <map_fragment>
  vec2 gw = groundRect.xy + vec2( vMapUv.x, 1.0 - vMapUv.y ) * groundRect.zw;
  // hvilken slags flade er det? Afg\xF8res af kortets farve: gr\xF8nt = gr\xE6s, m\xF8rk og gr\xE5t = asfalt
  vec3 base = diffuseColor.rgb;
  float hi = max( base.r, max( base.g, base.b ) ), lo = min( base.r, min( base.g, base.b ) );
  float grassK = smoothstep( 0.02, 0.06, base.g - max( base.r, base.b ) );
  float asphaltK = ( 1.0 - smoothstep( 0.025, 0.06, hi - lo ) ) * ( 1.0 - smoothstep( 0.13, 0.22, hi ) );
  vec4 sg = texture2D( surfaceMap, gw * 0.22 );                        // gr\xE6sstr\xE5: \xE9t m\xF8nster pr. 4,5 m
  vec4 sa = texture2D( surfaceMap, gw.yx * 0.31 + 0.37 );               // asfaltkorn: drejet, s\xE5 det ikke f\xF8lger gr\xE6sset
  float dry = smoothstep( 0.5, 0.75, texture2D( mottleMap, gw * 0.021 + 0.5 ).r );
  vec3 grassCol = base * ( 0.74 + 0.52 * sg.r ) * ( 0.9 + 0.2 * sg.b );
  grassCol = mix( grassCol, grassCol * vec3( 1.16, 1.06, 0.78 ), dry * 0.7 );   // t\xF8rre, gullige pletter
  vec3 asphaltCol = base * ( 0.86 + 0.28 * sa.g ) * ( 0.9 + 0.2 * sa.b );
  diffuseColor.rgb = mix( mix( base, asphaltCol, asphaltK ), grassCol, grassK );
  diffuseColor.rgb *= ( 0.8 + 0.4 * texture2D( detailMap, gw * 0.14 ).r ) * ( 0.84 + 0.32 * texture2D( mottleMap, gw * 0.0057 ).r );`)},ge.customProgramCacheKey=()=>"ground",ge}let d=new Array(t.nx*t.nz).fill(null),m=[];for(let z=0;z<t.nz;z++)for(let le=0;le<t.nx;le++){if(!t.active(le,z))continue;let he=t.x0+le*r,we=t.z0+z*r,ve={i:z*t.nx+le,x0:he,z0:we,x1:he+r,z1:we+r,cx:he+r/2,cz:we+r/2,F:{sea:[],islands:[],areas:[],lines:[],roads:[],buildings:[],trees:[]},own:[],ground:null,res:0,content:null,used:0,d:0};d[ve.i]=ve,m.push(ve)}let x=(z,le,he)=>{let we=Math.max(0,Math.floor((z.x0-Nl-t.x0)/r)),ve=Math.min(t.nx-1,Math.floor((z.x1+Nl-t.x0)/r)),ge=Math.max(0,Math.floor((z.z0-Nl-t.z0)/r)),Ve=Math.min(t.nz-1,Math.floor((z.z1+Nl-t.z0)/r));for(let Z=ge;Z<=Ve;Z++)for(let me=we;me<=ve;me++){let D=d[Z*t.nx+me];D&&D.F[le].push(he)}};for(let z of e.sea)x(mn(z),"sea",z);for(let z of e.islands)x(mn(z),"islands",z);for(let z of l)x(z.bb,"areas",z);for(let z of e.lines)x(mn(z.p),"lines",z);for(let z of e.roads)x(mn(z.p),"roads",z);for(let z of a){x(mn(z.p),"buildings",z);let le=d[Math.floor((z.box.cz-t.z0)/r)*t.nx+Math.floor((z.box.cx-t.x0)/r)];le&&(le.own.push(z),z.tile=le)}for(let z=0;z<e.trees.length;z+=2){let le=d[Math.floor((e.trees[z+1]-t.z0)/r)*t.nx+Math.floor((e.trees[z]-t.x0)/r)];le&&le.F.trees.push(e.trees[z],e.trees[z+1])}let g=Math.min(4096,n.capabilities.maxTextureSize),p=Math.max(t.w,t.h)/g;{let z=document.createElement("canvas");z.width=Math.ceil(t.w/p),z.height=Math.ceil(t.h/p);let le=z.getContext("2d");le.setTransform(1/p,0,0,1/p,-t.x0/p,-t.z0/p),vu(le,{sea:e.sea,islands:e.islands,areas:l,lines:e.lines,roads:e.roads,buildings:a},{mpp:p,roofs:!0,rect:[t.x0,t.z0,t.x1,t.z1],M:t});let he=new Kt(z);he.colorSpace=Et,he.anisotropy=o;let we=new ht(new Qn(t.w,t.h).rotateX(-Math.PI/2),f(he,t.x0,t.z0,t.w,t.h));we.position.set(t.cx,-.45,t.cz),we.receiveShadow=!0,i.add(we)}let E=new Xt,b=new Xt;i.add(E,b);let v=new Qn(r,r).rotateX(-Math.PI/2),O=Wp(),T=Zp(),A=r+qo*2,L=document.createElement("canvas"),w=document.createElement("canvas");L.width=L.height=w.width=w.height=A;let M=L.getContext("2d",{willReadFrequently:!0}),I=w.getContext("2d",{willReadFrequently:!0}),V=0,H=0,F=!0;function W(z){z.ground&&(E.remove(z.ground),z.ground.material.map.dispose(),z.ground.material.dispose(),V-=z.res*z.res,z.ground=null,z.res=0)}function K(z,le){let he=document.createElement("canvas");he.width=he.height=le;let we=he.getContext("2d"),ve=le/r;we.setTransform(ve,0,0,ve,-z.x0*ve,-z.z0*ve),vu(we,z.F,{mpp:r/le,roofs:le<=256,rect:[z.x0,z.z0,z.x1,z.z1],M:t});let ge=new Kt(he);ge.colorSpace=Et,ge.anisotropy=o,ge.onUpdate=()=>{he.width=he.height=1},W(z),z.ground=new ht(v,f(ge,z.x0,z.z0,r,r)),z.ground.position.set(z.cx,0,z.cz),z.ground.receiveShadow=!0,E.add(z.ground),z.res=le,V+=le*le}function fe(z){z.content&&(b.remove(z.content),z.content.traverse(le=>{le.isInstancedMesh?le.dispose():le.isMesh&&le.geometry.dispose()}),z.content=null,H--)}function ie(z){let le=[z.x0-qo,z.z0-qo,z.x1+qo,z.z1+qo],he=Op(M,I,z.F,le),we=Jp([z.x0,z.z0,z.x1,z.z1],z.F,he,Ci(7919*(z.i+1)));return z.cover||(z.cover=jp(we)),we}function Se(z,le,he,we){let ve=he-z,ge=we-le,Ve=Math.hypot(ve,ge);if(Ve<1)return 0;let Z=z+ve/Ve*.3,me=le+ge/Ve*.3,D=Math.min(3.6,Ve-1),be=z+ve/Ve*D,pe=le+ge/Ve*D,ee=be-Z,X=pe-me,ne=0,se=Math.floor((Math.min(Z,be)-4-t.x0)/r),C=Math.floor((Math.max(Z,be)+4-t.x0)/r),S=Math.floor((Math.min(me,pe)-4-t.z0)/r),k=Math.floor((Math.max(me,pe)+4-t.z0)/r);for(let te=S;te<=k;te++)for(let q=se;q<=C;q++){if(q<0||te<0||q>=t.nx||te>=t.nz)continue;let Y=d[te*t.nx+q];if(!Y)continue;Y.cover||ie(Y);let xe=Y.cover;for(let ue=0;ue<xe.length;ue+=5){if(xe[ue+4]<=ne)continue;let Ce=xe[ue]-Z,Oe=xe[ue+1]-me,_e=xe[ue+2]-xe[ue],Ne=xe[ue+3]-xe[ue+1],Xe=ee*Ne-X*_e;if(Math.abs(Xe)<1e-9)continue;let Fe=(Ce*Ne-Oe*_e)/Xe,Ae=(Ce*X-Oe*ee)/Xe;Fe>=0&&Fe<=1&&Ae>=0&&Ae<=1&&(ne=xe[ue+4])}}return ne}function Pe(z){let le=new Xt;le.userData.bld=Su(z.own,O),le.add(le.userData.bld);let he=Qp(ie(z),T);he.visible=F,le.add(he),le.userData.scenery=he,z.content=le,b.add(le),H++}function Ee(z){let le=z.tile;if(!le||!le.content)return;let he=le.content.userData.bld;le.content.remove(he),he.traverse(we=>{we.isMesh&&we.geometry.dispose()}),le.content.userData.bld=Su(le.own,O),le.content.add(le.content.userData.bld)}let Be=0,qe=[];function re(z,le=6){Be++;let he=z.dist,we=he<430?1024:he<950?512:he<2300?256:0,ve=he<2600,ge=he<1300;if(E.visible=we>0,b.visible=ve,ge!==F){F=ge;for(let D of m)D.content&&(D.content.userData.scenery.visible=F)}if(qe.length=0,ve){let D=Math.max(0,Math.floor((z.x0-r/2-t.x0)/r)),be=Math.min(t.nx-1,Math.floor((z.x1+r/2-t.x0)/r)),pe=Math.max(0,Math.floor((z.z0-r/2-t.z0)/r)),ee=Math.min(t.nz-1,Math.floor((z.z1+r/2-t.z0)/r));for(let X=pe;X<=ee;X++)for(let ne=D;ne<=be;ne++){let se=d[X*t.nx+ne];se&&(se.d=Math.hypot(se.cx-z.cx,se.cz-z.cz),se.used=Be,qe.push(se))}qe.sort((X,ne)=>X.d-ne.d),qe.length>Yo-10&&(qe.length=Yo-10)}let Ve=performance.now(),Z=0,me=0;for(let D of qe){let be=we>0&&D.res<we,pe=!D.content;if(!(!be&&!pe)){if(Z>0&&performance.now()-Ve>le){me++;continue}if(be&&(K(D,we),Z++,pe&&performance.now()-Ve>le)){me++;continue}pe&&(Pe(D),Z++)}}if(V>Iu||H>Yo){let D=m.filter(be=>be.ground||be.content).sort((be,pe)=>be.used-pe.used);for(let be of D){if(V<=Iu&&H<=Yo)break;let pe=be.used===Be;V>Iu&&be.ground&&(!pe||be.res>we)&&W(be),H>Yo&&be.content&&!pe&&fe(be)}}return me}return{update:re,buildings:a,tiles:m,coverToward:Se,rebuildBuilding:Ee,stats:()=>({tiles:m.length,ground:m.filter(z=>z.ground).length,content:H,groundMPx:Math.round(V/1e6)})}}var Vn=2,Ul=720,m1=450;function nm(i,e,t){let n=Math.ceil(i.w/Vn),s=Math.ceil(i.h/Vn),r=new Uint8Array(n*s);{let X=document.createElement("canvas");X.width=n,X.height=512;let ne=X.getContext("2d",{willReadFrequently:!0}),se=q=>{ne.beginPath(),ne.moveTo(q[0],q[1]);for(let Y=2;Y<q.length;Y+=2)ne.lineTo(q[Y],q[Y+1]);ne.closePath(),ne.fill()},C=q=>{let Y=1/0,xe=-1/0;for(let ue=1;ue<q.length;ue+=2)q[ue]<Y&&(Y=q[ue]),q[ue]>xe&&(xe=q[ue]);return[Y,xe]},S=[],k=(q,Y)=>{let[xe,ue]=C(q);S.push({p:q,kind:Y,a:xe,b:ue})};for(let q of e.sea)k(q,"water");for(let q of e.islands)k(q,"land");for(let q of e.areas)_u.has(q.k)&&k(q.p,"water");for(let q of e.roads)q.br&&Pn[q.k]&&k(q.p,"bridge:"+(_s(q)+3));for(let q of t)k(q.p,"building");for(let q=0;q<s;q+=512){let Y=i.z0+q*Vn-4,xe=i.z0+(q+512)*Vn+4;ne.setTransform(1,0,0,1,0,0),ne.fillStyle="#000",ne.fillRect(0,0,n,512),ne.setTransform(1/Vn,0,0,1/Vn,-i.x0/Vn,-i.z0/Vn-q),ne.lineCap="round",ne.lineJoin="round";for(let Oe of S)if(!(Oe.b<Y||Oe.a>xe))if(Oe.kind==="water")ne.fillStyle="#0000ff",se(Oe.p);else if(Oe.kind==="land")ne.fillStyle="#000000",se(Oe.p);else if(Oe.kind==="building")ne.fillStyle="#ff0000",se(Oe.p);else{ne.strokeStyle="#000000",ne.lineWidth=parseFloat(Oe.kind.slice(7)),ne.beginPath(),ne.moveTo(Oe.p[0],Oe.p[1]);for(let _e=2;_e<Oe.p.length;_e+=2)ne.lineTo(Oe.p[_e],Oe.p[_e+1]);ne.stroke()}let ue=Math.min(512,s-q),Ce=ne.getImageData(0,0,n,ue).data;for(let Oe=0,_e=n*ue,Ne=q*n;Oe<_e;Oe++)r[Ne+Oe]=Ce[Oe*4]>90?1:Ce[Oe*4+2]>90?2:0}let te=i.T/Vn;for(let q=0;q<i.nz;q++)for(let Y=0;Y<i.nx;Y++)if(!i.active(Y,q))for(let xe=q*te;xe<(q+1)*te;xe++)r.fill(2,xe*n+Y*te,xe*n+(Y+1)*te)}let o=ee=>Math.floor((ee-i.x0)/Vn),a=ee=>Math.floor((ee-i.z0)/Vn),l=ee=>(ee+.5)*Vn+i.x0,c=ee=>(ee+.5)*Vn+i.z0,h=(ee,X)=>ee>=0&&X>=0&&ee<n&&X<s;function u(ee,X){let ne=o(ee),se=a(X);return!h(ne,se)||r[se*n+ne]!==0}function f(ee,X){if(!u(ee,X))return[ee,X];let ne=o(ee),se=a(X);for(let C=1;C<60;C++){let S=null,k=1/0;for(let te=-C;te<=C;te++)for(let q=-C;q<=C;q++){if(Math.max(Math.abs(q),Math.abs(te))!==C)continue;let Y=ne+q,xe=se+te;if(!h(Y,xe)||r[xe*n+Y])continue;let ue=(l(Y)-ee)**2+(c(xe)-X)**2;ue<k&&(k=ue,S=[l(Y),c(xe)])}if(S)return S}return[ee,X]}let d=16,m=[],x=new Map,g=(ee,X)=>(ee+4096)*8192+X+4096;for(let ee of t){let X=ee.p,ne=X.length;for(let se=0;se<ne;se+=2){let C=(se+2)%ne,S=X[se],k=X[se+1],te=X[C],q=X[C+1],Y=m.length/4;m.push(S,k,te,q);let xe=Math.floor(Math.min(S,te)/d),ue=Math.floor(Math.max(S,te)/d),Ce=Math.floor(Math.min(k,q)/d),Oe=Math.floor(Math.max(k,q)/d);for(let _e=Ce;_e<=Oe;_e++)for(let Ne=xe;Ne<=ue;Ne++){let Xe=g(Ne,_e),Fe=x.get(Xe);Fe||x.set(Xe,Fe=[]),Fe.push(Y)}}}let p=new Float32Array(m),E=new Uint32Array(p.length/4),b=0;function v(ee,X,ne,se,C=1,S=1){let k=ne-ee,te=se-X,q=Math.hypot(k,te);if(q<1e-4)return 1;let Y=C/q,xe=1-S/q;if(Y>=xe)return 1;b++;let ue=1,Ce=Math.floor(Math.min(ee,ne)/d),Oe=Math.floor(Math.max(ee,ne)/d),_e=Math.floor(Math.min(X,se)/d),Ne=Math.floor(Math.max(X,se)/d),Xe=d*.75;for(let Fe=_e;Fe<=Ne;Fe++)for(let Ae=Ce;Ae<=Oe;Ae++){let rt=(Ae+.5)*d-ee,tt=(Fe+.5)*d-X,Qe=Math.max(0,Math.min(1,(rt*k+tt*te)/(q*q)));if(Math.abs(rt-k*Qe)>Xe||Math.abs(tt-te*Qe)>Xe)continue;let G=x.get(g(Ae,Fe));if(G)for(let Le of G){if(E[Le]===b)continue;E[Le]=b;let ce=Le*4,ye=p[ce]-ee,ze=p[ce+1]-X,Ue=p[ce+2]-p[ce],nt=p[ce+3]-p[ce+1],ut=k*nt-te*Ue;if(Math.abs(ut)<1e-9)continue;let Lt=(ye*nt-ze*Ue)/ut;if(Lt<=Y||Lt>=xe||Lt>=ue)continue;let gt=(ye*te-ze*k)/ut;gt>=0&&gt<=1&&(ue=Lt)}}return ue}let O=(ee,X,ne,se)=>v(ee,X,ne,se)>=1;function T(ee,X,ne,se){let C=Math.hypot(ne-ee,se-X);if(C<.01)return!0;let S=Math.ceil(C/.7),k=-(se-X)/C*.7,te=(ne-ee)/C*.7;for(let q=0;q<=S;q++){let Y=q/S,xe=ee+(ne-ee)*Y,ue=X+(se-X)*Y;if(u(xe,ue)||u(xe+k,ue+te)||u(xe-k,ue-te))return!1}return!0}let A=Ul*Ul,L=new Float32Array(A),w=new Float32Array(A),M=new Int32Array(A),I=new Uint32Array(A),V=new Uint32Array(A),H=0,F=w,W=[],K=ee=>{W.push(ee);let X=W.length-1;for(;X>0;){let ne=X-1>>1;if(F[W[ne]]<=F[W[X]])break;[W[ne],W[X]]=[W[X],W[ne]],X=ne}},fe=()=>{let ee=W[0],X=W.pop();if(W.length){W[0]=X;let ne=0;for(;;){let se=ne*2+1,C=se+1,S=ne;if(se<W.length&&F[W[se]]<F[W[S]]&&(S=se),C<W.length&&F[W[C]]<F[W[S]]&&(S=C),S===ne)break;[W[S],W[ne]]=[W[ne],W[S]],ne=S}}return ee},ie=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function Se(ee,X,ne,se){[ee,X]=f(ee,X),[ne,se]=f(ne,se);let C=o(ee),S=a(X),k=o(ne),te=a(se);if(C===k&&S===te)return[[ne,se]];let q=70,Y=Math.max(0,Math.min(C,k)-q),xe=Math.max(0,Math.min(S,te)-q),ue=Math.min(n-1,Math.max(C,k)+q)-Y+1,Ce=Math.min(s-1,Math.max(S,te)+q)-xe+1;if(ue>Ul||Ce>Ul)return null;let Oe=(S-xe)*ue+(C-Y),_e=(te-xe)*ue+(k-Y),Ne=k-Y,Xe=te-xe,Fe=Qe=>{let G=Math.abs(Qe%ue-Ne),Le=Math.abs((Qe/ue|0)-Xe);return Math.max(G,Le)+.4142*Math.min(G,Le)};for(H++,F=w,W.length=0,L[Oe]=0,w[Oe]=Fe(Oe),I[Oe]=H,M[Oe]=-1,K(Oe);W.length;){let Qe=fe();if(V[Qe]===H)continue;if(V[Qe]=H,Qe===_e)break;let G=Qe%ue,Le=Qe/ue|0;for(let[ce,ye,ze]of ie){let Ue=G+ce,nt=Le+ye;if(Ue<0||nt<0||Ue>=ue||nt>=Ce)continue;let ut=nt*ue+Ue;if(V[ut]===H||r[(nt+xe)*n+Ue+Y]||ce&&ye&&(r[(Le+xe)*n+Ue+Y]||r[(nt+xe)*n+G+Y]))continue;let Lt=L[Qe]+ze;(I[ut]!==H||Lt<L[ut])&&(I[ut]=H,L[ut]=Lt,w[ut]=Lt+Fe(ut),M[ut]=Qe,K(ut))}}if(V[_e]!==H)return null;let Ae=[];for(let Qe=_e;Qe!==-1;Qe=M[Qe])Ae.push([l(Qe%ue+Y),c((Qe/ue|0)+xe)]);Ae.reverse(),Ae[0]=[ee,X],Ae[Ae.length-1]=[ne,se];let rt=[],tt=0;for(;tt<Ae.length-1;){let Qe=tt+1;for(;Qe+1<Ae.length&&T(Ae[tt][0],Ae[tt][1],Ae[Qe+1][0],Ae[Qe+1][1]);)Qe++;rt.push(Ae[Qe]),tt=Qe}return rt}let Pe=new Map,Ee=[],Be=[],qe=[],re=(ee,X)=>{let ne=ee+","+X,se=Pe.get(ne);return se===void 0&&(se=Ee.length,Pe.set(ne,se),Ee.push(ee),Be.push(X),qe.push([])),se};for(let ee of e.roads){if(!Pn[ee.k]||ee.tn)continue;let X=-1;for(let ne=0;ne<ee.p.length;ne+=2){let se=ee.p[ne],C=ee.p[ne+1];if(u(se,C)&&!ee.br){X=-1;continue}let S=re(se,C);if(X>=0&&X!==S){let k=Math.hypot(Ee[X]-se,Be[X]-C);qe[X].push(S,k),qe[S].push(X,k)}X=S}}let z=Ee.length,le=100,he=new Map;for(let ee=0;ee<z;ee++){if(!qe[ee].length)continue;let X=Math.floor(Ee[ee]/le)*100003+Math.floor(Be[ee]/le),ne=he.get(X);ne||he.set(X,ne=[]),ne.push(ee)}function we(ee,X,ne,se){let C=-1,S=1/0,k=Math.floor(ee/le),te=Math.floor(X/le);for(let q=0;q<=4;q++){for(let Y=-q;Y<=q;Y++)for(let xe=-q;xe<=q;xe++){if(Math.max(Math.abs(xe),Math.abs(Y))!==q)continue;let ue=he.get((k+xe)*100003+te+Y);if(ue)for(let Ce of ue){let Oe=Math.hypot(Ee[Ce]-ee,Be[Ce]-X)+.3*Math.hypot(Ee[Ce]-ne,Be[Ce]-se);Oe<S&&(S=Oe,C=Ce)}}if(C>=0&&q>=1)break}return C}let ve=new Float32Array(z),ge=new Float32Array(z),Ve=new Int32Array(z),Z=new Uint32Array(z),me=new Uint32Array(z),D=0;function be(ee,X){for(D++,F=ge,W.length=0,ve[ee]=0,ge[ee]=Math.hypot(Ee[ee]-Ee[X],Be[ee]-Be[X]),Z[ee]=D,Ve[ee]=-1,K(ee);W.length;){let se=fe();if(me[se]===D)continue;if(me[se]=D,se===X)break;let C=qe[se];for(let S=0;S<C.length;S+=2){let k=C[S];if(me[k]===D)continue;let te=ve[se]+C[S+1];(Z[k]!==D||te<ve[k])&&(Z[k]=D,ve[k]=te,ge[k]=te+Math.hypot(Ee[k]-Ee[X],Be[k]-Be[X]),Ve[k]=se,K(k))}}if(me[X]!==D)return null;let ne=[];for(let se=X;se!==-1;se=Ve[se])ne.push(se);return ne.reverse()}function pe(ee,X,ne,se,C={}){if([ee,X]=f(ee,X),[ne,se]=f(ne,se),!(Math.hypot(ne-ee,se-X)>m1)){let Fe=Se(ee,X,ne,se);if(Fe)return Fe}let k=we(ee,X,ne,se),te=we(ne,se,ee,X);if(k<0||te<0)return null;let q=k+">"+te,Y=C.cache?.get(q);if(Y===void 0&&(Y=be(k,te),C.cache?.set(q,Y)),!Y)return null;let xe=Se(ee,X,Ee[Y[0]],Be[Y[0]]),ue=Y[Y.length-1],Ce=Se(Ee[ue],Be[ue],ne,se);if(!xe||!Ce)return null;let Oe=C.lane??0,_e=[],Ne=xe[xe.length-1][0],Xe=xe[xe.length-1][1];for(let Fe=1;Fe<Y.length-1;Fe++){let Ae=Ee[Y[Fe]],rt=Be[Y[Fe]];if(!(Math.hypot(Ae-Ne,rt-Xe)<3)){if(Oe){let tt=Ee[Y[Fe+1]]-Ee[Y[Fe-1]],Qe=Be[Y[Fe+1]]-Be[Y[Fe-1]],G=Math.hypot(tt,Qe)||1,Le=Ae-Qe/G*Oe,ce=rt+tt/G*Oe;u(Le,ce)||(Ae=Le,rt=ce)}_e.push([Ae,rt]),Ne=Ae,Xe=rt}}return[...xe,..._e,...Ce]}return{isBlocked:u,nearestFree:f,los:O,rayHit:v,findPath:pe,stats:()=>({cells:n*s,roadNodes:z})}}var Pu=2400,$o=0,Ws=1,Ko=2;function g1(i=128){let e=(a,l)=>{let c=new Float32Array(a*a),h=l;for(let u=0;u<c.length;u++)h=h*1664525+1013904223>>>0,c[u]=h/4294967296;return c},t=new Float32Array(i*i),n=1,s=0;for(let a=0,l=4;a<4;a++,l*=2,n*=.5){let c=e(l,77+a*131);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=u/i*l,d=h/i*l,m=Math.floor(f),x=Math.floor(d),g=f-m,p=d-x,E=g*g*(3-2*g),b=p*p*(3-2*p),v=(O,T)=>c[(x+T)%l*l+(m+O)%l];t[h*i+u]+=n*((v(0,0)*(1-E)+v(1,0)*E)*(1-b)+(v(0,1)*(1-E)+v(1,1)*E)*b)}s+=n}let r=new Uint8Array(i*i*4);for(let a=0;a<t.length;a++){let l=Math.max(0,Math.min(255,((t[a]/s-.5)*1.7+.5)*255));r[a*4]=r[a*4+1]=r[a*4+2]=l,r[a*4+3]=255}let o=new zr(r,i,i,An);return o.wrapS=o.wrapT=dn,o.magFilter=o.minFilter=un,o.needsUpdate=!0,o}var x1=`
attribute vec3 iPos;
attribute vec2 iSize;
attribute vec4 iData;   // alder 0..1, fr\xF8, type, styrke
attribute vec3 iCol;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vCol;
void main() {
  vUv = uv; vData = iData; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  // "op" i verden set p\xE5 sk\xE6rmen: flammerne st\xE5r lodret, ogs\xE5 n\xE5r kameraet kigger skr\xE5t ned
  vec2 up = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy;
  float l = length(up);
  up = l > 0.001 ? up / l : vec2(0.0, 1.0);
  vec2 c = position.xy;
  float type = iData.z;
  vec2 size = iSize;
  if (type < 0.5) { c.y += 0.5; size.y = mix(size.x, size.y, l); }
  else {
    float a = iData.y * 6.2831 + iData.x * (fract(iData.y * 7.3) - 0.5) * 2.0;
    c = mat2(cos(a), sin(a), -sin(a), cos(a)) * c;
  }
  vec2 right = vec2(up.y, -up.x);
  mv.xy += right * c.x * size.x + up * c.y * size.y;
  gl_Position = projectionMatrix * mv;
}`,_1=`
uniform sampler2D noiseMap;
uniform float time;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vCol;
vec3 heat(float t) {
  vec3 c = mix(vec3(0.35, 0.02, 0.0), vec3(1.0, 0.28, 0.02), smoothstep(0.0, 0.3, t));
  c = mix(c, vec3(1.0, 0.62, 0.12), smoothstep(0.3, 0.62, t));
  return mix(c, vec3(1.0, 0.93, 0.7), smoothstep(0.68, 1.0, t));
}
void main() {
  float age = vData.x, seed = vData.y, type = vData.z, k = vData.w;
  if (type < 0.5) {
    // flammetunge: smal top, bred fod, bugter sig i st\xF8jen
    vec2 uv = vUv;
    float n1 = texture2D(noiseMap, vec2(uv.x * 0.45 + seed, uv.y * 0.42 - time * 0.55 - seed)).r;
    float n2 = texture2D(noiseMap, vec2(uv.x * 0.9 - seed * 1.7, uv.y * 0.85 - time * 1.35)).r;
    float x = (uv.x - 0.5) * 2.0 + (n1 - 0.5) * 1.1 * uv.y;
    float w = 0.95 * pow(1.0 - uv.y, 0.75) * (0.7 + 0.3 * smoothstep(0.0, 0.3, uv.y));
    float d = clamp(1.0 - abs(x) / max(w, 0.001), 0.0, 1.0);
    float dens = sqrt(d) * (0.55 + 0.9 * n2) - uv.y * 0.35 - age * 0.45;
    dens = smoothstep(0.03, 0.7, dens) * smoothstep(0.0, 0.12, uv.y);
    if (dens < 0.004) discard;
    vec3 col = heat(dens * (1.0 - age * 0.4)) * vCol;
    gl_FragColor = vec4(col, dens * dens * k * 0.75);
  } else if (type < 1.5) {
    // r\xF8gsky: bl\xF8d, uregelm\xE6ssig kant, langsomt kogende indeni
    vec2 p = vUv - 0.5;
    float n = texture2D(noiseMap, vUv * 0.55 + seed + vec2(0.0, -time * 0.04)).r;
    float n2 = texture2D(noiseMap, vUv * 1.1 - seed + vec2(time * 0.03, 0.0)).r;
    float r = length(p) * 2.0 + (n - 0.5) * 0.75 + (n2 - 0.5) * 0.35;
    float a = smoothstep(1.0, 0.25, r) * k;
    if (a < 0.004) discard;
    vec3 col = vCol * (0.75 + 0.5 * n2);
    gl_FragColor = vec4(col, a);
  } else {
    // gnist
    float r = length(vUv - 0.5) * 2.0;
    float a = pow(clamp(1.0 - r, 0.0, 1.0), 2.0) * k;
    gl_FragColor = vec4(vCol * 2.2, a);
  }
  #include <colorspace_fragment>
}`;function im(i){let t={noiseMap:{value:g1()},time:{value:0}},n=[];function s(h,u){let f=new Ml,d=new Qn(1,1);f.index=d.index,f.setAttribute("position",d.getAttribute("position")),f.setAttribute("uv",d.getAttribute("uv"));let m=p=>{let E=new Yi(new Float32Array(Pu*p),p);return E.setUsage(gp),E};f.setAttribute("iPos",m(3)),f.setAttribute("iSize",m(2)),f.setAttribute("iData",m(4)),f.setAttribute("iCol",m(3)),f.instanceCount=0;let x=new jn({uniforms:t,vertexShader:x1,fragmentShader:_1,transparent:!0,depthWrite:!1,blending:h}),g=new ht(f,x);return g.frustumCulled=!1,g.renderOrder=u,i.add(g),f}let r=s(Si,4),o=s(Bs,5);function a(h,u,f,d,m){n.length>=Pu*1.6||n.push({type:h,x:u,y:f,z:d,vx:m.vx||0,vy:m.vy||0,vz:m.vz||0,t:0,life:m.life,w:m.w,h:m.h||m.w,grow:m.grow||0,col:m.col||[1,1,1],k:m.k??1,seed:Math.random(),drag:m.drag??0})}let l=[1.1,.45];function c(h,u){t.time.value=u;let f=0,d=0,m=r.attributes,x=o.attributes;for(let g=n.length-1;g>=0;g--){let p=n[g];p.t+=h;let E=p.t/p.life;if(E>=1){n[g]=n[n.length-1],n.pop();continue}if(p.type===Ws){let w=Math.min(1,p.y/25);p.vx+=(l[0]*(.4+w)-p.vx)*h*.5,p.vz+=(l[1]*(.4+w)-p.vz)*h*.5,p.vy*=1-h*.18}else p.type===Ko?(p.vx+=(Math.sin(u*3+p.seed*40)*2.2+l[0]*.6-p.vx)*h,p.vz+=(Math.cos(u*2.6+p.seed*30)*2.2+l[1]*.6-p.vz)*h,p.vy-=h*.6):p.drag&&(p.vx*=1-h*p.drag,p.vz*=1-h*p.drag);p.x+=p.vx*h,p.y+=p.vy*h,p.z+=p.vz*h;let b=p.w,v=p.h,O=p.k;if(p.type===$o){let w=Math.sin(Math.PI*Math.min(1,E*1.25+.08));b*=.55+.45*w,v*=.5+.6*w,O*=Math.min(1,E*6)*(1-E*E)}else if(p.type===Ws){let w=1+p.grow*E;b*=w,v*=w,O*=Math.min(1,E*5)*(1-E)*(1-E)}else O*=1-E;let T=p.type===Ws,A=T?m:x,L=T?f++:d++;if(L>=Pu){T?f--:d--;continue}A.iPos.array[L*3]=p.x,A.iPos.array[L*3+1]=p.y,A.iPos.array[L*3+2]=p.z,A.iSize.array[L*2]=b,A.iSize.array[L*2+1]=v,A.iData.array[L*4]=E,A.iData.array[L*4+1]=p.seed,A.iData.array[L*4+2]=p.type,A.iData.array[L*4+3]=O,A.iCol.array[L*3]=p.col[0],A.iCol.array[L*3+1]=p.col[1],A.iCol.array[L*3+2]=p.col[2]}for(let[g,p]of[[r,f],[o,d]])if(g.instanceCount=p,p)for(let E of["iPos","iSize","iData","iCol"]){let b=g.attributes[E];b.clearUpdateRanges(),b.addUpdateRange(0,p*b.itemSize),b.needsUpdate=!0}}return{emit:a,update:c,count:()=>n.length}}var Zo=1.4;function y1(i){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=Ci(i),r=256/2,o=r/Zo;n.translate(r,r);let a=(h,u,f,d,m)=>{let x=n.createRadialGradient(h,u,0,h,u,f);x.addColorStop(0,`rgba(${d},${m})`),x.addColorStop(1,`rgba(${d},0)`),n.fillStyle=x,n.beginPath(),n.arc(h,u,f,0,7),n.fill()};a(0,0,1.38*o,"40,34,24",.45);for(let h=0;h<70;h++){let u=s()*6.283,f=.55*o,d=(.95+s()*.45)*o,m=(.03+s()*.07)*o,x=n.createLinearGradient(Math.cos(u)*f,Math.sin(u)*f,Math.cos(u)*d,Math.sin(u)*d),g=s()<.5?"74,58,40":"48,38,28";x.addColorStop(0,`rgba(${g},0.55)`),x.addColorStop(1,`rgba(${g},0)`),n.strokeStyle=x,n.lineWidth=m,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.stroke()}for(let h=0;h<90;h++){let u=s()*6.283,f=(.72+s()*.22)*o;a(Math.cos(u)*f,Math.sin(u)*f,(.12+s()*.16)*o,s()<.6?"96,76,52":"70,55,38",.75)}let l=n.createRadialGradient(0,0,0,0,0,.8*o);l.addColorStop(0,"rgba(18,15,12,1)"),l.addColorStop(.45,"rgba(36,29,22,1)"),l.addColorStop(.8,"rgba(58,46,33,0.95)"),l.addColorStop(1,"rgba(70,55,38,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,.8*o,0,7),n.fill();for(let h=0;h<120;h++){let u=s()*6.283,f=(.75+Math.pow(s(),1.6)*.62)*o,d=(.008+s()*.03)*o;n.fillStyle=s()<.88?`rgba(55,43,31,${.6+s()*.4})`:`rgba(96,88,78,${.4+s()*.3})`,n.beginPath(),n.ellipse(Math.cos(u)*f,Math.sin(u)*f,d*(1+s()),d,s()*3,0,7),n.fill()}for(let h=0;h<500;h++){let u=s()*6.283,f=Math.sqrt(s())*.95*o;n.fillStyle=s()<.5?"rgba(0,0,0,0.18)":"rgba(140,115,85,0.12)",n.fillRect(Math.cos(u)*f,Math.sin(u)*f,1.5,1.5)}for(let h=0;h<6;h++){let u=s()*6.283,f=s()*.35*o;a(Math.cos(u)*f,Math.sin(u)*f,(.2+s()*.3)*o,"8,7,6",.5)}let c=new Kt(t);return c.colorSpace=Et,c.anisotropy=8,c}function v1(i){let e=Ci(i),t=14,n=48,s=[e()*6,e()*6,e()*6],r=[],o=[],a=[],l=(h,u)=>{let f=1+.18*Math.sin(u*3+s[0])+.12*Math.sin(u*5+s[1])+.08*Math.sin(u*9+s[2]),d=.8*(1+.06*Math.sin(u*4+s[1]));if(h<d){let x=h/d;return .42*f*Math.pow(x,3.2)}let m=Math.min(1,(h-d)/(Zo-d));return .42*f*Math.pow(1-m,2.2)};r.push(0,l(0,0),0),o.push(.5,.5);for(let h=1;h<=t;h++){let u=Zo*Math.pow(h/t,.85);for(let f=0;f<n;f++){let d=f/n*Math.PI*2,m=Math.cos(d)*u,x=Math.sin(d)*u;r.push(m,l(u,d),x),o.push(.5+m/(2*Zo),.5-x/(2*Zo))}}for(let h=0;h<n;h++)a.push(0,1+(h+1)%n,1+h);for(let h=1;h<t;h++){let u=1+(h-1)*n,f=1+h*n;for(let d=0;d<n;d++){let m=(d+1)%n;a.push(u+d,u+m,f+d,u+m,f+m,f+d)}}let c=new Pt;return c.setAttribute("position",new yt(r,3)),c.setAttribute("uv",new yt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function sm(i,e=220){let t=[0,1,2].map(a=>({geo:v1(11+a*7),mat:new Ft({map:y1(5+a*13),transparent:!0,roughness:1,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})),n=[],s=0;function r(a,l,c,h,u){let f=n.length<e?null:n[s++%n.length],d=t[h];f||(f=new ht(d.geo,d.mat),f.renderOrder=1,f.receiveShadow=!0,i.add(f),n.push(f)),f.geometry=d.geo,f.material=d.mat,f.userData.kind=h,f.position.set(a,.04,l),f.rotation.y=u,f.scale.set(c,.75+c*.22,c)}let o=(a,l,c,h)=>r(a,l,c,h()*t.length|0,h()*Math.PI*2);return o.save=()=>n.slice(s%Math.max(1,n.length)).concat(n.slice(0,s%Math.max(1,n.length))).map(l=>[Math.round(l.position.x*10)/10,Math.round(l.position.z*10)/10,Math.round(l.scale.x*100)/100,l.userData.kind,Math.round(l.rotation.y*100)/100]),o.load=a=>{for(let l of a)r(l[0],l[1],l[2],l[3],l[4])},o}var Ol=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ms.extractUrlBase(e);o=ms.resolveURL(c,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Vo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cm){try{o[xt.KHR_BINARY_GLTF]=new Qu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new af(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new Ou;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ef(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new tf;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new nf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function M1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uu=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new $e(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gr(h),c.distance=u;break;case"spot":c=new vl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ou=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new $e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},zu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new $e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new $e().setRGB(a[0],a[1],a[2],pn),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new $e().setRGB(a[0],a[1],a[2],pn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ku=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zu=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ju=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ju=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new ct,g=new N,p=new Mn,E=new N(1,1,1),b=new Br(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&E.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(g,p,E));for(let v in l)if(v==="_COLOR_0"){let O=l[v];b.instanceColor=new Yi(O.array,O.itemSize,O.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);Ht.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},cm="glTF",Jo=12,rm={JSON:1313821514,BIN:5130562},Qu=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Jo,r=new DataView(e,Jo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===rm.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===rm.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ef=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=rf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=rf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Kr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,pn,f)})})}},tf=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},nf=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Fl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,E=1-g,b=p-f+u;for(let v=0;v!==a;v++){let O=o[x+v+a],T=o[x+v+l]*h,A=o[m+v+a],L=o[m+v]*h;r[v]=E*O+b*T+g*A+p*L}return r}},b1=new Mn,sf=class extends Fl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return b1.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},om={9728:fn,9729:un,9984:su,9985:So,9986:Mr,9987:bi},am={33071:ki,33648:Co,10497:dn},Lu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S1={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Lr},Du={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function E1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function Xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function T1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A1(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nu(t.attributes):e=i.indices+":"+Nu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Nu(i.targets[n]);return e}function Nu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C1=new ct,af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new _l(this.options.manager):this.textureLoader=new bl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Xs(r,a,s),ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Lu[s.type],a=Kr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Lu[s.type],c=Kr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(E);b||(x=new c(a,p*d,s.count*d/h),b=new Fr(x,d/h),t.cache.add(E,b)),g=new Vs(b,l,f%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new kt(x,l,m);if(s.sparse!==void 0){let p=Lu.SCALAR,E=Kr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,O=new E(o[1],b,s.sparse.count*p),T=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,L=O.length;A<L;A++){let w=O[A];if(g.setX(w,T[A*l]),l>=2&&g.setY(w,T[A*l+1]),l>=3&&g.setZ(w,T[A*l+2]),l>=4&&g.setW(w,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=om[f.magFilter]||un,h.minFilter=om[f.minFilter]||bi,h.wrapS=am[f.wrapS]||dn,h.wrapT=am[f.wrapT]||dn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==fn&&h.minFilter!==un,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new rn(x);g.needsUpdate=!0,f(g)}),t.load(ms.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ji(u,o),u.userData.mimeType=o.mimeType||R1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Oo,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Uo,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new $e(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],pn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Et)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=sn);let h=r.alphaMode||Du.OPAQUE;if(h===Du.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Du.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new $e().setRGB(u[0],u[1],u[2],pn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ji(u,r),t.associations.set(u,{materials:e}),r.extensions&&Xs(s,u,r),u})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return lm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=A1(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=lm(new Pt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?E1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,E=c[d];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new nl(x,E):new ht(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ni.TRIANGLE_STRIP?p.geometry=Eu(p.geometry,Al):g.mode===ni.TRIANGLE_FAN&&(p.geometry=Eu(p.geometry,Xo));else if(g.mode===ni.LINES)p=new ol(x,E);else if(g.mode===ni.LINE_STRIP)p=new kr(x,E);else if(g.mode===ni.LINE_LOOP)p=new al(x,E);else if(g.mode===ni.POINTS)p=new ll(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&T1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ji(p,r),g.extensions&&Xs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Xs(s,u[0],r),u[0];let f=new Xt;r.extensions&&Xs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(xp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Or(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ct;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new il(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let E=0,b=f.length;E<b;E++){let v=f[E],O=d[E],T=m[E],A=x[E],L=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,O,T,A,L);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new xl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,C1)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new No:c.length>1?h=new Xt:c.length===1?h=c[0]:h=new Ht,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ji(h,r),r.extensions&&Xs(n,h,r),r.matrix!==void 0){let u=new ct;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Xt;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&Xs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Cn||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(vs[r.path]){case vs.weights:c=$i;break;case vs.rotation:c=Ki;break;case vs.position:case vs.scale:c=Zi;break;default:n.itemSize===1?c=$i:c=Zi;break}let h=s.interpolation!==void 0?S1[s.interpolation]:Dr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+vs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=of(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ki?sf:Fl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I1(i,e,t){let n=e.attributes,s=new Jn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=of(Kr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=of(Kr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function lm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=rf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),ji(i,e),I1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?w1(i,e.targets,t):i})}var hm={Skin:"#c79a7a",Boot:"#2b2622",Sole:"#151312",Glove:"#2e2f2c",Gun:"#1d1e20",Glass:"#1a2430",Strap:"#2a2d25"},Zr={player:{...hm,Uniform:"#5d6d45",UniformB:"#465430",UniformC:"#7a865d",Vest:"#3f4a34",Gear:"#343d2b",Helmet:"#4a5639",Pack:"#454f38",GunFurniture:"#3b3c3e",Accent:"#3d8bff"},enemy:{...hm,Uniform:"#8d795a",UniformB:"#6a5942",UniformC:"#a89777",Vest:"#5a4c3c",Gear:"#463b30",Helmet:"#665848",Pack:"#5e5142",GunFurniture:"#5a4632",Accent:"#ff4d3d"}},P1=["hips","thigh_L","thigh_R","shin_L","shin_R","torso","head","upperarm_L","upperarm_R","forearm_L","forearm_R","rifle"];function ym(i,e,t){let n=new Xt;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale);let s=[];for(let r of i.children)if(r.isMesh){let o=new Pt;o.setIndex(r.geometry.index),o.setAttribute("position",r.geometry.attributes.position),o.setAttribute("normal",r.geometry.attributes.normal);let a=new $e(e[r.material.name]??r.material.color),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=a.r,c[h*3+1]=a.g,c[h*3+2]=a.b;o.setAttribute("color",new kt(c,3)),s.push(o)}else n.add(ym(r,e,t));if(s.length){let r=new ht(Dn(s),t);r.castShadow=!0,r.receiveShadow=!0,n.add(r)}return n}function vm(){let i=Uint8Array.from(atob(window.SOLDIER_GLB),e=>e.charCodeAt(0));return new Promise((e,t)=>{new Ol().parse(i.buffer,"",n=>{let s=n.scene.getObjectByName("hips"),r=new Ft({vertexColors:!0,roughness:.82,metalness:0}),o={};for(let a of Object.keys(Zr))o[a]=ym(s,Zr[a],r);e((a,l)=>L1(o[a].clone(!0),l))},t)})}var um={rifle:"rifle",mg:"weapon_mg",sniper:"weapon_sniper"};function L1(i,e="rifle"){let t={};for(let s of P1)t[s]=i.getObjectByName(s);um[e]||(e="rifle");for(let[s,r]of Object.entries(um)){let o=i.getObjectByName(r);o.visible=s===e,s===e&&(t.rifle=o)}let n=s=>i.getObjectByName(s).position.clone();return{root:i,n:t,hipsY:t.hips.position.y,torsoPivot:new N().addVectors(t.hips.position,t.torso.position),l1:t.forearm_L.position.length(),l2:.285,grip:n("anchor_grip"),guard:n("anchor_guard"),muzzle:n("anchor_muzzle")}}var Ms={ready:{pos:new N(-.1,1.17,.17),dir:new N(.5,-.5,.72).normalize()},aim:{pos:new N(-.1,1.385,.19),dir:new N(0,0,1)},run:{pos:new N(-.1,1.21,.16),dir:new N(.62,.38,.68).normalize()},prone:{pos:new N(-.14,1.62,.07),dir:new N(0,1,0)}},D1=new N(0,0,1),fm=new N(0,-1,0),N1=new N(-.55,-1,-.35).normalize(),U1=new N(.45,-1,-.05).normalize(),O1=new N(-.8,-.35,.5).normalize(),F1=new N(.8,-.35,.5).normalize(),dm=new N,pm=new N,zl=new N,z1=.52,B1=.17,qs=new N,lf=new N,mm=new N,Ys=new N,gm=new N,cf=new N,xm=new Mn;function _m(i,e,t,n,s,r){Ys.subVectors(t,i.position);let o=Math.min(Math.max(Ys.length(),.08),s+r-.004);Ys.normalize();let a=(s*s-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(0,s*s-a*a));gm.copy(n).addScaledVector(Ys,-n.dot(Ys)).normalize(),cf.copy(Ys).multiplyScalar(a).addScaledVector(gm,l),mm.copy(Ys).multiplyScalar(o).sub(cf).normalize(),i.quaternion.setFromUnitVectors(fm,cf.normalize()),xm.copy(i.quaternion).invert(),e.quaternion.setFromUnitVectors(fm,mm.applyQuaternion(xm))}function Bl(i,e){let t=i.n,n=e.prone,s=e.move*n,r=e.move*(1-n),o=e.kneel*(1-r)*(1-n),a=(1-n)*(1-e.kneel*(1-r)),l=e.aim*(1-r),c=Math.sin(e.phase),h=Math.cos(e.phase),u=Math.sin(e.phase*.55),f=Math.max(0,u)*s,d=Math.max(0,-u)*s;t.thigh_L.rotation.set(-c*.85*r-.24*l*a-1.5*o,0,.05*a*(1-r)+n*(.14+.5*f)),t.thigh_R.rotation.set(c*.85*r+.2*l*a+.12*o,0,-.05*a*(1-r)-n*(.14+.5*d)),t.shin_L.rotation.x=r*(.25+.95*Math.max(0,h))+.26*l*a+1.5*o+.55*f,t.shin_R.rotation.x=r*(.25+.95*Math.max(0,-h))+.16*l*a+1.72*o+.55*d;let m=i.hipsY+r*(Math.abs(h)*.04-.03)-l*a*.025;t.hips.position.y=m*a+z1*o+B1*n,t.hips.rotation.set(n*Math.PI/2,c*.1*r,u*.1*s),t.torso.rotation.set(.2*r+.1*l*a+.1*o-.3*n,-c*.2*r,0),t.head.rotation.set(-.14*r-.02*l*a-.06*o-.85*n,c*.1*r,-.12*l*(1-n));let x=1-n,g=r*x,p=l*x,E=Math.max(0,x-g-p);qs.set(0,0,0).addScaledVector(Ms.ready.pos,E).addScaledVector(Ms.aim.pos,p).addScaledVector(Ms.run.pos,g).addScaledVector(Ms.prone.pos,n),lf.set(0,0,0).addScaledVector(Ms.ready.dir,E).addScaledVector(Ms.aim.dir,p).addScaledVector(Ms.run.dir,g).addScaledVector(Ms.prone.dir,n).normalize(),qs.sub(i.torsoPivot),qs.y+=r*Math.sin(e.phase*2)*.012,qs.addScaledVector(lf,-e.kick),t.rifle.position.copy(qs),t.rifle.quaternion.setFromUnitVectors(D1,lf),dm.copy(N1).lerp(O1,n).normalize(),pm.copy(U1).lerp(F1,n).normalize(),zl.copy(i.grip).applyQuaternion(t.rifle.quaternion).add(qs),_m(t.upperarm_R,t.forearm_R,zl,dm,i.l1,i.l2),zl.copy(i.guard).applyQuaternion(t.rifle.quaternion).add(qs),_m(t.upperarm_L,t.forearm_L,zl,pm,i.l1,i.l2)}var kl=1.5,bs={rifle:{name:"riffel",range:130,sight:300,acc:.15,dmg:1,burst:[1,3],rate:.11,gap:[.6,1.6],supp:.07,suppR:4,moveFire:!0,setup:0,speed:4.4,stealth:1,loud:1},mg:{name:"maskingev\xE6r",range:190,sight:300,acc:.06,dmg:1,burst:[6,12],rate:.085,gap:[.7,1.4],supp:.1,suppR:7,moveFire:!1,setup:1.4,speed:3.5,stealth:1,loud:1.3},sniper:{name:"finskytte",range:330,sight:450,acc:.55,dmg:3,burst:[1,1],rate:1,gap:[2.8,4.2],supp:.35,suppR:3,moveFire:!1,setup:1.8,speed:4.1,stealth:.7,loud:.75},mortar:{name:"morter",range:0,sight:280,acc:0,dmg:0,burst:[1,1],rate:1,gap:[9,9],supp:0,suppR:0,moveFire:!1,setup:2.5,speed:3.4,stealth:1,loud:1.4}},Nt={min:70,max:650,blast:10,reload:5,setup:2.5,salvo:3,ammo:18,fire:.5,burn:75},k1=.65,H1=[1,.6,.4],V1=[.8,.45,.22],G1=18,Jr=1.05,hf=1.9,W1=[1,.45,.15],X1=160,Mm=450,q1=45,Y1=.15,$1=.2,K1=.3,bm=14,Sm=1.2,uf=3,wm=["st\xE5r","kn\xE6ler","ligger"],Z1=[1,.6,.4],J1=3,j1=[1,1.2,1.35],Q1=1.3,eb=[[1.43,1.25],[1,1.25],[.3,1.9]],Em=[1.2,.8,.25],Hl={player:{accent:Zr.player.Accent},enemy:{accent:Zr.enemy.Accent}};function tb(i,e,t="rifle",n=0){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");if(e&&(r.fillStyle="rgba(255,255,255,0.35)",r.beginPath(),r.arc(32,32,31,0,7),r.fill()),r.fillStyle=e?"#ffffff":"rgba(10,14,18,0.85)",r.beginPath(),r.arc(32,32,24,0,7),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(32,32,19,0,7),r.fill(),r.strokeStyle="rgba(255,255,255,0.95)",r.lineWidth=5,r.lineCap="round",r.lineJoin="round",r.beginPath(),t==="mg")for(let a of[-8,0,8])r.moveTo(32+a,24),r.lineTo(32+a,40);else t==="mortar"?(r.moveTo(20,42),r.quadraticCurveTo(32,8,44,42),r.moveTo(44,42),r.lineTo(44,34),r.moveTo(44,42),r.lineTo(37,39)):t==="sniper"?(r.lineWidth=4,r.arc(32,32,9,0,7),r.moveTo(32,18),r.lineTo(32,46),r.moveTo(18,32),r.lineTo(46,32)):(r.moveTo(22,37),r.lineTo(32,26),r.lineTo(42,37));r.stroke(),n&&(r.fillStyle="#10151a",r.beginPath(),r.arc(50,14,13,0,7),r.fill(),r.fillStyle="#ffffff",r.font="bold 19px Segoe UI, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(n),50,15));let o=new Kt(s);return o.colorSpace=Et,o}function nb(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="rgba(10,14,18,0.9)",e.lineWidth=9,e.lineJoin="round",e.beginPath(),e.moveTo(32,8),e.lineTo(56,32),e.lineTo(32,56),e.lineTo(8,32),e.closePath(),e.stroke(),e.strokeStyle="#ff8a6b",e.lineWidth=4,e.setLineDash([7,5]),e.stroke(),e.fillStyle="#ff8a6b",e.font="bold 26px Segoe UI, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",32,34);let t=new Kt(i);return t.colorSpace=Et,t}function ib(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="#ffb347",e.lineCap="round";for(let[n,s]of[[10,5],[19,4],[28,3]])e.lineWidth=s,e.beginPath(),e.arc(32,32,n,0,7),e.stroke();let t=new Kt(i);return t.colorSpace=Et,t}function sb(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Kt(i)}function Tm(i,e,t,n,s,r,o={player:100,enemy:100}){let a=[],l=new Ri(.62,.8,28).rotateX(-Math.PI/2),c={mg:{color:"#d4ff3a",geo:Dn([0,1,2].map(y=>new Ri(.5,.95,10,1,y*2.094+.35,1.35))).rotateX(-Math.PI/2)},mortar:{color:"#ff9d3c",geo:new Ri(.3,.52,24).rotateX(-Math.PI/2)},sniper:{color:"#e07bff",geo:Dn([0,1,2,3].map(y=>new Qn(.34,.8).translate(0,.8,0).rotateZ(y*Math.PI/2))).rotateX(-Math.PI/2)}};for(let y in c)c[y].mat=new Vt({color:c[y].color,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1});let h={};for(let[y,P]of Object.entries(Hl))h[y]={accentHex:P.accent,tex:new Map};function u(y){let P=h[y.team],U=y.role+(y.selected?"s":"n")+y.group,$=P.tex.get(U);return $||($=tb(P.accentHex,y.selected,y.role,y.group),P.tex.set(U,$)),$}let f=new Hr(1,20,-Math.PI/2-Jr,Jr*2).rotateX(-Math.PI/2),d=new Vt({color:"#ffffff",transparent:!0,opacity:.06,depthWrite:!1,toneMapped:!1}),m=new Ri(.98,1.14,28).rotateX(-Math.PI/2),x=Dn([new In(.1,.1,1.5,8).rotateX(.5).translate(0,.66,1.25),new on(.55,.06,.55).translate(0,.03,.9),new In(.03,.03,1,5).rotateZ(.45).rotateX(-.25).translate(.22,.45,1.7),new In(.03,.03,1,5).rotateZ(-.45).rotateX(-.25).translate(-.22,.45,1.7)]),g=new Ft({color:"#2f3530",roughness:.7,metalness:.3}),p=null;function E(y,P,U,$,B="rifle"){let Me=h[y],J=new Xt,_=new Xt;_.scale.setScalar(kl),_.rotation.order="YXZ",J.add(_);let de=new ht(l,new Vt({color:Me.accentHex,transparent:!0,opacity:.7,depthWrite:!1}));if(de.position.y=.12,de.renderOrder=2,J.add(de),c[B]){let it=new ht(c[B].geo,c[B].mat);it.position.y=.02,it.renderOrder=3,de.add(it)}let Ge=new qi(new Ti({map:null,sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:0}));Ge.scale.setScalar(.017),Ge.position.y=3.2,Ge.renderOrder=20,J.add(Ge);let Je=new ht(m,new Vt({color:"#ffd23d",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Je.position.y=.14,Je.renderOrder=3,Je.visible=!1,J.add(Je);let We=new ht(f,d);We.scale.setScalar(32),We.position.y=.1,We.renderOrder=1,We.visible=!1,J.add(We);let ot=null;B==="mortar"&&(ot=new ht(x,g),ot.castShadow=!0,ot.visible=!1,J.add(ot)),J.position.set(P,0,U),i.add(J);let bt={shock:0,broken:!1,dirA:0,tA:-99,dirB:0,tB:-99,threatDir:0,threatT:-99,baseFace:$,sweep:n()*6,group:0,queue:[],dest:null,ghost:null,ghostT:-99,heardT:-99,cone:We,mcool:0,ammo:B==="mortar"?Nt.ammo:0,mission:null,tube:null,role:B,w:bs[B],supp:0,lastIncoming:-99,alertT:-99,firedT:-99,hold:!1,burst:0,still:9,spotted:!1,posture:0,suppRing:Je,team:y,g:J,body:_,rig:null,ring:de,marker:Ge,x:P,z:U,face:$,faceTo:$,path:null,pi:0,speed:bs[B].speed,hp:J1,surpriseT:-99,alive:!0,fall:0,selected:!1,cool:n()*1.5,scan:n()*.3,target:null,moving:!1,stance:0,anim:{phase:n()*6,move:0,aim:0,kick:0,kneel:0,prone:0}};return _.rotation.y=$,bt.tube=ot,Ge.material.map=u(bt),a.push(bt),bt}function b(y){p=y;for(let P of a)P.rig=p(P.team,P.role),P.body.add(P.rig.root),P.alive||P.rig.root.traverse(U=>{U.isMesh&&(U.material=Yn(U.material))}),Bl(P.rig,P.anim)}let v=new Set(["residential","tertiary","unclassified"]),O=[];for(let y of t.roads)if(v.has(y.k)&&!y.tn&&!y.br)for(let P=0;P<y.p.length;P+=2){let U=y.p[P],$=y.p[P+1];s.activeAt(U,$)&&!e.isBlocked(U,$)&&O.push([U,$])}let T=1/0,A=-1/0;for(let y of t.boundary)for(let P=1;P<y.length;P+=2)y[P]<T&&(T=y[P]),y[P]>A&&(A=y[P]);let L=y=>{let P=T+(A-T)*y,U=O.filter(B=>Math.abs(B[1]-P)<250&&s.inKommune(B[0],B[1]));if(!U.length)return O[0];let $=U.reduce((B,Me)=>B+Me[0],0)/U.length;return U.reduce((B,Me)=>Math.hypot(Me[0]-$,Me[1]-P)<Math.hypot(B[0]-$,B[1]-P)?Me:B)},w=o.side!=="syd",M=L(w?.15:.85),I=L(w?.85:.15),V=o.mode!=="forsvar",H=Math.min(Math.ceil(o.enemy/4),125),F=[];for(let y=O.length-1;y>0;y--){let P=n()*(y+1)|0;[O[y],O[P]]=[O[P],O[y]]}let W=(M[1]+I[1])/2,K=Math.sign(I[1]-M[1]),fe=(V?O.filter(y=>Math.hypot(y[0]-I[0],y[1]-I[1])<700):O.filter(y=>(y[1]-W)*K>0)).filter(y=>s.inKommune(y[0],y[1]));for(let y=V?160:900;F.length<H&&y>=20;y*=.75)for(let P of fe){if(F.length>=H)break;F.some(U=>Math.hypot(U[0]-P[0],U[1]-P[1])<y)||F.push(P)}F.length||F.push(I);let ie=[],Se=(y,P,U,$,B)=>{y==="enemy"&&ie.push({members:[],marching:!1,goal:null,quietT:-99,side:(ie.length%9-4)*35});let Me=Math.ceil(U.length/$);U.forEach((J,_)=>{let de=_%$,Ge=_/$|0,[Je,We]=e.nearestFree(P[0]+(de-($-1)/2)*2.6,P[1]+(Ge-(Me-1)/2)*2.6),ot=E(y,Je,We,B+(y==="enemy"?[-.8,.8,0,0][_%4]:0),J);y==="enemy"&&ie[ie.length-1].members.push(ot)})},Pe=Array.from({length:o.player},(y,P)=>P%12===3?"mortar":P%6===4?"mg":P%6===5?"sniper":"rifle");Se("player",M,Pe,10,Math.atan2(I[0]-M[0],I[1]-M[1])),F.forEach((y,P)=>{let U=Math.floor(o.enemy/F.length)+(P<o.enemy%F.length?1:0),$=P%5===4?["rifle","rifle","mortar","mg"]:P%3===2?["rifle","rifle","sniper","mg"]:["rifle","rifle","rifle","mg"];Se("enemy",y,Array.from({length:U},(B,Me)=>$[Me%4]),2,Math.atan2(M[0]-y[0],M[1]-y[1]))});let Ee=sb(),Be=[],qe=[],re=new on(.09,.09,1),z=new Vt({color:"#ffe7a0",toneMapped:!1});function le(y,P,U,$,B,Me){let J=Be.find(_=>!_.mesh.visible);if(!J){if(Be.length>60)return;J={mesh:new ht(re,z)},i.add(J.mesh),Be.push(J)}J.a=new N(y,P,U),J.b=new N($,B,Me),J.len=J.a.distanceTo(J.b),J.d=0,J.mesh.visible=!0,J.mesh.scale.set(1,1,Math.min(7,J.len)),J.mesh.position.copy(J.a),J.mesh.lookAt(J.b)}function he(y,P,U,$,B,Me,J){let _=qe.find(de=>!de.s.visible&&de.additive===J);if(!_){if(qe.length>80)return;let de=new qi(new Ti({map:Ee,transparent:!0,depthWrite:!1,blending:J?Bs:Si,toneMapped:!J}));i.add(de),_={s:de,additive:J},qe.push(_)}_.s.material.color.set($),_.s.position.set(y,P,U),_.s.visible=!0,_.t=0,_.life=Me,_.size=B}let we=new ht(new Ri(.75,1,40).rotateX(-Math.PI/2),new Vt({color:"#8dffb0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));we.position.y=.15,we.renderOrder=3,i.add(we);let ve=1,ge={combat:!0,fog:!0,fires:0,breaks:0,rallies:0,heard:0,ghosts:0},Ve=0,Z=0,me=(y,P)=>{let U=(P-y)%(Math.PI*2);return U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),U},D=nb(),be=ib();function pe(y,P){if(!P){y.ghost&&(y.ghost.visible=!1);return}y.ghost||(y.ghost=new qi(new Ti({map:D,sizeAttenuation:!1,depthTest:!1,transparent:!0})),y.ghost.scale.setScalar(.03),y.ghost.renderOrder=19,i.add(y.ghost)),y.ghost.position.set(y.x,2,y.z),y.ghost.visible=!0,y.ghostT=Z,ge.ghosts++}let ee=[];function X(y,P){let U=ee.find($=>!$.s.visible);if(!U){if(ee.length>24)return;U={s:new qi(new Ti({map:be,sizeAttenuation:!1,depthTest:!1,transparent:!0}))},U.s.renderOrder=19,i.add(U.s),ee.push(U)}U.s.position.set(y,2,P),U.s.visible=!0,U.t=0}function ne(y){if(y.team!=="enemy"||y.spotted||!ge.fog||Z-y.heardT<2.5)return;let P=Mm*y.w.loud;for(let $ of a)$.alive&&$.team==="player"&&(P=Math.min(P,Math.hypot($.x-y.x,$.z-y.z)));if(P>=Mm*y.w.loud)return;y.heardT=Z,ge.heard++;let U=P*.12;X(y.x+(n()-.5)*2*U,y.z+(n()-.5)*2*U)}function se(y){let P=y.moving?y.posture===2?.5:1:V1[y.posture];return P*=y.w.stealth,y.in&&(P*=.6),Z-y.firedT<3&&(P=Math.max(P,y.w.loud)),P}function C(y,P){let U=r?r.coverToward(y.x,y.z,P.x,P.z):0;if(U<2){let $=P.x-y.x,B=P.z-y.z,Me=Math.hypot($,B)||1,J=$/Me,_=B/Me;for(let de of[-.8,.8]){let Ge=y.x-_*de,Je=y.z+J*de;if(e.rayHit(Ge,Je,Ge+J*4,Je+_*4,0,0)<1){U=2;break}}}return U}function S(y,P,U,$=0){Z-y.alertT>6&&(y.surpriseT=Z),y.supp=Math.min(1,y.supp+P),y.lastIncoming=Z,y.alertT=Z;let B=Math.atan2(U.x-y.x,U.z-y.z);Z-y.tA>4||Math.abs(me(y.dirA,B))<Sm?(y.dirA=B,y.tA=Z):(y.dirB=B,y.tB=Z);let Me=Z-y.tA<4&&Z-y.tB<4&&Math.abs(me(y.dirA,y.dirB))>Sm,J=Math.abs(me(y.face,B)),_=J>hf?2:J>Jr?1.4:1;y.threatDir=B,y.threatT=Z,k(y,P*Y1*_*(Me?2:1)*($?.6:1))}function k(y,P){if(y.broken||!y.alive||(y.shock+=P,y.shock<1))return;y.broken=!0,ge.breaks++,ut(y),y.target=null,y.queue.length=0,y.path=null,y.burst=0;let U=y.threatDir+Math.PI+(n()-.5),$=55+n()*25,[B,Me]=e.nearestFree(y.x+Math.sin(U)*$,y.z+Math.cos(U)*$),J=e.findPath(y.x,y.z,B,Me);J&&(y.path=J,y.pi=0)}function te(y,P){y.selected!==P&&(y.selected=P,y.ring.material.color.set(P?"#ffffff":h[y.team].accentHex),y.ring.material.opacity=P?.95:.7,y.ring.scale.setScalar(P?1.25:1),y.marker.material.map=u(y),y.marker.scale.setScalar(P?.021:.017),y.cone.visible=P&&y.alive,y.in&&G(y))}function q(y,P){for(let U of y)U.group=P,U.marker.material.map=u(U)}function Y(y,P,U){for(let $ of y)$.alive&&!$.broken&&($.faceTo=$.baseFace=Math.atan2(P-$.x,U-$.z),$.threatT=-99)}function xe(y,P,U,$=!1,B=!1){if(y=y.filter(st=>st.alive&&!st.broken),!y.length)return 0;for(let st of y)ut(st),st.mission=null;let Me=st=>$&&st.dest&&(st.path||st.queue.length),J=st=>Me(st)?st.dest:[st.x,st.z],_=0,de=0;for(let st of y){let Gt=J(st);_+=Gt[0],de+=Gt[1]}_/=y.length,de/=y.length;let Ge=P-_,Je=U-de,We=Math.hypot(Ge,Je)||1;Ge/=We,Je/=We;let ot=-Je,bt=Ge,it=Math.ceil(Math.sqrt(y.length*1.5)),Ie=[...y].sort((st,Gt)=>J(Gt)[0]*Ge+J(Gt)[1]*Je-(J(st)[0]*Ge+J(st)[1]*Je)),at=0,pt=new Map;for(let st=0;st*it<Ie.length;st++){let Gt=Ie.slice(st*it,(st+1)*it).sort((Yt,vi)=>J(Yt)[0]*ot+J(Yt)[1]*bt-(J(vi)[0]*ot+J(vi)[1]*bt));Gt.forEach((Yt,vi)=>{let ri=(vi-(Gt.length-1)/2)*2.7,Un=st*2.7,[On,oi]=e.nearestFree(P+ot*ri-Ge*Un,U+bt*ri-Je*Un);if(Me(Yt)){Yt.queue.push([On,oi,ri*.7]),Yt.dest=[On,oi],at++;return}let er=e.findPath(Yt.x,Yt.z,On,oi,{cache:pt,lane:ri*.7});er&&(Yt.path=er,Yt.pi=0,Yt.queue.length=0,Yt.dest=[On,oi],at++)})}return B||(we.position.x=P,we.position.z=U,ve=0),at}let ue=48,Ce=new Map,Oe=(y,P)=>(y+512)*4096+P+512;for(let y of r.buildings){if(!y.o.windows)continue;let P=mn(y.p);for(let U=Math.floor(P.z0/ue);U<=Math.floor(P.z1/ue);U++)for(let $=Math.floor(P.x0/ue);$<=Math.floor(P.x1/ue);$++){let B=Oe($,U),Me=Ce.get(B);Me||Ce.set(B,Me=[]),Me.push(y)}}let _e=y=>y.ruin?y.o.wallH*.6:y.o.wallH+(y.o.gabled?y.o.roofH:0);function Ne(y,P,U){let $=Ce.get(Oe(Math.floor(y/ue),Math.floor(P/ue)));if($){for(let B of $)if(U<=_e(B)&&bn(B.p,y,P))return B}return null}function Xe(y,P){if(P.y>-.001)return null;for(let U=60;U>=.5;U-=.5){let $=(U-y.y)/P.y;if($<0)continue;let B=y.x+P.x*$,Me=y.z+P.z*$,J=Ne(B,Me,U);if(J)return{b:J,x:B,z:Me}}return null}let Fe=y=>y.slots||(y.slots=Gp(y)),Ae=y=>e.nearestFree(y.wx+y.nx*1.6,y.wz+y.nz*1.6),rt=new Qn(1,1),tt=new Map;function Qe(y,P,U){let $=y+P+(U?1:0),B=tt.get($);if(B)return B;let Me=document.createElement("canvas");Me.width=64,Me.height=72;let J=Me.getContext("2d"),_=Zr[y];return J.fillStyle="#12171c",J.fillRect(0,0,64,72),J.fillStyle=_.Uniform,J.beginPath(),J.moveTo(8,72),J.quadraticCurveTo(10,48,32,46),J.quadraticCurveTo(54,48,56,72),J.fill(),J.fillStyle="#c9a17e",J.beginPath(),J.arc(32,34,10,0,7),J.fill(),J.fillStyle=_.Helmet,J.beginPath(),J.arc(32,31,13,Math.PI,0),J.fill(),J.fillRect(17,30,30,4),J.strokeStyle="#0c0f12",J.lineWidth=4,J.lineCap="round",J.beginPath(),J.moveTo(40,58),J.lineTo(60,44),J.stroke(),c[P]&&(J.fillStyle=c[P].color,J.fillRect(0,60,64,12)),J.strokeStyle=U?"#ffffff":_.Accent,J.lineWidth=U?9:7,J.strokeRect(0,0,64,72),B=new Kt(Me),B.colorSpace=Et,tt.set($,B),B}function G(y){let P=y.in;y.decal||(y.decal=new ht(rt,new Vt({toneMapped:!1})),i.add(y.decal)),y.decal.material.map=Qe(y.team,y.role,y.selected),y.decal.position.set(P.wx+P.nx*.07,P.y,P.wz+P.nz*.07),y.decal.rotation.y=Math.atan2(P.nx,P.nz),y.decal.scale.set(P.w*1.12,P.h*1.12,1),y.decal.visible=!0}let Le=new Vt({color:Hl.player.accent,transparent:!0,opacity:.85,depthWrite:!1,side:sn,toneMapped:!1});function ce(y,P,U){let $=document.createElement("canvas");$.width=256,$.height=64;let B=$.getContext("2d"),Me=92+(P?52:0)+(U?52:0),J=(256-Me)/2;B.fillStyle="rgba(16,21,26,0.94)",B.strokeStyle=Hl.player.accent,B.lineWidth=4,B.beginPath(),B.roundRect(J+2,6,Me-4,52,26),B.fill(),B.stroke();let _=J+30;if(B.fillStyle=Hl.player.accent,B.beginPath(),B.arc(_,27,9,Math.PI,0),B.fill(),B.fillRect(_-11,26,22,3),B.beginPath(),B.arc(_,33,6,0,Math.PI),B.fill(),B.beginPath(),B.moveTo(_-13,49),B.quadraticCurveTo(_-12,40,_,41),B.quadraticCurveTo(_+12,40,_+13,49),B.fill(),B.fillStyle="#ffffff",B.font="bold 28px Segoe UI, sans-serif",B.textAlign="left",B.textBaseline="middle",B.fillText(String(y),_+18,33),_=J+104,B.font="bold 20px Segoe UI, sans-serif",P&&(B.strokeStyle=c.mg.color,B.lineWidth=6,B.setLineDash([11,6]),B.beginPath(),B.arc(_,32,10,0,7),B.stroke(),B.setLineDash([]),B.fillText(String(P),_+17,33),_+=52),U){B.strokeStyle=c.sniper.color,B.lineWidth=5,B.beginPath();for(let[Ge,Je]of[[1,0],[-1,0],[0,1],[0,-1]])B.moveTo(_+Ge*4,32+Je*4),B.lineTo(_+Ge*13,32+Je*13);B.stroke(),B.fillText(String(U),_+17,33)}let de=new Kt($);return de.colorSpace=Et,de}function ye(y){let P=[],U=y.p,$=U.length,B=.7;for(let J=0;J<$;J+=2){let _=(J+2)%$,de=U[_]-U[J],Ge=U[_+1]-U[J+1],Je=Math.hypot(de,Ge);if(Je<.05)continue;let We=de/Je*B,ot=Ge/Je*B,bt=Ge/Je*B,it=-de/Je*B,Ie=[U[J]-We,U[J+1]-ot],at=[U[_]+We,U[_+1]+ot];P.push(Ie[0],.14,Ie[1],at[0],.14,at[1],at[0]+bt,.14,at[1]+it,Ie[0],.14,Ie[1],at[0]+bt,.14,at[1]+it,Ie[0]+bt,.14,Ie[1]+it)}let Me=new Pt;return Me.setAttribute("position",new yt(P,3)),Me}let ze=[];function Ue(y){let P=a.filter(Me=>Me.alive&&Me.inB===y);if(!y.mark){if(!P.length)return;let Me=ye(y),J=new ht(Me,Le);J.renderOrder=2;let _=new qi(new Ti({sizeAttenuation:!1,depthTest:!1,transparent:!0}));_.scale.set(.13,.0325,1),_.position.set(y.box.cx,_e(y)+3,y.box.cz),_.renderOrder=21,i.add(J,_),y.mark={outline:J,badge:_,key:""},ze.push(y)}if(y.mark.outline.visible=y.mark.badge.visible=P.length>0,!P.length)return;let U=P.filter(Me=>Me.role==="mg").length,$=P.filter(Me=>Me.role==="sniper").length,B=P.length+"/"+U+"/"+$;B!==y.mark.key&&(y.mark.key=B,y.mark.badge.material.map&&y.mark.badge.material.map.dispose(),y.mark.badge.material.map=ce(P.length,U,$),y.mark.badge.material.needsUpdate=!0)}function nt(y){let{b:P,slot:U}=y.enter;y.enter=null,y.in=U,y.inB=P,y.x=U.x,y.z=U.z,y.path=null,y.face=y.faceTo=y.baseFace=Math.atan2(U.nx,U.nz),y.body.visible=!1,y.ring.visible=!1,G(y),Ue(P)}function ut(y,P=!1){if(y.enter&&(y.enter.slot.taken=null,y.enter=null),!y.in)return;let U=y.in,$=y.inB;U.taken=null,y.in=null,y.inB=null,y.decal&&(y.decal.visible=!1),y.body.visible=!0,P||(y.ring.visible=!0,[y.x,y.z]=Ae(U)),Ue($)}function Lt(y,P,U,$){if(y=y.filter(_=>_.alive&&!_.broken&&_.team==="player"),P.fire||P.burnt)return{sent:0,left:y.length,slots:0,fire:!!P.fire,burnt:!!P.burnt};let B=y.filter(_=>_.inB!==P&&!(_.enter&&_.enter.b===P)),Me=Fe(P).filter(_=>!_.taken).sort((_,de)=>Math.hypot(_.wx-U,_.wz-$)-Math.hypot(de.wx-U,de.wz-$)),J=0;for(let _ of B){let de=Me[J];if(!de)break;ut(_);let[Ge,Je]=Ae(de),We=e.findPath(_.x,_.z,Ge,Je);if(!We&&Math.hypot(_.x-Ge,_.z-Je)>4){Me.splice(J,1);continue}de.taken=_,_.enter={b:P,slot:de},_.queue.length=0,_.dest=[Ge,Je],We?(_.path=We,_.pi=0):nt(_),J++}return{sent:J,left:B.length-J,slots:Fe(P).length}}let gt=[],en=[],Tn=[],js=sm(i),io=new Vt({color:"#0d0c0b",transparent:!0,opacity:.85,depthWrite:!1,side:sn}),yi=new Vt({color:"#ff9d3c",transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,toneMapped:!1}),Qs=new Vt({color:"#ff9d3c",transparent:!0,opacity:.16,depthWrite:!1,depthTest:!1,toneMapped:!1}),Es=new ht(new Ri(.93,1,48).rotateX(-Math.PI/2),yi),ws=new ht(new Hr(.93,48).rotateX(-Math.PI/2),Qs),Li=new ht(new Ri(.992,1,96).rotateX(-Math.PI/2),new Vt({color:"#ff9d3c",transparent:!0,opacity:.45,depthWrite:!1,depthTest:!1,toneMapped:!1}));for(let y of[Es,ws,Li])y.position.y=.3,y.renderOrder=18,y.visible=!1,i.add(y);let so=y=>5+.03*y,Ts=y=>y.filter(P=>P.alive&&!P.broken&&P.role==="mortar");function sa(y,P,U){let $=P==null?[]:Ts(y);if(Es.visible=ws.visible=Li.visible=$.length>0,!$.length)return;let B=0,Me=0,J=!1;for(let de of $){B+=de.x,Me+=de.z;let Ge=Math.hypot(de.x-P,de.z-U);Ge>=Nt.min&&Ge<=Nt.max&&!de.in&&de.ammo>0&&(J=!0)}B/=$.length,Me/=$.length;let _=so(Math.hypot(B-P,Me-U))+Nt.blast*.5;Es.position.set(P,.3,U),ws.position.set(P,.3,U),Es.scale.setScalar(_),ws.scale.setScalar(_),yi.color.set(J?"#ff9d3c":"#ff4d3d"),Qs.color.set(J?"#ff9d3c":"#ff4d3d"),Li.position.set(B,.3,Me),Li.scale.setScalar(Nt.max)}function ra(y,P,U){let $={firing:0,far:0,near:0,empty:0,housed:0};for(let B of Ts(y)){let Me=Math.hypot(B.x-P,B.z-U);B.in?$.housed++:B.ammo<=0?$.empty++:Me>Nt.max?$.far++:Me<Nt.min?$.near++:(B.mission={x:P,z:U,left:Nt.salvo},B.path=null,B.queue.length=0,$.firing++)}return $}function Zl(y,P){let U=Math.hypot(P.x-y.x,P.z-y.z),$=so(U)*Math.sqrt(n()),B=n()*Math.PI*2;gt.push({x:P.x+Math.sin(B)*$,z:P.z+Math.cos(B)*$,t:2.5+U/100,warned:!1}),y.ammo--,P.left--,y.mcool=Nt.reload*(y.team==="enemy"?2:1),y.firedT=Z,ne(y);let Me=(P.x-y.x)/(U||1),J=(P.z-y.z)/(U||1);he(y.x+Me*1.6,2.2,y.z+J*1.6,"#ffd98a",4.5,.12,!0),he(y.x+Me*1.6,2.4,y.z+J*1.6,"#b9b3a6",3.5,.9,!1),le(y.x+Me*1.6,2.2,y.z+J*1.6,y.x+Me*7,16,y.z+J*7)}function oa(y,P){let U=Ne(y,P,0),$=Nt.blast,B=$*2.5,Me=U?_e(U):.6;he(y,Me+1,P,"#ffd27a",16,.28,!0),he(y,Me+1.5,P,"#5d564d",11,1.6,!1),he(y+1.5,Me+.8,P-1,"#8a8072",8,1.2,!1),!U&&!e.isBlocked(y,P)&&js(y,P,2+n()*1.4,n);for(let J of a){if(!J.alive)continue;let _=Math.hypot(J.x-y,J.z-P);if(_>B)continue;let de=J.in?J.inB===U?1:.2:U?.3:1;if(_<$){let Je=(1-_/$)*de*(J.posture===2?.55:1);if(n()<Je*1.3&&(J.hp-=Je>.55?3:Je>.25?2:1,J.hp<=0)){Di(J);continue}}let Ge=de*(1-_/B);S(J,.7*Ge,{x:y,z:P}),k(J,.35*Ge)}U&&n()<Nt.fire&&ro(U)}function ro(y,P=0){if(y.fire||y.burnt)return;let U=new qi(new Ti({map:Ee,color:"#ff6a1a",transparent:!0,depthWrite:!1,blending:Bs,toneMapped:!1}));U.position.set(y.box.cx,_e(y)*.7,y.box.cz),i.add(U),y.fire={t:P,glow:U,size:Math.max(8,Math.min(40,Math.max(y.box.hu,y.box.hv)*2.2)),bb:mn(y.p),emit:[0,0,0,0]},en.push(y),ge.fires++;for(let $ of a){if(!$.alive||($.enter&&$.enter.b===y&&ut($),$.inB!==y))continue;let B=$.in;ut($);let[Me,J]=e.nearestFree($.x+B.nx*28+(n()-.5)*12,$.z+B.nz*28+(n()-.5)*12),_=e.findPath($.x,$.z,Me,J);_&&($.path=_,$.pi=0,$.queue.length=0,$.dest=[Me,J]),$.mission=null,k($,.3)}}let R=im(i),j=[0,1].map(()=>{let y=new Gr("#ff7a2a",0,90,2);return i.add(y),y}),ae=.55;function oe(y,P){for(let U=0;U<5;U++){let $=P.x0+n()*(P.x1-P.x0),B=P.z0+n()*(P.z1-P.z0);if(bn(y.p,$,B))return[$,B]}return[y.box.cx,y.box.cz]}function Q(y,P,U){let{o:$,box:B}=y;if(!$.gabled)return $.wallH+($.parapet||0);let Me=(P-B.cx)*B.vx+(U-B.cz)*B.vz;return $.wallH+$.roofH*Math.max(0,1-Math.abs(Me)/Math.max(B.hv,.01))}let De=[.022,.02,.019],He=[.075,.07,.066],Ke=[.16,.135,.11],Ye=[1,.42,.08];function lt(y){y.ruin=!0,$r(y,1),r.rebuildBuilding(y);let P=y.fire,U=y.o.wallH;for(let $=0;$<50;$++){let[B,Me]=oe(y,P.bb);R.emit(Ko,B,U*(.4+n()*.6),Me,{w:.3+n()*.3,life:1.5+n()*2,vx:(n()-.5)*9,vy:6+n()*12,vz:(n()-.5)*9,col:Ye})}for(let $=0;$<16;$++){let[B,Me]=oe(y,P.bb),J=B-y.box.cx,_=Me-y.box.cz,de=Math.hypot(J,_)||1;R.emit(Ws,B,1+n()*2,Me,{w:5+n()*4,grow:2.2,life:4+n()*3,vx:J/de*5,vy:1.5+n()*2,vz:_/de*5,col:Ke,k:.8})}for(let $=0;$<18;$++){let[B,Me]=oe(y,P.bb);R.emit($o,B,.3,Me,{w:3+n()*3,h:9+n()*6,life:.8+n()*.6,vy:3+n()*3})}}function ft(y,P){let U=y.fire,$=y.o,B=Math.min(1,U.t/6)*Math.min(1,(Nt.burn-U.t)/10),Me=!!y.ruin,J=Math.sqrt(Math.max(1,y.area)/90),_=U.emit,de=Me?$.wallH*.5:_e(y);for(_[0]+=P*(8+9*J)*B*(Me?.8:1);_[0]>=1;){_[0]--;let[We,ot]=oe(y,U.bb),bt=Me?n()*$.wallH*.35:Q(y,We,ot)-.6-n()*.8,it=(3.2+n()*3)*Math.min(1.6,.75+J*.35)*(.55+.45*B)*(Me?.7:1);R.emit($o,We,bt,ot,{w:it,h:it*(1.5+n()*.9),life:.8+n()*.7,vy:1.2+n()*2})}let Ge=Fe(y);if(!Me&&Ge.length&&U.t>3)for(_[1]+=P*Ge.length*.9*B;_[1]>=1;){_[1]--;let We=Ge[n()*Ge.length|0];R.emit($o,We.wx+We.nx*.2,We.y-We.h*.45,We.wz+We.nz*.2,{w:We.w*(.8+n()*.5),h:2.6+n()*1.6,life:.6+n()*.5,vx:We.nx*1.2,vy:1.6+n(),vz:We.nz*1.2,drag:1.5})}let Je=Math.max(0,(U.t-Nt.burn*.75)/(Nt.burn*.25));for(_[2]+=P*(2.2+2.6*J)*Math.max(.3,B);_[2]>=1;){_[2]--;let[We,ot]=oe(y,U.bb),bt=(5+n()*4)*Math.min(1.8,.8+J*.3),it=De.map((Ie,at)=>Ie+(He[at]-Ie)*Je);R.emit(Ws,We,de+1+n()*2,ot,{w:bt,grow:3.2,life:8+n()*4,vy:4+n()*3,col:it,k:.9-.3*Je})}for(_[3]+=P*(3+3*J)*B;_[3]>=1;){_[3]--;let[We,ot]=oe(y,U.bb);R.emit(Ko,We,de,ot,{w:.22+n()*.2,life:1.5+n()*2,vx:(n()-.5)*2,vy:4+n()*6,vz:(n()-.5)*2,col:Ye})}}function Ze(y,P,U,$){for(let J=gt.length-1;J>=0;J--){let _=gt[J];_.t-=y,!_.warned&&_.t<.35&&(_.warned=!0,le(_.x+3,46,_.z-3,_.x,.5,_.z)),_.t<=0&&(gt.splice(J,1),oa(_.x,_.z))}let B=Math.max(350,P*1.6);for(let J=en.length-1;J>=0;J--){let _=en[J],de=_.fire;de.t+=y;let Ge=Math.min(1,de.t/6)*Math.min(1,(Nt.burn-de.t)/10);de.glow.scale.setScalar(de.size*1.1*(.85+.12*Math.sin(Z*9+J)+.08*Math.sin(Z*23))*Math.max(.2,Ge)),de.glow.material.opacity=.32*Ge;let Je=Math.min(1,de.t/(Nt.burn*ae));!_.ruin&&Je-(_.char||0)>.02&&$r(_,Je),!_.ruin&&de.t>=Nt.burn*ae&&(lt(_),de.glow.position.y=_.o.wallH*.4),Math.abs(_.box.cx-U)<B&&Math.abs(_.box.cz-$)<B&&ft(_,y),de.t>=Nt.burn&&(i.remove(de.glow),de.glow.material.dispose(),_.fire=null,_.burnt=!0,en.splice(J,1),Tn.push(_),_.soot=new ht(ye(_),io),_.soot.renderOrder=2,i.add(_.soot))}let Me=en.slice().sort((J,_)=>Math.hypot(J.box.cx-U,J.box.cz-$)-Math.hypot(_.box.cx-U,_.box.cz-$));j.forEach((J,_)=>{let de=Me[_];if(!de){J.intensity=0;return}let Ge=de.fire,Je=Math.min(1,Ge.t/6)*Math.min(1,(Nt.burn-Ge.t)/10);J.position.set(de.box.cx,_e(de)+7,de.box.cz),J.intensity=(110+4*Ge.size)*Je*(.8+.14*Math.sin(Z*11+_*2)+.08*Math.sin(Z*29))});for(let J of Tn){if(Math.abs(J.box.cx-U)>B||Math.abs(J.box.cz-$)>B||n()>y*1.6)continue;let[_,de]=oe(J,J.bb||(J.bb=mn(J.p)));R.emit(Ws,_,1+n()*2,de,{w:3+n()*3,grow:2.5,life:7+n()*3,vy:1.8+n(),col:He,k:.45}),n()<.3&&R.emit(Ko,_,.5,de,{w:.2,life:1+n(),vy:1+n()*2,col:Ye})}R.update(y,Z)}let Mt=0;function Ct(){if(!V||!ie.length)return;let y=ie[Mt++%ie.length],P=y.members.filter(it=>it.alive&&!it.broken);if(!P.length)return;if(P.some(it=>it.target)){if(y.quietT=Z,y.marching){for(let it of P)it.path=null,it.queue.length=0;y.marching=!1}return}if(Z-y.quietT<4)return;let U=0,$=0,B=0;for(let it of a)it.alive&&it.team==="player"&&(U+=it.x,$+=it.z,B++);if(!B)return;U/=B,$/=B;let Me=0,J=0;for(let it of P)Me+=it.x,J+=it.z;Me/=P.length,J/=P.length;let _=U-Me,de=$-J,Ge=Math.hypot(_,de)||1,Je=Math.min(1,Ge/300),We=U-de/Ge*y.side*Je,ot=$+_/Ge*y.side*Je,bt=P.some(it=>it.path);if(!(bt&&y.goal&&Math.hypot(y.goal[0]-We,y.goal[1]-ot)<120)){if(!bt&&Math.hypot(We-Me,ot-J)<30){y.marching=!1;return}xe(P,We,ot,!1,!0)&&(y.marching=!0,y.goal=[We,ot])}}function Dt(y,P,U=0,$=0){y>0&&(Ct(),Ze(y,P,U,$));let B=Math.max(200,P*1.3);if(Z+=y,Ve-=y,Ve<=0){Ve=.25;for(let _ of a){if(!_.alive)continue;let de=se(_),Ge=Z-_.firedT<3,Je=!1;for(let We of a){if(We.team===_.team||!We.alive)continue;let ot=Math.max(15,We.w.sight*de),bt=_.x-We.x,it=_.z-We.z,Ie=bt*bt+it*it;if(Ie>=ot*ot)continue;let at=Math.abs(me(We.face,Math.atan2(bt,it))),pt=W1[at<Jr?0:at<hf?1:2];Ge&&(pt=Math.max(pt,.5)),We.broken&&(pt*=.5);let st=Math.max(15,ot*pt);if(Ie<st*st&&e.los(We.x,We.z,_.x,_.z)){Je=!0;break}}_.team==="enemy"&&ge.fog&&(Je?pe(_,!1):_.spotted&&pe(_,!0)),_.spotted=Je}}let Me=Ll(330,520,P);for(let _ of ze)_.mark.badge.material.opacity=1-Me,_.mark.badge.visible=_.mark.outline.visible&&Me<.98;for(let _ of a){if(!_.alive){if(_.fall<1){_.fall=Math.min(1,_.fall+y*2.6);let Ie=1-_.deadProne,at=_.fall*_.fall;_.body.rotation.x=-at*1.5*Ie,_.body.rotation.z=at*_.deadRoll*(_.deadProne?1.35:.6),_.body.position.y=_.fall*(.16*Ie+.12*_.deadProne);let pt=_.anim;pt.move=0,pt.aim*=1-_.fall,pt.kneel*=1-_.fall,pt.prone=_.deadProne,_.rig&&Bl(_.rig,pt),_.fall>=1&&_n(_)}else _.pool&&_.pool.scale.x<_.poolSize&&_.pool.scale.setScalar(Math.min(_.poolSize,_.pool.scale.x+y*.12));continue}let de=_.w;Z-_.lastIncoming>1.2&&(_.supp=Math.max(0,_.supp-.14*y)),_.broken?!_.path&&Z-_.lastIncoming>6&&(_.broken=!1,_.shock=.5,ge.rallies++):Z-_.lastIncoming>3&&(_.shock=Math.max(0,_.shock-.04*y));let Ge=_.supp>=k1;_.team==="enemy"&&(_.stance=_.target||_.supp>.2?_.hp<=1?2:1:0);let Je=_.broken?_.path?0:2:Ge?2:_.stance,We=_.anim.prone>.5?2:_.anim.kneel>.5&&!_.moving?1:0;_.posture=We,_.moving=!1;let ot=0;if(_.path){ot=(_.broken?_.speed*1.15:Je===2?Q1:_.speed*(1-.3*_.supp))*y,_.chk||(_.chk={x:_.x,z:_.z,want:0,t:0,n:0});let Ie=_.chk;Ie.want+=ot,Ie.t+=y,Ie.t>=1&&(Math.hypot(_.x-Ie.x,_.z-Ie.z)<Ie.want*.3?Ie.n++:Ie.n=0,Ie.n>=2&&(_.passT=Z+2.5),Ie.n>=4&&Math.hypot(_.dest?_.dest[0]-_.x:0,_.dest?_.dest[1]-_.z:0)<6&&!_.queue.length&&!_.enter&&(_.path=null,Ie.n=0),Ie.x=_.x,Ie.z=_.z,Ie.want=0,Ie.t=0)}else _.chk&&(_.chk.n=0);if(_.path){for(;_.path&&ot>0;){let Ie=_.path[_.pi],at=Ie[0]-_.x,pt=Ie[1]-_.z,st=Math.hypot(at,pt);if(st<=ot){if(_.x=Ie[0],_.z=Ie[1],ot-=st,++_.pi>=_.path.length){_.path=null;let Gt=_.queue.shift();if(Gt){let Yt=e.findPath(_.x,_.z,Gt[0],Gt[1],{lane:Gt[2]});Yt&&(_.path=Yt,_.pi=0)}}}else _.x+=at/st*ot,_.z+=pt/st*ot,_.faceTo=Math.atan2(at,pt),ot=0}_.moving=!0,!_.path&&_.enter&&nt(_)}_.still=_.moving?0:_.still+y;let bt=!1;if(ge.combat&&!_.broken){if(_.scan-=y,_.scan<=0){_.scan=.3;let Ie=null,at=de.range;for(let pt of a){if(!pt.alive||pt.team===_.team||!pt.spotted)continue;let st=Math.hypot(pt.x-_.x,pt.z-_.z);st<at&&e.los(_.x,_.z,pt.x,pt.z)&&(at=st,Ie=pt)}Ie&&Ie!==_.target&&Math.abs(me(_.face,Math.atan2(Ie.x-_.x,Ie.z-_.z)))>Jr&&(_.cool=Math.max(_.cool,.8)),_.target=Ie}if(_.target&&!_.target.alive&&(_.target=null),_.cool-=y,_.target){let Ie=_.target;_.alertT=Z;let at=Math.atan2(Ie.x-_.x,Ie.z-_.z),pt=Math.hypot(Ie.x-_.x,Ie.z-_.z),st=_.hold&&pt>G1&&_.supp<.2,Gt=Z-_.surpriseT<uf,Yt=(de.moveFire||!_.moving)&&_.still>=de.setup;if(bt=!st&&(de.moveFire||!_.moving),!_.moving&&!st&&(_.faceTo=at),_.cool<=0&&!e.los(_.x,_.z,Ie.x,Ie.z))_.target=null,_.scan=0;else if(y>0&&_.cool<=0&&!st&&!Gt&&Yt&&(_.moving||Math.abs(me(_.face,at))<.35)){_.burst<=0&&(_.burst=de.burst[0]+Math.floor(n()*(de.burst[1]-de.burst[0]+1))),_.burst--,_.cool=(_.burst>0?de.rate:de.gap[0]+n()*(de.gap[1]-de.gap[0]))*(1+1.5*_.supp),_.anim.kick=_.role==="sniper"?.09:.05,_.firedT=Z;let[vi,ri]=eb[We],Un=_.x+Math.sin(at)*ri-Math.cos(at)*.15,On=_.z+Math.cos(at)*ri+Math.sin(at)*.15,oi=vi*kl,er=Ie.posture??0,tr=C(Ie,_),Mf=Z-Ie.alertT>6||Z-Ie.surpriseT<uf?2.2:1,bf=Math.abs(me(Ie.face,Math.atan2(_.x-Ie.x,_.z-Ie.z))),ng=bf>hf?1.5:bf>Jr?1.2:1;ne(_);let ig=de.acc*(_.moving?.4:j1[We])*(_.role==="mg"&&We===2?1.4:1)*(Ie.moving?.7:1)*Z1[er]*H1[tr]*(1-.4*(pt/de.range))*(1-.8*_.supp)*Mf*ng,Jl=n()<Math.min(.9,ig),Sf=de.supp*(tr?.6:1)*(Mf>1?1.6:1)*(Jl?1.5:1),Ef=X1*de.loud;for(let Bt of a){if(Bt===Ie||!Bt.alive||Bt.team!==Ie.team)continue;let Rs=Bt.x-Ie.x,Cs=Bt.z-Ie.z;Rs*Rs+Cs*Cs<de.suppR*de.suppR?S(Bt,Sf*.5,_,tr):Bt.team==="enemy"&&!Bt.target&&Z-Bt.lastIncoming>4&&(Bt.x-_.x)**2+(Bt.z-_.z)**2<Ef*Ef&&(Bt.threatDir=Math.atan2(_.x-Bt.x,_.z-Bt.z)+(n()-.5)*.5,Z-Bt.threatT>10?Bt.threatT=Z+1:Z>=Bt.threatT&&(Bt.threatT=Z))}if(S(Ie,Sf,_,tr),Jl&&k(Ie,$1),Jl)le(Un,oi,On,Ie.x,Em[er]*kl,Ie.z),Ie.hp-=de.dmg,he(Ie.x,Em[er]*kl,Ie.z,"#b9aa92",2.2,.35,!1),Ie.hp<=0&&Di(Ie);else if(tr&&n()<.6){let Bt=1.2+n()*1.6,Rs=Ie.x-Math.sin(at)*Bt+(n()-.5)*1.2,Cs=Ie.z-Math.cos(at)*Bt+(n()-.5)*1.2;le(Un,oi,On,Rs,.9,Cs),he(Rs,1,Cs,tr===1?"#6f8f4a":"#cfcbc2",2,.4,!1)}else{let Bt=1.5+pt*.03,Rs=(n()-.5)*Bt*2,Cs=(n()-.5)*Bt*2,wf=4+n()*14,oo=Ie.x+Rs+Math.sin(at)*wf,ao=Ie.z+Cs+Math.cos(at)*wf,lo=e.rayHit(_.x,_.z,oo,ao,1,0);if(lo<1){let Tf=_.x+(oo-_.x)*lo,Af=_.z+(ao-_.z)*lo,Rf=Math.max(.4,oi*(1-lo)+.1*lo);le(Un,oi,On,Tf,Rf,Af),he(Tf,Rf,Af,"#c9c2b4",2,.4,!1)}else le(Un,oi,On,oo,.1,ao),e.isBlocked(oo,ao)||he(oo,.4,ao,"#a89b84",2.6,.55,!1)}he(Un,oi,On,"#ffd98a",_.role==="mg"?3:2.4,.07,!0)}}else _.burst=0}else _.target=null;if(_.role==="mortar"){if(_.mcool-=y,_.tube&&(_.tube.visible=!_.moving&&_.still>.6&&!_.in,_.tube.rotation.y=_.face),_.team==="enemy"&&!_.mission&&_.mcool<=0&&!_.moving&&ge.combat&&!_.broken){_.mcool=2;let at=null,pt=Nt.max;for(let st of a){if(!st.alive||st.team!=="player"||!st.spotted)continue;let Gt=Math.hypot(st.x-_.x,st.z-_.z);Gt>Nt.min&&Gt<pt&&(pt=Gt,at=st)}at&&(_.mission={x:at.x,z:at.z,left:1})}let Ie=_.mission;Ie&&(_.in||_.broken||_.ammo<=0||Ie.left<=0)?_.mission=null:Ie&&!_.moving&&(_.faceTo=Math.atan2(Ie.x-_.x,Ie.z-_.z),_.still>=Nt.setup&&_.mcool<=0&&y>0&&ge.combat&&Zl(_,Ie))}!_.target&&!_.moving&&!_.broken&&(Z>=_.threatT&&Z-_.threatT<10&&Z-_.surpriseT>=uf?(_.faceTo=_.threatDir,_.team==="enemy"&&(_.baseFace=_.threatDir)):_.team==="enemy"&&(_.faceTo=_.baseFace+Math.sin(Z*.3+_.sweep)*.5)),_.in&&!_.target&&Z-_.threatT>=10&&(_.faceTo=Math.atan2(_.in.nx,_.in.nz)),_.face+=pi(me(_.face,_.faceTo),-y*9,y*9),_.body.rotation.y=_.face;let it=_.anim;_.moving&&(it.phase+=y*10.5),it.kneel+=((Je===1?1:0)-it.kneel)*Math.min(1,y*7),it.prone+=((Je===2?1:0)-it.prone)*Math.min(1,y*(Ge?7:4.5)),it.move+=((_.moving?1:0)-it.move)*Math.min(1,y*9),it.aim+=((bt?1:0)-it.aim)*Math.min(1,y*7),_.suppRing.visible=_.supp>.05||_.broken,_.suppRing.visible&&(_.suppRing.material.opacity=_.broken?.95:.25+.7*_.supp,_.suppRing.material.color.set(_.broken?"#ff4d8d":Ge?"#ff7a2a":"#ffd23d")),_.cone.rotation.y=_.face,it.kick*=Math.exp(-y*22),_.rig&&Math.abs(_.x-U)<B&&Math.abs(_.z-$)<B&&Bl(_.rig,it)}let J=_=>{if(!_.path||!_.moving)return null;let de=_.path[_.pi],Ge=de[0]-_.x,Je=de[1]-_.z,We=Math.hypot(Ge,Je);return We>.001?[Ge/We,Je/We]:null};for(let _=0;_<a.length;_++){let de=a[_];if(!de.alive||de.in||de.passT>Z)continue;let Ge=J(de);for(let Je=_+1;Je<a.length;Je++){let We=a[Je];if(!We.alive||We.in||We.passT>Z)continue;let ot=We.x-de.x,bt=We.z-de.z,it=ot*ot+bt*bt;if(it>1.7)continue;if(it<1e-6){let On=n()*6.283;ot=Math.cos(On)*.01,bt=Math.sin(On)*.01,it=1e-4}let Ie=Math.sqrt(it),at=(1.3-Ie)/Ie*Math.min(1,y*8);if(at<=0)continue;let pt=J(We),st=Ge&&!pt?.2:!Ge&&pt?.8:.5,Gt=de.x-ot*at*st,Yt=de.z-bt*at*st,vi=We.x+ot*at*(1-st),ri=We.z+bt*at*(1-st),Un=1.6*y;Ge&&Ge[0]*ot+Ge[1]*bt>0&&(Gt+=Ge[1]*Un,Yt-=Ge[0]*Un),pt&&-(pt[0]*ot+pt[1]*bt)>0&&(vi+=pt[1]*Un,ri-=pt[0]*Un),e.isBlocked(Gt,Yt)||(de.x=Gt,de.z=Yt),e.isBlocked(vi,ri)||(We.x=vi,We.z=ri)}}for(let _ of a)_.g.position.set(_.x,0,_.z),_.g.visible=_.team==="player"||!ge.fog||_.spotted,_.marker.material.opacity=_.alive?Me:0,_.marker.visible=_.alive&&Me>.01;for(let _ of a){if(!_.ghost||!_.ghost.visible)continue;let de=(Z-_.ghostT)/q1;de>=1||!ge.fog?_.ghost.visible=!1:_.ghost.material.opacity=.9*(1-de*de)}for(let _ of ee){if(!_.s.visible)continue;_.t+=y;let de=_.t/6;if(de>=1){_.s.visible=!1;continue}_.s.scale.setScalar(.022+.03*Math.min(1,_.t*1.5)),_.s.material.opacity=1-de*de}for(let _ of Be)if(_.mesh.visible){if(_.d+=y*420,_.d>=_.len){_.mesh.visible=!1;continue}_.mesh.position.lerpVectors(_.a,_.b,_.d/_.len)}for(let _ of qe){if(!_.s.visible)continue;_.t+=y;let de=_.t/_.life;if(de>=1){_.s.visible=!1;continue}_.s.scale.setScalar(_.size*(_.additive?1:.5+de)),_.s.material.opacity=(_.additive?1:.55)*(1-de),_.additive||(_.s.position.y+=y*1.2)}ve<1&&(ve=Math.min(1,ve+y*1.6),we.scale.setScalar(1+ve*3.5),we.material.opacity=(1-ve)*.9)}function an(y,P){for(let U of y)U.alive&&(U.stance=P)}function Tt(y,P){for(let U of y)U.alive&&(U.hold=P)}let je=new Map;function Yn(y){let P=je.get(y);return P||(P=y.clone(),P.color=new $e("#6e6a66"),P.roughness=1,je.set(y,P)),P}let At=new Hr(1,20).rotateX(-Math.PI/2),Nn=new Vt({color:"#3a0d0b",transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),si=new N;function _n(y){if(y.pool)return;let P=y.rig&&y.rig.n.torso;P?P.getWorldPosition(si):si.set(y.x,0,y.z),y.pool=new ht(At,Nn),y.pool.position.set(si.x,.06,si.z),y.pool.scale.set(.3,1,.3),y.pool.rotation.y=n()*6,y.poolSize=.9+n()*.5,y.pool.renderOrder=1,i.add(y.pool)}function Di(y,P=!1){if(y.alive=!1,y.mission=null,y.tube&&(y.tube.visible=!1),ut(y,!0),y.deadProne=y.anim.prone>.5?1:0,y.deadRoll=n()<.5?-1:1,y.rig&&y.rig.root.traverse(U=>{U.isMesh&&(U.material=Yn(U.material))}),y.path=null,y.target=null,y.queue.length=0,y.broken=!1,y.cone.visible=!1,pe(y,!1),!P)for(let U of a)U!==y&&U.team===y.team&&(U.x-y.x)**2+(U.z-y.z)**2<bm*bm&&k(U,K1);y.spotted=!0,y.suppRing.visible=!1,te(y,!1),y.ring.visible=!1,y.marker.visible=!1}let St=y=>Math.round(y*10)/10;function $n(){let y=new Map(r.buildings.map((P,U)=>[P,U]));return{v:1,now:Z,state:{...ge},units:a.map(P=>{let U={x:St(P.x),z:St(P.z),f:Math.round(P.face*100)/100,hp:P.hp,a:P.alive?1:0};if(!P.alive)return U.dp=P.deadProne,U.dr=P.deadRoll,U;P.group&&(U.g=P.group),P.stance&&(U.st=P.stance),P.hold&&(U.h=1),P.role==="mortar"&&(U.am=P.ammo),P.broken&&(U.br=1),P.shock>.01&&(U.sh=Math.round(P.shock*100)/100),P.supp>.01&&(U.su=Math.round(P.supp*100)/100),P.path&&P.dest&&(U.d=P.dest.map(St)),P.queue.length&&(U.q=P.queue.map(B=>B.map(St))),P.mission&&(U.m=[St(P.mission.x),St(P.mission.z),P.mission.left]);let $=P.in?{b:P.inB,s:P.in}:P.enter?{b:P.enter.b,s:P.enter.slot}:null;return $&&(U.in=[y.get($.b),Fe($.b).indexOf($.s),P.in?1:0]),U}),burning:en.map(P=>[y.get(P),Math.round(P.fire.t*10)/10]),burnt:Tn.map(P=>y.get(P)),craters:js.save(),squads:ie.map(P=>P.marching&&P.goal?P.goal.map(St):0)}}function As(y){if(!y||y.v!==1||!y.units||y.units.length!==a.length)return!1;Z=y.now||0;let P=r.buildings;for(let U of y.burnt||[]){let $=P[U];$&&($.ruin=!0,$.burnt=!0,$.char=1,Tn.push($),$.soot=new ht(ye($),io),$.soot.renderOrder=2,i.add($.soot),r.rebuildBuilding($))}for(let[U,$]of y.burning||[]){let B=P[U];B&&(ro(B,$),$>=Nt.burn*ae?(B.ruin=!0,$r(B,1),r.rebuildBuilding(B),B.fire.glow.position.y=B.o.wallH*.4):$r(B,Math.min(1,$/(Nt.burn*ae))))}js.load(y.craters||[]),y.units.forEach((U,$)=>{let B=a[$];if(B.x=U.x,B.z=U.z,B.face=B.faceTo=B.baseFace=U.f,B.body.rotation.y=U.f,B.hp=U.hp,!U.a){B.anim.prone=U.dp,Di(B,!0),B.deadProne=U.dp,B.deadRoll=U.dr,B.fall=.97;return}if(B.group=U.g||0,B.stance=U.st||0,B.hold=!!U.h,B.broken=!!U.br,B.shock=U.sh||0,B.supp=U.su||0,U.am!==void 0&&(B.ammo=U.am),B.group&&q([B],B.group),B.stance===2?B.anim.prone=1:B.stance===1&&(B.anim.kneel=1),U.m&&(B.mission={x:U.m[0],z:U.m[1],left:U.m[2]}),U.in&&P[U.in[0]]&&!P[U.in[0]].fire&&!P[U.in[0]].burnt){let Me=P[U.in[0]],J=Fe(Me)[U.in[1]];if(J&&!J.taken){if(J.taken=B,B.enter={b:Me,slot:J},U.in[2]){nt(B);return}let[_,de]=Ae(J),Ge=e.findPath(B.x,B.z,_,de);B.dest=[_,de],Ge?(B.path=Ge,B.pi=0):nt(B);return}}if(U.q&&(B.queue=U.q),U.d){let Me=e.findPath(B.x,B.z,U.d[0],U.d[1]);Me&&(B.path=Me,B.pi=0,B.dest=U.d)}}),(y.squads||[]).forEach((U,$)=>{U&&ie[$]&&(ie[$].goal=U,ie[$].marching=!0)});for(let U of["combat","fog","fires","breaks","rallies","heard","ghosts"])U in(y.state||{})&&(ge[U]=y.state[U]);return!0}return{units:a,update:Dt,order:xe,garrison:Lt,pickBuilding:Xe,aim:sa,fireMission:ra,ignite:ro,explode:oa,face:Y,setSelected:te,setStance:an,setHold:Tt,setGroup:q,setModel:b,state:ge,start:M,save:$n,load:As}}var $s=window.MAP_DATA,wn=Lp($s),vt=new URLSearchParams(location.search),Om=Ci(20261206),En=new el({antialias:!0,powerPreference:"high-performance"});En.setPixelRatio(Math.min(window.devicePixelRatio,1.5));En.setSize(window.innerWidth,window.innerHeight);En.shadowMap.enabled=!0;En.shadowMap.type=wl;En.toneMapping=iu;En.toneMappingExposure=1;document.getElementById("view").appendChild(En.domElement);var Qi=En.domElement,Zs=new tl;Zs.background=new $e("#171b20");var mi=new Zt(30,window.innerWidth/window.innerHeight,4,4e4);Zs.add(new yl("#cfe0ff","#6f6a58",1.05));var Qt=new Wr("#ffeacc",3.6),Qo=new N(-.62,.6,.5).normalize();Qt.castShadow=!0;var Am=parseInt(vt.get("sm")??"2048");Qt.shadow.mapSize.set(Am,Am);vt.has("st")&&(En.shadowMap.type=[tp,El,wl,hi][+vt.get("st")]);Qt.shadow.bias=parseFloat(vt.get("sb")??"-0.00012");Qt.shadow.normalBias=.12;Qt.shadow.radius=2.5;Zs.add(Qt,Qt.target);var Js=tm(Zs,$s,wn,En,Om),Fm=new ht(new on(wn.w,60,wn.h),new Ft({color:"#2b2622",roughness:1}));Fm.position.set(wn.cx,-30.6,wn.cz);Zs.add(Fm);var _f=nm(wn,$s,Js.buildings),Rm=(i,e)=>{let t=parseInt(vt.get(i)??"");return Number.isFinite(t)?pi(t,1,500):e},ql="wg-save",zm=["debug","auto","house","swap","blasts","burn"].some(i=>vt.has(i))&&!vt.has("keep"),ii=null;if(!zm)try{ii=JSON.parse(localStorage.getItem(ql)||"null")}catch{}var Cm=(i,e)=>vt.has(i)||!ii?vt.get(i):ii.counts[e],Wn={player:vt.has("egne")||!ii?Rm("egne",100):ii.counts.player,enemy:vt.has("fjender")||!ii?Rm("fjender",100):ii.counts.enemy,side:Cm("start","side")==="syd"?"syd":"nord",mode:Cm("fjende","mode")==="forsvar"?"forsvar":"angreb"},et=Tm(Zs,_f,$s,Om,wn,Js,Wn),rb=ii&&["player","enemy","side","mode"].every(i=>ii.counts[i]===Wn[i]),Bm=rb&&et.load(ii.battle);{let i=M=>document.getElementById(M),e=i("setup"),t=i("nOwn"),n=i("nFoe"),s=i("nOwnR"),r=i("nFoeR"),o=Wn.side,a=Wn.mode,l=(M,I)=>pi(parseInt(M)||I,1,500);t.value=s.value=Wn.player,n.value=r.value=Wn.enemy;for(let[M,I]of[[t,s],[n,r]])M.addEventListener("input",()=>{I.value=M.value}),I.addEventListener("input",()=>{M.value=I.value});i("sumOwn").textContent=Wn.player,i("sumFoe").textContent=Wn.enemy,i("sumText").textContent=`\xB7 du i ${Wn.side} \xB7 fjenden ${Wn.mode==="forsvar"?"forsvarer":"angriber"}`,i("setupToggle").addEventListener("click",()=>e.classList.toggle("open")),vt.has("menu")&&e.classList.add("open");let c=1/0,h=-1/0,u=1/0,f=-1/0;for(let M of $s.boundary)for(let I=0;I<M.length;I+=2)c=Math.min(c,M[I]),h=Math.max(h,M[I]),u=Math.min(u,M[I+1]),f=Math.max(f,M[I+1]);let d=420,m=h-c+d*2,x=f-u+d*2,g=(u+f)/2,p=$s.boundary.map(M=>{let I=Math.max(1,Math.floor(M.length/2/240)),V="";for(let H=0;H<M.length;H+=2*I)V+=(V?"L":"M")+Math.round(M[H])+" "+Math.round(M[H+1]);return V+"Z"}).join(""),E=M=>{let I=u+(f-u)*M,V=0,H=0;for(let F of $s.boundary)for(let W=0;W<F.length;W+=2)Math.abs(F[W+1]-I)<(f-u)*.1&&(V+=F[W],H++);return[H?V/H:(c+h)/2,I]},b=E(.15),v=E(.85);i("minimap").innerHTML=`<svg viewBox="${c-d} ${u-d} ${m} ${x}"><defs><marker id="mh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8f84"/></marker></defs><path class="land" d="${p}"/><rect class="half" data-side="nord" x="${c-d}" y="${u-d}" width="${m}" height="${g-u+d}"/><rect class="half" data-side="syd" x="${c-d}" y="${g}" width="${m}" height="${f-g+d}"/><text x="${c-d+120}" y="${u-d+640}">N</text><text x="${c-d+120}" y="${f+d-160}">S</text><line class="march" stroke="#ff8f84" stroke-width="110" stroke-dasharray="260 200" marker-end="url(#mh)"/><circle class="guard" r="900" fill="rgba(255,143,132,0.12)" stroke="#ff8f84" stroke-width="80" stroke-dasharray="220 180"/><circle class="dot foe" r="330" fill="#ff8f84" stroke="#10151a" stroke-width="90"/><circle class="dot own" r="330" fill="#8dc4ff" stroke="#10151a" stroke-width="90"/></svg>`;let O=i("minimap").firstChild,T=M=>O.querySelector(M),A=()=>{let M=o==="syd"?v:b,I=o==="syd"?b:v;T(".dot.own").setAttribute("cx",M[0]),T(".dot.own").setAttribute("cy",M[1]),T(".dot.foe").setAttribute("cx",I[0]),T(".dot.foe").setAttribute("cy",I[1]),T(".guard").setAttribute("cx",I[0]),T(".guard").setAttribute("cy",I[1]),T(".guard").style.display=a==="forsvar"?"":"none";let V=T(".march"),H=.82;V.setAttribute("x1",I[0]),V.setAttribute("y1",I[1]+Math.sign(M[1]-I[1])*500),V.setAttribute("x2",I[0]+(M[0]-I[0])*H),V.setAttribute("y2",I[1]+(M[1]-I[1])*H),V.style.display=a==="forsvar"?"none":"",e.querySelectorAll("[data-side]").forEach(F=>F.classList.toggle("on",F.dataset.side===o)),e.querySelectorAll("[data-mode]").forEach(F=>F.classList.toggle("on",F.dataset.mode===a)),i("sideText").textContent=o==="syd"?"Du starter i syd":"Du starter i nord"};A();let L=()=>{Jm=!0;try{localStorage.removeItem(ql)}catch{}let M=new URLSearchParams(location.search);M.set("egne",l(t.value,Wn.player)),M.set("fjender",l(n.value,Wn.enemy)),M.set("start",o),M.set("fjende",a),location.search=M.toString()};e.addEventListener("click",M=>{let I=M.target.closest("[data-side], [data-mode], [data-step]");if(I){if(I.dataset.side&&(o=I.dataset.side),I.dataset.mode&&(a=I.dataset.mode),I.dataset.step){let V=i(I.dataset.for);V.value=l(Math.round((l(V.value,1)+ +I.dataset.step)/10)*10,1),i(I.dataset.for+"R").value=V.value}A()}}),i("restart").addEventListener("click",L),e.addEventListener("keydown",M=>{M.code==="Enter"&&M.target.tagName==="INPUT"&&L(),M.stopPropagation()}),e.addEventListener("keyup",M=>M.stopPropagation());let w=i("help");try{localStorage.getItem("wg-help")==="0"&&w.classList.add("closed")}catch{}i("helpToggle").addEventListener("click",()=>{let M=w.classList.toggle("closed");try{localStorage.setItem("wg-help",M?"0":"1")}catch{}})}var Ut=et.units.filter(i=>i.team==="player"),km={buildings:Js.buildings.length,..._f.stats()},Re={x:et.start[0],z:et.start[1],dist:parseFloat(vt.get("zoom")??"260"),want:0,yaw:parseFloat(vt.get("yaw")??"0"),wantYaw:0};Bm&&ii.cam&&!vt.has("x")&&Object.assign(Re,ii.cam);vt.has("x")&&(Re.x=parseFloat(vt.get("x")));vt.has("z")&&(Re.z=parseFloat(vt.get("z")));Re.want=Re.dist;Re.wantYaw=Re.yaw;var ob=38,ab=Math.max(wn.w,wn.h)*1.9,ta=i=>pi(i,wn.x0,wn.x1),na=i=>pi(i,wn.z0,wn.z1);function Gl(){let i=Pp(47,70,Ll(60,1e3,Re.dist))*(Math.PI/180),e=Math.cos(i)*Re.dist;mi.position.set(Re.x+Math.sin(Re.yaw)*e,Math.sin(i)*Re.dist,Re.z+Math.cos(Re.yaw)*e),mi.lookAt(Re.x,0,Re.z);let t=Math.max(4,Re.dist*.08);Math.abs(mi.near-t)>t*.2&&(mi.near=t,mi.updateProjectionMatrix()),mi.updateMatrixWorld()}var pf=new N().crossVectors(new N(0,1,0),Qo).normalize(),Im=new N().crossVectors(Qo,pf).normalize(),Ss=new N,mf=0;function lb(){Qt.castShadow=Re.dist<2800;let i=pi(Re.dist*.8,60,760),e=60*Math.pow(1.3,Math.ceil(Math.log(i/60)/Math.log(1.3))),t=Qt.shadow.camera;e!==mf&&(mf=e,t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.near=10,t.far=3200,t.updateProjectionMatrix());let n=e*2/Qt.shadow.mapSize.x;Ss.set(Re.x,0,Re.z);let s=Math.round(Ss.dot(pf)/n)*n,r=Math.round(Ss.dot(Im)/n)*n,o=Ss.dot(Qo);Qt.target.position.set(0,0,0).addScaledVector(pf,s).addScaledVector(Im,r).addScaledVector(Qo,o),Qt.position.copy(Qt.target.position).addScaledVector(Qo,1500)}var Wl=new Sl,cb=new ui(new N(0,1,0),0),Pm=new Te;function gi(i,e){Pm.set(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),Wl.setFromCamera(Pm,mi);let t=new N;return Wl.ray.intersectPlane(cb,t)?t:null}function Lm(i){return Ss.set(i.x,1.2,i.z).project(mi),[(Ss.x+1)*.5*window.innerWidth,(1-Ss.y)*.5*window.innerHeight,Ss.z<1]}var Hm=document.getElementById("selbox"),Yl=document.getElementById("sel"),xn=()=>Ut.filter(i=>i.selected),Vm=[...document.querySelectorAll("#stance button:not(#hold):not(#mortar)")];function Gm(i){et.setStance(xn(),i),_i()}Vm.forEach((i,e)=>i.addEventListener("click",()=>Gm(e)));var Wm=document.getElementById("hold");function Xm(){let i=xn();et.setHold(i,!(i.length&&i.every(e=>e.hold))),_i()}Wm.addEventListener("click",Xm);var yf=document.getElementById("mortar"),xi=!1;function eo(i){if(xi=i&&xn().some(e=>e.role==="mortar"&&e.alive),yf.classList.toggle("on",xi),Qi.style.cursor="",xi){let e=gi(to.x,to.y);et.aim(xn(),e?.x,e?.z),Yl.textContent=`V\xE6lg m\xE5l: klik p\xE5 kortet (${Nt.min}\u2013${Nt.max} m). Granaterne lander tilf\xE6ldigt i cirklen. Esc fortryder.`}else et.aim([]),_i()}yf.addEventListener("click",()=>eo(!xi));function hb(i,e){let t=et.fireMission(xn(),i.x,i.z);(!e||!t.firing)&&eo(!1);let n=t.far?"m\xE5let er for langt v\xE6k":t.near?"m\xE5let er for t\xE6t p\xE5":t.housed?"morterer kan ikke skyde inde fra et hus":t.empty?"ikke flere granater":"";Yl.textContent=t.firing?`${t.firing} ${t.firing===1?"morter":"morterer"} skyder${n?` \u2013 resten kan ikke: ${n}`:""}`:`Ingen morterer kan skyde: ${n}`,setTimeout(()=>{xi||_i()},3e3)}function _i(){let i=xn().length,e=Ut.filter(u=>u.alive).length,t=xn(),n=i&&t.every(u=>u.stance===t[0].stance)?` (${wm[t[0].stance]})`:"",s=Object.keys(bs).map(u=>[t.filter(f=>f.role===u).length,bs[u].name]).filter(([u])=>u).map(([u,f])=>`${u} ${f}`).join(", "),r=t.filter(u=>u.supp>=.65&&!u.broken).length,o=t.filter(u=>u.broken).length,a=i>0&&t.every(u=>u.hold),l=t.filter(u=>u.in).length,c=t.filter(u=>u.role==="mortar"),h=c.reduce((u,f)=>u+f.ammo,0);yf.classList.toggle("none",!c.length),!c.length&&xi&&eo(!1),Yl.textContent=i?`${s}${n}${a?" \xB7 holder ilden":""}${r?` \xB7 ${r} nedk\xE6mpet`:""}${o?` \xB7 ${o} p\xE5 flugt`:""}${l?` \xB7 ${l} i hus`:""}${c.length?` \xB7 ${h} granater`:""} \u2013 h\xF8jreklik for at flytte`:`${e} soldater \u2013 klik p\xE5 en soldat, eller hold Shift og tr\xE6k en ramme`,Wm.classList.toggle("on",a),Vm.forEach((u,f)=>u.classList.toggle("on",i>0&&t.every(d=>d.stance===f))),fb()}function Ks(i,e){if(!e)for(let t of Ut)et.setSelected(t,!1);for(let t of i)et.setSelected(t,!0);_i()}var vf=document.getElementById("groups"),qn=document.getElementById("compose"),ub={rifle:"R",mg:"M",sniper:"F",mortar:"Mo"},$l=i=>Ut.filter(e=>e.alive&&e.group===i),Dm="";function fb(){let i=xn(),e=[];for(let n=1;n<=9;n++){let s=$l(n);if(!s.length)continue;let r=Object.keys(bs).map(l=>[s.filter(c=>c.role===l).length,ub[l]]).filter(([l])=>l).map(([l,c])=>l+c).join(" "),o=i.length===s.length&&s.every(l=>l.selected),a=s.filter(l=>l.broken).length;e.push([n,r,o,a])}let t=JSON.stringify(e)+(i.length>0);t!==Dm&&(Dm=t,vf.innerHTML=e.map(([n,s,r,o])=>`<span class="chip${r?" on":""}${o?" fled":""}" data-n="${n}"><b>${n}</b><span>${s}</span><i data-add="${n}" title="L\xE6g de valgte soldater i gruppe ${n}">+</i><i data-del="${n}" title="Opl\xF8s gruppe ${n}">\xD7</i></span>`).join("")+'<span class="chip new" id="newgroup" title="Sammens\xE6t en gruppe">+ Ny gruppe</span>')}function qm(i,e){let t=$l(i);return t.length&&Ks(t,e),t}function Ym(i){i.length&&(Re.x=ta(i.reduce((e,t)=>e+t.x,0)/i.length),Re.z=na(i.reduce((e,t)=>e+t.z,0)/i.length))}function Xl(i,e,t){t||et.setGroup(Ut.filter(n=>n.group===i),0),et.setGroup(e,i),_i()}var db=()=>{for(let i=1;i<=9;i++)if(!$l(i).length)return i;return 9};vf.addEventListener("click",i=>{let e=i.target;if(e.dataset.add)return Xl(+e.dataset.add,xn(),!0);if(e.dataset.del)return et.setGroup(Ut.filter(n=>n.group===+e.dataset.del),0),_i();if(e.closest("#newgroup"))return $m();let t=e.closest(".chip");t&&qm(+t.dataset.n,i.shiftKey)});vf.addEventListener("dblclick",i=>{let e=i.target.closest(".chip[data-n]");e&&Ym($l(+e.dataset.n))});var Vl=[];function $m(i){let e=Ut.filter(s=>s.alive&&!s.group&&!s.broken),t=xn().filter(s=>!s.broken);i??=t.length&&t.every(s=>!s.group)?"sel":"free",i==="sel"&&!t.length&&(i="free"),Vl=i==="sel"?t:e,Vl.sort((s,r)=>Math.hypot(s.x-Re.x,s.z-Re.z)-Math.hypot(r.x-Re.x,r.z-Re.z));let n=db();qn.innerHTML=`<b>Ny gruppe</b><select class="src" data-src><option value="free"${i==="free"?" selected":""}>fra soldater uden gruppe (${e.length})</option>`+(t.length?`<option value="sel"${i==="sel"?" selected":""}>fra de valgte soldater (${t.length})</option>`:"")+"</select>"+Object.keys(bs).map(s=>{let r=Vl.filter(o=>o.role===s).length;return`<label>${bs[s].name}<input type="number" data-role="${s}" min="0" max="${r}" value="0"><em>af ${r}</em></label>`}).join("")+`<label>tast<select data-key>${[1,2,3,4,5,6,7,8,9].map(s=>`<option${s===n?" selected":""}>${s}</option>`).join("")}</select><em></em></label><div><button data-ok>Opret</button><button data-cancel>Luk</button></div>`,qn.style.display="block",qn.querySelector("input").select()}qn.addEventListener("change",i=>{i.target.dataset.src!==void 0&&$m(i.target.value)});qn.addEventListener("click",i=>{if(i.target.dataset.cancel!==void 0&&(qn.style.display="none"),i.target.dataset.ok===void 0)return;let e=[];for(let t of qn.querySelectorAll("input")){let n=pi(parseInt(t.value)||0,0,+t.max);e.push(...Vl.filter(s=>s.alive&&s.role===t.dataset.role).slice(0,n))}qn.style.display="none",e.length&&(Xl(+qn.querySelector("[data-key]").value,e,!1),Ks(e,!1))});qn.addEventListener("keydown",i=>{i.code==="Enter"&&qn.querySelector("[data-ok]").click(),i.code==="Escape"&&(qn.style.display="none"),i.stopPropagation()});qn.addEventListener("keyup",i=>i.stopPropagation());var Qr=!1,no=(i,e,t)=>{i.querySelector("em").textContent=e,i.classList.toggle("off",!t)},Km=document.getElementById("pause");function Zm(){Qr=!Qr,no(Km,Qr?"til":"fra",Qr)}Km.addEventListener("click",Zm);var jr=1,Nm=document.getElementById("tempo");Nm.addEventListener("click",()=>{jr=jr===1?2:jr===2?4:1,no(Nm,jr+"\xD7",jr>1)});var zt=null,Xn=null,ea=null,to={x:0,y:0},ff={n:0,t:0};Qi.addEventListener("contextmenu",i=>i.preventDefault());Qi.addEventListener("pointerdown",i=>{Qi.setPointerCapture(i.pointerId),i.button===0?zt={x:i.clientX,y:i.clientY,drag:!1,box:i.shiftKey,anchor:gi(i.clientX,i.clientY)}:i.button===2?Xn={x:i.clientX,y:i.clientY,drag:!1,anchor:gi(i.clientX,i.clientY)}:i.button===1&&(ea={x:i.clientX,yaw:Re.wantYaw},i.preventDefault())});Qi.addEventListener("pointermove",i=>{if(to.x=i.clientX,to.y=i.clientY,xi){let e=gi(i.clientX,i.clientY);et.aim(xn(),e?.x,e?.z)}if(zt){if(Math.hypot(i.clientX-zt.x,i.clientY-zt.y)>5&&(zt.drag=!0),zt.drag&&zt.box){let e=Math.min(zt.x,i.clientX),t=Math.min(zt.y,i.clientY);Object.assign(Hm.style,{display:"block",left:e+"px",top:t+"px",width:Math.abs(i.clientX-zt.x)+"px",height:Math.abs(i.clientY-zt.y)+"px"})}else if(zt.drag&&zt.anchor){Qi.style.cursor="grabbing";let e=gi(i.clientX,i.clientY);e&&(Re.x=ta(Re.x+zt.anchor.x-e.x),Re.z=na(Re.z+zt.anchor.z-e.z),Gl())}}if(Xn&&(Math.hypot(i.clientX-Xn.x,i.clientY-Xn.y)>5&&(Xn.drag=!0),Xn.drag&&Xn.anchor)){let e=gi(i.clientX,i.clientY);e&&(Re.x=ta(Re.x+Xn.anchor.x-e.x),Re.z=na(Re.z+Xn.anchor.z-e.z),Gl())}ea&&(Re.wantYaw=ea.yaw-(i.clientX-ea.x)*.006)});Qi.addEventListener("pointerup",i=>{if(i.button===0&&zt){if(Qi.style.cursor="",xi&&!zt.drag){let e=gi(i.clientX,i.clientY);e&&hb(e,i.shiftKey)}else if(!(zt.drag&&!zt.box))if(zt.drag){let e=Math.min(zt.x,i.clientX),t=Math.max(zt.x,i.clientX),n=Math.min(zt.y,i.clientY),s=Math.max(zt.y,i.clientY);Ks(Ut.filter(r=>{if(!r.alive)return!1;let[o,a,l]=Lm(r);return l&&o>=e&&o<=t&&a>=n&&a<=s}),i.ctrlKey)}else{let e=null,t=26;for(let n of Ut){if(!n.alive)continue;let[s,r]=Lm(n),o=Math.hypot(s-i.clientX,r-i.clientY);o<t&&(t=o,e=n)}Ks(e?[e]:[],i.shiftKey)}Hm.style.display="none",zt=null}else if(i.button===2&&Xn){if(!Xn.drag&&xi)eo(!1);else if(!Xn.drag){let e=gi(i.clientX,i.clientY),t=xn(),n=e&&t.length&&!i.shiftKey?et.pickBuilding(Wl.ray.origin,Wl.ray.direction):null;if(n){let s=et.garrison(t,n.b,n.x,n.z);_i(),s.left&&(Yl.textContent=s.slots?`Huset har ${s.slots} vinduespladser \u2013 ${s.left} soldater blev udenfor`:"Huset har ingen vinduer at st\xE5 ved",setTimeout(_i,3e3))}else e&&wn.activeAt(e.x,e.z)&&et.order(t,e.x,e.z,i.shiftKey)}Xn=null}else i.button===1&&(ea=null)});Qi.addEventListener("wheel",i=>{i.preventDefault();let e=Math.pow(1.0016,i.deltaY),t=Re.want;Re.want=pi(Re.want*e,ob,ab);let n=1-Re.want/t,s=gi(i.clientX,i.clientY);s&&n>0&&(Re.x=ta(Re.x+(s.x-Re.x)*n),Re.z=na(Re.z+(s.z-Re.z)*n))},{passive:!1});var Sn=new Set;window.addEventListener("keydown",i=>{Sn.add(i.code),i.code==="AltLeft"&&i.preventDefault(),i.code==="Escape"&&(xi?eo(!1):Ks([],!1)),i.code==="KeyG"&&eo(!xi);let e={KeyZ:0,KeyX:1,KeyC:2}[i.code];if(e!==void 0&&!i.ctrlKey&&Gm(e),i.code==="KeyH"&&Xm(),i.code==="KeyP"&&Zm(),i.code==="KeyF"){let n=gi(to.x,to.y);n&&et.face(xn(),n.x,n.z)}let t=/^(Digit|Numpad)([1-9])$/.exec(i.code);if(t){let n=+t[2];if(i.preventDefault(),i.altKey||i.ctrlKey)Xl(n,xn(),!1);else if(i.shiftKey)Xl(n,xn(),!0);else{let s=qm(n,!1),r=performance.now();ff.n===n&&r-ff.t<400&&Ym(s),ff={n,t:r}}}if(i.code==="KeyA"&&i.ctrlKey&&(i.preventDefault(),Ks(Ut.filter(n=>n.alive),!1)),i.code==="Space"){i.preventDefault();let n=xn()[0]??Ut.find(s=>s.alive);n&&(Re.x=n.x,Re.z=n.z)}});window.addEventListener("keyup",i=>Sn.delete(i.code));window.addEventListener("blur",()=>Sn.clear());window.addEventListener("resize",()=>{En.setSize(window.innerWidth,window.innerHeight),mi.aspect=window.innerWidth/window.innerHeight,mi.updateProjectionMatrix()});var gf=document.getElementById("fog");gf.addEventListener("click",()=>{et.state.fog=!et.state.fog,no(gf,et.state.fog?"til":"fra",et.state.fog)});var xf=document.getElementById("combat");xf.addEventListener("click",()=>{et.state.combat=!et.state.combat,no(xf,et.state.combat?"til":"fra",et.state.combat)});no(gf,et.state.fog?"til":"fra",et.state.fog);no(xf,et.state.combat?"til":"fra",et.state.combat);var jo=typeof ln<"u"?ln:{v:"dev",built:""};{let i=document.getElementById("version");i.textContent=`version ${jo.v}`,i.title=jo.built?`bygget ${jo.built}`:"udviklingsudgave";let e=()=>fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(t=>t.json()).then(t=>{typeof jo.v=="number"&&t.v>jo.v&&(i.textContent=`version ${t.v} er klar \u2013 klik for at opdatere`,i.classList.add("old"),i.title="Slaget er gemt og forts\xE6tter efter opdateringen",i.onclick=()=>{Kl(),location.reload()})}).catch(()=>{});location.protocol.startsWith("http")&&(e(),setInterval(e,12e4))}var Jm=zm;function Kl(){if(!Jm)try{localStorage.setItem(ql,JSON.stringify({counts:Wn,cam:{x:Math.round(Re.x),z:Math.round(Re.z),dist:Math.round(Re.dist),yaw:Math.round(Re.yaw*100)/100},battle:et.save()}))}catch(i){console.warn("Slaget kunne ikke gemmes",i)}}setInterval(Kl,5e3);window.addEventListener("pagehide",Kl);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Kl()});var gn={x0:0,z0:0,x1:0,z1:0,cx:0,cz:0,dist:0};function jm(i){gn.x0=gn.z0=1/0,gn.x1=gn.z1=-1/0;let e=Re.dist*3;for(let[t,n]of[[0,0],[1,0],[0,1],[1,1],[.5,0],[.5,1]]){let s=gi(t*window.innerWidth,n*window.innerHeight);if(!s||Math.hypot(s.x-Re.x,s.z-Re.z)>e){let r=s??new N(Re.x,0,Re.z-e),o=r.x-Re.x,a=r.z-Re.z,l=Math.hypot(o,a)||1;s=new N(Re.x+o/l*e,0,Re.z+a/l*e)}gn.x0=Math.min(gn.x0,s.x),gn.x1=Math.max(gn.x1,s.x),gn.z0=Math.min(gn.z0,s.z),gn.z1=Math.max(gn.z1,s.z)}return gn.cx=Re.x,gn.cz=Re.z,gn.dist=Re.dist,Js.update(gn,i)}var Um=performance.now(),df=0,pb=.05,mb=1800,Pi=vt.has("gap")?+vt.get("gap"):0;function Qm(i){let e=Math.max(0,(i-Um)/1e3);return Um=i,Qr||(Pi=Math.min(mb,Pi+e*jr)),e}function eg(i){let e=performance.now(),t=0;for(;Pi>1e-4&&t<i*8&&(t===0||performance.now()-e<i);){let n=Math.min(pb,Pi);et.update(n,Re.dist,Re.x,Re.z),Pi-=n,t++}return t}var ia=document.createElement("div");ia.className="panel";ia.style.cssText="top:56px;left:50%;transform:translateX(-50%);display:none;font-size:14px;white-space:nowrap";document.body.appendChild(ia);var gb=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;setInterval(()=>{document.hidden&&(Qm(performance.now()),eg(150))},1e3);function tg(i){let e=Qm(i),t=Math.min(.05,e),n=Re.dist*.9*t,s=0,r=0;if(!Sn.has("ControlLeft")&&!Sn.has("ControlRight")&&((Sn.has("KeyW")||Sn.has("ArrowUp"))&&(r-=1),(Sn.has("KeyS")||Sn.has("ArrowDown"))&&(r+=1),(Sn.has("KeyA")||Sn.has("ArrowLeft"))&&(s-=1),(Sn.has("KeyD")||Sn.has("ArrowRight"))&&(s+=1)),s||r){let a=Math.cos(Re.yaw),l=Math.sin(Re.yaw);Re.x=ta(Re.x+(s*a+r*l)*n),Re.z=na(Re.z+(-s*l+r*a)*n)}Sn.has("KeyQ")&&(Re.wantYaw+=t*1.4),Sn.has("KeyE")&&(Re.wantYaw-=t*1.4);let o=1-Math.exp(-t*12);Re.dist+=(Re.want-Re.dist)*o,Re.yaw+=(Re.wantYaw-Re.yaw)*o,Gl(),lb(),jm(6),Qr||Pi<=1e-4?et.update(0,Re.dist,Re.x,Re.z):eg(Pi>1?30:12),ia.style.display=Pi>2?"":"none",Pi>2&&(ia.textContent=`Spoler frem til nu \u2026 ${gb(Pi)} spilletid tilbage`),df-=t,df<=0&&(df=.5,_i()),Cu.value=i/1e3,En.render(Zs,mi),requestAnimationFrame(tg)}Gl();_i();for(let i=0;i<12&&jm(120)>0;i++);vm().then(i=>et.setModel(i)).catch(i=>console.error("Soldatmodellen kunne ikke indl\xE6ses",i)).finally(()=>{document.getElementById("loading").remove(),requestAnimationFrame(tg)});window.__game={army:et,nav:_f,cam:Re,stats:km,players:Ut,world:Js,M:wn};vt.has("auto")&&setTimeout(()=>{Ks(Ut,!1);let i=et.order(Ut,et.start[0]+parseFloat(vt.get("dx")??"90"),et.start[1]+parseFloat(vt.get("dz")??"-60"));document.title=`moved=${i} stats=${JSON.stringify(km)} units=${et.units.length}`},300);vt.has("blasts")&&setTimeout(()=>{for(let i=0;i<+vt.get("blasts");i++)et.explode(Re.x+(Math.random()-.5)*50,Re.z+(Math.random()-.5)*50)},300);vt.has("swap")&&setTimeout(()=>{let i=Ut.filter(l=>l.role!=="mortar"),e=i.length>>1,t=i.slice(0,e),n=i.slice(e),s=l=>[l.reduce((c,h)=>c+h.x,0)/l.length,l.reduce((c,h)=>c+h.z,0)/l.length],r=s(t),o=s(n),a=+vt.get("swap");et.order(t,o[0]+a,o[1]),et.order(n,r[0]-a,r[1])},300);var Gn=null;vt.has("house")&&setTimeout(()=>{let i=null,e=1/0;for(let n of Js.buildings){if(!n.o.windows)continue;let s=Math.hypot(n.box.cx-et.start[0],n.box.cz-et.start[1]);s<e&&s>+vt.get("house")&&(e=s,i=n)}let t=et.garrison(Ut.filter(n=>n.role!=="mortar"),i,i.box.cx,i.box.cz+50);Gn=i,Re.x=i.box.cx,Re.z=i.box.cz,vt.has("burn")&&et.ignite(i,+vt.get("burn")),document.title="house "+JSON.stringify(t)},300);vt.has("debug")&&setTimeout(()=>{let i=parseInt(vt.get("sim")??"0"),e=performance.now(),t="";for(let a=0;a<i;a++)et.update(.05,300,Re.x,Re.z),Gn&&a===+vt.get("shell")&&(t=JSON.stringify(et.fireMission(Ut,Gn.box.cx,Gn.box.cz))+" housedBefore="+Ut.filter(l=>l.in).length);let n=Math.round(performance.now()-e),s=En.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=document.createElement("pre");o.id="debug",o.textContent=JSON.stringify({gpu:r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"?",shadowMap:!!Qt.shadow.map,mapSize:Qt.shadow.map?[Qt.shadow.map.width,Qt.shadow.map.height]:null,sunPos:Qt.position.toArray().map(Math.round),target:Qt.target.position.toArray().map(Math.round),ext:mf,calls:En.info.render.calls,tris:En.info.render.triangles,world:Js.stats(),title:document.title,moving:Ut.filter(a=>a.path).length,resumed:Bm,saveKB:Math.round((localStorage.getItem(ql)||"").length/1024),deadP:Ut.filter(a=>!a.alive).length,posHash:Ut.reduce((a,l)=>a+l.x+l.z,0).toFixed(1),craters:0,fireLog:t,house:Gn&&{fire:!!Gn.fire,burnt:!!Gn.burnt,t:Gn.fire&&Gn.fire.t,char:Gn.char,ruin:!!Gn.ruin,refs:Gn.refs&&Gn.refs.length},housed:Ut.filter(a=>a.in).length,shellsLeft:et.units.filter(a=>a.role==="mortar").reduce((a,l)=>a+l.ammo,0),entering:Ut.filter(a=>a.enter).length,simMs:n,foe:(()=>{let a=et.units.filter(l=>l.team==="enemy"&&l.alive);return{alive:a.length,z:Math.round(a.reduce((l,c)=>l+c.z,0)/(a.length||1)),moving:a.filter(l=>l.path).length,fighting:a.filter(l=>l.target).length}})(),state:et.state,broken:et.units.filter(a=>a.broken).length,shocked:et.units.filter(a=>a.alive&&a.shock>.3).length,ghosts:et.units.filter(a=>a.ghost&&a.ghost.visible).length,alive:et.units.filter(a=>a.alive).length,aliveP:Ut.filter(a=>a.alive).length,pos:Ut.map(a=>[Math.round(a.x),Math.round(a.z),a.path?1:0].join("/")).join(" "),firstPlayer:[Ut[0].x,Ut[0].z].map(Math.round),start:et.start}),document.body.appendChild(o)},parseFloat(vt.get("debug"))||1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
