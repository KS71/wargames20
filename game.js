(()=>{var Ut={v:17,built:"10/12 14:59"};var ex=0,Pd=1,tx=2;var sm=0,cc=1,hc=2,Ai=3,Ki=0,Gn=1,tn=2,Yi=0,$i=1,fs=2,Ld=3,Dd=4,nx=5,ur=100,ix=101,sx=102,rx=103,ox=104,ax=200,lx=201,cx=202,hx=203,Ah=204,Rh=205,ux=206,fx=207,dx=208,px=209,mx=210,gx=211,xx=212,yx=213,_x=214,Ch=0,Ih=1,Ph=2,co=3,Lh=4,Dh=5,Uh=6,Nh=7,rm=0,vx=1,Mx=2,Bs=0,bx=1,Sx=2,wx=3,Ku=4,Ex=5,Tx=6,Ax=7,Ud="attached",Rx="detached",om=300,ho=301,uo=302,zh=303,Oh=304,uc=306,Tn=1e3,ls=1001,ua=1002,En=1003,Zu=1004;var io=1005;var wn=1006,ra=1007;var qi=1008;var ds=1009,am=1010,lm=1011,fa=1012,Ju=1013,dr=1014,Ii=1015,ti=1016,ju=1017,Qu=1018,fo=1020,cm=35902,hm=1021,um=1022,Vn=1023,fm=1024,dm=1025,oo=1026,po=1027,ef=1028,tf=1029,pm=1030,nf=1031;var sf=1033,El=33776,Tl=33777,Al=33778,Rl=33779,Fh=35840,kh=35841,Bh=35842,Hh=35843,Vh=36196,Gh=37492,Wh=37496,Xh=37808,qh=37809,Yh=37810,$h=37811,Kh=37812,Zh=37813,Jh=37814,jh=37815,Qh=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,Cl=36492,ru=36494,ou=36495,mm=36283,au=36284,lu=36285,cu=36286;var mo=2300,go=2301,Xc=2302,Nd=2400,zd=2401,Od=2402,Cx=2500;var gm=0,fc=1,Aa=2,Ix=3200,Px=3201;var xm=0,Lx=1,Os="",vt="srgb",An="srgb-linear",dc="linear",Bt="srgb";var Fr=7680;var Fd=519,Dx=512,Ux=513,Nx=514,ym=515,zx=516,Ox=517,Fx=518,kx=519,hu=35044,_m=35048;var kd="300 es",cs=2e3,Il=2001,Hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,oa=Math.PI/180,xo=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function rf(i,e){return(i%e+e)%e}function Bx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hx(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function Vx(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function Gx(i,e=1){return e-Math.abs(rf(i,e*2)-e)}function Wx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yx(i,e){return i+Math.random()*(e-i)}function $x(i){return i*(.5-Math.random())}function Kx(i){i!==void 0&&(Bd=i);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zx(i){return i*oa}function Jx(i){return i*xo}function jx(i){return(i&i-1)===0&&i!==0}function Qx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ey(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ty(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pc={DEG2RAD:oa,RAD2DEG:xo,generateUUID:fi,clamp:pn,euclideanModulo:rf,mapLinear:Bx,inverseLerp:Hx,lerp:aa,damp:Vx,pingpong:Gx,smoothstep:Wx,smootherstep:Xx,randInt:qx,randFloat:Yx,randFloatSpread:$x,seededRandom:Kx,degToRad:Zx,radToDeg:Jx,isPowerOfTwo:jx,ceilPowerOfTwo:Qx,floorPowerOfTwo:ey,setQuaternionFromProperEuler:ty,normalize:Nt,denormalize:Ci},Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],x=s[3],p=s[6],A=s[1],v=s[4],b=s[7],H=s[2],z=s[5],O=s[8];return r[0]=o*_+a*A+l*H,r[3]=o*x+a*v+l*z,r[6]=o*p+a*b+l*O,r[1]=c*_+h*A+u*H,r[4]=c*x+h*v+u*z,r[7]=c*p+h*b+u*O,r[2]=f*_+d*A+m*H,r[5]=f*x+d*v+m*z,r[8]=f*p+d*b+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new gt;function vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ny(){let i=da("canvas");return i.style.display="block",i}var Hd={};function ia(i){i in Hd||(Hd[i]=!0,console.warn(i))}function iy(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function sy(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ry(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var St={enabled:!0,workingColorSpace:An,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Bt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Bt&&(i.r=ao(i.r),i.g=ao(i.g),i.b=ao(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Os?dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vd=[.64,.33,.3,.6,.15,.06],Gd=[.2126,.7152,.0722],Wd=[.3127,.329],Xd=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);St.define({[An]:{primaries:Vd,whitePoint:Wd,transfer:dc,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:Gd,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:Vd,whitePoint:Wd,transfer:Bt,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:Gd,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});var kr,uu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kr===void 0&&(kr=da("canvas")),kr.width=e.width,kr.height=e.height;let n=kr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oy=0,Pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ay=0,mn=class i extends Hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ls,s=ls,r=wn,o=qi,a=Vn,l=ds,c=i.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=fi(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==om)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=om;mn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,H=(p+1)/2,z=(h+f)/4,O=(u+_)/4,W=(m+x)/4;return v>b&&v>H?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=z/n,r=O/n):b>H?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=z/s,r=W/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=O/r,s=W/r),this.set(n,s,r,t),this}let A=Math.sqrt((x-m)*(x-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(x-m)/A,this.y=(u-_)/A,this.z=(f-h)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends Hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ll=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*_,A=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let H=Math.sqrt(v),z=Math.atan2(H,p*A);x=Math.sin(x*z)/H,a=Math.sin(a*z)/H}let b=a*A;if(l=l*x+f*b,c=c*x+d*b,h=h*x+m*b,u=u*x+_*b,x===1-a){let H=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=H,c*=H,h*=H,u*=H}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new k,Yd=new nn,di=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Ya.subVectors(this.max,qo),Br.subVectors(e.a,qo),Hr.subVectors(e.b,qo),Vr.subVectors(e.c,qo),Ps.subVectors(Hr,Br),Ls.subVectors(Vr,Hr),sr.subVectors(Br,Vr);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-sr.z,sr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,sr.z,0,-sr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-sr.y,sr.x,0];return!Kc(t,Br,Hr,Vr,Ya)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,Br,Hr,Vr,Ya))?!1:($a.crossVectors(Ps,Ls),t=[$a.x,$a.y,$a.z],Kc(t,Br,Hr,Vr,Ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new k,new k,new k,new k,new k,new k,new k,new k],wi=new k,qa=new di,Br=new k,Hr=new k,Vr=new k,Ps=new k,Ls=new k,sr=new k,qo=new k,Ya=new k,$a=new k,rr=new k;function Kc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ly=new di,Yo=new k,Zc=new k,jn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ly.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Zc)),this.expandByPoint(Yo.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new k,Jc=new k,Ka=new k,Ds=new k,jc=new k,Za=new k,Qc=new k,pr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ka),a=Ds.dot(this.direction),l=-Ds.dot(Ka),c=Ds.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(Ka,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){jc.subVectors(t,e),Za.subVectors(n,e),Qc.crossVectors(jc,Za);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,e);let l=a*this.direction.dot(Za.crossVectors(Ds,Za));if(l<0)return null;let c=a*this.direction.dot(jc.cross(Ds));if(c<0||l+c>o)return null;let h=-a*Ds.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,_,x)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,_,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,hy)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Us.crossVectors(n,Zn),Us.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Us.crossVectors(n,Zn)),Us.normalize(),Ja.crossVectors(Zn,Us),s[0]=Us.x,s[4]=Ja.x,s[8]=Zn.x,s[1]=Us.y,s[5]=Ja.y,s[9]=Zn.y,s[2]=Us.z,s[6]=Ja.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],x=n[10],p=n[14],A=n[3],v=n[7],b=n[11],H=n[15],z=s[0],O=s[4],W=s[8],P=s[12],w=s[1],F=s[5],fe=s[9],Q=s[13],Y=s[2],ie=s[6],ge=s[10],Ae=s[14],ye=s[3],Le=s[7],E=s[11],B=s[15];return r[0]=o*z+a*w+l*Y+c*ye,r[4]=o*O+a*F+l*ie+c*Le,r[8]=o*W+a*fe+l*ge+c*E,r[12]=o*P+a*Q+l*Ae+c*B,r[1]=h*z+u*w+f*Y+d*ye,r[5]=h*O+u*F+f*ie+d*Le,r[9]=h*W+u*fe+f*ge+d*E,r[13]=h*P+u*Q+f*Ae+d*B,r[2]=m*z+_*w+x*Y+p*ye,r[6]=m*O+_*F+x*ie+p*Le,r[10]=m*W+_*fe+x*ge+p*E,r[14]=m*P+_*Q+x*Ae+p*B,r[3]=A*z+v*w+b*Y+H*ye,r[7]=A*O+v*F+b*ie+H*Le,r[11]=A*W+v*fe+b*ge+H*E,r[15]=A*P+v*Q+b*Ae+H*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],x=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],x=e[14],p=e[15],A=u*x*c-_*f*c+_*l*d-a*x*d-u*l*p+a*f*p,v=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,b=h*_*c-m*u*c+m*a*d-o*_*d-h*a*p+o*u*p,H=m*u*l-h*_*l-m*a*f+o*_*f+h*a*x-o*u*x,z=t*A+n*v+s*b+r*H;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/z;return e[0]=A*O,e[1]=(_*f*r-u*x*r-_*s*d+n*x*d+u*s*p-n*f*p)*O,e[2]=(a*x*r-_*l*r+_*s*c-n*x*c-a*s*p+n*l*p)*O,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*O,e[4]=v*O,e[5]=(h*x*r-m*f*r+m*s*d-t*x*d-h*s*p+t*f*p)*O,e[6]=(m*l*r-o*x*r-m*s*c+t*x*c+o*s*p-t*l*p)*O,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*O,e[8]=b*O,e[9]=(m*u*r-h*_*r-m*n*d+t*_*d+h*n*p-t*u*p)*O,e[10]=(o*_*r-m*a*r+m*n*c-t*_*c-o*n*p+t*a*p)*O,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*O,e[12]=H*O,e[13]=(h*_*s-m*u*s+m*n*f-t*_*f-h*n*x+t*u*x)*O,e[14]=(m*a*s-o*_*s-m*n*l+t*_*l+o*n*x-t*a*x)*O,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,_=o*h,x=o*u,p=a*u,A=l*c,v=l*h,b=l*u,H=n.x,z=n.y,O=n.z;return s[0]=(1-(_+p))*H,s[1]=(d+b)*H,s[2]=(m-v)*H,s[3]=0,s[4]=(d-b)*z,s[5]=(1-(f+p))*z,s[6]=(x+A)*z,s[7]=0,s[8]=(m+v)*O,s[9]=(x-A)*O,s[10]=(1-(f+_))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ei.copy(this);let c=1/r,h=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=cs){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===cs)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Il)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=cs){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,m,_;if(a===cs)m=(o+r)*u,_=-2*u;else if(a===Il)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new k,Ei=new dt,cy=new k(0,0,0),hy=new k(1,1,1),Us=new k,Ja=new k,Zn=new k,$d=new dt,Kd=new nn,Zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uy=0,Zd=new k,Wr=new nn,ss=new dt,ja=new k,$o=new k,fy=new k,dy=new nn,Jd=new k(1,0,0),jd=new k(0,1,0),Qd=new k(0,0,1),ep={type:"added"},py={type:"removed"},Xr={type:"childadded",child:null},eh={type:"childremoved",child:null},$t=class i extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Zi,n=new nn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new gt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ja.copy(e):ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt($o,ja,this.up):ss.lookAt(ja,$o,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ss),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(py),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,dy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new k(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new k,rs=new k,th=new k,os=new k,qr=new k,Yr=new k,tp=new k,nh=new k,ih=new k,sh=new k,rh=new At,oh=new At,ah=new At,Fs=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),rs.subVectors(n,t),th.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(rs),l=Ti.dot(th),c=rs.dot(rs),h=rs.dot(th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return rh.setScalar(0),oh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rh,r.x),o.addScaledVector(oh,r.y),o.addScaledVector(ah,r.z),o}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),rs.subVectors(e,t),Ti.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ti.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),nh.subVectors(e,n);let l=qr.dot(nh),c=Yr.dot(nh);if(l<=0&&c<=0)return t.copy(n);ih.subVectors(e,s);let h=qr.dot(ih),u=Yr.dot(ih);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qr,o);sh.subVectors(e,r);let d=qr.dot(sh),m=Yr.dot(sh);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Yr,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return tp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(tp,a);let p=1/(x+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=rf(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return St.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return St.fromWorkingColorSpace(Sn.copy(this),e),Math.round(pn(Sn.r*255,0,255))*65536+Math.round(pn(Sn.g*255,0,255))*256+Math.round(pn(Sn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=vt){St.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Qa);let n=aa(Ns.h,Qa.h,t),s=aa(Ns.s,Qa.s,t),r=aa(Ns.l,Qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new je;je.NAMES=Mm;var my=0,Wn=class extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=fi(),this.name="",this.blending=$i,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Rh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ah&&(n.blendSrc=this.blendSrc),this.blendDst!==Rh&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new k,el=new Pe,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hu&&(e.usage=this.usage),e}};var Dl=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ul=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gy=0,ui=new dt,ch=new $t,$r=new k,Jn=new di,Ko=new di,dn=new k,Ct=class i extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?Ul:Dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Jn.min,Ko.min),Jn.expandByPoint(dn),dn.addVectors(Jn.max,Ko.max),Jn.expandByPoint(dn)):(Jn.expandByPoint(Ko.min),Jn.expandByPoint(Ko.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&($r.fromBufferAttribute(e,c),dn.add($r)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let W=0;W<n.count;W++)a[W]=new k,l[W]=new k;let c=new k,h=new k,u=new k,f=new Pe,d=new Pe,m=new Pe,_=new k,x=new k;function p(W,P,w){c.fromBufferAttribute(n,W),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,W),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(F),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(F),a[W].add(_),a[P].add(_),a[w].add(_),l[W].add(x),l[P].add(x),l[w].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let W=0,P=A.length;W<P;++W){let w=A[W],F=w.start,fe=w.count;for(let Q=F,Y=F+fe;Q<Y;Q+=3)p(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let v=new k,b=new k,H=new k,z=new k;function O(W){H.fromBufferAttribute(s,W),z.copy(H);let P=a[W];v.copy(P),v.sub(H.multiplyScalar(H.dot(P))).normalize(),b.crossVectors(z,P);let F=b.dot(l[W])<0?-1:1;o.setXYZW(W,v.x,v.y,v.z,F)}for(let W=0,P=A.length;W<P;++W){let w=A[W],F=w.start,fe=w.count;for(let Q=F,Y=F+fe;Q<Y;Q+=3)O(e.getX(Q+0)),O(e.getX(Q+1)),O(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Xt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new dt,or=new pr,tl=new jn,ip=new k,nl=new k,il=new k,sl=new k,hh=new k,rl=new k,sp=new k,ol=new k,at=class extends $t{constructor(e=new Ct,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hh.fromBufferAttribute(u,e),o?rl.addScaledVector(hh,h):rl.addScaledVector(hh.sub(t),h))}t.add(rl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(tl.containsPoint(or.origin)===!1&&(or.intersectSphere(tl,ip)===null||or.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),or.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let x=f[m],p=o[x.materialIndex],A=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let b=A,H=v;b<H;b+=3){let z=a.getX(b),O=a.getX(b+1),W=a.getX(b+2);s=al(this,p,e,n,c,h,u,z,O,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=m,p=_;x<p;x+=3){let A=a.getX(x),v=a.getX(x+1),b=a.getX(x+2);s=al(this,o,e,n,c,h,u,A,v,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let x=f[m],p=o[x.materialIndex],A=Math.max(x.start,d.start),v=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let b=A,H=v;b<H;b+=3){let z=b,O=b+1,W=b+2;s=al(this,p,e,n,c,h,u,z,O,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let x=m,p=_;x<p;x+=3){let A=x,v=x+1,b=x+2;s=al(this,o,e,n,c,h,u,A,v,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function xy(i,e,t,n,s,r,o,a){let l;if(e.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=xy(i,e,t,n,nl,il,sl,sp);if(h){let u=new k;Fs.getBarycoord(sp,nl,il,sl,u),s&&(h.uv=Fs.getInterpolatedAttribute(s,a,l,c,u,new Pe)),r&&(h.uv1=Fs.getInterpolatedAttribute(r,a,l,c,u,new Pe)),o&&(h.normal=Fs.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Fs.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}var an=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function m(_,x,p,A,v,b,H,z,O,W,P){let w=b/O,F=H/W,fe=b/2,Q=H/2,Y=z/2,ie=O+1,ge=W+1,Ae=0,ye=0,Le=new k;for(let E=0;E<ge;E++){let B=E*F-Q;for(let $=0;$<ie;$++){let R=$*w-fe;Le[_]=R*A,Le[x]=B*v,Le[p]=Y,c.push(Le.x,Le.y,Le.z),Le[_]=0,Le[x]=0,Le[p]=z>0?1:-1,h.push(Le.x,Le.y,Le.z),u.push($/O),u.push(1-E/W),Ae+=1}}for(let E=0;E<W;E++)for(let B=0;B<O;B++){let $=f+B+ie*E,R=f+B+ie*(E+1),V=f+(B+1)+ie*(E+1),ne=f+(B+1)+ie*E;l.push($,R,ne),l.push(R,V,ne),ye+=6}a.addGroup(d,ye,P),d+=ye,f+=Ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let s in n)e[s]=n[s]}return e}function yy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var wo={clone:yo,merge:Dn},_y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_y,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nl=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new k,rp=new Pe,op=new Pe,on=class extends Nl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,rp,op),t.subVectors(op,rp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,Zr=1,pu=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Kr,Zr,e,t);s.layers=this.layers,this.add(s);let r=new on(Kr,Zr,e,t);r.layers=this.layers,this.add(r);let o=new on(Kr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new on(Kr,Zr,e,t);a.layers=this.layers,this.add(a);let l=new on(Kr,Zr,e,t);l.layers=this.layers,this.add(l);let c=new on(Kr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Il)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zl=class extends mn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=wn),new pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uh=new k,My=new k,by=new gt,Ri=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(My.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||by.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new jn,ll=new k,ma=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cs){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],_=s[10],x=s[11],p=s[12],A=s[13],v=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,x-d,b-p).normalize(),n[1].setComponents(l+r,f+c,x+d,b+p).normalize(),n[2].setComponents(l+o,f+h,x+m,b+A).normalize(),n[3].setComponents(l-o,f-h,x-m,b-A).normalize(),n[4].setComponents(l-a,f-u,x-_,b-v).normalize(),t===cs)n[5].setComponents(l+a,f+u,x+_,b+v).normalize();else if(t===Il)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sy(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],_=[],x=[];for(let p=0;p<h;p++){let A=p*f-o;for(let v=0;v<c;v++){let b=v*u-r;m.push(b,-A,0),_.push(0,0,1),x.push(v/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let v=A+c*p,b=A+c*(p+1),H=A+1+c*(p+1),z=A+1+c*p;d.push(v,b,z),d.push(b,H,z)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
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
#endif`,Ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oy=`#ifdef USE_IRIDESCENCE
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
#endif`,Fy=`#ifdef USE_BUMPMAP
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,$y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ky=`vec3 transformedNormal = objectNormal;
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
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u_=`#ifdef USE_GRADIENTMAP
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
}`,f_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M_=`PhysicalMaterial material;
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
#endif`,b_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Iv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Kv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,eM=`uniform vec3 color;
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
}`,tM=`uniform float rotation;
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
}`,nM=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:wy,alphahash_pars_fragment:Ey,alphamap_fragment:Ty,alphamap_pars_fragment:Ay,alphatest_fragment:Ry,alphatest_pars_fragment:Cy,aomap_fragment:Iy,aomap_pars_fragment:Py,batching_pars_vertex:Ly,batching_vertex:Dy,begin_vertex:Uy,beginnormal_vertex:Ny,bsdfs:zy,iridescence_fragment:Oy,bumpmap_pars_fragment:Fy,clipping_planes_fragment:ky,clipping_planes_pars_fragment:By,clipping_planes_pars_vertex:Hy,clipping_planes_vertex:Vy,color_fragment:Gy,color_pars_fragment:Wy,color_pars_vertex:Xy,color_vertex:qy,common:Yy,cube_uv_reflection_fragment:$y,defaultnormal_vertex:Ky,displacementmap_pars_vertex:Zy,displacementmap_vertex:Jy,emissivemap_fragment:jy,emissivemap_pars_fragment:Qy,colorspace_fragment:e_,colorspace_pars_fragment:t_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:s_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:g_,envmap_vertex:o_,fog_vertex:a_,fog_pars_vertex:l_,fog_fragment:c_,fog_pars_fragment:h_,gradientmap_pars_fragment:u_,lightmap_pars_fragment:f_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:x_,lights_toon_pars_fragment:y_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:M_,lights_physical_pars_fragment:b_,lights_fragment_begin:S_,lights_fragment_maps:w_,lights_fragment_end:E_,logdepthbuf_fragment:T_,logdepthbuf_pars_fragment:A_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:C_,map_fragment:I_,map_pars_fragment:P_,map_particle_fragment:L_,map_particle_pars_fragment:D_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:N_,morphinstance_vertex:z_,morphcolor_vertex:O_,morphnormal_vertex:F_,morphtarget_pars_vertex:k_,morphtarget_vertex:B_,normal_fragment_begin:H_,normal_fragment_maps:V_,normal_pars_fragment:G_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:Z_,opaque_fragment:J_,packing:j_,premultiplied_alpha_fragment:Q_,project_vertex:ev,dithering_fragment:tv,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:av,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:fv,specularmap_fragment:dv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:xv,transmission_pars_fragment:yv,uv_pars_fragment:_v,uv_pars_vertex:vv,uv_vertex:Mv,worldpos_vertex:bv,background_vert:Sv,background_frag:wv,backgroundCube_vert:Ev,backgroundCube_frag:Tv,cube_vert:Av,cube_frag:Rv,depth_vert:Cv,depth_frag:Iv,distanceRGBA_vert:Pv,distanceRGBA_frag:Lv,equirect_vert:Dv,equirect_frag:Uv,linedashed_vert:Nv,linedashed_frag:zv,meshbasic_vert:Ov,meshbasic_frag:Fv,meshlambert_vert:kv,meshlambert_frag:Bv,meshmatcap_vert:Hv,meshmatcap_frag:Vv,meshnormal_vert:Gv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:$v,meshtoon_vert:Kv,meshtoon_frag:Zv,points_vert:Jv,points_frag:jv,shadow_vert:Qv,shadow_frag:eM,sprite_vert:tM,sprite_frag:nM},Ye={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Dn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Dn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Dn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Dn([Ye.points,Ye.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Dn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Dn([Ye.common,Ye.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Dn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Dn([Ye.sprite,Ye.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Dn([Ye.common,Ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Dn([Ye.lights,Ye.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var cl={r:0,b:0,g:0},lr=new Zi,iM=new dt;function sM(i,e,t,n,s,r,o){let a=new je(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function _(A){let v=!1,b=m(A);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,o):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,v){let b=m(v);b&&(b.isCubeTexture||b.mapping===uc)?(h===void 0&&(h=new at(new an(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:yo(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),lr.copy(v.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(lr)),h.material.toneMapped=St.getTransfer(b.colorSpace)!==Bt,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new at(new Xn(2,2),new sn({name:"BackgroundMaterial",uniforms:yo(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=St.getTransfer(b.colorSpace)!==Bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,v){A.getRGB(cl,bm(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:_,addToRenderList:x}}function rM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,F,fe,Q,Y){let ie=!1,ge=u(Q,fe,F);r!==ge&&(r=ge,c(r.object)),ie=d(w,Q,fe,Y),ie&&m(w,Q,fe,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,b(w,F,fe,Q),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,F,fe){let Q=fe.wireframe===!0,Y=n[w.id];Y===void 0&&(Y={},n[w.id]=Y);let ie=Y[F.id];ie===void 0&&(ie={},Y[F.id]=ie);let ge=ie[Q];return ge===void 0&&(ge=f(l()),ie[Q]=ge),ge}function f(w){let F=[],fe=[],Q=[];for(let Y=0;Y<t;Y++)F[Y]=0,fe[Y]=0,Q[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:fe,attributeDivisors:Q,object:w,attributes:{},index:null}}function d(w,F,fe,Q){let Y=r.attributes,ie=F.attributes,ge=0,Ae=fe.getAttributes();for(let ye in Ae)if(Ae[ye].location>=0){let E=Y[ye],B=ie[ye];if(B===void 0&&(ye==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),ye==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),E===void 0||E.attribute!==B||B&&E.data!==B.data)return!0;ge++}return r.attributesNum!==ge||r.index!==Q}function m(w,F,fe,Q){let Y={},ie=F.attributes,ge=0,Ae=fe.getAttributes();for(let ye in Ae)if(Ae[ye].location>=0){let E=ie[ye];E===void 0&&(ye==="instanceMatrix"&&w.instanceMatrix&&(E=w.instanceMatrix),ye==="instanceColor"&&w.instanceColor&&(E=w.instanceColor));let B={};B.attribute=E,E&&E.data&&(B.data=E.data),Y[ye]=B,ge++}r.attributes=Y,r.attributesNum=ge,r.index=Q}function _(){let w=r.newAttributes;for(let F=0,fe=w.length;F<fe;F++)w[F]=0}function x(w){p(w,0)}function p(w,F){let fe=r.newAttributes,Q=r.enabledAttributes,Y=r.attributeDivisors;fe[w]=1,Q[w]===0&&(i.enableVertexAttribArray(w),Q[w]=1),Y[w]!==F&&(i.vertexAttribDivisor(w,F),Y[w]=F)}function A(){let w=r.newAttributes,F=r.enabledAttributes;for(let fe=0,Q=F.length;fe<Q;fe++)F[fe]!==w[fe]&&(i.disableVertexAttribArray(fe),F[fe]=0)}function v(w,F,fe,Q,Y,ie,ge){ge===!0?i.vertexAttribIPointer(w,F,fe,Y,ie):i.vertexAttribPointer(w,F,fe,Q,Y,ie)}function b(w,F,fe,Q){_();let Y=Q.attributes,ie=fe.getAttributes(),ge=F.defaultAttributeValues;for(let Ae in ie){let ye=ie[Ae];if(ye.location>=0){let Le=Y[Ae];if(Le===void 0&&(Ae==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),Ae==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor)),Le!==void 0){let E=Le.normalized,B=Le.itemSize,$=e.get(Le);if($===void 0)continue;let R=$.buffer,V=$.type,ne=$.bytesPerElement,le=V===i.INT||V===i.UNSIGNED_INT||Le.gpuType===Ju;if(Le.isInterleavedBufferAttribute){let pe=Le.data,be=pe.stride,me=Le.offset;if(pe.isInstancedInterleavedBuffer){for(let L=0;L<ye.locationSize;L++)p(ye.location+L,pe.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let L=0;L<ye.locationSize;L++)x(ye.location+L);i.bindBuffer(i.ARRAY_BUFFER,R);for(let L=0;L<ye.locationSize;L++)v(ye.location+L,B/ye.locationSize,V,E,be*ne,(me+B/ye.locationSize*L)*ne,le)}else{if(Le.isInstancedBufferAttribute){for(let pe=0;pe<ye.locationSize;pe++)p(ye.location+pe,Le.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let pe=0;pe<ye.locationSize;pe++)x(ye.location+pe);i.bindBuffer(i.ARRAY_BUFFER,R);for(let pe=0;pe<ye.locationSize;pe++)v(ye.location+pe,B/ye.locationSize,V,E,B*ne,B/ye.locationSize*pe*ne,le)}}else if(ge!==void 0){let E=ge[Ae];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(ye.location,E);break;case 3:i.vertexAttrib3fv(ye.location,E);break;case 4:i.vertexAttrib4fv(ye.location,E);break;default:i.vertexAttrib1fv(ye.location,E)}}}}A()}function H(){W();for(let w in n){let F=n[w];for(let fe in F){let Q=F[fe];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete F[fe]}delete n[w]}}function z(w){if(n[w.id]===void 0)return;let F=n[w.id];for(let fe in F){let Q=F[fe];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete F[fe]}delete n[w.id]}function O(w){for(let F in n){let fe=n[F];if(fe[w.id]===void 0)continue;let Q=fe[w.id];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete fe[w.id]}}function W(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:W,resetDefaultState:P,dispose:H,releaseStatesOfGeometry:z,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:x,disableUnusedAttributes:A}}function oM(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function aM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==Vn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let W=O===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ds&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ii&&!W)}function l(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=m>0,z=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:H,maxSamples:z}}function lM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ri,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let A=r?0:n,v=A*4,b=p.clippingState||null;l.value=b,b=h(m,f,v,d);for(let H=0;H!==v;++H)b[H]=t[H];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,m!==!0||x===null){let p=d+_*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,b=d;v!==_;++v,b+=4)o.copy(u[v]).applyMatrix4(A,a),o.normal.toArray(x,b),x[b+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function cM(i){let e=new WeakMap;function t(o,a){return a===zh?o.mapping=ho:a===Oh&&(o.mapping=uo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zh||a===Oh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vs=class extends Nl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},so=4,ap=[.125,.215,.35,.446,.526,.582],fr=20,fh=new Vs,lp=new je,dh=null,ph=0,mh=0,gh=!1,hr=(1+Math.sqrt(5))/2,Jr=1/hr,cp=[new k(-hr,Jr,0),new k(hr,Jr,0),new k(-Jr,0,hr),new k(Jr,0,hr),new k(0,hr,-Jr),new k(0,hr,Jr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=gh,e.scissorTest=!1,hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:ti,format:Vn,colorSpace:An,depthBuffer:!1},s=hp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(r)),this._blurMaterial=uM(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,fh)}_sceneToCubeUV(e,t,n,s){let a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lp),h.toneMapping=Bs,h.autoClear=!1;let d=new Ot({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),m=new at(new an,d),_=!1,x=e.background;x?x.isColor&&(d.color.copy(x),e.background=null,_=!0):(d.color.copy(lp),_=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):A===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;hl(s,A*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ho||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fr-1),_=r/m,x=isFinite(r)?1+Math.floor(h*_):fr;x>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${fr}`);let p=[],A=0;for(let O=0;O<fr;++O){let W=O/_,P=Math.exp(-W*W/2);p.push(P),O===0?A+=P:O<x&&(A+=2*P)}for(let O=0;O<p.length;O++)p[O]=p[O]/A;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let b=this._sizeLods[s],H=3*b*(s>v-so?s-v+so:0),z=4*(this._cubeSize-b);hl(t,H,z,3*b,2*b),l.setRenderTarget(t),l.render(u,fh)}};function hM(i){let e=[],t=[],n=[],s=i,r=i-so+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-so?l=ap[o-i+so-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,x=2,p=1,A=new Float32Array(_*m*d),v=new Float32Array(x*m*d),b=new Float32Array(p*m*d);for(let z=0;z<d;z++){let O=z%3*2/3-1,W=z>2?0:-1,P=[O,W,0,O+2/3,W,0,O+2/3,W+1,0,O,W,0,O+2/3,W+1,0,O,W+1,0];A.set(P,_*m*z),v.set(f,x*m*z);let w=[z,z,z,z,z,z];b.set(w,p*m*z)}let H=new Ct;H.setAttribute("position",new Xt(A,_)),H.setAttribute("uv",new Xt(v,x)),H.setAttribute("faceIndex",new Xt(b,p)),e.push(H),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hp(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uM(i,e,t){let n=new Float32Array(fr),s=new k(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:of(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function up(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function fp(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function fM(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zh||l===Oh,h=l===ho||l===uo;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ol(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ol(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pM(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let _=f.morphAttributes[m];for(let x=0,p=_.length;x<p;x++)e.remove(_[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let _=d[m];for(let x=0,p=_.length;x<p;x++)e.update(_[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let v=0,b=A.length;v<b;v+=3){let H=A[v+0],z=A[v+1],O=A[v+2];f.push(H,z,z,O,O,H)}}else if(m!==void 0){let A=m.array;_=m.version;for(let v=0,b=A.length/3-1;v<b;v+=3){let H=v+0,z=v+1,O=v+2;f.push(H,z,z,O,O,H)}}else return;let x=new(vm(f)?Ul:Dl)(f,1);x.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mM(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,_){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let A=0;A<m;A++)p+=d[A]*_[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xM(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,H=1;b>e.maxTextureSize&&(H=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let z=new Float32Array(b*H*4*u),O=new Ll(z,b,H,u);O.type=Ii,O.needsUpdate=!0;let W=v*4;for(let w=0;w<u;w++){let F=x[w],fe=p[w],Q=A[w],Y=b*H*4*w;for(let ie=0;ie<F.count;ie++){let ge=ie*W;d===!0&&(s.fromBufferAttribute(F,ie),z[Y+ge+0]=s.x,z[Y+ge+1]=s.y,z[Y+ge+2]=s.z,z[Y+ge+3]=0),m===!0&&(s.fromBufferAttribute(fe,ie),z[Y+ge+4]=s.x,z[Y+ge+5]=s.y,z[Y+ge+6]=s.z,z[Y+ge+7]=0),_===!0&&(s.fromBufferAttribute(Q,ie),z[Y+ge+8]=s.x,z[Y+ge+9]=s.y,z[Y+ge+10]=s.z,z[Y+ge+11]=Q.itemSize===4?s.w:1)}}f={count:u,texture:O,size:new Pe(b,H)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yM(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fl=class extends mn{constructor(e,t,n,s,r,o,a,l,c,h=oo){if(h!==oo&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oo&&(n=dr),n===void 0&&h===po&&(n=fo),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wm=new mn,dp=new Fl(1,1),Em=new Ll,Tm=new du,Am=new zl,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),yp=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mc(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function SM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),cn(t,n)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),cn(t,n)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),cn(t,n)}}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function IM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function UM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dp.compareFunction=ym,r=dp):r=wm,t.setTexture2D(e||r,s)}function NM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tm,s)}function zM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Am,s)}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Em,s)}function FM(i){switch(i){case 5126:return _M;case 35664:return vM;case 35665:return MM;case 35666:return bM;case 35674:return SM;case 35675:return wM;case 35676:return EM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return IM;case 36294:return PM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return OM}}function kM(i,e){i.uniform1fv(this.addr,e)}function BM(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function HM(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function VM(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function GM(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function WM(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XM(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qM(i,e){i.uniform1iv(this.addr,e)}function YM(i,e){i.uniform2iv(this.addr,e)}function $M(i,e){i.uniform3iv(this.addr,e)}function KM(i,e){i.uniform4iv(this.addr,e)}function ZM(i,e){i.uniform1uiv(this.addr,e)}function JM(i,e){i.uniform2uiv(this.addr,e)}function jM(i,e){i.uniform3uiv(this.addr,e)}function QM(i,e){i.uniform4uiv(this.addr,e)}function e1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wm,r[o])}function t1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tm,r[o])}function n1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Am,r[o])}function i1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function s1(i){switch(i){case 5126:return kM;case 35664:return BM;case 35665:return HM;case 35666:return VM;case 35674:return GM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return JM;case 36295:return jM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=FM(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function r1(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(t,c===void 0?new gu(a,i,e):new xu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yu(a),_p(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);r1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o1=37297,a1=0;function l1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mp=new gt;function c1(i){St._getMatrix(Mp,St.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case dc:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+l1(i.getShaderSource(e),o)}else return s}function h1(i,e){let t=c1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u1(i,e){let t;switch(e){case bx:t="Linear";break;case Sx:t="Reinhard";break;case wx:t="Cineon";break;case Ku:t="ACESFilmic";break;case Tx:t="AgX";break;case Ax:t="Neutral";break;case Ex:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new k;function f1(){St.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(g1,y1)}var x1=new Map;function y1(i,e){let t=xt[e];if(t===void 0){let n=x1.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _u(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace(_1,v1)}function v1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ho:case uo:e="ENVMAP_TYPE_CUBE";break;case uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function w1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rm:e="ENVMAP_BLENDING_MULTIPLY";break;case vx:e="ENVMAP_BLENDING_MIX";break;case Mx:e="ENVMAP_BLENDING_ADD";break}return e}function E1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function T1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=M1(t),c=b1(t),h=S1(t),u=w1(t),f=E1(t),d=d1(t),m=p1(r),_=s.createProgram(),x,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(x=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?xt.tonemapping_pars_fragment:"",t.toneMapping!==Bs?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=_u(o),o=Sp(o,t),o=wp(o,t),a=_u(a),a=Sp(a,t),a=wp(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=A+x+o,b=A+p+a,H=vp(s,s.VERTEX_SHADER,v),z=vp(s,s.FRAGMENT_SHADER,b);s.attachShader(_,H),s.attachShader(_,z),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function O(F){if(i.debug.checkShaderErrors){let fe=s.getProgramInfoLog(_).trim(),Q=s.getShaderInfoLog(H).trim(),Y=s.getShaderInfoLog(z).trim(),ie=!0,ge=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,H,z);else{let Ae=bp(s,H,"vertex"),ye=bp(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+fe+`
`+Ae+`
`+ye)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(Q===""||Y==="")&&(ge=!1);ge&&(F.diagnostics={runnable:ie,programLog:fe,vertexShader:{log:Q,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(H),s.deleteShader(z),W=new lo(s,_),P=m1(s,_)}let W;this.getUniforms=function(){return W===void 0&&O(this),W};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,o1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=H,this.fragmentShader=z,this}var A1=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=A1++,this.code=e,this.usedTimes=0}};function R1(i,e,t,n,s,r,o){let a=new pa,l=new vu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(P){return c.add(P),P===0?"uv":`uv${P}`}function x(P,w,F,fe,Q){let Y=fe.fog,ie=Q.geometry,ge=P.isMeshStandardMaterial?fe.environment:null,Ae=(P.isMeshStandardMaterial?t:e).get(P.envMap||ge),ye=Ae&&Ae.mapping===uc?Ae.image.height:null,Le=m[P.type];P.precision!==null&&(d=s.getMaxPrecision(P.precision),d!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",d,"instead."));let E=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,B=E!==void 0?E.length:0,$=0;ie.morphAttributes.position!==void 0&&($=1),ie.morphAttributes.normal!==void 0&&($=2),ie.morphAttributes.color!==void 0&&($=3);let R,V,ne,le;if(Le){let Tt=Xi[Le];R=Tt.vertexShader,V=Tt.fragmentShader}else R=P.vertexShader,V=P.fragmentShader,l.update(P),ne=l.getVertexShaderID(P),le=l.getFragmentShaderID(P);let pe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),me=Q.isInstancedMesh===!0,L=Q.isBatchedMesh===!0,X=!!P.map,G=!!P.matcap,re=!!Ae,I=!!P.aoMap,Se=!!P.lightMap,J=!!P.bumpMap,j=!!P.normalMap,K=!!P.displacementMap,oe=!!P.emissiveMap,ce=!!P.metalnessMap,C=!!P.roughnessMap,S=P.anisotropy>0,Z=P.clearcoat>0,xe=P.dispersion>0,te=P.iridescence>0,se=P.sheen>0,Ce=P.transmission>0,we=S&&!!P.anisotropyMap,Ne=Z&&!!P.clearcoatMap,Be=Z&&!!P.clearcoatNormalMap,Ee=Z&&!!P.clearcoatRoughnessMap,ze=te&&!!P.iridescenceMap,$e=te&&!!P.iridescenceThicknessMap,Xe=se&&!!P.sheenColorMap,Oe=se&&!!P.sheenRoughnessMap,ct=!!P.specularMap,st=!!P.specularColorMap,Ze=!!P.specularIntensityMap,ee=Ce&&!!P.transmissionMap,Fe=Ce&&!!P.thicknessMap,Me=!!P.gradientMap,Te=!!P.alphaMap,qe=P.alphaTest>0,He=!!P.alphaHash,ot=!!P.extensions,_t=Bs;P.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Ft={shaderID:Le,shaderType:P.type,shaderName:P.name,vertexShader:R,fragmentShader:V,defines:P.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:d,batching:L,batchingColor:L&&Q._colorsTexture!==null,instancing:me,instancingColor:me&&Q.instanceColor!==null,instancingMorph:me&&Q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:An,alphaToCoverage:!!P.alphaToCoverage,map:X,matcap:G,envMap:re,envMapMode:re&&Ae.mapping,envMapCubeUVHeight:ye,aoMap:I,lightMap:Se,bumpMap:J,normalMap:j,displacementMap:f&&K,emissiveMap:oe,normalMapObjectSpace:j&&P.normalMapType===Lx,normalMapTangentSpace:j&&P.normalMapType===xm,metalnessMap:ce,roughnessMap:C,anisotropy:S,anisotropyMap:we,clearcoat:Z,clearcoatMap:Ne,clearcoatNormalMap:Be,clearcoatRoughnessMap:Ee,dispersion:xe,iridescence:te,iridescenceMap:ze,iridescenceThicknessMap:$e,sheen:se,sheenColorMap:Xe,sheenRoughnessMap:Oe,specularMap:ct,specularColorMap:st,specularIntensityMap:Ze,transmission:Ce,transmissionMap:ee,thicknessMap:Fe,gradientMap:Me,opaque:P.transparent===!1&&P.blending===$i&&P.alphaToCoverage===!1,alphaMap:Te,alphaTest:qe,alphaHash:He,combine:P.combine,mapUv:X&&_(P.map.channel),aoMapUv:I&&_(P.aoMap.channel),lightMapUv:Se&&_(P.lightMap.channel),bumpMapUv:J&&_(P.bumpMap.channel),normalMapUv:j&&_(P.normalMap.channel),displacementMapUv:K&&_(P.displacementMap.channel),emissiveMapUv:oe&&_(P.emissiveMap.channel),metalnessMapUv:ce&&_(P.metalnessMap.channel),roughnessMapUv:C&&_(P.roughnessMap.channel),anisotropyMapUv:we&&_(P.anisotropyMap.channel),clearcoatMapUv:Ne&&_(P.clearcoatMap.channel),clearcoatNormalMapUv:Be&&_(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&_(P.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&_(P.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&_(P.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(P.sheenRoughnessMap.channel),specularMapUv:ct&&_(P.specularMap.channel),specularColorMapUv:st&&_(P.specularColorMap.channel),specularIntensityMapUv:Ze&&_(P.specularIntensityMap.channel),transmissionMapUv:ee&&_(P.transmissionMap.channel),thicknessMapUv:Fe&&_(P.thicknessMap.channel),alphaMapUv:Te&&_(P.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(j||S),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!ie.attributes.uv&&(X||Te),fog:!!Y,useFog:P.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:Q.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:$,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:X&&P.map.isVideoTexture===!0&&St.getTransfer(P.map.colorSpace)===Bt,decodeVideoTextureEmissive:oe&&P.emissiveMap.isVideoTexture===!0&&St.getTransfer(P.emissiveMap.colorSpace)===Bt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===tn,flipSided:P.side===Gn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ot&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&P.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(P){let w=[];if(P.shaderID?w.push(P.shaderID):(w.push(P.customVertexShaderID),w.push(P.customFragmentShaderID)),P.defines!==void 0)for(let F in P.defines)w.push(F),w.push(P.defines[F]);return P.isRawShaderMaterial===!1&&(A(w,P),v(w,P),w.push(i.outputColorSpace)),w.push(P.customProgramCacheKey),w.join()}function A(P,w){P.push(w.precision),P.push(w.outputColorSpace),P.push(w.envMapMode),P.push(w.envMapCubeUVHeight),P.push(w.mapUv),P.push(w.alphaMapUv),P.push(w.lightMapUv),P.push(w.aoMapUv),P.push(w.bumpMapUv),P.push(w.normalMapUv),P.push(w.displacementMapUv),P.push(w.emissiveMapUv),P.push(w.metalnessMapUv),P.push(w.roughnessMapUv),P.push(w.anisotropyMapUv),P.push(w.clearcoatMapUv),P.push(w.clearcoatNormalMapUv),P.push(w.clearcoatRoughnessMapUv),P.push(w.iridescenceMapUv),P.push(w.iridescenceThicknessMapUv),P.push(w.sheenColorMapUv),P.push(w.sheenRoughnessMapUv),P.push(w.specularMapUv),P.push(w.specularColorMapUv),P.push(w.specularIntensityMapUv),P.push(w.transmissionMapUv),P.push(w.thicknessMapUv),P.push(w.combine),P.push(w.fogExp2),P.push(w.sizeAttenuation),P.push(w.morphTargetsCount),P.push(w.morphAttributeCount),P.push(w.numDirLights),P.push(w.numPointLights),P.push(w.numSpotLights),P.push(w.numSpotLightMaps),P.push(w.numHemiLights),P.push(w.numRectAreaLights),P.push(w.numDirLightShadows),P.push(w.numPointLightShadows),P.push(w.numSpotLightShadows),P.push(w.numSpotLightShadowsWithMaps),P.push(w.numLightProbes),P.push(w.shadowMapType),P.push(w.toneMapping),P.push(w.numClippingPlanes),P.push(w.numClipIntersection),P.push(w.depthPacking)}function v(P,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),P.push(a.mask)}function b(P){let w=m[P.type],F;if(w){let fe=Xi[w];F=wo.clone(fe.uniforms)}else F=P.uniforms;return F}function H(P,w){let F;for(let fe=0,Q=h.length;fe<Q;fe++){let Y=h[fe];if(Y.cacheKey===w){F=Y,++F.usedTimes;break}}return F===void 0&&(F=new T1(i,w,P,r),h.push(F)),F}function z(P){if(--P.usedTimes===0){let w=h.indexOf(P);h[w]=h[h.length-1],h.pop(),P.destroy()}}function O(P){l.remove(P)}function W(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:H,releaseProgram:z,releaseShaderCache:O,programs:h,dispose:W}}function C1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,_,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=x),e++,p}function a(u,f,d,m,_,x){let p=o(u,f,d,m,_,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,_,x){let p=o(u,f,d,m,_,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||I1),n.length>1&&n.sort(f||Ap),s.length>1&&s.sort(f||Ap)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rp,i.set(n,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U1=0;function N1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z1(i){let e=new L1,t=D1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new dt,o=new dt;function a(c){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,_=0,x=0,p=0,A=0,v=0,b=0,H=0,z=0,O=0;c.sort(N1);for(let P=0,w=c.length;P<w;P++){let F=c[P],fe=F.color,Q=F.intensity,Y=F.distance,ie=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=fe.r*Q,u+=fe.g*Q,f+=fe.b*Q;else if(F.isLightProbe){for(let ge=0;ge<9;ge++)n.probe[ge].addScaledVector(F.sh.coefficients[ge],Q);O++}else if(F.isDirectionalLight){let ge=e.get(F);if(ge.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Ae=F.shadow,ye=t.get(F);ye.shadowIntensity=Ae.intensity,ye.shadowBias=Ae.bias,ye.shadowNormalBias=Ae.normalBias,ye.shadowRadius=Ae.radius,ye.shadowMapSize=Ae.mapSize,n.directionalShadow[d]=ye,n.directionalShadowMap[d]=ie,n.directionalShadowMatrix[d]=F.shadow.matrix,A++}n.directional[d]=ge,d++}else if(F.isSpotLight){let ge=e.get(F);ge.position.setFromMatrixPosition(F.matrixWorld),ge.color.copy(fe).multiplyScalar(Q),ge.distance=Y,ge.coneCos=Math.cos(F.angle),ge.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ge.decay=F.decay,n.spot[_]=ge;let Ae=F.shadow;if(F.map&&(n.spotLightMap[H]=F.map,H++,Ae.updateMatrices(F),F.castShadow&&z++),n.spotLightMatrix[_]=Ae.matrix,F.castShadow){let ye=t.get(F);ye.shadowIntensity=Ae.intensity,ye.shadowBias=Ae.bias,ye.shadowNormalBias=Ae.normalBias,ye.shadowRadius=Ae.radius,ye.shadowMapSize=Ae.mapSize,n.spotShadow[_]=ye,n.spotShadowMap[_]=ie,b++}_++}else if(F.isRectAreaLight){let ge=e.get(F);ge.color.copy(fe).multiplyScalar(Q),ge.halfWidth.set(F.width*.5,0,0),ge.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ge,x++}else if(F.isPointLight){let ge=e.get(F);if(ge.color.copy(F.color).multiplyScalar(F.intensity),ge.distance=F.distance,ge.decay=F.decay,F.castShadow){let Ae=F.shadow,ye=t.get(F);ye.shadowIntensity=Ae.intensity,ye.shadowBias=Ae.bias,ye.shadowNormalBias=Ae.normalBias,ye.shadowRadius=Ae.radius,ye.shadowMapSize=Ae.mapSize,ye.shadowCameraNear=Ae.camera.near,ye.shadowCameraFar=Ae.camera.far,n.pointShadow[m]=ye,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=F.shadow.matrix,v++}n.point[m]=ge,m++}else if(F.isHemisphereLight){let ge=e.get(F);ge.skyColor.copy(F.color).multiplyScalar(Q),ge.groundColor.copy(F.groundColor).multiplyScalar(Q),n.hemi[p]=ge,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let W=n.hash;(W.directionalLength!==d||W.pointLength!==m||W.spotLength!==_||W.rectAreaLength!==x||W.hemiLength!==p||W.numDirectionalShadows!==A||W.numPointShadows!==v||W.numSpotShadows!==b||W.numSpotMaps!==H||W.numLightProbes!==O)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+H-z,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=O,W.directionalLength=d,W.pointLength=m,W.spotLength=_,W.rectAreaLength=x,W.hemiLength=p,W.numDirectionalShadows=A,W.numPointShadows=v,W.numSpotShadows=b,W.numSpotMaps=H,W.numLightProbes=O,n.version=U1++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,x=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let v=c[p];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),u++}else if(v.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:n}}function Cp(i){let e=new z1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function O1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bu=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,e,t){let n=new ma,s=new Pe,r=new Pe,o=new At,a=new bu({depthPacking:Px}),l=new Su,c={},h=t.maxTextureSize,u={[Ki]:Gn,[Gn]:Ki,[tn]:tn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:F1,fragmentShader:k1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let p=this.type;this.render=function(z,O,W){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;let P=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),fe=i.state;fe.setBlending(Yi),fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);let Q=p!==Ai&&this.type===Ai,Y=p===Ai&&this.type!==Ai;for(let ie=0,ge=z.length;ie<ge;ie++){let Ae=z[ie],ye=Ae.shadow;if(ye===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;s.copy(ye.mapSize);let Le=ye.getFrameExtents();if(s.multiply(Le),r.copy(ye.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Le.x),s.x=r.x*Le.x,ye.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Le.y),s.y=r.y*Le.y,ye.mapSize.y=r.y)),ye.map===null||Q===!0||Y===!0){let B=this.type!==Ai?{minFilter:En,magFilter:En}:{};ye.map!==null&&ye.map.dispose(),ye.map=new yn(s.x,s.y,B),ye.map.texture.name=Ae.name+".shadowMap",ye.camera.updateProjectionMatrix()}i.setRenderTarget(ye.map),i.clear();let E=ye.getViewportCount();for(let B=0;B<E;B++){let $=ye.getViewport(B);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),fe.viewport(o),ye.updateMatrices(Ae,B),n=ye.getFrustum(),b(O,W,ye.camera,Ae,this.type)}ye.isPointLightShadow!==!0&&this.type===Ai&&A(ye,W),ye.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(P,w,F)};function A(z,O){let W=e.update(_);f.defines.VSM_SAMPLES!==z.blurSamples&&(f.defines.VSM_SAMPLES=z.blurSamples,d.defines.VSM_SAMPLES=z.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new yn(s.x,s.y)),f.uniforms.shadow_pass.value=z.map.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(O,null,W,f,_,null),d.uniforms.shadow_pass.value=z.mapPass.texture,d.uniforms.resolution.value=z.mapSize,d.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(O,null,W,d,_,null)}function v(z,O,W,P){let w=null,F=W.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(F!==void 0)w=F;else if(w=W.isPointLight===!0?l:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let fe=w.uuid,Q=O.uuid,Y=c[fe];Y===void 0&&(Y={},c[fe]=Y);let ie=Y[Q];ie===void 0&&(ie=w.clone(),Y[Q]=ie,O.addEventListener("dispose",H)),w=ie}if(w.visible=O.visible,w.wireframe=O.wireframe,P===Ai?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:u[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let fe=i.properties.get(w);fe.light=W}return w}function b(z,O,W,P,w){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&w===Ai)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,z.matrixWorld);let Q=e.update(z),Y=z.material;if(Array.isArray(Y)){let ie=Q.groups;for(let ge=0,Ae=ie.length;ge<Ae;ge++){let ye=ie[ge],Le=Y[ye.materialIndex];if(Le&&Le.visible){let E=v(z,Le,P,w);z.onBeforeShadow(i,z,O,W,Q,E,ye),i.renderBufferDirect(W,null,Q,E,z,ye),z.onAfterShadow(i,z,O,W,Q,E,ye)}}}else if(Y.visible){let ie=v(z,Y,P,w);z.onBeforeShadow(i,z,O,W,Q,ie,null),i.renderBufferDirect(W,null,Q,ie,z,null),z.onAfterShadow(i,z,O,W,Q,ie,null)}}let fe=z.children;for(let Q=0,Y=fe.length;Q<Y;Q++)b(fe[Q],O,W,P,w)}function H(z){z.target.removeEventListener("dispose",H);for(let W in c){let P=c[W],w=z.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}var H1={[Ch]:Ih,[Ph]:Uh,[Lh]:Nh,[co]:Dh,[Ih]:Ch,[Uh]:Ph,[Nh]:Lh,[Dh]:co};function V1(i,e){function t(){let ee=!1,Fe=new At,Me=null,Te=new At(0,0,0,0);return{setMask:function(qe){Me!==qe&&!ee&&(i.colorMask(qe,qe,qe,qe),Me=qe)},setLocked:function(qe){ee=qe},setClear:function(qe,He,ot,_t,Ft){Ft===!0&&(qe*=_t,He*=_t,ot*=_t),Fe.set(qe,He,ot,_t),Te.equals(Fe)===!1&&(i.clearColor(qe,He,ot,_t),Te.copy(Fe))},reset:function(){ee=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let ee=!1,Fe=!1,Me=null,Te=null,qe=null;return{setReversed:function(He){if(Fe!==He){let ot=e.get("EXT_clip_control");Fe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);let _t=qe;qe=null,this.setClear(_t)}Fe=He},getReversed:function(){return Fe},setTest:function(He){He?pe(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(He){Me!==He&&!ee&&(i.depthMask(He),Me=He)},setFunc:function(He){if(Fe&&(He=H1[He]),Te!==He){switch(He){case Ch:i.depthFunc(i.NEVER);break;case Ih:i.depthFunc(i.ALWAYS);break;case Ph:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case Lh:i.depthFunc(i.EQUAL);break;case Dh:i.depthFunc(i.GEQUAL);break;case Uh:i.depthFunc(i.GREATER);break;case Nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=He}},setLocked:function(He){ee=He},setClear:function(He){qe!==He&&(Fe&&(He=1-He),i.clearDepth(He),qe=He)},reset:function(){ee=!1,Me=null,Te=null,qe=null,Fe=!1}}}function s(){let ee=!1,Fe=null,Me=null,Te=null,qe=null,He=null,ot=null,_t=null,Ft=null;return{setTest:function(Tt){ee||(Tt?pe(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Tt){Fe!==Tt&&!ee&&(i.stencilMask(Tt),Fe=Tt)},setFunc:function(Tt,kn,bi){(Me!==Tt||Te!==kn||qe!==bi)&&(i.stencilFunc(Tt,kn,bi),Me=Tt,Te=kn,qe=bi)},setOp:function(Tt,kn,bi){(He!==Tt||ot!==kn||_t!==bi)&&(i.stencilOp(Tt,kn,bi),He=Tt,ot=kn,_t=bi)},setLocked:function(Tt){ee=Tt},setClear:function(Tt){Ft!==Tt&&(i.clearStencil(Tt),Ft=Tt)},reset:function(){ee=!1,Fe=null,Me=null,Te=null,qe=null,He=null,ot=null,_t=null,Ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,_=!1,x=null,p=null,A=null,v=null,b=null,H=null,z=null,O=new je(0,0,0),W=0,P=!1,w=null,F=null,fe=null,Q=null,Y=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ge=!1,Ae=0,ye=i.getParameter(i.VERSION);ye.indexOf("WebGL")!==-1?(Ae=parseFloat(/^WebGL (\d)/.exec(ye)[1]),ge=Ae>=1):ye.indexOf("OpenGL ES")!==-1&&(Ae=parseFloat(/^OpenGL ES (\d)/.exec(ye)[1]),ge=Ae>=2);let Le=null,E={},B=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),R=new At().fromArray(B),V=new At().fromArray($);function ne(ee,Fe,Me,Te){let qe=new Uint8Array(4),He=i.createTexture();i.bindTexture(ee,He),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Me;ot++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(Fe,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(Fe+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return He}let le={};le[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(co),J(!1),j(Pd),pe(i.CULL_FACE),I(Yi);function pe(ee){h[ee]!==!0&&(i.enable(ee),h[ee]=!0)}function be(ee){h[ee]!==!1&&(i.disable(ee),h[ee]=!1)}function me(ee,Fe){return u[ee]!==Fe?(i.bindFramebuffer(ee,Fe),u[ee]=Fe,ee===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Fe),ee===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Fe),!0):!1}function L(ee,Fe){let Me=d,Te=!1;if(ee){Me=f.get(Fe),Me===void 0&&(Me=[],f.set(Fe,Me));let qe=ee.textures;if(Me.length!==qe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let He=0,ot=qe.length;He<ot;He++)Me[He]=i.COLOR_ATTACHMENT0+He;Me.length=qe.length,Te=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Me)}function X(ee){return m!==ee?(i.useProgram(ee),m=ee,!0):!1}let G={[ur]:i.FUNC_ADD,[ix]:i.FUNC_SUBTRACT,[sx]:i.FUNC_REVERSE_SUBTRACT};G[rx]=i.MIN,G[ox]=i.MAX;let re={[ax]:i.ZERO,[lx]:i.ONE,[cx]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[mx]:i.SRC_ALPHA_SATURATE,[dx]:i.DST_COLOR,[ux]:i.DST_ALPHA,[hx]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[px]:i.ONE_MINUS_DST_COLOR,[fx]:i.ONE_MINUS_DST_ALPHA,[gx]:i.CONSTANT_COLOR,[xx]:i.ONE_MINUS_CONSTANT_COLOR,[yx]:i.CONSTANT_ALPHA,[_x]:i.ONE_MINUS_CONSTANT_ALPHA};function I(ee,Fe,Me,Te,qe,He,ot,_t,Ft,Tt){if(ee===Yi){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(pe(i.BLEND),_=!0),ee!==nx){if(ee!==x||Tt!==P){if((p!==ur||b!==ur)&&(i.blendEquation(i.FUNC_ADD),p=ur,b=ur),Tt)switch(ee){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}A=null,v=null,H=null,z=null,O.set(0,0,0),W=0,x=ee,P=Tt}return}qe=qe||Fe,He=He||Me,ot=ot||Te,(Fe!==p||qe!==b)&&(i.blendEquationSeparate(G[Fe],G[qe]),p=Fe,b=qe),(Me!==A||Te!==v||He!==H||ot!==z)&&(i.blendFuncSeparate(re[Me],re[Te],re[He],re[ot]),A=Me,v=Te,H=He,z=ot),(_t.equals(O)===!1||Ft!==W)&&(i.blendColor(_t.r,_t.g,_t.b,Ft),O.copy(_t),W=Ft),x=ee,P=!1}function Se(ee,Fe){ee.side===tn?be(i.CULL_FACE):pe(i.CULL_FACE);let Me=ee.side===Gn;Fe&&(Me=!Me),J(Me),ee.blending===$i&&ee.transparent===!1?I(Yi):I(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),r.setMask(ee.colorWrite);let Te=ee.stencilWrite;a.setTest(Te),Te&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),oe(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(ee){w!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),w=ee)}function j(ee){ee!==ex?(pe(i.CULL_FACE),ee!==F&&(ee===Pd?i.cullFace(i.BACK):ee===tx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),F=ee}function K(ee){ee!==fe&&(ge&&i.lineWidth(ee),fe=ee)}function oe(ee,Fe,Me){ee?(pe(i.POLYGON_OFFSET_FILL),(Q!==Fe||Y!==Me)&&(i.polygonOffset(Fe,Me),Q=Fe,Y=Me)):be(i.POLYGON_OFFSET_FILL)}function ce(ee){ee?pe(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function C(ee){ee===void 0&&(ee=i.TEXTURE0+ie-1),Le!==ee&&(i.activeTexture(ee),Le=ee)}function S(ee,Fe,Me){Me===void 0&&(Le===null?Me=i.TEXTURE0+ie-1:Me=Le);let Te=E[Me];Te===void 0&&(Te={type:void 0,texture:void 0},E[Me]=Te),(Te.type!==ee||Te.texture!==Fe)&&(Le!==Me&&(i.activeTexture(Me),Le=Me),i.bindTexture(ee,Fe||le[ee]),Te.type=ee,Te.texture=Fe)}function Z(){let ee=E[Le];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function xe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Be(){try{i.texStorage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ze(){try{i.texImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function $e(){try{i.texImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Xe(ee){R.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),R.copy(ee))}function Oe(ee){V.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),V.copy(ee))}function ct(ee,Fe){let Me=c.get(Fe);Me===void 0&&(Me=new WeakMap,c.set(Fe,Me));let Te=Me.get(ee);Te===void 0&&(Te=i.getUniformBlockIndex(Fe,ee.name),Me.set(ee,Te))}function st(ee,Fe){let Te=c.get(Fe).get(ee);l.get(Fe)!==Te&&(i.uniformBlockBinding(Fe,Te,ee.__bindingPointIndex),l.set(Fe,Te))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Le=null,E={},u={},f=new WeakMap,d=[],m=null,_=!1,x=null,p=null,A=null,v=null,b=null,H=null,z=null,O=new je(0,0,0),W=0,P=!1,w=null,F=null,fe=null,Q=null,Y=null,R.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:be,bindFramebuffer:me,drawBuffers:L,useProgram:X,setBlending:I,setMaterial:Se,setFlipSided:J,setCullFace:j,setLineWidth:K,setPolygonOffset:oe,setScissorTest:ce,activeTexture:C,bindTexture:S,unbindTexture:Z,compressedTexImage2D:xe,compressedTexImage3D:te,texImage2D:ze,texImage3D:$e,updateUBOMapping:ct,uniformBlockBinding:st,texStorage2D:Be,texStorage3D:Ee,texSubImage2D:se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Ne,scissor:Xe,viewport:Oe,reset:Ze}}function Ip(i,e,t,n){let s=G1(n);switch(t){case hm:return i*e;case fm:return i*e;case dm:return i*e*2;case ef:return i*e/s.components*s.byteLength;case tf:return i*e/s.components*s.byteLength;case pm:return i*e*2/s.components*s.byteLength;case nf:return i*e*2/s.components*s.byteLength;case um:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case sf:return i*e*4/s.components*s.byteLength;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kh:case Hh:return Math.max(i,16)*Math.max(e,8)/4;case Fh:case Bh:return Math.max(i,8)*Math.max(e,8)/2;case Vh:case Gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case ru:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mm:case au:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G1(i){switch(i){case ds:case am:return{byteLength:1,components:1};case fa:case lm:case ti:return{byteLength:2,components:1};case ju:case Qu:return{byteLength:2,components:4};case dr:case Ju:case Ii:return{byteLength:4,components:1};case cm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return d?new OffscreenCanvas(C,S):da("canvas")}function _(C,S,Z){let xe=1,te=ce(C);if((te.width>Z||te.height>Z)&&(xe=Z/Math.max(te.width,te.height)),xe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(xe*te.width),Ce=Math.floor(xe*te.height);u===void 0&&(u=m(se,Ce));let we=S?m(se,Ce):u;return we.width=se,we.height=Ce,we.getContext("2d").drawImage(C,0,0,se,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+se+"x"+Ce+")."),we}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function x(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,Z,xe,te=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se=S;if(S===i.RED&&(Z===i.FLOAT&&(se=i.R32F),Z===i.HALF_FLOAT&&(se=i.R16F),Z===i.UNSIGNED_BYTE&&(se=i.R8)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.R8UI),Z===i.UNSIGNED_SHORT&&(se=i.R16UI),Z===i.UNSIGNED_INT&&(se=i.R32UI),Z===i.BYTE&&(se=i.R8I),Z===i.SHORT&&(se=i.R16I),Z===i.INT&&(se=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(se=i.RG32F),Z===i.HALF_FLOAT&&(se=i.RG16F),Z===i.UNSIGNED_BYTE&&(se=i.RG8)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RG8UI),Z===i.UNSIGNED_SHORT&&(se=i.RG16UI),Z===i.UNSIGNED_INT&&(se=i.RG32UI),Z===i.BYTE&&(se=i.RG8I),Z===i.SHORT&&(se=i.RG16I),Z===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Z===i.UNSIGNED_INT&&(se=i.RGB32UI),Z===i.BYTE&&(se=i.RGB8I),Z===i.SHORT&&(se=i.RGB16I),Z===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Z===i.UNSIGNED_INT&&(se=i.RGBA32UI),Z===i.BYTE&&(se=i.RGBA8I),Z===i.SHORT&&(se=i.RGBA16I),Z===i.INT&&(se=i.RGBA32I)),S===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),S===i.RGBA){let Ce=te?dc:St.getTransfer(xe);Z===i.FLOAT&&(se=i.RGBA32F),Z===i.HALF_FLOAT&&(se=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(se=Ce===Bt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function b(C,S){let Z;return C?S===null||S===dr||S===fo?Z=i.DEPTH24_STENCIL8:S===Ii?Z=i.DEPTH32F_STENCIL8:S===fa&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===dr||S===fo?Z=i.DEPTH_COMPONENT24:S===Ii?Z=i.DEPTH_COMPONENT32F:S===fa&&(Z=i.DEPTH_COMPONENT16),Z}function H(C,S){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==En&&C.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function z(C){let S=C.target;S.removeEventListener("dispose",z),W(S),S.isVideoTexture&&h.delete(S)}function O(C){let S=C.target;S.removeEventListener("dispose",O),w(S)}function W(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Z=C.source,xe=f.get(Z);if(xe){let te=xe[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&P(C),Object.keys(xe).length===0&&f.delete(Z)}n.remove(C)}function P(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Z=C.source,xe=f.get(Z);delete xe[S.__cacheKey],o.memory.textures--}function w(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(S.__webglFramebuffer[xe]))for(let te=0;te<S.__webglFramebuffer[xe].length;te++)i.deleteFramebuffer(S.__webglFramebuffer[xe][te]);else i.deleteFramebuffer(S.__webglFramebuffer[xe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[xe])}else{if(Array.isArray(S.__webglFramebuffer))for(let xe=0;xe<S.__webglFramebuffer.length;xe++)i.deleteFramebuffer(S.__webglFramebuffer[xe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let xe=0;xe<S.__webglColorRenderbuffer.length;xe++)S.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[xe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=C.textures;for(let xe=0,te=Z.length;xe<te;xe++){let se=n.get(Z[xe]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(Z[xe])}n.remove(C)}let F=0;function fe(){F=0}function Q(){let C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function Y(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ie(C,S){let Z=n.get(C);if(C.isVideoTexture&&K(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let xe=C.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Z,C,S);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function ge(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){V(Z,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function Ae(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){V(Z,C,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function ye(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ne(Z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let Le={[Tn]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},E={[En]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},B={[Dx]:i.NEVER,[kx]:i.ALWAYS,[Ux]:i.LESS,[ym]:i.LEQUAL,[Nx]:i.EQUAL,[Fx]:i.GEQUAL,[zx]:i.GREATER,[Ox]:i.NOTEQUAL};function $(C,S){if(S.type===Ii&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===ra||S.magFilter===io||S.magFilter===qi||S.minFilter===wn||S.minFilter===ra||S.minFilter===io||S.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,E[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,E[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,B[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===En||S.minFilter!==io&&S.minFilter!==qi||S.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function R(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",z));let xe=S.source,te=f.get(xe);te===void 0&&(te={},f.set(xe,te));let se=Y(S);if(se!==C.__cacheKey){te[se]===void 0&&(te[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),te[se].usedTimes++;let Ce=te[C.__cacheKey];Ce!==void 0&&(te[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&P(S)),C.__cacheKey=se,C.__webglTexture=te[se].texture}return Z}function V(C,S,Z){let xe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(xe=i.TEXTURE_3D);let te=R(C,S),se=S.source;t.bindTexture(xe,C.__webglTexture,i.TEXTURE0+Z);let Ce=n.get(se);if(se.version!==Ce.__version||te===!0){t.activeTexture(i.TEXTURE0+Z);let we=St.getPrimaries(St.workingColorSpace),Ne=S.colorSpace===Os?null:St.getPrimaries(S.colorSpace),Be=S.colorSpace===Os||we===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ee=_(S.image,!1,s.maxTextureSize);Ee=oe(S,Ee);let ze=r.convert(S.format,S.colorSpace),$e=r.convert(S.type),Xe=v(S.internalFormat,ze,$e,S.colorSpace,S.isVideoTexture);$(xe,S);let Oe,ct=S.mipmaps,st=S.isVideoTexture!==!0,Ze=Ce.__version===void 0||te===!0,ee=se.dataReady,Fe=H(S,Ee);if(S.isDepthTexture)Xe=b(S.format===po,S.type),Ze&&(st?t.texStorage2D(i.TEXTURE_2D,1,Xe,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,Xe,Ee.width,Ee.height,0,ze,$e,null));else if(S.isDataTexture)if(ct.length>0){st&&Ze&&t.texStorage2D(i.TEXTURE_2D,Fe,Xe,ct[0].width,ct[0].height);for(let Me=0,Te=ct.length;Me<Te;Me++)Oe=ct[Me],st?ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,ze,$e,Oe.data):t.texImage2D(i.TEXTURE_2D,Me,Xe,Oe.width,Oe.height,0,ze,$e,Oe.data);S.generateMipmaps=!1}else st?(Ze&&t.texStorage2D(i.TEXTURE_2D,Fe,Xe,Ee.width,Ee.height),ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,ze,$e,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,Ee.width,Ee.height,0,ze,$e,Ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Xe,ct[0].width,ct[0].height,Ee.depth);for(let Me=0,Te=ct.length;Me<Te;Me++)if(Oe=ct[Me],S.format!==Vn)if(ze!==null)if(st){if(ee)if(S.layerUpdates.size>0){let qe=Ip(Oe.width,Oe.height,S.format,S.type);for(let He of S.layerUpdates){let ot=Oe.data.subarray(He*qe/Oe.data.BYTES_PER_ELEMENT,(He+1)*qe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,He,Oe.width,Oe.height,1,ze,ot)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,Ee.depth,ze,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Xe,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,Ee.depth,ze,$e,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Xe,Oe.width,Oe.height,Ee.depth,0,ze,$e,Oe.data)}else{st&&Ze&&t.texStorage2D(i.TEXTURE_2D,Fe,Xe,ct[0].width,ct[0].height);for(let Me=0,Te=ct.length;Me<Te;Me++)Oe=ct[Me],S.format!==Vn?ze!==null?st?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,ze,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Xe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,ze,$e,Oe.data):t.texImage2D(i.TEXTURE_2D,Me,Xe,Oe.width,Oe.height,0,ze,$e,Oe.data)}else if(S.isDataArrayTexture)if(st){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Xe,Ee.width,Ee.height,Ee.depth),ee)if(S.layerUpdates.size>0){let Me=Ip(Ee.width,Ee.height,S.format,S.type);for(let Te of S.layerUpdates){let qe=Ee.data.subarray(Te*Me/Ee.data.BYTES_PER_ELEMENT,(Te+1)*Me/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,Ee.width,Ee.height,1,ze,$e,qe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,$e,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,Ee.width,Ee.height,Ee.depth,0,ze,$e,Ee.data);else if(S.isData3DTexture)st?(Ze&&t.texStorage3D(i.TEXTURE_3D,Fe,Xe,Ee.width,Ee.height,Ee.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,$e,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,Ee.width,Ee.height,Ee.depth,0,ze,$e,Ee.data);else if(S.isFramebufferTexture){if(Ze)if(st)t.texStorage2D(i.TEXTURE_2D,Fe,Xe,Ee.width,Ee.height);else{let Me=Ee.width,Te=Ee.height;for(let qe=0;qe<Fe;qe++)t.texImage2D(i.TEXTURE_2D,qe,Xe,Me,Te,0,ze,$e,null),Me>>=1,Te>>=1}}else if(ct.length>0){if(st&&Ze){let Me=ce(ct[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Xe,Me.width,Me.height)}for(let Me=0,Te=ct.length;Me<Te;Me++)Oe=ct[Me],st?ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ze,$e,Oe):t.texImage2D(i.TEXTURE_2D,Me,Xe,ze,$e,Oe);S.generateMipmaps=!1}else if(st){if(Ze){let Me=ce(Ee);t.texStorage2D(i.TEXTURE_2D,Fe,Xe,Me.width,Me.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,$e,Ee)}else t.texImage2D(i.TEXTURE_2D,0,Xe,ze,$e,Ee);x(S)&&p(xe),Ce.__version=se.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,Z){if(S.image.length!==6)return;let xe=R(C,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let se=n.get(te);if(te.version!==se.__version||xe===!0){t.activeTexture(i.TEXTURE0+Z);let Ce=St.getPrimaries(St.workingColorSpace),we=S.colorSpace===Os?null:St.getPrimaries(S.colorSpace),Ne=S.colorSpace===Os||Ce===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=S.isCompressedTexture||S.image[0].isCompressedTexture,Ee=S.image[0]&&S.image[0].isDataTexture,ze=[];for(let Te=0;Te<6;Te++)!Be&&!Ee?ze[Te]=_(S.image[Te],!0,s.maxCubemapSize):ze[Te]=Ee?S.image[Te].image:S.image[Te],ze[Te]=oe(S,ze[Te]);let $e=ze[0],Xe=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),ct=v(S.internalFormat,Xe,Oe,S.colorSpace),st=S.isVideoTexture!==!0,Ze=se.__version===void 0||xe===!0,ee=te.dataReady,Fe=H(S,$e);$(i.TEXTURE_CUBE_MAP,S);let Me;if(Be){st&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ct,$e.width,$e.height);for(let Te=0;Te<6;Te++){Me=ze[Te].mipmaps;for(let qe=0;qe<Me.length;qe++){let He=Me[qe];S.format!==Vn?Xe!==null?st?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe,0,0,He.width,He.height,Xe,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe,ct,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe,0,0,He.width,He.height,Xe,Oe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe,ct,He.width,He.height,0,Xe,Oe,He.data)}}}else{if(Me=S.mipmaps,st&&Ze){Me.length>0&&Fe++;let Te=ce(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ct,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ee){st?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ze[Te].width,ze[Te].height,Xe,Oe,ze[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ct,ze[Te].width,ze[Te].height,0,Xe,Oe,ze[Te].data);for(let qe=0;qe<Me.length;qe++){let ot=Me[qe].image[Te].image;st?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe+1,0,0,ot.width,ot.height,Xe,Oe,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe+1,ct,ot.width,ot.height,0,Xe,Oe,ot.data)}}else{st?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Xe,Oe,ze[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ct,Xe,Oe,ze[Te]);for(let qe=0;qe<Me.length;qe++){let He=Me[qe];st?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe+1,0,0,Xe,Oe,He.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe+1,ct,Xe,Oe,He.image[Te])}}}x(S)&&p(i.TEXTURE_CUBE_MAP),se.__version=te.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,Z,xe,te,se){let Ce=r.convert(Z.format,Z.colorSpace),we=r.convert(Z.type),Ne=v(Z.internalFormat,Ce,we,Z.colorSpace),Be=n.get(S),Ee=n.get(Z);if(Ee.__renderTarget=S,!Be.__hasExternalTextures){let ze=Math.max(1,S.width>>se),$e=Math.max(1,S.height>>se);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,se,Ne,ze,$e,S.depth,0,Ce,we,null):t.texImage2D(te,se,Ne,ze,$e,0,Ce,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),j(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,Ee.__webglTexture,0,J(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,Ee.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let xe=S.depthTexture,te=xe&&xe.isDepthTexture?xe.type:null,se=b(S.stencilBuffer,te),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=J(S);j(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,se,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let xe=S.textures;for(let te=0;te<xe.length;te++){let se=xe[te],Ce=r.convert(se.format,se.colorSpace),we=r.convert(se.type),Ne=v(se.internalFormat,Ce,we,se.colorSpace),Be=J(S);Z&&j(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ne,S.width,S.height):j(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=n.get(S.depthTexture);xe.__renderTarget=S,(!xe.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ie(S.depthTexture,0);let te=xe.__webglTexture,se=J(S);if(S.depthTexture.format===oo)j(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(S.depthTexture.format===po)j(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function me(C){let S=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let xe=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),xe){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,xe.removeEventListener("dispose",te)};xe.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=xe}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");be(S.__webglFramebuffer,C)}else if(Z){S.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[xe]),S.__webglDepthbuffer[xe]===void 0)S.__webglDepthbuffer[xe]=i.createRenderbuffer(),pe(S.__webglDepthbuffer[xe],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),pe(S.__webglDepthbuffer,C,!1);else{let xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(C,S,Z){let xe=n.get(C);S!==void 0&&le(xe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&me(C)}function X(C){let S=C.texture,Z=n.get(C),xe=n.get(S);C.addEventListener("dispose",O);let te=C.textures,se=C.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=S.version,o.memory.textures++),se){Z.__webglFramebuffer=[];for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[we]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)Z.__webglFramebuffer[we][Ne]=i.createFramebuffer()}else Z.__webglFramebuffer[we]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let we=0;we<S.mipmaps.length;we++)Z.__webglFramebuffer[we]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let we=0,Ne=te.length;we<Ne;we++){let Be=n.get(te[we]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&j(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let we=0;we<te.length;we++){let Ne=te[we];Z.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[we]);let Be=r.convert(Ne.format,Ne.colorSpace),Ee=r.convert(Ne.type),ze=v(Ne.internalFormat,Be,Ee,Ne.colorSpace,C.isXRRenderTarget===!0),$e=J(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ze,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Z.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),$(i.TEXTURE_CUBE_MAP,S);for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)le(Z.__webglFramebuffer[we][Ne],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne);else le(Z.__webglFramebuffer[we],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);x(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let we=0,Ne=te.length;we<Ne;we++){let Be=te[we],Ee=n.get(Be);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),$(i.TEXTURE_2D,Be),le(Z.__webglFramebuffer,C,Be,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),x(Be)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,xe.__webglTexture),$(we,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)le(Z.__webglFramebuffer[Ne],C,S,i.COLOR_ATTACHMENT0,we,Ne);else le(Z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,we,0);x(S)&&p(we),t.unbindTexture()}C.depthBuffer&&me(C)}function G(C){let S=C.textures;for(let Z=0,xe=S.length;Z<xe;Z++){let te=S[Z];if(x(te)){let se=A(C),Ce=n.get(te).__webglTexture;t.bindTexture(se,Ce),p(se),t.unbindTexture()}}}let re=[],I=[];function Se(C){if(C.samples>0){if(j(C)===!1){let S=C.textures,Z=C.width,xe=C.height,te=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),we=S.length>1;if(we)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ne]);let Be=n.get(S[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,te,i.NEAREST),l===!0&&(re.length=0,I.length=0,re.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.resolveDepthBuffer===!1&&(re.push(se),I.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ne]);let Be=n.get(S[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function J(C){return Math.min(s.maxSamples,C.samples)}function j(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function oe(C,S){let Z=C.colorSpace,xe=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==An&&Z!==Os&&(St.getTransfer(Z)===Bt?(xe!==Vn||te!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=fe,this.setTexture2D=ie,this.setTexture2DArray=ge,this.setTexture3D=Ae,this.setTextureCube=ye,this.rebindTextures=L,this.setupRenderTarget=X,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=le,this.useMultisampledRTT=j}function X1(i,e){function t(n,s=Os){let r,o=St.getTransfer(s);if(n===ds)return i.UNSIGNED_BYTE;if(n===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===am)return i.BYTE;if(n===lm)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Ju)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===hm)return i.ALPHA;if(n===um)return i.RGB;if(n===Vn)return i.RGBA;if(n===fm)return i.LUMINANCE;if(n===dm)return i.LUMINANCE_ALPHA;if(n===oo)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===ef)return i.RED;if(n===tf)return i.RED_INTEGER;if(n===pm)return i.RG;if(n===nf)return i.RG_INTEGER;if(n===sf)return i.RGBA_INTEGER;if(n===El||n===Tl||n===Al||n===Rl)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fh||n===kh||n===Bh||n===Hh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vh||n===Gh||n===Wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vh||n===Gh)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xh||n===qh||n===Yh||n===$h||n===Kh||n===Zh||n===Jh||n===jh||n===Qh||n===eu||n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$h)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tu)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===ru||n===ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mm||n===au||n===lu||n===cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},q1={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),p=this._getHandJoint(c,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Hs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=new Eu,x=t.getContextAttributes(),p=null,A=null,v=[],b=[],H=new Pe,z=null,O=new on;O.viewport=new At;let W=new on;W.viewport=new At;let P=[O,W],w=new wu,F=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=v[V];return ne===void 0&&(ne=new la,v[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=v[V];return ne===void 0&&(ne=new la,v[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=v[V];return ne===void 0&&(ne=new la,v[V]=ne),ne.getHandSpace()};function Q(V){let ne=b.indexOf(V.inputSource);if(ne===-1)return;let le=v[ne];le!==void 0&&(le.update(V.inputSource,V.frame,c||o),le.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ie);for(let V=0;V<v.length;V++){let ne=b[V];ne!==null&&(b[V]=null,v[V].disconnect(ne))}F=null,fe=null,_.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,A=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),s.renderState.layers===void 0){let ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new yn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ne=null,le=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?po:oo,le=x.stencil?fo:dr);let be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new yn(f.textureWidth,f.textureHeight,{format:Vn,type:ds,depthTexture:new Fl(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),R.setContext(s),R.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(V){for(let ne=0;ne<V.removed.length;ne++){let le=V.removed[ne],pe=b.indexOf(le);pe>=0&&(b[pe]=null,v[pe].disconnect(le))}for(let ne=0;ne<V.added.length;ne++){let le=V.added[ne],pe=b.indexOf(le);if(pe===-1){for(let me=0;me<v.length;me++)if(me>=b.length){b.push(le),pe=me;break}else if(b[me]===null){b[me]=le,pe=me;break}if(pe===-1)break}let be=v[pe];be&&be.connect(le)}}let ge=new k,Ae=new k;function ye(V,ne,le){ge.setFromMatrixPosition(ne.matrixWorld),Ae.setFromMatrixPosition(le.matrixWorld);let pe=ge.distanceTo(Ae),be=ne.projectionMatrix.elements,me=le.projectionMatrix.elements,L=be[14]/(be[10]-1),X=be[14]/(be[10]+1),G=(be[9]+1)/be[5],re=(be[9]-1)/be[5],I=(be[8]-1)/be[0],Se=(me[8]+1)/me[0],J=L*I,j=L*Se,K=pe/(-I+Se),oe=K*-I;if(ne.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(oe),V.translateZ(K),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),be[10]===-1)V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let ce=L+K,C=X+K,S=J-oe,Z=j+(pe-oe),xe=G*X/C*ce,te=re*X/C*ce;V.projectionMatrix.makePerspective(S,Z,xe,te,ce,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Le(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ne=V.near,le=V.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(le=_.depthFar)),w.near=W.near=O.near=ne,w.far=W.far=O.far=le,(F!==w.near||fe!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,fe=w.far),O.layers.mask=V.layers.mask|2,W.layers.mask=V.layers.mask|4,w.layers.mask=O.layers.mask|W.layers.mask;let pe=V.parent,be=w.cameras;Le(w,pe);for(let me=0;me<be.length;me++)Le(be[me],pe);be.length===2?ye(w,O,W):w.projectionMatrix.copy(O.projectionMatrix),E(V,w,pe)};function E(V,ne,le){le===null?V.matrix.copy(ne.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply(ne.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=xo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let B=null;function $(V,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let pe=!1;le.length!==w.cameras.length&&(w.cameras.length=0,pe=!0);for(let me=0;me<le.length;me++){let L=le[me],X=null;if(d!==null)X=d.getViewport(L);else{let re=u.getViewSubImage(f,L);X=re.viewport,me===0&&(e.setRenderTargetTextures(A,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(A))}let G=P[me];G===void 0&&(G=new on,G.layers.enable(me),G.viewport=new At,P[me]=G),G.matrix.fromArray(L.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(L.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(X.x,X.y,X.width,X.height),me===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pe===!0&&w.cameras.push(G)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){let me=u.getDepthInformation(le[0]);me&&me.isValid&&me.texture&&_.init(e,me,s.renderState)}}for(let le=0;le<v.length;le++){let pe=b[le],be=v[le];pe!==null&&be!==void 0&&be.update(pe,ne,c||o)}B&&B(V,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let R=new Sm;R.setAnimationLoop($),this.setAnimationLoop=function(V){B=V},this.dispose=function(){}}},cr=new Zi,K1=new dt;function Z1(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,bm(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,A,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,b)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,A,v):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Gn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Gn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let A=e.get(p),v=A.envMap,b=A.envMapRotation;v&&(x.envMap.value=v,cr.copy(b),cr.x*=-1,cr.y*=-1,cr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),x.envMapRotation.value.setFromMatrix4(K1.makeRotationFromEuler(cr)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,A,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*A,x.scale.value=v*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,A){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let A=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let b=v.program;n.uniformBlockBinding(A,b)}function c(A,v){let b=s[A.id];b===void 0&&(m(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",x));let H=v.program;n.updateUBOMapping(A,H);let z=e.render.frame;r[A.id]!==z&&(f(A),r[A.id]=z)}function h(A){let v=u();A.__bindingPointIndex=v;let b=i.createBuffer(),H=A.__size,z=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,H,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let v=s[A.id],b=A.uniforms,H=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let z=0,O=b.length;z<O;z++){let W=Array.isArray(b[z])?b[z]:[b[z]];for(let P=0,w=W.length;P<w;P++){let F=W[P];if(d(F,z,P,H)===!0){let fe=F.__offset,Q=Array.isArray(F.value)?F.value:[F.value],Y=0;for(let ie=0;ie<Q.length;ie++){let ge=Q[ie],Ae=_(ge);typeof ge=="number"||typeof ge=="boolean"?(F.__data[0]=ge,i.bufferSubData(i.UNIFORM_BUFFER,fe+Y,F.__data)):ge.isMatrix3?(F.__data[0]=ge.elements[0],F.__data[1]=ge.elements[1],F.__data[2]=ge.elements[2],F.__data[3]=0,F.__data[4]=ge.elements[3],F.__data[5]=ge.elements[4],F.__data[6]=ge.elements[5],F.__data[7]=0,F.__data[8]=ge.elements[6],F.__data[9]=ge.elements[7],F.__data[10]=ge.elements[8],F.__data[11]=0):(ge.toArray(F.__data,Y),Y+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,fe,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,v,b,H){let z=A.value,O=v+"_"+b;if(H[O]===void 0)return typeof z=="number"||typeof z=="boolean"?H[O]=z:H[O]=z.clone(),!0;{let W=H[O];if(typeof z=="number"||typeof z=="boolean"){if(W!==z)return H[O]=z,!0}else if(W.equals(z)===!1)return W.copy(z),!0}return!1}function m(A){let v=A.uniforms,b=0,H=16;for(let O=0,W=v.length;O<W;O++){let P=Array.isArray(v[O])?v[O]:[v[O]];for(let w=0,F=P.length;w<F;w++){let fe=P[w],Q=Array.isArray(fe.value)?fe.value:[fe.value];for(let Y=0,ie=Q.length;Y<ie;Y++){let ge=Q[Y],Ae=_(ge),ye=b%H,Le=ye%Ae.boundary,E=ye+Le;b+=Le,E!==0&&H-E<Ae.storage&&(b+=H-E),fe.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),fe.__offset=b,b+=Ae.storage}}}let z=b%H;return z>0&&(b+=H-z),A.__size=b,A.__cache={},this}function _(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function x(A){let v=A.target;v.removeEventListener("dispose",x);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var kl=class{constructor(e={}){let{canvas:t=ny(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,A=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=Bs,this.toneMappingExposure=1;let b=this,H=!1,z=0,O=0,W=null,P=-1,w=null,F=new At,fe=new At,Q=null,Y=new je(0),ie=0,ge=t.width,Ae=t.height,ye=1,Le=null,E=null,B=new At(0,0,ge,Ae),$=new At(0,0,ge,Ae),R=!1,V=new ma,ne=!1,le=!1,pe=new dt,be=new dt,me=new k,L=new At,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function re(){return W===null?ye:1}let I=n;function Se(D,ae){return t.getContext(D,ae)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",He,!1),I===null){let ae="webgl2";if(I=Se(ae,D),I===null)throw Se(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let J,j,K,oe,ce,C,S,Z,xe,te,se,Ce,we,Ne,Be,Ee,ze,$e,Xe,Oe,ct,st,Ze,ee;function Fe(){J=new dM(I),J.init(),st=new X1(I,J),j=new aM(I,J,e,st),K=new V1(I,J),j.reverseDepthBuffer&&f&&K.buffers.depth.setReversed(!0),oe=new gM(I),ce=new C1,C=new W1(I,J,K,ce,j,st,oe),S=new cM(b),Z=new fM(b),xe=new Sy(I),Ze=new rM(I,xe),te=new pM(I,xe,oe,Ze),se=new yM(I,te,xe,oe),Xe=new xM(I,j,C),Ee=new lM(ce),Ce=new R1(b,S,Z,J,j,Ze,Ee),we=new Z1(b,ce),Ne=new P1,Be=new O1(J),$e=new sM(b,S,Z,K,se,d,l),ze=new B1(b,se,j),ee=new J1(I,oe,j,K),Oe=new oM(I,J,oe),ct=new mM(I,J,oe),oe.programs=Ce.programs,b.capabilities=j,b.extensions=J,b.properties=ce,b.renderLists=Ne,b.shadowMap=ze,b.state=K,b.info=oe}Fe();let Me=new Tu(b,I);this.xr=Me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let D=J.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=J.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(D){D!==void 0&&(ye=D,this.setSize(ge,Ae,!1))},this.getSize=function(D){return D.set(ge,Ae)},this.setSize=function(D,ae,_e=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ge=D,Ae=ae,t.width=Math.floor(D*ye),t.height=Math.floor(ae*ye),_e===!0&&(t.style.width=D+"px",t.style.height=ae+"px"),this.setViewport(0,0,D,ae)},this.getDrawingBufferSize=function(D){return D.set(ge*ye,Ae*ye).floor()},this.setDrawingBufferSize=function(D,ae,_e){ge=D,Ae=ae,ye=_e,t.width=Math.floor(D*_e),t.height=Math.floor(ae*_e),this.setViewport(0,0,D,ae)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(B)},this.setViewport=function(D,ae,_e,ve){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,ae,_e,ve),K.viewport(F.copy(B).multiplyScalar(ye).round())},this.getScissor=function(D){return D.copy($)},this.setScissor=function(D,ae,_e,ve){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,ae,_e,ve),K.scissor(fe.copy($).multiplyScalar(ye).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(D){K.setScissorTest(R=D)},this.setOpaqueSort=function(D){Le=D},this.setTransparentSort=function(D){E=D},this.getClearColor=function(D){return D.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(D=!0,ae=!0,_e=!0){let ve=0;if(D){let he=!1;if(W!==null){let ke=W.texture.format;he=ke===sf||ke===nf||ke===tf}if(he){let ke=W.texture.type,Ke=ke===ds||ke===dr||ke===fa||ke===fo||ke===ju||ke===Qu,et=$e.getClearColor(),tt=$e.getClearAlpha(),ut=et.r,pt=et.g,nt=et.b;Ke?(m[0]=ut,m[1]=pt,m[2]=nt,m[3]=tt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=ut,_[1]=pt,_[2]=nt,_[3]=tt,I.clearBufferiv(I.COLOR,0,_))}else ve|=I.COLOR_BUFFER_BIT}ae&&(ve|=I.DEPTH_BUFFER_BIT),_e&&(ve|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Ne.dispose(),Be.dispose(),ce.dispose(),S.dispose(),Z.dispose(),se.dispose(),Ze.dispose(),ee.dispose(),Ce.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ga),Me.removeEventListener("sessionend",Dr),Bi.stop()};function Te(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function qe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let D=oe.autoReset,ae=ze.enabled,_e=ze.autoUpdate,ve=ze.needsUpdate,he=ze.type;Fe(),oe.autoReset=D,ze.enabled=ae,ze.autoUpdate=_e,ze.needsUpdate=ve,ze.type=he}function He(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ot(D){let ae=D.target;ae.removeEventListener("dispose",ot),_t(ae)}function _t(D){Ft(D),ce.remove(D)}function Ft(D){let ae=ce.get(D).programs;ae!==void 0&&(ae.forEach(function(_e){Ce.releaseProgram(_e)}),D.isShaderMaterial&&Ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,ae,_e,ve,he,ke){ae===null&&(ae=X);let Ke=he.isMesh&&he.matrixWorld.determinant()<0,et=Rs(D,ae,_e,ve,he);K.setMaterial(ve,Ke);let tt=_e.index,ut=1;if(ve.wireframe===!0){if(tt=te.getWireframeAttribute(_e),tt===void 0)return;ut=2}let pt=_e.drawRange,nt=_e.attributes.position,bt=pt.start*ut,Dt=(pt.start+pt.count)*ut;ke!==null&&(bt=Math.max(bt,ke.start*ut),Dt=Math.min(Dt,(ke.start+ke.count)*ut)),tt!==null?(bt=Math.max(bt,0),Dt=Math.min(Dt,tt.count)):nt!=null&&(bt=Math.max(bt,0),Dt=Math.min(Dt,nt.count));let Vt=Dt-bt;if(Vt<0||Vt===1/0)return;Ze.setup(he,ve,et,_e,tt);let Qt,wt=Oe;if(tt!==null&&(Qt=xe.get(tt),wt=ct,wt.setIndex(Qt)),he.isMesh)ve.wireframe===!0?(K.setLineWidth(ve.wireframeLinewidth*re()),wt.setMode(I.LINES)):wt.setMode(I.TRIANGLES);else if(he.isLine){let it=ve.linewidth;it===void 0&&(it=1),K.setLineWidth(it*re()),he.isLineSegments?wt.setMode(I.LINES):he.isLineLoop?wt.setMode(I.LINE_LOOP):wt.setMode(I.LINE_STRIP)}else he.isPoints?wt.setMode(I.POINTS):he.isSprite&&wt.setMode(I.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)wt.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))wt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let it=he._multiDrawStarts,It=he._multiDrawCounts,Rt=he._multiDrawCount,Mn=tt?xe.get(tt).bytesPerElement:1,Bn=ce.get(ve).currentProgram.getUniforms();for(let In=0;In<Rt;In++)Bn.setValue(I,"_gl_DrawID",In),wt.render(it[In]/Mn,It[In])}else if(he.isInstancedMesh)wt.renderInstances(bt,Vt,he.count);else if(_e.isInstancedBufferGeometry){let it=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,It=Math.min(_e.instanceCount,it);wt.renderInstances(bt,Vt,It)}else wt.render(bt,Vt)};function Tt(D,ae,_e){D.transparent===!0&&D.side===tn&&D.forceSinglePass===!1?(D.side=Gn,D.needsUpdate=!0,ci(D,ae,_e),D.side=Ki,D.needsUpdate=!0,ci(D,ae,_e),D.side=tn):ci(D,ae,_e)}this.compile=function(D,ae,_e=null){_e===null&&(_e=D),p=Be.get(_e),p.init(ae),v.push(p),_e.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),D!==_e&&D.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),p.setupLights();let ve=new Set;return D.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let ke=he.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let et=ke[Ke];Tt(et,_e,he),ve.add(et)}else Tt(ke,_e,he),ve.add(ke)}),v.pop(),p=null,ve},this.compileAsync=function(D,ae,_e=null){let ve=this.compile(D,ae,_e);return new Promise(he=>{function ke(){if(ve.forEach(function(Ke){ce.get(Ke).currentProgram.isReady()&&ve.delete(Ke)}),ve.size===0){he(D);return}setTimeout(ke,10)}J.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let kn=null;function bi(D){kn&&kn(D)}function Ga(){Bi.stop()}function Dr(){Bi.start()}let Bi=new Sm;Bi.setAnimationLoop(bi),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(D){kn=D,Me.setAnimationLoop(D),D===null?Bi.stop():Bi.start()},Me.addEventListener("sessionstart",Ga),Me.addEventListener("sessionend",Dr),this.render=function(D,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(ae),ae=Me.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,ae,W),p=Be.get(D,v.length),p.init(ae),v.push(p),be.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),V.setFromProjectionMatrix(be),le=this.localClippingEnabled,ne=Ee.init(this.clippingPlanes,le),x=Ne.get(D,A.length),x.init(),A.push(x),Me.enabled===!0&&Me.isPresenting===!0){let ke=b.xr.getDepthSensingMesh();ke!==null&&Ur(ke,ae,-1/0,b.sortObjects)}Ur(D,ae,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(Le,E),G=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,G&&$e.addToRenderList(x,D),this.info.render.frame++,ne===!0&&Ee.beginShadows();let _e=p.state.shadowsArray;ze.render(_e,D,ae),ne===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=x.opaque,he=x.transmissive;if(p.setupLights(),ae.isArrayCamera){let ke=ae.cameras;if(he.length>0)for(let Ke=0,et=ke.length;Ke<et;Ke++){let tt=ke[Ke];As(ve,he,D,tt)}G&&$e.render(D);for(let Ke=0,et=ke.length;Ke<et;Ke++){let tt=ke[Ke];Qs(x,D,tt,tt.viewport)}}else he.length>0&&As(ve,he,D,ae),G&&$e.render(D),Qs(x,D,ae);W!==null&&(C.updateMultisampleRenderTarget(W),C.updateRenderTargetMipmap(W)),D.isScene===!0&&D.onAfterRender(b,D,ae),Ze.resetDefaultState(),P=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&Ee.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function Ur(D,ae,_e,ve){if(D.visible===!1)return;if(D.layers.test(ae.layers)){if(D.isGroup)_e=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ae);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||V.intersectsSprite(D)){ve&&L.setFromMatrixPosition(D.matrixWorld).applyMatrix4(be);let Ke=se.update(D),et=D.material;et.visible&&x.push(D,Ke,et,_e,L.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||V.intersectsObject(D))){let Ke=se.update(D),et=D.material;if(ve&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),L.copy(D.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),L.copy(Ke.boundingSphere.center)),L.applyMatrix4(D.matrixWorld).applyMatrix4(be)),Array.isArray(et)){let tt=Ke.groups;for(let ut=0,pt=tt.length;ut<pt;ut++){let nt=tt[ut],bt=et[nt.materialIndex];bt&&bt.visible&&x.push(D,Ke,bt,_e,L.z,nt)}}else et.visible&&x.push(D,Ke,et,_e,L.z,null)}}let ke=D.children;for(let Ke=0,et=ke.length;Ke<et;Ke++)Ur(ke[Ke],ae,_e,ve)}function Qs(D,ae,_e,ve){let he=D.opaque,ke=D.transmissive,Ke=D.transparent;p.setupLightsView(_e),ne===!0&&Ee.setGlobalState(b.clippingPlanes,_e),ve&&K.viewport(F.copy(ve)),he.length>0&&Nr(he,ae,_e),ke.length>0&&Nr(ke,ae,_e),Ke.length>0&&Nr(Ke,ae,_e),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function As(D,ae,_e,ve){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new yn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ti:ds,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let ke=p.state.transmissionRenderTarget[ve.id],Ke=ve.viewport||F;ke.setSize(Ke.z,Ke.w);let et=b.getRenderTarget();b.setRenderTarget(ke),b.getClearColor(Y),ie=b.getClearAlpha(),ie<1&&b.setClearColor(16777215,.5),b.clear(),G&&$e.render(_e);let tt=b.toneMapping;b.toneMapping=Bs;let ut=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),ne===!0&&Ee.setGlobalState(b.clippingPlanes,ve),Nr(D,_e,ve),C.updateMultisampleRenderTarget(ke),C.updateRenderTargetMipmap(ke),J.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let nt=0,bt=ae.length;nt<bt;nt++){let Dt=ae[nt],Vt=Dt.object,Qt=Dt.geometry,wt=Dt.material,it=Dt.group;if(wt.side===tn&&Vt.layers.test(ve.layers)){let It=wt.side;wt.side=Gn,wt.needsUpdate=!0,er(Vt,_e,ve,Qt,wt,it),wt.side=It,wt.needsUpdate=!0,pt=!0}}pt===!0&&(C.updateMultisampleRenderTarget(ke),C.updateRenderTargetMipmap(ke))}b.setRenderTarget(et),b.setClearColor(Y,ie),ut!==void 0&&(ve.viewport=ut),b.toneMapping=tt}function Nr(D,ae,_e){let ve=ae.isScene===!0?ae.overrideMaterial:null;for(let he=0,ke=D.length;he<ke;he++){let Ke=D[he],et=Ke.object,tt=Ke.geometry,ut=ve===null?Ke.material:ve,pt=Ke.group;et.layers.test(_e.layers)&&er(et,ae,_e,tt,ut,pt)}}function er(D,ae,_e,ve,he,ke){D.onBeforeRender(b,ae,_e,ve,he,ke),D.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),he.onBeforeRender(b,ae,_e,ve,D,ke),he.transparent===!0&&he.side===tn&&he.forceSinglePass===!1?(he.side=Gn,he.needsUpdate=!0,b.renderBufferDirect(_e,ae,ve,he,D,ke),he.side=Ki,he.needsUpdate=!0,b.renderBufferDirect(_e,ae,ve,he,D,ke),he.side=tn):b.renderBufferDirect(_e,ae,ve,he,D,ke),D.onAfterRender(b,ae,_e,ve,he,ke)}function ci(D,ae,_e){ae.isScene!==!0&&(ae=X);let ve=ce.get(D),he=p.state.lights,ke=p.state.shadowsArray,Ke=he.state.version,et=Ce.getParameters(D,he.state,ke,ae,_e),tt=Ce.getProgramCacheKey(et),ut=ve.programs;ve.environment=D.isMeshStandardMaterial?ae.environment:null,ve.fog=ae.fog,ve.envMap=(D.isMeshStandardMaterial?Z:S).get(D.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&D.envMap===null?ae.environmentRotation:D.envMapRotation,ut===void 0&&(D.addEventListener("dispose",ot),ut=new Map,ve.programs=ut);let pt=ut.get(tt);if(pt!==void 0){if(ve.currentProgram===pt&&ve.lightsStateVersion===Ke)return zr(D,et),pt}else et.uniforms=Ce.getUniforms(D),D.onBeforeCompile(et,b),pt=Ce.acquireProgram(et,tt),ut.set(tt,pt),ve.uniforms=et.uniforms;let nt=ve.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(nt.clippingPlanes=Ee.uniform),zr(D,et),ve.needsLights=Or(D),ve.lightsStateVersion=Ke,ve.needsLights&&(nt.ambientLightColor.value=he.state.ambient,nt.lightProbe.value=he.state.probe,nt.directionalLights.value=he.state.directional,nt.directionalLightShadows.value=he.state.directionalShadow,nt.spotLights.value=he.state.spot,nt.spotLightShadows.value=he.state.spotShadow,nt.rectAreaLights.value=he.state.rectArea,nt.ltc_1.value=he.state.rectAreaLTC1,nt.ltc_2.value=he.state.rectAreaLTC2,nt.pointLights.value=he.state.point,nt.pointLightShadows.value=he.state.pointShadow,nt.hemisphereLights.value=he.state.hemi,nt.directionalShadowMap.value=he.state.directionalShadowMap,nt.directionalShadowMatrix.value=he.state.directionalShadowMatrix,nt.spotShadowMap.value=he.state.spotShadowMap,nt.spotLightMatrix.value=he.state.spotLightMatrix,nt.spotLightMap.value=he.state.spotLightMap,nt.pointShadowMap.value=he.state.pointShadowMap,nt.pointShadowMatrix.value=he.state.pointShadowMatrix),ve.currentProgram=pt,ve.uniformsList=null,pt}function tr(D){if(D.uniformsList===null){let ae=D.currentProgram.getUniforms();D.uniformsList=lo.seqWithValue(ae.seq,D.uniforms)}return D.uniformsList}function zr(D,ae){let _e=ce.get(D);_e.outputColorSpace=ae.outputColorSpace,_e.batching=ae.batching,_e.batchingColor=ae.batchingColor,_e.instancing=ae.instancing,_e.instancingColor=ae.instancingColor,_e.instancingMorph=ae.instancingMorph,_e.skinning=ae.skinning,_e.morphTargets=ae.morphTargets,_e.morphNormals=ae.morphNormals,_e.morphColors=ae.morphColors,_e.morphTargetsCount=ae.morphTargetsCount,_e.numClippingPlanes=ae.numClippingPlanes,_e.numIntersection=ae.numClipIntersection,_e.vertexAlphas=ae.vertexAlphas,_e.vertexTangents=ae.vertexTangents,_e.toneMapping=ae.toneMapping}function Rs(D,ae,_e,ve,he){ae.isScene!==!0&&(ae=X),C.resetTextureUnits();let ke=ae.fog,Ke=ve.isMeshStandardMaterial?ae.environment:null,et=W===null?b.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:An,tt=(ve.isMeshStandardMaterial?Z:S).get(ve.envMap||Ke),ut=ve.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pt=!!_e.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),nt=!!_e.morphAttributes.position,bt=!!_e.morphAttributes.normal,Dt=!!_e.morphAttributes.color,Vt=Bs;ve.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Vt=b.toneMapping);let Qt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,wt=Qt!==void 0?Qt.length:0,it=ce.get(ve),It=p.state.lights;if(ne===!0&&(le===!0||D!==w)){let Hn=D===w&&ve.id===P;Ee.setState(ve,D,Hn)}let Rt=!1;ve.version===it.__version?(it.needsLights&&it.lightsStateVersion!==It.state.version||it.outputColorSpace!==et||he.isBatchedMesh&&it.batching===!1||!he.isBatchedMesh&&it.batching===!0||he.isBatchedMesh&&it.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&it.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&it.instancing===!1||!he.isInstancedMesh&&it.instancing===!0||he.isSkinnedMesh&&it.skinning===!1||!he.isSkinnedMesh&&it.skinning===!0||he.isInstancedMesh&&it.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&it.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&it.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&it.instancingMorph===!1&&he.morphTexture!==null||it.envMap!==tt||ve.fog===!0&&it.fog!==ke||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ee.numPlanes||it.numIntersection!==Ee.numIntersection)||it.vertexAlphas!==ut||it.vertexTangents!==pt||it.morphTargets!==nt||it.morphNormals!==bt||it.morphColors!==Dt||it.toneMapping!==Vt||it.morphTargetsCount!==wt)&&(Rt=!0):(Rt=!0,it.__version=ve.version);let Mn=it.currentProgram;Rt===!0&&(Mn=ci(ve,ae,he));let Bn=!1,In=!1,es=!1,Pt=Mn.getUniforms(),$n=it.uniforms;if(K.useProgram(Mn.program)&&(Bn=!0,In=!0,es=!0),ve.id!==P&&(P=ve.id,In=!0),Bn||w!==D){K.buffers.depth.getReversed()?(pe.copy(D.projectionMatrix),sy(pe),ry(pe),Pt.setValue(I,"projectionMatrix",pe)):Pt.setValue(I,"projectionMatrix",D.projectionMatrix),Pt.setValue(I,"viewMatrix",D.matrixWorldInverse);let Vi=Pt.map.cameraPosition;Vi!==void 0&&Vi.setValue(I,me.setFromMatrixPosition(D.matrixWorld)),j.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,In=!0,es=!0)}if(he.isSkinnedMesh){Pt.setOptional(I,he,"bindMatrix"),Pt.setOptional(I,he,"bindMatrixInverse");let Hn=he.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Pt.setValue(I,"boneTexture",Hn.boneTexture,C))}he.isBatchedMesh&&(Pt.setOptional(I,he,"batchingTexture"),Pt.setValue(I,"batchingTexture",he._matricesTexture,C),Pt.setOptional(I,he,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",he._indirectTexture,C),Pt.setOptional(I,he,"batchingColorTexture"),he._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",he._colorsTexture,C));let Hi=_e.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Xe.update(he,_e,Mn),(In||it.receiveShadow!==he.receiveShadow)&&(it.receiveShadow=he.receiveShadow,Pt.setValue(I,"receiveShadow",he.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&($n.envMap.value=tt,$n.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&ae.environment!==null&&($n.envMapIntensity.value=ae.environmentIntensity),In&&(Pt.setValue(I,"toneMappingExposure",b.toneMappingExposure),it.needsLights&&Wa($n,es),ke&&ve.fog===!0&&we.refreshFogUniforms($n,ke),we.refreshMaterialUniforms($n,ve,ye,Ae,p.state.transmissionRenderTarget[D.id]),lo.upload(I,tr(it),$n,C)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(lo.upload(I,tr(it),$n,C),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Pt.setValue(I,"center",he.center),Pt.setValue(I,"modelViewMatrix",he.modelViewMatrix),Pt.setValue(I,"normalMatrix",he.normalMatrix),Pt.setValue(I,"modelMatrix",he.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Hn=ve.uniformsGroups;for(let Vi=0,Pn=Hn.length;Vi<Pn;Vi++){let nr=Hn[Vi];ee.update(nr,Mn),ee.bind(nr,Mn)}}return Mn}function Wa(D,ae){D.ambientLightColor.needsUpdate=ae,D.lightProbe.needsUpdate=ae,D.directionalLights.needsUpdate=ae,D.directionalLightShadows.needsUpdate=ae,D.pointLights.needsUpdate=ae,D.pointLightShadows.needsUpdate=ae,D.spotLights.needsUpdate=ae,D.spotLightShadows.needsUpdate=ae,D.rectAreaLights.needsUpdate=ae,D.hemisphereLights.needsUpdate=ae}function Or(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(D,ae,_e){ce.get(D.texture).__webglTexture=ae,ce.get(D.depthTexture).__webglTexture=_e;let ve=ce.get(D);ve.__hasExternalTextures=!0,ve.__autoAllocateDepthBuffer=_e===void 0,ve.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ae){let _e=ce.get(D);_e.__webglFramebuffer=ae,_e.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(D,ae=0,_e=0){W=D,z=ae,O=_e;let ve=!0,he=null,ke=!1,Ke=!1;if(D){let tt=ce.get(D);if(tt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(I.FRAMEBUFFER,null),ve=!1;else if(tt.__webglFramebuffer===void 0)C.setupRenderTarget(D);else if(tt.__hasExternalTextures)C.rebindTextures(D,ce.get(D.texture).__webglTexture,ce.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let nt=D.depthTexture;if(tt.__boundDepthTexture!==nt){if(nt!==null&&ce.has(nt)&&(D.width!==nt.image.width||D.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(D)}}let ut=D.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ke=!0);let pt=ce.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(pt[ae])?he=pt[ae][_e]:he=pt[ae],ke=!0):D.samples>0&&C.useMultisampledRTT(D)===!1?he=ce.get(D).__webglMultisampledFramebuffer:Array.isArray(pt)?he=pt[_e]:he=pt,F.copy(D.viewport),fe.copy(D.scissor),Q=D.scissorTest}else F.copy(B).multiplyScalar(ye).floor(),fe.copy($).multiplyScalar(ye).floor(),Q=R;if(K.bindFramebuffer(I.FRAMEBUFFER,he)&&ve&&K.drawBuffers(D,he),K.viewport(F),K.scissor(fe),K.setScissorTest(Q),ke){let tt=ce.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+ae,tt.__webglTexture,_e)}else if(Ke){let tt=ce.get(D.texture),ut=ae||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.__webglTexture,_e||0,ut)}P=-1},this.readRenderTargetPixels=function(D,ae,_e,ve,he,ke,Ke){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et){K.bindFramebuffer(I.FRAMEBUFFER,et);try{let tt=D.texture,ut=tt.format,pt=tt.type;if(!j.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=D.width-ve&&_e>=0&&_e<=D.height-he&&I.readPixels(ae,_e,ve,he,st.convert(ut),st.convert(pt),ke)}finally{let tt=W!==null?ce.get(W).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(D,ae,_e,ve,he,ke,Ke){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et){let tt=D.texture,ut=tt.format,pt=tt.type;if(!j.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=D.width-ve&&_e>=0&&_e<=D.height-he){K.bindFramebuffer(I.FRAMEBUFFER,et);let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ke.byteLength,I.STREAM_READ),I.readPixels(ae,_e,ve,he,st.convert(ut),st.convert(pt),0);let bt=W!==null?ce.get(W).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,bt);let Dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await iy(I,Dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ke),I.deleteBuffer(nt),I.deleteSync(Dt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ae=null,_e=0){D.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,D=arguments[1]);let ve=Math.pow(2,-_e),he=Math.floor(D.image.width*ve),ke=Math.floor(D.image.height*ve),Ke=ae!==null?ae.x:0,et=ae!==null?ae.y:0;C.setTexture2D(D,0),I.copyTexSubImage2D(I.TEXTURE_2D,_e,0,0,Ke,et,he,ke),K.unbindTexture()},this.copyTextureToTexture=function(D,ae,_e=null,ve=null,he=0){D.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),ve=arguments[0]||null,D=arguments[1],ae=arguments[2],he=arguments[3]||0,_e=null);let ke,Ke,et,tt,ut,pt,nt,bt,Dt,Vt=D.isCompressedTexture?D.mipmaps[he]:D.image;_e!==null?(ke=_e.max.x-_e.min.x,Ke=_e.max.y-_e.min.y,et=_e.isBox3?_e.max.z-_e.min.z:1,tt=_e.min.x,ut=_e.min.y,pt=_e.isBox3?_e.min.z:0):(ke=Vt.width,Ke=Vt.height,et=Vt.depth||1,tt=0,ut=0,pt=0),ve!==null?(nt=ve.x,bt=ve.y,Dt=ve.z):(nt=0,bt=0,Dt=0);let Qt=st.convert(ae.format),wt=st.convert(ae.type),it;ae.isData3DTexture?(C.setTexture3D(ae,0),it=I.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(C.setTexture2DArray(ae,0),it=I.TEXTURE_2D_ARRAY):(C.setTexture2D(ae,0),it=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ae.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ae.unpackAlignment);let It=I.getParameter(I.UNPACK_ROW_LENGTH),Rt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Mn=I.getParameter(I.UNPACK_SKIP_PIXELS),Bn=I.getParameter(I.UNPACK_SKIP_ROWS),In=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,tt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,pt);let es=D.isDataArrayTexture||D.isData3DTexture,Pt=ae.isDataArrayTexture||ae.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let $n=ce.get(D),Hi=ce.get(ae),Hn=ce.get($n.__renderTarget),Vi=ce.get(Hi.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,Hn.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Pn=0;Pn<et;Pn++)es&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.get(D).__webglTexture,he,pt+Pn),D.isDepthTexture?(Pt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.get(ae).__webglTexture,he,Dt+Pn),I.blitFramebuffer(tt,ut,ke,Ke,nt,bt,ke,Ke,I.DEPTH_BUFFER_BIT,I.NEAREST)):Pt?I.copyTexSubImage3D(it,he,nt,bt,Dt+Pn,tt,ut,ke,Ke):I.copyTexSubImage2D(it,he,nt,bt,Dt+Pn,tt,ut,ke,Ke);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pt?D.isDataTexture||D.isData3DTexture?I.texSubImage3D(it,he,nt,bt,Dt,ke,Ke,et,Qt,wt,Vt.data):ae.isCompressedArrayTexture?I.compressedTexSubImage3D(it,he,nt,bt,Dt,ke,Ke,et,Qt,Vt.data):I.texSubImage3D(it,he,nt,bt,Dt,ke,Ke,et,Qt,wt,Vt):D.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,he,nt,bt,ke,Ke,Qt,wt,Vt.data):D.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,he,nt,bt,Vt.width,Vt.height,Qt,Vt.data):I.texSubImage2D(I.TEXTURE_2D,he,nt,bt,ke,Ke,Qt,wt,Vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,It),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Mn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,In),he===0&&ae.generateMipmaps&&I.generateMipmap(it),K.unbindTexture()},this.copyTextureToTexture3D=function(D,ae,_e=null,ve=null,he=0){return D.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,ve=arguments[1]||null,D=arguments[2],ae=arguments[3],he=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ae,_e,ve,he)},this.initRenderTarget=function(D){ce.get(D).__webglFramebuffer===void 0&&C.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?C.setTextureCube(D,0):D.isData3DTexture?C.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?C.setTexture2DArray(D,0):C.setTexture2D(D,0),K.unbindTexture()},this.resetState=function(){z=0,O=0,W=null,K.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Bl=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new k,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qn=class extends Wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,Zo=new k,Qr=new k,eo=new k,to=new Pe,Jo=new Pe,Rm=new dt,fl=new k,jo=new k,dl=new k,Pp=new Pe,yh=new Pe,Lp=new Pe,pi=class extends $t{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _o(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new mr(n,3,0,!1)),jr.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-eo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pl(fl.set(-.5,-.5,0),eo,o,Qr,s,r),pl(jo.set(.5,-.5,0),eo,o,Qr,s,r),pl(dl.set(.5,.5,0),eo,o,Qr,s,r),Pp.set(0,0),yh.set(1,0),Lp.set(1,1);let a=e.ray.intersectTriangle(fl,jo,dl,!1,Zo);if(a===null&&(pl(jo.set(-.5,.5,0),eo,o,Qr,s,r),yh.set(0,1),a=e.ray.intersectTriangle(fl,dl,jo,!1,Zo),a===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:Fs.getInterpolation(Zo,fl,jo,dl,Pp,yh,Lp,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pl(i,e,t,n,s,r){to.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jo.x=r*to.x-s*to.y,Jo.y=s*to.x+r*to.y):Jo.copy(to),i.copy(e),i.x+=Jo.x,i.y+=Jo.y,i.applyMatrix4(Rm)}var Dp=new k,Up=new At,Np=new At,j1=new k,zp=new dt,ml=new k,_h=new jn,Op=new dt,vh=new pr,Hl=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ud,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ml),this.boundingBox.expandByPoint(ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ml),this.boundingSphere.expandByPoint(ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_h.copy(this.boundingSphere),_h.applyMatrix4(s),e.ray.intersectsSphere(_h)!==!1&&(Op.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Op),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,e),Np.fromBufferAttribute(s.attributes.skinWeight,e),Dp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Np.getComponent(r);if(o!==0){let a=Up.getComponent(r);zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(j1.copy(Dp).applyMatrix4(zp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ga=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},vo=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=En,h=En,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fp=new dt,Q1=new dt,Vl=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Q1;Fp.multiplyMatrices(a,t[r]),Fp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vo(t,e,e,Vn,Ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ga),this.bones.push(o),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Pi=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new dt,kp=new dt,gl=[],Bp=new di,eb=new dt,Qo=new at,ea=new jn,ps=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),Bp.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(Bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),ea.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),kp.multiplyMatrices(n,no),Qo.matrixWorld=kp,Qo.raycast(e,gl);for(let o=0,a=gl.length;o<a;o++){let l=gl[o];l.instanceId=r,l.object=this,t.push(l)}gl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vo(new Float32Array(s*this.count),s,this.count,ef,Ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xa=class extends Wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new k,Wl=new k,Hp=new dt,ta=new pr,xl=new jn,Mh=new k,Vp=new k,Mo=class extends $t{constructor(e=new Ct,t=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Wl);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;Hp.copy(s).invert(),ta.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,x=m-1;_<x;_+=c){let p=h.getX(_),A=h.getX(_+1),v=yl(this,e,ta,l,p,A);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(m-1),x=h.getX(d),p=yl(this,e,ta,l,_,x);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,x=m-1;_<x;_+=c){let p=yl(this,e,ta,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=yl(this,e,ta,l,m-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Gl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Gl,Wl,Mh,Vp)>n)return;Mh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mh);if(!(l<e.near||l>e.far))return{distance:l,point:Vp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Gp=new k,Wp=new k,Xl=class extends Mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gp.fromBufferAttribute(t,s),Wp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gp.distanceTo(Wp);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ql=class extends Mo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ya=class extends Wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xp=new dt,Au=new pr,_l=new jn,vl=new k,Yl=class extends $t{constructor(e=new Ct,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;Xp.copy(s).invert(),Au.copy(e.ray).applyMatrix4(Xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let x=c.getX(m);vl.fromBufferAttribute(u,x),qp(vl,x,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)vl.fromBufferAttribute(u,m),qp(vl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qp(i,e,t,n,s,r,o){let a=Au.distanceSqToPoint(i);if(a<t){let l=new k;Au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qt=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Pe:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],o=[],a=new k,l=new dt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_a=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ru=class extends _a{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ml=new k,bh=new af,Sh=new af,wh=new af,Cu=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ml.subVectors(s[0],s[1]).add(s[0]),c=Ml);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),bh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,x),Sh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,x),wh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,x)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function tb(i,e){let t=1-i;return t*t*e}function nb(i,e){return 2*(1-i)*i*e}function ib(i,e){return i*i*e}function ca(i,e,t,n){return tb(i,e)+nb(i,t)+ib(i,n)}function sb(i,e){let t=1-i;return t*t*t*e}function rb(i,e){let t=1-i;return 3*t*t*i*e}function ob(i,e){return 3*(1-i)*i*i*e}function ab(i,e){return i*i*i*e}function ha(i,e,t,n,s){return sb(i,e)+rb(i,t)+ob(i,n)+ab(i,s)}var $l=class extends mi{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends mi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y),ha(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends mi{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pu=class extends mi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends mi{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends mi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y),ca(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Yp(a,l.x,c.x,h.x,u.x),Yp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Du=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:Cu,CubicBezierCurve:$l,CubicBezierCurve3:Iu,EllipseCurve:_a,LineCurve:Kl,LineCurve3:Pu,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:Lu,SplineCurve:Jl}),Uu=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Du[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Du[s.type]().fromJSON(s))}return this}},jl=class extends Uu{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kl(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zl(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new $l(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new _a(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var va=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,h=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Li=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],x=n/2,p=0;A(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function A(){let b=new k,H=new k,z=0,O=(t-e)/n;for(let W=0;W<=r;W++){let P=[],w=W/r,F=w*(t-e)+e;for(let fe=0;fe<=s;fe++){let Q=fe/s,Y=Q*l+a,ie=Math.sin(Y),ge=Math.cos(Y);H.x=F*ie,H.y=-w*n+x,H.z=F*ge,u.push(H.x,H.y,H.z),b.set(ie,O,ge).normalize(),f.push(b.x,b.y,b.z),d.push(Q,1-w),P.push(m++)}_.push(P)}for(let W=0;W<s;W++)for(let P=0;P<r;P++){let w=_[P][W],F=_[P+1][W],fe=_[P+1][W+1],Q=_[P][W+1];(e>0||P!==0)&&(h.push(w,F,Q),z+=3),(t>0||P!==r-1)&&(h.push(F,fe,Q),z+=3)}c.addGroup(p,z,0),p+=z}function v(b){let H=m,z=new Pe,O=new k,W=0,P=b===!0?e:t,w=b===!0?1:-1;for(let fe=1;fe<=s;fe++)u.push(0,x*w,0),f.push(0,w,0),d.push(.5,.5),m++;let F=m;for(let fe=0;fe<=s;fe++){let Y=fe/s*l+a,ie=Math.cos(Y),ge=Math.sin(Y);O.x=P*ge,O.y=x*w,O.z=P*ie,u.push(O.x,O.y,O.z),f.push(0,w,0),z.x=ie*.5+.5,z.y=ge*.5*w+.5,d.push(z.x,z.y),m++}for(let fe=0;fe<s;fe++){let Q=H+fe,Y=F+fe;b===!0?h.push(Y,Y+1,Q):h.push(Y+1,Y,Q),W+=3}c.addGroup(p,W,b===!0?1:2),p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ma=class extends jl{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jl().fromJSON(s))}return this}},lb={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=db(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ba(r,o,t,a,l,d,0),o}};function Cm(i,e,t,n,s){let r,o;if(s===wb(i,e,t,n)>0)for(r=e;r<t;r+=n)o=$p(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=$p(r,i[r],i[r+1],o);return o&&gc(o,o.next)&&(wa(o),o=o.next),o}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gc(t,t.next)||Zt(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&yb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?hb(i,n,s,r):cb(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),wa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ub(gr(i),e,t),ba(i,e,t,n,s,r,2)):o===2&&fb(i,e,t,n,s,r):ba(gr(i),e,t,n,s,r,1);break}}}function cb(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ro(s,a,r,l,o,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hb(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=Nu(d,m,e,t,n),A=Nu(_,x,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=p&&b&&b.z<=A;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ro(a,h,l,u,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&ro(a,h,l,u,c,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ro(a,h,l,u,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=A;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&ro(a,h,l,u,c,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ub(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!gc(s,r)&&Im(s,n,n.next,r)&&Sa(s,r)&&Sa(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),wa(n),wa(n.next),n=i=r),n=n.next}while(n!==i);return gr(n)}function fb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mb(o,a)){let l=Pm(o,a);o=gr(o,o.next),l=gr(l,l.next),ba(o,e,t,n,s,r,0),ba(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function db(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Cm(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(vb(c));for(s.sort(pb),r=0;r<s.length;r++)t=mb(s[r],t);return t}function pb(i,e){return i.x-e.x}function mb(i,e){let t=gb(i,e);if(!t)return e;let n=Pm(t,i);return gr(n,n.next),gr(t,t.next)}function gb(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ro(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Sa(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&xb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function xb(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function yb(i,e,t,n){let s=i;do s.z===0&&(s.z=Nu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_b(s)}function _b(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Nu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ro(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Mb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bb(i,e)&&(Sa(i,e)&&Sa(e,i)&&Sb(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||gc(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gc(i,e){return i.x===e.x&&i.y===e.y}function Im(i,e,t,n){let s=Sl(Zt(i,e,t)),r=Sl(Zt(i,e,n)),o=Sl(Zt(t,n,i)),a=Sl(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&bl(i,t,e)||r===0&&bl(i,n,e)||o===0&&bl(t,i,n)||a===0&&bl(t,e,n))}function bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sl(i){return i>0?1:i<0?-1:0}function bb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Im(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sa(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Sb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pm(i,e){let t=new zu(i.i,i.x,i.y),n=new zu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $p(i,e,t,n){let s=new zu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kp(e),Zp(n,e);let o=e.length;t.forEach(Kp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zp(n,t[l]);let a=lb.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ql=class i extends Ct{constructor(e=new Ma([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Eb,v,b=!1,H,z,O,W;p&&(v=p.getSpacedPoints(h),b=!0,f=!1,H=p.computeFrenetFrames(h,!1),z=new k,O=new k,W=new k),f||(x=0,d=0,m=0,_=0);let P=a.extractPoints(c),w=P.shape,F=P.holes;if(!us.isClockWise(w)){w=w.reverse();for(let G=0,re=F.length;G<re;G++){let I=F[G];us.isClockWise(I)&&(F[G]=I.reverse())}}let Q=us.triangulateShape(w,F),Y=w;for(let G=0,re=F.length;G<re;G++){let I=F[G];w=w.concat(I)}function ie(G,re,I){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(re,I)}let ge=w.length,Ae=Q.length;function ye(G,re,I){let Se,J,j,K=G.x-re.x,oe=G.y-re.y,ce=I.x-G.x,C=I.y-G.y,S=K*K+oe*oe,Z=K*C-oe*ce;if(Math.abs(Z)>Number.EPSILON){let xe=Math.sqrt(S),te=Math.sqrt(ce*ce+C*C),se=re.x-oe/xe,Ce=re.y+K/xe,we=I.x-C/te,Ne=I.y+ce/te,Be=((we-se)*C-(Ne-Ce)*ce)/(K*C-oe*ce);Se=se+K*Be-G.x,J=Ce+oe*Be-G.y;let Ee=Se*Se+J*J;if(Ee<=2)return new Pe(Se,J);j=Math.sqrt(Ee/2)}else{let xe=!1;K>Number.EPSILON?ce>Number.EPSILON&&(xe=!0):K<-Number.EPSILON?ce<-Number.EPSILON&&(xe=!0):Math.sign(oe)===Math.sign(C)&&(xe=!0),xe?(Se=-oe,J=K,j=Math.sqrt(S)):(Se=K,J=oe,j=Math.sqrt(S/2))}return new Pe(Se/j,J/j)}let Le=[];for(let G=0,re=Y.length,I=re-1,Se=G+1;G<re;G++,I++,Se++)I===re&&(I=0),Se===re&&(Se=0),Le[G]=ye(Y[G],Y[I],Y[Se]);let E=[],B,$=Le.concat();for(let G=0,re=F.length;G<re;G++){let I=F[G];B=[];for(let Se=0,J=I.length,j=J-1,K=Se+1;Se<J;Se++,j++,K++)j===J&&(j=0),K===J&&(K=0),B[Se]=ye(I[Se],I[j],I[K]);E.push(B),$=$.concat(B)}for(let G=0;G<x;G++){let re=G/x,I=d*Math.cos(re*Math.PI/2),Se=m*Math.sin(re*Math.PI/2)+_;for(let J=0,j=Y.length;J<j;J++){let K=ie(Y[J],Le[J],Se);pe(K.x,K.y,-I)}for(let J=0,j=F.length;J<j;J++){let K=F[J];B=E[J];for(let oe=0,ce=K.length;oe<ce;oe++){let C=ie(K[oe],B[oe],Se);pe(C.x,C.y,-I)}}}let R=m+_;for(let G=0;G<ge;G++){let re=f?ie(w[G],$[G],R):w[G];b?(O.copy(H.normals[0]).multiplyScalar(re.x),z.copy(H.binormals[0]).multiplyScalar(re.y),W.copy(v[0]).add(O).add(z),pe(W.x,W.y,W.z)):pe(re.x,re.y,0)}for(let G=1;G<=h;G++)for(let re=0;re<ge;re++){let I=f?ie(w[re],$[re],R):w[re];b?(O.copy(H.normals[G]).multiplyScalar(I.x),z.copy(H.binormals[G]).multiplyScalar(I.y),W.copy(v[G]).add(O).add(z),pe(W.x,W.y,W.z)):pe(I.x,I.y,u/h*G)}for(let G=x-1;G>=0;G--){let re=G/x,I=d*Math.cos(re*Math.PI/2),Se=m*Math.sin(re*Math.PI/2)+_;for(let J=0,j=Y.length;J<j;J++){let K=ie(Y[J],Le[J],Se);pe(K.x,K.y,u+I)}for(let J=0,j=F.length;J<j;J++){let K=F[J];B=E[J];for(let oe=0,ce=K.length;oe<ce;oe++){let C=ie(K[oe],B[oe],Se);b?pe(C.x,C.y+v[h-1].y,v[h-1].x+I):pe(C.x,C.y,u+I)}}}V(),ne();function V(){let G=s.length/3;if(f){let re=0,I=ge*re;for(let Se=0;Se<Ae;Se++){let J=Q[Se];be(J[2]+I,J[1]+I,J[0]+I)}re=h+x*2,I=ge*re;for(let Se=0;Se<Ae;Se++){let J=Q[Se];be(J[0]+I,J[1]+I,J[2]+I)}}else{for(let re=0;re<Ae;re++){let I=Q[re];be(I[2],I[1],I[0])}for(let re=0;re<Ae;re++){let I=Q[re];be(I[0]+ge*h,I[1]+ge*h,I[2]+ge*h)}}n.addGroup(G,s.length/3-G,0)}function ne(){let G=s.length/3,re=0;le(Y,re),re+=Y.length;for(let I=0,Se=F.length;I<Se;I++){let J=F[I];le(J,re),re+=J.length}n.addGroup(G,s.length/3-G,1)}function le(G,re){let I=G.length;for(;--I>=0;){let Se=I,J=I-1;J<0&&(J=G.length-1);for(let j=0,K=h+x*2;j<K;j++){let oe=ge*j,ce=ge*(j+1),C=re+Se+oe,S=re+J+oe,Z=re+J+ce,xe=re+Se+ce;me(C,S,Z,xe)}}}function pe(G,re,I){l.push(G),l.push(re),l.push(I)}function be(G,re,I){L(G),L(re),L(I);let Se=s.length/3,J=A.generateTopUV(n,s,Se-3,Se-2,Se-1);X(J[0]),X(J[1]),X(J[2])}function me(G,re,I,Se){L(G),L(re),L(Se),L(re),L(I),L(Se);let J=s.length/3,j=A.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);X(j[0]),X(j[1]),X(j[3]),X(j[1]),X(j[2]),X(j[3])}function L(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function X(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Du[s.type]().fromJSON(s)),new i(n,e.options)}},Eb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,o),new Pe(a,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-u),new Pe(f,1-m),new Pe(_,1-p)]:[new Pe(a,1-l),new Pe(h,1-u),new Pe(d,1-m),new Pe(x,1-p)]}};function Tb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Un=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new k,m=new Pe;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let p=r+x/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let x=_*(n+1);for(let p=0;p<n;p++){let A=p+x,v=A,b=A+n+1,H=A+n+2,z=A+1;a.push(v,b,z),a.push(b,H,z)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Et=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xm,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function wl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ab(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Lm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ou=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zd:r=e,a=2*t-n;break;case Od:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zd:o=e,l=2*n-t;break;case Od:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,x=_*m,p=-f*x+2*f*_-f*m,A=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-d)*x+(1.5+d)*_+.5*m,b=d*x-d*_;for(let H=0;H!==a;++H)r[H]=p*o[h+H]+A*o[c+H]+v*o[l+H]+b*o[u+H];return r}},Fu=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ku=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wl(t,this.TimeBufferType),this.values=wl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wl(e.times,Array),values:wl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ou(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ab(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=go;var Ws=class extends gi{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=mo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends gi{};ec.prototype.ValueTypeName="color";var ms=class extends gi{};ms.prototype.ValueTypeName="number";var Bu=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},gs=class extends gi{InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends gi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=mo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends gi{};xs.prototype.ValueTypeName="vector";var tc=class{constructor(e="",t=-1,n=[],s=Cx){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ib(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(gi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Rb(l);l=Jp(l,1,h),c=Jp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ms(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,_){if(d.length!==0){let x=[],p=[];Lm(d,x,p,m),x.length!==0&&_.push(new u(f,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(let _ in d){let x=[],p=[];for(let A=0;A!==f[m].morphTargets.length;++A){let v=f[m];x.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new ms(".morphTargetInfluence["+_+"]",x,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(xs,d+".position",f,"pos",s),n(gs,d+".quaternion",f,"rot",s),n(xs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Cb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return ec;case"quaternion":return gs;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ib(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cb(i.type);if(i.times===void 0){let t=[],n=[];Lm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ks={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Pb=new Hu,ys=class{constructor(e){this.manager=e!==void 0?e:Pb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends ys{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ks.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=as[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,_=0,x=new ReadableStream({start(p){A();function A(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{_+=b.byteLength;let H=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let z=0,O=h.length;z<O;z++){let W=h[z];W.onProgress&&W.onProgress(H)}p.enqueue(b),A()}},v=>{p.error(v)})}}});return new Response(x)}else throw new Vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ks.add(e,c);let h=as[e];delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),c;delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Gu=class extends ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ks.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=da("img");function l(){h(),ks.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var nc=class extends ys{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new Gu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},bo=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ic=class extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eh=new dt,jp=new k,Qp=new k,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(jp),Qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qp),t.updateMatrixWorld(),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends Ta{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=xo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sc=class extends bo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},em=new dt,na=new k,Th=new k,Xu=class extends Ta{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),na.setFromMatrixPosition(e.matrixWorld),n.position.copy(na),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),s.makeTranslation(-na.x,-na.y,-na.z),em.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(em)}},xr=class extends bo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qu=class extends Ta{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rc=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var oc=class extends ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ks.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ks.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ks.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ks.add(e,l),r.manager.itemStart(e)}};var ac=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=tm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function tm(){return performance.now()}var lf="\\[\\]\\.:\\/",Lb=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",Db="[^"+lf.replace("\\.","")+"]",Ub=/((?:WC+[\/:])*)/.source.replace("WC",cf),Nb=/(WCOD+)?/.source.replace("WCOD",Db),zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),Ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Fb=new RegExp("^"+Ub+Nb+zb+Ob+"$"),kb=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lb,"")}static parseTrackName(e){let t=Fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Yu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ww=new Float32Array(1);var nm=new dt,lc=class{constructor(e,t,n=0,s=1/0){this.ray=new pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nm),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(im),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$u(e[s],this,n,t);return n.sort(im),n}};function im(i,e){return i.distance-e.distance}function $u(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$u(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ni(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function hf(i){let e=0;for(let t=0,n=i.length;t<n;t+=2){let s=(t+2)%n;e+=i[t]*i[s+1]-i[s]*i[t+1]}return e/2}function _n(i,e,t){let n=!1;for(let s=0,r=i.length,o=r-2;s<r;o=s,s+=2)i[s+1]>t!=i[o+1]>t&&e<(i[o]-i[s])*(t-i[s+1])/(i[o+1]-i[s+1])+i[s]&&(n=!n);return n}function Rn(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let r=0;r<i.length;r+=2)i[r]<e&&(e=i[r]),i[r]>n&&(n=i[r]),i[r+1]<t&&(t=i[r+1]),i[r+1]>s&&(s=i[r+1]);return{x0:e,z0:t,x1:n,z1:s}}function _s(i){let e=null,t=i.length;for(let p=0;p<t;p+=2){let A=(p+2)%t,v=i[A]-i[p],b=i[A+1]-i[p+1],H=Math.hypot(v,b);if(H<.5)continue;v/=H,b/=H;let z=-b,O=v,W=1/0,P=-1/0,w=1/0,F=-1/0;for(let Q=0;Q<t;Q+=2){let Y=i[Q]*v+i[Q+1]*b,ie=i[Q]*z+i[Q+1]*O;Y<W&&(W=Y),Y>P&&(P=Y),ie<w&&(w=ie),ie>F&&(F=ie)}let fe=(P-W)*(F-w);(!e||fe<e.area)&&(e={area:fe,ux:v,uz:b,vx:z,vz:O,u0:W,u1:P,v0:w,v1:F})}e||(e={area:1,ux:1,uz:0,vx:0,vz:1,u0:i[0]-.5,u1:i[0]+.5,v0:i[1]-.5,v1:i[1]+.5});let{ux:n,uz:s,vx:r,vz:o,u0:a,u1:l,v0:c,v1:h}=e,u=(l-a)/2,f=(h-c)/2,d=(a+l)/2,m=(c+h)/2,_=n*d+r*m,x=s*d+o*m;return f>u&&([n,s,r,o]=[r,o,-n,-s],[u,f]=[f,u]),{cx:_,cz:x,ux:n,uz:s,vx:r,vz:o,hu:u,hv:f}}function xc(i,e){let t=[],n=i.length/2;for(let s=0;s<n;s++){let r=Math.max(0,s-1),o=Math.min(n-1,s+1),a=i[o*2]-i[r*2],l=i[o*2+1]-i[r*2+1],c=Math.hypot(a,l)||1;a/=c,l/=c,t.push(i[s*2]-l*e,i[s*2+1]+a*e)}return t}var hn=(i,e,t)=>i<e?e:i>t?t:i,Dm=(i,e,t)=>i+(e-i)*t,yc=(i,e,t)=>{let n=hn((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Um(i){let e=h=>{for(let u=1;u<h.length;u+=2)h[u]=-h[u]};for(let h of["buildings","roads","areas","lines"])for(let u of i[h])e(u.p);for(let h of["boundary","sea","islands"])for(let u of i[h])e(u);e(i.trees);let[t,n,s,r]=i.bounds,o=i.tile,a=i.nx,l=i.ny,c={x0:t,z0:-r,x1:s,z1:-n,w:s-t,h:r-n,T:o,nx:a,nz:l,boundary:i.boundary};return c.cx=(c.x0+c.x1)/2,c.cz=(c.z0+c.z1)/2,c.active=(h,u)=>h>=0&&u>=0&&h<a&&u<l&&i.active.charCodeAt((l-1-u)*a+h)===49,c.activeAt=(h,u)=>c.active(Math.floor((h-c.x0)/o),Math.floor((u-c.z0)/o)),c.inKommune=(h,u)=>{for(let f of i.boundary)if(_n(f,h,u))return!0;return!1},c}var vn={motorway:{w:11,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.6},trunk:{w:10,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.4},motorway_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},trunk_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},primary:{w:8,c:"#505257",rank:7,side:2.2,edge:1,lanesMark:1},primary_link:{w:5.5,c:"#505257",rank:6,side:1.5},secondary:{w:8,c:"#525458",rank:6,side:2.2,lanesMark:1},secondary_link:{w:5.5,c:"#525458",rank:5,side:1.5},tertiary:{w:7.4,c:"#56585c",rank:5,side:2.2,lanesMark:1},tertiary_link:{w:5,c:"#56585c",rank:4,side:1.5},unclassified:{w:6.4,c:"#5a5c60",rank:4,side:1.8},residential:{w:6,c:"#5f6165",rank:3,side:1.8},living_street:{w:5,c:"#66676a",rank:3,side:0},service:{w:3.6,c:"#68696c",rank:2},cycleway:{w:2.4,c:"#716c68",rank:1},footway:{w:1.8,c:"#b5ad9d",rank:0},pedestrian:{w:4,c:"#b5ad9d",rank:0},steps:{w:1.8,c:"#9d988f",rank:0},path:{w:1.3,c:"#a79c7e",rank:0},track:{w:2.6,c:"#a79c7e",rank:0},bridleway:{w:1.6,c:"#a79c7e",rank:0}};function Ji(i){let e=vn[i.k];return e?i.lanes&&e.rank>=4?i.lanes*3.4+1:e.w:0}var Nm="#72884f",Bb="#47708a",Om={industrial:"#a9a498",commercial:"#aaa69d",retail:"#aaa69d",construction:"#a8a08c",brownfield:"#9d957f",railway:"#8f897d",forest:"#4f6a3b",wood:"#4f6a3b",scrub:"#627844",heath:"#7c8650",wetland:"#5f8068",grass:"#7e9955",grassland:"#84975a",meadow:"#84975a",recreation_ground:"#7c9754",park:"#7c9754",garden:"#7f9f52",cemetery:"#7c9a52",allotments:"#7d9450",greenfield:"#98a068",farmland:"#a8a56a",farmyard:"#a39c85",village_green:"#7e9955",golf_course:"#7fa058",pitch:"#68934d",playground:"#cdbd90",parking:"#6b6c6f",pedestrian:"#b6b1a6",sand:"#d8cb9c",beach:"#d8cb9c",dune:"#cfc596",water:"#4f7c94",basin:"#4f7c94",reservoir:"#4f7c94",marina:"#4f7c94"},uf=new Set(["water","basin","reservoir","marina"]),ff=new Set(["forest","wood"]);function ii(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.closePath()}function qn(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1])}function To(i,e,t,n){let s=vn[e.k],r=Math.max(Ji(e),n*1.3);if(t==="casing"){if(n>1.2)return;s.side?(qn(i,e.p),i.strokeStyle="#a9a7a0",i.lineWidth=r+2*s.side,i.stroke(),i.strokeStyle="#8b8b87",i.lineWidth=r+.5,i.stroke()):s.shoulder?(qn(i,e.p),i.strokeStyle="#737168",i.lineWidth=r+2*s.shoulder+1.2,i.stroke(),i.strokeStyle="#5b5d60",i.lineWidth=r+2*s.shoulder,i.stroke()):s.rank===2&&(qn(i,e.p),i.strokeStyle="rgba(60,60,58,0.35)",i.lineWidth=r+.5,i.stroke());return}if(t==="fill"){qn(i,e.p),i.strokeStyle=s.c,i.lineWidth=r,i.stroke(),e.k==="steps"&&n<.4&&(i.strokeStyle="rgba(70,68,62,0.6)",i.lineWidth=r,i.setLineDash([.3,.5]),i.stroke(),i.setLineDash([]));return}if(n>.6)return;i.strokeStyle="rgba(240,240,232,0.85)",i.lineCap="butt";let o=Math.max(.28,n*1.1);if(s.edge){i.lineWidth=o;for(let a of[-1,1])qn(i,xc(e.p,a*(r/2-.45))),i.stroke()}if(s.lanesMark){let a=e.lanes||(e.ow?1:2),l=(r-1)/a;i.lineWidth=o,i.setLineDash([3,6]);for(let c=1;c<a;c++)qn(i,xc(e.p,-(r-1)/2+c*l)),i.stroke();i.setLineDash([])}i.lineCap="round"}function zm(i,e,t){let n=t>4?3:t>1.5?1:0,s=e.filter(a=>vn[a.k]&&!a.tn&&vn[a.k].rank>=n);s.sort((a,l)=>vn[a.k].rank-vn[l.k].rank);let r=s.filter(a=>!a.br),o=s.filter(a=>a.br);i.lineCap="round",i.lineJoin="round";for(let a of r)To(i,a,"casing",t);for(let a of r)To(i,a,"fill",t);for(let a of r)To(i,a,"mark",t);for(let a of o){let l=Ji(a)+2*(vn[a.k].side||vn[a.k].shoulder||.6);t<1.2&&(i.lineCap="butt",qn(i,a.p),i.strokeStyle="rgba(20,20,20,0.45)",i.lineWidth=l+3,i.stroke(),qn(i,a.p),i.strokeStyle="#9c9a94",i.lineWidth=l+1,i.stroke(),i.lineCap="round"),To(i,a,"casing",t),To(i,a,"fill",t),To(i,a,"mark",t)}}function Hb(i,e,t){if(ii(i,e),i.fillStyle=Om.pitch,i.fill(),t>.8)return;let n=_s(e);i.save(),ii(i,e),i.clip(),i.fillStyle="rgba(255,255,255,0.07)";for(let l=-n.hu,c=0;l<n.hu;l+=6,c++)if(!(c%2)){i.beginPath();for(let[h,u]of[[l,-n.hv],[l+6,-n.hv],[l+6,n.hv],[l,n.hv]])i.lineTo(n.cx+n.ux*h+n.vx*u,n.cz+n.uz*h+n.vz*u);i.fill()}i.restore(),i.strokeStyle="rgba(245,245,238,0.9)",i.lineWidth=Math.max(.32,t*1.1);let s=1.2,r=n.hu-s,o=n.hv-s;if(r<4||o<3)return;let a=(l,c)=>[n.cx+n.ux*l+n.vx*c,n.cz+n.uz*l+n.vz*c];i.beginPath();for(let l of[a(-r,-o),a(r,-o),a(r,o),a(-r,o)])i.lineTo(l[0],l[1]);if(i.closePath(),i.stroke(),n.hu>30){i.beginPath(),i.moveTo(...a(0,-o)),i.lineTo(...a(0,o)),i.stroke(),i.beginPath(),i.arc(n.cx,n.cz,9.15,0,Math.PI*2),i.stroke();for(let l of[-1,1]){i.beginPath();for(let c of[a(l*r,-20),a(l*(r-16.5),-20),a(l*(r-16.5),20),a(l*r,20)])i.lineTo(c[0],c[1]);i.stroke()}}}function df(i,e,t){let n=t.mpp,[s,r,o,a]=t.rect;i.fillStyle=Nm,i.fillRect(s,r,o-s,a-r),i.fillStyle=Bb;for(let c of e.sea)ii(i,c),i.fill();for(let c of e.islands)ii(i,c),i.fillStyle=Nm,i.fill();for(let c of e.areas){if(c.k==="pitch")continue;let h=Om[c.k];if(h)if(ii(i,c.p),i.fillStyle=h,i.fill(),c.k==="parking"&&n<.6){i.strokeStyle="#8c8b86",i.lineWidth=.5,i.stroke();let u=_s(c.p);i.save(),ii(i,c.p),i.clip(),i.strokeStyle="rgba(235,235,228,0.55)",i.lineWidth=Math.max(.2,n);for(let f=-u.hu;f<=u.hu;f+=2.6)for(let d=-u.hv+.5;d<u.hv;d+=11.5)i.beginPath(),i.moveTo(u.cx+u.ux*f+u.vx*d,u.cz+u.uz*f+u.vz*d),i.lineTo(u.cx+u.ux*f+u.vx*(d+5),u.cz+u.uz*f+u.vz*(d+5)),i.stroke();i.restore()}else ff.has(c.k)||c.k==="scrub"?(i.strokeStyle=h+"90",i.lineWidth=3,i.lineJoin="round",i.stroke()):uf.has(c.k)&&n<1.2&&(i.strokeStyle="rgba(190,200,180,0.5)",i.lineWidth=1.2,i.lineJoin="round",i.stroke())}for(let c of e.areas)c.k==="pitch"&&Hb(i,c.p,n);i.lineCap="butt",i.lineJoin="round";for(let c of e.lines)c.k==="rail_platform"&&(qn(i,c.p),i.strokeStyle="#bbb8b0",i.lineWidth=3.2,i.stroke());for(let c of e.lines)if(!(!c.k.startsWith("rail_")||c.k==="rail_platform"||c.k==="rail_abandoned"||c.k==="rail_razed")&&(qn(i,c.p),i.strokeStyle="#7f786c",i.lineWidth=Math.max(3.4,n*1.2),i.stroke(),n<.6)){i.strokeStyle="rgba(70,64,56,0.8)",i.lineWidth=2.5,i.setLineDash([.3,.55]),i.stroke(),i.setLineDash([]),i.strokeStyle="#3a3a3c",i.lineWidth=Math.max(.26,n);for(let h of[-.72,.72])qn(i,xc(c.p,h)),i.stroke()}i.lineCap="round";for(let c of e.lines)c.k.startsWith("water_")&&(qn(i,c.p),i.strokeStyle="#4f7c94",i.lineWidth=Math.max(c.k==="water_river"?8:2.2,n),i.stroke());if(t.roofs){zm(i,e.roads,n);for(let c of e.buildings)ii(i,c.p),i.fillStyle=c.roofCss,i.fill()}else{i.save(),i.shadowColor="rgba(0,0,0,0.5)",i.shadowBlur=2.6/n,i.fillStyle="#6f6d66";for(let c of e.buildings)ii(i,c.p),i.fill();i.restore(),zm(i,e.roads,n)}let l=t.M;i.beginPath(),i.rect(l.x0-10,l.z0-10,l.w+20,l.h+20);for(let c of l.boundary){i.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)i.lineTo(c[h],c[h+1]);i.closePath()}i.fillStyle="rgba(14,18,24,0.42)",i.fill("evenodd"),i.strokeStyle="rgba(255,236,170,0.75)",i.lineWidth=Math.max(1.6,n*1.6),i.lineJoin="round",i.setLineDash([Math.max(8,n*6),Math.max(6,n*4)]);for(let c of l.boundary)ii(i,c),i.stroke();i.setLineDash([])}function Fm(i,e,t,n){let[s,r,o,a]=n,l=o-s,c=a-r;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,l,c),i.setTransform(1,0,0,1,-s,-r),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.fillStyle=i.strokeStyle="#ff0000",i.lineWidth=2.4;for(let d of t.buildings)ii(i,d.p),i.fill(),i.stroke();i.strokeStyle="#00ff00";for(let d of t.roads){let m=vn[d.k];!m||d.tn||(qn(i,d.p),i.lineWidth=Ji(d)+2*(m.side||m.shoulder||0)+1.6,i.stroke())}for(let d of t.lines)(d.k.startsWith("rail_")||d.k.startsWith("water_"))&&(qn(i,d.p),i.lineWidth=5,i.stroke());i.fillStyle="#0000ff";for(let d of t.sea)ii(i,d),i.fill();for(let d of t.areas)Vb.has(d.k)&&(ii(i,d.p),i.fill());e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,l,c),e.setTransform(1,0,0,1,-s,-r),e.lineJoin="round",e.fillStyle=e.strokeStyle="#fff",e.lineWidth=54;for(let d of t.buildings)d.house&&(ii(e,d.p),e.fill(),e.stroke());let h=i.getImageData(0,0,l,c).data,u=e.getImageData(0,0,l,c).data,f=(d,m,_)=>{let x=Math.floor(m-s),p=Math.floor(_-r);return x<0||p<0||x>=l||p>=c?!0:h[(p*l+x)*4+d]>100};return{building:(d,m)=>f(0,d,m),road:(d,m)=>f(1,d,m),open:(d,m)=>f(2,d,m),nearHouse:(d,m)=>{let _=Math.floor(d-s),x=Math.floor(m-r);return _>=0&&x>=0&&_<l&&x<c&&u[(x*l+_)*4+3]>100}}}var Vb=new Set(["pitch","parking","playground","pedestrian","industrial","commercial","retail","railway","grass","greenfield","grassland","recreation_ground","allotments","forest","wood","scrub","water","basin","reservoir","marina","farmland","meadow","construction","beach","sand","wetland","golf_course","heath","brownfield"]);var Gb=["#d9c28e","#cba76b","#a8624a","#b46a4e","#ece7dc","#e4ded1","#c8b89d","#9a938a","#7a5a4c","#dccfb4"],Wb=["#5c4b3f","#7b6b59","#d9d4c8","#8c8c89","#4d5154","#9c5b45","#3f3a36"],Xb=["#cfc6b4","#bab4a8","#a9634b","#dad6cc","#9d968b","#c3a878","#b8715a"],km=["#a8492f","#b3563b","#9b402c","#904b36","#a8492f","#3c3d42","#4b4c51","#303134","#6c4b3d","#5b5e64"],Bm=["#56585c","#63656b","#797b7e","#4b4d51","#8d8c87"],qb=new Set(["garage","garages","carport","shed","hut","greenhouse","allotment_house","service","roof"]),Yb=new Set(["school","sports_centre","sports_hall","industrial","retail","commercial","apartments","construction","warehouse","office","hospital","university","supermarket"]),Ao=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(e,t,n,s,r,o,a,l){let c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],m=n[2]-e[2],_=h*m-u*d,x=u*f-c*m,p=c*d-h*f,A=Math.hypot(_,x,p);if(!(A<1e-5)){_/=A,x/=A,p/=A,_*l[0]+x*l[1]+p*l[2]<0&&([t,n]=[n,t],[r,o]=[o,r],Array.isArray(a)&&(a=[a[0],a[2],a[1]]),_=-_,x=-x,p=-p),this.pos.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]),this.nor.push(_,x,p,_,x,p,_,x,p),this.uv.push(s[0],s[1],r[0],r[1],o[0],o[1]);for(let v=0;v<3;v++){let b=Array.isArray(a)?a[v]:a;this.col.push(b.r,b.g,b.b)}}}quad(e,t,n,s,r,o,a,l,c,h){let u=Array.isArray(c);this.tri(e,t,n,r,o,a,u?[c[0],c[1],c[2]]:c,h),this.tri(e,n,s,r,a,l,u?[c[0],c[2],c[3]]:c,h)}beam(e,t,n,s){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...r)||1;r[0]/=o,r[1]/=o,r[2]/=o;let a=[r[2],0,-r[0]],l=Math.hypot(...a);a=l<.001?[1,0,0]:a.map(m=>m/l);let c=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],h=n/2,u=[0,0],f=(m,_,x)=>[m[0]+(a[0]*_+c[0]*x)*h,m[1]+(a[1]*_+c[1]*x)*h,m[2]+(a[2]*_+c[2]*x)*h],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let[_,x]=[d[m],d[(m+1)%4]],p=[a[0]*(_[0]+x[0])+c[0]*(_[1]+x[1]),a[1]*(_[0]+x[0])+c[1]*(_[1]+x[1]),a[2]*(_[0]+x[0])+c[2]*(_[1]+x[1])];this.quad(f(e,..._),f(t,..._),f(t,...x),f(e,...x),u,u,u,u,s,p)}this.quad(f(t,-1,-1),f(t,1,-1),f(t,1,1),f(t,-1,1),u,u,u,u,s,r)}box(e,t,n,s,r,o,a,l,c=0){let h=Math.cos(a),u=Math.sin(a),f=(A,v,b)=>[e+A*h-v*u,b+A*c,t+A*u+v*h],d=s/2,m=r/2,_=n+o,x=[0,0],p=[[-d,-m],[d,-m],[d,m],[-d,m]];for(let A=0;A<4;A++){let v=p[A],b=p[(A+1)%4],H=(v[0]+b[0])/2,z=(v[1]+b[1])/2,O=[H*h-z*u,0,H*u+z*h];this.quad(f(v[0],v[1],n),f(b[0],b[1],n),f(b[0],b[1],_),f(v[0],v[1],_),x,x,x,x,l,O)}this.quad(f(-d,-m,_),f(d,-m,_),f(d,m,_),f(-d,m,_),x,x,x,x,l,[0,1,0])}mesh(e){let t=new Ct;t.setAttribute("position",new yt(this.pos,3)),t.setAttribute("normal",new yt(this.nor,3)),t.setAttribute("uv",new yt(this.uv,2)),t.setAttribute("color",new yt(this.col,3));let n=new at(t,e);return n.castShadow=n.receiveShadow=!0,n}};function $b(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f1f1f1",e.fillRect(0,0,128,128),e.fillStyle="rgba(0,0,0,0.045)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,1);for(let s=0;s<128;s+=8)for(let r=0;r<8;r++)e.fillRect(s/8%2*8+r*16,s,1,8);e.fillStyle="#d5d2c9",e.fillRect(0,118,128,10),e.fillStyle="#fbfbf8",e.fillRect(38,28,52,58);let t=e.createLinearGradient(0,32,0,82);t.addColorStop(0,"#5d7890"),t.addColorStop(1,"#27323f"),e.fillStyle=t,e.fillRect(42,32,44,50),e.fillStyle="#fbfbf8",e.fillRect(63,32,2,50),e.fillRect(42,52,44,2),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(44,50),e.lineTo(60,34),e.lineTo(62,34),e.lineTo(62,40),e.lineTo(50,50),e.fill(),e.fillStyle="#c9c6bd",e.fillRect(36,86,56,3);let n=new qt(i);return n.wrapS=n.wrapT=Tn,n.colorSpace=vt,n.anisotropy=8,n}function Kb(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,64,64);for(let n=0;n<2;n++){let s=n*32,r=e.createLinearGradient(0,s,0,s+32);r.addColorStop(0,"rgba(0,0,0,0.0)"),r.addColorStop(.8,"rgba(0,0,0,0.10)"),r.addColorStop(1,"rgba(0,0,0,0.34)"),e.fillStyle=r,e.fillRect(0,s,64,32),e.fillStyle="rgba(0,0,0,0.12)";for(let o=0;o<4;o++)e.fillRect(o*16+(n?8:0),s,1.5,32)}let t=new qt(i);return t.wrapS=t.wrapT=Tn,t.colorSpace=vt,t.anisotropy=8,t}var pf=[.3,.3],Hm=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function Wm(i,e){let t=(r,o=.08)=>{let a=new je(r),l=1+(e()-.5)*2*o;return a.r*=l,a.g*=l,a.b*=l,a},n=r=>r[e()*r.length|0],s=[];return i.forEach((r,o)=>{let a=r.p,l=hf(a);if(l<0){let _=[];for(let x=a.length-2;x>=0;x-=2)_.push(a[x],a[x+1]);a=_,l=-l}if(l<3)return;let c=_s(a),h=r.t,u=h==="church"||h==="chapel"||h==="cathedral",f=qb.has(h)||h==="yes"&&l<42,d=c.hv*2<=13.5,m={windows:!1,gabled:!1,parapet:0,floors:1};if(u)Object.assign(m,{wallH:7.5,gabled:!0,roofH:Math.min(c.hv*1.15,6.5),wallCol:t("#efeadf",.02),roofCol:t("#a8492f",.03)});else if(f){let _=h==="carport"||h==="garage"||h==="garages"||h==="roof"||h==="service";Object.assign(m,{wallH:h==="carport"?2.3:2.5+e()*.3,gabled:!_,roofH:Math.min(c.hv*.5,1.1),wallCol:h==="greenhouse"?t("#bcd6d2",.03):t(n(Wb)),roofCol:h==="greenhouse"?t("#cfe6e2",.03):t(n(_?Bm:km.slice(5)),.1)})}else if(Yb.has(h)||l>900||!d&&l>420){let _=r.lv?Math.min(r.lv,20):l>1800||e()<.4?2:1;Object.assign(m,{floors:_,wallH:_*(_>4?2.9:3.4)+.4,windows:!0,parapet:.45,wallCol:t(n(Xb)),trimCol:t("#8f8d87",.05),roofCol:t(n(Bm),.06)})}else{let _=r.lv?Math.min(r.lv,5):e()<.16?2:1;Object.assign(m,{floors:_,wallH:_*2.9+.3,windows:!0,gabled:!0,roofH:Math.min(Math.max(c.hv*.72,1.2),4.4),wallCol:t(n(Gb)),roofCol:t(n(km),.07)})}r.h&&!u&&r.h<120&&(m.wallH=Math.max(2.3,r.h-(m.gabled?m.roofH:0))),Hm(r.c)&&(m.wallCol=t(r.c,.02)),Hm(r.rc)&&(m.roofCol=t(r.rc,.02)),s.push({p:a,area:l,box:c,o:m,isChurch:u,house:!f,seed:1e3+o,roofCss:"#"+m.roofCol.getHexString()})}),s}function Ra(i,e,t){let n=(a,l)=>(a-t.cx)*t.vx+(l-t.cz)*t.vz,r=[],o=i.length/2;for(let a=0;a<o;a++){let l=i[a*2],c=i[a*2+1],h=(a+1)%o,u=i[h*2],f=i[h*2+1],d=n(l,c),m=n(u,f);if(!(r.length&&Math.hypot(r[r.length-1].x-l,r[r.length-1].z-c)<.02)&&(r.push({x:l,z:c,v:d}),e.gabled&&(d>.02&&m<-.02||d<-.02&&m>.02))){let _=d/(d-m);r.push({x:l+(u-l)*_,z:c+(f-c)*_,v:0})}}return r}function Xm(i){let{p:e,o:t,box:n}=i;if(!t.windows)return[];let s=Ra(e,t,n),r=s.length,o=[];if(r<3)return o;let a=t.wallH/t.floors;for(let l=0;l<r;l++){let c=s[l],h=s[(l+1)%r],u=h.x-c.x,f=h.z-c.z,d=Math.hypot(u,f);if(d<2.3)continue;let m=Math.max(1,Math.round(d/3.3)),_=f/d,x=-u/d;for(let p=0;p<m;p++){let A=(p+.5)/m,v=A*d;if(v<1.2||d-v<1.2)continue;let b=c.x+u*A,H=c.z+f*A,z=b-_*.5,O=H-x*.5;_n(e,z,O)&&o.push({x:z,z:O,wx:b,wz:H,nx:_,nz:x,w:.344*d/m,h:.39*a,y:.555*a,taken:null})}}return o}function mf(i,e,t){let n=i.wp||(i.wp=Ra(i.p,i.o,i.box)),s=n.length,r=null,o=1/0;for(let d=0;d<s;d++){let m=n[d],_=n[(d+1)%s],x=_.x-m.x,p=_.z-m.z,A=x*x+p*p;if(A<.01)continue;let v=Math.max(0,Math.min(1,((e-m.x)*x+(t-m.z)*p)/A)),b=Math.hypot(m.x+x*v-e,m.z+p*v-t);b<o&&(o=b,r={i:d,A:m,dx:x,dz:p,t:v})}if(!r)return null;let{A:a,dx:l,dz:c,t:h,i:u}=r,f=Math.hypot(l,c);return{i:u,ax:a.x,az:a.z,x:a.x+l*h,z:a.z+c*h,ux:l/f,uz:c/f,nx:c/f,nz:-l/f,len:f,d:h*f,nw:i.o.windows&&f>=2.3?Math.max(1,Math.round(f/3.3)):0,fh:i.o.wallH/i.o.floors}}function qm(i,e,t,n){let s=e.len/e.nw,r=(t+.5)*s;return{key:e.i+":"+t+":"+n,x:e.ax+e.ux*r,z:e.az+e.uz*r,y:(n+.555)*e.fh,nx:e.nx,nz:e.nz,w:.344*s,h:.39*e.fh}}function gf(i,e,t){if(!e.nw)return null;let n=e.len/e.nw,s=Math.floor(e.d/n),r=Math.floor(t/e.fh);return s<0||s>=e.nw||r<0||r>=i.o.floors||Math.abs(e.d/n-s-.5)>.172||Math.abs(t/e.fh-r-.555)>.195?null:qm(i,e,s,r)}function Ym(i,e,t,n){if(!i.o.windows)return[];let s=i.wp||(i.wp=Ra(i.p,i.o,i.box)),r=s.length,o=[];for(let a=0;a<r;a++){let l=s[a],c=s[(a+1)%r],h=c.x-l.x,u=c.z-l.z,f=Math.hypot(h,u);if(f<2.3)continue;let d={i:a,ax:l.x,az:l.z,ux:h/f,uz:u/f,nx:u/f,nz:-h/f,len:f,nw:Math.max(1,Math.round(f/3.3)),fh:i.o.wallH/i.o.floors};for(let m=0;m<d.nw;m++){let _=(m+.5)*(f/d.nw),x=l.x+d.ux*_,p=l.z+d.uz*_,A=Math.hypot(x-e,p-t);if(!(A>n))for(let v=0;v<i.o.floors;v++)Math.hypot(A,(v+.555)*d.fh)<=n*1.15&&o.push(qm(i,d,m,v))}}return o}function Vm(i,e,t,n){let{win:s,plain:r,roof:o}=i,a=(p,A)=>(p-n.cx)*n.vx+(A-n.cz)*n.vz,l=(p,A)=>(p-n.cx)*n.ux+(A-n.cz)*n.uz,c=Math.max(n.hv,.01),h=p=>t.gabled?Math.max(0,t.roofH*(1-Math.abs(p)/c)):0,u=.02,f=Ra(e,t,n),d=f.length;if(d<3)return;let m=t.wallH,_=[0,0];for(let p=0;p<d;p++){let A=f[p],v=f[(p+1)%d],b=v.x-A.x,H=v.z-A.z,z=Math.hypot(b,H);if(z<.02)continue;let O=[H/z,0,-b/z],W=[A.x,0,A.z],P=[v.x,0,v.z],w=[A.x,m,A.z],F=[v.x,m,v.z];if(t.windows){let Y=z<2.3?0:Math.max(1,Math.round(z/3.3)),ie=Y?0:.04,ge=Y||.04;s.quad(W,P,F,w,[ie,0],[ge,0],[ge,t.floors],[ie,t.floors],t.wallCol,O)}else r.quad(W,P,F,w,_,_,_,_,t.wallCol,O);let fe=m+h(A.v),Q=m+h(v.v);if((fe>m+.01||Q>m+.01)&&r.quad(w,F,[v.x,Q,v.z],[A.x,fe,A.z],_,_,_,_,t.wallCol,O),t.parapet){let Y=m+t.parapet;r.quad(w,F,[v.x,Y,v.z],[A.x,Y,A.z],_,_,_,_,t.trimCol,O)}}let x=[0,1,0];if(t.gabled){let p=Math.sqrt(1+(t.roofH/c)**2);for(let A of[1,-1]){let v=f.filter(H=>A*H.v>=-1e-4);if(v.length<3)continue;let b=us.triangulateShape(v.map(H=>new Pe(H.x,H.z)),[]);for(let H of b){let z=H.map(P=>v[P]),O=z.map(P=>[P.x,m+h(P.v),P.z]),W=z.map(P=>[l(P.x,P.z)/.9,Math.abs(P.v)*p/.9]);o.tri(O[0],O[1],O[2],W[0],W[1],W[2],t.roofCol,x)}}}else{let p=m+(t.parapet?.05:0),A=us.triangulateShape(f.map(v=>new Pe(v.x,v.z)),[]);for(let v of A){let b=v.map(H=>[f[H].x,p,f[H].z]);o.tri(b[0],b[1],b[2],pf,pf,pf,t.roofCol,x)}}}function Zb(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#d8d4cf",e.fillRect(0,0,128,128);let t=9,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<260;r++){let o=e.createRadialGradient(0,0,0,0,0,1),a=n()<.6?0:255,l=.05+n()*.16;o.addColorStop(0,`rgba(${a},${a},${a},${l})`),o.addColorStop(1,`rgba(${a},${a},${a},0)`);let c=n()*128,h=n()*128,u=3+n()*18;e.save(),e.translate(c,h),e.scale(u,u*(.4+n()*1.2)),e.fillStyle=o,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=1;for(let r=0;r<14;r++){let o=n()*128,a=n()*128;e.beginPath(),e.moveTo(o,a);for(let l=0;l<5;l++)o+=(n()-.5)*22,a+=n()*14,e.lineTo(o,a);e.stroke()}let s=new qt(i);return s.wrapS=s.wrapT=Tn,s.colorSpace=vt,s.anisotropy=8,s}function $m(){return{win:new Et({map:$b(),vertexColors:!0,roughness:.9,metalness:0}),plain:new Et({vertexColors:!0,roughness:.92,metalness:0,side:tn}),roof:new Et({map:Kb(),vertexColors:!0,roughness:.82,metalness:0,side:tn}),ruin:new Et({map:Zb(),vertexColors:!0,roughness:1,metalness:0,side:tn})}}var ji=new je("#141110"),Gm=new je("#2e2a27");function Jb(i,e,t){let{p:n,o:s,box:r,area:o}=e,a=s.wallH,l=.3,c=a/s.floors,h=Ra(n,{gabled:!1},r),u=h.length;if(u<3)return;let f=s.wallCol.clone().multiplyScalar(.5).lerp(ji,.3),d=Y=>f.clone().lerp(ji,Math.min(1,Y/(a*.6)+.15)),m=ji.clone().multiplyScalar(.8),_=t()*9,x=t()*9,p=[0,1,0],A=[0,-1,0],v=(Y,ie)=>{let ge=.64+.22*Math.sin(Y*.29+_)+.15*Math.sin(Y*.93+x)+(t()-.5)*.25;return ie&&(ge=Math.max(ge,.82+t()*.18)),a*Math.min(1,Math.max(.1,ge))},b=0;for(let Y=0;Y<u;Y++){let ie=h[Y],ge=h[(Y+1)%u],Ae=ge.x-ie.x,ye=ge.z-ie.z,Le=Math.hypot(Ae,ye);if(Le<.05)continue;let E=Ae/Le,B=ye/Le,$=B,R=-E,V=(me,L,X)=>[ie.x+E*me+$*L,X,ie.z+B*me+R*L],ne=s.windows&&Le>=2.3?Math.max(1,Math.round(Le/3.3)):0,le=[],pe=[0,Le];for(let me=0;me<ne;me++){let L=(me+.5)/ne*Le,X=.172*Le/ne;le.push([L-X,L+X]),pe.push(L-X,L+X)}pe.sort((me,L)=>me-L);let be=[];for(let me=0;me<pe.length-1;me++){let L=pe[me],X=pe[me+1],G=Math.max(1,Math.ceil((X-L)/1.3));for(let re=0;re<G;re++)be.push([L+(X-L)*re/G,L+(X-L)*(re+1)/G])}for(let[me,L]of be){if(L-me<.02)continue;let X=(me+L)/2,re=[[0,v(b+X,X<1||Le-X<1)]];if(le.some(I=>X>I[0]&&X<I[1]))for(let I=0;I<s.floors;I++){let Se=I*c+.36*c,J=I*c+.75*c,j=[];for(let[K,oe]of re){if(J<=K||Se>=oe){j.push([K,oe]);continue}Se>K&&j.push([K,Se]),J<oe&&j.push([J,oe])}re=j}for(let[I,Se]of re){if(Se-I<.06)continue;let J=d(I),j=d(Se),K=(C,S)=>[C/3,S/3];i.quad(V(me,0,I),V(L,0,I),V(L,0,Se),V(me,0,Se),K(b+me,I),K(b+L,I),K(b+L,Se),K(b+me,Se),[J,J,j,j],[$,0,R]),i.quad(V(me,-l,I),V(L,-l,I),V(L,-l,Se),V(me,-l,Se),K(b+me,I),K(b+L,I),K(b+L,Se),K(b+me,Se),m,[-$,0,-R]);let oe=K(b+me,0),ce=K(b+L,.1);i.quad(V(me,0,Se),V(L,0,Se),V(L,-l,Se),V(me,-l,Se),oe,ce,ce,oe,ji,p),I>.01&&i.quad(V(me,0,I),V(L,0,I),V(L,-l,I),V(me,-l,I),oe,ce,ce,oe,ji,A),i.quad(V(me,0,I),V(me,-l,I),V(me,-l,Se),V(me,0,Se),oe,ce,ce,oe,[J,J,j,j],[-E,0,-B]),i.quad(V(L,0,I),V(L,-l,I),V(L,-l,Se),V(L,0,Se),oe,ce,ce,oe,[J,J,j,j],[E,0,B])}}b+=Le}let H=us.triangulateShape(h.map(Y=>new Pe(Y.x,Y.z)),[]);for(let Y of H){let ie=Y.map(ge=>[h[ge].x,.08,h[ge].z]);i.tri(ie[0],ie[1],ie[2],[ie[0][0]/3,ie[0][2]/3],[ie[1][0]/3,ie[1][2]/3],[ie[2][0]/3,ie[2][2]/3],Gm,p)}let z=Rn(n),O=Math.atan2(r.uz,r.ux),W=()=>{for(let Y=0;Y<12;Y++){let ie=z.x0+t()*(z.x1-z.x0),ge=z.z0+t()*(z.z1-z.z0);if(_n(n,ie,ge))return[ie,ge]}return[r.cx,r.cz]},P=s.roofCol.clone().multiplyScalar(.35).lerp(ji,.4),w=s.wallCol.clone().multiplyScalar(.3).lerp(ji,.4),F=[ji,Gm,P,w,ji],fe=Math.min(70,Math.round(o/4));for(let Y=0;Y<fe;Y++){let[ie,ge]=W(),Ae=t()<.25;i.box(ie,ge,-.1+t()*.25,(Ae?1.6:.5)+t()*1.4,.4+t()*(Ae?1.6:.8),.15+t()*(Ae?.9:.45),O+t()*6.28,F[t()*F.length|0],(t()-.5)*.5)}let Q=Math.min(14,3+Math.round(o/20));for(let Y=0;Y<Q;Y++){let[ie,ge]=W(),Ae=t()*6.28,ye=2.5+t()*Math.min(5,Math.max(r.hu,r.hv)),Le=t()<.55,E=ie+Math.cos(Ae)*ye,B=ge+Math.sin(Ae)*ye,$=Le?Math.min(a*.8,.8+t()*a*.6):.2+t()*.3,R=_n(n,E,B)?[E,$,B]:[ie+Math.cos(Ae)*ye*.5,$,ge+Math.sin(Ae)*ye*.5];i.beam([ie,.15+t()*.2,ge],R,.2+t()*.12,ji)}}var jb=[.012,.01,.009];function Ro(i,e){if(i.char=e,!!i.refs)for(let t of i.refs){let n=t.attr.array;t.orig||(t.orig=n.slice(t.s,t.e));for(let s=0;s<t.orig.length;s++)n[t.s+s]=t.orig[s]+(jb[s%3]-t.orig[s])*e;t.attr.clearUpdateRanges(),t.attr.addUpdateRange(t.s,t.e-t.s),t.attr.needsUpdate=!0}}function xf(i,e){let t={win:new Ao,plain:new Ao,roof:new Ao,ruin:new Ao},n=[];for(let o of i){let{p:a,o:l,box:c,area:h}=o,u=ni(o.seed),f=(m,_)=>{let x=new je(m),p=1+(u()-.5)*2*_;return x.r*=p,x.g*=p,x.b*=p,x};if(o.ruin){if(Jb(t.ruin,o,ni(o.seed*7+3)),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,_=(u()-.5)*c.hv*.5,x=c.cx+c.ux*m+c.vx*_,p=c.cz+c.uz*m+c.vz*_;_n(a,x,p)&&t.ruin.box(x,p,0,.75,.6,l.wallH+l.roofH*(1-Math.abs(_)/c.hv)+.85,Math.atan2(c.uz,c.ux),f("#2a1c17",.1))}o.refs=null;continue}let d={win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length};if(Vm(t,a,l,c),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,_=(u()-.5)*c.hv*.5,x=c.cx+c.ux*m+c.vx*_,p=c.cz+c.uz*m+c.vz*_;if(_n(a,x,p)){let A=l.wallH+l.roofH*(1-Math.abs(_)/c.hv);t.plain.box(x,p,A-.9,.75,.6,1.75,Math.atan2(c.uz,c.ux),f(u()<.5?"#8a4a38":"#cfcabd",.08))}}if(o.isChurch&&c.hu>8){let m=c.ux<0?1:-1,_=Math.min(c.hv*2*.95,8),x=c.hu-_/2,p=c.cx+c.ux*m*x,A=c.cz+c.uz*m*x,v=_/2,b=[];for(let[z,O]of[[-v,-v],[v,-v],[v,v],[-v,v]])b.push(p+c.ux*z+c.vx*O,A+c.uz*z+c.vz*O);let H=hf(b)<0?[b[6],b[7],b[4],b[5],b[2],b[3],b[0],b[1]]:b;Vm(t,H,{wallH:15,gabled:!0,roofH:4.2,windows:!1,wallCol:l.wallCol,roofCol:l.roofCol,parapet:0,floors:1},_s(H))}if(!l.gabled&&l.parapet&&h>350){let m=Rn(a),_=Math.min(9,Math.floor(h/260)),x=Math.atan2(c.uz,c.ux);for(let p=0,A=0;p<_&&A<60;A++){let v=m.x0+u()*(m.x1-m.x0),b=m.z0+u()*(m.z1-m.z0);if(!_n(a,v,b))continue;let H=!0;for(let[z,O]of[[3,0],[-3,0],[0,3],[0,-3]])_n(a,v+z,b+O)||(H=!1);H&&(u()<.5?t.plain.box(v,b,l.wallH,1.6+u()*1.8,1.4+u()*1.2,.8+u()*.7,x,f("#b4b6b8",.08)):t.plain.box(v,b,l.wallH,2.2,2.2,.35,x,f("#9fc0cf",.05)),p++)}}n.push([o,d,{win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length}])}let s=new zt,r={};for(let o of["win","plain","roof","ruin"])t[o].pos.length&&s.add(r[o]=t[o].mesh(e[o]));for(let[o,a,l]of n){o.refs=[];for(let c of["win","plain","roof"])l[c]>a[c]&&o.refs.push({attr:r[c].geometry.getAttribute("color"),s:a[c],e:l[c]});o.char&&Ro(o,o.char)}return s}function vs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Km(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=Km(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Km(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function yf(i,e){if(e===gm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Aa||e===fc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Aa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Qb=/^(tree_(oak|birch|small|forest)|bush)/,eS={5126:["getFloat32",4,1],5125:["getUint32",4,1],5123:["getUint16",2,65535],5121:["getUint8",1,255]},tS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function nS(i,e){let t=i.length/3,n=new Float32Array(i.length),s=new k,r=new k,o=new k,a=new k,l=new Map,c=d=>Math.round(i[d*3]*500)+","+Math.round(i[d*3+1]*500)+","+Math.round(i[d*3+2]*500);for(let d=0;d<t;d+=3){s.fromArray(i,d*3),r.fromArray(i,d*3+3),o.fromArray(i,d*3+6),a.subVectors(r,s).cross(o.sub(s)),e||a.normalize();for(let m=0;m<3;m++){if(!e){a.toArray(n,(d+m)*3);continue}let _=c(d+m),x=l.get(_);x||l.set(_,x=new k),x.add(a)}}if(!e)return n;let h=1/0,u=-1/0;for(let d=1;d<i.length;d+=3)i[d]<h&&(h=i[d]),i[d]>u&&(u=i[d]);let f=h+(u-h)*.45;for(let d=0;d<t;d++)s.copy(l.get(c(d))).normalize(),r.set(i[d*3],i[d*3+1]-f,i[d*3+2]).normalize(),s.multiplyScalar(.5).addScaledVector(r,.5).normalize().toArray(n,d*3);return n}function Zm(){let i=Uint8Array.from(atob(window.PROPS_GLB),a=>a.charCodeAt(0)),e=new DataView(i.buffer),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(20,20+t))),s=20+t+8,r=a=>{let l=n.accessors[a],c=n.bufferViews[l.bufferView],h=tS[l.type],[u,f,d]=eS[l.componentType],m=c.byteStride||h*f,_=s+(c.byteOffset||0)+(l.byteOffset||0),x=l.normalized?1/d:1,p=new Float32Array(l.count*h);for(let A=0;A<l.count;A++)for(let v=0;v<h;v++)p[A*h+v]=e[u](_+A*m+v*f,!0)*x;return{data:p,w:h}},o={};for(let a of n.meshes){let l=[],c=[];for(let u of a.primitives){let f=r(u.attributes.POSITION),d=u.attributes.COLOR_0!==void 0?r(u.attributes.COLOR_0):null,m=u.indices!==void 0?r(u.indices).data:null,_=m?m.length:f.data.length/3;for(let x=0;x<_;x++){let p=m?m[x]:x;l.push(f.data[p*3],f.data[p*3+1],f.data[p*3+2]),d?c.push(d.data[p*d.w],d.data[p*d.w+1],d.data[p*d.w+2]):c.push(1,1,1)}}let h=new Ct;h.setAttribute("position",new yt(l,3)),h.setAttribute("normal",new Xt(nS(l,Qb.test(a.name)),3)),h.setAttribute("color",new yt(c,3)),o[a.name]=h}return o}var Ui=(i,e,t)=>{let n=Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)};function yi(i,e,{jitter:t=0,shadeY:n=0,wobble:s=0}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position;if(s)for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h),d=o.getZ(h),m=1+(Ui(u,f,d)-.5)*s;o.setXYZ(h,u*m,f*(1+(Ui(d,u,f)-.5)*s),d*m)}r.computeVertexNormals();let a=new je(e),l=new Float32Array(o.count*3),c=r.attributes.normal;for(let h=0;h<o.count;h+=3){let f=(1+(c.getY(h)+c.getY(h+1)+c.getY(h+2))/3*n)*(1+(Ui(o.getX(h),o.getY(h),o.getZ(h))-.5)*t);for(let d=0;d<3;d++)l.set([a.r*f,a.g*f,a.b*f],(h+d)*3)}return r.setAttribute("color",new Xt(l,3)),r}function i0(i,e){let t=new Ma;return i.forEach(([n,s],r)=>r?t.lineTo(n,s):t.moveTo(n,s)),new Ql(t,{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function iS(){return vs([yi(i0([[-2.12,.3],[2.12,.3],[2.18,.6],[2.04,.8],[.8,.9],[-1.6,.92],[-2.1,.86],[-2.18,.6]],1.8),"#ffffff",{shadeY:.12}),yi(new an(1.42,.06,1.3).translate(0,1.42,-.62),"#ffffff",{shadeY:.12})])}function sS(){let i=[yi(i0([[.82,.89],[-1.6,.91],[-1.34,1.4],[.06,1.41]],1.6),"#1c2731",{shadeY:-.25}),yi(new an(1.84,.2,.16).translate(0,.42,2.17),"#2a2b2d"),yi(new an(1.84,.2,.16).translate(0,.42,-2.17),"#2a2b2d"),yi(new an(1.6,.18,3.9).translate(0,.22,0),"#1a1a1b")];for(let e of[-.6,.6])i.push(yi(new an(.42,.12,.06).translate(e,.66,2.16),"#f4f0dc")),i.push(yi(new an(.38,.12,.06).translate(e,.68,-2.17),"#b3201c"));for(let[e,t]of[[.8,1.35],[-.8,1.35],[.8,-1.38],[-.8,-1.38]])i.push(yi(new Li(.34,.34,.24,10).rotateZ(Math.PI/2).translate(e,.34,t),"#161616")),i.push(yi(new Li(.17,.17,.25,8).rotateZ(Math.PI/2).translate(e*1.005,.34,t),"#8c9094"));return vs(i)}var _f={value:0};function rS(i){return i.onBeforeCompile=e=>{e.uniforms.windTime=_f,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float windTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float swayH = max( 0.0, transformed.y - 1.6 );
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.071 + ip.z * 0.053;
  float gust = 0.6 + 0.4 * sin( windTime * 0.23 + ip.x * 0.004 );
  transformed.x += ( sin( windTime * 1.35 + ph ) * 0.03 + sin( windTime * 3.1 + ph * 2.7 ) * 0.008 ) * swayH * gust;
  transformed.z += cos( windTime * 1.1 + ph * 1.3 ) * 0.02 * swayH * gust;
#endif`)},i.customProgramCacheKey=()=>"sway",i}function s0(){return{P:Zm(),car:iS(),carTrim:sS(),hedgeBox:yi(new an(1,1,1),"#3f6630",{jitter:.1,shadeY:.15}),fenceBox:yi(new an(2,1.72,.07).translate(0,.86,0),"#d9d4ca",{shadeY:.1}),green:rS(new Et({vertexColors:!0,roughness:.92,metalness:0})),prop:new Et({vertexColors:!0,roughness:.72,metalness:.12}),glass:new Et({vertexColors:!0,roughness:.08,metalness:.2,transparent:!0,opacity:.42,side:tn,depthWrite:!1}),paintwork:new Et({vertexColors:!0,roughness:.4,metalness:.3,flatShading:!0}),trim:new Et({vertexColors:!0,roughness:.35,metalness:.2,flatShading:!0})}}var Jm=["#e8e8e6","#c9ccd0","#2a2c30","#8d9196","#1f3554","#7e1f1f","#5d6268","#f2f2f0","#3b4a3f","#b8b19f","#274a6b"],jm=["#2e2d2b","#ece9e1","#8f7350","#6d775b","#5d4130","#a04c38","#2e2d2b","#8f7350"],_c=["#9a3a2c","#24507f","#2f6b4c","#c9c5ba","#d0812a","#4a4d52","#7d2f3a","#9a3a2c","#24507f"],oS=new Set(["residential","unclassified","tertiary","living_street"]),aS=new Set(["residential","unclassified","tertiary","secondary","primary","living_street","tertiary_link","secondary_link","primary_link"]),lS=new Set(["tertiary","secondary","primary"]),cS=new Set(["footway","path","cycleway","pedestrian"]),hS=new Set(["park","playground","village_green","recreation_ground","cemetery","common","dog_park","garden"]),uS=new Set(["industrial","commercial","retail","railway","storage","workyard","brownfield","construction","farmyard"]),fS=new Set(["construction","storage","workyard","playground"]),Di=new nn,Qm=new nn,yr=new k(0,1,0),_r=new k,e0=new k,Ca=new k,t0=new dt,n0=new je,vr=new k(1,1,1);function un(i,e,t,n,s,r,o=!0){if(!t.length)return;let a=new ps(e,n,t.length);for(let l=0;l<t.length;l++)s(t[l],t0),a.setMatrixAt(l,t0),r&&(r(t[l],n0),a.setColorAt(l,n0));a.castShadow=o,a.receiveShadow=!0,a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),i.add(a)}function vc(i,e,t,n){let s=e,r=0;for(let o=0;o+3<i.length;o+=2){let a=i[o],l=i[o+1],c=i[o+2]-a,h=i[o+3]-l,u=Math.hypot(c,h);if(!(u<.01)){for(;s<u;s+=t)n(a+c*s/u,l+h*s/u,c/u,h/u,r++);s-=u}}}function r0(i,e,t,n){let[s,r,o,a]=i,l=[],c=[],h=[],u=[],f=[],d=[],m=[],_=[],x=[],p=[],A=[],v=[],b=[],H=[],z=[],O=[],W=[],P=[],w=(E,B)=>E>=s&&E<o&&B>=r&&B<a,F=(E,B,$)=>t.building(E,B)||t.building(E+$,B)||t.building(E-$,B)||t.building(E,B+$)||t.building(E,B-$),fe=(E,B,$)=>t.road(E,B)||t.road(E+$,B)||t.road(E-$,B)||t.road(E,B+$)||t.road(E,B-$),Q=(E,B,$,R)=>E.push({x:B,z:$,s:R,rot:n()*Math.PI*2,tint:n(),sq:.85+n()*.35});for(let E=0;E<e.trees.length;E+=2)Q(Ui(e.trees[E],2,e.trees[E+1])<.22?c:l,e.trees[E],e.trees[E+1],1.1+n()*.5);for(let E of e.lines){if(E.k!=="tree_row")continue;let B=Ui(E.p[0],4,E.p[1])<.3?c:l;vc(E.p,0,8,($,R)=>{w($,R)&&Q(B,$,R,1.1+n()*.4)})}for(let E of e.areas){let B=ff.has(E.k),$=E.k==="scrub";if(!B&&!$)continue;let R=Rn(E.p),V=Math.max(R.x0,s),ne=Math.min(R.x1,o),le=Math.max(R.z0,r),pe=Math.min(R.z1,a);if(ne<=V||pe<=le)continue;let be=(ne-V)*(pe-le)/(B?62:30);for(let me=0;me<be;me++){let L=V+n()*(ne-V),X=le+n()*(pe-le);if(!(!_n(E.p,L,X)||F(L,X,2)||fe(L,X,1)))if(B){let G=n();G<.18?Q(f,L,X,1.2+n()*.9):G<.26?Q(c,L,X,1.1+n()*.6):Q(u,L,X,1.15+n()*1),n()<.22&&Q(d,L+n()*3,X+n()*3,.9+n()*.9)}else n()<.25?Q(h,L,X,.6+n()*.5):Q(d,L,X,.8+n()*1.1)}}let Y=new Set,ie=(o-s)*(a-r)/62;for(let E=0;E<ie;E++){let B=s+n()*(o-s),$=r+n()*(a-r);if(!t.nearHouse(B,$)||t.open(B,$)||F(B,$,2.5)||fe(B,$,1.5))continue;let R=Math.floor(B/3.5)+","+Math.floor($/3.5);if(Y.has(R))continue;Y.add(R);let V=n();V<.42?Q(d,B,$,.7+n()*.9):V<.8?Q(h,B,$,.55+n()*.65):V<.86?Q(l,B,$,.75+n()*.55):V<.92?Q(c,B,$,.7+n()*.5):Q(f,B,$,.6+n()*.6)}for(let E of e.lines)if(E.k==="hedge")for(let B=0;B+3<E.p.length;B+=2){let $=E.p[B],R=E.p[B+1],V=E.p[B+2],ne=E.p[B+3],le=Math.hypot(V-$,ne-R),pe=Math.max(1,Math.ceil(le/5)),be=n();for(let me=0;me<pe;me++){let L=(me+.5)/pe,X=$+(V-$)*L,G=R+(ne-R)*L;w(X,G)&&m.push({x:X,z:G,len:le/pe-.8+.05,ang:Math.atan2(-(ne-R),V-$),tint:be+(Ui(X,5,G)-.5)*.12,h:1.5+Ui(X,6,G)*.25,w:1.3})}}for(let E of e.roads){if(!oS.has(E.k)||E.tn||E.br)continue;let B=Ji(E)/2+(vn[E.k].side||0)+2;for(let $ of[-1,1]){let R=0,V=1.1+n()*.7,ne=0,le=null;for(let pe=0;pe+3<E.p.length;pe+=2){let be=E.p[pe],me=E.p[pe+1],L=E.p[pe+2]-be,X=E.p[pe+3]-me,G=Math.hypot(L,X);if(G<1)continue;let re=-X/G*$,I=L/G*$,Se=Math.max(1,Math.round(G/4));for(let J=0;J<Se;J++){let j=(J+.5)/Se,K=be+L*j+re*B,oe=me+X*j+I*B;if(ne<=0&&(ne=3+(n()*6|0),R=n()<.75?1:2,V=1+n()*.9,n()<.22&&(R+=6),le=n()<.26?jm[n()*jm.length|0]:null),ne--,!w(K,oe)||t.open(K,oe)||t.road(K,oe)||F(K,oe,1)||t.road(K+re*3,oe+I*3))continue;let ce=!1;for(let C of[5,10,15,20,26])if(t.building(K+re*C,oe+I*C)){ce=!0;break}if(ce){if(R>0&&ne<R){R<=2&&ne===0&&n()<.6&&P.push({x:K+re*1.1+L/G*1.5,z:oe+I*1.1+X/G*1.5,ang:Math.atan2(-re,-I)+(n()-.5)*.6});continue}le?A.push({x:K,z:oe,len:G/Se,ang:Math.atan2(-X,L),h:.82+V*.14,c:le}):m.push({x:K,z:oe,len:G/Se-.8,ang:Math.atan2(-X,L),tint:n(),h:V,w:.9+n()*.3})}}}}}let ge=(E,B,$)=>_.push({x:E,z:B,ang:$+(n()<.5?Math.PI:0)+(n()-.5)*.06,c:Jm[n()*Jm.length|0]});for(let E of e.areas){if(E.k!=="parking")continue;let B=_s(E.p);if(!(B.hu>400))for(let $=-B.hv+3;$<B.hv-2;$+=11.5)for(let R=-B.hu+1.6;R<B.hu-1;R+=2.6){let V=B.cx+B.ux*R+B.vx*$,ne=B.cz+B.uz*R+B.vz*$;w(V,ne)&&(Ui(Math.round(V*2),3,Math.round(ne*2))>.5||!_n(E.p,V,ne)||t.road(V,ne)||t.building(V,ne)||ge(V,ne,Math.atan2(B.vx,B.vz)))}}for(let E of e.roads){if(E.k!=="residential"||E.tn||E.br)continue;let B=Ji(E)/2-1.05,$=6+n()*30;for(let R=0;R+3<E.p.length;R+=2){let V=E.p[R],ne=E.p[R+1],le=E.p[R+2]-V,pe=E.p[R+3]-ne,be=Math.hypot(le,pe);if(!(be<.01)){for(;$<be;){let me=n()<.5?1:-1,L=V+le*$/be+-pe/be*B*me,X=ne+pe*$/be+le/be*B*me;w(L,X)&&!t.building(L,X)&&ge(L,X,Math.atan2(le,pe)),$+=14+n()*46}$-=be}}}let Ae=[];e.roads.forEach((E,B)=>{let $=vn[E.k];if($&&$.rank>=2&&!E.tn)for(let R=0;R<E.p.length;R+=2)Ae.push(E.p[R],E.p[R+1],B)});let ye=(E,B,$,R)=>{for(let V=0;V<Ae.length;V+=3)if(Ae[V+2]!==$&&Math.abs(Ae[V]-E)<R&&Math.abs(Ae[V+1]-B)<R)return!0;return!1};e.roads.forEach((E,B)=>{if(!aS.has(E.k)||E.tn||E.br)return;let $=Ui(E.p[0],7,E.p[1]),R=Ji(E)/2,V=vn[E.k].rank>=5,ne=$<.5?1:-1;vc(E.p,6+$*24,V?30:38,(pe,be,me,L,X)=>{let G=V?X%2?1:-1:ne,re=-L*G,I=me*G,Se=pe+re*(R+.55),J=be+I*(R+.55);!w(Se,J)||t.building(Se,J)||ye(pe,be,B,R+6)||x.push({x:Se,z:J,ang:Math.atan2(-re,-I)})});let le=E.p.length;for(let[pe,be]of[[le-2,le-4],[0,2]]){if(le<4)continue;let me=E.p[pe]-E.p[be],L=E.p[pe+1]-E.p[be+1],X=Math.hypot(me,L),G=Ui(E.p[pe],9,E.p[pe+1]+be);if(X<9||G>.5)continue;me/=X,L/=X;let re=E.p[pe]-me*7.5-L*(R+.9),I=E.p[pe+1]-L*7.5+me*(R+.9);!w(re,I)||t.building(re,I)||z.push({x:re,z:I,ang:Math.atan2(-me,-L),k:G<.2?"sign_tri":G<.33?"sign_round":"sign_rect"})}lS.has(E.k)&&vc(E.p,40+$*280,380,(pe,be,me,L,X)=>{let G=(X+($<.5?0:1))%2?1:-1,re=-L*G,I=me*G,Se=R+(vn[E.k].side||0)+1.5,J=pe+re*Se,j=be+I*Se;!w(J,j)||F(J,j,2.4)||ye(pe,be,B,R+12)||p.push({x:J,z:j,ang:Math.atan2(-re,-I)})})});let Le=e.areas.filter(E=>hS.has(E.k));if(Le.length)for(let E of e.roads){if(!cS.has(E.k)||E.tn||E.br)continue;let B=Ui(E.p[0],11,E.p[1]),$=Ji(E)/2,R=B<.5?1:-1;vc(E.p,8+B*45,64,(V,ne,le,pe)=>{let be=-pe*R,me=le*R,L=V+be*($+1),X=ne+me*($+1);!w(L,X)||t.building(L,X)||!Le.some(G=>L>G.bb.x0&&L<G.bb.x1&&X>G.bb.z0&&X<G.bb.z1&&_n(G.p,L,X))||(O.push({x:L,z:X,ang:Math.atan2(-be,-me)}),W.push({x:L+le*1.6,z:X+pe*1.6,ang:0}))})}for(let E of e.areas){if(!uS.has(E.k))continue;let B=Math.max(E.bb.x0,s),$=Math.min(E.bb.x1,o),R=Math.max(E.bb.z0,r),V=Math.min(E.bb.z1,a);if($<=B||V<=R)continue;let ne=E.obb||(E.obb=_s(E.p)),le=Math.atan2(ne.ux,ne.uz),pe=E.k==="construction"||E.k==="brownfield",be=Math.min(18,($-B)*(V-R)/650);for(let me=0;me<be;me++){let L=B+n()*($-B),X=R+n()*(V-R),G=le+(n()<.5?Math.PI/2:0)+(n()-.5)*.08;if(!_n(E.p,L,X)||F(L,X,4.5)||fe(L,X,3.5))continue;if(pe&&n()<.6){H.push({x:L,z:X,ang:G});continue}let re=_c[n()*_c.length|0];b.push({x:L,z:X,y:0,ang:G,c:re}),n()<.3&&b.push({x:L,z:X,y:2.59,ang:G+(n()-.5)*.05,c:_c[n()*_c.length|0],top:!0})}}for(let E of e.areas){if(!fS.has(E.k)||E.size>9e4)continue;let B=E.k==="playground",$=B?2:2.5,R=E.p.length;for(let V=0;V<R;V+=2){let ne=(V+2)%R,le=E.p[V],pe=E.p[V+1],be=E.p[ne]-le,me=E.p[ne+1]-pe,L=Math.hypot(be,me),X=Math.round(L/$);for(let G=0;G<X;G++){let re=(G+.5)/X,I=le+be*re,Se=pe+me*re;!w(I,Se)||t.road(I,Se)||t.building(I,Se)||(B?A.push({x:I,z:Se,len:L/X,ang:Math.atan2(-me,be),h:.55,c:"#a04c38",low:!0}):v.push({x:I,z:Se,len:L/X,ang:Math.atan2(-me,be)}))}}}return{oak:l,birch:c,small:h,forest:u,conifer:f,bushes:d,hedges:m,cars:_,lamps:x,shelters:p,fences:A,rails:v,containers:b,skips:H,signs:z,benches:O,bins:W,wheelies:P}}function o0(i){let e=[],t=(s,r,o)=>{let a=Math.cos(s.ang)*r,l=-Math.sin(s.ang)*r;e.push(s.x-a,s.z-l,s.x+a,s.z+l,o)};for(let s of i.hedges)t(s,(s.len+.8)/2,1);for(let s of i.fences)s.low||t(s,s.len/2,1);for(let s of i.shelters)t(s,2.1,1);let n=(s,r,o)=>{let a=Math.sin(s.ang)*r,l=Math.cos(s.ang)*r,c=Math.cos(s.ang)*o,h=-Math.sin(s.ang)*o;e.push(s.x-a,s.z-l,s.x+a,s.z+l,2,s.x-c,s.z-h,s.x+c,s.z+h,2)};for(let s of i.cars)n(s,2.15,.9);for(let s of i.containers)s.top||n(s,1.22,3.03);for(let s of i.skips)n(s,.9,1.75);return new Float32Array(e)}function a0(i,e,t){let n=0,s=1,r=0;for(let o of i){let a=e-o[0],l=t-o[1],c=Math.hypot(a,l),h=1-c/o[2];h>n&&(n=h,c>.01&&(s=a/c,r=l/c))}return n>0?{k:n,dx:s,dz:r}:null}var Co=.35,l0=(i,e)=>{let t=i.length?a0(i,e.x,e.z):null;return!!t&&t.k>Co};function vf(i,e,t=[]){let n=e.P,s=new zt,r=new zt,o=new zt;s.add(r,o),s.userData.near=r,s.userData.far=o,o.visible=!1;let a=t.length>0,l=v=>{for(let b of v)b.hu=a?a0(t,b.x,b.z):null;return v},c=[],h=(v,b)=>b.compose(_r.set(v.x,0,v.z),Di.setFromAxisAngle(yr,v.rot),Ca.set(v.s,v.s*v.sq,v.s)),u=(v,b)=>{if(b.setRGB(.72+v.tint*.5,.82+v.tint*7%1*.26,.6+v.tint*13%1*.45),v.hu){let H=Math.min(1,v.hu.k*2.2);b.r*=1-.45*H,b.g*=1-.68*H,b.b*=1-.7*H}},f=(v,b,H=.42)=>{let z=l(b);if(a){z=[];for(let O of b)O.hu&&O.hu.k>H?v!=="bush"&&c.push(O):z.push(O)}un(r,n[v],z,e.green,h,u),un(o,n[v+"_lo"],z,e.green,h,u)};f("tree_oak",i.oak),f("tree_birch",i.birch),f("tree_small",i.small),f("tree_forest",i.forest),f("tree_conifer",i.conifer),f("bush",i.bushes,.3),un(s,n.tree_bare,c,e.prop,(v,b)=>b.compose(_r.set(v.x,0,v.z),Di.setFromAxisAngle(yr,v.rot),Ca.set(v.s,v.s*v.sq*(1-.3*v.hu.k),v.s)),(v,b)=>b.setRGB(1,1,1));let d=(v,b)=>{let H=v.h*(v.hu?1-.55*Math.min(1,v.hu.k*1.5):1);return b.compose(_r.set(v.x,H/2,v.z),Di.setFromAxisAngle(yr,v.ang),Ca.set(v.len+.8,H,v.w))};un(r,n.hedge,l(i.hedges),e.green,d,u),un(o,e.hedgeBox,i.hedges,e.green,d,u);let m=(v,b)=>{Di.setFromAxisAngle(yr,v.ang);let H=v.hu&&v.hu.k>Co;return H&&Di.multiply(Qm.setFromAxisAngle(e0.set(0,0,1),(Math.abs(v.x)*7.1%1-.5)*.14)),b.compose(_r.set(v.x,H?-.13:0,v.z),Di,vr)};un(s,e.car,l(i.cars),e.paintwork,m,(v,b)=>{v.hu&&v.hu.k>Co?b.set(Math.abs(v.x)*3.3%1<.5?"#2b2624":"#3d2a20"):b.set(v.c)}),un(s,e.carTrim,i.cars,e.trim,m,(v,b)=>{v.hu&&v.hu.k>Co?b.setRGB(.22,.2,.19):b.setRGB(1,1,1)});let _=(v,b,H=vr,z=.2)=>{let O=0;return Di.setFromAxisAngle(yr,v.ang),v.hu&&v.hu.k>z&&(Di.premultiply(Qm.setFromAxisAngle(e0.set(v.hu.dz,0,-v.hu.dx),1.43+Math.abs(v.x)*5.7%1*.1)),O=.07),b.compose(_r.set(v.x,O,v.z),Di,H)},x=(v,b)=>{let H=v.hu?1-.6*Math.min(1,v.hu.k*1.6):1;b.setRGB(H,H,H)},p=(v,b)=>{b.set(v.c),v.hu&&b.multiplyScalar(1-.55*Math.min(1,v.hu.k*1.5))};un(r,n.lamp,l(i.lamps),e.prop,(v,b)=>_(v,b),x),l(i.signs);for(let v of["sign_round","sign_tri","sign_rect"])un(r,n[v],i.signs.filter(b=>b.k===v),e.prop,(b,H)=>_(b,H),x);un(r,n.bench,l(i.benches),e.prop,(v,b)=>_(v,b,vr,.5),x),un(r,n.bin,l(i.bins),e.prop,(v,b)=>_(v,b),x),un(r,n.wheelie,l(i.wheelies),e.prop,(v,b)=>_(v,b,vr,.12),x);let A=(v,b)=>_(v,b,Ca.set(v.len/2,v.h,1),.25);return un(r,n.fence_wood,l(i.fences),e.prop,A,p),un(o,e.fenceBox,i.fences,e.prop,A,p),un(r,n.fence_steel,l(i.rails),e.prop,(v,b)=>_(v,b,Ca.set(v.len/2.5,1,1),.25),x),un(s,n.shelter,l(i.shelters),e.prop,(v,b)=>_(v,b,vr,.75),x),un(s,n.shelter_glass,i.shelters.filter(v=>!v.hu),e.glass,(v,b)=>_(v,b),null,!1),un(s,n.container,l(i.containers),e.prop,(v,b)=>b.compose(_r.set(v.x,v.y,v.z),Di.setFromAxisAngle(yr,v.ang),vr),p),un(s,n.skip,l(i.skips),e.prop,(v,b)=>b.compose(_r.set(v.x,0,v.z),Di.setFromAxisAngle(yr,v.ang),vr),x),s}var Mc=34,Ia=30,Mf=26e6,Pa=170;function c0(i,e,t){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");if(t){s.fillStyle="#808080",s.fillRect(0,0,e,e);for(let o=0;o<t;o++){let a=i()*e,l=i()*e,c=e*(.04+i()*i()*.2),h=i()<.5;for(let u of[-e,0,e])for(let f of[-e,0,e]){let d=s.createRadialGradient(a+u,l+f,0,a+u,l+f,c);d.addColorStop(0,h?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),d.addColorStop(1,h?"rgba(255,255,255,0)":"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(a+u-c,l+f-c,c*2,c*2)}}}else{let o=s.createImageData(e,e);for(let a=0;a<o.data.length;a+=4){let l=128+(i()-.5)*150*(i()<.08?1.6:1);o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0)}let r=new qt(n);return r.wrapS=r.wrapT=Tn,r.anisotropy=8,r}function dS(i,e=512){let t=c=>{let h=document.createElement("canvas");h.width=h.height=e;let u=h.getContext("2d");return u.fillStyle="#808080",u.fillRect(0,0,e,e),c(u),u.getImageData(0,0,e,e).data},n=(c,h)=>{for(let u of[-e,0,e])for(let f of[-e,0,e])c.save(),c.translate(u,f),h(),c.restore()},s=t(c=>{c.lineCap="round";for(let h=0;h<9e3;h++){let u=i()*e,f=i()*e,d=-Math.PI/2+(i()-.5)*1.6,m=3+i()*7,_=i()<.5?0:255;c.strokeStyle=`rgba(${_},${_},${_},${.18+i()*.22})`,c.lineWidth=1+i()*1.2,n(c,()=>{c.beginPath(),c.moveTo(u,f),c.lineTo(u+Math.cos(d)*m,f+Math.sin(d)*m),c.stroke()})}}),r=t(c=>{for(let h=0;h<70;h++){let u=i()*e,f=i()*e,d=e*(.02+i()*.09),m=i()<.5?0:255;n(c,()=>{let _=c.createRadialGradient(u,f,0,u,f,d);_.addColorStop(0,`rgba(${m},${m},${m},0.35)`),_.addColorStop(1,`rgba(${m},${m},${m},0)`),c.fillStyle=_,c.fillRect(u-d,f-d,d*2,d*2)})}}),o=new ImageData(e,e);for(let c=0;c<o.data.length;c+=4){let h=i(),u=128+(i()-.5)*70+(h<.04?70:h>.97?-60:0);o.data[c]=s[c],o.data[c+1]=u,o.data[c+2]=r[c],o.data[c+3]=255}let a=document.createElement("canvas");a.width=a.height=e,a.getContext("2d").putImageData(o,0,0);let l=new qt(a);return l.wrapS=l.wrapT=Tn,l.anisotropy=8,l}function h0(i,e,t,n,s){let r=t.T,o=n.capabilities.getMaxAnisotropy(),a=Wm(e.buildings,s),l=e.areas.map(L=>{let X=Rn(L.p);return{p:L.p,k:L.k,bb:X,size:(X.x1-X.x0)*(X.z1-X.z0)}}).sort((L,X)=>X.size-L.size),c=c0(s,256,0),h=c0(s,256,260),u=dS(s);function f(L,X,G,re,I){let Se=new Et({map:L,roughness:.96,metalness:0}),J=new At(X,G,re,I);return Se.onBeforeCompile=j=>{j.uniforms.detailMap={value:c},j.uniforms.mottleMap={value:h},j.uniforms.surfaceMap={value:u},j.uniforms.groundRect={value:J},j.fragmentShader=j.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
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
  diffuseColor.rgb *= ( 0.8 + 0.4 * texture2D( detailMap, gw * 0.14 ).r ) * ( 0.84 + 0.32 * texture2D( mottleMap, gw * 0.0057 ).r );`)},Se.customProgramCacheKey=()=>"ground",Se}let d=new Array(t.nx*t.nz).fill(null),m=[];for(let L=0;L<t.nz;L++)for(let X=0;X<t.nx;X++){if(!t.active(X,L))continue;let G=t.x0+X*r,re=t.z0+L*r,I={i:L*t.nx+X,x0:G,z0:re,x1:G+r,z1:re+r,cx:G+r/2,cz:re+r/2,F:{sea:[],islands:[],areas:[],lines:[],roads:[],buildings:[],trees:[]},own:[],ground:null,res:0,content:null,used:0,d:0};d[I.i]=I,m.push(I)}let _=(L,X,G)=>{let re=Math.max(0,Math.floor((L.x0-Mc-t.x0)/r)),I=Math.min(t.nx-1,Math.floor((L.x1+Mc-t.x0)/r)),Se=Math.max(0,Math.floor((L.z0-Mc-t.z0)/r)),J=Math.min(t.nz-1,Math.floor((L.z1+Mc-t.z0)/r));for(let j=Se;j<=J;j++)for(let K=re;K<=I;K++){let oe=d[j*t.nx+K];oe&&oe.F[X].push(G)}};for(let L of e.sea)_(Rn(L),"sea",L);for(let L of e.islands)_(Rn(L),"islands",L);for(let L of l)_(L.bb,"areas",L);for(let L of e.lines)_(Rn(L.p),"lines",L);for(let L of e.roads)_(Rn(L.p),"roads",L);for(let L of a){_(Rn(L.p),"buildings",L);let X=d[Math.floor((L.box.cz-t.z0)/r)*t.nx+Math.floor((L.box.cx-t.x0)/r)];X&&(X.own.push(L),L.tile=X)}for(let L=0;L<e.trees.length;L+=2){let X=d[Math.floor((e.trees[L+1]-t.z0)/r)*t.nx+Math.floor((e.trees[L]-t.x0)/r)];X&&X.F.trees.push(e.trees[L],e.trees[L+1])}let x=Math.min(4096,n.capabilities.maxTextureSize),p=Math.max(t.w,t.h)/x;{let L=document.createElement("canvas");L.width=Math.ceil(t.w/p),L.height=Math.ceil(t.h/p);let X=L.getContext("2d");X.setTransform(1/p,0,0,1/p,-t.x0/p,-t.z0/p),df(X,{sea:e.sea,islands:e.islands,areas:l,lines:e.lines,roads:e.roads,buildings:a},{mpp:p,roofs:!0,rect:[t.x0,t.z0,t.x1,t.z1],M:t});let G=new qt(L);G.colorSpace=vt,G.anisotropy=o;let re=new at(new Xn(t.w,t.h).rotateX(-Math.PI/2),f(G,t.x0,t.z0,t.w,t.h));re.position.set(t.cx,-.45,t.cz),re.receiveShadow=!0,i.add(re)}let A=new zt,v=new zt;i.add(A,v);let b=new Xn(r,r).rotateX(-Math.PI/2),H=$m(),z=s0(),O=r+Ia*2,W=document.createElement("canvas"),P=document.createElement("canvas");W.width=W.height=P.width=P.height=O;let w=W.getContext("2d",{willReadFrequently:!0}),F=P.getContext("2d",{willReadFrequently:!0}),fe=0,Q=0,Y=!0;function ie(L){L.ground&&(A.remove(L.ground),L.ground.material.map.dispose(),L.ground.material.dispose(),fe-=L.res*L.res,L.ground=null,L.res=0)}function ge(L,X){let G=document.createElement("canvas");G.width=G.height=X;let re=G.getContext("2d"),I=X/r;re.setTransform(I,0,0,I,-L.x0*I,-L.z0*I),df(re,L.F,{mpp:r/X,roofs:X<=256,rect:[L.x0,L.z0,L.x1,L.z1],M:t});let Se=new qt(G);Se.colorSpace=vt,Se.anisotropy=o,Se.onUpdate=()=>{G.width=G.height=1},ie(L),L.ground=new at(b,f(Se,L.x0,L.z0,r,r)),L.ground.position.set(L.cx,0,L.cz),L.ground.receiveShadow=!0,A.add(L.ground),L.res=X,fe+=X*X}function Ae(L){L.content&&(v.remove(L.content),L.content.traverse(X=>{X.isInstancedMesh?X.dispose():X.isMesh&&X.geometry.dispose()}),L.content=null,L.plan=null,Q--)}function ye(L){let X=[L.x0-Ia,L.z0-Ia,L.x1+Ia,L.z1+Ia],G=Fm(w,F,L.F,X),re=r0([L.x0,L.z0,L.x1,L.z1],L.F,G,ni(7919*(L.i+1)));return L.cover||(L.cover=o0(re)),re}function Le(L,X,G,re){let I=G-L,Se=re-X,J=Math.hypot(I,Se);if(J<1)return 0;let j=L+I/J*.3,K=X+Se/J*.3,oe=Math.min(3.6,J-1),ce=L+I/J*oe,C=X+Se/J*oe,S=ce-j,Z=C-K,xe=0,te=Math.floor((Math.min(j,ce)-4-t.x0)/r),se=Math.floor((Math.max(j,ce)+4-t.x0)/r),Ce=Math.floor((Math.min(K,C)-4-t.z0)/r),we=Math.floor((Math.max(K,C)+4-t.z0)/r);for(let Ne=Ce;Ne<=we;Ne++)for(let Be=te;Be<=se;Be++){if(Be<0||Ne<0||Be>=t.nx||Ne>=t.nz)continue;let Ee=d[Ne*t.nx+Be];if(!Ee)continue;Ee.cover||ye(Ee);let ze=Ee.cover;for(let $e=0;$e<ze.length;$e+=5){if(ze[$e+4]<=xe)continue;let Xe=ze[$e]-j,Oe=ze[$e+1]-K,ct=ze[$e+2]-ze[$e],st=ze[$e+3]-ze[$e+1],Ze=S*st-Z*ct;if(Math.abs(Ze)<1e-9)continue;let ee=(Xe*st-Oe*ct)/Ze,Fe=(Xe*Z-Oe*S)/Ze;ee>=0&&ee<=1&&Fe>=0&&Fe<=1&&(xe=ze[$e+4])}}return xe}function E(L){let X=new zt;X.userData.bld=xf(L.own,H),X.add(X.userData.bld),L.plan=ye(L);let G=vf(L.plan,z,$(L));G.visible=Y,X.add(G),X.userData.scenery=G,L.content=X,L.dirty=!1,v.add(X),Q++}let B=[],$=L=>B.filter(X=>X[0]+X[2]>L.x0&&X[0]-X[2]<L.x1&&X[1]+X[2]>L.z0&&X[1]-X[2]<L.z1),R=(L,X,G)=>{let re=[];for(let I=Math.floor((X-G-t.z0)/r);I<=Math.floor((X+G-t.z0)/r);I++)for(let Se=Math.floor((L-G-t.x0)/r);Se<=Math.floor((L+G-t.x0)/r);Se++){let J=Se>=0&&I>=0&&Se<t.nx&&I<t.nz?d[I*t.nx+Se]:null;J&&re.push(J)}return re};function V(L,X,G){let re=R(L,X,G),I=[];for(let Se of re)if(Se.plan)for(let J of Se.plan.cars)Math.hypot(J.x-L,J.z-X)<G*(1-Co)&&!l0(B,J)&&I.push(J);B.push([Math.round(L*10)/10,Math.round(X*10)/10,G]),B.length>600&&B.shift();for(let Se of re)Se.dirty=!0;return I}function ne(L){if(L.dirty=!1,!L.content)return;let X=L.content.userData.scenery;L.content.remove(X),X.traverse(re=>{re.isInstancedMesh&&re.dispose()});let G=vf(L.plan,z,$(L));G.visible=Y,L.content.add(G),L.content.userData.scenery=G}function le(L){let X=L.tile;if(!X||!X.content)return;let G=X.content.userData.bld;X.content.remove(G),G.traverse(re=>{re.isMesh&&re.geometry.dispose()}),X.content.userData.bld=xf(X.own,H),X.content.add(X.content.userData.bld)}let pe=0,be=[];function me(L,X=6){pe++;let G=L.dist,re=G<430?1024:G<950?512:G<2300?256:0,I=G<2600,Se=G<1300;if(A.visible=re>0,v.visible=I,Se!==Y){Y=Se;for(let oe of m)oe.content&&(oe.content.userData.scenery.visible=Y)}if(be.length=0,I){let oe=Math.max(0,Math.floor((L.x0-r/2-t.x0)/r)),ce=Math.min(t.nx-1,Math.floor((L.x1+r/2-t.x0)/r)),C=Math.max(0,Math.floor((L.z0-r/2-t.z0)/r)),S=Math.min(t.nz-1,Math.floor((L.z1+r/2-t.z0)/r));for(let Z=C;Z<=S;Z++)for(let xe=oe;xe<=ce;xe++){let te=d[Z*t.nx+xe];if(te&&(te.d=Math.hypot(te.cx-L.cx,te.cz-L.cz),te.used=pe,be.push(te),te.dirty&&ne(te),te.content)){let se=te.content.userData.scenery,Ce=G<430&&te.d<Math.max(280,G);se.userData.near.visible=Ce,se.userData.far.visible=!Ce}}be.sort((Z,xe)=>Z.d-xe.d),be.length>Pa-10&&(be.length=Pa-10)}let J=performance.now(),j=0,K=0;for(let oe of be){let ce=re>0&&oe.res<re,C=!oe.content;if(!(!ce&&!C)){if(j>0&&performance.now()-J>X){K++;continue}if(ce&&(ge(oe,re),j++,C&&performance.now()-J>X)){K++;continue}C&&(E(oe),j++)}}if(fe>Mf||Q>Pa){let oe=m.filter(ce=>ce.ground||ce.content).sort((ce,C)=>ce.used-C.used);for(let ce of oe){if(fe<=Mf&&Q<=Pa)break;let C=ce.used===pe;fe>Mf&&ce.ground&&(!C||ce.res>re)&&ie(ce),Q>Pa&&ce.content&&!C&&Ae(ce)}}return K}return{update:me,buildings:a,tiles:m,coverToward:Le,rebuildBuilding:le,scar:V,props:z.P,saveScars:()=>B.map(L=>L.slice()),loadScars:L=>{B.length=0;for(let X of L)B.push(X);for(let X of m)X.content&&(X.dirty=!0)},stats:()=>({tiles:m.length,ground:m.filter(L=>L.ground).length,content:Q,groundMPx:Math.round(fe/1e6)})}}var si=2,bc=720,pS=450;function u0(i,e,t){let n=Math.ceil(i.w/si),s=Math.ceil(i.h/si),r=new Uint8Array(n*s);{let K=document.createElement("canvas");K.width=n,K.height=512;let oe=K.getContext("2d",{willReadFrequently:!0}),ce=te=>{oe.beginPath(),oe.moveTo(te[0],te[1]);for(let se=2;se<te.length;se+=2)oe.lineTo(te[se],te[se+1]);oe.closePath(),oe.fill()},C=te=>{let se=1/0,Ce=-1/0;for(let we=1;we<te.length;we+=2)te[we]<se&&(se=te[we]),te[we]>Ce&&(Ce=te[we]);return[se,Ce]},S=[],Z=(te,se)=>{let[Ce,we]=C(te);S.push({p:te,kind:se,a:Ce,b:we})};for(let te of e.sea)Z(te,"water");for(let te of e.islands)Z(te,"land");for(let te of e.areas)uf.has(te.k)&&Z(te.p,"water");for(let te of e.roads)te.br&&vn[te.k]&&Z(te.p,"bridge:"+(Ji(te)+3));for(let te of t)Z(te.p,"building");for(let te=0;te<s;te+=512){let se=i.z0+te*si-4,Ce=i.z0+(te+512)*si+4;oe.setTransform(1,0,0,1,0,0),oe.fillStyle="#000",oe.fillRect(0,0,n,512),oe.setTransform(1/si,0,0,1/si,-i.x0/si,-i.z0/si-te),oe.lineCap="round",oe.lineJoin="round";for(let Be of S)if(!(Be.b<se||Be.a>Ce))if(Be.kind==="water")oe.fillStyle="#0000ff",ce(Be.p);else if(Be.kind==="land")oe.fillStyle="#000000",ce(Be.p);else if(Be.kind==="building")oe.fillStyle="#ff0000",ce(Be.p);else{oe.strokeStyle="#000000",oe.lineWidth=parseFloat(Be.kind.slice(7)),oe.beginPath(),oe.moveTo(Be.p[0],Be.p[1]);for(let Ee=2;Ee<Be.p.length;Ee+=2)oe.lineTo(Be.p[Ee],Be.p[Ee+1]);oe.stroke()}let we=Math.min(512,s-te),Ne=oe.getImageData(0,0,n,we).data;for(let Be=0,Ee=n*we,ze=te*n;Be<Ee;Be++)r[ze+Be]=Ne[Be*4]>90?1:Ne[Be*4+2]>90?2:0}let xe=i.T/si;for(let te=0;te<i.nz;te++)for(let se=0;se<i.nx;se++)if(!i.active(se,te))for(let Ce=te*xe;Ce<(te+1)*xe;Ce++)r.fill(2,Ce*n+se*xe,Ce*n+(se+1)*xe)}let o=j=>Math.floor((j-i.x0)/si),a=j=>Math.floor((j-i.z0)/si),l=j=>(j+.5)*si+i.x0,c=j=>(j+.5)*si+i.z0,h=(j,K)=>j>=0&&K>=0&&j<n&&K<s;function u(j,K){let oe=o(j),ce=a(K);return!h(oe,ce)||r[ce*n+oe]!==0}function f(j,K){if(!u(j,K))return[j,K];let oe=o(j),ce=a(K);for(let C=1;C<60;C++){let S=null,Z=1/0;for(let xe=-C;xe<=C;xe++)for(let te=-C;te<=C;te++){if(Math.max(Math.abs(te),Math.abs(xe))!==C)continue;let se=oe+te,Ce=ce+xe;if(!h(se,Ce)||r[Ce*n+se])continue;let we=(l(se)-j)**2+(c(Ce)-K)**2;we<Z&&(Z=we,S=[l(se),c(Ce)])}if(S)return S}return[j,K]}let d=16,m=[],_=new Map,x=(j,K)=>(j+4096)*8192+K+4096;for(let j of t){let K=j.p,oe=K.length;for(let ce=0;ce<oe;ce+=2){let C=(ce+2)%oe,S=K[ce],Z=K[ce+1],xe=K[C],te=K[C+1],se=m.length/4;m.push(S,Z,xe,te);let Ce=Math.floor(Math.min(S,xe)/d),we=Math.floor(Math.max(S,xe)/d),Ne=Math.floor(Math.min(Z,te)/d),Be=Math.floor(Math.max(Z,te)/d);for(let Ee=Ne;Ee<=Be;Ee++)for(let ze=Ce;ze<=we;ze++){let $e=x(ze,Ee),Xe=_.get($e);Xe||_.set($e,Xe=[]),Xe.push(se)}}}let p=new Float32Array(m),A=new Uint32Array(p.length/4),v=0;function b(j,K,oe,ce,C=1,S=1){let Z=oe-j,xe=ce-K,te=Math.hypot(Z,xe);if(te<1e-4)return 1;let se=C/te,Ce=1-S/te;if(se>=Ce)return 1;v++;let we=1,Ne=Math.floor(Math.min(j,oe)/d),Be=Math.floor(Math.max(j,oe)/d),Ee=Math.floor(Math.min(K,ce)/d),ze=Math.floor(Math.max(K,ce)/d),$e=d*.75;for(let Xe=Ee;Xe<=ze;Xe++)for(let Oe=Ne;Oe<=Be;Oe++){let ct=(Oe+.5)*d-j,st=(Xe+.5)*d-K,Ze=Math.max(0,Math.min(1,(ct*Z+st*xe)/(te*te)));if(Math.abs(ct-Z*Ze)>$e||Math.abs(st-xe*Ze)>$e)continue;let ee=_.get(x(Oe,Xe));if(ee)for(let Fe of ee){if(A[Fe]===v)continue;A[Fe]=v;let Me=Fe*4,Te=p[Me]-j,qe=p[Me+1]-K,He=p[Me+2]-p[Me],ot=p[Me+3]-p[Me+1],_t=Z*ot-xe*He;if(Math.abs(_t)<1e-9)continue;let Ft=(Te*ot-qe*He)/_t;if(Ft<=se||Ft>=Ce||Ft>=we)continue;let Tt=(Te*xe-qe*Z)/_t;Tt>=0&&Tt<=1&&(we=Ft)}}return we}let H=(j,K,oe,ce)=>b(j,K,oe,ce)>=1;function z(j,K,oe,ce){let C=Math.hypot(oe-j,ce-K);if(C<.01)return!0;let S=Math.ceil(C/.7),Z=-(ce-K)/C*.7,xe=(oe-j)/C*.7;for(let te=0;te<=S;te++){let se=te/S,Ce=j+(oe-j)*se,we=K+(ce-K)*se;if(u(Ce,we)||u(Ce+Z,we+xe)||u(Ce-Z,we-xe))return!1}return!0}let O=bc*bc,W=new Float32Array(O),P=new Float32Array(O),w=new Int32Array(O),F=new Uint32Array(O),fe=new Uint32Array(O),Q=0,Y=P,ie=[],ge=j=>{ie.push(j);let K=ie.length-1;for(;K>0;){let oe=K-1>>1;if(Y[ie[oe]]<=Y[ie[K]])break;[ie[oe],ie[K]]=[ie[K],ie[oe]],K=oe}},Ae=()=>{let j=ie[0],K=ie.pop();if(ie.length){ie[0]=K;let oe=0;for(;;){let ce=oe*2+1,C=ce+1,S=oe;if(ce<ie.length&&Y[ie[ce]]<Y[ie[S]]&&(S=ce),C<ie.length&&Y[ie[C]]<Y[ie[S]]&&(S=C),S===oe)break;[ie[S],ie[oe]]=[ie[oe],ie[S]],oe=S}}return j},ye=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function Le(j,K,oe,ce){[j,K]=f(j,K),[oe,ce]=f(oe,ce);let C=o(j),S=a(K),Z=o(oe),xe=a(ce);if(C===Z&&S===xe)return[[oe,ce]];let te=70,se=Math.max(0,Math.min(C,Z)-te),Ce=Math.max(0,Math.min(S,xe)-te),we=Math.min(n-1,Math.max(C,Z)+te)-se+1,Ne=Math.min(s-1,Math.max(S,xe)+te)-Ce+1;if(we>bc||Ne>bc)return null;let Be=(S-Ce)*we+(C-se),Ee=(xe-Ce)*we+(Z-se),ze=Z-se,$e=xe-Ce,Xe=Ze=>{let ee=Math.abs(Ze%we-ze),Fe=Math.abs((Ze/we|0)-$e);return Math.max(ee,Fe)+.4142*Math.min(ee,Fe)};for(Q++,Y=P,ie.length=0,W[Be]=0,P[Be]=Xe(Be),F[Be]=Q,w[Be]=-1,ge(Be);ie.length;){let Ze=Ae();if(fe[Ze]===Q)continue;if(fe[Ze]=Q,Ze===Ee)break;let ee=Ze%we,Fe=Ze/we|0;for(let[Me,Te,qe]of ye){let He=ee+Me,ot=Fe+Te;if(He<0||ot<0||He>=we||ot>=Ne)continue;let _t=ot*we+He;if(fe[_t]===Q||r[(ot+Ce)*n+He+se]||Me&&Te&&(r[(Fe+Ce)*n+He+se]||r[(ot+Ce)*n+ee+se]))continue;let Ft=W[Ze]+qe;(F[_t]!==Q||Ft<W[_t])&&(F[_t]=Q,W[_t]=Ft,P[_t]=Ft+Xe(_t),w[_t]=Ze,ge(_t))}}if(fe[Ee]!==Q)return null;let Oe=[];for(let Ze=Ee;Ze!==-1;Ze=w[Ze])Oe.push([l(Ze%we+se),c((Ze/we|0)+Ce)]);Oe.reverse(),Oe[0]=[j,K],Oe[Oe.length-1]=[oe,ce];let ct=[],st=0;for(;st<Oe.length-1;){let Ze=st+1;for(;Ze+1<Oe.length&&z(Oe[st][0],Oe[st][1],Oe[Ze+1][0],Oe[Ze+1][1]);)Ze++;ct.push(Oe[Ze]),st=Ze}return ct}let E=new Map,B=[],$=[],R=[],V=(j,K)=>{let oe=j+","+K,ce=E.get(oe);return ce===void 0&&(ce=B.length,E.set(oe,ce),B.push(j),$.push(K),R.push([])),ce};for(let j of e.roads){if(!vn[j.k]||j.tn)continue;let K=-1;for(let oe=0;oe<j.p.length;oe+=2){let ce=j.p[oe],C=j.p[oe+1];if(u(ce,C)&&!j.br){K=-1;continue}let S=V(ce,C);if(K>=0&&K!==S){let Z=Math.hypot(B[K]-ce,$[K]-C);R[K].push(S,Z),R[S].push(K,Z)}K=S}}let ne=B.length,le=100,pe=new Map;for(let j=0;j<ne;j++){if(!R[j].length)continue;let K=Math.floor(B[j]/le)*100003+Math.floor($[j]/le),oe=pe.get(K);oe||pe.set(K,oe=[]),oe.push(j)}function be(j,K,oe,ce){let C=-1,S=1/0,Z=Math.floor(j/le),xe=Math.floor(K/le);for(let te=0;te<=4;te++){for(let se=-te;se<=te;se++)for(let Ce=-te;Ce<=te;Ce++){if(Math.max(Math.abs(Ce),Math.abs(se))!==te)continue;let we=pe.get((Z+Ce)*100003+xe+se);if(we)for(let Ne of we){let Be=Math.hypot(B[Ne]-j,$[Ne]-K)+.3*Math.hypot(B[Ne]-oe,$[Ne]-ce);Be<S&&(S=Be,C=Ne)}}if(C>=0&&te>=1)break}return C}let me=new Float32Array(ne),L=new Float32Array(ne),X=new Int32Array(ne),G=new Uint32Array(ne),re=new Uint32Array(ne),I=0;function Se(j,K){for(I++,Y=L,ie.length=0,me[j]=0,L[j]=Math.hypot(B[j]-B[K],$[j]-$[K]),G[j]=I,X[j]=-1,ge(j);ie.length;){let ce=Ae();if(re[ce]===I)continue;if(re[ce]=I,ce===K)break;let C=R[ce];for(let S=0;S<C.length;S+=2){let Z=C[S];if(re[Z]===I)continue;let xe=me[ce]+C[S+1];(G[Z]!==I||xe<me[Z])&&(G[Z]=I,me[Z]=xe,L[Z]=xe+Math.hypot(B[Z]-B[K],$[Z]-$[K]),X[Z]=ce,ge(Z))}}if(re[K]!==I)return null;let oe=[];for(let ce=K;ce!==-1;ce=X[ce])oe.push(ce);return oe.reverse()}function J(j,K,oe,ce,C={}){if([j,K]=f(j,K),[oe,ce]=f(oe,ce),!(Math.hypot(oe-j,ce-K)>(C.road?70:pS))){let Xe=Le(j,K,oe,ce);if(Xe)return Xe}let Z=be(j,K,oe,ce),xe=be(oe,ce,j,K);if(Z<0||xe<0)return null;let te=Z+">"+xe,se=C.cache?.get(te);if(se===void 0&&(se=Se(Z,xe),C.cache?.set(te,se)),!se)return null;let Ce=Le(j,K,B[se[0]],$[se[0]]),we=se[se.length-1],Ne=Le(B[we],$[we],oe,ce);if(!Ce||!Ne)return null;let Be=C.lane??0,Ee=[],ze=Ce[Ce.length-1][0],$e=Ce[Ce.length-1][1];for(let Xe=1;Xe<se.length-1;Xe++){let Oe=B[se[Xe]],ct=$[se[Xe]];if(!(Math.hypot(Oe-ze,ct-$e)<3)){if(Be){let st=B[se[Xe+1]]-B[se[Xe-1]],Ze=$[se[Xe+1]]-$[se[Xe-1]],ee=Math.hypot(st,Ze)||1,Fe=Oe-Ze/ee*Be,Me=ct+st/ee*Be;u(Fe,Me)||(Oe=Fe,ct=Me)}Ee.push([Oe,ct]),ze=Oe,$e=ct}}return[...Ce,...Ee,...Ne]}return{isBlocked:u,nearestFree:f,los:H,rayHit:b,findPath:J,stats:()=>({cells:n*s,roadNodes:ne})}}var bf=2400,Mr=0,Nn=1,Ys=2;function mS(i=128){let e=(a,l)=>{let c=new Float32Array(a*a),h=l;for(let u=0;u<c.length;u++)h=h*1664525+1013904223>>>0,c[u]=h/4294967296;return c},t=new Float32Array(i*i),n=1,s=0;for(let a=0,l=4;a<4;a++,l*=2,n*=.5){let c=e(l,77+a*131);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=u/i*l,d=h/i*l,m=Math.floor(f),_=Math.floor(d),x=f-m,p=d-_,A=x*x*(3-2*x),v=p*p*(3-2*p),b=(H,z)=>c[(_+z)%l*l+(m+H)%l];t[h*i+u]+=n*((b(0,0)*(1-A)+b(1,0)*A)*(1-v)+(b(0,1)*(1-A)+b(1,1)*A)*v)}s+=n}let r=new Uint8Array(i*i*4);for(let a=0;a<t.length;a++){let l=Math.max(0,Math.min(255,((t[a]/s-.5)*1.7+.5)*255));r[a*4]=r[a*4+1]=r[a*4+2]=l,r[a*4+3]=255}let o=new vo(r,i,i,Vn);return o.wrapS=o.wrapT=Tn,o.magFilter=o.minFilter=wn,o.needsUpdate=!0,o}var gS=`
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
}`,xS=`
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
}`;function f0(i){let t={noiseMap:{value:mS()},time:{value:0}},n=[];function s(h,u){let f=new rc,d=new Xn(1,1);f.index=d.index,f.setAttribute("position",d.getAttribute("position")),f.setAttribute("uv",d.getAttribute("uv"));let m=p=>{let A=new Pi(new Float32Array(bf*p),p);return A.setUsage(_m),A};f.setAttribute("iPos",m(3)),f.setAttribute("iSize",m(2)),f.setAttribute("iData",m(4)),f.setAttribute("iCol",m(3)),f.instanceCount=0;let _=new sn({uniforms:t,vertexShader:gS,fragmentShader:xS,transparent:!0,depthWrite:!1,blending:h}),x=new at(f,_);return x.frustumCulled=!1,x.renderOrder=u,i.add(x),f}let r=s($i,4),o=s(fs,5);function a(h,u,f,d,m){n.length>=bf*1.6||n.push({type:h,x:u,y:f,z:d,vx:m.vx||0,vy:m.vy||0,vz:m.vz||0,t:0,life:m.life,w:m.w,h:m.h||m.w,grow:m.grow||0,col:m.col||[1,1,1],k:m.k??1,seed:Math.random(),drag:m.drag??0})}let l=[1.1,.45];function c(h,u){t.time.value=u;let f=0,d=0,m=r.attributes,_=o.attributes;for(let x=n.length-1;x>=0;x--){let p=n[x];p.t+=h;let A=p.t/p.life;if(A>=1){n[x]=n[n.length-1],n.pop();continue}if(p.type===Nn){let P=Math.min(1,p.y/25);p.vx+=(l[0]*(.4+P)-p.vx)*h*.5,p.vz+=(l[1]*(.4+P)-p.vz)*h*.5,p.vy*=1-h*.18}else p.type===Ys?(p.vx+=(Math.sin(u*3+p.seed*40)*2.2+l[0]*.6-p.vx)*h,p.vz+=(Math.cos(u*2.6+p.seed*30)*2.2+l[1]*.6-p.vz)*h,p.vy-=h*.6):p.drag&&(p.vx*=1-h*p.drag,p.vz*=1-h*p.drag);p.x+=p.vx*h,p.y+=p.vy*h,p.z+=p.vz*h;let v=p.w,b=p.h,H=p.k;if(p.type===Mr){let P=Math.sin(Math.PI*Math.min(1,A*1.25+.08));v*=.55+.45*P,b*=.5+.6*P,H*=Math.min(1,A*6)*(1-A*A)}else if(p.type===Nn){let P=1+p.grow*A;v*=P,b*=P,H*=Math.min(1,A*5)*(1-A)*(1-A)}else H*=1-A;let z=p.type===Nn,O=z?m:_,W=z?f++:d++;if(W>=bf){z?f--:d--;continue}O.iPos.array[W*3]=p.x,O.iPos.array[W*3+1]=p.y,O.iPos.array[W*3+2]=p.z,O.iSize.array[W*2]=v,O.iSize.array[W*2+1]=b,O.iData.array[W*4]=A,O.iData.array[W*4+1]=p.seed,O.iData.array[W*4+2]=p.type,O.iData.array[W*4+3]=H,O.iCol.array[W*3]=p.col[0],O.iCol.array[W*3+1]=p.col[1],O.iCol.array[W*3+2]=p.col[2]}for(let[x,p]of[[r,f],[o,d]])if(x.instanceCount=p,p)for(let A of["iPos","iSize","iData","iCol"]){let v=x.attributes[A];v.clearUpdateRanges(),v.addUpdateRange(0,p*v.itemSize),v.needsUpdate=!0}}return{emit:a,update:c,count:()=>n.length}}var La=1.4;function yS(i){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=ni(i),r=256/2,o=r/La;n.translate(r,r);let a=(h,u,f,d,m)=>{let _=n.createRadialGradient(h,u,0,h,u,f);_.addColorStop(0,`rgba(${d},${m})`),_.addColorStop(1,`rgba(${d},0)`),n.fillStyle=_,n.beginPath(),n.arc(h,u,f,0,7),n.fill()};a(0,0,1.38*o,"40,34,24",.45);for(let h=0;h<70;h++){let u=s()*6.283,f=.55*o,d=(.95+s()*.45)*o,m=(.03+s()*.07)*o,_=n.createLinearGradient(Math.cos(u)*f,Math.sin(u)*f,Math.cos(u)*d,Math.sin(u)*d),x=s()<.5?"74,58,40":"48,38,28";_.addColorStop(0,`rgba(${x},0.55)`),_.addColorStop(1,`rgba(${x},0)`),n.strokeStyle=_,n.lineWidth=m,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.stroke()}for(let h=0;h<90;h++){let u=s()*6.283,f=(.72+s()*.22)*o;a(Math.cos(u)*f,Math.sin(u)*f,(.12+s()*.16)*o,s()<.6?"96,76,52":"70,55,38",.75)}let l=n.createRadialGradient(0,0,0,0,0,.8*o);l.addColorStop(0,"rgba(18,15,12,1)"),l.addColorStop(.45,"rgba(36,29,22,1)"),l.addColorStop(.8,"rgba(58,46,33,0.95)"),l.addColorStop(1,"rgba(70,55,38,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,.8*o,0,7),n.fill();for(let h=0;h<120;h++){let u=s()*6.283,f=(.75+Math.pow(s(),1.6)*.62)*o,d=(.008+s()*.03)*o;n.fillStyle=s()<.88?`rgba(55,43,31,${.6+s()*.4})`:`rgba(96,88,78,${.4+s()*.3})`,n.beginPath(),n.ellipse(Math.cos(u)*f,Math.sin(u)*f,d*(1+s()),d,s()*3,0,7),n.fill()}for(let h=0;h<500;h++){let u=s()*6.283,f=Math.sqrt(s())*.95*o;n.fillStyle=s()<.5?"rgba(0,0,0,0.18)":"rgba(140,115,85,0.12)",n.fillRect(Math.cos(u)*f,Math.sin(u)*f,1.5,1.5)}for(let h=0;h<6;h++){let u=s()*6.283,f=s()*.35*o;a(Math.cos(u)*f,Math.sin(u)*f,(.2+s()*.3)*o,"8,7,6",.5)}let c=new qt(t);return c.colorSpace=vt,c.anisotropy=8,c}function _S(i){let e=ni(i),t=14,n=48,s=[e()*6,e()*6,e()*6],r=[],o=[],a=[],l=(h,u)=>{let f=1+.18*Math.sin(u*3+s[0])+.12*Math.sin(u*5+s[1])+.08*Math.sin(u*9+s[2]),d=.8*(1+.06*Math.sin(u*4+s[1]));if(h<d){let _=h/d;return .42*f*Math.pow(_,3.2)}let m=Math.min(1,(h-d)/(La-d));return .42*f*Math.pow(1-m,2.2)};r.push(0,l(0,0),0),o.push(.5,.5);for(let h=1;h<=t;h++){let u=La*Math.pow(h/t,.85);for(let f=0;f<n;f++){let d=f/n*Math.PI*2,m=Math.cos(d)*u,_=Math.sin(d)*u;r.push(m,l(u,d),_),o.push(.5+m/(2*La),.5-_/(2*La))}}for(let h=0;h<n;h++)a.push(0,1+(h+1)%n,1+h);for(let h=1;h<t;h++){let u=1+(h-1)*n,f=1+h*n;for(let d=0;d<n;d++){let m=(d+1)%n;a.push(u+d,u+m,f+d,u+m,f+m,f+d)}}let c=new Ct;return c.setAttribute("position",new yt(r,3)),c.setAttribute("uv",new yt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function d0(i,e=220){let t=[0,1,2].map(a=>({geo:_S(11+a*7),mat:new Et({map:yS(5+a*13),transparent:!0,roughness:1,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})),n=[],s=0;function r(a,l,c,h,u){let f=n.length<e?null:n[s++%n.length],d=t[h];f||(f=new at(d.geo,d.mat),f.renderOrder=1,f.receiveShadow=!0,i.add(f),n.push(f)),f.geometry=d.geo,f.material=d.mat,f.userData.kind=h,f.position.set(a,.04,l),f.rotation.y=u,f.scale.set(c,.75+c*.22,c)}let o=(a,l,c,h)=>r(a,l,c,h()*t.length|0,h()*Math.PI*2);return o.save=()=>n.slice(s%Math.max(1,n.length)).concat(n.slice(0,s%Math.max(1,n.length))).map(l=>[Math.round(l.position.x*10)/10,Math.round(l.position.z*10)/10,Math.round(l.scale.x*100)/100,l.userData.kind,Math.round(l.rotation.y*100)/100]),o.load=a=>{for(let l of a)r(l[0],l[1],l[2],l[3],l[4])},o}var Sc=class extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=qs.extractUrlBase(e);o=qs.resolveURL(c,this.path)}else o=qs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ea(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===y0){try{o[Mt.KHR_BINARY_GLTF]=new Wf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:o[u]=new Af;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xf(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[u]=new qf;break;case Mt.KHR_MESH_QUANTIZATION:o[u]=new Yf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function vS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new je(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new So(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xr(h),c.distance=u;break;case"spot":c=new sc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ms(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Af=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(a,a)}return Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],An),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Bf=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hf=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vf=class{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Gf=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let _=new dt,x=new k,p=new nn,A=new k(1,1,1),v=new ps(m.geometry,m.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&A.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,_.compose(x,p,A));for(let b in l)if(b==="_COLOR_0"){let H=l[b];v.instanceColor=new Pi(H.array,H.itemSize,H.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);$t.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},y0="glTF",Da=12,p0={JSON:1313821514,BIN:5130562},Wf=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Da,r=new DataView(e,Da),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===p0.JSON){let c=new Uint8Array(e,Da+o,a);this.content=n.decode(c)}else if(l===p0.BIN){let c=Da+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Io[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let _=d.attributes[m],x=l[m];x!==void 0&&(_.normalized=x)}u(d)},a,c,An,f)})})}},qf=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yf=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},wc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,_=m-c,x=-2*d+3*f,p=d-f,A=1-x,v=p-f+u;for(let b=0;b!==a;b++){let H=o[_+b+a],z=o[_+b+l]*h,O=o[m+b+a],W=o[m+b]*h;r[b]=A*H+v*z+x*O+p*W}return r}},MS=new nn,$f=class extends wc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return MS.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},m0={9728:En,9729:wn,9984:Zu,9985:ra,9986:io,9987:qi},g0={33071:ls,33648:ua,10497:Tn},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bS={CUBICSPLINE:void 0,LINEAR:go,STEP:mo},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ms(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ES(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TS(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ef(t.attributes):e=i.indices+":"+Ef(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ef(i.targets[n]);return e}function Ef(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var RS=new dt,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new nc(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return br(r,a,s),Ms(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Sf[s.type],a=Io[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Xt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Sf[s.type],c=Io[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,x;if(d&&d!==u){let p=Math.floor(f/d),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(A);v||(_=new c(a,p*d,s.count*d/h),v=new _o(_,d/h),t.cache.add(A,v)),x=new mr(v,l,f%d/h,m)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),x=new Xt(_,l,m);if(s.sparse!==void 0){let p=Sf.SCALAR,A=Io[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,H=new A(o[1],v,s.sparse.count*p),z=new c(o[2],b,s.sparse.count*l);a!==null&&(x=new Xt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let O=0,W=H.length;O<W;O++){let P=H[O];if(x.setX(P,z[O*l]),l>=2&&x.setY(P,z[O*l+1]),l>=3&&x.setZ(P,z[O*l+2]),l>=4&&x.setW(P,z[O*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=m0[f.magFilter]||wn,h.minFilter=m0[f.minFilter]||qi,h.wrapS=g0[f.wrapS]||Tn,h.wrapT=g0[f.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==En&&h.minFilter!==wn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){let x=new mn(_);x.needsUpdate=!0,f(x)}),t.load(qs.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ms(u,o),u.userData.mimeType=o.mimeType||AS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ya,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xa,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){let u=s[Mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],An),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let h=r.alphaMode||wf.OPAQUE;if(h===wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ot&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ot&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ot){let u=r.emissiveFactor;a.emissive=new je().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&o!==Ot&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ms(u,r),t.associations.set(u,{materials:e}),r.extensions&&br(s,u,r),u})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return x0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=TS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=x0(new Ct,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?SS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let _=h[d],x=o[d],p,A=c[d];if(x.mode===_i.TRIANGLES||x.mode===_i.TRIANGLE_STRIP||x.mode===_i.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new Hl(_,A):new at(_,A),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===_i.TRIANGLE_STRIP?p.geometry=yf(p.geometry,fc):x.mode===_i.TRIANGLE_FAN&&(p.geometry=yf(p.geometry,Aa));else if(x.mode===_i.LINES)p=new Xl(_,A);else if(x.mode===_i.LINE_STRIP)p=new Mo(_,A);else if(x.mode===_i.LINE_LOOP)p=new ql(_,A);else if(x.mode===_i.POINTS)p=new Yl(_,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&ES(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ms(p,r),x.extensions&&br(s,p,x),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&br(s,u[0],r),u[0];let f=new zt;r.extensions&&br(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(pc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ms(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new dt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],_=d.target,x=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,A=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",A)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],_=u[3],x=u[4],p=[];for(let A=0,v=f.length;A<v;A++){let b=f[A],H=d[A],z=m[A],O=_[A],W=x[A];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let P=n._createAnimationTracks(b,H,z,O,W);if(P)for(let w=0;w<P.length;w++)p.push(P[w])}return new tc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,RS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ga:c.length>1?h=new zt:c.length===1?h=c[0]:h=new $t,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ms(h,r),r.extensions&&br(n,h,r),r.matrix!==void 0){let u=new dt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),Ms(r,n),n.extensions&&br(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Wn||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];$s[r.path]===$s.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch($s[r.path]){case $s.weights:c=ms;break;case $s.rotation:c=gs;break;case $s.position:case $s.scale:c=xs;break;default:n.itemSize===1?c=ms:c=xs;break}let h=s.interpolation!==void 0?bS[s.interpolation]:go,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+$s[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?$f:wc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function CS(i,e,t){let n=e.attributes,s=new di;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let h=Zf(Io[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,l=new k;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let _=Zf(Io[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function x0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Ms(i,e),CS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wS(i,e.targets,t):i})}var _0={Skin:"#c79a7a",Boot:"#2b2622",Sole:"#151312",Glove:"#2e2f2c",Gun:"#1d1e20",Glass:"#1a2430",Strap:"#2a2d25"},Lo={player:{..._0,Uniform:"#5d6d45",UniformB:"#465430",UniformC:"#7a865d",Vest:"#3f4a34",Gear:"#343d2b",Helmet:"#4a5639",Pack:"#454f38",GunFurniture:"#3b3c3e",Accent:"#3d8bff"},enemy:{..._0,Uniform:"#8d795a",UniformB:"#6a5942",UniformC:"#a89777",Vest:"#5a4c3c",Gear:"#463b30",Helmet:"#665848",Pack:"#5e5142",GunFurniture:"#5a4632",Accent:"#ff4d3d"}},IS=["hips","thigh_L","thigh_R","shin_L","shin_R","torso","head","upperarm_L","upperarm_R","forearm_L","forearm_R","rifle"];function A0(i,e,t){let n=new zt;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale);let s=[];for(let r of i.children)if(r.isMesh){let o=new Ct;o.setIndex(r.geometry.index),o.setAttribute("position",r.geometry.attributes.position),o.setAttribute("normal",r.geometry.attributes.normal);let a=new je(e[r.material.name]??r.material.color),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=a.r,c[h*3+1]=a.g,c[h*3+2]=a.b;o.setAttribute("color",new Xt(c,3)),s.push(o)}else n.add(A0(r,e,t));if(s.length){let r=new at(vs(s),t);r.castShadow=!0,r.receiveShadow=!0,n.add(r)}return n}function R0(){let i=Uint8Array.from(atob(window.SOLDIER_GLB),e=>e.charCodeAt(0));return new Promise((e,t)=>{new Sc().parse(i.buffer,"",n=>{let s=n.scene.getObjectByName("hips"),r=new Et({vertexColors:!0,roughness:.82,metalness:0}),o={};for(let a of Object.keys(Lo))o[a]=A0(s,Lo[a],r);e((a,l)=>PS(o[a].clone(!0),l))},t)})}var v0={rifle:"rifle",mg:"weapon_mg",sniper:"weapon_sniper"};function PS(i,e="rifle"){let t={};for(let s of IS)t[s]=i.getObjectByName(s);v0[e]||(e="rifle");for(let[s,r]of Object.entries(v0)){let o=i.getObjectByName(r);o.visible=s===e,s===e&&(t.rifle=o)}let n=s=>i.getObjectByName(s).position.clone();return{root:i,n:t,hipsY:t.hips.position.y,torsoPivot:new k().addVectors(t.hips.position,t.torso.position),l1:t.forearm_L.position.length(),l2:.285,grip:n("anchor_grip"),guard:n("anchor_guard"),muzzle:n("anchor_muzzle")}}var Ks={ready:{pos:new k(-.1,1.17,.17),dir:new k(.5,-.5,.72).normalize()},aim:{pos:new k(-.1,1.385,.19),dir:new k(0,0,1)},run:{pos:new k(-.1,1.21,.16),dir:new k(.62,.38,.68).normalize()},prone:{pos:new k(-.14,1.62,.07),dir:new k(0,1,0)}},ed=new k(0,0,1),Js=new k(0,-1,0),LS=new k(-.55,-1,-.35).normalize(),DS=new k(.45,-1,-.05).normalize(),US=new k(-.8,-.35,.5).normalize(),NS=new k(.8,-.35,.5).normalize(),M0=new k,b0=new k,Ec=new k,zS=.52,OS=.17,Sr=new k,jf=new k,S0=new k,Ni=new k,w0=new k,Qf=new k,E0=new nn;function T0(i,e,t,n,s,r){Ni.subVectors(t,i.position);let o=Math.min(Math.max(Ni.length(),.08),s+r-.004);Ni.normalize();let a=(s*s-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(0,s*s-a*a));w0.copy(n).addScaledVector(Ni,-n.dot(Ni)).normalize(),Qf.copy(Ni).multiplyScalar(a).addScaledVector(w0,l),S0.copy(Ni).multiplyScalar(o).sub(Qf).normalize(),i.quaternion.setFromUnitVectors(Js,Qf.normalize()),E0.copy(i.quaternion).invert(),e.quaternion.setFromUnitVectors(Js,S0.applyQuaternion(E0))}function Ac(i,e){let t=i.n,n=e.prone,s=e.move*n,r=e.move*(1-n),o=e.kneel*(1-r)*(1-n),a=(1-n)*(1-e.kneel*(1-r)),l=e.aim*(1-r),c=Math.sin(e.phase),h=Math.cos(e.phase),u=Math.sin(e.phase*.55),f=Math.max(0,u)*s,d=Math.max(0,-u)*s;t.thigh_L.rotation.set(-c*.85*r-.24*l*a-1.5*o,0,.05*a*(1-r)+n*(.14+.5*f)),t.thigh_R.rotation.set(c*.85*r+.2*l*a+.12*o,0,-.05*a*(1-r)-n*(.14+.5*d)),t.shin_L.rotation.x=r*(.25+.95*Math.max(0,h))+.26*l*a+1.5*o+.55*f,t.shin_R.rotation.x=r*(.25+.95*Math.max(0,-h))+.16*l*a+1.72*o+.55*d;let m=i.hipsY+r*(Math.abs(h)*.04-.03)-l*a*.025;t.hips.position.y=m*a+zS*o+OS*n,t.hips.rotation.set(n*Math.PI/2,c*.1*r,u*.1*s),t.torso.rotation.set(.2*r+.1*l*a+.1*o-.3*n,-c*.2*r,0),t.head.rotation.set(-.14*r-.02*l*a-.06*o-.85*n,c*.1*r,-.12*l*(1-n));let _=1-n,x=r*_,p=l*_,A=Math.max(0,_-x-p);if(Sr.set(0,0,0).addScaledVector(Ks.ready.pos,A).addScaledVector(Ks.aim.pos,p).addScaledVector(Ks.run.pos,x).addScaledVector(Ks.prone.pos,n),jf.set(0,0,0).addScaledVector(Ks.ready.dir,A).addScaledVector(Ks.aim.dir,p).addScaledVector(Ks.run.dir,x).addScaledVector(Ks.prone.dir,n).normalize(),Sr.sub(i.torsoPivot),Sr.y+=r*Math.sin(e.phase*2)*.012,Sr.addScaledVector(jf,-e.kick),t.rifle.position.copy(Sr),t.rifle.quaternion.setFromUnitVectors(ed,jf),M0.copy(LS).lerp(US,n).normalize(),b0.copy(DS).lerp(NS,n).normalize(),Ec.copy(i.grip).applyQuaternion(t.rifle.quaternion).add(Sr),T0(t.upperarm_R,t.forearm_R,Ec,M0,i.l1,i.l2),Ec.copy(i.guard).applyQuaternion(t.rifle.quaternion).add(Sr),T0(t.upperarm_L,t.forearm_L,Ec,b0,i.l1,i.l2),e.flinch>.01&&(t.torso.rotation.x-=.42*e.flinch,t.torso.rotation.z+=.2*e.flinch,t.head.rotation.x-=.3*e.flinch),e.throw>.01){let v=1-e.throw,b=Math.min(1,v*7)*Math.min(1,(1-v)*5),H=Math.min(1,Math.max(0,(v-.4)/.22));H<.5?Ni.copy(Tc[0]).lerp(Tc[1],H*2):Ni.copy(Tc[1]).lerp(Tc[2],H*2-1),t.upperarm_R.quaternion.slerp(Zs.setFromUnitVectors(Js,Ni.normalize()),b),t.forearm_R.quaternion.slerp(Zs.setFromUnitVectors(Js,Ni.set(0,-.75-.25*H,.65*(1-H)).normalize()),b),t.torso.rotation.y+=.45*b*(H*2-1)}}var Tc=[new k(-.35,.55,-.75).normalize(),new k(-.2,.8,.6).normalize(),new k(-.1,-.35,.93).normalize()],td=[[{tl:[-.2,.22],tr:[-.85,-.12],sl:.25,sr:1.35,torso:[-.12,0,.05],head:[-.25,.5,.3],al:[.95,.3,-.15],ar:[-.8,-.45,-.2],fl:[.2,-.9,.4],fr:[-.3,-.85,.4],gun:[[-.66,1,-.22],[.35,1,.05]]},{tl:[-.05,.3],tr:[-.08,-.34],sl:.1,sr:.18,torso:[-.08,.1,-.06],head:[-.2,-.75,-.2],al:[.45,.85,-.2],ar:[-.3,-.92,.02],fl:[-.3,-.9,.12],fr:[.85,-.3,.4],gun:[[.6,.7,-.2],[-.3,1,0]]},{tl:[-.7,.16],tr:[0,-.3],sl:1.2,sr:.08,torso:[-.1,-.08,0],head:[-.3,.2,.1],al:[1,.06,-.16],ar:[-1,.12,-.16],fl:[0,-.95,.25],fr:[0,-.9,.35],gun:[[-.9,.55,-.22],[1,.2,0]]},{tl:[-.35,.1],tr:[-.6,.2],sl:.6,sr:.95,torso:[-.05,.55,.1],head:[-.1,.9,.2],al:[.8,-.3,-.1],ar:[.35,-.5,.75],fl:[.1,-.9,.3],fr:[.2,-.85,.4],gun:[[.75,.9,-.2],[.2,1,.1]]}],[{tl:[.12,.2],tr:[.05,-.3],sl:.5,sr:.12,torso:[.1,.15,0],head:[.1,1.1,0],al:[.6,.75,.2],ar:[-.85,-.3,.25],fl:[-.3,-.9,.2],fr:[.5,-.8,.2],gun:[[-.62,1.15,.14],[-.45,1,0]]},{tl:[.05,.36],tr:[.1,-.1],sl:.15,sr:.32,torso:[.06,-.1,0],head:[.05,-1,0],al:[.5,.85,.15],ar:[-.55,.8,.15],fl:[-.6,-.75,.1],fr:[.55,-.8,.1],gun:[[.2,1.75,.12],[1,.3,0]]},{tl:[.1,.1],tr:[.05,-.45],sl:.3,sr:.1,torso:[.08,0,.06],head:[.12,.95,0],al:[.28,-.92,.2],ar:[-.32,-.9,.16],fl:[.1,-.98,.1],fr:[-.1,-.98,.1],gun:[[.55,1.2,.14],[.2,1,0]]},{tl:[.08,.05],tr:[.3,-.5],sl:.1,sr:.75,torso:[.12,.3,0],head:[.2,.6,.15],al:[.15,.98,.12],ar:[.25,-.8,.45],fl:[.05,-.98,.1],fr:[.6,-.6,.4],gun:[[-.5,1.5,.14],[.6,1,0]]}],[{tl:[-1,.05],tr:[-.55,-.05],sl:1.45,sr:.95,torso:[.45,0,0],head:[.35,0,.2],al:[.15,-.55,.8],ar:[-.15,-.4,.9],fl:[0,-.7,.7],fr:[0,-.8,.6],gun:[[0,.95,.52],[.1,1,.25]]},{tl:[-.4,.05],tr:[-.12,-.05],sl:.65,sr:.3,torso:[.2,0,0],head:[.15,0,.35],al:[.1,-.2,.95],ar:[-.12,-.95,.2],fl:[0,-.9,.4],fr:[0,-.95,.25],gun:[[0,1.25,.6],[.2,1,.5]]},{tl:[-1.25,.05],tr:[-1,-.05],sl:1.7,sr:1.5,torso:[.6,0,0],head:[.5,0,.1],al:[.2,-.85,.5],ar:[-.2,-.85,.5],fl:[-.7,-.3,.6],fr:[.7,-.3,.6],gun:[[0,.6,.75],[1,.3,.2]]}]],PE=td.map(i=>i.length),Zs=new nn,Po=new k;function C0(i,e,t,n,s,r=0){Ac(i,e);let o=i.n,a=t*t*(3-2*t),l=Math.min(1,t*1.9),c=l*l*(3-2*l);if(e.prone>.5){o.head.rotation.x+=(-.12-o.head.rotation.x)*a,o.head.rotation.z=.5*a*s,r%2&&(o.thigh_L.rotation.z+=.35*a,o.shin_R.rotation.x+=.5*a,o.head.rotation.y=.9*a*s),o.rifle.position.x-=.12*a,o.rifle.quaternion.multiply(Zs.setFromAxisAngle(ed,1.3*a*s));return}let h=td[n]||td[0],u=h[r%h.length],f=(m,_)=>m+(_-m)*a,d=n===2?0:Math.sin(Math.PI*Math.min(1,t*1.3));o.thigh_L.rotation.set(f(o.thigh_L.rotation.x,u.tl[0])-.45*d,0,f(o.thigh_L.rotation.z,u.tl[1])),o.thigh_R.rotation.set(f(o.thigh_R.rotation.x,u.tr[0])-.3*d,0,f(o.thigh_R.rotation.z,u.tr[1])),o.shin_L.rotation.x=f(o.shin_L.rotation.x,u.sl)+.7*d,o.shin_R.rotation.x=f(o.shin_R.rotation.x,u.sr)+.5*d,o.hips.position.y=f(o.hips.position.y,n===2?.6:i.hipsY)-.1*d,o.hips.rotation.set(f(o.hips.rotation.x,0),f(o.hips.rotation.y,0),f(o.hips.rotation.z,0)),o.torso.rotation.set(f(o.torso.rotation.x,u.torso[0]),f(o.torso.rotation.y,u.torso[1]),f(o.torso.rotation.z,u.torso[2])),o.head.rotation.set(f(o.head.rotation.x,u.head[0]),f(o.head.rotation.y,u.head[1]*s),f(o.head.rotation.z,u.head[2])),o.upperarm_L.quaternion.slerp(Zs.setFromUnitVectors(Js,Po.fromArray(u.al).normalize()),c),o.upperarm_R.quaternion.slerp(Zs.setFromUnitVectors(Js,Po.fromArray(u.ar).normalize()),c),o.forearm_L.quaternion.slerp(Zs.setFromUnitVectors(Js,Po.fromArray(u.fl).normalize()),c),o.forearm_R.quaternion.slerp(Zs.setFromUnitVectors(Js,Po.fromArray(u.fr).normalize()),c),o.rifle.position.lerp(Po.fromArray(u.gun[0]).sub(i.torsoPivot),c),o.rifle.quaternion.slerp(Zs.setFromUnitVectors(ed,Po.fromArray(u.gun[1]).normalize()),c)}var ri={seats:8,hp:3,speed:13,sight:320,per:25},FS=[1,.6,.4],kS=[1,.6,.4],BS=[2.55,1.05,-.75,-2.25],HS=1.2,I0=.62,P0={player:"#7b8c5e",enemy:"#b39a72"},VS="#2c2925",nd=(i,e)=>{let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function GS(i){let e=document.createElement("canvas");e.width=96,e.height=48;let t=e.getContext("2d");t.fillStyle="rgba(16,21,26,0.92)",t.strokeStyle="#8dc4ff",t.lineWidth=3,t.beginPath(),t.roundRect(3,4,90,40,20),t.fill(),t.stroke(),t.fillStyle="#8dc4ff",t.beginPath(),t.arc(27,20,7,0,7),t.fill(),t.beginPath(),t.moveTo(15,38),t.quadraticCurveTo(16,28,27,29),t.quadraticCurveTo(38,28,39,38),t.fill(),t.fillStyle="#fff",t.font="bold 24px Segoe UI, sans-serif",t.textAlign="left",t.textBaseline="middle",t.fillText(String(i),48,25);let n=new qt(e);return n.colorSpace=vt,n}function L0(i){let{scene:e,nav:t,rand:n,units:s,world:r,state:o,W:a}=i,l=r.props,c=[],h={},u=new Et({vertexColors:!0,color:VS,roughness:1,metalness:0});for(let E in P0)h[E]=new Et({vertexColors:!0,color:P0[E],roughness:.78,metalness:.15});let f=new Un(4.25,4.6,48).rotateX(-Math.PI/2),d=new Map,m=E=>{let B=d.get(E);return B||d.set(E,B=GS(E)),B};function _(E,B,$,R,V=-1){let ne=new zt,le=new zt;ne.add(le);let pe=Se=>{let J=new at(Se,h[E]);return J.castShadow=!0,J.receiveShadow=!0,J},be=pe(l.apc_hull);le.add(be);let me=[];for(let Se of BS)for(let J of[-1,1]){let j=new zt,K=pe(l.apc_wheel);j.position.set(J*HS,I0,Se),j.rotation.y=J>0?0:Math.PI,j.add(K),le.add(j),me.push([K,J])}let L=pe(l.apc_turret);L.position.set(0,2.22,.3),le.add(L);let X=new at(f,new Ot({color:i.accent[E],transparent:!0,opacity:.7,depthWrite:!1}));X.position.y=.13,X.renderOrder=2,ne.add(X);let G=new pi(new Qn({map:null,sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:0}));G.scale.setScalar(.022),G.position.y=5,G.renderOrder=20,ne.add(G);let re=new pi(new Qn({map:m(0),sizeAttenuation:!1,depthTest:!1,transparent:!0}));re.scale.set(.05,.025,1),re.position.y=4.6,re.renderOrder=21,re.visible=!1,ne.add(re),ne.position.set(B,0,$),le.rotation.y=R,e.add(ne);let I={isVehicle:!0,role:"apc",w:a,team:E,x:B,z:$,face:R,faceTo:R,alive:!0,hp:ri.hp,selected:!1,group:0,hold:!1,broken:!1,supp:0,stance:0,frags:0,smokes:0,ammo:0,at:0,in:null,riding:null,riders:[],boarding:[],path:null,pi:0,dest:null,queue:[],speed:0,limit:1,moving:!1,target:null,cool:n()*1.5,burst:0,scan:n()*.4,ta:R,spotted:!1,firedT:-99,hitT:-99,squad:V,think:n()*1.5,smoke:0,g:ne,body:le,hull:be,wheels:me,turret:L,ring:X,marker:G,tag:re,n:-1};return G.material.map=i.markerFor(I),c.push(I),I}function x(E,B){E.selected!==B&&(E.selected=B,E.ring.material.color.set(B?"#ffffff":i.accent[E.team]),E.ring.material.opacity=B?.95:.7,E.marker.material.map=i.markerFor(E),E.marker.scale.setScalar(B?.026:.022))}function p(E,B,$,R=!1){if([B,$]=t.nearestFree(B,$),R&&E.path)return E.queue.push([B,$]),E.dest=[B,$],!0;let V=t.findPath(E.x,E.z,B,$,{road:!0});return V?(E.path=V,E.pi=0,E.queue.length=0,E.dest=[B,$],!0):!1}function A(E,B,$,R=!1){if(E=E.filter(L=>L.alive),!E.length)return 0;let V=0,ne=0;for(let L of E)V+=L.x,ne+=L.z;V/=E.length,ne/=E.length;let le=B-V,pe=$-ne,be=Math.hypot(le,pe)||1,me=0;return E.forEach((L,X)=>{let G=(X-(E.length-1)/2)*9;L.limit=1,p(L,B-pe/be*G,$+le/be*G,R)&&me++}),me}let v=(E,B=4.6)=>[E.x-Math.sin(E.face)*B,E.z-Math.cos(E.face)*B],b=E=>ri.seats-E.riders.length-E.boarding.length;function H(E,B){E=E.filter(ne=>ne.alive&&!ne.isVehicle&&!ne.broken&&ne.team===B.team&&ne.riding!==B&&ne.board!==B);let $=0;if(!B.alive)return{sent:$,left:E.length};let[R,V]=t.nearestFree(...v(B));for(let ne of E){if(b(B)<=0)break;i.release(ne);let le=t.findPath(ne.x,ne.z,R,V);!le&&Math.hypot(ne.x-R,ne.z-V)>5||(ne.board=B,ne.queue.length=0,ne.dest=[R,V],ne.path=le||null,ne.pi=0,B.boarding.push(ne),$++)}return{sent:$,left:E.length-$}}function z(E,B){E.board=null,E.riding=B,E.path=null,E.queue.length=0,E.target=null,E.vtarget=null,E.burst=0,E.x=B.x,E.z=B.z,i.select(E,!1),B.riders.push(E)}function O(E,B=0){let $=E.riding;if(!$)return;$.riders.splice($.riders.indexOf(E),1),E.riding=null;let R=[Math.sin($.face),Math.cos($.face)],V=4.8+(B>>1)*1.4,ne=(B%2?1:-1)*1.1;[E.x,E.z]=t.nearestFree($.x-R[0]*V+R[1]*ne,$.z-R[1]*V-R[0]*ne),E.face=E.faceTo=E.baseFace=$.face+Math.PI+ne*.5,E.still=0,E.cool=Math.max(E.cool,.8),E.path=null,E.dest=null,E.g.position.set(E.x,0,E.z)}function W(E){let B=0;for(let $ of E)if($.alive){[...$.riders].forEach((R,V)=>{O(R,V),B++});for(let R of $.boarding)R.board=null;$.boarding.length=0}return B}function P(E,B,$){if(E.alive)if(E.hp-=B,E.hitT=i.now(),E.hp<=0)w(E,!1);else for(let R=0;R<6;R++)i.fire.emit(Ys,E.x,1.8,E.z,{w:.25,life:.5+n()*.5,vx:(n()-.5)*9,vy:3+n()*6,vz:(n()-.5)*9,col:[1,.5,.1]})}function w(E,B){E.alive=!1,E.hp=0,E.path=null,E.speed=0,E.moving=!1,E.target=null,E.queue.length=0,x(E,!1),E.ring.visible=E.marker.visible=E.tag.visible=!1,E.body.traverse(R=>{R.isMesh&&(R.material=u)}),E.turret.rotation.set(.1,E.turret.rotation.y+.7,-.14),E.body.rotation.z=.035,E.spotted=!0;for(let R of E.boarding)R.board=null;E.boarding.length=0;let $=[...E.riders];if($.forEach((R,V)=>O(R,V)),!B){for(let R of $)n()<.5?i.kill(R,!1,{x:E.x,z:E.z,blast:.5}):(R.hp=Math.max(1,R.hp-1),R.supp=1,R.lastIncoming=i.now(),i.addShock(R,.5),R.anim.flinch=1);for(let R of s)R.alive&&R.team===E.team&&(R.x-E.x)**2+(R.z-E.z)**2<500&&i.addShock(R,.2);i.blastFx(E.x,1.2,E.z,.95,!1),i.wrecks.push({x:E.x,z:E.z,t:0,e:[0,0],seed:n()*9}),i.sound("boom",E.x,E.z,1),i.blast(E.x,E.z,.9)}}function F(E,B,$){if(!($<1))for(let R of c){if(!R.alive)continue;let V=Math.hypot(R.x-E,R.z-B);V<3.4&&P(R,V<1.6?2:1,{x:E,z:B})}}function fe(E,B){let $=null,R=B;for(let V of c){if(!V.alive||V.team===E.team||!V.spotted)continue;let ne=Math.hypot(V.x-E.x,V.z-E.z);ne<R&&i.sees(E.x,E.z,V.x,V.z)&&(R=ne,$=V)}return $}function Q(E,B){for(let $ of c){if(!$.alive||$.team===E.team)continue;let R=Math.max(15,ri.sight*B);if((E.x-$.x)**2+(E.z-$.z)**2<R*R&&i.sees($.x,$.z,E.x,E.z))return!0}return!1}function Y(E){let B=i.squads;if(!B.length)return;let $=ne=>{let le=0,pe=0,be=0;for(let me of ne.members)me.alive&&(le+=me.x,pe+=me.z,be++);return be?[le/be,pe/be]:null},R=E.squad>=0?$(B[E.squad]):null;if(!R){let ne=1/0;if(B.forEach((le,pe)=>{let be=$(le);if(!be)return;let me=Math.hypot(be[0]-E.x,be[1]-E.z);me<ne&&(ne=me,E.squad=pe,R=be)}),!R)return}if(E.target){E.path=null;return}let V=Math.hypot(R[0]-E.x,R[1]-E.z);V<30||E.path&&E.dest&&Math.hypot(E.dest[0]-R[0],E.dest[1]-R[1])<30||(E.limit=V>120?.75:.4,p(E,R[0]+(E.x-R[0])/V*12,R[1]+(E.z-R[1])/V*12))}let ie=0;function ge(E,B){let $=i.now();if(ie-=E,ie<=0&&E>0){ie=.3;for(let R of c){if(!R.alive)continue;let V=R.speed>1||$-R.firedT<3?420:300,ne=!1;for(let le of s)if(!(!le.alive||le.team===R.team||le.riding)&&(le.x-R.x)**2+(le.z-R.z)**2<V*V&&i.sees(le.x,le.z,R.x,R.z)){ne=!0;break}if(!ne){for(let le of c)if(le.alive&&le.team!==R.team&&(le.x-R.x)**2+(le.z-R.z)**2<380*380&&i.sees(le.x,le.z,R.x,R.z)){ne=!0;break}}R.spotted=ne}}for(let R of c){if(R.g.visible=R.team==="player"||!o.fog||R.spotted,!R.alive||(R.marker.material.opacity=B,R.marker.visible=B>.01,R.team==="player"&&R.riders.length!==R.n&&(R.n=R.riders.length,R.tag.material.map=m(R.n)),R.tag.visible=R.team==="player"&&R.riders.length>0&&B<.98,R.tag.material.opacity=1-B,E<=0))continue;R.team==="enemy"&&(R.think-=E,R.think<=0&&(R.think=1.5,Y(R)));let V=0;if(R.path){let le=R.path[R.pi],pe=le[0]-R.x,be=le[1]-R.z,me=Math.hypot(pe,be),L=me>.3?nd(R.face,Math.atan2(pe,be)):0,X=Math.abs(L);R.face+=hn(L,-E*1.7,E*1.7);let G=ri.speed*R.limit*(R.hp<ri.hp?.6:1);if(G=X>.9?1.6:G*(1-.65*(X/.9)),R.pi===R.path.length-1&&!R.queue.length&&(G=Math.min(G,1.5+me*.9)),R.speed+=hn(G-R.speed,-E*9,E*4.5),V=R.speed*E,me<=V){if(R.x=le[0],R.z=le[1],++R.pi>=R.path.length){R.path=null;let re=R.queue.shift();re&&p(R,re[0],re[1])}}else R.x+=pe/me*V,R.z+=be/me*V}else R.speed=Math.max(0,R.speed-E*9);R.moving=R.speed>.5;for(let[le,pe]of R.wheels)le.rotation.x+=V/I0*pe;for(let le of R.riders)le.x=R.x,le.z=R.z;if(R.moving){let le=Math.sin(R.face),pe=Math.cos(R.face);for(let be of s){if(!be.alive||be.in||be.riding)continue;let me=be.x-R.x,L=be.z-R.z;if(Math.abs(me)>6||Math.abs(L)>6)continue;let X=me*le+L*pe,G=me*pe-L*le;if(X<-4.2||X>5||Math.abs(G)>2)continue;let re=(G>=0?1:-1)*Math.min(1,E*6)*(2-Math.abs(G)),I=be.x+pe*re,Se=be.z-le*re;t.isBlocked(I,Se)||(be.x=I,be.z=Se)}}if(R.boarding.length){let[le,pe]=v(R,4);for(let be=R.boarding.length-1;be>=0;be--){let me=R.boarding[be];if(!me.alive||me.board!==R||me.broken){me.board===R&&(me.board=null),R.boarding.splice(be,1);continue}let L=Math.hypot(me.x-le,me.z-pe);L<2.6||!me.path&&L<7?(R.boarding.splice(be,1),z(me,R)):me.path||(me.board=null,R.boarding.splice(be,1))}}let ne=R.face;if(o.combat){if(R.scan-=E,R.scan<=0){R.scan=.4;let pe=null,be=a.range;for(let me of s){if(!me.alive||me.team===R.team||!me.spotted||me.riding)continue;let L=Math.hypot(me.x-R.x,me.z-R.z);L<be&&i.sees(R.x,R.z,me.x,me.z)&&(be=L,pe=me)}R.target=pe}R.target&&(!R.target.alive||R.target.riding)&&(R.target=null),R.cool-=E;let le=R.target;if(le){ne=Math.atan2(le.x-R.x,le.z-R.z);let pe=Math.hypot(le.x-R.x,le.z-R.z),be=R.hold&&pe>40&&$-R.hitT>6;if(R.cool<=0&&!be&&Math.abs(nd(R.ta,ne))<.12)if(!i.sees(R.x,R.z,le.x,le.z))R.target=null,R.scan=0;else{R.burst<=0&&(R.burst=a.burst[0]+Math.floor(n()*(a.burst[1]-a.burst[0]+1))),R.burst--,R.cool=R.burst>0?a.rate:a.gap[0]+n()*(a.gap[1]-a.gap[0]),R.firedT=$;let me=R.x+Math.sin(R.face)*.3+Math.sin(ne)*1.75,L=R.z+Math.cos(R.face)*.3+Math.cos(ne)*1.75,X=2.8,G=le.posture??0,re=i.coverOf(le,R),I=a.acc*(R.moving?.5:1)*(le.moving?.7:1)*FS[G]*kS[re]*(1-.4*(pe/a.range)),Se=n()<I,J=a.supp*(re?.6:1)*(Se?1.5:1);for(let j of s)j===le||!j.alive||j.team!==le.team||j.riding||(j.x-le.x)**2+(j.z-le.z)**2<a.suppR*a.suppR&&i.suppress(j,J*.5,R,re);if(i.suppress(le,J,R,re),Se)i.tracer(me,X,L,le.x,1.2,le.z),i.puff(le.x,1.2,le.z,"#b9aa92",2.6,.35,!1),i.addShock(le,.2),le.hp-=a.dmg,le.hp<=0?i.kill(le,!1,R):le.anim.flinch=1;else{let j=1.5+pe*.03,K=le.x+(n()-.5)*j*2+Math.sin(ne)*(3+n()*12),oe=le.z+(n()-.5)*j*2+Math.cos(ne)*(3+n()*12),ce=t.rayHit(R.x,R.z,K,oe,1,0);if(ce<1){let C=R.x+(K-R.x)*ce,S=R.z+(oe-R.z)*ce;i.tracer(me,X,L,C,1,S),i.puff(C,1,S,"#c9c2b4",2.4,.4,!1),i.wallMark(C,S,Math.sin(ne),Math.cos(ne))}else i.tracer(me,X,L,K,.1,oe),t.isBlocked(K,oe)||i.puff(K,.4,oe,"#a89b84",3,.55,!1)}i.puff(me,X,L,"#ffd98a",3.6,.07,!0),i.sound("hmg",R.x,R.z,1)}}else R.burst=0}else R.target=null;if(R.ta+=hn(nd(R.ta,ne),-E*2.6,E*2.6),R.turret.rotation.y=R.ta-R.face,R.body.rotation.y=R.face,R.g.position.set(R.x,0,R.z),R.hp<ri.hp&&i.nearCam(R.x,R.z))for(R.smoke+=E*3;R.smoke>=1;)R.smoke--,i.fire.emit(Nn,R.x+(n()-.5),2.4,R.z+(n()-.5),{w:1.6+n()*1.4,grow:2.4,life:3+n()*2,vy:2+n()*1.5,col:[.03,.03,.03],k:.7})}}let Ae=E=>Math.round(E*10)/10;function ye(){let E=new Map(s.map((B,$)=>[B,$]));return c.map(B=>{let $={x:Ae(B.x),z:Ae(B.z),f:Math.round(B.face*100)/100,hp:B.hp};return B.riders.length&&($.r=B.riders.map(R=>E.get(R))),B.path&&B.dest&&($.d=B.dest.map(Ae)),B.hold&&($.h=1),B.group&&($.g=B.group),$})}function Le(E){!E||E.length!==c.length||E.forEach((B,$)=>{let R=c[$];if(R.x=B.x,R.z=B.z,R.face=R.ta=B.f,R.hp=B.hp,R.hold=!!B.h,R.group=B.g||0,R.body.rotation.y=R.face,R.g.position.set(R.x,0,R.z),R.group&&(R.marker.material.map=i.markerFor(R)),R.hp<=0)return w(R,!0);for(let V of B.r||[])s[V]&&s[V].alive&&z(s[V],R);B.d&&p(R,B.d[0],B.d[1])})}return{list:c,make:_,order:A,board:H,unload:W,leave:O,hit:P,shelled:F,targetFor:fe,observes:Q,setSelected:x,update:ge,save:ye,load:Le}}function WS(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=ni(31);for(let r=0;r<4;r++){t.save(),t.translate(r%2*128+128/2,(r/2|0)*128+128/2),t.beginPath();let o=11,a=128*(.2+n()*.08);for(let c=0;c<=o;c++){let h=c/o*6.283,u=a*(.7+n()*.6);c?t.lineTo(Math.cos(h)*u,Math.sin(h)*u):t.moveTo(Math.cos(h)*u,Math.sin(h)*u)}t.closePath(),t.fillStyle="rgba(205,190,170,0.82)",t.fill(),t.lineWidth=2,t.strokeStyle="rgba(60,50,42,0.35)",t.stroke(),t.strokeStyle="rgba(30,25,22,0.55)",t.lineWidth=1.3;for(let c=0;c<4;c++){let h=n()*6.283,u=Math.cos(h)*a*.4,f=Math.sin(h)*a*.4;t.beginPath(),t.moveTo(u,f);for(let d=0;d<3;d++)h+=(n()-.5)*.9,u+=Math.cos(h)*128*.09,f+=Math.sin(h)*128*.09,t.lineTo(u,f);t.stroke()}let l=t.createRadialGradient(0,0,0,0,0,128*.13);l.addColorStop(0,"rgba(8,7,6,1)"),l.addColorStop(.6,"rgba(22,18,15,0.96)"),l.addColorStop(1,"rgba(60,48,40,0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,128*.13,0,7),t.fill(),t.restore()}let s=new qt(e);return s.colorSpace=vt,s.anisotropy=4,s}function XS(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=ni(57),s=128/2;t.translate(s,s);let r=[],o=22;for(let c=0;c<o;c++){let h=c/o*6.283,f=Math.min(s/Math.abs(Math.cos(h)||1e-6),s/Math.abs(Math.sin(h)||1e-6))*(c%2?.62+n()*.2:.86+n()*.12);r.push([Math.cos(h)*f,Math.sin(h)*f])}t.beginPath(),r.forEach(([c,h],u)=>u?t.lineTo(c,h):t.moveTo(c,h)),t.closePath();let a=t.createRadialGradient(0,0,0,0,0,s*1.2);a.addColorStop(0,"rgba(6,8,10,0.96)"),a.addColorStop(1,"rgba(22,28,34,0.9)"),t.fillStyle=a,t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(215,232,240,0.55)",t.stroke(),t.lineWidth=1,t.strokeStyle="rgba(215,232,240,0.4)";for(let[c,h]of r)n()<.45&&(t.beginPath(),t.moveTo(c,h),t.lineTo(c*1.3+(n()-.5)*10,h*1.3+(n()-.5)*10),t.stroke());let l=new qt(e);return l.colorSpace=vt,l.anisotropy=4,l}var Rc=new dt,id=new nn,qS=new nn,U0=new k,N0=new k,z0=new k(0,1,0),YS=new k(0,0,1),$S=new dt().makeScale(0,0,0);function D0(i,e,t,n){let s=new Xn(1,1);n&&(s.setAttribute("iTile",new Pi(new Float32Array(t),1)),e.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float iTile;`).replace("#include <uv_vertex>",`#include <uv_vertex>
  vMapUv = ( vMapUv + vec2( mod( iTile, 2.0 ), floor( iTile * 0.5 ) ) ) * 0.5;`)});let r=new ps(s,e,t);r.count=0,r.frustumCulled=!1,r.receiveShadow=!0,r.renderOrder=2,i.add(r);let o=new Array(t).fill(null),a=0;return{add(l,c,h,u,f,d,m,_){let x=a++%t;r.count=Math.min(a,t),id.setFromAxisAngle(z0,u).multiply(qS.setFromAxisAngle(YS,m)),Rc.compose(U0.set(l+Math.sin(u)*.035,c,h+Math.cos(u)*.035),id,N0.set(f,d,1)),r.setMatrixAt(x,Rc),n&&(s.attributes.iTile.array[x]=a*7%4,s.attributes.iTile.needsUpdate=!0),r.instanceMatrix.needsUpdate=!0,o[x]={d:[l,c,h,u,f,d].map(p=>Math.round(p*100)/100),owner:_}},clear(l){o.forEach((c,h)=>{c&&c.owner===l&&(o[h]=null,r.setMatrixAt(h,$S),r.instanceMatrix.needsUpdate=!0)})},save:l=>o.filter(Boolean).slice(-l).map(c=>c.d)}}function O0(i){let e=a=>new Et({map:a,transparent:!0,depthWrite:!1,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),t=D0(i,e(WS()),1400,!0),n=D0(i,e(XS()),700,!1),s=3e3,r=new ps(new Li(.028,.03,.13,5).rotateZ(Math.PI/2),new Et({color:"#c9a04a",roughness:.35,metalness:.85}),s);r.count=0,r.frustumCulled=!1,r.receiveShadow=!0,i.add(r);let o=0;return{hole(a,l,c,h,u,f,d){t.add(a,l,c,Math.atan2(h,u),f,f,(a*13.7+c*7.1)%6.283,d)},glass(a,l,c,h,u,f,d,m){n.add(a,l,c,Math.atan2(h,u),f,d,0,m)},casing(a,l,c){let h=o++%s;r.count=Math.min(o,s),Rc.compose(U0.set(a,.045,l),id.setFromAxisAngle(z0,c),N0.set(1,1,1)),r.setMatrixAt(h,Rc),r.instanceMatrix.needsUpdate=!0},clear(a){t.clear(a),n.clear(a)},save:()=>({h:t.save(250),g:n.save(700)}),load(a,l){for(let c of a.h||[])t.add(c[0],c[1],c[2],c[3],c[4],c[5],(c[0]*13.7+c[2]*7.1)%6.283,l(c[0],c[1],c[2],c[3]));for(let c of a.g||[])n.add(c[0],c[1],c[2],c[3],c[4],c[5],0,l(c[0],c[1],c[2],c[3]))}}}var Cc=1.5,bs={rifle:{name:"riffel",range:130,sight:300,acc:.15,dmg:1,burst:[1,3],rate:.11,gap:[.6,1.6],supp:.07,suppR:4,moveFire:!0,setup:0,speed:4.4,stealth:1,loud:1},mg:{name:"maskingev\xE6r",range:190,sight:300,acc:.06,dmg:1,burst:[6,12],rate:.085,gap:[.7,1.4],supp:.1,suppR:7,moveFire:!1,setup:1.4,speed:3.5,stealth:1,loud:1.3},sniper:{name:"finskytte",range:330,sight:450,acc:.55,dmg:3,burst:[1,1],rate:1,gap:[2.8,4.2],supp:.35,suppR:3,moveFire:!1,setup:1.8,speed:4.1,stealth:.7,loud:.75},apc:{name:"PMV",range:240,sight:320,acc:.11,dmg:2,burst:[4,8],rate:.11,gap:[.9,1.8],supp:.16,suppR:8,moveFire:!0,setup:0,speed:13,stealth:1.4,loud:1.5},mortar:{name:"morter",range:0,sight:280,acc:0,dmg:0,burst:[1,1],rate:1,gap:[9,9],supp:0,suppR:0,moveFire:!1,setup:2.5,speed:3.4,stealth:1,loud:1.4}},Ht={min:70,max:650,blast:10,reload:5,setup:2.5,salvo:3,ammo:18,fire:.5,burn:75},vi={range:32,min:7,blast:6.5,cool:7},No={range:32,r:10,life:55,grow:4,fade:8},wr={range:170,min:12,setup:1.2,reload:7,rockets:2,speed:95},F0={rifle:[2,1],mg:[0,0],sniper:[0,1],mortar:[1,1],apc:[0,0]},KS={R:Ht.blast,crater:[2,1.4],fire:Ht.fire,power:1,scar:9},k0={R:vi.blast,crater:[.75,.3],fire:.05,power:.55,scar:3.4},B0=.65,ZS=[1,.6,.4],JS=[.8,.45,.22],jS=18,Do=1.05,sd=1.9,QS=[1,.45,.15],ew=160,H0=450,tw=45,nw=.15,iw=.2,sw=.3,V0=14,G0=1.2,Ic=3,X0=["st\xE5r","kn\xE6ler","ligger"],rw=[1,.6,.4],ow=3,aw=[1,1.2,1.35],lw=1.3,cw=[[1.43,1.25],[1,1.25],[.3,1.9]],W0=[1.2,.8,.25],Uo={player:{accent:Lo.player.Accent},enemy:{accent:Lo.enemy.Accent}};function hw(i,e,t="rifle",n=0){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");if(e&&(r.fillStyle="rgba(255,255,255,0.35)",r.beginPath(),r.arc(32,32,31,0,7),r.fill()),r.fillStyle=e?"#ffffff":"rgba(10,14,18,0.85)",r.beginPath(),r.arc(32,32,24,0,7),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(32,32,19,0,7),r.fill(),r.strokeStyle="rgba(255,255,255,0.95)",r.lineWidth=5,r.lineCap="round",r.lineJoin="round",r.beginPath(),t==="mg")for(let a of[-8,0,8])r.moveTo(32+a,24),r.lineTo(32+a,40);else t==="mortar"?(r.moveTo(20,42),r.quadraticCurveTo(32,8,44,42),r.moveTo(44,42),r.lineTo(44,34),r.moveTo(44,42),r.lineTo(37,39)):t==="apc"?(r.lineWidth=4,r.roundRect(17,23,30,15,4),r.moveTo(24,43),r.lineTo(24.1,43),r.moveTo(32,43),r.lineTo(32.1,43),r.moveTo(40,43),r.lineTo(40.1,43)):t==="sniper"?(r.lineWidth=4,r.arc(32,32,9,0,7),r.moveTo(32,18),r.lineTo(32,46),r.moveTo(18,32),r.lineTo(46,32)):(r.moveTo(22,37),r.lineTo(32,26),r.lineTo(42,37));r.stroke(),n&&(r.fillStyle="#10151a",r.beginPath(),r.arc(50,14,13,0,7),r.fill(),r.fillStyle="#ffffff",r.font="bold 19px Segoe UI, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(n),50,15));let o=new qt(s);return o.colorSpace=vt,o}function uw(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="rgba(10,14,18,0.9)",e.lineWidth=9,e.lineJoin="round",e.beginPath(),e.moveTo(32,8),e.lineTo(56,32),e.lineTo(32,56),e.lineTo(8,32),e.closePath(),e.stroke(),e.strokeStyle="#ff8a6b",e.lineWidth=4,e.setLineDash([7,5]),e.stroke(),e.fillStyle="#ff8a6b",e.font="bold 26px Segoe UI, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",32,34);let t=new qt(i);return t.colorSpace=vt,t}function fw(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="#ffb347",e.lineCap="round";for(let[n,s]of[[10,5],[19,4],[28,3]])e.lineWidth=s,e.beginPath(),e.arc(32,32,n,0,7),e.stroke();let t=new qt(i);return t.colorSpace=vt,t}function dw(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new qt(i)}function q0(i,e,t,n,s,r,o={player:100,enemy:100}){let a=[],l={onBlast:null,onSound:null},c=(y,M,T,N=1)=>{l.onSound&&l.onSound(y,M,T,N)},h=null,u=new Un(.62,.8,28).rotateX(-Math.PI/2),f={mg:{color:"#d4ff3a",geo:vs([0,1,2].map(y=>new Un(.5,.95,10,1,y*2.094+.35,1.35))).rotateX(-Math.PI/2)},mortar:{color:"#ff9d3c",geo:new Un(.3,.52,24).rotateX(-Math.PI/2)},at:{color:"#5fe3ff",geo:new Un(.4,.98,3,1,Math.PI/6).rotateX(-Math.PI/2)},sniper:{color:"#e07bff",geo:vs([0,1,2,3].map(y=>new Xn(.34,.8).translate(0,.8,0).rotateZ(y*Math.PI/2))).rotateX(-Math.PI/2)}};for(let y in f)f[y].mat=new Ot({color:f[y].color,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1});let d={};for(let[y,M]of Object.entries(Uo))d[y]={accentHex:M.accent,tex:new Map};function m(y){let M=d[y.team],T=y.role+(y.selected?"s":"n")+y.group,N=M.tex.get(T);return N||(N=hw(M.accentHex,y.selected,y.role,y.group),M.tex.set(T,N)),N}let _=new va(1,20,-Math.PI/2-Do,Do*2).rotateX(-Math.PI/2),x=new Ot({color:"#ffffff",transparent:!0,opacity:.06,depthWrite:!1,toneMapped:!1}),p=new Un(.98,1.14,28).rotateX(-Math.PI/2),A=vs([new Li(.1,.1,1.5,8).rotateX(.5).translate(0,.66,1.25),new an(.55,.06,.55).translate(0,.03,.9),new Li(.03,.03,1,5).rotateZ(.45).rotateX(-.25).translate(.22,.45,1.7),new Li(.03,.03,1,5).rotateZ(-.45).rotateX(-.25).translate(-.22,.45,1.7)]),v=new Et({color:"#2f3530",roughness:.7,metalness:.3}),b=null,H=new Et({vertexColors:!0,roughness:.6,metalness:.2});function z(y,M,T,N,U="rifle",ue=0){let q=d[y],g=new zt,de=new zt;de.scale.setScalar(Cc),de.rotation.order="YXZ",g.add(de);let De=new at(u,new Ot({color:q.accentHex,transparent:!0,opacity:.7,depthWrite:!1}));De.position.y=.12,De.renderOrder=2,g.add(De);let Ge=f[ue?"at":U];if(Ge){let Re=new at(Ge.geo,Ge.mat);Re.position.y=.02,Re.renderOrder=3,De.add(Re)}let Ue=new pi(new Qn({map:null,sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:0}));Ue.scale.setScalar(.017),Ue.position.y=3.2,Ue.renderOrder=20,g.add(Ue);let Qe=new at(p,new Ot({color:"#ffd23d",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Qe.position.y=.14,Qe.renderOrder=3,Qe.visible=!1,g.add(Qe);let ht=new at(_,x);ht.scale.setScalar(32),ht.position.y=.1,ht.renderOrder=1,ht.visible=!1,g.add(ht);let Je=null;U==="mortar"&&(Je=new at(A,v),Je.castShadow=!0,Je.visible=!1,g.add(Je)),g.position.set(M,0,T),i.add(g);let Ve={shock:0,broken:!1,dirA:0,tA:-99,dirB:0,tB:-99,threatDir:0,threatT:-99,baseFace:N,sweep:n()*6,group:0,queue:[],dest:null,ghost:null,ghostT:-99,heardT:-99,cone:ht,mcool:0,ammo:U==="mortar"?Ht.ammo:0,mission:null,tube:null,frags:F0[U][0],smokes:F0[U][1],grenT:-99,grenIn:-99,at:ue,hasAT:ue>0,atCool:0,vtarget:null,riding:null,board:null,launcher:null,role:U,w:bs[U],supp:0,lastIncoming:-99,alertT:-99,firedT:-99,hold:!1,burst:0,still:9,spotted:!1,posture:0,suppRing:Qe,team:y,g,body:de,rig:null,ring:De,marker:Ue,x:M,z:T,face:N,faceTo:N,path:null,pi:0,speed:bs[U].speed,hp:ow,surpriseT:-99,alive:!0,fall:0,selected:!1,cool:n()*1.5,scan:n()*.3,target:null,moving:!1,stance:0,anim:{phase:n()*6,move:0,aim:0,kick:0,kneel:0,prone:0,flinch:0,throw:0}};return de.rotation.y=N,Ve.tube=Je,Ue.material.map=m(Ve),a.push(Ve),Ve}function O(y){b=y;for(let M of a)M.rig=b(M.team,M.role),M.body.add(M.rig.root),M.hasAT&&(M.launcher=new at(r.props.at_launcher,H),M.launcher.castShadow=!0,M.launcher.position.set(.06,.2,-.2),M.launcher.rotation.set(Math.PI/2,0,.55),M.launcher.visible=M.at>0,M.rig.n.torso.add(M.launcher)),M.alive||M.rig.root.traverse(T=>{T.isMesh&&(T.material=wd(T.material))}),Ac(M.rig,M.anim)}let W=new Set(["residential","tertiary","unclassified"]),P=[];for(let y of t.roads)if(W.has(y.k)&&!y.tn&&!y.br)for(let M=0;M<y.p.length;M+=2){let T=y.p[M],N=y.p[M+1];s.activeAt(T,N)&&!e.isBlocked(T,N)&&P.push([T,N])}let w=1/0,F=-1/0;for(let y of t.boundary)for(let M=1;M<y.length;M+=2)y[M]<w&&(w=y[M]),y[M]>F&&(F=y[M]);let fe=y=>{let M=w+(F-w)*y,T=P.filter(U=>Math.abs(U[1]-M)<250&&s.inKommune(U[0],U[1]));if(!T.length)return P[0];let N=T.reduce((U,ue)=>U+ue[0],0)/T.length;return T.reduce((U,ue)=>Math.hypot(ue[0]-N,ue[1]-M)<Math.hypot(U[0]-N,U[1]-M)?ue:U)},Q=o.side!=="syd",Y=fe(Q?.15:.85),ie=fe(Q?.85:.15),ge=o.mode!=="forsvar",Ae=Math.min(Math.ceil(o.enemy/4),125),ye=[];for(let y=P.length-1;y>0;y--){let M=n()*(y+1)|0;[P[y],P[M]]=[P[M],P[y]]}let Le=(Y[1]+ie[1])/2,E=Math.sign(ie[1]-Y[1]),B=(ge?P.filter(y=>Math.hypot(y[0]-ie[0],y[1]-ie[1])<700):P.filter(y=>(y[1]-Le)*E>0)).filter(y=>s.inKommune(y[0],y[1]));for(let y=ge?160:900;ye.length<Ae&&y>=20;y*=.75)for(let M of B){if(ye.length>=Ae)break;ye.some(T=>Math.hypot(T[0]-M[0],T[1]-M[1])<y)||ye.push(M)}ye.length||ye.push(ie);let $=[],R=(y,M,T,N,U,ue=()=>!1)=>{y==="enemy"&&$.push({members:[],marching:!1,goal:null,quietT:-99,side:($.length%9-4)*35});let q=Math.ceil(T.length/N);T.forEach((g,de)=>{let De=de%N,Ge=de/N|0,[Ue,Qe]=e.nearestFree(M[0]+(De-(N-1)/2)*2.6,M[1]+(Ge-(q-1)/2)*2.6),ht=z(y,Ue,Qe,U+(y==="enemy"?[-.8,.8,0,0][de%4]:0),g,ue(de)?wr.rockets:0);y==="enemy"&&$[$.length-1].members.push(ht)})},V=Array.from({length:o.player},(y,M)=>M%12===3?"mortar":M%6===4?"mg":M%6===5?"sniper":"rifle");R("player",Y,V,10,Math.atan2(ie[0]-Y[0],ie[1]-Y[1]),y=>y%12===0),ye.forEach((y,M)=>{let T=Math.floor(o.enemy/ye.length)+(M<o.enemy%ye.length?1:0),N=M%5===4?["rifle","rifle","mortar","mg"]:M%3===2?["rifle","rifle","sniper","mg"]:["rifle","rifle","rifle","mg"];R("enemy",y,Array.from({length:T},(U,ue)=>N[ue%4]),2,Math.atan2(Y[0]-y[0],Y[1]-y[1]),U=>U===0&&M%3===0)});let ne=dw(),le=[],pe=[],be=new an(.09,.09,1),me=new Ot({color:new je("#ffe7a0").multiplyScalar(3.2),toneMapped:!1});function L(y,M,T,N,U,ue){let q=le.find(g=>!g.mesh.visible);if(!q){if(le.length>60)return;q={mesh:new at(be,me)},i.add(q.mesh),le.push(q)}q.a=new k(y,M,T),q.b=new k(N,U,ue),q.len=q.a.distanceTo(q.b),q.d=0,q.mesh.visible=!0,q.mesh.scale.set(1,1,Math.min(7,q.len)),q.mesh.position.copy(q.a),q.mesh.lookAt(q.b)}function X(y,M,T,N,U,ue,q){let g=pe.find(de=>!de.s.visible&&de.additive===q);if(!g){if(pe.length>80)return;let de=new pi(new Qn({map:ne,transparent:!0,depthWrite:!1,blending:q?fs:$i,toneMapped:!q}));i.add(de),g={s:de,additive:q},pe.push(g)}g.s.material.color.set(N),q&&g.s.material.color.multiplyScalar(2.6),g.s.position.set(y,M,T),g.s.visible=!0,g.t=0,g.life=ue,g.size=U}let G=new at(new Un(.75,1,40).rotateX(-Math.PI/2),new Ot({color:"#8dffb0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));G.position.y=.15,G.renderOrder=3,i.add(G);let re=1,I={combat:!0,fog:!0,fires:0,breaks:0,rallies:0,heard:0,ghosts:0},Se=0,J=0,j=[];function K(y,M,T,N){if(!j.length)return!1;let U=T-y,ue=N-M,q=U*U+ue*ue;if(q<49)return!1;for(let g of j){if(g.r<1.5)continue;let de=hn(((g.x-y)*U+(g.z-M)*ue)/q,0,1),De=y+U*de-g.x,Ge=M+ue*de-g.z;if(De*De+Ge*Ge<g.r*g.r)return!0}return!1}let oe=(y,M,T,N)=>e.los(y,M,T,N)&&!K(y,M,T,N),ce={x:0,z:0,d:300},C=(y,M)=>{let T=Math.max(380,ce.d*1.7);return Math.abs(y-ce.x)<T&&Math.abs(M-ce.z)<T},S=(y,M)=>{let T=(M-y)%(Math.PI*2);return T>Math.PI&&(T-=Math.PI*2),T<-Math.PI&&(T+=Math.PI*2),T},Z=uw(),xe=fw();function te(y,M){if(!M){y.ghost&&(y.ghost.visible=!1);return}y.ghost||(y.ghost=new pi(new Qn({map:Z,sizeAttenuation:!1,depthTest:!1,transparent:!0})),y.ghost.scale.setScalar(.03),y.ghost.renderOrder=19,i.add(y.ghost)),y.ghost.position.set(y.x,2,y.z),y.ghost.visible=!0,y.ghostT=J,I.ghosts++}let se=[];function Ce(y,M){let T=se.find(N=>!N.s.visible);if(!T){if(se.length>24)return;T={s:new pi(new Qn({map:xe,sizeAttenuation:!1,depthTest:!1,transparent:!0}))},T.s.renderOrder=19,i.add(T.s),se.push(T)}T.s.position.set(y,2,M),T.s.visible=!0,T.t=0}function we(y){if(y.team!=="enemy"||y.spotted||!I.fog||J-y.heardT<2.5)return;let M=H0*y.w.loud;for(let N of a)N.alive&&N.team==="player"&&(M=Math.min(M,Math.hypot(N.x-y.x,N.z-y.z)));if(M>=H0*y.w.loud)return;y.heardT=J,I.heard++;let T=M*.12;Ce(y.x+(n()-.5)*2*T,y.z+(n()-.5)*2*T)}function Ne(y){let M=y.moving?y.posture===2?.5:1:JS[y.posture];return M*=y.w.stealth,y.in&&(M*=.6),J-y.firedT<3&&(M=Math.max(M,y.w.loud)),M}function Be(y,M){let T=r?r.coverToward(y.x,y.z,M.x,M.z):0;if(T<2){let N=M.x-y.x,U=M.z-y.z,ue=Math.hypot(N,U)||1,q=N/ue,g=U/ue;for(let de of[-.8,.8]){let De=y.x-g*de,Ge=y.z+q*de;if(e.rayHit(De,Ge,De+q*4,Ge+g*4,0,0)<1){T=2;break}}}return T}function Ee(y,M,T,N=0){J-y.alertT>6&&(y.surpriseT=J),y.supp=Math.min(1,y.supp+M),y.lastIncoming=J,y.alertT=J;let U=Math.atan2(T.x-y.x,T.z-y.z);J-y.tA>4||Math.abs(S(y.dirA,U))<G0?(y.dirA=U,y.tA=J):(y.dirB=U,y.tB=J);let ue=J-y.tA<4&&J-y.tB<4&&Math.abs(S(y.dirA,y.dirB))>G0,q=Math.abs(S(y.face,U)),g=q>sd?2:q>Do?1.4:1;y.threatDir=U,y.threatT=J,ze(y,M*nw*g*(ue?2:1)*(N?.6:1))}function ze(y,M){if(y.broken||!y.alive||(y.shock+=M,y.shock<1))return;y.broken=!0,I.breaks++,As(y),y.target=null,y.queue.length=0,y.path=null,y.burst=0;let T=y.threatDir+Math.PI+(n()-.5),N=55+n()*25,[U,ue]=e.nearestFree(y.x+Math.sin(T)*N,y.z+Math.cos(T)*N),q=e.findPath(y.x,y.z,U,ue);q&&(y.path=q,y.pi=0)}function $e(y){y.riding&&h.leave(y,y.riding.riders.indexOf(y)),y.board=null,As(y),y.mission=null}function Xe(y,M){if(y.isVehicle)return h.setSelected(y,M);y.selected!==M&&(y.selected=M,y.ring.material.color.set(M?"#ffffff":d[y.team].accentHex),y.ring.material.opacity=M?.95:.7,y.ring.scale.setScalar(M?1.25:1),y.marker.material.map=m(y),y.marker.scale.setScalar(M?.021:.017),y.cone.visible=M&&y.alive,y.in&&kn(y))}function Oe(y,M){for(let T of y)T.group=M,T.marker.material.map=m(T)}function ct(y,M,T){for(let N of y)N.alive&&!N.broken&&!N.isVehicle&&(N.faceTo=N.baseFace=Math.atan2(M-N.x,T-N.z),N.threatT=-99)}function st(y,M,T,N=!1,U=!1){y=y.filter(mt=>mt.alive&&!mt.broken);let ue=y.filter(mt=>mt.isVehicle),q=ue.length?h.order(ue,M,T,N):0;if(y=y.filter(mt=>!mt.isVehicle&&!(mt.riding&&ue.includes(mt.riding))),!y.length)return q&&!U&&(G.position.x=M,G.position.z=T,re=0),q;for(let mt of y)$e(mt);let g=mt=>N&&mt.dest&&(mt.path||mt.queue.length),de=mt=>g(mt)?mt.dest:[mt.x,mt.z],De=0,Ge=0;for(let mt of y){let rn=de(mt);De+=rn[0],Ge+=rn[1]}De/=y.length,Ge/=y.length;let Ue=M-De,Qe=T-Ge,ht=Math.hypot(Ue,Qe)||1;Ue/=ht,Qe/=ht;let Je=-Qe,Ve=Ue,Re=Math.ceil(Math.sqrt(y.length*1.5)),lt=[...y].sort((mt,rn)=>de(rn)[0]*Ue+de(rn)[1]*Qe-(de(mt)[0]*Ue+de(mt)[1]*Qe)),ft=0,Gt=new Map;for(let mt=0;mt*Re<lt.length;mt++){let rn=lt.slice(mt*Re,(mt+1)*Re).sort((Jt,hi)=>de(Jt)[0]*Je+de(Jt)[1]*Ve-(de(hi)[0]*Je+de(hi)[1]*Ve));rn.forEach((Jt,hi)=>{let Kn=(hi-(rn.length-1)/2)*2.7,Cs=mt*2.7,[Si,Is]=e.nearestFree(M+Je*Kn-Ue*Cs,T+Ve*Kn-Qe*Cs);if(g(Jt)){Jt.queue.push([Si,Is,Kn*.7]),Jt.dest=[Si,Is],ft++;return}let ts=e.findPath(Jt.x,Jt.z,Si,Is,{cache:Gt,lane:Kn*.7});ts&&(Jt.path=ts,Jt.pi=0,Jt.queue.length=0,Jt.dest=[Si,Is],ft++)})}return U||(G.position.x=M,G.position.z=T,re=0),ft+q}let Ze=48,ee=new Map,Fe=(y,M)=>(y+512)*4096+M+512;for(let y of r.buildings){if(!y.o.windows)continue;let M=Rn(y.p);for(let T=Math.floor(M.z0/Ze);T<=Math.floor(M.z1/Ze);T++)for(let N=Math.floor(M.x0/Ze);N<=Math.floor(M.x1/Ze);N++){let U=Fe(N,T),ue=ee.get(U);ue||ee.set(U,ue=[]),ue.push(y)}}let Me=y=>y.ruin?y.o.wallH*.6:y.o.wallH+(y.o.gabled?y.o.roofH:0);function Te(y,M,T){let N=ee.get(Fe(Math.floor(y/Ze),Math.floor(M/Ze)));if(N){for(let U of N)if(T<=Me(U)&&_n(U.p,y,M))return U}return null}function qe(y,M){if(M.y>-.001)return null;for(let T=60;T>=.5;T-=.5){let N=(T-y.y)/M.y;if(N<0)continue;let U=y.x+M.x*N,ue=y.z+M.z*N,q=Te(U,ue,T);if(q)return{b:q,x:U,z:ue}}return null}let He=y=>y.slots||(y.slots=Xm(y)),ot=y=>e.nearestFree(y.wx+y.nx*1.6,y.wz+y.nz*1.6),_t=new Xn(1,1),Ft=new Map;function Tt(y,M,T){let N=y+M+(T?1:0),U=Ft.get(N);if(U)return U;let ue=document.createElement("canvas");ue.width=64,ue.height=72;let q=ue.getContext("2d"),g=Lo[y];return q.fillStyle="#12171c",q.fillRect(0,0,64,72),q.fillStyle=g.Uniform,q.beginPath(),q.moveTo(8,72),q.quadraticCurveTo(10,48,32,46),q.quadraticCurveTo(54,48,56,72),q.fill(),q.fillStyle="#c9a17e",q.beginPath(),q.arc(32,34,10,0,7),q.fill(),q.fillStyle=g.Helmet,q.beginPath(),q.arc(32,31,13,Math.PI,0),q.fill(),q.fillRect(17,30,30,4),q.strokeStyle="#0c0f12",q.lineWidth=4,q.lineCap="round",q.beginPath(),q.moveTo(40,58),q.lineTo(60,44),q.stroke(),f[M]&&(q.fillStyle=f[M].color,q.fillRect(0,60,64,12)),q.strokeStyle=T?"#ffffff":g.Accent,q.lineWidth=T?9:7,q.strokeRect(0,0,64,72),U=new qt(ue),U.colorSpace=vt,Ft.set(N,U),U}function kn(y){let M=y.in;y.decal||(y.decal=new at(_t,new Ot({toneMapped:!1})),i.add(y.decal)),y.decal.material.map=Tt(y.team,y.role,y.selected),y.decal.position.set(M.wx+M.nx*.07,M.y,M.wz+M.nz*.07),y.decal.rotation.y=Math.atan2(M.nx,M.nz),y.decal.scale.set(M.w*1.12,M.h*1.12,1),y.decal.visible=!0}let bi=new Ot({color:Uo.player.accent,transparent:!0,opacity:.85,depthWrite:!1,side:tn,toneMapped:!1});function Ga(y,M,T){let N=document.createElement("canvas");N.width=256,N.height=64;let U=N.getContext("2d"),ue=92+(M?52:0)+(T?52:0),q=(256-ue)/2;U.fillStyle="rgba(16,21,26,0.94)",U.strokeStyle=Uo.player.accent,U.lineWidth=4,U.beginPath(),U.roundRect(q+2,6,ue-4,52,26),U.fill(),U.stroke();let g=q+30;if(U.fillStyle=Uo.player.accent,U.beginPath(),U.arc(g,27,9,Math.PI,0),U.fill(),U.fillRect(g-11,26,22,3),U.beginPath(),U.arc(g,33,6,0,Math.PI),U.fill(),U.beginPath(),U.moveTo(g-13,49),U.quadraticCurveTo(g-12,40,g,41),U.quadraticCurveTo(g+12,40,g+13,49),U.fill(),U.fillStyle="#ffffff",U.font="bold 28px Segoe UI, sans-serif",U.textAlign="left",U.textBaseline="middle",U.fillText(String(y),g+18,33),g=q+104,U.font="bold 20px Segoe UI, sans-serif",M&&(U.strokeStyle=f.mg.color,U.lineWidth=6,U.setLineDash([11,6]),U.beginPath(),U.arc(g,32,10,0,7),U.stroke(),U.setLineDash([]),U.fillText(String(M),g+17,33),g+=52),T){U.strokeStyle=f.sniper.color,U.lineWidth=5,U.beginPath();for(let[De,Ge]of[[1,0],[-1,0],[0,1],[0,-1]])U.moveTo(g+De*4,32+Ge*4),U.lineTo(g+De*13,32+Ge*13);U.stroke(),U.fillText(String(T),g+17,33)}let de=new qt(N);return de.colorSpace=vt,de}function Dr(y){let M=[],T=y.p,N=T.length,U=.7;for(let q=0;q<N;q+=2){let g=(q+2)%N,de=T[g]-T[q],De=T[g+1]-T[q+1],Ge=Math.hypot(de,De);if(Ge<.05)continue;let Ue=de/Ge*U,Qe=De/Ge*U,ht=De/Ge*U,Je=-de/Ge*U,Ve=[T[q]-Ue,T[q+1]-Qe],Re=[T[g]+Ue,T[g+1]+Qe];M.push(Ve[0],.14,Ve[1],Re[0],.14,Re[1],Re[0]+ht,.14,Re[1]+Je,Ve[0],.14,Ve[1],Re[0]+ht,.14,Re[1]+Je,Ve[0]+ht,.14,Ve[1]+Je)}let ue=new Ct;return ue.setAttribute("position",new yt(M,3)),ue}let Bi=[];function Ur(y){let M=a.filter(ue=>ue.alive&&ue.inB===y);if(!y.mark){if(!M.length)return;let ue=Dr(y),q=new at(ue,bi);q.renderOrder=2;let g=new pi(new Qn({sizeAttenuation:!1,depthTest:!1,transparent:!0}));g.scale.set(.13,.0325,1),g.position.set(y.box.cx,Me(y)+3,y.box.cz),g.renderOrder=21,i.add(q,g),y.mark={outline:q,badge:g,key:""},Bi.push(y)}if(y.mark.outline.visible=y.mark.badge.visible=M.length>0,!M.length)return;let T=M.filter(ue=>ue.role==="mg").length,N=M.filter(ue=>ue.role==="sniper").length,U=M.length+"/"+T+"/"+N;U!==y.mark.key&&(y.mark.key=U,y.mark.badge.material.map&&y.mark.badge.material.map.dispose(),y.mark.badge.material.map=Ga(M.length,T,N),y.mark.badge.material.needsUpdate=!0)}function Qs(y){let{b:M,slot:T}=y.enter;y.enter=null,y.in=T,y.inB=M,y.x=T.x,y.z=T.z,y.path=null,y.face=y.faceTo=y.baseFace=Math.atan2(T.nx,T.nz),y.body.visible=!1,y.ring.visible=!1,kn(y),Ur(M)}function As(y,M=!1){if(y.enter&&(y.enter.slot.taken=null,y.enter=null),!y.in)return;let T=y.in,N=y.inB;T.taken=null,y.in=null,y.inB=null,y.decal&&(y.decal.visible=!1),y.body.visible=!0,M||(y.ring.visible=!0,[y.x,y.z]=ot(T)),Ur(N)}function Nr(y,M,T,N){if(y=y.filter(g=>g.alive&&!g.broken&&g.team==="player"&&!g.isVehicle),M.fire||M.burnt)return{sent:0,left:y.length,slots:0,fire:!!M.fire,burnt:!!M.burnt};let U=y.filter(g=>g.inB!==M&&!(g.enter&&g.enter.b===M)),ue=He(M).filter(g=>!g.taken).sort((g,de)=>Math.hypot(g.wx-T,g.wz-N)-Math.hypot(de.wx-T,de.wz-N)),q=0;for(let g of U){let de=ue[q];if(!de)break;$e(g);let[De,Ge]=ot(de),Ue=e.findPath(g.x,g.z,De,Ge);if(!Ue&&Math.hypot(g.x-De,g.z-Ge)>4){ue.splice(q,1);continue}de.taken=g,g.enter={b:M,slot:de},g.queue.length=0,g.dest=[De,Ge],Ue?(g.path=Ue,g.pi=0):Qs(g),q++}return{sent:q,left:U.length-q,slots:He(M).length}}let er=[],ci=[],tr=[],zr=d0(i),Rs=O0(i),Wa=new Ot({color:"#0d0c0b",transparent:!0,opacity:.85,depthWrite:!1,side:tn}),Or=new Ot({color:"#ff9d3c",transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,toneMapped:!1}),D=new Ot({color:"#ff9d3c",transparent:!0,opacity:.16,depthWrite:!1,depthTest:!1,toneMapped:!1}),ae=new at(new Un(.93,1,48).rotateX(-Math.PI/2),Or),_e=new at(new va(.93,48).rotateX(-Math.PI/2),D),ve=new at(new Un(.992,1,96).rotateX(-Math.PI/2),new Ot({color:"#ff9d3c",transparent:!0,opacity:.45,depthWrite:!1,depthTest:!1,toneMapped:!1}));for(let y of[ae,_e,ve])y.position.y=.3,y.renderOrder=18,y.visible=!1,i.add(y);let he=y=>5+.03*y,ke=y=>y.filter(M=>M.alive&&!M.broken&&M.role==="mortar"&&!M.riding);function Ke(y,M,T,N="mortar"){if(N!=="mortar"&&M!==void 0&&M!==null){let De=N==="smoke",Ge=Md(y,M,T,N).length>0,Ue=De?No.r:vi.blast;ae.visible=_e.visible=!0,ve.visible=!1,ae.position.set(M,.3,T),_e.position.set(M,.3,T),ae.scale.setScalar(Ue),_e.scale.setScalar(Ue),Or.color.set(Ge?De?"#dfe7ea":"#ff9d3c":"#ff4d3d"),D.color.copy(Or.color);return}let U=M==null?[]:ke(y);if(ae.visible=_e.visible=ve.visible=U.length>0,!U.length)return;let ue=0,q=0,g=!1;for(let De of U){ue+=De.x,q+=De.z;let Ge=Math.hypot(De.x-M,De.z-T);Ge>=Ht.min&&Ge<=Ht.max&&!De.in&&De.ammo>0&&(g=!0)}ue/=U.length,q/=U.length;let de=he(Math.hypot(ue-M,q-T))+Ht.blast*.5;ae.position.set(M,.3,T),_e.position.set(M,.3,T),ae.scale.setScalar(de),_e.scale.setScalar(de),Or.color.set(g?"#ff9d3c":"#ff4d3d"),D.color.set(g?"#ff9d3c":"#ff4d3d"),ve.position.set(ue,.3,q),ve.scale.setScalar(Ht.max)}function et(y,M,T){let N={firing:0,far:0,near:0,empty:0,housed:0};for(let U of ke(y)){let ue=Math.hypot(U.x-M,U.z-T);U.in?N.housed++:U.ammo<=0?N.empty++:ue>Ht.max?N.far++:ue<Ht.min?N.near++:(U.mission={x:M,z:T,left:Ht.salvo},U.path=null,U.queue.length=0,N.firing++)}return N}function tt(y,M){let T=Math.hypot(M.x-y.x,M.z-y.z),N=he(T)*Math.sqrt(n()),U=n()*Math.PI*2;er.push({x:M.x+Math.sin(U)*N,z:M.z+Math.cos(U)*N,t:2.5+T/100,warned:!1}),y.ammo--,M.left--,y.mcool=Ht.reload*(y.team==="enemy"?2:1),y.firedT=J,we(y),c("thump",y.x,y.z);let ue=(M.x-y.x)/(T||1),q=(M.z-y.z)/(T||1);X(y.x+ue*1.6,2.2,y.z+q*1.6,"#ffd98a",4.5,.12,!0),X(y.x+ue*1.6,2.4,y.z+q*1.6,"#b9b3a6",3.5,.9,!1),L(y.x+ue*1.6,2.2,y.z+q*1.6,y.x+ue*7,16,y.z+q*7)}let ut=[],pt=[0,1].map(()=>{let y=new xr("#ffb264",0,70,2);return y.userData.t=1,i.add(y),y}),nt=new Un(.86,1,40).rotateX(-Math.PI/2);function bt(y,M,T,N,U){if(X(y,M+1,T,"#ffd27a",17*N,.3,!0),!C(y,T))return;let ue=pt.reduce((de,De)=>De.userData.t>de.userData.t?De:de);ue.position.set(y,M+3,T),ue.userData.t=0,ue.userData.p=N;let q=ut.find(de=>!de.m.visible);!q&&ut.length<8&&(q={m:new at(nt,new Ot({color:"#fff4dc",transparent:!0,opacity:0,depthWrite:!1}))},q.m.renderOrder=3,i.add(q.m),ut.push(q)),q&&!U&&(q.m.visible=!0,q.m.position.set(y,.2,T),q.t=0,q.r=13*N);for(let de=0;de<7*N;de++)It.emit(Mr,y+(n()-.5)*3*N,M+n()*.8,T+(n()-.5)*3*N,{w:(4+n()*3.5)*N,h:(5+n()*5)*N,life:.3+n()*.3,vy:3+n()*4});let g=U?Pt:$n;for(let de=0;de<12*N;de++){let De=n()*6.283,Ge=(2+n()*7)*N;It.emit(Nn,y+Math.cos(De)*1.2,M+.4+n(),T+Math.sin(De)*1.2,{w:(2.4+n()*2.6)*N,grow:2.6,life:2+n()*2.2,vx:Math.cos(De)*Ge,vy:(4+n()*9)*N,vz:Math.sin(De)*Ge,col:g,k:.85})}for(let de=0;de<5*N;de++)It.emit(Nn,y+(n()-.5)*2,M+1+n()*2,T+(n()-.5)*2,{w:(3.5+n()*3)*N,grow:2.4,life:4+n()*3,vy:2.5+n()*3,col:es,k:.8});for(let de=0;de<18*N;de++){let De=n()*6.283,Ge=4+n()*13;It.emit(Ys,y,M+.5,T,{w:.2+n()*.25,life:.5+n()*.9,vx:Math.cos(De)*Ge,vy:5+n()*12,vz:Math.sin(De)*Ge,col:Hi})}}function Dt(y,M){y.broken||(y.broken=new Set),!y.broken.has(M.key)&&(y.broken.add(M.key),Rs.glass(M.x,M.y,M.z,M.nx,M.nz,M.w,M.h,y))}function Vt(y,M,T){let N=new Set;for(let U=Math.floor((M-T)/Ze);U<=Math.floor((M+T)/Ze);U++)for(let ue=Math.floor((y-T)/Ze);ue<=Math.floor((y+T)/Ze);ue++)for(let q of ee.get(Fe(ue,U))||[])if(!(N.has(q)||q.ruin)){N.add(q);for(let g of Ym(q,y,M,T))Dt(q,g)}}function Qt(y,M,T,N){let U=Te(y+T*.4,M+N*.4,0);if(!U||U.ruin)return;let ue=mf(U,y,M);if(!ue||Math.hypot(ue.x-y,ue.z-M)>1.2)return;let q=.35+n()*Math.min(U.o.wallH-.5,3),g=gf(U,ue,q);g?Dt(U,g):Rs.hole(ue.x,q,ue.z,ue.nx,ue.nz,.3+n()*.32,U)}function wt(y,M,T=KS){let N=Te(y,M,0),U=T.R,ue=U*2.5,q=N?T.inside?1.2:Me(N):.6;bt(y,q,M,T.power,!!N&&!T.inside),!N&&!e.isBlocked(y,M)&&zr(y,M,T.crater[0]+n()*T.crater[1],n),c(T.power>=1?"boom":"frag",y,M),h.shelled(y,M,T.power);for(let g of a){if(!g.alive||g.riding)continue;let de=Math.hypot(g.x-y,g.z-M);if(de>ue)continue;let De=g.in?g.inB===N?1:.2:N?.3:1;if(de<U){let Ue=(1-de/U)*De*(g.posture===2?.55:1);if(n()<Ue*1.3){if(g.hp-=Ue>.55?3:Ue>.25?2:1,g.hp<=0){Xa(g,!1,{x:y,z:M,blast:T.power});continue}g.anim.flinch=1}}let Ge=De*(1-de/ue);Ee(g,.7*Ge,{x:y,z:M}),ze(g,.35*Ge)}if(N&&n()<T.fire&&it(N),Vt(y,M,U*(T.inside?1:1.7)),!T.inside)for(let g of r.scar(y,M,N?T.scar*.55:T.scar))Pn.push({x:g.x,z:g.z,t:0,e:[0,0],seed:n()*9});l.onBlast&&l.onBlast(y,M,T.power)}function it(y,M=0){if(y.fire||y.burnt)return;let T=new pi(new Qn({map:ne,color:"#ff6a1a",transparent:!0,depthWrite:!1,blending:fs,toneMapped:!1}));T.position.set(y.box.cx,Me(y)*.7,y.box.cz),i.add(T),y.fire={t:M,glow:T,size:Math.max(8,Math.min(40,Math.max(y.box.hu,y.box.hv)*2.2)),bb:Rn(y.p),emit:[0,0,0,0]},ci.push(y),I.fires++;for(let N of a){if(!N.alive||(N.enter&&N.enter.b===y&&As(N),N.inB!==y))continue;let U=N.in;As(N);let[ue,q]=e.nearestFree(N.x+U.nx*28+(n()-.5)*12,N.z+U.nz*28+(n()-.5)*12),g=e.findPath(N.x,N.z,ue,q);g&&(N.path=g,N.pi=0,N.queue.length=0,N.dest=[ue,q]),N.mission=null,ze(N,.3)}}let It=f0(i),Rt=[0,1].map(()=>{let y=new xr("#ff7a2a",0,90,2);return i.add(y),y}),Mn=.55;function Bn(y,M){for(let T=0;T<5;T++){let N=M.x0+n()*(M.x1-M.x0),U=M.z0+n()*(M.z1-M.z0);if(_n(y.p,N,U))return[N,U]}return[y.box.cx,y.box.cz]}function In(y,M,T){let{o:N,box:U}=y;if(!N.gabled)return N.wallH+(N.parapet||0);let ue=(M-U.cx)*U.vx+(T-U.cz)*U.vz;return N.wallH+N.roofH*Math.max(0,1-Math.abs(ue)/Math.max(U.hv,.01))}let es=[.022,.02,.019],Pt=[.075,.07,.066],$n=[.16,.135,.11],Hi=[1,.42,.08];function Hn(y){y.ruin=!0,Rs.clear(y),Ro(y,1),r.rebuildBuilding(y);let M=y.fire,T=y.o.wallH;for(let N=0;N<50;N++){let[U,ue]=Bn(y,M.bb);It.emit(Ys,U,T*(.4+n()*.6),ue,{w:.3+n()*.3,life:1.5+n()*2,vx:(n()-.5)*9,vy:6+n()*12,vz:(n()-.5)*9,col:Hi})}for(let N=0;N<16;N++){let[U,ue]=Bn(y,M.bb),q=U-y.box.cx,g=ue-y.box.cz,de=Math.hypot(q,g)||1;It.emit(Nn,U,1+n()*2,ue,{w:5+n()*4,grow:2.2,life:4+n()*3,vx:q/de*5,vy:1.5+n()*2,vz:g/de*5,col:$n,k:.8})}for(let N=0;N<18;N++){let[U,ue]=Bn(y,M.bb);It.emit(Mr,U,.3,ue,{w:3+n()*3,h:9+n()*6,life:.8+n()*.6,vy:3+n()*3})}}function Vi(y,M){let T=y.fire,N=y.o,U=Math.min(1,T.t/6)*Math.min(1,(Ht.burn-T.t)/10),ue=!!y.ruin,q=Math.sqrt(Math.max(1,y.area)/90),g=T.emit,de=ue?N.wallH*.5:Me(y);for(g[0]+=M*(8+9*q)*U*(ue?.8:1);g[0]>=1;){g[0]--;let[Ue,Qe]=Bn(y,T.bb),ht=ue?n()*N.wallH*.35:In(y,Ue,Qe)-.6-n()*.8,Je=(3.2+n()*3)*Math.min(1.6,.75+q*.35)*(.55+.45*U)*(ue?.7:1);It.emit(Mr,Ue,ht,Qe,{w:Je,h:Je*(1.5+n()*.9),life:.8+n()*.7,vy:1.2+n()*2})}let De=He(y);if(!ue&&De.length&&T.t>3)for(g[1]+=M*De.length*.9*U;g[1]>=1;){g[1]--;let Ue=De[n()*De.length|0];It.emit(Mr,Ue.wx+Ue.nx*.2,Ue.y-Ue.h*.45,Ue.wz+Ue.nz*.2,{w:Ue.w*(.8+n()*.5),h:2.6+n()*1.6,life:.6+n()*.5,vx:Ue.nx*1.2,vy:1.6+n(),vz:Ue.nz*1.2,drag:1.5})}let Ge=Math.max(0,(T.t-Ht.burn*.75)/(Ht.burn*.25));for(g[2]+=M*(2.2+2.6*q)*Math.max(.3,U);g[2]>=1;){g[2]--;let[Ue,Qe]=Bn(y,T.bb),ht=(5+n()*4)*Math.min(1.8,.8+q*.3),Je=es.map((Ve,Re)=>Ve+(Pt[Re]-Ve)*Ge);It.emit(Nn,Ue,de+1+n()*2,Qe,{w:ht,grow:3.2,life:8+n()*4,vy:4+n()*3,col:Je,k:.9-.3*Ge})}for(g[3]+=M*(3+3*q)*U;g[3]>=1;){g[3]--;let[Ue,Qe]=Bn(y,T.bb);It.emit(Ys,Ue,de,Qe,{w:.22+n()*.2,life:1.5+n()*2,vx:(n()-.5)*2,vy:4+n()*6,vz:(n()-.5)*2,col:Hi})}}let Pn=[],nr=[],Lg=new Et({vertexColors:!0,roughness:.6,metalness:.2}),Dg=new Ot({color:"#e8eef0",transparent:!0,opacity:.2,depthWrite:!1}),Ug=new Un(.965,1,56).rotateX(-Math.PI/2),vd=[.4,.41,.41],Ng=(y,M,T,N)=>a.some(U=>U.alive&&U.team===y&&(U.x-M)**2+(U.z-T)**2<N*N);function Md(y,M,T,N){let U=N==="smoke",ue=U?No.range:vi.range,q=U?3:vi.min;return y.filter(g=>g.alive&&!g.broken&&!g.riding&&(U?g.smokes:g.frags)>0&&J-g.grenT>1.5).map(g=>[Math.hypot(g.x-M,g.z-T),g]).filter(([g])=>g>=q&&g<=ue).sort((g,de)=>g[0]-de[0]).map(([,g])=>g)}function Bc(y,M,T,N){let U=Math.hypot(M-y.x,T-y.z)||1,ue=.5+U*.045;M+=(n()-.5)*2*ue,T+=(n()-.5)*2*ue;let q=(M-y.x)/U,g=(T-y.z)/U,de=!1,De=e.rayHit(y.x,y.z,M,T,y.in?1.3:.4,0);if(De<1){let Qe=y.x+(M-y.x)*De,ht=y.z+(T-y.z)*De,Je=Te(Qe+q*.5,ht+g*.5,0);Je&&!Je.ruin&&!Je.fire&&Te(M,T,0)===Je&&De*U<24?(de=!0,M=Qe+q*Math.min(2.2,U*(1-De)),T=ht+g*Math.min(2.2,U*(1-De)),Qt(Qe,ht,q,g)):(M=Qe-q*1.3,T=ht-g*1.3)}let Ge=Math.hypot(M-y.x,T-y.z),Ue=nr.find(Qe=>!Qe.live&&Qe.kind===N);return Ue||(Ue={mesh:new at(r.props[N==="smoke"?"smoke_can":"grenade"],Lg),kind:N},Ue.mesh.scale.setScalar(3.2),Ue.mesh.castShadow=!0,i.add(Ue.mesh),nr.push(Ue)),Ue.mesh.visible=!1,Object.assign(Ue,{ax:y.x+q*.6,az:y.z+g*.6,bx:M,bz:T,t:-.28,T:.55+Ge/30,h:1.6+Ge*.17,fuse:N==="smoke"?.25:.45+n()*.4,inside:de,team:y.team,live:!0}),N==="smoke"?y.smokes--:y.frags--,y.grenT=J,y.anim.throw=1,y.cool=Math.max(y.cool,1.1),y.moving||(y.faceTo=Math.atan2(q,g)),!0}function zg(y,M,T,N){let U=y.filter(g=>g.alive&&!g.broken&&(N==="smoke"?g.smokes:g.frags)>0).length,ue=Md(y,M,T,N),q=0;for(let g of ue.slice(0,N==="smoke"?1:2))Bc(g,M,T,N)&&q++;return{thrown:q,have:U,near:ue.length}}function bd(y,M,T=0){let N=new at(Ug,Dg);N.position.set(y,.16,M),N.renderOrder=2,N.scale.setScalar(.01),i.add(N),j.push({x:y,z:M,t:T,r:0,e:0,ring:N})}function Og(y){for(let M of nr){if(!M.live||(M.t+=y,M.t<0))continue;let T=Math.min(1,M.t/M.T);M.mesh.visible=!0,M.mesh.position.set(M.ax+(M.bx-M.ax)*T,2.3*(1-T)+.16*T+4*M.h*T*(1-T),M.az+(M.bz-M.az)*T),T<1&&(M.mesh.rotation.x+=y*11,M.mesh.rotation.z+=y*7),M.t>=M.T+M.fuse&&(M.live=!1,M.mesh.visible=!1,M.kind==="smoke"?(bd(M.bx,M.bz),X(M.bx,.8,M.bz,"#e9eef0",3,.5,!1)):wt(M.bx,M.bz,{...k0,inside:M.inside}))}for(let M=j.length-1;M>=0;M--){let T=j[M],N=No;if(T.t+=y,T.t>=N.life){i.remove(T.ring),j.splice(M,1);continue}let U=Math.min(1,T.t/N.grow)*Math.min(1,(N.life-T.t)/N.fade);for(T.r=N.r*U,T.ring.scale.setScalar(Math.max(.01,T.r)),T.e+=y*(T.t<3?16:9)*Math.max(.25,U);T.e>=1;){T.e--;let ue=n()*6.283,q=Math.sqrt(n())*T.r*.78;It.emit(Nn,T.x+Math.cos(ue)*q,.8+n()*2.4,T.z+Math.sin(ue)*q,{w:5+n()*4.5,grow:.9,life:5.5+n()*3,vx:Math.cos(ue)*.5,vy:.5+n()*.7,vz:Math.sin(ue)*.5,col:vd,k:.86})}}for(let M=Pn.length-1;M>=0;M--){let T=Pn[M];if(T.t+=y,T.t>46){Pn.splice(M,1);continue}if(!C(T.x,T.z))continue;let N=Math.min(1,T.t/2)*Math.min(1,(46-T.t)/14);for(T.e[0]+=y*7*N,T.e[1]+=y*2.2*Math.max(.35,N);T.e[0]>=1;)T.e[0]--,It.emit(Mr,T.x+(n()-.5)*2.4,.7+n()*.6,T.z+(n()-.5)*2.4,{w:1.5+n()*1.6,h:2.6+n()*2.2,life:.6+n()*.5,vy:1.2+n()*1.5});for(;T.e[1]>=1;)T.e[1]--,It.emit(Nn,T.x+(n()-.5)*1.5,2+n(),T.z+(n()-.5)*1.5,{w:2.6+n()*2,grow:3,life:6+n()*3,vy:3+n()*2,col:es,k:.85})}for(let M of ut)if(M.m.visible){if(M.t+=y*2.6,M.t>=1){M.m.visible=!1;continue}M.m.scale.setScalar(1+M.r*Math.sqrt(M.t)),M.m.material.opacity=.5*(1-M.t)*(1-M.t)}for(let M of pt)M.userData.t=Math.min(1,M.userData.t+y*4.5),M.intensity=1500*(M.userData.p||1)*(1-M.userData.t)**2}function Fg(){let y=null,M=1/0,T=(N,U,ue)=>{let q=Math.hypot(N-ce.x,U-ce.z);ue>.05&&q<M&&(M=q,y={x:N,z:U,k:ue})};for(let N of ci)T(N.box.cx,N.box.cz,Math.min(1,N.fire.t/6)*Math.min(1,(Ht.burn-N.fire.t)/10));for(let N of Pn)T(N.x,N.z,.6*Math.min(1,N.t/2)*Math.min(1,(46-N.t)/14));return y}let Hc=[];function kg(y,M,T){let N=Math.hypot(M.x-y.x,M.z-y.z)||1,U=(M.x-y.x)/N,ue=(M.z-y.z)/N;y.at--,y.atCool=wr.reload,y.firedT=J,y.anim.kick=.12,M.inbound=(M.inbound||0)+1,y.launcher&&y.at<=0&&(y.launcher.visible=!1),we(y),c("whoosh",y.x,y.z);let q=.8*(M.speed>2?.6:1)*(1-.4*(N/wr.range))*(1-.7*y.supp)*(T?1.1:1),g=Hc.find(Ge=>!Ge.live);g||(g={mesh:new at(r.props.rocket,H)},g.mesh.scale.setScalar(1.6),i.add(g.mesh),Hc.push(g));let de=5+n()*9,De=(n()-.5)*7;Object.assign(g,{live:!0,ax:y.x+U,ay:2,az:y.z+ue,v:M,hit:n()<Math.min(.9,q),bx:M.x+U*de-ue*De,bz:M.z+ue*de+U*De,t:0,T:N/wr.speed,e:0}),g.mesh.visible=!0,X(y.x+U*1.2,2.1,y.z+ue*1.2,"#ffd98a",5,.12,!0);for(let Ge=0;Ge<6;Ge++)It.emit(Nn,y.x-U*(1.5+Ge*.7),1.6,y.z-ue*(1.5+Ge*.7),{w:1.6+Ge*.4,grow:2.5,life:1.2+n(),vx:-U*5,vy:.6,vz:-ue*5,col:Pt,k:.6})}let Bg=new k;function Hg(y){for(let M of Hc){if(!M.live)continue;M.t+=y;let T=Math.min(1,M.t/M.T),N=M.hit&&M.v.alive?M.v.x:M.bx,U=M.hit&&M.v.alive?M.v.z:M.bz,ue=M.hit?1.5:.3,q=M.ax+(N-M.ax)*T,g=M.ay+(ue-M.ay)*T+Math.sin(Math.PI*T)*.8,de=M.az+(U-M.az)*T;for(M.mesh.position.set(q,g,de),M.mesh.lookAt(Bg.set(N,ue,U)),M.e+=y*55;M.e>=1;)M.e--,It.emit(Nn,q+(n()-.5)*.3,g,de+(n()-.5)*.3,{w:.7+n()*.5,grow:2.2,life:.9+n()*.8,vy:.4,col:vd,k:.5});T<1||(M.live=!1,M.mesh.visible=!1,M.v.inbound=Math.max(0,(M.v.inbound||0)-1),M.hit&&M.v.alive?(bt(N,1.2,U,.45,!1),c("frag",N,U,1.2),l.onBlast&&l.onBlast(N,U,.5),h.hit(M.v,n()<.6?3:2,{x:M.ax,z:M.az})):wt(N,U,{...k0,R:4.5,scar:2.5}))}}function Vg(y,M,T,N){Og(y),Hg(y);for(let q=er.length-1;q>=0;q--){let g=er[q];g.t-=y,!g.wh&&g.t<1.25&&(g.wh=!0,c("whistle",g.x,g.z)),!g.warned&&g.t<.35&&(g.warned=!0,L(g.x+3,46,g.z-3,g.x,.5,g.z)),g.t<=0&&(er.splice(q,1),wt(g.x,g.z))}let U=Math.max(350,M*1.6);for(let q=ci.length-1;q>=0;q--){let g=ci[q],de=g.fire;de.t+=y;let De=Math.min(1,de.t/6)*Math.min(1,(Ht.burn-de.t)/10);de.glow.scale.setScalar(de.size*1.1*(.85+.12*Math.sin(J*9+q)+.08*Math.sin(J*23))*Math.max(.2,De)),de.glow.material.opacity=.32*De;let Ge=Math.min(1,de.t/(Ht.burn*Mn));!g.ruin&&Ge-(g.char||0)>.02&&Ro(g,Ge),!g.ruin&&de.t>=Ht.burn*Mn&&(Hn(g),de.glow.position.y=g.o.wallH*.4),Math.abs(g.box.cx-T)<U&&Math.abs(g.box.cz-N)<U&&Vi(g,y),de.t>=Ht.burn&&(i.remove(de.glow),de.glow.material.dispose(),g.fire=null,g.burnt=!0,ci.splice(q,1),tr.push(g),g.soot=new at(Dr(g),Wa),g.soot.renderOrder=2,i.add(g.soot))}let ue=ci.slice().sort((q,g)=>Math.hypot(q.box.cx-T,q.box.cz-N)-Math.hypot(g.box.cx-T,g.box.cz-N));Rt.forEach((q,g)=>{let de=ue[g];if(!de){q.intensity=0;return}let De=de.fire,Ge=Math.min(1,De.t/6)*Math.min(1,(Ht.burn-De.t)/10);q.position.set(de.box.cx,Me(de)+7,de.box.cz),q.intensity=(110+4*De.size)*Ge*(.8+.14*Math.sin(J*11+g*2)+.08*Math.sin(J*29))});for(let q of tr){if(Math.abs(q.box.cx-T)>U||Math.abs(q.box.cz-N)>U||n()>y*1.6)continue;let[g,de]=Bn(q,q.bb||(q.bb=Rn(q.p)));It.emit(Nn,g,1+n()*2,de,{w:3+n()*3,grow:2.5,life:7+n()*3,vy:1.8+n(),col:Pt,k:.45}),n()<.3&&It.emit(Ys,g,.5,de,{w:.2,life:1+n(),vy:1+n()*2,col:Hi})}It.update(y,J)}let Gg=0;function Wg(){if(!ge||!$.length)return;let y=$[Gg++%$.length],M=y.members.filter(Je=>Je.alive&&!Je.broken);if(!M.length)return;if(M.some(Je=>Je.target||Je.vtarget)){if(y.quietT=J,y.marching){for(let Je of M)Je.path=null,Je.queue.length=0;y.marching=!1}return}if(J-y.quietT<4)return;let T=0,N=0,U=0;for(let Je of a)Je.alive&&Je.team==="player"&&(T+=Je.x,N+=Je.z,U++);if(!U)return;T/=U,N/=U;let ue=0,q=0;for(let Je of M)ue+=Je.x,q+=Je.z;ue/=M.length,q/=M.length;let g=T-ue,de=N-q,De=Math.hypot(g,de)||1,Ge=Math.min(1,De/300),Ue=T-de/De*y.side*Ge,Qe=N+g/De*y.side*Ge,ht=M.some(Je=>Je.path);if(!(ht&&y.goal&&Math.hypot(y.goal[0]-Ue,y.goal[1]-Qe)<120)){if(!ht&&Math.hypot(Ue-ue,Qe-q)<30){y.marching=!1;return}st(M,Ue,Qe,!1,!0)&&(y.marching=!0,y.goal=[Ue,Qe])}}function Xg(y,M,T=0,N=0){ce.x=T,ce.z=N,ce.d=M,y>0&&(Wg(),Vg(y,M,T,N));let U=Math.max(200,M*1.3);if(J+=y,Se-=y,Se<=0){Se=.25;for(let g of a){if(!g.alive)continue;if(g.riding){g.spotted=!1;continue}let de=Ne(g),De=J-g.firedT<3,Ge=!1;for(let Ue of a){if(Ue.team===g.team||!Ue.alive||Ue.riding)continue;let Qe=Math.max(15,Ue.w.sight*de),ht=g.x-Ue.x,Je=g.z-Ue.z,Ve=ht*ht+Je*Je;if(Ve>=Qe*Qe)continue;let Re=Math.abs(S(Ue.face,Math.atan2(ht,Je))),lt=QS[Re<Do?0:Re<sd?1:2];De&&(lt=Math.max(lt,.5)),Ue.broken&&(lt*=.5);let ft=Math.max(15,Qe*lt);if(Ve<ft*ft&&oe(Ue.x,Ue.z,g.x,g.z)){Ge=!0;break}}Ge||(Ge=h.observes(g,de)),g.team==="enemy"&&I.fog&&(Ge?te(g,!1):g.spotted&&te(g,!0)),g.spotted=Ge}}let ue=yc(330,520,M);for(let g of Bi)g.mark.badge.material.opacity=1-ue,g.mark.badge.visible=g.mark.outline.visible&&ue<.98;for(let g of a){if(!g.alive){if(g.fall<1){g.fall=Math.min(1,g.fall+y*(g.throwH?1.15:1.55));let Ve=g.fall,Re=.82,lt=Math.min(1,(Ve/Re)**2)*(Ve>Re?1-.07*Math.sin(Math.PI*(Ve-Re)/(1-Re)):1),ft=g.anim,Gt=g.deadKind||0;if(ft.move=0,ft.aim*=1-Ve,ft.flinch=0,ft.throw=0,ft.prone=g.deadProne,g.deadProne)g.body.rotation.x=0,g.body.rotation.z=lt*g.deadRoll*(g.deadVar%3===2?.25:1.35),g.body.position.y=lt*.12;else if(Gt===2){ft.kneel=Math.max(ft.kneel,Math.min(1,Ve*3.2));let rn=Math.max(0,(Ve-.22)/.78),Jt=Math.min(1,(rn/Re)**2)*(rn>Re?1-.07*Math.sin(Math.PI*(rn-Re)/(1-Re)):1);g.body.rotation.x=.22*Jt,g.body.rotation.z=Jt*g.deadRoll*1.47,g.body.position.y=Jt*.3}else ft.kneel*=1-Ve,g.body.rotation.x=(Gt===1?1.5:-1.5)*lt,g.body.rotation.z=.12*lt*g.deadRoll,g.body.position.y=lt*(Gt===1?.26:.4);let mt=1-(1-Ve)*(1-Ve);g.body.rotation.y=g.deadFace+g.spin*mt,g.throwH&&(g.body.position.x=g.throwX*mt,g.body.position.z=g.throwZ*mt,g.body.position.y+=g.throwH*Math.sin(Math.PI*Math.min(1,Ve*1.15))),g.rig&&C0(g.rig,ft,Ve,Gt,g.deadRoll,g.deadVar),g.fall>=1&&g.throwH&&(g.x+=g.throwX,g.z+=g.throwZ,g.body.position.x=g.body.position.z=0,g.throwH=0,g.g.position.set(g.x,0,g.z))}continue}if(g.riding){g.supp=0,g.moving=!1,g.target=null;continue}let de=g.w;J-g.lastIncoming>1.2&&(g.supp=Math.max(0,g.supp-.14*y)),g.broken?!g.path&&J-g.lastIncoming>6&&(g.broken=!1,g.shock=.5,I.rallies++):J-g.lastIncoming>3&&(g.shock=Math.max(0,g.shock-.04*y));let De=g.supp>=B0;g.team==="enemy"&&(g.stance=g.target||g.supp>.2?g.hp<=1?2:1:0);let Ge=g.broken?g.path?0:2:De?2:g.stance,Ue=g.anim.prone>.5?2:g.anim.kneel>.5&&!g.moving?1:0;g.posture=Ue,g.moving=!1;let Qe=0;if(g.path){Qe=(g.broken?g.speed*1.15:Ge===2?lw:g.speed*(1-.3*g.supp))*y,g.chk||(g.chk={x:g.x,z:g.z,want:0,t:0,n:0});let Ve=g.chk;Ve.want+=Qe,Ve.t+=y,Ve.t>=1&&(Math.hypot(g.x-Ve.x,g.z-Ve.z)<Ve.want*.3?Ve.n++:Ve.n=0,Ve.n>=2&&(g.passT=J+2.5),Ve.n>=4&&Math.hypot(g.dest?g.dest[0]-g.x:0,g.dest?g.dest[1]-g.z:0)<6&&!g.queue.length&&!g.enter&&(g.path=null,Ve.n=0),Ve.x=g.x,Ve.z=g.z,Ve.want=0,Ve.t=0)}else g.chk&&(g.chk.n=0);if(g.path){for(;g.path&&Qe>0;){let Ve=g.path[g.pi],Re=Ve[0]-g.x,lt=Ve[1]-g.z,ft=Math.hypot(Re,lt);if(ft<=Qe){if(g.x=Ve[0],g.z=Ve[1],Qe-=ft,++g.pi>=g.path.length){g.path=null;let Gt=g.queue.shift();if(Gt){let mt=e.findPath(g.x,g.z,Gt[0],Gt[1],{lane:Gt[2]});mt&&(g.path=mt,g.pi=0)}}}else g.x+=Re/ft*Qe,g.z+=lt/ft*Qe,g.faceTo=Math.atan2(Re,lt),Qe=0}g.moving=!0,!g.path&&g.enter&&Qs(g)}g.still=g.moving?0:g.still+y;let ht=!1;if(I.combat&&!g.broken){if(g.scan-=y,g.scan<=0){g.scan=.3;let Re=null,lt=de.range;for(let ft of a){if(!ft.alive||ft.team===g.team||!ft.spotted||ft.riding)continue;let Gt=Math.hypot(ft.x-g.x,ft.z-g.z);Gt<lt&&oe(g.x,g.z,ft.x,ft.z)&&(lt=Gt,Re=ft)}g.vtarget=g.at>0?h.targetFor(g,wr.range):null,Re&&Re!==g.target&&Math.abs(S(g.face,Math.atan2(Re.x-g.x,Re.z-g.z)))>Do&&(g.cool=Math.max(g.cool,.8)),g.target=Re}g.target&&(!g.target.alive||g.target.riding)&&(g.target=null),g.vtarget&&(!g.vtarget.alive||g.at<=0)&&(g.vtarget=null),g.cool-=y,g.atCool-=y;let Ve=g.vtarget;if(Ve&&g.atCool<=0&&!g.moving&&!g.hold&&!Ve.inbound&&Math.hypot(Ve.x-g.x,Ve.z-g.z)>wr.min){let Re=Math.atan2(Ve.x-g.x,Ve.z-g.z);g.alertT=J,ht=!0,g.faceTo=Re,y>0&&g.still>=wr.setup&&J-g.surpriseT>=Ic&&g.supp<B0&&Math.abs(S(g.face,Re))<.3&&(oe(g.x,g.z,Ve.x,Ve.z)?kg(g,Ve,Ue):g.vtarget=null)}else if(g.target){let Re=g.target;g.alertT=J;let lt=Math.atan2(Re.x-g.x,Re.z-g.z),ft=Math.hypot(Re.x-g.x,Re.z-g.z),Gt=g.hold&&ft>jS&&g.supp<.2,mt=J-g.surpriseT<Ic,rn=(de.moveFire||!g.moving)&&g.still>=de.setup;if(ht=!Gt&&(de.moveFire||!g.moving),!g.moving&&!Gt&&(g.faceTo=lt),g.cool<=0&&!oe(g.x,g.z,Re.x,Re.z))g.target=null,g.scan=0;else if(y>0&&g.cool<=0&&!Gt&&!mt&&rn&&g.frags>0&&ft<vi.range&&ft>vi.min&&J-g.grenT>vi.cool&&J-Re.grenIn>3.5&&Ue<2&&(Re.in||Re.posture===2||Be(Re,g)===2)&&n()<.45&&!Ng(g.team,Re.x,Re.z,vi.blast+2.5))Bc(g,Re.in?Re.x-Re.in.nx*1.2:Re.x,Re.in?Re.z-Re.in.nz*1.2:Re.z,"frag"),Re.grenIn=J;else if(y>0&&g.cool<=0&&!Gt&&!mt&&rn&&(g.moving||Math.abs(S(g.face,lt))<.35)){g.burst<=0&&(g.burst=de.burst[0]+Math.floor(n()*(de.burst[1]-de.burst[0]+1))),g.burst--,g.cool=(g.burst>0?de.rate:de.gap[0]+n()*(de.gap[1]-de.gap[0]))*(1+1.5*g.supp),g.anim.kick=g.role==="sniper"?.09:.05,g.firedT=J;let[Jt,hi]=cw[Ue],Kn=g.x+Math.sin(lt)*hi-Math.cos(lt)*.15,Cs=g.z+Math.cos(lt)*hi+Math.sin(lt)*.15,Si=Jt*Cc,Is=Re.posture??0,ts=Be(Re,g),Ed=J-Re.alertT>6||J-Re.surpriseT<Ic?2.2:1,Td=Math.abs(S(Re.face,Math.atan2(g.x-Re.x,g.z-Re.z))),Jg=Td>sd?1.5:Td>Do?1.2:1;if(we(g),c(g.role==="mg"?"mg":g.role==="sniper"?"sniper":"rifle",g.x,g.z),!g.in){let kt=lt-1.5+(n()-.5),Wi=.7+n()*.9;Rs.casing(g.x+Math.sin(kt)*Wi,g.z+Math.cos(kt)*Wi,n()*6.283)}let jg=de.acc*(g.moving?.4:aw[Ue])*(g.role==="mg"&&Ue===2?1.4:1)*(Re.moving?.7:1)*rw[Is]*ZS[ts]*(1-.4*(ft/de.range))*(1-.8*g.supp)*Ed*Jg,Vc=n()<Math.min(.9,jg),Ad=de.supp*(ts?.6:1)*(Ed>1?1.6:1)*(Vc?1.5:1),Rd=ew*de.loud;for(let kt of a){if(kt===Re||!kt.alive||kt.team!==Re.team||kt.riding)continue;let Wi=kt.x-Re.x,ir=kt.z-Re.z;Wi*Wi+ir*ir<de.suppR*de.suppR?Ee(kt,Ad*.5,g,ts):kt.team==="enemy"&&!kt.target&&J-kt.lastIncoming>4&&(kt.x-g.x)**2+(kt.z-g.z)**2<Rd*Rd&&(kt.threatDir=Math.atan2(g.x-kt.x,g.z-kt.z)+(n()-.5)*.5,J-kt.threatT>10?kt.threatT=J+1:J>=kt.threatT&&(kt.threatT=J))}if(Ee(Re,Ad,g,ts),Vc&&ze(Re,iw),Vc)L(Kn,Si,Cs,Re.x,W0[Is]*Cc,Re.z),Re.hp-=de.dmg,X(Re.x,W0[Is]*Cc,Re.z,"#b9aa92",2.2,.35,!1),Re.in&&n()<.5&&Qt(Re.in.wx+(n()-.5)*.6,Re.in.wz+(n()-.5)*.6,-Re.in.nx,-Re.in.nz),Re.hp<=0?Xa(Re,!1,g):Re.anim.flinch=1;else if(ts&&n()<.6){let kt=1.2+n()*1.6,Wi=Re.x-Math.sin(lt)*kt+(n()-.5)*1.2,ir=Re.z-Math.cos(lt)*kt+(n()-.5)*1.2;L(Kn,Si,Cs,Wi,.9,ir),X(Wi,1,ir,ts===1?"#6f8f4a":"#cfcbc2",2,.4,!1),Re.in&&Qt(Re.in.wx+Re.in.nz*(n()-.5)*3,Re.in.wz-Re.in.nx*(n()-.5)*3,-Re.in.nx,-Re.in.nz)}else{let kt=1.5+ft*.03,Wi=(n()-.5)*kt*2,ir=(n()-.5)*kt*2,Cd=4+n()*14,Go=Re.x+Wi+Math.sin(lt)*Cd,Wo=Re.z+ir+Math.cos(lt)*Cd,Xo=e.rayHit(g.x,g.z,Go,Wo,1,0);if(Xo<1){let Gc=g.x+(Go-g.x)*Xo,Wc=g.z+(Wo-g.z)*Xo,Id=Math.max(.4,Si*(1-Xo)+.1*Xo);L(Kn,Si,Cs,Gc,Id,Wc),X(Gc,Id,Wc,"#c9c2b4",2,.4,!1),Qt(Gc,Wc,Math.sin(lt),Math.cos(lt))}else L(Kn,Si,Cs,Go,.1,Wo),e.isBlocked(Go,Wo)||X(Go,.4,Wo,"#a89b84",2.6,.55,!1)}X(Kn,Si,Cs,"#ffd98a",g.role==="mg"?3:2.4,.07,!0)}}else g.burst=0}else g.target=null,g.vtarget=null;if(g.team==="enemy"&&g.smokes>0&&g.supp>.45&&!g.in&&!g.broken&&y>0&&J-g.grenT>5&&J-g.threatT<3&&J>=g.threatT&&n()<y*.1){let Ve=g.x+Math.sin(g.threatDir)*13,Re=g.z+Math.cos(g.threatDir)*13;!j.some(lt=>Math.hypot(lt.x-Ve,lt.z-Re)<26)&&!nr.some(lt=>lt.live&&lt.kind==="smoke"&&Math.hypot(lt.bx-Ve,lt.bz-Re)<26)&&Bc(g,Ve,Re,"smoke")}if(g.role==="mortar"){if(g.mcool-=y,g.tube&&(g.tube.visible=!g.moving&&g.still>.6&&!g.in,g.tube.rotation.y=g.face),g.team==="enemy"&&!g.mission&&g.mcool<=0&&!g.moving&&I.combat&&!g.broken){g.mcool=2;let Re=null,lt=Ht.max;for(let ft of a){if(!ft.alive||ft.team!=="player"||!ft.spotted)continue;let Gt=Math.hypot(ft.x-g.x,ft.z-g.z);Gt>Ht.min&&Gt<lt&&(lt=Gt,Re=ft)}Re&&(g.mission={x:Re.x,z:Re.z,left:1})}let Ve=g.mission;Ve&&(g.in||g.broken||g.ammo<=0||Ve.left<=0)?g.mission=null:Ve&&!g.moving&&(g.faceTo=Math.atan2(Ve.x-g.x,Ve.z-g.z),g.still>=Ht.setup&&g.mcool<=0&&y>0&&I.combat&&tt(g,Ve))}!g.target&&!g.moving&&!g.broken&&(J>=g.threatT&&J-g.threatT<10&&J-g.surpriseT>=Ic?(g.faceTo=g.threatDir,g.team==="enemy"&&(g.baseFace=g.threatDir)):g.team==="enemy"&&(g.faceTo=g.baseFace+Math.sin(J*.3+g.sweep)*.5)),g.in&&!g.target&&J-g.threatT>=10&&(g.faceTo=Math.atan2(g.in.nx,g.in.nz)),g.face+=hn(S(g.face,g.faceTo),-y*9,y*9),g.body.rotation.y=g.face;let Je=g.anim;g.moving&&(Je.phase+=y*10.5),Je.kneel+=((Ge===1?1:0)-Je.kneel)*Math.min(1,y*7),Je.prone+=((Ge===2?1:0)-Je.prone)*Math.min(1,y*(De?7:4.5)),Je.move+=((g.moving?1:0)-Je.move)*Math.min(1,y*9),Je.aim+=((ht?1:0)-Je.aim)*Math.min(1,y*7),g.suppRing.visible=g.supp>.05||g.broken,g.suppRing.visible&&(g.suppRing.material.opacity=g.broken?.95:.25+.7*g.supp,g.suppRing.material.color.set(g.broken?"#ff4d8d":De?"#ff7a2a":"#ffd23d")),g.cone.rotation.y=g.face,Je.kick*=Math.exp(-y*22),Je.flinch*=Math.exp(-y*6),Je.throw>0&&(Je.throw=Math.max(0,Je.throw-y*1.7)),g.rig&&Math.abs(g.x-T)<U&&Math.abs(g.z-N)<U&&Ac(g.rig,Je)}let q=g=>{if(!g.path||!g.moving)return null;let de=g.path[g.pi],De=de[0]-g.x,Ge=de[1]-g.z,Ue=Math.hypot(De,Ge);return Ue>.001?[De/Ue,Ge/Ue]:null};for(let g=0;g<a.length;g++){let de=a[g];if(!de.alive||de.in||de.riding||de.passT>J)continue;let De=q(de);for(let Ge=g+1;Ge<a.length;Ge++){let Ue=a[Ge];if(!Ue.alive||Ue.in||Ue.riding||Ue.passT>J)continue;let Qe=Ue.x-de.x,ht=Ue.z-de.z,Je=Qe*Qe+ht*ht;if(Je>1.7)continue;if(Je<1e-6){let Kn=n()*6.283;Qe=Math.cos(Kn)*.01,ht=Math.sin(Kn)*.01,Je=1e-4}let Ve=Math.sqrt(Je),Re=(1.3-Ve)/Ve*Math.min(1,y*8);if(Re<=0)continue;let lt=q(Ue),ft=De&&!lt?.2:!De&&lt?.8:.5,Gt=de.x-Qe*Re*ft,mt=de.z-ht*Re*ft,rn=Ue.x+Qe*Re*(1-ft),Jt=Ue.z+ht*Re*(1-ft),hi=1.6*y;De&&De[0]*Qe+De[1]*ht>0&&(Gt+=De[1]*hi,mt-=De[0]*hi),lt&&-(lt[0]*Qe+lt[1]*ht)>0&&(rn+=lt[1]*hi,Jt-=lt[0]*hi),e.isBlocked(Gt,mt)||(de.x=Gt,de.z=mt),e.isBlocked(rn,Jt)||(Ue.x=rn,Ue.z=Jt)}}for(let g of a)g.g.position.set(g.x,0,g.z),g.g.visible=(g.team==="player"||!I.fog||g.spotted)&&!g.riding,g.marker.material.opacity=g.alive?ue:0,g.marker.visible=g.alive&&ue>.01;h.update(y,ue);for(let g of a){if(!g.ghost||!g.ghost.visible)continue;let de=(J-g.ghostT)/tw;de>=1||!I.fog?g.ghost.visible=!1:g.ghost.material.opacity=.9*(1-de*de)}for(let g of se){if(!g.s.visible)continue;g.t+=y;let de=g.t/6;if(de>=1){g.s.visible=!1;continue}g.s.scale.setScalar(.022+.03*Math.min(1,g.t*1.5)),g.s.material.opacity=1-de*de}for(let g of le)if(g.mesh.visible){if(g.d+=y*420,g.d>=g.len){g.mesh.visible=!1;continue}g.mesh.position.lerpVectors(g.a,g.b,g.d/g.len)}for(let g of pe){if(!g.s.visible)continue;g.t+=y;let de=g.t/g.life;if(de>=1){g.s.visible=!1;continue}g.s.scale.setScalar(g.size*(g.additive?1:.5+de)),g.s.material.opacity=(g.additive?1:.55)*(1-de),g.additive||(g.s.position.y+=y*1.2)}re<1&&(re=Math.min(1,re+y*1.6),G.scale.setScalar(1+re*3.5),G.material.opacity=(1-re)*.9)}function qg(y,M){for(let T of y)T.alive&&(T.stance=M)}function Yg(y,M){for(let T of y)T.alive&&(T.hold=M)}let Sd=new Map;function wd(y){let M=Sd.get(y);return M||(M=y.clone(),M.color=new je("#6e6a66"),M.roughness=1,Sd.set(y,M)),M}function Xa(y,M=!1,T=null){if(y.alive=!1,y.mission=null,y.board=null,y.vtarget=null,y.tube&&(y.tube.visible=!1),As(y,!0),y.deadProne=y.anim.prone>.5?1:0,y.deadRoll=n()<.5?-1:1,y.deadKind=0,y.deadFace=y.face,y.throwX=y.throwZ=y.throwH=0,y.spin=(n()-.5)*1.1,y.deadVar=n()*12|0,T&&!y.deadProne){let N=S(y.face,Math.atan2(T.x-y.x,T.z-y.z)),U=Math.abs(N);if(y.deadKind=U<1?0:U>2.2?1:2,y.deadKind===2?y.deadRoll=N>0?1:-1:(y.anim.kneel>.5||n()<.22)&&(y.deadKind=2),T.blast){let ue=Math.hypot(y.x-T.x,y.z-T.z)||1,q=T.blast*(2+n()*3)*hn(1.15-ue/10,.25,1),g=(y.x-T.x)/ue*q,de=(y.z-T.z)/ue*q;!y.inB&&!e.isBlocked(y.x+g,y.z+de)&&e.rayHit(y.x,y.z,y.x+g,y.z+de,0,0)>=1&&(y.throwX=g,y.throwZ=de,y.throwH=.6+q*.4,y.spin=(n()-.5)*5,y.deadKind=n()<.5?0:1)}}if(y.rig&&y.rig.root.traverse(N=>{N.isMesh&&(N.material=wd(N.material))}),y.path=null,y.target=null,y.queue.length=0,y.broken=!1,y.cone.visible=!1,te(y,!1),!M)for(let N of a)N!==y&&N.team===y.team&&(N.x-y.x)**2+(N.z-y.z)**2<V0*V0&&ze(N,sw);y.spotted=!0,y.suppRing.visible=!1,Xe(y,!1),y.ring.visible=!1,y.marker.visible=!1}let Gi=y=>Math.round(y*10)/10;function $g(){let y=new Map(r.buildings.map((M,T)=>[M,T]));return{v:1,now:J,state:{...I},units:a.map(M=>{let T={x:Gi(M.x),z:Gi(M.z),f:Math.round(M.face*100)/100,hp:M.hp,a:M.alive?1:0};if(!M.alive)return T.dp=M.deadProne,T.dr=M.deadRoll,M.deadKind&&(T.dk=M.deadKind),T.dv=M.deadVar,T.ds=Math.round(M.spin*100)/100,T;M.hasAT&&(T.at=M.at),T.gr=[M.frags,M.smokes],M.group&&(T.g=M.group),M.stance&&(T.st=M.stance),M.hold&&(T.h=1),M.role==="mortar"&&(T.am=M.ammo),M.broken&&(T.br=1),M.shock>.01&&(T.sh=Math.round(M.shock*100)/100),M.supp>.01&&(T.su=Math.round(M.supp*100)/100),M.path&&M.dest&&(T.d=M.dest.map(Gi)),M.queue.length&&(T.q=M.queue.map(U=>U.map(Gi))),M.mission&&(T.m=[Gi(M.mission.x),Gi(M.mission.z),M.mission.left]);let N=M.in?{b:M.inB,s:M.in}:M.enter?{b:M.enter.b,s:M.enter.slot}:null;return N&&(T.in=[y.get(N.b),He(N.b).indexOf(N.s),M.in?1:0]),T}),burning:ci.map(M=>[y.get(M),Math.round(M.fire.t*10)/10]),burnt:tr.map(M=>y.get(M)),craters:zr.save(),scars:r.saveScars(),marks:Rs.save(),smokes:j.map(M=>[Gi(M.x),Gi(M.z),Gi(M.t)]),veh:h.save(),squads:$.map(M=>M.marching&&M.goal?M.goal.map(Gi):0)}}function Kg(y){if(!y||y.v!==1||!y.units||y.units.length!==a.length)return!1;J=y.now||0;let M=r.buildings;for(let T of y.burnt||[]){let N=M[T];N&&(N.ruin=!0,N.burnt=!0,N.char=1,tr.push(N),N.soot=new at(Dr(N),Wa),N.soot.renderOrder=2,i.add(N.soot),r.rebuildBuilding(N))}for(let[T,N]of y.burning||[]){let U=M[T];U&&(it(U,N),N>=Ht.burn*Mn?(U.ruin=!0,Ro(U,1),r.rebuildBuilding(U),U.fire.glow.position.y=U.o.wallH*.4):Ro(U,Math.min(1,N/(Ht.burn*Mn))))}zr.load(y.craters||[]),r.loadScars(y.scars||[]);for(let T of y.smokes||[])bd(T[0],T[1],T[2]);Rs.load(y.marks||{},(T,N,U,ue)=>{let q=Te(T-Math.sin(ue)*.5,U-Math.cos(ue)*.5,0);if(q&&y.marks.g){let g=mf(q,T,U),de=g&&gf(q,g,N);de&&(q.broken||(q.broken=new Set)).add(de.key)}return q}),y.units.forEach((T,N)=>{let U=a[N];if(U.x=T.x,U.z=T.z,U.face=U.faceTo=U.baseFace=T.f,U.body.rotation.y=T.f,U.hp=T.hp,!T.a){U.anim.prone=T.dp,Xa(U,!0),U.deadProne=T.dp,U.deadRoll=T.dr,U.deadKind=T.dk||0,U.fall=.97,T.dv!==void 0&&(U.deadVar=T.dv,U.spin=T.ds||0),U.at=0;return}if(U.group=T.g||0,U.stance=T.st||0,U.hold=!!T.h,U.broken=!!T.br,U.shock=T.sh||0,U.supp=T.su||0,T.am!==void 0&&(U.ammo=T.am),T.gr&&(U.frags=T.gr[0],U.smokes=T.gr[1]),T.at!==void 0&&U.hasAT&&(U.at=T.at,U.launcher&&(U.launcher.visible=U.at>0)),U.group&&Oe([U],U.group),U.stance===2?U.anim.prone=1:U.stance===1&&(U.anim.kneel=1),T.m&&(U.mission={x:T.m[0],z:T.m[1],left:T.m[2]}),T.in&&M[T.in[0]]&&!M[T.in[0]].fire&&!M[T.in[0]].burnt){let ue=M[T.in[0]],q=He(ue)[T.in[1]];if(q&&!q.taken){if(q.taken=U,U.enter={b:ue,slot:q},T.in[2]){Qs(U);return}let[g,de]=ot(q),De=e.findPath(U.x,U.z,g,de);U.dest=[g,de],De?(U.path=De,U.pi=0):Qs(U);return}}if(T.q&&(U.queue=T.q),T.d){let ue=e.findPath(U.x,U.z,T.d[0],T.d[1]);ue&&(U.path=ue,U.pi=0,U.dest=T.d)}}),h.load(y.veh),(y.squads||[]).forEach((T,N)=>{T&&$[N]&&($[N].goal=T,$[N].marching=!0)});for(let T of["combat","fog","fires","breaks","rallies","heard","ghosts"])T in(y.state||{})&&(I[T]=y.state[T]);return!0}h=L0({scene:i,nav:e,rand:n,units:a,world:r,state:I,W:bs.apc,accent:{player:Uo.player.accent,enemy:Uo.enemy.accent},markerFor:m,release:$e,select:Xe,now:()=>J,fire:It,kill:Xa,addShock:ze,blastFx:bt,wrecks:Pn,sound:c,blast:(y,M,T)=>{l.onBlast&&l.onBlast(y,M,T)},sees:oe,coverOf:Be,suppress:Ee,tracer:L,puff:X,wallMark:Qt,nearCam:C,squads:$});{let y=[],M=(ue,q,g,de,De,Ge=-1)=>{let Ue=null,Qe=1/0;for(let ht of P){let Je=Math.hypot(ht[0]-q,ht[1]-g);Je<De||Je>=Qe||y.some(Ve=>Math.hypot(Ve[0]-ht[0],Ve[1]-ht[1])<10)||a.some(Ve=>(Ve.x-ht[0])**2+(Ve.z-ht[1])**2<36)||(Qe=Je,Ue=ht)}Ue&&(y.push(Ue),h.make(ue,Ue[0],Ue[1],de,Ge))},T=ue=>ue>=12?Math.max(1,Math.round(ue/ri.per)):0,N=Math.atan2(ie[0]-Y[0],ie[1]-Y[1]);for(let ue=0;ue<T(o.player);ue++)M("player",Y[0],Y[1],N,16);let U=T(o.enemy);for(let ue=0;ue<U;ue++){let q=Math.floor(ue*ye.length/U),g=ye[q];M("enemy",g[0],g[1],Math.atan2(Y[0]-g[0],Y[1]-g[1]),8,q)}}function Zg(){let y={player:{alive:0,dead:0,apc:0,apcLost:0},enemy:{alive:0,dead:0,apc:0,apcLost:0}};for(let M of a)y[M.team][M.alive?"alive":"dead"]++;for(let M of h.list)y[M.team][M.alive?"apc":"apcLost"]++;return y}return Object.assign(l,{units:a,vehicles:h.list,board:h.board,unload:h.unload,tally:Zg,nearestFire:Fg,update:Xg,order:st,garrison:Nr,pickBuilding:qe,aim:Ke,fireMission:et,throwOrder:zg,ignite:it,explode:wt,face:ct,setSelected:Xe,setStance:qg,setHold:Yg,setGroup:Oe,setModel:O,state:I,start:Y,save:$g,load:Kg}),l}function Er(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296*2-1)}function Ua(i,e=.9){let t=0;for(let o=0;o<i.length;o++)i[o]=Math.tanh(i[o]),Math.abs(i[o])>t&&(t=Math.abs(i[o]));let n=t>0?e/t:1,s=i.length,r=Math.min(400,s>>2);for(let o=0;o<s;o++)i[o]*=n*Math.min(1,(s-o)/r);return i}function pw(i,e){let t=Math.floor(i*e.len),n=new Float32Array(t),s=Er(e.seed),r=0,o=0,a=0,l=0,c=[[.085,.3],[.16,.17],[.27,.1]].map(([u,f])=>[Math.floor(i*u*(e.room??1)),f]),h=new Float32Array(t);for(let u=0;u<t;u++){let f=u/i,d=s();a=.86*(a+d-o),o=d,r+=(d-r)*e.body,h[u]=(a*e.bright+r*(1-e.bright)*2.2)*Math.exp(-f/e.snap);let m=e.thump*(.45+.55*Math.exp(-f/.03)),_=Math.sin(6.283*m*f)*Math.exp(-f/e.thumpLen)*e.thumpAmt;l+=(d-l)*.07,n[u]=h[u]*1.6+_+l*Math.exp(-f/e.tail)*e.tailAmt*Math.min(1,f/.02)}for(let[u,f]of c){let d=0;for(let m=u;m<t;m++)d+=(h[m-u]-d)*.25,n[m]+=d*f*1.6}return Ua(n)}function rd(i,e){let t=Math.floor(i*e.len),n=new Float32Array(t),s=Er(e.seed),r=0,o=0,a=0,l=0;for(let c=0;c<t;c++){let h=c/i,u=s(),f=.012+.5*Math.exp(-h/e.dark);r+=(u-r)*f,o+=(r-o)*f,l+=6.283*(e.sub*(.4+.6*Math.exp(-h/.12)))/i;let d=Math.sin(l)*Math.exp(-h/e.subLen)*1.5,m=h<.004?u*1.5:0;h>.12&&h<e.len*.6&&s()>1-.004*e.debris&&(a=s()*.5),a*=.94,n[c]=m+d+o*5*Math.exp(-h/e.roar)+a*Math.exp(-h/.8)}return Ua(n)}function mw(i){let e=Math.floor(i*.5),t=new Float32Array(e),n=Er(5),s=0;for(let r=0;r<e;r++){let o=r/i;s+=(n()-s)*.1,t[r]=Math.sin(6.283*(70+90*Math.exp(-o/.025))*o)*Math.exp(-o/.07)+s*2.5*Math.exp(-o/.05)+s*.5*Math.exp(-o/.2)}return Ua(t)}function gw(i){let e=Math.floor(i*1.1),t=new Float32Array(e),n=Er(9),s=0,r=0,o=0;for(let a=0;a<e;a++){let l=a/i,c=n();o+=(c-o)*.05,s+=(c-s)*(.25+.3*Math.exp(-l/.3)),r+=(s-r)*.35,t[a]=o*4*Math.exp(-l/.06)+Math.sin(6.283*95*l)*Math.exp(-l/.05)+(s-r)*2.2*Math.exp(-l/.35)*Math.min(1,l/.01)}return Ua(t)}function xw(i){let e=Math.floor(i*1.3),t=new Float32Array(e),n=Er(3),s=0,r=0;for(let o=0;o<e;o++){let a=o/i,l=a/1.3;s+=6.283*(2100-1250*l*l+18*Math.sin(a*40))/i,r+=(n()-r)*.3,t[o]=(Math.sin(s)*.7+r*.5)*l*l*Math.min(1,(1.3-a)/.03)}return Ua(t,.5)}function yw(i){let e=i,t=new Float32Array(e),n=Er(21),s=0;for(let o=0;o<e;o++){let a=o/i,l=0;for(let h=1;h<=7;h++)l+=Math.sin(6.283*31*h*a+h*1.7)/h;let c=.6+.4*Math.sin(6.283*15*a)**2;s+=(n()-s)*.06,t[o]=l*.5*c+s*1.2*(.7+.3*Math.sin(6.283*31*a))}let r=t.reduce((o,a)=>Math.max(o,Math.abs(a)),0);for(let o=0;o<e;o++)t[o]*=.8/r;return t}function _w(i){let e=i*3,t=new Float32Array(e),n=Er(33),s=0,r=0,o=0,a=0,l=0;for(let f=0;f<e;f++){let d=n();s+=(d-s)*.012,r+=(s-r)*.05,n()>.9988&&(o=n()*(.3+.7*Math.abs(n()))),o*=.9,a=.9*(a+o-l),l=o,t[f]=r*9+a*.9}let c=Math.floor(i*.25);for(let f=0;f<c;f++){let d=f/c;t[f]=t[f]*d+t[e-c+f]*(1-d)}let h=t.subarray(0,e-c),u=h.reduce((f,d)=>Math.max(f,Math.abs(d)),0);for(let f=0;f<h.length;f++)h[f]*=.8/u;return h}function vw(i){let e=t=>pw(i,{len:.8,seed:1,bright:.55,body:.3,snap:.012,thump:170,thumpLen:.035,thumpAmt:.7,tail:.22,tailAmt:1.3,...t});return{rifle:[e({seed:11}),e({seed:12,snap:.014,thump:155}),e({seed:13,bright:.6,thump:185})],mg:[e({seed:21,bright:.45,thump:130,thumpAmt:.95,snap:.016}),e({seed:22,bright:.45,thump:122,thumpAmt:.95,snap:.017})],sniper:[e({seed:31,len:1.5,bright:.5,snap:.02,thump:110,thumpLen:.06,thumpAmt:1.1,tail:.5,tailAmt:2,room:1.5})],hmg:[e({seed:41,len:.9,bright:.35,body:.2,snap:.022,thump:85,thumpLen:.06,thumpAmt:1.4,tail:.3,tailAmt:1.6}),e({seed:42,len:.9,bright:.35,body:.2,snap:.023,thump:80,thumpLen:.06,thumpAmt:1.4,tail:.3,tailAmt:1.6})],boom:[rd(i,{len:3,seed:51,sub:62,subLen:.45,dark:.35,roar:.6,debris:1}),rd(i,{len:3,seed:52,sub:54,subLen:.5,dark:.4,roar:.7,debris:1})],frag:[rd(i,{len:1.8,seed:61,sub:95,subLen:.2,dark:.22,roar:.3,debris:.6})],thump:[mw(i)],whoosh:[gw(i)],whistle:[xw(i)],engine:[yw(i)],fire:[_w(i)]}}var Mw={rifle:[.5,.035],mg:[.6,.05],sniper:[.9,.1],hmg:[.85,.06],boom:[3.2,.06],frag:[2,.06],thump:[1.1,.1],whoosh:[1.4,.1],whistle:[.5,.25]},bw=85,Sw=26;function Y0(){let i=null,e=null,t=null,n=!0,s=0,r=null,o=0,a={},l={x:0,y:100,z:0,pan:null};try{n=localStorage.getItem("wg-lyd")!=="0"}catch{}function c(){if(i){i.state==="suspended"&&i.resume();return}let f=window.AudioContext||window.webkitAudioContext;if(!f)return;i=new f;let d=i.createDynamicsCompressor();d.threshold.value=-16,d.ratio.value=5,d.attack.value=.003,d.release.value=.2,e=i.createGain(),e.gain.value=n?.8:0,e.connect(d),d.connect(i.destination);let m=vw(i.sampleRate);t={};for(let _ in m)t[_]=m[_].map(x=>{let p=i.createBuffer(1,x.length,i.sampleRate);return p.copyToChannel(x,0),p});r={};for(let _ of["engine","fire"]){let x=i.createBufferSource(),p=i.createBiquadFilter(),A=i.createGain();x.buffer=t[_][0],x.loop=!0,p.type="lowpass",p.frequency.value=4e3,A.gain.value=0,x.connect(p),p.connect(A),A.connect(e),x.start(),r[_]={src:x,lp:p,g:A}}}for(let f of["pointerdown","keydown"])window.addEventListener(f,c,{capture:!0});let h=(f,d)=>Math.hypot(f-l.x,l.y,d-l.z),u=f=>1/(1+(f/bw)**2);return{get on(){return n},stats:()=>({state:i?i.state:"ingen",played:o,voices:s}),toggle(){n=!n;try{localStorage.setItem("wg-lyd",n?"1":"0")}catch{}return e&&e.gain.setTargetAtTime(n?.8:0,i.currentTime,.05),n},listen(f,d,m,_){l.x=f,l.y=d,l.z=m,l.pan=_},play(f,d,m,_=1){if(!i||!n||i.state!=="running"||document.hidden)return;let x=Mw[f];if(!x)return;let p=i.currentTime;if(p-(a[f]??-9)<x[1])return;let A=h(d,m),v=x[0]*_*u(A);if(v<.01||s>=Sw&&v<.3)return;a[f]=p;let b=t[f],H=i.createBufferSource(),z=i.createBiquadFilter(),O=i.createGain();if(H.buffer=b[Math.random()*b.length|0],H.playbackRate.value=.93+Math.random()*.14,z.type="lowpass",z.frequency.value=Math.max(500,19e3*Math.exp(-A/240)),O.gain.value=Math.min(1.6,v),H.connect(z),z.connect(O),i.createStereoPanner){let W=i.createStereoPanner();W.pan.value=Math.max(-.85,Math.min(.85,(l.pan?l.pan(d,m):0)*.8)),O.connect(W),W.connect(e)}else O.connect(e);s++,o++,H.onended=()=>{s--},H.start(p+Math.min(.9,A/343))},ambient(f,d){if(!r)return;let m=i.currentTime,_=f?u(h(f.x,f.z)):0;r.engine.g.gain.setTargetAtTime(_*(.25+.5*(f?f.speed:0)),m,.15),r.engine.src.playbackRate.setTargetAtTime(.8+.9*(f?f.speed:0),m,.25),f&&r.engine.lp.frequency.setTargetAtTime(Math.max(300,5e3*Math.exp(-h(f.x,f.z)/200)),m,.2);let x=d?u(h(d.x,d.z)*.8)*d.k:0;r.fire.g.gain.setTargetAtTime(x*1.1,m,.3)}}}var Pc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ww=new Vs(-1,1,1,-1,0,1),od=class extends Ct{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},Ew=new od,zo=class{constructor(e){this._mesh=new at(Ew,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ww)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Oo=class extends zi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wo.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new zo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Na=class extends zi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lc=class extends zi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oo(Pc),this.copyPass.material.blending=Yi,this.clock=new ac}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Na!==void 0&&(o instanceof Na?n=!0:o instanceof Lc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Uc=class extends zi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fo=class i extends zi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new je(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:ti}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new yn(r,o,{type:ti});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new yn(r,o,{type:ti});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=$0;this.highPassUniforms=wo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Pc;this.copyUniforms=wo.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new je,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new zo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Fo.BlurDirectionX=new Pe(1,0);Fo.BlurDirectionY=new Pe(0,1);var Tw={uniforms:{tDiffuse:{value:null},res:{value:new Pe(1,1)},time:{value:0},exposure:{value:1},tilt:{value:0},flash:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec2 res;
uniform float time, exposure, tilt, flash;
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
}`};function K0(i,e,t){let n=i.getDrawingBufferSize(new Pe),s=new yn(n.x,n.y,{type:ti,samples:4}),r=new Dc(i,s);r.addPass(new Uc(e,t));let o=new Fo(new Pe(n.x,n.y),.42,.55,1.25);r.addPass(o);let a=new Oo(Tw);a.material.toneMapped=!1,r.addPass(a);let l=a.uniforms;l.res.value.copy(n);let c=0;return{setSize(){i.getDrawingBufferSize(n),r.setSize(n.x,n.y),l.res.value.copy(n)},render(h,u,f){l.time.value=u,l.exposure.value=i.toneMappingExposure,l.tilt.value=2.3*(n.y/1080)*(1-pc.smoothstep(f,90,420)),c=Math.max(0,c-h*4),l.flash.value=c,r.render(h)},flash(h){c=Math.max(c,h)}}}var Tr=window.MAP_DATA,Fn=Um(Tr),rt=new URLSearchParams(location.search),rg=ni(20261206),xn=new kl({antialias:!0,powerPreference:"high-performance"});xn.setPixelRatio(Math.min(window.devicePixelRatio,1.5));xn.setSize(window.innerWidth,window.innerHeight);xn.shadowMap.enabled=!0;xn.shadowMap.type=hc;xn.toneMapping=Ku;xn.toneMappingExposure=1;document.getElementById("view").appendChild(xn.domElement);var Es=xn.domElement,js=new Bl;js.background=new je("#171b20");var Kt=new on(30,window.innerWidth/window.innerHeight,4,4e4);js.add(new ic("#cfe0ff","#6f6a58",1.05));var fn=new So("#ffeacc",3.6),Oa=new k(-.62,.6,.5).normalize();fn.castShadow=!0;var Z0=parseInt(rt.get("sm")??"2048");fn.shadow.mapSize.set(Z0,Z0);rt.has("st")&&(xn.shadowMap.type=[sm,cc,hc,Ai][+rt.get("st")]);fn.shadow.bias=parseFloat(rt.get("sb")??"-0.00012");fn.shadow.normalBias=.12;fn.shadow.radius=2.5;js.add(fn,fn.target);var Lr=h0(js,Tr,Fn,xn,rg),og=new at(new an(Fn.w,60,Fn.h),new Et({color:"#2b2622",roughness:1}));og.position.set(Fn.cx,-30.6,Fn.cz);js.add(og);var Ar=u0(Fn,Tr,Lr.buildings),J0=(i,e)=>{let t=parseInt(rt.get(i)??"");return Number.isFinite(t)?hn(t,1,500):e},Fc="wg-save",ag=["debug","auto","house","swap","blasts","burn"].some(i=>rt.has(i))&&!rt.has("keep"),Mi=null;if(!ag)try{Mi=JSON.parse(localStorage.getItem(Fc)||"null")}catch{}var j0=(i,e)=>rt.has(i)||!Mi?rt.get(i):Mi.counts[e],ai={player:rt.has("egne")||!Mi?J0("egne",100):Mi.counts.player,enemy:rt.has("fjender")||!Mi?J0("fjender",100):Mi.counts.enemy,side:j0("start","side")==="syd"?"syd":"nord",mode:j0("fjende","mode")==="forsvar"?"forsvar":"angreb"},We=q0(js,Ar,Tr,rg,Fn,Lr,ai),Aw=Mi&&["player","enemy","side","mode"].every(i=>Mi.counts[i]===ai[i]),lg=Aw&&We.load(Mi.battle);{let i=w=>document.getElementById(w),e=i("setup"),t=i("nOwn"),n=i("nFoe"),s=i("nOwnR"),r=i("nFoeR"),o=ai.side,a=ai.mode,l=(w,F)=>hn(parseInt(w)||F,1,500);t.value=s.value=ai.player,n.value=r.value=ai.enemy;for(let[w,F]of[[t,s],[n,r]])w.addEventListener("input",()=>{F.value=w.value}),F.addEventListener("input",()=>{w.value=F.value});i("sumOwn").textContent=ai.player,i("sumFoe").textContent=ai.enemy,i("sumText").textContent=`\xB7 du i ${ai.side} \xB7 fjenden ${ai.mode==="forsvar"?"forsvarer":"angriber"}`,i("setupToggle").addEventListener("click",()=>e.classList.toggle("open")),rt.has("menu")&&e.classList.add("open");let c=1/0,h=-1/0,u=1/0,f=-1/0;for(let w of Tr.boundary)for(let F=0;F<w.length;F+=2)c=Math.min(c,w[F]),h=Math.max(h,w[F]),u=Math.min(u,w[F+1]),f=Math.max(f,w[F+1]);let d=420,m=h-c+d*2,_=f-u+d*2,x=(u+f)/2,p=Tr.boundary.map(w=>{let F=Math.max(1,Math.floor(w.length/2/240)),fe="";for(let Q=0;Q<w.length;Q+=2*F)fe+=(fe?"L":"M")+Math.round(w[Q])+" "+Math.round(w[Q+1]);return fe+"Z"}).join(""),A=w=>{let F=u+(f-u)*w,fe=0,Q=0;for(let Y of Tr.boundary)for(let ie=0;ie<Y.length;ie+=2)Math.abs(Y[ie+1]-F)<(f-u)*.1&&(fe+=Y[ie],Q++);return[Q?fe/Q:(c+h)/2,F]},v=A(.15),b=A(.85);i("minimap").innerHTML=`<svg viewBox="${c-d} ${u-d} ${m} ${_}"><defs><marker id="mh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8f84"/></marker></defs><path class="land" d="${p}"/><rect class="half" data-side="nord" x="${c-d}" y="${u-d}" width="${m}" height="${x-u+d}"/><rect class="half" data-side="syd" x="${c-d}" y="${x}" width="${m}" height="${f-x+d}"/><text x="${c-d+120}" y="${u-d+640}">N</text><text x="${c-d+120}" y="${f+d-160}">S</text><line class="march" stroke="#ff8f84" stroke-width="110" stroke-dasharray="260 200" marker-end="url(#mh)"/><circle class="guard" r="900" fill="rgba(255,143,132,0.12)" stroke="#ff8f84" stroke-width="80" stroke-dasharray="220 180"/><circle class="dot foe" r="330" fill="#ff8f84" stroke="#10151a" stroke-width="90"/><circle class="dot own" r="330" fill="#8dc4ff" stroke="#10151a" stroke-width="90"/></svg>`;let H=i("minimap").firstChild,z=w=>H.querySelector(w),O=()=>{let w=o==="syd"?b:v,F=o==="syd"?v:b;z(".dot.own").setAttribute("cx",w[0]),z(".dot.own").setAttribute("cy",w[1]),z(".dot.foe").setAttribute("cx",F[0]),z(".dot.foe").setAttribute("cy",F[1]),z(".guard").setAttribute("cx",F[0]),z(".guard").setAttribute("cy",F[1]),z(".guard").style.display=a==="forsvar"?"":"none";let fe=z(".march"),Q=.82;fe.setAttribute("x1",F[0]),fe.setAttribute("y1",F[1]+Math.sign(w[1]-F[1])*500),fe.setAttribute("x2",F[0]+(w[0]-F[0])*Q),fe.setAttribute("y2",F[1]+(w[1]-F[1])*Q),fe.style.display=a==="forsvar"?"none":"",e.querySelectorAll("[data-side]").forEach(Y=>Y.classList.toggle("on",Y.dataset.side===o)),e.querySelectorAll("[data-mode]").forEach(Y=>Y.classList.toggle("on",Y.dataset.mode===a)),i("sideText").textContent=o==="syd"?"Du starter i syd":"Du starter i nord"};O();let W=()=>{Ag=!0;try{localStorage.removeItem(Fc)}catch{}let w=new URLSearchParams(location.search);w.set("egne",l(t.value,ai.player)),w.set("fjender",l(n.value,ai.enemy)),w.set("start",o),w.set("fjende",a),location.search=w.toString()};e.addEventListener("click",w=>{let F=w.target.closest("[data-side], [data-mode], [data-step]");if(F){if(F.dataset.side&&(o=F.dataset.side),F.dataset.mode&&(a=F.dataset.mode),F.dataset.step){let fe=i(F.dataset.for);fe.value=l(Math.round((l(fe.value,1)+ +F.dataset.step)/10)*10,1),i(F.dataset.for+"R").value=fe.value}O()}}),i("restart").addEventListener("click",W),e.addEventListener("keydown",w=>{w.code==="Enter"&&w.target.tagName==="INPUT"&&W(),w.stopPropagation()}),e.addEventListener("keyup",w=>w.stopPropagation());let P=i("help");try{localStorage.getItem("wg-help")==="0"&&P.classList.add("closed")}catch{}i("helpToggle").addEventListener("click",()=>{let w=P.classList.toggle("closed");try{localStorage.setItem("wg-help",w?"0":"1")}catch{}})}var Lt=[...We.units.filter(i=>i.team==="player"),...We.vehicles.filter(i=>i.team==="player")],md=Lt.filter(i=>i.isVehicle),gd=K0(xn,js,Kt);xn.info.autoReset=!1;var ws=!0;try{ws=localStorage.getItem("wg-fx")!=="0"}catch{}rt.has("fx")&&(ws=rt.get("fx")!=="0");rt.has("nohud")&&document.body.classList.add("nohud");var Bo=0;We.onBlast=(i,e,t)=>{let n=t*hn(1-Math.hypot(i-Ie.x,e-Ie.z)/(Ie.dist*1.5+80),0,1);Bo=Math.min(1.3,Bo+n*.9),gd.flash(n*.3)};var cg={buildings:Lr.buildings.length,...Ar.stats()},Fi=Y0();We.onSound=(i,e,t,n)=>{Oi<1.5&&!Ss&&Fi.play(i,e,t,n)};var Ie={x:We.start[0],z:We.start[1],dist:parseFloat(rt.get("zoom")??"260"),want:0,yaw:parseFloat(rt.get("yaw")??"0"),wantYaw:0};lg&&Mi.cam&&!rt.has("x")&&Object.assign(Ie,Mi.cam);rt.has("x")&&(Ie.x=parseFloat(rt.get("x")));rt.has("z")&&(Ie.z=parseFloat(rt.get("z")));Ie.want=Ie.dist;Ie.wantYaw=Ie.yaw;var Rw=38,Cw=Math.max(Fn.w,Fn.h)*1.9,ka=i=>hn(i,Fn.x0,Fn.x1),Ba=i=>hn(i,Fn.z0,Fn.z1);function zc(){let i=Dm(47,70,yc(60,1e3,Ie.dist))*(Math.PI/180),e=Math.cos(i)*Ie.dist;Kt.position.set(Ie.x+Math.sin(Ie.yaw)*e,Math.sin(i)*Ie.dist,Ie.z+Math.cos(Ie.yaw)*e),Kt.lookAt(Ie.x,0,Ie.z);let t=Math.max(4,Ie.dist*.08);Math.abs(Kt.near-t)>t*.2&&(Kt.near=t,Kt.updateProjectionMatrix()),Kt.updateMatrixWorld()}var cd=new k().crossVectors(new k(0,1,0),Oa).normalize(),Q0=new k().crossVectors(Oa,cd).normalize(),Qi=new k,hd=0;function Iw(){fn.castShadow=Ie.dist<2800;let i=hn(Ie.dist*.8,60,760),e=60*Math.pow(1.3,Math.ceil(Math.log(i/60)/Math.log(1.3))),t=fn.shadow.camera;e!==hd&&(hd=e,t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.near=10,t.far=3200,t.updateProjectionMatrix());let n=e*2/fn.shadow.mapSize.x;Qi.set(Ie.x,0,Ie.z);let s=Math.round(Qi.dot(cd)/n)*n,r=Math.round(Qi.dot(Q0)/n)*n,o=Qi.dot(Oa);fn.target.position.set(0,0,0).addScaledVector(cd,s).addScaledVector(Q0,r).addScaledVector(Oa,o),fn.position.copy(fn.target.position).addScaledVector(Oa,1500)}var Ho=new lc,Pw=new Ri(new k(0,1,0),0),eg=new Pe;function ki(i,e){eg.set(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),Ho.setFromCamera(eg,Kt);let t=new k;return Ho.ray.intersectPlane(Pw,t)?t:null}function hg(i){return hn(3.6*window.innerHeight/(.536*Kt.position.distanceTo(Qi.set(i.x,1.2,i.z))),24,240)}function Lw(i,e){for(let t of md){if(!t.alive)continue;let n=hg(t),[s,r,o]=ud(t);if(o&&Math.hypot(s-i,r-e)<n)return t}return null}function ud(i){return Qi.set(i.x,1.2,i.z).project(Kt),[(Qi.x+1)*.5*window.innerWidth,(1-Qi.y)*.5*window.innerHeight,Qi.z<1]}var ug=document.getElementById("selbox"),Rr=document.getElementById("sel"),gn=()=>Lt.filter(i=>i.selected),fg=[...document.querySelectorAll("#stance button")].slice(0,3);function dg(i){We.setStance(gn(),i),On()}fg.forEach((i,e)=>i.addEventListener("click",()=>dg(e)));var pg=document.getElementById("hold"),fd=document.getElementById("unload");function mg(){let i=We.unload(gn().filter(e=>e.isVehicle));On(),i&&(Rr.textContent=`${i} soldater er steget ud`,setTimeout(()=>{jt||On()},2500))}fd.addEventListener("click",mg);function gg(){let i=gn();We.setHold(i,!(i.length&&i.every(e=>e.hold))),On()}pg.addEventListener("click",gg);var Cr={mortar:document.getElementById("mortar"),frag:document.getElementById("frag"),smoke:document.getElementById("smoke")},Dw=Cr.mortar,xg={mortar:i=>i.alive&&i.role==="mortar",frag:i=>i.alive&&i.frags>0,smoke:i=>i.alive&&i.smokes>0},Uw={mortar:`V\xE6lg m\xE5l: klik p\xE5 kortet (${Ht.min}\u2013${Ht.max} m). Granaterne lander tilf\xE6ldigt i cirklen. Esc fortryder.`,frag:`H\xE5ndgranat: klik p\xE5 et m\xE5l h\xF8jst ${vi.range} m fra de valgte soldater. Den kan kastes ind ad vinduet p\xE5 et hus t\xE6t p\xE5. Esc fortryder.`,smoke:`R\xF8g: klik hvor r\xF8gen skal ligge (h\xF8jst ${No.range} m v\xE6k). Ingen kan se eller skyde gennem skyen. Esc fortryder.`},jt=null;function Ir(i){jt=i&&gn().some(xg[i])?i:null;for(let e in Cr)Cr[e].classList.toggle("on",jt===e);if(Es.style.cursor="",jt){let e=ki(Vo.x,Vo.y);We.aim(gn(),e?.x,e?.z,jt),Rr.textContent=Uw[jt]}else We.aim([]),On()}for(let i in Cr)Cr[i].addEventListener("click",()=>Ir(jt===i?null:i));function Nw(i,e){if(jt==="mortar")return zw(i,e);let t=jt==="smoke",n=t?"r\xF8ggranat":"h\xE5ndgranat",s=t?null:We.pickBuilding(Ho.ray.origin,Ho.ray.direction),r=We.throwOrder(gn(),s?s.x:i.x,s?s.z:i.z,jt);(!e||!r.thrown)&&Ir(null),Rr.textContent=r.thrown?`${r.thrown} ${n}${r.thrown>1?"er":""} kastet`:r.have?`Ingen af de valgte kan kaste dertil (h\xF8jst ${t?No.range:vi.range} m${t?"":`, mindst ${vi.min} m`})`:`De valgte har ingen ${n}er tilbage`,setTimeout(()=>{jt||On()},3e3)}function zw(i,e){let t=We.fireMission(gn(),i.x,i.z);(!e||!t.firing)&&Ir(null);let n=t.far?"m\xE5let er for langt v\xE6k":t.near?"m\xE5let er for t\xE6t p\xE5":t.housed?"morterer kan ikke skyde inde fra et hus":t.empty?"ikke flere granater":"";Rr.textContent=t.firing?`${t.firing} ${t.firing===1?"morter":"morterer"} skyder${n?` \u2013 resten kan ikke: ${n}`:""}`:`Ingen morterer kan skyde: ${n}`,setTimeout(()=>{jt||On()},3e3)}function On(){let i=gn().length,e=Lt.filter(m=>m.alive&&!m.isVehicle).length,t=gn(),n=i&&t.every(m=>m.stance===t[0].stance)?` (${X0[t[0].stance]})`:"",s=Object.keys(bs).map(m=>[t.filter(_=>_.role===m).length,bs[m].name]).filter(([m])=>m).map(([m,_])=>`${m} ${_}`).join(", "),r=t.filter(m=>m.supp>=.65&&!m.broken).length,o=t.filter(m=>m.broken).length,a=i>0&&t.every(m=>m.hold),l=t.filter(m=>m.in).length,c=t.filter(m=>m.role==="mortar"),h=c.reduce((m,_)=>m+_.ammo,0);Dw.classList.toggle("none",!c.length);for(let[m,_]of[["frag","frags"],["smoke","smokes"]]){let x=t.reduce((p,A)=>p+(A.alive?A[_]:0),0);Cr[m].classList.toggle("none",!x),Cr[m].querySelector(".cnt").textContent=x||""}let u=t.reduce((m,_)=>m+(_.alive?_.at:0),0),f=t.reduce((m,_)=>m+(_.isVehicle&&_.alive?_.riders.length:0),0),d=t.filter(m=>m.isVehicle&&m.alive).length;if(fd.classList.toggle("none",!f),fd.querySelector(".cnt").textContent=f||"",jt&&!t.some(xg[jt]))return Ir(null);jt||(Rr.textContent=i?`${s}${n}${a?" \xB7 holder ilden":""}${r?` \xB7 ${r} nedk\xE6mpet`:""}${o?` \xB7 ${o} p\xE5 flugt`:""}${l?` \xB7 ${l} i hus`:""}${c.length?` \xB7 ${h} granater`:""}${u?` \xB7 ${u} panserv\xE6rnsraketter`:""}${d?` \xB7 ${f} af ${d*ri.seats} pladser i brug`:""} \u2013 h\xF8jreklik for at flytte`:`${e} soldater \u2013 klik p\xE5 en soldat, eller hold Shift og tr\xE6k en ramme`),pg.classList.toggle("on",a),fg.forEach((m,_)=>m.classList.toggle("on",i>0&&t.every(x=>x.stance===_))),Fw()}function Pr(i,e){if(!e)for(let t of Lt)We.setSelected(t,!1);for(let t of i)We.setSelected(t,!0);On()}var xd=document.getElementById("groups"),li=document.getElementById("compose"),Ow={rifle:"R",mg:"M",sniper:"F",mortar:"Mo",apc:"PMV"},kc=i=>Lt.filter(e=>e.alive&&e.group===i),tg="";function Fw(){let i=gn(),e=[];for(let n=1;n<=9;n++){let s=kc(n);if(!s.length)continue;let r=Object.keys(bs).map(l=>[s.filter(c=>c.role===l).length,Ow[l]]).filter(([l])=>l).map(([l,c])=>l+c).join(" "),o=i.length===s.length&&s.every(l=>l.selected),a=s.filter(l=>l.broken).length;e.push([n,r,o,a])}let t=JSON.stringify(e)+(i.length>0);t!==tg&&(tg=t,xd.innerHTML=e.map(([n,s,r,o])=>`<span class="chip${r?" on":""}${o?" fled":""}" data-n="${n}"><b>${n}</b><span>${s}</span><i data-add="${n}" title="L\xE6g de valgte soldater i gruppe ${n}">+</i><i data-del="${n}" title="Opl\xF8s gruppe ${n}">\xD7</i></span>`).join("")+'<span class="chip new" id="newgroup" title="Sammens\xE6t en gruppe">+ Ny gruppe</span>')}function yg(i,e){let t=kc(i);return t.length&&Pr(t,e),t}function _g(i){i.length&&(Ie.x=ka(i.reduce((e,t)=>e+t.x,0)/i.length),Ie.z=Ba(i.reduce((e,t)=>e+t.z,0)/i.length))}function Oc(i,e,t){t||We.setGroup(Lt.filter(n=>n.group===i),0),We.setGroup(e,i),On()}var kw=()=>{for(let i=1;i<=9;i++)if(!kc(i).length)return i;return 9};xd.addEventListener("click",i=>{let e=i.target;if(e.dataset.add)return Oc(+e.dataset.add,gn(),!0);if(e.dataset.del)return We.setGroup(Lt.filter(n=>n.group===+e.dataset.del),0),On();if(e.closest("#newgroup"))return vg();let t=e.closest(".chip");t&&yg(+t.dataset.n,i.shiftKey)});xd.addEventListener("dblclick",i=>{let e=i.target.closest(".chip[data-n]");e&&_g(kc(+e.dataset.n))});var Nc=[];function vg(i){let e=Lt.filter(s=>s.alive&&!s.group&&!s.broken),t=gn().filter(s=>!s.broken);i??=t.length&&t.every(s=>!s.group)?"sel":"free",i==="sel"&&!t.length&&(i="free"),Nc=i==="sel"?t:e,Nc.sort((s,r)=>Math.hypot(s.x-Ie.x,s.z-Ie.z)-Math.hypot(r.x-Ie.x,r.z-Ie.z));let n=kw();li.innerHTML=`<b>Ny gruppe</b><select class="src" data-src><option value="free"${i==="free"?" selected":""}>fra soldater uden gruppe (${e.length})</option>`+(t.length?`<option value="sel"${i==="sel"?" selected":""}>fra de valgte soldater (${t.length})</option>`:"")+"</select>"+Object.keys(bs).map(s=>{let r=Nc.filter(o=>o.role===s).length;return`<label>${bs[s].name}<input type="number" data-role="${s}" min="0" max="${r}" value="0"><em>af ${r}</em></label>`}).join("")+`<label>tast<select data-key>${[1,2,3,4,5,6,7,8,9].map(s=>`<option${s===n?" selected":""}>${s}</option>`).join("")}</select><em></em></label><div><button data-ok>Opret</button><button data-cancel>Luk</button></div>`,li.style.display="block",li.querySelector("input").select()}li.addEventListener("change",i=>{i.target.dataset.src!==void 0&&vg(i.target.value)});li.addEventListener("click",i=>{if(i.target.dataset.cancel!==void 0&&(li.style.display="none"),i.target.dataset.ok===void 0)return;let e=[];for(let t of li.querySelectorAll("input")){let n=hn(parseInt(t.value)||0,0,+t.max);e.push(...Nc.filter(s=>s.alive&&s.role===t.dataset.role).slice(0,n))}li.style.display="none",e.length&&(Oc(+li.querySelector("[data-key]").value,e,!1),Pr(e,!1))});li.addEventListener("keydown",i=>{i.code==="Enter"&&li.querySelector("[data-ok]").click(),i.code==="Escape"&&(li.style.display="none"),i.stopPropagation()});li.addEventListener("keyup",i=>i.stopPropagation());var Ss=!1,Ts=(i,e,t)=>{i.querySelector("em").textContent=e,i.classList.toggle("off",!t)},Mg=document.getElementById("pause");function bg(){Ss=!Ss,Ts(Mg,Ss?"til":"fra",Ss)}Mg.addEventListener("click",bg);var ko=1,ng=document.getElementById("tempo");ng.addEventListener("click",()=>{ko=ko===1?2:ko===2?4:1,Ts(ng,ko+"\xD7",ko>1)});var Yt=null,Yn=null,Fa=null,Vo={x:0,y:0},ad={n:0,t:0};Es.addEventListener("contextmenu",i=>i.preventDefault());Es.addEventListener("pointerdown",i=>{Es.setPointerCapture(i.pointerId),i.button===0?Yt={x:i.clientX,y:i.clientY,drag:!1,box:i.shiftKey,anchor:ki(i.clientX,i.clientY)}:i.button===2?Yn={x:i.clientX,y:i.clientY,drag:!1,anchor:ki(i.clientX,i.clientY)}:i.button===1&&(Fa={x:i.clientX,yaw:Ie.wantYaw},i.preventDefault())});Es.addEventListener("pointermove",i=>{if(Vo.x=i.clientX,Vo.y=i.clientY,jt){let e=ki(i.clientX,i.clientY);We.aim(gn(),e?.x,e?.z,jt)}if(Yt){if(Math.hypot(i.clientX-Yt.x,i.clientY-Yt.y)>5&&(Yt.drag=!0),Yt.drag&&Yt.box){let e=Math.min(Yt.x,i.clientX),t=Math.min(Yt.y,i.clientY);Object.assign(ug.style,{display:"block",left:e+"px",top:t+"px",width:Math.abs(i.clientX-Yt.x)+"px",height:Math.abs(i.clientY-Yt.y)+"px"})}else if(Yt.drag&&Yt.anchor){Es.style.cursor="grabbing";let e=ki(i.clientX,i.clientY);e&&(Ie.x=ka(Ie.x+Yt.anchor.x-e.x),Ie.z=Ba(Ie.z+Yt.anchor.z-e.z),zc())}}if(Yn&&(Math.hypot(i.clientX-Yn.x,i.clientY-Yn.y)>5&&(Yn.drag=!0),Yn.drag&&Yn.anchor)){let e=ki(i.clientX,i.clientY);e&&(Ie.x=ka(Ie.x+Yn.anchor.x-e.x),Ie.z=Ba(Ie.z+Yn.anchor.z-e.z),zc())}Fa&&(Ie.wantYaw=Fa.yaw-(i.clientX-Fa.x)*.006)});Es.addEventListener("pointerup",i=>{if(i.button===0&&Yt){if(Es.style.cursor="",jt&&!Yt.drag){let e=ki(i.clientX,i.clientY);e&&Nw(e,i.shiftKey)}else if(!(Yt.drag&&!Yt.box))if(Yt.drag){let e=Math.min(Yt.x,i.clientX),t=Math.max(Yt.x,i.clientX),n=Math.min(Yt.y,i.clientY),s=Math.max(Yt.y,i.clientY);Pr(Lt.filter(r=>{if(!r.alive||r.riding)return!1;let[o,a,l]=ud(r);return l&&o>=e&&o<=t&&a>=n&&a<=s}),i.ctrlKey)}else{let e=null,t=1;for(let n of Lt){if(!n.alive||n.riding)continue;let[s,r]=ud(n),o=Math.hypot(s-i.clientX,r-i.clientY)/(n.isVehicle?hg(n):26);o<t&&(t=o,e=n)}Pr(e?[e]:[],i.shiftKey)}ug.style.display="none",Yt=null}else if(i.button===2&&Yn){if(!Yn.drag&&jt)Ir(null);else if(!Yn.drag){let e=ki(i.clientX,i.clientY),t=gn(),n=t.some(r=>!r.isVehicle)?Lw(i.clientX,i.clientY):null;if(n){let r=We.board(t,n);Rr.textContent=r.sent?`${r.sent} soldater stiger ind${r.left?` \u2013 ${r.left} er der ikke plads til (${ri.seats} pladser)`:""}`:`Vognen er fuld (${ri.seats} pladser)`,setTimeout(()=>{jt||On()},3e3),Yn=null;return}let s=e&&t.length&&!i.shiftKey?We.pickBuilding(Ho.ray.origin,Ho.ray.direction):null;if(s){let r=We.garrison(t,s.b,s.x,s.z);On(),r.left&&(Rr.textContent=r.slots?`Huset har ${r.slots} vinduespladser \u2013 ${r.left} soldater blev udenfor`:"Huset har ingen vinduer at st\xE5 ved",setTimeout(On,3e3))}else e&&Fn.activeAt(e.x,e.z)&&We.order(t,e.x,e.z,i.shiftKey)}Yn=null}else i.button===1&&(Fa=null)});Es.addEventListener("wheel",i=>{i.preventDefault();let e=Math.pow(1.0016,i.deltaY),t=Ie.want;Ie.want=hn(Ie.want*e,Rw,Cw);let n=1-Ie.want/t,s=ki(i.clientX,i.clientY);s&&n>0&&(Ie.x=ka(Ie.x+(s.x-Ie.x)*n),Ie.z=Ba(Ie.z+(s.z-Ie.z)*n))},{passive:!1});var zn=new Set;window.addEventListener("keydown",i=>{zn.add(i.code),i.code==="AltLeft"&&i.preventDefault(),i.code==="Escape"&&(jt?Ir(null):Pr([],!1));let e={KeyG:"mortar",KeyT:"frag",KeyR:"smoke"}[i.code];e&&!i.ctrlKey&&!i.altKey&&Ir(jt===e?null:e);let t={KeyZ:0,KeyX:1,KeyC:2}[i.code];if(t!==void 0&&!i.ctrlKey&&dg(t),i.code==="KeyH"&&gg(),i.code==="KeyU"&&mg(),i.code==="KeyM"&&Sg(),i.code==="KeyP"&&bg(),i.code==="KeyF"){let s=ki(Vo.x,Vo.y);s&&We.face(gn(),s.x,s.z)}let n=/^(Digit|Numpad)([1-9])$/.exec(i.code);if(n){let s=+n[2];if(i.preventDefault(),i.altKey||i.ctrlKey)Oc(s,gn(),!1);else if(i.shiftKey)Oc(s,gn(),!0);else{let r=yg(s,!1),o=performance.now();ad.n===s&&o-ad.t<400&&_g(r),ad={n:s,t:o}}}if(i.code==="KeyA"&&i.ctrlKey&&(i.preventDefault(),Pr(Lt.filter(s=>s.alive),!1)),i.code==="Space"){i.preventDefault();let s=gn()[0]??Lt.find(r=>r.alive);s&&(Ie.x=s.x,Ie.z=s.z)}});window.addEventListener("keyup",i=>zn.delete(i.code));window.addEventListener("blur",()=>zn.clear());window.addEventListener("resize",()=>{xn.setSize(window.innerWidth,window.innerHeight),gd.setSize(),Kt.aspect=window.innerWidth/window.innerHeight,Kt.updateProjectionMatrix()});var yd=document.getElementById("snd");function Sg(){Ts(yd,Fi.toggle()?"til":"fra",Fi.on)}yd.addEventListener("click",Sg);Ts(yd,Fi.on?"til":"fra",Fi.on);var wg=document.getElementById("score"),ig="";function _d(){let i=We.tally(),e=JSON.stringify(i);if(e===ig)return;ig=e;let t=(n,s,r)=>`<span class="${n}"><em>${s}</em><b>${r.alive}</b> tilbage<i>${r.dead} faldne</i>${r.apc+r.apcLost?`<u>PMV ${r.apc}/${r.apc+r.apcLost}</u>`:""}</span>`;wg.innerHTML=t("own","Dine",i.player)+t("foe","Fjenden",i.enemy)}var Eg=document.getElementById("fx"),Tg=()=>{Ts(Eg,ws?"til":"fra",ws),document.getElementById("vignette").style.display=ws?"none":""};Eg.addEventListener("click",()=>{ws=!ws;try{localStorage.setItem("wg-fx",ws?"1":"0")}catch{}Tg()});var dd=document.getElementById("fog");dd.addEventListener("click",()=>{We.state.fog=!We.state.fog,Ts(dd,We.state.fog?"til":"fra",We.state.fog)});var pd=document.getElementById("combat");pd.addEventListener("click",()=>{We.state.combat=!We.state.combat,Ts(pd,We.state.combat?"til":"fra",We.state.combat)});Ts(dd,We.state.fog?"til":"fra",We.state.fog);Ts(pd,We.state.combat?"til":"fra",We.state.combat);Tg();var za=typeof Ut<"u"?Ut:{v:"dev",built:""};{let i=document.getElementById("version");i.textContent=`version ${za.v}`,i.title=za.built?`bygget ${za.built}`:"udviklingsudgave";let e=()=>fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(t=>t.json()).then(t=>{typeof za.v=="number"&&t.v>za.v&&(i.textContent=`version ${t.v} er klar \u2013 klik for at opdatere`,i.classList.add("old"),i.title="Slaget er gemt og forts\xE6tter efter opdateringen",i.onclick=()=>{Va(),location.reload()})}).catch(()=>{});location.protocol.startsWith("http")&&(e(),setInterval(e,12e4))}var Ag=ag;function Va(){if(!Ag)try{localStorage.setItem(Fc,JSON.stringify({counts:ai,cam:{x:Math.round(Ie.x),z:Math.round(Ie.z),dist:Math.round(Ie.dist),yaw:Math.round(Ie.yaw*100)/100},battle:We.save()}))}catch(i){console.warn("Slaget kunne ikke gemmes",i)}}setInterval(Va,5e3);window.addEventListener("pagehide",Va);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Va()});var Cn={x0:0,z0:0,x1:0,z1:0,cx:0,cz:0,dist:0};function Rg(i){Cn.x0=Cn.z0=1/0,Cn.x1=Cn.z1=-1/0;let e=Ie.dist*3;for(let[t,n]of[[0,0],[1,0],[0,1],[1,1],[.5,0],[.5,1]]){let s=ki(t*window.innerWidth,n*window.innerHeight);if(!s||Math.hypot(s.x-Ie.x,s.z-Ie.z)>e){let r=s??new k(Ie.x,0,Ie.z-e),o=r.x-Ie.x,a=r.z-Ie.z,l=Math.hypot(o,a)||1;s=new k(Ie.x+o/l*e,0,Ie.z+a/l*e)}Cn.x0=Math.min(Cn.x0,s.x),Cn.x1=Math.max(Cn.x1,s.x),Cn.z0=Math.min(Cn.z0,s.z),Cn.z1=Math.max(Cn.z1,s.z)}return Cn.cx=Ie.x,Cn.cz=Ie.z,Cn.dist=Ie.dist,Lr.update(Cn,i)}var sg=performance.now(),ld=0,Bw=.05,Hw=1800,Oi=rt.has("gap")?+rt.get("gap"):0;function Cg(i){let e=Math.max(0,(i-sg)/1e3);return sg=i,Ss||(Oi=Math.min(Hw,Oi+e*ko)),e}function Ig(i){let e=performance.now(),t=0;for(;Oi>1e-4&&t<i*8&&(t===0||performance.now()-e<i);){let n=Math.min(Bw,Oi);We.update(n,Ie.dist,Ie.x,Ie.z),Oi-=n,t++}return t}var Ha=document.createElement("div");Ha.className="panel";Ha.style.cssText="top:98px;left:50%;transform:translateX(-50%);display:none;font-size:14px;white-space:nowrap";document.body.appendChild(Ha);var Vw=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;setInterval(()=>{document.hidden&&(Cg(performance.now()),Ig(150))},1e3);function Pg(i){let e=Cg(i),t=Math.min(.05,e),n=Ie.dist*.9*t,s=0,r=0;if(!zn.has("ControlLeft")&&!zn.has("ControlRight")&&((zn.has("KeyW")||zn.has("ArrowUp"))&&(r-=1),(zn.has("KeyS")||zn.has("ArrowDown"))&&(r+=1),(zn.has("KeyA")||zn.has("ArrowLeft"))&&(s-=1),(zn.has("KeyD")||zn.has("ArrowRight"))&&(s+=1)),s||r){let a=Math.cos(Ie.yaw),l=Math.sin(Ie.yaw);Ie.x=ka(Ie.x+(s*a+r*l)*n),Ie.z=Ba(Ie.z+(-s*l+r*a)*n)}zn.has("KeyQ")&&(Ie.wantYaw+=t*1.4),zn.has("KeyE")&&(Ie.wantYaw-=t*1.4);let o=1-Math.exp(-t*12);if(Ie.dist+=(Ie.want-Ie.dist)*o,Ie.yaw+=(Ie.wantYaw-Ie.yaw)*o,zc(),Bo>.003){let a=Bo*Bo*Ie.dist*.011;Kt.position.x+=Math.sin(i*.071)*a,Kt.position.y+=Math.sin(i*.093+1.3)*a*.6,Kt.position.z+=Math.cos(i*.083)*a,Kt.updateMatrixWorld(),Bo*=Math.exp(-t*5)}Iw(),Rg(6),Ss||Oi<=1e-4?We.update(0,Ie.dist,Ie.x,Ie.z):Ig(Oi>1?30:12),Ha.style.display=Oi>2?"":"none",Oi>2&&(Ha.textContent=`Spoler frem til nu \u2026 ${Vw(Oi)} spilletid tilbage`),ld-=t,ld<=0&&(ld=.5,On(),_d()),Fi.listen(Kt.position.x,Kt.position.y,Kt.position.z,(a,l)=>Qi.set(a,1,l).project(Kt).x);{let a=null,l=1/0;if(!Ss)for(let c of We.vehicles){if(!c.alive||!c.g.visible||c.speed<.3)continue;let h=Math.hypot(c.x-Ie.x,c.z-Ie.z);h<l&&(l=h,a={x:c.x,z:c.z,speed:c.speed/ri.speed})}Fi.ambient(a,Ss?null:We.nearestFire())}_f.value=i/1e3,xn.info.reset(),ws?gd.render(t,i/1e3,Ie.dist):xn.render(js,Kt),requestAnimationFrame(Pg)}zc();On();_d();for(let i=0;i<12&&Rg(120)>0;i++);R0().then(i=>We.setModel(i)).catch(i=>console.error("Soldatmodellen kunne ikke indl\xE6ses",i)).finally(()=>{document.getElementById("loading").remove(),requestAnimationFrame(Pg)});window.__game={army:We,nav:Ar,cam:Ie,stats:cg,players:Lt,world:Lr,M:Fn};rt.has("auto")&&setTimeout(()=>{Pr(Lt,!1);let i=We.order(Lt,We.start[0]+parseFloat(rt.get("dx")??"90"),We.start[1]+parseFloat(rt.get("dz")??"-60"));document.title=`moved=${i} stats=${JSON.stringify(cg)} units=${We.units.length}`},300);rt.has("blasts")&&setTimeout(()=>{for(let i=0;i<+rt.get("blasts");i++)We.explode(Ie.x+(Math.random()-.5)*50,Ie.z+(Math.random()-.5)*50)},300);rt.has("kast")&&setTimeout(()=>{let i=We.throwOrder(Lt,We.start[0]+parseFloat(rt.get("dx")??"0"),We.start[1]+parseFloat(rt.get("dz")??"30"),rt.get("kast"));document.title="kast "+JSON.stringify(i)},300);rt.has("moede")&&setTimeout(()=>{let i=+rt.get("moede")||60,e=We.units.filter(n=>n.team==="enemy"),t=+rt.get("mx")||0;e.forEach((n,s)=>{[n.x,n.z]=Ar.nearestFree(We.start[0]+t+(s%12-6)*5+s*7%5,We.start[1]+i+Math.floor(s/12)*6),n.face=n.faceTo=n.baseFace=Math.atan2(-t,-i)}),We.vehicles.filter(n=>n.team==="enemy").forEach((n,s)=>{[n.x,n.z]=Ar.nearestFree(We.start[0]+t+(s-1.5)*14,We.start[1]+i-8),n.face=n.ta=Math.atan2(-t,-i),n.path=null})},200);rt.has("swap")&&setTimeout(()=>{let i=Lt.filter(l=>l.role!=="mortar"),e=i.length>>1,t=i.slice(0,e),n=i.slice(e),s=l=>[l.reduce((c,h)=>c+h.x,0)/l.length,l.reduce((c,h)=>c+h.z,0)/l.length],r=s(t),o=s(n),a=+rt.get("swap");We.order(t,o[0]+a,o[1]),We.order(n,r[0]-a,r[1])},300);rt.has("pmv")&&setTimeout(()=>{let i=md[0],e=Lt.filter(n=>!n.isVehicle).sort((n,s)=>Math.hypot(n.x-i.x,n.z-i.z)-Math.hypot(s.x-i.x,s.z-i.z)).slice(0,10),t=+rt.get("km")||150;+rt.get("pmv")>1?document.title="pmv drive "+We.order([i],i.x+Math.sin(i.face)*t,i.z+Math.cos(i.face)*t)+" path "+(i.path?i.path.length:null):document.title="pmv "+JSON.stringify(We.board(e,i)),rt.has("x")||(Ie.x=i.x,Ie.z=i.z)},300);rt.has("gade")&&setTimeout(()=>{let i=md[0],e=+rt.get("gade")||90,t=Ar.findPath(i.x,i.z,i.x+Math.sin(i.face)*400,i.z+Math.cos(i.face)*400,{road:!0})||[],n=[],s=i.x,r=i.z,o=0;for(let[l,c]of t){let h=Math.hypot(l-s,c-r);for(let u=4;u<h;u+=4)n.push([s+(l-s)*u/h,r+(c-r)*u/h,o+u]);o+=h,s=l,r=c}let a=l=>n.find(c=>c[2]>=l)||n[n.length-1];We.vehicles.filter(l=>l.team==="enemy").forEach((l,c)=>{let h=a(e+c*14);l.x=h[0],l.z=h[1],l.face=l.ta=Math.atan2(i.x-h[0],i.z-h[1]),l.path=null,l.squad=-2,l.think=1e9}),We.units.filter(l=>l.team==="enemy").slice(0,12).forEach((l,c)=>{let h=a(e+8+c*2);[l.x,l.z]=Ar.nearestFree(h[0]+(c%3-1)*2.5,h[1]+c%2*2)}),rt.has("x")||(Ie.x=(i.x+a(e)[0])/2,Ie.z=(i.z+a(e)[1])/2),document.title="gade "+n.length},250);rt.has("lydtest")&&setTimeout(()=>window.dispatchEvent(new Event("pointerdown")),100);var oi=null;rt.has("house")&&setTimeout(()=>{let i=null,e=1/0;for(let n of Lr.buildings){if(!n.o.windows)continue;let s=Math.hypot(n.box.cx-We.start[0],n.box.cz-We.start[1]);s<e&&s>+rt.get("house")&&(e=s,i=n)}let t=We.garrison(Lt.filter(n=>n.role!=="mortar"),i,i.box.cx,i.box.cz+50);oi=i,Ie.x=i.box.cx,Ie.z=i.box.cz,rt.has("burn")&&We.ignite(i,+rt.get("burn")),document.title="house "+JSON.stringify(t)},300);rt.has("debug")&&setTimeout(()=>{let i=parseInt(rt.get("sim")??"0"),e=performance.now(),t="";for(let a=0;a<i;a++)We.update(.05,300,Ie.x,Ie.z),oi&&a===+rt.get("shell")&&(t=JSON.stringify(We.fireMission(Lt,oi.box.cx,oi.box.cz))+" housedBefore="+Lt.filter(l=>l.in).length);let n=Math.round(performance.now()-e);if(rt.has("lydtest")){Fi.listen(Kt.position.x,Kt.position.y,Kt.position.z,()=>.3);for(let a of["rifle","mg","sniper","hmg","boom","frag","thump","whoosh","whistle"])Fi.play(a,Ie.x,Ie.z);Fi.ambient({x:Ie.x,z:Ie.z,speed:.5},{x:Ie.x,z:Ie.z,k:1})}rt.has("keep")&&i&&Va();let s=xn.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=document.createElement("pre");o.id="debug",o.textContent=JSON.stringify({gpu:r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"?",shadowMap:!!fn.shadow.map,mapSize:fn.shadow.map?[fn.shadow.map.width,fn.shadow.map.height]:null,sunPos:fn.position.toArray().map(Math.round),target:fn.target.position.toArray().map(Math.round),tally:We.tally(),score:(_d(),wg.textContent),lyd:Fi.stats(),veh:We.vehicles.map(a=>[a.team[0],Math.round(a.x),Math.round(a.z),a.hp,a.riders.length,a.path?1:0,a.spotted?1:0].join("/")).join(" "),rockets:We.units.reduce((a,l)=>a+l.at,0),ext:hd,calls:xn.info.render.calls,tris:xn.info.render.triangles,world:Lr.stats(),title:document.title,moving:Lt.filter(a=>a.path).length,resumed:lg,saveKB:Math.round((localStorage.getItem(Fc)||"").length/1024),deadP:Lt.filter(a=>!a.alive).length,posHash:Lt.reduce((a,l)=>a+l.x+l.z,0).toFixed(1),craters:0,fireLog:t,house:oi&&{fire:!!oi.fire,burnt:!!oi.burnt,t:oi.fire&&oi.fire.t,char:oi.char,ruin:!!oi.ruin,refs:oi.refs&&oi.refs.length},housed:Lt.filter(a=>a.in).length,shellsLeft:We.units.filter(a=>a.role==="mortar").reduce((a,l)=>a+l.ammo,0),entering:Lt.filter(a=>a.enter).length,simMs:n,foe:(()=>{let a=We.units.filter(l=>l.team==="enemy"&&l.alive);return{alive:a.length,z:Math.round(a.reduce((l,c)=>l+c.z,0)/(a.length||1)),moving:a.filter(l=>l.path).length,fighting:a.filter(l=>l.target).length}})(),state:We.state,broken:We.units.filter(a=>a.broken).length,shocked:We.units.filter(a=>a.alive&&a.shock>.3).length,ghosts:We.units.filter(a=>a.ghost&&a.ghost.visible).length,alive:We.units.filter(a=>a.alive).length,aliveP:Lt.filter(a=>a.alive).length,pos:Lt.map(a=>[Math.round(a.x),Math.round(a.z),a.path?1:0].join("/")).join(" "),firstPlayer:[Lt[0].x,Lt[0].z].map(Math.round),start:We.start}),document.body.appendChild(o),console.log("DEBUG "+o.textContent)},parseFloat(rt.get("debug"))||1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
