(()=>{var km=0,mf=1,Hm=2;var Hd=0,dl=1,pl=2,ni=3,_i=0,En=1,Qt=2,ss=0,xi=1,Ds=2,gf=3,xf=4,Vm=5,Ps=100,Gm=101,Wm=102,Xm=103,qm=104,Ym=200,$m=201,Km=202,Zm=203,bc=204,Ec=205,Jm=206,jm=207,Qm=208,eg=209,tg=210,ng=211,ig=212,sg=213,rg=214,wc=0,Tc=1,Ac=2,_r=3,Rc=4,Cc=5,Ic=6,Pc=7,Vd=0,og=1,ag=2,rs=0,lg=1,cg=2,hg=3,qh=4,ug=5,fg=6,dg=7,_f="attached",pg="detached",Gd=300,yr=301,vr=302,Lc=303,Dc=304,ml=306,cn=1e3,Di=1001,xo=1002,ln=1003,Yh=1004;var fr=1005;var an=1006,ho=1007;var gi=1008;var Fi=1009,Wd=1010,Xd=1011,_o=1012,$h=1013,Ns=1014,ri=1015,Lo=1016,Kh=1017,Zh=1018,Mr=1020,qd=35902,Yd=1021,$d=1022,bn=1023,Kd=1024,Zd=1025,mr=1026,Sr=1027,Jh=1028,jh=1029,Jd=1030,Qh=1031;var eu=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,Nc=35840,Uc=35841,Oc=35842,Fc=35843,zc=36196,Bc=37492,kc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,$c=37815,Kc=37816,Zc=37817,Jc=37818,jc=37819,Qc=37820,eh=37821,Da=36492,th=36494,nh=36495,jd=36283,ih=36284,sh=36285,rh=36286;var br=2300,Er=2301,Hl=2302,yf=2400,vf=2401,Mf=2402,mg=2500;var Qd=0,gl=1,Do=2,gg=3200,xg=3201;var ep=0,_g=1,ts="",Mt="srgb",hn="srgb-linear",xl="linear",At="srgb";var Ys=7680;var Sf=519,yg=512,vg=513,Mg=514,tp=515,Sg=516,bg=517,Eg=518,wg=519,oh=35044,np=35048;var bf="300 es",Ni=2e3,Na=2001,os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,uo=Math.PI/180,wr=180/Math.PI;function Gn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function Tg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ag(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Rg(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Cg(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function Ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Ng(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(Ef=i);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Og(i){return i*uo}function Fg(i){return i*wr}function zg(i){return(i&i-1)===0&&i!==0}function Bg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ip={DEG2RAD:uo,RAD2DEG:wr,generateUUID:Gn,clamp:jt,euclideanModulo:tu,mapLinear:Tg,inverseLerp:Ag,lerp:fo,damp:Rg,pingpong:Cg,smoothstep:Ig,smootherstep:Pg,randInt:Lg,randFloat:Dg,randFloatSpread:Ng,seededRandom:Ug,degToRad:Og,radToDeg:Fg,isPowerOfTwo:zg,ceilPowerOfTwo:Bg,floorPowerOfTwo:kg,setQuaternionFromProperEuler:Hg,normalize:wt,denormalize:si},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],E=s[1],S=s[4],v=s[7],U=s[2],T=s[5],A=s[8];return r[0]=o*x+a*E+l*U,r[3]=o*g+a*S+l*T,r[6]=o*p+a*v+l*A,r[1]=c*x+h*E+u*U,r[4]=c*g+h*S+u*T,r[7]=c*p+h*v+u*A,r[2]=f*x+d*E+m*U,r[5]=f*g+d*S+m*T,r[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new ft;function sp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vg(){let i=yo("canvas");return i.style.display="block",i}var wf={};function lo(i){i in wf||(wf[i]=!0,console.warn(i))}function Gg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xt={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?xl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tf=[.64,.33,.3,.6,.15,.06],Af=[.2126,.7152,.0722],Rf=[.3127,.329],Cf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[hn]:{primaries:Tf,whitePoint:Rf,transfer:xl,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:Af,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:Tf,whitePoint:Rf,transfer:At,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:Af,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var $s,ah=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=yo("canvas")),$s.width=e.width,$s.height=e.height;let n=$s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yg=0,en=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=an,o=gi,a=bn,l=Fi,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Gn(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Gd;en.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,U=(p+1)/2,T=(h+f)/4,A=(u+x)/4,P=(m+g)/4;return S>v&&S>U?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=A/r,s=P/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let U=Math.sqrt(S),T=Math.atan2(U,p*E);g=Math.sin(g*T)/U,a=Math.sin(a*T)/U}let v=a*E;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new D,Pf=new _n,Wn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),Jo.subVectors(this.max,Jr),Ks.subVectors(e.a,Jr),Zs.subVectors(e.b,Jr),Js.subVectors(e.c,Jr),Ki.subVectors(Zs,Ks),Zi.subVectors(Js,Zs),Es.subVectors(Ks,Js);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-Es.z,Es.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,Es.z,0,-Es.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-Es.y,Es.x,0];return!Xl(t,Ks,Zs,Js,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Ks,Zs,Js,Jo))?!1:(jo.crossVectors(Ki,Zi),t=[jo.x,jo.y,jo.z],Xl(t,Ks,Zs,Js,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,Zo=new Wn,Ks=new D,Zs=new D,Js=new D,Ki=new D,Zi=new D,Es=new D,Jr=new D,Jo=new D,jo=new D,ws=new D;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $g=new Wn,jr=new D,ql=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$g.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(ql)),this.expandByPoint(jr.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new D,Yl=new D,Qo=new D,Ji=new D,$l=new D,ea=new D,Kl=new D,Us=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yl.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Yl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qo),a=Ji.dot(this.direction),l=-Ji.dot(Qo),c=Ji.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(Qo,f),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){$l.subVectors(t,e),ea.subVectors(n,e),Kl.crossVectors($l,ea);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(ea.crossVectors(Ji,ea));if(l<0)return null;let c=a*this.direction.dot($l.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Zg)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ji.crossVectors(n,Ln),ji.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ji.crossVectors(n,Ln)),ji.normalize(),ta.crossVectors(Ln,ji),s[0]=ji.x,s[4]=ta.x,s[8]=Ln.x,s[1]=ji.y,s[5]=ta.y,s[9]=Ln.y,s[2]=ji.z,s[6]=ta.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],S=n[7],v=n[11],U=n[15],T=s[0],A=s[4],P=s[8],w=s[12],M=s[1],I=s[5],H=s[9],B=s[13],O=s[2],G=s[6],Y=s[10],fe=s[14],se=s[3],Se=s[7],Ce=s[11],be=s[15];return r[0]=o*T+a*M+l*O+c*se,r[4]=o*A+a*I+l*G+c*Se,r[8]=o*P+a*H+l*Y+c*Ce,r[12]=o*w+a*B+l*fe+c*be,r[1]=h*T+u*M+f*O+d*se,r[5]=h*A+u*I+f*G+d*Se,r[9]=h*P+u*H+f*Y+d*Ce,r[13]=h*w+u*B+f*fe+d*be,r[2]=m*T+x*M+g*O+p*se,r[6]=m*A+x*I+g*G+p*Se,r[10]=m*P+x*H+g*Y+p*Ce,r[14]=m*w+x*B+g*fe+p*be,r[3]=E*T+S*M+v*O+U*se,r[7]=E*A+S*I+v*G+U*Se,r[11]=E*P+S*H+v*Y+U*Ce,r[15]=E*w+S*B+v*fe+U*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,S=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,U=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=t*E+n*S+s*v+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=E*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=S*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=U*A,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,E=l*c,S=l*h,v=l*u,U=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*U,s[1]=(d+v)*U,s[2]=(m-S)*U,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(m+S)*A,s[9]=(g-E)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,h=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===Ni)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Na)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ni){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,m,x;if(a===Ni)m=(o+r)*u,x=-2*u;else if(a===Na)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new D,ei=new at,Kg=new D(0,0,0),Zg=new D(1,1,1),ji=new D,ta=new D,Ln=new D,Lf=new at,Df=new _n,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jg=0,Nf=new D,Qs=new _n,Ci=new at,na=new D,Qr=new D,jg=new D,Qg=new _n,Uf=new D(1,0,0),Of=new D(0,1,0),Ff=new D(0,0,1),zf={type:"added"},e0={type:"removed"},er={type:"childadded",child:null},Zl={type:"childremoved",child:null},zt=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new yi,n=new _n,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new ft}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Of,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Of,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Qr,na,this.up):Ci.lookAt(na,Qr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new D(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new D,Ii=new D,Jl=new D,Pi=new D,tr=new D,nr=new D,Bf=new D,jl=new D,Ql=new D,ec=new D,tc=new St,nc=new St,ic=new St,ns=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ii.subVectors(n,t),Jl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ii),l=ti.dot(Jl),c=Ii.dot(Ii),h=Ii.dot(Jl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ii.subVectors(e,t),ti.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ti.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),nr.subVectors(r,n),jl.subVectors(e,n);let l=tr.dot(jl),c=nr.dot(jl);if(l<=0&&c<=0)return t.copy(n);Ql.subVectors(e,s);let h=tr.dot(Ql),u=nr.dot(Ql);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(tr,o);ec.subVectors(e,r);let d=tr.dot(ec),m=nr.dot(ec);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(nr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Bf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Bf,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=tu(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sc(o,r,e+1/3),this.g=sc(o,r,e),this.b=sc(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return xt.fromWorkingColorSpace(on.copy(this),e),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Mt){xt.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(ia);let n=fo(Qi.h,ia.h,t),s=fo(Qi.s,ia.s,t),r=fo(Qi.l,ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ke;Ke.NAMES=rp;var t0=0,wn=class extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Gn(),this.name="",this.blending=xi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new D,sa=new we,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oh&&(e.usage=this.usage),e}};var Fa=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var za=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},n0=0,Vn=new at,rc=new zt,ir=new D,Dn=new Wn,eo=new Wn,Jt=new D,Rt=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?za:Fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Dn.min,eo.min),Dn.expandByPoint(Jt),Jt.addVectors(Dn.max,eo.max),Dn.expandByPoint(Jt)):(Dn.expandByPoint(eo.min),Dn.expandByPoint(eo.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),Jt.add(ir)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,u=new D,f=new we,d=new we,m=new we,x=new D,g=new D;function p(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[P].add(x),a[w].add(x),a[M].add(x),l[P].add(g),l[w].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,w=E.length;P<w;++P){let M=E[P],I=M.start,H=M.count;for(let B=I,O=I+H;B<O;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new D,v=new D,U=new D,T=new D;function A(P){U.fromBufferAttribute(s,P),T.copy(U);let w=a[P];S.copy(w),S.sub(U.multiplyScalar(U.dot(w))).normalize(),v.crossVectors(T,w);let I=v.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,w=E.length;P<w;++P){let M=E[P],I=M.start,H=M.count;for(let B=I,O=I+H;B<O;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new at,Ts=new Us,ra=new Nn,Hf=new D,oa=new D,aa=new D,la=new D,oc=new D,ca=new D,Vf=new D,ha=new D,ct=class extends zt{constructor(e=new Rt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oc.fromBufferAttribute(u,e),o?ca.addScaledVector(oc,h):ca.addScaledVector(oc.sub(t),h))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(ra.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ra,Hf)===null||Ts.origin.distanceToSquared(Hf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,U=S;v<U;v+=3){let T=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);s=ua(this,p,e,n,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=ua(this,o,e,n,c,h,u,E,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,U=S;v<U;v+=3){let T=v,A=v+1,P=v+2;s=ua(this,p,e,n,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=g,S=g+1,v=g+2;s=ua(this,o,e,n,c,h,u,E,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function i0(i,e,t,n,s,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let h=i0(i,e,t,n,oa,aa,la,Vf);if(h){let u=new D;ns.getBarycoord(Vf,oa,aa,la,u),s&&(h.uv=ns.getInterpolatedAttribute(s,a,l,c,u,new we)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new we)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ns.getNormal(oa,aa,la,f.normal),h.face=f,h.barycoord=u}return h}var tn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function m(x,g,p,E,S,v,U,T,A,P,w){let M=v/A,I=U/P,H=v/2,B=U/2,O=T/2,G=A+1,Y=P+1,fe=0,se=0,Se=new D;for(let Ce=0;Ce<Y;Ce++){let be=Ce*I-B;for(let ze=0;ze<G;ze++){let Ye=ze*M-H;Se[x]=Ye*E,Se[g]=be*S,Se[p]=O,c.push(Se.x,Se.y,Se.z),Se[x]=0,Se[g]=0,Se[p]=T>0?1:-1,h.push(Se.x,Se.y,Se.z),u.push(ze/A),u.push(1-Ce/P),fe+=1}}for(let Ce=0;Ce<P;Ce++)for(let be=0;be<A;be++){let ze=f+be+G*Ce,Ye=f+be+G*(Ce+1),re=f+(be+1)+G*(Ce+1),F=f+(be+1)+G*Ce;l.push(ze,Ye,F),l.push(Ye,re,F),se+=6}a.addGroup(d,se,w),d+=se,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function op(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var r0={clone:Tr,merge:xn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ba=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new D,Gf=new we,Wf=new we,qt=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Wf),t.subVectors(Wf,Gf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,hh=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new qt(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new qt(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new qt(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new qt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new qt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ka=class extends en{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:yr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uh=class extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ss});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=an),new hh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ac=new D,l0=new D,c0=new ft,ii=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(l0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c0.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Nn,fa=new D,Mo=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],E=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,g-d,v-p).normalize(),n[1].setComponents(l+r,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+E).normalize(),n[3].setComponents(l-o,f-h,g-m,v-E).normalize(),n[4].setComponents(l-a,f-u,g-x,v-S).normalize(),t===Ni)n[5].setComponents(l+a,f+u,g+x,v+S).normalize();else if(t===Na)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ap(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function h0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-E,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let S=E+c*p,v=E+c*(p+1),U=E+1+c*(p+1),T=E+1+c*p;d.push(S,v,T),d.push(v,U,T)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,N_=`#define STANDARD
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
}`,U_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,F_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,V_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:x0,aomap_pars_fragment:_0,batching_pars_vertex:y0,batching_vertex:v0,begin_vertex:M0,beginnormal_vertex:S0,bsdfs:b0,iridescence_fragment:E0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:I0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:D0,common:N0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:O0,displacementmap_pars_vertex:F0,displacementmap_vertex:z0,emissivemap_fragment:B0,emissivemap_pars_fragment:k0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:ix,envmap_vertex:Y0,fog_vertex:$0,fog_pars_vertex:K0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:fx,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:_x,map_particle_fragment:yx,map_particle_pars_fragment:vx,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:Sx,morphinstance_vertex:bx,morphcolor_vertex:Ex,morphnormal_vertex:wx,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Ix,normal_pars_vertex:Px,normal_vertex:Lx,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Fx,opaque_fragment:zx,packing:Bx,premultiplied_alpha_fragment:kx,project_vertex:Hx,dithering_fragment:Vx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Yx,shadowmap_vertex:$x,shadowmask_pars_fragment:Kx,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:jx,skinnormal_vertex:Qx,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:r_,uv_pars_fragment:o_,uv_pars_vertex:a_,uv_vertex:l_,worldpos_vertex:c_,background_vert:h_,background_frag:u_,backgroundCube_vert:f_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:x_,distanceRGBA_vert:__,distanceRGBA_frag:y_,equirect_vert:v_,equirect_frag:M_,linedashed_vert:S_,linedashed_frag:b_,meshbasic_vert:E_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:R_,meshmatcap_frag:C_,meshnormal_vert:I_,meshnormal_frag:P_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:N_,meshphysical_frag:U_,meshtoon_vert:O_,meshtoon_frag:F_,points_vert:z_,points_frag:B_,shadow_vert:k_,shadow_frag:H_,sprite_vert:V_,sprite_frag:G_},ke={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},mi={basic:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:xn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:xn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:xn([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:xn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:xn([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:xn([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:xn([ke.common,ke.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:xn([ke.lights,ke.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};mi.physical={uniforms:xn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var da={r:0,b:0,g:0},Rs=new yi,W_=new at;function X_(i,e,t,n,s,r,o){let a=new Ke(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function x(E){let S=!1,v=m(E);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,S){let v=m(S);v&&(v.isCubeTexture||v.mapping===ml)?(h===void 0&&(h=new ct(new tn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Tr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(S.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(Rs)),h.material.toneMapped=xt.getTransfer(v.colorSpace)!==At,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ct(new qn(2,2),new Xn({name:"BackgroundMaterial",uniforms:Tr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,S){E.getRGB(da,op(i)),n.buffers.color.setClear(da.r,da.g,da.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:x,addToRenderList:g}}function q_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,H,B,O){let G=!1,Y=u(B,H,I);r!==Y&&(r=Y,c(r.object)),G=d(M,B,H,O),G&&m(M,B,H,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(M,I,H,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,H){let B=H.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let G=O[I.id];G===void 0&&(G={},O[I.id]=G);let Y=G[B];return Y===void 0&&(Y=f(l()),G[B]=Y),Y}function f(M){let I=[],H=[],B=[];for(let O=0;O<t;O++)I[O]=0,H[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,I,H,B){let O=r.attributes,G=I.attributes,Y=0,fe=H.getAttributes();for(let se in fe)if(fe[se].location>=0){let Ce=O[se],be=G[se];if(be===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(be=M.instanceColor)),Ce===void 0||Ce.attribute!==be||be&&Ce.data!==be.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function m(M,I,H,B){let O={},G=I.attributes,Y=0,fe=H.getAttributes();for(let se in fe)if(fe[se].location>=0){let Ce=G[se];Ce===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(Ce=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(Ce=M.instanceColor));let be={};be.attribute=Ce,Ce&&Ce.data&&(be.data=Ce.data),O[se]=be,Y++}r.attributes=O,r.attributesNum=Y,r.index=B}function x(){let M=r.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let H=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;H[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),O[M]!==I&&(i.vertexAttribDivisor(M,I),O[M]=I)}function E(){let M=r.newAttributes,I=r.enabledAttributes;for(let H=0,B=I.length;H<B;H++)I[H]!==M[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function S(M,I,H,B,O,G,Y){Y===!0?i.vertexAttribIPointer(M,I,H,O,G):i.vertexAttribPointer(M,I,H,B,O,G)}function v(M,I,H,B){x();let O=B.attributes,G=H.getAttributes(),Y=I.defaultAttributeValues;for(let fe in G){let se=G[fe];if(se.location>=0){let Se=O[fe];if(Se===void 0&&(fe==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),fe==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),Se!==void 0){let Ce=Se.normalized,be=Se.itemSize,ze=e.get(Se);if(ze===void 0)continue;let Ye=ze.buffer,re=ze.type,F=ze.bytesPerElement,ae=re===i.INT||re===i.UNSIGNED_INT||Se.gpuType===$h;if(Se.isInterleavedBufferAttribute){let he=Se.data,Ee=he.stride,ve=Se.offset;if(he.isInstancedInterleavedBuffer){for(let ge=0;ge<se.locationSize;ge++)p(se.location+ge,he.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<se.locationSize;ge++)g(se.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let ge=0;ge<se.locationSize;ge++)S(se.location+ge,be/se.locationSize,re,Ce,Ee*F,(ve+be/se.locationSize*ge)*F,ae)}else{if(Se.isInstancedBufferAttribute){for(let he=0;he<se.locationSize;he++)p(se.location+he,Se.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let he=0;he<se.locationSize;he++)g(se.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let he=0;he<se.locationSize;he++)S(se.location+he,be/se.locationSize,re,Ce,be*F,be/se.locationSize*he*F,ae)}}else if(Y!==void 0){let Ce=Y[fe];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(se.location,Ce);break;case 3:i.vertexAttrib3fv(se.location,Ce);break;case 4:i.vertexAttrib4fv(se.location,Ce);break;default:i.vertexAttrib1fv(se.location,Ce)}}}}E()}function U(){P();for(let M in n){let I=n[M];for(let H in I){let B=I[H];for(let O in B)h(B[O].object),delete B[O];delete I[H]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let H in I){let B=I[H];for(let O in B)h(B[O].object),delete B[O];delete I[H]}delete n[M.id]}function A(M){for(let I in n){let H=n[I];if(H[M.id]===void 0)continue;let B=H[M.id];for(let O in B)h(B[O].object),delete B[O];delete H[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Y_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Fi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:U,maxSamples:T}}function K_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,S=E*4,v=p.clippingState||null;l.value=v,v=h(m,f,S,d);for(let U=0;U!==S;++U)v[U]=t[U];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Z_(i){let e=new WeakMap;function t(o,a){return a===Lc?o.mapping=yr:a===Dc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ar=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dr=4,Xf=[.125,.215,.35,.446,.526,.582],Ls=20,lc=new Ar,qf=new Ke,cc=null,hc=0,uc=0,fc=!1,Is=(1+Math.sqrt(5))/2,or=1/Is,Yf=[new D(-Is,or,0),new D(Is,or,0),new D(-or,0,Is),new D(or,0,Is),new D(0,Is,-or),new D(0,Is,or),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=fc,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Lo,format:bn,colorSpace:hn,depthBuffer:!1},s=$f(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J_(r)),this._blurMaterial=j_(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,n,s){let a=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(qf),h.toneMapping=rs,h.autoClear=!1;let d=new Bt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new ct(new tn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(qf),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;pa(s,E*S,p>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===yr||e.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yf[(s-r-1)%Yf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ct(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let p=[],E=0;for(let A=0;A<Ls;++A){let P=A/x,w=Math.exp(-P*P/2);p.push(w),A===0?E+=w:A<g&&(E+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;let v=this._sizeLods[s],U=3*v*(s>S-dr?s-S+dr:0),T=4*(this._cubeSize-v);pa(t,U,T,3*v,2*v),l.setRenderTarget(t),l.render(u,lc)}};function J_(i){let e=[],t=[],n=[],s=i,r=i-dr+1+Xf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-dr?l=Xf[o-i+dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*d),S=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];E.set(w,x*m*T),S.set(f,g*m*T);let M=[T,T,T,T,T,T];v.set(M,p*m*T)}let U=new Rt;U.setAttribute("position",new Ft(E,x)),U.setAttribute("uv",new Ft(S,g)),U.setAttribute("faceIndex",new Ft(v,p)),e.push(U),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $f(i,e,t){let n=new zi(i,e,t);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function j_(i,e,t){let n=new Float32Array(Ls),s=new D(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Kf(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Zf(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function nu(){return`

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
	`}function Q_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Lc||l===Dc,h=l===yr||l===vr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ha(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ha(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let S=0,v=E.length;S<v;S+=3){let U=E[S+0],T=E[S+1],A=E[S+2];f.push(U,T,T,A,A,U)}}else if(m!==void 0){let E=m.array;x=m.version;for(let S=0,v=E.length/3-1;S<v;S+=3){let U=S+0,T=S+1,A=S+2;f.push(U,T,T,A,A,U)}}else return;let g=new(sp(f)?za:Fa)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ny(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,U=1;v>e.maxTextureSize&&(U=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*U*4*u),A=new Oa(T,v,U,u);A.type=ri,A.needsUpdate=!0;let P=S*4;for(let M=0;M<u;M++){let I=g[M],H=p[M],B=E[M],O=v*U*4*M;for(let G=0;G<I.count;G++){let Y=G*P;d===!0&&(s.fromBufferAttribute(I,G),T[O+Y+0]=s.x,T[O+Y+1]=s.y,T[O+Y+2]=s.z,T[O+Y+3]=0),m===!0&&(s.fromBufferAttribute(H,G),T[O+Y+4]=s.x,T[O+Y+5]=s.y,T[O+Y+6]=s.z,T[O+Y+7]=0),x===!0&&(s.fromBufferAttribute(B,G),T[O+Y+8]=s.x,T[O+Y+9]=s.y,T[O+Y+10]=s.z,T[O+Y+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new we(v,U)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ry(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Va=class extends en{constructor(e,t,n,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mr&&(n=Ns),n===void 0&&h===Sr&&(n=Mr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lp=new en,Jf=new Va(1,1),cp=new Oa,hp=new ch,up=new ka,jf=[],Qf=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),$t(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),$t(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),$t(t,n)}}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=tp,r=Jf):r=lp,t.setTexture2D(e||r,s)}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cp,s)}function wy(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(i,e){i.uniform1fv(this.addr,e)}function Ay(i,e){let t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function Ry(i,e){let t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function Cy(i,e){let t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function Iy(i,e){let t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Py(i,e){let t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ly(i,e){let t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function Uy(i,e){i.uniform3iv(this.addr,e)}function Oy(i,e){i.uniform4iv(this.addr,e)}function Fy(i,e){i.uniform1uiv(this.addr,e)}function zy(i,e){i.uniform2uiv(this.addr,e)}function By(i,e){i.uniform3uiv(this.addr,e)}function ky(i,e){i.uniform4uiv(this.addr,e)}function Hy(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lp,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hp,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||up,r[o])}function Wy(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cp,r[o])}function Xy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return Fy;case 36294:return zy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(t,c===void 0?new fh(a,i,e):new dh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ph(a),id(t,u)),t=u}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yy=37297,$y=0;function Ky(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rd=new ft;function Zy(i){xt._getMatrix(rd,xt.workingColorSpace,i);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case xl:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ky(i.getShaderSource(e),o)}else return s}function Jy(i,e){let t=Zy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jy(i,e){let t;switch(e){case lg:t="Linear";break;case cg:t="Reinhard";break;case hg:t="Cineon";break;case qh:t="ACESFilmic";break;case fg:t="AgX";break;case dg:t="Neutral";break;case ug:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new D;function Qy(){xt.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function co(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(iv,rv)}var sv=new Map;function rv(i,e){let t=dt[e];if(t===void 0){let n=sv.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(ov,av)}function av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function lv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case vr:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(e="ENVMAP_MODE_REFRACTION"),e}function uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vd:e="ENVMAP_BLENDING_MULTIPLY";break;case og:e="ENVMAP_BLENDING_MIX";break;case ag:e="ENVMAP_BLENDING_ADD";break}return e}function fv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lv(t),c=cv(t),h=hv(t),u=uv(t),f=fv(t),d=ev(t),m=tv(r),x=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`)):(g=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?dt.tonemapping_pars_fragment:"",t.toneMapping!==rs?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=mh(o),o=ad(o,t),o=ld(o,t),a=mh(a),a=ad(a,t),a=ld(a,t),o=cd(o),a=cd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+g+o,v=E+p+a,U=sd(s,s.VERTEX_SHADER,S),T=sd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,U),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(U).trim(),O=s.getShaderInfoLog(T).trim(),G=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,T);else{let fe=od(s,U,"vertex"),se=od(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+fe+`
`+se)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||O==="")&&(Y=!1);Y&&(I.diagnostics={runnable:G,programLog:H,vertexShader:{log:B,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(U),s.deleteShader(T),P=new xr(s,x),w=nv(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Yy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=T,this}var pv=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(i,e,t,n,s,r,o){let a=new vo,l=new gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,I,H,B){let O=H.fog,G=B.geometry,Y=w.isMeshStandardMaterial?H.environment:null,fe=(w.isMeshStandardMaterial?t:e).get(w.envMap||Y),se=fe&&fe.mapping===ml?fe.image.height:null,Se=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=Ce!==void 0?Ce.length:0,ze=0;G.morphAttributes.position!==void 0&&(ze=1),G.morphAttributes.normal!==void 0&&(ze=2),G.morphAttributes.color!==void 0&&(ze=3);let Ye,re,F,ae;if(Se){let mt=mi[Se];Ye=mt.vertexShader,re=mt.fragmentShader}else Ye=w.vertexShader,re=w.fragmentShader,l.update(w),F=l.getVertexShaderID(w),ae=l.getFragmentShaderID(w);let he=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),ve=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,Ve=!!w.map,K=!!w.matcap,pe=!!fe,L=!!w.aoMap,Me=!!w.lightMap,de=!!w.bumpMap,Q=!!w.normalMap,W=!!w.displacementMap,ne=!!w.emissiveMap,ie=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,z=w.clearcoat>0,te=w.dispersion>0,X=w.iridescence>0,q=w.sheen>0,me=w.transmission>0,ue=b&&!!w.anisotropyMap,Ae=z&&!!w.clearcoatMap,Oe=z&&!!w.clearcoatNormalMap,xe=z&&!!w.clearcoatRoughnessMap,De=X&&!!w.iridescenceMap,Xe=X&&!!w.iridescenceThicknessMap,Be=q&&!!w.sheenColorMap,Te=q&&!!w.sheenRoughnessMap,st=!!w.specularMap,et=!!w.specularColorMap,Qe=!!w.specularIntensityMap,V=me&&!!w.transmissionMap,Ie=me&&!!w.thicknessMap,ce=!!w.gradientMap,_e=!!w.alphaMap,Fe=w.alphaTest>0,Ne=!!w.alphaHash,tt=!!w.extensions,ht=rs;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ct={shaderID:Se,shaderType:w.type,shaderName:w.name,vertexShader:Ye,fragmentShader:re,defines:w.defines,customVertexShaderID:F,customFragmentShaderID:ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:ve,instancingColor:ve&&B.instanceColor!==null,instancingMorph:ve&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:hn,alphaToCoverage:!!w.alphaToCoverage,map:Ve,matcap:K,envMap:pe,envMapMode:pe&&fe.mapping,envMapCubeUVHeight:se,aoMap:L,lightMap:Me,bumpMap:de,normalMap:Q,displacementMap:f&&W,emissiveMap:ne,normalMapObjectSpace:Q&&w.normalMapType===_g,normalMapTangentSpace:Q&&w.normalMapType===ep,metalnessMap:ie,roughnessMap:C,anisotropy:b,anisotropyMap:ue,clearcoat:z,clearcoatMap:Ae,clearcoatNormalMap:Oe,clearcoatRoughnessMap:xe,dispersion:te,iridescence:X,iridescenceMap:De,iridescenceThicknessMap:Xe,sheen:q,sheenColorMap:Be,sheenRoughnessMap:Te,specularMap:st,specularColorMap:et,specularIntensityMap:Qe,transmission:me,transmissionMap:V,thicknessMap:Ie,gradientMap:ce,opaque:w.transparent===!1&&w.blending===xi&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:Fe,alphaHash:Ne,combine:w.combine,mapUv:Ve&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:Me&&x(w.lightMap.channel),bumpMapUv:de&&x(w.bumpMap.channel),normalMapUv:Q&&x(w.normalMap.channel),displacementMapUv:W&&x(w.displacementMap.channel),emissiveMapUv:ne&&x(w.emissiveMap.channel),metalnessMapUv:ie&&x(w.metalnessMap.channel),roughnessMapUv:C&&x(w.roughnessMap.channel),anisotropyMapUv:ue&&x(w.anisotropyMap.channel),clearcoatMapUv:Ae&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(w.sheenRoughnessMap.channel),specularMapUv:st&&x(w.specularMap.channel),specularColorMapUv:et&&x(w.specularColorMap.channel),specularIntensityMapUv:Qe&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:Ie&&x(w.thicknessMap.channel),alphaMapUv:_e&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Q||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Ve||_e),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ve&&w.map.isVideoTexture===!0&&xt.getTransfer(w.map.colorSpace)===At,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&xt.getTransfer(w.emissiveMap.colorSpace)===At,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qt,flipSided:w.side===En,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:tt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&w.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(E(M,w),S(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],I;if(M){let H=mi[M];I=r0.clone(H.uniforms)}else I=w.uniforms;return I}function U(w,M){let I;for(let H=0,B=h.length;H<B;H++){let O=h[H];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new dv(i,M,w,r),h.push(I)),I}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:U,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function gv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||xv),n.length>1&&n.sort(f||ud),s.length>1&&s.sort(f||ud)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fd,i.set(n,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ke};break;case"SpotLight":t={position:new D,direction:new D,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bv(i){let e=new yv,t=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,E=0,S=0,v=0,U=0,T=0,A=0;c.sort(Sv);for(let w=0,M=c.length;w<M;w++){let I=c[w],H=I.color,B=I.intensity,O=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*B,u+=H.g*B,f+=H.b*B;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],B);A++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let fe=I.shadow,se=t.get(I);se.shadowIntensity=fe.intensity,se.shadowBias=fe.bias,se.shadowNormalBias=fe.normalBias,se.shadowRadius=fe.radius,se.shadowMapSize=fe.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=Y,d++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(H).multiplyScalar(B),Y.distance=O,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;let fe=I.shadow;if(I.map&&(n.spotLightMap[U]=I.map,U++,fe.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=fe.matrix,I.castShadow){let se=t.get(I);se.shadowIntensity=fe.intensity,se.shadowBias=fe.bias,se.shadowNormalBias=fe.normalBias,se.shadowRadius=fe.radius,se.shadowMapSize=fe.mapSize,n.spotShadow[x]=se,n.spotShadowMap[x]=G,v++}x++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(H).multiplyScalar(B),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=Y,g++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let fe=I.shadow,se=t.get(I);se.shadowIntensity=fe.intensity,se.shadowBias=fe.bias,se.shadowNormalBias=fe.normalBias,se.shadowRadius=fe.radius,se.shadowMapSize=fe.mapSize,se.shadowCameraNear=fe.camera.near,se.shadowCameraFar=fe.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(B),Y.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=Y,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==U||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=U,P.numLightProbes=A,n.version=Mv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function dd(i){let e=new bv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ev(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dd(i),e.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _h=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(i,e,t){let n=new Mo,s=new we,r=new we,o=new St,a=new _h({depthPacking:xg}),l=new yh,c={},h=t.maxTextureSize,u={[_i]:En,[En]:_i,[Qt]:Qt},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ss),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=p!==ni&&this.type===ni,O=p===ni&&this.type!==ni;for(let G=0,Y=T.length;G<Y;G++){let fe=T[G],se=fe.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let Se=se.getFrameExtents();if(s.multiply(Se),r.copy(se.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Se.x),s.x=r.x*Se.x,se.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Se.y),s.y=r.y*Se.y,se.mapSize.y=r.y)),se.map===null||B===!0||O===!0){let be=this.type!==ni?{minFilter:ln,magFilter:ln}:{};se.map!==null&&se.map.dispose(),se.map=new zi(s.x,s.y,be),se.map.texture.name=fe.name+".shadowMap",se.camera.updateProjectionMatrix()}i.setRenderTarget(se.map),i.clear();let Ce=se.getViewportCount();for(let be=0;be<Ce;be++){let ze=se.getViewport(be);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),H.viewport(o),se.updateMatrices(fe,be),n=se.getFrustum(),v(A,P,se.camera,fe,this.type)}se.isPointLightShadow!==!0&&this.type===ni&&E(se,P),se.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,I)};function E(T,A){let P=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,x,null)}function S(T,A,P,w){let M=null,I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=M.uuid,B=A.uuid,O=c[H];O===void 0&&(O={},c[H]=O);let G=O[B];G===void 0&&(G=M.clone(),O[B]=G,A.addEventListener("dispose",U)),M=G}if(M.visible=A.visible,M.wireframe=A.wireframe,w===ni?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=P}return M}function v(T,A,P,w,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ni)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let B=e.update(T),O=T.material;if(Array.isArray(O)){let G=B.groups;for(let Y=0,fe=G.length;Y<fe;Y++){let se=G[Y],Se=O[se.materialIndex];if(Se&&Se.visible){let Ce=S(T,Se,w,M);T.onBeforeShadow(i,T,A,P,B,Ce,se),i.renderBufferDirect(P,null,B,Ce,T,se),T.onAfterShadow(i,T,A,P,B,Ce,se)}}}else if(O.visible){let G=S(T,O,w,M);T.onBeforeShadow(i,T,A,P,B,G,null),i.renderBufferDirect(P,null,B,G,T,null),T.onAfterShadow(i,T,A,P,B,G,null)}}let H=T.children;for(let B=0,O=H.length;B<O;B++)v(H[B],A,P,w,M)}function U(T){T.target.removeEventListener("dispose",U);for(let P in c){let w=c[P],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Rv={[wc]:Tc,[Ac]:Ic,[Rc]:Pc,[_r]:Cc,[Tc]:wc,[Ic]:Ac,[Pc]:Rc,[Cc]:_r};function Cv(i,e){function t(){let V=!1,Ie=new St,ce=null,_e=new St(0,0,0,0);return{setMask:function(Fe){ce!==Fe&&!V&&(i.colorMask(Fe,Fe,Fe,Fe),ce=Fe)},setLocked:function(Fe){V=Fe},setClear:function(Fe,Ne,tt,ht,Ct){Ct===!0&&(Fe*=ht,Ne*=ht,tt*=ht),Ie.set(Fe,Ne,tt,ht),_e.equals(Ie)===!1&&(i.clearColor(Fe,Ne,tt,ht),_e.copy(Ie))},reset:function(){V=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let V=!1,Ie=!1,ce=null,_e=null,Fe=null;return{setReversed:function(Ne){if(Ie!==Ne){let tt=e.get("EXT_clip_control");Ie?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let ht=Fe;Fe=null,this.setClear(ht)}Ie=Ne},getReversed:function(){return Ie},setTest:function(Ne){Ne?he(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Ne){ce!==Ne&&!V&&(i.depthMask(Ne),ce=Ne)},setFunc:function(Ne){if(Ie&&(Ne=Rv[Ne]),_e!==Ne){switch(Ne){case wc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Rc:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ne}},setLocked:function(Ne){V=Ne},setClear:function(Ne){Fe!==Ne&&(Ie&&(Ne=1-Ne),i.clearDepth(Ne),Fe=Ne)},reset:function(){V=!1,ce=null,_e=null,Fe=null,Ie=!1}}}function s(){let V=!1,Ie=null,ce=null,_e=null,Fe=null,Ne=null,tt=null,ht=null,Ct=null;return{setTest:function(mt){V||(mt?he(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(mt){Ie!==mt&&!V&&(i.stencilMask(mt),Ie=mt)},setFunc:function(mt,nn,Hn){(ce!==mt||_e!==nn||Fe!==Hn)&&(i.stencilFunc(mt,nn,Hn),ce=mt,_e=nn,Fe=Hn)},setOp:function(mt,nn,Hn){(Ne!==mt||tt!==nn||ht!==Hn)&&(i.stencilOp(mt,nn,Hn),Ne=mt,tt=nn,ht=Hn)},setLocked:function(mt){V=mt},setClear:function(mt){Ct!==mt&&(i.clearStencil(mt),Ct=mt)},reset:function(){V=!1,Ie=null,ce=null,_e=null,Fe=null,Ne=null,tt=null,ht=null,Ct=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,S=null,v=null,U=null,T=null,A=new Ke(0,0,0),P=0,w=!1,M=null,I=null,H=null,B=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,fe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(se)[1]),Y=fe>=1):se.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Y=fe>=2);let Se=null,Ce={},be=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Ye=new St().fromArray(be),re=new St().fromArray(ze);function F(V,Ie,ce,_e){let Fe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(V,Ne),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ce;tt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Ie+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ne}let ae={};ae[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(_r),de(!1),Q(mf),he(i.CULL_FACE),L(ss);function he(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Ee(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ve(V,Ie){return u[V]!==Ie?(i.bindFramebuffer(V,Ie),u[V]=Ie,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ie),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ge(V,Ie){let ce=d,_e=!1;if(V){ce=f.get(Ie),ce===void 0&&(ce=[],f.set(Ie,ce));let Fe=V.textures;if(ce.length!==Fe.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,tt=Fe.length;Ne<tt;Ne++)ce[Ne]=i.COLOR_ATTACHMENT0+Ne;ce.length=Fe.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function Ve(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let K={[Ps]:i.FUNC_ADD,[Gm]:i.FUNC_SUBTRACT,[Wm]:i.FUNC_REVERSE_SUBTRACT};K[Xm]=i.MIN,K[qm]=i.MAX;let pe={[Ym]:i.ZERO,[$m]:i.ONE,[Km]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[tg]:i.SRC_ALPHA_SATURATE,[Qm]:i.DST_COLOR,[Jm]:i.DST_ALPHA,[Zm]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[eg]:i.ONE_MINUS_DST_COLOR,[jm]:i.ONE_MINUS_DST_ALPHA,[ng]:i.CONSTANT_COLOR,[ig]:i.ONE_MINUS_CONSTANT_COLOR,[sg]:i.CONSTANT_ALPHA,[rg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(V,Ie,ce,_e,Fe,Ne,tt,ht,Ct,mt){if(V===ss){x===!0&&(Ee(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),V!==Vm){if(V!==g||mt!==w){if((p!==Ps||v!==Ps)&&(i.blendEquation(i.FUNC_ADD),p=Ps,v=Ps),mt)switch(V){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,S=null,U=null,T=null,A.set(0,0,0),P=0,g=V,w=mt}return}Fe=Fe||Ie,Ne=Ne||ce,tt=tt||_e,(Ie!==p||Fe!==v)&&(i.blendEquationSeparate(K[Ie],K[Fe]),p=Ie,v=Fe),(ce!==E||_e!==S||Ne!==U||tt!==T)&&(i.blendFuncSeparate(pe[ce],pe[_e],pe[Ne],pe[tt]),E=ce,S=_e,U=Ne,T=tt),(ht.equals(A)===!1||Ct!==P)&&(i.blendColor(ht.r,ht.g,ht.b,Ct),A.copy(ht),P=Ct),g=V,w=!1}function Me(V,Ie){V.side===Qt?Ee(i.CULL_FACE):he(i.CULL_FACE);let ce=V.side===En;Ie&&(ce=!ce),de(ce),V.blending===xi&&V.transparent===!1?L(ss):L(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let _e=V.stencilWrite;a.setTest(_e),_e&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ne(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function Q(V){V!==km?(he(i.CULL_FACE),V!==I&&(V===mf?i.cullFace(i.BACK):V===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),I=V}function W(V){V!==H&&(Y&&i.lineWidth(V),H=V)}function ne(V,Ie,ce){V?(he(i.POLYGON_OFFSET_FILL),(B!==Ie||O!==ce)&&(i.polygonOffset(Ie,ce),B=Ie,O=ce)):Ee(i.POLYGON_OFFSET_FILL)}function ie(V){V?he(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function C(V){V===void 0&&(V=i.TEXTURE0+G-1),Se!==V&&(i.activeTexture(V),Se=V)}function b(V,Ie,ce){ce===void 0&&(Se===null?ce=i.TEXTURE0+G-1:ce=Se);let _e=Ce[ce];_e===void 0&&(_e={type:void 0,texture:void 0},Ce[ce]=_e),(_e.type!==V||_e.texture!==Ie)&&(Se!==ce&&(i.activeTexture(ce),Se=ce),i.bindTexture(V,Ie||ae[V]),_e.type=V,_e.texture=Ie)}function z(){let V=Ce[Se];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(V){Ye.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ye.copy(V))}function Te(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function st(V,Ie){let ce=c.get(Ie);ce===void 0&&(ce=new WeakMap,c.set(Ie,ce));let _e=ce.get(V);_e===void 0&&(_e=i.getUniformBlockIndex(Ie,V.name),ce.set(V,_e))}function et(V,Ie){let _e=c.get(Ie).get(V);l.get(Ie)!==_e&&(i.uniformBlockBinding(Ie,_e,V.__bindingPointIndex),l.set(Ie,_e))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Se=null,Ce={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,S=null,v=null,U=null,T=null,A=new Ke(0,0,0),P=0,w=!1,M=null,I=null,H=null,B=null,O=null,Ye.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ee,bindFramebuffer:ve,drawBuffers:ge,useProgram:Ve,setBlending:L,setMaterial:Me,setFlipSided:de,setCullFace:Q,setLineWidth:W,setPolygonOffset:ne,setScissorTest:ie,activeTexture:C,bindTexture:b,unbindTexture:z,compressedTexImage2D:te,compressedTexImage3D:X,texImage2D:De,texImage3D:Xe,updateUBOMapping:st,uniformBlockBinding:et,texStorage2D:Oe,texStorage3D:xe,texSubImage2D:q,texSubImage3D:me,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ae,scissor:Be,viewport:Te,reset:Qe}}function pd(i,e,t,n){let s=Iv(n);switch(t){case Yd:return i*e;case Kd:return i*e;case Zd:return i*e*2;case Jh:return i*e/s.components*s.byteLength;case jh:return i*e/s.components*s.byteLength;case Jd:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case $d:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case eu:return i*e*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Fc:return Math.max(i,16)*Math.max(e,8)/4;case Nc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case zc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Da:case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jd:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iv(i){switch(i){case Fi:case Wd:return{byteLength:1,components:1};case _o:case Xd:case Lo:return{byteLength:2,components:1};case Kh:case Zh:return{byteLength:2,components:4};case Ns:case $h:case ri:return{byteLength:4,components:1};case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Pv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):yo("canvas")}function x(C,b,z){let te=1,X=ie(C);if((X.width>z||X.height>z)&&(te=z/Math.max(X.width,X.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(te*X.width),me=Math.floor(te*X.height);u===void 0&&(u=m(q,me));let ue=b?m(q,me):u;return ue.width=q,ue.height=me,ue.getContext("2d").drawImage(C,0,0,q,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+q+"x"+me+")."),ue}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,z,te,X=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=b;if(b===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),b===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),b===i.RGBA){let me=X?xl:xt.getTransfer(te);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=me===At?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(C,b){let z;return C?b===null||b===Ns||b===Mr?z=i.DEPTH24_STENCIL8:b===ri?z=i.DEPTH32F_STENCIL8:b===_o&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ns||b===Mr?z=i.DEPTH_COMPONENT24:b===ri?z=i.DEPTH_COMPONENT32F:b===_o&&(z=i.DEPTH_COMPONENT16),z}function U(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),M(b)}function P(C){let b=n.get(C);if(b.__webglInit===void 0)return;let z=C.source,te=f.get(z);if(te){let X=te[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(C),Object.keys(te).length===0&&f.delete(z)}n.remove(C)}function w(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let z=C.source,te=f.get(z);delete te[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let X=0;X<b.__webglFramebuffer[te].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[te][X]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=C.textures;for(let te=0,X=z.length;te<X;te++){let q=n.get(z[te]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[te])}n.remove(C)}let I=0;function H(){I=0}function B(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function O(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function G(C,b){let z=n.get(C);if(C.isVideoTexture&&W(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(z,C,b);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function Y(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){re(z,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function fe(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){re(z,C,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function se(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){F(z,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let Se={[cn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Ce={[ln]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},be={[yg]:i.NEVER,[wg]:i.ALWAYS,[vg]:i.LESS,[tp]:i.LEQUAL,[Mg]:i.EQUAL,[Eg]:i.GEQUAL,[Sg]:i.GREATER,[bg]:i.NOTEQUAL};function ze(C,b){if(b.type===ri&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===ho||b.magFilter===fr||b.magFilter===gi||b.minFilter===an||b.minFilter===ho||b.minFilter===fr||b.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Se[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Se[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Se[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==fr&&b.minFilter!==gi||b.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ye(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let te=b.source,X=f.get(te);X===void 0&&(X={},f.set(te,X));let q=O(b);if(q!==C.__cacheKey){X[q]===void 0&&(X[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),X[q].usedTimes++;let me=X[C.__cacheKey];me!==void 0&&(X[C.__cacheKey].usedTimes--,me.usedTimes===0&&w(b)),C.__cacheKey=q,C.__webglTexture=X[q].texture}return z}function re(C,b,z){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);let X=Ye(C,b),q=b.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+z);let me=n.get(q);if(q.version!==me.__version||X===!0){t.activeTexture(i.TEXTURE0+z);let ue=xt.getPrimaries(xt.workingColorSpace),Ae=b.colorSpace===ts?null:xt.getPrimaries(b.colorSpace),Oe=b.colorSpace===ts||ue===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let xe=x(b.image,!1,s.maxTextureSize);xe=ne(b,xe);let De=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),Be=S(b.internalFormat,De,Xe,b.colorSpace,b.isVideoTexture);ze(te,b);let Te,st=b.mipmaps,et=b.isVideoTexture!==!0,Qe=me.__version===void 0||X===!0,V=q.dataReady,Ie=U(b,xe);if(b.isDepthTexture)Be=v(b.format===Sr,b.type),Qe&&(et?t.texStorage2D(i.TEXTURE_2D,1,Be,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Be,xe.width,xe.height,0,De,Xe,null));else if(b.isDataTexture)if(st.length>0){et&&Qe&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,st[0].width,st[0].height);for(let ce=0,_e=st.length;ce<_e;ce++)Te=st[ce],et?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,De,Xe,Te.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Te.width,Te.height,0,De,Xe,Te.data);b.generateMipmaps=!1}else et?(Qe&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,xe.width,xe.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,De,Xe,xe.data)):t.texImage2D(i.TEXTURE_2D,0,Be,xe.width,xe.height,0,De,Xe,xe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){et&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Be,st[0].width,st[0].height,xe.depth);for(let ce=0,_e=st.length;ce<_e;ce++)if(Te=st[ce],b.format!==bn)if(De!==null)if(et){if(V)if(b.layerUpdates.size>0){let Fe=pd(Te.width,Te.height,b.format,b.type);for(let Ne of b.layerUpdates){let tt=Te.data.subarray(Ne*Fe/Te.data.BYTES_PER_ELEMENT,(Ne+1)*Fe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ne,Te.width,Te.height,1,De,tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,xe.depth,De,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,xe.depth,De,Xe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Te.width,Te.height,xe.depth,0,De,Xe,Te.data)}else{et&&Qe&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,st[0].width,st[0].height);for(let ce=0,_e=st.length;ce<_e;ce++)Te=st[ce],b.format!==bn?De!==null?et?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,De,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Be,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,De,Xe,Te.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Te.width,Te.height,0,De,Xe,Te.data)}else if(b.isDataArrayTexture)if(et){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Be,xe.width,xe.height,xe.depth),V)if(b.layerUpdates.size>0){let ce=pd(xe.width,xe.height,b.format,b.type);for(let _e of b.layerUpdates){let Fe=xe.data.subarray(_e*ce/xe.data.BYTES_PER_ELEMENT,(_e+1)*ce/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,xe.width,xe.height,1,De,Xe,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,De,Xe,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,xe.width,xe.height,xe.depth,0,De,Xe,xe.data);else if(b.isData3DTexture)et?(Qe&&t.texStorage3D(i.TEXTURE_3D,Ie,Be,xe.width,xe.height,xe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,De,Xe,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Be,xe.width,xe.height,xe.depth,0,De,Xe,xe.data);else if(b.isFramebufferTexture){if(Qe)if(et)t.texStorage2D(i.TEXTURE_2D,Ie,Be,xe.width,xe.height);else{let ce=xe.width,_e=xe.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Be,ce,_e,0,De,Xe,null),ce>>=1,_e>>=1}}else if(st.length>0){if(et&&Qe){let ce=ie(st[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Be,ce.width,ce.height)}for(let ce=0,_e=st.length;ce<_e;ce++)Te=st[ce],et?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,De,Xe,Te):t.texImage2D(i.TEXTURE_2D,ce,Be,De,Xe,Te);b.generateMipmaps=!1}else if(et){if(Qe){let ce=ie(xe);t.texStorage2D(i.TEXTURE_2D,Ie,Be,ce.width,ce.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Xe,xe)}else t.texImage2D(i.TEXTURE_2D,0,Be,De,Xe,xe);g(b)&&p(te),me.__version=q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function F(C,b,z){if(b.image.length!==6)return;let te=Ye(C,b),X=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let q=n.get(X);if(X.version!==q.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let me=xt.getPrimaries(xt.workingColorSpace),ue=b.colorSpace===ts?null:xt.getPrimaries(b.colorSpace),Ae=b.colorSpace===ts||me===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,xe=b.image[0]&&b.image[0].isDataTexture,De=[];for(let _e=0;_e<6;_e++)!Oe&&!xe?De[_e]=x(b.image[_e],!0,s.maxCubemapSize):De[_e]=xe?b.image[_e].image:b.image[_e],De[_e]=ne(b,De[_e]);let Xe=De[0],Be=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),st=S(b.internalFormat,Be,Te,b.colorSpace),et=b.isVideoTexture!==!0,Qe=q.__version===void 0||te===!0,V=X.dataReady,Ie=U(b,Xe);ze(i.TEXTURE_CUBE_MAP,b);let ce;if(Oe){et&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,st,Xe.width,Xe.height);for(let _e=0;_e<6;_e++){ce=De[_e].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){let Ne=ce[Fe];b.format!==bn?Be!==null?et?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ne.width,Ne.height,Be,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,st,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ne.width,Ne.height,Be,Te,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,st,Ne.width,Ne.height,0,Be,Te,Ne.data)}}}else{if(ce=b.mipmaps,et&&Qe){ce.length>0&&Ie++;let _e=ie(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,st,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(xe){et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,De[_e].width,De[_e].height,Be,Te,De[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,st,De[_e].width,De[_e].height,0,Be,Te,De[_e].data);for(let Fe=0;Fe<ce.length;Fe++){let tt=ce[Fe].image[_e].image;et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,tt.width,tt.height,Be,Te,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,st,tt.width,tt.height,0,Be,Te,tt.data)}}else{et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Be,Te,De[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,st,Be,Te,De[_e]);for(let Fe=0;Fe<ce.length;Fe++){let Ne=ce[Fe];et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,Be,Te,Ne.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,st,Be,Te,Ne.image[_e])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),q.__version=X.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ae(C,b,z,te,X,q){let me=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Ae=S(z.internalFormat,me,ue,z.colorSpace),Oe=n.get(b),xe=n.get(z);if(xe.__renderTarget=b,!Oe.__hasExternalTextures){let De=Math.max(1,b.width>>q),Xe=Math.max(1,b.height>>q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,q,Ae,De,Xe,b.depth,0,me,ue,null):t.texImage2D(X,q,Ae,De,Xe,0,me,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,X,xe.__webglTexture,0,de(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,X,xe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let te=b.depthTexture,X=te&&te.isDepthTexture?te.type:null,q=v(b.stencilBuffer,X),me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=de(b);Q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,q,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,C)}else{let te=b.textures;for(let X=0;X<te.length;X++){let q=te[X],me=r.convert(q.format,q.colorSpace),ue=r.convert(q.type),Ae=S(q.internalFormat,me,ue,q.colorSpace),Oe=de(b);z&&Q(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ae,b.width,b.height):Q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let X=te.__webglTexture,q=de(b);if(b.depthTexture.format===mr)Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(b.depthTexture.format===Sr)Q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function ve(C){let b=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",X)};te.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=te}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ee(b.__webglFramebuffer,C)}else if(z){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),he(b.__webglDepthbuffer[te],C,!1);else{let X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),he(b.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,b,z){let te=n.get(C);b!==void 0&&ae(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ve(C)}function Ve(C){let b=C.texture,z=n.get(C),te=n.get(b);C.addEventListener("dispose",A);let X=C.textures,q=C.isWebGLCubeRenderTarget===!0,me=X.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)z.__webglFramebuffer[ue][Ae]=i.createFramebuffer()}else z.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)z.__webglFramebuffer[ue]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let ue=0,Ae=X.length;ue<Ae;ue++){let Oe=n.get(X[ue]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Q(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<X.length;ue++){let Ae=X[ue];z.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Oe=r.convert(Ae.format,Ae.colorSpace),xe=r.convert(Ae.type),De=S(Ae.internalFormat,Oe,xe,Ae.colorSpace,C.isXRRenderTarget===!0),Xe=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,De,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),he(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ze(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)ae(z.__webglFramebuffer[ue][Ae],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else ae(z.__webglFramebuffer[ue],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ue=0,Ae=X.length;ue<Ae;ue++){let Oe=X[ue],xe=n.get(Oe);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),ze(i.TEXTURE_2D,Oe),ae(z.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),g(Oe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),ze(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)ae(z.__webglFramebuffer[Ae],C,b,i.COLOR_ATTACHMENT0,ue,Ae);else ae(z.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ue,0);g(b)&&p(ue),t.unbindTexture()}C.depthBuffer&&ve(C)}function K(C){let b=C.textures;for(let z=0,te=b.length;z<te;z++){let X=b[z];if(g(X)){let q=E(C),me=n.get(X).__webglTexture;t.bindTexture(q,me),p(q),t.unbindTexture()}}}let pe=[],L=[];function Me(C){if(C.samples>0){if(Q(C)===!1){let b=C.textures,z=C.width,te=C.height,X=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),ue=b.length>1;if(ue)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ae]);let Oe=n.get(b[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,X,i.NEAREST),l===!0&&(pe.length=0,L.length=0,pe.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(pe.push(q),L.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ae]);let Oe=n.get(b[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ne(C,b){let z=C.colorSpace,te=C.format,X=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==hn&&z!==ts&&(xt.getTransfer(z)===At?(te!==bn||X!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=fe,this.setTextureCube=se,this.rebindTextures=ge,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Q}function Lv(i,e){function t(n,s=ts){let r,o=xt.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===$h)return i.INT;if(n===Ns)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Lo)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===$d)return i.RGB;if(n===bn)return i.RGBA;if(n===Kd)return i.LUMINANCE;if(n===Zd)return i.LUMINANCE_ALPHA;if(n===mr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===jh)return i.RED_INTEGER;if(n===Jd)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===eu)return i.RGBA_INTEGER;if(n===Ca||n===Ia||n===Pa||n===La)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Uc||n===Oc||n===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Bc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Bc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===th||n===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jd||n===ih||n===sh||n===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vh=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dv={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new en,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new Mh,g=t.getContextAttributes(),p=null,E=null,S=[],v=[],U=new we,T=null,A=new qt;A.viewport=new St;let P=new qt;P.viewport=new St;let w=[A,P],M=new vh,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let F=S[re];return F===void 0&&(F=new po,S[re]=F),F.getTargetRaySpace()},this.getControllerGrip=function(re){let F=S[re];return F===void 0&&(F=new po,S[re]=F),F.getGripSpace()},this.getHand=function(re){let F=S[re];return F===void 0&&(F=new po,S[re]=F),F.getHandSpace()};function B(re){let F=v.indexOf(re.inputSource);if(F===-1)return;let ae=S[F];ae!==void 0&&(ae.update(re.inputSource,re.frame,c||o),ae.dispatchEvent({type:re.type,data:re.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let re=0;re<S.length;re++){let F=v[re];F!==null&&(v[re]=null,S[re].disconnect(F))}I=null,H=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new zi(d.framebufferWidth,d.framebufferHeight,{format:bn,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,ae=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=g.stencil?Sr:mr,ae=g.stencil?Mr:Ns);let Ee={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new zi(f.textureWidth,f.textureHeight,{format:bn,type:Fi,depthTexture:new Va(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(re){for(let F=0;F<re.removed.length;F++){let ae=re.removed[F],he=v.indexOf(ae);he>=0&&(v[he]=null,S[he].disconnect(ae))}for(let F=0;F<re.added.length;F++){let ae=re.added[F],he=v.indexOf(ae);if(he===-1){for(let ve=0;ve<S.length;ve++)if(ve>=v.length){v.push(ae),he=ve;break}else if(v[ve]===null){v[ve]=ae,he=ve;break}if(he===-1)break}let Ee=S[he];Ee&&Ee.connect(ae)}}let Y=new D,fe=new D;function se(re,F,ae){Y.setFromMatrixPosition(F.matrixWorld),fe.setFromMatrixPosition(ae.matrixWorld);let he=Y.distanceTo(fe),Ee=F.projectionMatrix.elements,ve=ae.projectionMatrix.elements,ge=Ee[14]/(Ee[10]-1),Ve=Ee[14]/(Ee[10]+1),K=(Ee[9]+1)/Ee[5],pe=(Ee[9]-1)/Ee[5],L=(Ee[8]-1)/Ee[0],Me=(ve[8]+1)/ve[0],de=ge*L,Q=ge*Me,W=he/(-L+Me),ne=W*-L;if(F.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ne),re.translateZ(W),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ee[10]===-1)re.projectionMatrix.copy(F.projectionMatrix),re.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let ie=ge+W,C=Ve+W,b=de-ne,z=Q+(he-ne),te=K*Ve/C*ie,X=pe*Ve/C*ie;re.projectionMatrix.makePerspective(b,z,te,X,ie,C),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Se(re,F){F===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(F.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let F=re.near,ae=re.far;x.texture!==null&&(x.depthNear>0&&(F=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),M.near=P.near=A.near=F,M.far=P.far=A.far=ae,(I!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,H=M.far),A.layers.mask=re.layers.mask|2,P.layers.mask=re.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let he=re.parent,Ee=M.cameras;Se(M,he);for(let ve=0;ve<Ee.length;ve++)Se(Ee[ve],he);Ee.length===2?se(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),Ce(re,M,he)};function Ce(re,F,ae){ae===null?re.matrix.copy(F.matrixWorld):(re.matrix.copy(ae.matrixWorld),re.matrix.invert(),re.matrix.multiply(F.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(F.projectionMatrix),re.projectionMatrixInverse.copy(F.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=wr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(re){l=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let be=null;function ze(re,F){if(h=F.getViewerPose(c||o),m=F,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let he=!1;ae.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let ve=0;ve<ae.length;ve++){let ge=ae[ve],Ve=null;if(d!==null)Ve=d.getViewport(ge);else{let pe=u.getViewSubImage(f,ge);Ve=pe.viewport,ve===0&&(e.setRenderTargetTextures(E,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(E))}let K=w[ve];K===void 0&&(K=new qt,K.layers.enable(ve),K.viewport=new St,w[ve]=K),K.matrix.fromArray(ge.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ge.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ve===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(K)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let ve=u.getDepthInformation(ae[0]);ve&&ve.isValid&&ve.texture&&x.init(e,ve,s.renderState)}}for(let ae=0;ae<S.length;ae++){let he=v[ae],Ee=S[ae];he!==null&&Ee!==void 0&&Ee.update(he,F,c||o)}be&&be(re,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let Ye=new ap;Ye.setAnimationLoop(ze),this.setAnimationLoop=function(re){be=re},this.dispose=function(){}}},Cs=new yi,Ov=new at;function Fv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,op(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===En&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===En&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,v=E.envMapRotation;S&&(g.envMap.value=S,Cs.copy(v),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Cs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let v=S.program;n.uniformBlockBinding(E,v)}function c(E,S){let v=s[E.id];v===void 0&&(m(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));let U=S.program;n.updateUBOMapping(E,U);let T=e.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let S=u();E.__bindingPointIndex=S;let v=i.createBuffer(),U=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],v=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=v.length;T<A;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,M=P.length;w<M;w++){let I=P[w];if(d(I,T,w,U)===!0){let H=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],O=0;for(let G=0;G<B.length;G++){let Y=B[G],fe=x(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,H+O,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,O),O+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,S,v,U){let T=E.value,A=S+"_"+v;if(U[A]===void 0)return typeof T=="number"||typeof T=="boolean"?U[A]=T:U[A]=T.clone(),!0;{let P=U[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return U[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(E){let S=E.uniforms,v=0,U=16;for(let A=0,P=S.length;A<P;A++){let w=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,I=w.length;M<I;M++){let H=w[M],B=Array.isArray(H.value)?H.value:[H.value];for(let O=0,G=B.length;O<G;O++){let Y=B[O],fe=x(Y),se=v%U,Se=se%fe.boundary,Ce=se+Se;v+=Se,Ce!==0&&U-Ce<fe.storage&&(v+=U-Ce),H.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=fe.storage}}}let T=v%U;return T>0&&(v+=U-T),E.__size=v,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ga=class{constructor(e={}){let{canvas:t=Vg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=rs,this.toneMappingExposure=1;let v=this,U=!1,T=0,A=0,P=null,w=-1,M=null,I=new St,H=new St,B=null,O=new Ke(0),G=0,Y=t.width,fe=t.height,se=1,Se=null,Ce=null,be=new St(0,0,Y,fe),ze=new St(0,0,Y,fe),Ye=!1,re=new Mo,F=!1,ae=!1,he=new at,Ee=new at,ve=new D,ge=new St,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function pe(){return P===null?se:1}let L=n;function Me(R,$){return t.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),L===null){let $="webgl2";if(L=Me($,R),L===null)throw Me($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let de,Q,W,ne,ie,C,b,z,te,X,q,me,ue,Ae,Oe,xe,De,Xe,Be,Te,st,et,Qe,V;function Ie(){de=new ey(L),de.init(),et=new Lv(L,de),Q=new $_(L,de,e,et),W=new Cv(L,de),Q.reverseDepthBuffer&&f&&W.buffers.depth.setReversed(!0),ne=new iy(L),ie=new gv,C=new Pv(L,de,W,ie,Q,et,ne),b=new Z_(v),z=new Q_(v),te=new h0(L),Qe=new q_(L,te),X=new ty(L,te,ne,Qe),q=new ry(L,X,te,ne),Be=new sy(L,Q,C),xe=new K_(ie),me=new mv(v,b,z,de,Q,Qe,xe),ue=new Fv(v,ie),Ae=new _v,Oe=new Ev(de),Xe=new X_(v,b,z,W,q,d,l),De=new Av(v,q,Q),V=new zv(L,ne,Q,W),Te=new Y_(L,de,ne),st=new ny(L,de,ne),ne.programs=me.programs,v.capabilities=Q,v.extensions=de,v.properties=ie,v.renderLists=Ae,v.shadowMap=De,v.state=W,v.info=ne}Ie();let ce=new Sh(v,L);this.xr=ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=de.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=de.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(Y,fe,!1))},this.getSize=function(R){return R.set(Y,fe)},this.setSize=function(R,$,le=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,fe=$,t.width=Math.floor(R*se),t.height=Math.floor($*se),le===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Y*se,fe*se).floor()},this.setDrawingBufferSize=function(R,$,le){Y=R,fe=$,se=le,t.width=Math.floor(R*le),t.height=Math.floor($*le),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,$,le,oe){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,$,le,oe),W.viewport(I.copy(be).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy(ze)},this.setScissor=function(R,$,le,oe){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,$,le,oe),W.scissor(H.copy(ze).multiplyScalar(se).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){W.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){Se=R},this.setTransparentSort=function(R){Ce=R},this.getClearColor=function(R){return R.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(R=!0,$=!0,le=!0){let oe=0;if(R){let Z=!1;if(P!==null){let Pe=P.texture.format;Z=Pe===eu||Pe===Qh||Pe===jh}if(Z){let Pe=P.texture.type,He=Pe===Fi||Pe===Ns||Pe===_o||Pe===Mr||Pe===Kh||Pe===Zh,Ze=Xe.getClearColor(),$e=Xe.getClearAlpha(),rt=Ze.r,ut=Ze.g,Je=Ze.b;He?(m[0]=rt,m[1]=ut,m[2]=Je,m[3]=$e,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=rt,x[1]=ut,x[2]=Je,x[3]=$e,L.clearBufferiv(L.COLOR,0,x))}else oe|=L.COLOR_BUFFER_BIT}$&&(oe|=L.DEPTH_BUFFER_BIT),le&&(oe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ae.dispose(),Oe.dispose(),ie.dispose(),b.dispose(),z.dispose(),q.dispose(),Qe.dispose(),V.dispose(),me.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Wo),ce.removeEventListener("sessionend",Xo),fi.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let R=ne.autoReset,$=De.enabled,le=De.autoUpdate,oe=De.needsUpdate,Z=De.type;Ie(),ne.autoReset=R,De.enabled=$,De.autoUpdate=le,De.needsUpdate=oe,De.type=Z}function Ne(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tt(R){let $=R.target;$.removeEventListener("dispose",tt),ht($)}function ht(R){Ct(R),ie.remove(R)}function Ct(R){let $=ie.get(R).programs;$!==void 0&&($.forEach(function(le){me.releaseProgram(le)}),R.isShaderMaterial&&me.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,le,oe,Z,Pe){$===null&&($=Ve);let He=Z.isMesh&&Z.matrixWorld.determinant()<0,Ze=Bl(R,$,le,oe,Z);W.setMaterial(oe,He);let $e=le.index,rt=1;if(oe.wireframe===!0){if($e=X.getWireframeAttribute(le),$e===void 0)return;rt=2}let ut=le.drawRange,Je=le.attributes.position,vt=ut.start*rt,Tt=(ut.start+ut.count)*rt;Pe!==null&&(vt=Math.max(vt,Pe.start*rt),Tt=Math.min(Tt,(Pe.start+Pe.count)*rt)),$e!==null?(vt=Math.max(vt,0),Tt=Math.min(Tt,$e.count)):Je!=null&&(vt=Math.max(vt,0),Tt=Math.min(Tt,Je.count));let It=Tt-vt;if(It<0||It===1/0)return;Qe.setup(Z,oe,Ze,le,$e);let sn,bt=Te;if($e!==null&&(sn=te.get($e),bt=st,bt.setIndex(sn)),Z.isMesh)oe.wireframe===!0?(W.setLineWidth(oe.wireframeLinewidth*pe()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(Z.isLine){let je=oe.linewidth;je===void 0&&(je=1),W.setLineWidth(je*pe()),Z.isLineSegments?bt.setMode(L.LINES):Z.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else Z.isPoints?bt.setMode(L.POINTS):Z.isSprite&&bt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)bt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let je=Z._multiDrawStarts,Zn=Z._multiDrawCounts,Et=Z._multiDrawCount,In=$e?te.get($e).bytesPerElement:1,Jn=ie.get(oe).currentProgram.getUniforms();for(let pn=0;pn<Et;pn++)Jn.setValue(L,"_gl_DrawID",pn),bt.render(je[pn]/In,Zn[pn])}else if(Z.isInstancedMesh)bt.renderInstances(vt,It,Z.count);else if(le.isInstancedBufferGeometry){let je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Zn=Math.min(le.instanceCount,je);bt.renderInstances(vt,It,Zn)}else bt.render(vt,It)};function mt(R,$,le){R.transparent===!0&&R.side===Qt&&R.forceSinglePass===!1?(R.side=En,R.needsUpdate=!0,Ms(R,$,le),R.side=_i,R.needsUpdate=!0,Ms(R,$,le),R.side=Qt):Ms(R,$,le)}this.compile=function(R,$,le=null){le===null&&(le=R),p=Oe.get(le),p.init($),S.push(p),le.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),R!==le&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let oe=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Ze=Pe[He];mt(Ze,le,Z),oe.add(Ze)}else mt(Pe,le,Z),oe.add(Pe)}),S.pop(),p=null,oe},this.compileAsync=function(R,$,le=null){let oe=this.compile(R,$,le);return new Promise(Z=>{function Pe(){if(oe.forEach(function(He){ie.get(He).currentProgram.isReady()&&oe.delete(He)}),oe.size===0){Z(R);return}setTimeout(Pe,10)}de.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let nn=null;function Hn(R){nn&&nn(R)}function Wo(){fi.stop()}function Xo(){fi.start()}let fi=new ap;fi.setAnimationLoop(Hn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(R){nn=R,ce.setAnimationLoop(R),R===null?fi.stop():fi.start()},ce.addEventListener("sessionstart",Wo),ce.addEventListener("sessionend",Xo),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera($),$=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,$,P),p=Oe.get(R,S.length),p.init($),S.push(p),Ee.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),re.setFromProjectionMatrix(Ee),ae=this.localClippingEnabled,F=xe.init(this.clippingPlanes,ae),g=Ae.get(R,E.length),g.init(),E.push(g),ce.enabled===!0&&ce.isPresenting===!0){let Pe=v.xr.getDepthSensingMesh();Pe!==null&&qs(Pe,$,-1/0,v.sortObjects)}qs(R,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Se,Ce),K=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,K&&Xe.addToRenderList(g,R),this.info.render.frame++,F===!0&&xe.beginShadows();let le=p.state.shadowsArray;De.render(le,R,$),F===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Z=g.transmissive;if(p.setupLights(),$.isArrayCamera){let Pe=$.cameras;if(Z.length>0)for(let He=0,Ze=Pe.length;He<Ze;He++){let $e=Pe[He];vs(oe,Z,R,$e)}K&&Xe.render(R);for(let He=0,Ze=Pe.length;He<Ze;He++){let $e=Pe[He];ys(g,R,$e,$e.viewport)}}else Z.length>0&&vs(oe,Z,R,$),K&&Xe.render(R),ys(g,R,$);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,$),Qe.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],F===!0&&xe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function qs(R,$,le,oe){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){oe&&ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);let He=q.update(R),Ze=R.material;Ze.visible&&g.push(R,He,Ze,le,ge.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let He=q.update(R),Ze=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ge.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ge.copy(He.boundingSphere.center)),ge.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ze)){let $e=He.groups;for(let rt=0,ut=$e.length;rt<ut;rt++){let Je=$e[rt],vt=Ze[Je.materialIndex];vt&&vt.visible&&g.push(R,He,vt,le,ge.z,Je)}}else Ze.visible&&g.push(R,He,Ze,le,ge.z,null)}}let Pe=R.children;for(let He=0,Ze=Pe.length;He<Ze;He++)qs(Pe[He],$,le,oe)}function ys(R,$,le,oe){let Z=R.opaque,Pe=R.transmissive,He=R.transparent;p.setupLightsView(le),F===!0&&xe.setGlobalState(v.clippingPlanes,le),oe&&W.viewport(I.copy(oe)),Z.length>0&&wi(Z,$,le),Pe.length>0&&wi(Pe,$,le),He.length>0&&wi(He,$,le),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function vs(R,$,le,oe){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new zi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Lo:Fi,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[oe.id],He=oe.viewport||I;Pe.setSize(He.z,He.w);let Ze=v.getRenderTarget();v.setRenderTarget(Pe),v.getClearColor(O),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),K&&Xe.render(le);let $e=v.toneMapping;v.toneMapping=rs;let rt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),F===!0&&xe.setGlobalState(v.clippingPlanes,oe),wi(R,le,oe),C.updateMultisampleRenderTarget(Pe),C.updateRenderTargetMipmap(Pe),de.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Je=0,vt=$.length;Je<vt;Je++){let Tt=$[Je],It=Tt.object,sn=Tt.geometry,bt=Tt.material,je=Tt.group;if(bt.side===Qt&&It.layers.test(oe.layers)){let Zn=bt.side;bt.side=En,bt.needsUpdate=!0,qr(It,le,oe,sn,bt,je),bt.side=Zn,bt.needsUpdate=!0,ut=!0}}ut===!0&&(C.updateMultisampleRenderTarget(Pe),C.updateRenderTargetMipmap(Pe))}v.setRenderTarget(Ze),v.setClearColor(O,G),rt!==void 0&&(oe.viewport=rt),v.toneMapping=$e}function wi(R,$,le){let oe=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Pe=R.length;Z<Pe;Z++){let He=R[Z],Ze=He.object,$e=He.geometry,rt=oe===null?He.material:oe,ut=He.group;Ze.layers.test(le.layers)&&qr(Ze,$,le,$e,rt,ut)}}function qr(R,$,le,oe,Z,Pe){R.onBeforeRender(v,$,le,oe,Z,Pe),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(v,$,le,oe,R,Pe),Z.transparent===!0&&Z.side===Qt&&Z.forceSinglePass===!1?(Z.side=En,Z.needsUpdate=!0,v.renderBufferDirect(le,$,oe,Z,R,Pe),Z.side=_i,Z.needsUpdate=!0,v.renderBufferDirect(le,$,oe,Z,R,Pe),Z.side=Qt):v.renderBufferDirect(le,$,oe,Z,R,Pe),R.onAfterRender(v,$,le,oe,Z,Pe)}function Ms(R,$,le){$.isScene!==!0&&($=Ve);let oe=ie.get(R),Z=p.state.lights,Pe=p.state.shadowsArray,He=Z.state.version,Ze=me.getParameters(R,Z.state,Pe,$,le),$e=me.getProgramCacheKey(Ze),rt=oe.programs;oe.environment=R.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(R.isMeshStandardMaterial?z:b).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,rt===void 0&&(R.addEventListener("dispose",tt),rt=new Map,oe.programs=rt);let ut=rt.get($e);if(ut!==void 0){if(oe.currentProgram===ut&&oe.lightsStateVersion===He)return Yo(R,Ze),ut}else Ze.uniforms=me.getUniforms(R),R.onBeforeCompile(Ze,v),ut=me.acquireProgram(Ze,$e),rt.set($e,ut),oe.uniforms=Ze.uniforms;let Je=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=xe.uniform),Yo(R,Ze),oe.needsLights=Ko(R),oe.lightsStateVersion=He,oe.needsLights&&(Je.ambientLightColor.value=Z.state.ambient,Je.lightProbe.value=Z.state.probe,Je.directionalLights.value=Z.state.directional,Je.directionalLightShadows.value=Z.state.directionalShadow,Je.spotLights.value=Z.state.spot,Je.spotLightShadows.value=Z.state.spotShadow,Je.rectAreaLights.value=Z.state.rectArea,Je.ltc_1.value=Z.state.rectAreaLTC1,Je.ltc_2.value=Z.state.rectAreaLTC2,Je.pointLights.value=Z.state.point,Je.pointLightShadows.value=Z.state.pointShadow,Je.hemisphereLights.value=Z.state.hemi,Je.directionalShadowMap.value=Z.state.directionalShadowMap,Je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Je.spotShadowMap.value=Z.state.spotShadowMap,Je.spotLightMatrix.value=Z.state.spotLightMatrix,Je.spotLightMap.value=Z.state.spotLightMap,Je.pointShadowMap.value=Z.state.pointShadowMap,Je.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=ut,oe.uniformsList=null,ut}function qo(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=xr.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Yo(R,$){let le=ie.get(R);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function Bl(R,$,le,oe,Z){$.isScene!==!0&&($=Ve),C.resetTextureUnits();let Pe=$.fog,He=oe.isMeshStandardMaterial?$.environment:null,Ze=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hn,$e=(oe.isMeshStandardMaterial?z:b).get(oe.envMap||He),rt=oe.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Je=!!le.morphAttributes.position,vt=!!le.morphAttributes.normal,Tt=!!le.morphAttributes.color,It=rs;oe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(It=v.toneMapping);let sn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,bt=sn!==void 0?sn.length:0,je=ie.get(oe),Zn=p.state.lights;if(F===!0&&(ae===!0||R!==M)){let ee=R===M&&oe.id===w;xe.setState(oe,R,ee)}let Et=!1;oe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Zn.state.version||je.outputColorSpace!==Ze||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==$e||oe.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==xe.numPlanes||je.numIntersection!==xe.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==ut||je.morphTargets!==Je||je.morphNormals!==vt||je.morphColors!==Tt||je.toneMapping!==It||je.morphTargetsCount!==bt)&&(Et=!0):(Et=!0,je.__version=oe.version);let In=je.currentProgram;Et===!0&&(In=Ms(oe,$,Z));let Jn=!1,pn=!1,Yi=!1,_=In.getUniforms(),N=je.uniforms;if(W.useProgram(In.program)&&(Jn=!0,pn=!0,Yi=!0),oe.id!==w&&(w=oe.id,pn=!0),Jn||M!==R){W.buffers.depth.getReversed()?(he.copy(R.projectionMatrix),Wg(he),Xg(he),_.setValue(L,"projectionMatrix",he)):_.setValue(L,"projectionMatrix",R.projectionMatrix),_.setValue(L,"viewMatrix",R.matrixWorldInverse);let j=_.map.cameraPosition;j!==void 0&&j.setValue(L,ve.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&_.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&_.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,pn=!0,Yi=!0)}if(Z.isSkinnedMesh){_.setOptional(L,Z,"bindMatrix"),_.setOptional(L,Z,"bindMatrixInverse");let ee=Z.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),_.setValue(L,"boneTexture",ee.boneTexture,C))}Z.isBatchedMesh&&(_.setOptional(L,Z,"batchingTexture"),_.setValue(L,"batchingTexture",Z._matricesTexture,C),_.setOptional(L,Z,"batchingIdTexture"),_.setValue(L,"batchingIdTexture",Z._indirectTexture,C),_.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_.setValue(L,"batchingColorTexture",Z._colorsTexture,C));let J=le.morphAttributes;if((J.position!==void 0||J.normal!==void 0||J.color!==void 0)&&Be.update(Z,le,In),(pn||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,_.setValue(L,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(N.envMap.value=$e,N.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(N.envMapIntensity.value=$.environmentIntensity),pn&&(_.setValue(L,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&$o(N,Yi),Pe&&oe.fog===!0&&ue.refreshFogUniforms(N,Pe),ue.refreshMaterialUniforms(N,oe,se,fe,p.state.transmissionRenderTarget[R.id]),xr.upload(L,qo(je),N,C)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(xr.upload(L,qo(je),N,C),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&_.setValue(L,"center",Z.center),_.setValue(L,"modelViewMatrix",Z.modelViewMatrix),_.setValue(L,"normalMatrix",Z.normalMatrix),_.setValue(L,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let ee=oe.uniformsGroups;for(let j=0,ye=ee.length;j<ye;j++){let y=ee[j];V.update(y,In),V.bind(y,In)}}return In}function $o(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Ko(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,$,le){ie.get(R.texture).__webglTexture=$,ie.get(R.depthTexture).__webglTexture=le;let oe=ie.get(R);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=le===void 0,oe.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){let le=ie.get(R);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,le=0){P=R,T=$,A=le;let oe=!0,Z=null,Pe=!1,He=!1;if(R){let $e=ie.get(R);if($e.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(L.FRAMEBUFFER,null),oe=!1;else if($e.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if($e.__hasExternalTextures)C.rebindTextures(R,ie.get(R.texture).__webglTexture,ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Je=R.depthTexture;if($e.__boundDepthTexture!==Je){if(Je!==null&&ie.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}let rt=R.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(He=!0);let ut=ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ut[$])?Z=ut[$][le]:Z=ut[$],Pe=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?Z=ie.get(R).__webglMultisampledFramebuffer:Array.isArray(ut)?Z=ut[le]:Z=ut,I.copy(R.viewport),H.copy(R.scissor),B=R.scissorTest}else I.copy(be).multiplyScalar(se).floor(),H.copy(ze).multiplyScalar(se).floor(),B=Ye;if(W.bindFramebuffer(L.FRAMEBUFFER,Z)&&oe&&W.drawBuffers(R,Z),W.viewport(I),W.scissor(H),W.setScissorTest(B),Pe){let $e=ie.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,$e.__webglTexture,le)}else if(He){let $e=ie.get(R.texture),rt=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,le||0,rt)}w=-1},this.readRenderTargetPixels=function(R,$,le,oe,Z,Pe,He){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ze=Ze[He]),Ze){W.bindFramebuffer(L.FRAMEBUFFER,Ze);try{let $e=R.texture,rt=$e.format,ut=$e.type;if(!Q.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-oe&&le>=0&&le<=R.height-Z&&L.readPixels($,le,oe,Z,et.convert(rt),et.convert(ut),Pe)}finally{let $e=P!==null?ie.get(P).__webglFramebuffer:null;W.bindFramebuffer(L.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,$,le,oe,Z,Pe,He){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ze=Ze[He]),Ze){let $e=R.texture,rt=$e.format,ut=$e.type;if(!Q.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-oe&&le>=0&&le<=R.height-Z){W.bindFramebuffer(L.FRAMEBUFFER,Ze);let Je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.bufferData(L.PIXEL_PACK_BUFFER,Pe.byteLength,L.STREAM_READ),L.readPixels($,le,oe,Z,et.convert(rt),et.convert(ut),0);let vt=P!==null?ie.get(P).__webglFramebuffer:null;W.bindFramebuffer(L.FRAMEBUFFER,vt);let Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gg(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pe),L.deleteBuffer(Je),L.deleteSync(Tt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,le=0){R.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);let oe=Math.pow(2,-le),Z=Math.floor(R.image.width*oe),Pe=Math.floor(R.image.height*oe),He=$!==null?$.x:0,Ze=$!==null?$.y:0;C.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,le,0,0,He,Ze,Z,Pe),W.unbindTexture()},this.copyTextureToTexture=function(R,$,le=null,oe=null,Z=0){R.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,R=arguments[1],$=arguments[2],Z=arguments[3]||0,le=null);let Pe,He,Ze,$e,rt,ut,Je,vt,Tt,It=R.isCompressedTexture?R.mipmaps[Z]:R.image;le!==null?(Pe=le.max.x-le.min.x,He=le.max.y-le.min.y,Ze=le.isBox3?le.max.z-le.min.z:1,$e=le.min.x,rt=le.min.y,ut=le.isBox3?le.min.z:0):(Pe=It.width,He=It.height,Ze=It.depth||1,$e=0,rt=0,ut=0),oe!==null?(Je=oe.x,vt=oe.y,Tt=oe.z):(Je=0,vt=0,Tt=0);let sn=et.convert($.format),bt=et.convert($.type),je;$.isData3DTexture?(C.setTexture3D($,0),je=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(C.setTexture2DArray($,0),je=L.TEXTURE_2D_ARRAY):(C.setTexture2D($,0),je=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let Zn=L.getParameter(L.UNPACK_ROW_LENGTH),Et=L.getParameter(L.UNPACK_IMAGE_HEIGHT),In=L.getParameter(L.UNPACK_SKIP_PIXELS),Jn=L.getParameter(L.UNPACK_SKIP_ROWS),pn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),L.pixelStorei(L.UNPACK_SKIP_ROWS,rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let Yi=R.isDataArrayTexture||R.isData3DTexture,_=$.isDataArrayTexture||$.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let N=ie.get(R),J=ie.get($),ee=ie.get(N.__renderTarget),j=ie.get(J.__renderTarget);W.bindFramebuffer(L.READ_FRAMEBUFFER,ee.__webglFramebuffer),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ye=0;ye<Ze;ye++)Yi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.get(R).__webglTexture,Z,ut+ye),R.isDepthTexture?(_&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.get($).__webglTexture,Z,Tt+ye),L.blitFramebuffer($e,rt,Pe,He,Je,vt,Pe,He,L.DEPTH_BUFFER_BIT,L.NEAREST)):_?L.copyTexSubImage3D(je,Z,Je,vt,Tt+ye,$e,rt,Pe,He):L.copyTexSubImage2D(je,Z,Je,vt,Tt+ye,$e,rt,Pe,He);W.bindFramebuffer(L.READ_FRAMEBUFFER,null),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(je,Z,Je,vt,Tt,Pe,He,Ze,sn,bt,It.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(je,Z,Je,vt,Tt,Pe,He,Ze,sn,It.data):L.texSubImage3D(je,Z,Je,vt,Tt,Pe,He,Ze,sn,bt,It):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Z,Je,vt,Pe,He,sn,bt,It.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Z,Je,vt,It.width,It.height,sn,It.data):L.texSubImage2D(L.TEXTURE_2D,Z,Je,vt,Pe,He,sn,bt,It);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),L.pixelStorei(L.UNPACK_SKIP_PIXELS,In),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,pn),Z===0&&$.generateMipmaps&&L.generateMipmap(je),W.unbindTexture()},this.copyTextureToTexture3D=function(R,$,le=null,oe=null,Z=0){return R.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,oe=arguments[1]||null,R=arguments[2],$=arguments[3],Z=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,le,oe,Z)},this.initRenderTarget=function(R){ie.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),W.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,W.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Wa=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new D,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vi=class extends wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,to=new D,lr=new D,cr=new D,hr=new we,no=new we,fp=new at,ga=new D,io=new D,xa=new D,md=new we,pc=new we,gd=new we,Bi=class extends zt{constructor(e=new vi){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rr(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Os(n,3,0,!1)),ar.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new we(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_a(ga.set(-.5,-.5,0),cr,o,lr,s,r),_a(io.set(.5,-.5,0),cr,o,lr,s,r),_a(xa.set(.5,.5,0),cr,o,lr,s,r),md.set(0,0),pc.set(1,0),gd.set(1,1);let a=e.ray.intersectTriangle(ga,io,xa,!1,to);if(a===null&&(_a(io.set(-.5,.5,0),cr,o,lr,s,r),pc.set(0,1),a=e.ray.intersectTriangle(ga,xa,io,!1,to),a===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:ns.getInterpolation(to,ga,io,xa,md,pc,gd,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _a(i,e,t,n,s,r){hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*hr.x-s*hr.y,no.y=s*hr.x+r*hr.y):no.copy(hr),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(fp)}var xd=new D,_d=new St,yd=new St,Bv=new D,vd=new at,ya=new D,mc=new Nn,Md=new at,gc=new Us,Xa=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingSphere.expandByPoint(ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),e.ray.intersectsSphere(mc)!==!1&&(Md.copy(s).invert(),gc.copy(e.ray).applyMatrix4(Md),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;_d.fromBufferAttribute(s.attributes.skinIndex,e),yd.fromBufferAttribute(s.attributes.skinWeight,e),xd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=yd.getComponent(r);if(o!==0){let a=_d.getComponent(r);vd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bv.copy(xd).applyMatrix4(vd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},So=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,h=ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new at,kv=new at,qa=class i{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:kv;Sd.multiplyMatrices(a,t[r]),Sd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,bn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ki=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new at,bd=new at,va=[],Ed=new Wn,Hv=new at,so=new ct,ro=new Nn,Ir=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Ed.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),ro.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),bd.multiplyMatrices(n,ur),so.matrixWorld=bd,so.raycast(e,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Jh,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bo=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new D,$a=new D,wd=new at,oo=new Us,Ma=new Nn,xc=new D,Td=new D,Pr=class extends zt{constructor(e=new Rt,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo($a);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;wd.copy(s).invert(),oo.copy(e.ray).applyMatrix4(wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),E=h.getX(x+1),S=Sa(this,e,oo,l,p,E);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Sa(this,e,oo,l,x,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Sa(this,e,oo,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Sa(this,e,oo,l,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,$a,xc,Td)>n)return;xc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xc);if(!(l<e.near||l>e.far))return{distance:l,point:Td.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ad=new D,Rd=new D,Ka=class extends Pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ad.fromBufferAttribute(t,s),Rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Rd);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends Pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Eo=class extends wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cd=new at,bh=new Us,ba=new Nn,Ea=new D,Ja=class extends zt{constructor(e=new Rt,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Cd.copy(s).invert(),bh.copy(e.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Ea.fromBufferAttribute(u,g),Id(Ea,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ea.fromBufferAttribute(u,m),Id(Ea,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Id(i,e,t,n,s,r,o){let a=bh.distanceSqToPoint(i);if(a<t){let l=new D;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xt=class extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,l=new at;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wo=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eh=class extends wo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var wa=new D,_c=new iu,yc=new iu,vc=new iu,wh=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wa.subVectors(s[0],s[1]).add(s[0]),c=wa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),_c.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),yc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),vc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),vc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(_c.calc(l),yc.calc(l),vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Vv(i,e){let t=1-i;return t*t*e}function Gv(i,e){return 2*(1-i)*i*e}function Wv(i,e){return i*i*e}function mo(i,e,t,n){return Vv(i,e)+Gv(i,t)+Wv(i,n)}function Xv(i,e){let t=1-i;return t*t*t*e}function qv(i,e){let t=1-i;return 3*t*t*i*e}function Yv(i,e){return 3*(1-i)*i*i*e}function $v(i,e){return i*i*i*e}function go(i,e,t,n,s){return Xv(i,e)+qv(i,t)+Yv(i,n)+$v(i,s)}var ja=class extends Yn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Th=class extends Yn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Yn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends Yn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Yn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rh=class extends Yn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pd(a,l.x,c.x,h.x,u.x),Pd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:wh,CubicBezierCurve:ja,CubicBezierCurve3:Th,EllipseCurve:wo,LineCurve:Qa,LineCurve3:Ah,QuadraticBezierCurve:el,QuadraticBezierCurve3:Rh,SplineCurve:tl}),Ih=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ch[s.type]().fromJSON(s))}return this}},nl=class extends Ih{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qa(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new el(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ja(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new wo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Lr=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function E(){let v=new D,U=new D,T=0,A=(t-e)/n;for(let P=0;P<=r;P++){let w=[],M=P/r,I=M*(t-e)+e;for(let H=0;H<=s;H++){let B=H/s,O=B*l+a,G=Math.sin(O),Y=Math.cos(O);U.x=I*G,U.y=-M*n+g,U.z=I*Y,u.push(U.x,U.y,U.z),v.set(G,A,Y).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-M),w.push(m++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=x[w][P],I=x[w+1][P],H=x[w+1][P+1],B=x[w][P+1];(e>0||w!==0)&&(h.push(M,I,B),T+=3),(t>0||w!==r-1)&&(h.push(I,H,B),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){let U=m,T=new we,A=new D,P=0,w=v===!0?e:t,M=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let H=0;H<=s;H++){let O=H/s*l+a,G=Math.cos(O),Y=Math.sin(O);A.x=w*Y,A.y=g*M,A.z=w*G,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=G*.5+.5,T.y=Y*.5*M+.5,d.push(T.x,T.y),m++}for(let H=0;H<s;H++){let B=U+H,O=I+H;v===!0?h.push(O,O+1,B):h.push(O+1,O,B),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ph=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new D,v=new D,U=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],S),d(t[T+1],v),d(t[T+2],U),l(S,v,U,E)}function l(E,S,v,U){let T=U+1,A=[];for(let P=0;P<=T;P++){A[P]=[];let w=E.clone().lerp(v,P/T),M=S.clone().lerp(v,P/T),I=T-P;for(let H=0;H<=I;H++)H===0&&P===T?A[P][H]=w:A[P][H]=w.clone().lerp(M,H/I)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let M=Math.floor(w/2);w%2===0?(f(A[P][M+1]),f(A[P+1][M]),f(A[P][M])):(f(A[P][M+1]),f(A[P+1][M+1]),f(A[P+1][M]))}}function c(E){let S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(E),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let E=new D;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let v=g(E)/2/Math.PI+.5,U=p(E)/Math.PI+.5;o.push(v,1-U)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let S=o[E+0],v=o[E+2],U=o[E+4],T=Math.max(S,v,U),A=Math.min(S,v,U);T>.9&&A<.1&&(S<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),U<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){let v=E*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function m(){let E=new D,S=new D,v=new D,U=new D,T=new we,A=new we,P=new we;for(let w=0,M=0;w<r.length;w+=9,M+=6){E.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),U.copy(E).add(S).add(v).divideScalar(3);let I=g(U);x(T,M+0,E,I),x(A,M+2,S,I),x(P,M+4,v,I)}}function x(E,S,v,U){U<0&&E.x===1&&(o[S]=E.x-1),v.x===0&&v.z===0&&(o[S]=U/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var To=class extends nl{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new nl().fromJSON(s))}return this}},Kv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=eM(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ao(r,o,t,a,l,d,0),o}};function dp(i,e,t,n,s){let r,o;if(s===uM(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Ld(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ld(r,i[r],i[r+1],o);return o&&yl(o,o.next)&&(Co(o),o=o.next),o}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yl(t,t.next)||kt(t.prev,t,t.next)===0)){if(Co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ao(i,e,t,n,s,r,o){if(!i)return;!o&&r&&rM(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Jv(i,n,s,r):Zv(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jv(Fs(i),e,t),Ao(i,e,t,n,s,r,2)):o===2&&Qv(i,e,t,n,s,r):Ao(Fs(i),e,t,n,s,r,1);break}}}function Zv(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&pr(s,a,r,l,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Lh(d,m,e,t,n),E=Lh(x,g,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=E;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&pr(a,h,l,u,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&pr(a,h,l,u,c,f,v.x,v.y)&&kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&pr(a,h,l,u,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&pr(a,h,l,u,c,f,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!yl(s,r)&&pp(s,n,n.next,r)&&Ro(s,r)&&Ro(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Co(n),Co(n.next),n=i=r),n=n.next}while(n!==i);return Fs(n)}function Qv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lM(o,a)){let l=mp(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Ao(o,e,t,n,s,r,0),Ao(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function eM(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=dp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(aM(c));for(s.sort(tM),r=0;r<s.length;r++)t=nM(s[r],t);return t}function tM(i,e){return i.x-e.x}function nM(i,e){let t=iM(i,e);if(!t)return e;let n=mp(t,i);return Fs(n,n.next),Fs(t,t.next)}function iM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&pr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ro(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&sM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function sM(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function rM(i,e,t,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,oM(s)}function oM(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function aM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cM(i,e)&&(Ro(i,e)&&Ro(e,i)&&hM(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||yl(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yl(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=Aa(kt(i,e,t)),r=Aa(kt(i,e,n)),o=Aa(kt(t,n,i)),a=Aa(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ta(i,t,e)||r===0&&Ta(i,n,e)||o===0&&Ta(t,i,n)||a===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Aa(i){return i>0?1:i<0?-1:0}function cM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ro(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function hM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=new Dh(i.i,i.x,i.y),n=new Dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ld(i,e,t,n){let s=new Dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dd(e),Nd(n,e);let o=e.length;t.forEach(Dd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Nd(n,t[l]);let a=Kv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sl=class i extends Rt{constructor(e=new To([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:fM,S,v=!1,U,T,A,P;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,U=p.computeFrenetFrames(h,!1),T=new D,A=new D,P=new D),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(c),M=w.shape,I=w.holes;if(!Oi.isClockWise(M)){M=M.reverse();for(let K=0,pe=I.length;K<pe;K++){let L=I[K];Oi.isClockWise(L)&&(I[K]=L.reverse())}}let B=Oi.triangulateShape(M,I),O=M;for(let K=0,pe=I.length;K<pe;K++){let L=I[K];M=M.concat(L)}function G(K,pe,L){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(pe,L)}let Y=M.length,fe=B.length;function se(K,pe,L){let Me,de,Q,W=K.x-pe.x,ne=K.y-pe.y,ie=L.x-K.x,C=L.y-K.y,b=W*W+ne*ne,z=W*C-ne*ie;if(Math.abs(z)>Number.EPSILON){let te=Math.sqrt(b),X=Math.sqrt(ie*ie+C*C),q=pe.x-ne/te,me=pe.y+W/te,ue=L.x-C/X,Ae=L.y+ie/X,Oe=((ue-q)*C-(Ae-me)*ie)/(W*C-ne*ie);Me=q+W*Oe-K.x,de=me+ne*Oe-K.y;let xe=Me*Me+de*de;if(xe<=2)return new we(Me,de);Q=Math.sqrt(xe/2)}else{let te=!1;W>Number.EPSILON?ie>Number.EPSILON&&(te=!0):W<-Number.EPSILON?ie<-Number.EPSILON&&(te=!0):Math.sign(ne)===Math.sign(C)&&(te=!0),te?(Me=-ne,de=W,Q=Math.sqrt(b)):(Me=W,de=ne,Q=Math.sqrt(b/2))}return new we(Me/Q,de/Q)}let Se=[];for(let K=0,pe=O.length,L=pe-1,Me=K+1;K<pe;K++,L++,Me++)L===pe&&(L=0),Me===pe&&(Me=0),Se[K]=se(O[K],O[L],O[Me]);let Ce=[],be,ze=Se.concat();for(let K=0,pe=I.length;K<pe;K++){let L=I[K];be=[];for(let Me=0,de=L.length,Q=de-1,W=Me+1;Me<de;Me++,Q++,W++)Q===de&&(Q=0),W===de&&(W=0),be[Me]=se(L[Me],L[Q],L[W]);Ce.push(be),ze=ze.concat(be)}for(let K=0;K<g;K++){let pe=K/g,L=d*Math.cos(pe*Math.PI/2),Me=m*Math.sin(pe*Math.PI/2)+x;for(let de=0,Q=O.length;de<Q;de++){let W=G(O[de],Se[de],Me);he(W.x,W.y,-L)}for(let de=0,Q=I.length;de<Q;de++){let W=I[de];be=Ce[de];for(let ne=0,ie=W.length;ne<ie;ne++){let C=G(W[ne],be[ne],Me);he(C.x,C.y,-L)}}}let Ye=m+x;for(let K=0;K<Y;K++){let pe=f?G(M[K],ze[K],Ye):M[K];v?(A.copy(U.normals[0]).multiplyScalar(pe.x),T.copy(U.binormals[0]).multiplyScalar(pe.y),P.copy(S[0]).add(A).add(T),he(P.x,P.y,P.z)):he(pe.x,pe.y,0)}for(let K=1;K<=h;K++)for(let pe=0;pe<Y;pe++){let L=f?G(M[pe],ze[pe],Ye):M[pe];v?(A.copy(U.normals[K]).multiplyScalar(L.x),T.copy(U.binormals[K]).multiplyScalar(L.y),P.copy(S[K]).add(A).add(T),he(P.x,P.y,P.z)):he(L.x,L.y,u/h*K)}for(let K=g-1;K>=0;K--){let pe=K/g,L=d*Math.cos(pe*Math.PI/2),Me=m*Math.sin(pe*Math.PI/2)+x;for(let de=0,Q=O.length;de<Q;de++){let W=G(O[de],Se[de],Me);he(W.x,W.y,u+L)}for(let de=0,Q=I.length;de<Q;de++){let W=I[de];be=Ce[de];for(let ne=0,ie=W.length;ne<ie;ne++){let C=G(W[ne],be[ne],Me);v?he(C.x,C.y+S[h-1].y,S[h-1].x+L):he(C.x,C.y,u+L)}}}re(),F();function re(){let K=s.length/3;if(f){let pe=0,L=Y*pe;for(let Me=0;Me<fe;Me++){let de=B[Me];Ee(de[2]+L,de[1]+L,de[0]+L)}pe=h+g*2,L=Y*pe;for(let Me=0;Me<fe;Me++){let de=B[Me];Ee(de[0]+L,de[1]+L,de[2]+L)}}else{for(let pe=0;pe<fe;pe++){let L=B[pe];Ee(L[2],L[1],L[0])}for(let pe=0;pe<fe;pe++){let L=B[pe];Ee(L[0]+Y*h,L[1]+Y*h,L[2]+Y*h)}}n.addGroup(K,s.length/3-K,0)}function F(){let K=s.length/3,pe=0;ae(O,pe),pe+=O.length;for(let L=0,Me=I.length;L<Me;L++){let de=I[L];ae(de,pe),pe+=de.length}n.addGroup(K,s.length/3-K,1)}function ae(K,pe){let L=K.length;for(;--L>=0;){let Me=L,de=L-1;de<0&&(de=K.length-1);for(let Q=0,W=h+g*2;Q<W;Q++){let ne=Y*Q,ie=Y*(Q+1),C=pe+Me+ne,b=pe+de+ne,z=pe+de+ie,te=pe+Me+ie;ve(C,b,z,te)}}}function he(K,pe,L){l.push(K),l.push(pe),l.push(L)}function Ee(K,pe,L){ge(K),ge(pe),ge(L);let Me=s.length/3,de=E.generateTopUV(n,s,Me-3,Me-2,Me-1);Ve(de[0]),Ve(de[1]),Ve(de[2])}function ve(K,pe,L,Me){ge(K),ge(pe),ge(Me),ge(pe),ge(L),ge(Me);let de=s.length/3,Q=E.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Ve(Q[0]),Ve(Q[1]),Ve(Q[3]),Ve(Q[1]),Ve(Q[2]),Ve(Q[3])}function ge(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ve(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ch[s.type]().fromJSON(s)),new i(n,e.options)}},fM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(f,1-m),new we(x,1-p)]:[new we(a,1-l),new we(h,1-u),new we(d,1-m),new we(g,1-p)]}};function dM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mi=class i extends Ph{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Si=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,m=new we;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let E=p+g,S=E,v=E+n+1,U=E+n+2,T=E+1;a.push(S,v,T),a.push(v,U,T)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Dt=class extends wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ep,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends Dt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ra(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ud(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:r=e,a=2*t-n;break;case Mf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vf:o=e,l=2*n-t;break;case Mf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,E=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let U=0;U!==a;++U)r[U]=p*o[h+U]+E*o[c+U]+S*o[l+U]+v*o[u+U];return r}},Uh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Oh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&pM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Er;var ls=class extends $n{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=br;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends $n{};rl.prototype.ValueTypeName="color";var Hi=class extends $n{};Hi.prototype.ValueTypeName="number";var Fh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vi=class extends $n{InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends $n{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=br;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends $n{};Gi.prototype.ValueTypeName="vector";var ol=class{constructor(e="",t=-1,n=[],s=mg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(xM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=mM(l);l=Ud(l,1,h),c=Ud(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Hi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];gp(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let E=0;E!==f[m].morphTargets.length;++E){let S=f[m];g.push(S.time),p.push(S.morphTarget===x?1:0)}s.push(new Hi(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Gi,d+".position",f,"pos",s),n(Vi,d+".quaternion",f,"rot",s),n(Gi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function gM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return rl;case"quaternion":return Vi;case"bool":case"boolean":return ls;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gM(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var is={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},_M=new zh,Wi=class{constructor(e){this.manager=e!==void 0?e:_M,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},Io=class extends Wi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=is.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){E();function E(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let U=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let P=h[T];P.onProgress&&P.onProgress(U)}p.enqueue(v),E()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Bh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{is.add(e,c);let h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kh=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=is.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=yo("img");function l(){h(),is.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var al=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new en,o=new kh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ll=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new at,Od=new D,Fd=new D,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hh=class extends Po{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cl=class extends Dr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zd=new at,ao=new D,Sc=new D,Vh=class extends Po{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),Sc.copy(n.position),Sc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sc),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Nr=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gh=class extends Po{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hl=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ul=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=is.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return is.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),is.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});is.add(e,l),r.manager.itemStart(e)}};var su="\\[\\]\\.:\\/",yM=new RegExp("["+su+"]","g"),ru="[^"+su+"]",vM="[^"+su.replace("\\.","")+"]",MM=/((?:WC+[\/:])*)/.source.replace("WC",ru),SM=/(WCOD+)?/.source.replace("WCOD",vM),bM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),EM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),wM=new RegExp("^"+MM+SM+bM+EM+"$"),TM=["material","materials","bones","map"],Wh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yM,"")}static parseTrackName(e){let t=wM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);TM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Wh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var Bd=new at,fl=class{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(e,t=!0,n=[]){return Xh(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xh(e[s],this,n,t);return n.sort(kd),n}};function kd(i,e){return i.distance-e.distance}function Xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function bi(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ou(i){let e=0;for(let t=0,n=i.length;t<n;t+=2){let s=(t+2)%n;e+=i[t]*i[s+1]-i[s]*i[t+1]}return e/2}function yn(i,e,t){let n=!1;for(let s=0,r=i.length,o=r-2;s<r;o=s,s+=2)i[s+1]>t!=i[o+1]>t&&e<(i[o]-i[s])*(t-i[s+1])/(i[o+1]-i[s+1])+i[s]&&(n=!n);return n}function un(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let r=0;r<i.length;r+=2)i[r]<e&&(e=i[r]),i[r]>n&&(n=i[r]),i[r+1]<t&&(t=i[r+1]),i[r+1]>s&&(s=i[r+1]);return{x0:e,z0:t,x1:n,z1:s}}function fs(i){let e=null,t=i.length;for(let p=0;p<t;p+=2){let E=(p+2)%t,S=i[E]-i[p],v=i[E+1]-i[p+1],U=Math.hypot(S,v);if(U<.5)continue;S/=U,v/=U;let T=-v,A=S,P=1/0,w=-1/0,M=1/0,I=-1/0;for(let B=0;B<t;B+=2){let O=i[B]*S+i[B+1]*v,G=i[B]*T+i[B+1]*A;O<P&&(P=O),O>w&&(w=O),G<M&&(M=G),G>I&&(I=G)}let H=(w-P)*(I-M);(!e||H<e.area)&&(e={area:H,ux:S,uz:v,vx:T,vz:A,u0:P,u1:w,v0:M,v1:I})}e||(e={area:1,ux:1,uz:0,vx:0,vz:1,u0:i[0]-.5,u1:i[0]+.5,v0:i[1]-.5,v1:i[1]+.5});let{ux:n,uz:s,vx:r,vz:o,u0:a,u1:l,v0:c,v1:h}=e,u=(l-a)/2,f=(h-c)/2,d=(a+l)/2,m=(c+h)/2,x=n*d+r*m,g=s*d+o*m;return f>u&&([n,s,r,o]=[r,o,-n,-s],[u,f]=[f,u]),{cx:x,cz:g,ux:n,uz:s,vx:r,vz:o,hu:u,hv:f}}function vl(i,e){let t=[],n=i.length/2;for(let s=0;s<n;s++){let r=Math.max(0,s-1),o=Math.min(n-1,s+1),a=i[o*2]-i[r*2],l=i[o*2+1]-i[r*2+1],c=Math.hypot(a,l)||1;a/=c,l/=c,t.push(i[s*2]-l*e,i[s*2+1]+a*e)}return t}var oi=(i,e,t)=>i<e?e:i>t?t:i,xp=(i,e,t)=>i+(e-i)*t,Ml=(i,e,t)=>{let n=oi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function _p(i){let e=h=>{for(let u=1;u<h.length;u+=2)h[u]=-h[u]};for(let h of["buildings","roads","areas","lines"])for(let u of i[h])e(u.p);for(let h of["boundary","sea","islands"])for(let u of i[h])e(u);e(i.trees);let[t,n,s,r]=i.bounds,o=i.tile,a=i.nx,l=i.ny,c={x0:t,z0:-r,x1:s,z1:-n,w:s-t,h:r-n,T:o,nx:a,nz:l,boundary:i.boundary};return c.cx=(c.x0+c.x1)/2,c.cz=(c.z0+c.z1)/2,c.active=(h,u)=>h>=0&&u>=0&&h<a&&u<l&&i.active.charCodeAt((l-1-u)*a+h)===49,c.activeAt=(h,u)=>c.active(Math.floor((h-c.x0)/o),Math.floor((u-c.z0)/o)),c.inKommune=(h,u)=>{for(let f of i.boundary)if(yn(f,h,u))return!0;return!1},c}var An={motorway:{w:11,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.6},trunk:{w:10,c:"#4a4c51",rank:9,edge:1,lanesMark:1,shoulder:1.4},motorway_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},trunk_link:{w:6,c:"#4a4c51",rank:8,edge:1,shoulder:1.2},primary:{w:8,c:"#505257",rank:7,side:2.2,edge:1,lanesMark:1},primary_link:{w:5.5,c:"#505257",rank:6,side:1.5},secondary:{w:8,c:"#525458",rank:6,side:2.2,lanesMark:1},secondary_link:{w:5.5,c:"#525458",rank:5,side:1.5},tertiary:{w:7.4,c:"#56585c",rank:5,side:2.2,lanesMark:1},tertiary_link:{w:5,c:"#56585c",rank:4,side:1.5},unclassified:{w:6.4,c:"#5a5c60",rank:4,side:1.8},residential:{w:6,c:"#5f6165",rank:3,side:1.8},living_street:{w:5,c:"#66676a",rank:3,side:0},service:{w:3.6,c:"#68696c",rank:2},cycleway:{w:2.4,c:"#716c68",rank:1},footway:{w:1.8,c:"#b5ad9d",rank:0},pedestrian:{w:4,c:"#b5ad9d",rank:0},steps:{w:1.8,c:"#9d988f",rank:0},path:{w:1.3,c:"#a79c7e",rank:0},track:{w:2.6,c:"#a79c7e",rank:0},bridleway:{w:1.6,c:"#a79c7e",rank:0}};function ds(i){let e=An[i.k];return e?i.lanes&&e.rank>=4?i.lanes*3.4+1:e.w:0}var yp="#72884f",AM="#47708a",Mp={industrial:"#a9a498",commercial:"#aaa69d",retail:"#aaa69d",construction:"#a8a08c",brownfield:"#9d957f",railway:"#8f897d",forest:"#4f6a3b",wood:"#4f6a3b",scrub:"#627844",heath:"#7c8650",wetland:"#5f8068",grass:"#7e9955",grassland:"#84975a",meadow:"#84975a",recreation_ground:"#7c9754",park:"#7c9754",garden:"#7f9f52",cemetery:"#7c9a52",allotments:"#7d9450",greenfield:"#98a068",farmland:"#a8a56a",farmyard:"#a39c85",village_green:"#7e9955",golf_course:"#7fa058",pitch:"#68934d",playground:"#cdbd90",parking:"#6b6c6f",pedestrian:"#b6b1a6",sand:"#d8cb9c",beach:"#d8cb9c",dune:"#cfc596",water:"#4f7c94",basin:"#4f7c94",reservoir:"#4f7c94",marina:"#4f7c94"},au=new Set(["water","basin","reservoir","marina"]),lu=new Set(["forest","wood"]);function On(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.closePath()}function Rn(i,e){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1])}function Fr(i,e,t,n){let s=An[e.k],r=Math.max(ds(e),n*1.3);if(t==="casing"){if(n>1.2)return;s.side?(Rn(i,e.p),i.strokeStyle="#a9a7a0",i.lineWidth=r+2*s.side,i.stroke(),i.strokeStyle="#8b8b87",i.lineWidth=r+.5,i.stroke()):s.shoulder?(Rn(i,e.p),i.strokeStyle="#737168",i.lineWidth=r+2*s.shoulder+1.2,i.stroke(),i.strokeStyle="#5b5d60",i.lineWidth=r+2*s.shoulder,i.stroke()):s.rank===2&&(Rn(i,e.p),i.strokeStyle="rgba(60,60,58,0.35)",i.lineWidth=r+.5,i.stroke());return}if(t==="fill"){Rn(i,e.p),i.strokeStyle=s.c,i.lineWidth=r,i.stroke(),e.k==="steps"&&n<.4&&(i.strokeStyle="rgba(70,68,62,0.6)",i.lineWidth=r,i.setLineDash([.3,.5]),i.stroke(),i.setLineDash([]));return}if(n>.6)return;i.strokeStyle="rgba(240,240,232,0.85)",i.lineCap="butt";let o=Math.max(.28,n*1.1);if(s.edge){i.lineWidth=o;for(let a of[-1,1])Rn(i,vl(e.p,a*(r/2-.45))),i.stroke()}if(s.lanesMark){let a=e.lanes||(e.ow?1:2),l=(r-1)/a;i.lineWidth=o,i.setLineDash([3,6]);for(let c=1;c<a;c++)Rn(i,vl(e.p,-(r-1)/2+c*l)),i.stroke();i.setLineDash([])}i.lineCap="round"}function vp(i,e,t){let n=t>4?3:t>1.5?1:0,s=e.filter(a=>An[a.k]&&!a.tn&&An[a.k].rank>=n);s.sort((a,l)=>An[a.k].rank-An[l.k].rank);let r=s.filter(a=>!a.br),o=s.filter(a=>a.br);i.lineCap="round",i.lineJoin="round";for(let a of r)Fr(i,a,"casing",t);for(let a of r)Fr(i,a,"fill",t);for(let a of r)Fr(i,a,"mark",t);for(let a of o){let l=ds(a)+2*(An[a.k].side||An[a.k].shoulder||.6);t<1.2&&(i.lineCap="butt",Rn(i,a.p),i.strokeStyle="rgba(20,20,20,0.45)",i.lineWidth=l+3,i.stroke(),Rn(i,a.p),i.strokeStyle="#9c9a94",i.lineWidth=l+1,i.stroke(),i.lineCap="round"),Fr(i,a,"casing",t),Fr(i,a,"fill",t),Fr(i,a,"mark",t)}}function RM(i,e,t){if(On(i,e),i.fillStyle=Mp.pitch,i.fill(),t>.8)return;let n=fs(e);i.save(),On(i,e),i.clip(),i.fillStyle="rgba(255,255,255,0.07)";for(let l=-n.hu,c=0;l<n.hu;l+=6,c++)if(!(c%2)){i.beginPath();for(let[h,u]of[[l,-n.hv],[l+6,-n.hv],[l+6,n.hv],[l,n.hv]])i.lineTo(n.cx+n.ux*h+n.vx*u,n.cz+n.uz*h+n.vz*u);i.fill()}i.restore(),i.strokeStyle="rgba(245,245,238,0.9)",i.lineWidth=Math.max(.32,t*1.1);let s=1.2,r=n.hu-s,o=n.hv-s;if(r<4||o<3)return;let a=(l,c)=>[n.cx+n.ux*l+n.vx*c,n.cz+n.uz*l+n.vz*c];i.beginPath();for(let l of[a(-r,-o),a(r,-o),a(r,o),a(-r,o)])i.lineTo(l[0],l[1]);if(i.closePath(),i.stroke(),n.hu>30){i.beginPath(),i.moveTo(...a(0,-o)),i.lineTo(...a(0,o)),i.stroke(),i.beginPath(),i.arc(n.cx,n.cz,9.15,0,Math.PI*2),i.stroke();for(let l of[-1,1]){i.beginPath();for(let c of[a(l*r,-20),a(l*(r-16.5),-20),a(l*(r-16.5),20),a(l*r,20)])i.lineTo(c[0],c[1]);i.stroke()}}}function cu(i,e,t){let n=t.mpp,[s,r,o,a]=t.rect;i.fillStyle=yp,i.fillRect(s,r,o-s,a-r),i.fillStyle=AM;for(let c of e.sea)On(i,c),i.fill();for(let c of e.islands)On(i,c),i.fillStyle=yp,i.fill();for(let c of e.areas){if(c.k==="pitch")continue;let h=Mp[c.k];if(h)if(On(i,c.p),i.fillStyle=h,i.fill(),c.k==="parking"&&n<.6){i.strokeStyle="#8c8b86",i.lineWidth=.5,i.stroke();let u=fs(c.p);i.save(),On(i,c.p),i.clip(),i.strokeStyle="rgba(235,235,228,0.55)",i.lineWidth=Math.max(.2,n);for(let f=-u.hu;f<=u.hu;f+=2.6)for(let d=-u.hv+.5;d<u.hv;d+=11.5)i.beginPath(),i.moveTo(u.cx+u.ux*f+u.vx*d,u.cz+u.uz*f+u.vz*d),i.lineTo(u.cx+u.ux*f+u.vx*(d+5),u.cz+u.uz*f+u.vz*(d+5)),i.stroke();i.restore()}else lu.has(c.k)||c.k==="scrub"?(i.strokeStyle=h+"90",i.lineWidth=3,i.lineJoin="round",i.stroke()):au.has(c.k)&&n<1.2&&(i.strokeStyle="rgba(190,200,180,0.5)",i.lineWidth=1.2,i.lineJoin="round",i.stroke())}for(let c of e.areas)c.k==="pitch"&&RM(i,c.p,n);i.lineCap="butt",i.lineJoin="round";for(let c of e.lines)c.k==="rail_platform"&&(Rn(i,c.p),i.strokeStyle="#bbb8b0",i.lineWidth=3.2,i.stroke());for(let c of e.lines)if(!(!c.k.startsWith("rail_")||c.k==="rail_platform"||c.k==="rail_abandoned"||c.k==="rail_razed")&&(Rn(i,c.p),i.strokeStyle="#7f786c",i.lineWidth=Math.max(3.4,n*1.2),i.stroke(),n<.6)){i.strokeStyle="rgba(70,64,56,0.8)",i.lineWidth=2.5,i.setLineDash([.3,.55]),i.stroke(),i.setLineDash([]),i.strokeStyle="#3a3a3c",i.lineWidth=Math.max(.26,n);for(let h of[-.72,.72])Rn(i,vl(c.p,h)),i.stroke()}i.lineCap="round";for(let c of e.lines)c.k.startsWith("water_")&&(Rn(i,c.p),i.strokeStyle="#4f7c94",i.lineWidth=Math.max(c.k==="water_river"?8:2.2,n),i.stroke());if(t.roofs){vp(i,e.roads,n);for(let c of e.buildings)On(i,c.p),i.fillStyle=c.roofCss,i.fill()}else{i.save(),i.shadowColor="rgba(0,0,0,0.5)",i.shadowBlur=2.6/n,i.fillStyle="#6f6d66";for(let c of e.buildings)On(i,c.p),i.fill();i.restore(),vp(i,e.roads,n)}let l=t.M;i.beginPath(),i.rect(l.x0-10,l.z0-10,l.w+20,l.h+20);for(let c of l.boundary){i.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)i.lineTo(c[h],c[h+1]);i.closePath()}i.fillStyle="rgba(14,18,24,0.42)",i.fill("evenodd"),i.strokeStyle="rgba(255,236,170,0.75)",i.lineWidth=Math.max(1.6,n*1.6),i.lineJoin="round",i.setLineDash([Math.max(8,n*6),Math.max(6,n*4)]);for(let c of l.boundary)On(i,c),i.stroke();i.setLineDash([])}function Sp(i,e,t,n){let[s,r,o,a]=n,l=o-s,c=a-r;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,l,c),i.setTransform(1,0,0,1,-s,-r),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.fillStyle=i.strokeStyle="#ff0000",i.lineWidth=2.4;for(let d of t.buildings)On(i,d.p),i.fill(),i.stroke();i.strokeStyle="#00ff00";for(let d of t.roads){let m=An[d.k];!m||d.tn||(Rn(i,d.p),i.lineWidth=ds(d)+2*(m.side||m.shoulder||0)+1.6,i.stroke())}for(let d of t.lines)(d.k.startsWith("rail_")||d.k.startsWith("water_"))&&(Rn(i,d.p),i.lineWidth=5,i.stroke());i.fillStyle="#0000ff";for(let d of t.sea)On(i,d),i.fill();for(let d of t.areas)CM.has(d.k)&&(On(i,d.p),i.fill());e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,l,c),e.setTransform(1,0,0,1,-s,-r),e.lineJoin="round",e.fillStyle=e.strokeStyle="#fff",e.lineWidth=54;for(let d of t.buildings)d.house&&(On(e,d.p),e.fill(),e.stroke());let h=i.getImageData(0,0,l,c).data,u=e.getImageData(0,0,l,c).data,f=(d,m,x)=>{let g=Math.floor(m-s),p=Math.floor(x-r);return g<0||p<0||g>=l||p>=c?!0:h[(p*l+g)*4+d]>100};return{building:(d,m)=>f(0,d,m),road:(d,m)=>f(1,d,m),open:(d,m)=>f(2,d,m),nearHouse:(d,m)=>{let x=Math.floor(d-s),g=Math.floor(m-r);return x>=0&&g>=0&&x<l&&g<c&&u[(g*l+x)*4+3]>100}}}var CM=new Set(["pitch","parking","playground","pedestrian","industrial","commercial","retail","railway","grass","greenfield","grassland","recreation_ground","allotments","forest","wood","scrub","water","basin","reservoir","marina","farmland","meadow","construction","beach","sand","wetland","golf_course","heath","brownfield"]);var IM=["#d9c28e","#cba76b","#a8624a","#b46a4e","#ece7dc","#e4ded1","#c8b89d","#9a938a","#7a5a4c","#dccfb4"],PM=["#5c4b3f","#7b6b59","#d9d4c8","#8c8c89","#4d5154","#9c5b45","#3f3a36"],LM=["#cfc6b4","#bab4a8","#a9634b","#dad6cc","#9d968b","#c3a878","#b8715a"],bp=["#a8492f","#b3563b","#9b402c","#904b36","#a8492f","#3c3d42","#4b4c51","#303134","#6c4b3d","#5b5e64"],Ep=["#56585c","#63656b","#797b7e","#4b4d51","#8d8c87"],DM=new Set(["garage","garages","carport","shed","hut","greenhouse","allotment_house","service","roof"]),NM=new Set(["school","sports_centre","sports_hall","industrial","retail","commercial","apartments","construction","warehouse","office","hospital","university","supermarket"]),zr=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(e,t,n,s,r,o,a,l){let c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],d=n[1]-e[1],m=n[2]-e[2],x=h*m-u*d,g=u*f-c*m,p=c*d-h*f,E=Math.hypot(x,g,p);if(!(E<1e-5)){x/=E,g/=E,p/=E,x*l[0]+g*l[1]+p*l[2]<0&&([t,n]=[n,t],[r,o]=[o,r],Array.isArray(a)&&(a=[a[0],a[2],a[1]]),x=-x,g=-g,p=-p),this.pos.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]),this.nor.push(x,g,p,x,g,p,x,g,p),this.uv.push(s[0],s[1],r[0],r[1],o[0],o[1]);for(let S=0;S<3;S++){let v=Array.isArray(a)?a[S]:a;this.col.push(v.r,v.g,v.b)}}}quad(e,t,n,s,r,o,a,l,c,h){let u=Array.isArray(c);this.tri(e,t,n,r,o,a,u?[c[0],c[1],c[2]]:c,h),this.tri(e,n,s,r,a,l,u?[c[0],c[2],c[3]]:c,h)}beam(e,t,n,s){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...r)||1;r[0]/=o,r[1]/=o,r[2]/=o;let a=[r[2],0,-r[0]],l=Math.hypot(...a);a=l<.001?[1,0,0]:a.map(m=>m/l);let c=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],h=n/2,u=[0,0],f=(m,x,g)=>[m[0]+(a[0]*x+c[0]*g)*h,m[1]+(a[1]*x+c[1]*g)*h,m[2]+(a[2]*x+c[2]*g)*h],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let[x,g]=[d[m],d[(m+1)%4]],p=[a[0]*(x[0]+g[0])+c[0]*(x[1]+g[1]),a[1]*(x[0]+g[0])+c[1]*(x[1]+g[1]),a[2]*(x[0]+g[0])+c[2]*(x[1]+g[1])];this.quad(f(e,...x),f(t,...x),f(t,...g),f(e,...g),u,u,u,u,s,p)}this.quad(f(t,-1,-1),f(t,1,-1),f(t,1,1),f(t,-1,1),u,u,u,u,s,r)}box(e,t,n,s,r,o,a,l,c=0){let h=Math.cos(a),u=Math.sin(a),f=(E,S,v)=>[e+E*h-S*u,v+E*c,t+E*u+S*h],d=s/2,m=r/2,x=n+o,g=[0,0],p=[[-d,-m],[d,-m],[d,m],[-d,m]];for(let E=0;E<4;E++){let S=p[E],v=p[(E+1)%4],U=(S[0]+v[0])/2,T=(S[1]+v[1])/2,A=[U*h-T*u,0,U*u+T*h];this.quad(f(S[0],S[1],n),f(v[0],v[1],n),f(v[0],v[1],x),f(S[0],S[1],x),g,g,g,g,l,A)}this.quad(f(-d,-m,x),f(d,-m,x),f(d,m,x),f(-d,m,x),g,g,g,g,l,[0,1,0])}mesh(e){let t=new Rt;t.setAttribute("position",new _t(this.pos,3)),t.setAttribute("normal",new _t(this.nor,3)),t.setAttribute("uv",new _t(this.uv,2)),t.setAttribute("color",new _t(this.col,3));let n=new ct(t,e);return n.castShadow=n.receiveShadow=!0,n}};function UM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f1f1f1",e.fillRect(0,0,128,128),e.fillStyle="rgba(0,0,0,0.045)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,1);for(let s=0;s<128;s+=8)for(let r=0;r<8;r++)e.fillRect(s/8%2*8+r*16,s,1,8);e.fillStyle="#d5d2c9",e.fillRect(0,118,128,10),e.fillStyle="#fbfbf8",e.fillRect(38,28,52,58);let t=e.createLinearGradient(0,32,0,82);t.addColorStop(0,"#5d7890"),t.addColorStop(1,"#27323f"),e.fillStyle=t,e.fillRect(42,32,44,50),e.fillStyle="#fbfbf8",e.fillRect(63,32,2,50),e.fillRect(42,52,44,2),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(44,50),e.lineTo(60,34),e.lineTo(62,34),e.lineTo(62,40),e.lineTo(50,50),e.fill(),e.fillStyle="#c9c6bd",e.fillRect(36,86,56,3);let n=new Xt(i);return n.wrapS=n.wrapT=cn,n.colorSpace=Mt,n.anisotropy=8,n}function OM(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,64,64);for(let n=0;n<2;n++){let s=n*32,r=e.createLinearGradient(0,s,0,s+32);r.addColorStop(0,"rgba(0,0,0,0.0)"),r.addColorStop(.8,"rgba(0,0,0,0.10)"),r.addColorStop(1,"rgba(0,0,0,0.34)"),e.fillStyle=r,e.fillRect(0,s,64,32),e.fillStyle="rgba(0,0,0,0.12)";for(let o=0;o<4;o++)e.fillRect(o*16+(n?8:0),s,1.5,32)}let t=new Xt(i);return t.wrapS=t.wrapT=cn,t.colorSpace=Mt,t.anisotropy=8,t}var hu=[.3,.3],wp=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function Rp(i,e){let t=(r,o=.08)=>{let a=new Ke(r),l=1+(e()-.5)*2*o;return a.r*=l,a.g*=l,a.b*=l,a},n=r=>r[e()*r.length|0],s=[];return i.forEach((r,o)=>{let a=r.p,l=ou(a);if(l<0){let x=[];for(let g=a.length-2;g>=0;g-=2)x.push(a[g],a[g+1]);a=x,l=-l}if(l<3)return;let c=fs(a),h=r.t,u=h==="church"||h==="chapel"||h==="cathedral",f=DM.has(h)||h==="yes"&&l<42,d=c.hv*2<=13.5,m={windows:!1,gabled:!1,parapet:0,floors:1};if(u)Object.assign(m,{wallH:7.5,gabled:!0,roofH:Math.min(c.hv*1.15,6.5),wallCol:t("#efeadf",.02),roofCol:t("#a8492f",.03)});else if(f){let x=h==="carport"||h==="garage"||h==="garages"||h==="roof"||h==="service";Object.assign(m,{wallH:h==="carport"?2.3:2.5+e()*.3,gabled:!x,roofH:Math.min(c.hv*.5,1.1),wallCol:h==="greenhouse"?t("#bcd6d2",.03):t(n(PM)),roofCol:h==="greenhouse"?t("#cfe6e2",.03):t(n(x?Ep:bp.slice(5)),.1)})}else if(NM.has(h)||l>900||!d&&l>420){let x=r.lv?Math.min(r.lv,20):l>1800||e()<.4?2:1;Object.assign(m,{floors:x,wallH:x*(x>4?2.9:3.4)+.4,windows:!0,parapet:.45,wallCol:t(n(LM)),trimCol:t("#8f8d87",.05),roofCol:t(n(Ep),.06)})}else{let x=r.lv?Math.min(r.lv,5):e()<.16?2:1;Object.assign(m,{floors:x,wallH:x*2.9+.3,windows:!0,gabled:!0,roofH:Math.min(Math.max(c.hv*.72,1.2),4.4),wallCol:t(n(IM)),roofCol:t(n(bp),.07)})}r.h&&!u&&r.h<120&&(m.wallH=Math.max(2.3,r.h-(m.gabled?m.roofH:0))),wp(r.c)&&(m.wallCol=t(r.c,.02)),wp(r.rc)&&(m.roofCol=t(r.rc,.02)),s.push({p:a,area:l,box:c,o:m,isChurch:u,house:!f,seed:1e3+o,roofCss:"#"+m.roofCol.getHexString()})}),s}function uu(i,e,t){let n=(a,l)=>(a-t.cx)*t.vx+(l-t.cz)*t.vz,r=[],o=i.length/2;for(let a=0;a<o;a++){let l=i[a*2],c=i[a*2+1],h=(a+1)%o,u=i[h*2],f=i[h*2+1],d=n(l,c),m=n(u,f);if(!(r.length&&Math.hypot(r[r.length-1].x-l,r[r.length-1].z-c)<.02)&&(r.push({x:l,z:c,v:d}),e.gabled&&(d>.02&&m<-.02||d<-.02&&m>.02))){let x=d/(d-m);r.push({x:l+(u-l)*x,z:c+(f-c)*x,v:0})}}return r}function Cp(i){let{p:e,o:t,box:n}=i;if(!t.windows)return[];let s=uu(e,t,n),r=s.length,o=[];if(r<3)return o;let a=t.wallH/t.floors;for(let l=0;l<r;l++){let c=s[l],h=s[(l+1)%r],u=h.x-c.x,f=h.z-c.z,d=Math.hypot(u,f);if(d<2.3)continue;let m=Math.max(1,Math.round(d/3.3)),x=f/d,g=-u/d;for(let p=0;p<m;p++){let E=(p+.5)/m,S=E*d;if(S<1.2||d-S<1.2)continue;let v=c.x+u*E,U=c.z+f*E,T=v-x*.5,A=U-g*.5;yn(e,T,A)&&o.push({x:T,z:A,wx:v,wz:U,nx:x,nz:g,w:.344*d/m,h:.39*a,y:.555*a,taken:null})}}return o}function Tp(i,e,t,n){let{win:s,plain:r,roof:o}=i,a=(p,E)=>(p-n.cx)*n.vx+(E-n.cz)*n.vz,l=(p,E)=>(p-n.cx)*n.ux+(E-n.cz)*n.uz,c=Math.max(n.hv,.01),h=p=>t.gabled?Math.max(0,t.roofH*(1-Math.abs(p)/c)):0,u=.02,f=uu(e,t,n),d=f.length;if(d<3)return;let m=t.wallH,x=[0,0];for(let p=0;p<d;p++){let E=f[p],S=f[(p+1)%d],v=S.x-E.x,U=S.z-E.z,T=Math.hypot(v,U);if(T<.02)continue;let A=[U/T,0,-v/T],P=[E.x,0,E.z],w=[S.x,0,S.z],M=[E.x,m,E.z],I=[S.x,m,S.z];if(t.windows){let O=T<2.3?0:Math.max(1,Math.round(T/3.3)),G=O?0:.04,Y=O||.04;s.quad(P,w,I,M,[G,0],[Y,0],[Y,t.floors],[G,t.floors],t.wallCol,A)}else r.quad(P,w,I,M,x,x,x,x,t.wallCol,A);let H=m+h(E.v),B=m+h(S.v);if((H>m+.01||B>m+.01)&&r.quad(M,I,[S.x,B,S.z],[E.x,H,E.z],x,x,x,x,t.wallCol,A),t.parapet){let O=m+t.parapet;r.quad(M,I,[S.x,O,S.z],[E.x,O,E.z],x,x,x,x,t.trimCol,A)}}let g=[0,1,0];if(t.gabled){let p=Math.sqrt(1+(t.roofH/c)**2);for(let E of[1,-1]){let S=f.filter(U=>E*U.v>=-1e-4);if(S.length<3)continue;let v=Oi.triangulateShape(S.map(U=>new we(U.x,U.z)),[]);for(let U of v){let T=U.map(w=>S[w]),A=T.map(w=>[w.x,m+h(w.v),w.z]),P=T.map(w=>[l(w.x,w.z)/.9,Math.abs(w.v)*p/.9]);o.tri(A[0],A[1],A[2],P[0],P[1],P[2],t.roofCol,g)}}}else{let p=m+(t.parapet?.05:0),E=Oi.triangulateShape(f.map(S=>new we(S.x,S.z)),[]);for(let S of E){let v=S.map(U=>[f[U].x,p,f[U].z]);o.tri(v[0],v[1],v[2],hu,hu,hu,t.roofCol,g)}}}function FM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#d8d4cf",e.fillRect(0,0,128,128);let t=9,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<260;r++){let o=e.createRadialGradient(0,0,0,0,0,1),a=n()<.6?0:255,l=.05+n()*.16;o.addColorStop(0,`rgba(${a},${a},${a},${l})`),o.addColorStop(1,`rgba(${a},${a},${a},0)`);let c=n()*128,h=n()*128,u=3+n()*18;e.save(),e.translate(c,h),e.scale(u,u*(.4+n()*1.2)),e.fillStyle=o,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()}e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=1;for(let r=0;r<14;r++){let o=n()*128,a=n()*128;e.beginPath(),e.moveTo(o,a);for(let l=0;l<5;l++)o+=(n()-.5)*22,a+=n()*14,e.lineTo(o,a);e.stroke()}let s=new Xt(i);return s.wrapS=s.wrapT=cn,s.colorSpace=Mt,s.anisotropy=8,s}function Ip(){return{win:new Dt({map:UM(),vertexColors:!0,roughness:.9,metalness:0}),plain:new Dt({vertexColors:!0,roughness:.92,metalness:0,side:Qt}),roof:new Dt({map:OM(),vertexColors:!0,roughness:.82,metalness:0,side:Qt}),ruin:new Dt({map:FM(),vertexColors:!0,roughness:1,metalness:0,side:Qt})}}var Ei=new Ke("#141110"),Ap=new Ke("#2e2a27");function zM(i,e,t){let{p:n,o:s,box:r,area:o}=e,a=s.wallH,l=.3,c=a/s.floors,h=uu(n,{gabled:!1},r),u=h.length;if(u<3)return;let f=s.wallCol.clone().multiplyScalar(.5).lerp(Ei,.3),d=O=>f.clone().lerp(Ei,Math.min(1,O/(a*.6)+.15)),m=Ei.clone().multiplyScalar(.8),x=t()*9,g=t()*9,p=[0,1,0],E=[0,-1,0],S=(O,G)=>{let Y=.64+.22*Math.sin(O*.29+x)+.15*Math.sin(O*.93+g)+(t()-.5)*.25;return G&&(Y=Math.max(Y,.82+t()*.18)),a*Math.min(1,Math.max(.1,Y))},v=0;for(let O=0;O<u;O++){let G=h[O],Y=h[(O+1)%u],fe=Y.x-G.x,se=Y.z-G.z,Se=Math.hypot(fe,se);if(Se<.05)continue;let Ce=fe/Se,be=se/Se,ze=be,Ye=-Ce,re=(ve,ge,Ve)=>[G.x+Ce*ve+ze*ge,Ve,G.z+be*ve+Ye*ge],F=s.windows&&Se>=2.3?Math.max(1,Math.round(Se/3.3)):0,ae=[],he=[0,Se];for(let ve=0;ve<F;ve++){let ge=(ve+.5)/F*Se,Ve=.172*Se/F;ae.push([ge-Ve,ge+Ve]),he.push(ge-Ve,ge+Ve)}he.sort((ve,ge)=>ve-ge);let Ee=[];for(let ve=0;ve<he.length-1;ve++){let ge=he[ve],Ve=he[ve+1],K=Math.max(1,Math.ceil((Ve-ge)/1.3));for(let pe=0;pe<K;pe++)Ee.push([ge+(Ve-ge)*pe/K,ge+(Ve-ge)*(pe+1)/K])}for(let[ve,ge]of Ee){if(ge-ve<.02)continue;let Ve=(ve+ge)/2,pe=[[0,S(v+Ve,Ve<1||Se-Ve<1)]];if(ae.some(L=>Ve>L[0]&&Ve<L[1]))for(let L=0;L<s.floors;L++){let Me=L*c+.36*c,de=L*c+.75*c,Q=[];for(let[W,ne]of pe){if(de<=W||Me>=ne){Q.push([W,ne]);continue}Me>W&&Q.push([W,Me]),de<ne&&Q.push([de,ne])}pe=Q}for(let[L,Me]of pe){if(Me-L<.06)continue;let de=d(L),Q=d(Me),W=(C,b)=>[C/3,b/3];i.quad(re(ve,0,L),re(ge,0,L),re(ge,0,Me),re(ve,0,Me),W(v+ve,L),W(v+ge,L),W(v+ge,Me),W(v+ve,Me),[de,de,Q,Q],[ze,0,Ye]),i.quad(re(ve,-l,L),re(ge,-l,L),re(ge,-l,Me),re(ve,-l,Me),W(v+ve,L),W(v+ge,L),W(v+ge,Me),W(v+ve,Me),m,[-ze,0,-Ye]);let ne=W(v+ve,0),ie=W(v+ge,.1);i.quad(re(ve,0,Me),re(ge,0,Me),re(ge,-l,Me),re(ve,-l,Me),ne,ie,ie,ne,Ei,p),L>.01&&i.quad(re(ve,0,L),re(ge,0,L),re(ge,-l,L),re(ve,-l,L),ne,ie,ie,ne,Ei,E),i.quad(re(ve,0,L),re(ve,-l,L),re(ve,-l,Me),re(ve,0,Me),ne,ie,ie,ne,[de,de,Q,Q],[-Ce,0,-be]),i.quad(re(ge,0,L),re(ge,-l,L),re(ge,-l,Me),re(ge,0,Me),ne,ie,ie,ne,[de,de,Q,Q],[Ce,0,be])}}v+=Se}let U=Oi.triangulateShape(h.map(O=>new we(O.x,O.z)),[]);for(let O of U){let G=O.map(Y=>[h[Y].x,.08,h[Y].z]);i.tri(G[0],G[1],G[2],[G[0][0]/3,G[0][2]/3],[G[1][0]/3,G[1][2]/3],[G[2][0]/3,G[2][2]/3],Ap,p)}let T=un(n),A=Math.atan2(r.uz,r.ux),P=()=>{for(let O=0;O<12;O++){let G=T.x0+t()*(T.x1-T.x0),Y=T.z0+t()*(T.z1-T.z0);if(yn(n,G,Y))return[G,Y]}return[r.cx,r.cz]},w=s.roofCol.clone().multiplyScalar(.35).lerp(Ei,.4),M=s.wallCol.clone().multiplyScalar(.3).lerp(Ei,.4),I=[Ei,Ap,w,M,Ei],H=Math.min(70,Math.round(o/4));for(let O=0;O<H;O++){let[G,Y]=P(),fe=t()<.25;i.box(G,Y,-.1+t()*.25,(fe?1.6:.5)+t()*1.4,.4+t()*(fe?1.6:.8),.15+t()*(fe?.9:.45),A+t()*6.28,I[t()*I.length|0],(t()-.5)*.5)}let B=Math.min(14,3+Math.round(o/20));for(let O=0;O<B;O++){let[G,Y]=P(),fe=t()*6.28,se=2.5+t()*Math.min(5,Math.max(r.hu,r.hv)),Se=t()<.55,Ce=G+Math.cos(fe)*se,be=Y+Math.sin(fe)*se,ze=Se?Math.min(a*.8,.8+t()*a*.6):.2+t()*.3,Ye=yn(n,Ce,be)?[Ce,ze,be]:[G+Math.cos(fe)*se*.5,ze,Y+Math.sin(fe)*se*.5];i.beam([G,.15+t()*.2,Y],Ye,.2+t()*.12,Ei)}}var BM=[.012,.01,.009];function Sl(i,e){if(i.char=e,!!i.refs)for(let t of i.refs){let n=t.attr.array;t.orig||(t.orig=n.slice(t.s,t.e));for(let s=0;s<t.orig.length;s++)n[t.s+s]=t.orig[s]+(BM[s%3]-t.orig[s])*e;t.attr.clearUpdateRanges(),t.attr.addUpdateRange(t.s,t.e-t.s),t.attr.needsUpdate=!0}}function fu(i,e){let t={win:new zr,plain:new zr,roof:new zr,ruin:new zr},n=[];for(let o of i){let{p:a,o:l,box:c,area:h}=o,u=bi(o.seed),f=(m,x)=>{let g=new Ke(m),p=1+(u()-.5)*2*x;return g.r*=p,g.g*=p,g.b*=p,g};if(o.ruin){if(zM(t.ruin,o,bi(o.seed*7+3)),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,x=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*x,p=c.cz+c.uz*m+c.vz*x;yn(a,g,p)&&t.ruin.box(g,p,0,.75,.6,l.wallH+l.roofH*(1-Math.abs(x)/c.hv)+.85,Math.atan2(c.uz,c.ux),f("#2a1c17",.1))}o.refs=null;continue}let d={win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length};if(Tp(t,a,l,c),l.gabled&&l.windows&&h>60&&u()<.8){let m=(u()-.5)*c.hu*1.2,x=(u()-.5)*c.hv*.5,g=c.cx+c.ux*m+c.vx*x,p=c.cz+c.uz*m+c.vz*x;if(yn(a,g,p)){let E=l.wallH+l.roofH*(1-Math.abs(x)/c.hv);t.plain.box(g,p,E-.9,.75,.6,1.75,Math.atan2(c.uz,c.ux),f(u()<.5?"#8a4a38":"#cfcabd",.08))}}if(o.isChurch&&c.hu>8){let m=c.ux<0?1:-1,x=Math.min(c.hv*2*.95,8),g=c.hu-x/2,p=c.cx+c.ux*m*g,E=c.cz+c.uz*m*g,S=x/2,v=[];for(let[T,A]of[[-S,-S],[S,-S],[S,S],[-S,S]])v.push(p+c.ux*T+c.vx*A,E+c.uz*T+c.vz*A);let U=ou(v)<0?[v[6],v[7],v[4],v[5],v[2],v[3],v[0],v[1]]:v;Tp(t,U,{wallH:15,gabled:!0,roofH:4.2,windows:!1,wallCol:l.wallCol,roofCol:l.roofCol,parapet:0,floors:1},fs(U))}if(!l.gabled&&l.parapet&&h>350){let m=un(a),x=Math.min(9,Math.floor(h/260)),g=Math.atan2(c.uz,c.ux);for(let p=0,E=0;p<x&&E<60;E++){let S=m.x0+u()*(m.x1-m.x0),v=m.z0+u()*(m.z1-m.z0);if(!yn(a,S,v))continue;let U=!0;for(let[T,A]of[[3,0],[-3,0],[0,3],[0,-3]])yn(a,S+T,v+A)||(U=!1);U&&(u()<.5?t.plain.box(S,v,l.wallH,1.6+u()*1.8,1.4+u()*1.2,.8+u()*.7,g,f("#b4b6b8",.08)):t.plain.box(S,v,l.wallH,2.2,2.2,.35,g,f("#9fc0cf",.05)),p++)}}n.push([o,d,{win:t.win.col.length,plain:t.plain.col.length,roof:t.roof.col.length}])}let s=new Ht,r={};for(let o of["win","plain","roof","ruin"])t[o].pos.length&&s.add(r[o]=t[o].mesh(e[o]));for(let[o,a,l]of n){o.refs=[];for(let c of["win","plain","roof"])l[c]>a[c]&&o.refs.push({attr:r[c].geometry.getAttribute("color"),s:a[c],e:l[c]});o.char&&Sl(o,o.char)}return s}function Cn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Pp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function du(i,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Do||e===gl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Do)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var bl=(i,e,t)=>{let n=Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)};function Vt(i,e,{jitter:t=0,shadeY:n=0,wobble:s=0}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position;if(s)for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h),d=o.getZ(h),m=1+(bl(u,f,d)-.5)*s;o.setXYZ(h,u*m,f*(1+(bl(d,u,f)-.5)*s),d*m)}r.computeVertexNormals();let a=new Ke(e),l=new Float32Array(o.count*3),c=r.attributes.normal;for(let h=0;h<o.count;h+=3){let f=(1+(c.getY(h)+c.getY(h+1)+c.getY(h+2))/3*n)*(1+(bl(o.getX(h),o.getY(h),o.getZ(h))-.5)*t);for(let d=0;d<3;d++)l.set([a.r*f,a.g*f,a.b*f],(h+d)*3)}return r.setAttribute("color",new Ft(l,3)),r}function kM(){let i=[Vt(new Tn(.16,.3,2.8,5,1,!0).translate(0,1.4,0),"#584232",{jitter:.15})];i.push(Vt(new Mi(2.2,1).scale(1,.86,1).translate(0,4.2,0),"#4d7733",{jitter:.24,shadeY:.3,wobble:.24}));for(let[e,t,n,s]of[[1.3,3.5,.6,1.5],[-1.1,3.6,-.8,1.6],[-.2,3.4,1.3,1.35]])i.push(Vt(new Mi(s,0).scale(1,.86,1).translate(e,t,n),"#4d7733",{jitter:.24,shadeY:.3,wobble:.2}));return Cn(i)}function HM(){return Cn([Vt(new Tn(.14,.24,2.4,4,1,!0).translate(0,1.2,0),"#584232",{jitter:.15}),Vt(new Mi(2,1).scale(1,.92,1).translate(0,3.7,0),"#52803a",{jitter:.26,shadeY:.3,wobble:.3})])}function VM(){return Cn([Vt(new Tn(.16,.26,3,4,1,!0).translate(0,1.5,0),"#4f3d2e",{jitter:.15}),Vt(new Mi(2.3,0).scale(1,.95,1).translate(0,4.6,0),"#44702f",{jitter:.26,shadeY:.3,wobble:.3}),Vt(new Mi(1.7,0).scale(1,.9,1).translate(1.1,3.6,.7),"#44702f",{jitter:.26,shadeY:.3,wobble:.3})])}function GM(){let i=[Vt(new Tn(.14,.24,1.6,4,1,!0).translate(0,.8,0),"#4f3b2c",{jitter:.15})];for(let[e,t,n]of[[2.2,1.7,2.6],[3.7,1.3,2.4],[5.1,.85,2.2]])i.push(Vt(new il(t,n,6,1,!0).translate(0,e,0),"#345a32",{jitter:.2,shadeY:.2}));return Cn(i)}function WM(){return Cn([Vt(new Mi(1,0).scale(1,.75,1).translate(0,.55,0),"#4c7234",{jitter:.25,shadeY:.3,wobble:.3}),Vt(new Mi(.7,0).scale(1,.8,1).translate(.75,.42,.3),"#4c7234",{jitter:.25,shadeY:.3,wobble:.3})])}function Up(i,e){let t=new To;return i.forEach(([n,s],r)=>r?t.lineTo(n,s):t.moveTo(n,s)),new sl(t,{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function XM(){return Cn([Vt(Up([[-2.12,.3],[2.12,.3],[2.18,.6],[2.04,.8],[.8,.9],[-1.6,.92],[-2.1,.86],[-2.18,.6]],1.8),"#ffffff",{shadeY:.12}),Vt(new tn(1.42,.06,1.3).translate(0,1.42,-.62),"#ffffff",{shadeY:.12})])}function qM(){let i=[Vt(Up([[.82,.89],[-1.6,.91],[-1.34,1.4],[.06,1.41]],1.6),"#1c2731",{shadeY:-.25}),Vt(new tn(1.84,.2,.16).translate(0,.42,2.17),"#2a2b2d"),Vt(new tn(1.84,.2,.16).translate(0,.42,-2.17),"#2a2b2d"),Vt(new tn(1.6,.18,3.9).translate(0,.22,0),"#1a1a1b")];for(let e of[-.6,.6])i.push(Vt(new tn(.42,.12,.06).translate(e,.66,2.16),"#f4f0dc")),i.push(Vt(new tn(.38,.12,.06).translate(e,.68,-2.17),"#b3201c"));for(let[e,t]of[[.8,1.35],[-.8,1.35],[.8,-1.38],[-.8,-1.38]])i.push(Vt(new Tn(.34,.34,.24,10).rotateZ(Math.PI/2).translate(e,.34,t),"#161616")),i.push(Vt(new Tn(.17,.17,.25,8).rotateZ(Math.PI/2).translate(e*1.005,.34,t),"#8c9094"));return Cn(i)}var _u={value:0};function YM(i){return i.onBeforeCompile=e=>{e.uniforms.windTime=_u,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float windTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float swayH = max( 0.0, transformed.y - 1.6 );
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.071 + ip.z * 0.053;
  float gust = 0.6 + 0.4 * sin( windTime * 0.23 + ip.x * 0.004 );
  transformed.x += ( sin( windTime * 1.35 + ph ) * 0.03 + sin( windTime * 3.1 + ph * 2.7 ) * 0.008 ) * swayH * gust;
  transformed.z += cos( windTime * 1.1 + ph * 1.3 ) * 0.02 * swayH * gust;
#endif`)},i.customProgramCacheKey=()=>"sway",i}function Op(){return{leafy:kM(),small:HM(),forest:VM(),conifer:GM(),bush:WM(),car:XM(),carTrim:qM(),hedge:Vt(new tn(1,1,1),"#3f6630",{jitter:.1,shadeY:.15}),green:YM(new Dt({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0})),paintwork:new Dt({vertexColors:!0,roughness:.4,metalness:.3,flatShading:!0}),trim:new Dt({vertexColors:!0,roughness:.35,metalness:.2,flatShading:!0})}}var Lp=["#e8e8e6","#c9ccd0","#2a2c30","#8d9196","#1f3554","#7e1f1f","#5d6268","#f2f2f0","#3b4a3f","#b8b19f","#274a6b"],$M=new Set(["residential","unclassified","tertiary","living_street"]),pu=new _n,mu=new D(0,1,0),gu=new D,xu=new D,Dp=new at,Np=new Ke;function ps(i,e,t,n,s,r){if(!t.length)return;let o=new Ir(e,n,t.length);for(let a=0;a<t.length;a++)s(t[a],Dp),o.setMatrixAt(a,Dp),r(t[a],Np),o.setColorAt(a,Np);o.castShadow=o.receiveShadow=!0,o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),i.add(o)}function Fp(i,e,t,n){let[s,r,o,a]=i,l=[],c=[],h=[],u=[],f=[],d=[],m=[],x=(T,A)=>T>=s&&T<o&&A>=r&&A<a,g=(T,A,P)=>t.building(T,A)||t.building(T+P,A)||t.building(T-P,A)||t.building(T,A+P)||t.building(T,A-P),p=(T,A,P)=>t.road(T,A)||t.road(T+P,A)||t.road(T-P,A)||t.road(T,A+P)||t.road(T,A-P),E=(T,A,P,w)=>T.push({x:A,z:P,s:w,rot:n()*Math.PI*2,tint:n(),sq:.85+n()*.35});for(let T=0;T<e.trees.length;T+=2)E(l,e.trees[T],e.trees[T+1],1.1+n()*.5);for(let T of e.lines){if(T.k!=="tree_row")continue;let A=0;for(let P=0;P+3<T.p.length;P+=2){let w=T.p[P],M=T.p[P+1],I=T.p[P+2]-w,H=T.p[P+3]-M,B=Math.hypot(I,H);if(B<.01)continue;let O=A;for(;O<B;O+=8){let G=w+I*O/B,Y=M+H*O/B;x(G,Y)&&E(l,G,Y,1.1+n()*.4)}A=O-B}}for(let T of e.areas){let A=lu.has(T.k),P=T.k==="scrub";if(!A&&!P)continue;let w=un(T.p),M=Math.max(w.x0,s),I=Math.min(w.x1,o),H=Math.max(w.z0,r),B=Math.min(w.z1,a);if(I<=M||B<=H)continue;let O=(I-M)*(B-H)/(A?62:30);for(let G=0;G<O;G++){let Y=M+n()*(I-M),fe=H+n()*(B-H);!yn(T.p,Y,fe)||g(Y,fe,2)||p(Y,fe,1)||(A?(n()<.18?E(u,Y,fe,1.2+n()*.9):E(h,Y,fe,1.15+n()*1),n()<.22&&E(f,Y+n()*3,fe+n()*3,.9+n()*.9)):n()<.25?E(c,Y,fe,.6+n()*.5):E(f,Y,fe,.8+n()*1.1))}}let S=new Set,v=(o-s)*(a-r)/62;for(let T=0;T<v;T++){let A=s+n()*(o-s),P=r+n()*(a-r);if(!t.nearHouse(A,P)||t.open(A,P)||g(A,P,2.5)||p(A,P,1.5))continue;let w=Math.floor(A/3.5)+","+Math.floor(P/3.5);if(S.has(w))continue;S.add(w);let M=n();M<.42?E(f,A,P,.7+n()*.9):M<.8?E(c,A,P,.55+n()*.65):M<.9?E(l,A,P,.75+n()*.55):E(u,A,P,.6+n()*.6)}for(let T of e.lines)if(T.k==="hedge")for(let A=0;A+3<T.p.length;A+=2){let P=T.p[A],w=T.p[A+1],M=T.p[A+2],I=T.p[A+3];x((P+M)/2,(w+I)/2)&&d.push({x:(P+M)/2,z:(w+I)/2,len:Math.hypot(M-P,I-w),ang:Math.atan2(-(I-w),M-P),tint:n(),h:1.6,w:1.3})}for(let T of e.roads){if(!$M.has(T.k)||T.tn||T.br)continue;let A=ds(T)/2+(An[T.k].side||0)+2;for(let P of[-1,1]){let w=0,M=1.1+n()*.7,I=0;for(let H=0;H+3<T.p.length;H+=2){let B=T.p[H],O=T.p[H+1],G=T.p[H+2]-B,Y=T.p[H+3]-O,fe=Math.hypot(G,Y);if(fe<1)continue;let se=-Y/fe*P,Se=G/fe*P,Ce=Math.max(1,Math.round(fe/4));for(let be=0;be<Ce;be++){let ze=(be+.5)/Ce,Ye=B+G*ze+se*A,re=O+Y*ze+Se*A;if(I<=0&&(I=3+(n()*6|0),w=n()<.75?1:2,M=1+n()*.9,n()<.22&&(w+=6)),I--,w>0&&I<w||!x(Ye,re)||t.open(Ye,re)||t.road(Ye,re)||g(Ye,re,1)||t.road(Ye+se*3,re+Se*3))continue;let F=!1;for(let ae of[5,10,15,20,26])if(t.building(Ye+se*ae,re+Se*ae)){F=!0;break}F&&d.push({x:Ye,z:re,len:fe/Ce-.8,ang:Math.atan2(-Y,G),tint:n(),h:M,w:.9+n()*.3})}}}}let U=(T,A,P)=>m.push({x:T,z:A,ang:P+(n()<.5?Math.PI:0)+(n()-.5)*.06,c:Lp[n()*Lp.length|0]});for(let T of e.areas){if(T.k!=="parking")continue;let A=fs(T.p);if(!(A.hu>400))for(let P=-A.hv+3;P<A.hv-2;P+=11.5)for(let w=-A.hu+1.6;w<A.hu-1;w+=2.6){let M=A.cx+A.ux*w+A.vx*P,I=A.cz+A.uz*w+A.vz*P;x(M,I)&&(bl(Math.round(M*2),3,Math.round(I*2))>.5||!yn(T.p,M,I)||t.road(M,I)||t.building(M,I)||U(M,I,Math.atan2(A.vx,A.vz)))}}for(let T of e.roads){if(T.k!=="residential"||T.tn||T.br)continue;let A=ds(T)/2-1.05,P=6+n()*30;for(let w=0;w+3<T.p.length;w+=2){let M=T.p[w],I=T.p[w+1],H=T.p[w+2]-M,B=T.p[w+3]-I,O=Math.hypot(H,B);if(!(O<.01)){for(;P<O;){let G=n()<.5?1:-1,Y=M+H*P/O+-B/O*A*G,fe=I+B*P/O+H/O*A*G;x(Y,fe)&&!t.building(Y,fe)&&U(Y,fe,Math.atan2(H,B)),P+=14+n()*46}P-=O}}}return{leafy:l,small:c,forest:h,conifer:u,bushes:f,hedges:d,cars:m}}function zp(i){let e=[];for(let t of i.hedges){let n=Math.cos(t.ang)*(t.len+.8)/2,s=-Math.sin(t.ang)*(t.len+.8)/2;e.push(t.x-n,t.z-s,t.x+n,t.z+s,1)}for(let t of i.cars){let n=Math.sin(t.ang)*2.15,s=Math.cos(t.ang)*2.15,r=Math.cos(t.ang)*.9,o=-Math.sin(t.ang)*.9;e.push(t.x-n,t.z-s,t.x+n,t.z+s,2,t.x-r,t.z-o,t.x+r,t.z+o,2)}return new Float32Array(e)}function Bp(i,e){let{leafy:t,small:n,forest:s,conifer:r,bushes:o,hedges:a,cars:l}=i,c=new Ht,h=(d,m)=>m.compose(gu.set(d.x,0,d.z),pu.setFromAxisAngle(mu,d.rot),xu.set(d.s,d.s*d.sq,d.s)),u=(d,m)=>m.setRGB(.72+d.tint*.5,.82+d.tint*7%1*.26,.6+d.tint*13%1*.45);ps(c,e.leafy,t,e.green,h,u),ps(c,e.small,n,e.green,h,u),ps(c,e.forest,s,e.green,h,u),ps(c,e.conifer,r,e.green,h,u),ps(c,e.bush,o,e.green,h,u),ps(c,e.hedge,a,e.green,(d,m)=>m.compose(gu.set(d.x,d.h/2,d.z),pu.setFromAxisAngle(mu,d.ang),xu.set(d.len+.8,d.h,d.w)),u);let f=(d,m)=>m.compose(gu.set(d.x,0,d.z),pu.setFromAxisAngle(mu,d.ang),xu.set(1,1,1));return ps(c,e.car,l,e.paintwork,f,(d,m)=>m.set(d.c)),ps(c,e.carTrim,l,e.trim,f,(d,m)=>m.setRGB(1,1,1)),c}var El=34,No=30,yu=26e6,Uo=170;function kp(i,e,t){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");if(t){s.fillStyle="#808080",s.fillRect(0,0,e,e);for(let o=0;o<t;o++){let a=i()*e,l=i()*e,c=e*(.04+i()*i()*.2),h=i()<.5;for(let u of[-e,0,e])for(let f of[-e,0,e]){let d=s.createRadialGradient(a+u,l+f,0,a+u,l+f,c);d.addColorStop(0,h?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),d.addColorStop(1,h?"rgba(255,255,255,0)":"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(a+u-c,l+f-c,c*2,c*2)}}}else{let o=s.createImageData(e,e);for(let a=0;a<o.data.length;a+=4){let l=128+(i()-.5)*150*(i()<.08?1.6:1);o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0)}let r=new Xt(n);return r.wrapS=r.wrapT=cn,r.anisotropy=8,r}function KM(i,e=512){let t=c=>{let h=document.createElement("canvas");h.width=h.height=e;let u=h.getContext("2d");return u.fillStyle="#808080",u.fillRect(0,0,e,e),c(u),u.getImageData(0,0,e,e).data},n=(c,h)=>{for(let u of[-e,0,e])for(let f of[-e,0,e])c.save(),c.translate(u,f),h(),c.restore()},s=t(c=>{c.lineCap="round";for(let h=0;h<9e3;h++){let u=i()*e,f=i()*e,d=-Math.PI/2+(i()-.5)*1.6,m=3+i()*7,x=i()<.5?0:255;c.strokeStyle=`rgba(${x},${x},${x},${.18+i()*.22})`,c.lineWidth=1+i()*1.2,n(c,()=>{c.beginPath(),c.moveTo(u,f),c.lineTo(u+Math.cos(d)*m,f+Math.sin(d)*m),c.stroke()})}}),r=t(c=>{for(let h=0;h<70;h++){let u=i()*e,f=i()*e,d=e*(.02+i()*.09),m=i()<.5?0:255;n(c,()=>{let x=c.createRadialGradient(u,f,0,u,f,d);x.addColorStop(0,`rgba(${m},${m},${m},0.35)`),x.addColorStop(1,`rgba(${m},${m},${m},0)`),c.fillStyle=x,c.fillRect(u-d,f-d,d*2,d*2)})}}),o=new ImageData(e,e);for(let c=0;c<o.data.length;c+=4){let h=i(),u=128+(i()-.5)*70+(h<.04?70:h>.97?-60:0);o.data[c]=s[c],o.data[c+1]=u,o.data[c+2]=r[c],o.data[c+3]=255}let a=document.createElement("canvas");a.width=a.height=e,a.getContext("2d").putImageData(o,0,0);let l=new Xt(a);return l.wrapS=l.wrapT=cn,l.anisotropy=8,l}function Hp(i,e,t,n,s){let r=t.T,o=n.capabilities.getMaxAnisotropy(),a=Rp(e.buildings,s),l=e.areas.map(F=>{let ae=un(F.p);return{p:F.p,k:F.k,bb:ae,size:(ae.x1-ae.x0)*(ae.z1-ae.z0)}}).sort((F,ae)=>ae.size-F.size),c=kp(s,256,0),h=kp(s,256,260),u=KM(s);function f(F,ae,he,Ee,ve){let ge=new Dt({map:F,roughness:.96,metalness:0}),Ve=new St(ae,he,Ee,ve);return ge.onBeforeCompile=K=>{K.uniforms.detailMap={value:c},K.uniforms.mottleMap={value:h},K.uniforms.surfaceMap={value:u},K.uniforms.groundRect={value:Ve},K.fragmentShader=K.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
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
  diffuseColor.rgb *= ( 0.8 + 0.4 * texture2D( detailMap, gw * 0.14 ).r ) * ( 0.84 + 0.32 * texture2D( mottleMap, gw * 0.0057 ).r );`)},ge.customProgramCacheKey=()=>"ground",ge}let d=new Array(t.nx*t.nz).fill(null),m=[];for(let F=0;F<t.nz;F++)for(let ae=0;ae<t.nx;ae++){if(!t.active(ae,F))continue;let he=t.x0+ae*r,Ee=t.z0+F*r,ve={i:F*t.nx+ae,x0:he,z0:Ee,x1:he+r,z1:Ee+r,cx:he+r/2,cz:Ee+r/2,F:{sea:[],islands:[],areas:[],lines:[],roads:[],buildings:[],trees:[]},own:[],ground:null,res:0,content:null,used:0,d:0};d[ve.i]=ve,m.push(ve)}let x=(F,ae,he)=>{let Ee=Math.max(0,Math.floor((F.x0-El-t.x0)/r)),ve=Math.min(t.nx-1,Math.floor((F.x1+El-t.x0)/r)),ge=Math.max(0,Math.floor((F.z0-El-t.z0)/r)),Ve=Math.min(t.nz-1,Math.floor((F.z1+El-t.z0)/r));for(let K=ge;K<=Ve;K++)for(let pe=Ee;pe<=ve;pe++){let L=d[K*t.nx+pe];L&&L.F[ae].push(he)}};for(let F of e.sea)x(un(F),"sea",F);for(let F of e.islands)x(un(F),"islands",F);for(let F of l)x(F.bb,"areas",F);for(let F of e.lines)x(un(F.p),"lines",F);for(let F of e.roads)x(un(F.p),"roads",F);for(let F of a){x(un(F.p),"buildings",F);let ae=d[Math.floor((F.box.cz-t.z0)/r)*t.nx+Math.floor((F.box.cx-t.x0)/r)];ae&&(ae.own.push(F),F.tile=ae)}for(let F=0;F<e.trees.length;F+=2){let ae=d[Math.floor((e.trees[F+1]-t.z0)/r)*t.nx+Math.floor((e.trees[F]-t.x0)/r)];ae&&ae.F.trees.push(e.trees[F],e.trees[F+1])}let g=Math.min(4096,n.capabilities.maxTextureSize),p=Math.max(t.w,t.h)/g;{let F=document.createElement("canvas");F.width=Math.ceil(t.w/p),F.height=Math.ceil(t.h/p);let ae=F.getContext("2d");ae.setTransform(1/p,0,0,1/p,-t.x0/p,-t.z0/p),cu(ae,{sea:e.sea,islands:e.islands,areas:l,lines:e.lines,roads:e.roads,buildings:a},{mpp:p,roofs:!0,rect:[t.x0,t.z0,t.x1,t.z1],M:t});let he=new Xt(F);he.colorSpace=Mt,he.anisotropy=o;let Ee=new ct(new qn(t.w,t.h).rotateX(-Math.PI/2),f(he,t.x0,t.z0,t.w,t.h));Ee.position.set(t.cx,-.45,t.cz),Ee.receiveShadow=!0,i.add(Ee)}let E=new Ht,S=new Ht;i.add(E,S);let v=new qn(r,r).rotateX(-Math.PI/2),U=Ip(),T=Op(),A=r+No*2,P=document.createElement("canvas"),w=document.createElement("canvas");P.width=P.height=w.width=w.height=A;let M=P.getContext("2d",{willReadFrequently:!0}),I=w.getContext("2d",{willReadFrequently:!0}),H=0,B=0,O=!0;function G(F){F.ground&&(E.remove(F.ground),F.ground.material.map.dispose(),F.ground.material.dispose(),H-=F.res*F.res,F.ground=null,F.res=0)}function Y(F,ae){let he=document.createElement("canvas");he.width=he.height=ae;let Ee=he.getContext("2d"),ve=ae/r;Ee.setTransform(ve,0,0,ve,-F.x0*ve,-F.z0*ve),cu(Ee,F.F,{mpp:r/ae,roofs:ae<=256,rect:[F.x0,F.z0,F.x1,F.z1],M:t});let ge=new Xt(he);ge.colorSpace=Mt,ge.anisotropy=o,ge.onUpdate=()=>{he.width=he.height=1},G(F),F.ground=new ct(v,f(ge,F.x0,F.z0,r,r)),F.ground.position.set(F.cx,0,F.cz),F.ground.receiveShadow=!0,E.add(F.ground),F.res=ae,H+=ae*ae}function fe(F){F.content&&(S.remove(F.content),F.content.traverse(ae=>{ae.isInstancedMesh?ae.dispose():ae.isMesh&&ae.geometry.dispose()}),F.content=null,B--)}function se(F){let ae=[F.x0-No,F.z0-No,F.x1+No,F.z1+No],he=Sp(M,I,F.F,ae),Ee=Fp([F.x0,F.z0,F.x1,F.z1],F.F,he,bi(7919*(F.i+1)));return F.cover||(F.cover=zp(Ee)),Ee}function Se(F,ae,he,Ee){let ve=he-F,ge=Ee-ae,Ve=Math.hypot(ve,ge);if(Ve<1)return 0;let K=F+ve/Ve*.3,pe=ae+ge/Ve*.3,L=Math.min(3.6,Ve-1),Me=F+ve/Ve*L,de=ae+ge/Ve*L,Q=Me-K,W=de-pe,ne=0,ie=Math.floor((Math.min(K,Me)-4-t.x0)/r),C=Math.floor((Math.max(K,Me)+4-t.x0)/r),b=Math.floor((Math.min(pe,de)-4-t.z0)/r),z=Math.floor((Math.max(pe,de)+4-t.z0)/r);for(let te=b;te<=z;te++)for(let X=ie;X<=C;X++){if(X<0||te<0||X>=t.nx||te>=t.nz)continue;let q=d[te*t.nx+X];if(!q)continue;q.cover||se(q);let me=q.cover;for(let ue=0;ue<me.length;ue+=5){if(me[ue+4]<=ne)continue;let Ae=me[ue]-K,Oe=me[ue+1]-pe,xe=me[ue+2]-me[ue],De=me[ue+3]-me[ue+1],Xe=Q*De-W*xe;if(Math.abs(Xe)<1e-9)continue;let Be=(Ae*De-Oe*xe)/Xe,Te=(Ae*W-Oe*Q)/Xe;Be>=0&&Be<=1&&Te>=0&&Te<=1&&(ne=me[ue+4])}}return ne}function Ce(F){let ae=new Ht;ae.userData.bld=fu(F.own,U),ae.add(ae.userData.bld);let he=Bp(se(F),T);he.visible=O,ae.add(he),ae.userData.scenery=he,F.content=ae,S.add(ae),B++}function be(F){let ae=F.tile;if(!ae||!ae.content)return;let he=ae.content.userData.bld;ae.content.remove(he),he.traverse(Ee=>{Ee.isMesh&&Ee.geometry.dispose()}),ae.content.userData.bld=fu(ae.own,U),ae.content.add(ae.content.userData.bld)}let ze=0,Ye=[];function re(F,ae=6){ze++;let he=F.dist,Ee=he<430?1024:he<950?512:he<2300?256:0,ve=he<2600,ge=he<1300;if(E.visible=Ee>0,S.visible=ve,ge!==O){O=ge;for(let L of m)L.content&&(L.content.userData.scenery.visible=O)}if(Ye.length=0,ve){let L=Math.max(0,Math.floor((F.x0-r/2-t.x0)/r)),Me=Math.min(t.nx-1,Math.floor((F.x1+r/2-t.x0)/r)),de=Math.max(0,Math.floor((F.z0-r/2-t.z0)/r)),Q=Math.min(t.nz-1,Math.floor((F.z1+r/2-t.z0)/r));for(let W=de;W<=Q;W++)for(let ne=L;ne<=Me;ne++){let ie=d[W*t.nx+ne];ie&&(ie.d=Math.hypot(ie.cx-F.cx,ie.cz-F.cz),ie.used=ze,Ye.push(ie))}Ye.sort((W,ne)=>W.d-ne.d),Ye.length>Uo-10&&(Ye.length=Uo-10)}let Ve=performance.now(),K=0,pe=0;for(let L of Ye){let Me=Ee>0&&L.res<Ee,de=!L.content;if(!(!Me&&!de)){if(K>0&&performance.now()-Ve>ae){pe++;continue}if(Me&&(Y(L,Ee),K++,de&&performance.now()-Ve>ae)){pe++;continue}de&&(Ce(L),K++)}}if(H>yu||B>Uo){let L=m.filter(Me=>Me.ground||Me.content).sort((Me,de)=>Me.used-de.used);for(let Me of L){if(H<=yu&&B<=Uo)break;let de=Me.used===ze;H>yu&&Me.ground&&(!de||Me.res>Ee)&&G(Me),B>Uo&&Me.content&&!de&&fe(Me)}}return pe}return{update:re,buildings:a,tiles:m,coverToward:Se,rebuildBuilding:be,stats:()=>({tiles:m.length,ground:m.filter(F=>F.ground).length,content:B,groundMPx:Math.round(H/1e6)})}}var Fn=2,wl=720,ZM=450;function Vp(i,e,t){let n=Math.ceil(i.w/Fn),s=Math.ceil(i.h/Fn),r=new Uint8Array(n*s);{let W=document.createElement("canvas");W.width=n,W.height=512;let ne=W.getContext("2d",{willReadFrequently:!0}),ie=X=>{ne.beginPath(),ne.moveTo(X[0],X[1]);for(let q=2;q<X.length;q+=2)ne.lineTo(X[q],X[q+1]);ne.closePath(),ne.fill()},C=X=>{let q=1/0,me=-1/0;for(let ue=1;ue<X.length;ue+=2)X[ue]<q&&(q=X[ue]),X[ue]>me&&(me=X[ue]);return[q,me]},b=[],z=(X,q)=>{let[me,ue]=C(X);b.push({p:X,kind:q,a:me,b:ue})};for(let X of e.sea)z(X,"water");for(let X of e.islands)z(X,"land");for(let X of e.areas)au.has(X.k)&&z(X.p,"water");for(let X of e.roads)X.br&&An[X.k]&&z(X.p,"bridge:"+(ds(X)+3));for(let X of t)z(X.p,"building");for(let X=0;X<s;X+=512){let q=i.z0+X*Fn-4,me=i.z0+(X+512)*Fn+4;ne.setTransform(1,0,0,1,0,0),ne.fillStyle="#000",ne.fillRect(0,0,n,512),ne.setTransform(1/Fn,0,0,1/Fn,-i.x0/Fn,-i.z0/Fn-X),ne.lineCap="round",ne.lineJoin="round";for(let Oe of b)if(!(Oe.b<q||Oe.a>me))if(Oe.kind==="water")ne.fillStyle="#0000ff",ie(Oe.p);else if(Oe.kind==="land")ne.fillStyle="#000000",ie(Oe.p);else if(Oe.kind==="building")ne.fillStyle="#ff0000",ie(Oe.p);else{ne.strokeStyle="#000000",ne.lineWidth=parseFloat(Oe.kind.slice(7)),ne.beginPath(),ne.moveTo(Oe.p[0],Oe.p[1]);for(let xe=2;xe<Oe.p.length;xe+=2)ne.lineTo(Oe.p[xe],Oe.p[xe+1]);ne.stroke()}let ue=Math.min(512,s-X),Ae=ne.getImageData(0,0,n,ue).data;for(let Oe=0,xe=n*ue,De=X*n;Oe<xe;Oe++)r[De+Oe]=Ae[Oe*4]>90?1:Ae[Oe*4+2]>90?2:0}let te=i.T/Fn;for(let X=0;X<i.nz;X++)for(let q=0;q<i.nx;q++)if(!i.active(q,X))for(let me=X*te;me<(X+1)*te;me++)r.fill(2,me*n+q*te,me*n+(q+1)*te)}let o=Q=>Math.floor((Q-i.x0)/Fn),a=Q=>Math.floor((Q-i.z0)/Fn),l=Q=>(Q+.5)*Fn+i.x0,c=Q=>(Q+.5)*Fn+i.z0,h=(Q,W)=>Q>=0&&W>=0&&Q<n&&W<s;function u(Q,W){let ne=o(Q),ie=a(W);return!h(ne,ie)||r[ie*n+ne]!==0}function f(Q,W){if(!u(Q,W))return[Q,W];let ne=o(Q),ie=a(W);for(let C=1;C<60;C++){let b=null,z=1/0;for(let te=-C;te<=C;te++)for(let X=-C;X<=C;X++){if(Math.max(Math.abs(X),Math.abs(te))!==C)continue;let q=ne+X,me=ie+te;if(!h(q,me)||r[me*n+q])continue;let ue=(l(q)-Q)**2+(c(me)-W)**2;ue<z&&(z=ue,b=[l(q),c(me)])}if(b)return b}return[Q,W]}let d=16,m=[],x=new Map,g=(Q,W)=>(Q+4096)*8192+W+4096;for(let Q of t){let W=Q.p,ne=W.length;for(let ie=0;ie<ne;ie+=2){let C=(ie+2)%ne,b=W[ie],z=W[ie+1],te=W[C],X=W[C+1],q=m.length/4;m.push(b,z,te,X);let me=Math.floor(Math.min(b,te)/d),ue=Math.floor(Math.max(b,te)/d),Ae=Math.floor(Math.min(z,X)/d),Oe=Math.floor(Math.max(z,X)/d);for(let xe=Ae;xe<=Oe;xe++)for(let De=me;De<=ue;De++){let Xe=g(De,xe),Be=x.get(Xe);Be||x.set(Xe,Be=[]),Be.push(q)}}}let p=new Float32Array(m),E=new Uint32Array(p.length/4),S=0;function v(Q,W,ne,ie,C=1,b=1){let z=ne-Q,te=ie-W,X=Math.hypot(z,te);if(X<1e-4)return 1;let q=C/X,me=1-b/X;if(q>=me)return 1;S++;let ue=1,Ae=Math.floor(Math.min(Q,ne)/d),Oe=Math.floor(Math.max(Q,ne)/d),xe=Math.floor(Math.min(W,ie)/d),De=Math.floor(Math.max(W,ie)/d),Xe=d*.75;for(let Be=xe;Be<=De;Be++)for(let Te=Ae;Te<=Oe;Te++){let st=(Te+.5)*d-Q,et=(Be+.5)*d-W,Qe=Math.max(0,Math.min(1,(st*z+et*te)/(X*X)));if(Math.abs(st-z*Qe)>Xe||Math.abs(et-te*Qe)>Xe)continue;let V=x.get(g(Te,Be));if(V)for(let Ie of V){if(E[Ie]===S)continue;E[Ie]=S;let ce=Ie*4,_e=p[ce]-Q,Fe=p[ce+1]-W,Ne=p[ce+2]-p[ce],tt=p[ce+3]-p[ce+1],ht=z*tt-te*Ne;if(Math.abs(ht)<1e-9)continue;let Ct=(_e*tt-Fe*Ne)/ht;if(Ct<=q||Ct>=me||Ct>=ue)continue;let mt=(_e*te-Fe*z)/ht;mt>=0&&mt<=1&&(ue=Ct)}}return ue}let U=(Q,W,ne,ie)=>v(Q,W,ne,ie)>=1;function T(Q,W,ne,ie){let C=Math.hypot(ne-Q,ie-W);if(C<.01)return!0;let b=Math.ceil(C/.7),z=-(ie-W)/C*.7,te=(ne-Q)/C*.7;for(let X=0;X<=b;X++){let q=X/b,me=Q+(ne-Q)*q,ue=W+(ie-W)*q;if(u(me,ue)||u(me+z,ue+te)||u(me-z,ue-te))return!1}return!0}let A=wl*wl,P=new Float32Array(A),w=new Float32Array(A),M=new Int32Array(A),I=new Uint32Array(A),H=new Uint32Array(A),B=0,O=w,G=[],Y=Q=>{G.push(Q);let W=G.length-1;for(;W>0;){let ne=W-1>>1;if(O[G[ne]]<=O[G[W]])break;[G[ne],G[W]]=[G[W],G[ne]],W=ne}},fe=()=>{let Q=G[0],W=G.pop();if(G.length){G[0]=W;let ne=0;for(;;){let ie=ne*2+1,C=ie+1,b=ne;if(ie<G.length&&O[G[ie]]<O[G[b]]&&(b=ie),C<G.length&&O[G[C]]<O[G[b]]&&(b=C),b===ne)break;[G[b],G[ne]]=[G[ne],G[b]],ne=b}}return Q},se=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function Se(Q,W,ne,ie){[Q,W]=f(Q,W),[ne,ie]=f(ne,ie);let C=o(Q),b=a(W),z=o(ne),te=a(ie);if(C===z&&b===te)return[[ne,ie]];let X=70,q=Math.max(0,Math.min(C,z)-X),me=Math.max(0,Math.min(b,te)-X),ue=Math.min(n-1,Math.max(C,z)+X)-q+1,Ae=Math.min(s-1,Math.max(b,te)+X)-me+1;if(ue>wl||Ae>wl)return null;let Oe=(b-me)*ue+(C-q),xe=(te-me)*ue+(z-q),De=z-q,Xe=te-me,Be=Qe=>{let V=Math.abs(Qe%ue-De),Ie=Math.abs((Qe/ue|0)-Xe);return Math.max(V,Ie)+.4142*Math.min(V,Ie)};for(B++,O=w,G.length=0,P[Oe]=0,w[Oe]=Be(Oe),I[Oe]=B,M[Oe]=-1,Y(Oe);G.length;){let Qe=fe();if(H[Qe]===B)continue;if(H[Qe]=B,Qe===xe)break;let V=Qe%ue,Ie=Qe/ue|0;for(let[ce,_e,Fe]of se){let Ne=V+ce,tt=Ie+_e;if(Ne<0||tt<0||Ne>=ue||tt>=Ae)continue;let ht=tt*ue+Ne;if(H[ht]===B||r[(tt+me)*n+Ne+q]||ce&&_e&&(r[(Ie+me)*n+Ne+q]||r[(tt+me)*n+V+q]))continue;let Ct=P[Qe]+Fe;(I[ht]!==B||Ct<P[ht])&&(I[ht]=B,P[ht]=Ct,w[ht]=Ct+Be(ht),M[ht]=Qe,Y(ht))}}if(H[xe]!==B)return null;let Te=[];for(let Qe=xe;Qe!==-1;Qe=M[Qe])Te.push([l(Qe%ue+q),c((Qe/ue|0)+me)]);Te.reverse(),Te[0]=[Q,W],Te[Te.length-1]=[ne,ie];let st=[],et=0;for(;et<Te.length-1;){let Qe=et+1;for(;Qe+1<Te.length&&T(Te[et][0],Te[et][1],Te[Qe+1][0],Te[Qe+1][1]);)Qe++;st.push(Te[Qe]),et=Qe}return st}let Ce=new Map,be=[],ze=[],Ye=[],re=(Q,W)=>{let ne=Q+","+W,ie=Ce.get(ne);return ie===void 0&&(ie=be.length,Ce.set(ne,ie),be.push(Q),ze.push(W),Ye.push([])),ie};for(let Q of e.roads){if(!An[Q.k]||Q.tn)continue;let W=-1;for(let ne=0;ne<Q.p.length;ne+=2){let ie=Q.p[ne],C=Q.p[ne+1];if(u(ie,C)&&!Q.br){W=-1;continue}let b=re(ie,C);if(W>=0&&W!==b){let z=Math.hypot(be[W]-ie,ze[W]-C);Ye[W].push(b,z),Ye[b].push(W,z)}W=b}}let F=be.length,ae=100,he=new Map;for(let Q=0;Q<F;Q++){if(!Ye[Q].length)continue;let W=Math.floor(be[Q]/ae)*100003+Math.floor(ze[Q]/ae),ne=he.get(W);ne||he.set(W,ne=[]),ne.push(Q)}function Ee(Q,W,ne,ie){let C=-1,b=1/0,z=Math.floor(Q/ae),te=Math.floor(W/ae);for(let X=0;X<=4;X++){for(let q=-X;q<=X;q++)for(let me=-X;me<=X;me++){if(Math.max(Math.abs(me),Math.abs(q))!==X)continue;let ue=he.get((z+me)*100003+te+q);if(ue)for(let Ae of ue){let Oe=Math.hypot(be[Ae]-Q,ze[Ae]-W)+.3*Math.hypot(be[Ae]-ne,ze[Ae]-ie);Oe<b&&(b=Oe,C=Ae)}}if(C>=0&&X>=1)break}return C}let ve=new Float32Array(F),ge=new Float32Array(F),Ve=new Int32Array(F),K=new Uint32Array(F),pe=new Uint32Array(F),L=0;function Me(Q,W){for(L++,O=ge,G.length=0,ve[Q]=0,ge[Q]=Math.hypot(be[Q]-be[W],ze[Q]-ze[W]),K[Q]=L,Ve[Q]=-1,Y(Q);G.length;){let ie=fe();if(pe[ie]===L)continue;if(pe[ie]=L,ie===W)break;let C=Ye[ie];for(let b=0;b<C.length;b+=2){let z=C[b];if(pe[z]===L)continue;let te=ve[ie]+C[b+1];(K[z]!==L||te<ve[z])&&(K[z]=L,ve[z]=te,ge[z]=te+Math.hypot(be[z]-be[W],ze[z]-ze[W]),Ve[z]=ie,Y(z))}}if(pe[W]!==L)return null;let ne=[];for(let ie=W;ie!==-1;ie=Ve[ie])ne.push(ie);return ne.reverse()}function de(Q,W,ne,ie,C={}){if([Q,W]=f(Q,W),[ne,ie]=f(ne,ie),!(Math.hypot(ne-Q,ie-W)>ZM)){let Be=Se(Q,W,ne,ie);if(Be)return Be}let z=Ee(Q,W,ne,ie),te=Ee(ne,ie,Q,W);if(z<0||te<0)return null;let X=z+">"+te,q=C.cache?.get(X);if(q===void 0&&(q=Me(z,te),C.cache?.set(X,q)),!q)return null;let me=Se(Q,W,be[q[0]],ze[q[0]]),ue=q[q.length-1],Ae=Se(be[ue],ze[ue],ne,ie);if(!me||!Ae)return null;let Oe=C.lane??0,xe=[],De=me[me.length-1][0],Xe=me[me.length-1][1];for(let Be=1;Be<q.length-1;Be++){let Te=be[q[Be]],st=ze[q[Be]];if(!(Math.hypot(Te-De,st-Xe)<3)){if(Oe){let et=be[q[Be+1]]-be[q[Be-1]],Qe=ze[q[Be+1]]-ze[q[Be-1]],V=Math.hypot(et,Qe)||1,Ie=Te-Qe/V*Oe,ce=st+et/V*Oe;u(Ie,ce)||(Te=Ie,st=ce)}xe.push([Te,st]),De=Te,Xe=st}}return[...me,...xe,...Ae]}return{isBlocked:u,nearestFree:f,los:U,rayHit:v,findPath:de,stats:()=>({cells:n*s,roadNodes:F})}}var vu=2400,Oo=0,zs=1,Fo=2;function JM(i=128){let e=(a,l)=>{let c=new Float32Array(a*a),h=l;for(let u=0;u<c.length;u++)h=h*1664525+1013904223>>>0,c[u]=h/4294967296;return c},t=new Float32Array(i*i),n=1,s=0;for(let a=0,l=4;a<4;a++,l*=2,n*=.5){let c=e(l,77+a*131);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=u/i*l,d=h/i*l,m=Math.floor(f),x=Math.floor(d),g=f-m,p=d-x,E=g*g*(3-2*g),S=p*p*(3-2*p),v=(U,T)=>c[(x+T)%l*l+(m+U)%l];t[h*i+u]+=n*((v(0,0)*(1-E)+v(1,0)*E)*(1-S)+(v(0,1)*(1-E)+v(1,1)*E)*S)}s+=n}let r=new Uint8Array(i*i*4);for(let a=0;a<t.length;a++){let l=Math.max(0,Math.min(255,((t[a]/s-.5)*1.7+.5)*255));r[a*4]=r[a*4+1]=r[a*4+2]=l,r[a*4+3]=255}let o=new Cr(r,i,i,bn);return o.wrapS=o.wrapT=cn,o.magFilter=o.minFilter=an,o.needsUpdate=!0,o}var jM=`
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
}`,QM=`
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
}`;function Gp(i){let t={noiseMap:{value:JM()},time:{value:0}},n=[];function s(h,u){let f=new hl,d=new qn(1,1);f.index=d.index,f.setAttribute("position",d.getAttribute("position")),f.setAttribute("uv",d.getAttribute("uv"));let m=p=>{let E=new ki(new Float32Array(vu*p),p);return E.setUsage(np),E};f.setAttribute("iPos",m(3)),f.setAttribute("iSize",m(2)),f.setAttribute("iData",m(4)),f.setAttribute("iCol",m(3)),f.instanceCount=0;let x=new Xn({uniforms:t,vertexShader:jM,fragmentShader:QM,transparent:!0,depthWrite:!1,blending:h}),g=new ct(f,x);return g.frustumCulled=!1,g.renderOrder=u,i.add(g),f}let r=s(xi,4),o=s(Ds,5);function a(h,u,f,d,m){n.length>=vu*1.6||n.push({type:h,x:u,y:f,z:d,vx:m.vx||0,vy:m.vy||0,vz:m.vz||0,t:0,life:m.life,w:m.w,h:m.h||m.w,grow:m.grow||0,col:m.col||[1,1,1],k:m.k??1,seed:Math.random(),drag:m.drag??0})}let l=[1.1,.45];function c(h,u){t.time.value=u;let f=0,d=0,m=r.attributes,x=o.attributes;for(let g=n.length-1;g>=0;g--){let p=n[g];p.t+=h;let E=p.t/p.life;if(E>=1){n[g]=n[n.length-1],n.pop();continue}if(p.type===zs){let w=Math.min(1,p.y/25);p.vx+=(l[0]*(.4+w)-p.vx)*h*.5,p.vz+=(l[1]*(.4+w)-p.vz)*h*.5,p.vy*=1-h*.18}else p.type===Fo?(p.vx+=(Math.sin(u*3+p.seed*40)*2.2+l[0]*.6-p.vx)*h,p.vz+=(Math.cos(u*2.6+p.seed*30)*2.2+l[1]*.6-p.vz)*h,p.vy-=h*.6):p.drag&&(p.vx*=1-h*p.drag,p.vz*=1-h*p.drag);p.x+=p.vx*h,p.y+=p.vy*h,p.z+=p.vz*h;let S=p.w,v=p.h,U=p.k;if(p.type===Oo){let w=Math.sin(Math.PI*Math.min(1,E*1.25+.08));S*=.55+.45*w,v*=.5+.6*w,U*=Math.min(1,E*6)*(1-E*E)}else if(p.type===zs){let w=1+p.grow*E;S*=w,v*=w,U*=Math.min(1,E*5)*(1-E)*(1-E)}else U*=1-E;let T=p.type===zs,A=T?m:x,P=T?f++:d++;if(P>=vu){T?f--:d--;continue}A.iPos.array[P*3]=p.x,A.iPos.array[P*3+1]=p.y,A.iPos.array[P*3+2]=p.z,A.iSize.array[P*2]=S,A.iSize.array[P*2+1]=v,A.iData.array[P*4]=E,A.iData.array[P*4+1]=p.seed,A.iData.array[P*4+2]=p.type,A.iData.array[P*4+3]=U,A.iCol.array[P*3]=p.col[0],A.iCol.array[P*3+1]=p.col[1],A.iCol.array[P*3+2]=p.col[2]}for(let[g,p]of[[r,f],[o,d]])if(g.instanceCount=p,p)for(let E of["iPos","iSize","iData","iCol"]){let S=g.attributes[E];S.clearUpdateRanges(),S.addUpdateRange(0,p*S.itemSize),S.needsUpdate=!0}}return{emit:a,update:c,count:()=>n.length}}var zo=1.4;function eS(i){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=bi(i),r=256/2,o=r/zo;n.translate(r,r);let a=(h,u,f,d,m)=>{let x=n.createRadialGradient(h,u,0,h,u,f);x.addColorStop(0,`rgba(${d},${m})`),x.addColorStop(1,`rgba(${d},0)`),n.fillStyle=x,n.beginPath(),n.arc(h,u,f,0,7),n.fill()};a(0,0,1.38*o,"40,34,24",.45);for(let h=0;h<70;h++){let u=s()*6.283,f=.55*o,d=(.95+s()*.45)*o,m=(.03+s()*.07)*o,x=n.createLinearGradient(Math.cos(u)*f,Math.sin(u)*f,Math.cos(u)*d,Math.sin(u)*d),g=s()<.5?"74,58,40":"48,38,28";x.addColorStop(0,`rgba(${g},0.55)`),x.addColorStop(1,`rgba(${g},0)`),n.strokeStyle=x,n.lineWidth=m,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.stroke()}for(let h=0;h<90;h++){let u=s()*6.283,f=(.72+s()*.22)*o;a(Math.cos(u)*f,Math.sin(u)*f,(.12+s()*.16)*o,s()<.6?"96,76,52":"70,55,38",.75)}let l=n.createRadialGradient(0,0,0,0,0,.8*o);l.addColorStop(0,"rgba(18,15,12,1)"),l.addColorStop(.45,"rgba(36,29,22,1)"),l.addColorStop(.8,"rgba(58,46,33,0.95)"),l.addColorStop(1,"rgba(70,55,38,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,.8*o,0,7),n.fill();for(let h=0;h<120;h++){let u=s()*6.283,f=(.75+Math.pow(s(),1.6)*.62)*o,d=(.008+s()*.03)*o;n.fillStyle=s()<.88?`rgba(55,43,31,${.6+s()*.4})`:`rgba(96,88,78,${.4+s()*.3})`,n.beginPath(),n.ellipse(Math.cos(u)*f,Math.sin(u)*f,d*(1+s()),d,s()*3,0,7),n.fill()}for(let h=0;h<500;h++){let u=s()*6.283,f=Math.sqrt(s())*.95*o;n.fillStyle=s()<.5?"rgba(0,0,0,0.18)":"rgba(140,115,85,0.12)",n.fillRect(Math.cos(u)*f,Math.sin(u)*f,1.5,1.5)}for(let h=0;h<6;h++){let u=s()*6.283,f=s()*.35*o;a(Math.cos(u)*f,Math.sin(u)*f,(.2+s()*.3)*o,"8,7,6",.5)}let c=new Xt(t);return c.colorSpace=Mt,c.anisotropy=8,c}function tS(i){let e=bi(i),t=14,n=48,s=[e()*6,e()*6,e()*6],r=[],o=[],a=[],l=(h,u)=>{let f=1+.18*Math.sin(u*3+s[0])+.12*Math.sin(u*5+s[1])+.08*Math.sin(u*9+s[2]),d=.8*(1+.06*Math.sin(u*4+s[1]));if(h<d){let x=h/d;return .42*f*Math.pow(x,3.2)}let m=Math.min(1,(h-d)/(zo-d));return .42*f*Math.pow(1-m,2.2)};r.push(0,l(0,0),0),o.push(.5,.5);for(let h=1;h<=t;h++){let u=zo*Math.pow(h/t,.85);for(let f=0;f<n;f++){let d=f/n*Math.PI*2,m=Math.cos(d)*u,x=Math.sin(d)*u;r.push(m,l(u,d),x),o.push(.5+m/(2*zo),.5-x/(2*zo))}}for(let h=0;h<n;h++)a.push(0,1+(h+1)%n,1+h);for(let h=1;h<t;h++){let u=1+(h-1)*n,f=1+h*n;for(let d=0;d<n;d++){let m=(d+1)%n;a.push(u+d,u+m,f+d,u+m,f+m,f+d)}}let c=new Rt;return c.setAttribute("position",new _t(r,3)),c.setAttribute("uv",new _t(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Wp(i,e=220){let t=[0,1,2].map(r=>({geo:tS(11+r*7),mat:new Dt({map:eS(5+r*13),transparent:!0,roughness:1,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})),n=[],s=0;return function(o,a,l,c){let h=n.length<e?null:n[s++%n.length],u=t[c()*t.length|0];h||(h=new ct(u.geo,u.mat),h.renderOrder=1,h.receiveShadow=!0,i.add(h),n.push(h)),h.geometry=u.geo,h.material=u.mat,h.position.set(o,.04,a),h.rotation.y=c()*Math.PI*2,h.scale.set(l,.75+l*.22,l)}}var Tl=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Hu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=hs.extractUrlBase(e);o=hs.resolveURL(c,this.path)}else o=hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Io(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kp){try{o[gt.KHR_BINARY_GLTF]=new Vu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:o[u]=new wu;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gu(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[u]=new Wu;break;case gt.KHR_MESH_QUANTIZATION:o[u]=new Xu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function nS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ur(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Nr(h),c.distance=u;break;case"spot":c=new cl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},wu=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Au=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(a,a)}return Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Nu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zu=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bu=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ku=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Hu=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new at,g=new D,p=new _n,E=new D(1,1,1),S=new Ir(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&E.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(g,p,E));for(let v in l)if(v==="_COLOR_0"){let U=l[v];S.instanceColor=new ki(U.array,U.itemSize,U.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);zt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Kp="glTF",Bo=12,Xp={JSON:1313821514,BIN:5130562},Vu=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Bo,r=new DataView(e,Bo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Xp.JSON){let c=new Uint8Array(e,Bo+o,a);this.content=n.decode(c)}else if(l===Xp.BIN){let c=Bo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Yu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Yu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Br[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,hn,f)})})}},Wu=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Xu=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Al=class extends as{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,E=1-g,S=p-f+u;for(let v=0;v!==a;v++){let U=o[x+v+a],T=o[x+v+l]*h,A=o[m+v+a],P=o[m+v]*h;r[v]=E*U+S*T+g*A+p*P}return r}},iS=new _n,qu=class extends Al{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return iS.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qp={9728:ln,9729:an,9984:Yh,9985:ho,9986:fr,9987:gi},Yp={33071:Di,33648:xo,10497:cn},Mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sS={CUBICSPLINE:void 0,LINEAR:Er,STEP:br},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),i.DefaultMaterial}function Bs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function aS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bu(t.attributes):e=i.indices+":"+bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+bu(i.targets[n]);return e}function bu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hS=new at,Ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new al(this.options.manager):this.textureLoader=new ul(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Bs(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Mu[s.type],a=Br[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Mu[s.type],c=Br[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(E);S||(x=new c(a,p*d,s.count*d/h),S=new Rr(x,d/h),t.cache.add(E,S)),g=new Os(S,l,f%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Ft(x,l,m);if(s.sparse!==void 0){let p=Mu.SCALAR,E=Br[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,U=new E(o[1],S,s.sparse.count*p),T=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,P=U.length;A<P;A++){let w=U[A];if(g.setX(w,T[A*l]),l>=2&&g.setY(w,T[A*l+1]),l>=3&&g.setZ(w,T[A*l+2]),l>=4&&g.setW(w,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=qp[f.magFilter]||an,h.minFilter=qp[f.minFilter]||gi,h.wrapS=Yp[f.wrapS]||cn,h.wrapT=Yp[f.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ln&&h.minFilter!==an,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new en(x);g.needsUpdate=!0,f(g)}),t.load(hs.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Xi(u,o),u.userData.mimeType=o.mimeType||cS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Eo,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bo,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Qt);let h=r.alphaMode||Su.OPAQUE;if(h===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let u=r.emissiveFactor;a.emissive=new Ke().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bs(s,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return $p(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=lS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=$p(new Rt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?rS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,E=c[d];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Xa(x,E):new ct(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Kn.TRIANGLE_STRIP?p.geometry=du(p.geometry,gl):g.mode===Kn.TRIANGLE_FAN&&(p.geometry=du(p.geometry,Do));else if(g.mode===Kn.LINES)p=new Ka(x,E);else if(g.mode===Kn.LINE_STRIP)p=new Pr(x,E);else if(g.mode===Kn.LINE_LOOP)p=new Za(x,E);else if(g.mode===Kn.POINTS)p=new Ja(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&aS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xi(p,r),g.extensions&&Bs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Bs(s,u[0],r),u[0];let f=new Ht;r.extensions&&Bs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(ip.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ar(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new at;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let E=0,S=f.length;E<S;E++){let v=f[E],U=d[E],T=m[E],A=x[E],P=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,U,T,A,P);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new ol(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,hS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new So:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Xi(h,r),r.extensions&&Bs(n,h,r),r.matrix!==void 0){let u=new at;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&Bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof wn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ms[r.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ms[r.path]){case ms.weights:c=Hi;break;case ms.rotation:c=Vi;break;case ms.position:case ms.scale:c=Gi;break;default:n.itemSize===1?c=Hi:c=Gi;break}let h=s.interpolation!==void 0?sS[s.interpolation]:Er,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+ms[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?qu:Al;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uS(i,e,t){let n=e.attributes,s=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=$u(Br[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=$u(Br[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function $p(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Yu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return xt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Xi(i,e),uS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oS(i,e.targets,t):i})}var Zp={Skin:"#c79a7a",Boot:"#2b2622",Sole:"#151312",Glove:"#2e2f2c",Gun:"#1d1e20",Glass:"#1a2430",Strap:"#2a2d25"},kr={player:{...Zp,Uniform:"#5d6d45",UniformB:"#465430",UniformC:"#7a865d",Vest:"#3f4a34",Gear:"#343d2b",Helmet:"#4a5639",Pack:"#454f38",GunFurniture:"#3b3c3e",Accent:"#3d8bff"},enemy:{...Zp,Uniform:"#8d795a",UniformB:"#6a5942",UniformC:"#a89777",Vest:"#5a4c3c",Gear:"#463b30",Helmet:"#665848",Pack:"#5e5142",GunFurniture:"#5a4632",Accent:"#ff4d3d"}},fS=["hips","thigh_L","thigh_R","shin_L","shin_R","torso","head","upperarm_L","upperarm_R","forearm_L","forearm_R","rifle"];function rm(i,e,t){let n=new Ht;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale);let s=[];for(let r of i.children)if(r.isMesh){let o=new Rt;o.setIndex(r.geometry.index),o.setAttribute("position",r.geometry.attributes.position),o.setAttribute("normal",r.geometry.attributes.normal);let a=new Ke(e[r.material.name]??r.material.color),l=o.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=a.r,c[h*3+1]=a.g,c[h*3+2]=a.b;o.setAttribute("color",new Ft(c,3)),s.push(o)}else n.add(rm(r,e,t));if(s.length){let r=new ct(Cn(s),t);r.castShadow=!0,r.receiveShadow=!0,n.add(r)}return n}function om(){let i=Uint8Array.from(atob(window.SOLDIER_GLB),e=>e.charCodeAt(0));return new Promise((e,t)=>{new Tl().parse(i.buffer,"",n=>{let s=n.scene.getObjectByName("hips"),r=new Dt({vertexColors:!0,roughness:.82,metalness:0}),o={};for(let a of Object.keys(kr))o[a]=rm(s,kr[a],r);e((a,l)=>dS(o[a].clone(!0),l))},t)})}var Jp={rifle:"rifle",mg:"weapon_mg",sniper:"weapon_sniper"};function dS(i,e="rifle"){let t={};for(let s of fS)t[s]=i.getObjectByName(s);Jp[e]||(e="rifle");for(let[s,r]of Object.entries(Jp)){let o=i.getObjectByName(r);o.visible=s===e,s===e&&(t.rifle=o)}let n=s=>i.getObjectByName(s).position.clone();return{root:i,n:t,hipsY:t.hips.position.y,torsoPivot:new D().addVectors(t.hips.position,t.torso.position),l1:t.forearm_L.position.length(),l2:.285,grip:n("anchor_grip"),guard:n("anchor_guard"),muzzle:n("anchor_muzzle")}}var gs={ready:{pos:new D(-.1,1.17,.17),dir:new D(.5,-.5,.72).normalize()},aim:{pos:new D(-.1,1.385,.19),dir:new D(0,0,1)},run:{pos:new D(-.1,1.21,.16),dir:new D(.62,.38,.68).normalize()},prone:{pos:new D(-.14,1.62,.07),dir:new D(0,1,0)}},pS=new D(0,0,1),jp=new D(0,-1,0),mS=new D(-.55,-1,-.35).normalize(),gS=new D(.45,-1,-.05).normalize(),xS=new D(-.8,-.35,.5).normalize(),_S=new D(.8,-.35,.5).normalize(),Qp=new D,em=new D,Rl=new D,yS=.52,vS=.17,ks=new D,Zu=new D,tm=new D,Hs=new D,nm=new D,Ju=new D,im=new _n;function sm(i,e,t,n,s,r){Hs.subVectors(t,i.position);let o=Math.min(Math.max(Hs.length(),.08),s+r-.004);Hs.normalize();let a=(s*s-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(0,s*s-a*a));nm.copy(n).addScaledVector(Hs,-n.dot(Hs)).normalize(),Ju.copy(Hs).multiplyScalar(a).addScaledVector(nm,l),tm.copy(Hs).multiplyScalar(o).sub(Ju).normalize(),i.quaternion.setFromUnitVectors(jp,Ju.normalize()),im.copy(i.quaternion).invert(),e.quaternion.setFromUnitVectors(jp,tm.applyQuaternion(im))}function Cl(i,e){let t=i.n,n=e.prone,s=e.move*n,r=e.move*(1-n),o=e.kneel*(1-r)*(1-n),a=(1-n)*(1-e.kneel*(1-r)),l=e.aim*(1-r),c=Math.sin(e.phase),h=Math.cos(e.phase),u=Math.sin(e.phase*.55),f=Math.max(0,u)*s,d=Math.max(0,-u)*s;t.thigh_L.rotation.set(-c*.85*r-.24*l*a-1.5*o,0,.05*a*(1-r)+n*(.14+.5*f)),t.thigh_R.rotation.set(c*.85*r+.2*l*a+.12*o,0,-.05*a*(1-r)-n*(.14+.5*d)),t.shin_L.rotation.x=r*(.25+.95*Math.max(0,h))+.26*l*a+1.5*o+.55*f,t.shin_R.rotation.x=r*(.25+.95*Math.max(0,-h))+.16*l*a+1.72*o+.55*d;let m=i.hipsY+r*(Math.abs(h)*.04-.03)-l*a*.025;t.hips.position.y=m*a+yS*o+vS*n,t.hips.rotation.set(n*Math.PI/2,c*.1*r,u*.1*s),t.torso.rotation.set(.2*r+.1*l*a+.1*o-.3*n,-c*.2*r,0),t.head.rotation.set(-.14*r-.02*l*a-.06*o-.85*n,c*.1*r,-.12*l*(1-n));let x=1-n,g=r*x,p=l*x,E=Math.max(0,x-g-p);ks.set(0,0,0).addScaledVector(gs.ready.pos,E).addScaledVector(gs.aim.pos,p).addScaledVector(gs.run.pos,g).addScaledVector(gs.prone.pos,n),Zu.set(0,0,0).addScaledVector(gs.ready.dir,E).addScaledVector(gs.aim.dir,p).addScaledVector(gs.run.dir,g).addScaledVector(gs.prone.dir,n).normalize(),ks.sub(i.torsoPivot),ks.y+=r*Math.sin(e.phase*2)*.012,ks.addScaledVector(Zu,-e.kick),t.rifle.position.copy(ks),t.rifle.quaternion.setFromUnitVectors(pS,Zu),Qp.copy(mS).lerp(xS,n).normalize(),em.copy(gS).lerp(_S,n).normalize(),Rl.copy(i.grip).applyQuaternion(t.rifle.quaternion).add(ks),sm(t.upperarm_R,t.forearm_R,Rl,Qp,i.l1,i.l2),Rl.copy(i.guard).applyQuaternion(t.rifle.quaternion).add(ks),sm(t.upperarm_L,t.forearm_L,Rl,em,i.l1,i.l2)}var Il=1.5,xs={rifle:{name:"riffel",range:130,sight:300,acc:.15,dmg:1,burst:[1,3],rate:.11,gap:[.6,1.6],supp:.07,suppR:4,moveFire:!0,setup:0,speed:4.4,stealth:1,loud:1},mg:{name:"maskingev\xE6r",range:190,sight:300,acc:.06,dmg:1,burst:[6,12],rate:.085,gap:[.7,1.4],supp:.1,suppR:7,moveFire:!1,setup:1.4,speed:3.5,stealth:1,loud:1.3},sniper:{name:"finskytte",range:330,sight:450,acc:.55,dmg:3,burst:[1,1],rate:1,gap:[2.8,4.2],supp:.35,suppR:3,moveFire:!1,setup:1.8,speed:4.1,stealth:.7,loud:.75},mortar:{name:"morter",range:0,sight:280,acc:0,dmg:0,burst:[1,1],rate:1,gap:[9,9],supp:0,suppR:0,moveFire:!1,setup:2.5,speed:3.4,stealth:1,loud:1.4}},Nt={min:70,max:650,blast:10,reload:5,setup:2.5,salvo:3,ammo:18,fire:.5,burn:75},MS=.65,SS=[1,.6,.4],bS=[.8,.45,.22],ES=18,Hr=1.05,ju=1.9,wS=[1,.45,.15],TS=160,am=450,AS=45,RS=.15,CS=.2,IS=.3,lm=14,cm=1.2,Qu=3,um=["st\xE5r","kn\xE6ler","ligger"],PS=[1,.6,.4],LS=3,DS=[1,1.2,1.35],NS=1.3,US=[[1.43,1.25],[1,1.25],[.3,1.9]],hm=[1.2,.8,.25],Pl={player:{accent:kr.player.Accent},enemy:{accent:kr.enemy.Accent}};function OS(i,e,t="rifle",n=0){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");if(e&&(r.fillStyle="rgba(255,255,255,0.35)",r.beginPath(),r.arc(32,32,31,0,7),r.fill()),r.fillStyle=e?"#ffffff":"rgba(10,14,18,0.85)",r.beginPath(),r.arc(32,32,24,0,7),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(32,32,19,0,7),r.fill(),r.strokeStyle="rgba(255,255,255,0.95)",r.lineWidth=5,r.lineCap="round",r.lineJoin="round",r.beginPath(),t==="mg")for(let a of[-8,0,8])r.moveTo(32+a,24),r.lineTo(32+a,40);else t==="mortar"?(r.moveTo(20,42),r.quadraticCurveTo(32,8,44,42),r.moveTo(44,42),r.lineTo(44,34),r.moveTo(44,42),r.lineTo(37,39)):t==="sniper"?(r.lineWidth=4,r.arc(32,32,9,0,7),r.moveTo(32,18),r.lineTo(32,46),r.moveTo(18,32),r.lineTo(46,32)):(r.moveTo(22,37),r.lineTo(32,26),r.lineTo(42,37));r.stroke(),n&&(r.fillStyle="#10151a",r.beginPath(),r.arc(50,14,13,0,7),r.fill(),r.fillStyle="#ffffff",r.font="bold 19px Segoe UI, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(n),50,15));let o=new Xt(s);return o.colorSpace=Mt,o}function FS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="rgba(10,14,18,0.9)",e.lineWidth=9,e.lineJoin="round",e.beginPath(),e.moveTo(32,8),e.lineTo(56,32),e.lineTo(32,56),e.lineTo(8,32),e.closePath(),e.stroke(),e.strokeStyle="#ff8a6b",e.lineWidth=4,e.setLineDash([7,5]),e.stroke(),e.fillStyle="#ff8a6b",e.font="bold 26px Segoe UI, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",32,34);let t=new Xt(i);return t.colorSpace=Mt,t}function zS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.strokeStyle="#ffb347",e.lineCap="round";for(let[n,s]of[[10,5],[19,4],[28,3]])e.lineWidth=s,e.beginPath(),e.arc(32,32,n,0,7),e.stroke();let t=new Xt(i);return t.colorSpace=Mt,t}function BS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Xt(i)}function fm(i,e,t,n,s,r,o={player:100,enemy:100}){let a=[],l=new Si(.62,.8,28).rotateX(-Math.PI/2),c={mg:{color:"#d4ff3a",geo:Cn([0,1,2].map(_=>new Si(.5,.95,10,1,_*2.094+.35,1.35))).rotateX(-Math.PI/2)},mortar:{color:"#ff9d3c",geo:new Si(.3,.52,24).rotateX(-Math.PI/2)},sniper:{color:"#e07bff",geo:Cn([0,1,2,3].map(_=>new qn(.34,.8).translate(0,.8,0).rotateZ(_*Math.PI/2))).rotateX(-Math.PI/2)}};for(let _ in c)c[_].mat=new Bt({color:c[_].color,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1});let h={};for(let[_,N]of Object.entries(Pl))h[_]={accentHex:N.accent,tex:new Map};function u(_){let N=h[_.team],J=_.role+(_.selected?"s":"n")+_.group,ee=N.tex.get(J);return ee||(ee=OS(N.accentHex,_.selected,_.role,_.group),N.tex.set(J,ee)),ee}let f=new Lr(1,20,-Math.PI/2-Hr,Hr*2).rotateX(-Math.PI/2),d=new Bt({color:"#ffffff",transparent:!0,opacity:.06,depthWrite:!1,toneMapped:!1}),m=new Si(.98,1.14,28).rotateX(-Math.PI/2),x=Cn([new Tn(.1,.1,1.5,8).rotateX(.5).translate(0,.66,1.25),new tn(.55,.06,.55).translate(0,.03,.9),new Tn(.03,.03,1,5).rotateZ(.45).rotateX(-.25).translate(.22,.45,1.7),new Tn(.03,.03,1,5).rotateZ(-.45).rotateX(-.25).translate(-.22,.45,1.7)]),g=new Dt({color:"#2f3530",roughness:.7,metalness:.3}),p=null;function E(_,N,J,ee,j="rifle"){let ye=h[_],y=new Ht,k=new Ht;k.scale.setScalar(Il),k.rotation.order="YXZ",y.add(k);let Le=new ct(l,new Bt({color:ye.accentHex,transparent:!0,opacity:.7,depthWrite:!1}));if(Le.position.y=.12,Le.renderOrder=2,y.add(Le),c[j]){let Ge=new ct(c[j].geo,c[j].mat);Ge.position.y=.02,Ge.renderOrder=3,Le.add(Ge)}let We=new Bi(new vi({map:null,sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:0}));We.scale.setScalar(.017),We.position.y=3.2,We.renderOrder=20,y.add(We);let qe=new ct(m,new Bt({color:"#ffd23d",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));qe.position.y=.14,qe.renderOrder=3,qe.visible=!1,y.add(qe);let nt=new ct(f,d);nt.scale.setScalar(32),nt.position.y=.1,nt.renderOrder=1,nt.visible=!1,y.add(nt);let ot=null;j==="mortar"&&(ot=new ct(x,g),ot.castShadow=!0,ot.visible=!1,y.add(ot)),y.position.set(N,0,J),i.add(y);let Ue={shock:0,broken:!1,dirA:0,tA:-99,dirB:0,tB:-99,threatDir:0,threatT:-99,baseFace:ee,sweep:n()*6,group:0,queue:[],dest:null,ghost:null,ghostT:-99,heardT:-99,cone:nt,mcool:0,ammo:j==="mortar"?Nt.ammo:0,mission:null,tube:null,role:j,w:xs[j],supp:0,lastIncoming:-99,alertT:-99,firedT:-99,hold:!1,burst:0,still:9,spotted:!1,posture:0,suppRing:qe,team:_,g:y,body:k,rig:null,ring:Le,marker:We,x:N,z:J,face:ee,faceTo:ee,path:null,pi:0,speed:xs[j].speed,hp:LS,surpriseT:-99,alive:!0,fall:0,selected:!1,cool:n()*1.5,scan:n()*.3,target:null,moving:!1,stance:0,anim:{phase:n()*6,move:0,aim:0,kick:0,kneel:0,prone:0}};return k.rotation.y=ee,Ue.tube=ot,We.material.map=u(Ue),a.push(Ue),Ue}function S(_){p=_;for(let N of a)N.rig=p(N.team,N.role),N.body.add(N.rig.root),Cl(N.rig,N.anim)}let v=new Set(["residential","tertiary","unclassified"]),U=[];for(let _ of t.roads)if(v.has(_.k)&&!_.tn&&!_.br)for(let N=0;N<_.p.length;N+=2){let J=_.p[N],ee=_.p[N+1];s.activeAt(J,ee)&&!e.isBlocked(J,ee)&&U.push([J,ee])}let T=1/0,A=-1/0;for(let _ of t.boundary)for(let N=1;N<_.length;N+=2)_[N]<T&&(T=_[N]),_[N]>A&&(A=_[N]);let P=_=>{let N=T+(A-T)*_,J=U.filter(j=>Math.abs(j[1]-N)<250&&s.inKommune(j[0],j[1]));if(!J.length)return U[0];let ee=J.reduce((j,ye)=>j+ye[0],0)/J.length;return J.reduce((j,ye)=>Math.hypot(ye[0]-ee,ye[1]-N)<Math.hypot(j[0]-ee,j[1]-N)?ye:j)},w=o.side!=="syd",M=P(w?.15:.85),I=P(w?.85:.15),H=o.mode!=="forsvar",B=Math.min(Math.ceil(o.enemy/4),125),O=[];for(let _=U.length-1;_>0;_--){let N=n()*(_+1)|0;[U[_],U[N]]=[U[N],U[_]]}let G=(M[1]+I[1])/2,Y=Math.sign(I[1]-M[1]),fe=(H?U.filter(_=>Math.hypot(_[0]-I[0],_[1]-I[1])<700):U.filter(_=>(_[1]-G)*Y>0)).filter(_=>s.inKommune(_[0],_[1]));for(let _=H?160:900;O.length<B&&_>=20;_*=.75)for(let N of fe){if(O.length>=B)break;O.some(J=>Math.hypot(J[0]-N[0],J[1]-N[1])<_)||O.push(N)}O.length||O.push(I);let se=[],Se=(_,N,J,ee,j)=>{_==="enemy"&&se.push({members:[],marching:!1,goal:null,quietT:-99,side:(se.length%9-4)*35});let ye=Math.ceil(J.length/ee);J.forEach((y,k)=>{let Le=k%ee,We=k/ee|0,[qe,nt]=e.nearestFree(N[0]+(Le-(ee-1)/2)*2.6,N[1]+(We-(ye-1)/2)*2.6),ot=E(_,qe,nt,j+(_==="enemy"?[-.8,.8,0,0][k%4]:0),y);_==="enemy"&&se[se.length-1].members.push(ot)})},Ce=Array.from({length:o.player},(_,N)=>N%12===3?"mortar":N%6===4?"mg":N%6===5?"sniper":"rifle");Se("player",M,Ce,10,Math.atan2(I[0]-M[0],I[1]-M[1])),O.forEach((_,N)=>{let J=Math.floor(o.enemy/O.length)+(N<o.enemy%O.length?1:0),ee=N%5===4?["rifle","rifle","mortar","mg"]:N%3===2?["rifle","rifle","sniper","mg"]:["rifle","rifle","rifle","mg"];Se("enemy",_,Array.from({length:J},(j,ye)=>ee[ye%4]),2,Math.atan2(M[0]-_[0],M[1]-_[1]))});let be=BS(),ze=[],Ye=[],re=new tn(.09,.09,1),F=new Bt({color:"#ffe7a0",toneMapped:!1});function ae(_,N,J,ee,j,ye){let y=ze.find(k=>!k.mesh.visible);if(!y){if(ze.length>60)return;y={mesh:new ct(re,F)},i.add(y.mesh),ze.push(y)}y.a=new D(_,N,J),y.b=new D(ee,j,ye),y.len=y.a.distanceTo(y.b),y.d=0,y.mesh.visible=!0,y.mesh.scale.set(1,1,Math.min(7,y.len)),y.mesh.position.copy(y.a),y.mesh.lookAt(y.b)}function he(_,N,J,ee,j,ye,y){let k=Ye.find(Le=>!Le.s.visible&&Le.additive===y);if(!k){if(Ye.length>80)return;let Le=new Bi(new vi({map:be,transparent:!0,depthWrite:!1,blending:y?Ds:xi,toneMapped:!y}));i.add(Le),k={s:Le,additive:y},Ye.push(k)}k.s.material.color.set(ee),k.s.position.set(_,N,J),k.s.visible=!0,k.t=0,k.life=ye,k.size=j}let Ee=new ct(new Si(.75,1,40).rotateX(-Math.PI/2),new Bt({color:"#8dffb0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ee.position.y=.15,Ee.renderOrder=3,i.add(Ee);let ve=1,ge={combat:!0,fog:!0,fires:0,breaks:0,rallies:0,heard:0,ghosts:0},Ve=0,K=0,pe=(_,N)=>{let J=(N-_)%(Math.PI*2);return J>Math.PI&&(J-=Math.PI*2),J<-Math.PI&&(J+=Math.PI*2),J},L=FS(),Me=zS();function de(_,N){if(!N){_.ghost&&(_.ghost.visible=!1);return}_.ghost||(_.ghost=new Bi(new vi({map:L,sizeAttenuation:!1,depthTest:!1,transparent:!0})),_.ghost.scale.setScalar(.03),_.ghost.renderOrder=19,i.add(_.ghost)),_.ghost.position.set(_.x,2,_.z),_.ghost.visible=!0,_.ghostT=K,ge.ghosts++}let Q=[];function W(_,N){let J=Q.find(ee=>!ee.s.visible);if(!J){if(Q.length>24)return;J={s:new Bi(new vi({map:Me,sizeAttenuation:!1,depthTest:!1,transparent:!0}))},J.s.renderOrder=19,i.add(J.s),Q.push(J)}J.s.position.set(_,2,N),J.s.visible=!0,J.t=0}function ne(_){if(_.team!=="enemy"||_.spotted||!ge.fog||K-_.heardT<2.5)return;let N=am*_.w.loud;for(let ee of a)ee.alive&&ee.team==="player"&&(N=Math.min(N,Math.hypot(ee.x-_.x,ee.z-_.z)));if(N>=am*_.w.loud)return;_.heardT=K,ge.heard++;let J=N*.12;W(_.x+(n()-.5)*2*J,_.z+(n()-.5)*2*J)}function ie(_){let N=_.moving?_.posture===2?.5:1:bS[_.posture];return N*=_.w.stealth,_.in&&(N*=.6),K-_.firedT<3&&(N=Math.max(N,_.w.loud)),N}function C(_,N){let J=r?r.coverToward(_.x,_.z,N.x,N.z):0;if(J<2){let ee=N.x-_.x,j=N.z-_.z,ye=Math.hypot(ee,j)||1,y=ee/ye,k=j/ye;for(let Le of[-.8,.8]){let We=_.x-k*Le,qe=_.z+y*Le;if(e.rayHit(We,qe,We+y*4,qe+k*4,0,0)<1){J=2;break}}}return J}function b(_,N,J,ee=0){K-_.alertT>6&&(_.surpriseT=K),_.supp=Math.min(1,_.supp+N),_.lastIncoming=K,_.alertT=K;let j=Math.atan2(J.x-_.x,J.z-_.z);K-_.tA>4||Math.abs(pe(_.dirA,j))<cm?(_.dirA=j,_.tA=K):(_.dirB=j,_.tB=K);let ye=K-_.tA<4&&K-_.tB<4&&Math.abs(pe(_.dirA,_.dirB))>cm,y=Math.abs(pe(_.face,j)),k=y>ju?2:y>Hr?1.4:1;_.threatDir=j,_.threatT=K,z(_,N*RS*k*(ye?2:1)*(ee?.6:1))}function z(_,N){if(_.broken||!_.alive||(_.shock+=N,_.shock<1))return;_.broken=!0,ge.breaks++,ht(_),_.target=null,_.queue.length=0,_.path=null,_.burst=0;let J=_.threatDir+Math.PI+(n()-.5),ee=55+n()*25,[j,ye]=e.nearestFree(_.x+Math.sin(J)*ee,_.z+Math.cos(J)*ee),y=e.findPath(_.x,_.z,j,ye);y&&(_.path=y,_.pi=0)}function te(_,N){_.selected!==N&&(_.selected=N,_.ring.material.color.set(N?"#ffffff":h[_.team].accentHex),_.ring.material.opacity=N?.95:.7,_.ring.scale.setScalar(N?1.25:1),_.marker.material.map=u(_),_.marker.scale.setScalar(N?.021:.017),_.cone.visible=N&&_.alive,_.in&&V(_))}function X(_,N){for(let J of _)J.group=N,J.marker.material.map=u(J)}function q(_,N,J){for(let ee of _)ee.alive&&!ee.broken&&(ee.faceTo=ee.baseFace=Math.atan2(N-ee.x,J-ee.z),ee.threatT=-99)}function me(_,N,J,ee=!1,j=!1){if(_=_.filter(yt=>yt.alive&&!yt.broken),!_.length)return 0;for(let yt of _)ht(yt),yt.mission=null;let ye=yt=>ee&&yt.dest&&(yt.path||yt.queue.length),y=yt=>ye(yt)?yt.dest:[yt.x,yt.z],k=0,Le=0;for(let yt of _){let Pn=y(yt);k+=Pn[0],Le+=Pn[1]}k/=_.length,Le/=_.length;let We=N-k,qe=J-Le,nt=Math.hypot(We,qe)||1;We/=nt,qe/=nt;let ot=-qe,Ue=We,Ge=Math.ceil(Math.sqrt(_.length*1.5)),lt=[..._].sort((yt,Pn)=>y(Pn)[0]*We+y(Pn)[1]*qe-(y(yt)[0]*We+y(yt)[1]*qe)),pt=0,Zt=new Map;for(let yt=0;yt*Ge<lt.length;yt++){let Pn=lt.slice(yt*Ge,(yt+1)*Ge).sort((mn,di)=>y(mn)[0]*ot+y(mn)[1]*Ue-(y(di)[0]*ot+y(di)[1]*Ue));Pn.forEach((mn,di)=>{let pi=(di-(Pn.length-1)/2)*2.7,Ti=yt*2.7,[$i,jn]=e.nearestFree(N+ot*pi-We*Ti,J+Ue*pi-qe*Ti);if(ye(mn)){mn.queue.push([$i,jn,pi*.7]),mn.dest=[$i,jn],pt++;return}let Yr=e.findPath(mn.x,mn.z,$i,jn,{cache:Zt,lane:pi*.7});Yr&&(mn.path=Yr,mn.pi=0,mn.queue.length=0,mn.dest=[$i,jn],pt++)})}return j||(Ee.position.x=N,Ee.position.z=J,ve=0),pt}let ue=48,Ae=new Map,Oe=(_,N)=>(_+512)*4096+N+512;for(let _ of r.buildings){if(!_.o.windows)continue;let N=un(_.p);for(let J=Math.floor(N.z0/ue);J<=Math.floor(N.z1/ue);J++)for(let ee=Math.floor(N.x0/ue);ee<=Math.floor(N.x1/ue);ee++){let j=Oe(ee,J),ye=Ae.get(j);ye||Ae.set(j,ye=[]),ye.push(_)}}let xe=_=>_.ruin?_.o.wallH*.6:_.o.wallH+(_.o.gabled?_.o.roofH:0);function De(_,N,J){let ee=Ae.get(Oe(Math.floor(_/ue),Math.floor(N/ue)));if(ee){for(let j of ee)if(J<=xe(j)&&yn(j.p,_,N))return j}return null}function Xe(_,N){if(N.y>-.001)return null;for(let J=60;J>=.5;J-=.5){let ee=(J-_.y)/N.y;if(ee<0)continue;let j=_.x+N.x*ee,ye=_.z+N.z*ee,y=De(j,ye,J);if(y)return{b:y,x:j,z:ye}}return null}let Be=_=>_.slots||(_.slots=Cp(_)),Te=_=>e.nearestFree(_.wx+_.nx*1.6,_.wz+_.nz*1.6),st=new qn(1,1),et=new Map;function Qe(_,N,J){let ee=_+N+(J?1:0),j=et.get(ee);if(j)return j;let ye=document.createElement("canvas");ye.width=64,ye.height=72;let y=ye.getContext("2d"),k=kr[_];return y.fillStyle="#12171c",y.fillRect(0,0,64,72),y.fillStyle=k.Uniform,y.beginPath(),y.moveTo(8,72),y.quadraticCurveTo(10,48,32,46),y.quadraticCurveTo(54,48,56,72),y.fill(),y.fillStyle="#c9a17e",y.beginPath(),y.arc(32,34,10,0,7),y.fill(),y.fillStyle=k.Helmet,y.beginPath(),y.arc(32,31,13,Math.PI,0),y.fill(),y.fillRect(17,30,30,4),y.strokeStyle="#0c0f12",y.lineWidth=4,y.lineCap="round",y.beginPath(),y.moveTo(40,58),y.lineTo(60,44),y.stroke(),c[N]&&(y.fillStyle=c[N].color,y.fillRect(0,60,64,12)),y.strokeStyle=J?"#ffffff":k.Accent,y.lineWidth=J?9:7,y.strokeRect(0,0,64,72),j=new Xt(ye),j.colorSpace=Mt,et.set(ee,j),j}function V(_){let N=_.in;_.decal||(_.decal=new ct(st,new Bt({toneMapped:!1})),i.add(_.decal)),_.decal.material.map=Qe(_.team,_.role,_.selected),_.decal.position.set(N.wx+N.nx*.07,N.y,N.wz+N.nz*.07),_.decal.rotation.y=Math.atan2(N.nx,N.nz),_.decal.scale.set(N.w*1.12,N.h*1.12,1),_.decal.visible=!0}let Ie=new Bt({color:Pl.player.accent,transparent:!0,opacity:.85,depthWrite:!1,side:Qt,toneMapped:!1});function ce(_,N,J){let ee=document.createElement("canvas");ee.width=256,ee.height=64;let j=ee.getContext("2d"),ye=92+(N?52:0)+(J?52:0),y=(256-ye)/2;j.fillStyle="rgba(16,21,26,0.94)",j.strokeStyle=Pl.player.accent,j.lineWidth=4,j.beginPath(),j.roundRect(y+2,6,ye-4,52,26),j.fill(),j.stroke();let k=y+30;if(j.fillStyle=Pl.player.accent,j.beginPath(),j.arc(k,27,9,Math.PI,0),j.fill(),j.fillRect(k-11,26,22,3),j.beginPath(),j.arc(k,33,6,0,Math.PI),j.fill(),j.beginPath(),j.moveTo(k-13,49),j.quadraticCurveTo(k-12,40,k,41),j.quadraticCurveTo(k+12,40,k+13,49),j.fill(),j.fillStyle="#ffffff",j.font="bold 28px Segoe UI, sans-serif",j.textAlign="left",j.textBaseline="middle",j.fillText(String(_),k+18,33),k=y+104,j.font="bold 20px Segoe UI, sans-serif",N&&(j.strokeStyle=c.mg.color,j.lineWidth=6,j.setLineDash([11,6]),j.beginPath(),j.arc(k,32,10,0,7),j.stroke(),j.setLineDash([]),j.fillText(String(N),k+17,33),k+=52),J){j.strokeStyle=c.sniper.color,j.lineWidth=5,j.beginPath();for(let[We,qe]of[[1,0],[-1,0],[0,1],[0,-1]])j.moveTo(k+We*4,32+qe*4),j.lineTo(k+We*13,32+qe*13);j.stroke(),j.fillText(String(J),k+17,33)}let Le=new Xt(ee);return Le.colorSpace=Mt,Le}function _e(_){let N=[],J=_.p,ee=J.length,j=.7;for(let y=0;y<ee;y+=2){let k=(y+2)%ee,Le=J[k]-J[y],We=J[k+1]-J[y+1],qe=Math.hypot(Le,We);if(qe<.05)continue;let nt=Le/qe*j,ot=We/qe*j,Ue=We/qe*j,Ge=-Le/qe*j,lt=[J[y]-nt,J[y+1]-ot],pt=[J[k]+nt,J[k+1]+ot];N.push(lt[0],.14,lt[1],pt[0],.14,pt[1],pt[0]+Ue,.14,pt[1]+Ge,lt[0],.14,lt[1],pt[0]+Ue,.14,pt[1]+Ge,lt[0]+Ue,.14,lt[1]+Ge)}let ye=new Rt;return ye.setAttribute("position",new _t(N,3)),ye}let Fe=[];function Ne(_){let N=a.filter(ye=>ye.alive&&ye.inB===_);if(!_.mark){if(!N.length)return;let ye=_e(_),y=new ct(ye,Ie);y.renderOrder=2;let k=new Bi(new vi({sizeAttenuation:!1,depthTest:!1,transparent:!0}));k.scale.set(.13,.0325,1),k.position.set(_.box.cx,xe(_)+3,_.box.cz),k.renderOrder=21,i.add(y,k),_.mark={outline:y,badge:k,key:""},Fe.push(_)}if(_.mark.outline.visible=_.mark.badge.visible=N.length>0,!N.length)return;let J=N.filter(ye=>ye.role==="mg").length,ee=N.filter(ye=>ye.role==="sniper").length,j=N.length+"/"+J+"/"+ee;j!==_.mark.key&&(_.mark.key=j,_.mark.badge.material.map&&_.mark.badge.material.map.dispose(),_.mark.badge.material.map=ce(N.length,J,ee),_.mark.badge.material.needsUpdate=!0)}function tt(_){let{b:N,slot:J}=_.enter;_.enter=null,_.in=J,_.inB=N,_.x=J.x,_.z=J.z,_.path=null,_.face=_.faceTo=_.baseFace=Math.atan2(J.nx,J.nz),_.body.visible=!1,_.ring.visible=!1,V(_),Ne(N)}function ht(_,N=!1){if(_.enter&&(_.enter.slot.taken=null,_.enter=null),!_.in)return;let J=_.in,ee=_.inB;J.taken=null,_.in=null,_.inB=null,_.decal&&(_.decal.visible=!1),_.body.visible=!0,N||(_.ring.visible=!0,[_.x,_.z]=Te(J)),Ne(ee)}function Ct(_,N,J,ee){if(_=_.filter(k=>k.alive&&!k.broken&&k.team==="player"),N.fire||N.burnt)return{sent:0,left:_.length,slots:0,fire:!!N.fire,burnt:!!N.burnt};let j=_.filter(k=>k.inB!==N&&!(k.enter&&k.enter.b===N)),ye=Be(N).filter(k=>!k.taken).sort((k,Le)=>Math.hypot(k.wx-J,k.wz-ee)-Math.hypot(Le.wx-J,Le.wz-ee)),y=0;for(let k of j){let Le=ye[y];if(!Le)break;ht(k);let[We,qe]=Te(Le),nt=e.findPath(k.x,k.z,We,qe);if(!nt&&Math.hypot(k.x-We,k.z-qe)>4){ye.splice(y,1);continue}Le.taken=k,k.enter={b:N,slot:Le},k.queue.length=0,k.dest=[We,qe],nt?(k.path=nt,k.pi=0):tt(k),y++}return{sent:y,left:j.length-y,slots:Be(N).length}}let mt=[],nn=[],Hn=[],Wo=Wp(i),Xo=new Bt({color:"#0d0c0b",transparent:!0,opacity:.85,depthWrite:!1,side:Qt}),fi=new Bt({color:"#ff9d3c",transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,toneMapped:!1}),qs=new Bt({color:"#ff9d3c",transparent:!0,opacity:.16,depthWrite:!1,depthTest:!1,toneMapped:!1}),ys=new ct(new Si(.93,1,48).rotateX(-Math.PI/2),fi),vs=new ct(new Lr(.93,48).rotateX(-Math.PI/2),qs),wi=new ct(new Si(.992,1,96).rotateX(-Math.PI/2),new Bt({color:"#ff9d3c",transparent:!0,opacity:.45,depthWrite:!1,depthTest:!1,toneMapped:!1}));for(let _ of[ys,vs,wi])_.position.y=.3,_.renderOrder=18,_.visible=!1,i.add(_);let qr=_=>5+.03*_,Ms=_=>_.filter(N=>N.alive&&!N.broken&&N.role==="mortar");function qo(_,N,J){let ee=N==null?[]:Ms(_);if(ys.visible=vs.visible=wi.visible=ee.length>0,!ee.length)return;let j=0,ye=0,y=!1;for(let Le of ee){j+=Le.x,ye+=Le.z;let We=Math.hypot(Le.x-N,Le.z-J);We>=Nt.min&&We<=Nt.max&&!Le.in&&Le.ammo>0&&(y=!0)}j/=ee.length,ye/=ee.length;let k=qr(Math.hypot(j-N,ye-J))+Nt.blast*.5;ys.position.set(N,.3,J),vs.position.set(N,.3,J),ys.scale.setScalar(k),vs.scale.setScalar(k),fi.color.set(y?"#ff9d3c":"#ff4d3d"),qs.color.set(y?"#ff9d3c":"#ff4d3d"),wi.position.set(j,.3,ye),wi.scale.setScalar(Nt.max)}function Yo(_,N,J){let ee={firing:0,far:0,near:0,empty:0,housed:0};for(let j of Ms(_)){let ye=Math.hypot(j.x-N,j.z-J);j.in?ee.housed++:j.ammo<=0?ee.empty++:ye>Nt.max?ee.far++:ye<Nt.min?ee.near++:(j.mission={x:N,z:J,left:Nt.salvo},j.path=null,j.queue.length=0,ee.firing++)}return ee}function Bl(_,N){let J=Math.hypot(N.x-_.x,N.z-_.z),ee=qr(J)*Math.sqrt(n()),j=n()*Math.PI*2;mt.push({x:N.x+Math.sin(j)*ee,z:N.z+Math.cos(j)*ee,t:2.5+J/100,warned:!1}),_.ammo--,N.left--,_.mcool=Nt.reload*(_.team==="enemy"?2:1),_.firedT=K,ne(_);let ye=(N.x-_.x)/(J||1),y=(N.z-_.z)/(J||1);he(_.x+ye*1.6,2.2,_.z+y*1.6,"#ffd98a",4.5,.12,!0),he(_.x+ye*1.6,2.4,_.z+y*1.6,"#b9b3a6",3.5,.9,!1),ae(_.x+ye*1.6,2.2,_.z+y*1.6,_.x+ye*7,16,_.z+y*7)}function $o(_,N){let J=De(_,N,0),ee=Nt.blast,j=ee*2.5,ye=J?xe(J):.6;he(_,ye+1,N,"#ffd27a",16,.28,!0),he(_,ye+1.5,N,"#5d564d",11,1.6,!1),he(_+1.5,ye+.8,N-1,"#8a8072",8,1.2,!1),!J&&!e.isBlocked(_,N)&&Wo(_,N,2+n()*1.4,n);for(let y of a){if(!y.alive)continue;let k=Math.hypot(y.x-_,y.z-N);if(k>j)continue;let Le=y.in?y.inB===J?1:.2:J?.3:1;if(k<ee){let qe=(1-k/ee)*Le*(y.posture===2?.55:1);if(n()<qe*1.3&&(y.hp-=qe>.55?3:qe>.25?2:1,y.hp<=0)){Yi(y);continue}}let We=Le*(1-k/j);b(y,.7*We,{x:_,z:N}),z(y,.35*We)}J&&n()<Nt.fire&&Ko(J)}function Ko(_,N=0){if(_.fire||_.burnt)return;let J=new Bi(new vi({map:be,color:"#ff6a1a",transparent:!0,depthWrite:!1,blending:Ds,toneMapped:!1}));J.position.set(_.box.cx,xe(_)*.7,_.box.cz),i.add(J),_.fire={t:N,glow:J,size:Math.max(8,Math.min(40,Math.max(_.box.hu,_.box.hv)*2.2)),bb:un(_.p),emit:[0,0,0,0]},nn.push(_),ge.fires++;for(let ee of a){if(!ee.alive||(ee.enter&&ee.enter.b===_&&ht(ee),ee.inB!==_))continue;let j=ee.in;ht(ee);let[ye,y]=e.nearestFree(ee.x+j.nx*28+(n()-.5)*12,ee.z+j.nz*28+(n()-.5)*12),k=e.findPath(ee.x,ee.z,ye,y);k&&(ee.path=k,ee.pi=0,ee.queue.length=0,ee.dest=[ye,y]),ee.mission=null,z(ee,.3)}}let R=Gp(i),$=[0,1].map(()=>{let _=new Nr("#ff7a2a",0,90,2);return i.add(_),_}),le=.55;function oe(_,N){for(let J=0;J<5;J++){let ee=N.x0+n()*(N.x1-N.x0),j=N.z0+n()*(N.z1-N.z0);if(yn(_.p,ee,j))return[ee,j]}return[_.box.cx,_.box.cz]}function Z(_,N,J){let{o:ee,box:j}=_;if(!ee.gabled)return ee.wallH+(ee.parapet||0);let ye=(N-j.cx)*j.vx+(J-j.cz)*j.vz;return ee.wallH+ee.roofH*Math.max(0,1-Math.abs(ye)/Math.max(j.hv,.01))}let Pe=[.022,.02,.019],He=[.075,.07,.066],Ze=[.16,.135,.11],$e=[1,.42,.08];function rt(_){_.ruin=!0,Sl(_,1),r.rebuildBuilding(_);let N=_.fire,J=_.o.wallH;for(let ee=0;ee<50;ee++){let[j,ye]=oe(_,N.bb);R.emit(Fo,j,J*(.4+n()*.6),ye,{w:.3+n()*.3,life:1.5+n()*2,vx:(n()-.5)*9,vy:6+n()*12,vz:(n()-.5)*9,col:$e})}for(let ee=0;ee<16;ee++){let[j,ye]=oe(_,N.bb),y=j-_.box.cx,k=ye-_.box.cz,Le=Math.hypot(y,k)||1;R.emit(zs,j,1+n()*2,ye,{w:5+n()*4,grow:2.2,life:4+n()*3,vx:y/Le*5,vy:1.5+n()*2,vz:k/Le*5,col:Ze,k:.8})}for(let ee=0;ee<18;ee++){let[j,ye]=oe(_,N.bb);R.emit(Oo,j,.3,ye,{w:3+n()*3,h:9+n()*6,life:.8+n()*.6,vy:3+n()*3})}}function ut(_,N){let J=_.fire,ee=_.o,j=Math.min(1,J.t/6)*Math.min(1,(Nt.burn-J.t)/10),ye=!!_.ruin,y=Math.sqrt(Math.max(1,_.area)/90),k=J.emit,Le=ye?ee.wallH*.5:xe(_);for(k[0]+=N*(8+9*y)*j*(ye?.8:1);k[0]>=1;){k[0]--;let[nt,ot]=oe(_,J.bb),Ue=ye?n()*ee.wallH*.35:Z(_,nt,ot)-.6-n()*.8,Ge=(3.2+n()*3)*Math.min(1.6,.75+y*.35)*(.55+.45*j)*(ye?.7:1);R.emit(Oo,nt,Ue,ot,{w:Ge,h:Ge*(1.5+n()*.9),life:.8+n()*.7,vy:1.2+n()*2})}let We=Be(_);if(!ye&&We.length&&J.t>3)for(k[1]+=N*We.length*.9*j;k[1]>=1;){k[1]--;let nt=We[n()*We.length|0];R.emit(Oo,nt.wx+nt.nx*.2,nt.y-nt.h*.45,nt.wz+nt.nz*.2,{w:nt.w*(.8+n()*.5),h:2.6+n()*1.6,life:.6+n()*.5,vx:nt.nx*1.2,vy:1.6+n(),vz:nt.nz*1.2,drag:1.5})}let qe=Math.max(0,(J.t-Nt.burn*.75)/(Nt.burn*.25));for(k[2]+=N*(2.2+2.6*y)*Math.max(.3,j);k[2]>=1;){k[2]--;let[nt,ot]=oe(_,J.bb),Ue=(5+n()*4)*Math.min(1.8,.8+y*.3),Ge=Pe.map((lt,pt)=>lt+(He[pt]-lt)*qe);R.emit(zs,nt,Le+1+n()*2,ot,{w:Ue,grow:3.2,life:8+n()*4,vy:4+n()*3,col:Ge,k:.9-.3*qe})}for(k[3]+=N*(3+3*y)*j;k[3]>=1;){k[3]--;let[nt,ot]=oe(_,J.bb);R.emit(Fo,nt,Le,ot,{w:.22+n()*.2,life:1.5+n()*2,vx:(n()-.5)*2,vy:4+n()*6,vz:(n()-.5)*2,col:$e})}}function Je(_,N,J,ee){for(let y=mt.length-1;y>=0;y--){let k=mt[y];k.t-=_,!k.warned&&k.t<.35&&(k.warned=!0,ae(k.x+3,46,k.z-3,k.x,.5,k.z)),k.t<=0&&(mt.splice(y,1),$o(k.x,k.z))}let j=Math.max(350,N*1.6);for(let y=nn.length-1;y>=0;y--){let k=nn[y],Le=k.fire;Le.t+=_;let We=Math.min(1,Le.t/6)*Math.min(1,(Nt.burn-Le.t)/10);Le.glow.scale.setScalar(Le.size*1.1*(.85+.12*Math.sin(K*9+y)+.08*Math.sin(K*23))*Math.max(.2,We)),Le.glow.material.opacity=.32*We;let qe=Math.min(1,Le.t/(Nt.burn*le));!k.ruin&&qe-(k.char||0)>.02&&Sl(k,qe),!k.ruin&&Le.t>=Nt.burn*le&&(rt(k),Le.glow.position.y=k.o.wallH*.4),Math.abs(k.box.cx-J)<j&&Math.abs(k.box.cz-ee)<j&&ut(k,_),Le.t>=Nt.burn&&(i.remove(Le.glow),Le.glow.material.dispose(),k.fire=null,k.burnt=!0,nn.splice(y,1),Hn.push(k),k.soot=new ct(_e(k),Xo),k.soot.renderOrder=2,i.add(k.soot))}let ye=nn.slice().sort((y,k)=>Math.hypot(y.box.cx-J,y.box.cz-ee)-Math.hypot(k.box.cx-J,k.box.cz-ee));$.forEach((y,k)=>{let Le=ye[k];if(!Le){y.intensity=0;return}let We=Le.fire,qe=Math.min(1,We.t/6)*Math.min(1,(Nt.burn-We.t)/10);y.position.set(Le.box.cx,xe(Le)+7,Le.box.cz),y.intensity=(110+4*We.size)*qe*(.8+.14*Math.sin(K*11+k*2)+.08*Math.sin(K*29))});for(let y of Hn){if(Math.abs(y.box.cx-J)>j||Math.abs(y.box.cz-ee)>j||n()>_*1.6)continue;let[k,Le]=oe(y,y.bb||(y.bb=un(y.p)));R.emit(zs,k,1+n()*2,Le,{w:3+n()*3,grow:2.5,life:7+n()*3,vy:1.8+n(),col:He,k:.45}),n()<.3&&R.emit(Fo,k,.5,Le,{w:.2,life:1+n(),vy:1+n()*2,col:$e})}R.update(_,K)}let vt=0;function Tt(){if(!H||!se.length)return;let _=se[vt++%se.length],N=_.members.filter(Ge=>Ge.alive&&!Ge.broken);if(!N.length)return;if(N.some(Ge=>Ge.target)){if(_.quietT=K,_.marching){for(let Ge of N)Ge.path=null,Ge.queue.length=0;_.marching=!1}return}if(K-_.quietT<4)return;let J=0,ee=0,j=0;for(let Ge of a)Ge.alive&&Ge.team==="player"&&(J+=Ge.x,ee+=Ge.z,j++);if(!j)return;J/=j,ee/=j;let ye=0,y=0;for(let Ge of N)ye+=Ge.x,y+=Ge.z;ye/=N.length,y/=N.length;let k=J-ye,Le=ee-y,We=Math.hypot(k,Le)||1,qe=Math.min(1,We/300),nt=J-Le/We*_.side*qe,ot=ee+k/We*_.side*qe,Ue=N.some(Ge=>Ge.path);if(!(Ue&&_.goal&&Math.hypot(_.goal[0]-nt,_.goal[1]-ot)<120)){if(!Ue&&Math.hypot(nt-ye,ot-y)<30){_.marching=!1;return}me(N,nt,ot,!1,!0)&&(_.marching=!0,_.goal=[nt,ot])}}function It(_,N,J=0,ee=0){_>0&&(Tt(),Je(_,N,J,ee));let j=Math.max(200,N*1.3);if(K+=_,Ve-=_,Ve<=0){Ve=.25;for(let y of a){if(!y.alive)continue;let k=ie(y),Le=K-y.firedT<3,We=!1;for(let qe of a){if(qe.team===y.team||!qe.alive)continue;let nt=Math.max(15,qe.w.sight*k),ot=y.x-qe.x,Ue=y.z-qe.z,Ge=ot*ot+Ue*Ue;if(Ge>=nt*nt)continue;let lt=Math.abs(pe(qe.face,Math.atan2(ot,Ue))),pt=wS[lt<Hr?0:lt<ju?1:2];Le&&(pt=Math.max(pt,.5)),qe.broken&&(pt*=.5);let Zt=Math.max(15,nt*pt);if(Ge<Zt*Zt&&e.los(qe.x,qe.z,y.x,y.z)){We=!0;break}}y.team==="enemy"&&ge.fog&&(We?de(y,!1):y.spotted&&de(y,!0)),y.spotted=We}}let ye=Ml(330,520,N);for(let y of Fe)y.mark.badge.material.opacity=1-ye,y.mark.badge.visible=y.mark.outline.visible&&ye<.98;for(let y of a){if(!y.alive){if(y.fall<1){y.fall=Math.min(1,y.fall+_*2.6);let Ue=1-y.deadProne,Ge=y.fall*y.fall;y.body.rotation.x=-Ge*1.5*Ue,y.body.rotation.z=Ge*y.deadRoll*(y.deadProne?1.35:.6),y.body.position.y=y.fall*(.16*Ue+.12*y.deadProne);let lt=y.anim;lt.move=0,lt.aim*=1-y.fall,lt.kneel*=1-y.fall,lt.prone=y.deadProne,y.rig&&Cl(y.rig,lt),y.fall>=1&&pn(y)}else y.pool&&y.pool.scale.x<y.poolSize&&y.pool.scale.setScalar(Math.min(y.poolSize,y.pool.scale.x+_*.12));continue}let k=y.w;K-y.lastIncoming>1.2&&(y.supp=Math.max(0,y.supp-.14*_)),y.broken?!y.path&&K-y.lastIncoming>6&&(y.broken=!1,y.shock=.5,ge.rallies++):K-y.lastIncoming>3&&(y.shock=Math.max(0,y.shock-.04*_));let Le=y.supp>=MS;y.team==="enemy"&&(y.stance=y.target||y.supp>.2?y.hp<=1?2:1:0);let We=y.broken?y.path?0:2:Le?2:y.stance,qe=y.anim.prone>.5?2:y.anim.kneel>.5&&!y.moving?1:0;if(y.posture=qe,y.moving=!1,y.path){let Ue=(y.broken?y.speed*1.15:We===2?NS:y.speed*(1-.3*y.supp))*_;for(;y.path&&Ue>0;){let Ge=y.path[y.pi],lt=Ge[0]-y.x,pt=Ge[1]-y.z,Zt=Math.hypot(lt,pt);if(Zt<=Ue){if(y.x=Ge[0],y.z=Ge[1],Ue-=Zt,++y.pi>=y.path.length){y.path=null;let yt=y.queue.shift();if(yt){let Pn=e.findPath(y.x,y.z,yt[0],yt[1],{lane:yt[2]});Pn&&(y.path=Pn,y.pi=0)}}}else y.x+=lt/Zt*Ue,y.z+=pt/Zt*Ue,y.faceTo=Math.atan2(lt,pt),Ue=0}y.moving=!0,!y.path&&y.enter&&tt(y)}y.still=y.moving?0:y.still+_;let nt=!1;if(ge.combat&&!y.broken){if(y.scan-=_,y.scan<=0){y.scan=.3;let Ue=null,Ge=k.range;for(let lt of a){if(!lt.alive||lt.team===y.team||!lt.spotted)continue;let pt=Math.hypot(lt.x-y.x,lt.z-y.z);pt<Ge&&e.los(y.x,y.z,lt.x,lt.z)&&(Ge=pt,Ue=lt)}Ue&&Ue!==y.target&&Math.abs(pe(y.face,Math.atan2(Ue.x-y.x,Ue.z-y.z)))>Hr&&(y.cool=Math.max(y.cool,.8)),y.target=Ue}if(y.target&&!y.target.alive&&(y.target=null),y.cool-=_,y.target){let Ue=y.target;y.alertT=K;let Ge=Math.atan2(Ue.x-y.x,Ue.z-y.z),lt=Math.hypot(Ue.x-y.x,Ue.z-y.z),pt=y.hold&&lt>ES&&y.supp<.2,Zt=K-y.surpriseT<Qu,yt=(k.moveFire||!y.moving)&&y.still>=k.setup;if(nt=!pt&&(k.moveFire||!y.moving),!y.moving&&!pt&&(y.faceTo=Ge),y.cool<=0&&!e.los(y.x,y.z,Ue.x,Ue.z))y.target=null,y.scan=0;else if(_>0&&y.cool<=0&&!pt&&!Zt&&yt&&(y.moving||Math.abs(pe(y.face,Ge))<.35)){y.burst<=0&&(y.burst=k.burst[0]+Math.floor(n()*(k.burst[1]-k.burst[0]+1))),y.burst--,y.cool=(y.burst>0?k.rate:k.gap[0]+n()*(k.gap[1]-k.gap[0]))*(1+1.5*y.supp),y.anim.kick=y.role==="sniper"?.09:.05,y.firedT=K;let[Pn,mn]=US[qe],di=y.x+Math.sin(Ge)*mn-Math.cos(Ge)*.15,pi=y.z+Math.cos(Ge)*mn+Math.sin(Ge)*.15,Ti=Pn*Il,$i=Ue.posture??0,jn=C(Ue,y),Yr=K-Ue.alertT>6||K-Ue.surpriseT<Qu?2.2:1,lf=Math.abs(pe(Ue.face,Math.atan2(y.x-Ue.x,y.z-Ue.z))),zm=lf>ju?1.5:lf>Hr?1.2:1;ne(y);let Bm=k.acc*(y.moving?.4:DS[qe])*(y.role==="mg"&&qe===2?1.4:1)*(Ue.moving?.7:1)*PS[$i]*SS[jn]*(1-.4*(lt/k.range))*(1-.8*y.supp)*Yr*zm,kl=n()<Math.min(.9,Bm),cf=k.supp*(jn?.6:1)*(Yr>1?1.6:1)*(kl?1.5:1),hf=TS*k.loud;for(let Ot of a){if(Ot===Ue||!Ot.alive||Ot.team!==Ue.team)continue;let Ss=Ot.x-Ue.x,bs=Ot.z-Ue.z;Ss*Ss+bs*bs<k.suppR*k.suppR?b(Ot,cf*.5,y,jn):Ot.team==="enemy"&&!Ot.target&&K-Ot.lastIncoming>4&&(Ot.x-y.x)**2+(Ot.z-y.z)**2<hf*hf&&(Ot.threatDir=Math.atan2(y.x-Ot.x,y.z-Ot.z)+(n()-.5)*.5,K-Ot.threatT>10?Ot.threatT=K+1:K>=Ot.threatT&&(Ot.threatT=K))}if(b(Ue,cf,y,jn),kl&&z(Ue,CS),kl)ae(di,Ti,pi,Ue.x,hm[$i]*Il,Ue.z),Ue.hp-=k.dmg,he(Ue.x,hm[$i]*Il,Ue.z,"#b9aa92",2.2,.35,!1),Ue.hp<=0&&Yi(Ue);else if(jn&&n()<.6){let Ot=1.2+n()*1.6,Ss=Ue.x-Math.sin(Ge)*Ot+(n()-.5)*1.2,bs=Ue.z-Math.cos(Ge)*Ot+(n()-.5)*1.2;ae(di,Ti,pi,Ss,.9,bs),he(Ss,1,bs,jn===1?"#6f8f4a":"#cfcbc2",2,.4,!1)}else{let Ot=1.5+lt*.03,Ss=(n()-.5)*Ot*2,bs=(n()-.5)*Ot*2,uf=4+n()*14,$r=Ue.x+Ss+Math.sin(Ge)*uf,Kr=Ue.z+bs+Math.cos(Ge)*uf,Zr=e.rayHit(y.x,y.z,$r,Kr,1,0);if(Zr<1){let ff=y.x+($r-y.x)*Zr,df=y.z+(Kr-y.z)*Zr,pf=Math.max(.4,Ti*(1-Zr)+.1*Zr);ae(di,Ti,pi,ff,pf,df),he(ff,pf,df,"#c9c2b4",2,.4,!1)}else ae(di,Ti,pi,$r,.1,Kr),e.isBlocked($r,Kr)||he($r,.4,Kr,"#a89b84",2.6,.55,!1)}he(di,Ti,pi,"#ffd98a",y.role==="mg"?3:2.4,.07,!0)}}else y.burst=0}else y.target=null;if(y.role==="mortar"){if(y.mcool-=_,y.tube&&(y.tube.visible=!y.moving&&y.still>.6&&!y.in,y.tube.rotation.y=y.face),y.team==="enemy"&&!y.mission&&y.mcool<=0&&!y.moving&&ge.combat&&!y.broken){y.mcool=2;let Ge=null,lt=Nt.max;for(let pt of a){if(!pt.alive||pt.team!=="player"||!pt.spotted)continue;let Zt=Math.hypot(pt.x-y.x,pt.z-y.z);Zt>Nt.min&&Zt<lt&&(lt=Zt,Ge=pt)}Ge&&(y.mission={x:Ge.x,z:Ge.z,left:1})}let Ue=y.mission;Ue&&(y.in||y.broken||y.ammo<=0||Ue.left<=0)?y.mission=null:Ue&&!y.moving&&(y.faceTo=Math.atan2(Ue.x-y.x,Ue.z-y.z),y.still>=Nt.setup&&y.mcool<=0&&_>0&&ge.combat&&Bl(y,Ue))}!y.target&&!y.moving&&!y.broken&&(K>=y.threatT&&K-y.threatT<10&&K-y.surpriseT>=Qu?(y.faceTo=y.threatDir,y.team==="enemy"&&(y.baseFace=y.threatDir)):y.team==="enemy"&&(y.faceTo=y.baseFace+Math.sin(K*.3+y.sweep)*.5)),y.in&&!y.target&&K-y.threatT>=10&&(y.faceTo=Math.atan2(y.in.nx,y.in.nz)),y.face+=oi(pe(y.face,y.faceTo),-_*9,_*9),y.body.rotation.y=y.face;let ot=y.anim;y.moving&&(ot.phase+=_*10.5),ot.kneel+=((We===1?1:0)-ot.kneel)*Math.min(1,_*7),ot.prone+=((We===2?1:0)-ot.prone)*Math.min(1,_*(Le?7:4.5)),ot.move+=((y.moving?1:0)-ot.move)*Math.min(1,_*9),ot.aim+=((nt?1:0)-ot.aim)*Math.min(1,_*7),y.suppRing.visible=y.supp>.05||y.broken,y.suppRing.visible&&(y.suppRing.material.opacity=y.broken?.95:.25+.7*y.supp,y.suppRing.material.color.set(y.broken?"#ff4d8d":Le?"#ff7a2a":"#ffd23d")),y.cone.rotation.y=y.face,ot.kick*=Math.exp(-_*22),y.rig&&Math.abs(y.x-J)<j&&Math.abs(y.z-ee)<j&&Cl(y.rig,ot)}for(let y=0;y<a.length;y++){let k=a[y];if(!(!k.alive||k.in))for(let Le=y+1;Le<a.length;Le++){let We=a[Le];if(!We.alive||We.in)continue;let qe=We.x-k.x,nt=We.z-k.z,ot=qe*qe+nt*nt;if(ot>1.7||ot<1e-6)continue;let Ue=Math.sqrt(ot),Ge=(1.3-Ue)/Ue*.5*Math.min(1,_*8);if(Ge<=0)continue;let lt=k.x-qe*Ge,pt=k.z-nt*Ge,Zt=We.x+qe*Ge,yt=We.z+nt*Ge;e.isBlocked(lt,pt)||(k.x=lt,k.z=pt),e.isBlocked(Zt,yt)||(We.x=Zt,We.z=yt)}}for(let y of a)y.g.position.set(y.x,0,y.z),y.g.visible=y.team==="player"||!ge.fog||y.spotted,y.marker.material.opacity=y.alive?ye:0,y.marker.visible=y.alive&&ye>.01;for(let y of a){if(!y.ghost||!y.ghost.visible)continue;let k=(K-y.ghostT)/AS;k>=1||!ge.fog?y.ghost.visible=!1:y.ghost.material.opacity=.9*(1-k*k)}for(let y of Q){if(!y.s.visible)continue;y.t+=_;let k=y.t/6;if(k>=1){y.s.visible=!1;continue}y.s.scale.setScalar(.022+.03*Math.min(1,y.t*1.5)),y.s.material.opacity=1-k*k}for(let y of ze)if(y.mesh.visible){if(y.d+=_*420,y.d>=y.len){y.mesh.visible=!1;continue}y.mesh.position.lerpVectors(y.a,y.b,y.d/y.len)}for(let y of Ye){if(!y.s.visible)continue;y.t+=_;let k=y.t/y.life;if(k>=1){y.s.visible=!1;continue}y.s.scale.setScalar(y.size*(y.additive?1:.5+k)),y.s.material.opacity=(y.additive?1:.55)*(1-k),y.additive||(y.s.position.y+=_*1.2)}ve<1&&(ve=Math.min(1,ve+_*1.6),Ee.scale.setScalar(1+ve*3.5),Ee.material.opacity=(1-ve)*.9)}function sn(_,N){for(let J of _)J.alive&&(J.stance=N)}function bt(_,N){for(let J of _)J.alive&&(J.hold=N)}let je=new Map;function Zn(_){let N=je.get(_);return N||(N=_.clone(),N.color=new Ke("#6e6a66"),N.roughness=1,je.set(_,N)),N}let Et=new Lr(1,20).rotateX(-Math.PI/2),In=new Bt({color:"#3a0d0b",transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Jn=new D;function pn(_){if(_.pool)return;let N=_.rig&&_.rig.n.torso;N?N.getWorldPosition(Jn):Jn.set(_.x,0,_.z),_.pool=new ct(Et,In),_.pool.position.set(Jn.x,.06,Jn.z),_.pool.scale.set(.3,1,.3),_.pool.rotation.y=n()*6,_.poolSize=.9+n()*.5,_.pool.renderOrder=1,i.add(_.pool)}function Yi(_){_.alive=!1,_.mission=null,_.tube&&(_.tube.visible=!1),ht(_,!0),_.deadProne=_.anim.prone>.5?1:0,_.deadRoll=n()<.5?-1:1,_.rig&&_.rig.root.traverse(N=>{N.isMesh&&(N.material=Zn(N.material))}),_.path=null,_.target=null,_.queue.length=0,_.broken=!1,_.cone.visible=!1,de(_,!1);for(let N of a)N!==_&&N.team===_.team&&(N.x-_.x)**2+(N.z-_.z)**2<lm*lm&&z(N,IS);_.spotted=!0,_.suppRing.visible=!1,te(_,!1),_.ring.visible=!1,_.marker.visible=!1}return{units:a,update:It,order:me,garrison:Ct,pickBuilding:Xe,aim:qo,fireMission:Yo,ignite:Ko,explode:$o,face:q,setSelected:te,setStance:sn,setHold:bt,setGroup:X,setModel:S,state:ge,start:M}}var Vs=window.MAP_DATA,Sn=_p(Vs),Pt=new URLSearchParams(location.search),bm=bi(20261206),Mn=new Ga({antialias:!0,powerPreference:"high-performance"});Mn.setPixelRatio(Math.min(window.devicePixelRatio,1.5));Mn.setSize(window.innerWidth,window.innerHeight);Mn.shadowMap.enabled=!0;Mn.shadowMap.type=pl;Mn.toneMapping=qh;Mn.toneMappingExposure=1;document.getElementById("view").appendChild(Mn.domElement);var qi=Mn.domElement,Ws=new Wa;Ws.background=new Ke("#171b20");var li=new qt(30,window.innerWidth/window.innerHeight,4,4e4);Ws.add(new ll("#cfe0ff","#6f6a58",1.05));var Kt=new Ur("#ffeacc",3.6),ko=new D(-.62,.6,.5).normalize();Kt.castShadow=!0;var dm=parseInt(Pt.get("sm")??"2048");Kt.shadow.mapSize.set(dm,dm);Pt.has("st")&&(Mn.shadowMap.type=[Hd,dl,pl,ni][+Pt.get("st")]);Kt.shadow.bias=parseFloat(Pt.get("sb")??"-0.00012");Kt.shadow.normalBias=.12;Kt.shadow.radius=2.5;Ws.add(Kt,Kt.target);var Xs=Hp(Ws,Vs,Sn,Mn,bm),Em=new ct(new tn(Sn.w,60,Sn.h),new Dt({color:"#2b2622",roughness:1}));Em.position.set(Sn.cx,-30.6,Sn.cz);Ws.add(Em);var rf=Vp(Sn,Vs,Xs.buildings),pm=(i,e)=>{let t=parseInt(Pt.get(i)??"");return Number.isFinite(t)?oi(t,1,500):e},ai={player:pm("egne",100),enemy:pm("fjender",100),side:Pt.get("start")==="syd"?"syd":"nord",mode:Pt.get("fjende")==="forsvar"?"forsvar":"angreb"},it=fm(Ws,rf,Vs,bm,Sn,Xs,ai);{let i=M=>document.getElementById(M),e=i("setup"),t=i("nOwn"),n=i("nFoe"),s=i("nOwnR"),r=i("nFoeR"),o=ai.side,a=ai.mode,l=(M,I)=>oi(parseInt(M)||I,1,500);t.value=s.value=ai.player,n.value=r.value=ai.enemy;for(let[M,I]of[[t,s],[n,r]])M.addEventListener("input",()=>{I.value=M.value}),I.addEventListener("input",()=>{M.value=I.value});i("sumOwn").textContent=ai.player,i("sumFoe").textContent=ai.enemy,i("sumText").textContent=`\xB7 du i ${ai.side} \xB7 fjenden ${ai.mode==="forsvar"?"forsvarer":"angriber"}`,i("setupToggle").addEventListener("click",()=>e.classList.toggle("open")),Pt.has("menu")&&e.classList.add("open");let c=1/0,h=-1/0,u=1/0,f=-1/0;for(let M of Vs.boundary)for(let I=0;I<M.length;I+=2)c=Math.min(c,M[I]),h=Math.max(h,M[I]),u=Math.min(u,M[I+1]),f=Math.max(f,M[I+1]);let d=420,m=h-c+d*2,x=f-u+d*2,g=(u+f)/2,p=Vs.boundary.map(M=>{let I=Math.max(1,Math.floor(M.length/2/240)),H="";for(let B=0;B<M.length;B+=2*I)H+=(H?"L":"M")+Math.round(M[B])+" "+Math.round(M[B+1]);return H+"Z"}).join(""),E=M=>{let I=u+(f-u)*M,H=0,B=0;for(let O of Vs.boundary)for(let G=0;G<O.length;G+=2)Math.abs(O[G+1]-I)<(f-u)*.1&&(H+=O[G],B++);return[B?H/B:(c+h)/2,I]},S=E(.15),v=E(.85);i("minimap").innerHTML=`<svg viewBox="${c-d} ${u-d} ${m} ${x}"><defs><marker id="mh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8f84"/></marker></defs><path class="land" d="${p}"/><rect class="half" data-side="nord" x="${c-d}" y="${u-d}" width="${m}" height="${g-u+d}"/><rect class="half" data-side="syd" x="${c-d}" y="${g}" width="${m}" height="${f-g+d}"/><text x="${c-d+120}" y="${u-d+640}">N</text><text x="${c-d+120}" y="${f+d-160}">S</text><line class="march" stroke="#ff8f84" stroke-width="110" stroke-dasharray="260 200" marker-end="url(#mh)"/><circle class="guard" r="900" fill="rgba(255,143,132,0.12)" stroke="#ff8f84" stroke-width="80" stroke-dasharray="220 180"/><circle class="dot foe" r="330" fill="#ff8f84" stroke="#10151a" stroke-width="90"/><circle class="dot own" r="330" fill="#8dc4ff" stroke="#10151a" stroke-width="90"/></svg>`;let U=i("minimap").firstChild,T=M=>U.querySelector(M),A=()=>{let M=o==="syd"?v:S,I=o==="syd"?S:v;T(".dot.own").setAttribute("cx",M[0]),T(".dot.own").setAttribute("cy",M[1]),T(".dot.foe").setAttribute("cx",I[0]),T(".dot.foe").setAttribute("cy",I[1]),T(".guard").setAttribute("cx",I[0]),T(".guard").setAttribute("cy",I[1]),T(".guard").style.display=a==="forsvar"?"":"none";let H=T(".march"),B=.82;H.setAttribute("x1",I[0]),H.setAttribute("y1",I[1]+Math.sign(M[1]-I[1])*500),H.setAttribute("x2",I[0]+(M[0]-I[0])*B),H.setAttribute("y2",I[1]+(M[1]-I[1])*B),H.style.display=a==="forsvar"?"none":"",e.querySelectorAll("[data-side]").forEach(O=>O.classList.toggle("on",O.dataset.side===o)),e.querySelectorAll("[data-mode]").forEach(O=>O.classList.toggle("on",O.dataset.mode===a)),i("sideText").textContent=o==="syd"?"Du starter i syd":"Du starter i nord"};A();let P=()=>{let M=new URLSearchParams(location.search);M.set("egne",l(t.value,ai.player)),M.set("fjender",l(n.value,ai.enemy)),M.set("start",o),M.set("fjende",a),location.search=M.toString()};e.addEventListener("click",M=>{let I=M.target.closest("[data-side], [data-mode], [data-step]");if(I){if(I.dataset.side&&(o=I.dataset.side),I.dataset.mode&&(a=I.dataset.mode),I.dataset.step){let H=i(I.dataset.for);H.value=l(Math.round((l(H.value,1)+ +I.dataset.step)/10)*10,1),i(I.dataset.for+"R").value=H.value}A()}}),i("restart").addEventListener("click",P),e.addEventListener("keydown",M=>{M.code==="Enter"&&M.target.tagName==="INPUT"&&P(),M.stopPropagation()}),e.addEventListener("keyup",M=>M.stopPropagation());let w=i("help");try{localStorage.getItem("wg-help")==="0"&&w.classList.add("closed")}catch{}i("helpToggle").addEventListener("click",()=>{let M=w.classList.toggle("closed");try{localStorage.setItem("wg-help",M?"0":"1")}catch{}})}var Gt=it.units.filter(i=>i.team==="player"),wm={buildings:Xs.buildings.length,...rf.stats()},Re={x:it.start[0],z:it.start[1],dist:parseFloat(Pt.get("zoom")??"260"),want:0,yaw:parseFloat(Pt.get("yaw")??"0"),wantYaw:0};Pt.has("x")&&(Re.x=parseFloat(Pt.get("x")));Pt.has("z")&&(Re.z=parseFloat(Pt.get("z")));Re.want=Re.dist;Re.wantYaw=Re.yaw;var kS=38,HS=Math.max(Sn.w,Sn.h)*1.9,Vo=i=>oi(i,Sn.x0,Sn.x1),Go=i=>oi(i,Sn.z0,Sn.z1);function Dl(){let i=xp(47,70,Ml(60,1e3,Re.dist))*(Math.PI/180),e=Math.cos(i)*Re.dist;li.position.set(Re.x+Math.sin(Re.yaw)*e,Math.sin(i)*Re.dist,Re.z+Math.cos(Re.yaw)*e),li.lookAt(Re.x,0,Re.z);let t=Math.max(4,Re.dist*.08);Math.abs(li.near-t)>t*.2&&(li.near=t,li.updateProjectionMatrix()),li.updateMatrixWorld()}var nf=new D().crossVectors(new D(0,1,0),ko).normalize(),mm=new D().crossVectors(ko,nf).normalize(),_s=new D,sf=0;function VS(){Kt.castShadow=Re.dist<2800;let i=oi(Re.dist*.8,60,760),e=60*Math.pow(1.3,Math.ceil(Math.log(i/60)/Math.log(1.3))),t=Kt.shadow.camera;e!==sf&&(sf=e,t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.near=10,t.far=3200,t.updateProjectionMatrix());let n=e*2/Kt.shadow.mapSize.x;_s.set(Re.x,0,Re.z);let s=Math.round(_s.dot(nf)/n)*n,r=Math.round(_s.dot(mm)/n)*n,o=_s.dot(ko);Kt.target.position.set(0,0,0).addScaledVector(nf,s).addScaledVector(mm,r).addScaledVector(ko,o),Kt.position.copy(Kt.target.position).addScaledVector(ko,1500)}var Nl=new fl,GS=new ii(new D(0,1,0),0),gm=new we;function ci(i,e){gm.set(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),Nl.setFromCamera(gm,li);let t=new D;return Nl.ray.intersectPlane(GS,t)?t:null}function xm(i){return _s.set(i.x,1.2,i.z).project(li),[(_s.x+1)*.5*window.innerWidth,(1-_s.y)*.5*window.innerHeight,_s.z<1]}var Tm=document.getElementById("selbox"),Ol=document.getElementById("sel"),dn=()=>Gt.filter(i=>i.selected),Am=[...document.querySelectorAll("#stance button:not(#hold):not(#mortar)")];function Rm(i){it.setStance(dn(),i),ui()}Am.forEach((i,e)=>i.addEventListener("click",()=>Rm(e)));var Cm=document.getElementById("hold");function Im(){let i=dn();it.setHold(i,!(i.length&&i.every(e=>e.hold))),ui()}Cm.addEventListener("click",Im);var of=document.getElementById("mortar"),hi=!1;function Wr(i){if(hi=i&&dn().some(e=>e.role==="mortar"&&e.alive),of.classList.toggle("on",hi),qi.style.cursor="",hi){let e=ci(Xr.x,Xr.y);it.aim(dn(),e?.x,e?.z),Ol.textContent=`V\xE6lg m\xE5l: klik p\xE5 kortet (${Nt.min}\u2013${Nt.max} m). Granaterne lander tilf\xE6ldigt i cirklen. Esc fortryder.`}else it.aim([]),ui()}of.addEventListener("click",()=>Wr(!hi));function WS(i,e){let t=it.fireMission(dn(),i.x,i.z);(!e||!t.firing)&&Wr(!1);let n=t.far?"m\xE5let er for langt v\xE6k":t.near?"m\xE5let er for t\xE6t p\xE5":t.housed?"morterer kan ikke skyde inde fra et hus":t.empty?"ikke flere granater":"";Ol.textContent=t.firing?`${t.firing} ${t.firing===1?"morter":"morterer"} skyder${n?` \u2013 resten kan ikke: ${n}`:""}`:`Ingen morterer kan skyde: ${n}`,setTimeout(()=>{hi||ui()},3e3)}function ui(){let i=dn().length,e=Gt.filter(u=>u.alive).length,t=dn(),n=i&&t.every(u=>u.stance===t[0].stance)?` (${um[t[0].stance]})`:"",s=Object.keys(xs).map(u=>[t.filter(f=>f.role===u).length,xs[u].name]).filter(([u])=>u).map(([u,f])=>`${u} ${f}`).join(", "),r=t.filter(u=>u.supp>=.65&&!u.broken).length,o=t.filter(u=>u.broken).length,a=i>0&&t.every(u=>u.hold),l=t.filter(u=>u.in).length,c=t.filter(u=>u.role==="mortar"),h=c.reduce((u,f)=>u+f.ammo,0);of.classList.toggle("none",!c.length),!c.length&&hi&&Wr(!1),Ol.textContent=i?`${s}${n}${a?" \xB7 holder ilden":""}${r?` \xB7 ${r} nedk\xE6mpet`:""}${o?` \xB7 ${o} p\xE5 flugt`:""}${l?` \xB7 ${l} i hus`:""}${c.length?` \xB7 ${h} granater`:""} \u2013 h\xF8jreklik for at flytte`:`${e} soldater \u2013 klik p\xE5 en soldat, eller hold Shift og tr\xE6k en ramme`,Cm.classList.toggle("on",a),Am.forEach((u,f)=>u.classList.toggle("on",i>0&&t.every(d=>d.stance===f))),qS()}function Gs(i,e){if(!e)for(let t of Gt)it.setSelected(t,!1);for(let t of i)it.setSelected(t,!0);ui()}var af=document.getElementById("groups"),kn=document.getElementById("compose"),XS={rifle:"R",mg:"M",sniper:"F",mortar:"Mo"},Fl=i=>Gt.filter(e=>e.alive&&e.group===i),_m="";function qS(){let i=dn(),e=[];for(let n=1;n<=9;n++){let s=Fl(n);if(!s.length)continue;let r=Object.keys(xs).map(l=>[s.filter(c=>c.role===l).length,XS[l]]).filter(([l])=>l).map(([l,c])=>l+c).join(" "),o=i.length===s.length&&s.every(l=>l.selected),a=s.filter(l=>l.broken).length;e.push([n,r,o,a])}let t=JSON.stringify(e)+(i.length>0);t!==_m&&(_m=t,af.innerHTML=e.map(([n,s,r,o])=>`<span class="chip${r?" on":""}${o?" fled":""}" data-n="${n}"><b>${n}</b><span>${s}</span><i data-add="${n}" title="L\xE6g de valgte soldater i gruppe ${n}">+</i><i data-del="${n}" title="Opl\xF8s gruppe ${n}">\xD7</i></span>`).join("")+'<span class="chip new" id="newgroup" title="Sammens\xE6t en gruppe">+ Ny gruppe</span>')}function Pm(i,e){let t=Fl(i);return t.length&&Gs(t,e),t}function Lm(i){i.length&&(Re.x=Vo(i.reduce((e,t)=>e+t.x,0)/i.length),Re.z=Go(i.reduce((e,t)=>e+t.z,0)/i.length))}function Ul(i,e,t){t||it.setGroup(Gt.filter(n=>n.group===i),0),it.setGroup(e,i),ui()}var YS=()=>{for(let i=1;i<=9;i++)if(!Fl(i).length)return i;return 9};af.addEventListener("click",i=>{let e=i.target;if(e.dataset.add)return Ul(+e.dataset.add,dn(),!0);if(e.dataset.del)return it.setGroup(Gt.filter(n=>n.group===+e.dataset.del),0),ui();if(e.closest("#newgroup"))return Dm();let t=e.closest(".chip");t&&Pm(+t.dataset.n,i.shiftKey)});af.addEventListener("dblclick",i=>{let e=i.target.closest(".chip[data-n]");e&&Lm(Fl(+e.dataset.n))});var Ll=[];function Dm(i){let e=Gt.filter(s=>s.alive&&!s.group&&!s.broken),t=dn().filter(s=>!s.broken);i??=t.length&&t.every(s=>!s.group)?"sel":"free",i==="sel"&&!t.length&&(i="free"),Ll=i==="sel"?t:e,Ll.sort((s,r)=>Math.hypot(s.x-Re.x,s.z-Re.z)-Math.hypot(r.x-Re.x,r.z-Re.z));let n=YS();kn.innerHTML=`<b>Ny gruppe</b><select class="src" data-src><option value="free"${i==="free"?" selected":""}>fra soldater uden gruppe (${e.length})</option>`+(t.length?`<option value="sel"${i==="sel"?" selected":""}>fra de valgte soldater (${t.length})</option>`:"")+"</select>"+Object.keys(xs).map(s=>{let r=Ll.filter(o=>o.role===s).length;return`<label>${xs[s].name}<input type="number" data-role="${s}" min="0" max="${r}" value="0"><em>af ${r}</em></label>`}).join("")+`<label>tast<select data-key>${[1,2,3,4,5,6,7,8,9].map(s=>`<option${s===n?" selected":""}>${s}</option>`).join("")}</select><em></em></label><div><button data-ok>Opret</button><button data-cancel>Luk</button></div>`,kn.style.display="block",kn.querySelector("input").select()}kn.addEventListener("change",i=>{i.target.dataset.src!==void 0&&Dm(i.target.value)});kn.addEventListener("click",i=>{if(i.target.dataset.cancel!==void 0&&(kn.style.display="none"),i.target.dataset.ok===void 0)return;let e=[];for(let t of kn.querySelectorAll("input")){let n=oi(parseInt(t.value)||0,0,+t.max);e.push(...Ll.filter(s=>s.alive&&s.role===t.dataset.role).slice(0,n))}kn.style.display="none",e.length&&(Ul(+kn.querySelector("[data-key]").value,e,!1),Gs(e,!1))});kn.addEventListener("keydown",i=>{i.code==="Enter"&&kn.querySelector("[data-ok]").click(),i.code==="Escape"&&(kn.style.display="none"),i.stopPropagation()});kn.addEventListener("keyup",i=>i.stopPropagation());var Gr=!1,zl=(i,e,t)=>{i.querySelector("em").textContent=e,i.classList.toggle("off",!t)},Nm=document.getElementById("pause");function Um(){Gr=!Gr,zl(Nm,Gr?"til":"fra",Gr)}Nm.addEventListener("click",Um);var Vr=1,ym=document.getElementById("tempo");ym.addEventListener("click",()=>{Vr=Vr===1?2:Vr===2?4:1,zl(ym,Vr+"\xD7",Vr>1)});var Ut=null,Bn=null,Ho=null,Xr={x:0,y:0},ef={n:0,t:0};qi.addEventListener("contextmenu",i=>i.preventDefault());qi.addEventListener("pointerdown",i=>{qi.setPointerCapture(i.pointerId),i.button===0?Ut={x:i.clientX,y:i.clientY,drag:!1,box:i.shiftKey,anchor:ci(i.clientX,i.clientY)}:i.button===2?Bn={x:i.clientX,y:i.clientY,drag:!1,anchor:ci(i.clientX,i.clientY)}:i.button===1&&(Ho={x:i.clientX,yaw:Re.wantYaw},i.preventDefault())});qi.addEventListener("pointermove",i=>{if(Xr.x=i.clientX,Xr.y=i.clientY,hi){let e=ci(i.clientX,i.clientY);it.aim(dn(),e?.x,e?.z)}if(Ut){if(Math.hypot(i.clientX-Ut.x,i.clientY-Ut.y)>5&&(Ut.drag=!0),Ut.drag&&Ut.box){let e=Math.min(Ut.x,i.clientX),t=Math.min(Ut.y,i.clientY);Object.assign(Tm.style,{display:"block",left:e+"px",top:t+"px",width:Math.abs(i.clientX-Ut.x)+"px",height:Math.abs(i.clientY-Ut.y)+"px"})}else if(Ut.drag&&Ut.anchor){qi.style.cursor="grabbing";let e=ci(i.clientX,i.clientY);e&&(Re.x=Vo(Re.x+Ut.anchor.x-e.x),Re.z=Go(Re.z+Ut.anchor.z-e.z),Dl())}}if(Bn&&(Math.hypot(i.clientX-Bn.x,i.clientY-Bn.y)>5&&(Bn.drag=!0),Bn.drag&&Bn.anchor)){let e=ci(i.clientX,i.clientY);e&&(Re.x=Vo(Re.x+Bn.anchor.x-e.x),Re.z=Go(Re.z+Bn.anchor.z-e.z),Dl())}Ho&&(Re.wantYaw=Ho.yaw-(i.clientX-Ho.x)*.006)});qi.addEventListener("pointerup",i=>{if(i.button===0&&Ut){if(qi.style.cursor="",hi&&!Ut.drag){let e=ci(i.clientX,i.clientY);e&&WS(e,i.shiftKey)}else if(!(Ut.drag&&!Ut.box))if(Ut.drag){let e=Math.min(Ut.x,i.clientX),t=Math.max(Ut.x,i.clientX),n=Math.min(Ut.y,i.clientY),s=Math.max(Ut.y,i.clientY);Gs(Gt.filter(r=>{if(!r.alive)return!1;let[o,a,l]=xm(r);return l&&o>=e&&o<=t&&a>=n&&a<=s}),i.ctrlKey)}else{let e=null,t=26;for(let n of Gt){if(!n.alive)continue;let[s,r]=xm(n),o=Math.hypot(s-i.clientX,r-i.clientY);o<t&&(t=o,e=n)}Gs(e?[e]:[],i.shiftKey)}Tm.style.display="none",Ut=null}else if(i.button===2&&Bn){if(!Bn.drag&&hi)Wr(!1);else if(!Bn.drag){let e=ci(i.clientX,i.clientY),t=dn(),n=e&&t.length&&!i.shiftKey?it.pickBuilding(Nl.ray.origin,Nl.ray.direction):null;if(n){let s=it.garrison(t,n.b,n.x,n.z);ui(),s.left&&(Ol.textContent=s.slots?`Huset har ${s.slots} vinduespladser \u2013 ${s.left} soldater blev udenfor`:"Huset har ingen vinduer at st\xE5 ved",setTimeout(ui,3e3))}else e&&Sn.activeAt(e.x,e.z)&&it.order(t,e.x,e.z,i.shiftKey)}Bn=null}else i.button===1&&(Ho=null)});qi.addEventListener("wheel",i=>{i.preventDefault();let e=Math.pow(1.0016,i.deltaY),t=Re.want;Re.want=oi(Re.want*e,kS,HS);let n=1-Re.want/t,s=ci(i.clientX,i.clientY);s&&n>0&&(Re.x=Vo(Re.x+(s.x-Re.x)*n),Re.z=Go(Re.z+(s.z-Re.z)*n))},{passive:!1});var vn=new Set;window.addEventListener("keydown",i=>{vn.add(i.code),i.code==="AltLeft"&&i.preventDefault(),i.code==="Escape"&&(hi?Wr(!1):Gs([],!1)),i.code==="KeyG"&&Wr(!hi);let e={KeyZ:0,KeyX:1,KeyC:2}[i.code];if(e!==void 0&&!i.ctrlKey&&Rm(e),i.code==="KeyH"&&Im(),i.code==="KeyP"&&Um(),i.code==="KeyF"){let n=ci(Xr.x,Xr.y);n&&it.face(dn(),n.x,n.z)}let t=/^(Digit|Numpad)([1-9])$/.exec(i.code);if(t){let n=+t[2];if(i.preventDefault(),i.altKey||i.ctrlKey)Ul(n,dn(),!1);else if(i.shiftKey)Ul(n,dn(),!0);else{let s=Pm(n,!1),r=performance.now();ef.n===n&&r-ef.t<400&&Lm(s),ef={n,t:r}}}if(i.code==="KeyA"&&i.ctrlKey&&(i.preventDefault(),Gs(Gt.filter(n=>n.alive),!1)),i.code==="Space"){i.preventDefault();let n=dn()[0]??Gt.find(s=>s.alive);n&&(Re.x=n.x,Re.z=n.z)}});window.addEventListener("keyup",i=>vn.delete(i.code));window.addEventListener("blur",()=>vn.clear());window.addEventListener("resize",()=>{Mn.setSize(window.innerWidth,window.innerHeight),li.aspect=window.innerWidth/window.innerHeight,li.updateProjectionMatrix()});var vm=document.getElementById("fog");vm.addEventListener("click",()=>{it.state.fog=!it.state.fog,zl(vm,it.state.fog?"til":"fra",it.state.fog)});var Mm=document.getElementById("combat");Mm.addEventListener("click",()=>{it.state.combat=!it.state.combat,zl(Mm,it.state.combat?"til":"fra",it.state.combat)});var fn={x0:0,z0:0,x1:0,z1:0,cx:0,cz:0,dist:0};function Om(i){fn.x0=fn.z0=1/0,fn.x1=fn.z1=-1/0;let e=Re.dist*3;for(let[t,n]of[[0,0],[1,0],[0,1],[1,1],[.5,0],[.5,1]]){let s=ci(t*window.innerWidth,n*window.innerHeight);if(!s||Math.hypot(s.x-Re.x,s.z-Re.z)>e){let r=s??new D(Re.x,0,Re.z-e),o=r.x-Re.x,a=r.z-Re.z,l=Math.hypot(o,a)||1;s=new D(Re.x+o/l*e,0,Re.z+a/l*e)}fn.x0=Math.min(fn.x0,s.x),fn.x1=Math.max(fn.x1,s.x),fn.z0=Math.min(fn.z0,s.z),fn.z1=Math.max(fn.z1,s.z)}return fn.cx=Re.x,fn.cz=Re.z,fn.dist=Re.dist,Xs.update(fn,i)}var Sm=performance.now(),tf=0;function Fm(i){let e=Math.min(.05,(i-Sm)/1e3);Sm=i;let t=Re.dist*.9*e,n=0,s=0;if(!vn.has("ControlLeft")&&!vn.has("ControlRight")&&((vn.has("KeyW")||vn.has("ArrowUp"))&&(s-=1),(vn.has("KeyS")||vn.has("ArrowDown"))&&(s+=1),(vn.has("KeyA")||vn.has("ArrowLeft"))&&(n-=1),(vn.has("KeyD")||vn.has("ArrowRight"))&&(n+=1)),n||s){let o=Math.cos(Re.yaw),a=Math.sin(Re.yaw);Re.x=Vo(Re.x+(n*o+s*a)*t),Re.z=Go(Re.z+(-n*a+s*o)*t)}vn.has("KeyQ")&&(Re.wantYaw+=e*1.4),vn.has("KeyE")&&(Re.wantYaw-=e*1.4);let r=1-Math.exp(-e*12);if(Re.dist+=(Re.want-Re.dist)*r,Re.yaw+=(Re.wantYaw-Re.yaw)*r,Dl(),VS(),Om(6),it.update(Gr?0:e,Re.dist,Re.x,Re.z),!Gr)for(let o=1;o<Vr;o++)it.update(e,Re.dist,Re.x,Re.z);tf-=e,tf<=0&&(tf=.5,ui()),_u.value=i/1e3,Mn.render(Ws,li),requestAnimationFrame(Fm)}Dl();ui();for(let i=0;i<12&&Om(120)>0;i++);om().then(i=>it.setModel(i)).catch(i=>console.error("Soldatmodellen kunne ikke indl\xE6ses",i)).finally(()=>{document.getElementById("loading").remove(),requestAnimationFrame(Fm)});window.__game={army:it,nav:rf,cam:Re,stats:wm,players:Gt,world:Xs,M:Sn};Pt.has("auto")&&setTimeout(()=>{Gs(Gt,!1);let i=it.order(Gt,it.start[0]+parseFloat(Pt.get("dx")??"90"),it.start[1]+parseFloat(Pt.get("dz")??"-60"));document.title=`moved=${i} stats=${JSON.stringify(wm)} units=${it.units.length}`},300);Pt.has("blasts")&&setTimeout(()=>{for(let i=0;i<+Pt.get("blasts");i++)it.explode(Re.x+(Math.random()-.5)*50,Re.z+(Math.random()-.5)*50)},300);var zn=null;Pt.has("house")&&setTimeout(()=>{let i=null,e=1/0;for(let n of Xs.buildings){if(!n.o.windows)continue;let s=Math.hypot(n.box.cx-it.start[0],n.box.cz-it.start[1]);s<e&&s>+Pt.get("house")&&(e=s,i=n)}let t=it.garrison(Gt.filter(n=>n.role!=="mortar"),i,i.box.cx,i.box.cz+50);zn=i,Re.x=i.box.cx,Re.z=i.box.cz,Pt.has("burn")&&it.ignite(i,+Pt.get("burn")),document.title="house "+JSON.stringify(t)},300);Pt.has("debug")&&setTimeout(()=>{let i=parseInt(Pt.get("sim")??"0"),e=performance.now(),t="";for(let a=0;a<i;a++)it.update(.05,300,Re.x,Re.z),zn&&a===+Pt.get("shell")&&(t=JSON.stringify(it.fireMission(Gt,zn.box.cx,zn.box.cz))+" housedBefore="+Gt.filter(l=>l.in).length);let n=Math.round(performance.now()-e),s=Mn.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=document.createElement("pre");o.id="debug",o.textContent=JSON.stringify({gpu:r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"?",shadowMap:!!Kt.shadow.map,mapSize:Kt.shadow.map?[Kt.shadow.map.width,Kt.shadow.map.height]:null,sunPos:Kt.position.toArray().map(Math.round),target:Kt.target.position.toArray().map(Math.round),ext:sf,calls:Mn.info.render.calls,tris:Mn.info.render.triangles,world:Xs.stats(),title:document.title,fireLog:t,house:zn&&{fire:!!zn.fire,burnt:!!zn.burnt,t:zn.fire&&zn.fire.t,char:zn.char,ruin:!!zn.ruin,refs:zn.refs&&zn.refs.length},housed:Gt.filter(a=>a.in).length,shellsLeft:it.units.filter(a=>a.role==="mortar").reduce((a,l)=>a+l.ammo,0),entering:Gt.filter(a=>a.enter).length,simMs:n,foe:(()=>{let a=it.units.filter(l=>l.team==="enemy"&&l.alive);return{alive:a.length,z:Math.round(a.reduce((l,c)=>l+c.z,0)/(a.length||1)),moving:a.filter(l=>l.path).length,fighting:a.filter(l=>l.target).length}})(),state:it.state,broken:it.units.filter(a=>a.broken).length,shocked:it.units.filter(a=>a.alive&&a.shock>.3).length,ghosts:it.units.filter(a=>a.ghost&&a.ghost.visible).length,alive:it.units.filter(a=>a.alive).length,aliveP:Gt.filter(a=>a.alive).length,pos:Gt.map(a=>[Math.round(a.x),Math.round(a.z),a.path?1:0].join("/")).join(" "),firstPlayer:[Gt[0].x,Gt[0].z].map(Math.round),start:it.start}),document.body.appendChild(o)},parseFloat(Pt.get("debug"))||1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
