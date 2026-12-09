(()=>{var Ht={v:16,built:"9/12 16:19"};var Ag=0,xd=1,Rg=2;var Wp=0,tc=1,nc=2,yi=3,Vi=0,zn=1,Zt=2,ki=0,Hi=1,hs=2,_d=3,yd=4,Cg=5,lr=100,Ig=101,Pg=102,Lg=103,Dg=104,Ug=200,Ng=201,zg=202,Og=203,Mh=204,bh=205,Fg=206,Bg=207,kg=208,Hg=209,Vg=210,Gg=211,Wg=212,Xg=213,qg=214,Sh=0,wh=1,Eh=2,to=3,Th=4,Ah=5,Rh=6,Ch=7,Xp=0,Yg=1,Kg=2,Us=0,$g=1,Zg=2,Jg=3,Gu=4,jg=5,Qg=6,ex=7,vd="attached",tx="detached",qp=300,no=301,io=302,Ih=303,Ph=304,ic=306,bn=1e3,os=1001,ra=1002,Mn=1003,Wu=1004;var $r=1005;var vn=1006,Qo=1007;var Bi=1008;var us=1009,Yp=1010,Kp=1011,oa=1012,Xu=1013,hr=1014,bi=1015,Yn=1016,qu=1017,Yu=1018,so=1020,$p=35902,Zp=1021,Jp=1022,Nn=1023,jp=1024,Qp=1025,jr=1026,ro=1027,Ku=1028,$u=1029,em=1030,Zu=1031;var Ju=1033,xl=33776,_l=33777,yl=33778,vl=33779,Lh=35840,Dh=35841,Uh=35842,Nh=35843,zh=36196,Oh=37492,Fh=37496,Bh=37808,kh=37809,Hh=37810,Vh=37811,Gh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,Kh=37817,$h=37818,Zh=37819,Jh=37820,jh=37821,Ml=36492,Qh=36494,eu=36495,tm=36283,tu=36284,nu=36285,iu=36286;var oo=2300,ao=2301,Bc=2302,Md=2400,bd=2401,Sd=2402,nx=2500;var nm=0,sc=1,va=2,ix=3200,sx=3201;var im=0,rx=1,Ps="",wt="srgb",Sn="srgb-linear",rc="linear",Ut="srgb";var Ir=7680;var wd=519,ox=512,ax=513,lx=514,sm=515,cx=516,hx=517,ux=518,fx=519,su=35044,rm=35048;var Ed="300 es",as=2e3,bl=2001,Ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,ea=Math.PI/180,lo=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function cn(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function dx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function px(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function mx(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function gx(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _x(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vx(i,e){return i+Math.random()*(e-i)}function Mx(i){return i*(.5-Math.random())}function bx(i){i!==void 0&&(Td=i);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sx(i){return i*ea}function wx(i){return i*lo}function Ex(i){return(i&i-1)===0&&i!==0}function Tx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ax(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oc={DEG2RAD:ea,RAD2DEG:lo,generateUUID:ii,clamp:cn,euclideanModulo:ju,mapLinear:dx,inverseLerp:px,lerp:ta,damp:mx,pingpong:gx,smoothstep:xx,smootherstep:_x,randInt:yx,randFloat:vx,randFloatSpread:Mx,seededRandom:bx,degToRad:Sx,radToDeg:wx,isPowerOfTwo:Ex,ceilPowerOfTwo:Tx,floorPowerOfTwo:Ax,setQuaternionFromProperEuler:Rx,normalize:Dt,denormalize:Mi},Ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],E=s[1],v=s[4],M=s[7],F=s[2],L=s[5],N=s[8];return r[0]=o*y+a*E+l*F,r[3]=o*g+a*v+l*L,r[6]=o*p+a*M+l*N,r[1]=c*y+h*E+u*F,r[4]=c*g+h*v+u*L,r[7]=c*p+h*M+u*N,r[2]=f*y+d*E+m*F,r[5]=f*g+d*v+m*L,r[8]=f*p+d*M+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kc.makeScale(e,t)),this}rotate(e){return this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kc=new mt;function om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cx(){let i=aa("canvas");return i.style.display="block",i}var Ad={};function Jo(i){i in Ad||(Ad[i]=!0,console.warn(i))}function Ix(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Px(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var St={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ps?rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rd=[.64,.33,.3,.6,.15,.06],Cd=[.2126,.7152,.0722],Id=[.3127,.329],Pd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);St.define({[Sn]:{primaries:Rd,whitePoint:Id,transfer:rc,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:Cd,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:Rd,whitePoint:Id,transfer:Ut,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:Cd,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}});var Pr,ru=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pr===void 0&&(Pr=aa("canvas")),Pr.width=e.width,Pr.height=e.height;let n=Pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dx=0,Sl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hc(s[o].image)):r.push(Hc(s[o]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ux=0,hn=class i extends Ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=os,s=os,r=vn,o=Bi,a=Nn,l=us,c=i.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ii(),this.name="",this.source=new Sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=qp;hn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,F=(p+1)/2,L=(h+f)/4,N=(u+y)/4,B=(m+g)/4;return v>M&&v>F?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=L/n,r=N/n):M>F?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=B/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=N/r,s=B/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-y)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ou=class extends Ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wl=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var au=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*y,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let F=Math.sqrt(v),L=Math.atan2(F,p*E);g=Math.sin(g*L)/F,a=Math.sin(a*L)/F}let M=a*E;if(l=l*g+f*M,c=c*g+d*M,h=h*g+m*M,u=u*g+y*M,g===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new U,Dd=new Jt,si=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Ba.subVectors(this.max,ko),Lr.subVectors(e.a,ko),Dr.subVectors(e.b,ko),Ur.subVectors(e.c,ko),Es.subVectors(Dr,Lr),Ts.subVectors(Ur,Dr),tr.subVectors(Lr,Ur);let t=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-tr.z,tr.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,tr.z,0,-tr.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-tr.y,tr.x,0];return!Gc(t,Lr,Dr,Ur,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,Lr,Dr,Ur,Ba))?!1:(ka.crossVectors(Es,Ts),t=[ka.x,ka.y,ka.z],Gc(t,Lr,Dr,Ur,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},es=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,Fa=new si,Lr=new U,Dr=new U,Ur=new U,Es=new U,Ts=new U,tr=new U,ko=new U,Ba=new U,ka=new U,nr=new U;function Gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nx=new si,Ho=new U,Wc=new U,Xn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Wc)),this.expandByPoint(Ho.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ts=new U,Xc=new U,Ha=new U,As=new U,qc=new U,Va=new U,Yc=new U,ur=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xc.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),As.copy(this.origin).sub(Xc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ha),a=As.dot(this.direction),l=-As.dot(Ha),c=As.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(Ha,f),d}intersectSphere(e,t){ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){qc.subVectors(t,e),Va.subVectors(n,e),Yc.crossVectors(qc,Va);let o=this.direction.dot(Yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,e);let l=a*this.direction.dot(Va.crossVectors(As,Va));if(l<0)return null;let c=a*this.direction.dot(qc.cross(As));if(c<0||l+c>o)return null;let h=-a*As.dot(Yc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;t[0]=f+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zx,e,Ox)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Rs.crossVectors(n,Gn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Rs.crossVectors(n,Gn)),Rs.normalize(),Ga.crossVectors(Gn,Rs),s[0]=Rs.x,s[4]=Ga.x,s[8]=Gn.x,s[1]=Rs.y,s[5]=Ga.y,s[9]=Gn.y,s[2]=Rs.z,s[6]=Ga.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],E=n[3],v=n[7],M=n[11],F=n[15],L=s[0],N=s[4],B=s[8],R=s[12],S=s[1],D=s[5],se=s[9],Y=s[13],K=s[2],Q=s[6],le=s[10],Te=s[14],ue=s[3],Re=s[7],V=s[11],ne=s[15];return r[0]=o*L+a*S+l*K+c*ue,r[4]=o*N+a*D+l*Q+c*Re,r[8]=o*B+a*se+l*le+c*V,r[12]=o*R+a*Y+l*Te+c*ne,r[1]=h*L+u*S+f*K+d*ue,r[5]=h*N+u*D+f*Q+d*Re,r[9]=h*B+u*se+f*le+d*V,r[13]=h*R+u*Y+f*Te+d*ne,r[2]=m*L+y*S+g*K+p*ue,r[6]=m*N+y*D+g*Q+p*Re,r[10]=m*B+y*se+g*le+p*V,r[14]=m*R+y*Y+g*Te+p*ne,r[3]=E*L+v*S+M*K+F*ue,r[7]=E*N+v*D+M*Q+F*Re,r[11]=E*B+v*se+M*le+F*V,r[15]=E*R+v*Y+M*Te+F*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],E=u*g*c-y*f*c+y*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,M=h*y*c-m*u*c+m*a*d-o*y*d-h*a*p+o*u*p,F=m*u*l-h*y*l-m*a*f+o*y*f+h*a*g-o*u*g,L=t*E+n*v+s*M+r*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=E*N,e[1]=(y*f*r-u*g*r-y*s*d+n*g*d+u*s*p-n*f*p)*N,e[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*p+n*l*p)*N,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*N,e[4]=v*N,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*N,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*N,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*N,e[8]=M*N,e[9]=(m*u*r-h*y*r-m*n*d+t*y*d+h*n*p-t*u*p)*N,e[10]=(o*y*r-m*a*r+m*n*c-t*y*c-o*n*p+t*a*p)*N,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*N,e[12]=F*N,e[13]=(h*y*s-m*u*s+m*n*f-t*y*f-h*n*g+t*u*g)*N,e[14]=(m*a*s-o*y*s-m*n*l+t*y*l+o*n*g-t*a*g)*N,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,y=o*h,g=o*u,p=a*u,E=l*c,v=l*h,M=l*u,F=n.x,L=n.y,N=n.z;return s[0]=(1-(y+p))*F,s[1]=(d+M)*F,s[2]=(m-v)*F,s[3]=0,s[4]=(d-M)*L,s[5]=(1-(f+p))*L,s[6]=(g+E)*L,s[7]=0,s[8]=(m+v)*N,s[9]=(g-E)*N,s[10]=(1-(f+y))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let c=1/r,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=as){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===as)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===bl)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=as){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,m,y;if(a===as)m=(o+r)*u,y=-2*u;else if(a===bl)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nr=new U,xi=new ht,zx=new U(0,0,0),Ox=new U(1,1,1),Rs=new U,Ga=new U,Gn=new U,Ud=new ht,Nd=new Jt,Gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fx=0,zd=new U,zr=new Jt,ns=new ht,Wa=new U,Vo=new U,Bx=new U,kx=new Jt,Od=new U(1,0,0),Fd=new U(0,1,0),Bd=new U(0,0,1),kd={type:"added"},Hx={type:"removed"},Or={type:"childadded",child:null},Kc={type:"childremoved",child:null},qt=class i extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Gi,n=new Jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new mt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Vo,Wa,this.up):ns.lookAt(Wa,Vo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(ns),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Or.child=e,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,kx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new U(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new U,is=new U,$c=new U,ss=new U,Fr=new U,Br=new U,Hd=new U,Zc=new U,Jc=new U,jc=new U,Qc=new Tt,eh=new Tt,th=new Tt,Ls=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),is.subVectors(n,t),$c.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(is),l=_i.dot($c),c=is.dot(is),h=is.dot($c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qc.setScalar(0),eh.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),is.subVectors(e,t),_i.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),is.subVectors(this.a,this.b),_i.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Br.subVectors(r,n),Zc.subVectors(e,n);let l=Fr.dot(Zc),c=Br.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,s);let h=Fr.dot(Jc),u=Br.dot(Jc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Fr,o);jc.subVectors(e,r);let d=Fr.dot(jc),m=Br.dot(jc);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Br,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Hd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Hd,a);let p=1/(g+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=ju(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nh(o,r,e+1/3),this.g=nh(o,r,e),this.b=nh(o,r,e-1/3)}return St.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return St.fromWorkingColorSpace(yn.copy(this),e),Math.round(cn(yn.r*255,0,255))*65536+Math.round(cn(yn.g*255,0,255))*256+Math.round(cn(yn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=wt){St.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(Xa);let n=ta(Cs.h,Xa.h,t),s=ta(Cs.s,Xa.s,t),r=ta(Cs.l,Xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ke;Ke.NAMES=am;var Vx=0,On=class extends Ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ii(),this.name="",this.blending=Hi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=bh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mh&&(n.blendSrc=this.blendSrc),this.blendDst!==bh&&(n.blendDst=this.blendDst),this.blendEquation!==lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends On{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new U,qa=new Ie,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var El=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tl=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gx=0,ni=new ht,ih=new qt,kr=new U,Wn=new si,Go=new si,ln=new U,Rt=class i extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?Tl:El)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Wn.min,Go.min),Wn.expandByPoint(ln),ln.addVectors(Wn.max,Go.max),Wn.expandByPoint(ln)):(Wn.expandByPoint(Go.min),Wn.expandByPoint(Go.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(e,c),ln.add(kr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new U,l[B]=new U;let c=new U,h=new U,u=new U,f=new Ie,d=new Ie,m=new Ie,y=new U,g=new U;function p(B,R,S){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[B].add(y),a[R].add(y),a[S].add(y),l[B].add(g),l[R].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,R=E.length;B<R;++B){let S=E[B],D=S.start,se=S.count;for(let Y=D,K=D+se;Y<K;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let v=new U,M=new U,F=new U,L=new U;function N(B){F.fromBufferAttribute(s,B),L.copy(F);let R=a[B];v.copy(R),v.sub(F.multiplyScalar(F.dot(R))).normalize(),M.crossVectors(L,R);let D=M.dot(l[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,D)}for(let B=0,R=E.length;B<R;++B){let S=E[B],D=S.start,se=S.count;for(let Y=D,K=D+se;Y<K;Y+=3)N(e.getX(Y+0)),N(e.getX(Y+1)),N(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new ht,ir=new ur,Ya=new Xn,Gd=new U,Ka=new U,$a=new U,Za=new U,sh=new U,Ja=new U,Wd=new U,ja=new U,ct=class extends qt{constructor(e=new Rt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(sh.fromBufferAttribute(u,e),o?Ja.addScaledVector(sh,h):Ja.addScaledVector(sh.sub(t),h))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Ya.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Ya,Gd)===null||ir.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=E,F=v;M<F;M+=3){let L=a.getX(M),N=a.getX(M+1),B=a.getX(M+2);s=Qa(this,p,e,n,c,h,u,L,N,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let E=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=Qa(this,o,e,n,c,h,u,E,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=E,F=v;M<F;M+=3){let L=M,N=M+1,B=M+2;s=Qa(this,p,e,n,c,h,u,L,N,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let E=g,v=g+1,M=g+2;s=Qa(this,o,e,n,c,h,u,E,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wx(i,e,t,n,s,r,o,a){let l;if(e.side===zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;ja.copy(a),ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ja);return c<t.near||c>t.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ka),i.getVertexPosition(l,$a),i.getVertexPosition(c,Za);let h=Wx(i,e,t,n,Ka,$a,Za,Wd);if(h){let u=new U;Ls.getBarycoord(Wd,Ka,$a,Za,u),s&&(h.uv=Ls.getInterpolatedAttribute(s,a,l,c,u,new Ie)),r&&(h.uv1=Ls.getInterpolatedAttribute(r,a,l,c,u,new Ie)),o&&(h.normal=Ls.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ls.getNormal(Ka,$a,Za,f.normal),h.face=f,h.barycoord=u}return h}var tn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function m(y,g,p,E,v,M,F,L,N,B,R){let S=M/N,D=F/B,se=M/2,Y=F/2,K=L/2,Q=N+1,le=B+1,Te=0,ue=0,Re=new U;for(let V=0;V<le;V++){let ne=V*D-Y;for(let xe=0;xe<Q;xe++){let Ae=xe*S-se;Re[y]=Ae*E,Re[g]=ne*v,Re[p]=K,c.push(Re.x,Re.y,Re.z),Re[y]=0,Re[g]=0,Re[p]=L>0?1:-1,h.push(Re.x,Re.y,Re.z),u.push(xe/N),u.push(1-V/B),Te+=1}}for(let V=0;V<B;V++)for(let ne=0;ne<N;ne++){let xe=f+ne+Q*V,Ae=f+ne+Q*(V+1),j=f+(ne+1)+Q*(V+1),_e=f+(ne+1)+Q*V;l.push(xe,Ae,_e),l.push(Ae,j,_e),ue+=6}a.addGroup(d,ue,R),d+=ue,f+=Te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function co(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=co(i[t]);for(let s in n)e[s]=n[s]}return e}function Xx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var xo={clone:co,merge:Cn},qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends On{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=Xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Al=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=as}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new U,Xd=new Ie,qd=new Ie,en=class extends Al{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Vr=1,lu=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new en(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new en(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new en(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let l=new en(Hr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new en(Hr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===as)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rl=class extends hn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:no,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:ki});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=vn),new lu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rh=new U,Kx=new U,$x=new mt,vi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$x.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Xn,el=new U,ca=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=as){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],E=s[13],v=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,g-d,M-p).normalize(),n[1].setComponents(l+r,f+c,g+d,M+p).normalize(),n[2].setComponents(l+o,f+h,g+m,M+E).normalize(),n[3].setComponents(l-o,f-h,g-m,M-E).normalize(),n[4].setComponents(l-a,f-u,g-y,M-v).normalize(),t===as)n[5].setComponents(l+a,f+u,g+y,M+v).normalize();else if(t===bl)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let E=p*f-o;for(let v=0;v<c;v++){let M=v*u-r;m.push(M,-E,0),y.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let v=E+c*p,M=E+c*(p+1),F=E+1+c*(p+1),L=E+1+c*p;d.push(v,M,L),d.push(M,F,L)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,Qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,M_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
}`,Z_=`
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Jx,alphahash_pars_fragment:jx,alphamap_fragment:Qx,alphamap_pars_fragment:e_,alphatest_fragment:t_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:l_,bsdfs:c_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:x_,color_pars_vertex:__,color_vertex:y_,common:v_,cube_uv_reflection_fragment:M_,defaultnormal_vertex:b_,displacementmap_pars_vertex:S_,displacementmap_vertex:w_,emissivemap_fragment:E_,emissivemap_pars_fragment:T_,colorspace_fragment:A_,colorspace_pars_fragment:R_,envmap_fragment:C_,envmap_common_pars_fragment:I_,envmap_pars_fragment:P_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:G_,envmap_vertex:D_,fog_vertex:U_,fog_pars_vertex:N_,fog_fragment:z_,fog_pars_fragment:O_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:B_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:H_,lights_pars_begin:V_,lights_toon_fragment:W_,lights_toon_pars_fragment:X_,lights_phong_fragment:q_,lights_phong_pars_fragment:Y_,lights_physical_fragment:K_,lights_physical_pars_fragment:$_,lights_fragment_begin:Z_,lights_fragment_maps:J_,lights_fragment_end:j_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:sy,map_particle_fragment:ry,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:hy,morphnormal_vertex:uy,morphtarget_pars_vertex:fy,morphtarget_vertex:dy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:xy,normal_vertex:_y,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:by,iridescence_pars_fragment:Sy,opaque_fragment:wy,packing:Ey,premultiplied_alpha_fragment:Ty,project_vertex:Ay,dithering_fragment:Ry,dithering_pars_fragment:Cy,roughnessmap_fragment:Iy,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Dy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Ny,skinbase_vertex:zy,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:Hy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Gy,transmission_fragment:Wy,transmission_pars_fragment:Xy,uv_pars_fragment:qy,uv_pars_vertex:Yy,uv_vertex:Ky,worldpos_vertex:$y,background_vert:Zy,background_frag:Jy,backgroundCube_vert:jy,backgroundCube_frag:Qy,cube_vert:ev,cube_frag:tv,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:_v,meshphong_frag:yv,meshphysical_vert:vv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Ev,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},Xe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fi={basic:{uniforms:Cn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Cn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Cn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Cn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Cn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Cn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Cn([Xe.points,Xe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Cn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Cn([Xe.common,Xe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Cn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Cn([Xe.sprite,Xe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Cn([Xe.common,Xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Cn([Xe.lights,Xe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Fi.physical={uniforms:Cn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var tl={r:0,b:0,g:0},rr=new Gi,Iv=new ht;function Pv(i,e,t,n,s,r,o){let a=new Ke(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function y(E){let v=!1,M=m(E);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===ic)?(h===void 0&&(h=new ct(new tn(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:co(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rr.copy(v.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(rr)),h.material.toneMapped=St.getTransfer(M.colorSpace)!==Ut,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ct(new Fn(2,2),new jt({name:"BackgroundMaterial",uniforms:co(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=St.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(tl,lm(i)),n.buffers.color.setClear(tl.r,tl.g,tl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:y,addToRenderList:g}}function Lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,D,se,Y,K){let Q=!1,le=u(Y,se,D);r!==le&&(r=le,c(r.object)),Q=d(S,Y,se,K),Q&&m(S,Y,se,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(S,D,se,Y),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,se){let Y=se.wireframe===!0,K=n[S.id];K===void 0&&(K={},n[S.id]=K);let Q=K[D.id];Q===void 0&&(Q={},K[D.id]=Q);let le=Q[Y];return le===void 0&&(le=f(l()),Q[Y]=le),le}function f(S){let D=[],se=[],Y=[];for(let K=0;K<t;K++)D[K]=0,se[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:se,attributeDivisors:Y,object:S,attributes:{},index:null}}function d(S,D,se,Y){let K=r.attributes,Q=D.attributes,le=0,Te=se.getAttributes();for(let ue in Te)if(Te[ue].location>=0){let V=K[ue],ne=Q[ue];if(ne===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),V===void 0||V.attribute!==ne||ne&&V.data!==ne.data)return!0;le++}return r.attributesNum!==le||r.index!==Y}function m(S,D,se,Y){let K={},Q=D.attributes,le=0,Te=se.getAttributes();for(let ue in Te)if(Te[ue].location>=0){let V=Q[ue];V===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let ne={};ne.attribute=V,V&&V.data&&(ne.data=V.data),K[ue]=ne,le++}r.attributes=K,r.attributesNum=le,r.index=Y}function y(){let S=r.newAttributes;for(let D=0,se=S.length;D<se;D++)S[D]=0}function g(S){p(S,0)}function p(S,D){let se=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;se[S]=1,Y[S]===0&&(i.enableVertexAttribArray(S),Y[S]=1),K[S]!==D&&(i.vertexAttribDivisor(S,D),K[S]=D)}function E(){let S=r.newAttributes,D=r.enabledAttributes;for(let se=0,Y=D.length;se<Y;se++)D[se]!==S[se]&&(i.disableVertexAttribArray(se),D[se]=0)}function v(S,D,se,Y,K,Q,le){le===!0?i.vertexAttribIPointer(S,D,se,K,Q):i.vertexAttribPointer(S,D,se,Y,K,Q)}function M(S,D,se,Y){y();let K=Y.attributes,Q=se.getAttributes(),le=D.defaultAttributeValues;for(let Te in Q){let ue=Q[Te];if(ue.location>=0){let Re=K[Te];if(Re===void 0&&(Te==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),Te==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor)),Re!==void 0){let V=Re.normalized,ne=Re.itemSize,xe=e.get(Re);if(xe===void 0)continue;let Ae=xe.buffer,j=xe.type,_e=xe.bytesPerElement,Pe=j===i.INT||j===i.UNSIGNED_INT||Re.gpuType===Xu;if(Re.isInterleavedBufferAttribute){let de=Re.data,Ce=de.stride,Me=Re.offset;if(de.isInstancedInterleavedBuffer){for(let P=0;P<ue.locationSize;P++)p(ue.location+P,de.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let P=0;P<ue.locationSize;P++)g(ue.location+P);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let P=0;P<ue.locationSize;P++)v(ue.location+P,ne/ue.locationSize,j,V,Ce*_e,(Me+ne/ue.locationSize*P)*_e,Pe)}else{if(Re.isInstancedBufferAttribute){for(let de=0;de<ue.locationSize;de++)p(ue.location+de,Re.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let de=0;de<ue.locationSize;de++)g(ue.location+de);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let de=0;de<ue.locationSize;de++)v(ue.location+de,ne/ue.locationSize,j,V,ne*_e,ne/ue.locationSize*de*_e,Pe)}}else if(le!==void 0){let V=le[Te];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(ue.location,V);break;case 3:i.vertexAttrib3fv(ue.location,V);break;case 4:i.vertexAttrib4fv(ue.location,V);break;default:i.vertexAttrib1fv(ue.location,V)}}}}E()}function F(){B();for(let S in n){let D=n[S];for(let se in D){let Y=D[se];for(let K in Y)h(Y[K].object),delete Y[K];delete D[se]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let se in D){let Y=D[se];for(let K in Y)h(Y[K].object),delete Y[K];delete D[se]}delete n[S.id]}function N(S){for(let D in n){let se=n[D];if(se[S.id]===void 0)continue;let Y=se[S.id];for(let K in Y)h(Y[K].object),delete Y[K];delete se[S.id]}}function B(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:R,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function Dv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*f[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Nn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let B=N===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==us&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==bi&&!B)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:F,maxSamples:L}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,v=E*4,M=p.clippingState||null;l.value=M,M=h(m,f,v,d);for(let F=0;F!==v;++F)M[F]=t[F];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=d;v!==y;++v,M+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function zv(i){let e=new WeakMap;function t(o,a){return a===Ih?o.mapping=no:a===Ph&&(o.mapping=io),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ih||a===Ph)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zs=class extends Al{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zr=4,Yd=[.125,.215,.35,.446,.526,.582],cr=20,oh=new zs,Kd=new Ke,ah=null,lh=0,ch=0,hh=!1,ar=(1+Math.sqrt(5))/2,Gr=1/ar,$d=[new U(-ar,Gr,0),new U(ar,Gr,0),new U(-Gr,0,ar),new U(Gr,0,ar),new U(0,ar,-Gr),new U(0,ar,Gr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,lh,ch),this._renderer.xr.enabled=hh,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Yn,format:Nn,colorSpace:Sn,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Fv(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,s){let a=new en(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Kd),h.toneMapping=Us,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),m=new ct(new tn,d),y=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,y=!0):(d.color.copy(Kd),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;nl(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===no||e.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$d[(s-r-1)%$d.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ct(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cr-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):cr;g>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cr}`);let p=[],E=0;for(let N=0;N<cr;++N){let B=N/y,R=Math.exp(-B*B/2);p.push(R),N===0?E+=R:N<g&&(E+=2*R)}for(let N=0;N<p.length;N++)p[N]=p[N]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let M=this._sizeLods[s],F=3*M*(s>v-Zr?s-v+Zr:0),L=4*(this._cubeSize-M);nl(t,F,L,3*M,2*M),l.setRenderTarget(t),l.render(u,oh)}};function Ov(i){let e=[],t=[],n=[],s=i,r=i-Zr+1+Yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Zr?l=Yd[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,p=1,E=new Float32Array(y*m*d),v=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let L=0;L<d;L++){let N=L%3*2/3-1,B=L>2?0:-1,R=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];E.set(R,y*m*L),v.set(f,g*m*L);let S=[L,L,L,L,L,L];M.set(S,p*m*L)}let F=new Rt;F.setAttribute("position",new Gt(E,y)),F.setAttribute("uv",new Gt(v,g)),F.setAttribute("faceIndex",new Gt(M,p)),e.push(F),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(i,e,t){let n=new fn(i,e,t);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Fv(i,e,t){let n=new Float32Array(cr),s=new U(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Jd(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function jd(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function Bv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ih||l===Ph,h=l===no||l===io;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Cl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Cl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let y=f.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let y=d[m];for(let g=0,p=y.length;g<p;g++)e.update(y[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let E=d.array;y=d.version;for(let v=0,M=E.length;v<M;v+=3){let F=E[v+0],L=E[v+1],N=E[v+2];f.push(F,L,L,N,N,F)}}else if(m!==void 0){let E=m.array;y=m.version;for(let v=0,M=E.length/3-1;v<M;v+=3){let F=v+0,L=v+1,N=v+2;f.push(F,L,L,N,N,F)}}else return;let g=new(om(f)?Tl:El)(f,1);g.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*y[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wv(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let M=a.attributes.position.count*v,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let L=new Float32Array(M*F*4*u),N=new wl(L,M,F,u);N.type=bi,N.needsUpdate=!0;let B=v*4;for(let S=0;S<u;S++){let D=g[S],se=p[S],Y=E[S],K=M*F*4*S;for(let Q=0;Q<D.count;Q++){let le=Q*B;d===!0&&(s.fromBufferAttribute(D,Q),L[K+le+0]=s.x,L[K+le+1]=s.y,L[K+le+2]=s.z,L[K+le+3]=0),m===!0&&(s.fromBufferAttribute(se,Q),L[K+le+4]=s.x,L[K+le+5]=s.y,L[K+le+6]=s.z,L[K+le+7]=0),y===!0&&(s.fromBufferAttribute(Y,Q),L[K+le+8]=s.x,L[K+le+9]=s.y,L[K+le+10]=s.z,L[K+le+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:N,size:new Ie(M,F)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Il=class extends hn{constructor(e,t,n,s,r,o,a,l,c,h=jr){if(h!==jr&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===jr&&(n=hr),n===void 0&&h===ro&&(n=so),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hm=new hn,Qd=new Il(1,1),um=new wl,fm=new au,dm=new Rl,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ac(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),sn(t,n)}}function Jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),sn(t,n)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),sn(t,n)}}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qd.compareFunction=sm,r=Qd):r=hm,t.setTexture2D(e||r,s)}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dm,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function uM(i){switch(i){case 5126:return qv;case 35664:return Yv;case 35665:return Kv;case 35666:return $v;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}function fM(i,e){i.uniform1fv(this.addr,e)}function dM(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function pM(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function mM(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function gM(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xM(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _M(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yM(i,e){i.uniform1iv(this.addr,e)}function vM(i,e){i.uniform2iv(this.addr,e)}function MM(i,e){i.uniform3iv(this.addr,e)}function bM(i,e){i.uniform4iv(this.addr,e)}function SM(i,e){i.uniform1uiv(this.addr,e)}function wM(i,e){i.uniform2uiv(this.addr,e)}function EM(i,e){i.uniform3uiv(this.addr,e)}function TM(i,e){i.uniform4uiv(this.addr,e)}function AM(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hm,r[o])}function RM(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function CM(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dm,r[o])}function IM(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function PM(i){switch(i){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return _M;case 5124:case 35670:return yM;case 35667:case 35671:return vM;case 35668:case 35672:return MM;case 35669:case 35673:return bM;case 5125:return SM;case 36294:return wM;case 36295:return EM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return IM}}var hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uM(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PM(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function LM(i,e,t){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rp(t,c===void 0?new hu(a,i,e):new uu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fu(a),rp(t,u)),t=u}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);LM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var DM=37297,UM=0;function NM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ap=new mt;function zM(i){St._getMatrix(ap,St.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+NM(i.getShaderSource(e),o)}else return s}function OM(i,e){let t=zM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function FM(i,e){let t;switch(e){case $g:t="Linear";break;case Zg:t="Reinhard";break;case Jg:t="Cineon";break;case Gu:t="ACESFilmic";break;case Qg:t="AgX";break;case ex:t="Neutral";break;case jg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new U;function BM(){St.getLuminanceCoefficients(il);let i=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function HM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(GM,XM)}var WM=new Map;function XM(i,e){let t=gt[e];if(t===void 0){let n=WM.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}var qM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(qM,YM)}function YM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function KM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function $M(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ZM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===io&&(e="ENVMAP_MODE_REFRACTION"),e}function JM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xp:e="ENVMAP_BLENDING_MULTIPLY";break;case Yg:e="ENVMAP_BLENDING_MIX";break;case Kg:e="ENVMAP_BLENDING_ADD";break}return e}function jM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function QM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=KM(t),c=$M(t),h=ZM(t),u=JM(t),f=jM(t),d=kM(t),m=HM(r),y=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(g=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Us?"#define TONE_MAPPING":"",t.toneMapping!==Us?gt.tonemapping_pars_fragment:"",t.toneMapping!==Us?FM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=du(o),o=cp(o,t),o=hp(o,t),a=du(a),a=cp(a,t),a=hp(a,t),o=up(o),a=up(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+g+o,M=E+p+a,F=op(s,s.VERTEX_SHADER,v),L=op(s,s.FRAGMENT_SHADER,M);s.attachShader(y,F),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(D){if(i.debug.checkShaderErrors){let se=s.getProgramInfoLog(y).trim(),Y=s.getShaderInfoLog(F).trim(),K=s.getShaderInfoLog(L).trim(),Q=!0,le=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,L);else{let Te=lp(s,F,"vertex"),ue=lp(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+se+`
`+Te+`
`+ue)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(Y===""||K==="")&&(le=!1);le&&(D.diagnostics={runnable:Q,programLog:se,vertexShader:{log:Y,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(F),s.deleteShader(L),B=new eo(s,y),R=VM(s,y)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,DM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=L,this}var e1=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function t1(i,e,t,n,s,r,o){let a=new la,l=new pu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return c.add(R),R===0?"uv":`uv${R}`}function g(R,S,D,se,Y){let K=se.fog,Q=Y.geometry,le=R.isMeshStandardMaterial?se.environment:null,Te=(R.isMeshStandardMaterial?t:e).get(R.envMap||le),ue=Te&&Te.mapping===ic?Te.image.height:null,Re=m[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let V=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ne=V!==void 0?V.length:0,xe=0;Q.morphAttributes.position!==void 0&&(xe=1),Q.morphAttributes.normal!==void 0&&(xe=2),Q.morphAttributes.color!==void 0&&(xe=3);let Ae,j,_e,Pe;if(Re){let Mt=Fi[Re];Ae=Mt.vertexShader,j=Mt.fragmentShader}else Ae=R.vertexShader,j=R.fragmentShader,l.update(R),_e=l.getVertexShaderID(R),Pe=l.getFragmentShaderID(R);let de=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Me=Y.isInstancedMesh===!0,P=Y.isBatchedMesh===!0,G=!!R.map,X=!!R.matcap,H=!!Te,C=!!R.aoMap,ye=!!R.lightMap,pe=!!R.bumpMap,Z=!!R.normalMap,q=!!R.displacementMap,te=!!R.emissiveMap,oe=!!R.metalnessMap,A=!!R.roughnessMap,w=R.anisotropy>0,W=R.clearcoat>0,ae=R.dispersion>0,J=R.iridescence>0,ee=R.sheen>0,we=R.transmission>0,be=w&&!!R.anisotropyMap,Ue=W&&!!R.clearcoatMap,ke=W&&!!R.clearcoatNormalMap,Se=W&&!!R.clearcoatRoughnessMap,Fe=J&&!!R.iridescenceMap,qe=J&&!!R.iridescenceThicknessMap,He=ee&&!!R.sheenColorMap,Ne=ee&&!!R.sheenRoughnessMap,ot=!!R.specularMap,Qe=!!R.specularColorMap,$e=!!R.specularIntensityMap,$=we&&!!R.transmissionMap,ze=we&&!!R.thicknessMap,me=!!R.gradientMap,Ee=!!R.alphaMap,Ge=R.alphaTest>0,Ve=!!R.alphaHash,at=!!R.extensions,yt=Us;R.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Ft={shaderID:Re,shaderType:R.type,shaderName:R.name,vertexShader:Ae,fragmentShader:j,defines:R.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:P,batchingColor:P&&Y._colorsTexture!==null,instancing:Me,instancingColor:Me&&Y.instanceColor!==null,instancingMorph:Me&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Sn,alphaToCoverage:!!R.alphaToCoverage,map:G,matcap:X,envMap:H,envMapMode:H&&Te.mapping,envMapCubeUVHeight:ue,aoMap:C,lightMap:ye,bumpMap:pe,normalMap:Z,displacementMap:f&&q,emissiveMap:te,normalMapObjectSpace:Z&&R.normalMapType===rx,normalMapTangentSpace:Z&&R.normalMapType===im,metalnessMap:oe,roughnessMap:A,anisotropy:w,anisotropyMap:be,clearcoat:W,clearcoatMap:Ue,clearcoatNormalMap:ke,clearcoatRoughnessMap:Se,dispersion:ae,iridescence:J,iridescenceMap:Fe,iridescenceThicknessMap:qe,sheen:ee,sheenColorMap:He,sheenRoughnessMap:Ne,specularMap:ot,specularColorMap:Qe,specularIntensityMap:$e,transmission:we,transmissionMap:$,thicknessMap:ze,gradientMap:me,opaque:R.transparent===!1&&R.blending===Hi&&R.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ge,alphaHash:Ve,combine:R.combine,mapUv:G&&y(R.map.channel),aoMapUv:C&&y(R.aoMap.channel),lightMapUv:ye&&y(R.lightMap.channel),bumpMapUv:pe&&y(R.bumpMap.channel),normalMapUv:Z&&y(R.normalMap.channel),displacementMapUv:q&&y(R.displacementMap.channel),emissiveMapUv:te&&y(R.emissiveMap.channel),metalnessMapUv:oe&&y(R.metalnessMap.channel),roughnessMapUv:A&&y(R.roughnessMap.channel),anisotropyMapUv:be&&y(R.anisotropyMap.channel),clearcoatMapUv:Ue&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:ke&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:He&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&y(R.sheenRoughnessMap.channel),specularMapUv:ot&&y(R.specularMap.channel),specularColorMapUv:Qe&&y(R.specularColorMap.channel),specularIntensityMapUv:$e&&y(R.specularIntensityMap.channel),transmissionMapUv:$&&y(R.transmissionMap.channel),thicknessMapUv:ze&&y(R.thicknessMap.channel),alphaMapUv:Ee&&y(R.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Z||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Q.attributes.uv&&(G||Ee),fog:!!K,useFog:R.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:Y.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:G&&R.map.isVideoTexture===!0&&St.getTransfer(R.map.colorSpace)===Ut,decodeVideoTextureEmissive:te&&R.emissiveMap.isVideoTexture===!0&&St.getTransfer(R.emissiveMap.colorSpace)===Ut,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Zt,flipSided:R.side===zn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:at&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&R.extensions.multiDraw===!0||P)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let D in R.defines)S.push(D),S.push(R.defines[D]);return R.isRawShaderMaterial===!1&&(E(S,R),v(S,R),S.push(i.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function E(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function v(R,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),R.push(a.mask)}function M(R){let S=m[R.type],D;if(S){let se=Fi[S];D=xo.clone(se.uniforms)}else D=R.uniforms;return D}function F(R,S){let D;for(let se=0,Y=h.length;se<Y;se++){let K=h[se];if(K.cacheKey===S){D=K,++D.usedTimes;break}}return D===void 0&&(D=new QM(i,S,R,r),h.push(D)),D}function L(R){if(--R.usedTimes===0){let S=h.indexOf(R);h[S]=h[h.length-1],h.pop(),R.destroy()}}function N(R){l.remove(R)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:F,releaseProgram:L,releaseShaderCache:N,programs:h,dispose:B}}function n1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,y,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),e++,p}function a(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||i1),n.length>1&&n.sort(f||dp),s.length>1&&s.sort(f||dp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function s1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pp,i.set(n,[o])):s>=r.length?(o=new pp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ke};break;case"SpotLight":t={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function o1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a1=0;function l1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c1(i){let e=new r1,t=o1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ht,o=new ht;function a(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,E=0,v=0,M=0,F=0,L=0,N=0;c.sort(l1);for(let R=0,S=c.length;R<S;R++){let D=c[R],se=D.color,Y=D.intensity,K=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=se.r*Y,u+=se.g*Y,f+=se.b*Y;else if(D.isLightProbe){for(let le=0;le<9;le++)n.probe[le].addScaledVector(D.sh.coefficients[le],Y);N++}else if(D.isDirectionalLight){let le=e.get(D);if(le.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Te=D.shadow,ue=t.get(D);ue.shadowIntensity=Te.intensity,ue.shadowBias=Te.bias,ue.shadowNormalBias=Te.normalBias,ue.shadowRadius=Te.radius,ue.shadowMapSize=Te.mapSize,n.directionalShadow[d]=ue,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=D.shadow.matrix,E++}n.directional[d]=le,d++}else if(D.isSpotLight){let le=e.get(D);le.position.setFromMatrixPosition(D.matrixWorld),le.color.copy(se).multiplyScalar(Y),le.distance=K,le.coneCos=Math.cos(D.angle),le.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),le.decay=D.decay,n.spot[y]=le;let Te=D.shadow;if(D.map&&(n.spotLightMap[F]=D.map,F++,Te.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=Te.matrix,D.castShadow){let ue=t.get(D);ue.shadowIntensity=Te.intensity,ue.shadowBias=Te.bias,ue.shadowNormalBias=Te.normalBias,ue.shadowRadius=Te.radius,ue.shadowMapSize=Te.mapSize,n.spotShadow[y]=ue,n.spotShadowMap[y]=Q,M++}y++}else if(D.isRectAreaLight){let le=e.get(D);le.color.copy(se).multiplyScalar(Y),le.halfWidth.set(D.width*.5,0,0),le.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=le,g++}else if(D.isPointLight){let le=e.get(D);if(le.color.copy(D.color).multiplyScalar(D.intensity),le.distance=D.distance,le.decay=D.decay,D.castShadow){let Te=D.shadow,ue=t.get(D);ue.shadowIntensity=Te.intensity,ue.shadowBias=Te.bias,ue.shadowNormalBias=Te.normalBias,ue.shadowRadius=Te.radius,ue.shadowMapSize=Te.mapSize,ue.shadowCameraNear=Te.camera.near,ue.shadowCameraFar=Te.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=le,m++}else if(D.isHemisphereLight){let le=e.get(D);le.skyColor.copy(D.color).multiplyScalar(Y),le.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[p]=le,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.directionalLength!==d||B.pointLength!==m||B.spotLength!==y||B.rectAreaLength!==g||B.hemiLength!==p||B.numDirectionalShadows!==E||B.numPointShadows!==v||B.numSpotShadows!==M||B.numSpotMaps!==F||B.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+F-L,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=N,B.directionalLength=d,B.pointLength=m,B.spotLength=y,B.rectAreaLength=g,B.hemiLength=p,B.numDirectionalShadows=E,B.numPointShadows=v,B.numSpotShadows=M,B.numSpotMaps=F,B.numLightProbes=N,n.version=a1++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let v=c[p];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function mp(i){let e=new c1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mp(i),e.set(s,[a])):r>=o.length?(a=new mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gu=class extends On{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`;function d1(i,e,t){let n=new ca,s=new Ie,r=new Ie,o=new Tt,a=new gu({depthPacking:sx}),l=new xu,c={},h=t.maxTextureSize,u={[Vi]:zn,[zn]:Vi,[Zt]:Zt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:u1,fragmentShader:f1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let p=this.type;this.render=function(L,N,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let R=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),se=i.state;se.setBlending(ki),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);let Y=p!==yi&&this.type===yi,K=p===yi&&this.type!==yi;for(let Q=0,le=L.length;Q<le;Q++){let Te=L[Q],ue=Te.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",Te,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;s.copy(ue.mapSize);let Re=ue.getFrameExtents();if(s.multiply(Re),r.copy(ue.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Re.x),s.x=r.x*Re.x,ue.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Re.y),s.y=r.y*Re.y,ue.mapSize.y=r.y)),ue.map===null||Y===!0||K===!0){let ne=this.type!==yi?{minFilter:Mn,magFilter:Mn}:{};ue.map!==null&&ue.map.dispose(),ue.map=new fn(s.x,s.y,ne),ue.map.texture.name=Te.name+".shadowMap",ue.camera.updateProjectionMatrix()}i.setRenderTarget(ue.map),i.clear();let V=ue.getViewportCount();for(let ne=0;ne<V;ne++){let xe=ue.getViewport(ne);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),se.viewport(o),ue.updateMatrices(Te,ne),n=ue.getFrustum(),M(N,B,ue.camera,Te,this.type)}ue.isPointLightShadow!==!0&&this.type===yi&&E(ue,B),ue.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,S,D)};function E(L,N){let B=e.update(y);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fn(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(N,null,B,f,y,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(N,null,B,d,y,null)}function v(L,N,B,R){let S=null,D=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)S=D;else if(S=B.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let se=S.uuid,Y=N.uuid,K=c[se];K===void 0&&(K={},c[se]=K);let Q=K[Y];Q===void 0&&(Q=S.clone(),K[Y]=Q,N.addEventListener("dispose",F)),S=Q}if(S.visible=N.visible,S.wireframe=N.wireframe,R===yi?S.side=N.shadowSide!==null?N.shadowSide:N.side:S.side=N.shadowSide!==null?N.shadowSide:u[N.side],S.alphaMap=N.alphaMap,S.alphaTest=N.alphaTest,S.map=N.map,S.clipShadows=N.clipShadows,S.clippingPlanes=N.clippingPlanes,S.clipIntersection=N.clipIntersection,S.displacementMap=N.displacementMap,S.displacementScale=N.displacementScale,S.displacementBias=N.displacementBias,S.wireframeLinewidth=N.wireframeLinewidth,S.linewidth=N.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let se=i.properties.get(S);se.light=B}return S}function M(L,N,B,R,S){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===yi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);let Y=e.update(L),K=L.material;if(Array.isArray(K)){let Q=Y.groups;for(let le=0,Te=Q.length;le<Te;le++){let ue=Q[le],Re=K[ue.materialIndex];if(Re&&Re.visible){let V=v(L,Re,R,S);L.onBeforeShadow(i,L,N,B,Y,V,ue),i.renderBufferDirect(B,null,Y,V,L,ue),L.onAfterShadow(i,L,N,B,Y,V,ue)}}}else if(K.visible){let Q=v(L,K,R,S);L.onBeforeShadow(i,L,N,B,Y,Q,null),i.renderBufferDirect(B,null,Y,Q,L,null),L.onAfterShadow(i,L,N,B,Y,Q,null)}}let se=L.children;for(let Y=0,K=se.length;Y<K;Y++)M(se[Y],N,B,R,S)}function F(L){L.target.removeEventListener("dispose",F);for(let B in c){let R=c[B],S=L.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}var p1={[Sh]:wh,[Eh]:Rh,[Th]:Ch,[to]:Ah,[wh]:Sh,[Rh]:Eh,[Ch]:Th,[Ah]:to};function m1(i,e){function t(){let $=!1,ze=new Tt,me=null,Ee=new Tt(0,0,0,0);return{setMask:function(Ge){me!==Ge&&!$&&(i.colorMask(Ge,Ge,Ge,Ge),me=Ge)},setLocked:function(Ge){$=Ge},setClear:function(Ge,Ve,at,yt,Ft){Ft===!0&&(Ge*=yt,Ve*=yt,at*=yt),ze.set(Ge,Ve,at,yt),Ee.equals(ze)===!1&&(i.clearColor(Ge,Ve,at,yt),Ee.copy(ze))},reset:function(){$=!1,me=null,Ee.set(-1,0,0,0)}}}function n(){let $=!1,ze=!1,me=null,Ee=null,Ge=null;return{setReversed:function(Ve){if(ze!==Ve){let at=e.get("EXT_clip_control");ze?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let yt=Ge;Ge=null,this.setClear(yt)}ze=Ve},getReversed:function(){return ze},setTest:function(Ve){Ve?de(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Ve){me!==Ve&&!$&&(i.depthMask(Ve),me=Ve)},setFunc:function(Ve){if(ze&&(Ve=p1[Ve]),Ee!==Ve){switch(Ve){case Sh:i.depthFunc(i.NEVER);break;case wh:i.depthFunc(i.ALWAYS);break;case Eh:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case Th:i.depthFunc(i.EQUAL);break;case Ah:i.depthFunc(i.GEQUAL);break;case Rh:i.depthFunc(i.GREATER);break;case Ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Ve}},setLocked:function(Ve){$=Ve},setClear:function(Ve){Ge!==Ve&&(ze&&(Ve=1-Ve),i.clearDepth(Ve),Ge=Ve)},reset:function(){$=!1,me=null,Ee=null,Ge=null,ze=!1}}}function s(){let $=!1,ze=null,me=null,Ee=null,Ge=null,Ve=null,at=null,yt=null,Ft=null;return{setTest:function(Mt){$||(Mt?de(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Mt){ze!==Mt&&!$&&(i.stencilMask(Mt),ze=Mt)},setFunc:function(Mt,Ln,ti){(me!==Mt||Ee!==Ln||Ge!==ti)&&(i.stencilFunc(Mt,Ln,ti),me=Mt,Ee=Ln,Ge=ti)},setOp:function(Mt,Ln,ti){(Ve!==Mt||at!==Ln||yt!==ti)&&(i.stencilOp(Mt,Ln,ti),Ve=Mt,at=Ln,yt=ti)},setLocked:function(Mt){$=Mt},setClear:function(Mt){Ft!==Mt&&(i.clearStencil(Mt),Ft=Mt)},reset:function(){$=!1,ze=null,me=null,Ee=null,Ge=null,Ve=null,at=null,yt=null,Ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,E=null,v=null,M=null,F=null,L=null,N=new Ke(0,0,0),B=0,R=!1,S=null,D=null,se=null,Y=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,Te=0,ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(Te=parseFloat(/^WebGL (\d)/.exec(ue)[1]),le=Te>=1):ue.indexOf("OpenGL ES")!==-1&&(Te=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),le=Te>=2);let Re=null,V={},ne=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),Ae=new Tt().fromArray(ne),j=new Tt().fromArray(xe);function _e($,ze,me,Ee){let Ge=new Uint8Array(4),Ve=i.createTexture();i.bindTexture($,Ve),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<me;at++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(ze+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return Ve}let Pe={};Pe[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(to),pe(!1),Z(xd),de(i.CULL_FACE),C(ki);function de($){h[$]!==!0&&(i.enable($),h[$]=!0)}function Ce($){h[$]!==!1&&(i.disable($),h[$]=!1)}function Me($,ze){return u[$]!==ze?(i.bindFramebuffer($,ze),u[$]=ze,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function P($,ze){let me=d,Ee=!1;if($){me=f.get(ze),me===void 0&&(me=[],f.set(ze,me));let Ge=$.textures;if(me.length!==Ge.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,at=Ge.length;Ve<at;Ve++)me[Ve]=i.COLOR_ATTACHMENT0+Ve;me.length=Ge.length,Ee=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(me)}function G($){return m!==$?(i.useProgram($),m=$,!0):!1}let X={[lr]:i.FUNC_ADD,[Ig]:i.FUNC_SUBTRACT,[Pg]:i.FUNC_REVERSE_SUBTRACT};X[Lg]=i.MIN,X[Dg]=i.MAX;let H={[Ug]:i.ZERO,[Ng]:i.ONE,[zg]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[Vg]:i.SRC_ALPHA_SATURATE,[kg]:i.DST_COLOR,[Fg]:i.DST_ALPHA,[Og]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Hg]:i.ONE_MINUS_DST_COLOR,[Bg]:i.ONE_MINUS_DST_ALPHA,[Gg]:i.CONSTANT_COLOR,[Wg]:i.ONE_MINUS_CONSTANT_COLOR,[Xg]:i.CONSTANT_ALPHA,[qg]:i.ONE_MINUS_CONSTANT_ALPHA};function C($,ze,me,Ee,Ge,Ve,at,yt,Ft,Mt){if($===ki){y===!0&&(Ce(i.BLEND),y=!1);return}if(y===!1&&(de(i.BLEND),y=!0),$!==Cg){if($!==g||Mt!==R){if((p!==lr||M!==lr)&&(i.blendEquation(i.FUNC_ADD),p=lr,M=lr),Mt)switch($){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}E=null,v=null,F=null,L=null,N.set(0,0,0),B=0,g=$,R=Mt}return}Ge=Ge||ze,Ve=Ve||me,at=at||Ee,(ze!==p||Ge!==M)&&(i.blendEquationSeparate(X[ze],X[Ge]),p=ze,M=Ge),(me!==E||Ee!==v||Ve!==F||at!==L)&&(i.blendFuncSeparate(H[me],H[Ee],H[Ve],H[at]),E=me,v=Ee,F=Ve,L=at),(yt.equals(N)===!1||Ft!==B)&&(i.blendColor(yt.r,yt.g,yt.b,Ft),N.copy(yt),B=Ft),g=$,R=!1}function ye($,ze){$.side===Zt?Ce(i.CULL_FACE):de(i.CULL_FACE);let me=$.side===zn;ze&&(me=!me),pe(me),$.blending===Hi&&$.transparent===!1?C(ki):C($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ee=$.stencilWrite;a.setTest(Ee),Ee&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),te($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe($){S!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),S=$)}function Z($){$!==Ag?(de(i.CULL_FACE),$!==D&&($===xd?i.cullFace(i.BACK):$===Rg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),D=$}function q($){$!==se&&(le&&i.lineWidth($),se=$)}function te($,ze,me){$?(de(i.POLYGON_OFFSET_FILL),(Y!==ze||K!==me)&&(i.polygonOffset(ze,me),Y=ze,K=me)):Ce(i.POLYGON_OFFSET_FILL)}function oe($){$?de(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function A($){$===void 0&&($=i.TEXTURE0+Q-1),Re!==$&&(i.activeTexture($),Re=$)}function w($,ze,me){me===void 0&&(Re===null?me=i.TEXTURE0+Q-1:me=Re);let Ee=V[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},V[me]=Ee),(Ee.type!==$||Ee.texture!==ze)&&(Re!==me&&(i.activeTexture(me),Re=me),i.bindTexture($,ze||Pe[$]),Ee.type=$,Ee.texture=ze)}function W(){let $=V[Re];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ke(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Fe(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qe(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function He($){Ae.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Ae.copy($))}function Ne($){j.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),j.copy($))}function ot($,ze){let me=c.get(ze);me===void 0&&(me=new WeakMap,c.set(ze,me));let Ee=me.get($);Ee===void 0&&(Ee=i.getUniformBlockIndex(ze,$.name),me.set($,Ee))}function Qe($,ze){let Ee=c.get(ze).get($);l.get(ze)!==Ee&&(i.uniformBlockBinding(ze,Ee,$.__bindingPointIndex),l.set(ze,Ee))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Re=null,V={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,E=null,v=null,M=null,F=null,L=null,N=new Ke(0,0,0),B=0,R=!1,S=null,D=null,se=null,Y=null,K=null,Ae.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ce,bindFramebuffer:Me,drawBuffers:P,useProgram:G,setBlending:C,setMaterial:ye,setFlipSided:pe,setCullFace:Z,setLineWidth:q,setPolygonOffset:te,setScissorTest:oe,activeTexture:A,bindTexture:w,unbindTexture:W,compressedTexImage2D:ae,compressedTexImage3D:J,texImage2D:Fe,texImage3D:qe,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:ke,texStorage3D:Se,texSubImage2D:ee,texSubImage3D:we,compressedTexSubImage2D:be,compressedTexSubImage3D:Ue,scissor:He,viewport:Ne,reset:$e}}function gp(i,e,t,n){let s=g1(n);switch(t){case Zp:return i*e;case jp:return i*e;case Qp:return i*e*2;case Ku:return i*e/s.components*s.byteLength;case $u:return i*e/s.components*s.byteLength;case em:return i*e*2/s.components*s.byteLength;case Zu:return i*e*2/s.components*s.byteLength;case Jp:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Ju:return i*e*4/s.components*s.byteLength;case xl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dh:case Nh:return Math.max(i,16)*Math.max(e,8)/4;case Lh:case Uh:return Math.max(i,8)*Math.max(e,8)/2;case zh:case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Qh:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tm:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nu:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g1(i){switch(i){case us:case Yp:return{byteLength:1,components:1};case oa:case Kp:case Yn:return{byteLength:2,components:1};case qu:case Yu:return{byteLength:2,components:4};case hr:case Xu:case bi:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function x1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return d?new OffscreenCanvas(A,w):aa("canvas")}function y(A,w,W){let ae=1,J=oe(A);if((J.width>W||J.height>W)&&(ae=W/Math.max(J.width,J.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ee=Math.floor(ae*J.width),we=Math.floor(ae*J.height);u===void 0&&(u=m(ee,we));let be=w?m(ee,we):u;return be.width=ee,be.height=we,be.getContext("2d").drawImage(A,0,0,ee,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ee+"x"+we+")."),be}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,w,W,ae,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=w;if(w===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),w===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),w===i.RGBA){let we=J?rc:St.getTransfer(ae);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=we===Ut?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(A,w){let W;return A?w===null||w===hr||w===so?W=i.DEPTH24_STENCIL8:w===bi?W=i.DEPTH32F_STENCIL8:w===oa&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hr||w===so?W=i.DEPTH_COMPONENT24:w===bi?W=i.DEPTH_COMPONENT32F:w===oa&&(W=i.DEPTH_COMPONENT16),W}function F(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mn&&A.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function L(A){let w=A.target;w.removeEventListener("dispose",L),B(w),w.isVideoTexture&&h.delete(w)}function N(A){let w=A.target;w.removeEventListener("dispose",N),S(w)}function B(A){let w=n.get(A);if(w.__webglInit===void 0)return;let W=A.source,ae=f.get(W);if(ae){let J=ae[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(A),Object.keys(ae).length===0&&f.delete(W)}n.remove(A)}function R(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let W=A.source,ae=f.get(W);delete ae[w.__cacheKey],o.memory.textures--}function S(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let J=0;J<w.__webglFramebuffer[ae].length;J++)i.deleteFramebuffer(w.__webglFramebuffer[ae][J]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=A.textures;for(let ae=0,J=W.length;ae<J;ae++){let ee=n.get(W[ae]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(W[ae])}n.remove(A)}let D=0;function se(){D=0}function Y(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function K(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Q(A,w){let W=n.get(A);if(A.isVideoTexture&&q(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let ae=A.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,A,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function le(A,w){let W=n.get(A);if(A.version>0&&W.__version!==A.version){j(W,A,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Te(A,w){let W=n.get(A);if(A.version>0&&W.__version!==A.version){j(W,A,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ue(A,w){let W=n.get(A);if(A.version>0&&W.__version!==A.version){_e(W,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Re={[bn]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},V={[Mn]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},ne={[ox]:i.NEVER,[fx]:i.ALWAYS,[ax]:i.LESS,[sm]:i.LEQUAL,[lx]:i.EQUAL,[ux]:i.GEQUAL,[cx]:i.GREATER,[hx]:i.NOTEQUAL};function xe(A,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===Qo||w.magFilter===$r||w.magFilter===Bi||w.minFilter===vn||w.minFilter===Qo||w.minFilter===$r||w.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Re[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Re[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Re[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==$r&&w.minFilter!==Bi||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ae(A,w){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",L));let ae=w.source,J=f.get(ae);J===void 0&&(J={},f.set(ae,J));let ee=K(w);if(ee!==A.__cacheKey){J[ee]===void 0&&(J[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),J[ee].usedTimes++;let we=J[A.__cacheKey];we!==void 0&&(J[A.__cacheKey].usedTimes--,we.usedTimes===0&&R(w)),A.__cacheKey=ee,A.__webglTexture=J[ee].texture}return W}function j(A,w,W){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let J=Ae(A,w),ee=w.source;t.bindTexture(ae,A.__webglTexture,i.TEXTURE0+W);let we=n.get(ee);if(ee.version!==we.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let be=St.getPrimaries(St.workingColorSpace),Ue=w.colorSpace===Ps?null:St.getPrimaries(w.colorSpace),ke=w.colorSpace===Ps||be===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Se=y(w.image,!1,s.maxTextureSize);Se=te(w,Se);let Fe=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),He=v(w.internalFormat,Fe,qe,w.colorSpace,w.isVideoTexture);xe(ae,w);let Ne,ot=w.mipmaps,Qe=w.isVideoTexture!==!0,$e=we.__version===void 0||J===!0,$=ee.dataReady,ze=F(w,Se);if(w.isDepthTexture)He=M(w.format===ro,w.type),$e&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,He,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,He,Se.width,Se.height,0,Fe,qe,null));else if(w.isDataTexture)if(ot.length>0){Qe&&$e&&t.texStorage2D(i.TEXTURE_2D,ze,He,ot[0].width,ot[0].height);for(let me=0,Ee=ot.length;me<Ee;me++)Ne=ot[me],Qe?$&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ne.width,Ne.height,Fe,qe,Ne.data):t.texImage2D(i.TEXTURE_2D,me,He,Ne.width,Ne.height,0,Fe,qe,Ne.data);w.generateMipmaps=!1}else Qe?($e&&t.texStorage2D(i.TEXTURE_2D,ze,He,Se.width,Se.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,Fe,qe,Se.data)):t.texImage2D(i.TEXTURE_2D,0,He,Se.width,Se.height,0,Fe,qe,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qe&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,He,ot[0].width,ot[0].height,Se.depth);for(let me=0,Ee=ot.length;me<Ee;me++)if(Ne=ot[me],w.format!==Nn)if(Fe!==null)if(Qe){if($)if(w.layerUpdates.size>0){let Ge=gp(Ne.width,Ne.height,w.format,w.type);for(let Ve of w.layerUpdates){let at=Ne.data.subarray(Ve*Ge/Ne.data.BYTES_PER_ELEMENT,(Ve+1)*Ge/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ve,Ne.width,Ne.height,1,Fe,at)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ne.width,Ne.height,Se.depth,Fe,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,He,Ne.width,Ne.height,Se.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ne.width,Ne.height,Se.depth,Fe,qe,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,He,Ne.width,Ne.height,Se.depth,0,Fe,qe,Ne.data)}else{Qe&&$e&&t.texStorage2D(i.TEXTURE_2D,ze,He,ot[0].width,ot[0].height);for(let me=0,Ee=ot.length;me<Ee;me++)Ne=ot[me],w.format!==Nn?Fe!==null?Qe?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ne.width,Ne.height,Fe,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,me,He,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?$&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ne.width,Ne.height,Fe,qe,Ne.data):t.texImage2D(i.TEXTURE_2D,me,He,Ne.width,Ne.height,0,Fe,qe,Ne.data)}else if(w.isDataArrayTexture)if(Qe){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,He,Se.width,Se.height,Se.depth),$)if(w.layerUpdates.size>0){let me=gp(Se.width,Se.height,w.format,w.type);for(let Ee of w.layerUpdates){let Ge=Se.data.subarray(Ee*me/Se.data.BYTES_PER_ELEMENT,(Ee+1)*me/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,Se.width,Se.height,1,Fe,qe,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Fe,qe,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,Se.width,Se.height,Se.depth,0,Fe,qe,Se.data);else if(w.isData3DTexture)Qe?($e&&t.texStorage3D(i.TEXTURE_3D,ze,He,Se.width,Se.height,Se.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Fe,qe,Se.data)):t.texImage3D(i.TEXTURE_3D,0,He,Se.width,Se.height,Se.depth,0,Fe,qe,Se.data);else if(w.isFramebufferTexture){if($e)if(Qe)t.texStorage2D(i.TEXTURE_2D,ze,He,Se.width,Se.height);else{let me=Se.width,Ee=Se.height;for(let Ge=0;Ge<ze;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,He,me,Ee,0,Fe,qe,null),me>>=1,Ee>>=1}}else if(ot.length>0){if(Qe&&$e){let me=oe(ot[0]);t.texStorage2D(i.TEXTURE_2D,ze,He,me.width,me.height)}for(let me=0,Ee=ot.length;me<Ee;me++)Ne=ot[me],Qe?$&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Fe,qe,Ne):t.texImage2D(i.TEXTURE_2D,me,He,Fe,qe,Ne);w.generateMipmaps=!1}else if(Qe){if($e){let me=oe(Se);t.texStorage2D(i.TEXTURE_2D,ze,He,me.width,me.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,qe,Se)}else t.texImage2D(i.TEXTURE_2D,0,He,Fe,qe,Se);g(w)&&p(ae),we.__version=ee.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function _e(A,w,W){if(w.image.length!==6)return;let ae=Ae(A,w),J=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let ee=n.get(J);if(J.version!==ee.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let we=St.getPrimaries(St.workingColorSpace),be=w.colorSpace===Ps?null:St.getPrimaries(w.colorSpace),Ue=w.colorSpace===Ps||we===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ke=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let Ee=0;Ee<6;Ee++)!ke&&!Se?Fe[Ee]=y(w.image[Ee],!0,s.maxCubemapSize):Fe[Ee]=Se?w.image[Ee].image:w.image[Ee],Fe[Ee]=te(w,Fe[Ee]);let qe=Fe[0],He=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),ot=v(w.internalFormat,He,Ne,w.colorSpace),Qe=w.isVideoTexture!==!0,$e=ee.__version===void 0||ae===!0,$=J.dataReady,ze=F(w,qe);xe(i.TEXTURE_CUBE_MAP,w);let me;if(ke){Qe&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ot,qe.width,qe.height);for(let Ee=0;Ee<6;Ee++){me=Fe[Ee].mipmaps;for(let Ge=0;Ge<me.length;Ge++){let Ve=me[Ge];w.format!==Nn?He!==null?Qe?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,0,0,Ve.width,Ve.height,He,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,ot,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,0,0,Ve.width,Ve.height,He,Ne,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,ot,Ve.width,Ve.height,0,He,Ne,Ve.data)}}}else{if(me=w.mipmaps,Qe&&$e){me.length>0&&ze++;let Ee=oe(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ot,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Se){Qe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Fe[Ee].width,Fe[Ee].height,He,Ne,Fe[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ot,Fe[Ee].width,Fe[Ee].height,0,He,Ne,Fe[Ee].data);for(let Ge=0;Ge<me.length;Ge++){let at=me[Ge].image[Ee].image;Qe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,0,0,at.width,at.height,He,Ne,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,ot,at.width,at.height,0,He,Ne,at.data)}}else{Qe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,He,Ne,Fe[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ot,He,Ne,Fe[Ee]);for(let Ge=0;Ge<me.length;Ge++){let Ve=me[Ge];Qe?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,0,0,He,Ne,Ve.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,ot,He,Ne,Ve.image[Ee])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),ee.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Pe(A,w,W,ae,J,ee){let we=r.convert(W.format,W.colorSpace),be=r.convert(W.type),Ue=v(W.internalFormat,we,be,W.colorSpace),ke=n.get(w),Se=n.get(W);if(Se.__renderTarget=w,!ke.__hasExternalTextures){let Fe=Math.max(1,w.width>>ee),qe=Math.max(1,w.height>>ee);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ee,Ue,Fe,qe,w.depth,0,we,be,null):t.texImage2D(J,ee,Ue,Fe,qe,0,we,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,Se.__webglTexture,0,pe(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,Se.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let ae=w.depthTexture,J=ae&&ae.isDepthTexture?ae.type:null,ee=M(w.stencilBuffer,J),we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=pe(w);Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ee,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,A)}else{let ae=w.textures;for(let J=0;J<ae.length;J++){let ee=ae[J],we=r.convert(ee.format,ee.colorSpace),be=r.convert(ee.type),Ue=v(ee.internalFormat,we,be,ee.colorSpace),ke=pe(w);W&&Z(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ue,w.width,w.height):Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q(w.depthTexture,0);let J=ae.__webglTexture,ee=pe(w);if(w.depthTexture.format===jr)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(w.depthTexture.format===ro)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Me(A){let w=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let ae=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",J)};ae.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=ae}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ce(w.__webglFramebuffer,A)}else if(W){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),de(w.__webglDepthbuffer[ae],A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,A,!1);else{let ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(A,w,W){let ae=n.get(A);w!==void 0&&Pe(ae.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Me(A)}function G(A){let w=A.texture,W=n.get(A),ae=n.get(w);A.addEventListener("dispose",N);let J=A.textures,ee=A.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),ee){W.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[be]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)W.__webglFramebuffer[be][Ue]=i.createFramebuffer()}else W.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)W.__webglFramebuffer[be]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(we)for(let be=0,Ue=J.length;be<Ue;be++){let ke=n.get(J[be]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Z(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let be=0;be<J.length;be++){let Ue=J[be];W.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[be]);let ke=r.convert(Ue.format,Ue.colorSpace),Se=r.convert(Ue.type),Fe=v(Ue.internalFormat,ke,Se,Ue.colorSpace,A.isXRRenderTarget===!0),qe=pe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Fe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,W.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),de(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),xe(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)Pe(W.__webglFramebuffer[be][Ue],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue);else Pe(W.__webglFramebuffer[be],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let be=0,Ue=J.length;be<Ue;be++){let ke=J[be],Se=n.get(ke);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),xe(i.TEXTURE_2D,ke),Pe(W.__webglFramebuffer,A,ke,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),g(ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),xe(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)Pe(W.__webglFramebuffer[Ue],A,w,i.COLOR_ATTACHMENT0,be,Ue);else Pe(W.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,be,0);g(w)&&p(be),t.unbindTexture()}A.depthBuffer&&Me(A)}function X(A){let w=A.textures;for(let W=0,ae=w.length;W<ae;W++){let J=w[W];if(g(J)){let ee=E(A),we=n.get(J).__webglTexture;t.bindTexture(ee,we),p(ee),t.unbindTexture()}}}let H=[],C=[];function ye(A){if(A.samples>0){if(Z(A)===!1){let w=A.textures,W=A.width,ae=A.height,J=i.COLOR_BUFFER_BIT,ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(A),be=w.length>1;if(be)for(let Ue=0;Ue<w.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ue=0;Ue<w.length;Ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);let ke=n.get(w[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,J,i.NEAREST),l===!0&&(H.length=0,C.length=0,H.push(i.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(H.push(ee),C.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ue=0;Ue<w.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);let ke=n.get(w[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pe(A){return Math.min(s.maxSamples,A.samples)}function Z(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function q(A){let w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function te(A,w){let W=A.colorSpace,ae=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Sn&&W!==Ps&&(St.getTransfer(W)===Ut?(ae!==Nn||J!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=se,this.setTexture2D=Q,this.setTexture2DArray=le,this.setTexture3D=Te,this.setTextureCube=ue,this.rebindTextures=P,this.setupRenderTarget=G,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Z}function _1(i,e){function t(n,s=Ps){let r,o=St.getTransfer(s);if(n===us)return i.UNSIGNED_BYTE;if(n===qu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yp)return i.BYTE;if(n===Kp)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Zp)return i.ALPHA;if(n===Jp)return i.RGB;if(n===Nn)return i.RGBA;if(n===jp)return i.LUMINANCE;if(n===Qp)return i.LUMINANCE_ALPHA;if(n===jr)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===Ku)return i.RED;if(n===$u)return i.RED_INTEGER;if(n===em)return i.RG;if(n===Zu)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===xl||n===_l||n===yl||n===vl)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Uh||n===Nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zh||n===Oh||n===Fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zh||n===Oh)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Kh||n===$h||n===Zh||n===Jh||n===jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$h)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Qh||n===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tm||n===tu||n===nu||n===iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _u=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},y1={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new hn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:v1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=new yu,g=t.getContextAttributes(),p=null,E=null,v=[],M=[],F=new Ie,L=null,N=new en;N.viewport=new Tt;let B=new en;B.viewport=new Tt;let R=[N,B],S=new _u,D=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _e=v[j];return _e===void 0&&(_e=new na,v[j]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(j){let _e=v[j];return _e===void 0&&(_e=new na,v[j]=_e),_e.getGripSpace()},this.getHand=function(j){let _e=v[j];return _e===void 0&&(_e=new na,v[j]=_e),_e.getHandSpace()};function Y(j){let _e=M.indexOf(j.inputSource);if(_e===-1)return;let Pe=v[_e];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,c||o),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function K(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<v.length;j++){let _e=M[j];_e!==null&&(M[j]=null,v[j].disconnect(_e))}D=null,se=null,y.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let _e={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new fn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:us,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let _e=null,Pe=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=g.stencil?ro:jr,Pe=g.stencil?so:hr);let Ce={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new fn(f.textureWidth,f.textureHeight,{format:Nn,type:us,depthTexture:new Il(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(j){for(let _e=0;_e<j.removed.length;_e++){let Pe=j.removed[_e],de=M.indexOf(Pe);de>=0&&(M[de]=null,v[de].disconnect(Pe))}for(let _e=0;_e<j.added.length;_e++){let Pe=j.added[_e],de=M.indexOf(Pe);if(de===-1){for(let Me=0;Me<v.length;Me++)if(Me>=M.length){M.push(Pe),de=Me;break}else if(M[Me]===null){M[Me]=Pe,de=Me;break}if(de===-1)break}let Ce=v[de];Ce&&Ce.connect(Pe)}}let le=new U,Te=new U;function ue(j,_e,Pe){le.setFromMatrixPosition(_e.matrixWorld),Te.setFromMatrixPosition(Pe.matrixWorld);let de=le.distanceTo(Te),Ce=_e.projectionMatrix.elements,Me=Pe.projectionMatrix.elements,P=Ce[14]/(Ce[10]-1),G=Ce[14]/(Ce[10]+1),X=(Ce[9]+1)/Ce[5],H=(Ce[9]-1)/Ce[5],C=(Ce[8]-1)/Ce[0],ye=(Me[8]+1)/Me[0],pe=P*C,Z=P*ye,q=de/(-C+ye),te=q*-C;if(_e.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(te),j.translateZ(q),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(_e.projectionMatrix),j.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let oe=P+q,A=G+q,w=pe-te,W=Z+(de-te),ae=X*G/A*oe,J=H*G/A*oe;j.projectionMatrix.makePerspective(w,W,ae,J,oe,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Re(j,_e){_e===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_e.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let _e=j.near,Pe=j.far;y.texture!==null&&(y.depthNear>0&&(_e=y.depthNear),y.depthFar>0&&(Pe=y.depthFar)),S.near=B.near=N.near=_e,S.far=B.far=N.far=Pe,(D!==S.near||se!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,se=S.far),N.layers.mask=j.layers.mask|2,B.layers.mask=j.layers.mask|4,S.layers.mask=N.layers.mask|B.layers.mask;let de=j.parent,Ce=S.cameras;Re(S,de);for(let Me=0;Me<Ce.length;Me++)Re(Ce[Me],de);Ce.length===2?ue(S,N,B):S.projectionMatrix.copy(N.projectionMatrix),V(j,S,de)};function V(j,_e,Pe){Pe===null?j.matrix.copy(_e.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(_e.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_e.projectionMatrix),j.projectionMatrixInverse.copy(_e.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let ne=null;function xe(j,_e){if(h=_e.getViewerPose(c||o),m=_e,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let de=!1;Pe.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Me=0;Me<Pe.length;Me++){let P=Pe[Me],G=null;if(d!==null)G=d.getViewport(P);else{let H=u.getViewSubImage(f,P);G=H.viewport,Me===0&&(e.setRenderTargetTextures(E,H.colorTexture,f.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(E))}let X=R[Me];X===void 0&&(X=new en,X.layers.enable(Me),X.viewport=new Tt,R[Me]=X),X.matrix.fromArray(P.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(P.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(G.x,G.y,G.width,G.height),Me===0&&(S.matrix.copy(X.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(X)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Me=u.getDepthInformation(Pe[0]);Me&&Me.isValid&&Me.texture&&y.init(e,Me,s.renderState)}}for(let Pe=0;Pe<v.length;Pe++){let de=M[Pe],Ce=v[Pe];de!==null&&Ce!==void 0&&Ce.update(de,_e,c||o)}ne&&ne(j,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}let Ae=new cm;Ae.setAnimationLoop(xe),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},or=new Gi,b1=new ht;function S1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===zn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===zn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),v=E.envMap,M=E.envMapRotation;v&&(g.envMap.value=v,or.copy(M),or.x*=-1,or.y*=-1,or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),g.envMapRotation.value.setFromMatrix4(b1.makeRotationFromEuler(or)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){let M=v.program;n.uniformBlockBinding(E,M)}function c(E,v){let M=s[E.id];M===void 0&&(m(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",g));let F=v.program;n.updateUBOMapping(E,F);let L=e.render.frame;r[E.id]!==L&&(f(E),r[E.id]=L)}function h(E){let v=u();E.__bindingPointIndex=v;let M=i.createBuffer(),F=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,F,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let v=s[E.id],M=E.uniforms,F=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let L=0,N=M.length;L<N;L++){let B=Array.isArray(M[L])?M[L]:[M[L]];for(let R=0,S=B.length;R<S;R++){let D=B[R];if(d(D,L,R,F)===!0){let se=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],K=0;for(let Q=0;Q<Y.length;Q++){let le=Y[Q],Te=y(le);typeof le=="number"||typeof le=="boolean"?(D.__data[0]=le,i.bufferSubData(i.UNIFORM_BUFFER,se+K,D.__data)):le.isMatrix3?(D.__data[0]=le.elements[0],D.__data[1]=le.elements[1],D.__data[2]=le.elements[2],D.__data[3]=0,D.__data[4]=le.elements[3],D.__data[5]=le.elements[4],D.__data[6]=le.elements[5],D.__data[7]=0,D.__data[8]=le.elements[6],D.__data[9]=le.elements[7],D.__data[10]=le.elements[8],D.__data[11]=0):(le.toArray(D.__data,K),K+=Te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,se,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,v,M,F){let L=E.value,N=v+"_"+M;if(F[N]===void 0)return typeof L=="number"||typeof L=="boolean"?F[N]=L:F[N]=L.clone(),!0;{let B=F[N];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return F[N]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function m(E){let v=E.uniforms,M=0,F=16;for(let N=0,B=v.length;N<B;N++){let R=Array.isArray(v[N])?v[N]:[v[N]];for(let S=0,D=R.length;S<D;S++){let se=R[S],Y=Array.isArray(se.value)?se.value:[se.value];for(let K=0,Q=Y.length;K<Q;K++){let le=Y[K],Te=y(le),ue=M%F,Re=ue%Te.boundary,V=ue+Re;M+=Re,V!==0&&F-V<Te.storage&&(M+=F-V),se.__data=new Float32Array(Te.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=M,M+=Te.storage}}}let L=M%F;return L>0&&(M+=F-L),E.__size=M,E.__cache={},this}function y(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function g(E){let v=E.target;v.removeEventListener("dispose",g);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Pl=class{constructor(e={}){let{canvas:t=Cx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,E=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=Us,this.toneMappingExposure=1;let M=this,F=!1,L=0,N=0,B=null,R=-1,S=null,D=new Tt,se=new Tt,Y=null,K=new Ke(0),Q=0,le=t.width,Te=t.height,ue=1,Re=null,V=null,ne=new Tt(0,0,le,Te),xe=new Tt(0,0,le,Te),Ae=!1,j=new ca,_e=!1,Pe=!1,de=new ht,Ce=new ht,Me=new U,P=new Tt,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function H(){return B===null?ue:1}let C=n;function ye(I,ie){return t.getContext(I,ie)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),C===null){let ie="webgl2";if(C=ye(ie,I),C===null)throw ye(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let pe,Z,q,te,oe,A,w,W,ae,J,ee,we,be,Ue,ke,Se,Fe,qe,He,Ne,ot,Qe,$e,$;function ze(){pe=new kv(C),pe.init(),Qe=new _1(C,pe),Z=new Uv(C,pe,e,Qe),q=new m1(C,pe),Z.reverseDepthBuffer&&f&&q.buffers.depth.setReversed(!0),te=new Gv(C),oe=new n1,A=new x1(C,pe,q,oe,Z,Qe,te),w=new zv(M),W=new Bv(M),ae=new Zx(C),$e=new Lv(C,ae),J=new Hv(C,ae,te,$e),ee=new Xv(C,J,ae,te),He=new Wv(C,Z,A),Se=new Nv(oe),we=new t1(M,w,W,pe,Z,$e,Se),be=new S1(M,oe),Ue=new s1,ke=new h1(pe),qe=new Pv(M,w,W,q,ee,d,l),Fe=new d1(M,ee,Z),$=new w1(C,te,Z,q),Ne=new Dv(C,pe,te),ot=new Vv(C,pe,te),te.programs=we.programs,M.capabilities=Z,M.extensions=pe,M.properties=oe,M.renderLists=Ue,M.shadowMap=Fe,M.state=q,M.info=te}ze();let me=new vu(M,C);this.xr=me,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(I){I!==void 0&&(ue=I,this.setSize(le,Te,!1))},this.getSize=function(I){return I.set(le,Te)},this.setSize=function(I,ie,fe=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=I,Te=ie,t.width=Math.floor(I*ue),t.height=Math.floor(ie*ue),fe===!0&&(t.style.width=I+"px",t.style.height=ie+"px"),this.setViewport(0,0,I,ie)},this.getDrawingBufferSize=function(I){return I.set(le*ue,Te*ue).floor()},this.setDrawingBufferSize=function(I,ie,fe){le=I,Te=ie,ue=fe,t.width=Math.floor(I*fe),t.height=Math.floor(ie*fe),this.setViewport(0,0,I,ie)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(ne)},this.setViewport=function(I,ie,fe,ge){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,ie,fe,ge),q.viewport(D.copy(ne).multiplyScalar(ue).round())},this.getScissor=function(I){return I.copy(xe)},this.setScissor=function(I,ie,fe,ge){I.isVector4?xe.set(I.x,I.y,I.z,I.w):xe.set(I,ie,fe,ge),q.scissor(se.copy(xe).multiplyScalar(ue).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){q.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){Re=I},this.setTransparentSort=function(I){V=I},this.getClearColor=function(I){return I.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(I=!0,ie=!0,fe=!0){let ge=0;if(I){let re=!1;if(B!==null){let Oe=B.texture.format;re=Oe===Ju||Oe===Zu||Oe===$u}if(re){let Oe=B.texture.type,Ye=Oe===us||Oe===hr||Oe===oa||Oe===so||Oe===qu||Oe===Yu,nt=qe.getClearColor(),it=qe.getClearAlpha(),ut=nt.r,dt=nt.g,et=nt.b;Ye?(m[0]=ut,m[1]=dt,m[2]=et,m[3]=it,C.clearBufferuiv(C.COLOR,0,m)):(y[0]=ut,y[1]=dt,y[2]=et,y[3]=it,C.clearBufferiv(C.COLOR,0,y))}else ge|=C.COLOR_BUFFER_BIT}ie&&(ge|=C.DEPTH_BUFFER_BIT),fe&&(ge|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Ue.dispose(),ke.dispose(),oe.dispose(),w.dispose(),W.dispose(),ee.dispose(),$e.dispose(),$.dispose(),we.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ks),me.removeEventListener("sessionend",Ki),$i.stop()};function Ee(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=te.autoReset,ie=Fe.enabled,fe=Fe.autoUpdate,ge=Fe.needsUpdate,re=Fe.type;ze(),te.autoReset=I,Fe.enabled=ie,Fe.autoUpdate=fe,Fe.needsUpdate=ge,Fe.type=re}function Ve(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function at(I){let ie=I.target;ie.removeEventListener("dispose",at),yt(ie)}function yt(I){Ft(I),oe.remove(I)}function Ft(I){let ie=oe.get(I).programs;ie!==void 0&&(ie.forEach(function(fe){we.releaseProgram(fe)}),I.isShaderMaterial&&we.releaseShaderCache(I))}this.renderBufferDirect=function(I,ie,fe,ge,re,Oe){ie===null&&(ie=G);let Ye=re.isMesh&&re.matrixWorld.determinant()<0,nt=Ji(I,ie,fe,ge,re);q.setMaterial(ge,Ye);let it=fe.index,ut=1;if(ge.wireframe===!0){if(it=J.getWireframeAttribute(fe),it===void 0)return;ut=2}let dt=fe.drawRange,et=fe.attributes.position,bt=dt.start*ut,It=(dt.start+dt.count)*ut;Oe!==null&&(bt=Math.max(bt,Oe.start*ut),It=Math.min(It,(Oe.start+Oe.count)*ut)),it!==null?(bt=Math.max(bt,0),It=Math.min(It,it.count)):et!=null&&(bt=Math.max(bt,0),It=Math.min(It,et.count));let pt=It-bt;if(pt<0||pt===1/0)return;$e.setup(re,ge,nt,fe,it);let gn,Et=Ne;if(it!==null&&(gn=ae.get(it),Et=ot,Et.setIndex(gn)),re.isMesh)ge.wireframe===!0?(q.setLineWidth(ge.wireframeLinewidth*H()),Et.setMode(C.LINES)):Et.setMode(C.TRIANGLES);else if(re.isLine){let Je=ge.linewidth;Je===void 0&&(Je=1),q.setLineWidth(Je*H()),re.isLineSegments?Et.setMode(C.LINES):re.isLineLoop?Et.setMode(C.LINE_LOOP):Et.setMode(C.LINE_STRIP)}else re.isPoints?Et.setMode(C.POINTS):re.isSprite&&Et.setMode(C.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Et.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Et.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Je=re._multiDrawStarts,di=re._multiDrawCounts,At=re._multiDrawCount,An=it?ae.get(it).bytesPerElement:1,Qi=oe.get(ge).currentProgram.getUniforms();for(let an=0;an<At;an++)Qi.setValue(C,"_gl_DrawID",an),Et.render(Je[an]/An,di[an])}else if(re.isInstancedMesh)Et.renderInstances(bt,pt,re.count);else if(fe.isInstancedBufferGeometry){let Je=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,di=Math.min(fe.instanceCount,Je);Et.renderInstances(bt,pt,di)}else Et.render(bt,pt)};function Mt(I,ie,fe){I.transparent===!0&&I.side===Zt&&I.forceSinglePass===!1?(I.side=zn,I.needsUpdate=!0,Zs(I,ie,fe),I.side=Vi,I.needsUpdate=!0,Zs(I,ie,fe),I.side=Zt):Zs(I,ie,fe)}this.compile=function(I,ie,fe=null){fe===null&&(fe=I),p=ke.get(fe),p.init(ie),v.push(p),fe.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),I!==fe&&I.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights();let ge=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Oe=re.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){let nt=Oe[Ye];Mt(nt,fe,re),ge.add(nt)}else Mt(Oe,fe,re),ge.add(Oe)}),v.pop(),p=null,ge},this.compileAsync=function(I,ie,fe=null){let ge=this.compile(I,ie,fe);return new Promise(re=>{function Oe(){if(ge.forEach(function(Ye){oe.get(Ye).currentProgram.isReady()&&ge.delete(Ye)}),ge.size===0){re(I);return}setTimeout(Oe,10)}pe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Ln=null;function ti(I){Ln&&Ln(I)}function Ks(){$i.stop()}function Ki(){$i.start()}let $i=new cm;$i.setAnimationLoop(ti),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(I){Ln=I,me.setAnimationLoop(I),I===null?$i.stop():$i.start()},me.addEventListener("sessionstart",Ks),me.addEventListener("sessionend",Ki),this.render=function(I,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(ie),ie=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,ie,B),p=ke.get(I,v.length),p.init(ie),v.push(p),Ce.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),j.setFromProjectionMatrix(Ce),Pe=this.localClippingEnabled,_e=Se.init(this.clippingPlanes,Pe),g=Ue.get(I,E.length),g.init(),E.push(g),me.enabled===!0&&me.isPresenting===!0){let Oe=M.xr.getDepthSensingMesh();Oe!==null&&Ss(Oe,ie,-1/0,M.sortObjects)}Ss(I,ie,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Re,V),X=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,X&&qe.addToRenderList(g,I),this.info.render.frame++,_e===!0&&Se.beginShadows();let fe=p.state.shadowsArray;Fe.render(fe,I,ie),_e===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,re=g.transmissive;if(p.setupLights(),ie.isArrayCamera){let Oe=ie.cameras;if(re.length>0)for(let Ye=0,nt=Oe.length;Ye<nt;Ye++){let it=Oe[Ye];$s(ge,re,I,it)}X&&qe.render(I);for(let Ye=0,nt=Oe.length;Ye<nt;Ye++){let it=Oe[Ye];Li(g,I,it,it.viewport)}}else re.length>0&&$s(ge,re,I,ie),X&&qe.render(I),Li(g,I,ie);B!==null&&(A.updateMultisampleRenderTarget(B),A.updateRenderTargetMipmap(B)),I.isScene===!0&&I.onAfterRender(M,I,ie),$e.resetDefaultState(),R=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],_e===!0&&Se.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Ss(I,ie,fe,ge){if(I.visible===!1)return;if(I.layers.test(ie.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ie);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||j.intersectsSprite(I)){ge&&P.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ce);let Ye=ee.update(I),nt=I.material;nt.visible&&g.push(I,Ye,nt,fe,P.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||j.intersectsObject(I))){let Ye=ee.update(I),nt=I.material;if(ge&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),P.copy(I.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),P.copy(Ye.boundingSphere.center)),P.applyMatrix4(I.matrixWorld).applyMatrix4(Ce)),Array.isArray(nt)){let it=Ye.groups;for(let ut=0,dt=it.length;ut<dt;ut++){let et=it[ut],bt=nt[et.materialIndex];bt&&bt.visible&&g.push(I,Ye,bt,fe,P.z,et)}}else nt.visible&&g.push(I,Ye,nt,fe,P.z,null)}}let Oe=I.children;for(let Ye=0,nt=Oe.length;Ye<nt;Ye++)Ss(Oe[Ye],ie,fe,ge)}function Li(I,ie,fe,ge){let re=I.opaque,Oe=I.transmissive,Ye=I.transparent;p.setupLightsView(fe),_e===!0&&Se.setGlobalState(M.clippingPlanes,fe),ge&&q.viewport(D.copy(ge)),re.length>0&&ws(re,ie,fe),Oe.length>0&&ws(Oe,ie,fe),Ye.length>0&&ws(Ye,ie,fe),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function $s(I,ie,fe,ge){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ge.id]===void 0&&(p.state.transmissionRenderTarget[ge.id]=new fn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Yn:us,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Oe=p.state.transmissionRenderTarget[ge.id],Ye=ge.viewport||D;Oe.setSize(Ye.z,Ye.w);let nt=M.getRenderTarget();M.setRenderTarget(Oe),M.getClearColor(K),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),X&&qe.render(fe);let it=M.toneMapping;M.toneMapping=Us;let ut=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),p.setupLightsView(ge),_e===!0&&Se.setGlobalState(M.clippingPlanes,ge),ws(I,fe,ge),A.updateMultisampleRenderTarget(Oe),A.updateRenderTargetMipmap(Oe),pe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let et=0,bt=ie.length;et<bt;et++){let It=ie[et],pt=It.object,gn=It.geometry,Et=It.material,Je=It.group;if(Et.side===Zt&&pt.layers.test(ge.layers)){let di=Et.side;Et.side=zn,Et.needsUpdate=!0,Zi(pt,fe,ge,gn,Et,Je),Et.side=di,Et.needsUpdate=!0,dt=!0}}dt===!0&&(A.updateMultisampleRenderTarget(Oe),A.updateRenderTargetMipmap(Oe))}M.setRenderTarget(nt),M.setClearColor(K,Q),ut!==void 0&&(ge.viewport=ut),M.toneMapping=it}function ws(I,ie,fe){let ge=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Oe=I.length;re<Oe;re++){let Ye=I[re],nt=Ye.object,it=Ye.geometry,ut=ge===null?Ye.material:ge,dt=Ye.group;nt.layers.test(fe.layers)&&Zi(nt,ie,fe,it,ut,dt)}}function Zi(I,ie,fe,ge,re,Oe){I.onBeforeRender(M,ie,fe,ge,re,Oe),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(M,ie,fe,ge,I,Oe),re.transparent===!0&&re.side===Zt&&re.forceSinglePass===!1?(re.side=zn,re.needsUpdate=!0,M.renderBufferDirect(fe,ie,ge,re,I,Oe),re.side=Vi,re.needsUpdate=!0,M.renderBufferDirect(fe,ie,ge,re,I,Oe),re.side=Zt):M.renderBufferDirect(fe,ie,ge,re,I,Oe),I.onAfterRender(M,ie,fe,ge,re,Oe)}function Zs(I,ie,fe){ie.isScene!==!0&&(ie=G);let ge=oe.get(I),re=p.state.lights,Oe=p.state.shadowsArray,Ye=re.state.version,nt=we.getParameters(I,re.state,Oe,ie,fe),it=we.getProgramCacheKey(nt),ut=ge.programs;ge.environment=I.isMeshStandardMaterial?ie.environment:null,ge.fog=ie.fog,ge.envMap=(I.isMeshStandardMaterial?W:w).get(I.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&I.envMap===null?ie.environmentRotation:I.envMapRotation,ut===void 0&&(I.addEventListener("dispose",at),ut=new Map,ge.programs=ut);let dt=ut.get(it);if(dt!==void 0){if(ge.currentProgram===dt&&ge.lightsStateVersion===Ye)return Ar(I,nt),dt}else nt.uniforms=we.getUniforms(I),I.onBeforeCompile(nt,M),dt=we.acquireProgram(nt,it),ut.set(it,dt),ge.uniforms=nt.uniforms;let et=ge.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(et.clippingPlanes=Se.uniform),Ar(I,nt),ge.needsLights=js(I),ge.lightsStateVersion=Ye,ge.needsLights&&(et.ambientLightColor.value=re.state.ambient,et.lightProbe.value=re.state.probe,et.directionalLights.value=re.state.directional,et.directionalLightShadows.value=re.state.directionalShadow,et.spotLights.value=re.state.spot,et.spotLightShadows.value=re.state.spotShadow,et.rectAreaLights.value=re.state.rectArea,et.ltc_1.value=re.state.rectAreaLTC1,et.ltc_2.value=re.state.rectAreaLTC2,et.pointLights.value=re.state.point,et.pointLightShadows.value=re.state.pointShadow,et.hemisphereLights.value=re.state.hemi,et.directionalShadowMap.value=re.state.directionalShadowMap,et.directionalShadowMatrix.value=re.state.directionalShadowMatrix,et.spotShadowMap.value=re.state.spotShadowMap,et.spotLightMatrix.value=re.state.spotLightMatrix,et.spotLightMap.value=re.state.spotLightMap,et.pointShadowMap.value=re.state.pointShadowMap,et.pointShadowMatrix.value=re.state.pointShadowMatrix),ge.currentProgram=dt,ge.uniformsList=null,dt}function Js(I){if(I.uniformsList===null){let ie=I.currentProgram.getUniforms();I.uniformsList=eo.seqWithValue(ie.seq,I.uniforms)}return I.uniformsList}function Ar(I,ie){let fe=oe.get(I);fe.outputColorSpace=ie.outputColorSpace,fe.batching=ie.batching,fe.batchingColor=ie.batchingColor,fe.instancing=ie.instancing,fe.instancingColor=ie.instancingColor,fe.instancingMorph=ie.instancingMorph,fe.skinning=ie.skinning,fe.morphTargets=ie.morphTargets,fe.morphNormals=ie.morphNormals,fe.morphColors=ie.morphColors,fe.morphTargetsCount=ie.morphTargetsCount,fe.numClippingPlanes=ie.numClippingPlanes,fe.numIntersection=ie.numClipIntersection,fe.vertexAlphas=ie.vertexAlphas,fe.vertexTangents=ie.vertexTangents,fe.toneMapping=ie.toneMapping}function Ji(I,ie,fe,ge,re){ie.isScene!==!0&&(ie=G),A.resetTextureUnits();let Oe=ie.fog,Ye=ge.isMeshStandardMaterial?ie.environment:null,nt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Sn,it=(ge.isMeshStandardMaterial?W:w).get(ge.envMap||Ye),ut=ge.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,dt=!!fe.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),et=!!fe.morphAttributes.position,bt=!!fe.morphAttributes.normal,It=!!fe.morphAttributes.color,pt=Us;ge.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pt=M.toneMapping);let gn=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Et=gn!==void 0?gn.length:0,Je=oe.get(ge),di=p.state.lights;if(_e===!0&&(Pe===!0||I!==S)){let Dn=I===S&&ge.id===R;Se.setState(ge,I,Dn)}let At=!1;ge.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==di.state.version||Je.outputColorSpace!==nt||re.isBatchedMesh&&Je.batching===!1||!re.isBatchedMesh&&Je.batching===!0||re.isBatchedMesh&&Je.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Je.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Je.instancing===!1||!re.isInstancedMesh&&Je.instancing===!0||re.isSkinnedMesh&&Je.skinning===!1||!re.isSkinnedMesh&&Je.skinning===!0||re.isInstancedMesh&&Je.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Je.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Je.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Je.instancingMorph===!1&&re.morphTexture!==null||Je.envMap!==it||ge.fog===!0&&Je.fog!==Oe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Se.numPlanes||Je.numIntersection!==Se.numIntersection)||Je.vertexAlphas!==ut||Je.vertexTangents!==dt||Je.morphTargets!==et||Je.morphNormals!==bt||Je.morphColors!==It||Je.toneMapping!==pt||Je.morphTargetsCount!==Et)&&(At=!0):(At=!0,Je.__version=ge.version);let An=Je.currentProgram;At===!0&&(An=Zs(ge,ie,re));let Qi=!1,an=!1,Qs=!1,Bt=An.getUniforms(),xn=Je.uniforms;if(q.useProgram(An.program)&&(Qi=!0,an=!0,Qs=!0),ge.id!==R&&(R=ge.id,an=!0),Qi||S!==I){q.buffers.depth.getReversed()?(de.copy(I.projectionMatrix),Px(de),Lx(de),Bt.setValue(C,"projectionMatrix",de)):Bt.setValue(C,"projectionMatrix",I.projectionMatrix),Bt.setValue(C,"viewMatrix",I.matrixWorldInverse);let Ui=Bt.map.cameraPosition;Ui!==void 0&&Ui.setValue(C,Me.setFromMatrixPosition(I.matrixWorld)),Z.logarithmicDepthBuffer&&Bt.setValue(C,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Bt.setValue(C,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,an=!0,Qs=!0)}if(re.isSkinnedMesh){Bt.setOptional(C,re,"bindMatrix"),Bt.setOptional(C,re,"bindMatrixInverse");let Dn=re.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Bt.setValue(C,"boneTexture",Dn.boneTexture,A))}re.isBatchedMesh&&(Bt.setOptional(C,re,"batchingTexture"),Bt.setValue(C,"batchingTexture",re._matricesTexture,A),Bt.setOptional(C,re,"batchingIdTexture"),Bt.setValue(C,"batchingIdTexture",re._indirectTexture,A),Bt.setOptional(C,re,"batchingColorTexture"),re._colorsTexture!==null&&Bt.setValue(C,"batchingColorTexture",re._colorsTexture,A));let Di=fe.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&He.update(re,fe,An),(an||Je.receiveShadow!==re.receiveShadow)&&(Je.receiveShadow=re.receiveShadow,Bt.setValue(C,"receiveShadow",re.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(xn.envMap.value=it,xn.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&ie.environment!==null&&(xn.envMapIntensity.value=ie.environmentIntensity),an&&(Bt.setValue(C,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&ji(xn,Qs),Oe&&ge.fog===!0&&be.refreshFogUniforms(xn,Oe),be.refreshMaterialUniforms(xn,ge,ue,Te,p.state.transmissionRenderTarget[I.id]),eo.upload(C,Js(Je),xn,A)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(eo.upload(C,Js(Je),xn,A),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Bt.setValue(C,"center",re.center),Bt.setValue(C,"modelViewMatrix",re.modelViewMatrix),Bt.setValue(C,"normalMatrix",re.normalMatrix),Bt.setValue(C,"modelMatrix",re.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Dn=ge.uniformsGroups;for(let Ui=0,Ni=Dn.length;Ui<Ni;Ui++){let za=Dn[Ui];$.update(za,An),$.bind(za,An)}}return An}function ji(I,ie){I.ambientLightColor.needsUpdate=ie,I.lightProbe.needsUpdate=ie,I.directionalLights.needsUpdate=ie,I.directionalLightShadows.needsUpdate=ie,I.pointLights.needsUpdate=ie,I.pointLightShadows.needsUpdate=ie,I.spotLights.needsUpdate=ie,I.spotLightShadows.needsUpdate=ie,I.rectAreaLights.needsUpdate=ie,I.hemisphereLights.needsUpdate=ie}function js(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(I,ie,fe){oe.get(I.texture).__webglTexture=ie,oe.get(I.depthTexture).__webglTexture=fe;let ge=oe.get(I);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=fe===void 0,ge.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,ie){let fe=oe.get(I);fe.__webglFramebuffer=ie,fe.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(I,ie=0,fe=0){B=I,L=ie,N=fe;let ge=!0,re=null,Oe=!1,Ye=!1;if(I){let it=oe.get(I);if(it.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(C.FRAMEBUFFER,null),ge=!1;else if(it.__webglFramebuffer===void 0)A.setupRenderTarget(I);else if(it.__hasExternalTextures)A.rebindTextures(I,oe.get(I.texture).__webglTexture,oe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let et=I.depthTexture;if(it.__boundDepthTexture!==et){if(et!==null&&oe.has(et)&&(I.width!==et.image.width||I.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(I)}}let ut=I.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ye=!0);let dt=oe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(dt[ie])?re=dt[ie][fe]:re=dt[ie],Oe=!0):I.samples>0&&A.useMultisampledRTT(I)===!1?re=oe.get(I).__webglMultisampledFramebuffer:Array.isArray(dt)?re=dt[fe]:re=dt,D.copy(I.viewport),se.copy(I.scissor),Y=I.scissorTest}else D.copy(ne).multiplyScalar(ue).floor(),se.copy(xe).multiplyScalar(ue).floor(),Y=Ae;if(q.bindFramebuffer(C.FRAMEBUFFER,re)&&ge&&q.drawBuffers(I,re),q.viewport(D),q.scissor(se),q.setScissorTest(Y),Oe){let it=oe.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+ie,it.__webglTexture,fe)}else if(Ye){let it=oe.get(I.texture),ut=ie||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.__webglTexture,fe||0,ut)}R=-1},this.readRenderTargetPixels=function(I,ie,fe,ge,re,Oe,Ye){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(nt=nt[Ye]),nt){q.bindFramebuffer(C.FRAMEBUFFER,nt);try{let it=I.texture,ut=it.format,dt=it.type;if(!Z.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=I.width-ge&&fe>=0&&fe<=I.height-re&&C.readPixels(ie,fe,ge,re,Qe.convert(ut),Qe.convert(dt),Oe)}finally{let it=B!==null?oe.get(B).__webglFramebuffer:null;q.bindFramebuffer(C.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,ie,fe,ge,re,Oe,Ye){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(nt=nt[Ye]),nt){let it=I.texture,ut=it.format,dt=it.type;if(!Z.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=I.width-ge&&fe>=0&&fe<=I.height-re){q.bindFramebuffer(C.FRAMEBUFFER,nt);let et=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.bufferData(C.PIXEL_PACK_BUFFER,Oe.byteLength,C.STREAM_READ),C.readPixels(ie,fe,ge,re,Qe.convert(ut),Qe.convert(dt),0);let bt=B!==null?oe.get(B).__webglFramebuffer:null;q.bindFramebuffer(C.FRAMEBUFFER,bt);let It=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ix(C,It,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Oe),C.deleteBuffer(et),C.deleteSync(It),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,ie=null,fe=0){I.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,I=arguments[1]);let ge=Math.pow(2,-fe),re=Math.floor(I.image.width*ge),Oe=Math.floor(I.image.height*ge),Ye=ie!==null?ie.x:0,nt=ie!==null?ie.y:0;A.setTexture2D(I,0),C.copyTexSubImage2D(C.TEXTURE_2D,fe,0,0,Ye,nt,re,Oe),q.unbindTexture()},this.copyTextureToTexture=function(I,ie,fe=null,ge=null,re=0){I.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,I=arguments[1],ie=arguments[2],re=arguments[3]||0,fe=null);let Oe,Ye,nt,it,ut,dt,et,bt,It,pt=I.isCompressedTexture?I.mipmaps[re]:I.image;fe!==null?(Oe=fe.max.x-fe.min.x,Ye=fe.max.y-fe.min.y,nt=fe.isBox3?fe.max.z-fe.min.z:1,it=fe.min.x,ut=fe.min.y,dt=fe.isBox3?fe.min.z:0):(Oe=pt.width,Ye=pt.height,nt=pt.depth||1,it=0,ut=0,dt=0),ge!==null?(et=ge.x,bt=ge.y,It=ge.z):(et=0,bt=0,It=0);let gn=Qe.convert(ie.format),Et=Qe.convert(ie.type),Je;ie.isData3DTexture?(A.setTexture3D(ie,0),Je=C.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(A.setTexture2DArray(ie,0),Je=C.TEXTURE_2D_ARRAY):(A.setTexture2D(ie,0),Je=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,ie.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,ie.unpackAlignment);let di=C.getParameter(C.UNPACK_ROW_LENGTH),At=C.getParameter(C.UNPACK_IMAGE_HEIGHT),An=C.getParameter(C.UNPACK_SKIP_PIXELS),Qi=C.getParameter(C.UNPACK_SKIP_ROWS),an=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,it),C.pixelStorei(C.UNPACK_SKIP_ROWS,ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,dt);let Qs=I.isDataArrayTexture||I.isData3DTexture,Bt=ie.isDataArrayTexture||ie.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let xn=oe.get(I),Di=oe.get(ie),Dn=oe.get(xn.__renderTarget),Ui=oe.get(Di.__renderTarget);q.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Ni=0;Ni<nt;Ni++)Qs&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,oe.get(I).__webglTexture,re,dt+Ni),I.isDepthTexture?(Bt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,oe.get(ie).__webglTexture,re,It+Ni),C.blitFramebuffer(it,ut,Oe,Ye,et,bt,Oe,Ye,C.DEPTH_BUFFER_BIT,C.NEAREST)):Bt?C.copyTexSubImage3D(Je,re,et,bt,It+Ni,it,ut,Oe,Ye):C.copyTexSubImage2D(Je,re,et,bt,It+Ni,it,ut,Oe,Ye);q.bindFramebuffer(C.READ_FRAMEBUFFER,null),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Bt?I.isDataTexture||I.isData3DTexture?C.texSubImage3D(Je,re,et,bt,It,Oe,Ye,nt,gn,Et,pt.data):ie.isCompressedArrayTexture?C.compressedTexSubImage3D(Je,re,et,bt,It,Oe,Ye,nt,gn,pt.data):C.texSubImage3D(Je,re,et,bt,It,Oe,Ye,nt,gn,Et,pt):I.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,re,et,bt,Oe,Ye,gn,Et,pt.data):I.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,re,et,bt,pt.width,pt.height,gn,pt.data):C.texSubImage2D(C.TEXTURE_2D,re,et,bt,Oe,Ye,gn,Et,pt);C.pixelStorei(C.UNPACK_ROW_LENGTH,di),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At),C.pixelStorei(C.UNPACK_SKIP_PIXELS,An),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,an),re===0&&ie.generateMipmaps&&C.generateMipmap(Je),q.unbindTexture()},this.copyTextureToTexture3D=function(I,ie,fe=null,ge=null,re=0){return I.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,ge=arguments[1]||null,I=arguments[2],ie=arguments[3],re=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,ie,fe,ge,re)},this.initRenderTarget=function(I){oe.get(I).__webglFramebuffer===void 0&&A.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?A.setTextureCube(I,0):I.isData3DTexture?A.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?A.setTexture2DArray(I,0):A.setTexture2D(I,0),q.unbindTexture()},this.resetState=function(){L=0,N=0,B=null,q.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Ll=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new U,fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wi=class extends On{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr,Wo=new U,Xr=new U,qr=new U,Yr=new Ie,Xo=new Ie,pm=new ht,sl=new U,qo=new U,rl=new U,xp=new Ie,fh=new Ie,_p=new Ie,fs=class extends qt{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ho(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new fr(n,3,0,!1)),Wr.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ol(sl.set(-.5,-.5,0),qr,o,Xr,s,r),ol(qo.set(.5,-.5,0),qr,o,Xr,s,r),ol(rl.set(.5,.5,0),qr,o,Xr,s,r),xp.set(0,0),fh.set(1,0),_p.set(1,1);let a=e.ray.intersectTriangle(sl,qo,rl,!1,Wo);if(a===null&&(ol(qo.set(-.5,.5,0),qr,o,Xr,s,r),fh.set(0,1),a=e.ray.intersectTriangle(sl,rl,qo,!1,Wo),a===null))return;let l=e.ray.origin.distanceTo(Wo);l<e.near||l>e.far||t.push({distance:l,point:Wo.clone(),uv:Ls.getInterpolation(Wo,sl,qo,rl,xp,fh,_p,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ol(i,e,t,n,s,r){Yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xo.x=r*Yr.x-s*Yr.y,Xo.y=s*Yr.x+r*Yr.y):Xo.copy(Yr),i.copy(e),i.x+=Xo.x,i.y+=Xo.y,i.applyMatrix4(pm)}var yp=new U,vp=new Tt,Mp=new Tt,E1=new U,bp=new ht,al=new U,dh=new Xn,Sp=new ht,ph=new ur,Dl=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vd,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(s),e.ray.intersectsSphere(dh)!==!1&&(Sp.copy(s).invert(),ph.copy(e.ray).applyMatrix4(Sp),!(this.boundingBox!==null&&ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vp.fromBufferAttribute(s.attributes.skinIndex,e),Mp.fromBufferAttribute(s.attributes.skinWeight,e),yp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Mp.getComponent(r);if(o!==0){let a=vp.getComponent(r);bp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(E1.copy(yp).applyMatrix4(bp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Mn,h=Mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wp=new ht,T1=new ht,Ul=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:T1;wp.multiplyMatrices(a,t[r]),wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new uo(t,e,e,Nn,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ha),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Si=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new ht,Ep=new ht,ll=[],Tp=new si,A1=new ht,Yo=new ct,Ko=new Xn,ds=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,A1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Tp.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Ko.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Ep.multiplyMatrices(n,Kr),Yo.matrixWorld=Ep,Yo.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Ku,bi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ua=class extends On{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nl=new U,zl=new U,Ap=new ht,$o=new ur,cl=new Xn,mh=new U,Rp=new U,fo=class extends qt{constructor(e=new Rt,t=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nl.fromBufferAttribute(t,s-1),zl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nl.distanceTo(zl);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Ap.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=h.getX(y),E=h.getX(y+1),v=hl(this,e,$o,l,p,E);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),p=hl(this,e,$o,l,y,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=hl(this,e,$o,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=hl(this,e,$o,l,m-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Nl.fromBufferAttribute(o,s),zl.fromBufferAttribute(o,r),t.distanceSqToSegment(Nl,zl,mh,Rp)>n)return;mh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mh);if(!(l<e.near||l>e.far))return{distance:l,point:Rp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Cp=new U,Ip=new U,Ol=class extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cp.fromBufferAttribute(t,s),Ip.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cp.distanceTo(Ip);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fl=class extends fo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fa=class extends On{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pp=new ht,Mu=new ur,ul=new Xn,fl=new U,Bl=class extends qt{constructor(e=new Rt,t=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Pp.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);fl.fromBufferAttribute(u,g),Lp(fl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,y=d;m<y;m++)fl.fromBufferAttribute(u,m),Lp(fl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lp(i,e,t,n,s,r,o){let a=Mu.distanceSqToPoint(i);if(a<t){let l=new U;Mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kt=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new ht;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(cn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bu=class extends da{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var dl=new U,gh=new ef,xh=new ef,_h=new ef,Su=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dl.subVectors(s[0],s[1]).add(s[0]),c=dl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),gh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),xh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(gh.calc(l),xh.calc(l),_h.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function R1(i,e){let t=1-i;return t*t*e}function C1(i,e){return 2*(1-i)*i*e}function I1(i,e){return i*i*e}function ia(i,e,t,n){return R1(i,e)+C1(i,t)+I1(i,n)}function P1(i,e){let t=1-i;return t*t*t*e}function L1(i,e){let t=1-i;return 3*t*t*i*e}function D1(i,e){return 3*(1-i)*i*i*e}function U1(i,e){return i*i*i*e}function sa(i,e,t,n,s){return P1(i,e)+L1(i,t)+D1(i,n)+U1(i,s)}var kl=class extends ri{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends ri{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y),sa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends ri{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends ri{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ri{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends ri{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y),ia(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dp(a,l.x,c.x,h.x,u.x),Dp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Au=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:Su,CubicBezierCurve:kl,CubicBezierCurve3:wu,EllipseCurve:da,LineCurve:Hl,LineCurve3:Eu,QuadraticBezierCurve:Vl,QuadraticBezierCurve3:Tu,SplineCurve:Gl}),Ru=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Au[s.type]().fromJSON(s))}return this}},Wl=class extends Ru{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Hl(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vl(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new kl(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new da(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var po=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wi=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],g=n/2,p=0;E(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function E(){let M=new U,F=new U,L=0,N=(t-e)/n;for(let B=0;B<=r;B++){let R=[],S=B/r,D=S*(t-e)+e;for(let se=0;se<=s;se++){let Y=se/s,K=Y*l+a,Q=Math.sin(K),le=Math.cos(K);F.x=D*Q,F.y=-S*n+g,F.z=D*le,u.push(F.x,F.y,F.z),M.set(Q,N,le).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-S),R.push(m++)}y.push(R)}for(let B=0;B<s;B++)for(let R=0;R<r;R++){let S=y[R][B],D=y[R+1][B],se=y[R+1][B+1],Y=y[R][B+1];(e>0||R!==0)&&(h.push(S,D,Y),L+=3),(t>0||R!==r-1)&&(h.push(D,se,Y),L+=3)}c.addGroup(p,L,0),p+=L}function v(M){let F=m,L=new Ie,N=new U,B=0,R=M===!0?e:t,S=M===!0?1:-1;for(let se=1;se<=s;se++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let D=m;for(let se=0;se<=s;se++){let K=se/s*l+a,Q=Math.cos(K),le=Math.sin(K);N.x=R*le,N.y=g*S,N.z=R*Q,u.push(N.x,N.y,N.z),f.push(0,S,0),L.x=Q*.5+.5,L.y=le*.5*S+.5,d.push(L.x,L.y),m++}for(let se=0;se<s;se++){let Y=F+se,K=D+se;M===!0?h.push(K,K+1,Y):h.push(K+1,K,Y),B+=3}c.addGroup(p,B,M===!0?1:2),p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pa=class extends Wl{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wl().fromJSON(s))}return this}},N1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=k1(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ma(r,o,t,a,l,d,0),o}};function mm(i,e,t,n,s){let r,o;if(s===J1(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Up(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Up(r,i[r],i[r+1],o);return o&&lc(o,o.next)&&(xa(o),o=o.next),o}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lc(t,t.next)||Yt(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,o){if(!i)return;!o&&r&&X1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?O1(i,n,s,r):z1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),xa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=F1(dr(i),e,t),ma(i,e,t,n,s,r,2)):o===2&&B1(i,e,t,n,s,r):ma(dr(i),e,t,n,s,r,1);break}}}function z1(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Jr(s,a,r,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function O1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,y=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Cu(d,m,e,t,n),E=Cu(y,g,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=p&&M&&M.z<=E;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Jr(a,h,l,u,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Jr(a,h,l,u,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Jr(a,h,l,u,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=E;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Jr(a,h,l,u,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function F1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!lc(s,r)&&gm(s,n,n.next,r)&&ga(s,r)&&ga(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),xa(n),xa(n.next),n=i=r),n=n.next}while(n!==i);return dr(n)}function B1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K1(o,a)){let l=xm(o,a);o=dr(o,o.next),l=dr(l,l.next),ma(o,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function k1(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=mm(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Y1(c));for(s.sort(H1),r=0;r<s.length;r++)t=V1(s[r],t);return t}function H1(i,e){return i.x-e.x}function V1(i,e){let t=G1(i,e);if(!t)return e;let n=xm(t,i);return dr(n,n.next),dr(t,t.next)}function G1(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Jr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ga(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&W1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function W1(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function X1(i,e,t,n){let s=i;do s.z===0&&(s.z=Cu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q1(s)}function q1(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Cu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Y1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function K1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$1(i,e)&&(ga(i,e)&&ga(e,i)&&Z1(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||lc(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lc(i,e){return i.x===e.x&&i.y===e.y}function gm(i,e,t,n){let s=ml(Yt(i,e,t)),r=ml(Yt(i,e,n)),o=ml(Yt(t,n,i)),a=ml(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&pl(i,t,e)||r===0&&pl(i,n,e)||o===0&&pl(t,i,n)||a===0&&pl(t,e,n))}function pl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ml(i){return i>0?1:i<0?-1:0}function $1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function Z1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xm(i,e){let t=new Iu(i.i,i.x,i.y),n=new Iu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Up(i,e,t,n){let s=new Iu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Iu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Np(e),zp(n,e);let o=e.length;t.forEach(Np);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,zp(n,t[l]);let a=N1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Np(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xl=class i extends Rt{constructor(e=new pa([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:j1,v,M=!1,F,L,N,B;p&&(v=p.getSpacedPoints(h),M=!0,f=!1,F=p.computeFrenetFrames(h,!1),L=new U,N=new U,B=new U),f||(g=0,d=0,m=0,y=0);let R=a.extractPoints(c),S=R.shape,D=R.holes;if(!cs.isClockWise(S)){S=S.reverse();for(let X=0,H=D.length;X<H;X++){let C=D[X];cs.isClockWise(C)&&(D[X]=C.reverse())}}let Y=cs.triangulateShape(S,D),K=S;for(let X=0,H=D.length;X<H;X++){let C=D[X];S=S.concat(C)}function Q(X,H,C){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(H,C)}let le=S.length,Te=Y.length;function ue(X,H,C){let ye,pe,Z,q=X.x-H.x,te=X.y-H.y,oe=C.x-X.x,A=C.y-X.y,w=q*q+te*te,W=q*A-te*oe;if(Math.abs(W)>Number.EPSILON){let ae=Math.sqrt(w),J=Math.sqrt(oe*oe+A*A),ee=H.x-te/ae,we=H.y+q/ae,be=C.x-A/J,Ue=C.y+oe/J,ke=((be-ee)*A-(Ue-we)*oe)/(q*A-te*oe);ye=ee+q*ke-X.x,pe=we+te*ke-X.y;let Se=ye*ye+pe*pe;if(Se<=2)return new Ie(ye,pe);Z=Math.sqrt(Se/2)}else{let ae=!1;q>Number.EPSILON?oe>Number.EPSILON&&(ae=!0):q<-Number.EPSILON?oe<-Number.EPSILON&&(ae=!0):Math.sign(te)===Math.sign(A)&&(ae=!0),ae?(ye=-te,pe=q,Z=Math.sqrt(w)):(ye=q,pe=te,Z=Math.sqrt(w/2))}return new Ie(ye/Z,pe/Z)}let Re=[];for(let X=0,H=K.length,C=H-1,ye=X+1;X<H;X++,C++,ye++)C===H&&(C=0),ye===H&&(ye=0),Re[X]=ue(K[X],K[C],K[ye]);let V=[],ne,xe=Re.concat();for(let X=0,H=D.length;X<H;X++){let C=D[X];ne=[];for(let ye=0,pe=C.length,Z=pe-1,q=ye+1;ye<pe;ye++,Z++,q++)Z===pe&&(Z=0),q===pe&&(q=0),ne[ye]=ue(C[ye],C[Z],C[q]);V.push(ne),xe=xe.concat(ne)}for(let X=0;X<g;X++){let H=X/g,C=d*Math.cos(H*Math.PI/2),ye=m*Math.sin(H*Math.PI/2)+y;for(let pe=0,Z=K.length;pe<Z;pe++){let q=Q(K[pe],Re[pe],ye);de(q.x,q.y,-C)}for(let pe=0,Z=D.length;pe<Z;pe++){let q=D[pe];ne=V[pe];for(let te=0,oe=q.length;te<oe;te++){let A=Q(q[te],ne[te],ye);de(A.x,A.y,-C)}}}let Ae=m+y;for(let X=0;X<le;X++){let H=f?Q(S[X],xe[X],Ae):S[X];M?(N.copy(F.normals[0]).multiplyScalar(H.x),L.copy(F.binormals[0]).multiplyScalar(H.y),B.copy(v[0]).add(N).add(L),de(B.x,B.y,B.z)):de(H.x,H.y,0)}for(let X=1;X<=h;X++)for(let H=0;H<le;H++){let C=f?Q(S[H],xe[H],Ae):S[H];M?(N.copy(F.normals[X]).multiplyScalar(C.x),L.copy(F.binormals[X]).multiplyScalar(C.y),B.copy(v[X]).add(N).add(L),de(B.x,B.y,B.z)):de(C.x,C.y,u/h*X)}for(let X=g-1;X>=0;X--){let H=X/g,C=d*Math.cos(H*Math.PI/2),ye=m*Math.sin(H*Math.PI/2)+y;for(let pe=0,Z=K.length;pe<Z;pe++){let q=Q(K[pe],Re[pe],ye);de(q.x,q.y,u+C)}for(let pe=0,Z=D.length;pe<Z;pe++){let q=D[pe];ne=V[pe];for(let te=0,oe=q.length;te<oe;te++){let A=Q(q[te],ne[te],ye);M?de(A.x,A.y+v[h-1].y,v[h-1].x+C):de(A.x,A.y,u+C)}}}j(),_e();function j(){let X=s.length/3;if(f){let H=0,C=le*H;for(let ye=0;ye<Te;ye++){let pe=Y[ye];Ce(pe[2]+C,pe[1]+C,pe[0]+C)}H=h+g*2,C=le*H;for(let ye=0;ye<Te;ye++){let pe=Y[ye];Ce(pe[0]+C,pe[1]+C,pe[2]+C)}}else{for(let H=0;H<Te;H++){let C=Y[H];Ce(C[2],C[1],C[0])}for(let H=0;H<Te;H++){let C=Y[H];Ce(C[0]+le*h,C[1]+le*h,C[2]+le*h)}}n.addGroup(X,s.length/3-X,0)}function _e(){let X=s.length/3,H=0;Pe(K,H),H+=K.length;for(let C=0,ye=D.length;C<ye;C++){let pe=D[C];Pe(pe,H),H+=pe.length}n.addGroup(X,s.length/3-X,1)}function Pe(X,H){let C=X.length;for(;--C>=0;){let ye=C,pe=C-1;pe<0&&(pe=X.length-1);for(let Z=0,q=h+g*2;Z<q;Z++){let te=le*Z,oe=le*(Z+1),A=H+ye+te,w=H+pe+te,W=H+pe+oe,ae=H+ye+oe;Me(A,w,W,ae)}}}function de(X,H,C){l.push(X),l.push(H),l.push(C)}function Ce(X,H,C){P(X),P(H),P(C);let ye=s.length/3,pe=E.generateTopUV(n,s,ye-3,ye-2,ye-1);G(pe[0]),G(pe[1]),G(pe[2])}function Me(X,H,C,ye){P(X),P(H),P(ye),P(H),P(C),P(ye);let pe=s.length/3,Z=E.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);G(Z[0]),G(Z[1]),G(Z[3]),G(Z[1]),G(Z[2]),G(Z[3])}function P(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function G(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Au[s.type]().fromJSON(s)),new i(n,e.options)}},j1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ie(r,o),new Ie(a,l),new Ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ie(o,1-l),new Ie(c,1-u),new Ie(f,1-m),new Ie(y,1-p)]:[new Ie(a,1-l),new Ie(h,1-u),new Ie(d,1-m),new Ie(g,1-p)]}};function Q1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oi=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,m=new Ie;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let E=p+g,v=E,M=E+n+1,F=E+n+2,L=E+1;a.push(v,M,L),a.push(M,F,L)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ct=class extends On{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Ct{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function gl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Op(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function _m(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pu=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:r=e,a=2*t-n;break;case Sd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bd:o=e,l=2*n-t;break;case Sd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,E=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*y+.5*m,M=d*g-d*y;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+E*o[c+F]+v*o[l+F]+M*o[u+F];return r}},Lu=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Du=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gl(t,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&eb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[f+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ao;var Fs=class extends ai{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=oo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ai{};ql.prototype.ValueTypeName="color";var ps=class extends ai{};ps.prototype.ValueTypeName="number";var Uu=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ms=class extends ai{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ai{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=oo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ai{};gs.prototype.ValueTypeName="vector";var Yl=class{constructor(e="",t=-1,n=[],s=nx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ib(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=tb(l);l=Op(l,1,h),c=Op(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,y){if(d.length!==0){let g=[],p=[];_m(d,g,p,m),g.length!==0&&y.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let y=0;y<f[m].morphTargets.length;y++)d[f[m].morphTargets[y]]=-1;for(let y in d){let g=[],p=[];for(let E=0;E!==f[m].morphTargets.length;++E){let v=f[m];g.push(v.time),p.push(v.morphTarget===y?1:0)}s.push(new ps(".morphTargetInfluence["+y+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(gs,d+".position",f,"pos",s),n(ms,d+".quaternion",f,"rot",s),n(gs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function nb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return ql;case"quaternion":return ms;case"bool":case"boolean":return Fs;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ib(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=nb(i.type);if(i.times===void 0){let t=[],n=[];_m(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ds={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},sb=new Nu,xs=class{constructor(e){this.manager=e!==void 0?e:sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},zu=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends xs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=rs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,y=0,g=new ReadableStream({start(p){E();function E(){u.read().then(({done:v,value:M})=>{if(v)p.close();else{y+=M.byteLength;let F=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:d});for(let L=0,N=h.length;L<N;L++){let B=h[L];B.onProgress&&B.onProgress(F)}p.enqueue(M),E()}},v=>{p.error(v)})}}});return new Response(g)}else throw new zu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Ds.add(e,c);let h=rs[e];delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ou=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=aa("img");function l(){h(),Ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Kl=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new Ou(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mo=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yh=new ht,Fp=new U,Bp=new U,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fp),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fu=class extends ya{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=lo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zl=class extends mo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},kp=new ht,Zo=new U,vh=new U,Bu=class extends ya{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zo),vh.copy(n.position),vh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vh),n.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),kp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp)}},pr=class extends mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ku=class extends ya{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ks=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jl=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var jl=class extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ds.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ds.add(e,l),r.manager.itemStart(e)}};var Ql=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Hp(){return performance.now()}var tf="\\[\\]\\.:\\/",rb=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",ob="[^"+tf.replace("\\.","")+"]",ab=/((?:WC+[\/:])*)/.source.replace("WC",nf),lb=/(WCOD+)?/.source.replace("WCOD",ob),cb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),ub=new RegExp("^"+ab+lb+cb+hb+"$"),fb=["material","materials","bones","map"],Hu=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rb,"")}static parseTrackName(e){let t=ub.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Hu;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nw=new Float32Array(1);var Vp=new ht,ec=class{constructor(e,t,n=0,s=1/0){this.ray=new ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vp),this}intersectObject(e,t=!0,n=[]){return Vu(e,this,n,t),n.sort(Gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vu(e[s],this,n,t);return n.sort(Gp),n}};function Gp(i,e){return i.distance-e.distance}function Vu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Kn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sf(i){let e=0;for(let t=0,n=i.length;t<n;t+=2){let s=(t+2)%n;e+=i[t]*i[s+1]-i[s]*i[t+1]}return e/2}function dn(i,e,t){let n=!1;for(let s=0,r=i.length,o=r-2;s<r;o=s,s+=2)i[s+1]>t!=i[o+1]>t&&e<(i[o]-i[s])*(t-i[s+1])/(i[o+1]-i[s+1])+i[s]&&(n=!n);return n}function wn(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let r=0;r<i.length;r+=2)i[r]<e&&(e=i[r]),i[r]>n&&(n=i[r]),i[r+1]<t&&(t=i[r+1]),i[r+1]>s&&(s=i[r+1]);return{x0:e,z0:t,x1:n,z1:s}}function _s(i){let e=null,t=i.length;for(let p=0;p<t;p+=2){let E=(p+2)%t,v=i[E]-i[p],M=i[E+1]-i[p+1],F=Math.hypot(v,M);if(F<.5)continue;v/=F,M/=F;let L=-M,N=v,B=1/0,R=-1/0,S=1/0,D=-1/0;for(let Y=0;Y<t;Y+=2){let K=i[Y]*v+i[Y+1]*M,Q=i[Y]*L+i[Y+1]*N;K<B&&(B=K),K>R&&(R=K),Q<S&&(S=Q),Q>D&&(D=Q)}let se=(R-B)*(D-S);(!e||se<e.area)&&(e={area:se,ux:v,uz:M,vx:L,vz:N,u0:B,u1:R,v0:S,v1:D})}e||(e={area:1,ux:1,uz:0,vx:0,vz:1,u0:i[0]-.5,u1:i[0]+.5,v0:i[1]-.5,v1:i[1]+.5});let{ux:n,uz:s,vx:r,vz:o,u0:a,u1:l,v0:c,v1:h}=e,u=(l-a)/2,f=(h-c)/2,d=(a+l)/2,m=(c+h)/2,y=n*d+r*m,g=s*d+o*m;return f>u&&([n,s,r,o]=[r,o,-n,-s],[u,f]=[f,u]),{cx:y,cz:g,ux:n,uz:s,vx:r,vz:o,hu:u,hv:f}}function cc(i,e){let t=[],n=i.length/2;for(let s=0;s<n;s++){let r=Math.max(0,s-1),o=Math.min(n-1,s+1),a=i[o*2]-i[r*2],l=i[o*2+1]-i[r*2+1],c=Math.hypot(a,l)||1;a/=c,l/=c,t.push(i[s*2]-l*e,i[s*2+1]+a*e)}return t}var Bn=(i,e,t)=>i<e?e:i>t?t:i,ym=(i,e,t)=>i+(e-i)*t,hc=(i,e,t)=>{let n=Bn((t-i)/(e-i),0,1);return n*n*(3-2*n)};function vm(i){let e=h=>{for(let u=1;u<h.length;u+=2)h[u]=-h[u]};for(let h of["buildings","roads","areas","lines"])for(let u of i[h])e(u.p);for(let h of["boundary","sea","islands"])for(let u of i[h])e(u);e(i.trees);let[t,n,s,r]=i.bounds,o=i.tile,a=i.nx,l=i.ny,c={x0:t,z0:-r,x1:s,z1:-n,w:s-t,h:r-n,T:o,nx:a,nz:l,boundary:i.boundary};return c.cx=(c.x0+c.x1)/2,c.cz=(c.z0+c.z1)/2,c.active=(h,u)=>h>=0&&u>=0&&h<a&&u<l&&i.active.charCodeAt((l-1-u)*a+h)===49,c.activeAt=(h,u)=>c.active(Math.floor((h-c.x0)/o),Math.floor((u-c.z0)/o)),c.inKommune=(h,u)=>{for(let f of i.boundary)if(dn(f,h,u))return!0;return!1},c}var pn={motorway:{w:11,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.6},trunk:{w:10,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.4},motorway_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},trunk_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},primary:{w:8,c:"#505257",rank:7,side:2.2,edge:1,lanesMark:1},primary_link:{w:5.5,c:"#505257",rank:6,side:1.5},secondary:{w:8,c:"#525458",rank:6,side:2.2,lanesMark:1},secondary_link:{w:5.5,c:"#525458",rank:5,side:1.5},tertiary:{w:7.4,c:"#56585c",rank:5,side:2.2,lanesMark:1},tertiary_link:{w:5,c:"#56585c",rank:4,side:1.5},unclassified:{w:6.4,c:"#5a5c60",rank:4,side:1.8},residential:{w:6,c:"#5f6165",rank:3,side:1.8},living_street:{w:5,c:"#66676a",rank:3,side:0},service:{w:3.6,c:"#68696c",rank:2},cycleway:{w:2.4,c:"#716c68",rank:1},footway:{w:1.8,c:"#b5ad9d",rank:0},pedestrian:{w:4,c:"#b5ad9d",rank:0},steps:{w:1.8,c:"#9d988f",rank:0},path:{w:1.3,c:"#a79c7e",rank:0},track:{w:2.6,c:"#a79c7e",rank:0},bridleway:{w:1.6,c:"#a79c7e",rank:0}};function Xi(i){let e=pn[i.k];return e?i.lanes&&e.rank>=4?i.lanes*3.4+1:e.w:0}var Mm="#72884f",db="#47708a",Sm={industrial:"#a9a498",commercial:"#aaa69d",retail:"#aaa69d",construction:"#a8a08c",brownfield:"#9d957f",railway:"#8f897d",forest:"#4f6a3b",wood:"#4f6a3b",scrub:"#627844",heath:"#7c8650",wetland:"#5f8068",grass:"#7e9955",grassland:"#84975a",meadow:"#84975a",recreation_ground:"#7c9754",park:"#7c9754",garden:"#7f9f52",cemetery:"#7c9a52",allotments:"#7d9450",greenfield:"#98a068",farmland:"#a8a56a",farmyard:"#a39c85",village_green:"#7e9955",golf_course:"#7fa058",pitch:"#68934d",playground:"#cdbd90",parking:"#6b6c6f",pedestrian:"#b6b1a6",sand:"#d8cb9c",beach:"#d8cb9c",dune:"#cfc596",water:"#4f7c94",basin:"#4f7c94",reservoir:"#4f7c94",marina:"#4f7c94"},rf=new Set(["water","basin","reservoir","marina"]),of=new Set(["forest","wood"]);function $n(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.closePath()}function kn(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1])}function yo(i,e,t,n){let s=pn[e.k],r=Math.max(Xi(e),n*1.3);if(t==="casing"){if(n>1.2)return;s.side?(kn(i,e.p),i.strokeStyle="#a9a7a0",i.lineWidth=r+2*s.side,i.stroke(),i.strokeStyle="#8b8b87",i.lineWidth=r+.5,i.stroke()):s.shoulder?(kn(i,e.p),i.strokeStyle="#737168",i.lineWidth=r+2*s.shoulder+1.2,i.stroke(),i.strokeStyle="#5b5d60",i.lineWidth=r+2*s.shoulder,i.stroke()):s.rank===2&&(kn(i,e.p),i.strokeStyle="rgba(60,60,58,0.35)",i.lineWidth=r+.5,i.stroke());return}if(t==="fill"){kn(i,e.p),i.strokeStyle=s.c,i.lineWidth=r,i.stroke(),e.k==="steps"&&n<.4&&(i.strokeStyle="rgba(70,68,62,0.6)",i.lineWidth=r,i.setLineDash([.3,.5]),i.stroke(),i.setLineDash([]));return}if(n>.6)return;i.strokeStyle="rgba(240,240,232,0.85)",i.lineCap="butt";let o=Math.max(.28,n*1.1);if(s.edge){i.lineWidth=o;for(let a of[-1,1])kn(i,cc(e.p,a*(r/2-.45))),i.stroke()}if(s.lanesMark){let a=e.lanes||(e.ow?1:2),l=(r-1)/a;i.lineWidth=o,i.setLineDash([3,6]);for(let c=1;c<a;c++)kn(i,cc(e.p,-(r-1)/2+c*l)),i.stroke();i.setLineDash([])}i.lineCap="round"}function bm(i,e,t){let n=t>4?3:t>1.5?1:0,s=e.filter(a=>pn[a.k]&&!a.tn&&pn[a.k].rank>=n);s.sort((a,l)=>pn[a.k].rank-pn[l.k].rank);let r=s.filter(a=>!a.br),o=s.filter(a=>a.br);i.lineCap="round",i.lineJoin="round";for(let a of r)yo(i,a,"casing",t);for(let a of r)yo(i,a,"fill",t);for(let a of r)yo(i,a,"mark",t);for(let a of o){let l=Xi(a)+2*(pn[a.k].side||pn[a.k].shoulder||.6);t<1.2&&(i.lineCap="butt",kn(i,a.p),i.strokeStyle="rgba(20,20,20,0.45)",i.lineWidth=l+3,i.stroke(),kn(i,a.p),i.strokeStyle="#9c9a94",i.lineWidth=l+1,i.stroke(),i.lineCap="round"),yo(i,a,"casing",t),yo(i,a,"fill",t),yo(i,a,"mark",t)}}function pb(i,e,t){if($n(i,e),i.fillStyle=Sm.pitch,i.fill(),t>.8)return;let n=_s(e);i.save(),$n(i,e),i.clip(),i.fillStyle="rgba(255,255,255,0.07)";for(let l=-n.hu,c=0;l<n.hu;l+=6,c++)if(!(c%2)){i.beginPath();for(let[h,u]of[[l,-n.hv],[l+6,-n.hv],[l+6,n.hv],[l,n.hv]])i.lineTo(n.cx+n.ux*h+n.vx*u,n.cz+n.uz*h+n.vz*u);i.fill()}i.restore(),i.strokeStyle="rgba(245,245,238,0.9)",i.lineWidth=Math.max(.32,t*1.1);let s=1.2,r=n.hu-s,o=n.hv-s;if(r<4||o<3)return;let a=(l,c)=>[n.cx+n.ux*l+n.vx*c,n.cz+n.uz*l+n.vz*c];i.beginPath();for(let l of[a(-r,-o),a(r,-o),a(r,o),a(-r,o)])i.lineTo(l[0],l[1]);if(i.closePath(),i.stroke(),n.hu>30){i.beginPath(),i.moveTo(...a(0,-o)),i.lineTo(...a(0,o)),i.stroke(),i.beginPath(),i.arc(n.cx,n.cz,9.15,0,Math.PI*2),i.stroke();for(let l of[-1,1]){i.beginPath();for(let c of[a(l*r,-20),a(l*(r-16.5),-20),a(l*(r-16.5),20),a(l*r,20)])i.lineTo(c[0],c[1]);i.stroke()}}}function af(i,e,t){let n=t.mpp,[s,r,o,a]=t.rect;i.fillStyle=Mm,i.fillRect(s,r,o-s,a-r),i.fillStyle=db;for(let c of e.sea)$n(i,c),i.fill();for(let c of e.islands)$n(i,c),i.fillStyle=Mm,i.fill();for(let c of e.areas){if(c.k==="pitch")continue;let h=Sm[c.k];if(h)if($n(i,c.p),i.fillStyle=h,i.fill(),c.k==="parking"&&n<.6){i.strokeStyle="#8c8b86",i.lineWidth=.5,i.stroke();let u=_s(c.p);i.save(),$n(i,c.p),i.clip(),i.strokeStyle="rgba(235,235,228,0.55)",i.lineWidth=Math.max(.2,n);for(let f=-u.hu;f<=u.hu;f+=2.6)for(let d=-u.hv+.5;d<u.hv;d+=11.5)i.beginPath(),i.moveTo(u.cx+u.ux*f+u.vx*d,u.cz+u.uz*f+u.vz*d),i.lineTo(u.cx+u.ux*f+u.vx*(d+5),u.cz+u.uz*f+u.vz*(d+5)),i.stroke();i.restore()}else of.has(c.k)||c.k==="scrub"?(i.strokeStyle=h+"90",i.lineWidth=3,i.lineJoin="round",i.stroke()):rf.has(c.k)&&n<1.2&&(i.strokeStyle="rgba(190,200,180,0.5)",i.lineWidth=1.2,i.lineJoin="round",i.stroke())}for(let c of e.areas)c.k==="pitch"&&pb(i,c.p,n);i.lineCap="butt",i.lineJoin="round";for(let c of e.lines)c.k==="rail_platform"&&(kn(i,c.p),i.strokeStyle="#bbb8b0",i.lineWidth=3.2,i.stroke());for(let c of e.lines)if(!(!c.k.startsWith("rail_")||c.k==="rail_platform"||c.k==="rail_abandoned"||c.k==="rail_razed")&&(kn(i,c.p),i.strokeStyle="#7f786c",i.lineWidth=Math.max(3.4,n*1.2),i.stroke(),n<.6)){i.strokeStyle="rgba(70,64,56,0.8)",i.lineWidth=2.5,i.setLineDash([.3,.55]),i.stroke(),i.setLineDash([]),i.strokeStyle="#3a3a3c",i.lineWidth=Math.max(.26,n);for(let h of[-.72,.72])kn(i,cc(c.p,h)),i.stroke()}i.lineCap="round";for(let c of e.lines)c.k.startsWith("water_")&&(kn(i,c.p),i.strokeStyle="#4f7c94",i.lineWidth=Math.max(c.k==="water_river"?8:2.2,n),i.stroke());if(t.roofs){bm(i,e.roads,n);for(let c of e.buildings)$n(i,c.p),i.fillStyle=c.roofCss,i.fill()}else{i.save(),i.shadowColor="rgba(0,0,0,0.5)",i.shadowBlur=2.6/n,i.fillStyle="#6f6d66";for(let c of e.buildings)$n(i,c.p),i.fill();i.restore(),bm(i,e.roads,n)}let l=t.M;i.beginPath(),i.rect(l.x0-10,l.z0-10,l.w+20,l.h+20);for(let c of l.boundary){i.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)i.lineTo(c[h],c[h+1]);i.closePath()}i.fillStyle="rgba(14,18,24,0.42)",i.fill("evenodd"),i.strokeStyle="rgba(255,236,170,0.75)",i.lineWidth=Math.max(1.6,n*1.6),i.lineJoin="round",i.setLineDash([Math.max(8,n*6),Math.max(6,n*4)]);for(let c of l.boundary)$n(i,c),i.stroke();i.setLineDash([])}function wm(i,e,t,n){let[s,r,o,a]=n,l=o-s,c=a-r;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,l,c),i.setTransform(1,0,0,1,-s,-r),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.fillStyle=i.strokeStyle="#ff0000",i.lineWidth=2.4;for(let d of t.buildings)$n(i,d.p),i.fill(),i.stroke();i.strokeStyle="#00ff00";for(let d of t.roads){let m=pn[d.k];!m||d.tn||(kn(i,d.p),i.lineWidth=Xi(d)+2*(m.side||m.shoulder||0)+1.6,i.stroke())}for(let d of t.lines)(d.k.startsWith("rail_")||d.k.startsWith("water_"))&&(kn(i,d.p),i.lineWidth=5,i.stroke());i.fillStyle="#0000ff";for(let d of t.sea)$n(i,d),i.fill();for(let d of t.areas)mb.has(d.k)&&($n(i,d.p),i.fill());e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,l,c),e.setTransform(1,0,0,1,-s,-r),e.lineJoin="round",e.fillStyle=e.strokeStyle="#fff",e.lineWidth=54;for(let d of t.buildings)d.house&&($n(e,d.p),e.fill(),e.stroke());let h=i.getImageData(0,0,l,c).data,u=e.getImageData(0,0,l,c).data,f=(d,m,y)=>{let g=Math.floor(m-s),p=Math.floor(y-r);return g<0||p<0||g>=l||p>=c?!0:h[(p*l+g)*4+d]>100};return{building:(d,m)=>f(0,d,m),road:(d,m)=>f(1,d,m),open:(d,m)=>f(2,d,m),nearHouse:(d,m)=>{let y=Math.floor(d-s),g=Math.floor(m-r);return y>=0&&g>=0&&y<l&&g<c&&u[(g*l+y)*4+3]>100}}}var mb=new Set(["pitch","parking","playground","pedestrian","industrial","commercial","retail","railway","grass","greenfield","grassland","recreation_ground","allotments","forest","wood","scrub","water","basin","reservoir","marina","farmland","meadow","construction","beach","sand","wetland","golf_course","heath","brownfield"]);var gb=["#d9c28e","#cba76b","#a8624a","#b46a4e","#ece7dc","#e4ded1","#c8b89d","#9a938a","#7a5a4c","#dccfb4"],xb=["#5c4b3f","#7b6b59","#d9d4c8","#8c8c89","#4d5154","#9c5b45","#3f3a36"],_b=["#cfc6b4","#bab4a8","#a9634b","#dad6cc","#9d968b","#c3a878","#b8715a"],Em=["#a8492f","#b3563b","#9b402c","#904b36","#a8492f","#3c3d42","#4b4c51","#303134","#6c4b3d","#5b5e64"],Tm=["#56585c","#63656b","#797b7e","#4b4d51","#8d8c87"],yb=new Set(["garage","garages","carport","shed","hut","greenhouse","allotment_house","service","roof"]),vb=new Set(["school","sports_centre","sports_hall","industrial","retail","commercial","apartments","construction","warehouse","office","hospital","university","supermarket"]),vo=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(e,t,n,s,r,o,a,l){let c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],m=n[2]-e[2],y=h*m-u*d,g=u*f-c*m,p=c*d-h*f,E=Math.hypot(y,g,p);if(!(E<1e-5)){y/=E,g/=E,p/=E,y*l[0]+g*l[1]+p*l[2]<0&&([t,n]=[n,t],[r,o]=[o,r],Array.isArray(a)&&(a=[a[0],a[2],a[1]]),y=-y,g=-g,p=-p),this.pos.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]),this.nor.push(y,g,p,y,g,p,y,g,p),this.uv.push(s[0],s[1],r[0],r[1],o[0],o[1]);for(let v=0;v<3;v++){let M=Array.isArray(a)?a[v]:a;this.col.push(M.r,M.g,M.b)}}}quad(e,t,n,s,r,o,a,l,c,h){let u=Array.isArray(c);this.tri(e,t,n,r,o,a,u?[c[0],c[1],c[2]]:c,h),this.tri(e,n,s,r,a,l,u?[c[0],c[2],c[3]]:c,h)}beam(e,t,n,s){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...r)||1;r[0]/=o,r[1]/=o,r[2]/=o;let a=[r[2],0,-r[0]],l=Math.hypot(...a);a=l<.001?[1,0,0]:a.map(m=>m/l);let c=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],h=n/2,u=[0,0],f=(m,y,g)=>[m[0]+(a[0]*y+c[0]*g)*h,m[1]+(a[1]*y+c[1]*g)*h,m[2]+(a[2]*y+c[2]*g)*h],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let[y,g]=[d[m],d[(m+1)%4]],p=[a[0]*(y[0]+g[0])+c[0]*(y[1]+g[1]),a[1]*(y[0]+g[0])+c[1]*(y[1]+g[1]),a[2]*(y[0]+g[0])+c[2]*(y[1]+g[1])];this.quad(f(e,...y),f(t,...y),f(t,...g),f(e,...g),u,u,u,u,s,p)}this.quad(f(t,-1,-1),f(t,1,-1),f(t,1,1),f(t,-1,1),u,u,u,u,s,r)}box(e,t,n,s,r,o,a,l,c=0){let h=Math.cos(a),u=Math.sin(a),f=(E,v,M)=>[e+E*h-v*u,M+E*c,t+E*u+v*h],d=s/2,m=r/2,y=n+o,g=[0,0],p=[[-d,-m],[d,-m],[d,m],[-d,m]];for(let E=0;E<4;E++){let v=p[E],M=p[(E+1)%4],F=(v[0]+M[0])/2,L=(v[1]+M[1])/2,N=[F*h-L*u,0,F*u+L*h];this.quad(f(v[0],v[1],n),f(M[0],M[1],n),f(M[0],M[1],y),f(v[0],v[1],y),g,g,g,g,l,N)}this.quad(f(-d,-m,y),f(d,-m,y),f(d,m,y),f(-d,m,y),g,g,g,g,l,[0,1,0])}mesh(e){let t=new Rt;t.setAttribute("position",new _t(this.pos,3)),t.setAttribute("normal",new _t(this.nor,3)),t.setAttribute("uv",new _t(this.uv,2)),t.setAttribute("color",new _t(this.col,3));let n=new ct(t,e);return n.castShadow=n.receiveShadow=!0,n}};function Mb(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f1f1f1",e.fillRect(0,0,128,128),e.fillStyle="rgba(0,0,0,0.045)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,1);for(let s=0;s<128;s+=8)for(let r=0;r<8;r++)e.fillRect(s/8%2*8+r*16,s,1,8);e.fillStyle="#d5d2c9",e.fillRect(0,118,128,10),e.fillStyle="#fbfbf8",e.fillRect(38,28,52,58);let t=e.createLinearGradient(0,32,0,82);t.addColorStop(0,"#5d7890"),t.addColorStop(1,"#27323f"),e.fillStyle=t,e.fillRect(42,32,44,50),e.fillStyle="#fbfbf8",e.fillRect(63,32,2,50),e.fillRect(42,52,44,2),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(44,50),e.lineTo(60,34),e.lineTo(62,34),e.lineTo(62,40),e.lineTo(50,50),e.fill(),e.fillStyle="#c9c6bd",e.fillRect(36,86,56,3);let n=new Kt(i);return n.wrapS=n.wrapT=bn,n.colorSpace=wt,n.anisotropy=8,n}function bb(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,64,64);for(let n=0;n<2;n++){let s=n*32,r=e.createLinearGradient(0,s,0,s+32);r.addColorStop(0,"rgba(0,0,0,0.0)"),r.addColorStop(.8,"rgba(0,0,0,0.10)"),r.addColorStop(1,"rgba(0,0,0,0.34)"),e.fillStyle=r,e.fillRect(0,s,64,32),e.fillStyle="rgba(0,0,0,0.12)";for(let o=0;o<4;o++)e.fillRect(o*16+(n?8:0),s,1.5,32)}let t=new Kt(i);return t.wrapS=t.wrapT=bn,t.colorSpace=wt,t.anisotropy=8,t}var lf=[.3,.3],Am=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function Im(i,e){let t=(r,o=.08)=>{let a=new Ke(r),l=1+(e()-.5)*2*o;return a.r*=l,a.g*=l,a.b*=l,a},n=r=>r[e()*r.length|0],s=[];return i.forEach((r,o)=>{let a=r.p,l=sf(a);if(l<0){let y=[];for(let g=a.length-2;g>=0;g-=2)y.push(a[g],a[g+1]);a=y,l=-l}if(l<3)return;let c=_s(a),h=r.t,u=h==="church"||h==="chapel"||h==="cathedral",f=yb.has(h)||h==="yes"&&l<42,d=c.hv*2<=13.5,m={windows:!1,gabled:!1,parapet:0,floors:1};if(u)Object.assign(m,{wallH:7.5,gabled:!0,roofH:Math.min(c.hv*1.15,6.5),wallCol:t("#efeadf",.02),roofCol:t("#a8492f",.03)});else if(f){let y=h==="carport"||h==="garage"||h==="garages"||h==="roof"||h==="service";Object.assign(m,{wallH:h==="carport"?2.3:2.5+e()*.3,gabled:!y,roofH:Math.min(c.hv*.5,1.1),wallCol:h==="greenhouse"?t("#bcd6d2",.03):t(n(xb)),roofCol:h==="greenhouse"?t("#cfe6e2",.03):t(n(y?Tm:Em.slice(5)),.1)})}else if(vb.has(h)||l>900||!d&&l>420){let y=r.lv?Math.min(r.lv,20):l>1800||e()<.4?2:1;Object.assign(m,{floors:y,wallH:y*(y>4?2.9:3.4)+.4,windows:!0,parapet:.45,wallCol:t(n(_b)),trimCol:t("#8f8d87",.05),roofCol:t(n(Tm),.06)})}else{let y=r.lv?Math.min(r.lv,5):e()<.16?2:1;Object.assign(m,{floors:y,wallH:y*2.9+.3,windows:!0,gabled:!0,roofH:Math.min(Math.max(c.hv*.72,1.2),4.4),wallCol:t(n(gb)),roofCol:t(n(Em),.07)})}r.h&&!u&&r.h<120&&(m.wallH=Math.max(2.3,r.h-(m.gabled?m.roofH:0))),Am(r.c)&&(m.wallCol=t(r.c,.02)),Am(r.rc)&&(m.roofCol=t(r.rc,.02)),s.push({p:a,area:l,box:c,o:m,isChurch:u,house:!f,seed:1e3+o,roofCss:"#"+m.roofCol.getHexString()})}),s}function Ma(i,e,t){let n=(a,l)=>(a-t.cx)*t.vx+(l-t.cz)*t.vz,r=[],o=i.length/2;for(let a=0;a<o;a++){let l=i[a*2],c=i[a*2+1],h=(a+1)%o,u=i[h*2],f=i[h*2+1],d=n(l,c),m=n(u,f);if(!(r.length&&Math.hypot(r[r.length-1].x-l,r[r.length-1].z-c)<.02)&&(r.push({x:l,z:c,v:d}),e.gabled&&(d>.02&&m<-.02||d<-.02&&m>.02))){let y=d/(d-m);r.push({x:l+(u-l)*y,z:c+(f-c)*y,v:0})}}return r}function Pm(i){let{p:e,o:t,box:n}=i;if(!t.windows)return[];let s=Ma(e,t,n),r=s.length,o=[];if(r<3)return o;let a=t.wallH/t.floors;for(let l=0;l<r;l++){let c=s[l],h=s[(l+1)%r],u=h.x-c.x,f=h.z-c.z,d=Math.hypot(u,f);if(d<2.3)continue;let m=Math.max(1,Math.round(d/3.3)),y=f/d,g=-u/d;for(let p=0;p<m;p++){let E=(p+.5)/m,v=E*d;if(v<1.2||d-v<1.2)continue;let M=c.x+u*E,F=c.z+f*E,L=M-y*.5,N=F-g*.5;dn(e,L,N)&&o.push({x:L,z:N,wx:M,wz:F,nx:y,nz:g,w:.344*d/m,h:.39*a,y:.555*a,taken:null})}}return o}function cf(i,e,t){let n=i.wp||(i.wp=Ma(i.p,i.o,i.box)),s=n.length,r=null,o=1/0;for(let d=0;d<s;d++){let m=n[d],y=n[(d+1)%s],g=y.x-m.x,p=y.z-m.z,E=g*g+p*p;if(E<.01)continue;let v=Math.max(0,Math.min(1,((e-m.x)*g+(t-m.z)*p)/E)),M=Math.hypot(m.x+g*v-e,m.z+p*v-t);M<o&&(o=M,r={i:d,A:m,dx:g,dz:p,t:v})}if(!r)return null;let{A:a,dx:l,dz:c,t:h,i:u}=r,f=Math.hypot(l,c);return{i:u,ax:a.x,az:a.z,x:a.x+l*h,z:a.z+c*h,ux:l/f,uz:c/f,nx:c/f,nz:-l/f,len:f,d:h*f,nw:i.o.windows&&f>=2.3?Math.max(1,Math.round(f/3.3)):0,fh:i.o.wallH/i.o.floors}}function Lm(i,e,t,n){let s=e.len/e.nw,r=(t+.5)*s;return{key:e.i+":"+t+":"+n,x:e.ax+e.ux*r,z:e.az+e.uz*r,y:(n+.555)*e.fh,nx:e.nx,nz:e.nz,w:.344*s,h:.39*e.fh}}function hf(i,e,t){if(!e.nw)return null;let n=e.len/e.nw,s=Math.floor(e.d/n),r=Math.floor(t/e.fh);return s<0||s>=e.nw||r<0||r>=i.o.floors||Math.abs(e.d/n-s-.5)>.172||Math.abs(t/e.fh-r-.555)>.195?null:Lm(i,e,s,r)}function Dm(i,e,t,n){if(!i.o.windows)return[];let s=i.wp||(i.wp=Ma(i.p,i.o,i.box)),r=s.length,o=[];for(let a=0;a<r;a++){let l=s[a],c=s[(a+1)%r],h=c.x-l.x,u=c.z-l.z,f=Math.hypot(h,u);if(f<2.3)continue;let d={i:a,ax:l.x,az:l.z,ux:h/f,uz:u/f,nx:u/f,nz:-h/f,len:f,nw:Math.max(1,Math.round(f/3.3)),fh:i.o.wallH/i.o.floors};for(let m=0;m<d.nw;m++){let y=(m+.5)*(f/d.nw),g=l.x+d.ux*y,p=l.z+d.uz*y,E=Math.hypot(g-e,p-t);if(!(E>n))for(let v=0;v<i.o.floors;v++)Math.hypot(E,(v+.555)*d.fh)<=n*1.15&&o.push(Lm(i,d,m,v))}}return o}function Rm(i,e,t,n){let{win:s,plain:r,roof:o}=i,a=(p,E)=>(p-n.cx)*n.vx+(E-n.cz)*n.vz,l=(p,E)=>(p-n.cx)*n.ux+(E-n.cz)*n.uz,c=Math.max(n.hv,.01),h=p=>t.gabled?Math.max(0,t.roofH*(1-Math.abs(p)/c)):0,u=.02,f=Ma(e,t,n),d=f.length;if(d<3)return;let m=t.wallH,y=[0,0];for(let p=0;p<d;p++){let E=f[p],v=f[(p+1)%d],M=v.x-E.x,F=v.z-E.z,L=Math.hypot(M,F);if(L<.02)continue;let N=[F/L,0,-M/L],B=[E.x,0,E.z],R=[v.x,0,v.z],S=[E.x,m,E.z],D=[v.x,m,v.z];if(t.windows){let K=L<2.3?0:Math.max(1,Math.round(L/3.3)),Q=K?0:.04,le=K||.04;s.quad(B,R,D,S,[Q,0],[le,0],[le,t.floors],[Q,t.floors],t.wallCol,N)}else r.quad(B,R,D,S,y,y,y,y,t.wallCol,N);let se=m+h(E.v),Y=m+h(v.v);if((se>m+.01||Y>m+.01)&&r.quad(S,D,[v.x,Y,v.z],[E.x,se,E.z],y,y,y,y,t.wallCol,N),t.parapet){let K=m+t.parapet;r.quad(S,D,[v.x,K,v.z],[E.x,K,E.z],y,y,y,y,t.trimCol,N)}}let g=[0,1,0];if(t.gabled){let p=Math.sqrt(1+(t.roofH/c)**2);for(let E of[1,-1]){let v=f.filter(F=>E*F.v>=-1e-4);if(v.length<3)continue;let M=cs.triangulateShape(v.map(F=>new Ie(F.x,F.z)),[]);for(let F of M){let L=F.map(R=>v[R]),N=L.map(R=>[R.x,m+h(R.v),R.z]),B=L.map(R=>[l(R.x,R.z)/.9,Math.abs(R.v)*p/.9]);o.tri(N[0],N[1],N[2],B[0],B[1],B[2],t.roofCol,g)}}}else{let p=m+(t.parapet?.05:0),E=cs.triangulateShape(f.map(v=>new Ie(v.x,v.z)),[]);for(let v of E){let M=v.map(F=>[f[F].x,p,f[F].z]);o.tri(M[0],M[1],M[2],lf,lf,lf,t.roofCol,g)}}}function Sb(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#d8d4cf",e.fillRect(0,0,128,128);let t=9,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<260;r++){let o=e.createRadialGradient(0,0,0,0,0,1),a=n()<.6?0:255,l=.05+n()*.16;o.addColorStop(0,`rgba(${a},${a},${a},${l})`),o.addColorStop(1,`rgba(${a},${a},${a},0)`);let c=n()*128,h=n()*128,u=3+n()*18;e.save(),e.translate(c,h),e.scale(u,u*(.4+n()*1.2)),e.fillStyle=o,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=1;for(let r=0;r<14;r++){let o=n()*128,a=n()*128;e.beginPath(),e.moveTo(o,a);for(let l=0;l<5;l++)o+=(n()-.5)*22,a+=n()*14,e.lineTo(o,a);e.stroke()}let s=new Kt(i);return s.wrapS=s.wrapT=bn,s.colorSpace=wt,s.anisotropy=8,s}function Um(){return{win:new Ct({map:Mb(),vertexColors:!0,roughness:.9,metalness:0}),plain:new Ct({vertexColors:!0,roughness:.92,metalness:0,side:Zt}),roof:new Ct({map:bb(),vertexColors:!0,roughness:.82,metalness:0,side:Zt}),ruin:new Ct({map:Sb(),vertexColors:!0,roughness:1,metalness:0,side:Zt})}}var qi=new Ke("#141110"),Cm=new Ke("#2e2a27");function wb(i,e,t){let{p:n,o:s,box:r,area:o}=e,a=s.wallH,l=.3,c=a/s.floors,h=Ma(n,{gabled:!1},r),u=h.length;if(u<3)return;let f=s.wallCol.clone().multiplyScalar(.5).lerp(qi,.3),d=K=>f.clone().lerp(qi,Math.min(1,K/(a*.6)+.15)),m=qi.clone().multiplyScalar(.8),y=t()*9,g=t()*9,p=[0,1,0],E=[0,-1,0],v=(K,Q)=>{let le=.64+.22*Math.sin(K*.29+y)+.15*Math.sin(K*.93+g)+(t()-.5)*.25;return Q&&(le=Math.max(le,.82+t()*.18)),a*Math.min(1,Math.max(.1,le))},M=0;for(let K=0;K<u;K++){let Q=h[K],le=h[(K+1)%u],Te=le.x-Q.x,ue=le.z-Q.z,Re=Math.hypot(Te,ue);if(Re<.05)continue;let V=Te/Re,ne=ue/Re,xe=ne,Ae=-V,j=(Me,P,G)=>[Q.x+V*Me+xe*P,G,Q.z+ne*Me+Ae*P],_e=s.windows&&Re>=2.3?Math.max(1,Math.round(Re/3.3)):0,Pe=[],de=[0,Re];for(let Me=0;Me<_e;Me++){let P=(Me+.5)/_e*Re,G=.172*Re/_e;Pe.push([P-G,P+G]),de.push(P-G,P+G)}de.sort((Me,P)=>Me-P);let Ce=[];for(let Me=0;Me<de.length-1;Me++){let P=de[Me],G=de[Me+1],X=Math.max(1,Math.ceil((G-P)/1.3));for(let H=0;H<X;H++)Ce.push([P+(G-P)*H/X,P+(G-P)*(H+1)/X])}for(let[Me,P]of Ce){if(P-Me<.02)continue;let G=(Me+P)/2,H=[[0,v(M+G,G<1||Re-G<1)]];if(Pe.some(C=>G>C[0]&&G<C[1]))for(let C=0;C<s.floors;C++){let ye=C*c+.36*c,pe=C*c+.75*c,Z=[];for(let[q,te]of H){if(pe<=q||ye>=te){Z.push([q,te]);continue}ye>q&&Z.push([q,ye]),pe<te&&Z.push([pe,te])}H=Z}for(let[C,ye]of H){if(ye-C<.06)continue;let pe=d(C),Z=d(ye),q=(A,w)=>[A/3,w/3];i.quad(j(Me,0,C),j(P,0,C),j(P,0,ye),j(Me,0,ye),q(M+Me,C),q(M+P,C),q(M+P,ye),q(M+Me,ye),[pe,pe,Z,Z],[xe,0,Ae]),i.quad(j(Me,-l,C),j(P,-l,C),j(P,-l,ye),j(Me,-l,ye),q(M+Me,C),q(M+P,C),q(M+P,ye),q(M+Me,ye),m,[-xe,0,-Ae]);let te=q(M+Me,0),oe=q(M+P,.1);i.quad(j(Me,0,ye),j(P,0,ye),j(P,-l,ye),j(Me,-l,ye),te,oe,oe,te,qi,p),C>.01&&i.quad(j(Me,0,C),j(P,0,C),j(P,-l,C),j(Me,-l,C),te,oe,oe,te,qi,E),i.quad(j(Me,0,C),j(Me,-l,C),j(Me,-l,ye),j(Me,0,ye),te,oe,oe,te,[pe,pe,Z,Z],[-V,0,-ne]),i.quad(j(P,0,C),j(P,-l,C),j(P,-l,ye),j(P,0,ye),te,oe,oe,te,[pe,pe,Z,Z],[V,0,ne])}}M+=Re}let F=cs.triangulateShape(h.map(K=>new Ie(K.x,K.z)),[]);for(let K of F){let Q=K.map(le=>[h[le].x,.08,h[le].z]);i.tri(Q[0],Q[1],Q[2],[Q[0][0]/3,Q[0][2]/3],[Q[1][0]/3,Q[1][2]/3],[Q[2][0]/3,Q[2][2]/3],Cm,p)}let L=wn(n),N=Math.atan2(r.uz,r.ux),B=()=>{for(let K=0;K<12;K++){let Q=L.x0+t()*(L.x1-L.x0),le=L.z0+t()*(L.z1-L.z0);if(dn(n,Q,le))return[Q,le]}return[r.cx,r.cz]},R=s.roofCol.clone().multiplyScalar(.35).lerp(qi,.4),S=s.wallCol.clone().multiplyScalar(.3).lerp(qi,.4),D=[qi,Cm,R,S,qi],se=Math.min(70,Math.round(o/4));for(let K=0;K<se;K++){let[Q,le]=B(),Te=t()<.25;i.box(Q,le,-.1+t()*.25,(Te?1.6:.5)+t()*1.4,.4+t()*(Te?1.6:.8),.15+t()*(Te?.9:.45),N+t()*6.28,D[t()*D.length|0],(t()-.5)*.5)}let Y=Math.min(14,3+Math.round(o/20));for(let K=0;K<Y;K++){let[Q,le]=B(),Te=t()*6.28,ue=2.5+t()*Math.min(5,Math.max(r.hu,r.hv)),Re=t()<.55,V=Q+Math.cos(Te)*ue,ne=le+Math.sin(Te)*ue,xe=Re?Math.min(a*.8,.8+t()*a*.6):.2+t()*.3,Ae=dn(n,V,ne)?[V,xe,ne]:[Q+Math.cos(Te)*ue*.5,xe,le+Math.sin(Te)*ue*.5];i.beam([Q,.15+t()*.2,le],Ae,.2+t()*.12,qi)}}var Eb=[.012,.01,.009];function Mo(i,e){if(i.char=e,!!i.refs)for(let t of i.refs){let n=t.attr.array;t.orig||(t.orig=n.slice(t.s,t.e));for(let s=0;s<t.orig.length;s++)n[t.s+s]=t.orig[s]+(Eb[s%3]-t.orig[s])*e;t.attr.clearUpdateRanges(),t.attr.addUpdateRange(t.s,t.e-t.s),t.attr.needsUpdate=!0}}function uf(i,e){let t={win:new vo,plain:new vo,roof:new vo,ruin:new vo},n=[];for(let o of i){let{p:a,o:l,box:c,area:h}=o,u=Kn(o.seed),f=(m,y)=>{let g=new Ke(m),p=1+(u()-.5)*2*y;return g.r*=p,g.g*=p,g.b*=p,g};if(o.ruin){if(wb(t.ruin,o,Kn(o.seed*7+3)),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,y=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*y,p=c.cz+c.uz*m+c.vz*y;dn(a,g,p)&&t.ruin.box(g,p,0,.75,.6,l.wallH+l.roofH*(1-Math.abs(y)/c.hv)+.85,Math.atan2(c.uz,c.ux),f("#2a1c17",.1))}o.refs=null;continue}let d={win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length};if(Rm(t,a,l,c),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,y=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*y,p=c.cz+c.uz*m+c.vz*y;if(dn(a,g,p)){let E=l.wallH+l.roofH*(1-Math.abs(y)/c.hv);t.plain.box(g,p,E-.9,.75,.6,1.75,Math.atan2(c.uz,c.ux),f(u()<.5?"#8a4a38":"#cfcabd",.08))}}if(o.isChurch&&c.hu>8){let m=c.ux<0?1:-1,y=Math.min(c.hv*2*.95,8),g=c.hu-y/2,p=c.cx+c.ux*m*g,E=c.cz+c.uz*m*g,v=y/2,M=[];for(let[L,N]of[[-v,-v],[v,-v],[v,v],[-v,v]])M.push(p+c.ux*L+c.vx*N,E+c.uz*L+c.vz*N);let F=sf(M)<0?[M[6],M[7],M[4],M[5],M[2],M[3],M[0],M[1]]:M;Rm(t,F,{wallH:15,gabled:!0,roofH:4.2,windows:!1,wallCol:l.wallCol,roofCol:l.roofCol,parapet:0,floors:1},_s(F))}if(!l.gabled&&l.parapet&&h>350){let m=wn(a),y=Math.min(9,Math.floor(h/260)),g=Math.atan2(c.uz,c.ux);for(let p=0,E=0;p<y&&E<60;E++){let v=m.x0+u()*(m.x1-m.x0),M=m.z0+u()*(m.z1-m.z0);if(!dn(a,v,M))continue;let F=!0;for(let[L,N]of[[3,0],[-3,0],[0,3],[0,-3]])dn(a,v+L,M+N)||(F=!1);F&&(u()<.5?t.plain.box(v,M,l.wallH,1.6+u()*1.8,1.4+u()*1.2,.8+u()*.7,g,f("#b4b6b8",.08)):t.plain.box(v,M,l.wallH,2.2,2.2,.35,g,f("#9fc0cf",.05)),p++)}}n.push([o,d,{win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length}])}let s=new Wt,r={};for(let o of["win","plain","roof","ruin"])t[o].pos.length&&s.add(r[o]=t[o].mesh(e[o]));for(let[o,a,l]of n){o.refs=[];for(let c of["win","plain","roof"])l[c]>a[c]&&o.refs.push({attr:r[c].geometry.getAttribute("color"),s:a[c],e:l[c]});o.char&&Mo(o,o.char)}return s}function ys(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let m=Nm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Nm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let y=h.getComponent(f,m);a.setComponent(f+u,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function ff(i,e){if(e===nm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===va||e===sc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===va)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Tb=/^(tree_(oak|birch|small|forest)|bush)/,Ab={5126:["getFloat32",4,1],5125:["getUint32",4,1],5123:["getUint16",2,65535],5121:["getUint8",1,255]},Rb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function Cb(i,e){let t=i.length/3,n=new Float32Array(i.length),s=new U,r=new U,o=new U,a=new U,l=new Map,c=d=>Math.round(i[d*3]*500)+","+Math.round(i[d*3+1]*500)+","+Math.round(i[d*3+2]*500);for(let d=0;d<t;d+=3){s.fromArray(i,d*3),r.fromArray(i,d*3+3),o.fromArray(i,d*3+6),a.subVectors(r,s).cross(o.sub(s)),e||a.normalize();for(let m=0;m<3;m++){if(!e){a.toArray(n,(d+m)*3);continue}let y=c(d+m),g=l.get(y);g||l.set(y,g=new U),g.add(a)}}if(!e)return n;let h=1/0,u=-1/0;for(let d=1;d<i.length;d+=3)i[d]<h&&(h=i[d]),i[d]>u&&(u=i[d]);let f=h+(u-h)*.45;for(let d=0;d<t;d++)s.copy(l.get(c(d))).normalize(),r.set(i[d*3],i[d*3+1]-f,i[d*3+2]).normalize(),s.multiplyScalar(.5).addScaledVector(r,.5).normalize().toArray(n,d*3);return n}function zm(){let i=Uint8Array.from(atob(window.PROPS_GLB),a=>a.charCodeAt(0)),e=new DataView(i.buffer),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(20,20+t))),s=20+t+8,r=a=>{let l=n.accessors[a],c=n.bufferViews[l.bufferView],h=Rb[l.type],[u,f,d]=Ab[l.componentType],m=c.byteStride||h*f,y=s+(c.byteOffset||0)+(l.byteOffset||0),g=l.normalized?1/d:1,p=new Float32Array(l.count*h);for(let E=0;E<l.count;E++)for(let v=0;v<h;v++)p[E*h+v]=e[u](y+E*m+v*f,!0)*g;return{data:p,w:h}},o={};for(let a of n.meshes){let l=[],c=[];for(let u of a.primitives){let f=r(u.attributes.POSITION),d=u.attributes.COLOR_0!==void 0?r(u.attributes.COLOR_0):null,m=u.indices!==void 0?r(u.indices).data:null,y=m?m.length:f.data.length/3;for(let g=0;g<y;g++){let p=m?m[g]:g;l.push(f.data[p*3],f.data[p*3+1],f.data[p*3+2]),d?c.push(d.data[p*d.w],d.data[p*d.w+1],d.data[p*d.w+2]):c.push(1,1,1)}}let h=new Rt;h.setAttribute("position",new _t(l,3)),h.setAttribute("normal",new Gt(Cb(l,Tb.test(a.name)),3)),h.setAttribute("color",new _t(c,3)),o[a.name]=h}return o}var Ai=(i,e,t)=>{let n=Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)};function li(i,e,{jitter:t=0,shadeY:n=0,wobble:s=0}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position;if(s)for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h),d=o.getZ(h),m=1+(Ai(u,f,d)-.5)*s;o.setXYZ(h,u*m,f*(1+(Ai(d,u,f)-.5)*s),d*m)}r.computeVertexNormals();let a=new Ke(e),l=new Float32Array(o.count*3),c=r.attributes.normal;for(let h=0;h<o.count;h+=3){let f=(1+(c.getY(h)+c.getY(h+1)+c.getY(h+2))/3*n)*(1+(Ai(o.getX(h),o.getY(h),o.getZ(h))-.5)*t);for(let d=0;d<3;d++)l.set([a.r*f,a.g*f,a.b*f],(h+d)*3)}return r.setAttribute("color",new Gt(l,3)),r}function Gm(i,e){let t=new pa;return i.forEach(([n,s],r)=>r?t.lineTo(n,s):t.moveTo(n,s)),new Xl(t,{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function Ib(){return ys([li(Gm([[-2.12,.3],[2.12,.3],[2.18,.6],[2.04,.8],[.8,.9],[-1.6,.92],[-2.1,.86],[-2.18,.6]],1.8),"#ffffff",{shadeY:.12}),li(new tn(1.42,.06,1.3).translate(0,1.42,-.62),"#ffffff",{shadeY:.12})])}function Pb(){let i=[li(Gm([[.82,.89],[-1.6,.91],[-1.34,1.4],[.06,1.41]],1.6),"#1c2731",{shadeY:-.25}),li(new tn(1.84,.2,.16).translate(0,.42,2.17),"#2a2b2d"),li(new tn(1.84,.2,.16).translate(0,.42,-2.17),"#2a2b2d"),li(new tn(1.6,.18,3.9).translate(0,.22,0),"#1a1a1b")];for(let e of[-.6,.6])i.push(li(new tn(.42,.12,.06).translate(e,.66,2.16),"#f4f0dc")),i.push(li(new tn(.38,.12,.06).translate(e,.68,-2.17),"#b3201c"));for(let[e,t]of[[.8,1.35],[-.8,1.35],[.8,-1.38],[-.8,-1.38]])i.push(li(new wi(.34,.34,.24,10).rotateZ(Math.PI/2).translate(e,.34,t),"#161616")),i.push(li(new wi(.17,.17,.25,8).rotateZ(Math.PI/2).translate(e*1.005,.34,t),"#8c9094"));return ys(i)}var df={value:0};function Lb(i){return i.onBeforeCompile=e=>{e.uniforms.windTime=df,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float windTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float swayH = max( 0.0, transformed.y - 1.6 );
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.071 + ip.z * 0.053;
  float gust = 0.6 + 0.4 * sin( windTime * 0.23 + ip.x * 0.004 );
  transformed.x += ( sin( windTime * 1.35 + ph ) * 0.03 + sin( windTime * 3.1 + ph * 2.7 ) * 0.008 ) * swayH * gust;
  transformed.z += cos( windTime * 1.1 + ph * 1.3 ) * 0.02 * swayH * gust;
#endif`)},i.customProgramCacheKey=()=>"sway",i}function Wm(){return{P:zm(),car:Ib(),carTrim:Pb(),hedgeBox:li(new tn(1,1,1),"#3f6630",{jitter:.1,shadeY:.15}),fenceBox:li(new tn(2,1.72,.07).translate(0,.86,0),"#d9d4ca",{shadeY:.1}),green:Lb(new Ct({vertexColors:!0,roughness:.92,metalness:0})),prop:new Ct({vertexColors:!0,roughness:.72,metalness:.12}),glass:new Ct({vertexColors:!0,roughness:.08,metalness:.2,transparent:!0,opacity:.42,side:Zt,depthWrite:!1}),paintwork:new Ct({vertexColors:!0,roughness:.4,metalness:.3,flatShading:!0}),trim:new Ct({vertexColors:!0,roughness:.35,metalness:.2,flatShading:!0})}}var Om=["#e8e8e6","#c9ccd0","#2a2c30","#8d9196","#1f3554","#7e1f1f","#5d6268","#f2f2f0","#3b4a3f","#b8b19f","#274a6b"],Fm=["#2e2d2b","#ece9e1","#8f7350","#6d775b","#5d4130","#a04c38","#2e2d2b","#8f7350"],uc=["#9a3a2c","#24507f","#2f6b4c","#c9c5ba","#d0812a","#4a4d52","#7d2f3a","#9a3a2c","#24507f"],Db=new Set(["residential","unclassified","tertiary","living_street"]),Ub=new Set(["residential","unclassified","tertiary","secondary","primary","living_street","tertiary_link","secondary_link","primary_link"]),Nb=new Set(["tertiary","secondary","primary"]),zb=new Set(["footway","path","cycleway","pedestrian"]),Ob=new Set(["park","playground","village_green","recreation_ground","cemetery","common","dog_park","garden"]),Fb=new Set(["industrial","commercial","retail","railway","storage","workyard","brownfield","construction","farmyard"]),Bb=new Set(["construction","storage","workyard","playground"]),Ti=new Jt,Bm=new Jt,mr=new U(0,1,0),gr=new U,km=new U,ba=new U,Hm=new ht,Vm=new Ke,xr=new U(1,1,1);function rn(i,e,t,n,s,r,o=!0){if(!t.length)return;let a=new ds(e,n,t.length);for(let l=0;l<t.length;l++)s(t[l],Hm),a.setMatrixAt(l,Hm),r&&(r(t[l],Vm),a.setColorAt(l,Vm));a.castShadow=o,a.receiveShadow=!0,a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),i.add(a)}function fc(i,e,t,n){let s=e,r=0;for(let o=0;o+3<i.length;o+=2){let a=i[o],l=i[o+1],c=i[o+2]-a,h=i[o+3]-l,u=Math.hypot(c,h);if(!(u<.01)){for(;s<u;s+=t)n(a+c*s/u,l+h*s/u,c/u,h/u,r++);s-=u}}}function Xm(i,e,t,n){let[s,r,o,a]=i,l=[],c=[],h=[],u=[],f=[],d=[],m=[],y=[],g=[],p=[],E=[],v=[],M=[],F=[],L=[],N=[],B=[],R=[],S=(V,ne)=>V>=s&&V<o&&ne>=r&&ne<a,D=(V,ne,xe)=>t.building(V,ne)||t.building(V+xe,ne)||t.building(V-xe,ne)||t.building(V,ne+xe)||t.building(V,ne-xe),se=(V,ne,xe)=>t.road(V,ne)||t.road(V+xe,ne)||t.road(V-xe,ne)||t.road(V,ne+xe)||t.road(V,ne-xe),Y=(V,ne,xe,Ae)=>V.push({x:ne,z:xe,s:Ae,rot:n()*Math.PI*2,tint:n(),sq:.85+n()*.35});for(let V=0;V<e.trees.length;V+=2)Y(Ai(e.trees[V],2,e.trees[V+1])<.22?c:l,e.trees[V],e.trees[V+1],1.1+n()*.5);for(let V of e.lines){if(V.k!=="tree_row")continue;let ne=Ai(V.p[0],4,V.p[1])<.3?c:l;fc(V.p,0,8,(xe,Ae)=>{S(xe,Ae)&&Y(ne,xe,Ae,1.1+n()*.4)})}for(let V of e.areas){let ne=of.has(V.k),xe=V.k==="scrub";if(!ne&&!xe)continue;let Ae=wn(V.p),j=Math.max(Ae.x0,s),_e=Math.min(Ae.x1,o),Pe=Math.max(Ae.z0,r),de=Math.min(Ae.z1,a);if(_e<=j||de<=Pe)continue;let Ce=(_e-j)*(de-Pe)/(ne?62:30);for(let Me=0;Me<Ce;Me++){let P=j+n()*(_e-j),G=Pe+n()*(de-Pe);if(!(!dn(V.p,P,G)||D(P,G,2)||se(P,G,1)))if(ne){let X=n();X<.18?Y(f,P,G,1.2+n()*.9):X<.26?Y(c,P,G,1.1+n()*.6):Y(u,P,G,1.15+n()*1),n()<.22&&Y(d,P+n()*3,G+n()*3,.9+n()*.9)}else n()<.25?Y(h,P,G,.6+n()*.5):Y(d,P,G,.8+n()*1.1)}}let K=new Set,Q=(o-s)*(a-r)/62;for(let V=0;V<Q;V++){let ne=s+n()*(o-s),xe=r+n()*(a-r);if(!t.nearHouse(ne,xe)||t.open(ne,xe)||D(ne,xe,2.5)||se(ne,xe,1.5))continue;let Ae=Math.floor(ne/3.5)+","+Math.floor(xe/3.5);if(K.has(Ae))continue;K.add(Ae);let j=n();j<.42?Y(d,ne,xe,.7+n()*.9):j<.8?Y(h,ne,xe,.55+n()*.65):j<.86?Y(l,ne,xe,.75+n()*.55):j<.92?Y(c,ne,xe,.7+n()*.5):Y(f,ne,xe,.6+n()*.6)}for(let V of e.lines)if(V.k==="hedge")for(let ne=0;ne+3<V.p.length;ne+=2){let xe=V.p[ne],Ae=V.p[ne+1],j=V.p[ne+2],_e=V.p[ne+3],Pe=Math.hypot(j-xe,_e-Ae),de=Math.max(1,Math.ceil(Pe/5)),Ce=n();for(let Me=0;Me<de;Me++){let P=(Me+.5)/de,G=xe+(j-xe)*P,X=Ae+(_e-Ae)*P;S(G,X)&&m.push({x:G,z:X,len:Pe/de-.8+.05,ang:Math.atan2(-(_e-Ae),j-xe),tint:Ce+(Ai(G,5,X)-.5)*.12,h:1.5+Ai(G,6,X)*.25,w:1.3})}}for(let V of e.roads){if(!Db.has(V.k)||V.tn||V.br)continue;let ne=Xi(V)/2+(pn[V.k].side||0)+2;for(let xe of[-1,1]){let Ae=0,j=1.1+n()*.7,_e=0,Pe=null;for(let de=0;de+3<V.p.length;de+=2){let Ce=V.p[de],Me=V.p[de+1],P=V.p[de+2]-Ce,G=V.p[de+3]-Me,X=Math.hypot(P,G);if(X<1)continue;let H=-G/X*xe,C=P/X*xe,ye=Math.max(1,Math.round(X/4));for(let pe=0;pe<ye;pe++){let Z=(pe+.5)/ye,q=Ce+P*Z+H*ne,te=Me+G*Z+C*ne;if(_e<=0&&(_e=3+(n()*6|0),Ae=n()<.75?1:2,j=1+n()*.9,n()<.22&&(Ae+=6),Pe=n()<.26?Fm[n()*Fm.length|0]:null),_e--,!S(q,te)||t.open(q,te)||t.road(q,te)||D(q,te,1)||t.road(q+H*3,te+C*3))continue;let oe=!1;for(let A of[5,10,15,20,26])if(t.building(q+H*A,te+C*A)){oe=!0;break}if(oe){if(Ae>0&&_e<Ae){Ae<=2&&_e===0&&n()<.6&&R.push({x:q+H*1.1+P/X*1.5,z:te+C*1.1+G/X*1.5,ang:Math.atan2(-H,-C)+(n()-.5)*.6});continue}Pe?E.push({x:q,z:te,len:X/ye,ang:Math.atan2(-G,P),h:.82+j*.14,c:Pe}):m.push({x:q,z:te,len:X/ye-.8,ang:Math.atan2(-G,P),tint:n(),h:j,w:.9+n()*.3})}}}}}let le=(V,ne,xe)=>y.push({x:V,z:ne,ang:xe+(n()<.5?Math.PI:0)+(n()-.5)*.06,c:Om[n()*Om.length|0]});for(let V of e.areas){if(V.k!=="parking")continue;let ne=_s(V.p);if(!(ne.hu>400))for(let xe=-ne.hv+3;xe<ne.hv-2;xe+=11.5)for(let Ae=-ne.hu+1.6;Ae<ne.hu-1;Ae+=2.6){let j=ne.cx+ne.ux*Ae+ne.vx*xe,_e=ne.cz+ne.uz*Ae+ne.vz*xe;S(j,_e)&&(Ai(Math.round(j*2),3,Math.round(_e*2))>.5||!dn(V.p,j,_e)||t.road(j,_e)||t.building(j,_e)||le(j,_e,Math.atan2(ne.vx,ne.vz)))}}for(let V of e.roads){if(V.k!=="residential"||V.tn||V.br)continue;let ne=Xi(V)/2-1.05,xe=6+n()*30;for(let Ae=0;Ae+3<V.p.length;Ae+=2){let j=V.p[Ae],_e=V.p[Ae+1],Pe=V.p[Ae+2]-j,de=V.p[Ae+3]-_e,Ce=Math.hypot(Pe,de);if(!(Ce<.01)){for(;xe<Ce;){let Me=n()<.5?1:-1,P=j+Pe*xe/Ce+-de/Ce*ne*Me,G=_e+de*xe/Ce+Pe/Ce*ne*Me;S(P,G)&&!t.building(P,G)&&le(P,G,Math.atan2(Pe,de)),xe+=14+n()*46}xe-=Ce}}}let Te=[];e.roads.forEach((V,ne)=>{let xe=pn[V.k];if(xe&&xe.rank>=2&&!V.tn)for(let Ae=0;Ae<V.p.length;Ae+=2)Te.push(V.p[Ae],V.p[Ae+1],ne)});let ue=(V,ne,xe,Ae)=>{for(let j=0;j<Te.length;j+=3)if(Te[j+2]!==xe&&Math.abs(Te[j]-V)<Ae&&Math.abs(Te[j+1]-ne)<Ae)return!0;return!1};e.roads.forEach((V,ne)=>{if(!Ub.has(V.k)||V.tn||V.br)return;let xe=Ai(V.p[0],7,V.p[1]),Ae=Xi(V)/2,j=pn[V.k].rank>=5,_e=xe<.5?1:-1;fc(V.p,6+xe*24,j?30:38,(de,Ce,Me,P,G)=>{let X=j?G%2?1:-1:_e,H=-P*X,C=Me*X,ye=de+H*(Ae+.55),pe=Ce+C*(Ae+.55);!S(ye,pe)||t.building(ye,pe)||ue(de,Ce,ne,Ae+6)||g.push({x:ye,z:pe,ang:Math.atan2(-H,-C)})});let Pe=V.p.length;for(let[de,Ce]of[[Pe-2,Pe-4],[0,2]]){if(Pe<4)continue;let Me=V.p[de]-V.p[Ce],P=V.p[de+1]-V.p[Ce+1],G=Math.hypot(Me,P),X=Ai(V.p[de],9,V.p[de+1]+Ce);if(G<9||X>.5)continue;Me/=G,P/=G;let H=V.p[de]-Me*7.5-P*(Ae+.9),C=V.p[de+1]-P*7.5+Me*(Ae+.9);!S(H,C)||t.building(H,C)||L.push({x:H,z:C,ang:Math.atan2(-Me,-P),k:X<.2?"sign_tri":X<.33?"sign_round":"sign_rect"})}Nb.has(V.k)&&fc(V.p,40+xe*280,380,(de,Ce,Me,P,G)=>{let X=(G+(xe<.5?0:1))%2?1:-1,H=-P*X,C=Me*X,ye=Ae+(pn[V.k].side||0)+1.5,pe=de+H*ye,Z=Ce+C*ye;!S(pe,Z)||D(pe,Z,2.4)||ue(de,Ce,ne,Ae+12)||p.push({x:pe,z:Z,ang:Math.atan2(-H,-C)})})});let Re=e.areas.filter(V=>Ob.has(V.k));if(Re.length)for(let V of e.roads){if(!zb.has(V.k)||V.tn||V.br)continue;let ne=Ai(V.p[0],11,V.p[1]),xe=Xi(V)/2,Ae=ne<.5?1:-1;fc(V.p,8+ne*45,64,(j,_e,Pe,de)=>{let Ce=-de*Ae,Me=Pe*Ae,P=j+Ce*(xe+1),G=_e+Me*(xe+1);!S(P,G)||t.building(P,G)||!Re.some(X=>P>X.bb.x0&&P<X.bb.x1&&G>X.bb.z0&&G<X.bb.z1&&dn(X.p,P,G))||(N.push({x:P,z:G,ang:Math.atan2(-Ce,-Me)}),B.push({x:P+Pe*1.6,z:G+de*1.6,ang:0}))})}for(let V of e.areas){if(!Fb.has(V.k))continue;let ne=Math.max(V.bb.x0,s),xe=Math.min(V.bb.x1,o),Ae=Math.max(V.bb.z0,r),j=Math.min(V.bb.z1,a);if(xe<=ne||j<=Ae)continue;let _e=V.obb||(V.obb=_s(V.p)),Pe=Math.atan2(_e.ux,_e.uz),de=V.k==="construction"||V.k==="brownfield",Ce=Math.min(18,(xe-ne)*(j-Ae)/650);for(let Me=0;Me<Ce;Me++){let P=ne+n()*(xe-ne),G=Ae+n()*(j-Ae),X=Pe+(n()<.5?Math.PI/2:0)+(n()-.5)*.08;if(!dn(V.p,P,G)||D(P,G,4.5)||se(P,G,3.5))continue;if(de&&n()<.6){F.push({x:P,z:G,ang:X});continue}let H=uc[n()*uc.length|0];M.push({x:P,z:G,y:0,ang:X,c:H}),n()<.3&&M.push({x:P,z:G,y:2.59,ang:X+(n()-.5)*.05,c:uc[n()*uc.length|0],top:!0})}}for(let V of e.areas){if(!Bb.has(V.k)||V.size>9e4)continue;let ne=V.k==="playground",xe=ne?2:2.5,Ae=V.p.length;for(let j=0;j<Ae;j+=2){let _e=(j+2)%Ae,Pe=V.p[j],de=V.p[j+1],Ce=V.p[_e]-Pe,Me=V.p[_e+1]-de,P=Math.hypot(Ce,Me),G=Math.round(P/xe);for(let X=0;X<G;X++){let H=(X+.5)/G,C=Pe+Ce*H,ye=de+Me*H;!S(C,ye)||t.road(C,ye)||t.building(C,ye)||(ne?E.push({x:C,z:ye,len:P/G,ang:Math.atan2(-Me,Ce),h:.55,c:"#a04c38",low:!0}):v.push({x:C,z:ye,len:P/G,ang:Math.atan2(-Me,Ce)}))}}}return{oak:l,birch:c,small:h,forest:u,conifer:f,bushes:d,hedges:m,cars:y,lamps:g,shelters:p,fences:E,rails:v,containers:M,skips:F,signs:L,benches:N,bins:B,wheelies:R}}function qm(i){let e=[],t=(s,r,o)=>{let a=Math.cos(s.ang)*r,l=-Math.sin(s.ang)*r;e.push(s.x-a,s.z-l,s.x+a,s.z+l,o)};for(let s of i.hedges)t(s,(s.len+.8)/2,1);for(let s of i.fences)s.low||t(s,s.len/2,1);for(let s of i.shelters)t(s,2.1,1);let n=(s,r,o)=>{let a=Math.sin(s.ang)*r,l=Math.cos(s.ang)*r,c=Math.cos(s.ang)*o,h=-Math.sin(s.ang)*o;e.push(s.x-a,s.z-l,s.x+a,s.z+l,2,s.x-c,s.z-h,s.x+c,s.z+h,2)};for(let s of i.cars)n(s,2.15,.9);for(let s of i.containers)s.top||n(s,1.22,3.03);for(let s of i.skips)n(s,.9,1.75);return new Float32Array(e)}function Ym(i,e,t){let n=0,s=1,r=0;for(let o of i){let a=e-o[0],l=t-o[1],c=Math.hypot(a,l),h=1-c/o[2];h>n&&(n=h,c>.01&&(s=a/c,r=l/c))}return n>0?{k:n,dx:s,dz:r}:null}var bo=.35,Km=(i,e)=>{let t=i.length?Ym(i,e.x,e.z):null;return!!t&&t.k>bo};function pf(i,e,t=[]){let n=e.P,s=new Wt,r=new Wt,o=new Wt;s.add(r,o),s.userData.near=r,s.userData.far=o,o.visible=!1;let a=t.length>0,l=v=>{for(let M of v)M.hu=a?Ym(t,M.x,M.z):null;return v},c=[],h=(v,M)=>M.compose(gr.set(v.x,0,v.z),Ti.setFromAxisAngle(mr,v.rot),ba.set(v.s,v.s*v.sq,v.s)),u=(v,M)=>{if(M.setRGB(.72+v.tint*.5,.82+v.tint*7%1*.26,.6+v.tint*13%1*.45),v.hu){let F=Math.min(1,v.hu.k*2.2);M.r*=1-.45*F,M.g*=1-.68*F,M.b*=1-.7*F}},f=(v,M,F=.42)=>{let L=l(M);if(a){L=[];for(let N of M)N.hu&&N.hu.k>F?v!=="bush"&&c.push(N):L.push(N)}rn(r,n[v],L,e.green,h,u),rn(o,n[v+"_lo"],L,e.green,h,u)};f("tree_oak",i.oak),f("tree_birch",i.birch),f("tree_small",i.small),f("tree_forest",i.forest),f("tree_conifer",i.conifer),f("bush",i.bushes,.3),rn(s,n.tree_bare,c,e.prop,(v,M)=>M.compose(gr.set(v.x,0,v.z),Ti.setFromAxisAngle(mr,v.rot),ba.set(v.s,v.s*v.sq*(1-.3*v.hu.k),v.s)),(v,M)=>M.setRGB(1,1,1));let d=(v,M)=>{let F=v.h*(v.hu?1-.55*Math.min(1,v.hu.k*1.5):1);return M.compose(gr.set(v.x,F/2,v.z),Ti.setFromAxisAngle(mr,v.ang),ba.set(v.len+.8,F,v.w))};rn(r,n.hedge,l(i.hedges),e.green,d,u),rn(o,e.hedgeBox,i.hedges,e.green,d,u);let m=(v,M)=>{Ti.setFromAxisAngle(mr,v.ang);let F=v.hu&&v.hu.k>bo;return F&&Ti.multiply(Bm.setFromAxisAngle(km.set(0,0,1),(Math.abs(v.x)*7.1%1-.5)*.14)),M.compose(gr.set(v.x,F?-.13:0,v.z),Ti,xr)};rn(s,e.car,l(i.cars),e.paintwork,m,(v,M)=>{v.hu&&v.hu.k>bo?M.set(Math.abs(v.x)*3.3%1<.5?"#2b2624":"#3d2a20"):M.set(v.c)}),rn(s,e.carTrim,i.cars,e.trim,m,(v,M)=>{v.hu&&v.hu.k>bo?M.setRGB(.22,.2,.19):M.setRGB(1,1,1)});let y=(v,M,F=xr,L=.2)=>{let N=0;return Ti.setFromAxisAngle(mr,v.ang),v.hu&&v.hu.k>L&&(Ti.premultiply(Bm.setFromAxisAngle(km.set(v.hu.dz,0,-v.hu.dx),1.43+Math.abs(v.x)*5.7%1*.1)),N=.07),M.compose(gr.set(v.x,N,v.z),Ti,F)},g=(v,M)=>{let F=v.hu?1-.6*Math.min(1,v.hu.k*1.6):1;M.setRGB(F,F,F)},p=(v,M)=>{M.set(v.c),v.hu&&M.multiplyScalar(1-.55*Math.min(1,v.hu.k*1.5))};rn(r,n.lamp,l(i.lamps),e.prop,(v,M)=>y(v,M),g),l(i.signs);for(let v of["sign_round","sign_tri","sign_rect"])rn(r,n[v],i.signs.filter(M=>M.k===v),e.prop,(M,F)=>y(M,F),g);rn(r,n.bench,l(i.benches),e.prop,(v,M)=>y(v,M,xr,.5),g),rn(r,n.bin,l(i.bins),e.prop,(v,M)=>y(v,M),g),rn(r,n.wheelie,l(i.wheelies),e.prop,(v,M)=>y(v,M,xr,.12),g);let E=(v,M)=>y(v,M,ba.set(v.len/2,v.h,1),.25);return rn(r,n.fence_wood,l(i.fences),e.prop,E,p),rn(o,e.fenceBox,i.fences,e.prop,E,p),rn(r,n.fence_steel,l(i.rails),e.prop,(v,M)=>y(v,M,ba.set(v.len/2.5,1,1),.25),g),rn(s,n.shelter,l(i.shelters),e.prop,(v,M)=>y(v,M,xr,.75),g),rn(s,n.shelter_glass,i.shelters.filter(v=>!v.hu),e.glass,(v,M)=>y(v,M),null,!1),rn(s,n.container,l(i.containers),e.prop,(v,M)=>M.compose(gr.set(v.x,v.y,v.z),Ti.setFromAxisAngle(mr,v.ang),xr),p),rn(s,n.skip,l(i.skips),e.prop,(v,M)=>M.compose(gr.set(v.x,0,v.z),Ti.setFromAxisAngle(mr,v.ang),xr),g),s}var dc=34,Sa=30,mf=26e6,wa=170;function $m(i,e,t){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");if(t){s.fillStyle="#808080",s.fillRect(0,0,e,e);for(let o=0;o<t;o++){let a=i()*e,l=i()*e,c=e*(.04+i()*i()*.2),h=i()<.5;for(let u of[-e,0,e])for(let f of[-e,0,e]){let d=s.createRadialGradient(a+u,l+f,0,a+u,l+f,c);d.addColorStop(0,h?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),d.addColorStop(1,h?"rgba(255,255,255,0)":"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(a+u-c,l+f-c,c*2,c*2)}}}else{let o=s.createImageData(e,e);for(let a=0;a<o.data.length;a+=4){let l=128+(i()-.5)*150*(i()<.08?1.6:1);o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0)}let r=new Kt(n);return r.wrapS=r.wrapT=bn,r.anisotropy=8,r}function kb(i,e=512){let t=c=>{let h=document.createElement("canvas");h.width=h.height=e;let u=h.getContext("2d");return u.fillStyle="#808080",u.fillRect(0,0,e,e),c(u),u.getImageData(0,0,e,e).data},n=(c,h)=>{for(let u of[-e,0,e])for(let f of[-e,0,e])c.save(),c.translate(u,f),h(),c.restore()},s=t(c=>{c.lineCap="round";for(let h=0;h<9e3;h++){let u=i()*e,f=i()*e,d=-Math.PI/2+(i()-.5)*1.6,m=3+i()*7,y=i()<.5?0:255;c.strokeStyle=`rgba(${y},${y},${y},${.18+i()*.22})`,c.lineWidth=1+i()*1.2,n(c,()=>{c.beginPath(),c.moveTo(u,f),c.lineTo(u+Math.cos(d)*m,f+Math.sin(d)*m),c.stroke()})}}),r=t(c=>{for(let h=0;h<70;h++){let u=i()*e,f=i()*e,d=e*(.02+i()*.09),m=i()<.5?0:255;n(c,()=>{let y=c.createRadialGradient(u,f,0,u,f,d);y.addColorStop(0,`rgba(${m},${m},${m},0.35)`),y.addColorStop(1,`rgba(${m},${m},${m},0)`),c.fillStyle=y,c.fillRect(u-d,f-d,d*2,d*2)})}}),o=new ImageData(e,e);for(let c=0;c<o.data.length;c+=4){let h=i(),u=128+(i()-.5)*70+(h<.04?70:h>.97?-60:0);o.data[c]=s[c],o.data[c+1]=u,o.data[c+2]=r[c],o.data[c+3]=255}let a=document.createElement("canvas");a.width=a.height=e,a.getContext("2d").putImageData(o,0,0);let l=new Kt(a);return l.wrapS=l.wrapT=bn,l.anisotropy=8,l}function Zm(i,e,t,n,s){let r=t.T,o=n.capabilities.getMaxAnisotropy(),a=Im(e.buildings,s),l=e.areas.map(P=>{let G=wn(P.p);return{p:P.p,k:P.k,bb:G,size:(G.x1-G.x0)*(G.z1-G.z0)}}).sort((P,G)=>G.size-P.size),c=$m(s,256,0),h=$m(s,256,260),u=kb(s);function f(P,G,X,H,C){let ye=new Ct({map:P,roughness:.96,metalness:0}),pe=new Tt(G,X,H,C);return ye.onBeforeCompile=Z=>{Z.uniforms.detailMap={value:c},Z.uniforms.mottleMap={value:h},Z.uniforms.surfaceMap={value:u},Z.uniforms.groundRect={value:pe},Z.fragmentShader=Z.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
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
  diffuseColor.rgb *= ( 0.8 + 0.4 * texture2D( detailMap, gw * 0.14 ).r ) * ( 0.84 + 0.32 * texture2D( mottleMap, gw * 0.0057 ).r );`)},ye.customProgramCacheKey=()=>"ground",ye}let d=new Array(t.nx*t.nz).fill(null),m=[];for(let P=0;P<t.nz;P++)for(let G=0;G<t.nx;G++){if(!t.active(G,P))continue;let X=t.x0+G*r,H=t.z0+P*r,C={i:P*t.nx+G,x0:X,z0:H,x1:X+r,z1:H+r,cx:X+r/2,cz:H+r/2,F:{sea:[],islands:[],areas:[],lines:[],roads:[],buildings:[],trees:[]},own:[],ground:null,res:0,content:null,used:0,d:0};d[C.i]=C,m.push(C)}let y=(P,G,X)=>{let H=Math.max(0,Math.floor((P.x0-dc-t.x0)/r)),C=Math.min(t.nx-1,Math.floor((P.x1+dc-t.x0)/r)),ye=Math.max(0,Math.floor((P.z0-dc-t.z0)/r)),pe=Math.min(t.nz-1,Math.floor((P.z1+dc-t.z0)/r));for(let Z=ye;Z<=pe;Z++)for(let q=H;q<=C;q++){let te=d[Z*t.nx+q];te&&te.F[G].push(X)}};for(let P of e.sea)y(wn(P),"sea",P);for(let P of e.islands)y(wn(P),"islands",P);for(let P of l)y(P.bb,"areas",P);for(let P of e.lines)y(wn(P.p),"lines",P);for(let P of e.roads)y(wn(P.p),"roads",P);for(let P of a){y(wn(P.p),"buildings",P);let G=d[Math.floor((P.box.cz-t.z0)/r)*t.nx+Math.floor((P.box.cx-t.x0)/r)];G&&(G.own.push(P),P.tile=G)}for(let P=0;P<e.trees.length;P+=2){let G=d[Math.floor((e.trees[P+1]-t.z0)/r)*t.nx+Math.floor((e.trees[P]-t.x0)/r)];G&&G.F.trees.push(e.trees[P],e.trees[P+1])}let g=Math.min(4096,n.capabilities.maxTextureSize),p=Math.max(t.w,t.h)/g;{let P=document.createElement("canvas");P.width=Math.ceil(t.w/p),P.height=Math.ceil(t.h/p);let G=P.getContext("2d");G.setTransform(1/p,0,0,1/p,-t.x0/p,-t.z0/p),af(G,{sea:e.sea,islands:e.islands,areas:l,lines:e.lines,roads:e.roads,buildings:a},{mpp:p,roofs:!0,rect:[t.x0,t.z0,t.x1,t.z1],M:t});let X=new Kt(P);X.colorSpace=wt,X.anisotropy=o;let H=new ct(new Fn(t.w,t.h).rotateX(-Math.PI/2),f(X,t.x0,t.z0,t.w,t.h));H.position.set(t.cx,-.45,t.cz),H.receiveShadow=!0,i.add(H)}let E=new Wt,v=new Wt;i.add(E,v);let M=new Fn(r,r).rotateX(-Math.PI/2),F=Um(),L=Wm(),N=r+Sa*2,B=document.createElement("canvas"),R=document.createElement("canvas");B.width=B.height=R.width=R.height=N;let S=B.getContext("2d",{willReadFrequently:!0}),D=R.getContext("2d",{willReadFrequently:!0}),se=0,Y=0,K=!0;function Q(P){P.ground&&(E.remove(P.ground),P.ground.material.map.dispose(),P.ground.material.dispose(),se-=P.res*P.res,P.ground=null,P.res=0)}function le(P,G){let X=document.createElement("canvas");X.width=X.height=G;let H=X.getContext("2d"),C=G/r;H.setTransform(C,0,0,C,-P.x0*C,-P.z0*C),af(H,P.F,{mpp:r/G,roofs:G<=256,rect:[P.x0,P.z0,P.x1,P.z1],M:t});let ye=new Kt(X);ye.colorSpace=wt,ye.anisotropy=o,ye.onUpdate=()=>{X.width=X.height=1},Q(P),P.ground=new ct(M,f(ye,P.x0,P.z0,r,r)),P.ground.position.set(P.cx,0,P.cz),P.ground.receiveShadow=!0,E.add(P.ground),P.res=G,se+=G*G}function Te(P){P.content&&(v.remove(P.content),P.content.traverse(G=>{G.isInstancedMesh?G.dispose():G.isMesh&&G.geometry.dispose()}),P.content=null,P.plan=null,Y--)}function ue(P){let G=[P.x0-Sa,P.z0-Sa,P.x1+Sa,P.z1+Sa],X=wm(S,D,P.F,G),H=Xm([P.x0,P.z0,P.x1,P.z1],P.F,X,Kn(7919*(P.i+1)));return P.cover||(P.cover=qm(H)),H}function Re(P,G,X,H){let C=X-P,ye=H-G,pe=Math.hypot(C,ye);if(pe<1)return 0;let Z=P+C/pe*.3,q=G+ye/pe*.3,te=Math.min(3.6,pe-1),oe=P+C/pe*te,A=G+ye/pe*te,w=oe-Z,W=A-q,ae=0,J=Math.floor((Math.min(Z,oe)-4-t.x0)/r),ee=Math.floor((Math.max(Z,oe)+4-t.x0)/r),we=Math.floor((Math.min(q,A)-4-t.z0)/r),be=Math.floor((Math.max(q,A)+4-t.z0)/r);for(let Ue=we;Ue<=be;Ue++)for(let ke=J;ke<=ee;ke++){if(ke<0||Ue<0||ke>=t.nx||Ue>=t.nz)continue;let Se=d[Ue*t.nx+ke];if(!Se)continue;Se.cover||ue(Se);let Fe=Se.cover;for(let qe=0;qe<Fe.length;qe+=5){if(Fe[qe+4]<=ae)continue;let He=Fe[qe]-Z,Ne=Fe[qe+1]-q,ot=Fe[qe+2]-Fe[qe],Qe=Fe[qe+3]-Fe[qe+1],$e=w*Qe-W*ot;if(Math.abs($e)<1e-9)continue;let $=(He*Qe-Ne*ot)/$e,ze=(He*W-Ne*w)/$e;$>=0&&$<=1&&ze>=0&&ze<=1&&(ae=Fe[qe+4])}}return ae}function V(P){let G=new Wt;G.userData.bld=uf(P.own,F),G.add(G.userData.bld),P.plan=ue(P);let X=pf(P.plan,L,xe(P));X.visible=K,G.add(X),G.userData.scenery=X,P.content=G,P.dirty=!1,v.add(G),Y++}let ne=[],xe=P=>ne.filter(G=>G[0]+G[2]>P.x0&&G[0]-G[2]<P.x1&&G[1]+G[2]>P.z0&&G[1]-G[2]<P.z1),Ae=(P,G,X)=>{let H=[];for(let C=Math.floor((G-X-t.z0)/r);C<=Math.floor((G+X-t.z0)/r);C++)for(let ye=Math.floor((P-X-t.x0)/r);ye<=Math.floor((P+X-t.x0)/r);ye++){let pe=ye>=0&&C>=0&&ye<t.nx&&C<t.nz?d[C*t.nx+ye]:null;pe&&H.push(pe)}return H};function j(P,G,X){let H=Ae(P,G,X),C=[];for(let ye of H)if(ye.plan)for(let pe of ye.plan.cars)Math.hypot(pe.x-P,pe.z-G)<X*(1-bo)&&!Km(ne,pe)&&C.push(pe);ne.push([Math.round(P*10)/10,Math.round(G*10)/10,X]),ne.length>600&&ne.shift();for(let ye of H)ye.dirty=!0;return C}function _e(P){if(P.dirty=!1,!P.content)return;let G=P.content.userData.scenery;P.content.remove(G),G.traverse(H=>{H.isInstancedMesh&&H.dispose()});let X=pf(P.plan,L,xe(P));X.visible=K,P.content.add(X),P.content.userData.scenery=X}function Pe(P){let G=P.tile;if(!G||!G.content)return;let X=G.content.userData.bld;G.content.remove(X),X.traverse(H=>{H.isMesh&&H.geometry.dispose()}),G.content.userData.bld=uf(G.own,F),G.content.add(G.content.userData.bld)}let de=0,Ce=[];function Me(P,G=6){de++;let X=P.dist,H=X<430?1024:X<950?512:X<2300?256:0,C=X<2600,ye=X<1300;if(E.visible=H>0,v.visible=C,ye!==K){K=ye;for(let te of m)te.content&&(te.content.userData.scenery.visible=K)}if(Ce.length=0,C){let te=Math.max(0,Math.floor((P.x0-r/2-t.x0)/r)),oe=Math.min(t.nx-1,Math.floor((P.x1+r/2-t.x0)/r)),A=Math.max(0,Math.floor((P.z0-r/2-t.z0)/r)),w=Math.min(t.nz-1,Math.floor((P.z1+r/2-t.z0)/r));for(let W=A;W<=w;W++)for(let ae=te;ae<=oe;ae++){let J=d[W*t.nx+ae];if(J&&(J.d=Math.hypot(J.cx-P.cx,J.cz-P.cz),J.used=de,Ce.push(J),J.dirty&&_e(J),J.content)){let ee=J.content.userData.scenery,we=X<430&&J.d<Math.max(280,X);ee.userData.near.visible=we,ee.userData.far.visible=!we}}Ce.sort((W,ae)=>W.d-ae.d),Ce.length>wa-10&&(Ce.length=wa-10)}let pe=performance.now(),Z=0,q=0;for(let te of Ce){let oe=H>0&&te.res<H,A=!te.content;if(!(!oe&&!A)){if(Z>0&&performance.now()-pe>G){q++;continue}if(oe&&(le(te,H),Z++,A&&performance.now()-pe>G)){q++;continue}A&&(V(te),Z++)}}if(se>mf||Y>wa){let te=m.filter(oe=>oe.ground||oe.content).sort((oe,A)=>oe.used-A.used);for(let oe of te){if(se<=mf&&Y<=wa)break;let A=oe.used===de;se>mf&&oe.ground&&(!A||oe.res>H)&&Q(oe),Y>wa&&oe.content&&!A&&Te(oe)}}return q}return{update:Me,buildings:a,tiles:m,coverToward:Re,rebuildBuilding:Pe,scar:j,props:L.P,saveScars:()=>ne.map(P=>P.slice()),loadScars:P=>{ne.length=0;for(let G of P)ne.push(G);for(let G of m)G.content&&(G.dirty=!0)},stats:()=>({tiles:m.length,ground:m.filter(P=>P.ground).length,content:Y,groundMPx:Math.round(se/1e6)})}}var Zn=2,pc=720,Hb=450;function Jm(i,e,t){let n=Math.ceil(i.w/Zn),s=Math.ceil(i.h/Zn),r=new Uint8Array(n*s);{let q=document.createElement("canvas");q.width=n,q.height=512;let te=q.getContext("2d",{willReadFrequently:!0}),oe=J=>{te.beginPath(),te.moveTo(J[0],J[1]);for(let ee=2;ee<J.length;ee+=2)te.lineTo(J[ee],J[ee+1]);te.closePath(),te.fill()},A=J=>{let ee=1/0,we=-1/0;for(let be=1;be<J.length;be+=2)J[be]<ee&&(ee=J[be]),J[be]>we&&(we=J[be]);return[ee,we]},w=[],W=(J,ee)=>{let[we,be]=A(J);w.push({p:J,kind:ee,a:we,b:be})};for(let J of e.sea)W(J,"water");for(let J of e.islands)W(J,"land");for(let J of e.areas)rf.has(J.k)&&W(J.p,"water");for(let J of e.roads)J.br&&pn[J.k]&&W(J.p,"bridge:"+(Xi(J)+3));for(let J of t)W(J.p,"building");for(let J=0;J<s;J+=512){let ee=i.z0+J*Zn-4,we=i.z0+(J+512)*Zn+4;te.setTransform(1,0,0,1,0,0),te.fillStyle="#000",te.fillRect(0,0,n,512),te.setTransform(1/Zn,0,0,1/Zn,-i.x0/Zn,-i.z0/Zn-J),te.lineCap="round",te.lineJoin="round";for(let ke of w)if(!(ke.b<ee||ke.a>we))if(ke.kind==="water")te.fillStyle="#0000ff",oe(ke.p);else if(ke.kind==="land")te.fillStyle="#000000",oe(ke.p);else if(ke.kind==="building")te.fillStyle="#ff0000",oe(ke.p);else{te.strokeStyle="#000000",te.lineWidth=parseFloat(ke.kind.slice(7)),te.beginPath(),te.moveTo(ke.p[0],ke.p[1]);for(let Se=2;Se<ke.p.length;Se+=2)te.lineTo(ke.p[Se],ke.p[Se+1]);te.stroke()}let be=Math.min(512,s-J),Ue=te.getImageData(0,0,n,be).data;for(let ke=0,Se=n*be,Fe=J*n;ke<Se;ke++)r[Fe+ke]=Ue[ke*4]>90?1:Ue[ke*4+2]>90?2:0}let ae=i.T/Zn;for(let J=0;J<i.nz;J++)for(let ee=0;ee<i.nx;ee++)if(!i.active(ee,J))for(let we=J*ae;we<(J+1)*ae;we++)r.fill(2,we*n+ee*ae,we*n+(ee+1)*ae)}let o=Z=>Math.floor((Z-i.x0)/Zn),a=Z=>Math.floor((Z-i.z0)/Zn),l=Z=>(Z+.5)*Zn+i.x0,c=Z=>(Z+.5)*Zn+i.z0,h=(Z,q)=>Z>=0&&q>=0&&Z<n&&q<s;function u(Z,q){let te=o(Z),oe=a(q);return!h(te,oe)||r[oe*n+te]!==0}function f(Z,q){if(!u(Z,q))return[Z,q];let te=o(Z),oe=a(q);for(let A=1;A<60;A++){let w=null,W=1/0;for(let ae=-A;ae<=A;ae++)for(let J=-A;J<=A;J++){if(Math.max(Math.abs(J),Math.abs(ae))!==A)continue;let ee=te+J,we=oe+ae;if(!h(ee,we)||r[we*n+ee])continue;let be=(l(ee)-Z)**2+(c(we)-q)**2;be<W&&(W=be,w=[l(ee),c(we)])}if(w)return w}return[Z,q]}let d=16,m=[],y=new Map,g=(Z,q)=>(Z+4096)*8192+q+4096;for(let Z of t){let q=Z.p,te=q.length;for(let oe=0;oe<te;oe+=2){let A=(oe+2)%te,w=q[oe],W=q[oe+1],ae=q[A],J=q[A+1],ee=m.length/4;m.push(w,W,ae,J);let we=Math.floor(Math.min(w,ae)/d),be=Math.floor(Math.max(w,ae)/d),Ue=Math.floor(Math.min(W,J)/d),ke=Math.floor(Math.max(W,J)/d);for(let Se=Ue;Se<=ke;Se++)for(let Fe=we;Fe<=be;Fe++){let qe=g(Fe,Se),He=y.get(qe);He||y.set(qe,He=[]),He.push(ee)}}}let p=new Float32Array(m),E=new Uint32Array(p.length/4),v=0;function M(Z,q,te,oe,A=1,w=1){let W=te-Z,ae=oe-q,J=Math.hypot(W,ae);if(J<1e-4)return 1;let ee=A/J,we=1-w/J;if(ee>=we)return 1;v++;let be=1,Ue=Math.floor(Math.min(Z,te)/d),ke=Math.floor(Math.max(Z,te)/d),Se=Math.floor(Math.min(q,oe)/d),Fe=Math.floor(Math.max(q,oe)/d),qe=d*.75;for(let He=Se;He<=Fe;He++)for(let Ne=Ue;Ne<=ke;Ne++){let ot=(Ne+.5)*d-Z,Qe=(He+.5)*d-q,$e=Math.max(0,Math.min(1,(ot*W+Qe*ae)/(J*J)));if(Math.abs(ot-W*$e)>qe||Math.abs(Qe-ae*$e)>qe)continue;let $=y.get(g(Ne,He));if($)for(let ze of $){if(E[ze]===v)continue;E[ze]=v;let me=ze*4,Ee=p[me]-Z,Ge=p[me+1]-q,Ve=p[me+2]-p[me],at=p[me+3]-p[me+1],yt=W*at-ae*Ve;if(Math.abs(yt)<1e-9)continue;let Ft=(Ee*at-Ge*Ve)/yt;if(Ft<=ee||Ft>=we||Ft>=be)continue;let Mt=(Ee*ae-Ge*W)/yt;Mt>=0&&Mt<=1&&(be=Ft)}}return be}let F=(Z,q,te,oe)=>M(Z,q,te,oe)>=1;function L(Z,q,te,oe){let A=Math.hypot(te-Z,oe-q);if(A<.01)return!0;let w=Math.ceil(A/.7),W=-(oe-q)/A*.7,ae=(te-Z)/A*.7;for(let J=0;J<=w;J++){let ee=J/w,we=Z+(te-Z)*ee,be=q+(oe-q)*ee;if(u(we,be)||u(we+W,be+ae)||u(we-W,be-ae))return!1}return!0}let N=pc*pc,B=new Float32Array(N),R=new Float32Array(N),S=new Int32Array(N),D=new Uint32Array(N),se=new Uint32Array(N),Y=0,K=R,Q=[],le=Z=>{Q.push(Z);let q=Q.length-1;for(;q>0;){let te=q-1>>1;if(K[Q[te]]<=K[Q[q]])break;[Q[te],Q[q]]=[Q[q],Q[te]],q=te}},Te=()=>{let Z=Q[0],q=Q.pop();if(Q.length){Q[0]=q;let te=0;for(;;){let oe=te*2+1,A=oe+1,w=te;if(oe<Q.length&&K[Q[oe]]<K[Q[w]]&&(w=oe),A<Q.length&&K[Q[A]]<K[Q[w]]&&(w=A),w===te)break;[Q[w],Q[te]]=[Q[te],Q[w]],te=w}}return Z},ue=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function Re(Z,q,te,oe){[Z,q]=f(Z,q),[te,oe]=f(te,oe);let A=o(Z),w=a(q),W=o(te),ae=a(oe);if(A===W&&w===ae)return[[te,oe]];let J=70,ee=Math.max(0,Math.min(A,W)-J),we=Math.max(0,Math.min(w,ae)-J),be=Math.min(n-1,Math.max(A,W)+J)-ee+1,Ue=Math.min(s-1,Math.max(w,ae)+J)-we+1;if(be>pc||Ue>pc)return null;let ke=(w-we)*be+(A-ee),Se=(ae-we)*be+(W-ee),Fe=W-ee,qe=ae-we,He=$e=>{let $=Math.abs($e%be-Fe),ze=Math.abs(($e/be|0)-qe);return Math.max($,ze)+.4142*Math.min($,ze)};for(Y++,K=R,Q.length=0,B[ke]=0,R[ke]=He(ke),D[ke]=Y,S[ke]=-1,le(ke);Q.length;){let $e=Te();if(se[$e]===Y)continue;if(se[$e]=Y,$e===Se)break;let $=$e%be,ze=$e/be|0;for(let[me,Ee,Ge]of ue){let Ve=$+me,at=ze+Ee;if(Ve<0||at<0||Ve>=be||at>=Ue)continue;let yt=at*be+Ve;if(se[yt]===Y||r[(at+we)*n+Ve+ee]||me&&Ee&&(r[(ze+we)*n+Ve+ee]||r[(at+we)*n+$+ee]))continue;let Ft=B[$e]+Ge;(D[yt]!==Y||Ft<B[yt])&&(D[yt]=Y,B[yt]=Ft,R[yt]=Ft+He(yt),S[yt]=$e,le(yt))}}if(se[Se]!==Y)return null;let Ne=[];for(let $e=Se;$e!==-1;$e=S[$e])Ne.push([l($e%be+ee),c(($e/be|0)+we)]);Ne.reverse(),Ne[0]=[Z,q],Ne[Ne.length-1]=[te,oe];let ot=[],Qe=0;for(;Qe<Ne.length-1;){let $e=Qe+1;for(;$e+1<Ne.length&&L(Ne[Qe][0],Ne[Qe][1],Ne[$e+1][0],Ne[$e+1][1]);)$e++;ot.push(Ne[$e]),Qe=$e}return ot}let V=new Map,ne=[],xe=[],Ae=[],j=(Z,q)=>{let te=Z+","+q,oe=V.get(te);return oe===void 0&&(oe=ne.length,V.set(te,oe),ne.push(Z),xe.push(q),Ae.push([])),oe};for(let Z of e.roads){if(!pn[Z.k]||Z.tn)continue;let q=-1;for(let te=0;te<Z.p.length;te+=2){let oe=Z.p[te],A=Z.p[te+1];if(u(oe,A)&&!Z.br){q=-1;continue}let w=j(oe,A);if(q>=0&&q!==w){let W=Math.hypot(ne[q]-oe,xe[q]-A);Ae[q].push(w,W),Ae[w].push(q,W)}q=w}}let _e=ne.length,Pe=100,de=new Map;for(let Z=0;Z<_e;Z++){if(!Ae[Z].length)continue;let q=Math.floor(ne[Z]/Pe)*100003+Math.floor(xe[Z]/Pe),te=de.get(q);te||de.set(q,te=[]),te.push(Z)}function Ce(Z,q,te,oe){let A=-1,w=1/0,W=Math.floor(Z/Pe),ae=Math.floor(q/Pe);for(let J=0;J<=4;J++){for(let ee=-J;ee<=J;ee++)for(let we=-J;we<=J;we++){if(Math.max(Math.abs(we),Math.abs(ee))!==J)continue;let be=de.get((W+we)*100003+ae+ee);if(be)for(let Ue of be){let ke=Math.hypot(ne[Ue]-Z,xe[Ue]-q)+.3*Math.hypot(ne[Ue]-te,xe[Ue]-oe);ke<w&&(w=ke,A=Ue)}}if(A>=0&&J>=1)break}return A}let Me=new Float32Array(_e),P=new Float32Array(_e),G=new Int32Array(_e),X=new Uint32Array(_e),H=new Uint32Array(_e),C=0;function ye(Z,q){for(C++,K=P,Q.length=0,Me[Z]=0,P[Z]=Math.hypot(ne[Z]-ne[q],xe[Z]-xe[q]),X[Z]=C,G[Z]=-1,le(Z);Q.length;){let oe=Te();if(H[oe]===C)continue;if(H[oe]=C,oe===q)break;let A=Ae[oe];for(let w=0;w<A.length;w+=2){let W=A[w];if(H[W]===C)continue;let ae=Me[oe]+A[w+1];(X[W]!==C||ae<Me[W])&&(X[W]=C,Me[W]=ae,P[W]=ae+Math.hypot(ne[W]-ne[q],xe[W]-xe[q]),G[W]=oe,le(W))}}if(H[q]!==C)return null;let te=[];for(let oe=q;oe!==-1;oe=G[oe])te.push(oe);return te.reverse()}function pe(Z,q,te,oe,A={}){if([Z,q]=f(Z,q),[te,oe]=f(te,oe),!(Math.hypot(te-Z,oe-q)>Hb)){let He=Re(Z,q,te,oe);if(He)return He}let W=Ce(Z,q,te,oe),ae=Ce(te,oe,Z,q);if(W<0||ae<0)return null;let J=W+">"+ae,ee=A.cache?.get(J);if(ee===void 0&&(ee=ye(W,ae),A.cache?.set(J,ee)),!ee)return null;let we=Re(Z,q,ne[ee[0]],xe[ee[0]]),be=ee[ee.length-1],Ue=Re(ne[be],xe[be],te,oe);if(!we||!Ue)return null;let ke=A.lane??0,Se=[],Fe=we[we.length-1][0],qe=we[we.length-1][1];for(let He=1;He<ee.length-1;He++){let Ne=ne[ee[He]],ot=xe[ee[He]];if(!(Math.hypot(Ne-Fe,ot-qe)<3)){if(ke){let Qe=ne[ee[He+1]]-ne[ee[He-1]],$e=xe[ee[He+1]]-xe[ee[He-1]],$=Math.hypot(Qe,$e)||1,ze=Ne-$e/$*ke,me=ot+Qe/$*ke;u(ze,me)||(Ne=ze,ot=me)}Se.push([Ne,ot]),Fe=Ne,qe=ot}}return[...we,...Se,...Ue]}return{isBlocked:u,nearestFree:f,los:F,rayHit:M,findPath:pe,stats:()=>({cells:n*s,roadNodes:_e})}}var gf=2400,_r=0,Ri=1,So=2;function Vb(i=128){let e=(a,l)=>{let c=new Float32Array(a*a),h=l;for(let u=0;u<c.length;u++)h=h*1664525+1013904223>>>0,c[u]=h/4294967296;return c},t=new Float32Array(i*i),n=1,s=0;for(let a=0,l=4;a<4;a++,l*=2,n*=.5){let c=e(l,77+a*131);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=u/i*l,d=h/i*l,m=Math.floor(f),y=Math.floor(d),g=f-m,p=d-y,E=g*g*(3-2*g),v=p*p*(3-2*p),M=(F,L)=>c[(y+L)%l*l+(m+F)%l];t[h*i+u]+=n*((M(0,0)*(1-E)+M(1,0)*E)*(1-v)+(M(0,1)*(1-E)+M(1,1)*E)*v)}s+=n}let r=new Uint8Array(i*i*4);for(let a=0;a<t.length;a++){let l=Math.max(0,Math.min(255,((t[a]/s-.5)*1.7+.5)*255));r[a*4]=r[a*4+1]=r[a*4+2]=l,r[a*4+3]=255}let o=new uo(r,i,i,Nn);return o.wrapS=o.wrapT=bn,o.magFilter=o.minFilter=vn,o.needsUpdate=!0,o}var Gb=`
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
}`,Wb=`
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
}`;function jm(i){let t={noiseMap:{value:Vb()},time:{value:0}},n=[];function s(h,u){let f=new Jl,d=new Fn(1,1);f.index=d.index,f.setAttribute("position",d.getAttribute("position")),f.setAttribute("uv",d.getAttribute("uv"));let m=p=>{let E=new Si(new Float32Array(gf*p),p);return E.setUsage(rm),E};f.setAttribute("iPos",m(3)),f.setAttribute("iSize",m(2)),f.setAttribute("iData",m(4)),f.setAttribute("iCol",m(3)),f.instanceCount=0;let y=new jt({uniforms:t,vertexShader:Gb,fragmentShader:Wb,transparent:!0,depthWrite:!1,blending:h}),g=new ct(f,y);return g.frustumCulled=!1,g.renderOrder=u,i.add(g),f}let r=s(Hi,4),o=s(hs,5);function a(h,u,f,d,m){n.length>=gf*1.6||n.push({type:h,x:u,y:f,z:d,vx:m.vx||0,vy:m.vy||0,vz:m.vz||0,t:0,life:m.life,w:m.w,h:m.h||m.w,grow:m.grow||0,col:m.col||[1,1,1],k:m.k??1,seed:Math.random(),drag:m.drag??0})}let l=[1.1,.45];function c(h,u){t.time.value=u;let f=0,d=0,m=r.attributes,y=o.attributes;for(let g=n.length-1;g>=0;g--){let p=n[g];p.t+=h;let E=p.t/p.life;if(E>=1){n[g]=n[n.length-1],n.pop();continue}if(p.type===Ri){let R=Math.min(1,p.y/25);p.vx+=(l[0]*(.4+R)-p.vx)*h*.5,p.vz+=(l[1]*(.4+R)-p.vz)*h*.5,p.vy*=1-h*.18}else p.type===So?(p.vx+=(Math.sin(u*3+p.seed*40)*2.2+l[0]*.6-p.vx)*h,p.vz+=(Math.cos(u*2.6+p.seed*30)*2.2+l[1]*.6-p.vz)*h,p.vy-=h*.6):p.drag&&(p.vx*=1-h*p.drag,p.vz*=1-h*p.drag);p.x+=p.vx*h,p.y+=p.vy*h,p.z+=p.vz*h;let v=p.w,M=p.h,F=p.k;if(p.type===_r){let R=Math.sin(Math.PI*Math.min(1,E*1.25+.08));v*=.55+.45*R,M*=.5+.6*R,F*=Math.min(1,E*6)*(1-E*E)}else if(p.type===Ri){let R=1+p.grow*E;v*=R,M*=R,F*=Math.min(1,E*5)*(1-E)*(1-E)}else F*=1-E;let L=p.type===Ri,N=L?m:y,B=L?f++:d++;if(B>=gf){L?f--:d--;continue}N.iPos.array[B*3]=p.x,N.iPos.array[B*3+1]=p.y,N.iPos.array[B*3+2]=p.z,N.iSize.array[B*2]=v,N.iSize.array[B*2+1]=M,N.iData.array[B*4]=E,N.iData.array[B*4+1]=p.seed,N.iData.array[B*4+2]=p.type,N.iData.array[B*4+3]=F,N.iCol.array[B*3]=p.col[0],N.iCol.array[B*3+1]=p.col[1],N.iCol.array[B*3+2]=p.col[2]}for(let[g,p]of[[r,f],[o,d]])if(g.instanceCount=p,p)for(let E of["iPos","iSize","iData","iCol"]){let v=g.attributes[E];v.clearUpdateRanges(),v.addUpdateRange(0,p*v.itemSize),v.needsUpdate=!0}}return{emit:a,update:c,count:()=>n.length}}var Ea=1.4;function Xb(i){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=Kn(i),r=256/2,o=r/Ea;n.translate(r,r);let a=(h,u,f,d,m)=>{let y=n.createRadialGradient(h,u,0,h,u,f);y.addColorStop(0,`rgba(${d},${m})`),y.addColorStop(1,`rgba(${d},0)`),n.fillStyle=y,n.beginPath(),n.arc(h,u,f,0,7),n.fill()};a(0,0,1.38*o,"40,34,24",.45);for(let h=0;h<70;h++){let u=s()*6.283,f=.55*o,d=(.95+s()*.45)*o,m=(.03+s()*.07)*o,y=n.createLinearGradient(Math.cos(u)*f,Math.sin(u)*f,Math.cos(u)*d,Math.sin(u)*d),g=s()<.5?"74,58,40":"48,38,28";y.addColorStop(0,`rgba(${g},0.55)`),y.addColorStop(1,`rgba(${g},0)`),n.strokeStyle=y,n.lineWidth=m,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.stroke()}for(let h=0;h<90;h++){let u=s()*6.283,f=(.72+s()*.22)*o;a(Math.cos(u)*f,Math.sin(u)*f,(.12+s()*.16)*o,s()<.6?"96,76,52":"70,55,38",.75)}let l=n.createRadialGradient(0,0,0,0,0,.8*o);l.addColorStop(0,"rgba(18,15,12,1)"),l.addColorStop(.45,"rgba(36,29,22,1)"),l.addColorStop(.8,"rgba(58,46,33,0.95)"),l.addColorStop(1,"rgba(70,55,38,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,.8*o,0,7),n.fill();for(let h=0;h<120;h++){let u=s()*6.283,f=(.75+Math.pow(s(),1.6)*.62)*o,d=(.008+s()*.03)*o;n.fillStyle=s()<.88?`rgba(55,43,31,${.6+s()*.4})`:`rgba(96,88,78,${.4+s()*.3})`,n.beginPath(),n.ellipse(Math.cos(u)*f,Math.sin(u)*f,d*(1+s()),d,s()*3,0,7),n.fill()}for(let h=0;h<500;h++){let u=s()*6.283,f=Math.sqrt(s())*.95*o;n.fillStyle=s()<.5?"rgba(0,0,0,0.18)":"rgba(140,115,85,0.12)",n.fillRect(Math.cos(u)*f,Math.sin(u)*f,1.5,1.5)}for(let h=0;h<6;h++){let u=s()*6.283,f=s()*.35*o;a(Math.cos(u)*f,Math.sin(u)*f,(.2+s()*.3)*o,"8,7,6",.5)}let c=new Kt(t);return c.colorSpace=wt,c.anisotropy=8,c}function qb(i){let e=Kn(i),t=14,n=48,s=[e()*6,e()*6,e()*6],r=[],o=[],a=[],l=(h,u)=>{let f=1+.18*Math.sin(u*3+s[0])+.12*Math.sin(u*5+s[1])+.08*Math.sin(u*9+s[2]),d=.8*(1+.06*Math.sin(u*4+s[1]));if(h<d){let y=h/d;return .42*f*Math.pow(y,3.2)}let m=Math.min(1,(h-d)/(Ea-d));return .42*f*Math.pow(1-m,2.2)};r.push(0,l(0,0),0),o.push(.5,.5);for(let h=1;h<=t;h++){let u=Ea*Math.pow(h/t,.85);for(let f=0;f<n;f++){let d=f/n*Math.PI*2,m=Math.cos(d)*u,y=Math.sin(d)*u;r.push(m,l(u,d),y),o.push(.5+m/(2*Ea),.5-y/(2*Ea))}}for(let h=0;h<n;h++)a.push(0,1+(h+1)%n,1+h);for(let h=1;h<t;h++){let u=1+(h-1)*n,f=1+h*n;for(let d=0;d<n;d++){let m=(d+1)%n;a.push(u+d,u+m,f+d,u+m,f+m,f+d)}}let c=new Rt;return c.setAttribute("position",new _t(r,3)),c.setAttribute("uv",new _t(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Qm(i,e=220){let t=[0,1,2].map(a=>({geo:qb(11+a*7),mat:new Ct({map:Xb(5+a*13),transparent:!0,roughness:1,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})),n=[],s=0;function r(a,l,c,h,u){let f=n.length<e?null:n[s++%n.length],d=t[h];f||(f=new ct(d.geo,d.mat),f.renderOrder=1,f.receiveShadow=!0,i.add(f),n.push(f)),f.geometry=d.geo,f.material=d.mat,f.userData.kind=h,f.position.set(a,.04,l),f.rotation.y=u,f.scale.set(c,.75+c*.22,c)}let o=(a,l,c,h)=>r(a,l,c,h()*t.length|0,h()*Math.PI*2);return o.save=()=>n.slice(s%Math.max(1,n.length)).concat(n.slice(0,s%Math.max(1,n.length))).map(l=>[Math.round(l.position.x*10)/10,Math.round(l.position.z*10)/10,Math.round(l.scale.x*100)/100,l.userData.kind,Math.round(l.rotation.y*100)/100]),o.load=a=>{for(let l of a)r(l[0],l[1],l[2],l[3],l[4])},o}var mc=class extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Of(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(e);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _a(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===s0){try{o[vt.KHR_BINARY_GLTF]=new Ff(e)}catch(u){s&&s(u);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case vt.KHR_MATERIALS_UNLIT:o[u]=new Mf;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Bf(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[u]=new kf;break;case vt.KHR_MESH_QUANTIZATION:o[u]=new Hf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Yb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vf=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new go(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pr(h),c.distance=u;break;case"spot":c=new Zl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,vs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Mf=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(a,a)}return Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(a[0],a[1],a[2],Sn),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(a[0],a[1],a[2],Sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zf=class{constructor(e){this.name=vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Of=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let y=new ht,g=new U,p=new Jt,E=new U(1,1,1),v=new ds(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&E.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,y.compose(g,p,E));for(let M in l)if(M==="_COLOR_0"){let F=l[M];v.instanceColor=new Si(F.array,F.itemSize,F.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,l[M]);qt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},s0="glTF",Ta=12,e0={JSON:1313821514,BIN:5130562},Ff=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===e0.JSON){let c=new Uint8Array(e,Ta+o,a);this.content=n.decode(c)}else if(l===e0.BIN){let c=Ta+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Gf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Gf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=wo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let y=d.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}u(d)},a,c,Sn,f)})})}},kf=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hf=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},gc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,y=m-c,g=-2*d+3*f,p=d-f,E=1-g,v=p-f+u;for(let M=0;M!==a;M++){let F=o[y+M+a],L=o[y+M+l]*h,N=o[m+M+a],B=o[m+M]*h;r[M]=E*F+v*L+g*N+p*B}return r}},Kb=new Jt,Vf=class extends gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Kb.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t0={9728:Mn,9729:vn,9984:Wu,9985:Qo,9986:$r,9987:Bi},n0={33071:os,33648:ra,10497:bn},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$b={CUBICSPLINE:void 0,LINEAR:ao,STEP:oo},_f={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function jb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qb(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yf(t.attributes):e=i.indices+":"+yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yf(i.targets[n]);return e}function yf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tS=new ht,Xf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Kl(this.options.manager):this.textureLoader=new jl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _a(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return yr(r,a,s),vs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xf[s.type],a=wo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Gt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xf[s.type],c=wo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(d&&d!==u){let p=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(E);v||(y=new c(a,p*d,s.count*d/h),v=new ho(y,d/h),t.cache.add(E,v)),g=new fr(v,l,f%d/h,m)}else a===null?y=new c(s.count*l):y=new c(a,f,s.count*l),g=new Gt(y,l,m);if(s.sparse!==void 0){let p=xf.SCALAR,E=wo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,F=new E(o[1],v,s.sparse.count*p),L=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let N=0,B=F.length;N<B;N++){let R=F[N];if(g.setX(R,L[N*l]),l>=2&&g.setY(R,L[N*l+1]),l>=3&&g.setZ(R,L[N*l+2]),l>=4&&g.setW(R,L[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=t0[f.magFilter]||vn,h.minFilter=t0[f.minFilter]||Bi,h.wrapS=n0[f.wrapS]||bn,h.wrapT=n0[f.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Mn&&h.minFilter!==vn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(y){let g=new hn(y);g.needsUpdate=!0,f(g)}),t.load(ks.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),vs(u,o),u.userData.mimeType=o.mimeType||eS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fa,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ua,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[vt.KHR_MATERIALS_UNLIT]){let u=s[vt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);let h=r.alphaMode||_f.OPAQUE;if(h===_f.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===_f.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new Ke().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&o!==Nt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vs(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return i0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Qb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=i0(new Rt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Zb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let y=h[d],g=o[d],p,E=c[d];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Dl(y,E):new ct(y,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ci.TRIANGLE_STRIP?p.geometry=ff(p.geometry,sc):g.mode===ci.TRIANGLE_FAN&&(p.geometry=ff(p.geometry,va));else if(g.mode===ci.LINES)p=new Ol(y,E);else if(g.mode===ci.LINE_STRIP)p=new fo(y,E);else if(g.mode===ci.LINE_LOOP)p=new Fl(y,E);else if(g.mode===ci.POINTS)p=new Bl(y,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&jb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vs(p,r),g.extensions&&yr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new Wt;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(oc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ht;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ul(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],y=d.target,g=y.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],y=u[3],g=u[4],p=[];for(let E=0,v=f.length;E<v;E++){let M=f[E],F=d[E],L=m[E],N=y[E],B=g[E];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,F,L,N,B);if(R)for(let S=0;S<R.length;S++)p.push(R[S])}return new Yl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ha:c.length>1?h=new Wt:c.length===1?h=c[0]:h=new qt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vs(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new ht;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Wt;n.name&&(r.name=s.createUniqueName(n.name)),vs(r,n),n.extensions&&yr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Hs[r.path]===Hs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Hs[r.path]){case Hs.weights:c=ps;break;case Hs.rotation:c=ms;break;case Hs.position:case Hs.scale:c=gs;break;default:n.itemSize===1?c=ps:c=gs;break}let h=s.interpolation!==void 0?$b[s.interpolation]:ao,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+Hs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?Vf:gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nS(i,e,t){let n=e.attributes,s=new si;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Wf(wo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let y=Wf(wo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function i0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Gf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),vs(i,e),nS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Jb(i,e.targets,t):i})}var r0={Skin:"#c79a7a",Boot:"#2b2622",Sole:"#151312",Glove:"#2e2f2c",Gun:"#1d1e20",Glass:"#1a2430",Strap:"#2a2d25"},To={player:{...r0,Uniform:"#5d6d45",UniformB:"#465430",UniformC:"#7a865d",Vest:"#3f4a34",Gear:"#343d2b",Helmet:"#4a5639",Pack:"#454f38",GunFurniture:"#3b3c3e",Accent:"#3d8bff"},enemy:{...r0,Uniform:"#8d795a",UniformB:"#6a5942",UniformC:"#a89777",Vest:"#5a4c3c",Gear:"#463b30",Helmet:"#665848",Pack:"#5e5142",GunFurniture:"#5a4632",Accent:"#ff4d3d"}},iS=["hips","thigh_L","thigh_R","shin_L","shin_R","torso","head","upperarm_L","upperarm_R","forearm_L","forearm_R","rifle"];function p0(i,e,t){let n=new Wt;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale);let s=[];for(let r of i.children)if(r.isMesh){let o=new Rt;o.setIndex(r.geometry.index),o.setAttribute("position",r.geometry.attributes.position),o.setAttribute("normal",r.geometry.attributes.normal);let a=new Ke(e[r.material.name]??r.material.color),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=a.r,c[h*3+1]=a.g,c[h*3+2]=a.b;o.setAttribute("color",new Gt(c,3)),s.push(o)}else n.add(p0(r,e,t));if(s.length){let r=new ct(ys(s),t);r.castShadow=!0,r.receiveShadow=!0,n.add(r)}return n}function m0(){let i=Uint8Array.from(atob(window.SOLDIER_GLB),e=>e.charCodeAt(0));return new Promise((e,t)=>{new mc().parse(i.buffer,"",n=>{let s=n.scene.getObjectByName("hips"),r=new Ct({vertexColors:!0,roughness:.82,metalness:0}),o={};for(let a of Object.keys(To))o[a]=p0(s,To[a],r);e((a,l)=>sS(o[a].clone(!0),l))},t)})}var o0={rifle:"rifle",mg:"weapon_mg",sniper:"weapon_sniper"};function sS(i,e="rifle"){let t={};for(let s of iS)t[s]=i.getObjectByName(s);o0[e]||(e="rifle");for(let[s,r]of Object.entries(o0)){let o=i.getObjectByName(r);o.visible=s===e,s===e&&(t.rifle=o)}let n=s=>i.getObjectByName(s).position.clone();return{root:i,n:t,hipsY:t.hips.position.y,torsoPivot:new U().addVectors(t.hips.position,t.torso.position),l1:t.forearm_L.position.length(),l2:.285,grip:n("anchor_grip"),guard:n("anchor_guard"),muzzle:n("anchor_muzzle")}}var Vs={ready:{pos:new U(-.1,1.17,.17),dir:new U(.5,-.5,.72).normalize()},aim:{pos:new U(-.1,1.385,.19),dir:new U(0,0,1)},run:{pos:new U(-.1,1.21,.16),dir:new U(.62,.38,.68).normalize()},prone:{pos:new U(-.14,1.62,.07),dir:new U(0,1,0)}},Kf=new U(0,0,1),Ws=new U(0,-1,0),rS=new U(-.55,-1,-.35).normalize(),oS=new U(.45,-1,-.05).normalize(),aS=new U(-.8,-.35,.5).normalize(),lS=new U(.8,-.35,.5).normalize(),a0=new U,l0=new U,xc=new U,cS=.52,hS=.17,vr=new U,qf=new U,c0=new U,Ci=new U,h0=new U,Yf=new U,u0=new Jt;function f0(i,e,t,n,s,r){Ci.subVectors(t,i.position);let o=Math.min(Math.max(Ci.length(),.08),s+r-.004);Ci.normalize();let a=(s*s-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(0,s*s-a*a));h0.copy(n).addScaledVector(Ci,-n.dot(Ci)).normalize(),Yf.copy(Ci).multiplyScalar(a).addScaledVector(h0,l),c0.copy(Ci).multiplyScalar(o).sub(Yf).normalize(),i.quaternion.setFromUnitVectors(Ws,Yf.normalize()),u0.copy(i.quaternion).invert(),e.quaternion.setFromUnitVectors(Ws,c0.applyQuaternion(u0))}function yc(i,e){let t=i.n,n=e.prone,s=e.move*n,r=e.move*(1-n),o=e.kneel*(1-r)*(1-n),a=(1-n)*(1-e.kneel*(1-r)),l=e.aim*(1-r),c=Math.sin(e.phase),h=Math.cos(e.phase),u=Math.sin(e.phase*.55),f=Math.max(0,u)*s,d=Math.max(0,-u)*s;t.thigh_L.rotation.set(-c*.85*r-.24*l*a-1.5*o,0,.05*a*(1-r)+n*(.14+.5*f)),t.thigh_R.rotation.set(c*.85*r+.2*l*a+.12*o,0,-.05*a*(1-r)-n*(.14+.5*d)),t.shin_L.rotation.x=r*(.25+.95*Math.max(0,h))+.26*l*a+1.5*o+.55*f,t.shin_R.rotation.x=r*(.25+.95*Math.max(0,-h))+.16*l*a+1.72*o+.55*d;let m=i.hipsY+r*(Math.abs(h)*.04-.03)-l*a*.025;t.hips.position.y=m*a+cS*o+hS*n,t.hips.rotation.set(n*Math.PI/2,c*.1*r,u*.1*s),t.torso.rotation.set(.2*r+.1*l*a+.1*o-.3*n,-c*.2*r,0),t.head.rotation.set(-.14*r-.02*l*a-.06*o-.85*n,c*.1*r,-.12*l*(1-n));let y=1-n,g=r*y,p=l*y,E=Math.max(0,y-g-p);if(vr.set(0,0,0).addScaledVector(Vs.ready.pos,E).addScaledVector(Vs.aim.pos,p).addScaledVector(Vs.run.pos,g).addScaledVector(Vs.prone.pos,n),qf.set(0,0,0).addScaledVector(Vs.ready.dir,E).addScaledVector(Vs.aim.dir,p).addScaledVector(Vs.run.dir,g).addScaledVector(Vs.prone.dir,n).normalize(),vr.sub(i.torsoPivot),vr.y+=r*Math.sin(e.phase*2)*.012,vr.addScaledVector(qf,-e.kick),t.rifle.position.copy(vr),t.rifle.quaternion.setFromUnitVectors(Kf,qf),a0.copy(rS).lerp(aS,n).normalize(),l0.copy(oS).lerp(lS,n).normalize(),xc.copy(i.grip).applyQuaternion(t.rifle.quaternion).add(vr),f0(t.upperarm_R,t.forearm_R,xc,a0,i.l1,i.l2),xc.copy(i.guard).applyQuaternion(t.rifle.quaternion).add(vr),f0(t.upperarm_L,t.forearm_L,xc,l0,i.l1,i.l2),e.flinch>.01&&(t.torso.rotation.x-=.42*e.flinch,t.torso.rotation.z+=.2*e.flinch,t.head.rotation.x-=.3*e.flinch),e.throw>.01){let v=1-e.throw,M=Math.min(1,v*7)*Math.min(1,(1-v)*5),F=Math.min(1,Math.max(0,(v-.4)/.22));F<.5?Ci.copy(_c[0]).lerp(_c[1],F*2):Ci.copy(_c[1]).lerp(_c[2],F*2-1),t.upperarm_R.quaternion.slerp(Gs.setFromUnitVectors(Ws,Ci.normalize()),M),t.forearm_R.quaternion.slerp(Gs.setFromUnitVectors(Ws,Ci.set(0,-.75-.25*F,.65*(1-F)).normalize()),M),t.torso.rotation.y+=.45*M*(F*2-1)}}var _c=[new U(-.35,.55,-.75).normalize(),new U(-.2,.8,.6).normalize(),new U(-.1,-.35,.93).normalize()],d0=[{tl:[-.2,.22],tr:[-.85,-.12],sl:.25,sr:1.35,torso:[-.12,0,.05],head:[-.25,.5,.3],al:[.95,.3,-.15],ar:[-.8,-.45,-.2],fl:[.2,-.9,.4],fr:[-.3,-.85,.4],gun:[[-.66,1,-.22],[.35,1,.05]]},{tl:[.12,.2],tr:[.05,-.3],sl:.5,sr:.12,torso:[.1,.15,0],head:[.1,1.1,0],al:[.6,.75,.2],ar:[-.85,-.3,.25],fl:[-.3,-.9,.2],fr:[.5,-.8,.2],gun:[[-.62,1.15,.14],[-.45,1,0]]},{tl:[-1,.05],tr:[-.55,-.05],sl:1.45,sr:.95,torso:[.45,0,0],head:[.35,0,.2],al:[.15,-.55,.8],ar:[-.15,-.4,.9],fl:[0,-.7,.7],fr:[0,-.8,.6],gun:[[0,.95,.52],[.1,1,.25]]}],Gs=new Jt,Eo=new U;function g0(i,e,t,n,s){yc(i,e);let r=i.n,o=t*t*(3-2*t),a=Math.min(1,t*1.9),l=a*a*(3-2*a);if(e.prone>.5){r.head.rotation.x+=(-.12-r.head.rotation.x)*o,r.head.rotation.z=.5*o*s,r.rifle.position.x-=.12*o,r.rifle.quaternion.multiply(Gs.setFromAxisAngle(Kf,1.3*o*s));return}let c=d0[n]||d0[0],h=(f,d)=>f+(d-f)*o,u=n===2?0:Math.sin(Math.PI*Math.min(1,t*1.3));r.thigh_L.rotation.set(h(r.thigh_L.rotation.x,c.tl[0])-.45*u,0,h(r.thigh_L.rotation.z,c.tl[1])),r.thigh_R.rotation.set(h(r.thigh_R.rotation.x,c.tr[0])-.3*u,0,h(r.thigh_R.rotation.z,c.tr[1])),r.shin_L.rotation.x=h(r.shin_L.rotation.x,c.sl)+.7*u,r.shin_R.rotation.x=h(r.shin_R.rotation.x,c.sr)+.5*u,r.hips.position.y=h(r.hips.position.y,n===2?.6:i.hipsY)-.1*u,r.hips.rotation.set(h(r.hips.rotation.x,0),h(r.hips.rotation.y,0),h(r.hips.rotation.z,0)),r.torso.rotation.set(h(r.torso.rotation.x,c.torso[0]),h(r.torso.rotation.y,c.torso[1]),h(r.torso.rotation.z,c.torso[2])),r.head.rotation.set(h(r.head.rotation.x,c.head[0]),h(r.head.rotation.y,c.head[1]*s),h(r.head.rotation.z,c.head[2])),r.upperarm_L.quaternion.slerp(Gs.setFromUnitVectors(Ws,Eo.fromArray(c.al).normalize()),l),r.upperarm_R.quaternion.slerp(Gs.setFromUnitVectors(Ws,Eo.fromArray(c.ar).normalize()),l),r.forearm_L.quaternion.slerp(Gs.setFromUnitVectors(Ws,Eo.fromArray(c.fl).normalize()),l),r.forearm_R.quaternion.slerp(Gs.setFromUnitVectors(Ws,Eo.fromArray(c.fr).normalize()),l),r.rifle.position.lerp(Eo.fromArray(c.gun[0]).sub(i.torsoPivot),l),r.rifle.quaternion.slerp(Gs.setFromUnitVectors(Kf,Eo.fromArray(c.gun[1]).normalize()),l)}function uS(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=Kn(31);for(let r=0;r<4;r++){t.save(),t.translate(r%2*128+128/2,(r/2|0)*128+128/2),t.beginPath();let o=11,a=128*(.2+n()*.08);for(let c=0;c<=o;c++){let h=c/o*6.283,u=a*(.7+n()*.6);c?t.lineTo(Math.cos(h)*u,Math.sin(h)*u):t.moveTo(Math.cos(h)*u,Math.sin(h)*u)}t.closePath(),t.fillStyle="rgba(205,190,170,0.82)",t.fill(),t.lineWidth=2,t.strokeStyle="rgba(60,50,42,0.35)",t.stroke(),t.strokeStyle="rgba(30,25,22,0.55)",t.lineWidth=1.3;for(let c=0;c<4;c++){let h=n()*6.283,u=Math.cos(h)*a*.4,f=Math.sin(h)*a*.4;t.beginPath(),t.moveTo(u,f);for(let d=0;d<3;d++)h+=(n()-.5)*.9,u+=Math.cos(h)*128*.09,f+=Math.sin(h)*128*.09,t.lineTo(u,f);t.stroke()}let l=t.createRadialGradient(0,0,0,0,0,128*.13);l.addColorStop(0,"rgba(8,7,6,1)"),l.addColorStop(.6,"rgba(22,18,15,0.96)"),l.addColorStop(1,"rgba(60,48,40,0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,128*.13,0,7),t.fill(),t.restore()}let s=new Kt(e);return s.colorSpace=wt,s.anisotropy=4,s}function fS(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Kn(57),s=128/2;t.translate(s,s);let r=[],o=22;for(let c=0;c<o;c++){let h=c/o*6.283,f=Math.min(s/Math.abs(Math.cos(h)||1e-6),s/Math.abs(Math.sin(h)||1e-6))*(c%2?.62+n()*.2:.86+n()*.12);r.push([Math.cos(h)*f,Math.sin(h)*f])}t.beginPath(),r.forEach(([c,h],u)=>u?t.lineTo(c,h):t.moveTo(c,h)),t.closePath();let a=t.createRadialGradient(0,0,0,0,0,s*1.2);a.addColorStop(0,"rgba(6,8,10,0.96)"),a.addColorStop(1,"rgba(22,28,34,0.9)"),t.fillStyle=a,t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(215,232,240,0.55)",t.stroke(),t.lineWidth=1,t.strokeStyle="rgba(215,232,240,0.4)";for(let[c,h]of r)n()<.45&&(t.beginPath(),t.moveTo(c,h),t.lineTo(c*1.3+(n()-.5)*10,h*1.3+(n()-.5)*10),t.stroke());let l=new Kt(e);return l.colorSpace=wt,l.anisotropy=4,l}var vc=new ht,$f=new Jt,dS=new Jt,_0=new U,y0=new U,v0=new U(0,1,0),pS=new U(0,0,1),mS=new ht().makeScale(0,0,0);function x0(i,e,t,n){let s=new Fn(1,1);n&&(s.setAttribute("iTile",new Si(new Float32Array(t),1)),e.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float iTile;`).replace("#include <uv_vertex>",`#include <uv_vertex>
  vMapUv = ( vMapUv + vec2( mod( iTile, 2.0 ), floor( iTile * 0.5 ) ) ) * 0.5;`)});let r=new ds(s,e,t);r.count=0,r.frustumCulled=!1,r.receiveShadow=!0,r.renderOrder=2,i.add(r);let o=new Array(t).fill(null),a=0;return{add(l,c,h,u,f,d,m,y){let g=a++%t;r.count=Math.min(a,t),$f.setFromAxisAngle(v0,u).multiply(dS.setFromAxisAngle(pS,m)),vc.compose(_0.set(l+Math.sin(u)*.035,c,h+Math.cos(u)*.035),$f,y0.set(f,d,1)),r.setMatrixAt(g,vc),n&&(s.attributes.iTile.array[g]=a*7%4,s.attributes.iTile.needsUpdate=!0),r.instanceMatrix.needsUpdate=!0,o[g]={d:[l,c,h,u,f,d].map(p=>Math.round(p*100)/100),owner:y}},clear(l){o.forEach((c,h)=>{c&&c.owner===l&&(o[h]=null,r.setMatrixAt(h,mS),r.instanceMatrix.needsUpdate=!0)})},save:l=>o.filter(Boolean).slice(-l).map(c=>c.d)}}function M0(i){let e=a=>new Ct({map:a,transparent:!0,depthWrite:!1,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),t=x0(i,e(uS()),1400,!0),n=x0(i,e(fS()),700,!1),s=3e3,r=new ds(new wi(.028,.03,.13,5).rotateZ(Math.PI/2),new Ct({color:"#c9a04a",roughness:.35,metalness:.85}),s);r.count=0,r.frustumCulled=!1,r.receiveShadow=!0,i.add(r);let o=0;return{hole(a,l,c,h,u,f,d){t.add(a,l,c,Math.atan2(h,u),f,f,(a*13.7+c*7.1)%6.283,d)},glass(a,l,c,h,u,f,d,m){n.add(a,l,c,Math.atan2(h,u),f,d,0,m)},casing(a,l,c){let h=o++%s;r.count=Math.min(o,s),vc.compose(_0.set(a,.045,l),$f.setFromAxisAngle(v0,c),y0.set(1,1,1)),r.setMatrixAt(h,vc),r.instanceMatrix.needsUpdate=!0},clear(a){t.clear(a),n.clear(a)},save:()=>({h:t.save(250),g:n.save(700)}),load(a,l){for(let c of a.h||[])t.add(c[0],c[1],c[2],c[3],c[4],c[5],(c[0]*13.7+c[2]*7.1)%6.283,l(c[0],c[1],c[2],c[3]));for(let c of a.g||[])n.add(c[0],c[1],c[2],c[3],c[4],c[5],0,l(c[0],c[1],c[2],c[3]))}}}var Mc=1.5,Xs={rifle:{name:"riffel",range:130,sight:300,acc:.15,dmg:1,burst:[1,3],rate:.11,gap:[.6,1.6],supp:.07,suppR:4,moveFire:!0,setup:0,speed:4.4,stealth:1,loud:1},mg:{name:"maskingev\xE6r",range:190,sight:300,acc:.06,dmg:1,burst:[6,12],rate:.085,gap:[.7,1.4],supp:.1,suppR:7,moveFire:!1,setup:1.4,speed:3.5,stealth:1,loud:1.3},sniper:{name:"finskytte",range:330,sight:450,acc:.55,dmg:3,burst:[1,1],rate:1,gap:[2.8,4.2],supp:.35,suppR:3,moveFire:!1,setup:1.8,speed:4.1,stealth:.7,loud:.75},mortar:{name:"morter",range:0,sight:280,acc:0,dmg:0,burst:[1,1],rate:1,gap:[9,9],supp:0,suppR:0,moveFire:!1,setup:2.5,speed:3.4,stealth:1,loud:1.4}},zt={min:70,max:650,blast:10,reload:5,setup:2.5,salvo:3,ammo:18,fire:.5,burn:75},hi={range:32,min:7,blast:6.5,cool:7},Ro={range:32,r:10,life:55,grow:4,fade:8},b0={rifle:[2,1],mg:[0,0],sniper:[0,1],mortar:[1,1]},gS={R:zt.blast,crater:[2,1.4],fire:zt.fire,power:1,scar:9},xS={R:hi.blast,crater:[.75,.3],fire:.05,power:.55,scar:3.4},_S=.65,yS=[1,.6,.4],vS=[.8,.45,.22],MS=18,Ao=1.05,Zf=1.9,bS=[1,.45,.15],SS=160,S0=450,wS=45,ES=.15,TS=.2,AS=.3,w0=14,E0=1.2,Jf=3,A0=["st\xE5r","kn\xE6ler","ligger"],RS=[1,.6,.4],CS=3,IS=[1,1.2,1.35],PS=1.3,LS=[[1.43,1.25],[1,1.25],[.3,1.9]],T0=[1.2,.8,.25],bc={player:{accent:To.player.Accent},enemy:{accent:To.enemy.Accent}};function DS(i,e,t="rifle",n=0){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");if(e&&(r.fillStyle="rgba(255,255,255,0.35)",r.beginPath(),r.arc(32,32,31,0,7),r.fill()),r.fillStyle=e?"#ffffff":"rgba(10,14,18,0.85)",r.beginPath(),r.arc(32,32,24,0,7),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(32,32,19,0,7),r.fill(),r.strokeStyle="rgba(255,255,255,0.95)",r.lineWidth=5,r.lineCap="round",r.lineJoin="round",r.beginPath(),t==="mg")for(let a of[-8,0,8])r.moveTo(32+a,24),r.lineTo(32+a,40);else t==="mortar"?(r.moveTo(20,42),r.quadraticCurveTo(32,8,44,42),r.moveTo(44,42),r.lineTo(44,34),r.moveTo(44,42),r.lineTo(37,39)):t==="sniper"?(r.lineWidth=4,r.arc(32,32,9,0,7),r.moveTo(32,18),r.lineTo(32,46),r.moveTo(18,32),r.lineTo(46,32)):(r.moveTo(22,37),r.lineTo(32,26),r.lineTo(42,37));r.stroke(),n&&(r.fillStyle="#10151a",r.beginPath(),r.arc(50,14,13,0,7),r.fill(),r.fillStyle="#ffffff",r.font="bold 19px Segoe UI, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(n),50,15));let o=new Kt(s);return o.colorSpace=wt,o}function US(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="rgba(10,14,18,0.9)",e.lineWidth=9,e.lineJoin="round",e.beginPath(),e.moveTo(32,8),e.lineTo(56,32),e.lineTo(32,56),e.lineTo(8,32),e.closePath(),e.stroke(),e.strokeStyle="#ff8a6b",e.lineWidth=4,e.setLineDash([7,5]),e.stroke(),e.fillStyle="#ff8a6b",e.font="bold 26px Segoe UI, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",32,34);let t=new Kt(i);return t.colorSpace=wt,t}function NS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="#ffb347",e.lineCap="round";for(let[n,s]of[[10,5],[19,4],[28,3]])e.lineWidth=s,e.beginPath(),e.arc(32,32,n,0,7),e.stroke();let t=new Kt(i);return t.colorSpace=wt,t}function zS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Kt(i)}function R0(i,e,t,n,s,r,o={player:100,enemy:100}){let a=[],l={onBlast:null},c=new oi(.62,.8,28).rotateX(-Math.PI/2),h={mg:{color:"#d4ff3a",geo:ys([0,1,2].map(x=>new oi(.5,.95,10,1,x*2.094+.35,1.35))).rotateX(-Math.PI/2)},mortar:{color:"#ff9d3c",geo:new oi(.3,.52,24).rotateX(-Math.PI/2)},sniper:{color:"#e07bff",geo:ys([0,1,2,3].map(x=>new Fn(.34,.8).translate(0,.8,0).rotateZ(x*Math.PI/2))).rotateX(-Math.PI/2)}};for(let x in h)h[x].mat=new Nt({color:h[x].color,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1});let u={};for(let[x,b]of Object.entries(bc))u[x]={accentHex:b.accent,tex:new Map};function f(x){let b=u[x.team],T=x.role+(x.selected?"s":"n")+x.group,O=b.tex.get(T);return O||(O=DS(b.accentHex,x.selected,x.role,x.group),b.tex.set(T,O)),O}let d=new po(1,20,-Math.PI/2-Ao,Ao*2).rotateX(-Math.PI/2),m=new Nt({color:"#ffffff",transparent:!0,opacity:.06,depthWrite:!1,toneMapped:!1}),y=new oi(.98,1.14,28).rotateX(-Math.PI/2),g=ys([new wi(.1,.1,1.5,8).rotateX(.5).translate(0,.66,1.25),new tn(.55,.06,.55).translate(0,.03,.9),new wi(.03,.03,1,5).rotateZ(.45).rotateX(-.25).translate(.22,.45,1.7),new wi(.03,.03,1,5).rotateZ(-.45).rotateX(-.25).translate(-.22,.45,1.7)]),p=new Ct({color:"#2f3530",roughness:.7,metalness:.3}),E=null;function v(x,b,T,O,z="rifle"){let he=u[x],k=new Wt,_=new Wt;_.scale.setScalar(Mc),_.rotation.order="YXZ",k.add(_);let ce=new ct(c,new Nt({color:he.accentHex,transparent:!0,opacity:.7,depthWrite:!1}));if(ce.position.y=.12,ce.renderOrder=2,k.add(ce),h[z]){let je=new ct(h[z].geo,h[z].mat);je.position.y=.02,je.renderOrder=3,ce.add(je)}let Le=new fs(new Wi({map:null,sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:0}));Le.scale.setScalar(.017),Le.position.y=3.2,Le.renderOrder=20,k.add(Le);let We=new ct(y,new Nt({color:"#ffd23d",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));We.position.y=.14,We.renderOrder=3,We.visible=!1,k.add(We);let Be=new ct(d,m);Be.scale.setScalar(32),Be.position.y=.1,Be.renderOrder=1,Be.visible=!1,k.add(Be);let rt=null;z==="mortar"&&(rt=new ct(g,p),rt.castShadow=!0,rt.visible=!1,k.add(rt)),k.position.set(b,0,T),i.add(k);let xt={shock:0,broken:!1,dirA:0,tA:-99,dirB:0,tB:-99,threatDir:0,threatT:-99,baseFace:O,sweep:n()*6,group:0,queue:[],dest:null,ghost:null,ghostT:-99,heardT:-99,cone:Be,mcool:0,ammo:z==="mortar"?zt.ammo:0,mission:null,tube:null,frags:b0[z][0],smokes:b0[z][1],grenT:-99,grenIn:-99,role:z,w:Xs[z],supp:0,lastIncoming:-99,alertT:-99,firedT:-99,hold:!1,burst:0,still:9,spotted:!1,posture:0,suppRing:We,team:x,g:k,body:_,rig:null,ring:ce,marker:Le,x:b,z:T,face:O,faceTo:O,path:null,pi:0,speed:Xs[z].speed,hp:CS,surpriseT:-99,alive:!0,fall:0,selected:!1,cool:n()*1.5,scan:n()*.3,target:null,moving:!1,stance:0,anim:{phase:n()*6,move:0,aim:0,kick:0,kneel:0,prone:0,flinch:0,throw:0}};return _.rotation.y=O,xt.tube=rt,Le.material.map=f(xt),a.push(xt),xt}function M(x){E=x;for(let b of a)b.rig=E(b.team,b.role),b.body.add(b.rig.root),b.alive||b.rig.root.traverse(T=>{T.isMesh&&(T.material=hd(T.material))}),yc(b.rig,b.anim)}let F=new Set(["residential","tertiary","unclassified"]),L=[];for(let x of t.roads)if(F.has(x.k)&&!x.tn&&!x.br)for(let b=0;b<x.p.length;b+=2){let T=x.p[b],O=x.p[b+1];s.activeAt(T,O)&&!e.isBlocked(T,O)&&L.push([T,O])}let N=1/0,B=-1/0;for(let x of t.boundary)for(let b=1;b<x.length;b+=2)x[b]<N&&(N=x[b]),x[b]>B&&(B=x[b]);let R=x=>{let b=N+(B-N)*x,T=L.filter(z=>Math.abs(z[1]-b)<250&&s.inKommune(z[0],z[1]));if(!T.length)return L[0];let O=T.reduce((z,he)=>z+he[0],0)/T.length;return T.reduce((z,he)=>Math.hypot(he[0]-O,he[1]-b)<Math.hypot(z[0]-O,z[1]-b)?he:z)},S=o.side!=="syd",D=R(S?.15:.85),se=R(S?.85:.15),Y=o.mode!=="forsvar",K=Math.min(Math.ceil(o.enemy/4),125),Q=[];for(let x=L.length-1;x>0;x--){let b=n()*(x+1)|0;[L[x],L[b]]=[L[b],L[x]]}let le=(D[1]+se[1])/2,Te=Math.sign(se[1]-D[1]),ue=(Y?L.filter(x=>Math.hypot(x[0]-se[0],x[1]-se[1])<700):L.filter(x=>(x[1]-le)*Te>0)).filter(x=>s.inKommune(x[0],x[1]));for(let x=Y?160:900;Q.length<K&&x>=20;x*=.75)for(let b of ue){if(Q.length>=K)break;Q.some(T=>Math.hypot(T[0]-b[0],T[1]-b[1])<x)||Q.push(b)}Q.length||Q.push(se);let Re=[],V=(x,b,T,O,z)=>{x==="enemy"&&Re.push({members:[],marching:!1,goal:null,quietT:-99,side:(Re.length%9-4)*35});let he=Math.ceil(T.length/O);T.forEach((k,_)=>{let ce=_%O,Le=_/O|0,[We,Be]=e.nearestFree(b[0]+(ce-(O-1)/2)*2.6,b[1]+(Le-(he-1)/2)*2.6),rt=v(x,We,Be,z+(x==="enemy"?[-.8,.8,0,0][_%4]:0),k);x==="enemy"&&Re[Re.length-1].members.push(rt)})},ne=Array.from({length:o.player},(x,b)=>b%12===3?"mortar":b%6===4?"mg":b%6===5?"sniper":"rifle");V("player",D,ne,10,Math.atan2(se[0]-D[0],se[1]-D[1])),Q.forEach((x,b)=>{let T=Math.floor(o.enemy/Q.length)+(b<o.enemy%Q.length?1:0),O=b%5===4?["rifle","rifle","mortar","mg"]:b%3===2?["rifle","rifle","sniper","mg"]:["rifle","rifle","rifle","mg"];V("enemy",x,Array.from({length:T},(z,he)=>O[he%4]),2,Math.atan2(D[0]-x[0],D[1]-x[1]))});let xe=zS(),Ae=[],j=[],_e=new tn(.09,.09,1),Pe=new Nt({color:new Ke("#ffe7a0").multiplyScalar(3.2),toneMapped:!1});function de(x,b,T,O,z,he){let k=Ae.find(_=>!_.mesh.visible);if(!k){if(Ae.length>60)return;k={mesh:new ct(_e,Pe)},i.add(k.mesh),Ae.push(k)}k.a=new U(x,b,T),k.b=new U(O,z,he),k.len=k.a.distanceTo(k.b),k.d=0,k.mesh.visible=!0,k.mesh.scale.set(1,1,Math.min(7,k.len)),k.mesh.position.copy(k.a),k.mesh.lookAt(k.b)}function Ce(x,b,T,O,z,he,k){let _=j.find(ce=>!ce.s.visible&&ce.additive===k);if(!_){if(j.length>80)return;let ce=new fs(new Wi({map:xe,transparent:!0,depthWrite:!1,blending:k?hs:Hi,toneMapped:!k}));i.add(ce),_={s:ce,additive:k},j.push(_)}_.s.material.color.set(O),k&&_.s.material.color.multiplyScalar(2.6),_.s.position.set(x,b,T),_.s.visible=!0,_.t=0,_.life=he,_.size=z}let Me=new ct(new oi(.75,1,40).rotateX(-Math.PI/2),new Nt({color:"#8dffb0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Me.position.y=.15,Me.renderOrder=3,i.add(Me);let P=1,G={combat:!0,fog:!0,fires:0,breaks:0,rallies:0,heard:0,ghosts:0},X=0,H=0,C=[];function ye(x,b,T,O){if(!C.length)return!1;let z=T-x,he=O-b,k=z*z+he*he;if(k<49)return!1;for(let _ of C){if(_.r<1.5)continue;let ce=Bn(((_.x-x)*z+(_.z-b)*he)/k,0,1),Le=x+z*ce-_.x,We=b+he*ce-_.z;if(Le*Le+We*We<_.r*_.r)return!0}return!1}let pe=(x,b,T,O)=>e.los(x,b,T,O)&&!ye(x,b,T,O),Z={x:0,z:0,d:300},q=(x,b)=>{let T=Math.max(380,Z.d*1.7);return Math.abs(x-Z.x)<T&&Math.abs(b-Z.z)<T},te=(x,b)=>{let T=(b-x)%(Math.PI*2);return T>Math.PI&&(T-=Math.PI*2),T<-Math.PI&&(T+=Math.PI*2),T},oe=US(),A=NS();function w(x,b){if(!b){x.ghost&&(x.ghost.visible=!1);return}x.ghost||(x.ghost=new fs(new Wi({map:oe,sizeAttenuation:!1,depthTest:!1,transparent:!0})),x.ghost.scale.setScalar(.03),x.ghost.renderOrder=19,i.add(x.ghost)),x.ghost.position.set(x.x,2,x.z),x.ghost.visible=!0,x.ghostT=H,G.ghosts++}let W=[];function ae(x,b){let T=W.find(O=>!O.s.visible);if(!T){if(W.length>24)return;T={s:new fs(new Wi({map:A,sizeAttenuation:!1,depthTest:!1,transparent:!0}))},T.s.renderOrder=19,i.add(T.s),W.push(T)}T.s.position.set(x,2,b),T.s.visible=!0,T.t=0}function J(x){if(x.team!=="enemy"||x.spotted||!G.fog||H-x.heardT<2.5)return;let b=S0*x.w.loud;for(let O of a)O.alive&&O.team==="player"&&(b=Math.min(b,Math.hypot(O.x-x.x,O.z-x.z)));if(b>=S0*x.w.loud)return;x.heardT=H,G.heard++;let T=b*.12;ae(x.x+(n()-.5)*2*T,x.z+(n()-.5)*2*T)}function ee(x){let b=x.moving?x.posture===2?.5:1:vS[x.posture];return b*=x.w.stealth,x.in&&(b*=.6),H-x.firedT<3&&(b=Math.max(b,x.w.loud)),b}function we(x,b){let T=r?r.coverToward(x.x,x.z,b.x,b.z):0;if(T<2){let O=b.x-x.x,z=b.z-x.z,he=Math.hypot(O,z)||1,k=O/he,_=z/he;for(let ce of[-.8,.8]){let Le=x.x-_*ce,We=x.z+k*ce;if(e.rayHit(Le,We,Le+k*4,We+_*4,0,0)<1){T=2;break}}}return T}function be(x,b,T,O=0){H-x.alertT>6&&(x.surpriseT=H),x.supp=Math.min(1,x.supp+b),x.lastIncoming=H,x.alertT=H;let z=Math.atan2(T.x-x.x,T.z-x.z);H-x.tA>4||Math.abs(te(x.dirA,z))<E0?(x.dirA=z,x.tA=H):(x.dirB=z,x.tB=H);let he=H-x.tA<4&&H-x.tB<4&&Math.abs(te(x.dirA,x.dirB))>E0,k=Math.abs(te(x.face,z)),_=k>Zf?2:k>Ao?1.4:1;x.threatDir=z,x.threatT=H,Ue(x,b*ES*_*(he?2:1)*(O?.6:1))}function Ue(x,b){if(x.broken||!x.alive||(x.shock+=b,x.shock<1))return;x.broken=!0,G.breaks++,Ki(x),x.target=null,x.queue.length=0,x.path=null,x.burst=0;let T=x.threatDir+Math.PI+(n()-.5),O=55+n()*25,[z,he]=e.nearestFree(x.x+Math.sin(T)*O,x.z+Math.cos(T)*O),k=e.findPath(x.x,x.z,z,he);k&&(x.path=k,x.pi=0)}function ke(x,b){x.selected!==b&&(x.selected=b,x.ring.material.color.set(b?"#ffffff":u[x.team].accentHex),x.ring.material.opacity=b?.95:.7,x.ring.scale.setScalar(b?1.25:1),x.marker.material.map=f(x),x.marker.scale.setScalar(b?.021:.017),x.cone.visible=b&&x.alive,x.in&&at(x))}function Se(x,b){for(let T of x)T.group=b,T.marker.material.map=f(T)}function Fe(x,b,T){for(let O of x)O.alive&&!O.broken&&(O.faceTo=O.baseFace=Math.atan2(b-O.x,T-O.z),O.threatT=-99)}function qe(x,b,T,O=!1,z=!1){if(x=x.filter(tt=>tt.alive&&!tt.broken),!x.length)return 0;for(let tt of x)Ki(tt),tt.mission=null;let he=tt=>O&&tt.dest&&(tt.path||tt.queue.length),k=tt=>he(tt)?tt.dest:[tt.x,tt.z],_=0,ce=0;for(let tt of x){let Lt=k(tt);_+=Lt[0],ce+=Lt[1]}_/=x.length,ce/=x.length;let Le=b-_,We=T-ce,Be=Math.hypot(Le,We)||1;Le/=Be,We/=Be;let rt=-We,xt=Le,je=Math.ceil(Math.sqrt(x.length*1.5)),ve=[...x].sort((tt,Lt)=>k(Lt)[0]*Le+k(Lt)[1]*We-(k(tt)[0]*Le+k(tt)[1]*We)),st=0,lt=new Map;for(let tt=0;tt*je<ve.length;tt++){let Lt=ve.slice(tt*je,(tt+1)*je).sort((Pt,Un)=>k(Pt)[0]*rt+k(Pt)[1]*xt-(k(Un)[0]*rt+k(Un)[1]*xt));Lt.forEach((Pt,Un)=>{let pi=(Un-(Lt.length-1)/2)*2.7,Hn=tt*2.7,[Vn,mi]=e.nearestFree(b+rt*pi-Le*Hn,T+xt*pi-We*Hn);if(he(Pt)){Pt.queue.push([Vn,mi,pi*.7]),Pt.dest=[Vn,mi],st++;return}let Rr=e.findPath(Pt.x,Pt.z,Vn,mi,{cache:lt,lane:pi*.7});Rr&&(Pt.path=Rr,Pt.pi=0,Pt.queue.length=0,Pt.dest=[Vn,mi],st++)})}return z||(Me.position.x=b,Me.position.z=T,P=0),st}let He=48,Ne=new Map,ot=(x,b)=>(x+512)*4096+b+512;for(let x of r.buildings){if(!x.o.windows)continue;let b=wn(x.p);for(let T=Math.floor(b.z0/He);T<=Math.floor(b.z1/He);T++)for(let O=Math.floor(b.x0/He);O<=Math.floor(b.x1/He);O++){let z=ot(O,T),he=Ne.get(z);he||Ne.set(z,he=[]),he.push(x)}}let Qe=x=>x.ruin?x.o.wallH*.6:x.o.wallH+(x.o.gabled?x.o.roofH:0);function $e(x,b,T){let O=Ne.get(ot(Math.floor(x/He),Math.floor(b/He)));if(O){for(let z of O)if(T<=Qe(z)&&dn(z.p,x,b))return z}return null}function $(x,b){if(b.y>-.001)return null;for(let T=60;T>=.5;T-=.5){let O=(T-x.y)/b.y;if(O<0)continue;let z=x.x+b.x*O,he=x.z+b.z*O,k=$e(z,he,T);if(k)return{b:k,x:z,z:he}}return null}let ze=x=>x.slots||(x.slots=Pm(x)),me=x=>e.nearestFree(x.wx+x.nx*1.6,x.wz+x.nz*1.6),Ee=new Fn(1,1),Ge=new Map;function Ve(x,b,T){let O=x+b+(T?1:0),z=Ge.get(O);if(z)return z;let he=document.createElement("canvas");he.width=64,he.height=72;let k=he.getContext("2d"),_=To[x];return k.fillStyle="#12171c",k.fillRect(0,0,64,72),k.fillStyle=_.Uniform,k.beginPath(),k.moveTo(8,72),k.quadraticCurveTo(10,48,32,46),k.quadraticCurveTo(54,48,56,72),k.fill(),k.fillStyle="#c9a17e",k.beginPath(),k.arc(32,34,10,0,7),k.fill(),k.fillStyle=_.Helmet,k.beginPath(),k.arc(32,31,13,Math.PI,0),k.fill(),k.fillRect(17,30,30,4),k.strokeStyle="#0c0f12",k.lineWidth=4,k.lineCap="round",k.beginPath(),k.moveTo(40,58),k.lineTo(60,44),k.stroke(),h[b]&&(k.fillStyle=h[b].color,k.fillRect(0,60,64,12)),k.strokeStyle=T?"#ffffff":_.Accent,k.lineWidth=T?9:7,k.strokeRect(0,0,64,72),z=new Kt(he),z.colorSpace=wt,Ge.set(O,z),z}function at(x){let b=x.in;x.decal||(x.decal=new ct(Ee,new Nt({toneMapped:!1})),i.add(x.decal)),x.decal.material.map=Ve(x.team,x.role,x.selected),x.decal.position.set(b.wx+b.nx*.07,b.y,b.wz+b.nz*.07),x.decal.rotation.y=Math.atan2(b.nx,b.nz),x.decal.scale.set(b.w*1.12,b.h*1.12,1),x.decal.visible=!0}let yt=new Nt({color:bc.player.accent,transparent:!0,opacity:.85,depthWrite:!1,side:Zt,toneMapped:!1});function Ft(x,b,T){let O=document.createElement("canvas");O.width=256,O.height=64;let z=O.getContext("2d"),he=92+(b?52:0)+(T?52:0),k=(256-he)/2;z.fillStyle="rgba(16,21,26,0.94)",z.strokeStyle=bc.player.accent,z.lineWidth=4,z.beginPath(),z.roundRect(k+2,6,he-4,52,26),z.fill(),z.stroke();let _=k+30;if(z.fillStyle=bc.player.accent,z.beginPath(),z.arc(_,27,9,Math.PI,0),z.fill(),z.fillRect(_-11,26,22,3),z.beginPath(),z.arc(_,33,6,0,Math.PI),z.fill(),z.beginPath(),z.moveTo(_-13,49),z.quadraticCurveTo(_-12,40,_,41),z.quadraticCurveTo(_+12,40,_+13,49),z.fill(),z.fillStyle="#ffffff",z.font="bold 28px Segoe UI, sans-serif",z.textAlign="left",z.textBaseline="middle",z.fillText(String(x),_+18,33),_=k+104,z.font="bold 20px Segoe UI, sans-serif",b&&(z.strokeStyle=h.mg.color,z.lineWidth=6,z.setLineDash([11,6]),z.beginPath(),z.arc(_,32,10,0,7),z.stroke(),z.setLineDash([]),z.fillText(String(b),_+17,33),_+=52),T){z.strokeStyle=h.sniper.color,z.lineWidth=5,z.beginPath();for(let[Le,We]of[[1,0],[-1,0],[0,1],[0,-1]])z.moveTo(_+Le*4,32+We*4),z.lineTo(_+Le*13,32+We*13);z.stroke(),z.fillText(String(T),_+17,33)}let ce=new Kt(O);return ce.colorSpace=wt,ce}function Mt(x){let b=[],T=x.p,O=T.length,z=.7;for(let k=0;k<O;k+=2){let _=(k+2)%O,ce=T[_]-T[k],Le=T[_+1]-T[k+1],We=Math.hypot(ce,Le);if(We<.05)continue;let Be=ce/We*z,rt=Le/We*z,xt=Le/We*z,je=-ce/We*z,ve=[T[k]-Be,T[k+1]-rt],st=[T[_]+Be,T[_+1]+rt];b.push(ve[0],.14,ve[1],st[0],.14,st[1],st[0]+xt,.14,st[1]+je,ve[0],.14,ve[1],st[0]+xt,.14,st[1]+je,ve[0]+xt,.14,ve[1]+je)}let he=new Rt;return he.setAttribute("position",new _t(b,3)),he}let Ln=[];function ti(x){let b=a.filter(he=>he.alive&&he.inB===x);if(!x.mark){if(!b.length)return;let he=Mt(x),k=new ct(he,yt);k.renderOrder=2;let _=new fs(new Wi({sizeAttenuation:!1,depthTest:!1,transparent:!0}));_.scale.set(.13,.0325,1),_.position.set(x.box.cx,Qe(x)+3,x.box.cz),_.renderOrder=21,i.add(k,_),x.mark={outline:k,badge:_,key:""},Ln.push(x)}if(x.mark.outline.visible=x.mark.badge.visible=b.length>0,!b.length)return;let T=b.filter(he=>he.role==="mg").length,O=b.filter(he=>he.role==="sniper").length,z=b.length+"/"+T+"/"+O;z!==x.mark.key&&(x.mark.key=z,x.mark.badge.material.map&&x.mark.badge.material.map.dispose(),x.mark.badge.material.map=Ft(b.length,T,O),x.mark.badge.material.needsUpdate=!0)}function Ks(x){let{b,slot:T}=x.enter;x.enter=null,x.in=T,x.inB=b,x.x=T.x,x.z=T.z,x.path=null,x.face=x.faceTo=x.baseFace=Math.atan2(T.nx,T.nz),x.body.visible=!1,x.ring.visible=!1,at(x),ti(b)}function Ki(x,b=!1){if(x.enter&&(x.enter.slot.taken=null,x.enter=null),!x.in)return;let T=x.in,O=x.inB;T.taken=null,x.in=null,x.inB=null,x.decal&&(x.decal.visible=!1),x.body.visible=!0,b||(x.ring.visible=!0,[x.x,x.z]=me(T)),ti(O)}function $i(x,b,T,O){if(x=x.filter(_=>_.alive&&!_.broken&&_.team==="player"),b.fire||b.burnt)return{sent:0,left:x.length,slots:0,fire:!!b.fire,burnt:!!b.burnt};let z=x.filter(_=>_.inB!==b&&!(_.enter&&_.enter.b===b)),he=ze(b).filter(_=>!_.taken).sort((_,ce)=>Math.hypot(_.wx-T,_.wz-O)-Math.hypot(ce.wx-T,ce.wz-O)),k=0;for(let _ of z){let ce=he[k];if(!ce)break;Ki(_);let[Le,We]=me(ce),Be=e.findPath(_.x,_.z,Le,We);if(!Be&&Math.hypot(_.x-Le,_.z-We)>4){he.splice(k,1);continue}ce.taken=_,_.enter={b,slot:ce},_.queue.length=0,_.dest=[Le,We],Be?(_.path=Be,_.pi=0):Ks(_),k++}return{sent:k,left:z.length-k,slots:ze(b).length}}let Ss=[],Li=[],$s=[],ws=Qm(i),Zi=M0(i),Zs=new Nt({color:"#0d0c0b",transparent:!0,opacity:.85,depthWrite:!1,side:Zt}),Js=new Nt({color:"#ff9d3c",transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,toneMapped:!1}),Ar=new Nt({color:"#ff9d3c",transparent:!0,opacity:.16,depthWrite:!1,depthTest:!1,toneMapped:!1}),Ji=new ct(new oi(.93,1,48).rotateX(-Math.PI/2),Js),ji=new ct(new po(.93,48).rotateX(-Math.PI/2),Ar),js=new ct(new oi(.992,1,96).rotateX(-Math.PI/2),new Nt({color:"#ff9d3c",transparent:!0,opacity:.45,depthWrite:!1,depthTest:!1,toneMapped:!1}));for(let x of[Ji,ji,js])x.position.y=.3,x.renderOrder=18,x.visible=!1,i.add(x);let I=x=>5+.03*x,ie=x=>x.filter(b=>b.alive&&!b.broken&&b.role==="mortar");function fe(x,b,T,O="mortar"){if(O!=="mortar"&&b!==void 0&&b!==null){let Le=O==="smoke",We=ad(x,b,T,O).length>0,Be=Le?Ro.r:hi.blast;Ji.visible=ji.visible=!0,js.visible=!1,Ji.position.set(b,.3,T),ji.position.set(b,.3,T),Ji.scale.setScalar(Be),ji.scale.setScalar(Be),Js.color.set(We?Le?"#dfe7ea":"#ff9d3c":"#ff4d3d"),Ar.color.copy(Js.color);return}let z=b==null?[]:ie(x);if(Ji.visible=ji.visible=js.visible=z.length>0,!z.length)return;let he=0,k=0,_=!1;for(let Le of z){he+=Le.x,k+=Le.z;let We=Math.hypot(Le.x-b,Le.z-T);We>=zt.min&&We<=zt.max&&!Le.in&&Le.ammo>0&&(_=!0)}he/=z.length,k/=z.length;let ce=I(Math.hypot(he-b,k-T))+zt.blast*.5;Ji.position.set(b,.3,T),ji.position.set(b,.3,T),Ji.scale.setScalar(ce),ji.scale.setScalar(ce),Js.color.set(_?"#ff9d3c":"#ff4d3d"),Ar.color.set(_?"#ff9d3c":"#ff4d3d"),js.position.set(he,.3,k),js.scale.setScalar(zt.max)}function ge(x,b,T){let O={firing:0,far:0,near:0,empty:0,housed:0};for(let z of ie(x)){let he=Math.hypot(z.x-b,z.z-T);z.in?O.housed++:z.ammo<=0?O.empty++:he>zt.max?O.far++:he<zt.min?O.near++:(z.mission={x:b,z:T,left:zt.salvo},z.path=null,z.queue.length=0,O.firing++)}return O}function re(x,b){let T=Math.hypot(b.x-x.x,b.z-x.z),O=I(T)*Math.sqrt(n()),z=n()*Math.PI*2;Ss.push({x:b.x+Math.sin(z)*O,z:b.z+Math.cos(z)*O,t:2.5+T/100,warned:!1}),x.ammo--,b.left--,x.mcool=zt.reload*(x.team==="enemy"?2:1),x.firedT=H,J(x);let he=(b.x-x.x)/(T||1),k=(b.z-x.z)/(T||1);Ce(x.x+he*1.6,2.2,x.z+k*1.6,"#ffd98a",4.5,.12,!0),Ce(x.x+he*1.6,2.4,x.z+k*1.6,"#b9b3a6",3.5,.9,!1),de(x.x+he*1.6,2.2,x.z+k*1.6,x.x+he*7,16,x.z+k*7)}let Oe=[],Ye=[0,1].map(()=>{let x=new pr("#ffb264",0,70,2);return x.userData.t=1,i.add(x),x}),nt=new oi(.86,1,40).rotateX(-Math.PI/2);function it(x,b,T,O,z){if(Ce(x,b+1,T,"#ffd27a",17*O,.3,!0),!q(x,T))return;let he=Ye.reduce((ce,Le)=>Le.userData.t>ce.userData.t?Le:ce);he.position.set(x,b+3,T),he.userData.t=0,he.userData.p=O;let k=Oe.find(ce=>!ce.m.visible);!k&&Oe.length<8&&(k={m:new ct(nt,new Nt({color:"#fff4dc",transparent:!0,opacity:0,depthWrite:!1}))},k.m.renderOrder=3,i.add(k.m),Oe.push(k)),k&&!z&&(k.m.visible=!0,k.m.position.set(x,.2,T),k.t=0,k.r=13*O);for(let ce=0;ce<7*O;ce++)pt.emit(_r,x+(n()-.5)*3*O,b+n()*.8,T+(n()-.5)*3*O,{w:(4+n()*3.5)*O,h:(5+n()*5)*O,life:.3+n()*.3,vy:3+n()*4});let _=z?An:Qi;for(let ce=0;ce<12*O;ce++){let Le=n()*6.283,We=(2+n()*7)*O;pt.emit(Ri,x+Math.cos(Le)*1.2,b+.4+n(),T+Math.sin(Le)*1.2,{w:(2.4+n()*2.6)*O,grow:2.6,life:2+n()*2.2,vx:Math.cos(Le)*We,vy:(4+n()*9)*O,vz:Math.sin(Le)*We,col:_,k:.85})}for(let ce=0;ce<5*O;ce++)pt.emit(Ri,x+(n()-.5)*2,b+1+n()*2,T+(n()-.5)*2,{w:(3.5+n()*3)*O,grow:2.4,life:4+n()*3,vy:2.5+n()*3,col:At,k:.8});for(let ce=0;ce<18*O;ce++){let Le=n()*6.283,We=4+n()*13;pt.emit(So,x,b+.5,T,{w:.2+n()*.25,life:.5+n()*.9,vx:Math.cos(Le)*We,vy:5+n()*12,vz:Math.sin(Le)*We,col:an})}}function ut(x,b){x.broken||(x.broken=new Set),!x.broken.has(b.key)&&(x.broken.add(b.key),Zi.glass(b.x,b.y,b.z,b.nx,b.nz,b.w,b.h,x))}function dt(x,b,T){let O=new Set;for(let z=Math.floor((b-T)/He);z<=Math.floor((b+T)/He);z++)for(let he=Math.floor((x-T)/He);he<=Math.floor((x+T)/He);he++)for(let k of Ne.get(ot(he,z))||[])if(!(O.has(k)||k.ruin)){O.add(k);for(let _ of Dm(k,x,b,T))ut(k,_)}}function et(x,b,T,O){let z=$e(x+T*.4,b+O*.4,0);if(!z||z.ruin)return;let he=cf(z,x,b);if(!he||Math.hypot(he.x-x,he.z-b)>1.2)return;let k=.35+n()*Math.min(z.o.wallH-.5,3),_=hf(z,he,k);_?ut(z,_):Zi.hole(he.x,k,he.z,he.nx,he.nz,.3+n()*.32,z)}function bt(x,b,T=gS){let O=$e(x,b,0),z=T.R,he=z*2.5,k=O?T.inside?1.2:Qe(O):.6;it(x,k,b,T.power,!!O&&!T.inside),!O&&!e.isBlocked(x,b)&&ws(x,b,T.crater[0]+n()*T.crater[1],n);for(let _ of a){if(!_.alive)continue;let ce=Math.hypot(_.x-x,_.z-b);if(ce>he)continue;let Le=_.in?_.inB===O?1:.2:O?.3:1;if(ce<z){let Be=(1-ce/z)*Le*(_.posture===2?.55:1);if(n()<Be*1.3){if(_.hp-=Be>.55?3:Be>.25?2:1,_.hp<=0){Nc(_,!1,{x,z:b,blast:T.power});continue}_.anim.flinch=1}}let We=Le*(1-ce/he);be(_,.7*We,{x,z:b}),Ue(_,.35*We)}if(O&&n()<T.fire&&It(O),dt(x,b,z*(T.inside?1:1.7)),!T.inside)for(let _ of r.scar(x,b,O?T.scar*.55:T.scar))xn.push({x:_.x,z:_.z,t:0,e:[0,0],seed:n()*9});l.onBlast&&l.onBlast(x,b,T.power)}function It(x,b=0){if(x.fire||x.burnt)return;let T=new fs(new Wi({map:xe,color:"#ff6a1a",transparent:!0,depthWrite:!1,blending:hs,toneMapped:!1}));T.position.set(x.box.cx,Qe(x)*.7,x.box.cz),i.add(T),x.fire={t:b,glow:T,size:Math.max(8,Math.min(40,Math.max(x.box.hu,x.box.hv)*2.2)),bb:wn(x.p),emit:[0,0,0,0]},Li.push(x),G.fires++;for(let O of a){if(!O.alive||(O.enter&&O.enter.b===x&&Ki(O),O.inB!==x))continue;let z=O.in;Ki(O);let[he,k]=e.nearestFree(O.x+z.nx*28+(n()-.5)*12,O.z+z.nz*28+(n()-.5)*12),_=e.findPath(O.x,O.z,he,k);_&&(O.path=_,O.pi=0,O.queue.length=0,O.dest=[he,k]),O.mission=null,Ue(O,.3)}}let pt=jm(i),gn=[0,1].map(()=>{let x=new pr("#ff7a2a",0,90,2);return i.add(x),x}),Et=.55;function Je(x,b){for(let T=0;T<5;T++){let O=b.x0+n()*(b.x1-b.x0),z=b.z0+n()*(b.z1-b.z0);if(dn(x.p,O,z))return[O,z]}return[x.box.cx,x.box.cz]}function di(x,b,T){let{o:O,box:z}=x;if(!O.gabled)return O.wallH+(O.parapet||0);let he=(b-z.cx)*z.vx+(T-z.cz)*z.vz;return O.wallH+O.roofH*Math.max(0,1-Math.abs(he)/Math.max(z.hv,.01))}let At=[.022,.02,.019],An=[.075,.07,.066],Qi=[.16,.135,.11],an=[1,.42,.08];function Qs(x){x.ruin=!0,Zi.clear(x),Mo(x,1),r.rebuildBuilding(x);let b=x.fire,T=x.o.wallH;for(let O=0;O<50;O++){let[z,he]=Je(x,b.bb);pt.emit(So,z,T*(.4+n()*.6),he,{w:.3+n()*.3,life:1.5+n()*2,vx:(n()-.5)*9,vy:6+n()*12,vz:(n()-.5)*9,col:an})}for(let O=0;O<16;O++){let[z,he]=Je(x,b.bb),k=z-x.box.cx,_=he-x.box.cz,ce=Math.hypot(k,_)||1;pt.emit(Ri,z,1+n()*2,he,{w:5+n()*4,grow:2.2,life:4+n()*3,vx:k/ce*5,vy:1.5+n()*2,vz:_/ce*5,col:Qi,k:.8})}for(let O=0;O<18;O++){let[z,he]=Je(x,b.bb);pt.emit(_r,z,.3,he,{w:3+n()*3,h:9+n()*6,life:.8+n()*.6,vy:3+n()*3})}}function Bt(x,b){let T=x.fire,O=x.o,z=Math.min(1,T.t/6)*Math.min(1,(zt.burn-T.t)/10),he=!!x.ruin,k=Math.sqrt(Math.max(1,x.area)/90),_=T.emit,ce=he?O.wallH*.5:Qe(x);for(_[0]+=b*(8+9*k)*z*(he?.8:1);_[0]>=1;){_[0]--;let[Be,rt]=Je(x,T.bb),xt=he?n()*O.wallH*.35:di(x,Be,rt)-.6-n()*.8,je=(3.2+n()*3)*Math.min(1.6,.75+k*.35)*(.55+.45*z)*(he?.7:1);pt.emit(_r,Be,xt,rt,{w:je,h:je*(1.5+n()*.9),life:.8+n()*.7,vy:1.2+n()*2})}let Le=ze(x);if(!he&&Le.length&&T.t>3)for(_[1]+=b*Le.length*.9*z;_[1]>=1;){_[1]--;let Be=Le[n()*Le.length|0];pt.emit(_r,Be.wx+Be.nx*.2,Be.y-Be.h*.45,Be.wz+Be.nz*.2,{w:Be.w*(.8+n()*.5),h:2.6+n()*1.6,life:.6+n()*.5,vx:Be.nx*1.2,vy:1.6+n(),vz:Be.nz*1.2,drag:1.5})}let We=Math.max(0,(T.t-zt.burn*.75)/(zt.burn*.25));for(_[2]+=b*(2.2+2.6*k)*Math.max(.3,z);_[2]>=1;){_[2]--;let[Be,rt]=Je(x,T.bb),xt=(5+n()*4)*Math.min(1.8,.8+k*.3),je=At.map((ve,st)=>ve+(An[st]-ve)*We);pt.emit(Ri,Be,ce+1+n()*2,rt,{w:xt,grow:3.2,life:8+n()*4,vy:4+n()*3,col:je,k:.9-.3*We})}for(_[3]+=b*(3+3*k)*z;_[3]>=1;){_[3]--;let[Be,rt]=Je(x,T.bb);pt.emit(So,Be,ce,rt,{w:.22+n()*.2,life:1.5+n()*2,vx:(n()-.5)*2,vy:4+n()*6,vz:(n()-.5)*2,col:an})}}let xn=[],Di=[],Dn=new Ct({vertexColors:!0,roughness:.6,metalness:.2}),Ui=new Nt({color:"#e8eef0",transparent:!0,opacity:.2,depthWrite:!1}),Ni=new oi(.965,1,56).rotateX(-Math.PI/2),za=[.4,.41,.41],cg=(x,b,T,O)=>a.some(z=>z.alive&&z.team===x&&(z.x-b)**2+(z.z-T)**2<O*O);function ad(x,b,T,O){let z=O==="smoke",he=z?Ro.range:hi.range,k=z?3:hi.min;return x.filter(_=>_.alive&&!_.broken&&(z?_.smokes:_.frags)>0&&H-_.grenT>1.5).map(_=>[Math.hypot(_.x-b,_.z-T),_]).filter(([_])=>_>=k&&_<=he).sort((_,ce)=>_[0]-ce[0]).map(([,_])=>_)}function Uc(x,b,T,O){let z=Math.hypot(b-x.x,T-x.z)||1,he=.5+z*.045;b+=(n()-.5)*2*he,T+=(n()-.5)*2*he;let k=(b-x.x)/z,_=(T-x.z)/z,ce=!1,Le=e.rayHit(x.x,x.z,b,T,x.in?1.3:.4,0);if(Le<1){let rt=x.x+(b-x.x)*Le,xt=x.z+(T-x.z)*Le,je=$e(rt+k*.5,xt+_*.5,0);je&&!je.ruin&&!je.fire&&$e(b,T,0)===je&&Le*z<24?(ce=!0,b=rt+k*Math.min(2.2,z*(1-Le)),T=xt+_*Math.min(2.2,z*(1-Le)),et(rt,xt,k,_)):(b=rt-k*1.3,T=xt-_*1.3)}let We=Math.hypot(b-x.x,T-x.z),Be=Di.find(rt=>!rt.live&&rt.kind===O);return Be||(Be={mesh:new ct(r.props[O==="smoke"?"smoke_can":"grenade"],Dn),kind:O},Be.mesh.scale.setScalar(3.2),Be.mesh.castShadow=!0,i.add(Be.mesh),Di.push(Be)),Be.mesh.visible=!1,Object.assign(Be,{ax:x.x+k*.6,az:x.z+_*.6,bx:b,bz:T,t:-.28,T:.55+We/30,h:1.6+We*.17,fuse:O==="smoke"?.25:.45+n()*.4,inside:ce,team:x.team,live:!0}),O==="smoke"?x.smokes--:x.frags--,x.grenT=H,x.anim.throw=1,x.cool=Math.max(x.cool,1.1),x.moving||(x.faceTo=Math.atan2(k,_)),!0}function hg(x,b,T,O){let z=x.filter(_=>_.alive&&!_.broken&&(O==="smoke"?_.smokes:_.frags)>0).length,he=ad(x,b,T,O),k=0;for(let _ of he.slice(0,O==="smoke"?1:2))Uc(_,b,T,O)&&k++;return{thrown:k,have:z,near:he.length}}function ld(x,b,T=0){let O=new ct(Ni,Ui);O.position.set(x,.16,b),O.renderOrder=2,O.scale.setScalar(.01),i.add(O),C.push({x,z:b,t:T,r:0,e:0,ring:O})}function ug(x){for(let b of Di){if(!b.live||(b.t+=x,b.t<0))continue;let T=Math.min(1,b.t/b.T);b.mesh.visible=!0,b.mesh.position.set(b.ax+(b.bx-b.ax)*T,2.3*(1-T)+.16*T+4*b.h*T*(1-T),b.az+(b.bz-b.az)*T),T<1&&(b.mesh.rotation.x+=x*11,b.mesh.rotation.z+=x*7),b.t>=b.T+b.fuse&&(b.live=!1,b.mesh.visible=!1,b.kind==="smoke"?(ld(b.bx,b.bz),Ce(b.bx,.8,b.bz,"#e9eef0",3,.5,!1)):bt(b.bx,b.bz,{...xS,inside:b.inside}))}for(let b=C.length-1;b>=0;b--){let T=C[b],O=Ro;if(T.t+=x,T.t>=O.life){i.remove(T.ring),C.splice(b,1);continue}let z=Math.min(1,T.t/O.grow)*Math.min(1,(O.life-T.t)/O.fade);for(T.r=O.r*z,T.ring.scale.setScalar(Math.max(.01,T.r)),T.e+=x*(T.t<3?16:9)*Math.max(.25,z);T.e>=1;){T.e--;let he=n()*6.283,k=Math.sqrt(n())*T.r*.78;pt.emit(Ri,T.x+Math.cos(he)*k,.8+n()*2.4,T.z+Math.sin(he)*k,{w:5+n()*4.5,grow:.9,life:5.5+n()*3,vx:Math.cos(he)*.5,vy:.5+n()*.7,vz:Math.sin(he)*.5,col:za,k:.86})}}for(let b=xn.length-1;b>=0;b--){let T=xn[b];if(T.t+=x,T.t>46){xn.splice(b,1);continue}if(!q(T.x,T.z))continue;let O=Math.min(1,T.t/2)*Math.min(1,(46-T.t)/14);for(T.e[0]+=x*7*O,T.e[1]+=x*2.2*Math.max(.35,O);T.e[0]>=1;)T.e[0]--,pt.emit(_r,T.x+(n()-.5)*2.4,.7+n()*.6,T.z+(n()-.5)*2.4,{w:1.5+n()*1.6,h:2.6+n()*2.2,life:.6+n()*.5,vy:1.2+n()*1.5});for(;T.e[1]>=1;)T.e[1]--,pt.emit(Ri,T.x+(n()-.5)*1.5,2+n(),T.z+(n()-.5)*1.5,{w:2.6+n()*2,grow:3,life:6+n()*3,vy:3+n()*2,col:At,k:.85})}for(let b of Oe)if(b.m.visible){if(b.t+=x*2.6,b.t>=1){b.m.visible=!1;continue}b.m.scale.setScalar(1+b.r*Math.sqrt(b.t)),b.m.material.opacity=.5*(1-b.t)*(1-b.t)}for(let b of Ye)b.userData.t=Math.min(1,b.userData.t+x*4.5),b.intensity=1500*(b.userData.p||1)*(1-b.userData.t)**2}function fg(){let x=[];for(let b of Li)x.push({x:b.box.cx,y:Qe(b)*.6,z:b.box.cz,size:b.fire.size,k:Math.min(1,b.fire.t/6)*Math.min(1,(zt.burn-b.fire.t)/10)});for(let b of xn)x.push({x:b.x,y:1.5,z:b.z,size:6,k:Math.min(1,b.t/2)*Math.min(1,(46-b.t)/14)});return x.filter(b=>b.k>.05).sort((b,T)=>Math.hypot(b.x-Z.x,b.z-Z.z)-Math.hypot(T.x-Z.x,T.z-Z.z))}function dg(x,b,T,O){ug(x);for(let k=Ss.length-1;k>=0;k--){let _=Ss[k];_.t-=x,!_.warned&&_.t<.35&&(_.warned=!0,de(_.x+3,46,_.z-3,_.x,.5,_.z)),_.t<=0&&(Ss.splice(k,1),bt(_.x,_.z))}let z=Math.max(350,b*1.6);for(let k=Li.length-1;k>=0;k--){let _=Li[k],ce=_.fire;ce.t+=x;let Le=Math.min(1,ce.t/6)*Math.min(1,(zt.burn-ce.t)/10);ce.glow.scale.setScalar(ce.size*1.1*(.85+.12*Math.sin(H*9+k)+.08*Math.sin(H*23))*Math.max(.2,Le)),ce.glow.material.opacity=.32*Le;let We=Math.min(1,ce.t/(zt.burn*Et));!_.ruin&&We-(_.char||0)>.02&&Mo(_,We),!_.ruin&&ce.t>=zt.burn*Et&&(Qs(_),ce.glow.position.y=_.o.wallH*.4),Math.abs(_.box.cx-T)<z&&Math.abs(_.box.cz-O)<z&&Bt(_,x),ce.t>=zt.burn&&(i.remove(ce.glow),ce.glow.material.dispose(),_.fire=null,_.burnt=!0,Li.splice(k,1),$s.push(_),_.soot=new ct(Mt(_),Zs),_.soot.renderOrder=2,i.add(_.soot))}let he=Li.slice().sort((k,_)=>Math.hypot(k.box.cx-T,k.box.cz-O)-Math.hypot(_.box.cx-T,_.box.cz-O));gn.forEach((k,_)=>{let ce=he[_];if(!ce){k.intensity=0;return}let Le=ce.fire,We=Math.min(1,Le.t/6)*Math.min(1,(zt.burn-Le.t)/10);k.position.set(ce.box.cx,Qe(ce)+7,ce.box.cz),k.intensity=(110+4*Le.size)*We*(.8+.14*Math.sin(H*11+_*2)+.08*Math.sin(H*29))});for(let k of $s){if(Math.abs(k.box.cx-T)>z||Math.abs(k.box.cz-O)>z||n()>x*1.6)continue;let[_,ce]=Je(k,k.bb||(k.bb=wn(k.p)));pt.emit(Ri,_,1+n()*2,ce,{w:3+n()*3,grow:2.5,life:7+n()*3,vy:1.8+n(),col:An,k:.45}),n()<.3&&pt.emit(So,_,.5,ce,{w:.2,life:1+n(),vy:1+n()*2,col:an})}pt.update(x,H)}let pg=0;function mg(){if(!Y||!Re.length)return;let x=Re[pg++%Re.length],b=x.members.filter(je=>je.alive&&!je.broken);if(!b.length)return;if(b.some(je=>je.target)){if(x.quietT=H,x.marching){for(let je of b)je.path=null,je.queue.length=0;x.marching=!1}return}if(H-x.quietT<4)return;let T=0,O=0,z=0;for(let je of a)je.alive&&je.team==="player"&&(T+=je.x,O+=je.z,z++);if(!z)return;T/=z,O/=z;let he=0,k=0;for(let je of b)he+=je.x,k+=je.z;he/=b.length,k/=b.length;let _=T-he,ce=O-k,Le=Math.hypot(_,ce)||1,We=Math.min(1,Le/300),Be=T-ce/Le*x.side*We,rt=O+_/Le*x.side*We,xt=b.some(je=>je.path);if(!(xt&&x.goal&&Math.hypot(x.goal[0]-Be,x.goal[1]-rt)<120)){if(!xt&&Math.hypot(Be-he,rt-k)<30){x.marching=!1;return}qe(b,Be,rt,!1,!0)&&(x.marching=!0,x.goal=[Be,rt])}}function gg(x,b,T=0,O=0){Z.x=T,Z.z=O,Z.d=b,x>0&&(mg(),dg(x,b,T,O));let z=Math.max(200,b*1.3);if(H+=x,X-=x,X<=0){X=.25;for(let _ of a){if(!_.alive)continue;let ce=ee(_),Le=H-_.firedT<3,We=!1;for(let Be of a){if(Be.team===_.team||!Be.alive)continue;let rt=Math.max(15,Be.w.sight*ce),xt=_.x-Be.x,je=_.z-Be.z,ve=xt*xt+je*je;if(ve>=rt*rt)continue;let st=Math.abs(te(Be.face,Math.atan2(xt,je))),lt=bS[st<Ao?0:st<Zf?1:2];Le&&(lt=Math.max(lt,.5)),Be.broken&&(lt*=.5);let tt=Math.max(15,rt*lt);if(ve<tt*tt&&pe(Be.x,Be.z,_.x,_.z)){We=!0;break}}_.team==="enemy"&&G.fog&&(We?w(_,!1):_.spotted&&w(_,!0)),_.spotted=We}}let he=hc(330,520,b);for(let _ of Ln)_.mark.badge.material.opacity=1-he,_.mark.badge.visible=_.mark.outline.visible&&he<.98;for(let _ of a){if(!_.alive){if(_.fall<1){_.fall=Math.min(1,_.fall+x*(_.throwH?1.15:1.55));let ve=_.fall,st=.82,lt=Math.min(1,(ve/st)**2)*(ve>st?1-.07*Math.sin(Math.PI*(ve-st)/(1-st)):1),tt=_.anim,Lt=_.deadKind||0;if(tt.move=0,tt.aim*=1-ve,tt.flinch=0,tt.throw=0,tt.prone=_.deadProne,_.deadProne)_.body.rotation.x=0,_.body.rotation.z=lt*_.deadRoll*1.35,_.body.position.y=lt*.12;else if(Lt===2){tt.kneel=Math.max(tt.kneel,Math.min(1,ve*3.2));let Pt=Math.max(0,(ve-.22)/.78),Un=Math.min(1,(Pt/st)**2)*(Pt>st?1-.07*Math.sin(Math.PI*(Pt-st)/(1-st)):1);_.body.rotation.x=.22*Un,_.body.rotation.z=Un*_.deadRoll*1.47,_.body.position.y=Un*.3}else tt.kneel*=1-ve,_.body.rotation.x=(Lt===1?1.5:-1.5)*lt,_.body.rotation.z=.12*lt*_.deadRoll,_.body.position.y=lt*(Lt===1?.26:.4);if(_.throwH){let Pt=1-(1-ve)*(1-ve);_.body.position.x=_.throwX*Pt,_.body.position.z=_.throwZ*Pt,_.body.position.y+=_.throwH*Math.sin(Math.PI*Math.min(1,ve*1.15)),_.body.rotation.y=_.deadFace+_.spin*Pt}_.rig&&g0(_.rig,tt,ve,Lt,_.deadRoll),_.fall>=1&&(_.throwH&&(_.x+=_.throwX,_.z+=_.throwZ,_.body.position.x=_.body.position.z=0,_.throwH=0,_.g.position.set(_.x,0,_.z)),Mg(_))}else _.pool&&_.pool.scale.x<_.poolSize&&_.pool.scale.setScalar(Math.min(_.poolSize,_.pool.scale.x+x*.12));continue}let ce=_.w;H-_.lastIncoming>1.2&&(_.supp=Math.max(0,_.supp-.14*x)),_.broken?!_.path&&H-_.lastIncoming>6&&(_.broken=!1,_.shock=.5,G.rallies++):H-_.lastIncoming>3&&(_.shock=Math.max(0,_.shock-.04*x));let Le=_.supp>=_S;_.team==="enemy"&&(_.stance=_.target||_.supp>.2?_.hp<=1?2:1:0);let We=_.broken?_.path?0:2:Le?2:_.stance,Be=_.anim.prone>.5?2:_.anim.kneel>.5&&!_.moving?1:0;_.posture=Be,_.moving=!1;let rt=0;if(_.path){rt=(_.broken?_.speed*1.15:We===2?PS:_.speed*(1-.3*_.supp))*x,_.chk||(_.chk={x:_.x,z:_.z,want:0,t:0,n:0});let ve=_.chk;ve.want+=rt,ve.t+=x,ve.t>=1&&(Math.hypot(_.x-ve.x,_.z-ve.z)<ve.want*.3?ve.n++:ve.n=0,ve.n>=2&&(_.passT=H+2.5),ve.n>=4&&Math.hypot(_.dest?_.dest[0]-_.x:0,_.dest?_.dest[1]-_.z:0)<6&&!_.queue.length&&!_.enter&&(_.path=null,ve.n=0),ve.x=_.x,ve.z=_.z,ve.want=0,ve.t=0)}else _.chk&&(_.chk.n=0);if(_.path){for(;_.path&&rt>0;){let ve=_.path[_.pi],st=ve[0]-_.x,lt=ve[1]-_.z,tt=Math.hypot(st,lt);if(tt<=rt){if(_.x=ve[0],_.z=ve[1],rt-=tt,++_.pi>=_.path.length){_.path=null;let Lt=_.queue.shift();if(Lt){let Pt=e.findPath(_.x,_.z,Lt[0],Lt[1],{lane:Lt[2]});Pt&&(_.path=Pt,_.pi=0)}}}else _.x+=st/tt*rt,_.z+=lt/tt*rt,_.faceTo=Math.atan2(st,lt),rt=0}_.moving=!0,!_.path&&_.enter&&Ks(_)}_.still=_.moving?0:_.still+x;let xt=!1;if(G.combat&&!_.broken){if(_.scan-=x,_.scan<=0){_.scan=.3;let ve=null,st=ce.range;for(let lt of a){if(!lt.alive||lt.team===_.team||!lt.spotted)continue;let tt=Math.hypot(lt.x-_.x,lt.z-_.z);tt<st&&pe(_.x,_.z,lt.x,lt.z)&&(st=tt,ve=lt)}ve&&ve!==_.target&&Math.abs(te(_.face,Math.atan2(ve.x-_.x,ve.z-_.z)))>Ao&&(_.cool=Math.max(_.cool,.8)),_.target=ve}if(_.target&&!_.target.alive&&(_.target=null),_.cool-=x,_.target){let ve=_.target;_.alertT=H;let st=Math.atan2(ve.x-_.x,ve.z-_.z),lt=Math.hypot(ve.x-_.x,ve.z-_.z),tt=_.hold&&lt>MS&&_.supp<.2,Lt=H-_.surpriseT<Jf,Pt=(ce.moveFire||!_.moving)&&_.still>=ce.setup;if(xt=!tt&&(ce.moveFire||!_.moving),!_.moving&&!tt&&(_.faceTo=st),_.cool<=0&&!pe(_.x,_.z,ve.x,ve.z))_.target=null,_.scan=0;else if(x>0&&_.cool<=0&&!tt&&!Lt&&Pt&&_.frags>0&&lt<hi.range&&lt>hi.min&&H-_.grenT>hi.cool&&H-ve.grenIn>3.5&&Be<2&&(ve.in||ve.posture===2||we(ve,_)===2)&&n()<.45&&!cg(_.team,ve.x,ve.z,hi.blast+2.5))Uc(_,ve.in?ve.x-ve.in.nx*1.2:ve.x,ve.in?ve.z-ve.in.nz*1.2:ve.z,"frag"),ve.grenIn=H;else if(x>0&&_.cool<=0&&!tt&&!Lt&&Pt&&(_.moving||Math.abs(te(_.face,st))<.35)){_.burst<=0&&(_.burst=ce.burst[0]+Math.floor(n()*(ce.burst[1]-ce.burst[0]+1))),_.burst--,_.cool=(_.burst>0?ce.rate:ce.gap[0]+n()*(ce.gap[1]-ce.gap[0]))*(1+1.5*_.supp),_.anim.kick=_.role==="sniper"?.09:.05,_.firedT=H;let[Un,pi]=LS[Be],Hn=_.x+Math.sin(st)*pi-Math.cos(st)*.15,Vn=_.z+Math.cos(st)*pi+Math.sin(st)*.15,mi=Un*Mc,Rr=ve.posture??0,Cr=we(ve,_),ud=H-ve.alertT>6||H-ve.surpriseT<Jf?2.2:1,fd=Math.abs(te(ve.face,Math.atan2(_.x-ve.x,_.z-ve.z))),wg=fd>Zf?1.5:fd>Ao?1.2:1;if(J(_),!_.in){let kt=st-1.5+(n()-.5),Oi=.7+n()*.9;Zi.casing(_.x+Math.sin(kt)*Oi,_.z+Math.cos(kt)*Oi,n()*6.283)}let Eg=ce.acc*(_.moving?.4:IS[Be])*(_.role==="mg"&&Be===2?1.4:1)*(ve.moving?.7:1)*RS[Rr]*yS[Cr]*(1-.4*(lt/ce.range))*(1-.8*_.supp)*ud*wg,zc=n()<Math.min(.9,Eg),dd=ce.supp*(Cr?.6:1)*(ud>1?1.6:1)*(zc?1.5:1),pd=SS*ce.loud;for(let kt of a){if(kt===ve||!kt.alive||kt.team!==ve.team)continue;let Oi=kt.x-ve.x,er=kt.z-ve.z;Oi*Oi+er*er<ce.suppR*ce.suppR?be(kt,dd*.5,_,Cr):kt.team==="enemy"&&!kt.target&&H-kt.lastIncoming>4&&(kt.x-_.x)**2+(kt.z-_.z)**2<pd*pd&&(kt.threatDir=Math.atan2(_.x-kt.x,_.z-kt.z)+(n()-.5)*.5,H-kt.threatT>10?kt.threatT=H+1:H>=kt.threatT&&(kt.threatT=H))}if(be(ve,dd,_,Cr),zc&&Ue(ve,TS),zc)de(Hn,mi,Vn,ve.x,T0[Rr]*Mc,ve.z),ve.hp-=ce.dmg,Ce(ve.x,T0[Rr]*Mc,ve.z,"#b9aa92",2.2,.35,!1),ve.in&&n()<.5&&et(ve.in.wx+(n()-.5)*.6,ve.in.wz+(n()-.5)*.6,-ve.in.nx,-ve.in.nz),ve.hp<=0?Nc(ve,!1,_):ve.anim.flinch=1;else if(Cr&&n()<.6){let kt=1.2+n()*1.6,Oi=ve.x-Math.sin(st)*kt+(n()-.5)*1.2,er=ve.z-Math.cos(st)*kt+(n()-.5)*1.2;de(Hn,mi,Vn,Oi,.9,er),Ce(Oi,1,er,Cr===1?"#6f8f4a":"#cfcbc2",2,.4,!1),ve.in&&et(ve.in.wx+ve.in.nz*(n()-.5)*3,ve.in.wz-ve.in.nx*(n()-.5)*3,-ve.in.nx,-ve.in.nz)}else{let kt=1.5+lt*.03,Oi=(n()-.5)*kt*2,er=(n()-.5)*kt*2,md=4+n()*14,Oo=ve.x+Oi+Math.sin(st)*md,Fo=ve.z+er+Math.cos(st)*md,Bo=e.rayHit(_.x,_.z,Oo,Fo,1,0);if(Bo<1){let Oc=_.x+(Oo-_.x)*Bo,Fc=_.z+(Fo-_.z)*Bo,gd=Math.max(.4,mi*(1-Bo)+.1*Bo);de(Hn,mi,Vn,Oc,gd,Fc),Ce(Oc,gd,Fc,"#c9c2b4",2,.4,!1),et(Oc,Fc,Math.sin(st),Math.cos(st))}else de(Hn,mi,Vn,Oo,.1,Fo),e.isBlocked(Oo,Fo)||Ce(Oo,.4,Fo,"#a89b84",2.6,.55,!1)}Ce(Hn,mi,Vn,"#ffd98a",_.role==="mg"?3:2.4,.07,!0)}}else _.burst=0}else _.target=null;if(_.team==="enemy"&&_.smokes>0&&_.supp>.45&&!_.in&&!_.broken&&x>0&&H-_.grenT>5&&H-_.threatT<3&&H>=_.threatT&&n()<x*.1){let ve=_.x+Math.sin(_.threatDir)*13,st=_.z+Math.cos(_.threatDir)*13;!C.some(lt=>Math.hypot(lt.x-ve,lt.z-st)<26)&&!Di.some(lt=>lt.live&&lt.kind==="smoke"&&Math.hypot(lt.bx-ve,lt.bz-st)<26)&&Uc(_,ve,st,"smoke")}if(_.role==="mortar"){if(_.mcool-=x,_.tube&&(_.tube.visible=!_.moving&&_.still>.6&&!_.in,_.tube.rotation.y=_.face),_.team==="enemy"&&!_.mission&&_.mcool<=0&&!_.moving&&G.combat&&!_.broken){_.mcool=2;let st=null,lt=zt.max;for(let tt of a){if(!tt.alive||tt.team!=="player"||!tt.spotted)continue;let Lt=Math.hypot(tt.x-_.x,tt.z-_.z);Lt>zt.min&&Lt<lt&&(lt=Lt,st=tt)}st&&(_.mission={x:st.x,z:st.z,left:1})}let ve=_.mission;ve&&(_.in||_.broken||_.ammo<=0||ve.left<=0)?_.mission=null:ve&&!_.moving&&(_.faceTo=Math.atan2(ve.x-_.x,ve.z-_.z),_.still>=zt.setup&&_.mcool<=0&&x>0&&G.combat&&re(_,ve))}!_.target&&!_.moving&&!_.broken&&(H>=_.threatT&&H-_.threatT<10&&H-_.surpriseT>=Jf?(_.faceTo=_.threatDir,_.team==="enemy"&&(_.baseFace=_.threatDir)):_.team==="enemy"&&(_.faceTo=_.baseFace+Math.sin(H*.3+_.sweep)*.5)),_.in&&!_.target&&H-_.threatT>=10&&(_.faceTo=Math.atan2(_.in.nx,_.in.nz)),_.face+=Bn(te(_.face,_.faceTo),-x*9,x*9),_.body.rotation.y=_.face;let je=_.anim;_.moving&&(je.phase+=x*10.5),je.kneel+=((We===1?1:0)-je.kneel)*Math.min(1,x*7),je.prone+=((We===2?1:0)-je.prone)*Math.min(1,x*(Le?7:4.5)),je.move+=((_.moving?1:0)-je.move)*Math.min(1,x*9),je.aim+=((xt?1:0)-je.aim)*Math.min(1,x*7),_.suppRing.visible=_.supp>.05||_.broken,_.suppRing.visible&&(_.suppRing.material.opacity=_.broken?.95:.25+.7*_.supp,_.suppRing.material.color.set(_.broken?"#ff4d8d":Le?"#ff7a2a":"#ffd23d")),_.cone.rotation.y=_.face,je.kick*=Math.exp(-x*22),je.flinch*=Math.exp(-x*6),je.throw>0&&(je.throw=Math.max(0,je.throw-x*1.7)),_.rig&&Math.abs(_.x-T)<z&&Math.abs(_.z-O)<z&&yc(_.rig,je)}let k=_=>{if(!_.path||!_.moving)return null;let ce=_.path[_.pi],Le=ce[0]-_.x,We=ce[1]-_.z,Be=Math.hypot(Le,We);return Be>.001?[Le/Be,We/Be]:null};for(let _=0;_<a.length;_++){let ce=a[_];if(!ce.alive||ce.in||ce.passT>H)continue;let Le=k(ce);for(let We=_+1;We<a.length;We++){let Be=a[We];if(!Be.alive||Be.in||Be.passT>H)continue;let rt=Be.x-ce.x,xt=Be.z-ce.z,je=rt*rt+xt*xt;if(je>1.7)continue;if(je<1e-6){let Vn=n()*6.283;rt=Math.cos(Vn)*.01,xt=Math.sin(Vn)*.01,je=1e-4}let ve=Math.sqrt(je),st=(1.3-ve)/ve*Math.min(1,x*8);if(st<=0)continue;let lt=k(Be),tt=Le&&!lt?.2:!Le&&lt?.8:.5,Lt=ce.x-rt*st*tt,Pt=ce.z-xt*st*tt,Un=Be.x+rt*st*(1-tt),pi=Be.z+xt*st*(1-tt),Hn=1.6*x;Le&&Le[0]*rt+Le[1]*xt>0&&(Lt+=Le[1]*Hn,Pt-=Le[0]*Hn),lt&&-(lt[0]*rt+lt[1]*xt)>0&&(Un+=lt[1]*Hn,pi-=lt[0]*Hn),e.isBlocked(Lt,Pt)||(ce.x=Lt,ce.z=Pt),e.isBlocked(Un,pi)||(Be.x=Un,Be.z=pi)}}for(let _ of a)_.g.position.set(_.x,0,_.z),_.g.visible=_.team==="player"||!G.fog||_.spotted,_.marker.material.opacity=_.alive?he:0,_.marker.visible=_.alive&&he>.01;for(let _ of a){if(!_.ghost||!_.ghost.visible)continue;let ce=(H-_.ghostT)/wS;ce>=1||!G.fog?_.ghost.visible=!1:_.ghost.material.opacity=.9*(1-ce*ce)}for(let _ of W){if(!_.s.visible)continue;_.t+=x;let ce=_.t/6;if(ce>=1){_.s.visible=!1;continue}_.s.scale.setScalar(.022+.03*Math.min(1,_.t*1.5)),_.s.material.opacity=1-ce*ce}for(let _ of Ae)if(_.mesh.visible){if(_.d+=x*420,_.d>=_.len){_.mesh.visible=!1;continue}_.mesh.position.lerpVectors(_.a,_.b,_.d/_.len)}for(let _ of j){if(!_.s.visible)continue;_.t+=x;let ce=_.t/_.life;if(ce>=1){_.s.visible=!1;continue}_.s.scale.setScalar(_.size*(_.additive?1:.5+ce)),_.s.material.opacity=(_.additive?1:.55)*(1-ce),_.additive||(_.s.position.y+=x*1.2)}P<1&&(P=Math.min(1,P+x*1.6),Me.scale.setScalar(1+P*3.5),Me.material.opacity=(1-P)*.9)}function xg(x,b){for(let T of x)T.alive&&(T.stance=b)}function _g(x,b){for(let T of x)T.alive&&(T.hold=b)}let cd=new Map;function hd(x){let b=cd.get(x);return b||(b=x.clone(),b.color=new Ke("#6e6a66"),b.roughness=1,cd.set(x,b)),b}let yg=new po(1,20).rotateX(-Math.PI/2),vg=new Nt({color:"#3a0d0b",transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Oa=new U;function Mg(x){if(x.pool)return;let b=x.rig&&x.rig.n.torso;b?b.getWorldPosition(Oa):Oa.set(x.x,0,x.z),x.pool=new ct(yg,vg),x.pool.position.set(Oa.x,.06,Oa.z),x.pool.scale.set(.3,1,.3),x.pool.rotation.y=n()*6,x.poolSize=.9+n()*.5,x.pool.renderOrder=1,i.add(x.pool)}function Nc(x,b=!1,T=null){if(x.alive=!1,x.mission=null,x.tube&&(x.tube.visible=!1),Ki(x,!0),x.deadProne=x.anim.prone>.5?1:0,x.deadRoll=n()<.5?-1:1,x.deadKind=0,x.deadFace=x.face,x.throwX=x.throwZ=x.throwH=0,x.spin=0,T&&!x.deadProne){let O=te(x.face,Math.atan2(T.x-x.x,T.z-x.z)),z=Math.abs(O);if(x.deadKind=z<1?0:z>2.2?1:2,x.deadKind===2?x.deadRoll=O>0?1:-1:(x.anim.kneel>.5||n()<.22)&&(x.deadKind=2),T.blast){let he=Math.hypot(x.x-T.x,x.z-T.z)||1,k=T.blast*(2+n()*3)*Bn(1.15-he/10,.25,1),_=(x.x-T.x)/he*k,ce=(x.z-T.z)/he*k;!x.inB&&!e.isBlocked(x.x+_,x.z+ce)&&e.rayHit(x.x,x.z,x.x+_,x.z+ce,0,0)>=1&&(x.throwX=_,x.throwZ=ce,x.throwH=.6+k*.4,x.spin=(n()-.5)*5,x.deadKind=n()<.5?0:1)}}if(x.rig&&x.rig.root.traverse(O=>{O.isMesh&&(O.material=hd(O.material))}),x.path=null,x.target=null,x.queue.length=0,x.broken=!1,x.cone.visible=!1,w(x,!1),!b)for(let O of a)O!==x&&O.team===x.team&&(O.x-x.x)**2+(O.z-x.z)**2<w0*w0&&Ue(O,AS);x.spotted=!0,x.suppRing.visible=!1,ke(x,!1),x.ring.visible=!1,x.marker.visible=!1}let zi=x=>Math.round(x*10)/10;function bg(){let x=new Map(r.buildings.map((b,T)=>[b,T]));return{v:1,now:H,state:{...G},units:a.map(b=>{let T={x:zi(b.x),z:zi(b.z),f:Math.round(b.face*100)/100,hp:b.hp,a:b.alive?1:0};if(!b.alive)return T.dp=b.deadProne,T.dr=b.deadRoll,b.deadKind&&(T.dk=b.deadKind),T;T.gr=[b.frags,b.smokes],b.group&&(T.g=b.group),b.stance&&(T.st=b.stance),b.hold&&(T.h=1),b.role==="mortar"&&(T.am=b.ammo),b.broken&&(T.br=1),b.shock>.01&&(T.sh=Math.round(b.shock*100)/100),b.supp>.01&&(T.su=Math.round(b.supp*100)/100),b.path&&b.dest&&(T.d=b.dest.map(zi)),b.queue.length&&(T.q=b.queue.map(z=>z.map(zi))),b.mission&&(T.m=[zi(b.mission.x),zi(b.mission.z),b.mission.left]);let O=b.in?{b:b.inB,s:b.in}:b.enter?{b:b.enter.b,s:b.enter.slot}:null;return O&&(T.in=[x.get(O.b),ze(O.b).indexOf(O.s),b.in?1:0]),T}),burning:Li.map(b=>[x.get(b),Math.round(b.fire.t*10)/10]),burnt:$s.map(b=>x.get(b)),craters:ws.save(),scars:r.saveScars(),marks:Zi.save(),smokes:C.map(b=>[zi(b.x),zi(b.z),zi(b.t)]),squads:Re.map(b=>b.marching&&b.goal?b.goal.map(zi):0)}}function Sg(x){if(!x||x.v!==1||!x.units||x.units.length!==a.length)return!1;H=x.now||0;let b=r.buildings;for(let T of x.burnt||[]){let O=b[T];O&&(O.ruin=!0,O.burnt=!0,O.char=1,$s.push(O),O.soot=new ct(Mt(O),Zs),O.soot.renderOrder=2,i.add(O.soot),r.rebuildBuilding(O))}for(let[T,O]of x.burning||[]){let z=b[T];z&&(It(z,O),O>=zt.burn*Et?(z.ruin=!0,Mo(z,1),r.rebuildBuilding(z),z.fire.glow.position.y=z.o.wallH*.4):Mo(z,Math.min(1,O/(zt.burn*Et))))}ws.load(x.craters||[]),r.loadScars(x.scars||[]);for(let T of x.smokes||[])ld(T[0],T[1],T[2]);Zi.load(x.marks||{},(T,O,z,he)=>{let k=$e(T-Math.sin(he)*.5,z-Math.cos(he)*.5,0);if(k&&x.marks.g){let _=cf(k,T,z),ce=_&&hf(k,_,O);ce&&(k.broken||(k.broken=new Set)).add(ce.key)}return k}),x.units.forEach((T,O)=>{let z=a[O];if(z.x=T.x,z.z=T.z,z.face=z.faceTo=z.baseFace=T.f,z.body.rotation.y=T.f,z.hp=T.hp,!T.a){z.anim.prone=T.dp,Nc(z,!0),z.deadProne=T.dp,z.deadRoll=T.dr,z.deadKind=T.dk||0,z.fall=.97;return}if(z.group=T.g||0,z.stance=T.st||0,z.hold=!!T.h,z.broken=!!T.br,z.shock=T.sh||0,z.supp=T.su||0,T.am!==void 0&&(z.ammo=T.am),T.gr&&(z.frags=T.gr[0],z.smokes=T.gr[1]),z.group&&Se([z],z.group),z.stance===2?z.anim.prone=1:z.stance===1&&(z.anim.kneel=1),T.m&&(z.mission={x:T.m[0],z:T.m[1],left:T.m[2]}),T.in&&b[T.in[0]]&&!b[T.in[0]].fire&&!b[T.in[0]].burnt){let he=b[T.in[0]],k=ze(he)[T.in[1]];if(k&&!k.taken){if(k.taken=z,z.enter={b:he,slot:k},T.in[2]){Ks(z);return}let[_,ce]=me(k),Le=e.findPath(z.x,z.z,_,ce);z.dest=[_,ce],Le?(z.path=Le,z.pi=0):Ks(z);return}}if(T.q&&(z.queue=T.q),T.d){let he=e.findPath(z.x,z.z,T.d[0],T.d[1]);he&&(z.path=he,z.pi=0,z.dest=T.d)}}),(x.squads||[]).forEach((T,O)=>{T&&Re[O]&&(Re[O].goal=T,Re[O].marching=!0)});for(let T of["combat","fog","fires","breaks","rallies","heard","ghosts"])T in(x.state||{})&&(G[T]=x.state[T]);return!0}return Object.assign(l,{units:a,update:gg,order:qe,garrison:$i,pickBuilding:$,aim:fe,fireMission:ge,throwOrder:hg,heat:fg,ignite:It,explode:bt,face:Fe,setSelected:ke,setStance:xg,setHold:_g,setGroup:Se,setModel:M,state:G,start:D,save:bg,load:Sg}),l}var Sc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OS=new zs(-1,1,1,-1,0,1),jf=class extends Rt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},FS=new jf,Co=class{constructor(e){this._mesh=new ct(FS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Io=class extends Ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xo.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Co(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Aa=class extends Ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wc=class extends Ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ie);this._width=n.width,this._height=n.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Io(Sc),this.copyPass.material.blending=ki,this.clock=new Ql}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(o instanceof Aa?n=!0:o instanceof wc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tc=class extends Ii{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var C0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Po=class i extends Ii{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new fn(r,o,{type:Yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new fn(r,o,{type:Yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=C0;this.highPassUniforms=xo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Sc;this.copyUniforms=xo.clone(h.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ke,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new Co(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Po.BlurDirectionX=new Ie(1,0);Po.BlurDirectionY=new Ie(0,1);var Ra=4,BS={uniforms:{tDiffuse:{value:null},res:{value:new Ie(1,1)},time:{value:0},exposure:{value:1},tilt:{value:0},heat:{value:Array.from({length:Ra},()=>new Tt(0,0,0,0))},flash:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec2 res;
uniform float time, exposure, tilt, flash;
uniform vec4 heat[${Ra}];      // midte (sk\xE6rm 0..1), radius, styrke
varying vec2 vUv;

vec3 acesFit(vec3 v) { vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 c) {
  const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  return clamp(outM * acesFit(inM * (c * exposure / 0.6)), 0.0, 1.0);
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

void main() {
  vec2 uv = vUv;
  float aspect = res.x / res.y;
  // varmedis: luften b\xF8lger i en s\xF8jle over hver brand
  for (int i = 0; i < ${Ra}; i++) {
    vec4 h = heat[i];
    if (h.w <= 0.0) continue;
    vec2 d = (uv - h.xy) * vec2(aspect, 1.0);
    d.y -= h.z * 0.7;
    float m = smoothstep(h.z * 1.5, 0.0, length(d * vec2(1.0, 0.55))) * h.w;
    uv += m * 0.0032 * vec2(sin(uv.y * 190.0 - time * 11.0 + uv.x * 40.0), cos(uv.x * 150.0 + time * 8.0));
  }
  vec3 col = texture2D(tDiffuse, uv).rgb;
  // uskarphed mod sk\xE6rmens top og bund
  float blur = tilt * smoothstep(0.27, 0.5, abs(vUv.y - 0.5));
  if (blur > 0.25) {
    vec2 px = blur / res;
    col *= 0.2;
    col += 0.1 * (texture2D(tDiffuse, uv + px * vec2(1.0, 0.0)).rgb + texture2D(tDiffuse, uv + px * vec2(-1.0, 0.0)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.0, 1.0)).rgb + texture2D(tDiffuse, uv + px * vec2(0.0, -1.0)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.7, 0.7)).rgb + texture2D(tDiffuse, uv + px * vec2(-0.7, 0.7)).rgb
      + texture2D(tDiffuse, uv + px * vec2(0.7, -0.7)).rgb + texture2D(tDiffuse, uv + px * vec2(-0.7, -0.7)).rgb);
  }
  col *= 1.0 + flash;
  col = aces(col);
  // farvetoning: lidt mere kontrast og m\xE6tning, varme lys og k\xF8lige skygger
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.04);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.16);
  col *= mix(vec3(0.95, 0.985, 1.06), vec3(1.035, 1.0, 0.95), smoothstep(0.05, 0.75, l));
  // m\xF8rke hj\xF8rner og korn
  vec2 q = vUv - 0.5;
  col *= 1.0 - 0.42 * smoothstep(0.42, 0.95, length(q * vec2(1.0, 0.85)) * 1.25);
  col += (hash(vUv * res + fract(time) * 61.0) - 0.5) * 0.022;
  col = mix(col * 12.92, 1.055 * pow(max(col, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, col));
  gl_FragColor = vec4(col, 1.0);
}`};function I0(i,e,t){let n=i.getDrawingBufferSize(new Ie),s=new fn(n.x,n.y,{type:Yn,samples:4}),r=new Ec(i,s);r.addPass(new Tc(e,t));let o=new Po(new Ie(n.x,n.y),.42,.55,1.25);r.addPass(o);let a=new Io(BS);a.material.toneMapped=!1,r.addPass(a);let l=a.uniforms;l.res.value.copy(n);let c=new U,h=0;return{setSize(){i.getDrawingBufferSize(n),r.setSize(n.x,n.y),l.res.value.copy(n)},render(u,f,d,m=[]){l.time.value=f,l.exposure.value=i.toneMappingExposure,l.tilt.value=2.3*(n.y/1080)*(1-oc.smoothstep(d,90,420)),h=Math.max(0,h-u*4),l.flash.value=h;let y=0;for(let g of m){if(y>=Ra)break;if(c.set(g.x,g.y,g.z).project(t),c.z>1||Math.abs(c.x)>1.3||Math.abs(c.y)>1.3)continue;let p=g.size/d*1.1;l.heat.value[y++].set(c.x*.5+.5,c.y*.5+.5,p,g.k)}for(;y<Ra;y++)l.heat.value[y].w=0;r.render(u)},flash(u){h=Math.max(h,u)}}}var Mr=window.MAP_DATA,Pn=vm(Mr),ft=new URLSearchParams(location.search),k0=Kn(20261206),un=new Pl({antialias:!0,powerPreference:"high-performance"});un.setPixelRatio(Math.min(window.devicePixelRatio,1.5));un.setSize(window.innerWidth,window.innerHeight);un.shadowMap.enabled=!0;un.shadowMap.type=nc;un.toneMapping=Gu;un.toneMappingExposure=1;document.getElementById("view").appendChild(un.domElement);var bs=un.domElement,Ys=new Ll;Ys.background=new Ke("#171b20");var Tn=new en(30,window.innerWidth/window.innerHeight,4,4e4);Ys.add(new $l("#cfe0ff","#6f6a58",1.05));var on=new go("#ffeacc",3.6),Ia=new U(-.62,.6,.5).normalize();on.castShadow=!0;var P0=parseInt(ft.get("sm")??"2048");on.shadow.mapSize.set(P0,P0);ft.has("st")&&(un.shadowMap.type=[Wp,tc,nc,yi][+ft.get("st")]);on.shadow.bias=parseFloat(ft.get("sb")??"-0.00012");on.shadow.normalBias=.12;on.shadow.radius=2.5;Ys.add(on,on.target);var Er=Zm(Ys,Mr,Pn,un,k0),H0=new ct(new tn(Pn.w,60,Pn.h),new Ct({color:"#2b2622",roughness:1}));H0.position.set(Pn.cx,-30.6,Pn.cz);Ys.add(H0);var Ic=Jm(Pn,Mr,Er.buildings),L0=(i,e)=>{let t=parseInt(ft.get(i)??"");return Number.isFinite(t)?Bn(t,1,500):e},Pc="wg-save",V0=["debug","auto","house","swap","blasts","burn"].some(i=>ft.has(i))&&!ft.has("keep"),ui=null;if(!V0)try{ui=JSON.parse(localStorage.getItem(Pc)||"null")}catch{}var D0=(i,e)=>ft.has(i)||!ui?ft.get(i):ui.counts[e],jn={player:ft.has("egne")||!ui?L0("egne",100):ui.counts.player,enemy:ft.has("fjender")||!ui?L0("fjender",100):ui.counts.enemy,side:D0("start","side")==="syd"?"syd":"nord",mode:D0("fjende","mode")==="forsvar"?"forsvar":"angreb"},Ze=R0(Ys,Ic,Mr,k0,Pn,Er,jn),kS=ui&&["player","enemy","side","mode"].every(i=>ui.counts[i]===jn[i]),G0=kS&&Ze.load(ui.battle);{let i=S=>document.getElementById(S),e=i("setup"),t=i("nOwn"),n=i("nFoe"),s=i("nOwnR"),r=i("nFoeR"),o=jn.side,a=jn.mode,l=(S,D)=>Bn(parseInt(S)||D,1,500);t.value=s.value=jn.player,n.value=r.value=jn.enemy;for(let[S,D]of[[t,s],[n,r]])S.addEventListener("input",()=>{D.value=S.value}),D.addEventListener("input",()=>{S.value=D.value});i("sumOwn").textContent=jn.player,i("sumFoe").textContent=jn.enemy,i("sumText").textContent=`\xB7 du i ${jn.side} \xB7 fjenden ${jn.mode==="forsvar"?"forsvarer":"angriber"}`,i("setupToggle").addEventListener("click",()=>e.classList.toggle("open")),ft.has("menu")&&e.classList.add("open");let c=1/0,h=-1/0,u=1/0,f=-1/0;for(let S of Mr.boundary)for(let D=0;D<S.length;D+=2)c=Math.min(c,S[D]),h=Math.max(h,S[D]),u=Math.min(u,S[D+1]),f=Math.max(f,S[D+1]);let d=420,m=h-c+d*2,y=f-u+d*2,g=(u+f)/2,p=Mr.boundary.map(S=>{let D=Math.max(1,Math.floor(S.length/2/240)),se="";for(let Y=0;Y<S.length;Y+=2*D)se+=(se?"L":"M")+Math.round(S[Y])+" "+Math.round(S[Y+1]);return se+"Z"}).join(""),E=S=>{let D=u+(f-u)*S,se=0,Y=0;for(let K of Mr.boundary)for(let Q=0;Q<K.length;Q+=2)Math.abs(K[Q+1]-D)<(f-u)*.1&&(se+=K[Q],Y++);return[Y?se/Y:(c+h)/2,D]},v=E(.15),M=E(.85);i("minimap").innerHTML=`<svg viewBox="${c-d} ${u-d} ${m} ${y}"><defs><marker id="mh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8f84"/></marker></defs><path class="land" d="${p}"/><rect class="half" data-side="nord" x="${c-d}" y="${u-d}" width="${m}" height="${g-u+d}"/><rect class="half" data-side="syd" x="${c-d}" y="${g}" width="${m}" height="${f-g+d}"/><text x="${c-d+120}" y="${u-d+640}">N</text><text x="${c-d+120}" y="${f+d-160}">S</text><line class="march" stroke="#ff8f84" stroke-width="110" stroke-dasharray="260 200" marker-end="url(#mh)"/><circle class="guard" r="900" fill="rgba(255,143,132,0.12)" stroke="#ff8f84" stroke-width="80" stroke-dasharray="220 180"/><circle class="dot foe" r="330" fill="#ff8f84" stroke="#10151a" stroke-width="90"/><circle class="dot own" r="330" fill="#8dc4ff" stroke="#10151a" stroke-width="90"/></svg>`;let F=i("minimap").firstChild,L=S=>F.querySelector(S),N=()=>{let S=o==="syd"?M:v,D=o==="syd"?v:M;L(".dot.own").setAttribute("cx",S[0]),L(".dot.own").setAttribute("cy",S[1]),L(".dot.foe").setAttribute("cx",D[0]),L(".dot.foe").setAttribute("cy",D[1]),L(".guard").setAttribute("cx",D[0]),L(".guard").setAttribute("cy",D[1]),L(".guard").style.display=a==="forsvar"?"":"none";let se=L(".march"),Y=.82;se.setAttribute("x1",D[0]),se.setAttribute("y1",D[1]+Math.sign(S[1]-D[1])*500),se.setAttribute("x2",D[0]+(S[0]-D[0])*Y),se.setAttribute("y2",D[1]+(S[1]-D[1])*Y),se.style.display=a==="forsvar"?"none":"",e.querySelectorAll("[data-side]").forEach(K=>K.classList.toggle("on",K.dataset.side===o)),e.querySelectorAll("[data-mode]").forEach(K=>K.classList.toggle("on",K.dataset.mode===a)),i("sideText").textContent=o==="syd"?"Du starter i syd":"Du starter i nord"};N();let B=()=>{sg=!0;try{localStorage.removeItem(Pc)}catch{}let S=new URLSearchParams(location.search);S.set("egne",l(t.value,jn.player)),S.set("fjender",l(n.value,jn.enemy)),S.set("start",o),S.set("fjende",a),location.search=S.toString()};e.addEventListener("click",S=>{let D=S.target.closest("[data-side], [data-mode], [data-step]");if(D){if(D.dataset.side&&(o=D.dataset.side),D.dataset.mode&&(a=D.dataset.mode),D.dataset.step){let se=i(D.dataset.for);se.value=l(Math.round((l(se.value,1)+ +D.dataset.step)/10)*10,1),i(D.dataset.for+"R").value=se.value}N()}}),i("restart").addEventListener("click",B),e.addEventListener("keydown",S=>{S.code==="Enter"&&S.target.tagName==="INPUT"&&B(),S.stopPropagation()}),e.addEventListener("keyup",S=>S.stopPropagation());let R=i("help");try{localStorage.getItem("wg-help")==="0"&&R.classList.add("closed")}catch{}i("helpToggle").addEventListener("click",()=>{let S=R.classList.toggle("closed");try{localStorage.setItem("wg-help",S?"0":"1")}catch{}})}var Ot=Ze.units.filter(i=>i.team==="player"),rd=I0(un,Ys,Tn);un.info.autoReset=!1;var Ms=!0;try{Ms=localStorage.getItem("wg-fx")!=="0"}catch{}ft.has("fx")&&(Ms=ft.get("fx")!=="0");ft.has("nohud")&&document.body.classList.add("nohud");var Do=0;Ze.onBlast=(i,e,t)=>{let n=t*Bn(1-Math.hypot(i-De.x,e-De.z)/(De.dist*1.5+80),0,1);Do=Math.min(1.3,Do+n*.9),rd.flash(n*.3)};var W0={buildings:Er.buildings.length,...Ic.stats()},De={x:Ze.start[0],z:Ze.start[1],dist:parseFloat(ft.get("zoom")??"260"),want:0,yaw:parseFloat(ft.get("yaw")??"0"),wantYaw:0};G0&&ui.cam&&!ft.has("x")&&Object.assign(De,ui.cam);ft.has("x")&&(De.x=parseFloat(ft.get("x")));ft.has("z")&&(De.z=parseFloat(ft.get("z")));De.want=De.dist;De.wantYaw=De.yaw;var HS=38,VS=Math.max(Pn.w,Pn.h)*1.9,La=i=>Bn(i,Pn.x0,Pn.x1),Da=i=>Bn(i,Pn.z0,Pn.z1);function Rc(){let i=ym(47,70,hc(60,1e3,De.dist))*(Math.PI/180),e=Math.cos(i)*De.dist;Tn.position.set(De.x+Math.sin(De.yaw)*e,Math.sin(i)*De.dist,De.z+Math.cos(De.yaw)*e),Tn.lookAt(De.x,0,De.z);let t=Math.max(4,De.dist*.08);Math.abs(Tn.near-t)>t*.2&&(Tn.near=t,Tn.updateProjectionMatrix()),Tn.updateMatrixWorld()}var td=new U().crossVectors(new U(0,1,0),Ia).normalize(),U0=new U().crossVectors(Ia,td).normalize(),qs=new U,nd=0;function GS(){on.castShadow=De.dist<2800;let i=Bn(De.dist*.8,60,760),e=60*Math.pow(1.3,Math.ceil(Math.log(i/60)/Math.log(1.3))),t=on.shadow.camera;e!==nd&&(nd=e,t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.near=10,t.far=3200,t.updateProjectionMatrix());let n=e*2/on.shadow.mapSize.x;qs.set(De.x,0,De.z);let s=Math.round(qs.dot(td)/n)*n,r=Math.round(qs.dot(U0)/n)*n,o=qs.dot(Ia);on.target.position.set(0,0,0).addScaledVector(td,s).addScaledVector(U0,r).addScaledVector(Ia,o),on.position.copy(on.target.position).addScaledVector(Ia,1500)}var No=new ec,WS=new vi(new U(0,1,0),0),N0=new Ie;function Pi(i,e){N0.set(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),No.setFromCamera(N0,Tn);let t=new U;return No.ray.intersectPlane(WS,t)?t:null}function z0(i){return qs.set(i.x,1.2,i.z).project(Tn),[(qs.x+1)*.5*window.innerWidth,(1-qs.y)*.5*window.innerHeight,qs.z<1]}var X0=document.getElementById("selbox"),Na=document.getElementById("sel"),mn=()=>Ot.filter(i=>i.selected),q0=[...document.querySelectorAll("#stance button")].slice(0,3);function Y0(i){Ze.setStance(mn(),i),fi()}q0.forEach((i,e)=>i.addEventListener("click",()=>Y0(e)));var K0=document.getElementById("hold");function $0(){let i=mn();Ze.setHold(i,!(i.length&&i.every(e=>e.hold))),fi()}K0.addEventListener("click",$0);var br={mortar:document.getElementById("mortar"),frag:document.getElementById("frag"),smoke:document.getElementById("smoke")},XS=br.mortar,Z0={mortar:i=>i.alive&&i.role==="mortar",frag:i=>i.alive&&i.frags>0,smoke:i=>i.alive&&i.smokes>0},qS={mortar:`V\xE6lg m\xE5l: klik p\xE5 kortet (${zt.min}\u2013${zt.max} m). Granaterne lander tilf\xE6ldigt i cirklen. Esc fortryder.`,frag:`H\xE5ndgranat: klik p\xE5 et m\xE5l h\xF8jst ${hi.range} m fra de valgte soldater. Den kan kastes ind ad vinduet p\xE5 et hus t\xE6t p\xE5. Esc fortryder.`,smoke:`R\xF8g: klik hvor r\xF8gen skal ligge (h\xF8jst ${Ro.range} m v\xE6k). Ingen kan se eller skyde gennem skyen. Esc fortryder.`},Qt=null;function Sr(i){Qt=i&&mn().some(Z0[i])?i:null;for(let e in br)br[e].classList.toggle("on",Qt===e);if(bs.style.cursor="",Qt){let e=Pi(zo.x,zo.y);Ze.aim(mn(),e?.x,e?.z,Qt),Na.textContent=qS[Qt]}else Ze.aim([]),fi()}for(let i in br)br[i].addEventListener("click",()=>Sr(Qt===i?null:i));function YS(i,e){if(Qt==="mortar")return KS(i,e);let t=Qt==="smoke",n=t?"r\xF8ggranat":"h\xE5ndgranat",s=t?null:Ze.pickBuilding(No.ray.origin,No.ray.direction),r=Ze.throwOrder(mn(),s?s.x:i.x,s?s.z:i.z,Qt);(!e||!r.thrown)&&Sr(null),Na.textContent=r.thrown?`${r.thrown} ${n}${r.thrown>1?"er":""} kastet`:r.have?`Ingen af de valgte kan kaste dertil (h\xF8jst ${t?Ro.range:hi.range} m${t?"":`, mindst ${hi.min} m`})`:`De valgte har ingen ${n}er tilbage`,setTimeout(()=>{Qt||fi()},3e3)}function KS(i,e){let t=Ze.fireMission(mn(),i.x,i.z);(!e||!t.firing)&&Sr(null);let n=t.far?"m\xE5let er for langt v\xE6k":t.near?"m\xE5let er for t\xE6t p\xE5":t.housed?"morterer kan ikke skyde inde fra et hus":t.empty?"ikke flere granater":"";Na.textContent=t.firing?`${t.firing} ${t.firing===1?"morter":"morterer"} skyder${n?` \u2013 resten kan ikke: ${n}`:""}`:`Ingen morterer kan skyde: ${n}`,setTimeout(()=>{Qt||fi()},3e3)}function fi(){let i=mn().length,e=Ot.filter(u=>u.alive).length,t=mn(),n=i&&t.every(u=>u.stance===t[0].stance)?` (${A0[t[0].stance]})`:"",s=Object.keys(Xs).map(u=>[t.filter(f=>f.role===u).length,Xs[u].name]).filter(([u])=>u).map(([u,f])=>`${u} ${f}`).join(", "),r=t.filter(u=>u.supp>=.65&&!u.broken).length,o=t.filter(u=>u.broken).length,a=i>0&&t.every(u=>u.hold),l=t.filter(u=>u.in).length,c=t.filter(u=>u.role==="mortar"),h=c.reduce((u,f)=>u+f.ammo,0);XS.classList.toggle("none",!c.length);for(let[u,f]of[["frag","frags"],["smoke","smokes"]]){let d=t.reduce((m,y)=>m+(y.alive?y[f]:0),0);br[u].classList.toggle("none",!d),br[u].querySelector(".cnt").textContent=d||""}if(Qt&&!t.some(Z0[Qt]))return Sr(null);Qt||(Na.textContent=i?`${s}${n}${a?" \xB7 holder ilden":""}${r?` \xB7 ${r} nedk\xE6mpet`:""}${o?` \xB7 ${o} p\xE5 flugt`:""}${l?` \xB7 ${l} i hus`:""}${c.length?` \xB7 ${h} granater`:""} \u2013 h\xF8jreklik for at flytte`:`${e} soldater \u2013 klik p\xE5 en soldat, eller hold Shift og tr\xE6k en ramme`),K0.classList.toggle("on",a),q0.forEach((u,f)=>u.classList.toggle("on",i>0&&t.every(d=>d.stance===f))),ZS()}function wr(i,e){if(!e)for(let t of Ot)Ze.setSelected(t,!1);for(let t of i)Ze.setSelected(t,!0);fi()}var od=document.getElementById("groups"),ei=document.getElementById("compose"),$S={rifle:"R",mg:"M",sniper:"F",mortar:"Mo"},Lc=i=>Ot.filter(e=>e.alive&&e.group===i),O0="";function ZS(){let i=mn(),e=[];for(let n=1;n<=9;n++){let s=Lc(n);if(!s.length)continue;let r=Object.keys(Xs).map(l=>[s.filter(c=>c.role===l).length,$S[l]]).filter(([l])=>l).map(([l,c])=>l+c).join(" "),o=i.length===s.length&&s.every(l=>l.selected),a=s.filter(l=>l.broken).length;e.push([n,r,o,a])}let t=JSON.stringify(e)+(i.length>0);t!==O0&&(O0=t,od.innerHTML=e.map(([n,s,r,o])=>`<span class="chip${r?" on":""}${o?" fled":""}" data-n="${n}"><b>${n}</b><span>${s}</span><i data-add="${n}" title="L\xE6g de valgte soldater i gruppe ${n}">+</i><i data-del="${n}" title="Opl\xF8s gruppe ${n}">\xD7</i></span>`).join("")+'<span class="chip new" id="newgroup" title="Sammens\xE6t en gruppe">+ Ny gruppe</span>')}function J0(i,e){let t=Lc(i);return t.length&&wr(t,e),t}function j0(i){i.length&&(De.x=La(i.reduce((e,t)=>e+t.x,0)/i.length),De.z=Da(i.reduce((e,t)=>e+t.z,0)/i.length))}function Cc(i,e,t){t||Ze.setGroup(Ot.filter(n=>n.group===i),0),Ze.setGroup(e,i),fi()}var JS=()=>{for(let i=1;i<=9;i++)if(!Lc(i).length)return i;return 9};od.addEventListener("click",i=>{let e=i.target;if(e.dataset.add)return Cc(+e.dataset.add,mn(),!0);if(e.dataset.del)return Ze.setGroup(Ot.filter(n=>n.group===+e.dataset.del),0),fi();if(e.closest("#newgroup"))return Q0();let t=e.closest(".chip");t&&J0(+t.dataset.n,i.shiftKey)});od.addEventListener("dblclick",i=>{let e=i.target.closest(".chip[data-n]");e&&j0(Lc(+e.dataset.n))});var Ac=[];function Q0(i){let e=Ot.filter(s=>s.alive&&!s.group&&!s.broken),t=mn().filter(s=>!s.broken);i??=t.length&&t.every(s=>!s.group)?"sel":"free",i==="sel"&&!t.length&&(i="free"),Ac=i==="sel"?t:e,Ac.sort((s,r)=>Math.hypot(s.x-De.x,s.z-De.z)-Math.hypot(r.x-De.x,r.z-De.z));let n=JS();ei.innerHTML=`<b>Ny gruppe</b><select class="src" data-src><option value="free"${i==="free"?" selected":""}>fra soldater uden gruppe (${e.length})</option>`+(t.length?`<option value="sel"${i==="sel"?" selected":""}>fra de valgte soldater (${t.length})</option>`:"")+"</select>"+Object.keys(Xs).map(s=>{let r=Ac.filter(o=>o.role===s).length;return`<label>${Xs[s].name}<input type="number" data-role="${s}" min="0" max="${r}" value="0"><em>af ${r}</em></label>`}).join("")+`<label>tast<select data-key>${[1,2,3,4,5,6,7,8,9].map(s=>`<option${s===n?" selected":""}>${s}</option>`).join("")}</select><em></em></label><div><button data-ok>Opret</button><button data-cancel>Luk</button></div>`,ei.style.display="block",ei.querySelector("input").select()}ei.addEventListener("change",i=>{i.target.dataset.src!==void 0&&Q0(i.target.value)});ei.addEventListener("click",i=>{if(i.target.dataset.cancel!==void 0&&(ei.style.display="none"),i.target.dataset.ok===void 0)return;let e=[];for(let t of ei.querySelectorAll("input")){let n=Bn(parseInt(t.value)||0,0,+t.max);e.push(...Ac.filter(s=>s.alive&&s.role===t.dataset.role).slice(0,n))}ei.style.display="none",e.length&&(Cc(+ei.querySelector("[data-key]").value,e,!1),wr(e,!1))});ei.addEventListener("keydown",i=>{i.code==="Enter"&&ei.querySelector("[data-ok]").click(),i.code==="Escape"&&(ei.style.display="none"),i.stopPropagation()});ei.addEventListener("keyup",i=>i.stopPropagation());var Uo=!1,Tr=(i,e,t)=>{i.querySelector("em").textContent=e,i.classList.toggle("off",!t)},eg=document.getElementById("pause");function tg(){Uo=!Uo,Tr(eg,Uo?"til":"fra",Uo)}eg.addEventListener("click",tg);var Lo=1,F0=document.getElementById("tempo");F0.addEventListener("click",()=>{Lo=Lo===1?2:Lo===2?4:1,Tr(F0,Lo+"\xD7",Lo>1)});var Xt=null,Qn=null,Pa=null,zo={x:0,y:0},Qf={n:0,t:0};bs.addEventListener("contextmenu",i=>i.preventDefault());bs.addEventListener("pointerdown",i=>{bs.setPointerCapture(i.pointerId),i.button===0?Xt={x:i.clientX,y:i.clientY,drag:!1,box:i.shiftKey,anchor:Pi(i.clientX,i.clientY)}:i.button===2?Qn={x:i.clientX,y:i.clientY,drag:!1,anchor:Pi(i.clientX,i.clientY)}:i.button===1&&(Pa={x:i.clientX,yaw:De.wantYaw},i.preventDefault())});bs.addEventListener("pointermove",i=>{if(zo.x=i.clientX,zo.y=i.clientY,Qt){let e=Pi(i.clientX,i.clientY);Ze.aim(mn(),e?.x,e?.z,Qt)}if(Xt){if(Math.hypot(i.clientX-Xt.x,i.clientY-Xt.y)>5&&(Xt.drag=!0),Xt.drag&&Xt.box){let e=Math.min(Xt.x,i.clientX),t=Math.min(Xt.y,i.clientY);Object.assign(X0.style,{display:"block",left:e+"px",top:t+"px",width:Math.abs(i.clientX-Xt.x)+"px",height:Math.abs(i.clientY-Xt.y)+"px"})}else if(Xt.drag&&Xt.anchor){bs.style.cursor="grabbing";let e=Pi(i.clientX,i.clientY);e&&(De.x=La(De.x+Xt.anchor.x-e.x),De.z=Da(De.z+Xt.anchor.z-e.z),Rc())}}if(Qn&&(Math.hypot(i.clientX-Qn.x,i.clientY-Qn.y)>5&&(Qn.drag=!0),Qn.drag&&Qn.anchor)){let e=Pi(i.clientX,i.clientY);e&&(De.x=La(De.x+Qn.anchor.x-e.x),De.z=Da(De.z+Qn.anchor.z-e.z),Rc())}Pa&&(De.wantYaw=Pa.yaw-(i.clientX-Pa.x)*.006)});bs.addEventListener("pointerup",i=>{if(i.button===0&&Xt){if(bs.style.cursor="",Qt&&!Xt.drag){let e=Pi(i.clientX,i.clientY);e&&YS(e,i.shiftKey)}else if(!(Xt.drag&&!Xt.box))if(Xt.drag){let e=Math.min(Xt.x,i.clientX),t=Math.max(Xt.x,i.clientX),n=Math.min(Xt.y,i.clientY),s=Math.max(Xt.y,i.clientY);wr(Ot.filter(r=>{if(!r.alive)return!1;let[o,a,l]=z0(r);return l&&o>=e&&o<=t&&a>=n&&a<=s}),i.ctrlKey)}else{let e=null,t=26;for(let n of Ot){if(!n.alive)continue;let[s,r]=z0(n),o=Math.hypot(s-i.clientX,r-i.clientY);o<t&&(t=o,e=n)}wr(e?[e]:[],i.shiftKey)}X0.style.display="none",Xt=null}else if(i.button===2&&Qn){if(!Qn.drag&&Qt)Sr(null);else if(!Qn.drag){let e=Pi(i.clientX,i.clientY),t=mn(),n=e&&t.length&&!i.shiftKey?Ze.pickBuilding(No.ray.origin,No.ray.direction):null;if(n){let s=Ze.garrison(t,n.b,n.x,n.z);fi(),s.left&&(Na.textContent=s.slots?`Huset har ${s.slots} vinduespladser \u2013 ${s.left} soldater blev udenfor`:"Huset har ingen vinduer at st\xE5 ved",setTimeout(fi,3e3))}else e&&Pn.activeAt(e.x,e.z)&&Ze.order(t,e.x,e.z,i.shiftKey)}Qn=null}else i.button===1&&(Pa=null)});bs.addEventListener("wheel",i=>{i.preventDefault();let e=Math.pow(1.0016,i.deltaY),t=De.want;De.want=Bn(De.want*e,HS,VS);let n=1-De.want/t,s=Pi(i.clientX,i.clientY);s&&n>0&&(De.x=La(De.x+(s.x-De.x)*n),De.z=Da(De.z+(s.z-De.z)*n))},{passive:!1});var In=new Set;window.addEventListener("keydown",i=>{In.add(i.code),i.code==="AltLeft"&&i.preventDefault(),i.code==="Escape"&&(Qt?Sr(null):wr([],!1));let e={KeyG:"mortar",KeyT:"frag",KeyR:"smoke"}[i.code];e&&!i.ctrlKey&&!i.altKey&&Sr(Qt===e?null:e);let t={KeyZ:0,KeyX:1,KeyC:2}[i.code];if(t!==void 0&&!i.ctrlKey&&Y0(t),i.code==="KeyH"&&$0(),i.code==="KeyP"&&tg(),i.code==="KeyF"){let s=Pi(zo.x,zo.y);s&&Ze.face(mn(),s.x,s.z)}let n=/^(Digit|Numpad)([1-9])$/.exec(i.code);if(n){let s=+n[2];if(i.preventDefault(),i.altKey||i.ctrlKey)Cc(s,mn(),!1);else if(i.shiftKey)Cc(s,mn(),!0);else{let r=J0(s,!1),o=performance.now();Qf.n===s&&o-Qf.t<400&&j0(r),Qf={n:s,t:o}}}if(i.code==="KeyA"&&i.ctrlKey&&(i.preventDefault(),wr(Ot.filter(s=>s.alive),!1)),i.code==="Space"){i.preventDefault();let s=mn()[0]??Ot.find(r=>r.alive);s&&(De.x=s.x,De.z=s.z)}});window.addEventListener("keyup",i=>In.delete(i.code));window.addEventListener("blur",()=>In.clear());window.addEventListener("resize",()=>{un.setSize(window.innerWidth,window.innerHeight),rd.setSize(),Tn.aspect=window.innerWidth/window.innerHeight,Tn.updateProjectionMatrix()});var ng=document.getElementById("fx"),ig=()=>{Tr(ng,Ms?"til":"fra",Ms),document.getElementById("vignette").style.display=Ms?"none":""};ng.addEventListener("click",()=>{Ms=!Ms;try{localStorage.setItem("wg-fx",Ms?"1":"0")}catch{}ig()});var id=document.getElementById("fog");id.addEventListener("click",()=>{Ze.state.fog=!Ze.state.fog,Tr(id,Ze.state.fog?"til":"fra",Ze.state.fog)});var sd=document.getElementById("combat");sd.addEventListener("click",()=>{Ze.state.combat=!Ze.state.combat,Tr(sd,Ze.state.combat?"til":"fra",Ze.state.combat)});Tr(id,Ze.state.fog?"til":"fra",Ze.state.fog);Tr(sd,Ze.state.combat?"til":"fra",Ze.state.combat);ig();var Ca=typeof Ht<"u"?Ht:{v:"dev",built:""};{let i=document.getElementById("version");i.textContent=`version ${Ca.v}`,i.title=Ca.built?`bygget ${Ca.built}`:"udviklingsudgave";let e=()=>fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(t=>t.json()).then(t=>{typeof Ca.v=="number"&&t.v>Ca.v&&(i.textContent=`version ${t.v} er klar \u2013 klik for at opdatere`,i.classList.add("old"),i.title="Slaget er gemt og forts\xE6tter efter opdateringen",i.onclick=()=>{Dc(),location.reload()})}).catch(()=>{});location.protocol.startsWith("http")&&(e(),setInterval(e,12e4))}var sg=V0;function Dc(){if(!sg)try{localStorage.setItem(Pc,JSON.stringify({counts:jn,cam:{x:Math.round(De.x),z:Math.round(De.z),dist:Math.round(De.dist),yaw:Math.round(De.yaw*100)/100},battle:Ze.save()}))}catch(i){console.warn("Slaget kunne ikke gemmes",i)}}setInterval(Dc,5e3);window.addEventListener("pagehide",Dc);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Dc()});var En={x0:0,z0:0,x1:0,z1:0,cx:0,cz:0,dist:0};function rg(i){En.x0=En.z0=1/0,En.x1=En.z1=-1/0;let e=De.dist*3;for(let[t,n]of[[0,0],[1,0],[0,1],[1,1],[.5,0],[.5,1]]){let s=Pi(t*window.innerWidth,n*window.innerHeight);if(!s||Math.hypot(s.x-De.x,s.z-De.z)>e){let r=s??new U(De.x,0,De.z-e),o=r.x-De.x,a=r.z-De.z,l=Math.hypot(o,a)||1;s=new U(De.x+o/l*e,0,De.z+a/l*e)}En.x0=Math.min(En.x0,s.x),En.x1=Math.max(En.x1,s.x),En.z0=Math.min(En.z0,s.z),En.z1=Math.max(En.z1,s.z)}return En.cx=De.x,En.cz=De.z,En.dist=De.dist,Er.update(En,i)}var B0=performance.now(),ed=0,jS=.05,QS=1800,Yi=ft.has("gap")?+ft.get("gap"):0;function og(i){let e=Math.max(0,(i-B0)/1e3);return B0=i,Uo||(Yi=Math.min(QS,Yi+e*Lo)),e}function ag(i){let e=performance.now(),t=0;for(;Yi>1e-4&&t<i*8&&(t===0||performance.now()-e<i);){let n=Math.min(jS,Yi);Ze.update(n,De.dist,De.x,De.z),Yi-=n,t++}return t}var Ua=document.createElement("div");Ua.className="panel";Ua.style.cssText="top:56px;left:50%;transform:translateX(-50%);display:none;font-size:14px;white-space:nowrap";document.body.appendChild(Ua);var ew=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;setInterval(()=>{document.hidden&&(og(performance.now()),ag(150))},1e3);function lg(i){let e=og(i),t=Math.min(.05,e),n=De.dist*.9*t,s=0,r=0;if(!In.has("ControlLeft")&&!In.has("ControlRight")&&((In.has("KeyW")||In.has("ArrowUp"))&&(r-=1),(In.has("KeyS")||In.has("ArrowDown"))&&(r+=1),(In.has("KeyA")||In.has("ArrowLeft"))&&(s-=1),(In.has("KeyD")||In.has("ArrowRight"))&&(s+=1)),s||r){let a=Math.cos(De.yaw),l=Math.sin(De.yaw);De.x=La(De.x+(s*a+r*l)*n),De.z=Da(De.z+(-s*l+r*a)*n)}In.has("KeyQ")&&(De.wantYaw+=t*1.4),In.has("KeyE")&&(De.wantYaw-=t*1.4);let o=1-Math.exp(-t*12);if(De.dist+=(De.want-De.dist)*o,De.yaw+=(De.wantYaw-De.yaw)*o,Rc(),Do>.003){let a=Do*Do*De.dist*.011;Tn.position.x+=Math.sin(i*.071)*a,Tn.position.y+=Math.sin(i*.093+1.3)*a*.6,Tn.position.z+=Math.cos(i*.083)*a,Tn.updateMatrixWorld(),Do*=Math.exp(-t*5)}GS(),rg(6),Uo||Yi<=1e-4?Ze.update(0,De.dist,De.x,De.z):ag(Yi>1?30:12),Ua.style.display=Yi>2?"":"none",Yi>2&&(Ua.textContent=`Spoler frem til nu \u2026 ${ew(Yi)} spilletid tilbage`),ed-=t,ed<=0&&(ed=.5,fi()),df.value=i/1e3,un.info.reset(),Ms?rd.render(t,i/1e3,De.dist,Ze.heat()):un.render(Ys,Tn),requestAnimationFrame(lg)}Rc();fi();for(let i=0;i<12&&rg(120)>0;i++);m0().then(i=>Ze.setModel(i)).catch(i=>console.error("Soldatmodellen kunne ikke indl\xE6ses",i)).finally(()=>{document.getElementById("loading").remove(),requestAnimationFrame(lg)});window.__game={army:Ze,nav:Ic,cam:De,stats:W0,players:Ot,world:Er,M:Pn};ft.has("auto")&&setTimeout(()=>{wr(Ot,!1);let i=Ze.order(Ot,Ze.start[0]+parseFloat(ft.get("dx")??"90"),Ze.start[1]+parseFloat(ft.get("dz")??"-60"));document.title=`moved=${i} stats=${JSON.stringify(W0)} units=${Ze.units.length}`},300);ft.has("blasts")&&setTimeout(()=>{for(let i=0;i<+ft.get("blasts");i++)Ze.explode(De.x+(Math.random()-.5)*50,De.z+(Math.random()-.5)*50)},300);ft.has("kast")&&setTimeout(()=>{let i=Ze.throwOrder(Ot,Ze.start[0]+parseFloat(ft.get("dx")??"0"),Ze.start[1]+parseFloat(ft.get("dz")??"30"),ft.get("kast"));document.title="kast "+JSON.stringify(i)},300);ft.has("moede")&&setTimeout(()=>{let i=+ft.get("moede")||60,e=Ze.units.filter(n=>n.team==="enemy"),t=+ft.get("mx")||0;e.forEach((n,s)=>{[n.x,n.z]=Ic.nearestFree(Ze.start[0]+t+(s%12-6)*5+s*7%5,Ze.start[1]+i+Math.floor(s/12)*6),n.face=n.faceTo=n.baseFace=Math.atan2(-t,-i)})},200);ft.has("swap")&&setTimeout(()=>{let i=Ot.filter(l=>l.role!=="mortar"),e=i.length>>1,t=i.slice(0,e),n=i.slice(e),s=l=>[l.reduce((c,h)=>c+h.x,0)/l.length,l.reduce((c,h)=>c+h.z,0)/l.length],r=s(t),o=s(n),a=+ft.get("swap");Ze.order(t,o[0]+a,o[1]),Ze.order(n,r[0]-a,r[1])},300);var Jn=null;ft.has("house")&&setTimeout(()=>{let i=null,e=1/0;for(let n of Er.buildings){if(!n.o.windows)continue;let s=Math.hypot(n.box.cx-Ze.start[0],n.box.cz-Ze.start[1]);s<e&&s>+ft.get("house")&&(e=s,i=n)}let t=Ze.garrison(Ot.filter(n=>n.role!=="mortar"),i,i.box.cx,i.box.cz+50);Jn=i,De.x=i.box.cx,De.z=i.box.cz,ft.has("burn")&&Ze.ignite(i,+ft.get("burn")),document.title="house "+JSON.stringify(t)},300);ft.has("debug")&&setTimeout(()=>{let i=parseInt(ft.get("sim")??"0"),e=performance.now(),t="";for(let a=0;a<i;a++)Ze.update(.05,300,De.x,De.z),Jn&&a===+ft.get("shell")&&(t=JSON.stringify(Ze.fireMission(Ot,Jn.box.cx,Jn.box.cz))+" housedBefore="+Ot.filter(l=>l.in).length);let n=Math.round(performance.now()-e),s=un.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=document.createElement("pre");o.id="debug",o.textContent=JSON.stringify({gpu:r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"?",shadowMap:!!on.shadow.map,mapSize:on.shadow.map?[on.shadow.map.width,on.shadow.map.height]:null,sunPos:on.position.toArray().map(Math.round),target:on.target.position.toArray().map(Math.round),ext:nd,calls:un.info.render.calls,tris:un.info.render.triangles,world:Er.stats(),title:document.title,moving:Ot.filter(a=>a.path).length,resumed:G0,saveKB:Math.round((localStorage.getItem(Pc)||"").length/1024),deadP:Ot.filter(a=>!a.alive).length,posHash:Ot.reduce((a,l)=>a+l.x+l.z,0).toFixed(1),craters:0,fireLog:t,house:Jn&&{fire:!!Jn.fire,burnt:!!Jn.burnt,t:Jn.fire&&Jn.fire.t,char:Jn.char,ruin:!!Jn.ruin,refs:Jn.refs&&Jn.refs.length},housed:Ot.filter(a=>a.in).length,shellsLeft:Ze.units.filter(a=>a.role==="mortar").reduce((a,l)=>a+l.ammo,0),entering:Ot.filter(a=>a.enter).length,simMs:n,foe:(()=>{let a=Ze.units.filter(l=>l.team==="enemy"&&l.alive);return{alive:a.length,z:Math.round(a.reduce((l,c)=>l+c.z,0)/(a.length||1)),moving:a.filter(l=>l.path).length,fighting:a.filter(l=>l.target).length}})(),state:Ze.state,broken:Ze.units.filter(a=>a.broken).length,shocked:Ze.units.filter(a=>a.alive&&a.shock>.3).length,ghosts:Ze.units.filter(a=>a.ghost&&a.ghost.visible).length,alive:Ze.units.filter(a=>a.alive).length,aliveP:Ot.filter(a=>a.alive).length,pos:Ot.map(a=>[Math.round(a.x),Math.round(a.z),a.path?1:0].join("/")).join(" "),firstPlayer:[Ot[0].x,Ot[0].z].map(Math.round),start:Ze.start}),document.body.appendChild(o)},parseFloat(ft.get("debug"))||1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
